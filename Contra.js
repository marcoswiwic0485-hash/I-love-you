const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

const particles = [];

function heart(t){

    const x = 16 * Math.pow(Math.sin(t),3);

    const y =
    13 * Math.cos(t)
    - 5 * Math.cos(2*t)
    - 2 * Math.cos(3*t)
    - Math.cos(4*t);

    return {x,y};
}

for(let i=0;i<1200;i++){

    const t = Math.random()*Math.PI*2;

    const p = heart(t);

    particles.push({

        x:Math.random()*canvas.width,
        y:Math.random()*canvas.height,

        targetX:canvas.width/2 + p.x*22,
        targetY:canvas.height/2 - p.y*22,

        size:Math.random()*3+1

    });

}

function animate(){

    ctx.clearRect(0,0,canvas.width,canvas.height);

    particles.forEach(p=>{

        p.x += (p.targetX - p.x)*0.02;
        p.y += (p.targetY - p.y)*0.02;

        ctx.beginPath();

        ctx.fillStyle = "#ff69b4";
        ctx.shadowColor = "#ff1493";
        ctx.shadowBlur = 12;

        ctx.arc(
            p.x,
            p.y,
            p.size,
            0,
            Math.PI*2
        );

        ctx.fill();

    });

    requestAnimationFrame(animate);

}

animate();

setTimeout(()=>{

    document.getElementById("mensaje").style.opacity="1";

},5000);