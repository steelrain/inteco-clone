import Layout from '../components/Layout'
import PageBanner from '../components/PageBanner'
import { HISTORY, NAV } from '../data/nav'

const ABOUT = NAV.find((n) => n.id === 'about')
const ABOUT_ITEMS = ABOUT.children.map(({ label, to }) => ({ label, to }))

function Shell({ title, current, children }) {
  return (
    <Layout>
      <PageBanner
        title={title}
        section="회사소개"
        current={current}
        items={ABOUT_ITEMS}
        image="/pub/images/svisual01.jpg"
      />
      <div className="page-body">
        <h3 className="page-title">{title}</h3>
        <div className="page-inner">{children}</div>
      </div>
    </Layout>
  )
}

export function CeoGreeting() {
  return (
    <Shell title="CEO 인사말" current="CEO 인사말">
      <div className="greeting">
        <div className="ceo-img">
          <img src="/pub/images/img_ceo.png" alt="대표 전태현" />
        </div>
        <div>
          <p className="lead">
            <span className="green">고객과 함께하는 행복한 에너지 세상</span>을 만들겠습니다.
          </p>
          <div className="rule" />
          <div className="body-copy">
            <p>
              고객 여러분 안녕하십니까? 인천종합에너지는 최근 대내외적인 어려움 속에서도 고객 여러분의
              애정과 격려에 힘입어 지속적인 사업성과를 창출할 수 있었습니다. 고객 여러분께 다시 한 번
              감사의 말씀을 드리며, 앞으로도 인천지역의 쾌적한 생활환경 조성 및 에너지 절약에 기여하기
              위해 다음과 같이 노력하겠습니다.
            </p>
            <b>첫째, 친환경·신재생 에너지 이용확대와 안정적인 열공급을 위한 노력을 지속하겠습니다.</b>
            <b>둘째, 모든 고객과 임직원이 안심할 수 있는 안전한 회사를 만들겠습니다.</b>
            <b>셋째, ESG경영을 통해 사회의 지속가능한 발전에 기여하겠습니다.</b>
            <p style={{ marginTop: 18 }}>
              고객 여러분, 인천종합에너지는 지금 이 순간에도 지역사회와 함께 발전하고 따뜻한 세상을
              만들기 위해 최선을 다하고 있습니다. 더 나은 미래를 향한 인천종합에너지의 발걸음에 여러분의
              따뜻한 관심과 성원을 부탁드립니다.
            </p>
          </div>
          <div className="signature">인천종합에너지(주) 대표 전 태 현</div>
        </div>
      </div>
    </Shell>
  )
}

export function Vision() {
  const values = [
    {
      icon: '/pub/images/icon_core_value01.svg',
      title: 'Confidence',
      tags: '#믿음 #상호존중 #상생',
      body: '서로 믿고 상호존중하며 상생 방안을 찾아 실천한다',
    },
    {
      icon: '/pub/images/icon_core_value02.svg',
      title: 'Communication',
      tags: '#오픈마인드 #소통 #시너지',
      body: '열린 마음으로 고객과 소통하여 시너지를 창출한다',
    },
    {
      icon: '/pub/images/icon_core_value03.svg',
      title: 'Change',
      tags: '#역량강화 #선제적 대응 #함께 성장',
      body: '역량 강화를 통해 변화에 선제적으로 대응하여 함께 성장한다',
    },
    {
      icon: '/pub/images/icon_core_value04.svg',
      title: 'Challenge',
      tags: '#창의적 사고 #가능성에 도전 #성과창출',
      body: '창의적인 사고로 실패를 두려워하지않고 가능성에 도전하여 성과를 창출한다',
    },
  ]

  return (
    <Shell title="비전" current="비전">
      <div style={{ textAlign: 'center' }}>
        <div className="eyebrow poppins" style={{ fontWeight: 600, color: '#222' }}>
          Vision
        </div>
        <div className="vision-pill">Value No.1 Sustainable Clean energy Partner</div>
        <p style={{ fontSize: 20, color: '#333', lineHeight: 1.7 }}>
          깨끗한 에너지 서비스를 통해 고객과 함께 성장하는{' '}
          <span className="green" style={{ color: 'var(--green)', fontWeight: 700 }}>
            친환경 기업
          </span>
          을 만들겠습니다.
        </p>
      </div>
      <div className="vision-band" />
      <h4 style={{ textAlign: 'center', fontSize: 28, color: '#111', marginBottom: 10 }}>CORE VALUE</h4>
      <div className="core-values">
        {values.map((v) => (
          <div className="core-card" key={v.title}>
            <div className="icon">
              <img src={v.icon} alt="" />
            </div>
            <h4>{v.title}</h4>
            <div className="tags">{v.tags}</div>
            <p>{v.body}</p>
          </div>
        ))}
      </div>
    </Shell>
  )
}

