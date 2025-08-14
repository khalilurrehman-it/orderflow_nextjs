// Redux/Reducers/AuthReducers.js
import { LOGIN_SUCCESS, LOGOUT } from "../Constants/AuthConstants";

export const initialState = {
  isAuthenticated: false,
  user: null,
};

export const AuthReducers = (state = initialState, action) => {
  switch (action.type) {
    case LOGIN_SUCCESS:
      return {
        ...state,
        isAuthenticated: true,
        user: action.payload,
      };
    case LOGOUT:
      return {
        ...state,
        isAuthenticated: false,
        user: null,
      };
    default:
      return state;
  }
};
