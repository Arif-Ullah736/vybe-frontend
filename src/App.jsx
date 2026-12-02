import { useEffect } from "react";
import "./App.css";
import { Navigate, Route, Routes } from "react-router-dom";
import SignUp from "./pages/SignUp";
import SignIn from "./pages/SignIn";
import ForgotPassword from "./pages/ForgotPassword";
import { useDispatch, useSelector } from "react-redux";
import Home from "./pages/Home";
import useGetCurrentUser from "./hooks/GetCurrentUser";
import useGetSuggestedUsers from "./hooks/GetSuggestedUsers";
import useGetPreChatUsers from "./hooks/GetPreChatUsers";
import Profile from "./pages/Profile";
import EditProfile from "./pages/EditProfile";
import Upload from "./pages/Upload";
import useGetAllPost from "./hooks/getAllPost";
import Loops from "./pages/Loops";
import useGetAllLoops from "./hooks/getAllLoops";
import Story from "./pages/Story";
import useGetAllStories from "./hooks/getAllStories";
import useGetNotifications from "./hooks/GetNotifications";
import Messages from "./pages/Messages";
import MessageArea from "./pages/MessageArea";
import Search from "./pages/Search";
import Notifications from "./pages/Notifications";
import { io } from "socket.io-client";
import { setOnlineUsers, setSocket } from "./redux/socketSlice";
import { applyPostComments, applyPostLike } from "./redux/postSlice";
import { applyLoopComments, applyLoopLike } from "./redux/loopSlice";
import { addNotification } from "./redux/notificationSlice";
export const serverUrl = "http://localhost:4000";
function App() {
  useGetCurrentUser();
  useGetSuggestedUsers();
  useGetPreChatUsers();
  useGetAllPost();
  useGetAllLoops();
  useGetAllStories();
  useGetPreChatUsers();
  useGetNotifications();
  const { userData } = useSelector((state) => state.user);
  const dispatch = useDispatch();
  const userId = userData?._id;

  useEffect(() => {
    if (!userId) {
      dispatch(setSocket(null));
      dispatch(setOnlineUsers([]));
      return;
    }

    const socketIo = io(serverUrl, {
      query: { userId },
      withCredentials: true,
    });
    const handleOnlineUsers = (users) => dispatch(setOnlineUsers(users));
    const handlePostLike = (payload) => dispatch(applyPostLike(payload));
    const handleLoopLike = (payload) => dispatch(applyLoopLike(payload));
    const handlePostComment = (payload) => dispatch(applyPostComments(payload));
    const handleLoopComment = (payload) => dispatch(applyLoopComments(payload));
    const handleNewNotification = (notification) =>
      dispatch(addNotification(notification));

    socketIo.on("getOnlineUsers", handleOnlineUsers);
    socketIo.on("postLiked", handlePostLike);
    socketIo.on("loopLiked", handleLoopLike);
    socketIo.on("postCommented", handlePostComment);
    socketIo.on("loopCommented", handleLoopComment);
    socketIo.on("newNotification", handleNewNotification);
    socketIo.on("connect_error", (error) => {
      console.error("Socket connection error:", error);
    });
    dispatch(setSocket(socketIo));

    return () => {
      socketIo.off("getOnlineUsers", handleOnlineUsers);
      socketIo.off("postLiked", handlePostLike);
      socketIo.off("loopLiked", handleLoopLike);
      socketIo.off("postCommented", handlePostComment);
      socketIo.off("loopCommented", handleLoopComment);
      socketIo.off("newNotification", handleNewNotification);
      socketIo.disconnect();
      dispatch(setSocket(null));
      dispatch(setOnlineUsers([]));
    };
  }, [userId, dispatch]);
  return (
    <Routes>
      <Route
        path="/signup"
        element={userData ? <Navigate to={"/"} /> : <SignUp />}
      />
      <Route
        path="/signin"
        element={userData ? <Navigate to={"/"} /> : <SignIn />}
      />
      <Route
        path="/"
        element={userData ? <Home /> : <Navigate to={"/signin"} />}
      />
      <Route
        path="/forgot-password"
        element={userData ? <Navigate to={"/"} /> : <ForgotPassword />}
      />

      <Route
        path="/profile/:userName"
        element={userData ? <Profile /> : <Navigate to={"/signin"} />}
      />

      <Route
        path="/editprofile"
        element={userData ? <EditProfile /> : <Navigate to={"/signin"} />}
      />

      <Route
        path="/upload"
        element={userData ? <Upload /> : <Navigate to={"/signin"} />}
      />

      <Route
        path="/loops"
        element={userData ? <Loops /> : <Navigate to={"/signin"} />}
      />

      <Route
        path="/story/:userName"
        element={userData ? <Story /> : <Navigate to={"/signin"} />}
      />

      <Route
        path="/messages"
        element={userData ? <Messages /> : <Navigate to={"/signin"} />}
      />
      <Route
        path="/search"
        element={userData ? <Search /> : <Navigate to={"/signin"} />}
      />
      <Route
        path="/notifications"
        element={userData ? <Notifications /> : <Navigate to={"/signin"} />}
      />
      <Route
        path="/messageArea"
        element={userData ? <MessageArea /> : <Navigate to={"/signin"} />}
      />
    </Routes>
  );
}

export default App;
