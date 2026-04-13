function SearchBar(props) {
  return (
    <div>
      <input
        placeholder="駅名を入力してください"
        value={props.searchText}
        onChange={e => props.setSearchText(e.target.value)}
      />
    </div>
  )
}

export default SearchBar