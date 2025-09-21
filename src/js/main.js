document.addEventListener("DOMContentLoaded", () => {
  const hamburger = document.getElementById("hamburger");
  const mobileMenu = document.getElementById("mobileMenu");

  hamburger.addEventListener("click", () => {
    mobileMenu.classList.toggle("hidden");
  });
});








// document.addEventListener("DOMContentLoaded", () => {
//   const hamburger = document.getElementById("hamburger");
//   const mobileMenu = document.getElementById("mobileMenu");

//   function toggleMenu() {
//     mobileMenu.classList.toggle("hidden");
//   }

//   // Run only if offline
//   function handleConnection() {
//     if (!navigator.onLine) {
//       // Enable hamburger when offline
//       hamburger.addEventListener("click", toggleMenu);
//       hamburger.disabled = false;
//     } else {
//       // Disable hamburger when online
//       mobileMenu.classList.add("hidden"); // always hide menu when online
//       hamburger.removeEventListener("click", toggleMenu);
//       hamburger.disabled = true;
//     }
//   }

//   // Initial check
//   handleConnection();

//   // Listen for network changes
//   window.addEventListener("online", handleConnection);
//   window.addEventListener("offline", handleConnection);
// });
