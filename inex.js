let menu = document.getElementById("menu");
let cont = document.getElementById("navbarmenu");
menu.addEventListener("click",function (e) {
    e.preventDefault();
    cont.classList.toggle("open");
})
// ferme le menu quand on clique sur un lien
cont.querySelectorAll("a").forEach(function (link) {
    link.addEventListener("click", function () {
        cont.classList.remove("open");
    });
});