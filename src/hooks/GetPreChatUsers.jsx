import { useEffect } from "react";
import axios from "axios";
import { useDispatch, useSelector } from "react-redux";
import { serverUrl } from "../App";
import { setPreChatUsers } from "../redux/messageSlice";

const useGetPreChatUsers = () => {
  const dispatch = useDispatch();
  const userId = useSelector((state) => state.user.userData?._id);

  useEffect(() => {
    if (!userId) {
      dispatch(setPreChatUsers([]));
      return;
    }

    let cancelled = false;

    const fetchPreChatUsers = async () => {
      try {
        const response = await axios.get(
          `${serverUrl}/api/v1/message/chat-users`,
          { withCredentials: true },
        );

        if (!Array.isArray(response.data.users)) {
          throw new Error("Chat-users response must contain a users array");
        }

        if (!cancelled) {
          dispatch(setPreChatUsers(response.data.users));
        }
      } catch (error) {
        if (!cancelled) {
          console.error("Get previous chat users error:", error);
        }
      }
    };

    fetchPreChatUsers();

    return () => {
      cancelled = true;
    };
  }, [dispatch, userId]);
};

export default useGetPreChatUsers;
