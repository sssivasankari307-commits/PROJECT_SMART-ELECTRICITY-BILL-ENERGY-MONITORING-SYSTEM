// Internal appliance database
const applianceData = {
    fan: { name: "Fan", watt: 75, hours: 10 },
    light: { name: "LED Light", watt: 10, hours: 6 },
    ac: { name: "Air Conditioner", watt: 1500, hours: 5 },
    fridge: { name: "Refrigerator", watt: 150, hours: 8 },
    tv: { name: "Television", watt: 100, hours: 4 },
    washing: { name: "Washing Machine", watt: 500, hours: 1 },
    heater: { name: "Water Heater", watt: 2000, hours: 0.5 },
    laptop: { name: "Laptop", watt: 65, hours: 6 },
    pump: { name: "Water Pump", watt: 750, hours: 1 },
    microwave: { name: "Microwave", watt: 1200, hours: 0.5 },
    iron: { name: "Electric Iron", watt: 1000, hours: 0.5 },
    computer: { name: "Desktop Computer", watt: 200, hours: 5 }
};

let selectedAppliances = {
    fan: 3,
    light: 5,
    ac: 1,
    fridge: 1
};

// Display selected appliances
function displayAppliances() {
    let list = document.getElementById("applianceList");
    list.innerHTML = "";

    for (let id in selectedAppliances) {
        let item = applianceData[id];

        list.innerHTML += `
            <div class="appliance">
                <label>${item.name}</label>
                <input type="number" min="0"
                    value="${selectedAppliances[id]}"
                    onchange="updateQuantity('${id}', this.value)">
                <button onclick="removeAppliance('${id}')">
                    Remove
                </button>
            </div>
        `;
    }
}

// Add appliance
function addAppliance() {
    let id = document.getElementById("applianceSelect").value;

    if (!id) {
        alert("Please select an appliance.");
        return;
    }

    if (selectedAppliances[id] !== undefined) {
        alert("This appliance is already added.");
        return;
    }

    selectedAppliances[id] = 1;

    displayAppliances();

    document.getElementById("applianceSelect").value = "";
}

// Update quantity
function updateQuantity(id, value) {
    let quantity = Number(value);

    if (!Number.isInteger(quantity) || quantity < 0) {
        alert("Enter a valid quantity.");
        displayAppliances();
        return;
    }

    selectedAppliances[id] = quantity;
}

// Remove appliance
function removeAppliance(id) {
    delete selectedAppliances[id];
    displayAppliances();
}

// Calculate bill
function calculateBill() {
    let dailyUnits = 0;

    for (let id in selectedAppliances) {
        let quantity = selectedAppliances[id];
        let item = applianceData[id];

        dailyUnits +=
            (item.watt * item.hours * quantity) / 1000;
    }

    let monthlyUnits = dailyUnits * 30;
    let totalBill = monthlyUnits * 5;

    let budget = Number(
        document.getElementById("budget").value
    );

    if (!Number.isFinite(budget) || budget < 0) {
        alert("Enter a valid monthly budget.");
        return;
    }

    document.getElementById("units").innerText =
        monthlyUnits.toFixed(2) + " kWh";

    document.getElementById("bill").innerText =
        "₹" + totalBill.toFixed(2);

    document.getElementById("budgetDisplay").innerText =
        "₹" + budget.toFixed(2);

    let difference = budget - totalBill;

    document.getElementById("budgetStatus").innerText =
        difference >= 0
        ? "Remaining: ₹" + difference.toFixed(2)
        : "Exceeded: ₹" + Math.abs(difference).toFixed(2);
}

// Logout
function logout() {
    window.location.href = "index.html";
}

// Initial display
displayAppliances();
calculateBill();