export function History() {
  return (
    <Shell title="연혁" current="연혁">
      <div className="history-intro">
        <img src="/pub/images/img_history01.jpg" alt="" />
        <p style={{ fontSize: 20, lineHeight: 1.7, color: '#333' }}>
          인천종합에너지는 인천지역의 지역 냉·난방 공급을 통한 쾌적한 생활환경 조성 및 국가 에너지
          절약에 기여하기 위해 지속적인 노력을 하고 있습니다.
        </p>
      </div>
      <div className="history-layout">
        <div className="sticky-img">
          <img src="/pub/images/img_history02.jpg" alt="" />
        </div>
        <div className="timeline">
          {HISTORY.map((block) => (
            <div className="year-block" key={block.year}>
              <div className="year">{block.year}</div>
              <div>
                {block.items.map((item) => (
                  <div className="item" key={`${block.year}-${item.month}-${item.text}`}>
                    <b>{item.month}</b>
                    <span>{item.text}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </Shell>
  )
}

export function Directions() {
  return (
    <Shell title="찾아오시는 길" current="찾아오시는 길">
      <div className="directions-grid">
        <div className="map-box">
          <iframe
            title="인천종합에너지 지도"
            src="https://map.kakao.com/?q=%EC%9D%B8%EC%B2%9C%EA%B4%91%EC%97%AD%EC%8B%9C%20%EC%97%B0%EC%88%98%EA%B5%AC%20%EC%95%84%EC%B9%B4%EB%8D%B0%EB%AF%B8%EB%A1%9C%2051%EB%B2%88%EA%B8%B8%2037"
            loading="lazy"
          />
        </div>
        <div className="info-card">
          <h3>인천종합에너지 ㈜</h3>
          <div className="addr">
            <div>
              <strong>Address</strong> 인천광역시 연수구 아카데미로 51번길 37
            </div>
            <div>
              <strong>Tel</strong> 1577-1079(열친구)
            </div>
          </div>
          <div className="loc-row">
            <img src="/pub/images/icon_location01.svg" alt="" />
            <div>
              <strong>자동차 이용시</strong>
              <p>남동IC → 남동공단 방향 → 송도국제도시 진입 → 셀트리온 방향 우회전</p>
              <p>문학IC → 문학터널 → 송도2교 → 인천대학교 앞 좌회전</p>
            </div>
          </div>
          <div className="loc-row">
            <img src="/pub/images/icon_location02.svg" alt="" />
            <div>
              <strong>버스 이용시</strong>
              <p>일반버스 6번, 6-1번 (송도공영차고지 하차)</p>
            </div>
          </div>
          <div className="loc-row">
            <img src="/pub/images/icon_location03.svg" alt="" />
            <div>
              <strong>지하철 이용시</strong>
              <p>인천지하철 1호선 지식정보단지역 2번 출구 도보 15분(800m)</p>
            </div>
          </div>
        </div>
      </div>
    </Shell>
  )
}

export function FinancialStub({ title = '경영공시', current = '경영공시' }) {
  return (
    <Shell title={title} current={current}>
      <div className="stub-note">
        이 페이지는 원본 사이트의 경영공시/공고 게시판을 요약한 복제본입니다. 최신 재무·부채관리 및
        공고 원문은{' '}
        <a href="https://www.e-inteco.co.kr/about_us/financial_status2.php" target="_blank" rel="noreferrer">
          e-inteco.co.kr
        </a>
        에서 확인하세요.
      </div>
    </Shell>
  )
}
