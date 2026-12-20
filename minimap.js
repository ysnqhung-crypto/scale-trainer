(function(){var st=document.createElement("style");st.textContent="\n#mm{max-width:1140px;margin:12px auto 24px;padding:0 16px}\nbody:not(.mm) #mm{display:none}\nbody.mm>:not(header):not(.tabs):not(#mm):not(script):not(style):not(noscript){display:none!important}\n#mm h2{font-size:21px;line-height:1.25;margin:14px 0 4px}\n#mm h3{font-size:17px;margin:0 0 6px}\n#mm p{margin:4px 0;color:var(--muted);font-size:15px}\n#mm .mmIntro{color:var(--ink);background:var(--card);border:1px solid var(--line);border-left:4px solid var(--acc);border-radius:6px;padding:8px 12px;margin:8px 0}\n#mm .mmCtl{display:flex;flex-wrap:wrap;gap:8px 14px;align-items:end;margin:8px 0}\n#mm .mmCtl label{flex-direction:column;align-items:stretch;gap:2px}\n#mm .mmCtl select{min-width:120px}\n#mm .mmGrid{display:grid;grid-template-columns:repeat(auto-fill,minmax(170px,1fr));gap:10px;margin:8px 0}\n#mm .mmCard{background:var(--card);border:1px solid var(--line);border-radius:10px;padding:8px 10px;cursor:pointer;text-align:left;font:inherit;color:inherit;min-height:0}\n#mm .mmCard.on{outline:2px solid var(--acc);outline-offset:1px}\n#mm .mmCard b{font-size:15px}#mm .mmCard small{color:var(--muted);font-size:12px;display:block}\n#mm .mmCard svg{width:100%;height:auto;display:block;margin-top:4px}\n#mm .mmBox{background:var(--card);border:1px solid var(--line);border-radius:10px;padding:10px 12px;margin:10px 0}\n#mm .mmBoard{overflow-x:auto;-webkit-overflow-scrolling:touch}#mm .mmBoard svg{width:100%;max-width:820px;height:auto;display:block}#mm #mmBoard svg{min-width:600px}#mm #mmQBoard svg{min-width:400px;max-width:560px}\n#mm .mmFormula{font-size:17px;font-weight:700;margin:4px 0}\n#mm .mmFormula span{color:var(--acc)}\n#mm .mmRow{display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin:6px 0}\n#mm .mmPick button{min-width:44px;font-weight:700}\n#mm .mmPick button.ok{background:#2e8b57;border-color:#2e8b57;color:#fff}\n#mm .mmPick button.bad{background:#b3261e;border-color:#b3261e;color:#fff}\n#mm .mmQ{font-size:18px;font-weight:700;margin:4px 0}\n#mm .mmFb{min-height:24px;font-weight:600}\n#mm .mmLeg{display:flex;flex-wrap:wrap;gap:6px 14px;font-size:13px;color:var(--muted);margin:4px 0}\n#mm .mmLeg i{display:inline-block;width:22px;height:10px;border-radius:6px;vertical-align:middle;margin-right:4px}\n#mm .mmTbl{border-collapse:collapse;font-size:15px;margin:6px 0}\n#mm .mmTbl td{padding:3px 14px 3px 0;border-bottom:1px solid var(--line)}\n#mm .mmTbl td:last-child{font-weight:700;color:var(--acc)}\n#mm .play{min-width:0}\n#mm svg text{font-family:-apple-system,system-ui,\"Segoe UI\",sans-serif}\n";document.head.appendChild(st);})();

