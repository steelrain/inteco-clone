import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { NAV } from '../data/nav'

export default function Header({ onHero = false }) {
  const location = useLocation()
  const [scrolled, setScrolled] = useState(false)
  const [hidden, setHidden] = useState(false)
  const [megaOpen, setMegaOpen] = useState(false)
  const [langOpen, setLangOpen] = useState(false)
  const [sitemapOpen, setSitemapOpen] = useState(false)
  const [activeSitemap, setActiveSitemap] = useState(NAV[0].id)
  const [lastY, setLastY] = useState(0)

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY
      setScrolled(y > 80)
      if (y > 200 && y > lastY) setHidden(true)
      else setHidden(false)
      setLastY(y)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [lastY])

  useEffect(() => {
    setMegaOpen(false)
    setSitemapOpen(false)
    setLangOpen(false)
    window.scrollTo(0, 0)
  }, [location.pathname])

  const activeGroup = NAV.find((n) => n.id === activeSitemap) || NAV[0]

  return (
    <>
      <div className="top-guide">
        <div className="inner">
          <a href="https://www.incheon.go.kr/index" target="_blank" rel="noreferrer">
            <img src="/pub/images/header-theme-logo-incheon-s.png" alt="인천광역시" />
          </a>
        </div>
      </div>

      <header
        className={[
          'site-header',
          onHero || !scrolled ? 'on-hero' : '',
          scrolled ? 'scrolled compact' : '',
          !onHero && !scrolled ? 'over-banner' : '',
          hidden && !megaOpen && !sitemapOpen ? 'hide' : '',
          megaOpen ? 'mega-open' : '',
        ].join(' ')}
        onMouseLeave={() => setMegaOpen(false)}
      >
        <div className="inbox">
          <h1 className="sound-only">인천종합에너지</h1>
          <Link to="/" className="logo" aria-label="인천종합에너지 메인으로 이동" />

          <nav className="gnb" aria-label="주요 메뉴" onMouseEnter={() => setMegaOpen(true)}>
            <ul>
              {NAV.map((item) => (
                <li key={item.id} className={location.pathname.startsWith(item.to.split('/').slice(0, 2).join('/') || item.to) || location.pathname.startsWith(`/${item.to.split('/')[1]}`) ? 'on' : ''}>
                  <Link to={item.to}>
                    <span>{item.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="header-tools">
            <div style={{ position: 'relative' }}>
              <button type="button" className="lang-btn" onClick={() => setLangOpen((v) => !v)} aria-expanded={langOpen}>
                KR
              </button>
              <div className={`lang-dd ${langOpen ? 'open' : ''}`}>
                <button
                  type="button"
                  onClick={() => {
                    alert('준비중입니다')
                    setLangOpen(false)
                  }}
                >
                  EN
                </button>
              </div>
            </div>
            <button
              type="button"
              className="btn-menu"
              title="전체메뉴 열기"
              aria-expanded={sitemapOpen}
              onClick={() => setSitemapOpen(true)}
            >
              {Array.from({ length: 9 }).map((_, i) => (
                <span key={i} />
              ))}
            </button>
          </div>

          <div className="mega" onMouseEnter={() => setMegaOpen(true)}>
            <div className="mega-inner">
              <div className="mega-cols">
                {NAV.map((col) => (
                  <div className="col" key={col.id}>
                    {col.children.map((child) => (
                      <Link
                        key={child.to}
                        to={child.to}
                        className={location.pathname === child.to ? 'active' : ''}
                        onClick={() => setMegaOpen(false)}
                      >
                        {child.label}
                      </Link>
                    ))}
                  </div>
                ))}
              </div>
              <a className="mega-cs" href="http://cscenter.e-inteco.co.kr/inteco/" target="_blank" rel="noreferrer">
                <img src="/pub/images/icon_gnb_ai3.svg" alt="" />
                <strong>고객마당</strong>
              </a>
            </div>
          </div>
        </div>
      </header>

      <div className={`sitemap-overlay ${sitemapOpen ? 'open' : ''}`} role="dialog" aria-modal="true">
        <div className="side-img" />
        <div className="panel" style={{ position: 'relative' }}>
          <button type="button" className="sitemap-close" aria-label="전체메뉴 닫기" onClick={() => setSitemapOpen(false)} />
          <div className="top-items">
            {NAV.map((item) => (
              <a
                key={item.id}
                href="#sitemap"
                className={activeSitemap === item.id ? 'active' : ''}
                onClick={(e) => {
                  e.preventDefault()
                  setActiveSitemap(item.id)
                }}
              >
                {item.label}
              </a>
            ))}
          </div>
          <div className="sub-panel">
            {activeGroup.children.map((child) => (
              <div key={child.to}>
                <Link to={child.to} onClick={() => setSitemapOpen(false)}>
                  {child.label}
                </Link>
                {child.children?.length ? (
                  <div className="dep">
                    {child.children.map((dep) => (
                      <Link key={dep.to} to={dep.to} onClick={() => setSitemapOpen(false)}>
                        {dep.label}
                      </Link>
                    ))}
                  </div>
                ) : null}
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  )
}
