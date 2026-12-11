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
        </AuthProvider>
      </ToastProvider>
    </ThemeProvider>
  );
}