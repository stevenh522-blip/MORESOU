function StationCard(props) {
  return (
    <div onClick={props.onClick} style={{ cursor: "pointer" }}>
      <h2>{props.name}</h2>
      <p>{props.isInsideGate ? "改札内" : "改札外"}</p>
      <p>{props.stars}★</p>
    </div>
  )
}

export default StationCard