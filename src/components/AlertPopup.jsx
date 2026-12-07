import { useEffect, useState } from 'react'

const KEY = 'inteco_popup_hide_until'

export default function AlertPopup() {
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const until = localStorage.getItem(KEY)
    if (until && Number(until) > Date.now()) return
    setOpen(true)
  }, [])

  if (!open) return null

  const closeToday = () => {
    const end = new Date()
    end.setHours(23, 59, 59, 999)
    localStorage.setItem(KEY, String(end.getTime()))
    setOpen(false)
  }

  return (
    <aside className="alert-popup" role="dialog" aria-label="알림 팝업">
      <div className="body">
        <h3>임직원 사칭 사기 주의 안내</h3>
        <p>
          최근 당사 임직원을 사칭하고, 위조된 명함을 제시하며 접근하는 사기 사례가 확인되어 각별한 주의를
          당부드립니다.
        </p>
        <p>
          <strong>1. 주요 사칭 수법</strong>
        </p>
        <ul>
          <li>· 당사 소속 직원의 성명, 직책, 로고 등을 도용하여 제작한 위조 명함을 휴대폰 메시지로 제시</li>
          <li>· 물품 납품 요청, 선결제(대납) 유도, 계약 체결 빙자, 개인 계좌로의 입금 또는 금품 요구</li>
        </ul>
        <p>
          <strong>2. 당사 공식 업무 원칙</strong>
        </p>
        <p>
          당사는 어떠한 경우에도 개인 명의 계좌로의 입금, 선결제(대납), 현금 결제를 요구하지 않습니다. 모든
          공식 계약 및 발주 업무는 정식 행정 절차와 당사 공식 연락처를 통해서만 진행됩니다.
        </p>
        <p>
          <strong>3. 피해 예방 및 대처 방법</strong>
        </p>
        <p>
          명함을 제시받으신 경우, 명함에 기재된 휴대전화 번호가 아닌 홈페이지에 안내된 당사 공식 대표번호로
          직접 연락하여 재직 여부 및 업무 진위를 반드시 확인하시기 바랍니다.
        </p>
        <p>
          <strong>입금 및 거래 전 반드시 확인해 주세요!</strong>
        </p>
        <p>
          열친구 : <strong>1577-1079</strong>
        </p>
      </div>
      <div className="foot">
        <button type="button" onClick={closeToday}>
          오늘하루 열지않음
        </button>
        <button type="button" onClick={() => setOpen(false)}>
          [닫기]
        </button>
      </div>
    </aside>
  )
}
