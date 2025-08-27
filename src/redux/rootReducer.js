import { combineReducers } from "redux";
import * as alertReducer from "./aleart/aleartReducer"
import * as userReducer from "./users/userReducer";

export const rootReducer = combineReducers({
    [alertReducer.alertFeatureKey] : alertReducer.reducer,
    [userReducer.usersFeatureKey] : userReducer.reducer
})