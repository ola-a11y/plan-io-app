import { useRef } from "react";
import { useLanguage } from "../../contexts/LanguageContext";
import Picker from "emoji-picker-react";
import { texts } from "../../translations"; 
import { FaRegSmileBeam } from "react-icons/fa";

const TaskInput = ({
  newTask,
  setNewTask,
  handleSubmit,
  showPicker,
  setShowPicker,
  inputRef,
}) => {
  const pickerRef = useRef(null);
  const { language } = useLanguage();
  const t = texts[language]; 


  const handleEmojiClick = (emojiData) => {
    setNewTask((prev) => prev + emojiData.emoji);
  };

  return (
    <div className="mb-4 relative">
      <form className="flex gap-2" onSubmit={handleSubmit}>
        <input
          ref={inputRef}
          value={newTask}
          onChange={(e) => setNewTask(e.target.value)}
          type="text"
          placeholder={t.taskInput.placeholder} 
          className="flex-1 p-1 px-2 md:p-2 border rounded dark:bg-gray-800 dark:border-gray-700"
        />
         <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            setShowPicker((prev) => !prev);
          }}
          className="rounded hover:bg-gray-200 dark:hover:bg-gray-700"
          ref={pickerRef}
        >
          <FaRegSmileBeam className="text-yellow-600 text-xl"/>
        </button>
        <button
          type="submit"
          className=" rounded bg-blue-500 text-white hover:bg-blue-600 px-1"
        >
          {t.taskInput.add} 
        </button>
      </form>
       {showPicker && (
        <div
          className="absolute left-1/2 -translate-x-1/2 z-50 bg-white dark:bg-gray-800 shadow-lg rounded"
          onClick={(e) => e.stopPropagation()}
        >
          <Picker onEmojiClick={handleEmojiClick} />
        </div>
       )}
    </div>
  );
};

export default TaskInput;
