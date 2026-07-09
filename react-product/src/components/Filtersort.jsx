function FilterSort({ setCategory }) {
  return (
    <div className="flex-flex wrap justify-center gap-3 mt-6 mb-5">
      <button
        onClick={() => setCategory("All")}
        className="bg-blue-500 text-white px-4 py-2 rounded"
      >
        All
      </button>

      <button
        onClick={() => setCategory("headphone")}
        className="bg-blue-500 text-white px-4 py-2 rounded"
      >
        headphone
      </button>

      <button
        onClick={() => setCategory("smartwatch")}
        className="bg-blue-500 text-white px-4 py-2 rounded"
      >
        Smart Watch
      </button>

      <button
        onClick={() => setCategory("iphone")}
        className="bg-blue-500 text-white px-4 py-2 rounded"
      >
    iphone
      </button>
       <button
        onClick={() => setCategory("fridge")}
        className="bg-blue-500 text-white px-4 py-2 rounded"
      >
        fridge
      </button>
       <button
        onClick={() => setCategory("bluetooth")}
        className="bg-blue-500 text-white px-4 py-2 rounded"
      >
        bluetooth
      </button>
       <button
        onClick={() => setCategory("induction")}
        className="bg-blue-500 text-white px-4 py-2 rounded"
      >
        induction
      </button>
       <button
        onClick={() => setCategory("foodChopper")}
        className="bg-blue-500 text-white px-4 py-2 rounded"
      >
        food chopper
      </button>
       <button
        onClick={() => setCategory("mixer")}
        className="bg-blue-500 text-white px-4 py-2 rounded"
      >
        mixer
      </button>
       <button
        onClick={() => setCategory("whiskMixer")}
        className="bg-blue-500 text-white px-4 py-2 rounded"
      >
        whiskmixer
      </button>
       <button
        onClick={() => setCategory("oledTv")}
        className="bg-blue-500 text-white px-4 py-2 rounded"
      >
        oledtv
      </button>

      <FilterSort setCategory={setCategory} />
    </div>
  );
}

export default FilterSort;