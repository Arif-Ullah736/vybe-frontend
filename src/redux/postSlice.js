import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  postData: [],
};

const postSlice = createSlice({
  name: "post",
  initialState,
  reducers: {
    setPostData: (state, action) => {
      state.postData = action.payload;
    },
    applyPostLike: (state, action) => {
      const { postId, likes } = action.payload;
      state.postData = state.postData.map((post) =>
        String(post._id) === String(postId) ? { ...post, likes } : post,
      );
    },
    applyPostComments: (state, action) => {
      const { postId, comments } = action.payload;
      state.postData = state.postData.map((post) =>
        String(post._id) === String(postId) ? { ...post, comments } : post,
      );
    },
  },
});

export const { setPostData, applyPostLike, applyPostComments } =
  postSlice.actions;

export default postSlice.reducer;
