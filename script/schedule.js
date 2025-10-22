function loadSchedule() {
  const dobInput = document.getElementById("dob").value;
  if (!dobInput) {
    alert("Please enter a birth date");
    return;
  }

  const dob = new Date(dobInput);
  const today = new Date();

  // Vaccine schedule (age in months)
  const vaccines = [
    { name: "BCG, Hepatitis B, Polio", months: 0 },
    { name: "DPT, Polio, Hepatitis B", months: 6 },
    { name: "Measles, MMR", months: 9 },
    { name: "MMR Booster", months: 15 },
    { name: "DPT Booster", months: 24 }
  ];

  const list = document.getElementById("schedule-list");
  list.innerHTML = "";

  let completed = 0;

  vaccines.forEach(vaccine => {
    const dueDate = new Date(dob);
    dueDate.setMonth(dueDate.getMonth() + vaccine.months);

    const item = document.createElement("div");
    item.className = "card";

    if (today > dueDate) {
      item.innerHTML = `✅ <strong>${vaccine.name}</strong> — Due on ${dueDate.toDateString()} (Completed/Overdue)`;
      item.style.background = "#e6f9e6";
      item.style.borderLeft = "5px solid #1a7a1a";
      completed++;
    } else {
      item.innerHTML = `⏳ <strong>${vaccine.name}</strong> — Due on ${dueDate.toDateString()}`;
      item.style.background = "#fff3e6";
      item.style.borderLeft = "5px solid #b35900";
    }

    list.appendChild(item);
  });

  // Show progress bar
  const progressContainer = document.getElementById("progress-container");
  const progressBar = document.getElementById("progress-bar");
  progressContainer.style.display = "block";

  const progress = (completed / vaccines.length) * 100;
  progressBar.style.width = progress + "%";
}