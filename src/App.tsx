import { useEffect, useState } from 'react'
import { photos } from './photos'

type Chapter = { number: string; date?: string; title: string; kicker: string; paragraphs: string[]; mood: string }

const chapters: Chapter[] = [
  {
    number: '01', date: '14 November 2023', title: 'The day that became my favourite', kicker: 'A day held close', mood: 'warm',
    paragraphs: ['14th November 2023 will always have a special place in my heart. Some days become memories, and some days become a part of who we are. This day will always be one of my favourites.'],
  },
  {
    number: '02', date: '2 January 2024', title: 'The night we became us', kicker: 'Where our story changed', mood: 'rose',
    paragraphs: ['Before that night, we were already becoming something special. But after I proposed to you, something inside me changed. Suddenly, everything felt different in the most beautiful way.', 'I remember how happy I felt. I didn’t know how to explain it, but I knew that you had become someone incredibly special to me.', 'And just like that, we became us.'],
  },
  {
    number: '03', title: 'Growing together', kicker: 'Our beautiful beginning', mood: 'sage',
    paragraphs: ['After that night, we had so many beautiful moments together. We laughed, we made memories, and we built something that became a very special part of my life.', 'Of course, we had our ups and downs too. We weren’t perfect, and we still aren’t. But every moment has been a part of our story.', 'And I wouldn’t want to erase the beautiful memories we made along the way.'],
  },
  {
    number: '04', title: 'Somewhere in Goa, I found you again', kicker: 'The heart remembers', mood: 'sunset',
    paragraphs: ['After everything we had been through, we found ourselves together in Goa.', 'And somewhere in those moments, I realised something I had probably known all along.', 'You had never really left me.', 'You were always there, somewhere inside my heart. Even when things were difficult, even when we were not at our best, a part of me had always belonged to you.', 'I know I do a lot of silly things sometimes. I know I can be difficult too. But Motiu, you have always been so special to me.', 'And you still are.'],
  },
  {
    number: '05', title: 'Thank you for choosing us again', kicker: 'A chance to begin again', mood: 'dawn',
    paragraphs: ['After Goa, you gave me a chance to prove myself again.', 'And I want to thank you for that, Motiu.', 'Thank you for trusting me enough to give us another chance. Thank you for allowing me to show you how much you mean to me.', 'I know I haven’t always been perfect. I know there are things I could have done better.', 'But I want you to know that your decision to give me another chance means more to me than I can explain.', 'I love you so much.', 'I still do.', 'And I always will.'],
  },
  {
    number: '06', title: 'One thing I want you to remember', kicker: 'My promise to you', mood: 'night',
    paragraphs: ['Motiu, I know sometimes you wonder if I will stay. If one day I will leave you.', 'And I wish I could make those worries disappear with just one hug.', 'But until I can do that, I want you to remember something.', 'I am yours, Motiu. Tera hi hoon, tera hi rahunga.', 'I am here because I love you. I want to be here because I choose you.', 'I know we will have difficult days sometimes. I know neither of us is perfect. But I want us to keep choosing each other, keep understanding each other, and keep growing together.', 'You never have to be perfect to be loved by me.', 'You are special to me on your happiest days, and you are special to me on the days when everything feels a little too much.', 'And whenever you need a reminder, come back to this little world.', 'I made it for you.', 'And I made it with all my love.'],
  },
]

const letter = [
  'I know life has been feeling a little heavy lately.',
  'And I wish I could take away every difficult feeling, every worry, and every moment when you feel like you are not enough.',
  'But I hope this little world reminds you of something.',
  'You are so loved.',
  'You are so special.',
  'You have made my life more beautiful in ways I will never fully be able to explain.',
  'From the first time I saw you to the beautiful memories we have made together, you have become such an important part of my life.',
  'Thank you for being you.',
  'Thank you for all the beautiful moments.',
  'Thank you for giving me another chance.',
  'And thank you for being my Motiu.',
  'I love you so much.',
  'I still do.',
  'And I hope we get to make a million more beautiful memories together.',
]

