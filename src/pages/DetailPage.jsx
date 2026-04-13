import { useParams, useNavigate } from "react-router-dom"
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet"
import { stations } from "../data"

function DetailPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const station = stations.find(s => s.id === Number(id))

  if (!station) return <p>駅が見つかりません</p>

  const features = [
  { icon: '🚿', name: 'ウォシュレット', val: station.bidet },
  { icon: '♿', name: '多機能トイレ', val: station.multiFunction },
]

  const renderStars = (score) => {
    return [1,2,3,4,5].map(i =>
      `<span class="star ${i <= Math.round(score) ? 'filled' : ''}">★</span>`
    ).join('')
  }

  return (
    <div className="detail-page">
      <div className="detail-header">
        <button className="back-btn" onClick={() => navigate("/")}>←</button>
        <div className="detail-title">
          <div className="detail-station-name">{station.name}駅</div>
          <div className="detail-station-sub">{station.line} / {station.nameEn}</div>
        </div>
      </div>

      <div className="detail-body">

        <div className="map-container">
          <MapContainer
            key={station.id}
            center={[station.lat, station.lng]}
            zoom={16}
            style={{ height: "100%", width: "100%" }}
            scrollWheelZoom={false}
          >
            <TileLayer
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
              attribution="© OpenStreetMap contributors"
            />
            <Marker position={[station.lat, station.lng]}>
  <Popup>
    <b>{station.name}駅 トイレ</b><br/>
    {station.locationText}<br/>
    {station.exit}
  </Popup>
</Marker>
          </MapContainer>
        </div>

        <div className="info-grid">
          <div className="info-card">
            <div className="info-card-label">トイレ場所</div>
            <div className={`info-card-value ${station.location}`}>
              {station.locationText}
            </div>
          </div>
          <div className="info-card">
            <div className="info-card-label">清潔度</div>
            <div className="info-card-value">
              {station.cleanliness.toFixed(1)} <span style={{fontSize:'12px',color:'var(--text3)'}}>/ 5.0</span>
            </div>
          </div>
          <div className="info-card full">
            <div className="info-card-label">場所・行き方</div>
            <div style={{fontSize:'15px',marginTop:'4px'}}>{station.exit}</div>
          </div>
        </div>

        <div className="section-title">設備情報</div>
        <div className="feature-list">
          {features.map((f, i) => (
            <div className="feature-item" key={i}>
              <div className="feature-name">
                <span className="feature-icon">{f.icon}</span>
                {f.name}
              </div>
              <span className={`feature-status ${f.val === null ? 'status-unknown' : f.val ? 'status-yes' : 'status-no'}`}>
                {f.val === null ? '情報募集中' : f.val ? 'あり' : 'なし'}
              </span>
            </div>
          ))}
        </div>

        <div className="section-title">クチコミ</div>
        <div className="review-list">
          {station.reviews.map((r, i) => (
            <div className="review-item" key={i}>
              <div className="review-top">
                <div className="review-stars" dangerouslySetInnerHTML={{ __html: renderStars(r.stars) }} />
                <div className="review-date">{r.date}</div>
              </div>
              <div className="review-text">{r.text}</div>
            </div>
          ))}
        </div>

        <button className="add-review-btn">＋ クチコミを投稿する</button>

      </div>

      <div className="bottom-nav">
        <div className="nav-item active">
          <div className="nav-item-icon">🚉</div>
          <div>検索</div>
        </div>
        <div className="nav-item">
          <div className="nav-item-icon">📍</div>
          <div>近くの駅</div>
        </div>
        <div className="nav-item">
          <div className="nav-item-icon">⭐</div>
          <div>お気に入り</div>
        </div>
        <div className="nav-item">
          <div className="nav-item-icon">⚙️</div>
          <div>設定</div>
        </div>
      </div>
    </div>
  )
}

export default DetailPage