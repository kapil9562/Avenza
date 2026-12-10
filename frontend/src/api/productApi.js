import { productApi } from "./api";

export const getProducts = ({ skip = 0, category, limit, title, productId, productIds }) => {
  const params = new URLSearchParams();

  params.append('skip', skip);       // always add skip
  if (category) params.append('category', category); // only if defined
  if (limit) params.append('limit', limit);
  if (title) params.append('search', title);
  if (productId) params.append('productId', productId);
  if (productIds) params.append('productIds', productIds);

  return productApi.get(`?${params.toString()}`);
};

export const getAllCategory = () => productApi.get('/category-list');

export const productReview = ({ productId, rating, comment, reviewerName, reviewerEmail }) => productApi.post("/post-review", {
  productId,
  rating,
  comment,
  reviewerName,
  reviewerEmail
});