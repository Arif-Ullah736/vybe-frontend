import { useEffect } from "react";
import axios from "axios";
import { useDispatch, useSelector } from "react-redux";
import { serverUrl } from "../App";
import {
  clearNotifications,
  setNotifications,
  setNotificationsError,
  setNotificationsLoading,
} from "../redux/notificationSlice";

const useGetNotifications = () => {
  const dispatch = useDispatch();
  const userId = useSelector((state) => state.user.userData?._id);

  useEffect(() => {
    if (!userId) {
      dispatch(clearNotifications());
      return;
    }

    let cancelled = false;
    dispatch(setNotificationsLoading(true));

    const fetchNotifications = async () => {
      try {
        const response = await axios.get(
          `${serverUrl}/api/v1/notification`,
          { withCredentials: true },
        );
        const { data, unreadCount } = response.data;

        if (!Array.isArray(data) || typeof unreadCount !== "number") {
          throw new Error("Notifications response has an invalid shape");
        }

        if (!cancelled) {
          dispatch(setNotifications({ notifications: data, unreadCount }));
        }
      } catch (error) {
        if (!cancelled) {
          console.error("Get notifications error:", error);
          dispatch(
            setNotificationsError("Unable to load notifications. Please retry."),
          );
        }
      }
    };

    fetchNotifications();

    return () => {
      cancelled = true;
    };
  }, [dispatch, userId]);
};

export default useGetNotifications;
