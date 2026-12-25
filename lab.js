const settings=[
[['扩散步 t',0,1000,320,5],['噪声种子',1,20,7]],
[['观测 x₂',-1,2,.8,.01],['转移方差 β₂',.01,.6,.1,.01]],
[['标准差 σ',.35,2.3,.85,.05],['探针位置',-4,4,.7,.05]],
[['扩散步 t',1,999,500],['预测偏差',0,.1,.02,.001]],
[['积分步数',1,24,4],['算法',0,1,0,1,['Euler','Heun']]],
[['特征图边长',16,64,32,16],['图块边长',0,3,1,1,['2','4','8','16']]],
[['压缩倍率',0,4,2,1,['1×','2×','4×','8×','16×']]],
[['引导强度 s',0,4,1.8,.05]],
[['图像噪声',0,100,100],['文本噪声',0,100,0]],
[],[],
[['路径时间 τ',0,1,.6,.01],['起点 z',-2,2,1.4,.1]]
]
const mint='#63e4cd',blue='#7eadff',gold='#ffb472',grey='#7b91ac'
function labUI(i){if(i===9||i===10)return workshopUI(i);return '<div class="lab"><div class="split"><small>LAB '+num(i)+'　'+lessons[i].lab+'</small><div class="row" style="gap:18px"><button class="tool" id="run">▷ 播放</button><button class="tool" id="reset">↻ 重置</button></div></div><canvas id="demo" role="img" aria-label="'+lessons[i].lab+'"></canvas><div id="values" class="stat" aria-live="off"></div>'+settings[i].map(([s,l,h,d,step=1,opts],j)=>'<div class="controls"><label>'+s+(opts?'<select aria-label="'+s+'">'+opts.map((x,k)=>'<option value="'+k+'" '+(k===d?'selected':'')+'>'+x+'</option>').join('')+'</select>':'<input type="range" aria-label="'+s+'" min="'+l+'" max="'+h+'" value="'+d+'" step="'+step+'"><output>'+d+'</output>')+'</label></div>').join('')+'</div>'}
function experiment(i){if(i===9||i===10)return workshop(i);
 let c=document.querySelector('#demo'),g=ctx(c,680,260),inputs=[...document.querySelectorAll('.controls input,.controls select')],btn=document.querySelector('#run'),id
 let say=s=>document.querySelector('#values').textContent=s
 function stop(){clearInterval(id);id=null;btn.textContent='▷ 播放'}
 function draw(){
 let [a,b,m]=inputs.map(x=>{if(x.nextElementSibling)x.nextElementSibling.value=x.value;return +x.value})
 g.clearRect(0,0,680,260)
 let path=(fn,col=mint,start=38,end=642,thick=2,dash=[])=>line(g,seq(end-start+1,k=>[k+start,fn(k+start)]),col,thick,dash)
 let T=(s,x,y,col,sz=16)=>txt(g,s,x,y,col,sz),P=(x,y,r=5,col=mint)=>dot(g,x,y,r,col)
 let arrow=(x,y,u,v,col=mint)=>{let t=Math.atan2(v-y,u-x);line(g,[[x,y],[u,v]],col,2);for(let j of [-1,1])line(g,[[u,v],[u-9*Math.cos(t+j*.45),v-9*Math.sin(t+j*.45)]],col,2)}
 let grid=()=>{for(let j=0;j<=10;j++)line(g,[[40+j*60,36],[40+j*60,220]],'#162939');for(let j=0;j<=4;j++)line(g,[[40,36+46*j],[640,36+46*j]],'#203449')}
 if(i===0||i===6){
 let r=rng(300+(b||0)),A=[],B=[],F=[],n=128
 for(let y=0;y<n;y++)for(let x=0;x<n;x++){
 let d=Math.hypot(x-64,y-64),sky=.14+.22*y/128,terrain=y>78+14*Math.cos(x/16)+5*Math.sin(x/7),moon=Math.hypot(x-79,y-40)<20
 let val=moon?.97:terrain?.15+.2*Math.cos(.3*x+.7*y)**2:sky
 if(i===6&&x%12<2&&y>52)val=.88
 A.push(val)}
 let labels,src,ab=1
 if(i===0){for(let k=0;k<a;k++)ab*=1-(.0001+.0199*k/999)
 B=A.map(()=>gaussian(r));F=A.map((v,k)=>.5+Math.sqrt(ab)*(v-.5)+.5*Math.sqrt(1-ab)*B[k])
 labels=['原图 x₀','固定噪声 ε','带噪状态 xₜ'];src=[A,B.map(x=>.5+.5*x),F];say('信号系数 '+Math.sqrt(ab).toFixed(4)+'　噪声系数 '+Math.sqrt(1-ab).toFixed(4)+'　累计方差 '+(1-ab).toFixed(4))}
 if(i===6){let f=2**a;for(let y=0;y<n;y+=f)for(let x=0;x<n;x+=f){
 let sum=0;for(let j=0;j<f;j++)for(let k=0;k<f;k++)sum+=A[(y+j)*n+x+k]
 for(let j=0;j<f;j++)for(let k=0;k<f;k++)B[(y+j)*n+x+k]=sum/f**2}
 F=A.map((v,k)=>Math.abs(v-B[k]));labels=['原图 128²','压缩后放大','绝对误差 × 3'];src=[A,B,F.map(x=>3*x)];say('空间网格 '+n/f+' × '+n/f+'　平均绝对误差 '+(F.reduce((x,y)=>x+y)/n**2).toFixed(4))}
 src.forEach((data,j)=>{let cc=document.createElement('canvas');cc.width=n;cc.height=n;let z=cc.getContext('2d'),im=z.createImageData(n,n)
 data.forEach((v,k)=>{let t=Math.min(1,Math.max(v,0));im.data.set([t*206,t*239,t*255,255],k*4)})
 z.putImageData(im,0,0);g.imageSmoothingEnabled=false;g.drawImage(cc,23+j*220,18,194,194);T(labels[j],120+j*220,242,[grey,blue,mint][j])})
 }
 if(i===1){grid();let h=Math.sqrt(.95),q=a/Math.sqrt(1-b),p=(1-b)/b,u=(h*20+q*p)/(20+p),sd=1/Math.sqrt(20+p)
 let lo=Math.min(-.1,q-.65),hi=Math.max(1.9,q+.65)
 ;[[h,Math.sqrt(.05),blue,'历史'],[q,1/Math.sqrt(p),gold,'测量'],[u,sd,mint,'后验']].forEach(([z,s,col,l],j)=>{
 path(x=>218-165*sd/s*Math.exp(-.5*((lo+(x-40)/600*(hi-lo)-z)/s)**2),col,40,640)
 T(l+' '+z.toFixed(3),145+190*j,25,col)})
 for(let j=0;j<=5;j++)T((lo+j*(hi-lo)/5).toFixed(2),40+j*120,244)
 say('精度 20 + '+p.toFixed(2)+'　后验均值 '+u.toFixed(4)+'　后验方差 '+(sd*sd).toFixed(5))}
 if(i===2){grid();let f=(x,m)=>Math.exp(-.5*((x-m)/a)**2),score=x=>(1.5*Math.tanh(1.5*x/a**2)-x)/a**2,y=x=>195-105*(f(x,-1.5)+f(x,1.5))
 path(k=>y((k-340)/70),blue);for(let x=-4;x<=4;x+=.4){let k=340+x*70;if(Math.abs(score(x))>.01)arrow(k,215,k+21*Math.tanh(score(x)),215)}
 let x=340+b*70;P(x,y(b));line(g,[[x,y(b)],[x,215]],mint,1,[4,4]);T('蓝线 · 相对密度　　 青色箭头 · 得分方向',340,25);T('−4',60,246);T('0',340,246);T('4',620,246);say('s(x) = '+score(b).toFixed(4)+'　'+(Math.abs(score(b))<.001?'局部驻点':score(b)>0?'向右上升':'向左上升'))}
 if(i===3){grid();let l=1,cos=t=>(Math.cos((t/1000+.008)/1.008*Math.PI/2)/Math.cos(.008/1.008*Math.PI/2))**2,d=[1];for(let j=1;j<=1000;j++)d.push(d[j-1]*(1-.0001-.0199*(j-1)/999))
 let x=40+a*.6;line(g,[[x,36],[x,220]],grey)
 ;[t=>d[t],cos].forEach((f,j)=>{let col=j?mint:blue;path(k=>220-184*f(Math.round((k-40)/.6)),col,40,640);P(x,220-184*f(a),4,col);T((j?'余弦':'线性 β')+' · 信号功率 '+f(a).toFixed(4),170+j*330,25,col)})
 T('0',40,246);T('1000',630,246);say('线性 / 余弦　SNR '+[d[a],cos(a)].map(q=>(q/(1-q)).toPrecision(3)).join(' / ')+'　原图误差幅值 '+[d[a],cos(a)].map(q=>(b*Math.sqrt((1-q)/q)).toPrecision(3)).join(' / '))}
 if(i===4){grid();let y=1,ps=[[40,50]];path(k=>130-80*Math.exp(-(k-40)/300),grey,40,640,2,[5,4]);for(let j=1;j<=a;j++){y*=1-2/a+(b?2/a**2:0);ps.push([40+j*600/a,130-y*80])}
 line(g,ps,mint,2);ps.forEach(p=>P(...p,4));T('虚线 · 解析解　　 实线 · '+(b?'Heun':'Euler'),340,24);T('0',40,243);T('1',640,243)
 say('NFE '+a*(1+b)+'　估计 '+y.toFixed(5)+'　真值 0.13534　绝对误差 '+Math.abs(y-Math.exp(-2)).toFixed(5))}
 if(i===5){let f=2**(b+1),n=a/f
 for(let j=0;j<n;j++)for(let k=0;k<n;k++){g.fillStyle='hsl('+(172+50*j/n)+' 64% '+(27+31*Math.sin((k+j)/n*5)**2)+'%)';g.fillRect(90+184*j/n,20+184*k/n,184/n-1,184/n-1)}
 arrow(300,110,361,110)
 for(let j=0;j<Math.min(n*n,14);j++)for(let k=0;k<9;k++){g.fillStyle='hsl('+(190+47*Math.sin(k+j))+' 62% '+(34+18*Math.sin(k*j))+'%)';g.fillRect(389+24*k,21+13*j,22,11)}
 T(n+' × '+n+' 分块',182,236);T('token 序列（节选）',496,236);say('N = '+n*n+'　单头注意力矩阵 '+n*n+' × '+n*n+'　共 '+(n**4).toLocaleString()+' 个元素')}
 if(i===7){grid();let e=[[.4,.1,grey,'空条件'],[.55,.35,blue,'条件'],[.4+.15*a,.1+.25*a,mint,'组合']]
 e.forEach(([x,y,col,l],j)=>{arrow(70,214,70+x*460,214-y*147,col);T(l,170+j*164,25,col)})
 say('预测向量 ('+(.4+.15*a).toFixed(3)+', '+(.1+.25*a).toFixed(3)+')　'+(a>1?'沿条件差值外推':a===1?'纯条件预测':'两分支插值'))}
 if(i===8){grid();let x=40+a*6,y=220-b*1.84;line(g,[[40,y],[x,y],[x,220]],mint,1.5,[4,3]);P(x,y,7)
 T('图生文',75,25,blue);T('联合生成',596,25,blue);T('清晰图文',84,244);T('文生图',602,244);T('图像噪声 →',340,244);T('文本噪声 ↑',340,25)
 say(a===0&&b===0?'两路均已观测':a===0?'图像固定，文本待恢复':b===0?'文本固定，图像待恢复':'两路均有噪声，可协同更新')}
 if(i===11){grid();let v=t=>Math.sqrt((1-t)**2+t*t),x=40+a*600
 for(let j=-2;j<=2;j+=.5)path(k=>128-43*j*v((k-40)/600),'#274254',40,640,1)
 for(let [f,col] of [[t=>b*(1-t)-1.6*t,gold],[t=>b*v(t),mint]]){path(k=>128-43*f((k-40)/600),col,40,640,2.5);P(x,128-43*f(a),5,col)}
 T('橙 · 独立端点示例　　　 青 · 平均场轨迹',340,24);T('噪声',48,246);T('数据',626,246);say('插值 '+(b*(1-a)-1.6*a).toFixed(3)+'　边缘流 '+(b*v(a)).toFixed(3)+'　总体标准差 '+v(a).toFixed(3))}
 }
 inputs.forEach(x=>x.oninput=()=>{stop();draw()})
 document.querySelector('#reset').onclick=()=>{stop();inputs.forEach((x,j)=>x.value=settings[i][j][3]);draw()}
 btn.onclick=()=>{if(id)return stop();let x=inputs[0],[,l,h,,step=1,opts]=settings[i][0],v=l,s=Math.max(step,(h-l)/110);btn.textContent='Ⅱ 暂停'
 id=setInterval(()=>{if(!c.isConnected)return stop();x.value=Math.min(h,+(l+Math.round((v-l)/step)*step).toFixed(5));draw();if(v>=h)stop();v=Math.min(v+s,h)},Math.max(35,3500*step/(h-l)))}
 draw()
}

