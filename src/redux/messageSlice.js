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
    promotePreChatUser: (state, action) => {
      const user = action.payload;
      if (!user?._id) return;

      const remainingUsers = state.preChatUsers.filter(
        (chatUser) => String(chatUser._id) !== String(user._id),
      );
      state.preChatUsers = [user, ...remainingUsers];
    },
  },
});

export const {
  setSelectedUser,
  setPreChatUsers,
  promotePreChatUser,
} = messageSlice.actions;

export default messageSlice.reducer;
