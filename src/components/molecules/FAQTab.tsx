import { FaAngleDown } from "react-icons/fa";

interface FAQTabProps {
  question: string;
  answer: string;
  isOpen: boolean;
  onToggle: () => void;
}

const FAQTab = ({ question, answer, isOpen, onToggle }: FAQTabProps) => {
  return (
    <div
      className={
        isOpen
          ? "border-t-1 border-b-1 border-black transition-all duration-300 pl-5"
          : "border-t-1 border-b-1 border-gray-600 transition-all duration-300 hover:pl-1 hover:text-black hover:border-black"
      }
    >
      <button
        onClick={onToggle}
        className="flex w-full items-center justify-between gap-4 p-4 md:p-6 text-left"
      >
        <span
          className={
            isOpen
              ? "text-lg font-bold transition-colors text-black"
              : "text-lg font-bold transition-colors text-gray-700"
          }
        >
          {question}
        </span>
        <FaAngleDown
          className={
            isOpen
              ? "h-5 w-5 flex-shrink-0 transition-transform duration-300 rotate-180 text-black"
              : "h-5 w-5 flex-shrink-0 transition-transform duration-300 text-gray-400 hover:text-black"
          }
        />
      </button>

      {/* Answer */}
      <div
        className={
          isOpen
            ? "overflow-hidden transition-all duration-300 max-h-96"
            : "overflow-hidden transition-all duration-300 max-h-0"
        }
      >
        <p className="px-6 pb-6 text-gray-700 leading-relaxed">{answer}</p>
      </div>
    </div>
  );
};

export default FAQTab;
