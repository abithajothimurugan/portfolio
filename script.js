
document.getElementById("contactForm").addEventListener("submit", function (e) {
    e.preventDefault();
    alert("Thank you! Your message has been sent.");
});
function toggleMenu() {
    document.getElementById("nav-menu").classList.toggle("active");
}
