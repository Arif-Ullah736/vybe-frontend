import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  selectedUser: null,
  preChatUsers: [],
};

const messageSlice = createSlice({
  name: "message",
  initialState,
  reducers: {
    setSelectedUser: (state, action) => {
      state.selectedUser = action.payload;
    },
    setPreChatUsers: (state, action) => {
      state.preChatUsers = action.payload;
    },
  },
});

export const { setSelectedUser, setPreChatUsers } = messageSlice.actions;

export default messageSlice.reducer;
