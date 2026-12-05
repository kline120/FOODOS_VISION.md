const dashboardBtn = document.getElementById("dashboardBtn");
const purchasesBtn = document.getElementById("purchasesBtn");

const dashboardScreen = document.getElementById("dashboard-screen");
const purchasesScreen = document.getElementById("purchases-screen");

purchasesBtn.addEventListener("click", function() {

    dashboardScreen.style.display = "none";
    purchasesScreen.style.display = "block";

    alert("Showing Purchases");

});

dashboardBtn.addEventListener("click", function() {

    purchasesScreen.style.display = "none";
    dashboardScreen.style.display = "block";

    alert("Showing Dashboard");

});
