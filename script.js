
document.addEventListener("DOMContentLoaded", () => {

    // =====================================
    // 1. DARK / LIGHT THEME
    // =====================================

    const themeToggle = document.getElementById("themeToggle");
    const themeIcon = document.getElementById("themeIcon");
    const html = document.documentElement;

    // Load saved theme
    const savedTheme = localStorage.getItem("portfolio-theme");

    const preferredTheme = window.matchMedia(
        "(prefers-color-scheme: light)"
    ).matches ? "light" : "dark";

    const initialTheme = savedTheme || preferredTheme;

    function setTheme(theme) {

        html.setAttribute("data-theme", theme);

        localStorage.setItem("portfolio-theme", theme);

        if (themeIcon) {
            if (theme === "dark") {
                themeIcon.className = "fa-solid fa-sun";
                themeToggle.setAttribute("aria-label", "Switch to light theme");
                themeToggle.setAttribute("title", "Switch to light theme");
            } else {
                themeIcon.className = "fa-solid fa-moon";
                themeToggle.setAttribute("aria-label", "Switch to dark theme");
                themeToggle.setAttribute("title", "Switch to dark theme");
            }
        }
    }

    // Apply initial theme
    setTheme(initialTheme);

    // Toggle theme
    if (themeToggle) {
        themeToggle.addEventListener("click", () => {

            const currentTheme = html.getAttribute("data-theme");

            const newTheme = currentTheme === "dark"
                ? "light"
                : "dark";

            setTheme(newTheme);

        });
    }


    // =====================================
    // 2. NAVBAR SCROLL EFFECT
    // =====================================

    const navbar = document.getElementById("mainNav");

    if (navbar) {
        window.addEventListener("scroll", () => {

            navbar.classList.toggle(
                "scrolled",
                window.scrollY > 60
            );

        }, { passive: true });
    }


    // =====================================
    // 3. SMOOTH SCROLLING
    // =====================================

    document.querySelectorAll('a[href^="#"]').forEach(anchor => {

        anchor.addEventListener("click", function (event) {

            const targetId = this.getAttribute("href");

            if (targetId && targetId !== "#") {

                const target = document.querySelector(targetId);

                if (target) {

                    event.preventDefault();

                    target.scrollIntoView({
                        behavior: "smooth",
                        block: "start"
                    });

                }
            }

        });

    });


    // =====================================
    // 4. MOBILE NAVBAR AUTO CLOSE
    // =====================================

    const navCollapse = document.getElementById("navbarMenu");

    const navItems = document.querySelectorAll(
        ".navbar-nav .nav-link"
    );

    navItems.forEach(item => {

        item.addEventListener("click", () => {

            if (
                navCollapse &&
                navCollapse.classList.contains("show") &&
                window.bootstrap
            ) {

                bootstrap.Collapse
                    .getOrCreateInstance(navCollapse)
                    .hide();

            }

        });

    });


    // =====================================
    // 5. ACTIVE NAVIGATION LINK
    // =====================================

    const sections = document.querySelectorAll("section[id]");

    const navLinks = document.querySelectorAll(".nav-link");

    function updateActiveLink() {

        let currentSection = "";

        sections.forEach(section => {

            const sectionTop = section.offsetTop - 150;

            if (window.scrollY >= sectionTop) {
                currentSection = section.id;
            }

        });

        navLinks.forEach(link => {

            const isActive =
                link.getAttribute("href") === "#" + currentSection;

            link.classList.toggle("active", isActive);

        });

    }

    window.addEventListener(
        "scroll",
        updateActiveLink,
        { passive: true }
    );

    updateActiveLink();


    // =====================================
    // 6. BACK TO TOP BUTTON
    // =====================================

    const backToTop = document.getElementById("backToTop");

    if (backToTop) {

        window.addEventListener("scroll", () => {

            backToTop.classList.toggle(
                "show",
                window.scrollY > 400
            );

        }, { passive: true });

        backToTop.addEventListener("click", () => {

            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });

        });

    }


    // =====================================
    // 7. IMAGE LAZY LOADING
    // =====================================

    document.querySelectorAll("img").forEach(img => {

        img.setAttribute("loading", "lazy");

    });


    // =====================================
    // 8. CONSOLE MESSAGE
    // =====================================

    console.log("Sai Dhanush Portfolio Loaded Successfully!");

});
