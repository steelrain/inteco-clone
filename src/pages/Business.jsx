import Layout from '../components/Layout'
import PageBanner from '../components/PageBanner'
import { NAV } from '../data/nav'

const ITEMS = NAV.find((n) => n.id === 'business').children

export default function HeatingCooling() {
  return (
    <Layout>
      <PageBanner
        title="지역냉난방 사업"
        section="사업소개"
        current="지역냉난방 사업"
        items={ITEMS}
        image="/pub/images/svisual02.jpg"
      />
      <div className="page-body">
        <h3 className="page-title">지역냉난방 사업</h3>
        <div className="page-inner">
          <div
            className="feature-hero"
            style={{ backgroundImage: "url('/pub/images/img_heating_cooling01.jpg')" }}
          >
            <div className="copy">
              <h3>지역난방의 장점</h3>
              <p>
                지역난방은 일정지역 내에 있는 아파트, 상가, 사무실 등 각종 건물에 개별 열생산 시설을
                설치하지 않고, 집중된 대규모 열원시설에서 경제적으로 생산된 열(온수)을 매설된
                열수송관을 통하여 일괄적으로 공급하는 방법을 말합니다.
              </p>
            </div>
          </div>

          <div className="icon-grid">
            {[
              ['뛰어난 경제성', '자체 열생산시설 교체비, 수선 유지비가 절약됩니다.', '01'],
              ['대기환경 영향 저감', '첨단오염방지설비 설치로 대기 오염물질과 이산화탄소 배출이 감소되어 환경을 개선합니다.', '02'],
              ['편리한 이용', '24시간 일정한 실내 온도 유지 및 온수 사용이 가능합니다.', '03'],
              ['에너지 절약', '열병합발전방식을 통한 지역난방 공급으로 일반 발전에 비하여 에너지 이용효율이 높아집니다.', '04'],
              ['철저한 안전관리', '보일러와 같은 자체 열생산시설과 연료의 저장 및 수송시설이 필요 없어 화재, 폭발, 질식사고의 위험이 없습니다.', '05'],
            ].map(([t, b, n]) => (
              <div className="icon-card" key={t}>
                <img src={`/pub/images/icon_heating_cooling0${n}.svg`} alt="" />
                <strong>{t}</strong>
                <p>{b}</p>
              </div>
            ))}
          </div>

          <div
            className="feature-hero"
            style={{ backgroundImage: "url('/pub/images/bg_cooling.jpg')" }}
          >
            <div className="copy">
              <h3>지역냉방의 장점</h3>
              <p>
                지역냉방은 대규모 열생산시설에서 경제적으로 생산된 온수를 전환설비에서 냉수로 전환하여
                일정구역을 일괄적으로 냉방하는 방식으로 발전소의 여열등 전기 대체 에너지 이용에 의한
                여름철 전력 피크 부하 감소를 가져오는 선진형 냉방시스템입니다.
              </p>
            </div>
          </div>

          <div className="icon-grid cool">
            {[
              ['환경영향 저감', '지구 온난화를 초래하는 온실가스 대신 물을 냉매로 이용하여 환경영향 저감 효과가 있습니다.', '01'],
              ['하절기 전력 부족난 해소', '전력거래소의 급전지시에 즉시 응동 가능한 LNG 발전소의 특성상 하절기 피크부하의 감당에 일익합니다.', '02'],
              ['에너지 이용 효율 극대화', '연료를 사용해 전력과 열을 동시 생산하여 에너지 이용 효율을 극대화하며 소각장, 제철소 등의 여열도 이용합니다.', '03'],
            ].map(([t, b, n]) => (
              <div className="icon-card" key={t}>
                <img src={`/pub/images/icon_heat_cool0${n}.svg`} alt="" />
                <strong>{t}</strong>
                <p>{b}</p>
              </div>
            ))}
          </div>

          <h3 className="page-title" style={{ marginTop: 40 }}>
            시설현황
          </h3>
          <p style={{ textAlign: 'center', marginBottom: 40, color: '#444', fontSize: 18 }}>
            인천종합에너지는 송도국제도시를 비롯 인천 원도심 지역에 이르기까지 보다 많은 시민에게
            고품질의 에너지서비스를 제공하기 위해 노력하고 있습니다.
          </p>

          <div className="stats">
            <div className="stat-card">
              <h4>공급세대 현황 및 목표 (천세대)</h4>
              {[
                ['2023', 82, '60%'],
                ['2030', 130, '95%'],
                ['2036', 137, '100%'],
              ].map(([y, v, w]) => (
                <div className="bar-row" key={y}>
                  <span>{y}</span>
                  <div className="bar-track">
                    <i style={{ width: w }} />
                  </div>
                  <strong>{v}</strong>
                </div>
              ))}
            </div>
            <div className="stat-card">
              <h4>지역 열공급량 현황 및 목표 (천Gcal)</h4>
              {[
                ['2023', '937', '45%'],
                ['2030', '1,910', '93%'],
                ['2036', '2,053', '100%'],
              ].map(([y, v, w]) => (
                <div className="bar-row" key={y}>
                  <span>{y}</span>
                  <div className="bar-track">
                    <i style={{ width: w }} />
                  </div>
                  <strong>{v}</strong>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </Layout>
  )
}
