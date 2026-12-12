import { RxCrossCircled } from "react-icons/rx";
import { Link } from "react-router-dom";
import { seoConfig } from "../seo";

const PaymentFailed = () => {
    return (
        <div className="lg:min-h-[calc(100dvh-112px)] md:min-h-[calc(100dvh-80px)] min-h-[calc(100dvh-112px)] flex items-center justify-center px-4 bg-(--bg-muted)">

            <SEO {...seoConfig.paymentFailed} />
            
            <div className="shadow-xl rounded-2xl p-8 max-w-md w-full text-center border-2 bg-(--bg-card-alt) border-(--border-transparent-dark)">

                <div className="flex justify-center">
                    <RxCrossCircled size={70} className="text-red-500" />
                </div>

                <h1 className="text-2xl text-red-500 font-bold">
                    Payment Cancelled
                </h1>

                <p className="mb-4 text-(--text-secondary-muted)">
                    Payment Failed. We couldn't process your payment. Your order has not been completed. Please try again .
                </p>

                <div className="flex flex-col gap-3">

                    <Link
                        to="/my-account/my-orders"
                        className="bg-(--accent-primary) border-(--accent-primary-border) hover:bg-(--accent-primary-hover) text-white py-2 rounded-lg transition border-2 font-semibold"
                    >
                        View Orders
                    </Link>

                    <Link
                        to="/home"
                        className="border-2 py-2 rounded-lg transform-gpu font-semibold hover:bg-(--bg-hover) text-(--text-btn-secondary) border-(--border-strong)"
                    >
                        Go Back
                    </Link>

                </div>
            </div>
        </div>
    );
};

export default PaymentFailed;