import {createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { getCookie } from '../utils/helper'; // Adjust the import path as necessary
import {makeGetCall, makePostCall, authFetch } from '../utils/gateway';

let baseUrl = process.env.REACT_APP_API_BASE_URL;
baseUrl = 'https://localhost:7195/api'
// baseUrl = 'http://localhost:8080/api'   // docker
//baseUrl = 'https://homework-app-r-del-10082025-axemdcdjfeehbhad.eastus2-01.azurewebsites.net/api' // azure

// store/userSlice.js
export const fetchUser = createAsyncThunk("user/fetchUser", async () => {
  try {
  const response =  await authFetch('auth/me');

  if (response.status === 401) {
    throw new Error("Unauthorized, please login!");
  }

  if (!response.ok) {
    const errorText = await response.text(); // optional for debugging
    throw new Error(`Failed to fetch user: ${errorText}`);
  }

  if(response.ok){
    const data = await response.json(); // should include { username }
    return data;
  }
  else{

    return 'error';
  }
} catch (error) {
  console.error("Fetch error:", error.message || error); // ✅ Show readable error
  return 'error';
}
});



export const loginUser = createAsyncThunk("user/loginUser", async (loginCredentials,{ rejectWithValue }) => {
    // const response = await fetch(`${baseUrl}/auth/login`, {
    //     method: "POST",
    //     credentials: "include",
    //     headers: {
    //       'X-XSRF-TOKEN': getCookie("XSRF-TOKEN"), 
    //       "Content-Type": "application/json",
    //     },
    //     body: JSON.stringify(loginCredentials  )
    // });
 //   const call = makeGetCall("auth/login");
    const response = await makePostCall('auth/login', loginCredentials);

    if(!response.ok && (response.status === 401)) {
      var error = await response.json(); 
      return rejectWithValue(error.message);
    }
    if (!response.ok) {
        throw new Error("Failed to login");
    }
    if(response.ok){
        const data = await response.json();
        const expiry = data.expiry;
        setTimeout(async () => {
        //  await refreshTokenCall() 

        // need to implement when to call refresh token 
        },
           (expiry - 1) * 1000); // refresh 1 minute before expiry

    return data;
    }
});

export const refreshTokenCall = createAsyncThunk("user/refresh", async () =>{

    const response = await makeGetCall('auth/refresh');

     if (!response.ok) {
        throw new Error("Failed to get refresh token");
    }
    if(response.ok){
        const data = await response.json();
        return data;
    }
});

export const antiforgerToken  = createAsyncThunk("user/antiforgeryToken", async (credentials) => {

    const response = await makeGetCall('auth/antiforgery-token');

    if (!response.ok) {
        throw new Error("Failed to login");
    }
    console.log('Antiforgery token present in cookies:', document.cookie.includes("XSRF-TOKEN="));
    return 'antiforgery token fetched successfully';
});


export const logoutUser = createAsyncThunk("user/logoutUser", async () => {
    const response = await fetch(`${baseUrl}/auth/logout`, {
        method: "POST",
        credentials: "include",
        headers: {
          'X-XSRF-TOKEN': getCookie("XSRF-TOKEN"), 
          "Content-Type": "application/json",
        },
    });

    if (!response.ok) {
        throw new Error("Failed to logout");
    }
      return true;
});

const user = createSlice({
    name: 'user',
    initialState: {
        user: null,
        status: 'idle',
        error: null
    },
    reducers: {},
    extraReducers: (builder) => {
        builder
        .addCase(fetchUser.pending, (state) => {
        state.status = "loading";
      })
      .addCase(fetchUser.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.userName = action.payload.username;
        state.studentId = action.payload.studentId;
        state.loggedOut = false;
      })
      .addCase(fetchUser.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.error.message;
        state.userName = null;
      })
      .addCase(loginUser.fulfilled, (state, action) => {
          state.user = action.payload;
          state.userName = action.payload.username;
          state.status = 'succeeded';
      })
      .addCase(loginUser.rejected, (state, action) => {
          state.user = null;
          state.userName = null;
          state.status = 'failed';
          state.error = action.payload || action.error.message;
      })
      .addCase(logoutUser.fulfilled, (state) => {
          state.user = null;
          state.userName = null;
          state.status = "idle";
          state.error = null;
          state.loggedOut = true;
          })
          
        .addCase(refreshTokenCall.fulfilled, (state)=>{
            state.status = 'refresh succeeded';
        })
        .addCase(refreshTokenCall.rejected, (state)=>{
            state.user = null;
            state.userName = null;
            state.status = "idle";
            state.error = 'refresh token failed';
            state.loggedOut = true;
        })
        
        ;
    }
});

export default user.reducer;