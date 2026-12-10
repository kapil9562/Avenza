import { useContext } from "react";
import { createContext } from "react";

export const AuthContext = createContext(null);
export const useAuth = () => useContext(AuthContext);

export const CartContext = createContext();
export const useCart = () => useContext(CartContext);

export const FavItemsContext = createContext();
export const useFavItem = () => useContext(FavItemsContext);

export const ModalContext = createContext();
export const useModal = () => useContext(ModalContext);

export const ProductsContext = createContext(null);
export const useProducts = () =>  useContext(ProductsContext);

export const SearchContext = createContext(null);
export const useSearch = () => useContext(SearchContext);

export const ThemeContext = createContext();
export const useTheme = () => useContext(ThemeContext);

export const ToastContext = createContext();
export const useToast = () => useContext(ToastContext);