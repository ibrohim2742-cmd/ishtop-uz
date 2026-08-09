const menuItems = document.querySelectorAll(".menu-item");
const profileButton = document.querySelector(".profile-btn");
const profile = document.querySelector(".profile");


// MENYU BOSILGANDA
menuItems.forEach(item => {

    item.addEventListener("click", function(e) {

        e.preventDefault();

        // Eski active ni olib tashlash
        menuItems.forEach(menu => {
            menu.classList.remove("active");
        });

        // Bosilgan menyuga active berish
        this.classList.add("active");

    });

});


// PROFIL TUGMASI
profileButton.addEventListener("click", () => {

    profile.classList.toggle("profile-open");

});


// PROFIL USTIGA BOSILGANDA
profile.addEventListener("click", () => {

    profile.classList.toggle("profile-open");

});


// HOVER EFFEKT
menuItems.forEach(item => {

    item.addEventListener("mouseenter", () => {
        item.style.transform = "translateX(3px)";
    });

    item.addEventListener("mouseleave", () => {
        item.style.transform = "translateX(0)";
    });

});
// ===============================
// ISHTOP DASHBOARD JS
// ===============================


// BUGUNGI VAQT
function updateTime() {

    const updateTime = document.getElementById("updateTime");

    if (!updateTime) return;

    const now = new Date();

    const months = [
        "Yan", "Fev", "Mar", "Apr",
        "May", "Iyun", "Iyul", "Avg",
        "Sen", "Okt", "Noy", "Dek"
    ];

    const day = String(now.getDate()).padStart(2, "0");
    const month = months[now.getMonth()];

    const hours = String(now.getHours()).padStart(2, "0");
    const minutes = String(now.getMinutes()).padStart(2, "0");

    updateTime.textContent =
        `${month} ${day} ${hours}:${minutes}`;

}


// BIRINCHI MARTA ISHLATISH
updateTime();


// ===============================
// YANGILASH TUGMASI
// ===============================

const refreshBtn = document.getElementById("refreshBtn");

if (refreshBtn) {

    refreshBtn.addEventListener("click", () => {

        refreshBtn.disabled = true;

        refreshBtn.innerHTML = `
            ⟳ &nbsp; Yangilanmoqda...
        `;

        setTimeout(() => {

            updateTime();

            refreshBtn.innerHTML = `
                ✓ &nbsp; Yangilandi
            `;

            setTimeout(() => {

                refreshBtn.innerHTML = `
                    ↻ &nbsp; Yangilash
                `;

                refreshBtn.disabled = false;

            }, 1000);

        }, 1000);

    });

}


// ===============================
// ARIZA BERISH
// ===============================

const applyButtons =
    document.querySelectorAll(".job-price button");

applyButtons.forEach(button => {

    button.addEventListener("click", () => {

        const jobCard = button.closest(".job-card");

        const jobName =
            jobCard.querySelector("h3").textContent;

        const company =
            jobCard.querySelector(".job-info p").textContent;


        const confirmed = confirm(
            `"${jobName}" lavozimiga ${company} kompaniyasiga ariza yuborilsinmi?`
        );


        if (confirmed) {

            button.textContent = "✓ Yuborildi";

            button.style.background = "#087c5a";
            button.style.color = "#fff";

            button.disabled = true;

            // Arizalar sonini oshirish
            updateApplicationCount();

            alert(
                `Arizangiz "${company}" kompaniyasiga yuborildi!`
            );

        }

    });

});


// ===============================
// ARIZALAR SONINI OSHIRISH
// ===============================

function updateApplicationCount() {

    const statCards =
        document.querySelectorAll(".stat-card");

    if (statCards.length < 2) return;

    const number =
        statCards[1].querySelector("strong");

    if (!number) return;

    let count =
        parseInt(number.textContent) || 0;

    number.textContent = count + 1;

}


// ===============================
// PROFILNI TO'LDIRISH
// ===============================

const profileBtn =
    document.querySelector(".profile-btn");

if (profileBtn) {

    profileBtn.addEventListener("click", () => {

        alert(
            "Profil sozlamalari ochiladi."
        );

    });

}


// ===============================
// BARCHASINI KO'RISH
// ===============================

const allButtons =
    document.querySelectorAll(".all-btn");

allButtons.forEach(button => {

    button.addEventListener("click", () => {

        alert(
            "Barcha ishlar va arizalar sahifasi ochiladi."
        );

    });

});


// ===============================
// JOB CARD HOVER
// ===============================

const jobCards =
    document.querySelectorAll(".job-card");

jobCards.forEach(card => {

    card.addEventListener("mouseenter", () => {

        card.style.transform =
            "translateX(3px)";

    });

    card.addEventListener("mouseleave", () => {

        card.style.transform =
            "translateX(0)";

    });

});


// ===============================
// HAR DAQIQA VAQTNI YANGILASH
// ===============================

setInterval(() => {

    updateTime();

}, 60000);
// ==============================
// ISHTOP PLATFORM JS
// ==============================


// ARIZA BERISH
const applyButtons = document.querySelectorAll(".salary button");

applyButtons.forEach((button) => {

    button.addEventListener("click", () => {

        if (button.classList.contains("sent")) {
            return;
        }

        button.textContent = "✓ Yuborildi";
        button.classList.add("sent");

        const oldColor = button.style.background;

        button.style.background = "#087c5a";
        button.style.color = "#fff";

        // Statistikadagi arizalar sonini oshirish
        const stats = document.querySelectorAll(".stat-card");

        if (stats.length > 1) {

            const number = stats[1].querySelector("h2");

            if (number) {
                let count = parseInt(number.textContent);
                number.textContent = count + 1;
            }
        }

    });

});


