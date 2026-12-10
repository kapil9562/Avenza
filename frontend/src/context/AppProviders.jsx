import { GoogleOAuthProvider } from '@react-oauth/google';
import { ThemeProvider } from './ThemeContext';
import ToastProvider from './ToastContext';
import { AuthProvider } from './AuthContext';
import { SearchProvider } from './SearchContext';
import { ProductsProvider } from './ProductsContext';
import { FavItemsProvider } from './FavItemsContext';
import { CartProvider } from './CartContext';
import { ModalProvider } from './ModalContext'

export function AppProviders({ children }) {
  return (
    <ThemeProvider>
      <ToastProvider>
        <AuthProvider>
          <GoogleOAuthProvider clientId="500656225818-ihebsubvhf87nbn1rqvg36b88to08b1d.apps.googleusercontent.com">
            <SearchProvider>
              <ProductsProvider>
                <FavItemsProvider>
                  <CartProvider>
                    <ModalProvider>
                      {children}
                    </ModalProvider>
                  </CartProvider>
                </FavItemsProvider>
              </ProductsProvider>
            </SearchProvider>
          </GoogleOAuthProvider>
        </AuthProvider>
      </ToastProvider>
    </ThemeProvider>
  );
}