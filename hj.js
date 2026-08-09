function refreshAttendance() {

    const button = document.querySelector(".refresh-btn");

    button.innerHTML = "⟳ Yangilanmoqda...";

    button.disabled = true;

    setTimeout(() => {

        button.innerHTML = "↻ Yangilash";

        button.disabled = false;

        updateAttendance();

    }, 800);
}


function updateAttendance() {

    const present = 1;
    const late = 0;
    const excused = 0;
    const absent = 0;

    const total = present + late + excused + absent;

    const percent = total > 0
        ? Math.round((present / total) * 100)
        : 0;

    document.getElementById("attendancePercent").textContent =
        percent + "%";

    document.getElementById("progressBar").style.width =
        percent + "%";

    document.getElementById("presentCount").textContent =
        present;

    document.getElementById("lateCount").textContent =
        late;

    document.getElementById("excusedCount").textContent =
        excused;

    document.getElementById("absentCount").textContent =
        absent;
}


document.addEventListener("DOMContentLoaded", () => {
    updateAttendance();
});
const sidebar = document.querySelector(".sidebar");
const sidebarBtn = document.querySelector("#sidebarBtn");
const themeBtn = document.querySelector("#themeBtn");
const refreshBtn = document.querySelector("#refreshBtn");


// SIDEBARNI TELEFONDA OCHISH/YOPISH
sidebarBtn.addEventListener("click", () => {
    sidebar.classList.toggle("open");
});


// YANGILASH
refreshBtn.addEventListener("click", () => {

    refreshBtn.innerHTML = "⟳ Yangilanmoqda...";

    setTimeout(() => {
        refreshBtn.innerHTML = "↻ Yangilash";
    }, 800);
});


// THEME
themeBtn.addEventListener("click", () => {

    document.body.classList.toggle("light-mode");

    if (document.body.classList.contains("light-mode")) {
        themeBtn.innerHTML = "☾";
    } else {
        themeBtn.innerHTML = "☀";
    }
});


// MENU ACTIVE
const menuItems = document.querySelectorAll(".menu-item");

menuItems.forEach(item => {

    item.addEventListener("click", () => {

        menuItems.forEach(el => {
            el.classList.remove("active");
        });

        item.classList.add("active");

    });

});