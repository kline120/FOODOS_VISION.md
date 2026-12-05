const purchasesBtn = document.getElementById("purchasesBtn");

purchasesBtn.addEventListener("click", function() {

    const purchasesScreen =
        document.getElementById("purchases-screen");

    purchasesScreen.style.display = "block";

    purchasesScreen.style.backgroundColor = "yellow";

    alert("Found purchases screen!");

});
