function nextPage() {
   return window.location.href = "babe.html";
}



  window.addEventListener("load", function () {
    setTimeout(() => {
      const preloader = document.getElementById("preloader");

      preloader.classList.add("fade-out");

      setTimeout(() => {
        preloader.style.display = "none";
        document.getElementById("mainContent").style.display = "block";
      }, 800); 
    }, 3000);
  });

