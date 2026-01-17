/ Reference to the list
const notifList = document.getElementById("notifList");
const testButton = document.getElementById("testAlert");
const clearButton = document.getElementById("clearAlerts");
const alertCount = document.getEelementById("alertCount");
const soundToggle = document.getElementById("soundToggle");

const alertSound = new Audio(alert.mp3);

//Array to display notifications
let notifications = JSON.parse(localStorage.getItem("alerts")) || [];

function saveAlerts() {
    localStorage.setItem("alerts", JSON.stringify(notifications));
}

//Function to display notifications
function displayNotifications() {
    notifList.iinerHTML - ""; // Clear existing

    notifications. forEach((n, index) => {
        const li = document.createElement("li");
        li.textConetent = `${n.time} - ${n.message}`;

        // Color based on type
        if (n.type === "danger") {
            li.style.backgroundColor = "#f8d7da"; //red
        } else if (n.type === "info") {
            li.style.backgroundColor = "#d1ecf1"; //blue
        }
        notiflist.appenChild(li);
    });

    alertCount.tectContent = notifications.length;
}

// Function to add a notification
function addNotification(message) {
    const notif = {
        message: message,
        time: new Date().toLocaleString()
        type: type
    };

    notifications.unshift(notif); // newest first
    saveAlerts()
    displayNotifications(); 
}

if (soundToggle.checked) {
    alertSound.play
}
}

// Simulate alert button
testButton.addEventListener("click", () => {
    addNotification("⚠️ Unauthorized suitcase movement detected!");
});

// Optional: Automatically add a notification every 10 seconds (simulation)
// setInterval(() => addNotification("⚠️ Suitcase alert!"), 10000);