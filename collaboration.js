// The timeline computes local costs. Metric panels read the exported experiment tables.
function workshopUI(i){
const title='<div class="lab workshop"><div class="split"><small>LAB '+num(i)+'　'+lessons[i].lab+'</small><button id="reset" class="tool">↻ 重置</button></div>'
if(i===9)return title+'<p>目标单元 00:10–00:20 · 学生在核查智能体给出的“论据 B”。以 15 秒为中心，判断哪条视频证据属于本单元。</p><canvas id="timeline" role="img" aria-label="四路事件的时间轴和两个视频候选"></canvas><div id="selected" class="stat"></div><div class="controls"><label>视频时钟校正量（秒）<input id="lag" type="range" min="0" max="8" step=".5" value="0"><output>0</output></label></div><div class="controls"><label>对象不符代价（秒）<input id="penalty" type="range" min="0" max="8" step=".5" value="0"><output>0</output></label></div><div class="actions"><button class="btn" id="auto">▷ 演示两步校正</button><button class="btn" id="bad">模拟对象标错</button></div><p id="why"></p><small>手工示例 · 与下章批量实验分开</small></div>'
return title+'<p>切换对齐方式和模态，比较同一批 576 个模拟单元。每个组合都重新训练了分类器。取消勾选模拟移除可用特征。</p><div class="controls"><label>对齐规则<select id="align"><option value="raw">原始时间最近</option><option value="clock">时钟校正</option><option value="semantic" selected>校时 + 任务对象</option></select></label></div><div class="choices">'+['文本 T','语音 S','视频 V','日志 L'].map((s,j)=>'<label><input type="checkbox" checked value="'+'TSVL'[j]+'">'+s+'</label>').join('')+'</div><div id="bars"></div><div class="stat" id="diff"></div><p id="comment"></p><div class="actions"><button class="btn" id="ablate">▷ 逐路消融</button><button class="btn" id="download">导出对比 CSV ↓</button></div><details open><summary>文本临时缺失时，扩散补全有用吗？</summary><p>下面固定四路分类器，用语音、视频和日志推断被遮住的文本特征。这个实验只用“校时 + 任务对象”，与上方重训实验独立。</p><div class="controls"><label>替代策略<select id="fill"><option value="train_mean">训练集均值</option><option value="conditional_mean">解析条件均值</option><option value="DDIM_1">DDIM 1 步</option><option value="DDIM_5">DDIM 5 步</option><option value="DDIM_20" selected>DDIM 20 步</option><option value="DDIM_50">DDIM 50 步</option></select></label></div><div class="stat" id="impute"></div><p>RMSE 衡量特征偏差，Macro-F1 衡量四类行为的平均识别表现。补出相似向量不代表恢复了学生原话。补全内容不能充当干预证据。</p></details><small>本地实验结果 · 合成数据 · 首组试验</small></div>'
}
function workshop(i){
let timer
function cancel(){clearInterval(timer);timer=null}
if(i===9){
 let lag=$('#lag'),penalty=$('#penalty'),bad=false
 function paint(){
 let c=$('#timeline'),g=ctx(c,680,312),X=t=>105+t*18
 let l=+lag.value,k=+penalty.value;lag.nextElementSibling.value=l;penalty.nextElementSibling.value=k
 const points=[['文本',12,'要求核查 B'],['语音',16,'“出处呢？”'],['视频',18-l,bad?'候选① B':'候选① A'],['视频',23-l,bad?'候选② A':'候选② B'],['日志',18,'打开来源 B']]
 let cost1=Math.abs(18-l-15)+(bad?0:k),cost2=Math.abs(23-l-15)+(bad?k:0)
 let pick=cost1<=cost2?2:3
 g.fillStyle='#103139';g.fillRect(X(10),30,180,251)
 for(let j=0;j<=30;j+=5){line(g,[[X(j),32],[X(j),283]],j===15?mint:'#2d445a',1,[4,3]);txt(g,j+'s',X(j),22,grey,16)}
 points.forEach(([s,t,z],j)=>{let y=56+j*51,col=j===pick?mint:j===2||j===3?gold:blue
 line(g,[[105,y],[645,y]],'#34445b');txt(g,s,55,y+6,col,18);dot(g,X(t),y,7,col);txt(g,z,X(t)+15,y-8,col,16,'left')})
 txt(g,'目标活动单元',X(15),303,mint,16)
 $('#selected').textContent='代价 ① '+cost1+' s　② '+cost2+' s　→ 选择 '+(pick===2?'①':'②')+(cost1===cost2?'（同分取首条）':'')
 $('#why').textContent=(bad?'候选的对象标签被调换了。':'同步脉冲显示视频设备快了 6 秒。')+(pick===3?'选中真值②。这个片段与打开来源 B 的操作相邻。':'误选①。看起来最近的动作可能仍在处理上一条论据。')+' 试试校正 6 秒，对象代价 4 秒。'
 }
 lag.oninput=penalty.oninput=()=>{cancel();paint()}
 $('#bad').onclick=()=>{bad=!bad;$('#bad').textContent=bad?'恢复对象标注':'模拟对象标错';paint()}
 function reset(){cancel();lag.value=penalty.value=0;bad=false;$('#bad').textContent='模拟对象标错';paint()}
 $('#reset').onclick=reset;$('#auto').onclick=()=>{reset();let n=0;timer=setInterval(()=>{if(!lag.isConnected)return cancel();n++;if(n<=12)lag.value=n/2;else penalty.value=(n-12)/2;paint();if(n===20)cancel()},190)}
 paint();return
}
const checks=[...document.querySelectorAll('.choices input')],align=$('#align'),fill=$('#fill')
function bars(){
 let key=checks.filter(x=>x.checked).map(x=>x.value).join('')
 checks.forEach(x=>x.disabled=key.length===1&&x.checked)
 let scores=collabData.metrics.filter(d=>d.alignment===align.value),rows=scores.filter(d=>d.streams===key),base=scores.find(x=>x.streams==='TSVL'&&x.fusion==='joint')
 let joint=rows.find(d=>d.fusion==='joint'),delta=+joint.macro_f1-base.macro_f1
 let labels={early:'早期拼接',late:'后期平均',shared:'仅共享',private:'仅特有',joint:'共享＋特有'}
 $('#bars').innerHTML=rows.map(d=>'<div class="meter"><span>'+labels[d.fusion]+'</span><div><i style="width:'+100*d.macro_f1+'%;background:'+(d.fusion==='joint'?mint:blue)+'"></i></div><b>'+Number(d.macro_f1).toFixed(4)+'</b></div>').join('')
 $('#diff').textContent='组合 '+key+'　联合表征相对四路 '+(delta>=0?'+':'')+delta.toFixed(4)+'　最近类中心 F1 '+Number(joint.centroid_f1).toFixed(4)
 $('#comment').textContent='上图为宏平均 F1，横轴 0–1。四路事件总体匹配率 '+(100*base.match_rate).toFixed(2)+'%。'+(key==='TSVL'?'逐路取消勾选，观察剩余证据能否替代被移除的一路。':'分数变化取决于当前模态组合和预设的信噪比，不能推断学生特征的重要性。')
}
function impute(){let d=collabData.missing.find(x=>x.method===fill.value);$('#impute').textContent='文本 RMSE '+Number(d.text_rmse).toFixed(4)+'　样本离散度 '+Number(d.draw_sd).toFixed(4)+'　Macro-F1 '+Number(d.macro_f1).toFixed(4)}
function reset(){cancel();align.value='semantic';checks.forEach(x=>x.checked=true);fill.value='DDIM_20';bars();impute()}
;[align,...checks].forEach(x=>x.onchange=()=>{cancel();bars()});fill.onchange=impute;$('#reset').onclick=reset
$('#ablate').onclick=()=>{cancel();let j=0;function tick(){if(!align.isConnected)return cancel();checks.forEach((x,k)=>x.checked=j!==k);bars();if(j++===4)cancel()}tick();timer=setInterval(tick,1500)}
$('#download').onclick=()=>{let d=collabData.metrics;let csv=[Object.keys(d[0]).join(','),...d.map(x=>Object.values(x).join(','))].join('\n');let a=document.createElement('a');a.href=URL.createObjectURL(new Blob([csv],{type:'text/csv'}));a.download='collaboration_metrics.csv';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000)}
reset()
}

