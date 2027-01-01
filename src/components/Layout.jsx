import { Link } from 'react-router-dom'
import Header from './Header'
import Footer from './Footer'

export default function Layout({ children, onHero = false, lightHero = false, showFloat = true }) {
  return (
    <>
      <div className="skip-links">
        <a href="#gnb">주메뉴 바로가기</a>
        <a href="#mainContent">본문 바로가기</a>
      </div>
      <Header onHero={onHero} lightHero={lightHero} />
      <main id="mainContent">{children}</main>
      <Footer />
      {showFloat ? (
        <div className="floating-btns">
          <Link to="/esg_management/social" className="quick-recruit" title="인재채용">
            인재채용
          </Link>
          <button
            type="button"
            className="quick-top"
            aria-label="맨 위로"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          >
            ↑
          </button>
        </div>
      ) : null}
    </>
  )
}
