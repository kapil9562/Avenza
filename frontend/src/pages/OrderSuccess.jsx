import { useSearchParams, Link, useOutletContext, useLocation } from "react-router-dom";
import { FaRegCheckCircle } from "react-icons/fa";
import { useEffect, useState } from "react";
import Lottie from 'lottie-react';
import Loader from '../assets/loader.json'
import { useAuth, useCart } from "../context/context";
import { verifyPayment } from "../api/orderApi";
import { SEO, seoConfig } from "../seo";

const OrderSuccess = () => {
    const [searchParams] = useSearchParams();
    const sessionId = searchParams.get("session_id");

    const location = useLocation();

    const [error, setError] = useState("");
    const [loading, setLoading] = useState(true);
    const [orderId, setOrderId] = useState(location?.state || "");
    const { setActiveTab } = useOutletContext();
    const { fetchCart } = useCart();

    const { user, isAuthenticated } = useAuth();

    useEffect(() => {

        if (orderId) {
            setTimeout(() => {
                setLoading(false);
            }, 500);
            return;
        }

        const verify = async () => {

            if (!isAuthenticated) return;

            setLoading(true);

            try {
                const res = await verifyPayment({ sessionId, userId: user?._id });

                if (res?.data?.success) {
                    setOrderId(res?.data?.orderId);
                    fetchCart();
                }
            } catch (error) {
                const msg = error?.response?.data?.message || error?.message || "Something went wrong!";
                setError(msg);
            } finally {
                setTimeout(() => {
                    setLoading(false);
                }, 500);
            }

        };

        if (sessionId) {
            verify();
        }

    }, [sessionId, isAuthenticated, user, fetchCart, orderId]);

    useEffect(() => {
        setActiveTab("");
    }, [setActiveTab])

    return (
        <div className="lg:min-h-[calc(100dvh-112px)] md:min-h-[calc(100dvh-80px)] min-h-[calc(100dvh-112px)] flex items-center justify-center px-4 bg-(--bg-muted)">

            <SEO {...seoConfig.orderSuccess} />

            {loading ?
                <div className="flex flex-col items-center justify-center relative">
                    <Lottie
                        animationData={Loader}
                        loop={true}
                        className="w-40 h-40 hue-rotate-50"
                    />
                    <p className="text-gray-500 font-semibold absolute bottom-4">
                        Loading...
                    </p>
                </div>
                :
                !error ?
                    <div className="shadow-xl rounded-2xl p-8 max-w-md w-full text-center border-2 bg-(--bg-card-alt) border-(--border-transparent-dark)">

                        <div className="flex justify-center mb-4">
                            <FaRegCheckCircle size={70} className="text-green-500" />
                        </div>

                        <h1 className="text-2xl font-bold mb-2 text-(--text-heading-dark)">
                            Order Placed Successfully 🎉
                        </h1>

                        <p className="mb-4 text-(--text-secondary-muted)">
                            Thank you for your purchase. Your order has been placed successfully.
                        </p>

                        <div className="p-3 rounded-lg mb-6 bg-(--bg-divider-subtle)">
                            <p className="text-sm text-(--text-muted-light)">Order ID</p>
                            <p className="font-semibold text-(--text-heading-alt)">{orderId}</p>
                        </div>

                        <div className="flex flex-col gap-3">

                            <Link
                                to="/my-account/my-orders"
                                className="bg-(--accent-primary) border-(--accent-primary-border) hover:bg-(--accent-primary-hover) text-white py-2 rounded-lg transition border-2 font-semibold"
                            >
                                View Orders
                            </Link>

                            <Link
                                to="/home"
                                className="border-2 py-2 rounded-lg transform-gpu hover:bg-(--bg-hover) text-(--text-btn-secondary) border-(--border-strong) font-semibold"
                            >
                                Continue Shopping
                            </Link>

                        </div>
                    </div>
                    :
                    <div className="max-w-2xl">
                        <h1 className="text-red-500 text-lg whitespace-normal break-all text-center">{error}</h1>
                    </div>}
        </div>
    );
};

export default OrderSuccess;