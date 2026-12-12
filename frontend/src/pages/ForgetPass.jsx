import { useState, useRef, useEffect } from "react";
import { FaPencil } from "react-icons/fa6";
import { MdEmail } from "react-icons/md";
import { useNavigate } from "react-router-dom";
import Lottie from "lottie-react";
import loader from "../assets/loader2.json";
import { IoWarning } from "react-icons/io5";
import { sendResetOtp, verifyResetOTP } from "../api/authApi";
import { SEO, seoConfig } from "../seo";

const OTP_LENGTH = 6;

export default function ForgetPass() {
    const [loading, setLoading] = useState(false);
    const [email, setEmail] = useState("");
    const [error, setError] = useState("");
    const [timer, setTimer] = useState(0);

    const navigate = useNavigate();

    const [otp, setOtp] = useState(Array(OTP_LENGTH).fill(""));
    const [otpSent, setOtpSent] = useState(false);
    const inputsRef = useRef([]);
    const isOtpComplete = otp.every((d) => d !== "");
    const emailInputRef = useRef(null);
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

    useEffect(() => {
        const expiry = localStorage.getItem("resetOtpExpiry");

        if (expiry) {
            const remaining = Math.floor((expiry - Date.now()) / 1000);

            if (remaining > 0) {
                setTimer(remaining);
            } else {
                localStorage.removeItem("resetOtpExpiry");
            }
        }
    }, []);

    useEffect(() => {
        if (timer <= 0) return;

        const interval = setInterval(() => {
            setTimer((prev) => {
                if (prev <= 1) {
                    clearInterval(interval);
                    localStorage.removeItem("resetOtpExpiry");
                    return 0;
                }
                return prev - 1;
            });
        }, 1000);

        return () => clearInterval(interval);
    }, [timer]);

    const formatTime = (sec) => {
        const m = Math.floor(sec / 60);
        const s = sec % 60;
        return `${m}:${s.toString().padStart(2, "0")}`;
    };

    const normalizeEmail = (email) => {
        if (!email) return email;

        email = email.trim().toLowerCase();

        const [localPart, domain] = email.split("@");

        if (domain === "gmail.com" || domain === "googlemail.com") {

            let normalizedLocal = localPart.replace(/\./g, "");

            normalizedLocal = normalizedLocal.split("+")[0];

            return `${normalizedLocal}@gmail.com`;
        }

        const cleanLocal = localPart.split("+")[0];

        return `${cleanLocal}@${domain}`;
    };


    {/* Send OTP */ }
    const handleSendOTP = async () => {
        if (!emailRegex.test(email)) {
            setError("Please enter a valid email address !");
            return
        }
        try {
            setOtp(Array(OTP_LENGTH).fill(""))
            setError('')
            setLoading(true);
            const newEmail = normalizeEmail(email)
            await sendResetOtp({ email: newEmail });

            const expiryTime = Date.now() + 60 * 1000;
            localStorage.setItem("resetOtpExpiry", expiryTime);
            setTimer(60);
            setOtpSent(true);
            setTimeout(() => inputsRef.current[0]?.focus(), 300);
            setError("");
        } catch (err) {
            const message =
                err.response?.data?.message ||
                err.message ||
                "Failed to send OTP! Try again.";
            setError(message);
        } finally {
            setLoading(false);
        }
    };

    {/* Set Otp */ }
    const handleOtpChange = (value, idx) => {
        if (!/^\d?$/.test(value)) return;
        const newOtp = [...otp];
        newOtp[idx] = value;
        setOtp(newOtp);
        if (value && idx < OTP_LENGTH - 1) inputsRef.current[idx + 1]?.focus();
    };

    const handleVerifyOTP = async () => {
        if (!isOtpComplete) {
            setError("Please enter complete OTP !");
            return;
        }
        try {
            setLoading(true);
            setError('')
            const otpCode = otp.join("");
            const newEmail = normalizeEmail(email);
            await verifyResetOTP({
                email: newEmail,
                otp: otpCode
            });
            setError("");
            setTimeout(() => {
                navigate(`/reset-password/${email}`);
                setLoading(false);
            }, 2000);

        } catch (err) {
            setLoading(false);
            setOtp(Array(OTP_LENGTH).fill(""));
            const message =
                err.response?.data?.message ||
                err.message ||
                "Failed to verify OTP! Try again.";
            setError(message);
        }
    };


    const handleOtpKeyDown = (e, idx) => {
        if (e.key === "Backspace" && !otp[idx] && idx > 0)
            inputsRef.current[idx - 1]?.focus();
    };

    const handlePaste = (e) => {
        e.preventDefault();
        const pasteData = e.clipboardData.getData('text').slice(0, 6);

        if (!/^\d+$/.test(pasteData)) return;

        const newOtp = [...otp];
        const pasteArray = pasteData.split('');

        pasteArray.forEach((char, index) => {
            if (index < newOtp.length) {
                newOtp[index] = char;
            }
        });

        setOtp(newOtp);

        const nextActiveIndex = Math.min(pasteArray.length, newOtp.length - 1);
        inputsRef.current[nextActiveIndex].focus();
    };

    const handleChangeEmail = () => {
        setOtpSent(false);
        setOtp(Array(OTP_LENGTH).fill(""));
        // setConfirmation(null);
        setError("");
        setTimeout(() => emailInputRef.current?.focus(), 100);
    };


    return (
        <div className="[background-image:var(--bg-auth-gradient)] relative lg:min-h-[calc(100dvh-112px)] md:min-h-[calc(100dvh-80px)] min-h-[calc(100dvh-112px)] flex items-center justify-center p-4">

            <SEO {...seoConfig.forgetPassword} />

            <div className="bg-(--bg-glass) [box-shadow:var(--shadow-auth-glass)] border-(--border-transparent-dark) border w-full max-w-xl rounded-4xl p-4 sm:p-8 overflow-hidden">

                <div className={`flex flex-col w-full justify-center items-center`}>
                    {/* Header */}
                    <h2 className="text-(--text-auth-title) text-5xl sm:text-6xl whitespace-nowrap font-semibold font-['Allura']">
                        Reset Password
                    </h2>
                    <p className="text-(--text-muted-light) sm:text-[18px] text-[16px] text-center">
                        Let’s secure your account with a new password !
                    </p>

                    <div className="bg-(--bg-divider-subtle) w-full h-px mt-1" />

                    {/* Email Signup */}
                    <div className="flex flex-col gap-2 sm:gap-4 w-full mt-2">
                        <div className={`${otpSent ? "hidden" : "flex"} transition-all duration-500 w-full flex-col gap-2 sm:gap-4 mt-2`}>
                            <div className="space-y-1">
                                <div className={`bg-(--bg-secondary) border-(--border-input) shadow-(color:--shadow-input-color) border-2 flex flex-row shadow-sm rounded-xl p-3 items-center gap-2 w-full ${error && "border border-red-600"}`}>
                                    <MdEmail className="text-(--accent-lavender) text-xl" />
                                    <input
                                        type="email"
                                        value={email}
                                        onChange={(e) => { setEmail(e.target.value.trim().toLowerCase()) }}
                                        placeholder="Email Address"
                                        disabled={loading}
                                        className="text-(--text-input) w-full font-semibold focus:outline-none placeholder:font-semibold placeholder:text-(--text-placeholder-auth)"
                                    />
                                </div>

                                {error && (
                                    <div className="flex flex-row gap-1 items-center text-red-600 text-sm">
                                        <IoWarning />
                                        <p>{error}</p>
                                    </div>
                                )}
                            </div>
                        </div>

                        <div className={`${otpSent ? "flex" : "hidden"} transition-all duration-500 w-full flex-col items-center`}>

                            <div>
                                <div className="font-semibold mb-1 flex flex-wrap gap-1 text-(--text-emphasis)">
                                    <p className="whitespace-nowrap">OTP sent to</p>
                                    <div className="text-(--accent-indigo) underline flex flex-row gap-2 underline-offset-2 cursor-pointer">{email}
                                        <button
                                            className="flex justify-center items-center text-(--accent-muted-purple) text-sm cursor-pointer"
                                            onClick={() => {
                                                handleChangeEmail();
                                            }}><FaPencil />
                                        </button>
                                    </div>

                                </div>
                                <div className="flex gap-2 w-full justify-center items-center">
                                    {otp.map((digit, idx) => (
                                        <input
                                            key={idx}
                                            ref={(el) => (inputsRef.current[idx] = el)}
                                            value={digit}
                                            maxLength={1}
                                            onChange={(e) => handleOtpChange(e.target.value, idx)}
                                            onKeyDown={(e) => handleOtpKeyDown(e, idx)}
                                            onPaste={(e) => handlePaste(e)}
                                            className="w-[66%] h-15 min-h-10 m-w-10 text-center text-xl border-2 outline-none font-semibold mt-2 rounded-2xl bg-(--bg-secondary) border-(--border-otp) shadow-lg shadow-(color:--shadow-input-color) text-(--text-otp)"
                                        />
                                    ))}
                                </div>
                                {error && <p className="text-red-500 font-semibold mt-1">{error}</p>}
                                <button
                                    onClick={handleSendOTP}
                                    disabled={timer > 0}
                                    className={`text-sm font-semibold mt-2 ${timer > 0
                                        ? "text-gray-400 cursor-not-allowed"
                                        : "text-(--accent-indigo) cursor-pointer"
                                        }`}
                                >
                                    {timer > 0
                                        ? `Resend OTP in ${formatTime(timer)}`
                                        : "Resend OTP"}
                                </button>
                            </div>
                        </div>

                        <button className={`w-full h-12 py-3 rounded-xl transition border-2 hover:bg-(--accent-primary-hover) bg-(--accent-primary) border-(--accent-primary-border) flex justify-center items-center font-semibold text-white cursor-pointer relative ${(timer > 0) && !otpSent && "opacity-50"}`}
                            onClick={() => {
                                otpSent ? handleVerifyOTP() : handleSendOTP();
                            }} disabled={(loading || (timer != 0)) && !otpSent}>
                            {loading ? <Lottie
                                animationData={loader}
                                loop={true}
                                className="w-50 h-50 absolute"
                            /> : otpSent ? "Verify OTP" : timer > 0
                                ? `${formatTime(timer)}`
                                : "Get OTP"}
                        </button>
                    </div>

                    {/* Divider */}
                    <div className="w-full flex flex-row items-center justify-center mt-4 ">
                        <div className="bg-(--bg-divider) w-full h-px"></div>
                    </div>

                    <span className="text-pink-500 font-medium cursor-pointer mt-2 hover:underline" onClick={() => navigate(-1)}>
                        Back to Login
                    </span>

                    <p className="text-(--text-auth-muted) text-sm text-center tracking-tight mt-2">
                        By Login, you agree to our{" "}
                        <span className="text-pink-500 font-medium cursor-pointer">
                            Terms & Privacy Policy
                        </span>
                    </p>
                </div>
            </div>
        </div>
    );
}
