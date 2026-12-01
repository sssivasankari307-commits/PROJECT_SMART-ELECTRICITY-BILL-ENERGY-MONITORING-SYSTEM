// LOGIN AND REGISTRATION

function showForm(type) {

    document.getElementById("loginForm").classList.toggle(
        "hidden", type !== "login"
    );

    document.getElementById("registerForm").classList.toggle(
        "hidden", type !== "register"
    );
}


// Register User

document.getElementById("registerForm").addEventListener("submit", function(e) {

    e.preventDefault();

    let name = document.getElementById("regName").value.trim();
    let email = document.getElementById("regEmail").value.trim().toLowerCase();
    let password = document.getElementById("regPassword").value;

    let users = JSON.parse(localStorage.getItem("users") || "[]");

    if (users.some(user => user.email === email)) {
        document.getElementById("registerMessage").innerText =
            "Email already registered!";
        return;
    }

    users.push({ name, email, password });

    localStorage.setItem("users", JSON.stringify(users));

    document.getElementById("registerMessage").innerText =
        "Registration successful! Please login.";

    this.reset();
});


// Login User

document.getElementById("loginForm").addEventListener("submit", function(e) {

    e.preventDefault();

    let email = document.getElementById("loginEmail").value.trim().toLowerCase();
    let password = document.getElementById("loginPassword").value;

    let users = JSON.parse(localStorage.getItem("users") || "[]");

    let user = users.find(
        u => u.email === email && u.password === password
    );

    if (user) {

        localStorage.setItem("currentUser", JSON.stringify({
            name: user.name,
            email: user.email
        }));

        openDashboard();

    } else {

        document.getElementById("loginMessage").innerText =
            "Invalid email or password!";
    }
});


// OPEN DASHBOARD

function openDashboard() {

    let user = JSON.parse(localStorage.getItem("currentUser"));

    if (!user) return;

    document.getElementById("authPage").classList.add("hidden");
    document.getElementById("dashboardPage").classList.remove("hidden");

    document.getElementById("userName").innerText = user.name;

    loadAppliances();
    loadBudget();
    calculateBill();
}

window.location.href+"dashbord.html";
// LOGOUT

function logout() {

    localStorage.removeItem("currentUser");

    document.getElementById("dashboardPage").classList.add("hidden");
    document.getElementById("authPage").classList.remove("hidden");
}


// INTERNAL APPLIANCE DATABASE

const applianceData = [
    { name: "Fan", icon: "🌀", watt: 75, hours: 10 },
    { name: "LED Light", icon: "💡", watt: 10, hours: 6 },
    { name: "Air Conditioner", icon: "❄️", watt: 1500, hours: 5 },
    { name: "Refrigerator", icon: "🧊", watt: 150, hours: 8 },
    { name: "Television", icon: "📺", watt: 100, hours: 4 },
    { name: "Washing Machine", icon: "🧺", watt: 500, hours: 1 },
    { name: "Water Heater", icon: "🚿", watt: 2000, hours: 0.5 },
    { name: "Laptop", icon: "💻", watt: 65, hours: 6 },
    { name: "Water Pump", icon: "🚰", watt: 750, hours: 1 },
    { name: "Microwave", icon: "🍲", watt: 1200, hours: 0.5 }
];


// LOAD APPLIANCES

function loadAppliances() {

    let saved = JSON.parse(localStorage.getItem("quantities") || "{}");

    let list = document.getElementById("applianceList");

    list.innerHTML = '<div class="appliance-grid">';

    applianceData.forEach((item, index) => {

        let quantity = saved[item.name] ?? 0;

        list.innerHTML += `
            <div class="appliance-item">
                <label>${item.icon} ${item.name}</label>
                <input type="number"
                    id="qty${index}"
                    min="0"
                    max="100"
                    value="${quantity}"
                    placeholder="Enter quantity">
            </div>
        `;
    });

    list.innerHTML += '</div>';
}


// CALCULATE ELECTRICITY

function calculateBill() {

    let totalUnits = 0;
    let totalCost = 0;
    let rows = "";

    let quantities = {};

    applianceData.forEach((item, index) => {

        let quantity = Number(
            document.getElementById("qty" + index)?.value || 0
        );

        if (!Number.isInteger(quantity) || quantity < 0 || quantity > 100) {
            alert("Enter valid appliance quantities.");
            return;
        }

        quantities[item.name] = quantity;

        let units =
            (item.watt * item.hours * quantity * 30) / 1000;

        let cost = units * 5;

        totalUnits += units;
        totalCost += cost;

        if (quantity > 0) {

            rows += `
                <tr>
                    <td>${item.name}</td>
                    <td>${quantity}</td>
                    <td>${units.toFixed(2)} kWh</td>
                    <td>₹${cost.toFixed(2)}</td>
                </tr>
            `;
        }
    });

    localStorage.setItem("quantities", JSON.stringify(quantities));

    document.getElementById("totalUnits").innerText =
        totalUnits.toFixed(2) + " kWh";

    document.getElementById("totalBill").innerText =
        "₹" + totalCost.toFixed(2);

    document.getElementById("resultTable").innerHTML =
        rows || "<tr><td colspan='4'>No appliances selected</td></tr>";

    localStorage.setItem("monthlyUnits", totalUnits);
    localStorage.setItem("monthlyBill", totalCost);

    updateBudgetStatus(totalCost);
}


// SAVE MONTHLY BUDGET

function saveBudget() {

    let budget = Number(document.getElementById("budget").value);

    if (document.getElementById("budget").value === "" ||
        !Number.isFinite(budget) || budget <= 0) {

        alert("Please enter a valid monthly budget.");
        return;
    }

    localStorage.setItem("monthlyBudget", budget);

    loadBudget();
    updateBudgetStatus(Number(localStorage.getItem("monthlyBill") || 0));
}


// LOAD BUDGET

function loadBudget() {

    let budget = localStorage.getItem("monthlyBudget");

    document.getElementById("budgetDisplay").innerText =
        budget ? "₹" + Number(budget).toFixed(2) : "Not Set";

    document.getElementById("budget").value = budget || "";
}


// BUDGET ANALYSIS

function updateBudgetStatus(bill) {

    let budget = Number(localStorage.getItem("monthlyBudget") || 0);

    let status = document.getElementById("budgetStatus");

    if (!budget) {
        status.innerText = "Set your monthly budget to see your spending status.";
        return;
    }

    let difference = budget - bill;

    if (difference >= 0) {

        status.innerText =
            "✅ You are within budget! Remaining: ₹" +
            difference.toFixed(2);

    } else {

        status.innerText =
            "⚠️ Budget exceeded by ₹" +
            Math.abs(difference).toFixed(2);
    }
}


// RESTORE LOGIN SESSION

window.addEventListener("DOMContentLoaded", function() {

    let user = localStorage.getItem("currentUser");

    if (user) {
        openDashboard();
    }

});