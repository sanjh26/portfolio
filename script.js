const cursor = document.querySelector("#cursor");
const cursorBlur = document.querySelector("#cursor-blur");



document.addEventListener("mousemove", function (dets) {
    cursor.style.left = dets.x + "px";
    cursor.style.top = dets.y + "px";
    cursorBlur.style.left = dets.x - 60 + "px";
    cursorBlur.style.top = dets.y - 60 + "px";


})


gsap.to("#nav", {
    backgroundColor: "black",
    duration: 0.5,
    height: "100px",
    scrollTrigger: {
        trigger: "#nav",
        scroller: "body",
        start: "top -10%",
        // markers:true,
        end: "top -11%",
        scrub: 1
    }
})

gsap.to("#main", {
    backgroundColor: "#121212",
    scrollTrigger: {
        trigger: "#main",
        scroller: "body",
        start: "top -25%",
        // markers:true,
        end: "top -70%",
        scrub: 2
    }
})


const sliderAnim = gsap.to(".slider-in", {
    x: "-50%",
    duration: 5,
    ease: "linear",
    repeat: -1,
    scrollTrigger: {
        trigger: ".slider-in",
        scroller: "body",

    }
});

// pause on hover
const slider = document.querySelector(".slider");

slider.addEventListener("mouseenter", () => {
    sliderAnim.pause();
});

slider.addEventListener("mouseleave", () => {
    sliderAnim.resume();
});