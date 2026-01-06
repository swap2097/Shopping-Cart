import { useDispatch, useSelector } from "react-redux";
import { addToCart, removeFromCart } from "../../store/slices/cart-slice";

export default function ProductTile({ product }) {
    const dispatch = useDispatch();
    const selectCart = (state) => state.cart;
    const cart = useSelector(selectCart);

    const isInCart = cart.some((item) => item.id === product.id);

    function handleAddTocart() {
        dispatch(addToCart(product));
    }

    function handleRemoveCart() {
        dispatch(removeFromCart(product.id));
    }

    return (
        <div className="bg-white rounded-xl shadow-md hover:shadow-xl transition duration-300 p-4 flex flex-col items-center">
        
        {/* Image */}
        <div className="h-40 w-full flex items-center justify-center mb-4">
            <img
            src={product?.image}
            alt={product?.title}
            className="h-full object-contain"
            />
        </div>

        {/* Title */}
        <h1 className="text-gray-800 font-semibold text-sm text-center line-clamp-2 mb-3">
            {product?.title}
        </h1>

        {/* Button */}
        <button
            onClick={isInCart ? handleRemoveCart : handleAddTocart}
            className={`w-full py-2 px-4 rounded-lg font-semibold text-sm transition
            ${
                isInCart
                ? "bg-red-600 hover:bg-red-700 text-white"
                : "bg-emerald-600 hover:bg-emerald-700 text-white"
            }
            `}
        >
            {isInCart ? "Remove from cart" : "Add to cart"}
        </button>

        </div>
    );
}
