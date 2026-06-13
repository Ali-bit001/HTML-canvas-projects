/** @type {HTMLCanvasElement} */
let canvas = document.getElementById("canvas1");
/** @type {CanvasRenderingContext2D} */
let ctx = canvas.getContext("2d");

let gradient = ctx.createLinearGradient(0,0,canvas.width,canvas.height);
gradient.addColorStop(0,"red");
gradient.addColorStop(0.2,"yellow");
gradient.addColorStop(0.4,"green");
gradient.addColorStop(0.6,"cyan");
gradient.addColorStop(0.8,"blue");
gradient.addColorStop(1,"magenta");
let radialGradient = ctx.createRadialGradient(canvas.width/2,canvas.height/2,0,canvas.width/2,canvas.height/2,Math.min(canvas.width/2,canvas.height/2));
radialGradient.addColorStop(0,"red");
radialGradient.addColorStop(0.2,"yellow");
radialGradient.addColorStop(0.4,"green");
radialGradient.addColorStop(0.6,"cyan");
radialGradient.addColorStop(0.8,"blue");
radialGradient.addColorStop(1,"magenta");
class Symbol{
    constructor(x,y,fontSize){
        this.characters = 'アァカサタナハマヤャラワガザダバパイィキシチニヒミリヰギジヂビピウゥクスツヌフムユュルグズブヅプエェケセテネヘメレヱゲゼデベペオォコソトノホモヨョロヲゴゾドボポヴッン0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ♔♕♖♗♘♙CHESS♚♛♜♝♞♟☀☁❆WEATHER❅❄♪MUSIC♫';
        this.x = x;
        this.y = y;
        this.fontSize = fontSize;
        this.canvasHeight = canvas.height;
        this.text = "";
    }
    draw(){
        this.text = this.characters.charAt(Math.floor(Math.random() * this.characters.length));
        ctx.fillStyle = radialGradient;
        ctx.fillText(this.text,this.x * this.fontSize,this.y * this.fontSize);
        if(this.y * this.fontSize > this.canvasHeight && Math.random() > 0.98)
            this.y = 0;
        else
            this.y += 1;
    }
}
class Effect{
    constructor(){
        this.canvasWidth = canvas.width;
        this.canvasHeight = canvas.height;
        this.fontSize = 25;
        this.columns = this.canvasWidth/this.fontSize;
        this.symbols = [];
        this.#initialize();
    }
    #initialize(){
        for(let i = 0;i < this.columns;++i){
            this.symbols[i] = new Symbol(i,0,this.fontSize);
        }
    }
}

let effect = new Effect();
let lastTime = 0;
let fps = 30;
let nextFrame = 1000/fps;
let timer = 0;
window.addEventListener("resize",()=>{
    canvas.height = window.innerHeight;
    canvas.width = window.innerWidth;
    gradient = ctx.createLinearGradient(0,0,canvas.width,canvas.height);
    gradient.addColorStop(0,"red");
    gradient.addColorStop(0.2,"yellow");
    gradient.addColorStop(0.4,"green");
    gradient.addColorStop(0.6,"cyan");
    gradient.addColorStop(0.8,"blue");
    gradient.addColorStop(1,"magenta");
    radialGradient = ctx.createRadialGradient(canvas.width/2,canvas.height/2,0,canvas.width/2,canvas.height/2,Math.min(canvas.width/2,canvas.height/2));
    radialGradient.addColorStop(0,"red");
    radialGradient.addColorStop(0.2,"yellow");
    radialGradient.addColorStop(0.4,"green");
    radialGradient.addColorStop(0.6,"cyan");
    radialGradient.addColorStop(0.8,"blue");
    radialGradient.addColorStop(1,"magenta");
    effect = new Effect();
});
function animate(timeStamp){
    let deltaTime = timeStamp - lastTime;
    lastTime = timeStamp;
    timer += deltaTime;
    if(timer > nextFrame){
        ctx.fillStyle = "rgba(0,0,0,0.05)";
        ctx.fillRect(0,0,canvas.width,canvas.height);
        ctx.font = effect.fontSize + "px monospace";
        effect.symbols.forEach((symbol)=>{
            symbol.draw();
        });
        timer = 0;
    }
    requestAnimationFrame(animate);
}
animate(0);