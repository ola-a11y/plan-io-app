import { todayStr } from "./initialState"; 
import { removeId } from "./helpers";

function listsReducer(state, action) {
  switch (action.type) {
    case "SET_ACTIVE_LIST":
      return {
        ...state,
        activeList: action.payload,
      };

    case "ADD_LIST": {
      const { id, name } = action.payload;
      return {
        ...state,
        lists: {
          ...state.lists,
          [id]: { id, name, taskIds: [] },
        },
      };
    }

    case "REMOVE_LIST": {
      const id = action.payload;
      const { [id]: removed, ...restLists } = state.lists;
      const remainingTasks = { ...state.tasks };
      (removed?.taskIds || []).forEach((tid) => delete remainingTasks[tid]);
      return {
        ...state,
        lists: restLists,
        tasks: remainingTasks,
        activeList: state.activeList === id ? "home" : state.activeList,
      };
    }

    case "UPDATE_NAME_LIST": {
      const { id, name } = action.payload;
      return {
        ...state,
        lists: {
          ...state.lists,
          [id]: {
            ...state.lists[id],
            name: name,
          },
        },
      };
    }

    case "UPDATE_TASK": { 
      const { id, text } = action.payload;
      const task = state.tasks[id];
      if (!task) return state;
      const updatedTask = { ...task, text: text };
      return {
        ...state,
        tasks: { ...state.tasks, [id]: updatedTask },
      };
    }

    case "ADD_TASK": {

      const { listId, text, date } = action.payload;
      const id = Date.now().toString();

      const task = { id, text, done: false, date, listId };

      const newTasks = { ...state.tasks, [id]: task };
      const newLists = { ...state.lists };

      const list = newLists[listId];
      if (list) {
        newLists[listId] = {
          ...list,
          taskIds: [id, ...list.taskIds],
        };
      } else {
        console.error(`List ${listId} not found!`);
      }

      const taskDatePart = date.split("T")[0]; 
      const todayDatePart = todayStr(); 

      if (taskDatePart === todayDatePart && listId !== "today" && newLists.today) {
        newLists.today = {
          ...newLists.today,
          taskIds: [id, ...newLists.today.taskIds],
        };
      }

      return { ...state, tasks: newTasks, lists: newLists };
    }

    case "TOGGLE_TASK": {
      const id = action.payload;
      const task = state.tasks[id];
      if (!task) return state;

      const updatedTask = { ...task, done: !task.done };
      const newLists = { ...state.lists };

      if (updatedTask.done) {
        if (!newLists.completed.taskIds.includes(id)) {
          newLists.completed = {
            ...newLists.completed,
            taskIds: [id, ...newLists.completed.taskIds],
          };
        }
      } else {
        newLists.completed = {
          ...newLists.completed,
          taskIds: removeId(newLists.completed.taskIds, id),
        };
      }

      return {
        ...state,
        tasks: { ...state.tasks, [id]: updatedTask },
        lists: newLists,
      };
    }

    case "REMOVE_TASK": {
      const { id } = action.payload;
      const newTasks = { ...state.tasks };
      delete newTasks[id];
      const newLists = {};
      for (const [lid, list] of Object.entries(state.lists)) {
        newLists[lid] = {
          ...list,
          taskIds: removeId(list.taskIds, id),
        };
      }
      return { ...state, tasks: newTasks, lists: newLists };
    }

    case "CLEAN_TODAY": {
      const todayDate = todayStr(); 

      const validTodayIds = state.lists.today.taskIds.filter(
        (tid) => state.tasks[tid]?.date.split("T")[0] === todayDate
      );

      return {
        ...state,
        lists: {
          ...state.lists,
          today: { ...state.lists.today, taskIds: validTodayIds },
        },
      };
    }

    default:
      return state;
  }
}
export default listsReducer;

