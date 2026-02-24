import React, { useState, useRef, useEffect } from 'react';
import { Play, Pause, Heart, SkipForward, SkipBack, Volume2, Music, Sparkles } from 'lucide-react';
import './App.css';

const songs = [
  {
    id: 1,
    title: 'Саруул дулаан',
    artist: 'Монгол уламжлал',
    cover: 'https://images.unsplash.com/photo-1518609878373-06d740f60d8b?w=400&h=400&fit=crop',
    color: '#ff7eb3',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3'
  },
  {
    id: 2,
    title: 'Миний хайр',
    artist: 'Энгийн хөгжим',
    cover: 'https://images.unsplash.com/photo-1511556532299-8f662fc26c06?w=400&h=400&fit=crop',
    color: '#ff758c',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3'
  },
  {
    id: 3,
    title: 'Гэрэлт цэнхэр',
    artist: 'Аялгуу',
    cover: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=400&h=400&fit=crop',
    color: '#8e9eab',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3'
  },
  {
    id: 4,
    title: 'Шөнийн од',
    artist: 'Танхим',
    cover: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=400&h=400&fit=crop',
    color: '#b224ef',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3'
  }
];

function App() {
  const [currentSong, setCurrentSong] = useState(songs[0]);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [likedSongs, setLikedSongs] = useState(new Set());
  const [showHearts, setShowHearts] = useState(false);
  
  const audioRef = useRef(null);

  useEffect(() => {
    if (isPlaying) {
      audioRef.current?.play();
      setShowHearts(true);
      const timer = setTimeout(() => setShowHearts(false), 2000);
      return () => clearTimeout(timer);
    } else {
      audioRef.current?.pause();
    }
  }, [isPlaying, currentSong]);

  const togglePlay = () => setIsPlaying(!isPlaying);

  const handleTimeUpdate = () => {
    const duration = audioRef.current?.duration;
    const currentTime = audioRef.current?.currentTime;
    if (duration) {
      setProgress((currentTime / duration) * 100);
    }
  };

  const handleProgressClick = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const percentage = x / rect.width;
    const duration = audioRef.current?.duration;
    if (duration) {
      audioRef.current.currentTime = percentage * duration;
    }
  };

  const playSong = (song) => {
    if (currentSong.id === song.id) {
      togglePlay();
    } else {
      setCurrentSong(song);
      setIsPlaying(true);
      setProgress(0);
    }
  };

  const nextSong = () => {
    const currentIndex = songs.findIndex(s => s.id === currentSong.id);
    const nextIndex = (currentIndex + 1) % songs.length;
    setCurrentSong(songs[nextIndex]);
    setIsPlaying(true);
  };

  const prevSong = () => {
    const currentIndex = songs.findIndex(s => s.id === currentSong.id);
    const prevIndex = (currentIndex - 1 + songs.length) % songs.length;
    setCurrentSong(songs[prevIndex]);
    setIsPlaying(true);
  };

  const toggleLike = (id, e) => {
    e.stopPropagation();
    const newLikes = new Set(likedSongs);
    if (newLikes.has(id)) {
      newLikes.delete(id);
    } else {
      newLikes.add(id);
      const btn = e.currentTarget;
      btn.style.transform = 'scale(1.2)';
      setTimeout(() => btn.style.transform = 'scale(1)', 200);
    }
    setLikedSongs(newLikes);
  };

  return (
    <div className="app">
      <div className="bg-gradient" />
      
      {showHearts && (
        <div className="floating-hearts">
          {[...Array(6)].map((_, i) => (
            <Heart key={i} className="floating-heart" style={{ left: `${20 + Math.random() * 60}%`, animationDelay: `${Math.random() * 0.5}s` }} />
          ))}
        </div>
      )}

      <header className="header">
        <h1 className="logo">
          <Music className="logo-icon" />
          <span className="logo-text">Love Lan</span>
        </h1>
        <p className="tagline">Чамдаа зориулсан хайрын эгшиг <Sparkles size={16} /></p>
      </header>

      <main className="main">
        <div className="content-wrapper">
          <section className="player-section">
            <div className={`album-art-container ${isPlaying ? 'playing' : ''}`}>
              <div 
                className="album-art"
                style={{ backgroundImage: `url(${currentSong.cover})`, boxShadow: `0 20px 50px -10px ${currentSong.color}66` }}
              >
                <div className="album-center-hole" />
              </div>
            </div>
            
            <div className="now-playing-info">
              <h2>{currentSong.title}</h2>
              <p>{currentSong.artist}</p>
            </div>

            <div className="controls-container">
              <div className="progress-bar-container" onClick={handleProgressClick}>
                <div className="progress-bar-bg">
                  <div className="progress-bar-fill" style={{ width: `${progress}%`, background: currentSong.color }} />
                </div>
              </div>

              <div className="main-controls">
                <button className="control-btn" onClick={prevSong}><SkipBack /></button>
                <button className="play-btn" onClick={togglePlay} style={{ backgroundColor: currentSong.color }}>
                  {isPlaying ? <Pause fill="currentColor" /> : <Play fill="currentColor" className="play-icon-offset" />}
                </button>
                <button className="control-btn" onClick={nextSong}><SkipForward /></button>
              </div>
            </div>
          </section>

          <section className="playlist-section">
            <div className="playlist-header">
              <h3>Миний дурласан дуунууд</h3>
              <Volume2 className="volume-icon" size={20} />
            </div>
            
            <div className="playlist">
              {songs.map((song) => (
                <div
                  key={song.id}
                  className={`song-item ${currentSong.id === song.id ? 'active' : ''}`}
                  onClick={() => playSong(song)}
                >
                  <div className="song-item-cover" style={{ backgroundImage: `url(${song.cover})` }}>
                    {currentSong.id === song.id && isPlaying && <div className="playing-indicator" />}
                  </div>
                  <div className="song-item-info">
                    <h4>{song.title}</h4>
                    <p>{song.artist}</p>
                  </div>
                  <button 
                    className={`like-btn ${likedSongs.has(song.id) ? 'liked' : ''}`}
                    onClick={(e) => toggleLike(song.id, e)}
                  >
                    <Heart fill={likedSongs.has(song.id) ? "var(--heart-color)" : "none"} />
                  </button>
                </div>
              ))}
            </div>
          </section>
        </div>
      </main>

      <audio
        ref={audioRef}
        src={currentSong.url}
        onTimeUpdate={handleTimeUpdate}
        onEnded={nextSong}
      />
    </div>
  );
}

export default App;
