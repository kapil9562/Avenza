import React, { useState } from "react";
import { useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import Lottie from "lottie-react";
import loader from "../assets/loader2.json";
import { useAuth, useToast } from "../context/context";
import { getAddress, saveAddress } from "../api/orderApi";
import { SEO, seoConfig } from "../seo";

const AddressPage = () => {
    
    const location = useLocation();
    const product = location?.state;
    
    const [loading, setLoading] = useState(false);
    const { user } = useAuth();
    const [originalAddress, setOriginalAddress] = useState(null);
    const [errors, setErrors] = useState({});
    const navigate = useNavigate();

    const toast = useToast();

    const [formData, setFormData] = useState({
        addressId: "",
        fullName: "",
        phone: "",
        addressLine1: "",
        addressLine2: "",
        city: "",
        state: "",
        pinCode: "",
        country: "India"
    });


    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const validate = () => {
        let newErrors = {};

        if (!formData.fullName) newErrors.fullName = "Full name is required";
        if (!/^\d{10}$/.test(formData.phone))
            newErrors.phone = "Enter valid 10 digit phone number";
        if (!formData.addressLine1)
            newErrors.addressLine1 = "Address is required";
        if (!formData.city) newErrors.city = "City is required";
        if (!formData.state) newErrors.state = "State is required";
        if (!/^\d{6}$/.test(formData.pinCode))
            newErrors.pinCode = "Enter valid 6 digit pincode";

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (validate()) {
            onSubmit(formData);
        }
    };

    const isAddressChanged = () => {
        if (!originalAddress) return true;

        return JSON.stringify(formData) !== JSON.stringify(originalAddress);
    };

    const onSubmit = async (data) => {
        try {
            setLoading(true);
            let addressId = data?.addressId;

            if (isAddressChanged() || !addressId) {

                const addRes = await saveAddress({
                    userId: user?._id,
                    fullName: data?.fullName?.trim(),
                    phone: data?.phone?.trim(),
                    addressLine1: data?.addressLine1?.trim(),
                    addressLine2: data?.addressLine2?.trim(),
                    city: data?.city?.trim(),
                    state: data?.state?.trim(),
                    pinCode: data?.pinCode?.trim(),
                    country: data?.country?.trim()
                });

                addressId = addRes?.data?.address?._id;

                setFormData(prev => ({
                    ...prev,
                    addressId
                }));
            }

            navigate('/checkout/payment-method', {state: {product:product, addressId:addressId}});

        } catch (error) {
            const msg = error?.response?.data?.message || error?.message || "Something went wrong !"
            toast.error(msg);
        } finally {
            setTimeout(() => {
                setLoading(false);
            }, 2000);
        }
    };

    useEffect(() => {
        const fetchAddress = async () => {
            try {
                const res = await getAddress({ userId: user?._id });
                const address = res?.data?.address;
                setFormData({
                    addressId: address._id || "",
                    fullName: address.fullName || "",
                    phone: address.phone || "",
                    addressLine1: address.addressLine1 || "",
                    addressLine2: address.addressLine2 || "",
                    city: address.city || "",
                    state: address.state || "",
                    pinCode: address.pinCode || "",
                    country: address.country || "India"
                })

                setOriginalAddress({
                    addressId: address._id || "",
                    fullName: address.fullName || "",
                    phone: address.phone || "",
                    addressLine1: address.addressLine1 || "",
                    addressLine2: address.addressLine2 || "",
                    city: address.city || "",
                    state: address.state || "",
                    pinCode: address.pinCode || "",
                    country: address.country || "India"
                })
            } catch (error) {
                const msg = error?.response?.data?.message || error?.message || "Something went wrong !"
                toast.error(msg);
            }
        }
        fetchAddress();
    }, [user?._id, toast]);

    return (
        <div className="w-full lg:min-h-[calc(100dvh-112px)] md:min-h-[calc(100dvh-80px)] min-h-[calc(100dvh-112px)] md:p-5">

            <SEO {...seoConfig.checkout} />

            <div className="max-w-2xl mx-auto p-6 rounded-xl bg-(--bg-primary) [box-shadow:var(--shadow-address)]">
                <h2 className="text-2xl font-semibold mb-6 text-(--text-heading-alt)">Shipping Address</h2>

                <form onSubmit={(e) => handleSubmit(e)} className="space-y-4">

                    {/* Full Name */}
                    <div>
                        <input
                            type="text"
                            name="fullName"
                            placeholder="Full Name"
                            value={formData.fullName}
                            onChange={handleChange}
                            className="border-2 p-3 w-full rounded-xl outline-none bg-(--bg-primary) border-(--border-primary) text-(--text-body) placeholder:text-(--text-placeholder)"
                        />
                        {errors.fullName && (
                            <p className="text-red-500 text-sm">{errors.fullName}</p>
                        )}
                    </div>

                    {/* Phone */}
                    <div>
                        <input
                            type="tel"
                            name="phone"
                            placeholder="Phone Number"
                            maxLength={10}
                            value={formData.phone}
                            onChange={handleChange}
                            className="border-2 p-3 w-full rounded-xl outline-none bg-(--bg-primary) border-(--border-primary) text-(--text-body) placeholder:text-(--text-placeholder)"
                        />
                        {errors.phone && (
                            <p className="text-red-500 text-sm">{errors.phone}</p>
                        )}
                    </div>

                    {/* Address Line 1 */}
                    <div>
                        <input
                            type="text"
                            name="addressLine1"
                            placeholder="House No, Street, Area"
                            value={formData.addressLine1}
                            onChange={handleChange}
                            className="border-2 p-3 w-full rounded-xl outline-none bg-(--bg-primary) border-(--border-primary) text-(--text-body) placeholder:text-(--text-placeholder)"
                        />
                        {errors.addressLine1 && (
                            <p className="text-red-500 text-sm">{errors.addressLine1}</p>
                        )}
                    </div>

                    {/* Address Line 2 */}
                    <input
                        type="text"
                        name="addressLine2"
                        placeholder="Landmark (Optional)"
                        value={formData.addressLine2}
                        onChange={handleChange}
                        className="border-2 p-3 w-full rounded-xl outline-none bg-(--bg-primary) border-(--border-primary) text-(--text-body) placeholder:text-(--text-placeholder)"
                    />

                    {/* City + State */}
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <input
                                type="text"
                                name="city"
                                placeholder="City"
                                value={formData.city}
                                onChange={handleChange}
                                className="border-2 p-3 w-full rounded-xl outline-none bg-(--bg-primary) border-(--border-primary) text-(--text-body) placeholder:text-(--text-placeholder)"
                            />
                            {errors.city && (
                                <p className="text-red-500 text-sm">{errors.city}</p>
                            )}
                        </div>

                        <div>
                            <input
                                type="text"
                                name="state"
                                placeholder="State"
                                value={formData.state}
                                onChange={handleChange}
                                className="border-2 p-3 w-full rounded-xl outline-none bg-(--bg-primary) border-(--border-primary) text-(--text-body) placeholder:text-(--text-placeholder)"
                            />
                            {errors.state && (
                                <p className="text-red-500 text-sm">{errors.state}</p>
                            )}
                        </div>
                    </div>

                    {/* Pincode */}
                    <div>
                        <input
                            type="text"
                            name="pinCode"
                            placeholder="Pincode"
                            value={formData.pinCode}
                            onChange={handleChange}
                            className="border-2 p-3 w-full rounded-xl outline-none bg-(--bg-primary) border-(--border-primary) text-(--text-body) placeholder:text-(--text-placeholder)"
                        />
                        {errors.pinCode && (
                            <p className="text-red-500 text-sm">{errors.pinCode}</p>
                        )}
                    </div>

                    {/* Submit Button */}
                    <button
                        type="submit"
                        className="w-full min-h-12 border-2 hover:bg-(--accent-primary-hover) bg-(--accent-primary) border-(--accent-primary-border) relative text-white py-3 rounded-lg transition cursor-pointer disabled:cursor-not-allowed flex justify-center items-center shadow-md"
                        disabled={loading}
                    >
                        {loading ?
                            <Lottie
                                animationData={loader}
                                loop={true}
                                className="w-50 h-50 absolute "
                            /> :
                            <span className="font-semibold">Continue to Payment</span>
                        }
                    </button>

                </form>
            </div>
        </div>
    );
};

export default AddressPage;