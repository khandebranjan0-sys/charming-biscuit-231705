import { createFileRoute } from '@tanstack/react-router'
import { useEffect, useRef, useState } from 'react'

export const Route = createFileRoute('/')({
  component: WeddingInvitation,
})

function useCountdown(targetDate: Date) {
  const [timeLeft, setTimeLeft] = useState(() => targetDate.getTime() - Date.now())

  useEffect(() => {
    const interval = setInterval(() => {
      setTimeLeft(targetDate.getTime() - Date.now())
    }, 1000)
    return () => clearInterval(interval)
  }, [targetDate])

  return timeLeft
}

function WeddingInvitation() {
  const weddingDate = new Date('December 20, 2027 19:00:00')
  const timeLeft = useCountdown(weddingDate)
  const audioRef = useRef<HTMLAudioElement>(null)
  const [isPlaying, setIsPlaying] = useState(false)
  const [showPlayBtn, setShowPlayBtn] = useState(false)

  useEffect(() => {
    const audio = audioRef.current
    if (!audio) return
    audio.play().then(() => {
      setIsPlaying(true)
    }).catch(() => {
      setShowPlayBtn(true)
    })
  }, [])

  function toggleMusic() {
    const audio = audioRef.current
    if (!audio) return
    if (isPlaying) {
      audio.pause()
      setIsPlaying(false)
    } else {
      audio.play()
      setIsPlaying(true)
      setShowPlayBtn(false)
    }
  }

  const days = Math.floor(timeLeft / (1000 * 60 * 60 * 24))
  const hours = Math.floor((timeLeft % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60))
  const minutes = Math.floor((timeLeft % (1000 * 60 * 60)) / (1000 * 60))
  const seconds = Math.floor((timeLeft % (1000 * 60)) / 1000)

  return (
    <div className="wedding-page">
      <audio ref={audioRef} loop>
        <source src="/music.mp3" type="audio/mpeg" />
      </audio>

      {showPlayBtn && (
        <button className="music-start-btn" onClick={toggleMusic}>
          🎵 সংগীত শুরু করুন
        </button>
      )}

      <button className="music-toggle-btn" onClick={toggleMusic} title={isPlaying ? 'মিউট করুন' : 'সংগীত চালু করুন'}>
        {isPlaying ? '🔊' : '🔇'}
      </button>

      <div className="card">
        <div className="flower-top">🌸 🌺 🌸</div>

        <h1 className="title">💐 শুভ বিবাহ 💐</h1>

        <img src="/couple.png" alt="Debranjan & Subhra" className="couple-img" />

        <div className="names">
          <div className="name-row">
            <span className="label">বর:</span>
            <span className="name">DEBRANJAN KHAN</span>
          </div>
          <div className="divider">❤️</div>
          <div className="name-row">
            <span className="label">কনে:</span>
            <span className="name">SUBHRA DUTTA</span>
          </div>
        </div>

        <div className="parents">
          <div className="parent-block">
            <p className="parent-title">বরের পিতা-মাতা</p>
            <p>GOPAL CHANDRA KHAN</p>
            <p>& MOYNA KHAN</p>
          </div>
          <div className="parent-block">
            <p className="parent-title">কনের পিতা-মাতা</p>
            <p>ASHIM DUTTA</p>
            <p>& RINA DUTTA</p>
          </div>
        </div>

        <div className="address-block">
          <span className="address-icon">🏡</span>
          <span><b>বর ও কনের ঠিকানা:</b> বল্লভপুর, জেলা — পশ্চিম বর্ধমান</span>
        </div>

        <div className="events">
          <p className="events-title">📋 অনুষ্ঠান সূচি</p>
          <div className="event-row">
            <span>🌿</span>
            <span><b>গায়ে হলুদ:</b> ১৯ ডিসেম্বর ২০২৭</span>
          </div>
          <div className="event-row">
            <span>💍</span>
            <span><b>বিয়ে:</b> ২০ ডিসেম্বর ২০২৭</span>
          </div>
          <div className="event-row">
            <span>🎉</span>
            <span><b>রিসেপশন:</b> ২১ ডিসেম্বর ২০২৭</span>
          </div>
        </div>

        <div className="details">
          <div className="detail-row">
            <span>📅</span>
            <span><b>তারিখ:</b> ২০ ডিসেম্বর ২০২৭</span>
          </div>
          <div className="detail-row">
            <span>⏰</span>
            <span><b>সময়:</b> সন্ধ্যা ৭টা</span>
          </div>
          <div className="detail-row">
            <span>📍</span>
            <span><b>স্থান:</b> Near Digital Hub Computer Training Center</span>
          </div>
        </div>

        <a
          href="https://maps.app.goo.gl/Btq6bvT2Ra6Uwr7U7"
          target="_blank"
          rel="noopener noreferrer"
          className="map-btn"
        >
          📍 মানচিত্রে দেখুন (Google Maps)
        </a>

        <div className="map-embed-wrap">
          <iframe
            title="বিবাহ স্থান"
            src="https://maps.google.com/maps?q=Near+Digital+Hub+Computer+Training+Center&output=embed"
            className="map-embed"
            loading="lazy"
            allowFullScreen
          />
        </div>

        <button className="download-btn" onClick={() => window.print()}>
          ⬇️ নিমন্ত্রণপত্র ডাউনলোড করুন
        </button>

        <div className="regards">
          <p className="regards-text">ইতি,</p>
          <p className="regards-name">খান পরিবার</p>
          <a href="tel:7074280328" className="contact-link">📞 7074280328</a>
        </div>

        <div className="countdown">
          {timeLeft <= 0 ? (
            <span>🎉 আজ শুভ বিবাহ 🎉</span>
          ) : (
            <span>⏳ বাকি আছে: {days} দিন {hours} ঘন্টা {minutes} মিনিট {seconds} সেকেন্ড</span>
          )}
        </div>

        <div className="flower-bottom">🌸 🌺 🌸</div>
      </div>
    </div>
  )
}
