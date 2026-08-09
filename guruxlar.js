// ==============================
// MENING GURUHLARIM
// ==============================

const refresh = document.querySelector(".refresh");

if (refresh) {

    refresh.addEventListener("click", () => {

        refresh.textContent = "⟳ Yangilanmoqda...";

        refresh.disabled = true;

        setTimeout(() => {

            refresh.textContent = "✓ Yangilandi";

            setTimeout(() => {

                refresh.textContent = "↻ Yangilash";

                refresh.disabled = false;

            }, 1000);

        }, 1000);

    });

}


// ==============================
// STAT CARD ANIMATION
// ==============================

const stats =
    document.querySelectorAll(".group-stat");

stats.forEach((card, index) => {

    card.style.opacity = "0";
    card.style.transform = "translateY(15px)";

    setTimeout(() => {

        card.style.transition =
            "all .4s ease";

        card.style.opacity = "1";
        card.style.transform =
            "translateY(0)";

    }, index * 120);

});


// ==============================
// GROUP CARD
// ==============================

const groupCard =
    document.querySelector(".group-card");

if (groupCard) {

    groupCard.addEventListener("click", () => {

        console.log(
            "101 Dasturlash guruhi tanlandi"
        );

    });

}
const menuItems = document.querySelectorAll(".menu-item");

// Menyu bosilganda
menuItems.forEach(item => {

    item.addEventListener("click", () => {

        // Eski active ni olib tashlash
        menuItems.forEach(menu => {
            menu.classList.remove("active");
        });

        // Bosilgan menyuga active berish
        item.classList.add("active");

        // Tanlangan menyu nomi
        const name = item.querySelector("p").textContent;

        console.log("Tanlangan bo‘lim:", name);

    });

});


// Pastdagi profilni bosish
const bottomUser = document.querySelector(".bottom-user");

bottomUser.addEventListener("click", () => {

    alert("Profil: Ibrohim Sultonov");

});


// Uch nuqta
const dots = document.querySelector(".dots");

dots.addEventListener("click", (event) => {

    event.stopPropagation();

    alert("Profil sozlamalari");

});