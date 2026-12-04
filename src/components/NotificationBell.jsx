import { useEffect, useState } from "react";
import axios from "axios";
import { FaRegHeart } from "react-icons/fa";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { serverUrl } from "../App";
import dp from "../assets/dp.jpg";
import { markAllNotificationsRead } from "../redux/notificationSlice";

const getNotificationText = (notification) => {
  const contentType = notification.loop ? "Loop" : "post";

  if (notification.type === "follow") return "started following you";
  if (notification.type === "like") return `liked your ${contentType}`;
  if (notification.type === "comment") {
    return `commented on your ${contentType}`;
  }
  return "sent you a notification";
};

const NotificationBell = ({ desktopPanel = false }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [markError, setMarkError] = useState("");
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { notifications, unreadCount, loading, error } = useSelector(
    (state) => state.notification,
  );

  useEffect(() => {
    if (!desktopPanel || !isOpen || unreadCount === 0) return;

    let cancelled = false;
    const markAllRead = async () => {
      try {
        await axios.patch(
          `${serverUrl}/api/v1/notification/read-all`,
          {},
          { withCredentials: true },
        );
        if (!cancelled) {
          dispatch(markAllNotificationsRead());
          setMarkError("");
        }
      } catch (requestError) {
        if (!cancelled) {
          console.error("Mark all notifications read error:", requestError);
          setMarkError("Unable to mark notifications as read.");
        }
      }
    };

    markAllRead();
    return () => {
      cancelled = true;
    };
  }, [desktopPanel, dispatch, isOpen, unreadCount]);

  const badge = unreadCount > 0 && (
    <span className="absolute right-0 top-0 flex h-5 min-w-5 items-center justify-center rounded-full bg-red-600 px-1 text-[11px] font-semibold text-white">
      {unreadCount > 99 ? "99+" : unreadCount}
    </span>
  );

  if (!desktopPanel) {
    return (
      <Link
        to="/notifications"
        aria-label={
          unreadCount > 0
            ? `Notifications, ${unreadCount} unread`
            : "Notifications"
        }
        title="Notifications"
        className="relative flex h-10 w-10 items-center justify-center text-white/75 hover:text-fuchsia-300"
      >
        <FaRegHeart className="h-[25px] w-[25px]" />
        {badge}
      </Link>
    );
  }

  return (
    <div className="relative">
      <button
        type="button"
        onClick={() => {
          setMarkError("");
          setIsOpen((open) => !open);
        }}
        aria-label={
          unreadCount > 0
            ? `Notifications, ${unreadCount} unread`
            : "Notifications"
        }
        aria-expanded={isOpen}
        title="Notifications"
        className="relative flex h-10 w-10 items-center justify-center text-white/75 hover:text-fuchsia-300"
      >
        <FaRegHeart className="h-[25px] w-[25px]" />
        {badge}
      </button>

      {isOpen && (
        <section
          aria-label="Notifications"
          className="fixed bottom-0 left-0 top-[100px] z-[120] flex h-[calc(100vh-100px)] w-[25vw] min-w-[256px] flex-col overflow-hidden border-r border-white/10 bg-[#101018]/95 shadow-2xl backdrop-blur-xl"
        >
          {markError && (
            <p role="alert" className="px-4 pt-3 text-sm text-red-400">
              {markError}
            </p>
          )}

          <div className="overflow-y-auto">
            {loading ? (
              <p className="p-4 text-sm text-gray-400">
                Loading notifications...
              </p>
            ) : error ? (
              <p role="alert" className="p-4 text-sm text-red-400">
                {error}
              </p>
            ) : notifications.length === 0 ? (
              <p className="p-4 text-sm text-gray-400">
                No notifications yet.
              </p>
            ) : (
              notifications.map((notification) => {
                const senderName =
                  notification.sender?.userName ||
                  notification.sender?.name ||
                  "Someone";

                return (
                  <button
                    key={notification._id}
                    type="button"
                    onClick={() => {
                      setIsOpen(false);
                      if (notification.sender?.userName) {
                        navigate(
                          `/profile/${encodeURIComponent(notification.sender.userName)}`,
                        );
                      }
                    }}
                    className="flex w-full items-center gap-3 border-b border-white/10 px-4 py-3 text-left hover:bg-white/5"
                  >
                    <img
                      src={notification.sender?.profileImage || dp}
                      alt=""
                      className="h-10 w-10 shrink-0 rounded-full object-cover"
                    />
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-sm font-semibold text-white">
                        {senderName}
                      </span>
                      <span className="block truncate text-sm text-gray-400">
                        {getNotificationText(notification)}
                      </span>
                    </span>
                  </button>
                );
              })
            )}
          </div>
        </section>
      )}
    </div>
  );
};

export default NotificationBell;
