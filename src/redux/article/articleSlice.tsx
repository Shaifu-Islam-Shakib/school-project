import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import {
  fetchAuthorArticles,
  fetchAllArticles,
  addNewArticle,
  updateStatus
} from './apiService.tsx';
const initialState = {
  isLoading: false,
  byId: {},
  allIds: [],
  authorArticles: {},
  articleByStatus: {
    pending: [],
    approved: [],
  },
  error: false
}

const fetchAllArticle = createAsyncThunk('articles/fetchAllArticle',
  async (_, { rejectWithValue }) => {
    try {
      const response = await fetchAllArticle()
      return response.data
    } catch (err) {
      return rejectWithValue(err.message)
    }
  }
)
const fetchAuthorArticle = createAsyncThunk('articles/fetchAuthorArticle',
  async (authorId, { rejectWithValue }) => {

    try {
      const response = await fetchAuthorArticles(authorId)
      return response.data
    } catch (err) {
      console.log(err.message)
      return rejectWithValue(err.message)

    }
  }
)
const addNewArticles = createAsyncThunk('article/addNewArticle',
  async (articleData, { rejectWithValue }) => {
    try {
      const response = await addNewArticle(articleData)
      return response.data
    } catch (err) {
      return rejectWithValue(err.message)

    }
  }
)
/* const updateStatus = createAsyncThunk('article/updateStatus',
  async ({ articleId, status }, { rejectWithValue }) => {
    try {
      const response = await updateStatus({ articleId, status })
      if (!response.ok) {
        return rejectWithValue('did not get the response')
      }
      return response?.data
    } catch (err) {
      return rejectWithValue(err.message)

    }
  }
) */
const articleSlice = createSlice({
  name: 'articles',
  initialState,
  reducers: {
    clearAuthorArticle: (state) => {
      state.authorArticles = {}
    }
  },
  extraReducers: (builder) => {
    builder.addCase(fetchAllArticle.pending, (state) => {
      state.isLoading = true
    })
      .addCase(fetchAllArticle.fulfilled, (state, action) => {
        state.isLoading = false
        action.payload.forEach(article => {
          state.byId[article._id] = article
          if (!state.allIds.includes(article._id)) {
            state.allIds.push(article._id)
          }
        })
      })
      .addCase(fetchAllArticle.rejected, (state, action) => {
        state.isLoading = false
        state.error = action.error
      })
      .addCase(fetchAuthorArticle.pending, (state) => {
        state.isLoading = true
      })
      .addCase(fetchAuthorArticle.fulfilled, (state, action) => {
        state.isLoading = false
        const authorId = action.meta.arg

        state.authorArticles[authorId] = action.payload?.map(article => article._id)
        action.payload?.forEach((article) => {
          state.byId[article._id] = article
        });
      })
      .addCase(fetchAuthorArticle.rejected, (state, action) => {
        state.isLoading = false
        state.error = action.error?.message
      }).
      addCase(addNewArticles.pending, (state) => {
        state.isLoading = true
      })
      .addCase(addNewArticles.fulfilled, (state, action) => {
        const { article } = action.payload
        if (Object.keys(article).length < 1) return null
        state.byId[article._id] = article

        state.allIds.push(article._id)
        if (!state.authorArticles[article.author]) {
          state.authorArticles[article.author] = []
        }
        state.authorArticles[article.author]?.unshift(article._id)
      })
      .addCase(addNewArticles.rejected, (state, action) => {
        state.isLoading = false
        state.error = action.error.message
      })

  }
})

const articleReducer = articleSlice.reducer;
const { clearAuthorArticle } = articleSlice.actions
export { fetchAuthorArticle, fetchAllArticle, articleReducer, addNewArticles, clearAuthorArticle }