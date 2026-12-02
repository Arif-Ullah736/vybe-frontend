import { FaRegHeart } from "react-icons/fa";
import { Link } from "react-router-dom";
import { useSelector } from "react-redux";

const NotificationBell = () => {
  const unreadCount = useSelector(
    (state) => state.notification.unreadCount,
  );

  return (
    <Link
      to="/notifications"
      aria-label={
        unreadCount > 0
          ? `Notifications, ${unreadCount} unread`
          : "Notifications"
      }
      title="Notifications"
      className="relative flex h-10 w-10 items-center justify-center text-white"
    >
      <FaRegHeart className="h-[25px] w-[25px]" />
      {unreadCount > 0 && (
        <span className="absolute right-0 top-0 flex h-5 min-w-5 items-center justify-center rounded-full bg-red-600 px-1 text-[11px] font-semibold text-white">
          {unreadCount > 99 ? "99+" : unreadCount}
        </span>
      )}
    </Link>
  );
};

export default NotificationBell;
