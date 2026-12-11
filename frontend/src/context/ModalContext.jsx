import { useState } from "react";
import { RxCross2 } from "react-icons/rx";
import { FiLogOut } from "react-icons/fi";
import { ModalContext, useAuth } from "./context";

export const ModalProvider = ({ children }) => {
    const [openModal, setOpenModal] = useState(false);

    const { logout } = useAuth();

    return (
        <ModalContext.Provider value={{ openModal, setOpenModal }}>
            {children}

            {openModal && (
                <>
                    {/* Overlay */}
                    <div
                        onClick={() => setOpenModal(false)}
                        className="fixed inset-0 z-50 backdrop-blur-[1px] transition-all duration-300 bg-(--bg-overlay)"
                    />

                    {/* Modal */}
                    <div className="fixed inset-0 z-100 flex items-center justify-center p-4 duration-300 zoom-modal">
                        <div
                            className="relative w-full max-w-md rounded-2xl border shadow-2xl overflow-hidden bg-(--bg-card) border-(--border-subtle)"
                        >
                            {/* Close */}
                            <button
                                onClick={() => setOpenModal(false)}
                                className="absolute top-4 right-4 w-10 h-10 rounded-full flex items-center justify-center transition hover:bg-(--bg-hover) text-(--text-muted)"
                            >
                                <RxCross2 size={20} />
                            </button>

                            <div className="p-8 flex flex-col items-center">
                                {/* Icon */}
                                <div
                                    className="p-6 rounded-full flex items-center justify-center mb-6 bg-(--badge-modal-bg) border border-(--badge-pink-border)"
                                >
                                    <FiLogOut
                                        size={38}
                                        className="text-pink-500"
                                    />
                                </div>

                                {/* Heading */}
                                <h2
                                    className="text-3xl font-semibold text-center text-(--text-heading-alt)"
                                >
                                    Log out of{" "}
                                    <span className="bg-linear-to-r from-rose-400 via-pink-400 to-purple-400 bg-clip-text text-transparent">
                                        Avenza
                                    </span>
                                    ?
                                </h2>

                                {/* Description */}
                                <p
                                    className="mt-4 text-center text-sm max-w-xs leading-relaxed text-(--text-muted)"
                                >
                                    You will be signed out of your account and
                                    need to log in again to continue.
                                </p>

                                {/* Divider */}
                                <div className="flex items-center w-full mb-2 mt-4">
                                    <div
                                        className="flex-1 h-px bg-(--bg-divider)"
                                    />
                                    <span
                                        className="px-4 text-sm text-gray-500"
                                    >
                                        Are you sure?
                                    </span>
                                    <div
                                        className="flex-1 h-px bg-(--bg-divider)"
                                    />
                                </div>

                                {/* Buttons */}
                                <div className="grid grid-cols-2 gap-4 w-full">
                                    <button
                                        onClick={() => setOpenModal(false)}
                                        className="h-12 rounded-xl font-semibold border transition-all duration-200 active:scale-95 border-(--border-strong) hover:bg-(--bg-hover) text-(--text-body)"
                                    >
                                        Cancel
                                    </button>

                                    <button
                                        onClick={() => {
                                            logout();
                                            setOpenModal(false);
                                        }}
                                        className="h-12 rounded-xl font-semibold text-white hover:bg-(--accent-primary-hover) bg-(--accent-primary) border-(--accent-primary-border) transition-all border duration-300 active:scale-95"
                                    >
                                        Log out
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </>
            )}
        </ModalContext.Provider>
    );
};