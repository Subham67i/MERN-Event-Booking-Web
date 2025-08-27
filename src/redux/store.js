import { applyMiddleware, compose, legacy_createStore as createStore } from "redux";
import { rootReducer } from "./rootReducer";
import logger from "redux-logger";
import { thunk } from "redux-thunk"; // note: must destructure `thunk`

const composeEnhancers =
  window.__REDUX_DEVTOOLS_EXTENSION_COMPOSE__ || compose;

let middlewares = [logger, thunk];

export const store = createStore(
  rootReducer,
  composeEnhancers(applyMiddleware(...middlewares))
);
