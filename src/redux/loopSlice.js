import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  loopData: [],
};

const loopSlice = createSlice({
  name: "loop",
  initialState,
  reducers: {
    setLoopData: (state, action) => {
      state.loopData = action.payload;
    },
    applyLoopLike: (state, action) => {
      const { loopId, likes } = action.payload;
      state.loopData = state.loopData.map((loop) =>
        String(loop._id) === String(loopId) ? { ...loop, likes } : loop,
      );
    },
    applyLoopComments: (state, action) => {
      const { loopId, comments } = action.payload;
      state.loopData = state.loopData.map((loop) =>
        String(loop._id) === String(loopId) ? { ...loop, comments } : loop,
      );
    },
  },
});

export const { setLoopData, applyLoopLike, applyLoopComments } =
  loopSlice.actions;

export default loopSlice.reducer;
