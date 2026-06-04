let cvs = document.querySelector("#flappybird");
let ctx = cvs.getContext("2d");

let bird = document.createElement("img");
bird.src = "images/bird.png";

let mode = 0;

let bird_up = document.createElement("img");
bird_up.src = "images/bird_up.png";

let bird_down = document.createElement("img");
bird_down.src = "images/bird_down.png";

let bg = document.createElement("img");
bg.src = "images/bg.png";

let pipeup = document.createElement("img");
pipeup.src = "images/pipeUp.png";

let pipedown = document.createElement("img");
pipedown.src = "images/pipeBottom.png";

let ground = document.createElement("img");
ground.src = "images/fg.png";

const rainbowColors = [
    "#ff0000", // красный
    "#ff8800", // оранжевый
    "#ffff00", // жёлтый
    "#00ff00", // зелёный
    "#00aaff", // голубой
    "#0000ff"  // синий
];


let images = [bird, bg, pipeup, pipedown, ground];
let loaded = 0;
let score = 0;

let xpos = 50;
let ypos = 250;

let xpos_of_pipeup = [300, 450];
let ypos_of_pipeup = [-50, -70];

let xpos_of_pipedown = [300, 450];
let ypos_of_pipedown = [350, 350];

let xpos_of_ground = 0;
let ypos_of_ground = cvs.height - ground.height;

let gravity = 0.05;
let jumping = -2;
let down = 0;


function drawRainbow() {
    const stripeHeight = bird.height / rainbowColors.length;

    for (let i = 0; i < rainbowColors.length; i++) {
        ctx.fillStyle = rainbowColors[i];

        ctx.fillRect(
            xpos - 188, // длина радуги
            ypos + i * stripeHeight,
            200,
            stripeHeight
        );
    }
}




function draw() {
    ctx.drawImage(bg, 0, 0);

    ctx.drawImage(ground, xpos_of_ground, ypos_of_ground);

    let angle = down * 5 * Math.PI / 180;
    angle = Math.max(Math.min(angle, Math.PI / 2), -Math.PI / 4);

    ctx.save();
    ctx.translate(xpos + bird.width / 2, ypos + bird.height / 2);
    ctx.rotate(angle);
    ctx.drawImage(bird, -bird.width / 2, -bird.height / 2);
    ctx.restore();

    ctx.fillStyle = "black";
    ctx.font = "20px Arial";

    xpos_of_pipeup.forEach((element, index) => {
        ctx.drawImage(pipeup, xpos_of_pipeup[index], ypos_of_pipeup[index]);
        ctx.drawImage(pipedown, xpos_of_pipedown[index], ypos_of_pipedown[index]);

        xpos_of_pipeup[index] -= 2;
        xpos_of_pipedown[index] -= 2;

        if (xpos_of_pipeup[index] < -50 && xpos_of_pipedown[index] < -50) {
            xpos_of_pipeup[index] = 300;
            xpos_of_pipedown[index] = 300;

            let pad = Math.random() * 100;

            ypos_of_pipeup[index] = 0 - pad;
            ypos_of_pipedown[index] = 350 - pad;
        }
    });

    xpos_of_pipeup.forEach((element, index) => {
        if (
            xpos + bird.width > xpos_of_pipeup[index] &&
            xpos < xpos_of_pipeup[index] + pipeup.width &&
            (
                ypos < ypos_of_pipeup[index] + pipeup.height ||
                ypos + bird.height > ypos_of_pipedown[index]
            ) ||
            ypos + bird.height >= cvs.height - ground.height
        ) {
            xpos = 50;
            ypos = 250;
            gravity = 0.05;
            jumping = -2;
            down = 0;

            xpos_of_pipeup = [cvs.width, cvs.width + 150];
            ypos_of_pipeup = [-50, -70];
            xpos_of_pipedown = [cvs.width, cvs.width + 150];
            ypos_of_pipedown = [350, 350];

            score = 0;
        }
    });

    ctx.drawImage(ground, xpos_of_ground, ypos_of_ground);

    down += gravity;
    ypos += down;

    if (ypos >= cvs.height - ground.height) {
        ctx.fillStyle = "black";
        ctx.font = "30px Arial";
        ctx.fillText("game over", cvs.height / 6, cvs.width / 2);
    }

    xpos_of_pipeup.forEach((element, index) => {
        if (xpos_of_pipeup[index] <= xpos && xpos_of_pipeup[index] >= xpos) {
            score++;
        }
    });

    ctx.fillText("score: " + score, 10, cvs.height - 20);
    if (bird.src.endsWith("images/nincat.png")) {
        drawRainbow();
    }
    if (mode == 1) {
        requestAnimationFrame(draw);
    }
}

window.addEventListener("keydown", function (event) {
    if (event.key == " " && ypos < cvs.height - ground.height - bird.height) {
        event.preventDefault();
        down = jumping;
    }
});

images.forEach(img => {
    img.onload = () => {
        loaded++;
        if (loaded === images.length) draw();
    };
});

btnstart = document.querySelector(".start-btn");

btnstart.addEventListener("click", () => {
    if (mode == 0) {
        mode = 1;
        draw();
    } else {
        mode = 0;
    }
});

let skinButtons = document.querySelectorAll(".skin-btn");

skinButtons.forEach(button => {
    button.addEventListener("click", () => {
        const skin = button.getAttribute("data-skin");
        if (skin === "default") {
            bird.src = "images/bird.png";
            bird.width = 44;
            bird.height = 38;
        }
        else if (skin === "nincat") {

            bird.src = "images/nincat.png";
            bird.width = 47; 
            bird.height = 25;
        }
    });
});