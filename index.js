const sidebar = document.getElementById("sidebar")
const menubtn = document.getElementById("menubtn")
const Xsidebar = document.getElementById("close-sidebar")

menubtn.addEventListener("click", function() {
    sidebar.classList.add("active");
})

Xsidebar.addEventListener("click", function() {
    sidebar.classList.remove("active");
})