/** @type {HTMLCanvasElement} */
const canvas = document.getElementById("canvas1"); // this stores the DOM canvas element
/** @type {CanvasRenderingContext2D} */
const ctx = canvas.getContext("2d"); // this stores the API object which we can call

const particleCount = 100;
let hue = 0;
canvas.height = window.innerHeight;
canvas.width = window.innerWidth;

window.addEventListener("resize",()=>{
    canvas.height = window.innerHeight;
    canvas.width = window.innerWidth;
});
const mouse = {
    x : undefined,
    y : undefined
};
const dt = 1;
class Particle{
    constructor(){
        this.x = mouse.x;
        this.y = mouse.y;
        this.size = Math.random() * 5 + 1;
        this.speedX = Math.random() * 3 - 1.5;
        this.speedY = Math.random() * 3 - 1.5;
        this.color = `hsl(${hue},100%,50%)`;
    }
    update(){
        this.x += this.speedX * dt;
        if(this.x + this.size >= canvas.width || this.x - this.size <= 0.1)
            this.speedX = -this.speedX;
        this.y += this.speedY * dt;
        if(this.y + this.size >= canvas.height || this.y - this.size <= 0.1)
            this.speedY = -this.speedY;
        this.size -= 0.01;
    }
    draw(){
        ctx.fillStyle = this.color;
        ctx.beginPath();
        ctx.arc(this.x,this.y,this.size,0,Math.PI * 2);
        ctx.fill();
    }
};
const particles = [];
function init(){   
    for(let i = 0;i < particleCount;++i){
        let p = new Particle();
        particles.push(p);
    }
}
function maintainParticleCount(){
    while(particles.length < particleCount){
        particles.push(new Particle());
    }
}
function animate(){
    ctx.fillStyle = "rgba(0,0,0,0.1)";
    ctx.fillRect(0,0,canvas.width,canvas.height);
    for(let p of particles){
        p.update();
        p.draw();
    }
    for(let i = 0;i < particles.length;++i){
        if(particles[i].size <= 0.1){
            particles.splice(i,1);
            --i;
        }
    }
    for(let i = 0;i < particles.length;++i){
        for(let j = i + 1;j < particles.length;++j){
            let distanceX = particles[i].x - particles[j].x;
            let distanceY = particles[i].y - particles[j].y;
            distanceX = distanceX * distanceX;
            distanceY = distanceY * distanceY;
            let distance = Math.sqrt(distanceX + distanceY);
            if(distance <= 100){
                ctx.beginPath();
                ctx.strokeStyle = particles[i].color;
                ctx.moveTo(particles[i].x,particles[i].y);
                ctx.lineTo(particles[j].x,particles[j].y);
                ctx.stroke();
            }
        }
    }
    ++hue;
    maintainParticleCount();
    requestAnimationFrame(animate);
}
canvas.addEventListener("mousemove",(e)=>{
    mouse.x = e.x;
    mouse.y = e.y;
});
init();
animate();
