import { useTasks } from "../../contexts/TaskContext";
import TaskItem from "./TaskItem";
import { FaCircle } from "react-icons/fa";


const TaskList = ({ setEditingTask, setNewTask, inputRef }) => {
  const { state, dispatch } = useTasks();
  const list = state.lists[state.activeList];
  const tasks = list.taskIds.map((id) => state.tasks[id]);

  const total = tasks.length;
  const completed = tasks.filter((t) => t.done).length;

  return (
    <div className="bg-white dark:bg-gray-900 p-4 rounded shadow">
      <div className="flex justify-between items-center mb-2">
        <span className="flex items-center gap-1 text-blue-500"><FaCircle /> {list.name}</span>
        <span className="text-sm bg-gray-200 dark:bg-gray-700 px-2 rounded">
          {completed}/{total}
        </span>
      </div>

      <ul>
        {tasks.map((task) => (
          <TaskItem
            key={task.id}
            task={task}
            dispatch={dispatch}
            setEditingTask={setEditingTask}
            setNewTask={setNewTask}
            inputRef={inputRef}
          />
        ))}
      </ul>
    </div>
  );
};

export default TaskList;
