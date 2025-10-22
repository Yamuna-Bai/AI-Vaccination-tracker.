document.addEventListener("DOMContentLoaded", () => {
  loadParentDashboard();
});

function loadParentDashboard() {
  const demoData = {
    name: "Ravi",
    age: 2,
    vaccine: "Polio",
    status: "Upcoming",   // Try "Missed" or "Completed" to test colors
    due: "2025-10-12",    // Use YYYY-MM-DD for easier parsing
    centre: "West Anganwadi Centre #12"
  };
  renderParentDashboard(demoData);
}

function renderParentDashboard(child) {
  // Fill child details
  const container = document.querySelector(".child-details");
  container.innerHTML = `
    <div class="child-card">
      <p><strong>Child Name:</strong> ${child.name}</p>
      <p><strong>Age:</strong> ${child.age}</p>
      <p><strong>Next Vaccine Due:</strong> ${child.vaccine}</p>
      <p><strong>Status:</strong> <span class="status-${child.status.toLowerCase()}">${child.status}</span></p>
      <p><strong>Due Date:</strong> ${formatDate(child.due)}</p>
      <p><strong>Centre:</strong> ${child.centre}</p>
      <button id="enable-notifications" class="btn-small">Enable Browser Notifications</button>
      <button id="add-calendar" class="btn-small">Add to Calendar</button>
    </div>
  `;

  // Show popup reminder
  const modal = document.getElementById("reminderModal");
  const reminderText = document.getElementById("reminder-text");
  const closeBtn = modal.querySelector(".close-btn");

  modal.className = "modal modal-" + child.status.toLowerCase();

  reminderText.innerHTML = `
    💡 Reminder: <strong>${child.name}</strong>’s 
    <span class="status-${child.status.toLowerCase()}">${child.vaccine}</span> 
    vaccine is due on <strong>${formatDate(child.due)}</strong>. Visit ${child.centre}.
  `;

  modal.style.display = "block";

  // Close actions
  closeBtn.onclick = () => modal.style.display = "none";
  window.onclick = (event) => {
    if (event.target === modal) modal.style.display = "none";
  };

  // --- Browser Notifications ---
  document.getElementById("enable-notifications").onclick = () => {
    const message = `Hi ${child.name}'s parent, the ${child.vaccine} vaccine is due on ${formatDate(child.due)}. Please plan a visit to ${child.centre}.`;

    if ("Notification" in window) {
      if (Notification.permission === "granted") {
        new Notification("ChotaSuraksha Reminder", { body: message });
      } else if (Notification.permission !== "denied") {
        Notification.requestPermission().then(permission => {
          if (permission === "granted") {
            new Notification("ChotaSuraksha Reminder", { body: message });
          }
        });
      }
    } else {
      alert("Browser notifications are not supported on this device.");
    }
  };

  // --- Calendar Export ---
  document.getElementById("add-calendar").onclick = () => {
    const dt = child.due.replace(/-/g, "");
    const ics =
`BEGIN:VCALENDAR
VERSION:2.0
PRODID:-//ChotaSuraksha//AI Reminders//EN
BEGIN:VEVENT
UID:${Date.now()}@chotasuraksha
DTSTAMP:${dt}T090000Z
DTSTART:${dt}T090000Z
DTEND:${dt}T100000Z
SUMMARY:${child.vaccine} vaccine due
DESCRIPTION:Visit ${child.centre} for ${child.vaccine}.
END:VEVENT
END:VCALENDAR`;

    const blob = new Blob([ics], { type: "text/calendar" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${child.vaccine}-reminder.ics`;
    a.click();
    URL.revokeObjectURL(url);
  };
}

// Helper: format YYYY-MM-DD → 12 Oct 2025
function formatDate(dateStr) {
  const d = new Date(dateStr);
  return d.toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });
}
const ageMonths = 27;
const weightKg = 11.2;

const suggestionBox = document.querySelector(".suggestion");

if (ageMonths >= 24 && weightKg < 10) {
  suggestionBox.textContent = "⚠️ Underweight for age. Consider consulting your Anganwadi worker.";
  suggestionBox.style.color = "#d32f2f";
}
<script>
  setTimeout(() => {
    const popup = document.querySelector(".reminder-popup");
    if (popup) popup.style.display = "none";
  }, 5000); // hides after 5 seconds
</script>