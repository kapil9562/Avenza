import React, { useEffect, useRef, useState } from 'react'
import { IoHome } from "react-icons/io5";
import { useNavigate } from 'react-router-dom';
import { FaMagic, FaCar } from "react-icons/fa";
import { MdDevices, MdOutlineChair } from "react-icons/md";
import { GiClothes } from "react-icons/gi";
import { HiOutlineShoppingBag } from "react-icons/hi";
import { FcBusinessman, FcBusinesswoman, FcSportsMode } from "react-icons/fc";
import { IoIosArrowUp } from "react-icons/io";
import { TbLayoutSidebarRightExpandFilled } from "react-icons/tb";
import { useProducts } from '../../context/context';


function SideMenu({ setShow, show, setActiveTab, activeTab }) {

    const backdropRef = useRef(null);
    const navigate = useNavigate();

    const { categories, setCache } = useProducts();
    const [currentIdx, setCurrentIdx] = useState(null);

    const categoryIcons = [
        {
            Icon: FaMagic,
            color: "#ec4899",
        },
        {
            Icon: MdDevices,
            color: "#3b82f6",
        },
        {
            Icon: GiClothes,
            color: "#a855f7",
        },
        {
            Icon: HiOutlineShoppingBag,
            color: "#f97316",
        },
        {
            Icon: MdOutlineChair,
            color: "#22c55e",
        },
        {
            Icon: FcBusinessman,
            color: "#6366f1",
        },
        {
            Icon: FcSportsMode,
            color: "#14b8a6",
        },
        {
            Icon: FaCar,
            color: "#ef4444",
        },
        {
            Icon: FcBusinesswoman,
            color: "#ec4899",
        },
    ];

    useEffect(() => {
        const handleClickOutside = (e) => {

            if (
                backdropRef.current &&
                backdropRef.current.contains(e.target)
            ) return;

            setShow(false);
        };

        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, [setShow]);

    const handleTabClick = (tab, pCategory) => {
        if (tab === activeTab) return;

        setActiveTab(tab);
        setCache({});

        if (tab === "HOME") {
            navigate("/home");
            setShow(false);
            return;
        }

        navigate(`/${pCategory}/${tab}`);
        setShow(false)
    };

    useEffect(() => {
        if (show) {
            document.body.style.overflow = "hidden";
        } else {
            document.body.style.overflow = "auto";
        }

        return () => {
            document.body.style.overflow = "auto";
        };
    }, [show]);

    return (
        <div>

            <div
                className={`fixed inset-0 z-99 transition-opacity duration-700 cursor-pointer ease-in-out ${show
                    ? "opacity-100 pointer-events-auto bg-(--bg-overlay-light)"
                    : "opacity-0 pointer-events-none bg-transparent"
                    }`}
            />

            <div className={`${show ? "block translate-x-0" : "-translate-x-full"} absolute top-0 z-99 w-70 transition-all duration-500 overflow-y-auto h-screen no-scrollbar will-change-transform transform-gpu cursor-default sideMenuBg pb-15`} ref={backdropRef}>
                <div className="flex flex-row pt-3 pl-1 items-center gap-3 sticky top-0 z-50 pb-2 border-b-2 justify-between px-4 border-(--border-subtle) sideMenuBg">
                    {/* LOGO */}
                    <div className='cursor-pointer flex justify-center items-center' onClick={() => handleTabClick("HOME")}>
                        <img src='/assets/logo.webp' alt="logo" className='sm:w-35 w-30 object-cover' />
                    </div>
                    {/* categories taggle btn */}
                    <div onClick={() => setShow(!show)}>
                        <TbLayoutSidebarRightExpandFilled size={28} className="text-(--text-body-light) cursor-pointer" />
                    </div>
                </div>

                <div className='h-auto p-4 gap-1 flex flex-col'>
                    <div className="bg-(--bg-glass-menu) backdrop-blur-[1px] border-(--border-subtle) rounded-2xl border-2 overflow-hidden pb-2">
                        <div className={`text-(--text-body-light) px-4 py-2 p-4 items-center gap-4 flex flex-row cursor-pointer ${activeTab === "HOME" && "bg-(--bg-sidemenu-active)"}`} onClick={() => handleTabClick("HOME")}>
                            <IoHome size={24} />
                            <span className='font-semibold flex justify-center items-center'>HOME</span>
                        </div>
                        <div className='flex flex-col gap-1'>
                            {categories.map((item, idx) => {
                                const { Icon, color } = categoryIcons[idx] || {};
                                const isParentActive = item.categories.includes(activeTab);

                                return (
                                    <div
                                        key={idx}
                                        className="flex flex-col cursor-pointer group"
                                    >
                                        <div className={`flex flex-row px-4 py-2 w-full items-center gap-4 ${isParentActive && "bg-(--bg-sidemenu-active) cursor-pointer"} relative`} onClick={() => currentIdx === idx ? setCurrentIdx(null) : setCurrentIdx(idx)}>
                                            <Icon size={24} style={{ color }} />
                                            <span className={`font-semibold flex justify-center items-center`} style={{ color }}>
                                                {item.parentCategory}
                                            </span>
                                            <IoIosArrowUp className={`absolute right-5 text-gray-700 group-hover:text-orange-500 ${currentIdx === idx && "rotate-180 text-orange-500"} duration-300`} />
                                        </div>
                                        {<div className={`grid transition-all duration-500 ease-in-out ${currentIdx === idx ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                                            }`}>
                                            <ul className="min-h-0 overflow-hidden list-disc pl-20">
                                                {item.categories.map((sub, i) => (
                                                    <li
                                                        key={i}
                                                        className={`font-semibold cursor-pointer hover:text-orange-500 ${activeTab === sub?.name
                                                                ? "text-orange-500"
                                                                : "text-(--text-body-light)"
                                                            }`}
                                                        onClick={() => handleTabClick(sub?.name, item.parentCategory)}
                                                    >
                                                        {sub?.name}
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>}
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default SideMenu