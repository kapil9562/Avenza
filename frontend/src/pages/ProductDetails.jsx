import { useLocation, useNavigate, useOutletContext, useParams } from "react-router-dom";
import React, { useState, useEffect } from "react";
import { ProductDetailsSkeleton, Layout, AddToCartBtn } from "../components";
import { formatINR } from "../utils/price.js";
import { IoGiftOutline, IoShieldCheckmarkOutline, IoStar } from "react-icons/io5";
import { BsBoxSeam, BsThreeDotsVertical } from "react-icons/bs";
import { PiPencilLineFill, PiTruck } from "react-icons/pi";
import { ImBin } from "react-icons/im";
import { TfiHeadphoneAlt } from "react-icons/tfi";
import { LuRefreshCw, LuWeight } from "react-icons/lu";
import { SlTag } from "react-icons/sl";
import { useAuth, useTheme, useToast } from "../context/context.js";
import { getProducts, productReview } from "../api/productApi.js";
import { seoConfig } from "../seo/seoConfig.js";
import { SEO } from "../seo/index.js";


const ENABLE_REVIEWS = false;

function ProductDetails() {
    const { productId } = useParams();

    const toast = useToast();

    const [product, setProduct] = useState(null);
    const [currentImg, setCurrentImg] = useState(null);
    const [loading, setLoading] = useState(true);
    const [imgLoading, setImgLoading] = useState(true);
    const [price, setPrice] = useState();
    const [error, setError] = useState("");
    const [refreshReviews, setRefreshReviews] = useState(0);

    const { setActiveTab } = useOutletContext();

    const [rating, setRating] = useState(0);
    const [hover, setHover] = useState(0);
    const [showInput, setShowInput] = useState(false);
    const [review, setReview] = useState("");
    const { isDark } = useTheme();
    const getbg = !isDark ? '/assets/productBg/1.webp' : '/assets/productBg/d1.webp'

    const [activeOption, setActiveOption] = useState(null);

    const navigate = useNavigate();

    const location = useLocation();

    const { user } = useAuth();

    const submitReview = async () => {
        if (!user) {
            navigate('/login', { replace: true, state: { from: location } });
            return;
        }
        try {
            await productReview({
                productId,
                rating,
                comment: review,
                reviewerName: user?.name,
                reviewerEmail: user?.email
            })
            setReview("");
            setRating(0);
            setShowInput(false);
            setRefreshReviews((prev) => prev + 1);

        } catch (error) {
            console.error(error);
        }
    }

    const handleRatingClick = (value) => {
        setRating(value);
        setShowInput(true);
    };


    useEffect(() => {
        setActiveTab("");
    }, [setActiveTab]);

    useEffect(() => {
        const fetchProductById = async () => {
            try {
                setLoading(true);
                const res = await getProducts({ productId });
                const data = res.data.products[0] || null;
                setProduct(data);
                setCurrentImg(data.images?.[0] || null);
                setImgLoading(true);
            } catch (err) {
                setError(err?.response?.data?.message || err?.message || "Unable to load product");
            } finally {
                setLoading(false);
            }
        };

        fetchProductById();
    }, [productId, refreshReviews]);

    useEffect(() => {
        product?.images?.forEach((src) => {
            const img = new Image();
            img.src = src;
        });

        if (product?.price != null) {
            setPrice(product?.price);
        }
    }, [product]);

    const formattedDate = (date) => {
        return new Date(date).toLocaleDateString("en-GB", {
            day: "2-digit",
            month: "short",
            year: "numeric",
        });
    };

    const renderStars = (rating) => {
        const fullStars = Math.floor(rating);
        const emptyStars = 5 - fullStars;

        return (
            <div className="flex items-center ">
                {[...Array(fullStars)].map((_, i) => (
                    <span key={`full-${i}`} className="text-yellow-500 text-xl">★</span>
                ))}
                {[...Array(emptyStars)].map((_, i) => (
                    <span key={`empty-${i}`} className="text-gray-300 text-xl">★</span>
                ))}
            </div>
        );
    };

    const handleBuyNow = () => {

        if (product?.stock <= 0) {
            toast.info("Currently Unavailable");
        }

        if (!user) {
            navigate('/login', { replace: true, state: { from: location } });
            return;
        }

        navigate(`/checkout`, { state: { qty: 1, ...product } });
    }

    const hasUserReviewed = product?.reviews?.some(
        (review) => review.reviewerEmail === user?.email
    );


    const highlights = [
        {
            id: 1,
            title: "Stock",
            value: product?.stock,
            icon: <BsBoxSeam />
        },
        {
            id: 2,
            title: "Brand",
            value: product?.brand || "-",
            icon: <SlTag />
        },
        {
            id: 3,
            title: "Weight",
            value: product?.weight,
            icon: <LuWeight />
        },
        {
            id: 4,
            title: "Warranty",
            value: product?.warrantyInformation,
            icon: <IoShieldCheckmarkOutline />
        },
    ]

    return (
        <div className="flex flex-col gap-2 sm:px-5 lg:px-10 px-2 py-2 md:py-5 lg:min-h-[calc(100dvh-112px)] md:min-h-[calc(100dvh-80px)] min-h-[calc(100dvh-112px)] w-full relative bg-(--bg-surface)">

            <SEO
                {...seoConfig.productDetails}
                title={
                    product
                        ? `${product.title} | Avenza`
                        : "Product Details | Avenza"
                }
                description={
                    product?.description?.slice(0, 155) ||
                    seoConfig.productDetails.description
                }
                path={location?.pathname}
                image={product?.images?.[0] || undefined}
                noindex={!product || error}
            />


            {loading ?
                (
                    <ProductDetailsSkeleton />
                ) : (

                    !product ? (
                        <div className="absolute top-1/2 left-1/2 -translate-y-1/2 -translate-x-1/2 flex flex-col h-fit w-fit justify-center items-center gap-4 px-4 text-center">
                            <img src='/noResult.webp' alt="not found" className="h-40 object-contain" />
                            <span className="text-(--text-body-light) text-lg">
                                We couldn't find what you were looking for. Let's start over.
                            </span>
                            <button className="min-w-35 px-4 py-3 border-(--accent-primary) border-2 text-(--accent-primary) rounded-sm cursor-pointer active:scale-95 transition-transform duration-300 font-semibold"
                                onClick={() => {
                                    setActiveTab('HOME');
                                    navigate('/home');
                                }}>Go To HomePage</button>
                        </div>
                    ) : error ? (
                        <div className="absolute top-1/2 left-1/2 -translate-y-1/2 -translate-x-1/2 flex flex-col h-fit w-fit justify-center items-center gap-4 px-4 text-center">
                            <img src='/noResult.webp' alt="not found" className="h-40 object-contain" />
                            <span className="text-(--text-body-light) text-lg">
                                {error}
                            </span>
                            <button className="min-w-35 px-4 py-3 border-(--accent-primary) border-2 text-(--accent-primary) rounded-sm cursor-pointer active:scale-95 transition-transform duration-300 font-semibold"
                                onClick={() => {
                                    setActiveTab('HOME');
                                    navigate('/home');
                                }}>Go To HomePage</button>
                        </div>
                    ) : (
                        <>
                            <div className="flex flex-col md:flex-row gap-2 sm:gap-8 p-2 w-full">
                                {/* IMAGE SECTION */}
                                <div className="flex gap-3 sm:gap-5 md:gap-3 justify-start items-start flex-col sm:flex-row md:flex-col">

                                    {/* Main Image */}
                                    <div className="relative w-full md:w-80 lg:w-120 xl:w-150 h-70 lg:h-120 md:h-80 sm:h-100 flex items-center justify-center rounded-2xl [box-shadow:var(--shadow-product-img)] border border-(--border-transparent-dark)" style={{
                                        backgroundImage: `url(${getbg})`,
                                        backgroundSize: "cover",
                                        backgroundPosition: "center",
                                    }}>
                                        {imgLoading && (
                                            <div className="absolute inset-0 animate-pulse rounded-lg" />
                                        )}

                                        {currentImg && (
                                            <img
                                                src={currentImg}
                                                alt="Thumbnail"
                                                onLoad={() => setImgLoading(false)}
                                                className={`max-h-full object-contain transition-all duration-500 ease-out ${imgLoading ? "opacity-0" : "opacity-100"
                                                    }`}
                                            />
                                        )}
                                    </div>

                                    {/* Thumbnails */}
                                    <div className="flex gap-4 flex-row sm:flex-col md:flex-row">
                                        {product?.images?.map((img, idx) => (
                                            <button
                                                style={{
                                                    backgroundImage: `url(${getbg})`,
                                                    backgroundSize: "cover",
                                                    backgroundPosition: "center",
                                                }}
                                                key={idx}
                                                onClick={() => {
                                                    if (img !== currentImg) {
                                                        setImgLoading(true);
                                                        setCurrentImg(img);
                                                    }
                                                }}
                                                className={`border-2 rounded-xl overflow-hidden cursor-pointer ${currentImg === img
                                                    ? "border-pink-500"
                                                    : "border-(--border-subtle)"
                                                    } [box-shadow:var(--shadow-product-img)]`}
                                            >
                                                <img
                                                    src={img}
                                                    className="h-14 w-14 object-contain"
                                                    alt="img"
                                                />
                                            </button>
                                        ))}
                                    </div>
                                </div>

                                {/* DETAILS */}
                                <div className="flex flex-col gap-4">
                                    <div className="md:px-2">
                                        <h1 className="text-(--text-product-title) font-medium md:text-3xl text-2xl">
                                            {product.title}
                                        </h1>

                                        <p className="text-(--text-neutral-light) mt-2 text-sm sm:text-[16px]">
                                            {product.description}
                                        </p>

                                        <div className="flex flex-row md:gap-4 gap-2 justify-center items-center w-fit md:mt-4 mt-2">
                                            <p className="text-3xl font-semibold text-(--accent-primary)">
                                                ₹{formatINR(price)}
                                            </p>

                                            <p className="text-xl font-semibold relative text-(--text-strike)">
                                                ₹
                                                {(formatINR(Math.round(
                                                    (product.price * 100) /
                                                    (100 - product.discountPercentage)
                                                )))}
                                                <span className="absolute w-full h-px left-0 top-1/2 bg-(--bg-strikethrough)" />
                                            </p>

                                            <p className="text-(--text-discount) text-xl font-semibold">
                                                -{product.discountPercentage.toFixed(0)}% off
                                            </p>
                                        </div>
                                        <div className="text-white font-semibold bg-green-700 w-fit rounded-full px-2 py-1 mt-2">
                                            {(product.rating) ? product?.rating?.toFixed(1) : 0} ★
                                        </div>

                                        {product?.stock > 0 ? (
                                            <div className="flex flex-col md:flex-row gap-4 md:mt-6 mt-2">

                                                <div className="min-w-35">
                                                    <AddToCartBtn product={product} />
                                                </div>

                                                <button
                                                    onClick={() => { handleBuyNow() }}
                                                    className="min-w-35 px-6 py-2 bg-(--accent-primary) text-white rounded-xl cursor-pointer active:scale-95 transition-transform duration-300"
                                                >
                                                    Buy Now
                                                </button>
                                            </div>
                                        ) : (
                                            <div className="w-fit mt-6 px-3 py-2 rounded-4xl border text-rose-600 font-semibold border-(--badge-unavail-border) bg-(--badge-unavail-bg)">
                                                <span>Currently Unavailable</span>
                                            </div>
                                        )}
                                    </div>

                                    <div className="md:px-2 mt-2">
                                        <StatsSection />
                                    </div>

                                    <div className="md:px-2">
                                        <div className="flex flex-row items-center gap-2 rounded-xl px-4 border py-3 border-(--border-primary)">
                                            <div className="p-2 rounded-lg bg-pink-600/10 text-pink-500 h-fit w-fit text-lg">
                                                <LuRefreshCw />
                                            </div>
                                            <div className="flex flex-col gap-1">
                                                <div className="flex flex-row gap-8 items-center">
                                                    <h3 className="font-semibold text-(--text-heading-dark)">
                                                        Return Policy
                                                    </h3>
                                                    <p className="bg-pink-600/10 w-fit h-fit py-1 px-4 rounded-4xl text-pink-600 font-medium flex items-center justify-center text-xs border border-(--badge-return-border)">
                                                        {product.returnPolicy}
                                                    </p>
                                                </div>

                                                <p className="text-(--text-neutral) text-sm font-medium">Easy returns & refunds on eligible items.</p>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="md:px-2">
                                        <div className="border-(--border-primary) border rounded-xl px-4 py-3">
                                            <h1 className="text-lg mb-2 font-semibold text-(--text-heading-dark)">
                                                Product Highlights
                                            </h1>

                                            <div className="grid grid-cols-2 gap-4">
                                                {highlights?.map((item, i) => (
                                                    <div key={i} className="flex flex-row items-center gap-2">
                                                        <div className="bg-pink-600/10 text-pink-500 p-2 rounded-md h-fit w-fit text-lg">
                                                            {item?.icon}
                                                        </div>
                                                        <div>
                                                            <h1 className="text-(--text-heading-dark) text-sm font-semibold">
                                                                {item?.title}
                                                            </h1>
                                                            <span className="text-(--text-neutral) text-sm font-medium">{item?.value}</span>
                                                        </div>
                                                    </div>
                                                ))}
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="w-full px-2 md:p-4 h-1">
                                <div className="w-full h-px bg-(--bg-divider-muted)"></div>
                            </div>
                            <div className="pb-4 flex flex-col gap-4 md:px-6 px-2 w-full">
                                <h1 className="text-lg mb-2 font-semibold text-(--text-heading-dark)">
                                    Customer Reviews
                                </h1>
                                {product?.reviews?.length > 0 ?
                                    <div className="grid lg:grid-cols-3 gap-5">
                                        {product?.reviews?.map((review, idx) => (
                                            <div key={idx} className={idx !== product.reviews.length - 1 ? "border-(--border-review) lg:border-r flex flex-row lg:pr-4 pb-4 lg:pb-0 border-b-2 lg:border-b-0" : "border-none flex flex-row lg:pr-4 pb-4 lg:pb-0"}>
                                                <div className="flex gap-4">
                                                    <img
                                                        src={`${isDark ? '/assets/pfp/user.webp' : '/assets/pfp/userLight.webp'}`}
                                                        alt="User"
                                                        className="w-10 h-10 rounded-full"
                                                    />
                                                    <div className="flex flex-col gap-2">
                                                        <div className="text-(--text-heading-alt) font-semibold flex flex-row items-center gap-2">
                                                            <span>{review.reviewerName}</span>
                                                            <span>
                                                                {renderStars(review.rating)}
                                                            </span>
                                                            <div className={`h-fit w-fit justify-center items-center ${user ? review.reviewerEmail === user?.email ? "flex" : "hidden" : "hidden"} text-(--text-heading-dark) relative`}>
                                                                <button onClick={() =>
                                                                    setActiveOption(activeOption === idx ? null : idx)
                                                                } className="cursor-pointer">
                                                                    <BsThreeDotsVertical />
                                                                </button>
                                                                <div className={`absolute top-full left-0 border-2 rounded-lg overflow-hidden ${activeOption === idx ? "block" : "hidden"} border-(--border-primary) bg-(--bg-surface)`}>
                                                                    <button className="py-1 px-2 flex flex-row gap-2 items-center text-blue-500 cursor-pointer w-full hover:bg-(--bg-hover-strong)">
                                                                        <PiPencilLineFill />
                                                                        <span>Edit</span>
                                                                    </button>
                                                                    <div className="w-full h-px bg-(--bg-divider-muted)" />
                                                                    <button className="py-1 px-2 flex flex-row gap-2 items-center text-red-500 cursor-pointer w-full hover:bg-(--bg-hover-strong)">
                                                                        <ImBin />
                                                                        <span>Delete</span>
                                                                    </button>
                                                                </div>
                                                            </div>
                                                        </div>
                                                        <p className="text-(--text-secondary)">
                                                            {review.comment}
                                                        </p>
                                                        <p className="text-[14px] text-gray-400 font-semibold">
                                                            • {formattedDate(review.date)}
                                                        </p>
                                                    </div>
                                                </div>

                                            </div>
                                        ))}
                                    </div>
                                    :
                                    <div className="grid lg:grid-cols-3 gap-5 text-(--text-heading-dark)">
                                        <h1>No reviews yet. Be the first to review this product!</h1>
                                    </div>
                                }
                            </div>

                            {user && !hasUserReviewed &&
                                (<div className={`w-full p-4 h-1`}>
                                    <div className="w-full h-px bg-(--bg-divider-muted)"></div>
                                </div>)
                            }

                            {/* Give Review  Disabled*/}
                            {ENABLE_REVIEWS && user && !hasUserReviewed &&
                                (<div className={`w-full pb-4 flex flex-col gap-2 px-6`}>
                                    <h2 className="text-2xl mb-2 font-medium text-(--text-heading-dark)">
                                        Give a Review
                                    </h2>

                                    {/* Stars */}
                                    <div className="flex items-center gap-2 mb-4">
                                        {[1, 2, 3, 4, 5].map((star) => (
                                            <IoStar
                                                key={star}
                                                size={32}
                                                onClick={() => handleRatingClick(star)}
                                                onMouseEnter={() => setHover(star)}
                                                onMouseLeave={() => setHover(0)}
                                                className={`cursor-pointer transition-all duration-200 outline-none ${star <= (hover || rating)
                                                    ? "fill-yellow-400 text-yellow-400 scale-110"
                                                    : "text-gray-300"
                                                    }`}
                                            />
                                        ))}
                                    </div>

                                    {/* Review Input */}
                                    {showInput && (
                                        <div className="transition-all duration-300">
                                            <textarea
                                                value={review}
                                                onChange={(e) => setReview(e.target.value)}
                                                placeholder="Write your review..."
                                                className="w-full p-3 border-2 rounded-xl focus:outline-none shadow-md resize-none focus:shadow-(color:--shadow-review-focus) border-(--border-primary) placeholder:text-gray-400 text-(--text-review-input)"
                                                rows="4"
                                                maxLength={200}
                                            />

                                            <button
                                                className={`mt-3 px-6 py-2 bg-linear-to-r from-orange-400 via-orange-500 to-orange-600 text-white rounded-xl font-medium transition-all cursor-pointer`}
                                                onClick={() => {
                                                    submitReview();
                                                }}
                                            >
                                                Submit Review
                                            </button>
                                        </div>
                                    )}
                                </div>)
                            }

                            {/* <div className="w-full p-4 h-1">
                                    <div className="w-full h-px bg-(--bg-divider-muted)"></div>
                                </div> */}

                            {/* Related Products */}
                            <div className="pb-4 flex flex-col w-full">
                                <h1 className="md:text-2xl text-lg font-semibold mb-2 sm:pl-6 px-2 text-(--text-heading-dark)">
                                    Related Products
                                </h1>
                                <Layout category={product?.category} pid={product?.productId} />
                            </div>
                        </>
                    )
                )}
        </div>
    );
}