function Lotus({ className = '' }: { className?: string }) {
  return <svg className={`lotus ${className}`} viewBox="0 0 300 230" role="img" aria-label="A softly glowing lotus flower">
    <defs>
      <linearGradient id="petal" x1="0" x2="0.8" y1="0" y2="1"><stop stopColor="#fff5ef"/><stop offset=".52" stopColor="#f2b8ce"/><stop offset="1" stopColor="#bd759f"/></linearGradient>
      <linearGradient id="petalLight" x1="0" x2="0" y1="0" y2="1"><stop stopColor="#fffaf2"/><stop offset=".55" stopColor="#ffdce2"/><stop offset="1" stopColor="#df96b2"/></linearGradient>
      <radialGradient id="glow"><stop stopColor="#ffdca6" stopOpacity=".9"/><stop offset="1" stopColor="#ffdca6" stopOpacity="0"/></radialGradient>
    </defs>
    <ellipse cx="150" cy="184" rx="110" ry="28" fill="url(#glow)" opacity=".66"/>
    <g className="petals-back" fill="url(#petal)">
      <path d="M150 177 C83 143 88 75 150 19 C212 75 217 143 150 177Z" transform="rotate(-61 150 177)"/>
      <path d="M150 177 C83 143 88 75 150 19 C212 75 217 143 150 177Z" transform="rotate(-39 150 177)"/>
      <path d="M150 177 C83 143 88 75 150 19 C212 75 217 143 150 177Z" transform="rotate(-19 150 177)"/>
      <path d="M150 177 C83 143 88 75 150 19 C212 75 217 143 150 177Z"/>
      <path d="M150 177 C83 143 88 75 150 19 C212 75 217 143 150 177Z" transform="rotate(19 150 177)"/>
      <path d="M150 177 C83 143 88 75 150 19 C212 75 217 143 150 177Z" transform="rotate(39 150 177)"/>
      <path d="M150 177 C83 143 88 75 150 19 C212 75 217 143 150 177Z" transform="rotate(61 150 177)"/>
    </g>
    <g className="petals-front" fill="url(#petalLight)" stroke="#ffeced" strokeOpacity=".34" strokeWidth="1.2">
      <path d="M150 180 C112 147 121 95 150 49 C179 95 188 147 150 180Z" transform="rotate(-35 150 180)"/>
      <path d="M150 183 C112 147 122 81 150 38 C178 81 188 147 150 183Z" transform="rotate(-17 150 183)"/>
      <path d="M150 183 C112 147 122 73 150 28 C178 73 188 147 150 183Z"/>
      <path d="M150 183 C112 147 122 81 150 38 C178 81 188 147 150 183Z" transform="rotate(17 150 183)"/>
      <path d="M150 180 C112 147 121 95 150 49 C179 95 188 147 150 180Z" transform="rotate(35 150 180)"/>
    </g>
    <ellipse cx="150" cy="173" rx="55" ry="15" fill="#d99a70" opacity=".9"/>
    <circle cx="150" cy="170" r="8" fill="#fff1b8"/>
  </svg>
}

function StoryText({ paragraphs }: { paragraphs: string[] }) {
  return <div className="story-copy">{paragraphs.map((line, i) => <p key={i}>{line}</p>)}</div>
}

