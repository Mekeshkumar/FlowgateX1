import { format } from "date-fns";

export function formatDate(
  date: string | number | Date,
  formatString = "PPP"
) {
  return format(new Date(date), formatString);
}