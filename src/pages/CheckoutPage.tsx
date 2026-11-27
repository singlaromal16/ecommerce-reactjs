import { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import type { RootState } from "../store/store";
import { clearCart } from "../features/cart/cartSlice";

interface CheckoutForm {
  fullName: string;
  email: string;
  address: string;
  city: string;
  postalCode: string;
}

function CheckoutPage() {
  const dispatch = useDispatch();

  const items = useSelector((state: RootState) => state.cart.items);

  const [form, setForm] = useState<CheckoutForm>({
    fullName: "",
    email: "",
    address: "",
    city: "",
    postalCode: "",
  });

  const [errors, setErrors] = useState<Partial<CheckoutForm>>({});
  const [orderPlaced, setOrderPlaced] = useState(false);

  const total = items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const { name, value } = e.target;

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const validate = () => {
    const newErrors: Partial<CheckoutForm> = {};

    if (!form.fullName.trim()) {
      newErrors.fullName = "Name is required";
    }

    if (!form.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      newErrors.email = "Enter a valid email";
    }

    if (!form.address.trim()) {
      newErrors.address = "Address is required";
    }

    if (!form.city.trim()) {
      newErrors.city = "City is required";
    }

    if (!form.postalCode.trim()) {
      newErrors.postalCode = "Postal code is required";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!validate()) {
      return;
    }

    setOrderPlaced(true);
    dispatch(clearCart());
  };

  if (orderPlaced) {
    return (
      <div className="text-center py-24 px-4">
        <h1 className="text-3xl font-bold text-green-600">
          Order placed successfully!
        </h1>

        <p className="text-gray-600 mt-4">
          This is a demo order. No payment was processed.
        </p>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="text-center py-24 px-4">
        <h1 className="text-3xl font-bold">Your cart is empty</h1>
        <p className="text-gray-500 mt-4">
          Add products before checking out.
        </p>
      </div>
    );
  }

  return (
    <section className="max-w-7xl mx-auto px-4 py-12 grid lg:grid-cols-2 gap-12">

      {/* Checkout Form */}
      <div>
        <h1 className="text-3xl font-bold mb-8">Checkout</h1>

        <form onSubmit={handleSubmit} className="space-y-5">

          <div>
            <label htmlFor="fullName" className="block mb-2">
              Full Name
            </label>

            <input
              id="fullName"
              name="fullName"
              value={form.fullName}
              onChange={handleChange}
              className="w-full border rounded-lg px-4 py-3"
            />

            {errors.fullName && (
              <p className="text-red-500 text-sm mt-1">
                {errors.fullName}
              </p>
            )}
          </div>

          <div>
            <label htmlFor="email" className="block mb-2">
              Email
            </label>

            <input
              id="email"
              name="email"
              type="email"
              value={form.email}
              onChange={handleChange}
              className="w-full border rounded-lg px-4 py-3"
            />

            {errors.email && (
              <p className="text-red-500 text-sm mt-1">
                {errors.email}
              </p>
            )}
          </div>

          <div>
            <label htmlFor="address" className="block mb-2">
              Address
            </label>

            <input
              id="address"
              name="address"
              value={form.address}
              onChange={handleChange}
              className="w-full border rounded-lg px-4 py-3"
            />

            {errors.address && (
              <p className="text-red-500 text-sm mt-1">
                {errors.address}
              </p>
            )}
          </div>

          <div>
            <label htmlFor="city" className="block mb-2">
              City
            </label>

            <input
              id="city"
              name="city"
              value={form.city}
              onChange={handleChange}
              className="w-full border rounded-lg px-4 py-3"
            />

            {errors.city && (
              <p className="text-red-500 text-sm mt-1">
                {errors.city}
              </p>
            )}
          </div>

          <div>
            <label htmlFor="postalCode" className="block mb-2">
              Postal Code
            </label>

            <input
              id="postalCode"
              name="postalCode"
              value={form.postalCode}
              onChange={handleChange}
              className="w-full border rounded-lg px-4 py-3"
            />

            {errors.postalCode && (
              <p className="text-red-500 text-sm mt-1">
                {errors.postalCode}
              </p>
            )}
          </div>

          <button
            type="submit"
            className="w-full bg-indigo-600 text-white py-3 rounded-lg hover:bg-indigo-700"
          >
            Place Demo Order
          </button>
        </form>
      </div>

      {/* Order Summary */}
      <div className="bg-gray-50 rounded-xl p-6 h-fit">
        <h2 className="text-xl font-bold mb-6">
          Order Summary
        </h2>

        {items.map((item) => (
          <div
            key={item.id}
            className="flex justify-between gap-4 py-3 border-b"
          >
            <span className="text-gray-600">
              {item.title} × {item.quantity}
            </span>

            <span className="font-semibold">
              ${(item.price * item.quantity).toFixed(2)}
            </span>
          </div>
        ))}

        <div className="flex justify-between mt-6 font-bold text-xl">
          <span>Total</span>
          <span>${total.toFixed(2)}</span>
        </div>
      </div>
    </section>
  );
}

export default CheckoutPage;