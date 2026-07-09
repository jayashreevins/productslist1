function Searchbar({ searchTerm, setSearchTerm }) {
  return (
    <div className="p-4 flex justify-center">
      <input
        type="text"
        placeholder="Search products..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        className="w-96 px-4 py-2 rounded-lg bg-gray-700 text-white border border-gray-500 outline-none"
      />
    </div>
  );
}

export default Searchbar;