
document.addEventListener("DOMContentLoaded", function () {

    const pages = document.querySelector(".horizontal-pages");
    const sections = document.querySelectorAll(".page-section");
    const navLinks = document.querySelectorAll(".navbar .nav-link");

    let isScrolling = false;

    // Set first page active
    sections[0].classList.add("active-page");

    // Mouse wheel: vertical scroll becomes horizontal
    pages.addEventListener("wheel", function (event) {

        if (Math.abs(event.deltaY) <= Math.abs(event.deltaX)) {
            return;
        }

        const currentPage = document.querySelector(".page-section.active-page");

        if (!currentPage) return;

        const canScrollDown =
            currentPage.scrollTop + currentPage.clientHeight <
            currentPage.scrollHeight - 2;

        const canScrollUp = currentPage.scrollTop > 2;

        // Allow vertical scrolling inside a long page
        if (
            (event.deltaY > 0 && canScrollDown) ||
            (event.deltaY < 0 && canScrollUp)
        ) {
            return;
        }

        event.preventDefault();

        if (isScrolling) return;

        isScrolling = true;

        pages.scrollBy({
            left: event.deltaY > 0
                ? pages.clientWidth
                : -pages.clientWidth,
            behavior: "smooth"
        });

        setTimeout(function () {
            isScrolling = false;
        }, 850);

    }, { passive: false });


    // Detect current page
    const observer = new IntersectionObserver(function (entries) {

        entries.forEach(function (entry) {

            if (entry.isIntersecting) {

                sections.forEach(function (section) {
                    section.classList.remove("active-page");
                });

                entry.target.classList.add("active-page");

                navLinks.forEach(function (link) {

                    link.classList.remove("active");

                    if (
                        link.getAttribute("href") ===
                        "#" + entry.target.id
                    ) {
                        link.classList.add("active");
                    }

                });

                history.replaceState(
                    null,
                    "",
                    "#" + entry.target.id
                );
            }

        });

    }, {
        root: pages,
        threshold: 0.6
    });

    sections.forEach(function (section) {
        observer.observe(section);
    });


    // Navbar navigation
    navLinks.forEach(function (link) {

        link.addEventListener("click", function (event) {

            const sectionId = this.getAttribute("href").substring(1);
            const target = document.getElementById(sectionId);

            if (target) {

                event.preventDefault();

                target.scrollIntoView({
                    behavior: "smooth",
                    block: "nearest",
                    inline: "start"
                });

            }

        });

    });

});
