import { combineReducers } from 'redux';
import { articleReducer } from './article/articleSlice.tsx'
import { authReducer, authSlice } from './auth/authSlice.tsx'
import {userReducer} from './user/userSlice.tsx'
const rootReducer = combineReducers({
  articles: articleReducer,
  auth: authReducer,
  user:userReducer
})
export default rootReducer