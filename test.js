// A small practice file for testing the time-formatting helper.
// This file is not needed by the website itself.

function getTimeString(timeInSeconds) {
  const seconds = Number(timeInSeconds);

  if (!Number.isFinite(seconds) || seconds <= 0) {
    return "Just now";
  }

  const days = Math.floor(seconds / 86400);

  const hours = Math.floor((seconds % 86400) / 3600);

  const minutes = Math.floor((seconds % 3600) / 60);

  if (days > 0) {
    return `${days} day${days === 1 ? "" : "s"} ago`;
  }

  if (hours > 0) {
    return `${hours} hour${hours === 1 ? "" : "s"} ago`;
  }

  if (minutes > 0) {
    return `${minutes} minute${minutes === 1 ? "" : "s"} ago`;
  }

  return "Just now";
}

// Test different time values
const examples = [45, 300, 7484, 90000];

examples.forEach((time) => {
  console.log(`${time} seconds: ${getTimeString(time)}`);
});
