const $=s=>document.querySelector(s), all=s=>[...document.querySelectorAll(s)];
const copy={
contrast:['Before & after','使用前后'],
sceneTitle:['Your AI keeps working. You can step away.','AI 还在忙，你可以先走开。'],
before:['Before LidBrew','没有 LidBrew'],after:['With LidBrew','有了 LidBrew'],
lateNight:['My agent’s still up. So am I.','AI 没下班，我也不敢睡。'],
lateNightLine:['“It’s 1 a.m. If I close the lid, will I lose the connection again?”','「都凌晨一点了。现在合盖，任务会不会又断了？」'],
bedtime:['You can call it a night.','今晚，你先睡。'],
bedtimeLine:['Close the lid when prompted. Your agent keeps working. When it’s done, your Mac can sleep too.','看到「可以合盖了」，就安心睡。AI 忙完，Mac 也能睡。'],
wedge:['Afraid to close the lid.','端着Mac，走到哪儿都不敢合'],
wedgeLine:['“I carry my Mac half-open so my agent keeps coding.”','「AI 还在写代码。就走这几步，我也不敢合盖。」'],
snap:['Snap it shut and go.','咔哒一声，轻松合盖走人。'],
snapLine:['“AI’s still coding.”','「电脑合上了，AI 还在写。」'],
vent:['Keep vents clear. Stop protection. Confirm sleep before packing.','运行时保持通风。装包前请结束守护，确认 Mac 已睡眠。'],
peek:['Coffee for me. My screen for everyone.','排队点个单，电脑屏幕隐私裸奔。'],
peekLine:['“I didn’t dare lock it. Now everyone can read my code and chats.”','「怕任务中断，不敢锁屏。这下代码和聊天记录，谁都看得见。」'],
darkScreen:['Lock your Mac. AI keeps working.','锁屏，AI照样工作。'],
darkLine:['“Screen off. AI on.”','「屏幕休息，AI 不休息。」'],
lockHint:['Press ⌃⌘Q to lock. A dark screen isn’t always locked.','离座前按 ⌃⌘Q 锁屏。「立即熄屏」只关闭显示器。'],
how:['How it works','工作原理'],features:['Features','功能'],faq:['FAQ','常见问题'],download:['Download','下载'],get:['Download for Mac','下载 Mac 版'],play:['See it in action','观看演示'],eyebrow:['A menu bar app for Mac','Mac 菜单栏工具'],
headline:['Your agents<br>need coffee.<br><em>You need sleep.</em>','你的 AI 需要咖啡，<br><em>而你需要睡眠。</em>'],
sub:['Close your MacBook and let your AI agents keep working. LidBrew lets it sleep one minute after the last tracked task finishes.','合上 MacBook，让 AI 继续工作。最后一项任务结束一分钟后，合盖的 Mac 就能自动睡眠。'],
platform:['macOS 14+   ·   Apple silicon & Intel   ·   v2.4.4','macOS 14+   ·   Apple 芯片和 Intel   ·   v2.4.4'],
works:['Works with','支持的客户端'],doubao:['Doubao','豆包'],hook:['Who knows how long a task will take?','这次任务要跑多久？不用猜。'],
flow:[[
['Start a task as usual.','Leave LidBrew in your menu bar. Automatic mode is on by default. It keeps your Mac awake when it detects work from a connected agent.'],
['Close the lid when it’s ready.','For closed-lid use, authorize LidBrew and enable it in Settings. Check the task list, wait for “Safe to close the lid,” then lock your screen and close your MacBook.'],
['Give it one quiet minute.','When all tracked tasks end, a 60-second countdown starts. New work cancels it. Lid closed? LidBrew requests sleep. Lid open? It restores normal sleep settings and leaves you to work.']
],[
['像平时一样发起任务','让 LidBrew 留在菜单栏。自动守护默认开启，检测到已连接的 AI 开始工作，就会让 Mac 保持唤醒。'],
['看到「可以合盖了」，再合盖','首次合盖使用时，在设置中完成一次授权并开启「自动守护时允许合盖」。核对任务列表，等提示出现后锁屏、合盖。'],
['留一分钟，等下一项任务','全部任务结束后，LidBrew 等待 60 秒。有新任务就取消倒计时。合盖时请求睡眠，开盖时只恢复原来的睡眠设置，继续用电脑也不受打扰。']
]],
slept:['Mac asleep','Mac 已睡眠'],test:['One plugged-in MacBook test. Sleep began 69 seconds after LidBrew confirmed the last task ended. Only Doubao was still running when the display turned off.','一次接电合盖实测。LidBrew 确认最后一项任务结束后 69 秒，Mac 进入睡眠。系统记录熄屏时，仅豆包仍在运行。'],
tools:['Stay awake on your terms.','什么时候醒，什么时候睡，由你决定。'],
cards:[[
['Beyond AI tasks','Run a build, export a video or finish a download. Choose Manual, turn off tracking and set a timer for 1, 4, 8 or 12 hours. Unlimited is available too.'],
['A dark screen, a busy Mac','Turn off the display without stopping protection. Need to leave? Sleep Now ends protection and asks macOS to sleep, even with work in progress.'],
['Power and heat limits','Adapter power is the default. On battery, protection stops at 20%. The default temperature limit is 85°C on Macs with readable sensors.']
],[
['下载、渲染，也能守护','切换到手动守护，关闭任务跟踪，就能为编译、视频导出或大文件下载设置 1、4、8、12 小时的时限，也可以选择不限时。'],
['只关屏幕，任务照跑','在菜单栏选择「立即熄屏」，保留当前守护。临时要出门？选择「立即睡眠」会结束守护并请求睡眠，本地任务可能暂停。'],
['照看电量与温度','默认仅接电运行。允许使用电池时，电量降至 20% 会停止守护。在可读取温度的 Mac 上，默认温度上限为 85°C。']
]],
questions:[[
['Can I hide LidBrew from the Dock?', 'Close the last window and choose Keep Running in Background, or select Keep in Menu Bar Only from More. Protection continues. Click the coffee cup and choose Open LidBrew to bring it back. Select Remember my choice to skip the prompt. Change it under Startup & updates.'],
['How do I get updates?', 'In Settings & History → Startup & updates, enable automatic checks and downloads, or choose Check for Updates. LidBrew waits until protection ends before relaunching.'],
['How do I install or remove LidBrew?','Drag LidBrew from the DMG to Applications. No Terminal or developer tools are needed. Choose Open at login in Settings if you want it to launch with your Mac. Uninstall LidBrew in Settings disconnects client integrations, removes LidBrew settings and history, and moves the app to Trash.'],
['Which AI clients can I use?','Codex works directly with local sessions. Connect Claude Code or Antigravity in Settings, then restart the client. Gemini, Doubao and Grok Bot desktop tracking is experimental. Enable each in Apps. Each desktop client counts as one activity.'],
['Do I need to keep a chat window open?','LidBrew tracks local events and caches, even when the display is off. Keep the app and your AI clients running. Client updates, missing logs and delayed cache writes can affect detection. Verify your tasks before closing the lid.'],
['How do I know the work is done?','Enable task notifications to get an alert when a tracked task ends. Open Settings & History for start times, durations and outcomes. Check the AI client for the actual result.'],
['What happens to my chats?','Tracking runs on your Mac. Some local logs and caches contain conversation text. LidBrew uses task status, identifiers and timestamps for matching, without saving or uploading chat text. History shows the last 100 tasks.'],
['What if a task gets stuck?','With tracking enabled, Unlimited mode stops protection after 30 minutes without detected progress. For a firm cutoff, use a timer. Tracked sessions may end early when all tasks finish.'],
['Can I put my MacBook in a bag?','Never pack a running MacBook. Keep it on a hard, ventilated surface. LidBrew cannot detect a bag. Stop protection and confirm normal sleep settings are restored before packing.'],
['Why does closed-lid mode need permission?','Keeping a closed MacBook awake temporarily changes system sleep settings. You can approve a manual session or set up one-time authorization for automatic use. Open-lid mode needs no administrator approval.']
],[
['能只保留菜单栏图标吗？','关闭最后一个窗口时选择「在后台继续守护」，或在「更多」里选择「仅在菜单栏运行」，守护会继续。点击菜单栏咖啡杯，选择「打开控制窗口」即可恢复。勾选「记住我的选择」可跳过提示，之后可在「启动与更新」中修改。'],
['如何更新？','在「设置与任务历史 → 启动与更新」开启自动检查和自动下载，也可以点「检查更新」。守护期间会推迟重启。'],
['怎么安装和卸载？','打开 DMG，把 LidBrew 拖入「应用程序」，无需终端或开发工具。需要随 Mac 启动时，可在设置开启「登录时启动」。选择「卸载 LidBrew」会断开客户端、清理设置和历史，并把应用移至废纸篓。'],
['支持哪些 AI 客户端？','Codex 本地任务可直接识别。Claude Code 和 Antigravity 需在设置中连接后重启客户端。Gemini、豆包、Grok Bot 桌面版为实验性支持，需在「客户端」分别开启，每个应用最多计为一项。'],
['熄屏之后还能跟踪吗？','LidBrew 读取本地事件和缓存，不依赖聊天窗口一直可见。请保持应用和客户端运行。版本更新、日志缺失或缓存写入延迟可能影响检测，合盖前请确认任务已识别。'],
['怎么知道任务结束了？','开启「任务结束通知」即可接收提醒。在「设置与任务历史」查看开始时间、耗时和结束状态。具体执行结果请在 AI 客户端中确认。'],
['我的对话内容会被保存吗？','任务跟踪在 Mac 本地进行。部分日志和缓存可能包含对话正文，LidBrew 只用状态、标识和时间匹配任务，不保存或上传正文。任务历史保留最近 100 条记录。'],
['如果 AI 卡住了怎么办？','开启任务跟踪时，不限时模式下连续 30 分钟未检测到进展，守护将停止。需要明确的截止时间时可以选择定时模式，任务提前完成时也能提前结束守护。'],
['可以直接把电脑放进背包吗？','请勿将运行中的 MacBook 放进包里。使用时让电脑放在坚硬、通风的表面。LidBrew 无法识别背包，装包前请结束守护并确认系统睡眠设置已恢复。'],
['为什么合盖需要管理员权限？','合盖后保持唤醒需要临时更改系统睡眠设置。手动守护可单次授权，自动合盖需在设置中完成一次授权。仅开盖守护无需管理员权限。']
]],
final:['Let your Mac take the night shift.','今晚，让 Mac 值夜班。'],top:['Back to top ↑','回到顶部 ↑'],
install:['One DMG for Apple silicon and Intel Macs running macOS 14 or later. Open the disk image, drag LidBrew to Applications, then launch it from there.','适用于 macOS 14 及以上的 Apple 芯片和 Intel Mac。打开 DMG，将 LidBrew 拖到右侧的「应用程序」，再从「应用程序」启动。'],
sign:['Preview build · Locally signed, not notarized by Apple. macOS may block it. Only open software you trust.','预览版采用本地签名，尚未经 Apple 公证，macOS 可能阻止打开。请仅运行你信任的软件。'],
dmg:['Download DMG · v2.4.4','下载 DMG · v2.4.4'],
states:[[
['Automatic mode','Safe to close the lid','Plugged in · Unlimited','Sleep after all tasks finish','00:24:16'],
['Lid closed','Still working','Waiting for Gemini','Your Mac stays awake','00:25:43'],
['Tasks finished','Sleep in 60s','All three tasks finished','New work cancels sleep','00:26:11'],
['Lid closed','Mac asleep','Sleep settings restored','Demo complete · 60 seconds later','00:27:11']
],[
['自动守护中','可以合盖了','已接电 · 不限时','全部任务结束后自动睡眠','00:24:16'],
['已合盖','任务仍在继续','正在等待 Gemini','Mac 正保持唤醒','00:25:43'],
['任务已结束','60 秒后睡眠','3 个任务全部结束','检测到新任务将取消睡眠','00:26:11'],
['已合盖','Mac 已睡眠','已恢复系统睡眠设置','演示结束 · 60 秒后','00:27:11']
]]};
let zh=(new URLSearchParams(location.search).get('lang')||navigator.language).toLowerCase().startsWith('zh');
const t=k=>copy[k][+zh],icon=k=>'<svg><use href="#'+k+'"/></svg>';
let step=0,timer;
function render(n){
 step=(n+4)%4;
 const state=t('states')[step],left=[3,1,0,0][step];
 ['mode','state','detail','policy','elapsed'].forEach((id,i)=>$('#'+id).textContent=state[i]);
 $('#taskCount').textContent=zh?'运行中 · '+left:'Active tasks · '+left;
 all('.row span').forEach((el,i)=>{
 const done=i<3-left;
 el.classList.toggle('done',done);
 el.innerHTML=done?icon('check')+(zh?'已完成':'Done'):(zh?'生成中':'Running');
 });
 all('#steps button').forEach((el,i)=>el.setAttribute('aria-pressed',i===step));
 $('#preview').setAttribute('aria-label',zh?'交互演示，任务为示例':'Interactive demo with sample tasks');
}
function fill(){
 document.documentElement.lang=zh?'zh-CN':'en';
 document.title='LidBrew — '+(zh?'你的 AI 需要咖啡，而你需要睡眠。':'Your agents need coffee. You need sleep.');
 $('#lang span').textContent=zh?'EN':'中文';
 $('h1').innerHTML=t('headline');
 all('[data-t]').forEach(e=>e.textContent=t(e.dataset.t));
 $('#flow').innerHTML=t('flow').map(([h,p])=>'<div><h3>'+h+'</h3><p>'+p+'</p></div>').join('');
 $('#cards').innerHTML=t('cards').map(([h,p],i)=>'<div>'+icon(['cup','moon','shield'][i])+'<h3>'+h+'</h3><p>'+p+'</p></div>').join('');
 $('#questions').innerHTML=t('questions').map(([h,p])=>'<details><summary>'+h+'</summary><p>'+p+'</p></details>').join('');
 $('#steps').innerHTML=t('states').map((v,i)=>'<button aria-label="'+v[1]+'" title="'+v[1]+'"></button>').join('');
 all('#steps button').forEach((el,i)=>el.onclick=()=>go(i));
 $('.back').setAttribute('aria-label',zh?'上一步':'Previous step');
 $('.forward').setAttribute('aria-label',zh?'下一步':'Next step');
 $('#close').setAttribute('aria-label',zh?'关闭':'Close');
 render(step)
}
function go(n){clearInterval(timer);render(n)}
$('.back').onclick=()=>go(step-1);
$('.forward').onclick=()=>go(step+1);
$('#play').onclick=()=>{
 if(matchMedia('(max-width:830px)').matches)$('#preview').scrollIntoView({block:'center'});
 go(0);
 $('#preview').animate([{opacity:.7},{opacity:1}],{duration:450});
 timer=setInterval(()=>{render(step+1);if(step===3)clearInterval(timer)},1900)
};
$('#lang').onclick=()=>{
 zh=!zh;fill();const url=new URL(location.href);url.searchParams.set('lang',zh?'zh':'en');history.replaceState(null,'',url)
};
all('.get').forEach(b=>b.onclick=()=>$('dialog').showModal());
$('#close').onclick=()=>$('dialog').close();
$('dialog').onclick=e=>{
 const box=e.currentTarget.getBoundingClientRect();
 if(e.clientX<box.left||e.clientX>box.right||e.clientY<box.top||e.clientY>box.bottom)e.currentTarget.close()
};
fill();
