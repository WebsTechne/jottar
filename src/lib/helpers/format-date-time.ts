function formatDateTime(input: string) {
  const date = new Date(input);

  // Format date as d/m/yy
  const day = String(date.getDate()).padStart(2, "0");
  const month = String(date.getMonth() + 1).padStart(2, "0"); // Months are 0-based
  const year = String(date.getFullYear()).slice(-2); // last 2 digits

  const formattedDate = `${day}/${month}/${year}`;

  // Format time as 12-hour + am/pm
  let hours = date.getHours();
  const minutes = String(date.getMinutes()).padStart(2, "0");
  const ampm = hours >= 12 ? "PM" : "AM";
  hours = hours % 12 || 12; // convert 0 -> 12

  const formattedTime = `${hours}:${minutes} ${ampm}`;

  return { date: formattedDate, time: formattedTime };
}

function getAgoLabel(input: string | Date) {
  const date = new Date(input).getTime();
  const now = Date.now();

  const diff = (now - date) / 1000;

  const marks = [
    { label: "year", seconds: 60 * 60 * 24 * 365 },
    { label: "month", seconds: 60 * 60 * 24 * 30 },
    { label: "week", seconds: 60 * 60 * 24 * 7 },
    { label: "day", seconds: 60 * 60 * 24 },
    { label: "hour", seconds: 60 * 60 },
    { label: "minute", seconds: 60 },
  ];

  if (Number.isNaN(date)) return "unknown";

  for (const mark of marks) {
    const count = Math.floor(diff / mark.seconds);

    if (count >= 1) {
      return `${count} ${mark.label}${count === 1 ? "" : "s"} ago`;
    }
  }

  return "< 1 minute ago";
}

export { formatDateTime, getAgoLabel };
