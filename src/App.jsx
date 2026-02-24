import React, { useState, useRef, useEffect } from 'react';
import { Heart, Sparkles, Volume2, VolumeX, ArrowRight, Stars } from 'lucide-react';
import './App.css';

function App() {
  const [step, setStep] = useState(0);
  const [noPosition, setNoPosition] = useState({ x: 0, y: 0, absolute: false });
  const [isMuted, setIsMuted] = useState(false);
  const audioRef = useRef(null);

  const startExperience = () => {
    setStep(1);
    // Play backround music
    if (audioRef.current) {
      audioRef.current.volume = 0.5;
      audioRef.current.play().catch(e => console.log("Audio play failed", e));
    }
  };

  const nextStep = () => {
    setStep(s => s + 1);
  };

  const handleNoHover = () => {
    // Generate random coordinates inside the viewport
    const maxX = window.innerWidth - 150;
    const maxY = window.innerHeight - 80;
    const x = Math.max(20, Math.random() * maxX);
    const y = Math.max(20, Math.random() * maxY);
    setNoPosition({ x, y, absolute: true });
  };

  const toggleMute = () => {
    setIsMuted(!isMuted);
    if (audioRef.current) {
      audioRef.current.muted = !isMuted;
    }
  };

  return (
    <div className="app">
      <div className="bg-gradient" />

      {/* Dynamic Background Stars */}
      <div className="stars-container">
        {[...Array(25)].map((_, i) => (
          <div key={i} className="star" style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            animationDelay: `${Math.random() * 4}s`,
            animationDuration: `${3 + Math.random() * 3}s`
          }} />
        ))}
      </div>

      <header className="header-nav">
        {step > 0 && (
          <button onClick={toggleMute} className="icon-btn mute-btn">
            {isMuted ? <VolumeX size={22} /> : <Volume2 size={22} />}
          </button>
        )}
      </header>

      <main className="main-content">
        <div className="glass-card">
          {step === 0 && (
            <div className="scene fade-in">
              <h1>Сайн уу? 👋</h1>
              <p>Чамайг ингээд ороод ирнэ гэж мэдэж байлаа...</p>
              <button className="primary-btn mt-4" onClick={startExperience}>
                Юу юм бэ? <ArrowRight size={20} />
              </button>
            </div>
          )}

          {step === 1 && (
            <div className="scene fade-in">
              <h2>Тэгэхээр, чамд нэг зүйл хэлэх гэсэн юм... 🫣</h2>
              <button className="primary-btn mt-6" onClick={nextStep}>
                Аанхан, сонсож байна
              </button>
            </div>
          )}

          {step === 2 && (
            <div className="scene fade-in">
              <h2>Чи ер нь их ядаргаатай хүн юмаа... 😤</h2>
              <button className="primary-btn mt-6" onClick={nextStep}>
                Яагаад ээ? 😳
              </button>
            </div>
          )}

          {step === 3 && (
            <div className="scene fade-in">
              <h2>Яах юү байх вэ дээ...</h2>
              <p className="highlight-text">Өдөр шөнөгүй миний бодол дотор гүйгээд завгүй байх юм... 😉✨</p>
              <div className="floating-heart-container">
                <Heart className="beating-heart" fill="#ff4b72" color="#ff4b72" size={80} />
              </div>
              <button className="primary-btn mt-6" onClick={nextStep}>
                Хха, заза цаашаа 🤭
              </button>
            </div>
          )}

          {step === 4 && (
            <div className="scene fade-in">
              <h2>За тоглосон юм аа... Гэхдээ жинхнээсээ нэг зүйл асуух гэсэн юм... 🥺</h2>
              <button className="primary-btn mt-6" onClick={nextStep}>
                За тэгээд юу юм?
              </button>
            </div>
          )}

          {step === 5 && (
            <div className="scene fade-in question-scene">
              <h2 className="mb-4">Энэ амралтын өдрөөр надтай хамт кофе ууж, гоё гадуур алхах уу? ☕️🤍</h2>
              <div className="action-buttons">
                <button className="yes-btn" onClick={nextStep}>
                  Тэгье ээ! 🥰
                </button>
                <button
                  className="no-btn"
                  onMouseEnter={handleNoHover}
                  onClick={handleNoHover}
                  style={
                    noPosition.absolute
                      ? { position: 'fixed', left: `${noPosition.x}px`, top: `${noPosition.y}px`, zIndex: 100 }
                      : {}
                  }
                >
                  Үгүй шд ссс
                </button>
              </div>
            </div>
          )}

          {step === 6 && (
            <div className="scene fade-in success-scene">
              <div className="success-icon-wrapper">
                <Stars fill="#ff7eb3" color="#ff7eb3" size={80} className="spinning-stars" />
              </div>
              <h2>Еэе! Тохирлоо шүү! 🎉</h2>
              <p className="mt-2">Би чам руу мессеж бичээд цагаа тохиролцъё... Хамтдаа гоё өдрийг өнгөрөөцгөөе! 💖</p>
            </div>
          )}
        </div>
      </main>

      <audio
        ref={audioRef}
        src="https://www.soundhelix.com/examples/mp3/SoundHelix-Song-8.mp3"
        loop
      />
    </div>
  );
}

export default App;