(function(){
"use strict";
var OPEN=[40,45,50,55,59,64],SC=[0,2,4,5,7,9,11];
var KEYS=["C","Db","D","Eb","E","F","F#","G","Ab","A","Bb","B"];
var MODES=["Ionian","Dorian","Phrygian","Lydian","Mixolydian","Aeolian","Locrian"];
var GN={R:"Rộng",HD:"Hẹp đầu",HC:"Hẹp cuối"};
var GC={R:"#2f6fb0",HD:"#d9822b",HC:"#2e8b57"},RED="#b3261e";
var SN=["6 (E)","5 (A)","4 (D)","3 (G)","2 (B)","1 (e)"];
var PAIRS=[[0,1],[1,2],[2,3],[3,4],[4,5]];
var st={key:7,pos:2,lab:"deg",sel:0,q:null,score:0,tries:0,streak:0};

function letterSpell(key){var L="CDEFGAB",NAT=[0,2,4,5,7,9,11];var n=KEYS[key],li=L.indexOf(n[0]);var out=[];
  for(var d=0;d<7;d++){var l=(li+d)%7,pc=(key+SC[d])%12,acc=(pc-NAT[l]+12)%12;out.push(L[l]+(acc===0?"":acc===1?"#":acc===2?"##":acc===11?"b":"bb"));}return out;}
function f1(key){return (key-4+12)%12;} // phím bậc 1 trên dây 6
function position(key,k){
  var base=40+f1(key)+SC[k-1];var startIdx=k-1;
  var s0=f1(key)+SC[k-1];var shift=s0>=12?-12:0;
  var res=[];
  for(var s=0;s<6;s++){var row=[];for(var j=0;j<3;j++){var idx=startIdx+s*3+j,o=Math.floor(idx/7),d=idx%7;
    var p=40+f1(key)+12*o+SC[d]+shift;row.push({s:s,f:p-OPEN[s],deg:d+1,midi:p});}
    row.forEach(function(n){n.grip=grip(row);});res.push(row);}
  return res;}
function grip(row){var a=row[1].f-row[0].f,b=row[2].f-row[1].f;return a===2&&b===2?"R":a===1?"HD":"HC";}
function minimap(k){var p=position(4,k).slice(0,2),b=p[0][0].f;return p.map(function(r){return r.map(function(n){return {s:n.s,f:n.f-b,deg:n.deg,grip:n.grip};});});}
function mmOf(k,s0){return ((k-1+s0*3)%7)+1;} // bậc đầu dây s0 của thế k = số mini map của cặp (s0, s0+1)
function lab(n){return st.lab==="deg"?String(n.deg):letterSpell(st.key)[n.deg-1];}
function esc(t){return String(t).replace(/[&<>]/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;"}[c];});}

// ---------- SVG fretboard
function board(notes,o){
  o=o||{};var fs=notes.map(function(n){return n.f;});
  var lo=o.lo!=null?o.lo:Math.min.apply(null,fs)-1,hi=o.hi!=null?o.hi:Math.max.apply(null,fs)+1;
  var strings=o.strings||[0,1,2,3,4,5];var ns=strings.length;
  var fw=o.fw||52,sg=o.sg||26,L=o.left==null?26:o.left,R=o.right||0,T=12,B=o.nums===false?10:28;
  var nf=hi-lo,W=L+nf*fw+R,H=T+(ns-1)*sg+B;
  var y=function(s){return T+(ns-1-strings.indexOf(s))*sg;};
  var x=function(f){return L+(f-lo-0.5)*fw;};
  var g=['<svg viewBox="0 0 '+W+' '+H+'" role="img" aria-label="'+esc(o.aria||"cần đàn")+'">'];
  for(var f=lo;f<=hi;f++){var xx=L+(f-lo)*fw;g.push('<line x1="'+xx+'" y1="'+(T-8)+'" x2="'+xx+'" y2="'+(T+(ns-1)*sg+8)+'" stroke="var(--line)" stroke-width="'+(f===0&&o.nums!==false?4:1.2)+'"/>');
    if(o.nums!==false&&f>lo&&f>0)g.push('<text x="'+x(f)+'" y="'+(H-8)+'" font-size="12" text-anchor="middle" fill="var(--muted)">'+f+'</text>');}
  [3,5,7,9,15,17,19,21].forEach(function(m){if(m>lo&&m<=hi&&o.nums!==false)g.push('<circle cx="'+x(m)+'" cy="'+(H-22)+'" r="2.5" fill="var(--muted)" opacity=".5"/>');});
  strings.forEach(function(s){g.push('<line x1="'+L+'" y1="'+y(s)+'" x2="'+(L+nf*fw)+'" y2="'+y(s)+'" stroke="var(--muted)" stroke-width="'+(0.8+(5-s)*0.25)+'" opacity=".8"/>');
    if(L>10)g.push('<text x="'+(L-8)+'" y="'+(y(s)+4)+'" font-size="12" text-anchor="end" fill="var(--muted)">'+"EADGBe"[s]+'</text>');});
  if(strings.indexOf(3)>=0&&strings.indexOf(4)>=0){var yb=(y(3)+y(4))/2;g.push('<line x1="'+L+'" y1="'+yb+'" x2="'+(L+nf*fw)+'" y2="'+yb+'" stroke="'+RED+'" stroke-dasharray="4 3" stroke-width="1.2"/>');}
  // pills
  var rows={};notes.forEach(function(n){(rows[n.s]=rows[n.s]||[]).push(n);});
  Object.keys(rows).forEach(function(s){var r=rows[s],a=x(r[0].f),b=x(r[r.length-1].f),c=GC[r[0].grip];
    g.push('<rect x="'+(a-13)+'" y="'+(y(+s)-11)+'" width="'+(b-a+26)+'" height="22" rx="11" fill="'+c+'" opacity="'+(o.dim&&o.dim.indexOf(+s)<0?".06":".22")+'"/>');});
  notes.forEach(function(n,i){var c=n.deg===(o.rootDeg||1)?RED:GC[n.grip];
    g.push('<g data-i="'+i+'"'+(o.dim&&o.dim.indexOf(n.s)<0?' opacity=".18"':'')+'><circle cx="'+x(n.f)+'" cy="'+y(n.s)+'" r="10.5" fill="'+c+'" stroke="#fff" stroke-width="1.5"/><text x="'+x(n.f)+'" y="'+(y(n.s)+4.2)+'" font-size="'+(lab(n).length>1?10:12)+'" font-weight="700" text-anchor="middle" fill="#fff">'+esc(o.raw?n.deg:lab(n))+'</text></g>');});
  if(o.brackets){o.brackets.forEach(function(b){var bx=L+nf*fw+10+(b.col||0)*(o.colW||80),ya=y(b.s[1])-12+(b.col?3:0),yb2=y(b.s[0])+12-(b.col?3:0);
    g.push('<path d="M'+bx+' '+ya+'h6v'+(yb2-ya)+'h-6" fill="none" stroke="var(--ink)" stroke-width="1.6"/><text x="'+(bx+12)+'" y="'+((ya+yb2)/2+5)+'" font-size="14" font-weight="700" fill="var(--ink)">'+esc(b.t)+'</text>');});}
  g.push('</svg>');return g.join("");}

// ---------- audio (synth đơn giản, chạy offline)
var AC=null,playing=null;
function ac(){try{if(navigator.audioSession)navigator.audioSession.type="playback";}catch(e){}if(!AC){var C=window.AudioContext||window.webkitAudioContext;if(!C)return null;AC=new C();}if(AC.state==="suspended")AC.resume();return AC;}
function pluck(midi,t,dur){var a=ac();if(!a)return;var o=a.createOscillator(),o2=a.createOscillator(),g=a.createGain(),lp=a.createBiquadFilter();
  var fq=440*Math.pow(2,(midi-69)/12);o.type="triangle";o2.type="sawtooth";o.frequency.value=fq;o2.frequency.value=fq*1.003;
  lp.type="lowpass";lp.frequency.setValueAtTime(fq*6,t);lp.frequency.exponentialRampToValueAtTime(fq*1.5,t+dur);
  var g2=a.createGain();g2.gain.value=.25;o2.connect(g2);g2.connect(lp);o.connect(lp);lp.connect(g);g.connect(a.destination);
  g.gain.setValueAtTime(0.0001,t);g.gain.exponentialRampToValueAtTime(.35,t+.008);g.gain.exponentialRampToValueAtTime(.0001,t+dur);
  o.start(t);o2.start(t);o.stop(t+dur+.05);o2.stop(t+dur+.05);}
function stopPlay(){if(playing){playing.timers.forEach(clearTimeout);if(playing.btn)playing.btn.textContent=playing.label;clearHi();playing=null;}}
function clearHi(){document.querySelectorAll("#mm g.hi").forEach(function(e){e.classList.remove("hi");e.removeAttribute("opacity");});}
function playSeq(notes,svgHost,btn){
  var was=btn&&playing&&playing.btn===btn;stopPlay();if(was)return;
  var a=ac();if(!a){fb("Trình duyệt này không phát được âm thanh.");return;}
  var bpm=+(document.getElementById("mmBpm").value||90),step=60/bpm/2;
  var seq=notes.map(function(n,i){return i;});seq=seq.concat(seq.slice(0,-1).reverse());
  var t0=a.currentTime+.08,timers=[];
  seq.forEach(function(i,j){var n=notes[i];pluck(n.midi,t0+j*step,Math.max(.35,step*1.8));
    timers.push(setTimeout(function(){clearHi();var el=svgHost&&svgHost.querySelector('g[data-i="'+i+'"]');if(el){el.classList.add("hi");el.setAttribute("opacity",".55");}},(j*step+.08)*1000));});
  timers.push(setTimeout(stopPlay,(seq.length*step+.4)*1000));
  playing={timers:timers,btn:btn,label:btn?btn.textContent:""};if(btn)btn.textContent="■ Dừng";}
function fb(t){var e=document.getElementById("mmFb");if(e)e.textContent=t;}

// ---------- build UI
var root=document.createElement("section");root.id="mm";
var keyOpts=KEYS.map(function(k,i){return '<option value="'+i+'"'+(i===7?" selected":"")+'>'+k+' trưởng</option>';}).join("");
root.innerHTML=
 '<h2>Mini map 3NPS <small style="font-size:15px;color:var(--muted);font-weight:600">gộp 2 dây thành 1 mảnh</small></h2>'+
 '<div class="mmIntro"><b>Mini map k</b> = 6 nốt trên cặp dây 6–5 của thế k (bắt đầu bậc k). Hai dây kề cách quãng 4, nên <b>cặp dây nào bắt đầu ở bậc mấy thì đặt mini map số đó</b> — <b>đúng cho mọi cặp dây liên tiếp</b>: 6–5, 5–4, 4–3, 3–2, 2–1. Riêng cặp 3–2 (chỉ cách quãng 3 trưởng) vẫn đúng kiểu nắm và đúng bậc, chỉ là cả dây 2 dịch lên 1 phím. '+
 'Nốt đầu dây ở thế 1: 1 → 4 → 7 → 3 → 6 → 2 → 5 (mỗi dây lên một quãng 4; dây 6 là dominant của dây 5). Vì vậy thế 1 là chuỗi mini map 1 · 4 · 7 · 3 · 6 chồng lên nhau, mỗi cặp dùng chung 1 dây với cặp kế.</div>'+
 '<div class="mmCtl"><label><span>Gam (trưởng gốc)</span><select id="mmKey">'+keyOpts+'</select></label>'+
 '<label><span>Ghi trong chấm</span><select id="mmLab"><option value="deg">Bậc (1–7)</option><option value="note">Tên nốt</option></select></label>'+
 '<label><span>Tempo phát</span><select id="mmBpm"><option>60</option><option>75</option><option selected>90</option><option>110</option><option>130</option></select></label></div>'+
 '<div class="mmLeg"><span><i style="background:'+GC.R+'"></i>Rộng</span><span><i style="background:'+GC.HD+'"></i>Hẹp đầu</span><span><i style="background:'+GC.HC+'"></i>Hẹp cuối</span><span><i style="background:'+RED+'"></i>Nốt gốc</span><span><i style="background:none;border-top:2px dashed '+RED+';height:0;border-radius:0"></i>Ranh giới dây 3–2</span></div>'+
 '<h2>1 · Bảng 7 mini map</h2><p>Bấm vào một mini map để nghe và xem nó nằm ở đâu trong thế đang chọn bên dưới. Mini map 1 và 5 cùng hình tay (Rộng – Rộng), chỉ khác chỗ nốt gốc.</p>'+
 '<div class="mmGrid" id="mmCards"></div>'+
 '<h2>2 · Ghép thế từ chuỗi mini map</h2>'+
 '<div class="mmCtl"><label><span>Thế</span><select id="mmPos"></select></label><label><span>Xem cặp dây</span><select id="mmPair"><option value="">Cả 5 cặp</option><option value="0">6–5</option><option value="1">5–4</option><option value="2">4–3</option><option value="3">3–2</option><option value="4">2–1</option></select></label><button class="play" id="mmPlayPos">▶ Nghe</button></div>'+
 '<div class="mmBox"><div class="mmFormula" id="mmFormula"></div><p id="mmNote"></p><div class="mmBoard" id="mmBoard"></div></div>'+
 '<table class="mmTbl" id="mmTbl"></table>'+
 '<h2>3 · Đố nhanh: nốt đầu là bậc mấy → mini map nào?</h2>'+
 '<p>App chọn ngẫu nhiên một cặp dây (kể cả cặp 3–2) và nốt đầu. Anh nghĩ ra bậc → bấm số mini map, rồi tự dựng hình trên đàn trước khi xem đáp án.</p>'+
 '<div class="mmBox"><div class="mmQ" id="mmQ"></div><div class="mmRow mmPick" id="mmPick"></div><div class="mmFb" id="mmFb"></div>'+
 '<div class="mmBoard" id="mmQBoard"></div><div class="mmRow"><button id="mmNext">Câu tiếp ↻</button><button id="mmQPlay" hidden>▶ Nghe</button><span id="mmScore" style="color:var(--muted);font-size:14px"></span></div></div>';

var tabs=document.querySelector(".tabs");
if(!tabs)return;
tabs.parentNode.insertBefore(root,tabs.nextSibling);
var btn=document.createElement("button");btn.id="tabMM";btn.setAttribute("role","tab");btn.textContent="Mini map 3NPS";tabs.appendChild(btn);
function showMM(on){document.body.classList.toggle("mm",on);btn.classList.toggle("on",on);
  if(on){tabs.querySelectorAll("button").forEach(function(b){if(b!==btn)b.classList.remove("on");});var s=document.getElementById("stop");if(s&&!s.disabled)s.click();}
  else stopPlay();
  try{localStorage.setItem("mmTab",on?"1":"0");}catch(e){}}
btn.addEventListener("click",function(){showMM(true);render();window.scrollTo(0,0);});
tabs.addEventListener("click",function(e){var b=e.target.closest("button");if(b&&b!==btn&&document.body.classList.contains("mm")){showMM(false);}} ,true);

var $=function(id){return document.getElementById(id);};
var posSel=$("mmPos");
function fillPos(){var nm=letterSpell(st.key);posSel.innerHTML=MODES.map(function(m,i){return '<option value="'+(i+1)+'"'+(i+1===st.pos?" selected":"")+'>Thế '+(i+1)+' · '+nm[i]+' '+m+'</option>';}).join("");}

function renderCards(){var h="";for(var k=1;k<=7;k++){var mm=minimap(k),flat=mm[0].concat(mm[1]);
  h+='<button class="mmCard'+(st.sel===k?" on":"")+'" data-k="'+k+'"><b>Mini map '+k+'</b><small>bậc đầu '+k+' · '+GN[mm[0][0].grip]+' – '+GN[mm[1][0].grip]+'</small>'+
     board(flat,{lo:-1,hi:4,strings:[0,1],fw:30,sg:24,left:0,nums:false,raw:true,aria:"mini map "+k})+'</button>';}
  $("mmCards").innerHTML=h;}

function curNotes(){var p=position(st.key,st.pos),flat=[];p.forEach(function(r){r.forEach(function(n){flat.push(n);});});return {p:p,flat:flat};}
function chain(k){return [0,1,2,3,4].map(function(s0){return mmOf(k,s0);});}
function renderPos(){var k=st.pos,nm=letterSpell(st.key),ch=chain(k),pv=$("mmPair").value;
  $("mmFormula").innerHTML='Thế '+k+' ('+nm[k-1]+' '+MODES[k-1]+') = chuỗi mini map '+ch.map(function(m){return '<span>'+m+'</span>';}).join(' · ');
  var pn=["6–5","5–4","4–3","3–2","2–1"];
  $("mmNote").textContent=pn.map(function(p,i){return "cặp "+p+": map "+ch[i]+(i===3?" (dây 2 dịch +1 phím)":"");}).join(" · ")+
    ". Số map = bậc của nốt đầu dây dưới; mỗi dây lên +3 bậc (quãng 4). Gọn nhất thì chỉ cần 3 khối 6–5 · 4–3 · 2–1 = "+ch[0]+" · "+ch[2]+" · "+ch[4]+".";
  var cn=curNotes(),notes=cn.flat,br;
  if(pv===""){br=ch.map(function(m,i){return {s:[i,i+1],t:"map "+m+(i===3?" +1":""),col:i%2};});}
  else{var i=+pv;br=[{s:[i,i+1],t:"map "+ch[i]+(i===3?" (+1 phím)":"")}];}
  $("mmBoard").innerHTML=board(notes,{brackets:br,right:pv===""?175:150,colW:85,rootDeg:k,dim:pv===""?null:[+pv,+pv+1],aria:"thế "+k});
  if(st.sel){var hits=[];ch.forEach(function(m,i){if(m===st.sel)hits.push(pn[i]+(i===3?" (dây 2 +1 phím)":""));});
    $("mmNote").textContent+="  ·  Mini map "+st.sel+(hits.length?" nằm ở cặp dây "+hits.join(", ")+".":" không có trong thế này.");}
  var rows="";for(var t=1;t<=7;t++)rows+='<tr><td>Thế '+t+' · '+nm[t-1]+' '+MODES[t-1]+'</td><td>'+chain(t).join(' · ')+'</td></tr>';
  $("mmTbl").innerHTML='<tr><td><small style="color:var(--muted)">Thế</small></td><td><small style="color:var(--muted)">cặp 6–5 · 5–4 · 4–3 · 3–2 · 2–1</small></td></tr>'+rows;}

function newQ(){var pr=PAIRS[Math.floor(Math.random()*PAIRS.length)],deg=1+Math.floor(Math.random()*7);
  var q=st.q;if(q&&q.deg===deg&&q.pair[0]===pr[0]){deg=deg%7+1;}
  // tìm thế có cặp dây pr bắt đầu bằng bậc deg
  var k=null;for(var t=1;t<=7;t++){if(position(st.key,t)[pr[0]][0].deg===deg){k=t;break;}}
  var p=position(st.key,k),notes=p[pr[0]].concat(p[pr[1]]);
  st.q={pair:pr,deg:deg,k:k,notes:notes,done:false};
  var n0=notes[0],nm=letterSpell(st.key)[deg-1];
  $("mmQ").textContent="Cặp dây "+SN[pr[0]].split(" ")[0]+"–"+SN[pr[1]].split(" ")[0]+", nốt đầu "+nm+" (dây "+SN[pr[0]]+" phím "+n0.f+") trong gam "+KEYS[st.key]+" trưởng → mini map mấy?";
  var h="";for(var i=1;i<=7;i++)h+='<button data-a="'+i+'">'+i+'</button>';$("mmPick").innerHTML=h;
  fb("");$("mmQBoard").innerHTML="";$("mmQPlay").hidden=true;}
function answer(a){var q=st.q;if(!q||q.done)return;var b=$("mmPick").querySelector('[data-a="'+a+'"]');st.tries++;
  if(a===q.deg){q.done=true;st.score++;st.streak++;b.classList.add("ok");
    fb("Đúng — "+letterSpell(st.key)[q.deg-1]+" là bậc "+q.deg+" → mini map "+q.deg+" ("+GN[q.notes[0].grip]+" – "+GN[q.notes[3].grip]+")"+(q.pair[0]===3?". Cặp 3–2: giữ nguyên kiểu nắm, chỉ dịch dây 2 lên 1 phím.":".")+" Dựng thử trên đàn rồi so hình:");
    var lo=q.notes[0].f-1;$("mmQBoard").innerHTML=board(q.notes,{strings:[q.pair[0],q.pair[1]],lo:lo,hi:lo+7,sg:30,aria:"đáp án"});$("mmQPlay").hidden=false;}
  else{st.streak=0;b.classList.add("bad");b.disabled=true;fb("Chưa đúng — đếm lại: "+letterSpell(st.key)[q.deg-1]+" là bậc mấy của "+KEYS[st.key]+" trưởng?");}
  $("mmScore").textContent="Đúng "+st.score+"/"+st.tries+" lần bấm · chuỗi đúng: "+st.streak;}

function render(){renderCards();renderPos();if(!st.q)newQ();}
$("mmCards").addEventListener("click",function(e){var c=e.target.closest(".mmCard");if(!c)return;var k=+c.dataset.k;st.sel=st.sel===k?0:k;stopPlay();renderCards();renderPos();
  if(st.sel){var p=position(st.key,k),host=$("mmCards").querySelector('[data-k="'+k+'"]');playSeq(p[0].concat(p[1]),host,null);}});
$("mmKey").addEventListener("change",function(){st.key=+this.value;stopPlay();fillPos();st.q=null;render();});
$("mmLab").addEventListener("change",function(){st.lab=this.value;render();if(st.q&&st.q.done){var q=st.q,lo=q.notes[0].f-1;$("mmQBoard").innerHTML=board(q.notes,{strings:[q.pair[0],q.pair[1]],lo:lo,hi:lo+7,sg:30});}});
posSel.addEventListener("change",function(){st.pos=+this.value;stopPlay();renderPos();});
$("mmPair").addEventListener("change",function(){stopPlay();renderPos();});
$("mmPlayPos").addEventListener("click",function(){var pv=$("mmPair").value,n=curNotes().flat;if(pv!==""){var i=+pv;n=n.filter(function(x){return x.s===i||x.s===i+1;});}playSeq(n,$("mmBoard"),this);});
$("mmPick").addEventListener("click",function(e){var b=e.target.closest("button[data-a]");if(b)answer(+b.dataset.a);});
$("mmNext").addEventListener("click",function(){stopPlay();newQ();});
$("mmQPlay").addEventListener("click",function(){if(st.q)playSeq(st.q.notes,$("mmQBoard"),this);});
fillPos();
try{if(localStorage.getItem("mmTab")==="1"){showMM(true);render();}}catch(e){}
})();
