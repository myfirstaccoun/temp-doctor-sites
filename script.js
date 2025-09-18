const boxes = document.querySelectorAll(".photo");
const scrollBar = document.querySelector(".scroll-bar");

function showElement(element, top = 140, height = -50) {
    const windowHeight = window.innerHeight;
    const boxTop = element.getBoundingClientRect().top;
    if (boxTop + top < windowHeight + height) {
        element.classList.add("show");
    } else {
        element.classList.remove("show");
    }
}

function scrolling() {
    scrollBar.style.width = `${100 * Math.ceil(window.scrollY) / (document.body.offsetHeight - window.innerHeight)}%`
}

boxes.forEach(box => {
    showElement(box);
});


scrolling();
window.addEventListener("scroll", () => {
    boxes.forEach(box => {
        showElement(box);
    });

    scrolling();
});