export default function App() {
  const [entered, setEntered] = useState(false)
  const [photoIndex, setPhotoIndex] = useState<number | null>(null)
  const [sparkles, setSparkles] = useState<{ id: number; x: number; y: number }[]>([])

  useEffect(() => {
    if (photoIndex === null) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setPhotoIndex(null)
      if (event.key === 'ArrowRight') setPhotoIndex((i) => i === null ? null : (i + 1) % photos.length)
      if (event.key === 'ArrowLeft') setPhotoIndex((i) => i === null ? null : (i - 1 + photos.length) % photos.length)
    }
    document.addEventListener('keydown', onKey)
    document.body.classList.add('modal-open')
    return () => { document.removeEventListener('keydown', onKey); document.body.classList.remove('modal-open') }
  }, [photoIndex])

  useEffect(() => {
    const move = (event: MouseEvent) => {
      if (window.matchMedia('(pointer: coarse)').matches || Math.random() > 0.36) return
      const id = Date.now() + Math.random()
      setSparkles((items) => [...items.slice(-8), { id, x: event.clientX, y: event.clientY }])
      window.setTimeout(() => setSparkles((items) => items.filter((item) => item.id !== id)), 800)
    }
    window.addEventListener('pointermove', move, { passive: true })
    return () => window.removeEventListener('pointermove', move)
  }, [])

  const enter = () => {
    setEntered(true)
    window.setTimeout(() => document.getElementById('story')?.scrollIntoView({ behavior: 'smooth' }), 120)
  }
  const photo = photoIndex === null ? null : photos[photoIndex]

  return <main className={entered ? 'site entered' : 'site'}>
    <a className="skip-link" href="#story">Skip to our story</a>
    <div className="cursor-sparks" aria-hidden="true">{sparkles.map((spark) => <i key={spark.id} style={{ left: spark.x, top: spark.y }}>✧</i>)}</div>
    <header className="topbar">
      <a className="wordmark" href="#home" aria-label="A little universe for Motiu"><span className="brand-mark">✿</span> a little universe <span className="wordmark-for">for motiu</span></a>
      <nav aria-label="Main navigation"><a href="#story">Our story</a><a href="#memories">Memories</a><a href="#letter">The letter</a></nav>
      <a className="nav-heart" href="#promise" aria-label="Jump to my promise">♡</a>
    </header>

    <section id="home" className={`hero ${entered ? 'hero-left' : ''}`} aria-label="Welcome">
      <div className="sky-grain" aria-hidden="true"/><div className="moon" aria-hidden="true"/>
      <div className="hero-stars" aria-hidden="true">{Array.from({ length: 30 }, (_, i) => <span key={i} style={{ left: `${(i * 37 + 9) % 100}%`, top: `${(i * 53 + 3) % 57}%`, animationDelay: `${(i % 8) * -.7}s` }}>✦</span>)}</div>
      <div className="hero-copy">
        <p className="eyebrow"><span/> A little note, just for you</p>
        <h1>Hey, Motiu <span className="heart-script">♥</span></h1>
        <h2>Welcome to our<br/><em>little universe.</em></h2>
        <p className="hero-intro">Some memories deserve their own little world.<br className="desktop-break"/> So I made one for us.</p>
        <button className="enter-button" onClick={enter}><span>Enter our little world</span><b>↗</b></button>
        <p className="made-by">Made with all my love, by Akshit <span>♡</span></p>
      </div>
      <div className="pond" aria-hidden="true"><div className="water-ripple ripple-one"/><div className="water-ripple ripple-two"/><div className="water-sheen"/></div>
      <div className={`hero-flower ${entered ? 'bloom' : ''}`}><Lotus/></div>
      <div className="floating-petals" aria-hidden="true"><i/><i/><i/><i/><i/><i/></div>
      <a className="scroll-cue" href="#story"><span>Scroll to begin</span><b>↓</b></a>
    </section>

    <section className="intro-strip" id="story"><div className="section-index">A LOVE STORY IN LITTLE CHAPTERS <span>✦</span></div><p>Our story, held gently<br/>in the <em>glow of a lotus garden.</em></p><div className="line-flower">✿</div></section>

    <div className="chapter-list">
      {chapters.map((chapter, i) => <section className={`chapter chapter-${chapter.mood}`} id={i === 5 ? 'promise' : `chapter-${i + 1}`} key={chapter.number}>
        <div className="chapter-inner">
          <div className="chapter-art" aria-hidden="true">
            <div className="art-halo"/><div className="art-orbit orbit-a"/><div className="art-orbit orbit-b"/>
            {i === 3 && <div className="sun-disc"/>}
            <Lotus className={`chapter-lotus lotus-${i + 1}`}/>
            {i === 1 && <Lotus className="chapter-lotus lotus-second"/>}
            {(i === 2 || i === 4 || i === 5) && <div className="waterline"><i/><i/></div>}
            <span className="art-star star-a">✦</span><span className="art-star star-b">✧</span><span className="art-star star-c">·</span>
          </div>
          <div className="chapter-content">
            <div className="chapter-meta"><span className="chapter-num">{chapter.number}</span><span className="chapter-kicker">{chapter.kicker}</span>{chapter.date && <span className="chapter-date">{chapter.date}</span>}</div>
            <h2>{chapter.title}</h2>
            <StoryText paragraphs={chapter.paragraphs}/>
            {i === 1 && <div className="tiny-note">Two little flowers, finding their way closer.</div>}
            {i === 2 && <a className="text-link" href="#memories">Wander through our memories <span>↗</span></a>}
            {i === 4 && <div className="paired-lotus" aria-hidden="true"><Lotus/><Lotus/></div>}
            {i === 5 && <div className="promise-signature">With all my love <span>— Akshit</span></div>}
          </div>
        </div>
      </section>)}
    </div>

    <section className="memory-section" id="memories">
      <div className="memory-heading"><p className="eyebrow"><span/> LITTLE MOMENTS, KEPT CLOSE</p><h2>A scrapbook of <em>us.</em></h2><p className="memory-intro">A few pages from the album. Tap any photo to take a closer look.</p></div>
      <div className="photo-grid">{photos.map((item, i) => <button className={`photo-card photo-card-${i % 8}`} key={item.src} onClick={() => setPhotoIndex(i)} aria-label={`Open memory photo ${i + 1}`}>
        <img src={item.src} alt="A personal photo from the shared album" loading="lazy" decoding="async"/>
        <span className="photo-overlay"><span className="photo-symbol">✧</span><span>And I wouldn’t want to erase the beautiful memories we made along the way.</span><b>Open memory ↗</b></span>
      </button>)}</div>
      <p className="gallery-footnote"><span>✧</span> No dates or captions added — just the photos, as they are.</p>
    </section>

    <section className="letter-section" id="letter">
      <div className="letter-flower" aria-hidden="true"><Lotus/></div><div className="letter-card">
        <p className="eyebrow"><span/> 07 · A LETTER FOR MY MOTIU</p><h2 className="letter-title">Just one more thing, my love</h2><p className="letter-dear">Dear Motiu,</p>
        <div className="letter-copy"><StoryText paragraphs={letter}/></div>
        <p className="letter-always">Always yours,<br/><em>Akshit</em> <span>♥</span></p>
      </div>
      <div className="final-reminder"><span>✦</span><p>Whenever you need a little reminder,<br/>this little world will always be here for you.</p><span>✦</span></div>
      <a className="back-to-top" href="#home">Back to the beginning <span>↑</span></a>
      <footer>MADE WITH ALL MY LOVE <span>✿</span> AKSHIT, FOR MOTIU</footer>
    </section>

    {photo && <div className="lightbox" role="dialog" aria-modal="true" aria-label="Photo viewer" onClick={() => setPhotoIndex(null)}>
      <button className="lightbox-close" onClick={() => setPhotoIndex(null)} aria-label="Close photo viewer">×</button>
      <button className="lightbox-arrow lightbox-prev" onClick={(e) => { e.stopPropagation(); setPhotoIndex((photoIndex! - 1 + photos.length) % photos.length) }} aria-label="Previous photo">‹</button>
      <figure onClick={(e) => e.stopPropagation()}><img src={photo.src} alt="A personal photo from the shared album"/><figcaption><span>And I wouldn’t want to erase the beautiful memories we made along the way.</span><small>{String(photoIndex! + 1).padStart(2, '0')} / {String(photos.length).padStart(2, '0')}</small></figcaption></figure>
      <button className="lightbox-arrow lightbox-next" onClick={(e) => { e.stopPropagation(); setPhotoIndex((photoIndex! + 1) % photos.length) }} aria-label="Next photo">›</button>
    </div>}
  </main>
}
