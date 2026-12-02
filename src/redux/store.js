import { configureStore } from "@reduxjs/toolkit";
import userSlice from "./userSlice";
import postSlice from "./postSlice";
import loopSlice from "./loopSlice";
import storySlice from "./storySlice";
import messageSlice from "./messageSlice";
import socketSlice from "./socketSlice";
import notificationSlice from "./notificationSlice";

const store = configureStore({
  reducer: {
    user: userSlice,
    post: postSlice,
    loop: loopSlice,
    story: storySlice,
    message: messageSlice,
    socket: socketSlice,
    notification: notificationSlice,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: ["socket/setSocket"],
        ignoredPaths: ["socket.socket"],
      },
    }),
});

export default store;
