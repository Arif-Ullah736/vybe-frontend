import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import dp from "../assets/dp.jpg";
import { setSelectedUser } from "../redux/messageSlice";

const OnlineUsers = ({ showHeading = true }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const onlineUserIds = useSelector((state) => state.socket.onlineUsers);
  const suggestedUsers = useSelector((state) => state.user.suggestedUsers);
  const onlineIds = new Set((onlineUserIds || []).map(String));
  const users = (suggestedUsers || []).filter((user) =>
    onlineIds.has(String(user._id)),
  );

  const openConversation = (user) => {
    dispatch(setSelectedUser(user));
    navigate("/messageArea");
  };

  return (
    <section
      className="w-full px-5"
      aria-labelledby={showHeading ? "online-users-heading" : undefined}
    >
      {showHeading && (
        <h2
          id="online-users-heading"
          className="mb-4 text-lg font-semibold text-white"
        >
          Online now
        </h2>
      )}

      {suggestedUsers === null ? (
        <p className="text-sm text-gray-400">Loading online users...</p>
      ) : users.length === 0 ? (
        <p className="text-sm text-gray-400">No one is online right now.</p>
      ) : (
        <div className="flex gap-5 overflow-x-auto pb-2">
          {users.map((user) => (
            <button
              key={user._id}
              type="button"
              onClick={() => openConversation(user)}
              className="flex min-w-16 flex-col items-center gap-2 text-white"
              aria-label={`Message ${user.userName || user.name}`}
            >
              <span className="relative block h-14 w-14">
                <img
                  src={user.profileImage || dp}
                  alt=""
                  className="h-full w-full rounded-full object-cover"
                />
                <span
                  className="absolute bottom-0 right-0 h-3.5 w-3.5 rounded-full border-2 border-black bg-green-500"
                  aria-label="Online"
                />
              </span>
              <span className="max-w-20 truncate text-sm">
                {user.userName || user.name}
              </span>
            </button>
          ))}
        </div>
      )}
    </section>
  );
};

export default OnlineUsers;