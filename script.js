const common = ["password", "123456", "qwerty", "azerty", "admin", "welcome", "iloveyou"];
const input = document.getElementById("password");
const result = document.getElementById("result");
const bar = document.getElementById("bar");

input.addEventListener("input", () => {
    const value = input.value;
    if (!value) {
        bar.value = 0
        result.textContent = "";
        return;
    }

    let score = 0;
    if (value.length >= 12) score++;                         // long enough
    if (/[a-z]/.test(value) && /[A-Z]/.test(value)) score++; // mixed case
    if (/\d/.test(value)) score++;                           // a number
    if (/[^A-Za-z0-9]/.test(value)) score++;                 // a symbol

    const lower = value.toLowerCase();
    const isCommon = common.some((word) => lower.includes(word));

    let rating = "Strong";
    if (isCommon || value.length < 8 || score <= 1) rating = "Weak";
    else if (score <= 3) rating = "Medium";

    const tips = [];
    if (isCommon) tips.push("avoid common words");
    if (value.length < 12) tips.push("use 12+ characters");
    if (!/[a-z]/.test(value) || !/[A-Z]/.test(value)) tips.push("mix upper and lower case");
    if (!/\d/.test(value)) tips.push("add a number");
    if (!/[^A-Za-z0-9]/.test(value)) tips.push("add a symbol");

    result.textContent = tips.length ? `${rating}: ${tips.join(", ")}` : rating;
    const levels = { Weak: [1, "red"], Medium: [2, "orange"], Strong: [3, "green"] };
    bar.value = levels[rating][0];
    result.style.color = levels[rating][1];
});