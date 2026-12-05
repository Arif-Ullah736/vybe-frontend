import { FaArrowLeft } from "react-icons/fa";

const BackButton = ({ onClick, className = "" }) => (
  <button
    type="button"
    aria-label="Go back"
    onClick={onClick}
    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white transition-colors hover:border-violet-400/40 hover:bg-white/10 ${className}`}
  >
    <FaArrowLeft className="h-4 w-4" aria-hidden="true" />
  </button>
);

export default BackButton;
