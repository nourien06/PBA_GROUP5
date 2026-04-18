document.getElementById("orderForm").addEventListener("submit", function(e) {
    e.preventDefault();

    // Get input
    let name = document.getElementById("name").value;
    let phone = document.getElementById("phone").value;
    let meal = document.getElementById("meal").value;
    let quantity = Number(document.getElementById("quantity").value);

    let output = document.getElementById("output");

    // Validation
    if (name === "" || phone === "") {
        output.innerHTML = "<div class='alert alert-danger'>Name and Phone cannot be empty!</div>";
        return;
    }

    if (meal === "") {
        output.innerHTML = "<div class='alert alert-danger'>Please select a meal!</div>";
        return;
    }

    if (quantity <= 0) {
        output.innerHTML = "<div class='alert alert-danger'>Quantity must be more than 0!</div>";
        return;
    }

    // Price (if...else)
    let price = 0;

    if (meal === "chicken") {
        price = 8;
    } else if (meal === "fish") {
        price = 10;
    } else {
        price = 12;
    }

    // Calculation
    let subtotal = price * quantity;

    let discount = 0;
    if (subtotal > 20) {
        discount = subtotal * 0.1; // 10%
    }

    let total = subtotal - discount;

    let packaging = 0.5; // fixed charge

    let finalPayment = total + packaging;

    // Output UI
    output.innerHTML = `
        <div class="alert alert-success">
            <h4>Order Summary</h4>
            Name: ${name} <br>
            Phone: ${phone} <br>
            Meal: ${meal} <br>
            Quantity: ${quantity} <br><br>

            Subtotal: RM ${subtotal.toFixed(2)} <br>
            Discount: RM ${discount.toFixed(2)} <br>
            Packaging: RM ${packaging.toFixed(2)} <br>
            <hr>
            <strong>Final Payment: RM ${finalPayment.toFixed(2)}</strong>
        </div>
    `;
});