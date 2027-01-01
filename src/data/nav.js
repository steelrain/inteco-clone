export const NAV = [
  {
    id: 'about',
    label: '회사소개',
    to: '/about_us/ceo_greeting',
    children: [
      { label: 'CEO 인사말', to: '/about_us/ceo_greeting' },
      { label: 'VISION', to: '/about_us/vision' },
      { label: '연혁', to: '/about_us/history' },
      { label: '오시는길', to: '/about_us/directions' },
    ],
  },
  {
    id: 'business',
    label: '사업소개',
    to: '/business_introduction/heating_cooling',
    children: [
      { label: '주요사업', to: '/business_introduction/heating_cooling' },
      { label: '지역냉난방효과', to: '/business_introduction/heating_cooling' },
      { label: '시설 및 공급현황', to: '/business_introduction/heating_cooling' },
    ],
  },
  {
    id: 'open',
    label: '홍보/소식',
    to: '/open_management/news',
    children: [
      { label: 'News', to: '/open_management/news' },
      { label: '공지사항', to: '/open_management/notice' },
    ],
  },
  {
    id: 'service',
    label: '고객서비스',
    to: '/service_center/partner',
    children: [
      { label: '공지사항', to: '/open_management/notice' },
      { label: '고객시설물관리', to: '/service_center/qna3' },
      { label: '묻고답하기', to: '/service_center/qna' },
      { label: '열요금표', to: '/service_center/qna4' },
      { label: '공사비부담금 부과기준', to: '/service_center/qna5' },
      { label: '고객서비스', to: '/service_center/partner' },
    ],
  },
  {
    id: 'info',
    label: '정보·입찰',
    to: '/about_us/financial_status3',
    children: [
      { label: '공고', to: '/about_us/financial_status3' },
      { label: '공지사항', to: '/open_management/notice' },
    ],
  },
  {
    id: 'recruit',
    label: '인재채용',
    to: '/esg_management/social',
    children: [
      { label: '인재상', to: '/esg_management/social' },
      { label: '인사·복지', to: '/esg_management/social' },
      { label: '입사가이드', to: '/esg_management/social2' },
    ],
  },
]

export const FAMILY_SITES = [
  { label: '한국서부발전㈜', href: 'https://www.iwest.co.kr/new/docu/main.asp' },
  { label: 'GS에너지', href: 'http://www.gsenergy.co.kr' },
]

export function navItemActive(item, pathname) {
  const match = (to) => pathname === to
  if (match(item.to)) return true
  const walk = (nodes) =>
    (nodes || []).some((child) => match(child.to) || walk(child.children))
  return walk(item.children)
}

export const MEDIA_ITEMS = [
  { id: 1, category: '공지사항', cat: 'notice', year: '2026.', date: '09.10', title: '지역난방 사용자설비 온라인 교육 안내', to: '/open_management/notice' },
  { id: 2, category: '공지사항', cat: 'notice', year: '2026.', date: '07.30', title: '2026년 청렴도 조사결과', to: '/open_management/notice' },
  { id: 3, category: '공고', cat: 'announce', year: '2026.', date: '07.03', title: '2025년도 인천종합에너지(주) 공사비부담금 관리 내역 공고', to: '/about_us/financial_status3' },
  { id: 4, category: '공고', cat: 'announce', year: '2026.', date: '07.03', title: '2024년도 인천종합에너지(주) 공사비부담금 관리 내역 공고', to: '/about_us/financial_status3' },
  { id: 5, category: '공지사항', cat: 'notice', year: '2026.', date: '07.01', title: '2026년도 2분기 안전보건 투자실적 현황', to: '/open_management/notice' },
  { id: 6, category: '보도자료', cat: 'news', year: '2026.', date: '04.13', title: '(전기신문) 위드인천에너지, 취약계층 2909세대 난방비 지원', to: '/open_management/news' },
  { id: 7, category: '보도자료', cat: 'news', year: '2026.', date: '02.13', title: '(송도신문) 인천종합에너지 어르신을 위한 후원과 꾸준한 봉사활동', to: '/open_management/news' },
  { id: 8, category: '보도자료', cat: 'news', year: '2024.', date: '05.31', title: '인천장애인종합복지관 사랑의 물품 나눔', to: '/open_management/news' },
  { id: 9, category: '공지사항', cat: 'notice', year: '2026.', date: '03.03', title: '2026년 동절기 취약계층 지역난방비 지원사업 신청 안내', to: '/open_management/notice' },
  { id: 10, category: '공지사항', cat: 'notice', year: '2026.', date: '02.05', title: '2025년 청렴도 조사결과', to: '/open_management/notice' },
  { id: 11, category: '보도자료', cat: 'news', year: '2023.', date: '05.12', title: '(이투뉴스)인천종합에너지, 폐열회수 활용사례 공유', to: '/open_management/news' },
  { id: 12, category: '보도자료', cat: 'news', year: '2022.', date: '11.07', title: '동구청에 희망나눔 성금 기탁', to: '/open_management/news' },
]

