"use strict";

window.addEventListener("load", function () {
    const preloader = document.getElementById("preloader");
    if (!preloader) return;

    window.scrollTo({
        top: 0,
        behavior: "auto",
    });

    document.documentElement.style.overflow = "hidden";

    setTimeout(function () {
        preloader.classList.add("hidden");
        document.documentElement.style.overflow = "";
        fixedMenu();
        animLogo();
        setSizeImges();
        toUpButton();
        getHoverMouse("#logo__SVG");
        bannerSize();
        accardionStyling();
        cardStyle();
        tableCellStyle();
        setSantaProp();
    }, 700);
});

function setSizeImges() {
    const elements = [...document.querySelectorAll(".imgSize")];
    if (!elements.length) return;
    const selectors = ['.owl-stage-outer', '.owl-stage .item', '.active', '.owl-stage'];
    const originalHeight = elements[0].getBoundingClientRect().height;

    selectors.forEach(selector => {
        const elements = document.querySelectorAll(`#main_slider_style ${selector}`);
        elements.forEach((el) => el.style.maxHeight = `${originalHeight}px`);
    });

    const resetSize = () => {
        elements.forEach((el) => el.style.width = `${document.documentElement.clientWidth}px`)
    };

    resetSize();
    window.addEventListener('resize', resetSize);
}

function setSantaProp() {
    const [santa, messageSanta, clButton, yearElement] = [
        ".santa", ".messageSanta", "#santa-close-button", ".messageSanta_text-date"
    ].map(sel => document.querySelector(sel));

    if (!santa) return;
    const newSelectors = ["newSanta", "isMessageSanta"];
    let isActive = true;

    yearElement.textContent = new Date().getFullYear() + 1;

    const clickAction = (bool = true) => {
        isActive = bool;
        santa.classList.toggle(newSelectors[0], !bool);
        messageSanta.classList.toggle(newSelectors[1], !bool);
    };

    santa.addEventListener('click', () => clickAction(!isActive));
    clButton.addEventListener('click', () => clickAction(true));
}


function animLogo() {
    const text = "transform";
    const options = ["translate(-320, -40)", "translate(-600, -340)", "translate(-280, -385)"];
    const actionBlock = document.getElementById("animatedBall");
    const paths = [...actionBlock.querySelectorAll("animateMotion")];
    const electrons = [...actionBlock.querySelectorAll(".transf")];

    actionBlock.addEventListener("mouseenter", function () {
        electrons.forEach((el, index) => el.setAttribute(text, options[index]));
        paths.forEach((el) => el.beginElement());
    });

    actionBlock.addEventListener("mouseleave", function () {
        setTimeout(() => {
            paths.forEach((el) => el.endElement());
        }, 300);
    });
}



function cardStyle() {
    const nameClass = ["filter-cards", ":scope > a"];
    const links = [...document.querySelectorAll("#g-4 .col")];
    if (links.length === 0) return;

    const addRemStyle = (arr, bool) => {
        arr.forEach((col) => {
            const directChildLinks = col.querySelectorAll(nameClass[1]);
            directChildLinks.forEach((a) =>
                !!bool
                    ? a.classList.add(nameClass[0])
                    : a.classList.remove(nameClass[0])
            );
        });
    };

    links.forEach((link) => {
        link.addEventListener("mouseover", (event) =>
            addRemStyle(
                [...[...links].filter((link) => link.id !== event.currentTarget.id)],
                true
            )
        );
        link.addEventListener("mouseout", () => addRemStyle([...links], false));
    });
}


function accardionStyling() {
    const styles = ["filter: grayscale(0)", "filter: grayscale(1)"];
    const button = [...document.querySelectorAll("#accordionExample button")];
    if (button.length === 0) return;
    const setStyle = (el) => (el.querySelector("img").style.cssText = styles[1]);

    [button[1], button[2]].forEach((element) => setStyle(element));

    const handleClick = (el) => {
        button.forEach((element) => setStyle(element));
        el.querySelector("img").style.cssText = styles[0];
    };

    button.forEach((element) =>
        element.addEventListener("click", () => handleClick(element))
    );
}

function fixedMenu() {
    const mainMenu = document.querySelector("#main_menu");
    if (!mainMenu) return;

    const ofset = (menuTop) => {
        window.pageYOffset > menuTop
            ? mainMenu.classList.add("fixed")
            : mainMenu.classList.remove("fixed");
    };

    mainMenu.classList.add("menu");
    const menuTop = mainMenu.offsetTop;
    ofset(menuTop);

    window.addEventListener("scroll", () => {
        ofset(menuTop);
    });
}

function toUpButton() {
    const toTopBtn = document.getElementById("scroll_up_button");

    window.onscroll = () => {
        document.body.scrollTop > 200 || document.documentElement.scrollTop > 200
            ? (toTopBtn.style.display = "block")
            : (toTopBtn.style.display = "none");
    };

    toTopBtn.onclick = () => {
        window.scrollTo({
            top: 0,
            behavior: "smooth",
        });
    };
}

