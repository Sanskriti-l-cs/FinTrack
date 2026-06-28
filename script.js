const signup = document.querySelector(".signup");
const login = document.querySelector(".login")
document.getElementById("link-reg").addEventListener("click",() => {
    signup.style.display = "flex"
    login.style.display = "none"
})

document.getElementById("link-log").addEventListener("click", () => {
    signup.style.display = "none"
    login.style.display = "flex"
    
})

document.getElementById("reg-btn").addEventListener("click", () => {
    signup.style.display = "none"
    login.style.display = "flex"

    
})


const dashboard = document.querySelector(".dashboard");
const body = document.querySelector("body");
document.getElementById("log-btn").addEventListener("click", () => {
    const username = document.querySelector(".login .id input[type='user']").value.trim();
    const password = document.querySelector(".login .id input[type='passwor']").value;

    if (username === "" || password === "") {
        alert("Please enter both username and password.");
        return;
    }

    login.style.display = "none";
    dashboard.style.display = "flex";

});

let selectedType = "expense";

const addTrans = document.querySelector("#add-tx-btn")
const expend = document.querySelector(".expend")
addTrans.addEventListener("click", ()=>{
    expend.innerHTML = `<select id="type">
    <option value="income">Income</option>
    <option value="expense">Expense</option>
</select>

<input type="number" id="amount" placeholder="Enter amount"><button id="save">Add</button>`;

    document.querySelectorAll(".type-btn").forEach(btn => {
        btn.addEventListener("click", () => {
            document.querySelectorAll(".type-btn").forEach(b => b.classList.remove("active"));
            btn.classList.add("active");
            selectedType = btn.dataset.type;
        });
    });
});

let income = 0;
let expense = 0;

const ctx = document.getElementById("cashChart").getContext("2d");

const chart = new Chart(ctx, {
    type: "bar",
    data: {
        labels: ["Income vs Expense"],
        datasets: [
            {
                label: "Income",
                data: [0],
                backgroundColor: "green"
            },
            {
                label: "Expense",
                data: [0],
                backgroundColor: "red"
            }
        ]
    },
    options: {
        responsive: true,
        scales: {
            y: {
                beginAtZero: true
            }
        }
    }
});
document.getElementById("add-tx-btn").addEventListener("click", () => {

    const type = document.getElementById("type").value;
    const amount = Number(document.getElementById("amount").value);

    if (amount <= 0) {
        alert("Enter a valid amount");
        return;
    }

    if (type === "income") {
        income += amount;
    } else {
        expense += amount;
    }
    chart.data.datasets[0].data = [income];
    chart.data.datasets[1].data = [expense];

    chart.update();

});