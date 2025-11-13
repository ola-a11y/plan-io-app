import { format, formatDistanceToNow } from "date-fns";

export const formatDate = (date) => {
  const parsedDate = new Date(date);
  if (isNaN(parsedDate)) return "Invalid date";
  return format(parsedDate, "d MMMM yyyy");
};

export const formatDayName = (date) => {
  const parsedDate = new Date(date);
  if (isNaN(parsedDate)) return "Invalid day";
  return format(parsedDate, "EEEE");
};

export const timeAgo = (date) => {
    console.log("Task date:", date);

  const parsedDate = new Date(date);
  if (isNaN(parsedDate)) return "Invalid time";
  return formatDistanceToNow(parsedDate, { addSuffix: true });
};