function getHoverMouse(elem) {
    if (!elem) return;

    const element = document.querySelector(elem);

    element.addEventListener("mouseover", () => {
        return openBlock(true);
    });
    element.addEventListener("mouseout", () => {
        return openBlock(false);
    });
}

function openBlock(bool) {
    const elent = document.querySelector("#run_stroce");
    if (!elent) return;
    bool ? (elent.style.display = "block") : (elent.style.display = "none");
}

function bannerSize() {
    let resizeTimeout;
    let pendingResize = false;
    let isScrolling = false;
    let scrollTimeout;

    const isIOS =
        /iPad|iPhone|iPod/.test(navigator.userAgent) && !window.MSStream;

    function handleScroll() {
        isScrolling = true;
        clearTimeout(scrollTimeout);
        scrollTimeout = setTimeout(() => {
            isScrolling = false;
        }, 200);
    }

    if (isIOS) {
        window.addEventListener("scroll", handleScroll, { passive: true });
    }

    function debounceResize() {
        clearTimeout(resizeTimeout);
        resizeTimeout = setTimeout(scheduleResize, 300);
    }

    function scheduleResize() {
        if (isIOS && isScrolling) {
            setTimeout(scheduleResize, 100);
            return;
        }

        if (!pendingResize) {
            pendingResize = true;
            requestAnimationFrame(performResize);
        }
    }

    function performResize() {
        resizeAllGridItems();
        pendingResize = false;
    }

    function resizeGridItem(item) {
        const grid = document.querySelector(".grid");
        if (!grid) return;

        const rowHeight = parseInt(
            getComputedStyle(grid).getPropertyValue("grid-auto-rows")
        );
        const rowGap =
            parseInt(getComputedStyle(grid).getPropertyValue("grid-row-gap")) || 0;

        const img = item.querySelector("img");
        if (!img) return;

        const currentRowSpan = item.dataset.currentRowSpan || 0;
        const contentHeight = img.getBoundingClientRect().height;
        const rowSpan = Math.ceil((contentHeight + rowGap) / (rowHeight + rowGap));

        if (currentRowSpan !== rowSpan.toString()) {
            item.dataset.currentRowSpan = rowSpan;
            item.style.gridRowEnd = "span " + rowSpan;
        }
    }

    function resizeAllGridItems() {
        const allItems = document.querySelectorAll(".grid__item");

        requestAnimationFrame(() => {
            allItems.forEach((item) => {
                if (!item.dataset.initialized) {
                    item.style.gridRowEnd = "auto";
                    item.dataset.initialized = "true";
                }
            });

            requestAnimationFrame(() => {
                allItems.forEach(resizeGridItem);
            });
        });
    }

    function checkAllImagesLoaded() {
        const images = document.querySelectorAll(".grid__item img");
        let loadedCount = 0;

        if (images.length === 0) {
            setTimeout(scheduleResize, 100);
            return;
        }

        images.forEach((img) => {
            if (img.complete) {
                loadedCount++;
                if (loadedCount === images.length) setTimeout(scheduleResize, 150);
            } else {
                const onLoad = () => {
                    loadedCount++;
                    if (loadedCount === images.length) {
                        setTimeout(scheduleResize, 150);
                    }

                    img.removeEventListener("load", onLoad);
                    img.removeEventListener("error", onLoad);
                };

                img.addEventListener("load", onLoad, { once: true });
                img.addEventListener("error", onLoad, { once: true });
            }
        });
    }

    setTimeout(() => {
        checkAllImagesLoaded();
    }, 100);

    window.addEventListener("resize", debounceResize);

    const observer = new MutationObserver((mutations) => {
        if (isIOS && isScrolling) return;

        let needsResize = false;
        mutations.forEach((mutation) => {
            if (mutation.addedNodes.length > 0) needsResize = true;
        });

        if (needsResize) setTimeout(scheduleResize, 200);
    });

    const grid = document.querySelector(".grid");
    if (grid) {
        observer.observe(grid, {
            childList: true,
            subtree: true,
        });
    }

    return function cleanup() {
        window.removeEventListener("resize", debounceResize);
        if (isIOS) window.removeEventListener("scroll", handleScroll);
        if (grid) observer.disconnect();
    };
}

function tableCellStyle() {
    const tables = [...document.querySelectorAll(".entry tbody")];
    if (!tables) return;

    const setStyle = (cellInd, color, index) => {
        const cales = [...tables.find((_, i) => index === i).querySelectorAll("td")];
        [...cales.filter((ei) => ei.cellIndex === cellInd)].forEach((el) => el.style.backgroundColor = color);
    };

    const actionControl = (event, color, index) => {
        const cell = event.target.closest('td, th');
        if (cell) setStyle(cell.cellIndex, color, index);
    };


    tables.forEach((table, index) => {
        table.addEventListener('mouseover', (event) => actionControl(event, "#e4ffefff", index));
        table.addEventListener('mouseout', (event) => actionControl(event, "", index));
    });
}


