import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";

export const getchallenge = createAsyncThunk("challenge/get", (async) => {
  try {
    let result = axios.get("https://wejha.vercel.app/challenge/");
    return result;
  } catch (error) {
    console.log(error);
  }
});

export const addchallenge = createAsyncThunk(
  "challenge/add",
  async (newchallenge) => {
    try {
      let result = axios.post(
        "https://wejha.vercel.app/challenge/add",
        newchallenge
      );
      return result;
    } catch (error) {
      console.log(error);
    }
  }
);

export const deletechallenge = createAsyncThunk(
  "challenge/delete",
  async (id) => {
    try {
      let result = axios.delete(`https://wejha.vercel.app/challenge/${id}`);
      return result;
    } catch (error) {
      console.log(error);
    }
  }
);

export const editchallenge = createAsyncThunk(
  "challenge/edit",
  async ({ id, newprog }) => {
    try {
      let result = axios.put(`https://wejha.vercel.app/challenge/${id}`, newprog);
      return result;
    } catch (error) {
      console.log(error);
    }
  }
);

const initialState = {
  challengeList: [],
  status: null,
};

export const challengeSlice = createSlice({
  name: "challenge",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(getchallenge.pending, (state) => {
        state.status = "pending";
        state.error = null;
      })
      .addCase(getchallenge.fulfilled, (state, action) => {
        state.status = "success";
        state.challengeList = action.payload?.data.challenges;
      })
      .addCase(getchallenge.rejected, (state) => {
        state.status = "fail";
      })

      .addCase(addchallenge.pending, (state) => {
        state.status = "pending";
        state.error = null;
      })
      .addCase(addchallenge.fulfilled, (state, action) => {
        state.status = "success";
        state.user = action.payload.newchallenge;
      })
      .addCase(addchallenge.rejected, (state) => {
        state.status = "fail";
      })

      .addCase(deletechallenge.pending, (state) => {
        state.status = "pending";
        state.error = null;
      })
      .addCase(deletechallenge.fulfilled, (state) => {
        state.status = "success";
      })
      .addCase(deletechallenge.rejected, (state) => {
        state.status = "fail";
      
      })

      .addCase(editchallenge.pending, (state) => {
        state.status = "pending";
        state.error = null;
      })
      .addCase(editchallenge.fulfilled, (state) => {
        state.status = "success";
      })
      .addCase(editchallenge.rejected, (state) => {
        state.status = "fail";
      });
  },
});

// export const { } = challengeSlice.actions;

export default challengeSlice.reducer;
