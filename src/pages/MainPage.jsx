import { useState } from "react"
import { useNavigate } from "react-router-dom"
import SearchBar from "../SearchBar"
import FilterTabs from "../FilterTabs"
import { stations } from "../data"

function MainPage() {
  const [searchText, setSearchText] = useState("")
  const [filter, setFilter] = useState("all")
  const navigate = useNavigate()

  const filteredStations = stations
    .filter(station => station.name.includes(searchText))
    .filter(station => {
      if (filter === "all") return true
      if (filter === "inside") return station.isInsideGate === true
      if (filter === "bidet") return station.bidet === true
      if (filter === "soap") return station.soap === true
      if (filter === "cleanliness") return station.stars >= 4
    })

  const renderStars = (score) => {
    return [1,2,3,4,5].map(i =>
      `<span class="star ${i <= Math.round(score) ? 'filled' : ''}">★</span>`
    ).join('')
  }

  return (
    <div>
      <header>
        <div className="logo">もれ<span>そう</span></div>
        <div className="header-sub">駅トイレ情報</div>
      </header>

      <div className="search-wrap">
        <div className="search-box">
          <SearchBar searchText={searchText} setSearchText={setSearchText} />
        </div>
      </div>

      <div className="tabs">
        <FilterTabs setFilter={setFilter} />
      </div>

      <div className="section-label">駅一覧</div>

      <div className="station-list">
        {filteredStations.map(station => (
          <div
            key={station.id}
            className="station-card"
            onClick={() => navigate(`/station/${station.id}`)}
          >
            <div className="station-top">
              <div>
                <div className="station-name">{station.name}</div>
                <div className="station-name-en">{station.nameEn}</div>
              </div>
              <div className={`line-badge ${station.lineClass}`}>{station.line}</div>
            </div>
            <div className="toilet-badges">
              <span className={`badge ${station.isInsideGate === true ? 'badge-inside' : station.isInsideGate === false ? 'badge-outside' : 'badge-both'}`}>
                {station.isInsideGate === true ? '🚪 改札内' : station.isInsideGate === false ? '🚶 改札外' : '🔄 両方'}
              </span>
              {station.bidet && <span className="badge badge-feature">🚿 ウォシュレット</span>}
              {station.soap && <span className="badge badge-feature">🧼 石けん</span>}
            </div>
            <div className="station-footer">
              <div className="cleanliness">
                <div className="stars" dangerouslySetInnerHTML={{ __html: renderStars(station.cleanliness) }} />
<span>{station.cleanliness}</span>
              </div>
              <span className="arrow">›</span>
            </div>
          </div>
        ))}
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

export default MainPage