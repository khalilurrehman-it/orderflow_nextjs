// Redux/Actions/AuthActions.js
import { LOGIN_SUCCESS, LOGOUT } from "../Constants/AuthConstants";

export const loginSuccess = (userData) => ({
  type: LOGIN_SUCCESS,
  payload: userData,
});

export const logout = () => ({
  type: LOGOUT,
});
