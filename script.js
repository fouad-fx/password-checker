const input = document.getElementById("password");
const result = document.getElementById("result");

input.addEventListener("input", () => {
    const value = input.value;
    if (!value) {
        result.textContent = "";
        return;
    }

    let score = 0;
    if (value.length >= 12) score++;                         // long enough
    if (/[a-z]/.test(value) && /[A-Z]/.test(value)) score++; // mixed case
    if (/\d/.test(value)) score++;                           // a number
    if (/[^A-Za-z0-9]/.test(value)) score++;                 // a symbol

    if (value.length < 8 || score <= 1) result.textContent = "Weak";
    else if (score <= 3) result.textContent = "Medium";
    else result.textContent = "Strong";
});