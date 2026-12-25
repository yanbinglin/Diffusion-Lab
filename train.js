function training(){
const container=document.createElement('section');container.className='lab';container.id='trainer'
container.innerHTML='<small>LIVE TRAINING　/　浏览器实训</small><h3>亲手训练一个双峰去噪器</h3><p>目标数据集中在 −1 和 +1 附近。点击训练，让一个 161 参数的网络从带噪标量和噪声角度预测 ε，再从固定的 768 个高斯样本出发做 24 步确定性 DDIM 采样。</p><canvas aria-label="双峰目标分布和当前生成样本直方图"></canvas><div class="stat"></div><div class="actions"><button class="btn primary" id="train">开始训练</button><button class="btn" id="batch">训练 100 步</button><button class="btn" id="clearNet">重新初始化</button></div><p>本机 JavaScript 实时更新权重，无需 GPU。蓝线为目标密度，青色柱为生成样本，图外样本单独计数。批次损失会波动，比较训练前后双峰位置与中间区域的残留。切换页面后权重重置。</p><details><summary>展开训练细节与采样公式</summary><p>每批 64 个样本，等概率从两个标准差 0.1 的高斯峰采样。角度在 0 到 π/2 均匀抽取。输入为带噪值、cos θ 和 sin θ，经 32 个 tanh 隐单元输出一个噪声预测。反向传播最小化均方误差，Adam 学习率 0.008。这里用角度日程，和下方 Python 代码的时间采样略有区别。</p>'+math('x_\\theta=\\cos\\theta\\,x_0+\\sin\\theta\\,\\epsilon',true)+'<p>采样从 1.54 弧度开始，近似用标准高斯初始化，避开除零端点。每步先估计原始值，再用同一预测噪声合成下一个较小角度的状态。绿色柱按全体样本计密度，过高的柱顶裁切。</p></details>'
$('.lab').after(container)
const g=ctx(container.querySelector('canvas'),680,260),N=32,M=5*N+1,B=64,zeros=()=>new Float64Array(M),w=zeros(),grad=zeros(),mu=zeros(),v=zeros(),h=new Float64Array(N),btn=$('#train')
let steps=0,loss=0,r,playing=false,frame
function init(){r=rng(53);w.fill(0);mu.fill(0);v.fill(0);for(let j=0;j<N;j++){let k=5*j;for(let q=0;q<4;q++)w[k+q]=gaussian(r)*.78;w[k+4]=gaussian(r)*.08}steps=0;loss=0;plot()}
function predict(x,a,b){
let y=w[M-1];for(let j=0,k=0;j<N;j++,k+=5){h[j]=Math.tanh(x*w[k]+a*w[k+1]+b*w[k+2]+w[k+3]);y+=w[k+4]*h[j]}return y}
function step(){
grad.fill(0);let err=0
for(let n=0;n<B;n++){
let z=(r()<.5?-1:1)+.1*gaussian(r),t=r()*Math.PI/2,a=Math.cos(t),b=Math.sin(t),e=gaussian(r),x=a*z+b*e,delta=predict(x,a,b)-e
err+=delta*delta;let d=2*delta/B;grad[M-1]+=d
for(let j=0,k=0;j<N;j++,k+=5){let f=d*w[k+4]*(1-h[j]*h[j]);grad[k]+=f*x;grad[k+1]+=f*a;grad[k+2]+=f*b;grad[k+3]+=f;grad[k+4]+=d*h[j]}}
loss=steps?.96*loss+.04*err/B:err/B;steps++
let rate=.008*Math.sqrt(1-.999**steps)/(1-.9**steps)
for(let k=0;k<M;k++){mu[k]=.9*mu[k]+.1*grad[k];v[k]=.999*v[k]+.001*grad[k]**2;w[k]-=rate*mu[k]/(Math.sqrt(v[k])+1e-8)}
}
function plot(){
let rr=rng(92),counts=new Array(80).fill(0),outside=0,near=0
for(let n=0;n<768;n++){
let x=gaussian(rr)
for(let j=24;j>=1;j--){let t=1.54*j/24,u=1.54*(j-1)/24,a=Math.cos(t),b=Math.sin(t),e=predict(x,a,b);x=(x-b*e)/a*Math.cos(u)+Math.sin(u)*e}
let k=Math.floor((x+2)*20);if(k<0||k>=80)outside++;else counts[k]++;if(Math.abs(Math.abs(x)-1)<.25)near++}
g.clearRect(0,0,680,260);txt(g,'目标密度',225,25,blue,17);txt(g,'生成样本',440,25,mint,17)
for(let i=0;i<=4;i++){txt(g,i-2,40+i*150,245,grey,16);line(g,[[40+i*150,39],[40+i*150,220]],'#213448')}
counts.forEach((n,i)=>{let y=Math.min(178,n/38.4*70);g.fillStyle='#47dacbb9';g.fillRect(40+7.5*i,220-y,6.4,y)})
line(g,seq(601,k=>[40+k,220-70*1.99471*Math.exp(-50*(Math.abs(k/150-2)-1)**2)]),blue,2.7)
container.querySelector('.stat').textContent='更新 '+steps+' 步　平滑 MSE '+(steps?loss.toFixed(4):'—')+'　距峰 < 0.25：'+(near/7.68).toFixed(1)+'%　图外 '+outside
}
function pause(){playing=false;cancelAnimationFrame(frame);btn.textContent=steps?'继续训练':'开始训练'}
function loop(){if(!container.isConnected)return pause();for(let k=0;k<25;k++)step();plot();if(steps%2500===0)return pause();frame=requestAnimationFrame(loop)}
btn.onclick=()=>{if(playing)return pause();playing=true;btn.textContent='暂停训练';loop()}
$('#batch').onclick=()=>{pause();for(let i=0;i<100;i++)step();plot()}
$('#clearNet').onclick=()=>{init();pause()};init()
}
