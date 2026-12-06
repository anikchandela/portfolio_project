
function toggleMenu() {
    document.getElementById("navbar").classList.toggle("show");
}


document.getElementById("year").textContent = new Date().getFullYear();

/* Close Mobile Menu After Clicking a Link */

document.querySelectorAll("#navbar a").forEach(function(link) {
    link.addEventListener("click", function() {
        document.getElementById("navbar").classList.remove("show");
    });
});
