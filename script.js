const phone = document.getElementById("phone");
const password = document.getElementById("password");
const showPassword = document.getElementById("showPassword");
const loginBtn = document.getElementById("loginBtn");


// PAROLNI KO'RSATISH / YASHIRISH
showPassword.addEventListener("click", () => {

    if (password.type === "password") {
        password.type = "text";
        showPassword.textContent = "◉";
    } else {
        password.type = "password";
        showPassword.textContent = "◉";
    }

});


// TELEFON RAQAMINI FORMATLASH
phone.addEventListener("input", (e) => {

    let value = e.target.value.replace(/\D/g, "");

    if (value.startsWith("998")) {
        value = value.substring(3);
    }

    value = value.substring(0, 9);

    let result = "+998";

    if (value.length > 0) {
        result += " " + value.substring(0, 2);
    }

    if (value.length > 2) {
        result += " " + value.substring(2, 5);
    }

    if (value.length > 5) {
        result += " " + value.substring(5, 7);
    }

    if (value.length > 7) {
        result += " " + value.substring(7, 9);
    }

    e.target.value = result;

});


// LOGIN
loginBtn.addEventListener("click", () => {

    const phoneValue = phone.value.trim();
    const passwordValue = password.value.trim();

    if (phoneValue.length < 13) {

        alert("Telefon raqamingizni to‘liq kiriting!");

        phone.focus();

        return;
    }

    if (passwordValue.length < 8) {

        alert("Parol kamida 8 belgidan iborat bo‘lishi kerak!");

        password.focus();

        return;
    }

    loginBtn.innerHTML = `
        Kirilmoqda...
        <span>✓</span>
    `;

    loginBtn.disabled = true;

    setTimeout(() => {

        alert("IshTop tizimiga xush kelibsiz!");

        loginBtn.innerHTML = `
            Tizimga kirish
            <span>→</span>
        `;

        loginBtn.disabled = false;

    }, 1200);

});