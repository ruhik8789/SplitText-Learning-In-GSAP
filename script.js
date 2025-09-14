document.fonts.ready.then(() => {
    SplitText.create(".text", {
        type: "words, chars, lines",
        wordsClass: "word++",
        // charsClass: "char++",
        // linesClass: "line++",   
        // propIndex: true,
        onSplit: (self) => {
            gsap.from(self.chars, {
                // y: 100,
                yPercent: "random([-100, 100])",
                rotation: "random(-30, 30)",
                // opacity: 0,
                // stagger: 0.1,
                repeat: -1,
                yoyo: true,
                stagger: {
                    amount: 2,
                    from: "random",
                },
                // duration: 1,
                autoAlpha: 0,
            })
        }
    });
})