import { Navigate, Route, Routes } from 'react-router-dom'
import Home from './pages/Home'
import {
  CeoGreeting,
  Directions,
  FinancialStub,
  History,
  Vision,
} from './pages/About'
import HeatingCooling from './pages/Business'
import { EsgStub, PromotionSystem } from './pages/Esg'
import { News, Notice } from './pages/Open'
import { CyberTour, Partner, Qna } from './pages/Service'

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />

      <Route path="/about_us/ceo_greeting" element={<CeoGreeting />} />
      <Route path="/about_us/vision" element={<Vision />} />
      <Route path="/about_us/history" element={<History />} />
      <Route path="/about_us/directions" element={<Directions />} />
      <Route path="/about_us/financial_status2" element={<FinancialStub title="재무·부채관리" current="경영공시" />} />
      <Route path="/about_us/financial_status3" element={<FinancialStub title="공고" current="경영공시" />} />

      <Route path="/business_introduction/heating_cooling" element={<HeatingCooling />} />

      <Route path="/esg_management/promotion_system" element={<PromotionSystem />} />
      <Route path="/esg_management/policy" element={<EsgStub title="ESG 정책" current="ESG 정책" />} />
      <Route path="/esg_management/environmental" element={<EsgStub title="환경경영" current="Environmental" />} />
      <Route path="/esg_management/environmental2" element={<EsgStub title="환경관리" current="Environmental" />} />
      <Route path="/esg_management/environmental3" element={<EsgStub title="기후변화대응" current="Environmental" />} />
      <Route path="/esg_management/social" element={<EsgStub title="인사/복지" current="Social" />} />
      <Route path="/esg_management/social2" element={<EsgStub title="안전보건관리" current="Social" />} />
      <Route path="/esg_management/social3" element={<EsgStub title="고객" current="Social" />} />
      <Route path="/esg_management/social4" element={<EsgStub title="사회공헌" current="Social" />} />
      <Route path="/esg_management/governance" element={<EsgStub title="지배구조" current="Governance" />} />
      <Route path="/esg_management/governance2" element={<EsgStub title="윤리경영" current="Governance" />} />
      <Route
        path="/esg_management/sustainability_report"
        element={<EsgStub title="지속가능경영보고서" current="지속가능경영보고서" />}
      />

      <Route path="/open_management/notice" element={<Notice />} />
      <Route path="/open_management/news" element={<News />} />

      <Route path="/service_center/partner" element={<Partner />} />
      <Route path="/service_center/qna" element={<Qna />} />
      <Route path="/service_center/qna2" element={<Qna />} />
      <Route path="/service_center/qna3" element={<Qna />} />
      <Route path="/service_center/qna4" element={<Qna />} />
      <Route path="/service_center/qna5" element={<Qna />} />

      <Route path="/cyber_power_plant/tour" element={<CyberTour />} />

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}
