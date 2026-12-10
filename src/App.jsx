import { useEffect, useRef, useState } from 'react'
import './App.css'

const titles = ['Kış akşamımıza hoş geldin', 'Sende sevdiğim bir şey', 'Bir anımız', 'Sana bir şarkı', 'Sadece bizim bildiğimiz', 'Bir kahve molası', 'Yarına küçük bir not', 'İyi ki doğdun sevgilim!', 'Oyun gecemiz', 'Bizi ne kadar hatırlıyorsun?', 'Sesimden sana', 'Seninle üç hayal', 'Eşini bul', 'Sende hayran olduğum', 'Birbirimize üç soru', 'Bizim şarkılarımız', 'Bir sonraki buluşma', 'Anımızı tamamla', 'Bana seni hatırlatanlar', 'Film gecesi', 'Zor bir gün için', 'Birlikte bir yere', 'Sana küçük bir video', 'Beş küçük iyi ki', 'Bir gün aynı şehirde', 'Gizli kelimemiz', 'Buluşma kuponun', 'En sevdiğim an', 'Yeni yılda birlikte', 'Sana mektubum']
const storageKey = 'our-winter-opened-v1'
function readOpened() {
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey) || '[]')
    return Array.isArray(saved) ? [...new Set(saved.filter(n => Number.isInteger(n) && n >= 1 && n <= 31))] : []
  } catch { return [] }
}
function SceneToggle({ enabled, label, icon, onClick, accessibleLabel }) {
  return <button type="button" className="scene-toggle" aria-pressed={enabled} aria-label={accessibleLabel} onClick={onClick}>
    <span>{label} {enabled ? 'Açık' : 'Kapalı'}</span><span aria-hidden="true">{icon}</span>
  </button>
}
function Bulut() {
  const [phase, setPhase] = useState(0)
  const [named, setNamed] = useState(false)
  const track = useRef(null)
  const mover = useRef(null)
  const phases = ['sit', 'walk', 'groom', 'sleep']
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const timer = window.setTimeout(() => setPhase(previous => (previous + 1) % 4), [4000, 12000, 6500, 14000][phase])
    let movement
    if (phase === 1 && track.current && mover.current) {
      const distance = Math.max(0, track.current.clientWidth - mover.current.clientWidth - 8)
      movement = mover.current.animate([{ transform: 'translateX(0)' }, { transform: `translateX(${distance}px)` }], { duration: 12000, easing: 'linear', fill: 'none' })
    }
    return () => { window.clearTimeout(timer); movement?.cancel() }
  }, [phase])
  useEffect(() => {
    if (!named) return
    const timer = window.setTimeout(() => setNamed(false), 3000)
    return () => window.clearTimeout(timer)
  }, [named])
  return <div ref={track} className={`bulut-stage-v20 bulut-${phases[phase]}`}>
    <div ref={mover} className="bulut-motion-v20" style={{ left: 0, right: 'auto', bottom: 0, top: 'auto' }}><button className={`bulut-cat ${named ? 'show-name' : ''}`} type="button" aria-label="Bulut, krem gövdeli koyu gri yüzlü kedi" onClick={() => setNamed(previous => !previous)}>
      <span className="bulut-name">Bulut</span><span className="bulut-facing" aria-hidden="true"><span className="bulut-sprite"/></span>
    </button></div>
  </div>
}
function Surprise({ day, onClose }) {
  const dialog = useRef(null)
  const [candlesOut, setCandlesOut] = useState(false)
  useEffect(() => {
    const element = dialog.current
    element.showModal()
    return () => element.close()
  }, [])
  return <dialog ref={dialog} className="letter" onCancel={onClose} onClick={event => { if (event.target === event.currentTarget) onClose() }}>
    <button className="close-letter" onClick={onClose} aria-label="Pencereyi kapat">×</button>
    <p className="eyebrow">{day === 31 ? 'YENİ YIL ZARFI' : `${day} ARALIK · BİZİM KIŞ HİKÂYEMİZ`}</p>
    <h2>{day === 31 ? 'Yeni bir yıla, seninle…' : titles[day - 1]}</h2>
    {day === 8 && <><button className="cake" onClick={() => setCandlesOut(true)} aria-label="Doğum günü mumlarını söndür">{candlesOut ? '🍰' : '🎂'}</button><p>{candlesOut ? 'Bir dilek tut. İyi ki varsın! ♡' : 'Bir dilek tut ve mumlara dokun.'}</p></>}
    <div className="letter-body"><p>{day === 1 ? 'Bu evin her penceresinde sana ayırdığım küçük bir yer var. İstediğin pencereyi aç, istediğin anımıza geri dön. Bu kış hikâyesi bizim.' : day === 8 ? 'Bugün bu evin en güzel kutlaması var: senin doğum günün. ♡' : day === 31 ? 'Daha birlikte biriktireceğimiz ne çok güzel an var…' : 'Bu pencereyi bize ait bir anı, küçük bir not ya da sürprizle dolduracağız.'}</p></div>
    <p className="draft-note">İlk sürüm · Kişisel içerik daha sonra eklenecek.</p>
    <button className="primary" onClick={onClose}>Evimize dön</button>
  </dialog>
}
export default function App() {
  const ambience = useRef(null)
  const soundWanted = useRef(false)
  const mediaPlayers = useRef(new Set())
  const playRequest = useRef(0)
  const [soundOn, setSoundOn] = useState(false)
  const [soundError, setSoundError] = useState('')
  async function resumeAmbience() {
    if (!soundWanted.current || mediaPlayers.current.size || !ambience.current) return
    const request = ++playRequest.current
    const player = ambience.current
    player.volume = 0.35
    try {
      await player.play()
      if (!soundWanted.current || mediaPlayers.current.size) player.pause()
    } catch {
      if (request !== playRequest.current) return
      soundWanted.current = false
      setSoundOn(false)
      setSoundError('Ses açılamadı. Dosyayı kontrol edip tekrar dene.')
    }
  }
  function toggleSound() {
    const next = !soundWanted.current
    soundWanted.current = next
    setSoundOn(next)
    setSoundError('')
    if (next) resumeAmbience()
    else {
      playRequest.current += 1
      ambience.current?.pause()
    }
  }
  function handleSurprisePlay(event) {
    const player = event.target
    if (player === ambience.current || !['AUDIO', 'VIDEO'].includes(player.tagName)) return
    mediaPlayers.current.add(player)
    playRequest.current += 1
    ambience.current?.pause()
  }
  function handleSurpriseStop(event) {
    if (!mediaPlayers.current.delete(event.target)) return
    resumeAmbience()
  }
  function closeSurprise() {
    for (const player of mediaPlayers.current) player.pause()
    mediaPlayers.current.clear()
    setSelected(null)
    resumeAmbience()
  }
  useEffect(() => {
    const player = ambience.current
    return () => { player?.pause() }
  }, [])
  const [back, setBack] = useState(false)
  function toggleGarden() {
    setBack(previous => !previous)
  }
  const [snow, setSnow] = useState(true)
  const [opened, setOpened] = useState(readOpened)
  const [colored, setColored] = useState([])
  const [selected, setSelected] = useState(null)
  useEffect(() => { try { localStorage.setItem(storageKey, JSON.stringify(opened)) } catch { /* Storage may be unavailable. */ } }, [opened])
  function openDay(day) {
    setSelected(day)
    setColored(previous => previous.includes(day) ? previous : [...previous, day])
    setOpened(previous => previous.includes(day) ? previous : [...previous, day])
  }
  return <main className={`winter ${snow ? '' : 'snow-off'} ${back ? 'calendar-mode' : 'street-mode'}`} onPlayCapture={handleSurprisePlay} onPauseCapture={handleSurpriseStop} onEndedCapture={handleSurpriseStop} onErrorCapture={handleSurpriseStop}>
    <audio ref={ambience} src="/audio/ambience.mp3" loop preload="none" aria-label="Piyano ve şömine ambiyansı"/>
    
    <div className="snowfall" aria-hidden="true">{Array.from({ length: 55 }, (_, i) => <i key={i} style={{ '--x': `${(i * 37 + 7) % 100}%`, '--delay': `${-(i % 17)}s`, '--duration': `${9 + i % 10}s`, '--size': `${2 + i % 4}px` }}/>)}</div>
    <header className="topbar"><SceneToggle enabled={snow} label="Kar" icon="❄" onClick={() => setSnow(!snow)} accessibleLabel={snow ? 'Karı kapat' : 'Karı aç'}/><SceneToggle enabled={soundOn} label="Ses" icon="♫" onClick={toggleSound} accessibleLabel={soundOn ? 'Arka plan sesini kapat' : 'Arka plan sesini aç'}/>{soundError && <p className="audio-error" role="status">{soundError}</p>}</header>
    <section className="story-heading"><h1>{back ? 'Nereden başlayalım?' : 'Buraya kadar geldiysen…'}</h1><p>{back ? 'İstediğin pencereyi açabilirsin.' : 'Kardan adamın yanındaki tabelaya dokun, Aralık sürprizlerini keşfet.'}</p></section>
    <section className={`scene ${back ? 'back-view' : ''}`} aria-label={back ? 'Sürpriz takviminin bulunduğu arka cephe' : 'Karlı sokaktaki sıcak apartman'}>
      <img className="scene-art" src="/images/winter-village.webp" alt="Karlar altında, ışıklı çamlarla çevrili sıcak bir ev ve komşu evler"/>
      <div className="painted-smoke" aria-hidden="true"><i/><i/><i/></div>
      {back && <div className="calendar-panel"><span className="holiday-garland" aria-hidden="true"/><div className="calendar-windows">{titles.map((title, i) => <button key={title} className={`window calendar-window ${colored.includes(i + 1) ? 'opened' : ''} ${i === 7 ? 'birthday-window' : ''}`} onClick={() => openDay(i + 1)} aria-label={`${i + 1}. pencere${i === 7 ? ', doğum günü' : ''}${colored.includes(i + 1) ? ', bu ziyaretinde açıldı' : ''}`}><span className="shutters"/><span className="day-number">{i + 1}</span>{i === 7 && <span className="ribbon" aria-hidden="true">✧</span>}</button>)}</div><div className="calendar-cat-strip"><Bulut/></div></div>}
    </section>
    <button className={`garden-sign ${back ? 'return-sign' : ''}`} onClick={toggleGarden} aria-label={back ? 'Sokağa dön' : 'Arka bahçedeki takvimi aç'}><img src="/images/garden-sign.webp" alt=""/><span>{back ? 'Sokağa Dön' : 'Arka Bahçe'}</span></button>
    {selected !== null && <Surprise key={selected} day={selected} onClose={closeSurprise}/>}
  </main>
}