const statsData = [
    {
        id: 1,
        title: "Free Delivery",
        subtitle: "On orders ₹499+",
        icon: <PiTruck />
    },
    {
        id: 2,
        title: "100% Authentic",
        subtitle: "Original products",
        icon: <IoShieldCheckmarkOutline />
    },
    {
        id: 3,
        title: "24/7 Support",
        subtitle: "We're here to help",
        icon: <TfiHeadphoneAlt />
    },
    {
        id: 4,
        title: "Secure Payment",
        subtitle: "Safe & encrypted",
        icon: <IoGiftOutline />
    },
];

const StatsSection = () => {
    return (
        <div
            className="rounded-xl overflow-hidden grid grid-cols-2 xl:grid-cols-4 border border-(--border-product-stats) bg-(--bg-product-stats)"
        >
            {statsData?.map((stat, i) => (
                <div
                    key={i}
                    className={`flex xl:justify-center items-center gap-3 py-3 px-2 border-r border-(--border-product-stats-divider) ${i < 2 ? "border-b border-(--border-product-stats-divider) xl:border-b-0" : ""}`}
                >
                    <div
                        className={`flex items-center justify-center p-2 rounded-full shrink-0 bg-rose-600/10 text-rose-500`}
                    >
                        <div className="xl:text-xl lg:text-2xl text-xl">
                            {stat.icon}
                        </div>
                    </div>

                    <div className="flex flex-col min-w-0">
                        <h2
                            className="text-sm font-semibold leading-tight text-(--text-primary-strong)"
                        >
                            {stat?.title}
                        </h2>

                        <span
                            className="xl:text-sm text-xs font-medium mt-1 text-(--text-muted)"
                        >
                            {stat?.subtitle}
                        </span>
                    </div>
                </div>
            ))}
        </div>
    );
};

export default ProductDetails;
