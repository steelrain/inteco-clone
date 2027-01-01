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
          <img src="/pub/images/cndh_ceo.png" alt="청라에너지 대표이사 이상현" />
        </div>
        <div>
          <p className="lead">
            뜨거운 사랑과 신뢰를 받는{' '}
            <span className="green">친환경 에너지기업</span>으로 성장해 나가겠습니다.
          </p>
          <div className="rule" />
          <div className="body-copy">
            <p>고객여러분 반갑습니다.</p>
            <p>저희 청라에너지 홈페이지 방문을 진심으로 환영합니다.</p>
            <p>
              청라에너지는 인천·김포권역에 고품질의 냉·난방열을 안정적으로 공급하기 위해 2005년 설립된
              집단에너지 사업체입니다.
            </p>
            <p>
              2008년 3월 김포 장기지구를 시작으로 청라, 김포한강신도시, 루원시티, 검단신도시 등 전
              사업지구에 친환경에너지를 공급하는데 최선을 다하고 있습니다.
            </p>
            <p>
              청라에너지(주) 임직원 모두는 고객의 뜨거운 사랑과 신뢰 속에 지역사회와 함께 성장하는
              친환경기업으로 자리매김할 것을 약속드립니다.
            </p>
            <p>감사합니다.</p>
          </div>
          <div className="signature">
            <img src="/pub/images/cndh_ceo_sign.png" alt="청라에너지 주식회사 대표이사 이상현" />
          </div>
        </div>
      </div>
    </Shell>
  )
}

const VISION_GOALS = [
  '매출 1,500억원 달성',
  '누적열공급 25만가구 돌파',
  '산업재해율 업계최저',
  '대한민국 일자리 으뜸 기업 선정',
]

const VISION_VALUES = [
  '책임감 있는 프로의식',
  '성장을 향한 도전정신',
  '안전을 위한 정도추구',
  '신뢰받는 협력관계',
]

const VISION_STRATEGY = [
  '핵심사업 경쟁력 제고',
  '미래 성장기반 확대',
  '사고요소 완벽제거',
  '상생의 노사관계 실현',
]

const ACTION_GUIDES = [
  {
    title: '책임의식',
    tags: '자기주도, 투명, 합리',
    body: '우리는 각자 주인 된 자세로 모든 일을 투명하고 합리적으로 주도하며 그 결과에 대해 책임진다.',
  },
  {
    title: '전문역량',
    tags: '자기계발, 노하우, 성장',
    body: '우리는 창의적인 사고와 끊임없는 자기계발로 회사와 더불어 성장해 나간다.',
  },
  {
    title: '소통협력',
    tags: '팀워크, 배려, 존중',
    body: '우리는 상호존중을 기초로 공동의 목표를 달성하기 위해 서로 소통하고 협력한다.',
  },
  {
    title: '고객지향',
    tags: '상생, 고객중시, 인정',
    body: '우리는 고품질 에너지를 안정적으로 공급함으로써 고객과 상생 · 공존한다.',
  },
]

const CEO_POLICY = [
  {
    title: '안전 최우선',
    lead: '안정적 열공급을 위한 제반임무 완수',
    items: [
      '안전마인드 확산과 무사고 실현을 위한 선제적 조치',
      '적극적인 유지보수 활동 전개로 설비신뢰도 향상',
      '열배관 건설공사 적기 시행으로 안정적 열공급 기반 조성',
    ],
  },
  {
    title: '혁신과 도전',
    lead: '지속적 체질개선으로 강한기업 지향',
    items: [
      '투자재원의 적기 확보와 재무리스크의 효과적 관리',
      '저가열원 개발 등 원가와 수익에 근거한 新성장동력 확대 발굴',
      '경영효율성 제고를 위한 성과지향 사고 확립, 적극적 업무추진',
    ],
  },
  {
    title: '신뢰와 화합',
    lead: '소통과 조화의 리더십에 기초한 열린경영 실현',
    items: [
      '내부구성원, 주주사, 고객, 유관기관 등과 소통폭 확대',
      '인화단결을 바탕으로 즐겁게 일하는 업무풍토 정착',
      '사회적 책임과 윤리경영에 앞장서는 고품격 기업문화 조성',
    ],
  },
]

function VisionList({ items }) {
  return (
    <ul className="vision-quad">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  )
}

export function Vision() {
  return (
    <Shell title="비전" current="비전">
      <div className="cndh-vision">
        <p className="cndh-vision-lead">깨끗한 에너지 따뜻한 세상, 청라에너지가 만들어갑니다.</p>

        <section className="vision-block">
          <h4>Vision 2030</h4>
          <div className="vision-statement">
            <p>
              <span>기업이념</span>
              안전하고 깨끗한 지역냉난방으로 고객의 행복한 삶에 기여한다
            </p>
            <p>
              <span>비전</span>
              공존의 가치를 높이는 초우량 에너지기업
            </p>
          </div>
          <h5>비전목표</h5>
          <VisionList items={VISION_GOALS} />
          <h5>핵심가치</h5>
          <VisionList items={VISION_VALUES} />
          <h5>전략방향</h5>
          <VisionList items={VISION_STRATEGY} />
        </section>

        <section className="vision-block">
          <h4>사원행동지침</h4>
          <ul className="action-guides">
            {ACTION_GUIDES.map((item) => (
              <li key={item.title}>
                <h5>{item.title}</h5>
                <p className="action-tags">{item.tags}</p>
                <p>{item.body}</p>
              </li>
            ))}
          </ul>
        </section>

        <section className="vision-block">
          <h4>CEO 경영방침</h4>
          <p className="ceo-policy-slogan">“지속가능 성장”</p>
          <ul className="ceo-policy">
            {CEO_POLICY.map((item) => (
              <li key={item.title}>
                <h5>{item.title}</h5>
                <p className="ceo-policy-lead">{item.lead}</p>
                <ul>
                  {item.items.map((line) => (
                    <li key={line}>{line}</li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </Shell>
  )
}

export function History() {
  return (
    <Shell title="연혁" current="연혁">
      <div className="history-intro">
        <img src="/pub/images/img_history01.jpg" alt="" />
        <div>
          <p className="history-kicker">SINCE 2004</p>
          <p className="history-lead">깨끗한 에너지 따뜻한 세상, 청라에너지가 만들어갑니다.</p>
          <p className="history-copy">청라에너지가 지나온 발자취를 확인하실 수 있습니다.</p>
        </div>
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
                  <div
                    className={item.cont ? 'item cont' : 'item'}
                    key={`${block.year}-${item.month}-${item.text}`}
                  >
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
