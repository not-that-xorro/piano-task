document.querySelectorAll('.white').forEach(key => {
    key.addEventListener("click", function () {
        const note = key.dataset.note;
        const audio = new Audio(`sounds/${note}.mp3`);
        audio.play();
    });
});

document.querySelectorAll('.black').forEach(key => {
    key.addEventListener("click", function () {
        const note = key.dataset.note;
        const audio = new Audio(`sounds/${note}.mp3`);
        audio.play();
    });
});

const keyMap = {
    "q": "28",
    "w": "29",
    "e": "30",
    "r": "31",
    "t": "32",
    "y": "33",
    "u": "34",
    "i": "40",
    "o": "41",
    "p": "42",
    "a": "45",
    "s": "46",
    "d": "47",
    "f": "48",
    "g": "49",
    "h": "50",
    "j": "51",
    "k": "52",
    "l": "53",
    "z": "54",
    "x": "55",
    "c": "56",
    "v": "57",
    "b": "58",
    "n": "59",
    "m": "60"
};

document.addEventListener('keydown', function (dets) {
    const note = keyMap[dets.key.toLowerCase()];
    const audio = new Audio(`sounds/${note}.mp3`);
    audio.play();

    const keyElement = document.querySelector(`.key[data-note="${note}"]`);
    keyElement.classList.add("pressed");
    setTimeout(() => keyElement.classList.remove("pressed"), 150);
})