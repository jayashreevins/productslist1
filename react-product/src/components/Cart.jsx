function Cart({ cartCount }) {
  return (
    <div className="bg-gray-800 text-white p-4 rounded-lg shadow-lg w-52">
      <h2 className="text-xl font-bold mb-2">🛒 Cart</h2>

      <p className="text-lg">
        Total Items:
        <span className="text-yellow-400 font-bold ml-2">
          {cartCount}
        </span>
      </p>

      <button
        className="mt-3 w-full bg-green-500 hover:bg-green-600 py-2 rounded-md"
      >
        Checkout
      </button>
    </div>
  );
}

export default Cart;