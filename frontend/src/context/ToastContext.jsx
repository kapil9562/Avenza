
import { useCallback, useEffect, useRef, useState } from "react";
import {
    IoCheckmarkCircleSharp,
    IoClose
} from "react-icons/io5";
import { GoAlertFill } from "react-icons/go";
import { MdError } from "react-icons/md";
import { FaInfoCircle } from "react-icons/fa";
import { ToastContext } from "./context";
import { useMemo } from "react";

const ToastProvider = ({ children }) => {
    const [currentToast, setCurrentToast] = useState(null);
    const timerRef = useRef(null);

    const removeCurrentToast = useCallback(() => {
        setCurrentToast(null);

        if (timerRef.current) {
            clearTimeout(timerRef.current);
            timerRef.current = null;
        }
    }, []);

    const showToast = useCallback((type, message, duration = 3000) => {
        if (timerRef.current) {
            clearTimeout(timerRef.current);
        }

        const id = Date.now();

        setCurrentToast({
            id,
            type,
            message,
            duration
        });

        timerRef.current = setTimeout(() => {
            removeCurrentToast();
        }, duration);
    }, [removeCurrentToast]);

    const toast = useMemo(() => ({
        success: (message, duration) => showToast("success", message, duration),

        error: (message, duration) => showToast("error", message, duration),

        warn: (message, duration) => showToast("warn", message, duration),

        info: (message, duration) => showToast("info", message, duration),
    }), [showToast]);

    const handleClose = () => {
        removeCurrentToast();
    };

    useEffect(() => {
        return () => {
            if (timerRef.current) {
                clearTimeout(timerRef.current);
            }
        };
    }, []);

    return (
        <ToastContext.Provider value={toast}>
            {children}

            <div className="fixed bottom-4 left-1/2 -translate-x-1/2 z-100 flex flex-col gap-3 w-fit">
                {currentToast && (
                    <div
                        key={currentToast.id}
                        className={`w-fit px-2 p-2 shadow-lg border-l-4 rounded-md animate-fadeUp ${currentToast.type === "success"
                            ? "bg-green-100 text-green-600 border-green-400"
                            : currentToast.type === "error"
                                ? "bg-red-100 border-red-400 text-red-600"
                                : currentToast.type === "warn"
                                    ? "bg-yellow-100 border-yellow-400 text-yellow-700"
                                    : "bg-teal-100 border-teal-400 text-teal-700"
                            }`}
                    >
                        <div className="flex items-center justify-between gap-3">
                            <div className="flex flex-row items-center gap-2">
                                <span className="text-2xl">
                                    {currentToast.type === "success" ? (
                                        <IoCheckmarkCircleSharp />
                                    ) : currentToast.type === "error" ? (
                                        <MdError />
                                    ) : currentToast.type === "warn" ? (
                                        <GoAlertFill />
                                    ) : (
                                        <FaInfoCircle />
                                    )}
                                </span>

                                <p className="text-lg font-medium whitespace-nowrap">
                                    {currentToast.message}
                                </p>
                            </div>

                            <button
                                onClick={handleClose}
                                className="text-lg leading-none cursor-pointer text-center"
                            >
                                <IoClose />
                            </button>
                        </div>
                    </div>
                )}
            </div>
        </ToastContext.Provider>
    );
};

export default ToastProvider;
