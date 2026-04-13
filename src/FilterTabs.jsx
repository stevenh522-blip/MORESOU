function FilterTabs(props) {
  return (
    <>
      <button className="tab active" onClick={() => props.setFilter("all")}>すべて</button>
      <button className="tab" onClick={() => props.setFilter("inside")}>改札内あり</button>
      <button className="tab" onClick={() => props.setFilter("bidet")}>ウォシュレット</button>
      <button className="tab" onClick={() => props.setFilter("soap")}>石けん</button>
      <button className="tab" onClick={() => props.setFilter("cleanliness")}>清潔度高め</button>
    </>
  )
}

export default FilterTabs