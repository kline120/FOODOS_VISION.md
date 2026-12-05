const dashboardBtn = document.getElementById("dashboardBtn");
const purchasesBtn = document.getElementById("purchasesBtn");

dashboardBtn.addEventListener("click", function() {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});

purchasesBtn.addEventListener("click", function() {
    document.getElementById("purchases-screen")
        .scrollIntoView({
            behavior: "smooth"
        });
});
