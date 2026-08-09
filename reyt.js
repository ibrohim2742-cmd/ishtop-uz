function refreshRating() {
    const button = document.querySelector(".refresh-btn");

    button.innerHTML = "↻ Yangilanmoqda...";

    setTimeout(() => {
        button.innerHTML = "✓ Yangilandi";

        setTimeout(() => {
            button.innerHTML = "↻ Yangilash";
        }, 1500);
    }, 800);
}


// Qidiruv
const searchInput = document.querySelector(".search-box input");

if (searchInput) {
    searchInput.addEventListener("input", function () {
        const value = this.value.toLowerCase();

        if (value.includes("reyting")) {
            document.querySelector(".overall-card").style.boxShadow =
                "0 0 25px rgba(255,157,0,.25)";
        } else {
            document.querySelector(".overall-card").style.boxShadow = "none";
        }
    });
}


// Tema tugmasi
const themeButton = document.querySelector(".theme-btn");

if (themeButton) {
    themeButton.addEventListener("click", function () {
        document.body.classList.toggle("light-mode");
    });
}
```javascript
const menuItems = document.querySelectorAll(".menu-item");

menuItems.forEach(item => {
    item.addEventListener("click", () => {

        // Avvalgi active ni olib tashlaymiz
        menuItems.forEach(menu => {
            menu.classList.remove("active");
        });

        // Bosilgan menyuni active qilamiz
        item.classList.add("active");

        // Menyu nomini olish
        const menuName = item.querySelector("p").textContent;

        console.log("Tanlandi:", menuName);
    });
});


// Pastdagi uch nuqta
const dots = document.querySelector(".dots");

dots.addEventListener("click", () => {
    alert("Profil sozlamalari");
});
```
