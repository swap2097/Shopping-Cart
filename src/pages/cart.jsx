import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import CartTile from "../components/cart-tile";
import { Link } from "react-router-dom";

export default function Cart() {
    const [totalCart, setTotalCart] = useState(0);
    const cart = useSelector((state) => state.cart);

    useEffect(() => {
        setTotalCart(
        cart.reduce((acc, curr) => acc + curr.price, 0)
        );
    }, [cart]);

    return (
        <main className="min-h-screen bg-slate-100 py-10 px-4">
        {cart && cart.length ? (
            <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
            
            {/* Cart Items */}
            <div className="md:col-span-2 space-y-4">
                {cart.map((cartItem) => (
                <CartTile key={cartItem.id} cartItem={cartItem} />
                ))}
            </div>

            {/* Summary */}
            <div className="bg-white rounded-xl shadow-md p-6 h-fit">
                <h1 className="text-lg font-bold text-gray-800 mb-4">
                Your Cart Summary
                </h1>

                <p className="flex justify-between text-sm mb-2">
                <span className="font-medium text-gray-600">Total Items</span>
                <span>{cart.length}</span>
                </p>

                <p className="flex justify-between text-sm mb-4">
                <span className="font-medium text-gray-600">Total Amount</span>
                <span className="font-bold text-emerald-600">
                    ${totalCart.toFixed(2)}
                </span>
                </p>

                <button className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-semibold py-2 rounded-lg transition">
                Proceed to Checkout
                </button>
            </div>

            </div>
        ) : (
            /* Empty Cart */
            <div className="min-h-[70vh] flex flex-col items-center justify-center text-center">
            <h1 className="text-xl font-bold text-gray-800 mb-4">
                Your cart is empty
            </h1>

            <Link to="/">
                <button className="bg-red-600 hover:bg-red-700 text-white font-semibold px-6 py-3 rounded-lg transition">
                Shop Now
                </button>
            </Link>
            </div>
        )}
        </main>
    );
}
