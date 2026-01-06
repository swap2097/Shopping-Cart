import { useDispatch } from "react-redux";
import { removeFromCart } from "../../store/slices/cart-slice";

export default function CartTile({ cartItem }) {
    const dispatch = useDispatch();

    function handleRemoveFromCart() {
        dispatch(removeFromCart(cartItem.id));
    }

    return (
        <div className="flex items-center justify-between bg-white rounded-lg shadow-sm p-4 mb-4">
        
        {/* Left: Image + Info */}
        <div className="flex items-center gap-4">
            <div className="h-20 w-20 flex items-center justify-center bg-gray-50 rounded-md">
            <img
                src={cartItem?.image}
                alt={cartItem?.title}
                className="h-full object-contain"
            />
            </div>

            <div>
            <h1 className="text-gray-800 font-semibold text-sm line-clamp-2">
                {cartItem?.title}
            </h1>
            <p className="text-emerald-600 font-bold mt-1">
                ${cartItem?.price}
            </p>
            </div>
        </div>

        {/* Right: Remove button */}
        <button
            onClick={handleRemoveFromCart}
            className="text-sm font-semibold text-red-600 hover:text-red-700 transition"
        >
            Remove
        </button>

        </div>
    );
}
