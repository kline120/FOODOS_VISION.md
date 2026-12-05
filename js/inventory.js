const purchasesBtn = document.getElementById("purchasesBtn");

purchasesBtn.addEventListener("click", function() {

    document.getElementById("purchases-screen")
        .scrollIntoView({
            behavior: "smooth"
        });

});
