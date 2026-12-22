
const darkButton = document.querySelector(".dark");

darkButton.addEventListener("click", function () {
    document.body.classList.toggle("light-mode");
});

function sendEmail() {
    window.location.href = "mailto:manishkumarjha2608@gmail.com";
}