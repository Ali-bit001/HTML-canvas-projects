/** @type {HTMLCanvasElement} */
let canvas = document.getElementById("canvas1");
/** @type {CanvasRenderingContext2D} */
let ctx = canvas.getContext("2d");

const dt = 1;
const numberOfStars = 1000;
const stars = [];
window.addEventListener("resize",()=>{
    canvas.height = window.innerHeight;
    canvas.width = window.innerWidth;
});
function getRandomPointInCircle(rx,ry,r){
    let x = rx + r * Math.random() * Math.cos(Math.random() * Math.PI * 2);
    let y = ry + r * Math.random() * Math.sin(Math.random() * Math.PI * 2);
    return [x,y];
}
function getRandomPointInCanvas(){
    return [Math.random() * canvas.width,Math.random() * canvas.height];

}
class star{
    constructor(){
        let spawnPoint = getRandomPointInCanvas();
        this.x = spawnPoint[0];
        this.y = spawnPoint[1];
        if(this.x >= canvas.width/2)
            this.speedX = Math.random() * 1.5 + 0.1;
        else   
            this.speedX = -(Math.random() * 1.5 + 0.1);
        if(this.y >= canvas.height/2)
            this.speedY = Math.random() * 1.5 + 0.1;
        else
            this.speedY = -(Math.random() * 1.5 + 0.1);
        this.size = Math.random();
        this.color = "hsl(58, 36%, 84%)";
    }
    update(){
        this.x += this.speedX * dt * this.size;
        this.y += this.speedY * dt * this.size;
        this.size += 0.15;
    }
    draw(){
        ctx.fillStyle = this.color;
        ctx.beginPath();
        ctx.arc(this.x,this.y,this.size,0,Math.PI * 2);
        ctx.fill();
    }
};

function init(){
    for(let i = 0;i < numberOfStars;++i){
        stars.push(new star());
    }
}
function keepStarsConstant(){
    while(stars.length < numberOfStars){
        stars.push(new star());
    }
}
function animate(){
    ctx.fillStyle = "rgba(0,0,0,0.2)";
    ctx.fillRect(0,0,canvas.width,canvas.height);
    for(let s of stars){
        s.update();
        s.draw();
    }
    for(let i = 0;i < stars.length;++i){
        if(stars[i].x - stars[i].size <= 0.1 || stars[i].x + stars[i].size >= canvas.width || stars[i].y - stars[i].size <= 0.1 || stars[i].y + stars[i].size >= canvas.height){
            stars.splice(i,1);
            --i;
        }
    }
    keepStarsConstant();
    requestAnimationFrame(animate);
}
init();
animate();