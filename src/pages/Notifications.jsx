import { useState } from "react";
import axios from "axios";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { FaArrowLeft } from "react-icons/fa";
import { IoCheckmarkDoneSharp, IoTrashOutline } from "react-icons/io5";
import dp from "../assets/dp.jpg";
import { serverUrl } from "../App";
import {
  markAllNotificationsRead,
  markNotificationRead,
  removeNotification,
} from "../redux/notificationSlice";

const getNotificationText = (notification) => {
  const contentType = notification.loop ? "Loop" : "post";

  if (notification.type === "follow") return "started following you";
  if (notification.type === "like") return `liked your ${contentType}`;
  if (notification.type === "comment") {
    return `commented on your ${contentType}`;
  }
  return "sent you a notification";
};

const Notifications = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { notifications, unreadCount, loading, error } = useSelector(
    (state) => state.notification,
  );
  const [actionError, setActionError] = useState("");

  const markRead = async (notification) => {
    if (notification.isRead) return true;

    try {
      await axios.patch(
        `${serverUrl}/api/v1/notification/${notification._id}/read`,
        {},
        { withCredentials: true },
      );
      dispatch(markNotificationRead(notification._id));
      return true;
    } catch (requestError) {
      console.error("Mark notification read error:", requestError);
      setActionError("Unable to update this notification. Please try again.");
      return false;
    }
  };

  const openNotification = async (notification) => {
    setActionError("");
    const updated = await markRead(notification);
    if (updated && notification.sender?.userName) {
      navigate(`/profile/${encodeURIComponent(notification.sender.userName)}`);
    }
  };

  const handleMarkAllRead = async () => {
    setActionError("");
    try {
      await axios.patch(
        `${serverUrl}/api/v1/notification/read-all`,
        {},
        { withCredentials: true },
      );
      dispatch(markAllNotificationsRead());
    } catch (requestError) {
      console.error("Mark all notifications read error:", requestError);
      setActionError("Unable to update notifications. Please try again.");
    }
  };

  const handleDelete = async (notificationId) => {
    setActionError("");
    try {
      await axios.delete(
        `${serverUrl}/api/v1/notification/${notificationId}`,
        { withCredentials: true },
      );
      dispatch(removeNotification(notificationId));
    } catch (requestError) {
      console.error("Delete notification error:", requestError);
      setActionError("Unable to delete this notification. Please try again.");
    }
  };

  return (
    <main className="min-h-screen bg-black px-4 text-white sm:px-6">
      <div className="mx-auto w-full max-w-2xl">
        <header className="flex min-h-20 items-center justify-between gap-4 border-b border-gray-800">
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => navigate(-1)}
              aria-label="Go back"
              className="text-white"
            >
              <FaArrowLeft className="h-5 w-5" />
            </button>
            <h1 className="text-2xl font-semibold">Notifications</h1>
          </div>
          {unreadCount > 0 && (
            <button
              type="button"
              onClick={handleMarkAllRead}
              className="flex items-center gap-2 text-sm text-green-300 hover:text-green-200"
            >
              <IoCheckmarkDoneSharp className="h-5 w-5" />
              Mark all read
            </button>
          )}
        </header>

        {actionError && (
          <p role="alert" className="mt-4 text-sm text-red-400">
            {actionError}
          </p>
        )}

        <section aria-live="polite">
          {loading ? (
            <p className="py-6 text-sm text-gray-400">
              Loading notifications...
            </p>
          ) : error ? (
            <p role="alert" className="py-6 text-sm text-red-400">
              {error}
            </p>
          ) : notifications.length === 0 ? (
            <p className="py-6 text-sm text-gray-400">No notifications yet.</p>
          ) : (
            <ul className="divide-y divide-gray-800">
              {notifications.map((notification) => {
                const senderName =
                  notification.sender?.userName ||
                  notification.sender?.name ||
                  "Someone";

                return (
                  <li
                    key={notification._id}
                    className={`flex items-center gap-3 py-4 ${
                      notification.isRead ? "" : "bg-gray-900/60"
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => openNotification(notification)}
                      className="flex min-w-0 flex-1 items-center gap-3 text-left"
                    >
                      <img
                        src={notification.sender?.profileImage || dp}
                        alt=""
                        className="h-12 w-12 shrink-0 rounded-full object-cover"
                      />
                      <span className="min-w-0 flex-1">
                        <span className="block text-sm">
                          <span className="font-semibold">{senderName}</span>{" "}
                          {getNotificationText(notification)}
                        </span>
                        <span className="mt-1 block text-xs text-gray-400">
                          {new Date(notification.createdAt).toLocaleString()}
                        </span>
                      </span>
                      {!notification.isRead && (
                        <span
                          aria-label="Unread"
                          className="h-2.5 w-2.5 shrink-0 rounded-full bg-blue-500"
                        />
                      )}
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDelete(notification._id)}
                      aria-label={`Delete notification from ${senderName}`}
                      className="shrink-0 p-2 text-gray-400 hover:text-red-400"
                    >
                      <IoTrashOutline className="h-5 w-5" />
                    </button>
                  </li>
                );
              })}
            </ul>
          )}
        </section>
      </div>
    </main>
  );
};

export default Notifications;
