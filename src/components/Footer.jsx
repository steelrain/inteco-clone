import { useState } from 'react'
import { Link } from 'react-router-dom'
import { FAMILY_SITES } from '../data/nav'

export default function Footer() {
  const [open, setOpen] = useState(false)

  return (
    <footer className="site-footer" role="contentinfo">
      <div className="wrap">
        <div className="left">
          <img className="flogo" src="/pub/images/flogo.svg" alt="인천종합에너지주식회사" />
          <div className="fh-tit">
            Value No.1
            <br />
            Sustainable Clean
            <br />
            energy Partner
          </div>
          <dl className="cs">
            <dt>열친구</dt>
            <dd>1577-1079</dd>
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
              인천광역시 연수구 아카데미로 51번길 37 <span>/ Tel. 1577-1079(열친구)</span>
            </p>
          </div>
          <div className="copy">Copyright © 2023 인천종합에너지주식회사. ALL RIGHTS RESERVED.</div>
        </div>

        <div className="right">
          <ul className="footer-map">
            <li>
              <div className="tt">회사소개</div>
              <Link to="/about_us/ceo_greeting">CEO 인사말</Link>
              <Link to="/about_us/vision">비전</Link>
              <Link to="/about_us/history">연혁</Link>
              <Link to="/about_us/financial_status2">경영공시</Link>
              <Link to="/about_us/directions">찾아오시는 길</Link>
            </li>
            <li>
              <div className="tt">사업소개</div>
              <Link to="/business_introduction/heating_cooling">지역냉난방 사업</Link>
            </li>
            <li>
              <div className="tt">ESG 경영</div>
              <Link to="/esg_management/promotion_system">ESG협의체 조직도</Link>
              <Link to="/esg_management/policy">ESG 정책</Link>
              <Link to="/esg_management/environmental">Environmental</Link>
              <Link to="/esg_management/social">Social</Link>
              <Link to="/esg_management/governance">Governance</Link>
              <Link to="/esg_management/sustainability_report">지속가능경영보고서</Link>
            </li>
            <li>
              <div className="tt">열린경영</div>
              <Link to="/open_management/news">보도자료</Link>
              <div className="tt" style={{ marginTop: 18 }}>
                고객지원
              </div>
              <Link to="/service_center/partner">고객지원</Link>
              <Link to="/service_center/qna">질문과 답변</Link>
              <div className="tt" style={{ marginTop: 18 }}>
                사이버투어
              </div>
              <Link to="/cyber_power_plant/tour">사이버투어</Link>
            </li>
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
              패밀리사이트 바로가기 <i>↗</i>
            </button>
          </div>
        </div>
      </div>
    </footer>
  )
}
