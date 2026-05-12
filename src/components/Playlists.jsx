import { useState } from "react"
import { useMusic } from "../contexts/MusicContext"

export const Playlists = () => {
    const [newPlaylistName, setNewPlaylistName] = useState("")
    const [selectedPlaylist, setSelectedPlaylist] = useState(null)
    const [searchQuery, setSearchQuery] = useState("")
    const [showDropDown, setShowDropDown] = useState(false)

    const { playlists, createPlaylist, allSongs, addSongToPlaylist, 
        CurrentTrackIndex,handlePlaySong, deletePlaylist } = useMusic()

    const filteredSongs = allSongs.filter((song) => {
        const matches = song.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                        song.artist.toLowerCase().includes(searchQuery.toLowerCase())

        const isAlreadyInPlaylist = selectedPlaylist?.songs.some(
            (playlistSong) => playlistSong.id === song.id
        )

        return matches && !isAlreadyInPlaylist
       })

    const handleCreatePlaylist = () => {
        if (newPlaylistName.trim()) {
            createPlaylist(newPlaylistName.trim())
            setNewPlaylistName("")
        }
    }

    const handleAddSong = (song) => {
        if(selectedPlaylist){
          addSongToPlaylist(selectedPlaylist.id, song)
          setSearchQuery("")
          setShowDropDown(false)
        }
    }
    
    const handlePlayFromPlaylist = (song) => {
      const globalIndex = allSongs.findIndex((s) => s.id === song.id)
      handlePlaySong(song, globalIndex)
    }

    const deletePlaylistConfirmation = (playlist) => {
        if (window.confirm(`Are you sure you want to delete "${playlist.name}" ?`)){
            deletePlaylist(playlist.id)
        }
    }

    return (
        <div className="playlists">
            <h2>Playlists</h2>

            {/*Create new Playlist */}
            <div className="create-playlist">
                <h3>Create New Playlist</h3>
                <div className="playlist-form">
                    <input type="text" placeholder="Playlist name..."
                        className="playlist-input" onChange={(e) => setNewPlaylistName(e.target.value)}
                        value={newPlaylistName} />
                    <button className="create-btn" onClick={handleCreatePlaylist}>Create</button>
                </div>
            </div>

            {/*Playlists List */}
            <div className="playlists-list">
                {playlists.length === 0 ? (<p className="empty-message">No playlists created yet!</p>) :
                    playlists.map((playlist, key) => (
                        <div className="playlist-item" key={key}>
                            <div className="playlist-header">
                                <h3>{playlist.name}</h3>
                                <div className="playlist-actions">
                                    <button className="delete-playlist-btn" onClick={() => deletePlaylistConfirmation(playlist)}>Delete</button>
                                </div>
                            </div>
                            {/*Add Song Search */}
                            <div className="add-song-section">
                                <div className="search-container">
                                    <input type="text" placeholder="Search nadbeyete to add... "
                                        className="song-search-input" value={
                                            selectedPlaylist?.id === playlist.id ? searchQuery : ""}
                                        onChange={(e) => {
                                            setSearchQuery(e.target.value)
                                            setSelectedPlaylist(playlist)
                                            setShowDropDown(e.target.value.length > 0)
                                        }}
                                        onFocus={(e) => {
                                            e.target.value.length > 0
                                        }}
                                    />
                                    {selectedPlaylist?.id === playlist.id && showDropDown && (
                                        <div className="song-dropdown">
                                          {filteredSongs.length === 0 ? (<div className="dropdown-item no-results">No nadbeyet found</div>)
                                          :(filteredSongs.slice(0, 5).map((song, index) => 
                                          (<div key={index} className="dropdown-item" onClick={() => handleAddSong(song)}>
                                            <span className="song-title">{song.title}</span>
                                            <span className="song-artist">{song.artist}</span>
                                          </div>)))}
                                        </div>
                                    )}
                                </div>
                            </div>
                            <div className="playlist-songs">
                                {playlist.songs.length === 0 ? (<p className="empty-playlist">No nadbeyet in this playlist</p>)
                                :playlist.songs.map((song, key) => (<div key={key} className={`playlist-song ${CurrentTrackIndex === allSongs.findIndex((s) =>   s.id === song.id) ? "active" : ""}`}
                                                                      
                                onClick={() => handlePlayFromPlaylist(song)}>
                                    <div className="song-info">
                                        <span className="song-title">{song.title}</span>
                                        <span className="song-artist">{song.artist}</span>
                                    </div>
                                    <span className="song-duration">{song.duration}</span>
                                </div>))}
                            </div>
                        </div>))}
            </div>
        </div>
    )
}