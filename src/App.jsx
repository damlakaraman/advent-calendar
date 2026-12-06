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
function Lamp({ side }) {
  return <div className={`street-lamp ${side}`} aria-hidden="true"><div className="lamp-glow"/><div className="lantern"/><div className="lamp-post"/></div>
}
export default function App() {
  const [entered, setEntered] = useState(false)
  const [back, setBack] = useState(false)
  const [snow, setSnow] = useState(true)
  const [opened, setOpened] = useState(readOpened)
  const [selected, setSelected] = useState(null)
  const [preview, setPreview] = useState(false)
  const progress = opened.filter(day => day <= 30).length
  useEffect(() => { try { localStorage.setItem(storageKey, JSON.stringify(opened)) } catch { /* Storage may be unavailable. */ } }, [opened])
  function openDay(day) {
    setSelected(day)
    if (!preview) setOpened(previous => previous.includes(day) ? previous : [...previous, day])
  }
  return <main className={`winter ${snow ? '' : 'snow-off'}`}>
    <div className="stars" aria-hidden="true"/><div className="moon" aria-hidden="true"/>
    <div className="snowfall" aria-hidden="true">{Array.from({ length: 55 }, (_, i) => <i key={i} style={{ '--x': `${(i * 37 + 7) % 100}%`, '--delay': `${-(i % 17)}s`, '--duration': `${9 + i % 10}s`, '--size': `${2 + i % 4}px` }}/>)}</div>
    <header className="topbar"><span className="brand">bizim aralığımız <span>✧</span></span><button className="quiet-button" aria-pressed={snow} onClick={() => setSnow(!snow)}>Kar {snow ? 'açık ❄' : 'kapalı'}</button></header>
    <section className="story-heading"><p className="eyebrow">SANA AYIRDIĞIM KÜÇÜK BİR DÜNYA</p><h1>{entered ? back ? 'Her pencerede biraz biz.' : 'Dışarısı kış, burası biz.' : 'Kış akşamımıza hoş geldin.'}</h1><p>{entered ? back ? 'Bir pencere seç. İçinde sana ait bir şey var.' : 'Işıklar yanıyor. Hikâyemiz evin diğer tarafında seni bekliyor.' : 'Kar usulca yağarken, sana küçük bir hikâye hazırladım.'}</p></section>
    <section className={`scene ${back ? 'back-view' : ''}`} aria-label={back ? 'Sürpriz takviminin bulunduğu arka cephe' : 'Karlı sokaktaki sıcak apartman'}>
      <div className="distant-house one" aria-hidden="true"/><div className="distant-house two" aria-hidden="true"/>
      <Lamp side="left"/><Lamp side="right"/>
      <div className="house" key={back ? 'back' : 'front'}>
        <div className="chimney" aria-hidden="true"><span/><span/><span/></div><div className="roof" aria-hidden="true"/>
        <div className="fairy-lights" aria-hidden="true">{Array.from({ length: 19 }, (_, i) => <i key={i}/>)}</div>
        <div className="house-sign">{back ? 'les petits bonheurs · küçük mutluluklar' : 'bir kış hikâyesi'}</div>
        {back ? <div className="calendar-windows">{titles.map((title, i) => <button key={title} className={`window calendar-window ${opened.includes(i + 1) ? 'opened' : ''} ${i === 7 ? 'birthday-window' : ''}`} onClick={() => openDay(i + 1)} aria-label={`${i + 1}. pencere${i === 7 ? ', doğum günü' : ''}${opened.includes(i + 1) ? ', keşfedildi' : ''}`}><span className="shutters"/><span className="day-number">{i + 1}</span>{i === 7 && <span className="ribbon" aria-hidden="true">✧</span>}</button>)}</div> : <div className="front-windows" aria-hidden="true">{Array.from({ length: 12 }, (_, i) => <div className={`window front-window window-${i}`} key={i}><span className="curtain"/></div>)}</div>}
        <div className="ground-floor">{back ? <button className="final-envelope" onClick={() => openDay(31)} aria-label="31 Aralık final zarfını aç">✉ <span>31 · Yeni yıl zarfı</span>{opened.includes(31) && ' ♡'}</button> : <><div className="door"><span className="wreath">❦</span><i/></div><div className="door-step"/></>}</div>
      </div>
      <div className="snowman" aria-hidden="true"><div className="snowman-head"><i/><b/></div><div className="scarf"/><div className="snowman-body">•<br/>•</div><div className="snowman-arm"/></div>
      <div className="pine pine-left" aria-hidden="true">♠</div><div className="pine pine-right" aria-hidden="true">♠</div><div className="snow-ground" aria-hidden="true"/>
    </section>
    <section className="scene-actions">{!entered ? <><button className="primary" onClick={() => setEntered(true)}>İçeri gir</button><button className="text-button" onClick={() => setEntered(true)}>Sessiz devam et</button><p className="sound-note">Piyano ve şömine seslerini sonraki adımda ekleyeceğiz.</p></> : <><button className="primary" onClick={() => setBack(!back)}>{back ? 'Sokağa geri dön' : 'Evin diğer tarafını keşfet'}</button>{back && <><p className="progress" aria-live="polite">30 sürprizden <strong>{progress}</strong>’ini keşfettin.</p><progress value={progress} max="30" aria-label="Keşfedilen sürprizler"/><label className="preview"><input type="checkbox" checked={preview} onChange={e => setPreview(e.target.checked)}/> Hazırlık önizlemesi</label>{preview && <p className="sound-note">Bu modda açtığın pencereler ilerlemeye eklenmez.</p>}</>}</> }</section>
    <footer>Senin için, sevgiyle. <span>♡</span></footer>
    {selected !== null && <Surprise key={selected} day={selected} onClose={() => setSelected(null)}/>}
  </main>
}
