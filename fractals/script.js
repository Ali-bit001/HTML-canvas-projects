/** @type {HTMLCanvasElement} */
const canvas = document.getElementById("canvas1");
/** @type {CanvasRenderingContext2D} */
const ctx = canvas.getContext("2d");
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

class complexNumber{
    constructor(real,imaginary){
        this.real = real;
        this.imaginary = imaginary;
    }
    magnitude(){
        return Math.sqrt(this.real*this.real + this.imaginary*this.imaginary);
    }
    static addNumbers(number1,number2){
        return new complexNumber(number1.real + number2.real,number1.imaginary + number2.imaginary);
    }
    static multiplyNumber(number1,number2){
        return new complexNumber(number1.real*number2.real - number1.imaginary*number2.imaginary,number1.real*number2.imaginary + number2.real *number1.imaginary);
    }
    
}
function init(){
    //range of a = -2.5 to 1
    //range of b = -1.5 to 1.5


    for(let i = 0;i < canvas.width;++i){
        for(let j = 0;j < canvas.height;++j){
            let a = -2.5 + (i / canvas.width) * 3.5;
            let b = -1.5 + (j / canvas.height) * 3.0;
            let c = new complexNumber(a,b);
            let z = new complexNumber(0,0);
            let escaped = false;
            let hue = 0;
            for(let k = 0;k < 100;++k){
                let z1 = complexNumber.addNumbers(complexNumber.multiplyNumber(z,z),c);
                if(z1.magnitude() > 2){
                    escaped = true;
                    break;
                }  
                z = z1;
                ++hue;
            }
            if(!escaped){
                ctx.beginPath();
                ctx.fillStyle = `hsl(0,0%,0%)`;
                ctx.fillRect(i,j,1,1);
            }
            else{
                ctx.beginPath();
                ctx.fillStyle = `hsl(${hue * (360/100)},50%,50%)`;
                ctx.fillRect(i,j,1,1);
            }
        }
    }
}
window.addEventListener("resize",()=>{
    canvas.width = window.innerWidth;
    canvas.height = window.innerWidth;
    ctx.fillStyle = "rgba(0,0,0,1)";
    ctx.fillRect(0,0,canvas.width,canvas.height);
    init();
});
init();
