let bubbles = [];

function setup() {
    createCanvas (600, 400);
    //the 5 is how many circles will show up
    for (let i = 0; i < 5; i++) {
    bubbles.push(new Bubble());
    }
}

function draw() {
    background(255, 192, 203);
    for (let i = 0; i < bubbles.length; i++) {
    bubbles[i].move();
    bubbles[i].show();
    }
}

class Bubble {
    constructor() {
        this.x = random(width);
        this.y = random(height);
    }

move() {
    this.x += random(-5, 5);
    this.y += random(-5, 5);
    //keeps it on the canvas
    this.x = constrain(this.x, 0, width);
    this.y = constrain(this.y, 0, height);
    }

show() {
    stroke(0, 0, 128);
    strokeWeight(10);
    noFill();
    ellipse(this.x, this.y, 24, 24);
    }
}