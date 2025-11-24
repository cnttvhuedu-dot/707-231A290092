console.log("Website Loaded - MSSV: 707-MSSV");

// Hàm tiện ích: Active menu hiện tại (Option)
document.addEventListener("DOMContentLoaded", function() {
    const currentPath = window.location.pathname.split("/").pop();
    const navLinks = document.querySelectorAll("nav a");
    
    navLinks.forEach(link => {
        if (link.getAttribute("href") === currentPath) {
            link.style.borderBottom = "2px solid #3498db";
        }
    });
});