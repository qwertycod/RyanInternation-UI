// store.js
import { configureStore } from '@reduxjs/toolkit';
import counterReducer from './counterSlice';
import userReducer from "./userSlice";
import studentReducer from "./studentSlice";
import { persistStore, persistReducer } from 'redux-persist';
import storage from 'redux-persist/lib/storage';
import { combineReducers } from 'redux';


const persistConfig = {
  key: 'root',
  storage,
};

const logger = (store) => (next) => (action) => {
  console.log('Dispatching:', action);
  let result = next(action);
  console.log('Next State:', store.getState());
  return result;
};

const rootReducer = combineReducers({
  student: studentReducer,
   counter: counterReducer,
    user: userReducer,
});

const persistedReducer = persistReducer(persistConfig, rootReducer);

export const store = configureStore({
  reducer: persistedReducer,
   middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(logger),
});

export const persistor = persistStore(store);


// export const store = configureStore({
//   reducer: {
//     counter: counterReducer,
//     user: userReducer,
//     student: studentReducer,
//   }
// });
