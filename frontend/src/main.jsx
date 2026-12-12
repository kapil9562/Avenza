
import { createRoot } from "react-dom/client";
import { lazy, Suspense } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import "./index.css";

import App from "./App.jsx";
import { AppProviders } from "./context/AppProviders.jsx";

import {
  Container,
  ProtectedRoute,
  ResponsiveLanding,
} from "./components";

import PublicRoute from "./components/common/PublicRoute.jsx";
import PageLoader from "./components/common/PageLoader.jsx";
import { HelmetProvider } from "react-helmet-async";

// Lazy-loaded pages
const AccountDetail = lazy(() => import("./pages/AccountDetail.jsx"));
const Login = lazy(() => import("./pages/Login.jsx"));
const Signup = lazy(() => import("./pages/Signup.jsx"));
const ProductDetails = lazy(() => import("./pages/ProductDetails.jsx"));
const CartDetails = lazy(() => import("./pages/CartDetails.jsx"));
const SearchResults = lazy(() => import("./pages/SearchResults.jsx"));
const About = lazy(() => import("./pages/About.jsx"));
const Orders = lazy(() => import("./pages/Orders.jsx"));
const OrderSuccess = lazy(() => import("./pages/OrderSuccess.jsx"));
const PaymentFailed = lazy(() => import("./pages/PaymentFailed.jsx"));
const OrderDetail = lazy(() => import("./pages/OrderDetail.jsx"));
const ForgetPass = lazy(() => import("./pages/ForgetPass.jsx"));
const ResetPass = lazy(() => import("./pages/ResetPass.jsx"));
const PageNotFound = lazy(() => import("./pages/PageNotFound.jsx"));
const AddressPage = lazy(() => import("./pages/AddressPage.jsx"));
const Checkout = lazy(() => import("./pages/Checkout.jsx"));
const FavoriteProducts = lazy(() => import("./pages/FavoriteProducts.jsx"));

createRoot(document.getElementById("root")).render(
  <HelmetProvider>
    <BrowserRouter>
      <AppProviders>
        <Suspense fallback={<PageLoader />}>
          <Routes>
            {/* Landing Page */}
            <Route path="/" element={<ResponsiveLanding />} />

            {/* Main Layout */}
            <Route element={<App />}>
              <Route path="/home" element={<Container />} />
              <Route path="/:pCategory/:category" element={<Container />} />

              {/* Product */}
              <Route
                path="/:slug/p/:productId"
                element={<ProductDetails />}
              />

              {/* Checkout */}
              <Route
                path="/checkout"
                element={
                  <ProtectedRoute>
                    <AddressPage />
                  </ProtectedRoute>
                }
              />

              <Route
                path="/carts/checkout"
                element={
                  <ProtectedRoute>
                    <AddressPage />
                  </ProtectedRoute>
                }
              />

              <Route
                path="/checkout/payment-method"
                element={
                  <ProtectedRoute>
                    <Checkout />
                  </ProtectedRoute>
                }
              />

              {/* Order Status */}
              <Route
                path="/success"
                element={
                  <ProtectedRoute>
                    <OrderSuccess />
                  </ProtectedRoute>
                }
              />

              <Route
                path="/cancel"
                element={
                  <ProtectedRoute>
                    <PaymentFailed />
                  </ProtectedRoute>
                }
              />

              {/* Account & Orders */}
              <Route path="/my-account" element={<AccountDetail />} />

              <Route
                path="/my-account/my-orders"
                element={
                  <ProtectedRoute>
                    <Orders />
                  </ProtectedRoute>
                }
              />

              <Route
                path="/my-account/my-orders/search-results"
                element={
                  <ProtectedRoute>
                    <Orders />
                  </ProtectedRoute>
                }
              />

              <Route
                path="/my-account/my-orders/:id"
                element={
                  <ProtectedRoute>
                    <OrderDetail />
                  </ProtectedRoute>
                }
              />

              {/* Cart & Wishlist */}
              <Route
                path="/carts"
                element={
                  <ProtectedRoute>
                    <CartDetails />
                  </ProtectedRoute>
                }
              />

              <Route
                path="/favorite-products"
                element={
                  <ProtectedRoute>
                    <FavoriteProducts />
                  </ProtectedRoute>
                }
              />

              {/* Public Pages */}
              <Route path="/about" element={<About />} />
              <Route path="/search" element={<SearchResults />} />

              {/* Authentication */}
              <Route
                path="/login"
                element={
                  <PublicRoute>
                    <Login />
                  </PublicRoute>
                }
              />

              <Route
                path="/signup"
                element={
                  <PublicRoute>
                    <Signup />
                  </PublicRoute>
                }
              />

              <Route
                path="/forgetpassword"
                element={
                  <PublicRoute>
                    <ForgetPass />
                  </PublicRoute>
                }
              />

              <Route
                path="/reset-password/:email"
                element={
                  <PublicRoute>
                    <ResetPass />
                  </PublicRoute>
                }
              />

              {/* 404 */}
              <Route path="*" element={<PageNotFound />} />
            </Route>
          </Routes>
        </Suspense>
      </AppProviders>
    </BrowserRouter>
  </HelmetProvider>
);
