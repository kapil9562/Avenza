import { cartApi } from "./api";

export const addCart = ({ uid, product_id, qty }) => cartApi.post("/add", {
  uid,
  product_id,
  qty,
});

export const getCart = ({ uid }) => cartApi.get(`/get?uid=${uid}`);

export const updateQty = ({ uid, product_id, qtyChange }) => cartApi.post("/updateqty", {
  uid,
  product_id,
  qtyChange
});

export const clearCart = ({ uid }) => cartApi.post("/clearall", { uid });