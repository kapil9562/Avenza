import { useState } from "react";
import { useParams } from 'react-router-dom'
import { IoIosLock } from "react-icons/io";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import Lottie from "lottie-react";
import loader from "../assets/loader2.json";
import { useAuth, useToast } from "../context/context";
import { resetPassword } from "../api/authApi";
import { SEO, seoConfig } from "../seo";

export default function ResetPass() {
    const { email } = useParams();
    const [loading, setLoading] = useState(false);
    const [showPass, setShowPass] = useState(false);
    const [password, setPassword] = useState("");
    const [confirmPass, setConfirmPass] = useState("");
    const [error, setError] = useState("");
    const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&#^()_\-+=])[A-Za-z\d@$!%*?&#^()_\-+=]{8,}$/;

    const toast = useToast();

    const { login } = useAuth();

    const navigate = useNavigate();

    const handleResetPass = async () => {
        if (!password || !confirmPass) {
            setError("All fields are required!");
            return;
        } else if (password !== confirmPass) {
            setError("Passwords do not match!");
            return;
        } else if (!passwordRegex.test(password)) {
            setError(
                "Password must be at least 8 characters and include uppercase, lowercase, number and special character."
            );
            return;
        }
        try {
            setLoading(true);
            setError('');
            const res = await resetPassword({ email, password });
            const userData = res?.data?.user;
            await login(userData);
            toast.success(res?.data?.message);
            navigate('/home');
            setLoading(false);
        } catch (error) {
            setLoading(false);
            const message = error?.response?.data?.message;
            setError(message);
        }
    }

    return (
        <div className="[background-image:var(--bg-auth-gradient)] relative lg:min-h-[calc(100dvh-112px)] md:min-h-[calc(100dvh-80px)] min-h-[calc(100dvh-112px)] flex flex-col items-center justify-center px-4 bg-cover">

            <SEO {...seoConfig.resetPassword} />
            
            <div className="bg-(--bg-glass) [box-shadow:var(--shadow-auth-glass)] border-(--border-transparent-dark) border w-full max-w-xl rounded-4xl p-4 sm:p-8 flex flex-col items-center">

                {/* Header */}
                <h2 className="text-(--text-auth-title) text-5xl whitespace-nowrap sm:text-6xl font-semibold font-['Allura']">
                    Create Password
                </h2>
                <p className="text-(--text-muted-light) text-[16px] sm:text-[18px] text-center">
                    Your security starts with a strong password !
                </p>

                <div className="bg-(--bg-divider-subtle) w-full h-px mt-2 sm:mt-4" />

                {/* Email login */}
                <div className="mt-2 space-y-2 w-full">

                    <div className="bg-(--bg-secondary) border-(--border-input) shadow-(color:--shadow-input-color) border-2 flex flex-row shadow-sm rounded-xl p-3 items-center gap-2">
                        <IoIosLock className="text-(--accent-lavender) text-xl" />
                        <input
                            value={password}
                            maxLength={20}
                            onChange={(e) => { setPassword(e.target.value) }}
                            type={showPass ? "text" : "password"}
                            placeholder="Create Password"
                            className="text-(--text-input) w-full font-semibold focus:outline-none placeholder:font-semibold placeholder:text-(--text-placeholder-auth)"
                        />
                        <button
                            onClick={() => setShowPass(!showPass)}
                            className="cursor-pointer">
                            {showPass ? <FaEye className="text-(--accent-lavender) text-xl" /> : <FaEyeSlash className="text-(--accent-lavender) text-xl" />}
                        </button>
                    </div>
                    <div className="bg-(--bg-secondary) border-(--border-input) shadow-(color:--shadow-input-color) border-2 flex flex-row shadow-sm rounded-xl p-3 items-center gap-2">
                        <IoIosLock className="text-(--accent-lavender) text-xl" />
                        <input
                            value={confirmPass}
                            onChange={(e) => { setConfirmPass(e.target.value) }}
                            type={showPass ? "text" : "password"}
                            placeholder="Confirm Password"
                            className="text-(--text-input) w-full font-semibold focus:outline-none placeholder:font-semibold placeholder:text-(--text-placeholder-auth)"
                        />
                        <button
                            onClick={() => setShowPass(!showPass)}
                            className="cursor-pointer">
                            {showPass ? <FaEye className="text-(--accent-lavender) text-xl" /> : <FaEyeSlash className="text-(--accent-lavender) text-xl" />}
                        </button>
                    </div>
                    {error && (
                        <p className="text-red-500 font-semibold flex flex-row gap-1">{error}</p>
                    )}

                    <button
                        className="w-full h-12 py-3 rounded-xl transition border-2 hover:bg-(--accent-primary-hover) bg-(--accent-primary) border-(--accent-primary-border) font-semibold text-white cursor-pointer mt-2 relative flex justify-center items-center"
                        onClick={handleResetPass}
                        disabled={loading}>
                        {loading ? <Lottie
                            animationData={loader}
                            loop={true}
                            className="w-50 h-50 absolute"
                        /> : "Create"}
                    </button>
                </div>

                {/* Divider */}
                <div className="w-full flex flex-row items-center justify-center mt-4 ">
                    <div className="bg-(--bg-divider) w-full h-px"></div>
                </div>

                <p className="text-(--text-auth-muted) text-sm tracking-tight text-center mt-4 sm:mt-6">
                    By Login, you agree to our{" "}
                    <span className="text-pink-500 font-medium cursor-pointer active:underline hover:underline">
                        Terms & Privacy Policy
                    </span>
                </p>
            </div>
        </div>
    );
}
