import { favoriteApi } from "./api";

export const toggleFav = ({ UserId, ProductId }) => favoriteApi.post('/toggle', {
  UserId,
  ProductId
});

export const clearFav = ({ uid }) => favoriteApi.post('/clearall', {
  uid
});

export const getFavItems = ({ UserId }) => favoriteApi.get(`/getitems?UserId=${UserId}`);
