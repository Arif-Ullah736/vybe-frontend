import { FaArrowLeft } from "react-icons/fa";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import OnlineUsers from "../components/OnlineUsers";
import dp from "../assets/dp.jpg";
import { setSelectedUser } from "../redux/messageSlice";

const Messages = ({ compactPanel = false }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { preChatUsers } = useSelector((state) => state.message);
  const onlineUserIds = useSelector((state) => state.socket.onlineUsers);
  const onlineIds = new Set((onlineUserIds || []).map(String));

  const openConversation = (user) => {
    dispatch(setSelectedUser(user));
    navigate("/messageArea");
  };

  return (
    <div className="vybe-page flex h-screen w-full flex-col gap-5 bg-[#09090f] p-5">
      <div className="flex h-20 w-full items-center gap-5 px-5">
        <FaArrowLeft
          className="h-6 w-6 cursor-pointer text-white lg:hidden"
          onClick={() => navigate(`/`)}
        />
        <h1 className="text-[22px] font-semibold text-white">Messages</h1>
      </div>
      <OnlineUsers showHeading={!compactPanel} />
      <section
        className="flex min-h-0 flex-1 flex-col px-5"
        aria-labelledby={compactPanel ? undefined : "recent-chats-heading"}
      >
        {!compactPanel && (
          <h2
            id="recent-chats-heading"
            className="mb-4 text-lg font-semibold text-white"
          >
            Recent chats
          </h2>
        )}
        {preChatUsers.length === 0 ? (
          <p className="text-sm text-gray-400">No previous chats yet.</p>
        ) : (
          <div className="flex-1 overflow-y-auto">
            {preChatUsers.map((user) => {
              const isOnline = onlineIds.has(String(user._id));

              return (
                <button
                  key={user._id}
                  type="button"
                  onClick={() => openConversation(user)}
                  aria-label={`Message ${user.userName || user.name}${isOnline ? ", online" : ""}`}
                  className="flex w-full items-center gap-3 border-b border-white/10 py-3 text-left text-white transition-colors hover:bg-white/5"
                >
                  <span className="relative block h-12 w-12 shrink-0">
                    <img
                      src={user.profileImage || dp}
                      alt=""
                      className="h-full w-full rounded-full object-cover"
                    />
                    {isOnline && (
                      <span
                        aria-hidden="true"
                        className="absolute bottom-0 right-0 h-3.5 w-3.5 rounded-full border-2 border-black bg-green-500"
                      />
                    )}
                  </span>
                  <span className="min-w-0">
                    <span className="block truncate font-semibold">
                      {user.userName || user.name}
                    </span>
                    {isOnline && (
                      <span className="block truncate text-sm font-medium text-green-300">
                        Active now
                      </span>
                    )}
                  </span>
                </button>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
};

export default Messages;
