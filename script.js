const nameInput = document.getElementById("name");
const dateInput = document.getElementById("date");
const btn = document.getElementById("calculateBtn");
const resultContainer = document.getElementById("resultContainer");

// Set max date to today
dateInput.max = new Date().toISOString().split("T")[0];

btn.addEventListener("click", () => {
    const userName = nameInput.value.trim();
    const birthDate = new Date(dateInput.value);

    if (userName === "") {
        showError("⚠️ Please enter your name!");
        nameInput.focus();
        return;
    }

    if (dateInput.value === "") {
        showError("⚠️ Please select your birth date!");
        dateInput.focus();
        return;
    }

    if (birthDate > new Date()) {
        showError("⚠️ Birth date cannot be in the future!");
        return;
    }

    calculateAge(birthDate, userName);
});

// Allow Enter key to calculate
nameInput.addEventListener("keypress", (e) => {
    if (e.key === "Enter") {
        dateInput.focus();
    }
});

dateInput.addEventListener("keypress", (e) => {
    if (e.key === "Enter") {
        btn.click();
    }
});

function calculateAge(birthDate, userName) {
    let today = new Date();
    let d1 = birthDate.getDate();
    let m1 = birthDate.getMonth() + 1;
    let y1 = birthDate.getFullYear();

    let d2 = today.getDate();
    let m2 = today.getMonth() + 1;
    let y2 = today.getFullYear();

    let d3, m3, y3;
    y3 = y2 - y1;

    if (m2 >= m1) {
        m3 = m2 - m1;
    } else {
        y3--;
        m3 = 12 + m2 - m1;
    }

    if (d2 >= d1) {
        d3 = d2 - d1;
    } else {
        m3--;
        d3 = new Date(y2, m2 - 1, 0).getDate() + d2 - d1;
        if (m3 < 0) {
            m3 = 11;
            y3--;
        }
    }

    displayResult(y3, m3, d3, userName);
}

function displayResult(years, months, days, userName) {
    const emoji = years < 18 ? "🎈" : years < 30 ? "🎉" : years < 50 ? "🌟" : "👑";
    const capitalizedName = userName.charAt(0).toUpperCase() + userName.slice(1);
    
    resultContainer.innerHTML = `
        <div class="result">
            <span class="result-icon">${emoji}</span>
            <div style="font-size: 28px; font-weight: 700; margin-bottom: 15px; color: #6366f1;">
                Hey ${capitalizedName}! 👋
            </div>
            <div>
                Your age is <span class="highlight">${years}</span> ${years === 1 ? 'year' : 'years'},
                <span class="highlight">${months}</span> ${months === 1 ? 'month' : 'months'} and
                <span class="highlight">${days}</span> ${days === 1 ? 'day' : 'days'}!
            </div>
            <div style="margin-top: 15px; font-size: 18px; opacity: 0.9;">
                🎂 Total Days: <span class="highlight">${calculateTotalDays(years, months, days)}</span>
            </div>
        </div>
    `;
}

function showError(message) {
    resultContainer.innerHTML = `
        <div class="result" style="background: rgba(255, 100, 100, 0.2); border-color: rgba(255, 100, 100, 0.5);">
            ${message}
        </div>
    `;
    
    setTimeout(() => {
        resultContainer.innerHTML = "";
    }, 3000);
}

function calculateTotalDays(years, months, days) {
    return Math.floor(years * 365.25 + months * 30.44 + days);
}
