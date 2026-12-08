import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  activeUrl: localStorage.getItem("Heading-Nav") || "Dashboard",
};

const LinkSlice = createSlice({
  name: "LinkState",
  initialState,

  reducers: {
    setActiveUrl: (state, action) => {
      state.activeUrl = action.payload;

      localStorage.setItem("Heading-Nav", action.payload);
    },
  },
});

export const { setActiveUrl } = LinkSlice.actions;

export default LinkSlice.reducer;
