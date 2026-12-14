(function(){
var D=window.DATA,$=function(i){return document.getElementById(i)};
var S={v:"home",g:null,l:null,stack:[]},qz=null,tick=null;
var set=load("ulum_s",{theme:"dark",fs:17,timer:true});
function load(k,d){try{var v=JSON.parse(localStorage.getItem(k));return v||d}catch(e){return d}}
function save(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}
function shuf(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=a[i];a[i]=a[j];a[j]=t}return a}
function esc(s){return String(s).replace(/[&<>]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;"}[c]})}
function grade(){return D.grades.filter(function(g){return g.id==S.g})[0]}
function lesson(){return grade().lessons[S.l]}
function applySet(){document.body.className=set.theme=="light"?"light":"";document.documentElement.style.setProperty("--fs",set.fs+"px")}
function go(v,extra){stop();S.stack.push({v:S.v,g:S.g,l:S.l});S.v=v;if(extra)for(var k in extra)S[k]=extra[k];draw()}
window.goBack=function(){stop();if(S.v=="home")return false;if(S.v=="quiz"&&qz&&qz.mode=="exam"&&!qz.done&&!confirm("تخرج من الاختبار؟ هتضيع إجاباتك."))return true;var p=S.stack.pop();if(!p){S.v="home"}else{S.v=p.v;S.g=p.g;S.l=p.l}draw();return true};
function stop(){if(tick){clearInterval(tick);tick=null}window._raf=false}
function top(t,right){return '<div class="top"><button class="pill" onclick="U.back()">→ رجوع</button><b>'+t+'</b>'+(right||'<span></span>')+'</div>'}
function demo(){return D.demo?'<div class="demo">نسخة تجريبية: المحتوى الحالي مثال فقط، ومحتوى الكتب الكاملة يتضاف قريبًا.</div>':''}
function draw(){applySet();var h="";var f=V[S.v];h=f();$("app").innerHTML='<div class="screen on">'+h+'</div>';window.scrollTo(0,0);if(AFTER[S.v])AFTER[S.v]()}
var AFTER={};
var V={
home:function(){var t=D.grades.map(function(g){return '<button class="tile" onclick="U.grade(\''+g.id+'\')"><span class="ic">'+g.icon+'</span><b>'+g.name+'</b><small>'+g.lessons.length+' درس</small></button>'}).join("");
 var st=load("ulum_stats",{}),n=0;for(var k in st)n+=st[k].length;
 return '<div style="text-align:center;font-size:54px">🏆</div><h1>طريق التفوق</h1><p class="sub">دروس واختبارات وأنشطة تفاعلية للمناهج الدراسية، من غير إنترنت.</p>'+demo()+'<div class="grid" style="margin-bottom:12px"><a class="tile wide" style="text-decoration:none;color:inherit" href="https://files.instinct.com/imz6posad5z8"><span class="ic">📑</span><b>مراجعات الترم الأول</b><small>اختار صفك ثم المادة (محتاج إنترنت، وبتفتح في المتصفح)</small></a></div><div class="grid">'+t+'</div><div class="grid" style="margin-top:12px"><button class="tile wide" onclick="U.go(\'settings\')"><span class="ic">⚙️</span><b>الإعدادات</b><small>المظهر، حجم الخط، المؤقت، إحصائياتك ('+n+' محاولة)</small></button></div>'},
grade:function(){var g=grade();var ls=g.lessons.map(function(l,i){return '<button class="tile" style="text-align:right;display:block;width:100%;margin:8px 0" onclick="U.lesson('+i+')"><b>'+esc(l.title)+'</b><small>'+l.questions.length+' سؤال'+(l.page&&l.page!="-"?' • صفحة '+l.page:'')+'</small></button>'}).join("");
 return top(g.name)+demo()+'<div class="grid"><button class="tile" onclick="U.examSetup()"><span class="ic">📝</span><b>اختبار</b><small>تحدد الدروس والعدد</small></button><button class="tile" onclick="U.rapid(-1)"><span class="ic">⚡</span><b>صح وخطأ سريع</b><small>كل الدروس</small></button></div><h2>الدروس</h2>'+ls},
lesson:function(){var l=lesson();var sum=l.summary.map(function(s){return '<li style="margin:6px 0;line-height:1.9">'+esc(s)+'</li>'}).join("");
 var tm=l.terms.map(function(t){return '<div class="term"><b>'+esc(t.t)+'</b>: '+esc(t.d)+'</div>'}).join("");
 var st=(l.steps||[]).map(function(s,i){return '<div class="term"><b>'+(i+1)+'.</b> '+esc(s)+'</div>'}).join("");
 return top(esc(l.title))+demo()+'<div class="panel"><h2 style="margin-top:0">📖 الشرح</h2><ul style="padding-inline-start:20px;margin:0">'+sum+'</ul></div>'+(st?'<h2>🪜 خطوة بخطوة</h2>'+st:'')+'<h2>🔑 المصطلحات</h2>'+tm+
 '<div class="grid" style="margin-top:14px"><button class="tile" onclick="U.flash()"><span class="ic">🗂️</span><b>بطاقات المصطلحات</b></button><button class="tile" onclick="U.practice()"><span class="ic">✏️</span><b>تدريب</b><small>مع تصحيح فوري</small></button><button class="tile" onclick="U.match()"><span class="ic">🔗</span><b>لعبة التوصيل</b></button><button class="tile" onclick="U.rapid('+S.l+')"><span class="ic">⚡</span><b>صح وخطأ</b></button>'+(l.model?'<button class="tile wide" onclick="U.go(\'model\')"><span class="ic">🧪</span><b>نموذج تفاعلي</b></button>':'')+'</div>'},
flash:function(){var l=lesson(),i=S.fi||0,t=l.terms[i];return top("بطاقات المصطلحات")+'<div class="sub">'+(i+1)+' من '+l.terms.length+'</div><div class="flash" id="fl" onclick="this.classList.toggle(\'f\')"><div><div class="s a">'+esc(t.t)+'</div><div class="s b">'+esc(t.d)+'</div></div></div><div class="sub">المس البطاقة عشان تشوف المعنى</div><div class="row"><button class="btn s" onclick="U.fl(-1)">السابق</button><button class="btn p" onclick="U.fl(1)">التالي</button></div>'},
model:function(){return top("نموذج تفاعلي")+'<canvas id="cv" width="600" height="400"></canvas><div class="panel"><div id="mc"></div></div>'},
settings:function(){var st=load("ulum_stats",{});var rows=D.grades.map(function(g){var a=st[g.id]||[];if(!a.length)return "";var avg=Math.round(a.reduce(function(s,x){return s+x.s/x.t*100},0)/a.length);return '<div class="term">'+g.name+': '+a.length+' محاولة، المتوسط '+avg+'%</div>'}).join("")||'<div class="sub">لسه مفيش محاولات.</div>';
 return top("الإعدادات")+'<div class="panel"><label class="chk"><input type="checkbox" '+(set.theme=="light"?"checked":"")+' onchange="U.th(this.checked)"> مظهر فاتح</label><label class="chk"><input type="checkbox" '+(set.timer?"checked":"")+' onchange="U.tm(this.checked)"> مؤقت في الاختبار</label><div style="margin-top:8px">حجم الخط: '+set.fs+'</div><input type="range" min="14" max="24" value="'+set.fs+'" onchange="U.fs(this.value)"></div><h2>إحصائياتك</h2>'+rows+'<button class="btn s" onclick="U.reset()">مسح الإحصائيات وتاريخ الأسئلة</button>'},
examSetup:function(){var g=grade();var ls=g.lessons.map(function(l,i){return '<label class="chk"><input type="checkbox" class="el" value="'+i+'" checked> '+esc(l.title)+' ('+l.questions.length+')</label>'}).join("");
 return top("إعداد الاختبار")+'<div class="panel"><b>الدروس</b>'+ls+'</div><div class="panel"><b>عدد الأسئلة</b><select id="ec"><option>5</option><option selected>10</option><option>15</option><option>20</option><option value="999">كل الأسئلة</option></select><br><br><b>المستوى</b><select id="elv"><option value="0">متنوع</option><option value="1">سهل</option><option value="2">متوسط</option><option value="3">صعب</option></select></div><button class="btn p" onclick="U.startExam()">ابدأ الاختبار</button><button class="btn s" onclick="U.startExam(true)">تدريب بدل اختبار (مع تصحيح فوري)</button>'},
quiz:function(){return qView()},
result:function(){return rView()},
review:function(){return revView()},
act:function(){return actView()}
};
AFTER.model=function(){var m=lesson().model;if(MODELS[m])MODELS[m]($("cv"),$("mc"))};
var MODELS={states:function(cv,mc){var c=cv.getContext("2d"),W=600,H=400,T=20,P=[];for(var i=0;i<60;i++)P.push({x:60+(i%10)*48,y:80+Math.floor(i/10)*48,vx:Math.random()-.5,vy:Math.random()-.5});
 mc.innerHTML='<div>درجة الحرارة: <b id="tv"></b></div><input type="range" id="ts" min="0" max="100" value="20"><div id="tn" class="sub"></div>';var s=$("ts");window._raf=true;
 function loop(){if(!window._raf||S.v!="model")return;T=+s.value;var st=T<30?"صلب":T<70?"سائل":"غاز";$("tv").textContent=T+" °";$("tn").textContent="الحالة: "+st+". كل ما الحرارة تزيد، الجزيئات تتحرك أسرع.";
  c.clearRect(0,0,W,H);var sp=T<30?.6:T<70?2.2:6;P.forEach(function(p,i){var hx=60+(i%10)*48,hy=80+Math.floor(i/10)*48;
   if(T<30){p.x=hx+Math.sin(Date.now()/90+i)*3*sp/.6;p.y=hy+Math.cos(Date.now()/110+i)*3*sp/.6}
   else{p.vx+=(Math.random()-.5)*sp*.3;p.vy+=(Math.random()-.5)*sp*.3;var m=Math.hypot(p.vx,p.vy)||1;p.vx=p.vx/m*sp;p.vy=p.vy/m*sp;p.x+=p.vx;p.y+=p.vy;
    var top=T<70?H*.5:0,bot=H-8,lf=8,rt=W-8;if(p.x<lf||p.x>rt)p.vx*=-1;if(p.y<top+8||p.y>bot)p.vy*=-1;p.x=Math.max(lf,Math.min(rt,p.x));p.y=Math.max(top+8,Math.min(bot,p.y))}
   c.fillStyle=T<30?"#6cc3e0":T<70?"#4aa3c8":"#f0a53a";c.beginPath();c.arc(p.x,p.y,9,0,7);c.fill()});requestAnimationFrame(loop)}loop()}};
/* quiz */
function qList(lessons,opts){var g=grade(),used=load("ulum_used",{}),all=[];
 lessons.forEach(function(li){g.lessons[li].questions.forEach(function(q,qi){if(opts.lv&&q.level!=opts.lv)return;all.push({q:q,id:g.id+":"+li+":"+qi,lt:g.lessons[li].title})})});
 var fresh=shuf(all.filter(function(x){return !used[x.id]})),old=shuf(all.filter(function(x){return used[x.id]}));
 var pick=fresh.concat(old).slice(0,opts.n);return shuf(pick)}
function prep(x){var q=x.q,o={q:q,id:x.id,lt:x.lt,type:q.type,res:null};
 if(q.type=="mcq"||q.type=="fill"){o.opts=shuf(q.o.map(function(t,i){return{t:t,ok:i==q.a}}))}
 else if(q.type=="tf"){o.opts=[{t:"صح",ok:q.a===true},{t:"خطأ",ok:q.a===false}]}
 else if(q.type=="order"){o.pool=shuf(q.items);o.seq=[]}
 else if(q.type=="match"){o.L=q.pairs.map(function(p){return p[0]});o.R=shuf(q.pairs.map(function(p){return p[1]}));o.pm={};o.selL=null}
 return o}
function startQuiz(list,mode){qz={qs:list.map(prep),i:0,mode:mode,t0:Date.now(),done:false,left:(mode=="exam"&&set.timer)?list.length*60:0};
 var used=load("ulum_used",{});list.forEach(function(x){used[x.id]=1});save("ulum_used",used);
 S.v="quiz";draw();if(qz.left){tick=setInterval(function(){qz.left--;var e=$("tm");if(e)e.textContent=fmt(qz.left);if(qz.left<=0){clearInterval(tick);tick=null;finish()}},1000)}}
function fmt(s){return Math.floor(s/60)+":"+("0"+s%60).slice(-2)}
function qView(){var o=qz.qs[qz.i],n=qz.qs.length,h=top(qz.mode=="exam"?"اختبار":"تدريب",qz.left?'<span class="pill" id="tm">'+fmt(qz.left)+'</span>':'<span class="pill">'+(qz.i+1)+'/'+n+'</span>');
 h+='<div class="bar"><i style="width:'+(qz.i/n*100)+'%"></i></div><div class="sub">سؤال '+(qz.i+1)+' من '+n+' • '+esc(o.lt)+'</div><div class="q"><div class="t">'+esc(o.q.q)+'</div>';
 var lock=o.res&&qz.mode=="practice";
 if(o.opts){h+=o.opts.map(function(p,i){var c="opt";if(o.sel===i)c+=" sel";if(lock){if(p.ok)c+=" ok";else if(o.sel===i)c+=" bad"}return '<button class="'+c+'" onclick="U.pick('+i+')">'+esc(p.t)+'</button>'}).join("")}
 else if(o.type=="order"){h+='<div class="sub">المس العناصر بالترتيب الصحيح</div><div>'+o.pool.map(function(t,i){return '<button class="chip'+(o.seq.indexOf(i)>-1?" done":"")+'" onclick="U.ord('+i+')">'+esc(t)+'</button>'}).join("")+'</div><div class="panel" style="color:#fff">ترتيبك: '+(o.seq.map(function(i){return esc(o.pool[i])}).join(" ← ")||"...")+'</div><button class="pill" onclick="U.ordClr()">مسح</button>'}
 else if(o.type=="match"){h+='<div class="sub">اختار من العمود الأول ثم من التاني</div><div class="mcols"><div>'+o.L.map(function(t,i){var d=o.pm[i]!==undefined;return '<button class="chip'+(o.selL===i?" sel":"")+(d?" done":"")+'" onclick="U.mL('+i+')">'+esc(t)+'</button>'}).join("")+'</div><div>'+o.R.map(function(t,i){var d=Object.keys(o.pm).some(function(k){return o.pm[k]===i});return '<button class="chip'+(d?" done":"")+'" onclick="U.mR('+i+')">'+esc(t)+'</button>'}).join("")+'</div></div><button class="pill" onclick="U.mClr()">مسح</button>'}
 if(lock){h+='<div class="fb">'+(o.res.c?"✅ إجابة صحيحة":"❌ إجابة غير صحيحة")+(o.q.page&&o.q.page!="-"?" • صفحة "+o.q.page:"")+'</div>'}
 h+='</div>';
 var last=qz.i==n-1;
 if(qz.mode=="practice"&&!o.res)h+='<button class="btn p" onclick="U.check()">تأكيد الإجابة</button>';
 else h+='<button class="btn p" onclick="U.next()">'+(last?"إنهاء":"التالي")+'</button>';
 if(qz.i>0&&qz.mode=="exam")h+='<button class="btn s" onclick="U.prev()">السابق</button>';
 return h}
function grad(o){var q=o.q;if(o.opts)return o.sel!==undefined&&o.opts[o.sel].ok;
 if(o.type=="order")return o.seq.length==q.items.length&&o.seq.every(function(p,i){return o.pool[p]==q.items[i]});
 if(o.type=="match")return Object.keys(o.pm).length==q.pairs.length&&Object.keys(o.pm).every(function(k){return o.R[o.pm[k]]==q.pairs[k][1]});return false}
function done(o){return o.opts?o.sel!==undefined:o.type=="order"?o.seq.length==o.pool.length:Object.keys(o.pm).length==o.L.length}
function finish(){stop();qz.done=true;var c=0;qz.qs.forEach(function(o){o.res={c:grad(o)};if(o.res.c)c++});qz.c=c;var st=load("ulum_stats",{});(st[S.g]=st[S.g]||[]).push({s:c,t:qz.qs.length,d:Date.now(),m:qz.mode});save("ulum_stats",st);S.stack.pop();S.v="result";draw()}
function rView(){var n=qz.qs.length,p=Math.round(qz.c/n*100);var msg=p>=85?"ممتاز! 🌟":p>=60?"كويس، كمّل 👍":"محتاج مراجعة بسيطة 💪";
 return '<h1>النتيجة</h1><div class="score">'+qz.c+' / '+n+'</div><div class="sub" style="font-size:1.1em">'+p+'% • '+msg+'</div><div class="bar"><i style="width:'+p+'%"></i></div><button class="btn p" onclick="U.review()">مراجعة الإجابات</button><button class="btn s" onclick="U.print()">طباعة الاختبار مع الإجابات / حفظ PDF</button><button class="btn s" onclick="U.home()">الرئيسية</button>'}
function ansTxt(o){var q=o.q;if(o.opts)return o.opts.filter(function(p){return p.ok})[0].t;if(o.type=="order")return q.items.join(" ← ");return q.pairs.map(function(p){return p[0]+" = "+p[1]}).join(" | ")}
function revView(){return top("مراجعة")+qz.qs.map(function(o,i){return '<div class="q"><div class="t">'+(i+1)+'. '+esc(o.q.q)+'</div><div>'+(o.res.c?"✅":"❌")+' الإجابة الصحيحة: <b>'+esc(ansTxt(o))+'</b></div>'+(o.q.page&&o.q.page!="-"?'<div class="sub">صفحة '+o.q.page+'</div>':"")+'</div>'}).join("")}
function printExam(){var h='<h2>اختبار علوم - '+esc(grade().name)+'</h2><div>الاسم: ................................ &nbsp; التاريخ: ..............</div><hr>';
 qz.qs.forEach(function(o,i){h+='<div class="pq"><b>'+(i+1)+'. '+esc(o.q.q)+'</b>';if(o.opts)h+='<div>'+o.opts.map(function(p){return "○ "+esc(p.t)}).join(" &nbsp;&nbsp; ")+'</div>';else if(o.type=="order")h+='<div>'+o.pool.map(esc).join(" ، ")+'</div>';else h+='<div>'+o.L.map(esc).join(" ، ")+' &nbsp;|&nbsp; '+o.R.map(esc).join(" ، ")+'</div>';h+='</div>'});
 h+='<div class="pb"></div><h2>الإجابات النموذجية</h2>'+qz.qs.map(function(o,i){return '<div class="pq">'+(i+1)+'. '+esc(ansTxt(o))+'</div>'}).join("");
 $("printarea").innerHTML=h;if(window.Android&&Android.printPage)Android.printPage();else window.print()}
/* activities */
function actView(){var a=S.act;
 if(a.k=="match"){var h=top("لعبة التوصيل");h+='<div class="sub">وصّل كل مصطلح بمعناه</div><div class="mcols"><div>'+a.L.map(function(t,i){return '<button class="chip'+(a.sel===i?" sel":"")+(a.dn[i]?" done":"")+'" onclick="U.aL('+i+')">'+esc(t)+'</button>'}).join("")+'</div><div>'+a.R.map(function(t,i){var d=a.dn[a.rmap[i]];return '<button class="chip'+(d?" done":"")+'" onclick="U.aR('+i+')">'+esc(t)+'</button>'}).join("")+'</div></div><div class="sub">'+a.ok+' من '+a.L.length+' • أخطاء: '+a.bad+'</div>';if(a.ok==a.L.length)h+='<div class="q" style="text-align:center">🎉 أحسنت! خلصتها بـ '+a.bad+' أخطاء</div><button class="btn p" onclick="U.match()">من جديد</button>';return h}
 var q=a.qs[a.i];if(!q)return top("صح وخطأ")+'<div class="q" style="text-align:center"><div class="score">'+a.sc+' / '+a.qs.length+'</div></div><button class="btn p" onclick="U.rapid('+a.src+')">من جديد</button>';
 return top("صح وخطأ سريع")+'<div class="sub">سؤال '+(a.i+1)+' من '+a.qs.length+' • نقاطك '+a.sc+'</div><div class="q"><div class="t">'+esc(q.q)+'</div>'+(a.fb!=null?'<div class="fb">'+(a.fb?"✅ صح":"❌ غلط")+'</div>':"")+'</div>'+(a.fb==null?'<div class="row"><button class="btn p" onclick="U.tf(true)">صح</button><button class="btn s" onclick="U.tf(false)">خطأ</button></div>':'<button class="btn p" onclick="U.tfn()">التالي</button>')}
function tfs(src){var g=grade(),ls=src<0?g.lessons:[g.lessons[src]],out=[];ls.forEach(function(l){l.questions.forEach(function(q){if(q.type=="tf")out.push({q:q.q,a:q.a});else if(q.type=="mcq"||q.type=="fill"){var r=Math.random()<.5;var w=q.o.filter(function(_,i){return i!=q.a});var t=r?q.o[q.a]:w[Math.floor(Math.random()*w.length)];out.push({q:q.q.replace("______","«"+t+"»")+(q.type=="mcq"?" (الإجابة: "+t+")":""),a:r})}})});return shuf(out).slice(0,10)}
var U=window.U={
 back:function(){window.goBack()},go:function(v){go(v)},home:function(){stop();S.stack=[];S.v="home";draw()},
 grade:function(id){S.g=id;go("grade")},lesson:function(i){S.l=i;S.fi=0;go("lesson")},
 fl:function(d){var l=lesson();S.fi=((S.fi||0)+d+l.terms.length)%l.terms.length;draw()},flash:function(){S.fi=0;go("flash")},
 th:function(c){set.theme=c?"light":"dark";save("ulum_s",set);draw()},tm:function(c){set.timer=c;save("ulum_s",set)},fs:function(v){set.fs=+v;save("ulum_s",set);draw()},
 reset:function(){if(confirm("متأكد؟")){localStorage.removeItem("ulum_stats");localStorage.removeItem("ulum_used");draw()}},
 examSetup:function(){go("examSetup")},
 startExam:function(prac){var ls=[].slice.call(document.querySelectorAll(".el:checked")).map(function(e){return +e.value});if(!ls.length){alert("اختار درس واحد على الأقل");return}
  var list=qList(ls,{n:+$("ec").value,lv:+$("elv").value});if(!list.length){alert("مفيش أسئلة بالاختيارات دي");return}startQuiz(list,prac?"practice":"exam")},
 practice:function(){var list=qList([S.l],{n:999,lv:0});S.stack.push({v:S.v,g:S.g,l:S.l});startQuiz(list,"practice")},
 pick:function(i){var o=qz.qs[qz.i];if(qz.mode=="practice"&&o.res)return;o.sel=i;draw()},
 ord:function(i){var o=qz.qs[qz.i];if(qz.mode=="practice"&&o.res)return;if(o.seq.indexOf(i)<0)o.seq.push(i);draw()},ordClr:function(){var o=qz.qs[qz.i];if(o.res&&qz.mode=="practice")return;o.seq=[];draw()},
 mL:function(i){var o=qz.qs[qz.i];if(o.pm[i]!==undefined||(o.res&&qz.mode=="practice"))return;o.selL=i;draw()},
 mR:function(i){var o=qz.qs[qz.i];if(o.selL===null||Object.keys(o.pm).some(function(k){return o.pm[k]===i}))return;o.pm[o.selL]=i;o.selL=null;draw()},
 mClr:function(){var o=qz.qs[qz.i];if(o.res&&qz.mode=="practice")return;o.pm={};o.selL=null;draw()},
 check:function(){var o=qz.qs[qz.i];if(!done(o)){alert("جاوب الأول");return}o.res={c:grad(o)};draw()},
 next:function(){var o=qz.qs[qz.i];if(qz.mode=="exam"&&!done(o)&&!confirm("السؤال ده من غير إجابة. تكمل؟"))return;if(qz.i==qz.qs.length-1){if(qz.mode=="practice"&&!o.res)o.res={c:grad(o)};finish()}else{qz.i++;draw()}},
 prev:function(){if(qz.i>0){qz.i--;draw()}},
 review:function(){go("review")},print:function(){printExam()},
 match:function(){var l=lesson(),T=l.terms.slice(0,6);var R=shuf(T.map(function(t,i){return{d:t.d,i:i}}));S.stack.length&&S.v=="act"&&S.stack.pop();S.act={k:"match",L:T.map(function(t){return t.t}),R:R.map(function(r){return r.d}),rmap:R.map(function(r){return r.i}),dn:{},sel:null,ok:0,bad:0};go("act")},
 aL:function(i){var a=S.act;if(a.dn[i])return;a.sel=i;draw()},
 aR:function(j){var a=S.act;if(a.sel===null)return;if(a.rmap[j]==a.sel){a.dn[a.sel]=1;a.ok++}else a.bad++;a.sel=null;draw()},
 rapid:function(src){var q=tfs(src);if(!q.length){alert("مفيش أسئلة كفاية");return}if(S.v=="act")S.stack.pop();S.act={k:"tf",qs:q,i:0,sc:0,fb:null,src:src};go("act")},
 tf:function(v){var a=S.act;a.fb=(v===a.qs[a.i].a);if(a.fb)a.sc++;draw()},tfn:function(){var a=S.act;a.i++;a.fb=null;draw()}
};
applySet();draw();

(function(){
function sl(mc,label,min,max,val,cb,note){mc.innerHTML='<div>'+label+': <b id="mv"></b></div><input type="range" id="ms" min="'+min+'" max="'+max+'" value="'+val+'"><div id="mn" class="sub"></div>';var s=document.getElementById("ms");function u(){cb(+s.value,document.getElementById("mv"),document.getElementById("mn"))}s.oninput=u;u()}
function cl(c){c.clearRect(0,0,600,400);c.fillStyle="#0b1b2e";c.fillRect(0,0,600,400)}
MODELS.shadow=function(cv,mc){var c=cv.getContext("2d");sl(mc,"ارتفاع الشمس",10,90,30,function(v,b,n){cl(c);var ang=v*Math.PI/180;b.textContent=v+"°";c.fillStyle="#6b4f2a";c.fillRect(0,330,600,70);
 var sx=60+(90-v)*3.2,sy=300-v*2.6;c.fillStyle="#ffd54a";c.beginPath();c.arc(sx,Math.max(40,sy),26,0,7);c.fill();
 c.fillStyle="#cfd8dc";c.fillRect(290,230,20,100);var L=100/Math.tan(ang);L=Math.min(L,280);c.fillStyle="rgba(0,0,0,.65)";c.beginPath();c.moveTo(290,330);c.lineTo(310,330);c.lineTo(310+L,330);c.lineTo(290+L,336);c.fill();
 n.textContent=v>70?"الشمس مرتفعة (الظهيرة): الظل قصير.":v<30?"الشمس منخفضة (صباحًا أو مساءً): الظل طويل.":"كل ما الشمس ترتفع الظل يقصر."})};
MODELS.sound=function(cv,mc){var c=cv.getContext("2d");sl(mc,"قوة النقر",1,10,3,function(v,b,n){cl(c);b.textContent=v;c.strokeStyle="#4fc3f7";c.lineWidth=4;c.beginPath();for(var x=0;x<=600;x+=4){var y=200+Math.sin(x/18)*v*16;x?c.lineTo(x,y):c.moveTo(x,y)}c.stroke();
 n.textContent=v>6?"صوت عالٍ: الاهتزاز كبير.":v<4?"صوت منخفض: الاهتزاز صغير.":"كل ما الاهتزاز يكبر الصوت يعلى."})};
function car(cv,mc,label,fmax,note){var c=cv.getContext("2d");sl(mc,label,1,10,3,function(v,b,n){cl(c);b.textContent=v;c.fillStyle="#795548";c.fillRect(0,300,600,100);var d=40+v*50;
 c.fillStyle="#ffca28";c.fillRect(d,260,70,30);c.fillStyle="#fff";c.beginPath();c.arc(d+14,296,10,0,7);c.arc(d+56,296,10,0,7);c.fill();
 c.strokeStyle="#fff";c.lineWidth=3;c.beginPath();c.moveTo(40,320);c.lineTo(d,320);c.stroke();n.textContent=note(v)})}
MODELS.wind=function(cv,mc){car(cv,mc,"حجم الشراع / قوة الرياح",10,function(v){return v>6?"قوة كبيرة: السيارة تقطع مسافة أطول.":v<4?"قوة صغيرة: مسافة قصيرة.":"كل ما القوة تزيد المسافة تزيد."})};
MODELS.rubber=function(cv,mc){car(cv,mc,"شد الشريط المطاطي",10,function(v){return v>6?"شد كبير: قوة أكبر ومسافة أبعد.":v<4?"شد قليل: قوة أقل.":"كل ما الشد يزيد القوة تزيد."})};
MODELS.light=function(cv,mc){var c=cv.getContext("2d");sl(mc,"زاوية المرآة",20,70,45,function(v,b,n){cl(c);b.textContent=v+"°";var a=v*Math.PI/180;c.strokeStyle="#ffd54a";c.lineWidth=4;c.beginPath();c.moveTo(40,60);c.lineTo(300,300);c.stroke();
 c.save();c.translate(300,300);c.rotate(-a);c.fillStyle="#b0bec5";c.fillRect(-70,-4,140,8);c.restore();
 var t=2*a-Math.PI/4;c.strokeStyle="#fff59d";c.beginPath();c.moveTo(300,300);c.lineTo(300+Math.cos(-t)*260,300+Math.sin(-t)*260);c.stroke();
 n.textContent="لما تحرّك المرآة يتغير اتجاه الضوء المنعكس، لكنه برضه يسير في خط مستقيم."})};
MODELS.clouds=function(cv,mc){var c=cv.getContext("2d");sl(mc,"غطاء السحب (من ٨)",0,8,3,function(v,b,n){c.clearRect(0,0,600,400);c.fillStyle=v>=7?"#546e7a":"#4aa3e0";c.fillRect(0,0,600,400);
 for(var i=0;i<8;i++){var x=40+(i%4)*140,y=40+Math.floor(i/4)*170;c.strokeStyle="rgba(255,255,255,.6)";c.strokeRect(x,y,130,160);if(i<v){c.fillStyle="#f5f5f5";c.beginPath();c.arc(x+45,y+90,36,0,7);c.arc(x+85,y+80,42,0,7);c.arc(x+65,y+110,34,0,7);c.fill()}}
 b.textContent=v;n.textContent=v>=7?"من ٧ إلى ٨: الطقس غائم.":"من ٠ إلى ٦: الطقس مشمس."})};
MODELS.litmus=function(cv,mc){var c=cv.getContext("2d");var L=[["عصير الليمون",0],["الخل",0],["الماء المالح",1],["الماء المقطر",1],["محلول الصابون",2],["ماء الجير",2]];sl(mc,"اختر محلولًا",1,6,1,function(v,b,n){var x=L[v-1];cl(c);b.textContent=x[0];var red=x[1]==0,blue=x[1]==2;
 c.fillStyle=blue?"#3b6fe0":"#e04a4a";if(x[1]==1)c.fillStyle="#e04a4a";c.fillRect(100,140,160,120);c.fillStyle=(red)?"#e04a4a":"#3b6fe0";c.fillRect(340,140,160,120);
 c.fillStyle="#fff";c.font="bold 22px sans-serif";c.textAlign="center";c.fillText("ورقة حمراء",180,290);c.fillText("ورقة زرقاء",420,290);
 c.fillStyle=x[1]==2?"#3b6fe0":"#e04a4a";c.fillRect(100,140,160,120);c.fillStyle=x[1]==0?"#e04a4a":"#3b6fe0";c.fillRect(340,140,160,120);
 c.fillStyle="#fff";c.fillText("بعد المحلول",300,60);
 n.textContent=x[1]==0?"حمضي: الزرقاء بقت حمراء.":x[1]==2?"قلوي: الحمراء بقت زرقاء.":"متعادل: مفيش ورقة غيّرت لونها."})};
var ST={lifecycle:[["🥚","بيضة","تضعها الفراشة على ظهر الورقة."],["🐛","يرقة","تأكل كثيرًا وتنمو وتنسلخ."],["🟤","شرنقة","ساكنة وبداخلها تغيّرات."],["🦋","حشرة بالغة","تضع البيض وتبدأ دورة جديدة."]],
 plant:[["🌰","بذرة","تُزرع في حفرة وتُسقى."],["🌱","إنبات","تظهر الأوراق البذرية ثم الحقيقية."],["🌿","نبات ينمو","جذور وساق وأوراق."],["🌻","زهرة","تتفتح ثم تذبل."],["🍎","ثمرة وبذور","بذور جديدة لجيل جديد."]],
 watercycle:[["🌊","البحر","الشمس تسخّن ماء البحار والأنهار."],["♨️","التبخر","الماء يتحول إلى بخار غير مرئي ويصعد."],["☁️","السحب","بخار الماء يبرد ويتحول إلى سحب."],["🌧️","المطر","يسقط المطر على اليابسة."],["🏞️","النهر","يجري الماء ويعود إلى البحر."]],
 heart:[["🫀","القلب","يضخ الدم إلى الجسم."],["🩸","الدم","يحمل الأكسجين والغذاء."],["🫁","الرئتان","يتخلص الدم من ثاني أكسيد الكربون ويأخذ أكسجين."],["🦵","الجسم","الدم يرجع للقلب مرة أخرى."]],
 insect:[["🧠","الرأس","عينان وفم وقرنان."],["🫁","الصدر","تتصل به ٦ أرجل و٤ أجنحة."],["🟡","البطن","الجزء الثالث من الجسم."]]};
["lifecycle","plant","insect","watercycle","heart"].forEach(function(k){MODELS[k]=function(cv,mc){var c=cv.getContext("2d");var a=ST[k];sl(mc,"المرحلة",1,a.length,1,function(v,b,n){cl(c);var s=a[v-1];c.font="130px serif";c.textAlign="center";c.fillText(s[0],300,220);c.font="bold 34px sans-serif";c.fillStyle="#fff";c.fillText(s[1],300,320);b.textContent=s[1];n.textContent=s[2]})}});
})();

})();
