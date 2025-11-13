import { formatDistanceToNow } from "date-fns";
import { enUS, ar } from "date-fns/locale";
import { useLanguage } from "../../contexts/LanguageContext"; 
import { FaPen, FaTrash } from "react-icons/fa";

const locales = {
  en: enUS,
  ar: ar,
};

const TaskItem = ({ task, dispatch, setEditingTask, setNewTask, inputRef }) => {
  const { language } = useLanguage();

  let timeAgo = "";
  try {
    const parsedDate = new Date(task.date);
    timeAgo = formatDistanceToNow(parsedDate, {
      addSuffix: true, 
      locale: locales[language], 
    });
  } catch (e) {
    console.error("Invalid task date:", task.date);
    timeAgo = "invalid time"; 
  }

  return (
    <li className="flex items-start p-2 border-b border-gray-200 dark:border-gray-700">

      <input
        type="checkbox"
        checked={task.done}
        onChange={() => dispatch({ type: "TOGGLE_TASK", payload: task.id })}
        className="mt-1"
      />

      <label className="ml-2 flex-1 break-words">{task.text}</label>

      <div className="flex flex-col items-end flex-shrink-0 ml-2">
        <span className="text-gray-400 text-sm mb-1 whitespace-nowrap">
          ({timeAgo})
        </span>

        <div className="flex gap-1">
          <button
            className="text-blue-500 hover:text-blue-700 p-1"
            onClick={() => {
              setEditingTask(task.id);
              setNewTask(task.text);
              inputRef.current.focus();
            }}
          >
            <FaPen size={16} />
          </button>

          <button
            className="text-red-500 hover:text-red-700 p-1"
            onClick={() =>
              dispatch({ type: "REMOVE_TASK", payload: { id: task.id } })
            }
          >
            <FaTrash size={16} />
          </button>
        </div>
      </div>
    </li>
  );
};

export default TaskItem;