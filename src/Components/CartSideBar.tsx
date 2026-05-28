import { useNavigate } from "react-router-dom";
import { useCart } from "../Context/CartContext";
import { ArrowRightIcon, MinusIcon, PlusIcon, ShoppingBagIcon, TrashIcon, XIcon } from "lucide-react";

function CartSideBar() {
  const currency = import.meta.env.VITE_CURRENCY_SYMBOL || "$";
  const { items, updateQuantity, removeFromCart, cartTotal, isCartOpen, setIsCartOpen } = useCart()
  const navigate = useNavigate()
  if (!isCartOpen) return null
  const deleveryFee = cartTotal ? 0 : 1.99;
  const grandTotal = deleveryFee + cartTotal;

  return (
<>
  {/* Overlay */}
  <div
    onClick={() => setIsCartOpen(false)}
    className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40 transition-all duration-300"
  />

  {/* Sidebar */}
  <div className="fixed right-0 top-0 h-full w-full max-w-md bg-white z-50 shadow-2xl flex flex-col animate-slide-in-right">

    {/* Header */}
    <div className="flex items-center justify-between px-6 py-5 border-b border-gray-200">
      <div className="flex items-center gap-3">
        <div className="bg-green-100 p-2 rounded-full">
          <ShoppingBagIcon className="w-5 h-5 text-green-600" />
        </div>

        <div>
          <h2 className="text-lg font-bold text-gray-900">
            Your Cart
          </h2>

          <span className="text-sm text-gray-500">
            {items.length} items
          </span>
        </div>
      </div>

      <button
        onClick={() => setIsCartOpen(false)}
        className="p-2 rounded-full hover:bg-gray-100 transition"
        aria-label="Close cart"
        title="Close cart"
      >
        <XIcon className="w-5 h-5" />
      </button>
    </div>

    {/* Items */}
    <div className="flex-1 overflow-y-auto px-6 py-5 space-y-5">

      {items.length === 0 ? (
        <div className="flex flex-col items-center justify-center h-full text-center">

          <div className="bg-gray-100 p-5 rounded-full mb-4">
            <ShoppingBagIcon className="w-10 h-10 text-gray-400" />
          </div>

          <h3 className="text-xl font-semibold text-gray-800">
            Your Cart is Empty!
          </h3>

          <p className="text-gray-500 mt-2">
            Add some products to get started.
          </p>
        </div>
      ) : (
        items.map((item) => (
          <div
            key={item.product._id}
            className="flex gap-4 bg-gray-50 p-4 rounded-2xl"
          >

            <img
              src={item.product.image}
              alt={item.product.name}
              className="w-24 h-24 rounded-xl object-cover"
            />

            <div className="flex-1">

              <h4 className="font-semibold text-gray-900">
                {item.product.name}
              </h4>

              <p className="text-green-600 font-medium mt-1">
                {currency}
                {item.product.price.toFixed(2)}
                /{item.product.unit}
              </p>

              <div className="flex items-center justify-between mt-4">

                {/* Quantity */}
                <div className="flex items-center border rounded-full overflow-hidden">

                  <button
                    onClick={() =>
                      updateQuantity(
                        item.product._id,
                        item.quantity - 1
                      )
                    }
                    className="px-3 py-2 hover:bg-gray-200 transition"
                    aria-label={`Decrease quantity of ${item.product.name}`}
                    title="Decrease quantity"
                  >
                    <MinusIcon className="w-4 h-4" />
                  </button>

                  <span className="px-4 font-medium">
                    {item.quantity}
                  </span>

                  <button
                    onClick={() =>
                      updateQuantity(
                        item.product._id,
                        item.quantity + 1
                      )
                    }
                    className="px-3 py-2 hover:bg-gray-200 transition"
                    aria-label={`Increase quantity of ${item.product.name}`}
                    title="Increase quantity"
                  >
                    <PlusIcon className="w-4 h-4" />
                  </button>
                </div>

                {/* Price + Delete */}
                <div className="flex items-center gap-3">

                  <span className="font-bold text-gray-900">
                    {currency}
                    {(item.product.price * item.quantity).toFixed(2)}
                  </span>

                  <button
                    onClick={() =>
                      removeFromCart(item.product._id)
                    }
                    className="text-red-500 hover:bg-red-100 p-2 rounded-full transition"
                    aria-label={`Remove ${item.product.name} from cart`}
                    title="Remove item"
                  >
                    <TrashIcon className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))
      )}
    </div>

    {/* Footer */}
    {items.length > 0 && (
      <div className="border-t border-gray-200 px-6 py-5 space-y-4 bg-gray-50">

        <div className="flex justify-between text-gray-600">
          <span>Subtotal</span>
          <span>
            {currency}
            {cartTotal.toFixed(2)}
          </span>
        </div>

        <div className="flex justify-between text-gray-600">
          <span>Delivery</span>

          <span>
            {deleveryFee === 0 ? (
              <span className="text-green-600 font-semibold">
                Free
              </span>
            ) : (
              `${currency}${deleveryFee.toFixed(2)}`
            )}
          </span>
        </div>

        {deleveryFee > 0 && (
          <p className="text-sm text-orange-500">
            Free delivery on orders over {currency}20!
          </p>
        )}

        <div className="flex justify-between text-xl font-bold text-gray-900 border-t pt-4">
          <span>Total</span>

          <span>
            {currency}
            {grandTotal.toFixed(2)}
          </span>
        </div>

        <button
          onClick={() => {
            setIsCartOpen(false);
            navigate("/checkout");
            window.scrollTo(0, 0);
          }}
          className="w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-4 rounded-2xl flex items-center justify-center gap-2 transition duration-300 shadow-lg"
        >
          Proceed to Checkout
          <ArrowRightIcon className="w-5 h-5" />
        </button>
      </div>
    )}
  </div>
</>
  )
}

export default CartSideBar
