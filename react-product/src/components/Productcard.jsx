function ProductCard({ product, addToCart}) {
  return (
    <div className="bg-gray-800 rounded-lg shadow-md p-4 flex flex-col h-full">
      <img
        src={product.image}
        alt={product.name}
        className="w-full h-48 object-cover rounded-md"
      />

      <h2 className="text-xl font-bold mt-3 text-yellow-400">
        {product.name}
      </h2>

      <p className="text-white mt-2">
        {product.description}
      </p>

      <h3 className="text-lg font-semibold mt-2 text-green-400">
        ₹{product.price}
      </h3>

      <button onClick={addToCart} className="bg-blue-500 text-white px-4 py-2 rounded mt-3">
        Add to Cart
      </button>
    </div>
  );
}
export default ProductCard;