export const NOTICE_ROWS = [
  { num: 9, tag: '안내', title: '지역난방 사용자설비 온라인 교육 안내', file: true, date: '2026.09.10' },
  { num: 8, tag: null, title: '2026년 청렴도 조사결과', file: false, date: '2026.07.30' },
  { num: 7, tag: '기타', title: '2026년도 2분기 안전보건 투자실적 현황', file: false, date: '2026.07.01' },
  { num: 6, tag: '안내', title: '2026년 동절기 취약계층 지역난방비 지원사업 신청 안내', file: false, date: '2026.03.03' },
  { num: 5, tag: null, title: '2025년 청렴도 조사결과', file: false, date: '2026.02.05' },
  { num: 4, tag: null, title: '2026 설 명절 청탁금지법 선물 바로 알기', file: true, date: '2026.01.21' },
  { num: 3, tag: '안내', title: '신규열병합 건설사업 상시 주민설명회 운영 알림', file: false, date: '2025.12.15' },
  { num: 2, tag: '안내', title: '신규 송도열병합 주민설명회 자료', file: true, date: '2025.11.20' },
  { num: 1, tag: '공고', title: '제22기 결산공고', file: true, date: '2025.07.17' },
]

export const HISTORY = [
  { year: '2023', items: [{ month: '5', text: '인천종합에너지(주), 위드인천에너지(주) 지분 100% 인수' }] },
  { year: '2020', items: [{ month: '12', text: '당기순이익 200억 원 달성' }, { month: '1', text: '외부열원 개발 (인천연료전지)' }] },
  { year: '2019', items: [{ month: '3', text: '외부열원 개발 (SK인천석화)' }] },
  { year: '2018', items: [{ month: '7', text: 'GS에너지(주), 게르부아(유) 지분 20% 인수' }] },
  { year: '2015', items: [{ month: '4', text: 'GS그룹 편입, 흑자 전환' }, { month: '3', text: '게르부아(유), GS에너지(주) 지분 20% 인수' }, { month: '3', text: 'GS에너지(주), 한국지역난방공사 지분 50% 인수' }] },
  { year: '2014', items: [{ month: '12', text: 'GS에너지(주), (주)삼천리 지분 20% 인수' }] },
  { year: '2010', items: [{ month: '4', text: '열병합발전소 시운전 완료 및 상업운전 개시' }] },
  { year: '2009', items: [{ month: '11', text: '열병합발전소 종합준공' }] },
  { year: '2007', items: [{ month: '4', text: '열병합발전소 건설공사 착공' }] },
  { year: '2005', items: [{ month: '12', text: '한국지역난방공사, 인천시, (주)삼천리 합작투자계약 체결' }] },
  { year: '2004', items: [{ month: '6', text: '인천종합에너지(주) 합작법인 설립' }] },
  { year: '2003', items: [{ month: '9', text: '집단에너지사업 허가(산업통상자원부)' }] },
]
