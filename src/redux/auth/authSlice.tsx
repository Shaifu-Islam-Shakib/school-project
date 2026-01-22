import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import { loginApi, logoutApi } from './authAPI.tsx';
import { fetchUserInfo } from '../user/userSlice.tsx'
const initialState = {
  isLoading: false,
  isLoggedIn: false,
  userId: null,
  error: false
}
const loginState = createAsyncThunk('auth/login',
  async (loginData, { dispatch, rejectWithValue }) => {
    try {
      const response = await loginApi(loginData)
      const userId = response.data.userId
     await dispatch(fetchUserInfo(userId))
    
      return response.data.userId
    } catch (err) {
      return rejectWithValue(err.message)
    }
  }
)
const logoutState = createAsyncThunk('auth/logout',
  async (_, { rejectWithValue }) => {
    try {
      const response = await logoutApi()
      return response.data
    } catch (err) {
      console.error('Error:', err);
      return rejectWithValue(err.message)
    }
  }
)
const authSlice = createSlice({
  name: 'auth',
  initialState,
  /* reducers: {
    logout: (state) => {
      console.log('Logout called')
      state.isLoggedIn = false
      state.userData = null
    }
  }, */
  extraReducers: (builder) => {
    builder.addCase(loginState.pending, (state) => {
      state.isLoading = true
    })
      .addCase(loginState.fulfilled, (state, action) => {
        state.isLoading = false
      
          state.userId = action.payload
          state.isLoggedIn = true
        
      })
      .addCase(loginState.rejected, (state, action) => {
        state.isLoading = false
        state.error = action.error.message
      })
      .addCase(logoutState.pending, (state) => {
        state.isLoading = true
      })
      .addCase(logoutState.fulfilled, (state, action) => {
        state.isLoading = false
        if (action.payload.code == 200) {
          state.userData = {}
          state.isLoggedIn = false
        }
      })
      .addCase(logoutState.rejected, (state, action) => {
        state.isLoading = false
        state.error = action.error.message
      })
  }
})

const authReducer = authSlice.reducer;

const action = authSlice.actions;
export { authSlice, authReducer, logoutState, loginState };