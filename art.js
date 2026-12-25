const colors=['#50e2cd','#76aaff','#b194ff','#f2b469','#5cd3f0','#8e9aff','#7ee3b0','#f3a68d','#a69aff','#69d3ff','#58e4cf','#eb9aca']
function rng(seed=29){return ()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)}
function gaussian(r){return Math.sqrt(-2*Math.log(r()||1e-8))*Math.cos(6.283*r())}
function ctx(c,w,h){let scale=Math.min(2,devicePixelRatio||1)*c.clientWidth/w;if(!scale)scale=1;c.width=w*scale;c.height=h*scale;let g=c.getContext('2d');g.scale(scale,scale);return g}
function line(g,pts,col='#3b586e',size=1,dash=[]){g.beginPath();g.setLineDash(dash);pts.forEach(([x,y])=>g.lineTo(x,y));g.strokeStyle=col;g.lineWidth=size;g.stroke();g.setLineDash([])}
function dot(g,x,y,r,col){g.beginPath();g.arc(x,y,r,0,7);g.fillStyle=col;g.fill()}
function txt(g,s,x,y,col='#9bb5ca',sz=14,align='center'){g.fillStyle=col;g.font=sz+'px "Segoe UI","Microsoft YaHei",sans-serif';g.textAlign=align;g.fillText(s,x,y)}
const seq=(n,fn)=>Array.from({length:n},(_,i)=>fn(i))
function butterfly(){
 let r=rng(214),G=()=>gaussian(r),pts=[]
 for(let side of [-1,1]){
 for(let wing=0;wing<2;wing++){
 let edge=a=>{let v=1-a
 return wing?[side*(45+123*(1-a**2)+22*Math.sin(5*a)+5*Math.sin(29*a)*a),19+140*Math.sin(a*2.1)+9*a*Math.cos(29*a)]:[side*(16+248*Math.sin(a*2.43)+6*Math.sin(24*a)),-42-154*Math.sin((a+.16)*2.72)+61*a**3+5*Math.sin(35*a)*a]}
 for(let i=0;i<17500;i++){
 let a=r(),t=Math.sqrt(r()),v=a*(wing?8:11)+.17*Math.sin(6*t+4*a),vein=Math.abs(v-Math.round(v)),b=1-Math.abs(v%1-.5)*2
 let [x,y]=edge(a),rim=(t>.94&&t<.965)||t>.989,spot=((t-.863)/.048)**2+((b-1)/.56)**2<1
 if(!rim&&!spot&&vein>.045&&r()<(t>.79?.87:.27+.38*Math.cos(12*t+3*a)))continue
 let col=spot||rim||vein<.022?r()<.35?'#ecfffc':'#7cfbed':(a<.57&&!wing||t<.46?r()<.58?'#14ccb8':'#70f9da':r()<.48?'#36c6e8':'#478bfc')
 let fuzz=(.55+Math.pow(r(),12)*9)*(side===-1?1.55:1)
 pts.push([x*t+G()*fuzz,y*t+G()*fuzz,col,.45+r()**2*1.38,r()*.7+.29])
 }}
 for(let i=0;i<330;i++){let a=r();pts.push([side*(3+43*a*a)+G()*.68,-20-90*a+G()*.8,'#a8f0e7',.9,.6])}
 }
 for(let i=0;i<900;i++)pts.push([G()*3.4,r()*114-33,'#84dcdf',.8,r()])
 return pts.map(([x,y,...rest])=>[519+x*.84+y*.15,233+y*.87-x*.13,...rest,G(),G(),r()])
}
const wings=butterfly()
function hero(){
 let c=document.querySelector('#hero'),g=ctx(c,850,535),slider=document.querySelector('#noise'),playing=false,id,base=+slider.value,started=false
 let bg=document.createElement('canvas');bg.width=1700;bg.height=1070;let b=bg.getContext('2d');b.scale(2,2);let r=rng(),G=()=>gaussian(r)
 for(let j=0;j<26;j++){
 let k=r(),path=x=>220+Math.sin(x/98+k*.9)*74+(k-.5)*(190-120*Math.sin(x/131))
 line(b,seq(340,i=>[i*2,path(i*2)]),'rgba(86,218,228,'+(.012+r()*.076)+')',.8)
 for(let i=0;i<183;i++){
 let x=r()*555,y=path(x)+G()*(10+68*(1-x/555))
 b.globalAlpha=r()*.76*Math.min(x/160,1)
 dot(b,x,y,.45+r()**4*1.5,r()<.4?'#47ddcb':'#5ba6f7')
 }b.globalAlpha=1}
 for(let j=0;j<900;j++){b.globalAlpha=r()*.6;dot(b,470+G()*182,221+G()*100,.4+r(),j%2?'#51b7d4':'#85ead9')}
 function draw(v){
 g.clearRect(0,0,850,535);g.globalAlpha=1;g.drawImage(bg,0,0,850,535)
 let n=v/1000
 for(let [x,y,col,z,o,a,b,k] of wings){
 let t=Math.min(1,n**1.6*(.27+2.6*k**4)*(x<500?2.1:1)),X=x+(429-x+192*a)*t,Y=y+(231-y+103*b)*t
 g.globalAlpha=o*(1-.56*t);g.fillStyle=col;g.fillRect(X,Y,z,z)
 }
 g.globalAlpha=1;document.querySelector('#time').textContent='t = '+v
 }
 let pb=document.querySelector('#play')
 function stop(){playing=false;cancelAnimationFrame(id);pb.innerHTML=icon('play');pb.title='播放粒子去噪示意'}
 function move(ts){if(!c.isConnected)return;if(!playing)return;if(!base)base=ts;let v=Math.max(0,Math.round((base-ts)/6));slider.value=v;draw(v);if(v>0)id=requestAnimationFrame(move);else stop()}
 pb.onclick=()=>{if(playing)return stop();playing=true;pb.innerHTML=icon('pause');pb.title='暂停';base=performance.now()+(!started||+slider.value===0?1000:+slider.value)*6;started=true;id=requestAnimationFrame(move)}
 slider.oninput=()=>{started=true;stop();draw(+slider.value)};stop();draw(+slider.value)
}
function art(c,i){
 let g=ctx(c,380,156),C=colors[i],r=rng(),G=()=>gaussian(r)
 if(i===0||i===6){
 for(let j=0;j<5;j++){let a=j/4,x=45+72*j
 for(let k=0;k<700;k++){
 let u=r()*Math.PI*2,v=r()*Math.PI*2,z=(22+9*Math.cos(v)),X=z*Math.cos(u),Y=z*Math.sin(u)*.65+9*Math.sin(v)
 g.globalAlpha=.24+r()*.71;dot(g,x+X*(1-a)+a*G()*17,88+Y*(1-a)+X*.34+a*G()*17,.42+r()*.88,k%3?C:'#b4edff')
 }g.globalAlpha=1;if(j<4)txt(g,'→',x+36,92,'#6d879c',13)}}
 else if(i===1||i===3){
 for(let j=0;j<3;j++){
 let x=[150,237,183][j],s=[39,29,23][j],h=[62,49,85][j]
 let p=seq(321,k=>[30+k,132-h*Math.exp(-.5*((k+30-x)/s)**2)])
 let b=g.createLinearGradient(0,50,0,136);b.addColorStop(0,['#42a5ff99','#46dfcb99','#8cabffbb'][j]);b.addColorStop(1,'#4d85ff05')
 line(g,p,[C,'#4fdcc9','#a0ccff'][j],1.7);g.fillStyle=b;g.fill();line(g,[[x,132],[x,132-h]],'#aec6ff77',1,[3,3]);dot(g,x,132-h,3,'#c9efff')}
 line(g,[[25,132],[355,132]])}
 else if([2,4,9,11].includes(i)){
 for(let j=0;j<28;j++){g.globalAlpha=r()*.8+.18;let a=j/27
 let pts=seq(140,k=>[40+2.15*k,48+79*a+28*Math.sin(k/22+a*3.1)*Math.sin(k/44)])
 line(g,pts,j<14?C:'#67b7ff',1);let [x,y]=pts[Math.floor(r()*140)];dot(g,x,y,1+r()*1.7,'#ccd9ff')}}
 else{
 for(let j=0;j<7;j++){let x=45+j*47,h=i===5?26+Math.abs(j-3)*14:29+18*Math.cos(j*2)
 if(j<3)line(g,[[x,87-h/2],[x,26+j*9],[380-x,26+j*9],[380-x,87-h/2]],C+'aa',1,[3,3])
 if(j<6)line(g,[[x,90],[x+47,90]],C)
 for(let k=0;k<3;k++){let a=x-10+k*5;g.fillStyle='#131f38';g.fillRect(a,87-h/2-k*3,15,h);g.fillStyle=C+'44';g.fillRect(a,87-h/2-k*3,15,h);g.strokeStyle=C;g.strokeRect(a,87-h/2-k*3,15,h)}}}
}

