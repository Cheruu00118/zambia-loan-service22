here
function showPage(page) {
    if (page === "calculator") {
        const calculator = document.getElementById("calculator");
        calculator.classList.remove("hidden");
        calculator.scrollIntoView({ behavior: "smooth" });
    }
}

function calculateLoan() {
    const amount = Number(document.getElementById("amount").value);
    const interest = Number(document.getElementById("interest").value);
    const months = Number(document.getElementById("months").value);

    if (!Number.isFinite(amount) || amount <= 0 ||
        !Number.isFinite(interest) || interest < 0) {
        alert("Please enter valid loan details.");
        return;
    }

    const totalInterest = amount * (interest / 100) * months;
    const total = amount + totalInterest;
    const monthly = total / months;

    const result = document.getElementById("result");

    result.textContent =
        "Estimated Loan Details\n" +
        "Loan Amount: ZMW " + amount.toFixed(2) + "\n" +
        "Total Interest: ZMW " + totalInterest.toFixed(2) + "\n" +
        "Total Repayment: ZMW " + total.toFixed(2) + "\n" +
        "Monthly Repayment: ZMW " + monthly.toFixed(2);

    result.classList.remove("hidden");
}
