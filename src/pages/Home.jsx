import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import Layout from '../components/Layout'
import AlertPopup from '../components/AlertPopup'
import { MEDIA_ITEMS } from '../data/nav'

const BIZ_CARDS = [
  {
    n: '01',
    title: '지역 냉난방 사업',
    sub: '경제적이고 친환경적인 열',
    body: '연중 24시간 온수를 공급하는 지역난방은 타 방식 대비 에너지 절감효과가 크며, 지역냉방은 프레온 가스 대신 물을 냉매로 이용해 친환경적입니다.',
    icon: '/pub/images/icon_mc01_01.svg',
    to: '/business_introduction/heating_cooling',
  },
  {
    n: '02',
    title: '시설 및 공급 현황',
    sub: '고품질 에너지 서비스 제공',
    body: '열병합발전소, 첨두부하용 보일러, 자원회수시설 등 에서 경제적으로 생산된 열을 이용하여 난방 및 냉방을 공급하는 차세대 도시기반시설입니다',
    icon: '/pub/images/icon_mc01_02.png',
    to: '/business_introduction/heating_cooling',
  },
  {
    n: '03',
    title: '기후변화 대응',
    sub: '저탄소 녹색 에너지',
    body: '기후변화에 적극 대비하고 정부의 신재생에너지 확대정책에 부응하고자 신재생에너지 사업다각화를 추진하고 있습니다.',
    icon: '/pub/images/icon_mc01_03.png',
    to: '/esg_management/environmental3',
  },
]

export default function Home() {
  const [tab, setTab] = useState('all')
  const [page, setPage] = useState(0)

  const filtered = useMemo(() => {
    if (tab === 'all') return MEDIA_ITEMS
    return MEDIA_ITEMS.filter((m) => m.cat === tab)
  }, [tab])

  const visible = filtered.slice(page * 4, page * 4 + 4)
  const maxPage = Math.max(0, Math.ceil(filtered.length / 4) - 1)

  return (
    <Layout onHero showFloat={false}>
      <AlertPopup />

      <section className="hero">
        <div className="hero-media">
          <video
            id="main_video"
            muted
            autoPlay
            loop
            playsInline
            poster="/pub/images/mvisual.jpg"
          >
            <source src="/pub/images/main_video.mp4" type="video/mp4" />
          </video>
        </div>
        <div className="hero-copy">
          <h2>
            Value No.1
            <br />
            Sustainable Clean
            <br />
            energy Partner
          </h2>
          <p>깨끗한 에너지 서비스를 통해 고객과 함께 성장하는 친환경 기업을 만들겠습니다.</p>
          <div className="hero-controls">
            <div className="hero-progress" aria-hidden="true">
              <i />
            </div>
            <button type="button" className="hero-pause" aria-label="일시정지">
              ❚❚
            </button>
          </div>
        </div>
        <a href="#mcon01" className="gobtm" aria-label="아래로 이동">
          <img src="/pub/images/arrow_gobtm.svg" alt="" />
        </a>
      </section>

      <section className="sec-business" id="mcon01">
        <div className="wrap">
          <div className="sticky-copy">
            <div className="eyebrow poppins">OUR BUSINESS</div>
            <h2 className="sec-title">사업소개</h2>
            <b>지역 냉난방 사업</b>
            <p>
              지역냉난방은 아파트, 상가, 사무실 등 각종 건물이 개별난방시설이나 가스기기/에어컨 등을
              갖추는 대신 집중된 대규모 시설(열병합발전소, 첨두부하용 보일러, 자원회수시설)에서
              경제적으로 생산된 열을 이용하여 난방 및 냉방을 공급하는 차세대 도시기반시설입니다.
            </p>
          </div>
          <div className="biz-cards">
            {BIZ_CARDS.map((card) => (
              <Link className="biz-card" key={card.n} to={card.to}>
                <div className="top">
                  <span>OVERVIEW</span>
                  <span>{card.n}</span>
                </div>
                <div className="icon">
                  <img src={card.icon} alt="" />
                </div>
                <h3>{card.title}</h3>
                <strong>{card.sub}</strong>
                <p>{card.body}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="sec-esg">
        <div className="head">
          <div className="eyebrow poppins">ESG management</div>
          <h2 className="sec-title">ESG 경영</h2>
        </div>
        <div className="esg-tiles">
          <Link to="/esg_management/social" className="esg-tile">
            <img src="/pub/images/img_mc02_02.jpg" alt="" />
            <span>Social</span>
          </Link>
          <Link to="/esg_management/environmental" className="esg-tile">
            <img src="/pub/images/img_mc02_01.jpg" alt="" />
            <span>Environmental</span>
          </Link>
          <Link to="/esg_management/governance" className="esg-tile">
            <img src="/pub/images/img_mc02_03.jpg" alt="" />
            <span>Governance</span>
          </Link>
        </div>

        <div className="esg-expand">
          <div className="big-words" aria-hidden="true">
            <div>Green Value Creation</div>
            <div>SHE</div>
          </div>
          <div className="copy">
            <div className="eyebrow poppins">ESG management</div>
            <h3>ESG 경영</h3>
            <p>
              인천종합에너지는 전임직원과 이해관계자의 안전·환경·보건을 최우선으로 하는 목표와 원칙에
              따라 지속가능경영과 사회적 가치 실현을 위하여 안전·환경·보건 경영방침을 정하고 적극
              실천하고 있습니다.
            </p>
            <div className="label">Environmental</div>
            <Link className="more" to="/esg_management/environmental">
              VIEW MORE →
            </Link>
          </div>
        </div>

        <div className="esg-bottom">
          <Link to="/esg_management/social" className="esg-tile">
            <img src="/pub/images/img_mc02_02.jpg" alt="" />
            <span>Social</span>
          </Link>
          <Link to="/esg_management/governance" className="esg-tile">
            <img src="/pub/images/img_mc02_03.jpg" alt="" />
            <span>Governance</span>
          </Link>
        </div>
      </section>

      <section className="sec-media">
        <div className="head">
          <div>
            <div className="eyebrow poppins">MEDIA</div>
            <h2 className="sec-title">인천종합에너지 소식</h2>
          </div>
          <div>
            <div className="media-tabs">
              {[
                ['all', '전체'],
                ['news', '보도자료'],
                ['notice', '공지사항'],
                ['announce', '공고'],
              ].map(([key, label]) => (
                <button
                  key={key}
                  type="button"
                  className={tab === key ? 'active' : ''}
                  onClick={() => {
                    setTab(key)
                    setPage(0)
                  }}
                >
                  {label}
                </button>
              ))}
            </div>
            <div className="media-nav" style={{ justifyContent: 'flex-end', marginTop: 12 }}>
              <button type="button" aria-label="이전" onClick={() => setPage((p) => Math.max(0, p - 1))}>
                ‹
              </button>
              <button
                type="button"
                aria-label="다음"
                onClick={() => setPage((p) => Math.min(maxPage, p + 1))}
              >
                ›
              </button>
            </div>
          </div>
        </div>

        <div className="media-list">
          {visible.map((item) => (
            <Link className="media-item" key={item.id} to={item.to}>
              <div className="cat-row">
                <span>{item.category}</span>
                <span aria-hidden="true">↗</span>
              </div>
              <div className="year">{item.year}</div>
              <span className="date">{item.date}</span>
              <div className="title">{item.title}</div>
            </Link>
          ))}
        </div>
      </section>
    </Layout>
  )
}
