import Messages from "../pages/Messages";

const RightHome = () => {
  return (
    <div className="hidden xl:block xl:w-1/4 min-h-screen bg-[#0b0b11]/90 border-l border-white/10">
      <Messages compactPanel />
    </div>
  );
};

export default RightHome;
