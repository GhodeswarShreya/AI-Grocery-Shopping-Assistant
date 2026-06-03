type SearchBarProps = {
  searchTerm: string;
  setSearchTerm: (
    value: string
  ) => void;
};

function SearchBar({
  searchTerm,
  setSearchTerm,
}: SearchBarProps) {

  return (

    <div className="search-bar">

      <input
        type="text"
        placeholder="🔍 Search products..."
        value={searchTerm}
        onChange={(e) =>
          setSearchTerm(
            e.target.value
          )
        }
      />

    </div>

  );

}

export default SearchBar;