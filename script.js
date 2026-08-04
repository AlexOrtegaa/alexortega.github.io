const canvas = document.getElementById('flow-bg');
const ctx = canvas.getContext('2d');

let targetX, targetY, targetW, targetH;

function computeTargetRect(){
  targetW = 900;
  targetH = 500;
  targetX = canvas.width / 2;
  const navH = 68;
  const heroH = canvas.height * 0.9;
  targetY = navH + heroH / 2;
}

function resize(){
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  computeTargetRect();
}
resize();
window.addEventListener('resize', resize);

function noise2(x,y,t){
  return Math.sin(x*0.008 + t*0.3) + Math.sin(y*0.011 - t*0.2) + Math.sin((x+y)*0.006 + t*0.15);
}

const N = 160;
let particles = [];

function spawn(){
  return {
    x: targetX - targetW/2 + Math.random()*targetW,
    y: targetY - targetH/2 + Math.random()*targetH,
    life: 500 + Math.random()*500,
    age: 0,
    r: 2 + Math.random()*1,
    trail: []
  };
}

for(let i=0;i<N;i++) particles.push(spawn());

let t = 0;

function tick(){
  t += 0.02;

  const left = targetX - targetW/2, top = targetY - targetH/2;
  const right = targetX + targetW/2, bottom = targetY + targetH/2;

  particles.forEach((p,i)=>{
    const prevX = p.x, prevY = p.y;

    const angle = noise2(p.x,p.y,t) * Math.PI;
    p.x += Math.cos(angle)*0.7;
    p.y += Math.sin(angle)*0.7;
    p.age++;

    if(p.x < left || p.x > right || p.y < top || p.y > bottom){
      particles[i] = spawn();
      return;
    }

    // dim trail segment
    ctx.beginPath();
    ctx.moveTo(prevX, prevY);
    ctx.lineTo(p.x, p.y);
    ctx.strokeStyle = 'rgba(230,225,250,0.08)';
    ctx.lineWidth = p.r;
    ctx.stroke();

    // bright head at current position
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.r, 0, Math.PI*2);
    ctx.fillStyle = 'rgba(230,225,250,0.9)';
    ctx.fill();
});

  requestAnimationFrame(tick);
}

tick();