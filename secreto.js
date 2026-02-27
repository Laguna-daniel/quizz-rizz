const form = document.getElementById("surveyForm");
const adminPanel = document.getElementById("adminPanel");
const adminData = document.getElementById("adminData");
const secretTitle = document.getElementById("secretTitle");

let clickCount = 0;
let userData = {};

form.addEventListener("submit", function (e) {
    e.preventDefault();

    userData = {
        nombre: document.getElementById("name").value,
        telefono: document.getElementById("phone").value,
        instagram: document.getElementById("instagram").value,
        cafeHelado: document.getElementById("q1").value,
        plan: document.getElementById("q2").value,
        momento: document.getElementById("q3").value
    };

    form.reset();
});

secretTitle.addEventListener("click", () => {
    clickCount++;

    if (clickCount === 3) {
        adminPanel.style.display = "block";
        adminData.textContent = JSON.stringify(userData, null, 2);
        clickCount = 0;
    }

    setTimeout(() => clickCount = 0, 800);
});