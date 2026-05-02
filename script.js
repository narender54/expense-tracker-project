let expenseList = document.getElementById("expenseList");
let totalAmount = document.getElementById("totalAmount");
let expenseCount = document.getElementById("expenseCount");
let total = 0;
function addExpense(){
  let expenseName =
    document.getElementById("expenseName").value;
  let expenseAmount =
    document.getElementById("expenseAmount").value;
  if(expenseName === "" || expenseAmount === ""){
    alert("Please fill all fields");
    return;
  }
  total += Number(expenseAmount);
  totalAmount.innerText = total;
  let li = document.createElement("li");
  li.innerHTML = `
    ${expenseName} - ₹${expenseAmount}
    <button class="delete-btn"
    onclick="deleteExpense(this, ${expenseAmount})">
    X
    </button>
  `;
  expenseList.appendChild(li);
  expenseCount.innerText =
"Total Expenses: " + expenseList.children.length;
  saveData();
  document.getElementById("expenseName").value = "";
  document.getElementById("expenseAmount").value = "";
}
function deleteExpense(button, amount){
  total -= Number(amount);
  totalAmount.innerText = total;
  button.parentElement.remove();
  expenseCount.innerText =
"Total Expenses: " + expenseList.children.length;
  saveData();
}
function saveData(){

  localStorage.setItem("expenses",
    expenseList.innerHTML);

  localStorage.setItem("total", total);
}

function showData(){

  expenseList.innerHTML =
    localStorage.getItem("expenses") || "";

  total =
Number(localStorage.getItem("total")) || 0;

  totalAmount.innerText = total;
}
localStorage.clear();
showData();