import { FaAngleDown } from "react-icons/fa";

interface FAQTabProps {
  id: string;
  question: string;
  answer: string;
  isOpen: boolean;
  onToggle: () => void;
}

const FAQTab = ({ id, question, answer, isOpen, onToggle }: FAQTabProps) => {
  const answerId = `${id}-answer`;

  return (
    <div
      className={
        isOpen
          ? "border-t-1 border-b-1 border-black transition-all duration-300 pl-5"
          : "border-t-1 border-b-1 border-gray-600 transition-all duration-300 hover:pl-1 hover:text-black hover:border-black"
      }
    >
      <h3>
        <button
          type="button"
          id={id}
          onClick={onToggle}
          aria-expanded={isOpen}
          aria-controls={answerId}
          className="flex w-full cursor-pointer items-center justify-between gap-4 p-4 md:p-6 text-left"
        >
          <span
            className={`text-lg font-bold transition-colors ${
              isOpen ? "text-black" : "text-gray-700"
            }`}
          >
            {question}
          </span>
          <FaAngleDown
            aria-hidden="true"
            className={`h-5 w-5 flex-shrink-0 transition-transform duration-300 ${
              isOpen ? "rotate-180 text-black" : "text-gray-500"
            }`}
          />
        </button>
      </h3>

      {/* Answer */}
      <div
        id={answerId}
        role="region"
        aria-labelledby={id}
        inert={!isOpen}
        className={`grid transition-[grid-template-rows] duration-300 ${
          isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
        }`}
      >
        <div className="overflow-hidden">
          <p className="px-6 pb-6 text-gray-700 leading-relaxed">{answer}</p>
        </div>
      </div>
    </div>
  );
};

export default FAQTab;
