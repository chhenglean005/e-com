import { useNavigate } from "react-router-dom";
import type { Product } from "../Types"
import { Plus, Star } from "lucide-react";
import { useCart } from "../Context/CartContext";

interface Props {
    product: Product;
}
const ProductCard = ({ product }: Props) => {
    const currency = import.meta.env.VITE_CURRENCY_SYMBOL || "$";
    const { addTocart } = useCart()
    const navigate = useNavigate()

    return (
        <div
            onClick={() => navigate(`/products/${product._id}`)}
            className="
    bg-white rounded-2xl overflow-hidden
    shadow-md hover:shadow-2xl
    transition-all duration-300
    cursor-pointer hover:-translate-y-2
    border border-gray-100
">

            {/* image */}
            <div className="relative bg-gray-100">

                <img
                    src={product.image}
                    alt={product.name}
                    className="
                w-full h-64 object-cover
                hover:scale-105 transition duration-500
            "
                />

                {/* Badge */}
                <div className="absolute top-3 left-3">

                    {product.discount > 0 && (
                        <span className="
                    bg-red-500 text-white
                    text-xs font-bold
                    px-3 py-1 rounded-full
                    shadow
                ">
                            {product.discount}% OFF
                        </span>
                    )}

                </div>

            </div>

            {/* info */}
            <div className="p-5">

                <h3 className="
            text-lg font-semibold text-gray-900
            line-clamp-2 mb-3
        ">
                    {product.name}
                </h3>

                {/* Rating */}
                {product.rating && (

                    <div className="
                flex items-center gap-2
                text-sm text-gray-600
            ">

                        <Star className="
                    w-4 h-4
                    fill-yellow-400 text-yellow-400
                "/>

                        <span className="font-medium">
                            {product.rating}
                        </span>

                        <span className="text-gray-400">
                            ({product.reviewCount} reviews)
                        </span>

                    </div>

                )}
                {/* Price + Add */}
                <div className="flex items-center justify-between mt-4">

                    {/* Price Section */}
                    <div className="flex items-end gap-2">

                        <span className="text-xl font-bold text-green-600">
                            {currency}{product.price.toFixed(1)}
                        </span>

                        <span className="text-sm text-gray-500">
                            /{product.unit}
                        </span>

                        {product.originalPrice > product.price && (
                            <span className="text-sm text-red-400 line-through">
                                {currency}{product.originalPrice.toFixed(1)}
                            </span>
                        )}

                    </div>

                    {/* Add Button */}
                    <button
                        onClick={(e) => {
                            e.stopPropagation();
                            addTocart(product)
                        }}
                        className="
                                    flex items-center gap-2
                                    px-4 py-2
                                    rounded-xl
                                    bg-green-600
                                    hover:bg-green-700
                                    text-white
                                    font-medium
                                    shadow-md
                                    transition-all duration-300
                                    hover:scale-105
                                    active:scale-95
                                    "
                    >
                        <Plus className="w-4 h-4" />
                        Add
                    </button>

                </div>

            </div>

        </div>
    )
}

export default ProductCard
