const dashboardBtn = document.getElementById("dashboardBtn");
const purchasesBtn = document.getElementById("purchasesBtn");

purchasesBtn.addEventListener("click", function() {
    alert("Switching to Purchases");
});

dashboardBtn.addEventListener("click", function() {
    alert("Switching to Dashboard");
});
