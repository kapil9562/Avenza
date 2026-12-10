import { orderApi } from "./api";

export const saveAddress = ({ userId, fullName, phone, addressLine1, addressLine2, city, state, pinCode, country }) => orderApi.post("/save-address", {
  userId, fullName, phone, addressLine1, addressLine2, city, state, pinCode, country
});

export const getAddress = ({ userId }) => orderApi.get(`/get-address?userId=${userId}`);

export const buyNow = ({ order, addressId, paymentMethod, userId }) => orderApi.post("/buy-now", { order, addressId, paymentMethod, userId });

export const verifyPayment = ({ sessionId, userId }) => orderApi.post("/verify-payment", { sessionId, userId });

export const getOrders = ({ userId, time = [], status = [], skip = 0 }) => {
  const statusParam = encodeURIComponent(status.join(","));
  const timeParam = encodeURIComponent(time.join(","));
  return orderApi.get(`/get-orders?userId=${userId}&time=${timeParam}&status=${statusParam}&skip=${skip}`);
};

export const getOrderDetail = ({ userId, orderId }) => orderApi.get(`/get-order-detail?userId=${userId}&orderId=${orderId}`);