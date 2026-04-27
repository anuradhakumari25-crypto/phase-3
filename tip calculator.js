// Create container
const container = document.createElement("div");

// Heading
const heading = document.createElement("h2");
heading.textContent = "Tip Calculator";

// Bill input
const billInput = document.createElement("input");
billInput.placeholder = "Enter Bill Amount";
billInput.type = "number";

// Tip input
const tipInput = document.createElement("input");
tipInput.placeholder = "Enter Tip %";
tipInput.type = "number";

// Button
const button = document.createElement("button");
button.textContent = "Calculate";

// Result
const result = document.createElement("h3");

// ================== EVENT ==================
button.addEventListener("click", () => {
    let bill = Number(billInput.value);
    let tipPercent = Number(tipInput.value);

    if (!bill || !tipPercent) {
        result.textContent = "⚠️ Enter valid values";
        result.style.color = "red";
        return;
    }

    let tipAmount = (bill * tipPercent) / 100;
    let total = bill + tipAmount;

    result.textContent = `Tip: ₹${tipAmount} | Total: ₹${total}`;
    result.style.color = "green";
});

// ================== STYLING ==================

// Body style
document.body.style.margin = "0";
document.body.style.height = "100vh";
document.body.style.display = "flex";
document.body.style.justifyContent = "center";
document.body.style.alignItems = "center";
document.body.style.background = "linear-gradient(to right, #4facfe, #00f2fe)";
document.body.style.fontFamily = "Arial";

// Container style
container.style.background = "white";
container.style.padding = "30px";
container.style.borderRadius = "15px";
container.style.boxShadow = "0 10px 25px rgba(0,0,0,0.2)";
container.style.textAlign = "center";
container.style.width = "300px";

// Inputs style
[billInput, tipInput].forEach(input => {
    input.style.width = "90%";
    input.style.padding = "10px";
    input.style.margin = "10px 0";
    input.style.border = "1px solid #ccc";
    input.style.borderRadius = "8px";
    input.style.fontSize = "16px";
});

// Button style
button.style.background = "#4facfe";
button.style.color = "white";
button.style.border = "none";
button.style.padding = "10px 20px";
button.style.borderRadius = "8px";
button.style.cursor = "pointer";
button.style.fontSize = "16px";

// Hover effect
button.addEventListener("mouseover", () => {
    button.style.background = "#007bff";
});
button.addEventListener("mouseout", () => {
    button.style.background = "#4facfe";
});

// Result style
result.style.marginTop = "20px";
result.style.fontSize = "18px";
result.style.fontWeight = "bold";

// ================== APPEND ==================
container.appendChild(heading);
container.appendChild(billInput);
container.appendChild(tipInput);
container.appendChild(button);
container.appendChild(result);

document.body.appendChild(container);