import { useMemo, useState } from 'react'
import Layout from '../components/Layout'
import PageBanner from '../components/PageBanner'
import { MEDIA_ITEMS, NAV, NOTICE_ROWS } from '../data/nav'

const OPEN = NAV.find((n) => n.id === 'open')
const ITEMS = OPEN.children

export function Notice() {
  const [q, setQ] = useState('')
  const rows = useMemo(() => {
    if (!q.trim()) return NOTICE_ROWS
    return NOTICE_ROWS.filter((r) => r.title.includes(q.trim()))
  }, [q])

  return (
    <Layout>
      <PageBanner
        title="공지사항"
        section="홍보/소식"
        current="공지사항"
        items={ITEMS}
        image="/pub/images/svisual0401.png"
      />
      <div className="page-body">
        <h3 className="page-title">공지사항</h3>
        <div className="page-inner">
          <div className="board-top">
            <form
              onSubmit={(e) => {
                e.preventDefault()
              }}
            >
              <input
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="검색어를 입력해주세요."
                aria-label="검색어"
              />
              <button type="submit">검색</button>
            </form>
          </div>
          <table className="board-table">
            <thead>
              <tr>
                <th style={{ width: 80 }}>번호</th>
                <th>제목</th>
                <th style={{ width: 100 }}>첨부파일</th>
                <th style={{ width: 140 }}>등록일</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((row) => (
                <tr key={row.num}>
                  <td>{row.num}</td>
                  <td className="tal">
                    <a href="#view">
                      {row.tag ? <span className="tag">{row.tag}</span> : null}
                      {row.title}
                    </a>
                  </td>
                  <td>{row.file ? <img src="/pub/images/icon_file.svg" alt="첨부" width={18} style={{ margin: '0 auto' }} /> : '-'}</td>
                  <td>{row.date}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </Layout>
  )
}

export function News() {
  const news = MEDIA_ITEMS.filter((m) => m.cat === 'news')
  return (
    <Layout>
      <PageBanner
        title="보도자료"
        section="홍보/소식"
        current="보도자료"
        items={ITEMS}
        image="/pub/images/svisual0401.png"
      />
      <div className="page-body">
        <h3 className="page-title">보도자료</h3>
        <div className="page-inner">
          <div className="media-list" style={{ gridTemplateColumns: 'repeat(auto-fit,minmax(240px,1fr))', background: '#fff', borderRadius: 16 }}>
            {news.map((item) => (
              <a className="media-item" key={item.id} href="#news">
                <div className="cat-row">
                  <span>{item.category}</span>
                  <span>↗</span>
                </div>
                <div className="year">{item.year}</div>
                <span className="date">{item.date}</span>
                <div className="title">{item.title}</div>
              </a>
            ))}
          </div>
        </div>
      </div>
    </Layout>
  )
}
