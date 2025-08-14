// Redux/Reducers/Reducers.js
import { combineReducers } from "redux";
import { AuthReducers } from "./AuthReducers";

const Reducers = combineReducers({
  AuthReducers: AuthReducers,
});

export default Reducers;
