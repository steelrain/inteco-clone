import Layout from '../components/Layout'
import PageBanner from '../components/PageBanner'
import { NAV } from '../data/nav'

const ESG = NAV.find((n) => n.id === 'recruit') || NAV[0]
const ITEMS = ESG.children.map(({ label, to }) => ({ label, to }))

function Shell({ title, current, image = '/pub/images/svisual0301.jpg', children }) {
  return (
    <Layout>
      <PageBanner title={title} section="ESG 경영" current={current} items={ITEMS} image={image} />
      <div className="page-body">
        <h3 className="page-title">{title}</h3>
        <div className="page-inner">{children}</div>
      </div>
    </Layout>
  )
}

export function PromotionSystem() {
  return (
    <Shell title="ESG협의체 조직도" current="ESG협의체 조직도">
      <div className="org-hero">
        <p>
          인천종합에너지는 사업 운영 과정에서 환경, 안전 이슈의 중요성을 인지하고 2021년부터 GS그룹
          ESG협의체에 참여하고 있습니다.
        </p>
      </div>
      <div className="org-box">
        <div className="node">이사회</div>
        <div>↓</div>
        <div className="node green">ESG 협의체</div>
        <div>↓</div>
        <div className="node">사장단 ((주)GSRM 실)</div>
        <div>↓</div>
        <div className="node blue">각 사 실무진 및 사무국 (10개사)</div>
        <div className="org-chips">
          {[
            'GS 칼텍스',
            'GS 에너지',
            'GS 파워',
            '인천종합에너지',
            'GS 리테일',
            'GS EPS',
            'GS E&R',
            'GS 글로벌',
            'GS 건설',
            '(주)GS',
          ].map((name) => (
            <span key={name} className={name === '인천종합에너지' ? 'hl' : ''}>
              {name}
            </span>
          ))}
        </div>
        <p style={{ color: '#555', marginTop: 20 }}>
          ESG 담당자 오선우 차장 · sustainability@e-inteco.co.kr
        </p>
      </div>
    </Shell>
  )
}

export function EsgStub({ title, current }) {
  return (
    <Shell title={title} current={current}>
      <div className="stub-note">
        <p style={{ marginBottom: 12 }}>
          <strong>{title}</strong> 상세 콘텐츠는 원본 사이트 구조를 따르는 플레이스홀더입니다.
        </p>
        <p>
          원문 확인:{' '}
          <a href={`https://www.e-inteco.co.kr${currentPath(current)}`} target="_blank" rel="noreferrer">
            e-inteco.co.kr
          </a>
        </p>
      </div>
    </Shell>
  )
}

function currentPath(current) {
  const map = {
    'ESG 정책': '/esg_management/policy.php',
    Environmental: '/esg_management/environmental.php',
    환경경영: '/esg_management/environmental.php',
    환경관리: '/esg_management/environmental2.php',
    기후변화대응: '/esg_management/environmental3.php',
    Social: '/esg_management/social.php',
    '인사/복지': '/esg_management/social.php',
    안전보건관리: '/esg_management/social2.php',
    고객: '/esg_management/social3.php',
    사회공헌: '/esg_management/social4.php',
    Governance: '/esg_management/governance.php',
    지배구조: '/esg_management/governance.php',
    윤리경영: '/esg_management/governance2.php',
    지속가능경영보고서: '/esg_management/sustainability_report.php',
  }
  return map[current] || '/esg_management/promotion_system.php'
}
