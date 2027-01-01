import { useEffect, useRef, useState } from 'react'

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

function clamp(value, min, max) {
  return Math.min(max, Math.max(min, value))
}

function Popup({ id, className, label, title, storageKey, zIndex, onFocus, onClose, children }) {
  const ref = useRef(null)
  const dragRef = useRef(null)
  const [pos, setPos] = useState(null)

  useEffect(() => {
    function keepOnScreen() {
      const el = ref.current
      if (!el) return
      setPos((prev) => {
        if (!prev) return prev
        const rect = el.getBoundingClientRect()
        const maxLeft = Math.max(8, window.innerWidth - rect.width - 8)
        const maxTop = Math.max(8, window.innerHeight - rect.height - 8)
        return {
          left: clamp(prev.left, 8, maxLeft),
          top: clamp(prev.top, 8, maxTop),
        }
      })
    }
    window.addEventListener('resize', keepOnScreen)
    return () => window.removeEventListener('resize', keepOnScreen)
  }, [])

  function startDrag(event) {
    if (event.button !== 0) return
    if (event.target.closest('button, a, iframe')) return
    const el = ref.current
    if (!el) return
    event.preventDefault()
    const rect = el.getBoundingClientRect()
    dragRef.current = {
      dx: event.clientX - rect.left,
      dy: event.clientY - rect.top,
    }
    onFocus(id)

    function moveDrag(moveEvent) {
      if (!dragRef.current || !ref.current) return
      const box = ref.current.getBoundingClientRect()
      const maxLeft = Math.max(8, window.innerWidth - box.width - 8)
      const maxTop = Math.max(8, window.innerHeight - box.height - 8)
      setPos({
        left: clamp(moveEvent.clientX - dragRef.current.dx, 8, maxLeft),
        top: clamp(moveEvent.clientY - dragRef.current.dy, 8, maxTop),
      })
    }

    function endDrag() {
      dragRef.current = null
      window.removeEventListener('pointermove', moveDrag)
      window.removeEventListener('pointerup', endDrag)
      window.removeEventListener('pointercancel', endDrag)
    }

    window.addEventListener('pointermove', moveDrag)
    window.addEventListener('pointerup', endDrag)
    window.addEventListener('pointercancel', endDrag)
    dragRef.current.end = endDrag
  }

  useEffect(() => {
    return () => {
      if (dragRef.current?.end) dragRef.current.end()
    }
  }, [])

  const style = pos
    ? { left: pos.left, top: pos.top, right: 'auto', bottom: 'auto', zIndex }
    : { zIndex }

  return (
    <aside
      ref={ref}
      className={className}
      style={style}
      role="dialog"
      aria-label={label}
      onPointerDown={() => onFocus(id)}
    >
      <div className="dragbar" onPointerDown={startDrag}>
        <span className="drag-label">{title}</span>
        <span className="drag-hint">이동</span>
        <button type="button" className="drag-close" onClick={onClose} aria-label="닫기">
          닫기
        </button>
      </div>
      <div className="body">{children}</div>
      <div className="foot">
        <button
          type="button"
          onClick={() => {
            hideToday(storageKey)
            onClose()
          }}
        >
          오늘 하루 열지 않음
        </button>
        <button type="button" onClick={onClose}>
          닫기
        </button>
      </div>
    </aside>
  )
}

export default function AlertPopup() {
  const [noticeOpen, setNoticeOpen] = useState(false)
  const [guideOpen, setGuideOpen] = useState(false)
  const [front, setFront] = useState('guide')

  useEffect(() => {
    if (!hiddenUntil(NOTICE_KEY)) setNoticeOpen(true)
    if (!hiddenUntil(GUIDE_KEY)) setGuideOpen(true)
  }, [])

  if (!noticeOpen && !guideOpen) return null

  return (
    <>
      {noticeOpen ? (
        <Popup
          id="notice"
          className="alert-popup alert-popup-notice"
          label="에너지바우처 차감등록 기간 안내"
          title="차감등록 기간 안내"
          storageKey={NOTICE_KEY}
          zIndex={front === 'notice' ? 3002 : 3000}
          onFocus={setFront}
          onClose={() => setNoticeOpen(false)}
        >
          <a href="http://59.18.101.122:8080/login" target="_blank" rel="noreferrer">
            <img src="/pub/images/cndh_popup_voucher.jpg" alt="에너지바우처 차감등록 기간 안내" />
          </a>
        </Popup>
      ) : null}

      {guideOpen ? (
        <Popup
          id="guide"
          className="alert-popup alert-popup-guide"
          label="에너지바우처 차감 등록방법"
          title="차감 등록방법"
          storageKey={GUIDE_KEY}
          zIndex={front === 'guide' ? 3002 : 3000}
          onFocus={setFront}
          onClose={() => setGuideOpen(false)}
        >
          <h3>에너지바우처 차감 등록방법 (관리사무소용)</h3>
          <div className="popup-video">
            <iframe
              src="https://drive.google.com/file/d/18bIP5Ct29QUGs_NDCCRovvEG8mththNv/preview"
              title="에너지바우처 차감 등록방법"
              allowFullScreen
            />
          </div>
        </Popup>
      ) : null}
    </>
  )
}
