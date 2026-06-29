(() => {
  "use strict";

  // Fetch all the forms we want to apply custom Bootstrap validation styles to
  const forms = document.querySelectorAll(".needs-validation");

  // Loop over them and prevent submission
  Array.from(forms).forEach((form) => {
    form.addEventListener(
      "submit",
      (event) => {
        if (!form.checkValidity()) {
          event.preventDefault();
          event.stopPropagation();
        }

        form.classList.add("was-validated");
      },
      false,
    );
  });

  // Dark Mode Toggle Logic
  const themeToggleBtn = document.getElementById("theme-toggle");
  if (themeToggleBtn) {
    const icon = themeToggleBtn.querySelector("i");

    // Function to update icon based on current theme
    const updateIcon = (theme) => {
      if (theme === 'dark') {
        icon.classList.remove('fa-moon');
        icon.classList.add('fa-sun');
      } else {
        icon.classList.remove('fa-sun');
        icon.classList.add('fa-moon');
      }
    };

    // Initialize icon on page load
    const currentTheme = document.documentElement.getAttribute('data-bs-theme');
    updateIcon(currentTheme);

    themeToggleBtn.addEventListener("click", () => {
      let theme = document.documentElement.getAttribute("data-bs-theme");
      if (theme === "dark") {
        theme = "light";
      } else {
        theme = "dark";
      }

      document.documentElement.setAttribute("data-bs-theme", theme);
      localStorage.setItem("theme", theme);
      updateIcon(theme);
    });
  }
})();
