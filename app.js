const $=s=>document.querySelector(s),esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const config={sessionId:'EVOLVE-SURAT-20261225',noticeVersion:'1.0',api:'https://script.google.com/macros/s/AKfycby_xgFWEhG7XF4qgZ6Lx66i9BsumpX6gO8NMR01AlnsFk6zBuJxL-1AgwSbSCYFJTI6/exec',query:'https://docs.google.com/forms/d/e/1FAIpQLSdQ8w04zAMdv2yK3OuesWr1Xc7m4njykUYcpBuxm-mkR5C0AA/viewform',feedback:'https://docs.google.com/forms/d/e/1FAIpQLSc9RLC7IQCNgI1ePVJsxeYfSnmEv-frls3Z_jzDqJlR6R6ASg/viewform'}
const key=config.sessionId+'-'+config.noticeVersion, get=k=>{try{return JSON.parse(localStorage.getItem(key+k))}catch{return null}},put=(k,v)=>{try{localStorage.setItem(key+k,JSON.stringify(v))}catch{}}
const flags={suratBranchConsent:'Share my name, WhatsApp number and email with ICAI Surat Branch (WIRC) for EVOLVE participant records and session communication.',aiUpdatesConsent:'Send me AI4AI educational updates and tools.',futureProgrammeConsent:'Tell me about future workshops and programmes.',communityConsent:'Invite me to the AI4AI community.',emailAllowed:'Email',whatsappAllowed:'WhatsApp'}
const tick=(n,s)=>'<label class="tick"><input type="checkbox" name="'+n+'">'+s+'</label>'
Object.entries(flags).forEach(([n,s],i)=>$(i<4?'#choices':'#prefs').innerHTML+=tick(n,s))
const form=$('#access'),wants=()=>!!$('#choices input:not([name=suratBranchConsent]):checked')
form.onchange=()=>{$('#channels').hidden=!wants();if(!wants())$('#prefs').querySelectorAll('input').forEach(i=>i.checked=false)}
form.onsubmit=async e=>{
 e.preventDefault()
 let payload={action:'register',sessionId:config.sessionId,noticeVersion:config.noticeVersion}
 for(let el of form.querySelectorAll('input'))payload[el.name]=el.type==='checkbox'?el.checked:el.value.trim()
 if(wants()&&!payload.emailAllowed&&!payload.whatsappAllowed){$('#channels').parentNode.open=true;$('#error').textContent='Choose Email or WhatsApp for your updates.';return}
 const b=form.querySelector('button');b.disabled=true;b.textContent='Registering…';$('#error').textContent=''
 try{
 const r=await fetch(config.api,{method:'POST',body:JSON.stringify(payload),credentials:'omit',signal:AbortSignal.timeout(45000)})
 const out=await r.json()
 if(!r.ok||out.success!==true){$('#error').textContent=out.message||'Please retry.';return}
 put('registered',true);form.reset();openKit();location.hash='start'
 }catch{$('#error').textContent='Could not confirm registration. Check your connection and retry, or email ca.fenil.leads@gmail.com.'}
 finally{b.disabled=false;b.textContent='Register & open toolkit →'}
}
function forget(){put('registered',false);location.hash='home';location.reload()}
const names=Object.keys(data.files),file=i=>typeof i==='number'?names[i]:i
const link=(url,title)=>'<a class="btn" target="_blank" rel="noopener" href="'+url+'">'+title+' ↗</a>'
const dl=(i,title)=>'<a class="btn ghost" download href="downloads/'+file(i)+'">'+title+' ↓</a>'
const list=group=>names.filter(f=>data.files[f]===group).map(f=>'<div class="file"><span>'+f.replaceAll('-',' ')+'</span><span>'+(f.endsWith('.pdf')?link('downloads/'+f,'Read'):'')+dl(f,'Download')+'</span></div>').join('')
const detail=(title,content)=>'<details><summary>'+title+'</summary>'+content+'</details>'
const card=(title,body)=>'<article class="card"><h3>'+title+'</h3>'+body+'</article>'
const button=(txt,fn)=>'<button onclick="'+fn+'">'+txt+'</button>'
const copyBtn=(k,label='Copy')=>button(label,"copyText('"+k+"',this)")
const textBlock=k=>detail(k,copyBtn(k,'Copy '+k)+'<pre>'+esc(data.texts[k])+'</pre>')
function modal(s){$('#inside').innerHTML=s;$('dialog').showModal();$('dialog').scrollTop=0}
async function copyText(k,b){const v=data.texts[k],orig=b.innerText;try{await navigator.clipboard.writeText(v);b.innerText='Copied ✓';setTimeout(()=>b.innerText=orig,1600)}catch{modal('<p>Select and copy this text</p><textarea readonly style="width:100%;height:45vh">'+esc(v)+'</textarea>');$('#inside textarea').select()}}
const sec=(id,n,label,title,body)=>'<section class="band" id="'+id+'"><div class="wrap"><div class="sec-head"><span class="sec-num">'+n+'</span><p class="eyebrow">'+label+'</p><h2>'+title+'</h2></div>'+body+'</div></section>'
const nav=(id,s)=>'<a class="btn ghost" href="#'+id+'">'+s+' →</a>'
const kit=g=>dl(g+'-kit.zip','Download kit')
const pair=(prefix,n)=>{let keys=Array.from({length:n},(_,i)=>prefix+' '+(i+1));data.texts[prefix]=keys.map(k=>data.texts[k]).join('\n\n');return keys.map(textBlock).join('')+copyBtn(prefix,'Copy workflow')}
function iframe(k,title){return link(config[k],'Open form in a new tab')+'<iframe loading="lazy" class="frame" title="'+title+'" src="'+config[k]+'?embedded=true"></iframe>'}
let slide=0
function move(n){slide=(slide+n+7)%7;$('#slide').src='assets/dummy-carousel-'+slide+'.png';$('#slide').alt='Verification carousel page '+(slide+1);$('#num').textContent=(slide+1)+' / 7'}
function openKit(){
 form.hidden=true;$('.compass').hidden=$('nav').hidden=$('main').hidden=$('#welcome').hidden=false;$('#quick').href='#query';$('#quick').textContent='SPARK your QUERY'
 prompts.forEach(p=>data.texts[p[0]]=p[3]);data.texts.all=prompts.map(p=>p[0]+' '+p[1]+'\n'+p[3]).join('\n\n')
 const tabs=['Workshop','Slides','Build a skill','Audit','Writing','Social studio','Artifacts','DPDP','Scheduling','Publications','Prompts']
 const groups=[...new Set(Object.values(data.files))]
 const capNames=['Projects','Memory','Connectors','Web search','Design','Documents, slides and sheets','Scheduled tasks','Browser assistance','Research','Excel and Office','Plugins']
 const ids=[21,22,23,25,26,27,30,31,32,33,34]
 $('#sections').innerHTML=
 sec('start','01','Start here','Choose your next task',
 '<p>Follow along in the room or practise at home. Start with the slides, choose one skill and build a working example using dummy data. You’ll need a compatible AI account for the exercises.</p>'+[['deck','Session slides'],['skills','Install a skill'],['artifacts','Build a dashboard'],['advanced','Compare tools'],['project','DPDP project'],['schedule','Daily briefing'],['prompts','Find a prompt'],['mastery','Weekly practice'],['query','Ask a question'],['feedback','Give feedback']].map(a=>nav(...a)).join(''))+
 $('#trainer').outerHTML+
 sec('deck','03','Session materials','Keep the slides',
 '<div class="cols"><article><img class="cover" src="assets/deck.png" alt="Presentation cover"></article>'+card('The AI Arsenal · 69 slides','<p>Skills 10–25 · Artifacts 26–37 · Advanced AI 38–63 · Professional review 64–69</p>'+link('downloads/'+names[40],'View slides')+dl(40,'PDF')+dl(1,'PowerPoint')+'<hr>'+link('downloads/'+names[0],'Event brochure')+dl(0,'Brochure'))+'</div>')+
 sec('skills','04','Skills · slides 10–25','Your AI Astras',
 '<p>Pick one recurring task. Define the inputs, steps, output and checks. Read the package before installing, upload it in your platform’s Skills settings if supported, then test on fictional records. Review all scripts before running them.</p>'+list('1.0')+textBlock('Create a Skill')+copyBtn('P01','Copy observation exercise')+copyBtn('P02','Copy test case')+
 card('01 / Statutory audit file','<p>Try the Surya Precision input first. Compare the draft with 50 sample working documents and a master index for FY 2025–26.</p>'+kit('1.1')+copyBtn('P04','Copy test prompt')+detail('Explore the sample file','<ol>'+data.idx.sort().map(x=>'<li>'+esc(x)+'</li>').join('')+'</ol>')+list('1.1'))+
 card('02 / Article writer','<p>Start with a request form. Compare each draft against the original facts and sources.</p>'+kit('1.2')+copyBtn('P11','Copy editing prompt')+button('Compare drafts',"compare()")+list('1.2'))+
 card('03 / Update to Upgrade','<div class="cols"><a href="downloads/dummy-post.png" target="_blank"><img class="slide" alt="Single post example" loading="lazy" src="downloads/dummy-post.png"></a><div><img class="slide" id="slide" alt="Carousel cover" src="assets/dummy-carousel-0.png"><div>'+button('←','move(-1)')+' <span id="num">1 / 7</span> '+button('→','move(1)')+button('Enlarge',"modal(document.querySelector('#slide').outerHTML.replace('id=','data-id='))")+'</div></div></div>'+kit('1.3')+copyBtn('P08','Copy test prompt')+list('1.3')))+
 sec('artifacts','05','Artifacts · slides 26–37','Build working solutions',
 card('Audit dashboard · FY 2026–27','<p>Attach the dummy tracker, then run these prompts in sequence. Check the results against the interactive example below.</p>'+dl(23,'Excel tracker')+pair('Dashboard',3)+'<div id="audit"></div>')+
 card('Due Date Desk · January to March 2027','<p>Run the first prompt, verify the dates against official sources, then run the second. The practice calendar uses invented internal reminders only.</p>'+pair('Calendar',2)+'<div id="calendar"></div>')+kit('2.0')+detail('All artifact files',list('2.0')))+
 sec('advanced','06','Advanced AI · slides 38–63','Eleven capabilities',
 '<p>Open a capability to copy its exercise. Plan details are reproduced from the December 2026 session. Check current availability with your provider.</p>'+link('downloads/'+names[40]+'#page=62','Claude and ChatGPT comparison')+'<div class="grid">'+data.caps.map(([v],i)=>card(capNames[i],'<p>'+esc(v.split('CA use:').pop())+'</p>'+copyBtn('P'+ids[i],'Copy exercise')+link('downloads/'+names[40]+'#page='+(41+i*2),'Plan details'))).join('')+'</div>')+
 sec('project','07','Guided setup','Build a DPDP review project','<p>Create a project, paste the revised instructions, extract and upload the reference files, then test with a redacted document. The October 2026 source pack needs a current-law check. The original index points to separate files missing from this pack. Use the consolidated references.</p>'+textBlock('Project instructions')+dl('project.zip','Project files')+copyBtn('P21','Copy project exercise')+detail('Original files and reference index',list('3.1')))+
 sec('schedule','08','Automation','Your daily professional briefing','<p>Work through the kit in order. Replace all sample names and firm details, verify a manual edition, then configure the 7 am IST schedule. Review account permissions before connecting email.</p>'+kit('3.2')+['Installation','Project setup','Knowledge pack','Memory','Scheduled task','Newsletter example'].map((k,i)=>detail((i+1)+' · '+k,dl(29+i,'Word guide')+copyBtn(k,'Copy document text')+'<pre>'+esc(data.texts[k])+'</pre>')).join(''))+
 sec('library','09','Digital library','Five companion guides','<div class="shelf">'+names.slice(35,40).map((f,i)=>'<article><a href="downloads/'+f+'" target="_blank"><img class="cover" loading="lazy" src="assets/'+f.slice(0,-4)+'-0.png" alt="'+f+'"></a>'+link('downloads/'+f,'Read')+dl(f,[9,8,8,10,7][i]+' pp')+'</article>').join('')+'</div>'+kit('Digital'))+
 sec('prompts','10','Prompt library','Find your prompt','<div class="row"><input aria-label="Search prompts" type="search" id="search" placeholder="Search audit, writing, Excel…"><select aria-label="Category" id="cat">'+['All categories',...new Set(prompts.map(p=>p[2]))].map(x=>'<option>'+x+'</option>').join('')+'</select>'+tick('saved','Favourites')+'</div>'+dl(35,'PDF')+dl('prompts.xlsx','Excel')+dl('prompts.txt','Text')+copyBtn('all','Copy all 36')+link('https://chatgpt.com/','ChatGPT')+link('https://claude.ai/','Claude')+'<p id="count"></p><div id="results"></div>')+
 sec('verify','11','Remember Abhimanyu','AI drafts. You verify. You sign.','<div class="cols">'+['Check the original source','Confirm the applicable date','Recalculate the figures','Redact client identifiers'].map((v,i)=>card(v,['Trace the quotation to the original document.','Check the period and effective date.','Reconcile totals with the underlying records.','Use dummy data and approved systems.'][i])).join('')+'</div>'+copyBtn('P35','Copy self-check')+copyBtn('P36','Copy partner review'))+
 sec('mastery','12','2 January – 27 March 2027','13 weeks of practice','<p>Start with one repeated task, one artifact and a habit of checking every output. Progress stays in this browser.</p><progress max="13" id="bar"></progress><p id="done"></p><div id="plan"></div>'+dl(39,'Mastery plan')+button('Reset progress','resetPlan()'))+
 sec('downloads','13','Download centre','Take the toolkit with you',dl('arsenal.zip','Complete toolkit')+'<p>Includes the consolidated DPDP material. The incomplete index is available separately below. Use the original professional materials as examples for review.</p>'+groups.map((g,i)=>detail(tabs[i],list(g))).join(''))+
 sec('query','14','Ask the trainer','SPARK your QUERY','<p>Use dummy examples. Leave out client identifiers and confidential details.</p>'+iframe('query','SPARK your QUERY'))+
 sec('feedback','15','Stay connected','SPARK your FEEDBACK','<p>Your name is optional. Tell us what you would change for the next session.</p>'+iframe('feedback','SPARK your FEEDBACK')+nav('trainer','Contact the trainer'))
 $('#search').oninput=$('#cat').onchange=$('[name=saved]').onchange=renderPrompts
 renderPrompts();renderPlan();auditView();calendarView()
 let startX;$('#slide').ontouchstart=e=>startX=e.touches[0].clientX;$('#slide').ontouchend=e=>{let dx=e.changedTouches[0].clientX-startX;if(Math.abs(dx)>35)move(dx<0?1:-1)}
}
function compare(){modal('<h2>Compare drafts</h2><div class="cols">'+['Original draft','Edited draft'].map(k=>card(k,esc(data.texts[k]))).join('')+'</div>')}
function renderPrompts(){
 let fav=get('fav')||[],q=$('#search').value.trim().toLowerCase(),cat=$('#cat')
 let a=prompts.filter(p=>(!cat.selectedIndex||cat.value===p[2])&&p.join(' ').toLowerCase().includes(q)&&(!$('[name=saved]').checked||fav.includes(p[0])))
 $('#count').textContent=a.length+' of 36 prompts'
 $('#results').innerHTML=a.map(([id,n,c,v,h])=>detail(id+' · '+esc(n),copyBtn(id,'Copy prompt')+button(fav.includes(id)?'Unsave':'Save', "favourite('"+id+"')")+'<pre>'+esc(v)+'</pre>'+(h?'<b>Check</b> '+esc(h):''))).join('')
}
function favourite(id){let a=new Set(get('fav')||[]);if(a.has(id))a.delete(id);else a.add(id);put('fav',[...a]);renderPrompts()}
function renderPlan(){let a=get('done')||[];$('#plan').innerHTML=weeks.map((v,i)=>{let [title,...body]=v.split('\n');return detail(esc(title),'<pre>'+esc(body.join('\n'))+'</pre><label><input type="checkbox" '+(a.includes(i)?'checked':'')+' onchange="updatePlan()"> Completed</label>')}).join('');updatePlan()}
function resetPlan(){if(confirm('Clear your 13 weekly checkmarks?')){put('done',[]);renderPlan()}}
function updatePlan(){let a=Array.from(document.querySelectorAll('#plan input')).flatMap((x,i)=>x.checked?[i]:[]);put('done',a);$('#bar').value=a.length;$('#done').textContent=a.length+' of 13 complete · '+Math.round(a.length/13*100)+'%'}
const options=(vs,v)=>vs.map(x=>'<option '+(x===v?'selected':'')+'>'+esc(x)+'</option>').join('')
let filter='All tasks',partner=false
const late=r=>r[4]!=='Done'&&r[3]<'2026-12-25'
function auditView(){
 let a=data.audit,b=a.filter(late),c=a.filter(r=>r[4]==='Done'),h=a.filter(r=>r[5]==='Yes'&&r[4]!=='Done')
 let show=a.filter(r=>filter==='All tasks'||filter===r[4]||filter==='Overdue'&&late(r)||filter==='Signing hold'&&h.includes(r))
 let open=a.filter(r=>r[4]!=='Done').sort((x,y)=>x[3].localeCompare(y[3]))
 $('#audit').innerHTML='<div class="stats">'+[a.length,c.length,b.length,h.length].map((v,i)=>'<div><b>'+v+'</b>'+['Tasks','Done','Overdue','Signing holds'][i]+'</div>').join('')+'</div><p>Practice snapshot · 25 Dec 2026. Changes reset on reload.</p>'+
 button(partner?'All tasks':'Partner view','partner=!partner;auditView()')+
 (partner?'<p>Three earliest open items: '+open.slice(0,3).map(r=>esc(r[1])).join(' · ')+'</p><p>Next 45 days: '+open.filter(r=>r[3]>='2026-12-25'&&r[3]<='2027-02-08').length+' due. Open by owner: '+[...new Set(open.map(r=>r[2]))].map(o=>esc(o)+' '+open.filter(r=>r[2]===o).length).join(', ')+'</p>':'')+
 detail('Progress by module',[...new Set(a.map(r=>r[0]))].map(m=>esc(m)+'<progress max="'+a.filter(r=>r[0]===m).length+'" value="'+c.filter(r=>r[0]===m).length+'"></progress>').join(''))+
 '<select aria-label="Filter tasks" onchange="filter=this.value;auditView()">'+options(['All tasks','Overdue','Signing hold','Done','Pending','In review'],filter)+'</select><div class="list">'+show.map(r=>'<div class="file"><span class="'+(late(r)?'danger':'')+'">'+esc(r[1])+'<br>'+esc(r[2])+' · '+r[3]+(late(r)?' · Overdue':'')+(h.includes(r)?' · Signing hold':'')+'</span><select aria-label="Status for '+esc(r[1])+'" onchange="data.audit['+a.indexOf(r)+'][4]=this.value;auditView()">'+options(['Pending','In review','Done'],r[4])+'</select></div>').join('')+'</div>'
}
let month=1,events=['Income Tax','GST','Company law'].flatMap((v,i)=>[1,2,3].map(m=>[m,v,'2027-0'+m+'-'+['12','17','22'][i],false]))
function calendarView(){$('#calendar').innerHTML='<h3>Internal practice reminders</h3><p>These are fictional review dates. Edit or tick them to practise. Changes reset on reload.</p>'+['Jan','Feb','Mar'].map((x,i)=>button((month===i+1?'✓ ':'')+x,'month='+(i+1)+';calendarView()')).join('')+events.map(([m,v,date,done],i)=>m===month?'<div class="file"><label><input type="checkbox" '+(done?'checked':'')+' onchange="events['+i+'][3]=this.checked"> '+v+' review</label><input style="width:auto" aria-label="'+v+' date" type="date" min="2027-0'+m+'-01" max="2027-0'+m+'-'+(m===2?28:31)+'" value="'+date+'" onchange="if(this.value&&this.validity.valid)events['+i+'][2]=this.value;calendarView()"></div>':'').join('')}
if(get('registered'))openKit()
