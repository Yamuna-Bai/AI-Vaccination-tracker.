document.addEventListener("DOMContentLoaded", () => {
  if (document.querySelector(".child-records")) {
    loadWorkerDashboard();
  }
});

/* ===== Worker Dashboard ===== */
function loadWorkerDashboard() {
  const demoData = {
    total: 120,
    upcoming: 40,
    missed: 16,
    suggestion: "⚡ Schedule a Measles catch-up drive this Friday.",
    children: [
      { name: "Ravi", age: 2, vaccine: "Polio", status: "Upcoming", due: "10 Oct 2025" },
      { name: "Anita", age: 4, vaccine: "Measles", status: "Missed", due: "15 Sep 2025" },
      { name: "Kiran", age: 5, vaccine: "Hepatitis B", status: "Completed", due: "—" }
    ]
  };
  renderWorkerDashboard(demoData);
}

function renderWorkerDashboard(data) {
  // Overview
  document.getElementById("total-children").textContent = data.total;
  document.getElementById("upcoming-vaccines").textContent = data.upcoming;
  document.getElementById("missed-vaccines").textContent = data.missed;

  // Suggestion
  document.getElementById("ai-suggestion").textContent = data.suggestion;

  // Child records
  const container = document.getElementById("child-records");
  container.innerHTML = "";
  data.children.forEach(child => {
    const card = document.createElement("div");
    card.className = "child-card";
    card.innerHTML = `
      <p><strong>Name:</strong> ${child.name}</p>
      <p><strong>Age:</strong> ${child.age}</p>
      <p><strong>Next Vaccine:</strong> ${child.vaccine}</p>
      <p><strong>Status:</strong> ${child.status}</p>
      <p><strong>Due Date:</strong> ${child.due}</p>
    `;
    container.appendChild(card);
  });
}