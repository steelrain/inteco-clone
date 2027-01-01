import { useState } from 'react'
import { Link } from 'react-router-dom'
import { FAMILY_SITES, NAV } from '../data/nav'

export default function Footer() {
  const [open, setOpen] = useState(false)

  return (
    <footer className="site-footer" role="contentinfo">
      <div className="wrap">
        <div className="left">
          <img className="flogo" src="/pub/images/cndh_flogo.png" alt="청라에너지 주식회사" />
          <div className="fh-tit">
            깨끗한 에너지,
            <br />
            따뜻한 세상
          </div>
          <dl className="cs">
            <dt>TEL</dt>
            <dd>032-565-2800</dd>
          </dl>
          <div className="links">
            <a href="#privacy">
              <strong>개인정보처리방침</strong>
            </a>
            <a href="#terms">이용약관</a>
            <a href="#email">이메일무단수집거부</a>
          </div>
          <div className="address">
            <p>
              인천광역시 검단구 원당대로 1045, 1동901호, 1001호 (원당동, 금호헤리티지7) 우)23450
            </p>
            <p>
              Tel. 032-565-2800 <span>/ Fax. 032-563-8869</span>
            </p>
          </div>
          <div className="copy">Copyright © 2013 Cheongna Energy co., Ltd. ALL RIGHTS RESERVED.</div>
        </div>

        <div className="right">
          <ul className="footer-map">
            {NAV.map((col) => (
              <li key={col.id}>
                <div className="tt">{col.label}</div>
                {col.children.map((child) => (
                  <Link key={`${col.id}-${child.label}`} to={child.to}>
                    {child.label}
                  </Link>
                ))}
              </li>
            ))}
          </ul>

          <div className="family">
            <div className={`family-list ${open ? 'open' : ''}`}>
              {FAMILY_SITES.map((s) => (
                <a key={s.href} href={s.href} target="_blank" rel="noreferrer">
                  {s.label}
                </a>
              ))}
            </div>
            <button type="button" className="family-btn" onClick={() => setOpen((v) => !v)}>
              주주사 사이트 바로가기 <i>↗</i>
            </button>
          </div>
        </div>
      </div>
    </footer>
  )
}
