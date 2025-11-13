export const todayStr = () => new Date().toISOString().split("T")[0];

export const initialState = {
  tasks: {},
  lists: {
    today:   { id: "today", name: "Today", taskIds: [] },
    home:    { id: "home", name: "Home", taskIds: [] },
    completed:{ id: "completed", name: "Completed", taskIds: [] },  
  },
  activeList: "home",
};
