import { useMusic } from "../contexts/MusicContext"

export const AllSongs = () => {
    const {allSongs, handlePlaySong, CurrentTrackIndex} = useMusic()

    return <div className="all-songs">
        <h2>All Nadbeyet ({allSongs.length})</h2>
        <div className="songs-grid">
          {allSongs.map((song, key) => (
            <div key={key} 
            className={`song-card ${CurrentTrackIndex === key ? "active":""}`}
             onClick={() => handlePlaySong(song, key)}>
                <div className="song-info">
                    <h3 className="song-title">{song.title}</h3>
                    <p className="song-artist">{song.artist}</p>
                    <span className="song-duration">{song.duration}</span>
                </div>
                <div className="play-button">
                    {CurrentTrackIndex === key ? "♫": "▶"}
                </div>
            </div>
          ))}
        </div>
    </div>
}