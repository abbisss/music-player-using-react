import { createContext, useContext, useEffect, useState } from "react";

const MusicContext = createContext()

const songs = [
    

]

export const MusicProvider = ({children}) => {
    
    const [allSongs, setAllSongs] = useState(songs);
    const [currentTrack, setCurrentTrack] = useState(songs[0]);
    const [CurrentTrackIndex, setCurrentTrackIndex] = useState(0);
    const [currentTime, setCurrentTime] = useState(0);
    const [duration, setDuration] = useState(0);
    const [isPlaying, setisPlaying] = useState(false)
    const [volume, setVolume] = useState(1)
    const [playlists, setPlaylists] = useState([])

    useEffect(() => {
        const savedPlaylists = localStorage.getItem("musicPlayerPlaylists")
        if(savedPlaylists){
            const playlists = JSON.parse(savedPlaylists)
            setPlaylists(playlists)
        }else{
            localStorage.removeItem("musicPlayerPlaylists")
        }
    }, [])
    useEffect(() => {
        if(playlists.length > 0){
            localStorage.setItem("musicPlayerPlaylists", JSON.stringify(playlists))
        }
    }, [playlists])

    const handlePlaySong = (song, index) => {
        setCurrentTrack(song);
        setCurrentTrackIndex(index);
        setisPlaying(false)
    }

    const nextTrack = () => {
        setCurrentTrackIndex((prev) => {
            const nextIndex = (prev + 1) % allSongs.length
            setCurrentTrack(allSongs[nextIndex])
            return nextIndex
        })
        setisPlaying(false)
    }

    const prevTrack = () => {
        setCurrentTrackIndex((prev) => {
            const prevIndex = prev === 0 ? allSongs.length - 1 : prev - 1
            setCurrentTrack(allSongs[prevIndex])
            return prevIndex
        })
        setisPlaying(false)
    }

    const formatTime = (time) => {
        if (isNaN(time) || time === undefined) {
            return "0:00";
        }
        const minutes = Math.floor(time / 60);
        const seconds = Math.floor(time % 60);
        return `${minutes}:${seconds.toString().padStart(2, '0')}`;
    }
    
    const createPlaylist = (name) => {
        const newPlaylist = {
            id: Date.now(),
            name,
            songs: []
        }

        setPlaylists((prev) => [...prev, newPlaylist])
    }

    const deletePlaylist = (playlistId) => {
       setPlaylists((prev) => prev.filter((playlist) => playlist.id !== playlistId))
    }

    const addSongToPlaylist = (playlistId, song) => {
        setPlaylists((prev) => prev.map((playlist) => {
            if(playlist.id === playlistId){
                return {...playlist, songs: [...playlist.songs, song]}
            } else{
                return playlists
            }
        }))
    }

    const play = () => setisPlaying(true)
    const pause = () => setisPlaying(false)

   return<MusicContext.Provider value={{allSongs, handlePlaySong, CurrentTrackIndex, currentTrack, currentTime, setCurrentTime,
         formatTime, duration, setDuration, nextTrack, prevTrack, play, pause, isPlaying, volume,
         setVolume, createPlaylist, playlists, addSongToPlaylist, setCurrentTrack, deletePlaylist}}>{children}</MusicContext.Provider>
}

export const useMusic = () => {
    const contextValue = useContext(MusicContext)
    if(!contextValue){
        throw new Error("useMusic must be used inside of MusicProvider")
    }
    return contextValue
}