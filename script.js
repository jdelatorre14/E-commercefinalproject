const screens = document.querySelectorAll(".screen");

const statusText = document.getElementById("status");
const timeText = document.getElementById("time");
const countdownText = document.getElementById("countdown");
const currentTimeText = document.getElementById("currentTime");
const lastUpdatedText = document.getElementById("lastUpdated");
const notification = document.getElementById("notification");

const steps = [
  "stepReceived",
  "stepPreparing",
  "stepReady",
  "stepPicked"
];

let statusIndex = 0;

// The order is estimated to be ready 15 minutes from when the page opens.
let estimatedReadyTime = new Date(Date.now() + 15 * 60 * 1000);

const statuses = [
  "Received",
  "Preparing",
  "Ready for Pickup",
  "Picked Up"
];

function showScreen(screenId) {
  screens.forEach(screen => {
    screen.classList.remove("active");
  });

  document.getElementById(screenId).classList.add("active");
}

document.querySelectorAll("[data-screen]").forEach(button => {
  button.addEventListener("click", () => {
    showScreen(button.dataset.screen);
  });
});

function updateProgress() {
  steps.forEach((stepId, index) => {
    const step = document.getElementById(stepId);

    step.classList.toggle("current", index === statusIndex);
    step.classList.toggle("completed", index < statusIndex);
  });
}

function updateLiveTime() {
  const now = new Date();

  const currentTime = now.toLocaleTimeString([], {
    hour: "numeric",
    minute: "2-digit",
    second: "2-digit"
  });

  currentTimeText.textContent = `Current time: ${currentTime}`;

  if (statusIndex < 2) {
    const difference = estimatedReadyTime - now;

    if (difference <= 0) {
      countdownText.textContent = "The estimated completion time has arrived.";
      timeText.textContent = "Estimated completion: Now";
      return;
    }

    const totalSeconds = Math.floor(difference / 1000);
    const minutes = Math.floor(totalSeconds / 60);
    const seconds = totalSeconds % 60;

    const formattedSeconds = String(seconds).padStart(2, "0");

    const estimatedTime = estimatedReadyTime.toLocaleTimeString([], {
      hour: "numeric",
      minute: "2-digit"
    });

    timeText.textContent = `Estimated completion: ${estimatedTime}`;
    countdownText.textContent =
      `Time remaining: ${minutes}:${formattedSeconds}`;
  } else if (statusIndex === 2) {
    timeText.textContent = "Your order is ready now!";
    countdownText.textContent = "Please proceed to the restaurant.";
  } else {
    timeText.textContent = "Order completed successfully";
    countdownText.textContent = "Thank you for using Red Wave.";
  }
}

document.getElementById("updateButton").addEventListener("click", () => {
  if (statusIndex < statuses.length - 1) {
    statusIndex++;
  }

  statusText.textContent = statuses[statusIndex];
  lastUpdatedText.textContent = "Last updated just now";

  updateProgress();
  updateLiveTime();

  if (statusIndex === 2) {
    notification.textContent =
      "Notification: Your order is now ready for pickup.";

    notification.classList.remove("hidden");
  }
});

document.getElementById("errorButton").addEventListener("click", () => {
  showScreen("error");
});

document.getElementById("retryButton").addEventListener("click", () => {
  showScreen("tracker");
  lastUpdatedText.textContent = "Update successful - just now";
});

document.getElementById("checkInButton").addEventListener("click", () => {
  statusIndex = 3;

  statusText.textContent = statuses[statusIndex];
  lastUpdatedText.textContent = "Last updated just now";

  updateProgress();
  updateLiveTime();

  showScreen("confirmation");
});

// Update the time every second.
setInterval(updateLiveTime, 1000);

// Display the time immediately when the page opens.
updateLiveTime();