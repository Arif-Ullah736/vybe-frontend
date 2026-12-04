import { useEffect, useRef, useState } from "react";
import axios from "axios";
import { useDispatch, useSelector } from "react-redux";
import { FaArrowLeft, FaImage } from "react-icons/fa";
import { IoSend } from "react-icons/io5";
import { useNavigate } from "react-router-dom";
import dp from "../assets/dp.jpg";
import { serverUrl } from "../App";
import SenderMessage from "../components/SenderMessage";
import ReceiverMessage from "../components/ReceiverMessage";
import { promotePreChatUser } from "../redux/messageSlice";

const mergeMessages = (currentMessages, newMessages) => {
  const messagesById = new Map(
    currentMessages.map((message) => [String(message._id), message]),
  );

  newMessages.forEach((message) => {
    messagesById.set(String(message._id), message);
  });

  return Array.from(messagesById.values()).sort(
    (first, second) =>
      new Date(first.createdAt).getTime() -
      new Date(second.createdAt).getTime(),
  );
};

const MessageArea = () => {
  const dispatch = useDispatch();
  const { selectedUser } = useSelector((state) => state.message);
  const { userData } = useSelector((state) => state.user);
  const socket = useSelector((state) => state.socket.socket);
  const [messages, setMessages] = useState([]);
  const [text, setText] = useState("");
  const [loading, setLoading] = useState(false);
  const [selectedImage, setSelectedImage] = useState(null);
  const [imagePreview, setImagePreview] = useState("");
  const imageInputRef = useRef(null);
  const messagesEndRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (!selectedUser?._id) return;

    let cancelled = false;

    const loadMessages = async () => {
      try {
        const response = await axios.get(
          `${serverUrl}/api/v1/message/getAllMessages/${selectedUser._id}`,
          { withCredentials: true },
        );

        if (!cancelled) {
          setMessages((currentMessages) =>
            mergeMessages(currentMessages, response.data.messages || []),
          );
        }
      } catch (error) {
        console.log("Get messages error:", error);
      }
    };

    loadMessages();

    return () => {
      cancelled = true;
    };
  }, [selectedUser]);

  useEffect(() => {
    if (!socket || !selectedUser?._id || !userData?._id) return;

    const handleNewMessage = (message) => {
      const isForOpenConversation =
        String(message.sender) === String(selectedUser._id) &&
        String(message.receiver) === String(userData._id);

      if (isForOpenConversation) {
        setMessages((currentMessages) =>
          mergeMessages(currentMessages, [message]),
        );
      }
    };

    socket.on("newMessage", handleNewMessage);
    return () => {
      socket.off("newMessage", handleNewMessage);
    };
  }, [socket, selectedUser?._id, userData?._id]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const sendMessage = async () => {
    if ((!text.trim() && !selectedImage) || !selectedUser?._id || loading)
      return;

    try {
      setLoading(true);

      const formData = new FormData();
      if (text.trim()) formData.append("message", text.trim());
      if (selectedImage) formData.append("image", selectedImage);

      const response = await axios.post(
        `${serverUrl}/api/v1/message/send/${selectedUser._id}`,
        formData,
        { withCredentials: true },
      );

      setMessages((previousMessages) => [
        ...previousMessages,
        response.data.data,
      ]);
      dispatch(promotePreChatUser(selectedUser));
      setText("");
      removeSelectedImage();
    } catch (error) {
      console.log("Send message error:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleKeyDown = (event) => {
    if (event.key === "Enter" && !event.shiftKey) {
      event.preventDefault();
      sendMessage();
    }
  };

  const handleImageSelect = (event) => {
    const file = event.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      alert("Please select an image file");
      event.target.value = "";
      return;
    }

    setSelectedImage(file);
    setImagePreview(URL.createObjectURL(file));
  };

  const removeSelectedImage = () => {
    if (imagePreview) URL.revokeObjectURL(imagePreview);
    setSelectedImage(null);
    setImagePreview("");
    if (imageInputRef.current) imageInputRef.current.value = "";
  };

  return (
    <div className="vybe-page w-full h-screen bg-[#09090f] relative">
      <div className="flex items-center gap-3.75 px-5 py-2.5 fixed top-0 z-50 bg-[#0d0d14]/95 backdrop-blur-xl w-full border-b border-white/10">
        <div className="h-20 flex items-center">
          <FaArrowLeft
            className="w-6 h-6 cursor-pointer text-white"
            onClick={() => navigate(-1)}
          />
        </div>

        <div
          className="flex items-center gap-3 cursor-pointer"
          onClick={() => navigate(`/profile/${selectedUser?.userName}`)}
        >
          <div className="w-10 h-10 rounded-full border-2 border-black overflow-hidden">
            <img
              src={selectedUser?.profileImage || dp}
              alt=""
              className="w-full h-full object-cover"
            />
          </div>

          <div className="flex flex-col text-white">
            <p className="font-semibold leading-tight">
              {selectedUser?.name || "Unknown User"}
            </p>
            <p className="text-sm text-gray-400 leading-tight">
              @{selectedUser?.userName || ""}
            </p>
          </div>
        </div>
      </div>

      <div className="h-screen pt-28 pb-24 px-2 sm:px-4 overflow-y-auto flex flex-col gap-3">
        {messages.length === 0 && (
          <div className="flex-1 flex items-center justify-center text-gray-500">
            No messages yet
          </div>
        )}

        {messages.map((message) => {
          const isSentByMe =
            message.sender?.toString() === userData?._id?.toString();

          return (
            <div key={message._id}>
              {isSentByMe ? (
                <SenderMessage
                  message={message}
                  senderImage={userData?.profileImage}
                />
              ) : (
                <ReceiverMessage
                  message={message}
                  receiverImage={selectedUser?.profileImage}
                />
              )}
            </div>
          );
        })}
        <div ref={messagesEndRef} />
      </div>

      <div className="fixed bottom-0 left-0 w-full px-4 py-3 bg-[#0d0d14]/95 backdrop-blur-xl border-t border-white/10">
        {imagePreview && (
          <div className="max-w-[900px] mx-auto mb-2 relative w-fit">
            <img
              src={imagePreview}
              alt="Selected attachment"
              className="h-20 rounded-xl object-cover"
            />
            <button
              type="button"
              onClick={removeSelectedImage}
              className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-red-600 text-white text-sm cursor-pointer"
            >
              ×
            </button>
          </div>
        )}

        <div className="max-w-[900px] mx-auto flex items-center gap-2 sm:gap-3">
          <input
            ref={imageInputRef}
            type="file"
            accept="image/*"
            hidden
            onChange={handleImageSelect}
          />
          <button
            type="button"
            onClick={() => imageInputRef.current?.click()}
            className="w-12 h-12 flex items-center justify-center rounded-full bg-[#1a1a24] border border-white/10 text-white cursor-pointer hover:border-violet-400/60"
            aria-label="Attach image"
          >
            <FaImage className="w-5 h-5" />
          </button>
          <input
            type="text"
            value={text}
            onChange={(event) => setText(event.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Message..."
            className="vybe-input flex-1 h-12 px-5 rounded-full text-white outline-none placeholder:text-gray-500"
          />
          <button
            type="button"
            onClick={sendMessage}
            disabled={(!text.trim() && !selectedImage) || loading}
            className="vybe-primary w-12 h-12 flex items-center justify-center rounded-full disabled:opacity-50 cursor-pointer"
          >
            <IoSend className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default MessageArea;
