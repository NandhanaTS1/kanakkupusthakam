// Splash screen logic
setTimeout(() => {
  document.getElementById("splash").style.display = "none";
  document.getElementById("app").style.display = "block";
}, 2000);

// Show today's date
const today = new Date();
document.getElementById("todayDate").innerText =
  today.toDateString();

// Sidebar toggle
document.getElementById("menuBtn").addEventListener("click", () => {
  document.getElementById("sidebar").classList.toggle("show");
});

// Add expense
let total = 0;

document.getElementById("addBtn").addEventListener("click", () => {
  let name = prompt("Enter expense name:");
  let amount = parseFloat(prompt("Enter amount:"));

  if (!name || isNaN(amount)) return;

  const row = document.createElement("div");
  row.classList.add("row");

  row.innerHTML = `
    <div>${name}</div>
    <div>₹${amount}</div>
  `;

  document.getElementById("expenseList").appendChild(row);

  total += amount;
  document.getElementById("totalAmount").innerText = "₹" + total;
});
