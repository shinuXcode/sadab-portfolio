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
];
const $=id=>document.getElementById(id),sel=$('topic');let fields=[];
topics.forEach((t,i)=>{let o=document.createElement('option');o.value=i;o.textContent=t[0];sel.append(o)});
function calculate(){let t=topics[+sel.value],v=fields.map(x=>x.valueAsNumber);let n=t[3](...v);$('result').textContent=v.every(Number.isFinite)&&Number.isFinite(n)?n.toFixed(4)+' '+t[4]:'Invalid input';}
function load(){let t=topics[+sel.value];$('name').textContent=t[0];$('formula').textContent=t[1];$('assumption').textContent=t[5];$('inputs').replaceChildren();fields=[];t[2].forEach(([name,val])=>{let l=document.createElement('label'),x=document.createElement('input');l.textContent=name;x.type='number';x.step='any';x.value=val;x.addEventListener('input',calculate);l.append(x);$('inputs').append(l);fields.push(x)});calculate()}
sel.onchange=load;$('reset').onclick=load;load();