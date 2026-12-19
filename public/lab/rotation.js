const $=id=>document.getElementById(id), n=id=>Number($(id).value);
const canvas=$('scene'),ctx=canvas.getContext('2d');let running=true,angle=0,pos=0,last=0,v=4,w=4;
const g=9.81;
function sync(){v=n('v');w=n('w');update()}
function update(){let m=n('m'),r=n('r'),k=n('body'),I=k*m*r*r,slip=v-r*w,mu=n('mu'),f=Math.abs(slip)>1e-5?-Math.sign(slip)*mu*m*g:0;
for(let id of ['m','r','mu'])$(id+'O').textContent=n(id).toFixed(2);
$('vO').textContent=v.toFixed(2);$('wO').textContent=w.toFixed(2);
let vals=[['I (kg·m²)',I],['Contact slip (m/s)',slip],['Friction Fx (N)',f],['Normal force (N)',m*g],['Acceleration (m/s²)',f/m],['Angular acceleration (rad/s²)',-f*r/I],['Translational KE (J)',.5*m*v*v],['Rotational KE (J)',.5*I*w*w]];
$('results').replaceChildren(...vals.map(([s,x])=>{let d=document.createElement('div');d.textContent=s+': '+x.toFixed(3);return d}));
$('status').textContent=Math.abs(slip)<1e-5?'Pure rolling · friction = 0':('Sliding · friction '+(f===0?'= 0':f>0?'→ right':'← left'));
$('formula').textContent='Slip = v − Rω; |fₖ| = μₖmg; a = fₓ/m; α = −fₓR/I. Clockwise ω is positive.';
}
function arrow(x,y,dx,dy,label,color){if(!dx&&!dy)return;ctx.strokeStyle=ctx.fillStyle=color;ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x+dx,y+dy);ctx.stroke();let a=Math.atan2(dy,dx);ctx.beginPath();ctx.moveTo(x+dx,y+dy);ctx.lineTo(x+dx-11*Math.cos(a-.45),y+dy-11*Math.sin(a-.45));ctx.lineTo(x+dx-11*Math.cos(a+.45),y+dy-11*Math.sin(a+.45));ctx.fill();ctx.font='16px system-ui';ctx.fillText(label,x+dx+4,y+dy-5)}
function circle(x,y,r,fill,stroke){ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2);ctx.fillStyle=fill;ctx.fill();ctx.strokeStyle=stroke;ctx.lineWidth=2;ctx.stroke()}
function draw(){let r=n('r'),k=n('body'),m=n('m'),slip=v-r*w,f=Math.abs(slip)>1e-5?-Math.sign(slip)*n('mu')*m*g:0;
ctx.clearRect(0,0,720,400);ctx.fillStyle='#f8fafc';ctx.fillRect(0,0,720,400);
ctx.fillStyle='#e2e8f0';ctx.beginPath();ctx.moveTo(0,310);ctx.lineTo(650,310);ctx.lineTo(720,350);ctx.lineTo(0,350);ctx.fill();ctx.strokeStyle='#94a3b8';ctx.beginPath();ctx.moveTo(0,310);ctx.lineTo(720,310);ctx.stroke();
let R=42+24*r,x=360+((pos%320+320)%320)-160,y=310-R,depth=k===1?12:24;
circle(x+depth,y-12,R,'#b8cce1','#64748b');ctx.fillStyle='#b8cce1';ctx.fillRect(x,y-R,depth,2*R-12);
let grad=ctx.createRadialGradient(x-R*.3,y-R*.4,3,x,y,R);grad.addColorStop(0,'#f1f7ff');grad.addColorStop(1,'#9db9d7');circle(x,y,R,grad,'#345a80');
if(k===1)circle(x,y,R*.7,'#f8fafc','#345a80');
for(let i=0;i<6;i++){let a=angle+i*Math.PI/3;ctx.strokeStyle='#345a80';ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(x+(k===1?.7:0)*R*Math.cos(a),y+(k===1?.7:0)*R*Math.sin(a));ctx.lineTo(x+R*Math.cos(a),y+R*Math.sin(a));ctx.stroke()}
circle(x,y,4,'#243b53','#243b53');circle(x,310,4,'#b45309','#b45309');
if($('forces').checked){arrow(x,y,0,Math.min(65,20+m*2),'mg','#b91c1c');arrow(x,310,0,-Math.min(65,20+m*2),'N','#15803d');if(f)arrow(x,310,Math.sign(f)*Math.min(95,18+Math.abs(f)*2),0,'fₖ','#b45309');if(v)arrow(x,y-10,Math.sign(v)*Math.min(90,15+Math.abs(v)*6),0,'v','#1756a9')}
ctx.fillStyle='#334155';ctx.font='16px system-ui';ctx.fillText('Projected 3D · ω = '+w.toFixed(2)+' rad/s',16,25);
}
function frame(t){let dt=last?Math.min((t-last)/1000,.04):0;last=t;if(running){let r=n('r'),m=n('m'),I=n('body')*m*r*r,slip=v-r*w,mu=n('mu'),f=-Math.sign(slip)*mu*m*g;if(Math.abs(slip)>1e-5&&mu>0){let stop=Math.abs(slip)/(mu*g*(1+1/n('body'))),h=Math.min(dt,stop);v+=f/m*h;w-=f*r/I*h;if(dt>=stop)w=v/r;}angle+=w*dt;pos+=v*dt*25;update()}draw();requestAnimationFrame(frame)}
for(let id of ['m','r','v','w','body','mu'])$(id).addEventListener('input',sync);
$('pure').onclick=()=>{w=v/n('r');$('w').min=-100;$('w').max=100;$('w').step='any';$('w').value=w;update()};
$('play').onclick=()=>{running=!running;$('play').textContent=running?'Pause':'Run';last=0};
$('reset').onclick=()=>{for(let [id,val] of Object.entries({m:5,r:1,v:4,w:4,body:.5,mu:.2}))$(id).value=val;$('w').min=-15;$('w').max=15;$('w').step=.1;angle=pos=0;sync()};sync();requestAnimationFrame(frame);
