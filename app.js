const $=s=>document.querySelector(s),main=$('main'),num=i=>String(i+1).padStart(2,'0')
const icons={arrow:'M4 12h16m-6-6 6 6-6 6',search:'M18 10a8 8 0 1 1-16 0 8 8 0 1 1 16 0m-2 6 6 6',saved:'M6 3h12v18l-6-4-6 4z',play:'M8 5l11 7-11 7z',pause:'M8 5v14m8-14v14',book:'M12 6Q8 3 2 5v15q6-2 10 1 4-3 10-1V5q-6-2-10 1v15',lab:'M9 3h6m-5 0v7l-6 9q-1 2 2 2h12q3 0 2-2l-6-9V3M7 15h10',doc:'M5 2h10l4 4v16H5zM9 11h6m-6 4h6M14 2v5h5',clock:'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M12 7v5l3 2',map:'M3 4h6v5H3zm12 11h6v5h-6zM9 6h9v9M6 9v9h9'}
function icon(k,size=18){return '<svg width="'+size+'" height="'+size+'" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" fill="'+(k==='play'?'currentColor':'none')+'"><path d="'+icons[k]+'"/></svg>'}
$('#logo').innerHTML=seq(42,j=>{let t=j*2.4,r=2.7*Math.sqrt(j);return '<circle cx="'+(20+r*Math.sin(t))+'" cy="'+(20+r*Math.cos(t))+'" r="'+(2.25-j*.031)+'" fill="'+(j%4?'#65e5cc':'#6db4f9')+'"/>'}).join('')
const pages=['home','labs','arch','papers','notes'],titles=['学习路径','交互实验','架构演进','论文库','学习笔记'],cats=['全部','基础原理','模型设计','多模态与前沿'],noteNames=[...extension.titles],notes=[...extension.notes]
$('nav').innerHTML=pages.map((p,i)=>'<a href="#'+p+'">'+titles[i]+'</a>').join('')
$('#search').innerHTML=icon('search')+'<span>搜索</span><kbd>/</kbd>';$('#saved').innerHTML=icon('saved',21)
let progress={done:[],fav:[],last:0};try{Object.assign(progress,JSON.parse(localStorage.diffusionEdu||localStorage.diffusionV1||'{}'))}catch{}
function save(){try{localStorage.diffusionEdu=JSON.stringify(progress)}catch{}}
if(!progress.educationRevision){progress.educationRevision=1;progress.fav=progress.fav.filter(k=>![26,48].includes(k));progress.done=progress.done.filter(k=>![9,10].includes(k));save()}
function tabs(items,id,idx=0){return '<div class="tabs" id="'+id+'">'+items.map((s,j)=>'<button class="'+(idx===j?'on':'')+'" data-i="'+j+'">'+s+'</button>').join('')+'</div>'}
function bind(id,fn){$('#'+id).onclick=e=>{let t=e.target.closest('button');if(!t)return;$('#'+id).querySelectorAll('button').forEach(x=>x.classList.toggle('on',x===t));fn(+t.dataset.i)}}
function header(label,h,p){return '<div class="head"><div class="eyebrow">'+label+'</div><h1>'+h+'</h1><p>'+p+'</p></div>'}
function home(labs){
let j=progress.last
main.innerHTML=(labs?'':'<section class="hero"><div class="wrap"><div class="intro"><div class="eyebrow">DIFFUSION MODELS　/　交互学习指南</div><h1>从噪声到<em>生成</em></h1><p>探索扩散模型的原理与演进。从第一次加噪出发，<br class="wide">走向协作学习中的多模态对齐与融合。</p><div class="actions"><a class="btn primary" href="#lesson/'+j+'">'+(j||progress.done.length?'继续学习':'开始学习')+icon('arrow')+'</a><a class="btn" href="#labs">'+icon('lab')+'探索实验</a></div><div class="meta"><span>'+icon('book',16)+'12 个章节</span><span>'+icon('lab',16)+'12 个实验</span><span>'+icon('doc',16)+'52 篇论文</span></div></div><div class="viz"><canvas id="hero" title="粒子聚合示意 · 仅演示从噪声到结构的变化，不运行神经网络"></canvas><div class="row player"><button class="play" id="play" aria-label="播放或暂停"></button><span>噪声</span><input id="noise" dir="rtl" aria-label="噪声时间" type="range" min="0" max="1000" value="38"><span>数据</span><span id="time"></span></div></div></div></section>')+'<div class="wrap section">'+(labs?header('INTERACTIVE LABS','交互实验','拖动参数或播放动画，观察每一步的计算结果。实验使用解析分布和合成样本，首页蝴蝶为粒子示意。'):'')+'<div class="split"><h2>'+(labs?'实验目录':'学习路径')+' <span class="count">'+progress.done.length+' / 12 已完成</span></h2>'+tabs(cats,'filter')+'</div><div class="studyroute">协作学习专题　<a href="#lesson/9">① 跨模态时间对齐 →</a><a href="#lab/10">② 融合与消融实验 →</a><a href="#arch/7">③ 识别流程图 →</a></div><div class="grid"></div></div>'
function cards(n){
$('.grid').innerHTML=lessons.map((l,i)=>n&&n!==1+Math.floor(i/4)?'':'<a href="#'+(labs?'lab':'lesson')+'/'+i+'" class="card" style="--tone:'+colors[i]+'"><div class="art"><canvas data-art="'+i+'"></canvas><small>'+(labs?'LAB ':'CH. ')+num(i)+'</small><span class="tag">'+(progress.done.includes(i)?'✓ 已完成':['基础','进阶','研究'][Math.floor(i/4)])+'</span></div><div class="cardbody"><h3>'+(labs?l.lab:l.title)+'</h3><p>'+(labs?l.body.split('!')[1].split('\n')[0]:l.brief)+'</p><div class="row">'+icon(labs?'book':'lab',16)+(labs?l.title:l.lab)+'<span class="end">'+icon('arrow',20)+'</span></div></div></a>').join('')
document.querySelectorAll('[data-art]').forEach(c=>art(c,+c.dataset.art))}
cards(0);bind('filter',cards);if(!labs)hero()
}
function math(s,block=false){return katex.renderToString(s,{displayMode:block,throwOnError:false,strict:false})}
function inline(s){return s.replace(/\$([^$]+)\$/g,(_,x)=>math(x))}
function escapeHTML(s){return s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')}
function refs(l){return '<div class="refs">'+l.refs.map(k=>'<a href="'+papers[k].url+'" target="_blank" rel="noopener">'+papers[k].name+' ↗</a>').join('')+'</div>'}
function lesson(i,solo){
let l=lessons[i],t=l.test,prev=i?'<a href="#lesson/'+(i-1)+'">← 上一章</a>':'<a href="#home">← 学习路径</a>'
progress.last=i;save()
let menu='<aside><small>'+(solo?'实验目录':'学习路径')+'</small>'+lessons.map((q,j)=>'<a class="'+(j===i?'on':'')+'" href="#'+(solo?'lab':'lesson')+'/'+j+'">'+(progress.done.includes(j)?'✓ ':num(j)+'　')+(solo?q.lab:q.title)+'</a>').join('')+'</aside>'
let body=l.body.trim().split('\n').map(s=>s[0]==='#'?'<h2>'+s.slice(1)+'</h2>':s[0]==='='?'<div class="formula">'+math(s.slice(1),true)+'</div>':s[0]==='!'?labUI(i)+'<p>'+inline(s.slice(1))+'</p>':'<p>'+inline(s)+'</p>').join('')
let code=escapeHTML(l.code).replace(/\b(from|import|for|in|def|print|as|if|else|return|True|False)\b/g,'<b>$1</b>').replace(/(#.*)/g,'<i>$1</i>')
main.innerHTML='<div class="wrap layout">'+menu+'<article class="lesson"><div class="split"><small>'+(solo?'LAB':'CHAPTER')+'　'+num(i)+' / 12</small><a class="tool" href="#'+(solo?'labs':'home')+'">← 返回目录</a></div><h1>'+(solo?l.lab:l.title)+'</h1><p>'+l.brief+'</p>'+(i===0&&!solo?'<div class="refs"><a href="#note/'+noteNames.indexOf(topics[0])+'">零基础术语表 →</a><a href="#note/'+noteNames.indexOf(topics[2])+'">八周学习计划 →</a></div>':'')+(solo?labUI(i)+'<p>'+l.body.split('!')[1].split('\n')[0]+'</p><a class="btn primary" href="#lesson/'+i+'">学习本章原理与代码 →</a>':body+'<h2>动手验证</h2><div class="code"><div class="split"><span>Python 3 '+(i===4?'· 标准库':'· PyTorch')+'</span><button id="copy">复制代码</button></div><pre>'+code+'</pre></div><div class="panel quiz"><small>章节自测</small><h3>'+t[0]+'</h3><button class="btn">'+t[1]+'</button><button class="btn">'+t[2]+'</button><p id="answer"></p></div><h3>延伸阅读</h3>'+refs(l)+(extension.links[i] || '')+'<div class="split" style="margin-top:32px">'+prev+'<button class="btn" id="done">'+(progress.done.includes(i)?'✓ 已完成':'标为完成')+'</button><a class="btn primary" href="'+(i===11?'#papers':'#lesson/'+(i+1))+'">'+(i===11?'研究论文库':'下一章')+' →</a></div>')+'</article></div>'
let side=$('aside'),active=$('aside .on');side.scrollLeft=active.offsetLeft-side.offsetLeft-30;side.scrollTop=active.offsetTop-side.clientHeight/2
experiment(i);if(i===1)training();if(solo)return
$('#copy').onclick=async e=>{let b=e.currentTarget;try{await navigator.clipboard.writeText(l.code);b.textContent='✓ 已复制'}catch{let r=document.createRange();r.selectNodeContents($('pre'));window.getSelection().removeAllRanges();window.getSelection().addRange(r);b.textContent='已选中，按 Ctrl+C'} }
document.querySelectorAll('.quiz button').forEach((b,j)=>b.onclick=()=>{b.classList.add(j===+t[3]?'right':'wrong');$('#answer').textContent=(j===+t[3]?'正确。':'再想一想。')+t[4]})
$('#done').onclick=e=>{let d=progress.done,k=d.indexOf(i);if(k===-1)d.push(i);else d.splice(k,1);e.target.textContent=k===-1?'✓ 已完成':'标为完成';save();active.textContent=(k===-1?'✓ ':num(i)+'　')+l.title}
}
function library(){
main.innerHTML='<div class="wrap section">'+header('READING ROOM　/　52 PAPERS','论文库','从三篇综述入门，沿主题回到原始论文。研究条目按 arXiv 初稿年份排列，综述按出版年份。2026 年前沿条目以预印本为线索，未穷尽所有新作。')+'<a class="link" style="margin-bottom:16px" href="#note/'+noteNames.indexOf(topics[1])+'">三篇综述分节阅读指引 →</a><input class="filter" aria-label="筛选论文" placeholder="检索标题、年份、方法或应用…">'+tabs(['全部','三篇综述','基础原理','模型设计','多模态与前沿','2026','已收藏','协作学习'],'paperTabs')+'<div id="list"></div></div>'
let mode=0
function render(){let q=$('.filter').value.toLowerCase().trim()
let rows=papers.filter(p=>(!mode||mode===1&&p.id<3||mode>=2&&mode<=4&&p.id>=3&&Math.floor(p.lesson/4)===mode-2||mode===5&&p.year==='2026'||mode===7&&[6,10,26,48,50,51].includes(p.id)||mode===6&&progress.fav.includes(p.id))&&[p.year,p.name,p.desc,p.url].join(' ').toLowerCase().includes(q))
$('#list').innerHTML='<p class="muted" style="margin-top:22px">'+rows.length+' 条结果</p>'+rows.map(p=>'<div class="paper"><small>'+p.year+(p.id<3?' · 综述':'')+'</small><div><h3>'+p.name+'</h3><p>'+p.desc+'</p></div><a href="#lesson/'+p.lesson+'">第 '+num(p.lesson)+' 章</a><a target="_blank" rel="noopener" href="'+p.url+'">原文 ↗</a><button title="收藏论文" style="font-size:21px" data-id="'+p.id+'">'+(progress.fav.includes(p.id)?'★':'☆')+'</button></div>').join('')
}
$('#list').onclick=e=>{let v=e.target.dataset.id;if(v==null)return;let f=progress.fav,k=f.indexOf(+v);if(k===-1)f.push(+v);else f.splice(k,1);save();render()}
bind('paperTabs',i=>{mode=i;render()});$('.filter').oninput=render;render()
}
noteNames.push(...topics);notes.push(...guides)
function notebook(i){
if(i===undefined){main.innerHTML='<div class="wrap section">'+header('STUDY NOTES','学习笔记',extension.intro+'术语表、三篇综述阅读指引、八周计划和实验记录模板。')+noteNames.map((n,j)=>'<a class="paper" href="#note/'+j+'"><small>'+num(j)+'</small><div>'+n+'</div>阅读 →</a>').join('')+'</div>';return}
let blocks=[]
let raw=notes[i].replace(/```[\s\S]*?```|\$\$[\s\S]*?\$\$|\$[^$\n]+?\$/g,s=>{let d=s.startsWith('$$'),k=blocks.push(s[0]==='`'?marked.parse(s):math(s.slice(d?2:1,d?-2:-1),d));return 'ZZZBLOCK'+k+'ZZZ'})
main.innerHTML='<article class="wrap reading"><div class="head"><a class="link" href="#notes">← 笔记目录</a></div>'+marked.parse(raw).replace(/ZZZBLOCK(\d+)ZZZ/g,(_,j)=>blocks[j-1])+'</article>'
document.querySelectorAll('.reading a').forEach(a=>{a.target='_blank';a.rel='noopener'})
}
const models=[
['2020','DDPM','像素空间 · 反复调用同一个 U-Net','训练时构造带噪样本。采样时以整张噪声图起步，每次网络调用只给出一个预测，调度器负责更新状态。','带噪像素 下采样 瓶颈 上采样 噪声预测 采样器',5],
['2021','LDM','先换表示空间，再加入条件','将去噪循环移到较小的潜网格。文本通过交叉注意力进入 U-Net 的多个分辨率，解码器在循环结束后运行。','潜噪声 条件编码 交叉注意力 潜预测 采样器 解码器',13],
['2022','DiT','从多尺度卷积改为等长 token 序列','示例采用类别条件。时间与类别用于调制，图像块在多层自注意力中交互。网络末端把每个 token 投影回图块。','潜噪声 分块 调制 自注意力 拼回网格 采样器',23],
['2023','ControlNet','给既有生成器增加空间控制','以下只展开条件路径。冻结主干仍接收带噪潜变量和文本，空间分支向对应层注入多尺度残差。','空间条件 条件编码 可训练副本 零卷积 冻结主干 采样器',24],
['2023','UniDiffuser','单向条件扩展为双向生成','两个噪声时刻和两路状态共同输入网络。改变待更新的一侧，即可从联合分布任务转到条件分布任务。','两路输入 独立时间 联合骨干 双路预测 采样器',25],
['2024','MMDiT','分模态投影，共用注意力计算','图像和文本保留各自参数，在联合序列中相互读取。这里展示匹配直线流的生成路径，骨干与训练目标可以独立选择。','两路输入 分支投影 联合注意力 分支更新 速度预测 积分器',37],
['2025','RAE','更换潜空间的编码器','先训练重建路径，再训练扩散生成。推理时先在表征空间采样，再由对应解码器恢复像素。','训练图像 表征编码 高维潜量 DiT 解码器',45],
['项目','协作学习','四路证据如何进入行为识别','课程实验的设计示意。共享特征和模态特有特征分别处理，再合成为单元向量。补全只在输入缺失时启用，正式微调与干预尚未开展。','四路事件 时间与对象 共享证据 特有线索 可选补全 行为识别',51]]
const components={'带噪像素':'示例 B × 3 × 32 × 32。时间编码还会传入各残差块。','下采样':'空间边长逐级缩小，通道可增加。保留特征给上采样阶段作跳跃连接。','瓶颈':'低分辨率聚合全局上下文，可配置残差块和注意力。','上采样':'恢复空间尺寸，拼接对应编码层特征，减少位置损失。','噪声预测':'简化 DDPM 输出与输入图同形状的累计噪声估计。','采样器':'结合当前状态、预测和日程更新至较低噪声，再把输出送回去噪网络，直到结束。','潜噪声':'以压缩 8 倍为例，512² 像素图对应 64² 潜网格。生成从此网格上的随机噪声起步。','条件编码':'将文本变为 token，或将结构图下采样为可注入的特征。','交叉注意力':'图像查询与文本键计算相关度，再聚合文本值。每个空间位置能读取不同词。','潜预测':'输出潜空间而非 RGB 空间的预测，通道数取决于参数化。','解码器':'将采样完成的表示还原为像素。需使用与训练匹配的缩放和通道约定。','分块':'用步幅 p 的卷积做非重叠切块，得到 B × N × D。位置编码保留图块顺序。','调制':'时间和类别映射为偏移、缩放及残差门控参数。','自注意力':'图像块互相查询，注意力图为每头 N × N。块间共享全局上下文。','拼回网格':'每个 token 投影出对应块的全部预测值，按原顺序组装。','空间条件':'边缘、深度或姿态图。要与生成坐标系一致。','可训练副本':'复制预训练编码部分，学习如何把条件转换成多尺度控制信息。','零卷积':'以全零权重和偏置初始化，初始残差为零，训练后逐步产生影响。','冻结主干':'保留预训练权重并接收附加残差。冻结参数仍允许梯度经过运算传回条件分支。','两路输入':'将图像和文本分别编码。条件任务中保持观测端固定。','独立时间':'分别编码两个噪声等级，使同一模型识别不同生成方向。','联合骨干':'共同处理各模态 token，在共享上下文中学习依赖。','双路预测':'两套输出分别还原图像和文本表示的预测量。','分支投影':'分别生成 Q、K、V，映射到可拼接的注意力头维度。','联合注意力':'沿序列维拼接，图像可读取文字，文字也可读取图像。','分支更新':'按 token 数拆回，使用各自的残差和前馈网络。','速度预测':'预测状态随路径时间变化的方向，注意不同论文的时间正方向。','积分器':'用给定步长沿速度场推进，迭代至数据端，再解码。','训练图像':'训练时需要真实样本构造目标表征。','表征编码':'使用预训练视觉特征提取器，将语义先验带入潜空间。','高维潜量':'维度提高后需重新审视信号尺度、模型宽度和采样日程。','DiT':'在表征空间上训练生成模型，推理从相应形状的噪声开始。','四路事件':'独立活动锚点连接文本、语音、视频和交互日志。每路保留主体、任务对象和采集时间。','时间与对象':'先按同步事件校时，再用对象代价约束最近邻。保留证据索引，允许人工核查。','共享证据':'四路分别映射到四维可比语义槽，按可用模态求均值，避免重复拼接相同线索。','特有线索':'每路两个专属坐标，分别表示言语、声学、视觉和操作证据。特征槽为模拟定义。','可选补全':'当文本缺失时，用其余三路估计条件分布，比较 DDIM 候选均值和直接填充。标记推断来源。','行为识别':'拼接共享均值和专属坐标。完整输入为 12 维，用线性分类器输出四类得分。该接口可用于下一步比较多模态大模型。'}
function arch(){
main.innerHTML='<div class="wrap arch">'+header('MODEL ATLAS　/　2020 – 2026','架构演进','按初稿年份切换代表模型，最后一项为协作学习项目设计，点击组件查看它接收什么、改变什么。各图突出主要信息流，略去部分并行支路。')+'<div class="timeline" id="years">'+models.map(([y,n],i)=>'<button data-i="'+i+'"><small>'+y+'</small>'+n+'</button>').join('')+'</div><div id="machine"></div><h2>三条可组合的设计线索</h2><div class="panel"><h3>数据在哪里流动？</h3><p>像素 → 压缩潜变量 → 高维表征。先单独测编码和解码损失，再比较生成训练。</p><h3>信息如何交换？</h3><p>卷积与跳接 → 自注意力 → 分支联合注意力。区分空间尺度变化和模态间的读写权限。</p><h3>每一步预测什么？</h3><p>噪声、原图、旋转参数 v、流速度或区间平均速度。确定目标和时间约定后再选择求解器。</p></div></div>'
function pick(j){let [y,name,h,d,flow,k]=models[j],nodes=flow.split(' ')
$('#machine').innerHTML='<div class="panel"><small>'+y+' / '+name+'</small><h2>'+h+'</h2><p>'+d+'</p>'+diagram(j)+'<div class="nodes" id="nodes">'+nodes.map((n,j)=>'<button data-i="'+j+'">'+n+'</button>').join('<i>→</i>')+'</div><div class="formula" id="info"></div><div class="split"><a class="link" href="#lesson/'+papers[k].lesson+'">关联章节 →</a><button class="btn" id="nextNode">下一组件 →</button><a class="link" target="_blank" rel="noopener" href="'+papers[k].url+'" >关联论文 ↗</a></div></div>'
let index=0,blocks=document.querySelectorAll('.diagram g')
blocks.forEach(g=>{g.onclick=()=>$('#nodes').querySelectorAll('button')[g.dataset.k].click();g.onkeydown=e=>{if(e.key==='Enter')g.onclick()}})
bind('nodes',i=>{index=i;blocks.forEach(g=>g.classList.toggle('on',+g.dataset.k===i));$('#info').innerHTML='<strong>'+nodes[i]+'</strong><p>'+components[nodes[i]]+'</p>'});$('#nextNode').onclick=()=>$('#nodes').querySelectorAll('button')[(index+1)%nodes.length].click();$('#nodes button').click()}
bind('years',pick);$('#years button').click()
}
function popup(saved=false){
let d=$('dialog');$('#modal').innerHTML='<div class="split"><h3>'+(saved?'我的学习记录':'站内搜索')+'</h3><button id="close">关闭 ×</button></div>'+(saved?'<p class="muted">已完成 '+progress.done.length+' / 12 章　已收藏 '+progress.fav.length+' 篇论文</p><a class="result" href="#lesson/'+progress.last+'">继续学习 · '+lessons[progress.last].title+' →</a>':'<input class="filter" id="query" placeholder="试试 DDIM、协作学习、时间对齐…" aria-label="搜索关键词">')+'<div id="hits"></div>'
function find(q){let entries=[];let hit=(tag,title,url,s)=>{if(!q||s.toLowerCase().includes(q))entries.push('<a class="result" href="'+url+'" '+(url[0]==='#'?'':'target="_blank" rel="noopener"')+'><small>'+tag+'</small>'+title+'</a>')}
lessons.forEach((l,i)=>{if(!saved||progress.done.includes(i))hit(saved?'✓ 已完成':'章节 '+num(i),l.title,'#lesson/'+i,l.title+l.brief+l.body+l.lab)})
if(!saved){noteNames.forEach((n,i)=>hit('笔记',n,'#note/'+i,n+(n===topics[0]?glossary.flat().join(' '):'')));models.forEach(([y,n,h,d],i)=>hit('架构',n,'#arch/'+i,n+h+d))}
papers.forEach(p=>{if(!saved||progress.fav.includes(p.id))hit(p.year,p.name+' ↗',p.url,p.name+p.desc+p.year)})
$('#hits').innerHTML=entries.join('')||'没有匹配内容，试试更短的关键词。'}
find('');d.showModal();if(!saved){$('#query').focus();$('#query').oninput=e=>find(e.target.value.trim().toLowerCase())}
$('#close').onclick=()=>d.close();d.onclick=e=>{if(e.target===d||e.target.closest('a'))d.close()}
}
$('#search').onclick=()=>popup();$('#saved').onclick=()=>popup(true)
document.addEventListener('keydown',e=>{if(e.key==='/'&&!$('dialog').open&&e.target.tagName!=='INPUT'){e.preventDefault();popup()}})
function route(){
let [page,k]=location.hash.slice(1).split('/'),i=Number(k),tab=({lesson:'home',lab:'labs',note:'notes'})[page]||page||'home'
document.querySelectorAll('nav a').forEach(a=>a.classList.toggle('on',a.hash==='#'+tab))
if((page==='lab'||page==='lesson')&&lessons[i])lesson(i,page==='lab')
else if(page==='papers')library()
else if(page==='arch'){arch();if(models[i])$('#years').querySelectorAll('button')[i].click()}
else if(page==='notes'||page==='note')notebook(notes[i]?i:undefined)
else home(page==='labs')
document.title=(main.querySelector('h1')?.textContent||'扩散模型')+' · Diffusion Lab'
window.scrollTo(0,0)
}
window.onhashchange=route;route()

