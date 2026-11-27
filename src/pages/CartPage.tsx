import { useDispatch, useSelector } from "react-redux";
import type { RootState } from "../store/store";
import {
  removeFromCart,
  increaseQuantity,
  decreaseQuantity,
} from "../features/cart/cartSlice";
import { Link } from "react-router-dom";

function CartPage() {
  const dispatch = useDispatch();

  const items = useSelector((state: RootState) => state.cart.items);

  const subtotal = items.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  if (items.length === 0) {
    return (
      <div className="text-center py-24 px-4">
        <h1 className="text-3xl font-bold">Your cart is empty</h1>
        <Link
          to="/"
          className="inline-block mt-6 bg-indigo-600 text-white px-6 py-3 rounded-lg"
        >
          Continue Shopping
        </Link>
      </div>
    );
  }

  return (
    <section className="max-w-7xl mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold mb-8">Shopping Cart</h1>

      <div className="space-y-6">
        {items.map((item) => (
          <div
            key={item.id}
            className="flex flex-col sm:flex-row gap-6 border rounded-xl p-5"
          >
            <img
              src={item.image}
              alt={item.title}
              className="w-32 h-32 object-contain"
            />

            <div className="flex-1">
              <h2 className="font-semibold">{item.title}</h2>

              <p className="mt-3 font-bold">
                ${item.price.toFixed(2)}
              </p>

              <div className="flex items-center gap-3 mt-4">
                <button
                  onClick={() => dispatch(decreaseQuantity(item.id))}
                  className="border rounded px-3 py-1"
                >
                  -
                </button>

                <span>{item.quantity}</span>

                <button
                  onClick={() => dispatch(increaseQuantity(item.id))}
                  className="border rounded px-3 py-1"
                >
                  +
                </button>
              </div>

              <button
                onClick={() => dispatch(removeFromCart(item.id))}
                className="text-red-500 mt-4 text-sm"
              >
                Remove
              </button>
            </div>

            <div className="font-semibold">
              ${(item.price * item.quantity).toFixed(2)}
            </div>
          </div>
        ))}
      </div>

      <div className="max-w-md ml-auto mt-10 border rounded-xl p-6">
        <div className="flex justify-between font-bold text-xl">
          <span>Subtotal</span>
          <span>${subtotal.toFixed(2)}</span>
        </div>

        <p className="text-gray-500 text-sm mt-3">
          Shipping and taxes will be calculated at checkout.
        </p>

        <Link
          to="/checkout"
          className="block text-center bg-indigo-600 text-white py-3 rounded-lg mt-6"
        >
          Proceed to Checkout
        </Link>
      </div>
    </section>
  );
}

export default CartPage;