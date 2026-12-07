import { useState } from 'react'
import { Link } from 'react-router-dom'

export default function PageBanner({ title, section, current, items, image }) {
  const [open, setOpen] = useState(false)

  return (
    <section className="page-banner" style={{ backgroundImage: `url(${image})` }}>
      <div className="content">
        <div className="breadcrumb">
          <Link to="/">Home</Link>
          <span>|</span>
          <span>{section}</span>
          <span>|</span>
          <div className="crumb-dd">
            <button type="button" onClick={() => setOpen((v) => !v)}>
              {current} ▾
            </button>
            <div className={`crumb-menu ${open ? 'open' : ''}`}>
              {items.map((item) => (
                <Link
                  key={item.to}
                  to={item.to}
                  className={item.label === current ? 'active' : ''}
                  onClick={() => setOpen(false)}
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </div>
        </div>
        <h2>{title}</h2>
      </div>
    </section>
  )
}
