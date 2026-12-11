import React from "react";
import { formatINR } from "../../utils/price";
import { FiPlus, FiMinus } from "react-icons/fi";
import { ImBin } from "react-icons/im";
import { useCart, useTheme } from "../../context/context";

const CartItem = React.memo(function CartItem({ item }) {

    const { updateCartQty } = useCart();

    const { isDark } = useTheme();
    const getbg = !isDark ? '/assets/productBg/1.webp' : '/assets/productBg/d1.webp'

    const updateCart = async (product_id, qtyChange) => {
        await updateCartQty(
            product_id,
            qtyChange
        );
    }

    return (
        <div>
            <div className="flex flex-row justify-between items-center gap-4 p-4">

                <div className="flex flex-row gap-4">

                    <div className="relative min-w-24 justify-center items-center flex overflow-hidden rounded-xl">

                        <div className={`absolute inset-0 h-full`}
                            style={{
                                backgroundImage: `url(${getbg})`,
                                backgroundSize: "cover",
                                backgroundPosition: "center",
                                opacity: 0.6
                            }} />
                        <img
                            src={item.thumbnail}
                            alt={item.title}
                            className="w-24 h-24 object-cover rounded-xl relative z-5"
                        />
                    </div>

                    <div className="flex flex-col gap-2">
                        <div>
                            <h2 className="sm:text-[18px] text-[16px] line-clamp-1">{item.title}</h2>

                            <p className="text-gray-500">
                                ₹{formatINR(item.price)}
                            </p>
                        </div>

                        <div className="relative flex items-center gap-3">

                            <div className="border-(--border-strong) overflow-hidden border rounded-sm flex flex-row">

                                <button
                                    onClick={() => updateCart(item._id, -1)}
                                    className="hover:bg-(--bg-hover-strong) active:bg-(--bg-active-strong) md:px-2 md:py-1 px-1 cursor-pointer"
                                >
                                    <FiMinus className="text-red-600" />
                                </button>

                                <div className="bg-(--bg-track) min-h-full w-px"></div>

                                <span className="md:px-3 md:py-1 px-2">{item.qty}</span>

                                <div className="bg-(--bg-track) min-h-full w-px"></div>

                                <button
                                    onClick={() => updateCart(item._id, 1)}
                                    className="hover:bg-(--bg-hover-strong) active:bg-(--bg-active-strong) md:px-2 md:py-1 px-1 cursor-pointer"
                                >
                                    <FiPlus className="text-green-600" />
                                </button>

                            </div>

                            <button
                                onClick={() => updateCart(item._id, -item.qty)}
                                className="hover:bg-(--bg-hover-strong) active:bg-(--bg-active-strong) ml-2 p-2 rounded-lg cursor-pointer"
                            >
                                <ImBin size={20} className="text-red-600" />
                            </button>

                        </div>
                    </div>
                </div>

                <div className="hidden items-center text-green-600 sm:flex text-xl">
                    ₹{formatINR(item.price * item.qty)}
                </div>

            </div>
        </div>
    );
});

export default CartItem;