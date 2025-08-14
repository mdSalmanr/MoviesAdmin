
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

export const registerUser = createAsyncThunk(
  "auth/register",
  async ({ email, password }) => {
    try {
      const res = await axios.post(
        `https://identitytoolkit.googleapis.com/v1/accounts:signUp?key=AIzaSyDuP64yfxUHwL1N6EK4fKyFIXf3GuZo1Fk`,
        {
          email,
          password,
          returnSecureToken: true,
        }
      );
      
      return res.data;
    } catch (error) {
      return error.message
    }
  }
);


export const LoginUser = createAsyncThunk(
  "auth/login",
  async ({ email, password }) => {
    try {
      const res = await axios.post(
        `https://identitytoolkit.googleapis.com/v1/accounts:signInWithPassword?key=AIzaSyDuP64yfxUHwL1N6EK4fKyFIXf3GuZo1Fk`,
        {
          email,
          password,
          returnSecureToken: true,
        }
      );
      localStorage.setItem("token", res.data.idToken);
      return res.data;
    } catch (error) {
      return error.message;
    }
  }
);

const AuthSlice = createSlice({
  name: "auth",
  initialState: {
    user: null,
    loading: false,
    error: null,
    isLoggedIn: !!localStorage.getItem("token"), 
    token: localStorage.getItem("token") || null,
  },
  reducers: {
    logout(state) {
      state.user = null;
      state.token = null;
      state.isLoggedIn = false; 
      localStorage.removeItem("token");
    },
    setLoading(state,action){
      state.loading = action.payload;
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(registerUser.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(registerUser.fulfilled, (state, action) => {
        state.loading = false;
        state.user = action.payload;
        
      })
      .addCase(registerUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      
      .addCase(LoginUser.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(LoginUser.fulfilled, (state, action) => {
        state.loading = false;
        state.user = action.payload;
        state.token = action.payload.idToken;
        state.isLoggedIn = true; 
      })
      .addCase(LoginUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const { logout } = AuthSlice.actions;
export const AuthAction = AuthSlice.actions
export default AuthSlice.reducer;












