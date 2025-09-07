import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

// Fetch user profile thunk
export const fetchUserData = createAsyncThunk(
  "user/fetchUserData",
  async (_, thunkAPI) => {
    const state = thunkAPI.getState();
    const token = state.auth.jwt;

    if (!token) throw new Error("No JWT token found");

    const response = await fetch("http://localhost:3001/api/v1/user/profile", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.message || "Failed to fetch user data");
    }

    const data = await response.json();
    return data;
  }
);

// PUT user profile thunk
export const updateUserData = createAsyncThunk(
  "user/updateUserData",
  async ({ firstName, lastName }, thunkAPI) => {
    const state = thunkAPI.getState();
    const token = state.auth.jwt;

    if (!token) throw new Error("No JWT token found");

    const response = await fetch("http://localhost:3001/api/v1/user/profile", {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ firstName, lastName }),
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.message || "Failed to update user profile");
    }

    const data = await response.json();
    return data;
  }
);

const userSlice = createSlice({
  name: "user",
  initialState: {
    data: null,
    name: null,
    status: "idle",
    error: null,
  },
  reducers: {
    userLogout: (state) => {
      state.data = null;
      state.name = null;
      state.status = "idle";
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchUserData.pending, (state) => {
        state.status = "loading";
      })
      .addCase(fetchUserData.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.name =
          action.payload.body.firstName + " " + action.payload.body.lastName;
        delete action.payload.body.firstName;
        delete action.payload.body.lastName;
        state.data = action.payload.body;

        state.error = null;
      })
      .addCase(fetchUserData.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.payload || action.error.message;
      })
      .addCase(updateUserData.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.name =
          action.payload.body.firstName + " " + action.payload.body.lastName;
        delete action.payload.body.firstName;
        delete action.payload.body.lastName;
        state.data = action.payload.body;
        state.error = null;
      })
      .addCase(updateUserData.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.payload || action.error.message;
      });
  },
});

export const { userLogout } = userSlice.actions;
export default userSlice.reducer;
