import { authApi } from "./api";

export const googleAuth = (code) => authApi.get(`/google?code=${code}`);

export const signup = ({ email, password, name }) => authApi.post(`/signup`, {
  email,
  password,
  name
});

export const sendOtp = ({ email }) => authApi.post(`/sendotp`, { email });

export const verifyOtp = ({ name, email, password, otp }) => authApi.post(`/verifyotp`, {
  name,
  email,
  password,
  otp
});

export const sendResetOtp = ({ email }) => authApi.post('/forgot-password', { email })
export const verifyResetOTP = ({ email, otp }) => authApi.post('/verify-reset-otp', { email, otp })
export const resetPassword = ({ email, password }) => authApi.post('/reset-password', { email, password })


export const emailLogin = ({ email, password }) => authApi.post("/emaillogin", {
  email,
  password
});

export const getCurrentUser = () => authApi.get('/get-current-user');

export const logoutUser = () => authApi.post('/logout');
