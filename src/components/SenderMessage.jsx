import dp from "../assets/dp.jpg";

const SenderMessage = ({ message, senderImage }) => {
  return (
    <div className="flex flex-col items-end gap-1">
      <div className="max-w-[82%] sm:max-w-[75%] px-3 sm:px-4 py-2.5 rounded-2xl rounded-br-sm wrap-break-word bg-linear-to-r from-[#833AB4] via-[#FD1D1D] to-[#FCB045] text-white">
        {message.image && (
          <img
            src={message.image}
            alt="Message"
            className="w-40 h-40 object-cover rounded-xl mb-2"
          />
        )}
        {message.message && <p>{message.message}</p>}
      </div>

      <img
        src={senderImage || dp}
        alt="Sender"
        className="w-6 h-6 rounded-full object-cover border border-gray-700"
      />
    </div>
  );
};

export default SenderMessage;