// ==============================
// YANGILASH
// ==============================

const refreshButton = document.querySelector(".update button");

if (refreshButton) {

    refreshButton.addEventListener("click", () => {

        refreshButton.textContent = "⟳ Yangilanmoqda...";

        refreshButton.disabled = true;

        setTimeout(() => {

            refreshButton.textContent = "✓ Yangilandi";

            setTimeout(() => {

                refreshButton.textContent = "↻ Yangilash";
                refreshButton.disabled = false;

            }, 1000);

        }, 1000);

    });

}


// ==============================
// MENU
// ==============================

const menuItems = document.querySelectorAll(".menu");

menuItems.forEach((item) => {

    item.addEventListener("click", () => {

        menuItems.forEach((menu) => {
            menu.classList.remove("active");
        });

        item.classList.add("active");

    });

});


// ==============================
// SAQLANGAN ISHLAR
// ==============================

const jobs = document.querySelectorAll(".job");

jobs.forEach((job) => {

    job.addEventListener("dblclick", () => {

        job.classList.toggle("saved");

        if (job.classList.contains("saved")) {

            alert("Ish saqlangan ❤️");

        } else {

            alert("Ish saqlanganlardan olib tashlandi");

        }

    });

});


// ==============================
// PROFILNI TAHRIRLASH
// ==============================

const editProfile =
    document.querySelector(".edit");

if (editProfile) {

    editProfile.addEventListener("click", () => {

        alert(
            "Profilni tahrirlash oynasi tez orada ochiladi."
        );

    });

}


// ==============================
// BARCHASI
// ==============================

const allLinks =
    document.querySelectorAll(".box-title a");

allLinks.forEach((link) => {

    link.addEventListener("click", (event) => {

        event.preventDefault();

        alert(
            "Barcha ma'lumotlarni ko'rish sahifasi."
        );

    });

});


// ==============================
// STAT CARD ANIMATION
// ==============================

const statCards =
    document.querySelectorAll(".stat-card");

statCards.forEach((card) => {

    card.addEventListener("mouseenter", () => {

        card.style.transform = "translateY(-4px)";
        card.style.transition = "0.2s";

    });

    card.addEventListener("mouseleave", () => {

        card.style.transform = "translateY(0)";

    });

});


// ==============================
// SKILL BAR ANIMATION
// ==============================

const skillBars =
    document.querySelectorAll(".skill i");

skillBars.forEach((bar) => {

    const width = bar.style.width;

    bar.style.width = "0";

    setTimeout(() => {

        bar.style.transition = "width 1s ease";

        bar.style.width = width;

    }, 300);

});


// ==============================
// PROFIL PROGRESS
// ==============================

const profileProgress =
    document.querySelector(".progress i");

if (profileProgress) {

    const width = profileProgress.style.width;

    profileProgress.style.width = "0";

    setTimeout(() => {

        profileProgress.style.transition =
            "width 1s ease";

        profileProgress.style.width = width;

    }, 300);

}


// ==============================
// RATING PROGRESS
// ==============================

const ratingProgress =
    document.querySelector(".rating-bar i");

if (ratingProgress) {

    const width = ratingProgress.style.width;

    ratingProgress.style.width = "0";

    setTimeout(() => {

        ratingProgress.style.transition =
            "width 1s ease";

        ratingProgress.style.width = width;

    }, 500);

}


// ==============================
// RANKING
// ==============================

const ranks =
    document.querySelectorAll(".rank");

ranks.forEach((rank) => {

    rank.addEventListener("click", () => {

        ranks.forEach((item) => {
            item.classList.remove("selected");
        });

        rank.classList.add("selected");

    });

});


// ==============================
// SAHIFA YUKLANGANDA
// ==============================

window.addEventListener("load", () => {

    document.querySelectorAll(".stat-card")
        .forEach((card, index) => {

            card.style.opacity = "0";
            card.style.transform = "translateY(15px)";

            setTimeout(() => {

                card.style.transition =
                    "opacity .4s ease, transform .4s ease";

                card.style.opacity = "1";
                card.style.transform = "translateY(0)";

            }, index * 100);

        });

});
// ==============================
// USER PROFILE MENU
// ==============================

const userButton =
    document.getElementById("userButton");

const userMenu =
    document.getElementById("userMenu");

const userArrow =
    document.querySelector(".user-arrow");


if (userButton && userMenu) {

    userButton.addEventListener("click", (event) => {

        event.stopPropagation();

        userMenu.classList.toggle("show");

        if (userMenu.classList.contains("show")) {

            userArrow.textContent = "⌄";

        } else {

            userArrow.textContent = "⌃";

        }

    });


    // Menyudan tashqariga bosilganda yopiladi

    document.addEventListener("click", (event) => {

        if (!userMenu.contains(event.target) &&
            !userButton.contains(event.target)) {

            userMenu.classList.remove("show");

            userArrow.textContent = "⌃";

        }

    });


    // Profil

    const profile =
        userMenu.querySelector(".user-menu-item");

    profile.addEventListener("click", () => {

        alert("Profil sahifasi ochiladi.");

    });


    // O'quvchi

    const student =
        userMenu.querySelectorAll(".user-menu-item")[1];

    student.addEventListener("click", () => {

        alert("O‘quvchi profili.");

    });


    // Chiqish

    const logout =
        userMenu.querySelector(".logout");

    logout.addEventListener("click", () => {

        const result =
            confirm("Tizimdan chiqishni xohlaysizmi?");

        if (result) {

            alert("Tizimdan chiqildi.");

            userMenu.classList.remove("show");

        }

    });

}