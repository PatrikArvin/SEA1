var searchInput = document.getElementById("site-search");

searchInput.addEventListener("keypress", function(event) {
    if (event.key === "Enter") {
        search();
    }
});