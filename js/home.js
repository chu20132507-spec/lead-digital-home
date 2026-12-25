'use strict';

const select = selector => document.querySelector(selector);
const menu = select('#menu');
const navigation = select('#navigation');

// 菜单随选择关闭，键盘退出时将焦点交还给触发按钮。
function setMenu(open) {
  navigation.classList.toggle('open', open);
  menu.setAttribute('aria-expanded', String(open));
  menu.textContent = open ? '关闭' : '菜单';
}
menu.onclick = () => setMenu(!navigation.classList.contains('open'));
document.addEventListener('click', event => {
  if (event.target !== menu) setMenu(false);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && navigation.classList.contains('open')) {
    setMenu(false);
    menu.focus();
  }
});

// 当前栏目取决于阅读位置，直接打开带锚点的首页也能正确标记。
const links = [...navigation.querySelectorAll('a[href^="#"]')];
function updateLocation() {
  const current = links.filter(link => select(link.hash).getBoundingClientRect().top <= 110);
  const end = window.innerHeight + scrollY >= document.body.scrollHeight - 2;
  const active = end ? links.at(-1) : current.at(-1);
  for (const link of links) {
    if (link === active) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  }
}
window.addEventListener('scroll', updateLocation, {passive:true});
updateLocation();

// 仅使用公开热线。复制失败时保留号码，不采集访客个人信息。
const dialog = select('dialog');
const copy = select('#copy');
function contact() {
  copy.textContent = '复制号码';
  dialog.showModal();
}
document.querySelectorAll('.contact').forEach(button => button.onclick = contact);
copy.onclick = async () => {
  try {
    await navigator.clipboard.writeText('400-021-7566');
    copy.textContent = '号码已复制';
  } catch {
    copy.textContent = '请手动复制上方号码';
  }
};

// 产品标题、场景描述和官网路径集中维护。百工暂用咨询入口。
const products = [
  ['百工大模型','百工工业垂类大模型','面向工业语境理解技术文档与制造术语，为设计、采购和生产智能体提供基础能力。备案号 Shanghai-BaiGong-202502050034。'],
  ['工业 AI 智能体','Lead AI Multi-Agents','面向设计、采购、制造和管理等业务场景，提供从数据到应用的一体化 AI Agent 落地方案。','agent'],
  ['Lead Metrics','战略指标管理平台','通过 52 个大类、716 条规则对齐组织指标，跟踪战略推进情况，支持数据驱动管理。','metrics'],
  ['Lead OS','精益运营体系数字化系统','通过 8 个精益体系运营管理模块，帮助企业落实精益管理标准，支持多地区、事业部协同管理。','os'],
  ['Lead MOM','制造运营管理系统','面向离散制造行业，覆盖 4 大制造场景，提供 300 多项专业功能。','mom']
];
const panel = select('#product');
const choices = select('.choices');
function showProduct(index) {
  const [,title,description,path] = products[index];
  [...choices.children].forEach((button,i) => button.setAttribute('aria-pressed', String(index === i)));
  const heading = document.createElement('h3');
  const text = document.createElement('p');
  heading.textContent = title;
  text.textContent = description;
  const actions = document.createElement('div');
  actions.className = 'actions';
  const ask = document.createElement('button');
  ask.className = 'primary';
  ask.textContent = '咨询产品 ↗';
  ask.onclick = contact;
  actions.append(ask);
  if (path) {
    const more = document.createElement('a');
    more.href = 'https://www.leadigital.cn/product/' + path + '.html';
    more.textContent = '查看产品详情 →';
    actions.append(more);
  }
  panel.replaceChildren(heading,text,actions);
}
products.forEach(([name],index) => {
  const button = document.createElement('button');
  button.textContent = name;
  button.onclick = () => showProduct(index);
  choices.append(button);
});
showProduct(0);

// 三维展示独立初始化，图形驱动缺失不会影响导航与咨询。
const canvas = select('canvas');
try {
  startScenes();
} catch (error) {
  canvas.style.background = 'center / contain no-repeat url("assets/motor.png")';
  console.warn('当前浏览器使用电机静态预览', error);
}
