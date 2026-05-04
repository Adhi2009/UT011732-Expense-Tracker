// Elements
const balance = document.getElementById("balance");
const money_plus = document.getElementById("money-plus");
const money_minus = document.getElementById("money-minus");
const list = document.getElementById("list");
const form = document.getElementById("form");
const text = document.getElementById("text");
const amount = document.getElementById("amount");
const msg = document.getElementById("msg");
const toggle = document.getElementById("toggle");

// Local Storage
const localStorageTransactions = JSON.parse(localStorage.getItem("transactions"));
let transactions = localStorageTransactions !== null ? localStorageTransactions : [];

//Format money
function formatMoney(num){
  return num.toLocaleString("en-IN");
}

//Show message
function showMessage(message){
  msg.innerText = message;
  setTimeout(() => msg.innerText = "", 2000);
}

//Add transaction
form.addEventListener("submit", function(e) {
  e.preventDefault();

  if(text.value.trim() === "" || amount.value.trim() === ""){
    alert("Please enter details");
    return;
  }

  const transaction = {
    id: Date.now(),
    text: text.value,
    amount: +amount.value
  };

  transactions.push(transaction);

  addTransactionDOM(transaction);
  updateValues();
  updateLocalStorage();

  text.value = "";
  amount.value = "";

  showMessage("✅ Transaction Added!");
});

//Add to DOM
function addTransactionDOM(transaction) {
  const sign = transaction.amount < 0 ? "-" : "+";

  const item = document.createElement("li");

  item.classList.add(transaction.amount < 0 ? "minus" : "plus");

  item.innerHTML = `
    ${transaction.text} ${sign}Rs.${formatMoney(Math.abs(transaction.amount))}
    <button onclick="removeTransaction(${transaction.id})">Delete</button>
  `;

  list.appendChild(item);
}

//Update balance
function updateValues() {
  const amounts = transactions.map(t => t.amount);

  const total = amounts.reduce((a, b) => a + b, 0);
  const income = amounts.filter(a => a > 0).reduce((a, b) => a + b, 0);
  const expense = amounts.filter(a => a < 0).reduce((a, b) => a + b, 0);

  balance.innerText = `Rs.${formatMoney(total)}`;
  money_plus.innerText = `+Rs.${formatMoney(income)}`;
  money_minus.innerText = `-Rs.${formatMoney(expense)}`;
}

//Remove transaction 


function removeTransaction(id) {
  transactions = transactions.filter(t => t.id !== id);
  updateLocalStorage();
  init();
  showMessage("❌ Transaction Deleted");
}

//Save to localStorage
function updateLocalStorage() {
  localStorage.setItem("transactions", JSON.stringify(transactions));
}

//Init
function init() {
  list.innerHTML = "";

  if(transactions.length === 0){
    list.innerHTML = "<p style='text-align:center'>No transactions yet </p>";
  } else {
    transactions.forEach(addTransactionDOM);
  }

  updateValues();
}

// DARK MODE 

// load mode
if(localStorage.getItem("darkMode") === "on"){
  document.body.classList.add("dark");
  toggle.innerText = "Light Mode ☀️ ";
} else {
  toggle.innerText = "Dark Mode 🌙 ";
}

// toggle click
toggle.addEventListener("click", () => {
  document.body.classList.toggle("dark");

  if(document.body.classList.contains("dark")){
    localStorage.setItem("darkMode", "on");
    toggle.innerText = "Light Mode ☀️ ";
  } else {
    localStorage.setItem("darkMode", "off");
    toggle.innerText = "Dark Mode 🌙 ";
  }
});

// Run app
init();