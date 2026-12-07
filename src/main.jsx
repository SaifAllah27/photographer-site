import React, { useState, useRef, useEffect } from 'react'
import { createRoot } from 'react-dom/client'
import { site, photos } from './data'
import './style.css'

const path = location.pathname.replace(/\/$/, '') || '/'
const page = Object.keys(site.nav).find(name => site.nav[name] === path) || 'Home'
const query = new URLSearchParams(location.search)
const pageUrl = path => path === "/" ? path : path + "/"
const booking = pageUrl(site.nav.Contact)
const gallery = pageUrl(site.nav.Gallery)
const lookup = id => photos.find(photo => photo.id === id)
document.title = [page === 'Home' ? '' : page, site.name + ' ' + site.brand].filter(Boolean).join(' | ')

function Photo({photo, eager}) {
  return <img src={photo.src} alt={photo.alt} loading={eager ? 'eager' : 'lazy'} />
}
function Button({href, children, outline}) {
  return <a className={'button' + (outline ? ' outline' : '')} href={href}>{children}<span aria-hidden="true">↗</span></a>
}
function DevelopingPhoto({photo, eager}) {
  const frame = useRef(null)
  useEffect(() => {
    const element = frame.current
    import('./data/moments.js').then(module => module.mount(element)).catch(() => {})
  }, [])
  return <div className="about-photo" ref={frame} data-moment="picture-develops"><Photo photo={photo} eager={eager}/></div>
}
function Header() {
  const [open,setOpen] = useState(false)
  return <header><div className="wrap bar">
    <a className="wordmark" href="/">{site.name}<small>{site.brand}</small></a>
    <button className="menu" aria-expanded={open} aria-controls="nav" onClick={() => setOpen(!open)}>{open ? site.close : site.menu}</button>
    <nav id="nav" className={open ? 'open' : ''}>{Object.entries(site.nav).map(([name,url]) => <a key={url} href={pageUrl(url)} aria-current={page === name ? 'page' : undefined}>{name}</a>)}</nav>
    <Button href={booking} outline>{site.book}</Button>
  </div></header>
}
function Intro({copy}) {
  return <div className="intro" data-enter><h1>{copy.title}</h1><p>{copy.intro}</p></div>
}
function Home() {
  const copy = site.home
  return <>
    <section className="hero" data-enter><div className="wrap hero-grid">
      <div><p className="location">{site.location}</p><h1>{copy.title}<br/><em>{copy.subtitle}</em></h1><p className="lead">{copy.intro}</p><Button href={gallery}>{copy.action}</Button></div>
      <div className="hero-photo"><Photo photo={lookup(copy.hero)} eager /></div>
    </div></section>
    <section className="featured"><div className="wrap">
      <div className="section-top"><h2>{copy.featured}</h2><a className="text-link" href={gallery}>{copy.action} ↗</a></div>
      <div className="featured-grid">{copy.picks.map(id => {
        const photo = lookup(id)
        return <a key={id} href={gallery+'?category='+encodeURIComponent(photo.category)} aria-label={photo.category}><Photo photo={photo}/></a>
      })}</div>
    </div></section>
    <section className="invitation"><div className="wrap split"><div><h2>{copy.close}</h2><Button href={booking}>{site.book}</Button></div><DevelopingPhoto photo={lookup(copy.closingPhoto)}/></div></section>
  </>
}
function Gallery() {
  const copy = site.gallery
  const [filter,setFilter] = useState(copy.filters.includes(query.get('category')) ? query.get('category') : copy.filters[0])
  const [index,setIndex] = useState(null)
  const dialog = useRef(null)
  const items = filter === copy.filters[0] ? photos : photos.filter(photo => photo.category === filter)
  const step = offset => setIndex(current => (current + offset + items.length) % items.length)
  return <section className="subpage"><div className="wrap">
    <Intro copy={copy}/>
    <div className="filters" aria-label={copy.title}>{copy.filters.map(category => <button key={category} aria-pressed={category === filter} onClick={() => setFilter(category)}>{category}</button>)}</div>
    <div className="masonry">{items.map((photo,i) => <button className={'tile '+photo.crop} key={photo.id} aria-label={copy.open+' — '+photo.alt} onClick={() => {setIndex(i); dialog.current.showModal()}}><Photo photo={photo}/></button>)}</div>
    <dialog ref={dialog} aria-label={copy.title} onClose={() => setIndex(null)} onClick={event => {if (event.target === event.currentTarget) dialog.current.close()}} onKeyDown={event => {
      if (event.key === 'ArrowLeft') step(-1)
      if (event.key === 'ArrowRight') step(1)
    }}>
      {index !== null && <div className="lightbox">
        <button className="dismiss" aria-label={site.close} onClick={() => dialog.current.close()}>×</button>
        <button aria-label={copy.previous} onClick={() => step(-1)}>←</button>
        <Photo photo={items[index]} eager/>
        <button aria-label={copy.next} onClick={() => step(1)}>→</button>
      </div>}
    </dialog>
  </div></section>
}
function About() {
  const copy = site.about
  return <section className="subpage"><div className="wrap split">
    <div><Intro copy={copy}/>{copy.body.map(text => <p className="body-copy" key={text}>{text}</p>)}<Button href={booking}>{site.book}</Button></div>
    <DevelopingPhoto photo={lookup(copy.photo)} eager/>
  </div></section>
}
function Packages() {
  const copy = site.packages
  return <section className="subpage"><div className="wrap"><Intro copy={copy}/>
    <div className="packages">{copy.options.map(([name,price,details]) => <article key={name}>
      <h2>{name}</h2><p className="price" data-assumed>{price} <small>{copy.currency}</small></p>
      <ul>{details.map(detail => <li key={detail}>{detail}</li>)}</ul>
      <a className="text-link" href={booking+'?service='+encodeURIComponent(name)}>{copy.action} ↗</a>
    </article>)}</div>
  </div></section>
}
function Contact() {
  const copy = site.contact
  const [show,setShow] = useState(false)
  const options = site.packages.options.map(([name]) => name)
  function draft(event) {
    event.preventDefault()
    const values = new FormData(event.currentTarget)
    const body = Object.entries(copy.fields).map(([name,label]) => label+': '+(values.get(name)||'—')).join('\n\n')
    location.href = 'mailto:'+copy.email+'?subject='+encodeURIComponent(copy.subject)+'&body='+encodeURIComponent(body)
  }
  return <section className="subpage"><div className="wrap split">
    <div><Intro copy={copy}/>{copy.whatsappNumber
      ? <Button href={'https://wa.me/'+copy.whatsappNumber} outline>{copy.whatsapp}</Button>
      : <button type="button" className="button outline" onClick={() => setShow(true)}>{copy.whatsapp} ↗</button>}
      {show && <p role="status">{copy.unavailable}</p>}
    </div>
    <form onSubmit={draft}>
      <label>{copy.fields.name}<input name="name" autoComplete="name" required/></label>
      <label>{copy.fields.email}<input name="email" type="email" autoComplete="email" required/></label>
      <label>{copy.fields.service}<select name="service" defaultValue={options.includes(query.get('service')) ? query.get('service') : ''} required><option value="" disabled>{copy.choose}</option>{options.map(name => <option key={name}>{name}</option>)}</select></label>
      <label>{copy.fields.date}<input name="date" type="date"/></label>
      <label className="full">{copy.fields.message}<textarea name="message" rows="5" required/></label>
      <div className="full"><button className="button">{copy.send} ↗</button><p className="form-note">{copy.note}</p></div>
    </form>
  </div></section>
}
const Page = {Home,Gallery,About,Packages,Contact}[page]
createRoot(document.getElementById('root')).render(<>
  <a className="skip" href="#main">{site.skip}</a><Header/><main id="main" tabIndex={-1}><Page/></main>
  <footer><div className="wrap footer-grid"><a className="wordmark" href="/">{site.name}<small>{site.brand}</small></a><p>{site.location}</p><a href={site.license}>{site.credit}</a></div></footer>
</>)
