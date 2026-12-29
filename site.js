const $=s=>document.querySelector(s), all=s=>[...document.querySelectorAll(s)];
const language = $('#lang');
const target = new URL(language.href);
target.search = location.search;
target.searchParams.delete('lang');
function syncSection() {
  target.hash = location.hash;
  language.href = target.href;
}
syncSection();
addEventListener('hashchange', syncSection);
const zh = document.documentElement.lang === 'zh-CN';
function demo() {
  const states = JSON.parse($('#states').textContent);
  const icon = k => '<svg><use href="#'+k+'"/></svg>';
  let step=0,timer;
  function render(n){
   step=(n+4)%4;
   const state=states[step],active=[[0,1,2],[2],[],[0]][step];
   ['mode','state','detail','policy','elapsed'].forEach((id,i)=>$('#'+id).textContent=state[i]);
   $('#taskCount').textContent=(zh?'运行中 · ':'Active tasks · ')+active.length;
   all('.row span').forEach((el,i)=>{
   const done=!active.includes(i);
   el.classList.toggle('done',done);
   el.innerHTML=done?icon('check')+(zh?'已完成':'Done'):(zh?'生成中':'Running');
   });
   all('#steps button').forEach((el,i)=>el.setAttribute('aria-pressed',i===step));
  }
  all('#steps button').forEach((el,i)=>el.onclick=()=>go(i));
  render(0);
  function go(n){clearInterval(timer);render(n)}
  $('.back').onclick=()=>go(step-1);
  $('.forward').onclick=()=>go(step+1);
  $('#play').onclick=()=>{
   if(matchMedia('(max-width:830px)').matches)$('#preview').scrollIntoView({block:'center'});
   go(0);
   if (!matchMedia('(prefers-reduced-motion: reduce)').matches) $('#preview').animate([{opacity:.7},{opacity:1}],{duration:450});
   timer=setInterval(()=>{render(step+1);if(step===3)clearInterval(timer)},1900)
  };
}
if ($('#preview')) demo();
if ($('#stay-online')) {
  const online = $('#keep-online'), adapter = $('#only-adapter');
  const outcomes = JSON.parse($('#outcomes').textContent);
  function showPolicy() {
    $('#result').textContent = outcomes[Number(online.checked)*2 + Number(adapter.checked)];
  }
  for (const control of [online,adapter]) {
    control.disabled = false;
    control.addEventListener('change',showPolicy);
  }
  showPolicy();
}
const modal = $('dialog');
if (modal && modal.showModal) {
  all('.get').forEach(link => link.onclick = event => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    modal.showModal();
  });
  $('#close').onclick = () => modal.close();
  modal.onclick = event => {
    const box = modal.getBoundingClientRect();
    if (event.clientX < box.left || event.clientX > box.right ||
        event.clientY < box.top || event.clientY > box.bottom) modal.close();
  };
}

function showAnswer() {
  const answer = document.getElementById(location.hash.slice(1));
  if (answer instanceof HTMLDetailsElement) answer.open = true;
}
showAnswer();
addEventListener('hashchange',showAnswer);
