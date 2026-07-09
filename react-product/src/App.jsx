import { useState } from "react";
import Navbar from "./components/Navbar";
import ProductList from "./components/Productlist";
import Searchbar from "./components/Searchbar";
import FilterSort from "./components/Filtersort";
import Cart from "./components/Cart";
function App() {
  const [cartCount, setCartCount] = useState(0);
  const [searchTerm, setSearchTerm] = useState("");
  const addToCart = () => {
    setCartCount(cartCount + 1);
  };
const [category, setCategory] = useState("All");
  return (
    <div className="min-h-screen bg-gradient-to-b from-black to-gray-900 items-center px-8 my-6">
      <Navbar cartCount={cartCount} />
      <div className="flex justify-between items-center">
      <Searchbar
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}/>
        
         <Cart cartCount={cartCount} />
         </div>
        <div className="flex justify-center gap-4 my-4">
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
        </div>
      <ProductList addToCart={addToCart}
      searchTerm={searchTerm} 
      category={category}/>
    </div>
  );
}

export default App;
