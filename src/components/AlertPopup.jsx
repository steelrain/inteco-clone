import { useEffect, useState } from 'react'

const NOTICE_KEY = 'cndh_popup_voucher_notice_hide_until'
const GUIDE_KEY = 'cndh_popup_voucher_guide_hide_until'

function hiddenUntil(key) {
  const until = localStorage.getItem(key)
  return until && Number(until) > Date.now()
}

function hideToday(key) {
  const end = new Date()
  end.setHours(23, 59, 59, 999)
  localStorage.setItem(key, String(end.getTime()))
}

export default function AlertPopup() {
  const [noticeOpen, setNoticeOpen] = useState(false)
  const [guideOpen, setGuideOpen] = useState(false)

  useEffect(() => {
    if (!hiddenUntil(NOTICE_KEY)) setNoticeOpen(true)
    if (!hiddenUntil(GUIDE_KEY)) setGuideOpen(true)
  }, [])

  if (!noticeOpen && !guideOpen) return null

  return (
    <>
      {noticeOpen ? (
        <aside className="alert-popup alert-popup-notice" role="dialog" aria-label="에너지바우처 차감등록 기간 안내">
          <div className="body">
            <a href="http://59.18.101.122:8080/login" target="_blank" rel="noreferrer">
              <img src="/pub/images/cndh_popup_voucher.jpg" alt="에너지바우처 차감등록 기간 안내" />
            </a>
          </div>
          <div className="foot">
            <button
              type="button"
              onClick={() => {
                hideToday(NOTICE_KEY)
                setNoticeOpen(false)
              }}
            >
              오늘 하루 이 창을 열지 않음
            </button>
            <button type="button" onClick={() => setNoticeOpen(false)}>
              [닫기]
            </button>
          </div>
        </aside>
      ) : null}

      {guideOpen ? (
        <aside className="alert-popup alert-popup-guide" role="dialog" aria-label="에너지바우처 차감 등록방법">
          <div className="body">
            <h3>에너지바우처 차감 등록방법 (관리사무소용)</h3>
            <div className="popup-video">
              <iframe
                src="https://drive.google.com/file/d/18bIP5Ct29QUGs_NDCCRovvEG8mththNv/preview"
                title="에너지바우처 차감 등록방법"
                allowFullScreen
              />
            </div>
          </div>
          <div className="foot">
            <button
              type="button"
              onClick={() => {
                hideToday(GUIDE_KEY)
                setGuideOpen(false)
              }}
            >
              오늘 하루 이 창을 열지 않음
            </button>
            <button type="button" onClick={() => setGuideOpen(false)}>
              [닫기]
            </button>
          </div>
        </aside>
      ) : null}
    </>
  )
}
