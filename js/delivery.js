
const $=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)];
const data=[
['设计','DESIGN','从项目需求到工艺路线，让设计团队共享图纸、任务和工艺知识。','设计协同 项目需求分析 设计图纸分析 设计任务管理 设计知识 工艺说明书 工艺路线生成 制造成本分析 生产运营数据分析'],
['制造','MANUFACTURING','结合产能与工时安排生产，工程变更时同步调整交付计划。','制造运营 生产任务调度 工程变更管理 产能资源调整 进度预测 工时优化 项目成本 成本优化'],
['采购','PROCUREMENT','从采购建议到提单跟踪，掌握物料到货进度。','物料齐套 招投标分析 采购建议 采购数据分析 船期跟踪 提单跟踪 报关管理']];
function collar(x,r,w){
 if(x!==-5&&x!==-94)return '';
 const a=w*.32,b=x===-5?10:8,arc='a'+(r*.57)+' '+r+' 0 0 ',d=r*2;
 return '<path fill="url(#copper)" stroke="#fff3d9" stroke-width=".8" d="M'+a+' '+(-r)+'h'+b+arc+'1 0 '+d+'h-'+b+arc+'0 0 '+(-d)+'Z"/>';
}
const ring=(x,r,w,c)=>'<g transform="translate('+x+' 0)" stroke="#efffff" stroke-width="1.4"><path fill="url(#rim)" d="M0 '+(-r)+'h'+w+'a'+r*.57+' '+r+' 0 0 1 0 '+2*r+'H0Z"/>' +collar(x,r,w)+'<ellipse rx="'+r*.57+'" ry="'+r+'" fill="url(#'+c+')"/><ellipse rx="'+r*.505+'" ry="'+r*.91+'" fill="none" opacity=".6"/><ellipse rx="'+r*.24+'" ry="'+r*.43+'" fill="url(#rim)"/></g>';
$('#stack').innerHTML=[[58,58,24,'glass'],[29,70,19,'face'],[-5,86,25,'glass'],[-34,77,19,'face'],[-57,53,17,'glass'],[-94,33,36,'face'],[-123,29,10,'glass']].map(a=>ring(...a)).join('');
const glyphs=[
'M9 4H4v17h16V4h-5M9 2h6v5H9zM8 14l3 3 5-6',
'M3 4h18v16H3zM6 16l7-8v8zM17 8v8',
'M4 5l2 2 3-4M12 5h9M4 12l2 2 3-4M12 12h9M4 19l2 2 3-4M12 19h9',
'M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14',
'M5 2h10l4 5v15H5zM14 2v6h5M9 12h6M9 16h5',
'M3 3h6v6H3zM15 15h6v6h-6zM9 6h6q3 0 3 3v6M6 9v7q0 2 3 2h2',
'M12 2a10 10 0 1 0 .01 0M8 7l4 5 4-5M8 12h8M8 15h8M12 12v6',
'M3 3v18h18M7 17v-4M13 17V9M19 17V5',
'M3 5h18v16H3zM7 3v5M17 3v5M3 10h18M7 14h4M12 17h5',
'M3 11a9 9 0 0 1 16-5l2 3M21 4v5h-5M21 13a9 9 0 0 1-16 5l-2-3M3 20v-5h5',
'M3 6h8m4 0h6M3 12h3m4 0h11M3 18h11m4 0h3M11 4h4v4h-4zM6 10h4v4H6zM14 16h4v4h-4z',
'M3 19l6-7 4 3 8-10M15 5h6v6',
'M12 4a9 9 0 1 1-.01 0M12 8v5l4 2M9 1h6',
'M3 6h17v14H3zM3 6l14-4v4M21 11h-7v5h7z',
'M3 5l6 7 4-3 8 10M15 19h6v-6',
'M3 20h18M6 16l9-9M8 5l4-3 6 6-4 4zM4 18l-2-2',
'M2 4h3l3 12h11l3-9H6M9 20h1M17 20h1M11 11l2 2 4-4',
'M10 3a8 8 0 1 0 .01 0M16 16l6 6M7 14v-3M10 14V7M13 14V9',
'M2 13l10-4 10 4-4 6H6zM6 11V5h12v6M12 9v8M2 22h20',
'M4 3h15v10M4 3v18h8M8 8h7M8 12h4M13 18l3 3 6-7',
'M3 20h18M5 17V9M10 17V9M15 17V9M20 17V9M2 7l10-5 10 5z'
];
const map=$('.map'),svg=map.querySelector('svg'),world=$('.world'),groups=all('.bubble');
let idx=0;
const nodes=data.map((d,j)=>d[3].split(' ').map((label,n)=>{
 let el=document.createElement('div');
 el.className='node';el.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+(n===0?['M8 5a3 3 0 1 0 .01 0M16 5a3 3 0 1 0 .01 0M2 20q0-7 6-7t6 7M14 13q8-1 8 7','M3 21V4h4l1 9 6-5v5l7-5v13zM10 17h2m4 0h2','M3 6l9-4 9 4v12l-9 4-9-4zM3 6l9 4 9-4M12 10v12M15 14l1 1 3-3'][j]:glyphs[idx++])+'"/></svg>'+label;
 let text=document.createElement('span');text.textContent=label;el.innerHTML=el.innerHTML.split('</svg>')[0]+'</svg>';el.append(text);map.append(el);
 return {el}
}));
function layout(){
 const w=map.clientWidth,h=map.clientHeight,portrait=w/h<1.18,active=current>0;
 const size=active?(portrait?Math.min(h*.594,w*1.065):Math.min(h*.96,w*.469)):Math.min(w*.95,h*.986);
 const cx=active&&!portrait?w*.225:w*.5,cy=active?(portrait?h*.798:h*.55):h*.53;
 Object.assign(world.style,{width:size+'px',top:(map.offsetTop+cy)+'px',left:cx+'px'});
 world.style.setProperty('--turn',(active?(portrait?0:120)-(current-1)*120:0)+'deg');
 groups.forEach((b,j)=>{
 b.style.setProperty('--angle',j*120+'deg');
 nodes[j].forEach(({el},n)=>{
 const count=nodes[j].length,rows=Math.ceil(count/2),row=Math.floor(n/2),odd=n%2,solo=n===count-1&&count%2;
 const ry=(row-(rows-1)/2),bend=1-Math.pow(ry/((rows-1)/2),2);
 const width=portrait?Math.min(w*.444,h*.315):Math.min(w*.193,h*.414);
 const height=portrait?Math.min(width*.278,h*.071):Math.min(width*.268,h*.115);
 const gap=width*(portrait?1.043:1.11);
 const center=portrait?w*(.5+.015*Math.sin(row*1.9)):w*(.657+.079*bend);
 const X=center+(solo?0:odd?.5:-.5)*gap;
 const Y=portrait?h*(.226+ry*.087+(solo?0:odd?.006:-.006)):h*(.5+ry*.167+(solo?0:odd?.023:-.023));
 const dx=(cx+(portrait?0:size*.4)-X)*.19,dy=(cy-(portrait?size*.4:0)-Y)*.19;
 el.style.cssText='left:'+X+'px;top:'+Y+'px;width:'+width+'px;height:'+height+'px;font-size:'+Math.min(21,width/11.65,height*.39)+'px;--dx:'+dx+'px;--dy:'+dy+'px;--wait:'+(.24+n*.056)+'s';
 el.classList.toggle('show',j===current-1)
 })
 })
}
let full=false,current=-1,reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
// 使用分组按键和三角顶点切换，不拦截网页滚轮。
function go(i){if(full)return;
if(i===current)return;current=i;
$('.stage').classList.toggle('open',i>0);
for(let [s,off] of [['nav button',0],['.bubble',1]])all(s).forEach((b,n)=>{b.classList.toggle('on',n+off===i);b.setAttribute('aria-pressed',n+off===i)});
layout();
$('#next').classList.toggle('back',i===3);$('#next').textContent=['点击圆圈，查看各环节','查看制造','查看采购','返回起点'][i]
}
all('nav button').forEach((b,n)=>b.onclick=()=>go(n));all('.bubble').forEach((b,n)=>b.onclick=()=>go(n+1));$('#next').onclick=()=>go((current+1)%4);
const modes=all('#mode button');
$('#columns').innerHTML=data.map((d,j)=>'<article><h3>'+groups[j].innerHTML+'</h3><ul>'+nodes[j].map(({el})=>'<li>'+el.innerHTML+'</li>').join('')+'</ul></article>').join('');
function switchView(value){
 if(full===value)return;
 full=value;
 document.body.classList.toggle('full',full);
 $('#overview').hidden=!full;
 modes.forEach((btn,i)=>btn.setAttribute('aria-pressed',String(i===Number(full))));
 window.scrollTo(0,0);
 if(!full)layout();
 scheduleRotation();
}
modes.forEach((btn,i)=>btn.onclick=()=>switchView(i===1));
onresize=()=>{if(!full)layout()};
go(0);
requestAnimationFrame(()=>requestAnimationFrame(()=>$('.world').classList.add('ready')));

// 只有动画可见且用户允许时才计时。手动选中后重新计算阅读时间。
const playback = $('#autoplay');
let playing = !reduce;
let inView = false;
let timer;
function scheduleRotation() {
  clearTimeout(timer);
  playback.textContent = playing ? 'Ⅱ 暂停' : '▶ 播放';
  if (!playing || full || !inView || document.hidden) return;
  timer = setTimeout(() => {
    go(current % 3 + 1);
    scheduleRotation();
  }, current === 0 ? 2200 : 5500);
}
playback.onclick = () => {
  playing = !playing;
  scheduleRotation();
};
all('nav button, .bubble, #next').forEach(button =>
  button.addEventListener('click', scheduleRotation)
);
new IntersectionObserver(([entry]) => {
  inView = entry.intersectionRatio >= .4;
  scheduleRotation();
}, {threshold:[0,.4]}).observe($('.stage'));
document.addEventListener('visibilitychange', scheduleRotation);
scheduleRotation();
