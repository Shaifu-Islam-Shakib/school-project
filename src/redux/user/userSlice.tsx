import { fetchUserProfile, upload_image } from './userApi.tsx'
import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'

const initialState = {
  isLoading: false,
  userInfo: null,
  error: false
}

const fetchUserInfo = createAsyncThunk('user/fetchUserInfo',
  async (userId, { rejectWithValue }) => {
    try {
      const response = await fetchUserProfile(userId)
      return response.data
    } catch (err) {
      return rejectWithValue(err)
    }
  }
)

const uploadImage = createAsyncThunk('user/uploadImage',
  async ({ userId, formdata }, { rejectWithValue }) => {
    try {
      if(!userId||!formdata) return rejectWithValue('Required userId and formdata')
      const response = await upload_image(userId, formdata)
      return response.data
    } catch (err) {
      return rejectWithValue(err.message)

    }
  }
)
const userSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {
    clearUserInfo: (state) => {
      state.userInfo = null
    }

  },
  extraReducers: (builder) => {
    builder.addCase(fetchUserInfo.pending, (state) => {
      state.isLoading = true;
    })
      .addCase(fetchUserInfo.fulfilled, (state, action) => {
        if (action.payload.code === 200) {
          state.isLoading = false;
          state.userInfo = action.payload.data
        }
      })
      .addCase(fetchUserInfo.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.error.message
      })
      .addCase(uploadImage.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(uploadImage.fulfilled, (state, action) => {
        if (action.payload.code === 200) {
          state.isLoading = false;
          state.userInfo = { ...state.userInfo, ...action.payload.data }
        }
      })
      .addCase(uploadImage.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.error.message
      })


  }
})

const { clearUserInfo } = userSlice.actions;
const userReducer = userSlice.reducer;
export { userReducer, clearUserInfo, fetchUserInfo, uploadImage } 