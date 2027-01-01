import Layout from '../components/Layout'
import PageBanner from '../components/PageBanner'
import { NAV } from '../data/nav'

const SERVICE = NAV.find((n) => n.id === 'service')
const ITEMS = SERVICE.children.map(({ label, to }) => ({ label, to }))

export function Partner() {
  return (
    <Layout>
      <PageBanner
        title="고객지원"
        section="고객서비스"
        current="고객지원"
        items={ITEMS}
        image="/pub/images/svisual0501.png"
      />
      <div className="page-body">
        <h3 className="page-title">고객지원</h3>
        <div className="page-inner">
          <div className="partner-card">
            <div className="copy">
              <p>
                고객지원 바로가기 메뉴클릭 시 에너지바우처, 관리사무소마당, 각종 서식 및 자료 등을
                조회하실 수 있습니다.
              </p>
              <a
                className="btn-outline"
                href="http://cscenter.e-inteco.co.kr/inteco/"
                target="_blank"
                rel="noreferrer"
              >
                고객지원 바로가기
              </a>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  )
}

export function Qna() {
  const faqs = [
    ['지역난방 요금은 어떻게 산정되나요?', '사용량과 기본요금, 연료비 연동요금 등을 기준으로 산정됩니다.'],
    ['난방이 약할 때는 어디에 문의하나요?', '관리사무소 또는 열친구(1577-1079)로 문의해 주세요.'],
    ['공사비부담금이란 무엇인가요?', '신규 공급을 위한 열배관 등 인프라 설치 비용 분담금입니다.'],
  ]
  return (
    <Layout>
      <PageBanner
        title="질문과 답변"
        section="고객서비스"
        current="질문과 답변"
        items={ITEMS}
        image="/pub/images/svisual0501.png"
      />
      <div className="page-body">
        <h3 className="page-title">자주 묻는 질문</h3>
        <div className="page-inner">
          {faqs.map(([q, a]) => (
            <details
              key={q}
              style={{
                borderBottom: '1px solid #ebebeb',
                padding: '22px 8px',
                color: '#333',
              }}
            >
              <summary style={{ fontWeight: 700, fontSize: 18, cursor: 'pointer' }}>{q}</summary>
              <p style={{ marginTop: 12, lineHeight: 1.7, color: '#555' }}>{a}</p>
            </details>
          ))}
          <div className="stub-note" style={{ marginTop: 40 }}>
            문의하기 / 사용 및 관리요령 / 요금·공사비 시뮬레이션 상세 기능은 원본 고객센터를 참고하세요.
          </div>
        </div>
      </div>
    </Layout>
  )
}

export function CyberTour() {
  return (
    <Layout>
      <PageBanner
        title="사이버투어"
        section="사이버투어"
        current="사이버투어"
        items={[{ label: '사이버투어', to: '/cyber_power_plant/tour' }]}
        image="/pub/images/svisual0601.jpg"
      />
      <div className="page-body">
        <h3 className="page-title">사이버투어</h3>
        <div className="page-inner">
          <div className="stub-note">
            원본의 인터랙티브 발전소 투어는 고해상도 파노라마/플래시 계열 콘텐츠입니다. 복제본에서는
            안내 페이지만 제공하며, 실제 투어는{' '}
            <a href="https://www.e-inteco.co.kr/cyber_power_plant/tour.php" target="_blank" rel="noreferrer">
              원본 사이트
            </a>
            에서 이용할 수 있습니다.
          </div>
        </div>
      </div>
    </Layout>
  )
}
