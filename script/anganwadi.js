// Sample data — you can replace this with backend fetch later
const children = [
  {
    name: "Ravi",
    age: "2 years 3 months",
    weight: 11.2,
    nextVaccine: "DPT Booster",
    dueDate: "25 Oct 2025",
    completedVaccines: ["Polio"],
    missedVaccines: [],
  },
  {
    name: "Meena",
    age: "1 year 6 months",
    weight: 9.5,
    nextVaccine: "MMR",
    dueDate: "30 Oct 2025",
    completedVaccines: ["BCG", "DPT"],
    missedVaccines: ["Hepatitis B"],
  }
];

// Fill overview cards
document.getElementById("total-children").textContent = children.length;
document.getElementById("upcoming-vaccines").textContent = children.filter(c => c.nextVaccine).length;
document.getElementById("missed-vaccines").textContent = children.reduce((acc, c) => acc + c.missedVaccines.length, 0);

// Inject child records
const container = document.getElementById("child-records");
children.forEach(child => {
  const card = document.createElement("div");
  card.className = "card";
  card.innerHTML = `
    <h3>Child: ${child.name}</h3>
    <p>Age: ${child.age}</p>
    <p>Weight: ${child.weight} kg</p>
    <p>Next Vaccine: ${child.nextVaccine}</p>
    <p>Due Date: ${child.dueDate}</p>
    <div class="vaccine-card completed">
      ✅ Completed: ${child.completedVaccines.join(", ") || "None"}
    </div>
    <div class="vaccine-card due">
      ⏳ Missed: ${child.missedVaccines.join(", ") || "None"}
    </div>
  `;
  container.appendChild(card);
});

// AI suggestion logic
const aiTip = document.getElementById("ai-suggestion");
const underweight = children.find(c => c.weight < 10);
if (underweight) {
  aiTip.textContent = `⚠️ ${underweight.name} may be underweight. Consider nutritional support or checkup.`;
} else {
  aiTip.textContent = `✅ All children are within healthy weight range. Great job!`;
}
child.missedVaccines.forEach(v => {
  const missed = document.createElement("div");
  missed.className = "vaccine-card missed";
  missed.textContent = `❌ Missed: ${v}`;
  card.appendChild(missed);
});