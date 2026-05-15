import { useState, useRef } from 'react'
import './App.css'

function App() {
  const [count, setCount] = useState(0)
  const [isPlaying, setIsPlaying] = useState(true) // สถานะการเล่นวิดีโอ/เพลง
  const videoRef = useRef(null) // อ้างอิงถึงตัววิดีโอ

  // ฟังก์ชันสลับการเล่น/หยุด ทั้งวิดีโอและสถานะเพลง
  const togglePlayPause = () => {
    if (isPlaying) {
      videoRef.current.pause()
    } else {
      videoRef.current.play()
    }
    setIsPlaying(!isPlaying)
  }

  return (
    <div className="main-wrapper">
      {/* วิดีโอพื้นหลังพร้อม Ref */}
      <video className="background-video" autoPlay loop muted playsInline ref={videoRef}>
        <source src="/bad_apple.mp4" type="video/mp4" />
      </video>

      <div className="pattern-overlay"></div>

      {/* --- ส่วนที่ 1: แดชบอร์ดกลาง (Professional Redesign) --- */}
      <div className="hero-container">
        <div className="professional-card">
          <div className="card-header">
            <div className="status-indicator">
              <span className={`status-dot ${isPlaying ? 'active' : 'paused'}`}></span>
              {isPlaying ? 'SYSTEM LIVE' : 'SYSTEM PAUSED'}
            </div>
            <span className="serial-number">VITE-REV-2024</span>
          </div>

          <h1 className="main-title">Click Detecting</h1>
          <div className="divider"></div>
          
          <div className="info-grid">
            <div className="info-item">
              <span className="label">CURRENT STATUS</span>
              <span className="value highlight">IDENTIFIED</span>
            </div>
            <div className="info-item">
              <span className="label">ARCHITECTURE</span>
              <span className="value">REACT + VITE</span>
            </div>
          </div>

          <div className="counter-section">
            <span className="counter-label">TOTAL CLICKS</span>
            <div className="counter-display">{count.toString().padStart(2, '0')}</div>
          </div>

          <button className="action-btn" onClick={() => setCount(count + 1)}>
            Click Here
          </button>
        </div>
      </div>

      {/* --- ส่วนที่ 2: เครื่องเล่นเพลงมุมซ้ายล่าง (Custom Control) --- */}
      <div className="premium-player">
        <div className={`cd-wrapper ${isPlaying ? 'spinning' : 'paused'}`}>
          <div className="cd-base">
            <img src="/sakura.jpg" alt="Sakura Cover" className="album-cover" />
            <div className="cd-center"></div>
          </div>
        </div>
        
        <div className="player-content">
          <div className="track-meta">
            <strong className="song-title">さくら</strong>
            <span className="artist-name">ケツメイシ</span>
          </div>
          
          {/* ปุ่มหยุด/เล่น ที่จะหยุดวิดีโอพื้นหลังด้วย */}
          <button className="play-toggle-btn" onClick={togglePlayPause}>
            {isPlaying ? (
              <svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20">
                <path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z"/>
              </svg>
            ) : (
              <svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20">
                <path d="M8 5v14l11-7z"/>
              </svg>
            )}
          </button>
        </div>
      </div>
    </div>
  )
}

export default App