const topics=[
['Angular displacement','s = rθ',[['r (m)',1],['θ (rad)',2]],(r,t)=>r*t,'Arc length (m)','Circular arc'],
['Angular velocity','v = rω',[['r (m)',1],['ω (rad/s)',4]],(r,w)=>r*w,'Speed (m/s)','Rigid rotation'],
['Tangential acceleration','aₜ = rα',[['r (m)',1],['α (rad/s²)',3]],(r,a)=>r*a,'Acceleration (m/s²)','Fixed axis'],
['Centripetal acceleration','a꜀ = rω²',[['r (m)',1],['ω (rad/s)',3]],(r,w)=>r*w*w,'Acceleration (m/s²)','Circular motion'],
['Angular kinematics','ω = ω₀ + αt',[['ω₀ (rad/s)',2],['α (rad/s²)',3],['t (s)',2]],(w,a,t)=>w+a*t,'ω (rad/s)','Constant angular acceleration'],
['Angular displacement over time','θ = ω₀t + ½αt²',[['ω₀ (rad/s)',2],['α (rad/s²)',3],['t (s)',2]],(w,a,t)=>w*t+.5*a*t*t,'θ (rad)','Constant angular acceleration'],
['Torque','τ = rF sin θ',[['r (m)',1],['F (N)',10],['θ (degrees)',90]],(r,f,t)=>r*f*Math.sin(t*Math.PI/180),'Torque (N·m)','Magnitude of torque'],
['Couple','τ = Fd',[['F (N)',10],['Separation (m)',0.5]],(f,d)=>f*d,'Torque (N·m)','Equal opposite parallel forces'],
['Ring inertia','I = MR²',[['M (kg)',2],['R (m)',1]],(m,r)=>m*r*r,'I (kg·m²)','Thin ring, central perpendicular axis'],
['Disc inertia','I = ½MR²',[['M (kg)',2],['R (m)',1]],(m,r)=>.5*m*r*r,'I (kg·m²)','Uniform disc, central perpendicular axis'],
['Solid sphere inertia','I = ⅖MR²',[['M (kg)',2],['R (m)',1]],(m,r)=>.4*m*r*r,'I (kg·m²)','Uniform solid sphere, diameter'],
['Hollow sphere inertia','I = ⅔MR²',[['M (kg)',2],['R (m)',1]],(m,r)=>2/3*m*r*r,'I (kg·m²)','Thin spherical shell, diameter'],
['Rod centre inertia','I = ML²/12',[['M (kg)',2],['L (m)',1]],(m,l)=>m*l*l/12,'I (kg·m²)','Uniform thin rod, perpendicular axis through centre'],
['Rod end inertia','I = ML²/3',[['M (kg)',2],['L (m)',1]],(m,l)=>m*l*l/3,'I (kg·m²)','Uniform thin rod, perpendicular axis through end'],
['Parallel axis','I = Icm + Md²',[['Icm (kg·m²)',1],['M (kg)',2],['d (m)',1]],(i,m,d)=>i+m*d*d,'I (kg·m²)','Parallel axes'],
['Perpendicular axis','Iz = Ix + Iy',[['Ix (kg·m²)',1],['Iy (kg·m²)',2]],(x,y)=>x+y,'Iz (kg·m²)','Planar lamina; concurrent perpendicular axes'],
['Radius of gyration','k = √(I/M)',[['I (kg·m²)',2],['M (kg)',2]],(i,m)=>Math.sqrt(i/m),'k (m)','M must be positive'],
['Angular momentum','L = Iω',[['I (kg·m²)',2],['ω (rad/s)',3]],(i,w)=>i*w,'L (kg·m²/s)','About fixed principal axis'],
['Angular momentum conservation','ω₂ = I₁ω₁/I₂',[['I₁',4],['ω₁ (rad/s)',3],['I₂',2]],(i,w,j)=>i*w/j,'ω₂ (rad/s)','Zero external torque; I₂ positive'],
['Rotational dynamics','α = τ/I',[['τ (N·m)',10],['I (kg·m²)',2]],(t,i)=>t/i,'α (rad/s²)','Fixed axis; I positive'],
['Rotational kinetic energy','K = ½Iω²',[['I (kg·m²)',2],['ω (rad/s)',3]],(i,w)=>.5*i*w*w,'K (J)','Rigid body about fixed axis'],
['Work by torque','W = τθ',[['τ (N·m)',10],['θ (rad)',2]],(t,a)=>t*a,'W (J)','Constant torque'],
['Rotational power','P = τω',[['τ (N·m)',10],['ω (rad/s)',3]],(t,w)=>t*w,'P (W)','Fixed axis'],
['Pure rolling speed','v = Rω',[['R (m)',1],['ω (rad/s)',3]],(r,w)=>r*w,'v (m/s)','No slip on stationary surface'],
['Rolling energy','K = ½Mv² + ½Iω²',[['M (kg)',2],['v (m/s)',3],['I (kg·m²)',1],['ω (rad/s)',3]],(m,v,i,w)=>.5*m*v*v+.5*i*w*w,'K (J)','For pure rolling ensure v = Rω'],
['Rolling down incline','a = g sin θ/(1 + k)',[['g (m/s²)',9.8],['θ (degrees)',30],['k = I/MR²',0.5]],(g,t,k)=>g*Math.sin(t*Math.PI/180)/(1+k),'a (m/s²)','Pure rolling; sufficient static friction'],
['Physical pendulum','T = 2π√(I/Mgd)',[['I about pivot',2],['M (kg)',2],['g (m/s²)',9.8],['d (m)',0.5]],(i,m,g,d)=>2*Math.PI*Math.sqrt(i/(m*g*d)),'T (s)','Small oscillations; positive denominator'],
['Pulley acceleration','a = (m₂−m₁)g/(m₁+m₂+I/R²)',[['m₁ (kg)',2],['m₂ (kg)',4],['I (kg·m²)',1],['R (m)',1],['g (m/s²)',9.8]],(a,b,i,r,g)=>(b-a)*g/(a+b+i/(r*r)),'a (m/s²)','Atwood machine; massless string, no slip, frictionless axle'],
['Impulse angular momentum','ΔL = τΔt',[['τ (N·m)',10],['Δt (s)',2]],(t,d)=>t*d,'ΔL (kg·m²/s)','Constant net torque'],
['Static balance','τnet = F₁d₁ − F₂d₂',[['F₁ (N)',10],['d₁ (m)',2],['F₂ (N)',20],['d₂ (m)',1]],(a,b,c,d)=>a*b-c*d,'Net torque (N·m)','Opposing moments; zero torque alone does not ensure force balance']

['Angular frequency','ω = 2πf',[['f (Hz)',2]],f=>2*Math.PI*f,'ω (rad/s)','Uniform circular motion'],
['Period','T = 1/f',[['f (Hz)',2]],f=>1/f,'T (s)','Frequency must be positive'],
['Centripetal force','F = mv²/r',[['m (kg)',2],['v (m/s)',3],['r (m)',1]],(m,v,r)=>m*v*v/r,'F (N)','Net inward force'],
['Angular impulse from force','ΔL = rF sinθ Δt',[['r (m)',1],['F (N)',10],['θ (degrees)',90],['t (s)',2]],(r,f,a,t)=>r*f*Math.sin(a*Math.PI/180)*t,'ΔL (kg·m²/s)','Constant force and lever arm'],
['Disc rolling acceleration','a = 2g sinθ/3',[['g (m/s²)',9.8],['θ (degrees)',30]],(g,a)=>2*g*Math.sin(a*Math.PI/180)/3,'a (m/s²)','Uniform disc, pure rolling'],
['Sphere rolling acceleration','a = 5g sinθ/7',[['g (m/s²)',9.8],['θ (degrees)',30]],(g,a)=>5*g*Math.sin(a*Math.PI/180)/7,'a (m/s²)','Solid sphere, pure rolling'],
['Ring rolling acceleration','a = g sinθ/2',[['g (m/s²)',9.8],['θ (degrees)',30]],(g,a)=>g*Math.sin(a*Math.PI/180)/2,'a (m/s²)','Thin ring, pure rolling'],
['Rolling friction on incline','f = kMg sinθ/(1+k)',[['M (kg)',2],['g (m/s²)',9.8],['θ (degrees)',30],['k = I/MR²',0.5]],(m,g,a,k)=>k*m*g*Math.sin(a*Math.PI/180)/(1+k),'f (N)','Passive rolling down incline; static friction'],
['Minimum friction coefficient','μ = k tanθ/(1+k)',[['k = I/MR²',0.5],['θ (degrees)',30]],(k,a)=>k*Math.tan(a*Math.PI/180)/(1+k),'μ minimum','Passive rolling down incline'],
['Rolling from rest','v = √(2gh/(1+k))',[['g (m/s²)',9.8],['h (m)',2],['k = I/MR²',0.5]],(g,h,k)=>Math.sqrt(2*g*h/(1+k)),'v (m/s)','Pure rolling from rest; no energy loss'],
['Sliding to rolling','t = |v₀ − Rω₀|/[μg(1+1/k)]',[['v₀ (m/s)',5],['R (m)',1],['ω₀ (rad/s)',0],['μ kinetic',0.2],['g (m/s²)',9.8],['k = I/MR²',0.5]],(v,r,w,mu,g,k)=>Math.abs(v-r*w)/(mu*g*(1+1/k)),'t (s)','Horizontal plane; positive ω denotes forward rolling; μ and k positive'],
['Final rolling speed','v = (v₀ + kRω₀)/(1+k)',[['v₀ (m/s)',5],['R (m)',1],['ω₀ (rad/s)',0],['k = I/MR²',0.5]],(v,r,w,k)=>(v+k*r*w)/(1+k),'v (m/s)','Horizontal plane, kinetic friction until pure rolling'],
['Pulley tension difference','T₂ − T₁ = Iα/R',[['I (kg·m²)',1],['α (rad/s²)',2],['R (m)',1]],(i,a,r)=>i*a/r,'ΔT (N)','No slip, frictionless axle'],
['Angular speed after collision','ω = L/I',[['L (kg·m²/s)',5],['I (kg·m²)',2]],(l,i)=>l/i,'ω (rad/s)','Conserved angular momentum about pivot'],
['Rotational spring','τ = −κθ',[['κ (N·m/rad)',4],['θ (rad)',1]],(k,a)=>-k*a,'τ (N·m)','Linear torsion spring'],
['Torsional pendulum','T = 2π√(I/κ)',[['I (kg·m²)',2],['κ (N·m/rad)',4]],(i,k)=>2*Math.PI*Math.sqrt(i/k),'T (s)','Linear torsion spring'],
['Angular momentum of particle','L = rmv sinθ',[['r (m)',1],['m (kg)',2],['v (m/s)',3],['θ (degrees)',90]],(r,m,v,a)=>r*m*v*Math.sin(a*Math.PI/180),'L (kg·m²/s)','About chosen origin'],
['Centre of mass','xcm = (m₁x₁ + m₂x₂)/(m₁+m₂)',[['m₁ (kg)',2],['x₁ (m)',0],['m₂ (kg)',3],['x₂ (m)',5]],(a,x,b,y)=>(a*x+b*y)/(a+b),'xcm (m)','Two particles; positive total mass'],
['Rotational work-energy','ΔK = ½I(ω₂²−ω₁²)',[['I (kg·m²)',2],['ω₁ (rad/s)',1],['ω₂ (rad/s)',4]],(i,a,b)=>.5*i*(b*b-a*a),'ΔK (J)','Constant moment of inertia'],
];
const $=id=>document.getElementById(id),sel=$('topic');let fields=[];
topics.forEach((t,i)=>{let o=document.createElement('option');o.value=i;o.textContent=t[0];sel.append(o)});
function calculate(){let t=topics[+sel.value],v=fields.map(x=>x.valueAsNumber);let n=t[3](...v);$('result').textContent=v.every(Number.isFinite)&&Number.isFinite(n)?n.toFixed(4)+' '+t[4]:'Invalid input';plot(t,v);}
function load(){let t=topics[+sel.value];$('name').textContent=t[0];$('formula').textContent=t[1];$('assumption').textContent=t[5];$('inputs').replaceChildren();fields=[];t[2].forEach(([name,val])=>{let l=document.createElement('label'),x=document.createElement('input');l.textContent=name;x.type='number';x.step='any';x.value=val;x.addEventListener('input',calculate);l.append(x);$('inputs').append(l);fields.push(x)});calculate()}
sel.onchange=load;$('reset').onclick=load;load();
function plot(t,v){
 const c=$('plot'),g=c.getContext('2d'),w=c.width,h=c.height;
 g.clearRect(0,0,w,h);if(!v.every(Number.isFinite))return;
 const x0=v[0],span=Math.max(Math.abs(x0)*0.75,1),lo=x0-span,hi=x0+span;
 const samples=Array.from({length:101},(_,i)=>{let x=lo+(hi-lo)*i/100;return [x,t[3](x,...v.slice(1))]});
 const good=samples.filter(p=>Number.isFinite(p[1])&&Math.abs(p[1])<1e9);if(!good.length)return;
 let min=Math.min(...good.map(p=>p[1])),max=Math.max(...good.map(p=>p[1]));if(min===max){min-=1;max+=1}
 const X=x=>50+(x-lo)/(hi-lo)*(w-75),Y=y=>h-35-(y-min)/(max-min)*(h-65);
 g.strokeStyle='#505662';g.lineWidth=1;g.beginPath();g.moveTo(50,15);g.lineTo(50,h-35);g.lineTo(w-25,h-35);g.stroke();
 g.strokeStyle='#1756a9';g.lineWidth=2.5;g.beginPath();let started=false;
 for(const [x,y] of samples){if(!Number.isFinite(y)||Math.abs(y)>=1e9){started=false;continue}if(started)g.lineTo(X(x),Y(y));else{g.moveTo(X(x),Y(y));started=true}}g.stroke();
 const y=t[3](...v);if(Number.isFinite(y)&&y>=min&&y<=max){g.fillStyle='#1756a9';g.beginPath();g.arc(X(x0),Y(y),5,0,Math.PI*2);g.fill()}
 g.fillStyle='#334155';g.font='13px system-ui';g.fillText(t[2][0][0],w/2-40,h-8);g.fillText(max.toPrecision(3),3,17);g.fillText(min.toPrecision(3),3,h-36);g.fillText(lo.toPrecision(3),50,h-18);g.fillText(hi.toPrecision(3),w-65,h-18);
}
