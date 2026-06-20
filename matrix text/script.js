const para = document.querySelector("p");
const characters = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";
const text = para.innerText;

let iteration = 0;
let rand = null;

function randomText() {
    const str = text.split('').map((char, index) => {
        if (index < iteration) {
            return char;
        }
        return characters[Math.floor(Math.random() * characters.length)];
    }).join("");

    para.innerText = str;

    iteration += 0.45;

    if (iteration >= text.length) {
        clearInterval(rand);
        console.log(iteration, text.length);
        iteration = 0;
    }

}

para.addEventListener("mouseenter", () => {


    if (iteration == 0) {
        
        rand = setInterval(randomText, 30);
    }
});