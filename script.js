let split = SplitText.create(".text", {
    type: "words, chars, lines",
    wordsClass: "word++",
    // charsClass: "char++",
    // linesClass: "line++",   
    propIndex: true
});
console.log(split);
gsap.from(split.chars, {
    // y: 100,
    yPercent: "random([-100, 100])",
    rotation: "random([-30, 30])",
    // opacity: 0,
    // stagger: 0.1,
    stagger: {
        amount: 2,
        from: "random",
        // repeat: -1,
        yoyo: true
    },
    // duration: 1,
    autoAlpha: 0,
})