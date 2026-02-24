import React, { useState, useRef, useEffect } from 'react';
import { Heart, Sparkles, Volume2, VolumeX, ArrowRight, Stars, Coffee, Music, Gift, MessageCircleHeart } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import './App.css';

function App() {
  const [step, setStep] = useState(0);
  const [noPosition, setNoPosition] = useState({ x: 0, y: 0, absolute: false });
  const [isMuted, setIsMuted] = useState(false);
  const [inputText, setInputText] = useState("");
  const audioRef = useRef(null);

  // Play background music
  useEffect(() => {
    if (step > 0 && audioRef.current && !isMuted) {
      audioRef.current.volume = 0.4;
      audioRef.current.play().catch(e => console.log("Audio play failed"));
    }
  }, [step, isMuted]);

  const nextStep = () => setStep(s => s + 1);

  const handleNoHover = () => {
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

  const triggerConfetti = () => {
    const duration = 3000;
    const end = Date.now() + duration;

    const frame = () => {
      confetti({
        particleCount: 5,
        angle: 60,
        spread: 55,
        origin: { x: 0, y: 0.8 },
        colors: ['#ff7eb3', '#ff758c', '#ffffff']
      });
      confetti({
        particleCount: 5,
        angle: 120,
        spread: 55,
        origin: { x: 1, y: 0.8 },
        colors: ['#ff7eb3', '#ff758c', '#ffffff']
      });

      if (Date.now() < end) {
        requestAnimationFrame(frame);
      }
    };
    frame();
  };

  const handleFinalSubmit = (e) => {
    e.preventDefault();
    triggerConfetti();
    nextStep();
  };

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0, y: 30, scale: 0.95 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: { duration: 0.6, type: "spring", bounce: 0.4 }
    },
    exit: { opacity: 0, y: -30, scale: 0.95, transition: { duration: 0.3 } }
  };

  return (
    <div className="app">
      <div className="bg-gradient" />

      {/* Dynamic Background Stars */}
      <div className="stars-container">
        {[...Array(30)].map((_, i) => (
          <div key={i} className="star" style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            animationDelay: `${Math.random() * 5}s`,
            animationDuration: `${3 + Math.random() * 4}s`
          }} />
        ))}
      </div>

      <header className="header-nav">
        {step > 0 && (
          <button onClick={toggleMute} className="icon-btn mute-btn">
            {isMuted ? <VolumeX size={20} /> : <Volume2 size={20} />}
          </button>
        )}
      </header>

      <main className="main-content">
        <div className="glass-card">
          <AnimatePresence mode="wait">

            {step === 0 && (
              <motion.div
                key="step0"
                className="scene"
                variants={containerVariants}
                initial="hidden"
                animate="visible"
                exit="exit"
              >
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.3, type: "spring" }}
                >
                  <MessageCircleHeart className="scene-icon mb-4" size={56} color="#ff7eb3" />
                </motion.div>
                <h1>Сайн уу? 👋</h1>
                <p>Чамайг ингээд ороод ирнэ гэж мэдэж байлаа...</p>
                <p className="small-text my-2">(Аахх, хамар өөд нэг л гоё үнэр үнэртээд байна даа)</p>
                <button className="primary-btn mt-6" onClick={nextStep}>
                  Юу юм бэ? <ArrowRight size={20} />
                </button>
              </motion.div>
            )}

            {step === 1 && (
              <motion.div
                key="step1"
                className="scene"
                variants={containerVariants}
                initial="hidden"
                animate="visible"
                exit="exit"
              >
                <h2>Тэгэхээр, чамд нэг зүйл хэлэх гэсэн юм... 🫣</h2>
                <div className="interactive-dots my-6">
                  <motion.div className="dot" animate={{ y: [0, -10, 0] }} transition={{ repeat: Infinity, duration: 1, delay: 0 }} />
                  <motion.div className="dot" animate={{ y: [0, -10, 0] }} transition={{ repeat: Infinity, duration: 1, delay: 0.2 }} />
                  <motion.div className="dot" animate={{ y: [0, -10, 0] }} transition={{ repeat: Infinity, duration: 1, delay: 0.4 }} />
                </div>
                <button className="secondary-btn mt-2" onClick={nextStep}>
                  Аанхан, сонсож байна
                </button>
              </motion.div>
            )}

            {step === 2 && (
              <motion.div
                key="step2"
                className="scene"
                variants={containerVariants}
                initial="hidden"
                animate="visible"
                exit="exit"
              >
                <h2>Шуудхан хэлье...</h2>
                <p className="highlight-text mb-6">Чи ер нь их ядаргаатай хүн юмаа... 😤</p>
                <div className="options-grid">
                  <button className="outline-btn" onClick={nextStep}>Яагаад ээ? 😳</button>
                  <button className="outline-btn" onClick={nextStep}>Би юу буруу хийсэн юм бэ? 🥺</button>
                </div>
              </motion.div>
            )}

            {step === 3 && (
              <motion.div
                key="step3"
                className="scene"
                variants={containerVariants}
                initial="hidden"
                animate="visible"
                exit="exit"
              >
                <h2>Яах юү байх вэ дээ...</h2>
                <motion.p
                  className="highlight-text big-text"
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.4 }}
                >
                  Өдөр шөнөгүй миний бодол дотор гүйгээд завгүй байх юм... 😉✨
                </motion.p>
                <div className="floating-heart-container">
                  <Heart className="beating-heart" fill="#ff4b72" color="#ff4b72" size={90} />
                </div>
                <button className="primary-btn mt-6" onClick={nextStep}>
                  Хха, заза цаашаа 🤭
                </button>
              </motion.div>
            )}

            {step === 4 && (
              <motion.div
                key="step4"
                className="scene"
                variants={containerVariants}
                initial="hidden"
                animate="visible"
                exit="exit"
              >
                <Gift className="scene-icon mb-4" size={48} color="#ff7eb3" />
                <h2>Гэхдээ жинхнээсээ, нэг зүйл асуух гэсэн юм... 🥺</h2>
                <p className="mt-4 text-muted">Энэ удаад тоглоогүй шүү...</p>
                <button className="secondary-btn mt-6" onClick={nextStep}>
                  За тэгээд юу юм?
                </button>
              </motion.div>
            )}

            {step === 5 && (
              <motion.div
                key="step5"
                className="scene question-scene"
                variants={containerVariants}
                initial="hidden"
                animate="visible"
                exit="exit"
              >
                <Coffee className="scene-icon mb-4" size={48} color="#b48c68" />
                <h2 className="mb-6">Энэ амралтын өдрөөр надтай хамт кофе ууж, ярилцан гоё алхах уу? ☕️🤍</h2>
                <div className="action-buttons mt-4">
                  <button className="yes-btn" onClick={() => { triggerConfetti(); nextStep(); }}>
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
              </motion.div>
            )}

            {step === 6 && (
              <motion.div
                key="step6"
                className="scene form-scene"
                variants={containerVariants}
                initial="hidden"
                animate="visible"
                exit="exit"
              >
                <Stars fill="#ff7eb3" color="#ff7eb3" size={60} className="spinning-stars mb-4" />
                <h2>Тасархай! 😍</h2>
                <p className="mb-6">Тэгвэл яг хэзээ, хаагуур уулзацгаах уу?</p>
                <form className="date-form" onSubmit={handleFinalSubmit}>
                  <div className="input-group">
                    <input
                      type="text"
                      placeholder="Шууд цагаа бичээрэй... (жишээ нь: Хагас сайнд 3 цагаас)"
                      value={inputText}
                      onChange={(e) => setInputText(e.target.value)}
                      required
                    />
                  </div>
                  <button type="submit" className="primary-btn submit-btn">
                    Тохирлоо шүү 🚀
                  </button>
                </form>
              </motion.div>
            )}

            {step === 7 && (
              <motion.div
                key="step7"
                className="scene success-scene"
                variants={containerVariants}
                initial="hidden"
                animate="visible"
                exit="exit"
              >
                <motion.div
                  initial={{ scale: 0, rotate: -180 }}
                  animate={{ scale: 1, rotate: 0 }}
                  transition={{ type: "spring", damping: 10, stiffness: 50 }}
                >
                  <div className="final-heart-wrapper">
                    <Heart fill="#ff4b72" color="#ff4b72" size={80} className="beating-heart" />
                  </div>
                </motion.div>
                <h2>Еэе! Буцахгүй шүү! 🎉</h2>
                <div className="receipt-card mt-6">
                  <div className="receipt-header">Болзооны хуудас 💌</div>
                  <div className="receipt-body">
                    <p><strong>Хэнтэй:</strong> Намайг хамгийн их догдлуулдаг хүнтэй</p>
                    <p><strong>Хэзээ:</strong> {inputText}</p>
                    <p><strong>Төлөвлөгөө:</strong> Хамтдаа гоё дурсамж бүтээх ✨</p>
                  </div>
                </div>
                <p className="mt-8 text-muted text-sm">Одоо би чам руу мессеж бичээд баталгаажуулъя... Баяртай! 💖</p>
              </motion.div>
            )}

          </AnimatePresence>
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
