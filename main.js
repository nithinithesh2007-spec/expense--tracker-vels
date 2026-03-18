const expenses = []

const addExpense = (event) => {
    event.preventDefault()
    const title = document.getElementById("title").value;
    const amount = document.getElementById("amount").value;
    const category = document.getElementById("category").value;
    const date = document.getElementById("date").value;


    console.log(title, amount, category, date);
    const newExpense ={
        id:Date.now().toString(),
        title,
        amount:Number(amount),
        category,
        date

    }
    expenses.push(newExpense);
    renderExpenses();
}
const renderExpenses = () => {
    const expenseList = document.getElementById("expenseList");
    expenses.List =document.getElementById("expenseList");
    expenses.forEach((item, idx) => {
        console.log(item);
        let rowData = `
        <tr>
            <td>${item.title}</td>
            <td>${item.amount}</td>
            <td>${item.category}</td>
            <td>${item.date}</td>
            <td>
            <button onclick="updateExpense()">Edit</button>
            </td>
            <td>
            <button onclick="deleteExpense()">Delete</button>
            </td>
        </tr>
        `;
        expenseList.innerHTML += rowData;
        
})

updateTotalValue()
}
const deleteExpense =() =>{
    console.log("deleted!")
}
const updateTotalValue = () => {
    let total = expenses.reduce((sum, curr)=> sum + parseFloat(curr.amount), 0)
    document.getElementById('total').innerText=total;
}
localStorage.setItem("expenses", JSON.stringify(expenses))
renderExpenses();

