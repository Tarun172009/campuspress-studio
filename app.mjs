import {SCHOOL,samples,channels,limits,normalize,build,fixDraft,audit} from './compose.mjs'
const $=s=>document.querySelector(s),field=$('#input'),modal=$('#modal'),menu=$('#menu')
const safe=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
const lines={
 pen:'M12 20h9M4 14 15 3a2.83 2.83 0 0 1 4 4L8 18l-5 1zM13 5l4 4',
 shield:'M12 2 3.5 5.5V12q1 7 8.5 10 7.5-3 8.5-10V5.5L12 2Zm-4 10 2.8 2.8L16 9.5',
 check:'M21.5 12a9.5 9.5 0 1 1-19 0 9.5 9.5 0 1 1 19 0M8 12l2.8 3L16 9.3',
 grid:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
 clock:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M12 6v6l4 2',
 book:'M12 6Q8 3 2 4v15q6-1 10 2 4-3 10-2V4Q16 3 12 6v15',
 stars:'M10 3q1 8 8.5 9.5Q11 14 10 22q-1-8-8.5-9.5Q9 11 10 3Zm9-1v6m-3-3h6m-3 12v4m-2-2h4',
 save:'M6 3h12a1 1 0 0 1 1 1v17l-7-5-7 5V4a1 1 0 0 1 1-1Z',
 copy:'M10 9h10a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H10a1 1 0 0 1-1-1V10a1 1 0 0 1 1-1ZM15 5V4a1 1 0 0 0-1-1H4a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h1',
 close:'m6 6 12 12M6 18 18 6',down:'m6 9 6 6 6-6',changes:'M9 5h12M9 12h12M9 19h12M3 5h.5M3 12h.5M3 19h.5',trash:'M3 6h18M9 6V3h6v3M5 6l1 15h12l1-15M10 10v7m4-7v7'}
const icon=(n,s=18)=>'<svg width="'+s+'" height="'+s+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+lines[n]+'"/></svg>'
document.querySelectorAll('[data-icon]').forEach(e=>e.insertAdjacentHTML('afterbegin',icon(e.dataset.icon)))
const socials=[
 '<rect x="1" y="1" width="22" height="22" rx="4" fill="#0a6cc4"/><path fill="white" d="M5 9h3v10H5zm1.5-4.6a1.7 1.7 0 1 1 0 3.4 1.7 1.7 0 0 1 0-3.4M10 9h3v1.5c1.5-2.6 6.5-2.8 6.5 2.8V19h-3v-5.1c0-3.2-3.5-3-3.5.1v5h-3z"/>',
 '<defs><linearGradient id="gram" x1="0" y1="1" x2=".8" y2="0"><stop stop-color="#ffc328"/><stop offset=".47" stop-color="#f1286d"/><stop offset="1" stop-color="#8836db"/></linearGradient></defs><rect x="1" y="1" width="22" height="22" fill="url(#gram)" rx="6.2"/><g fill="none" stroke="white" stroke-width="1.8"><rect x="4.8" y="4.8" width="14.4" height="14.4" rx="4.5"/><circle cx="12" cy="12" r="3.4"/></g><circle cx="16.5" cy="7.5" r="1" fill="white"/>',
 '<path d="M1 23l1.7-5.6a10.8 10.8 0 1 1 4 4Z" fill="#16b965"/><path fill="#fff" d="M7 6c.4-.4 1.8-.5 2.1.3l1.1 2.6c.2.6-.7 1.4-1.1 2q1.6 3 4.5 3.9l1.4-1.7c.2-.3.5-.3.9-.1l2.6 1.2c.5.3.2 1.9-.5 2.7-2.7 2.9-9.3-1.6-11.3-5.3Q4.9 8.1 7 6"/>']
const badge=i=>'<svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true">'+socials[i]+'</svg>'
const mark='<svg width="31" height="31" viewBox="0 0 32 32" fill="white" aria-hidden="true"><path d="M10 4h17l-4 6H6zM7 13h19l-4 6H3zM8 22h14l-4 6H4z"/></svg>'
const key='campuspress-1'
let list=[],idx=0,result,dirty=false,pending=[],timer
try{list=JSON.parse(localStorage.getItem(key))||[]}catch{}
const msg=s=>{let el=$('#toast');el.textContent=s;el.hidden=false;clearTimeout(timer);timer=setTimeout(()=>el.hidden=true,2600)}
const save=()=>{try{localStorage.setItem(key,JSON.stringify(list));return true}catch{msg('Browser storage is unavailable. Copy your draft instead.');return false}}
const button=(action,label,image,cls='button')=>'<button class="'+cls+'" data-do="'+action+'">'+(image?icon(image,17):'')+label+'</button>'
const tool=(action,name,image)=>'<button class="edit" title="'+name+'" aria-label="'+name+'" data-do="'+action+'">'+icon(image,17)+'</button>'
function count(){let n=Array.from(field.value).length;$('#counter').textContent=n.toLocaleString('en-IN')+' / 4,000 characters';$('#generate').disabled=!field.value.trim()}
function note(v){$('#notice').textContent=v;$('#notice').hidden=!v}
function correct(){let a=field.value,b=normalize(a,pending);if(a!==b){field.value=b;note('Name corrected to '+SCHOOL+'.');count()}}
function render(){
 const ready=!dirty&&result
 let checks=ready?audit(result.drafts):[],pass=checks.filter(c=>c[1]).length
 $('#audit').innerHTML='<div class="row"><div class="left"><span class="square">'+icon('shield',21)+'</span><h2>Brand checklist</h2></div>'+(ready?'<span class="changes">'+pass+' of 4 passed</span>':'')+'</div>'+(ready?'<div class="audit">'+checks.map(([l,ok])=>'<div class="item">'+icon(ok?'check':'close',17)+l+'</div>').join('')+'</div><div class="checks"><span class="hint">Across all 3 posts</span>'+button('changes','View changes ('+result.changes.length+')','changes','link')+'</div>':'<p class="hint" style="margin-top:14px">Generate posts to check the school name, tone, length and formatting.</p>')
 $('#tabs').innerHTML=channels.map((n,i)=>'<button role="tab" data-do="tab'+i+'" aria-selected="'+(i===idx)+'" aria-controls="preview">'+badge(i)+n+'</button>').join('')
 const el=$('#preview')
 if(!ready){el.innerHTML='<div class="empty"><span class="iconbig">'+icon('stars',33)+'</span><h2>'+channels[idx]+' preview</h2><p>'+(field.value.trim()?'Generate posts to see your revised drafts and posting suggestions.':'Enter your campus news or choose a sample to get started.')+'</p></div>';return}
 let d=result.drafts[idx],type=['li','ig','wa'][idx],body=safe(d.text).replace(/(^|\s)(#[\p{L}\d_]+)/gu,'$1<span class="tag">$2</span>')
 if(idx===2)body=body.replace(/^\*([^*]+)\*/,'<strong>$1</strong>')
 el.innerHTML='<div class="preview"><div class="row"><div class="channel"><div class="sigil '+type+'">'+mark+'</div><div><h3>'+SCHOOL+'</h3><div class="hint">'+['Professional · Public post','Conversational · Caption','Direct · Group message'][idx]+'</div></div></div>'+tool('edit','Edit '+channels[idx]+' post','pen')+'</div><div class="post '+type+'">'+body+'</div><div class="foot"><span class="count hint">'+icon('check',16)+Array.from(d.text).length+' / '+limits[idx]+' characters</span><div class="aside">'+button('save','Save drafts','save')+button('copy','Copy post','copy','primary')+'</div></div><div class="time"><span class="square">'+icon('clock',20)+'</span><div><h3>Suggested time · <b>'+d.time+(!/[AP]M$/.test(d.time)?'':' IST')+'</b></h3><p>'+d.reason+'</p></div></div></div>'
}
function refresh(){dirty=true;count();render()}
function generate(announce=true){let text=field.value.trim();if(!text)return;correct();let r=build(field.value);r.changes=[...pending,...r.changes];pending=[];field.value=r.input;result=r;dirty=false;idx=0;count();render();if(announce){note(r.changes.some(c=>c[0]==='School name'&&c[1]!=='Missing school name')?'Name corrected to '+SCHOOL+'.':'All three drafts are ready.');if(innerWidth<=860)$('#output').scrollIntoView({behavior:'smooth'})}}
function pop(title,html){modal.innerHTML='<div class="row"><h2 id="mt">'+title+'</h2>'+tool('close','Close','close')+'</div>'+html;if(!modal.open)modal.showModal();modal.scrollTop=0}
function changes(){pop('Brand changes','<p>All three drafts were checked. School name corrections also apply to the input.</p>'+(result.changes.map(([rule,a,b])=>'<section class="diff"><h3>'+safe(rule)+'</h3><div><del>'+safe(a)+'</del> '+icon('check',17)+' <ins>'+safe(b||'Removed')+'</ins></div></section>').join('')||'<h3>No corrections needed</h3><p>Your update already follows the brand rules.</p>'))}
function saved(){pop('Saved drafts','<p>Each saved update includes all three versions in this browser.</p>'+(!list.length?'<h3>No saved drafts yet</h3><p>Use Save drafts on any preview to keep the set.</p>':list.map((r,i)=>'<div class="row saved"><button data-do="load'+i+'">'+safe(r.input.slice(0,98))+(r.input.length>98?'…':'')+'<small>'+new Date(r.date).toLocaleString('en-IN')+'</small></button>'+tool('delete'+i,'Remove saved update','trash')+'</div>').join('')))}
function hide(){menu.hidden=true;$('#examples').setAttribute('aria-expanded','false')}
menu.innerHTML=samples.map(([n],i)=>button('example'+i,n,null,'')).join('')
field.oninput=()=>{pending=[];note('');refresh()}
let pressingGenerate=false
$('#generate').addEventListener('pointerdown',()=>{pressingGenerate=true})
for(const ev of ['pointercancel','pointerup'])document.addEventListener(ev,()=>{pressingGenerate=false})
field.onblur=e=>{if(!pressingGenerate&&e.relatedTarget!==$('#generate'))correct()}
field.onpaste=()=>setTimeout(correct,0)
document.addEventListener('keydown',e=>{if(e.key==='Escape')hide();if(e.target===field&&(e.ctrlKey||e.metaKey)&&e.key==='Enter')generate();if(e.target.getAttribute('role')==='tab'&&['ArrowRight','ArrowLeft'].includes(e.key)){e.preventDefault();idx=(idx+(e.key==='ArrowLeft'?2:1))%3;render();$('#tabs [aria-selected=true]').focus()}})
document.addEventListener('click',async e=>{
 const el=e.target.closest('button'),a=el?.dataset.do
 if(a!=='samples')hide()
 if(!a)return
 const n=Number(a.match(/\d+$/)?.[0])
 if(a==='home'){window.scrollTo({top:0,behavior:'smooth'});return}
 if(a==='samples'){menu.hidden=!menu.hidden;el.setAttribute('aria-expanded',!menu.hidden);return}
 if(a.startsWith('example')||a==='clear'){field.value=a==='clear'?'':samples[n][1];pending=[];note('');refresh();field.focus();return}
 if(a==='generate')return generate()
 if(a.startsWith('tab')){idx=n;render();return}
 if(a==='close'){modal.close();return}
 if(a==='guide')return pop('Brand guide','<h3>Use the full name</h3><p>Write Stride School of Business in full. The studio expands shortened names in your input when you paste, leave the field or generate posts.</p><h3>Keep it clear</h3><p>Use sentence case and plain language. Remove hype, repeated punctuation and exaggerated claims.</p><h3>Write for the channel</h3><p>LinkedIn · Professional context, up to 700 characters.</p><p>Instagram · A lively hook, emojis and focused hashtags, up to 420 characters.</p><p>WhatsApp · A short message with a clear action and no hashtags, up to 300 characters.</p><h3>Plan your post</h3><p>Times are suggestions in Indian Standard Time based on audience routines, not account analytics. Review event dates and details before sharing.</p>')
 if(a==='changes')return changes()
 if(a==='saved')return saved()
 if(a.startsWith('delete')){list.splice(n,1);save();saved();return}
 if(a.startsWith('load')){result=structuredClone(list[n]);field.value=result.input;idx=0;dirty=false;pending=[];count();note('');render();modal.close();return}
 if(!result||dirty)return
 if(a==='save'){list=[{...structuredClone(result),date:Date.now()},...list.filter(x=>x.input!==result.input)].slice(0,40);if(save())msg('Saved all three drafts');return}
 if(a==='copy'){try{await navigator.clipboard.writeText(result.drafts[idx].text);msg(channels[idx]+' post copied')}catch{pop('Copy post','<textarea readonly id="edit" aria-label="Post to copy">'+safe(result.drafts[idx].text)+'</textarea>');$('#edit').select()}return}
 if(a==='edit'){pop('Edit '+channels[idx]+' post','<textarea maxlength="4000" id="edit" aria-label="Edit post">'+safe(result.drafts[idx].text)+'</textarea><div class="controls"><small id="ecount"></small>'+button('apply','Check & save','shield','primary')+'</div>');const ed=$('#edit');ed.oninput=()=>{$('#ecount').textContent=Array.from(ed.value).length+' / '+limits[idx]+' characters';$('[data-do="apply"]').disabled=!ed.value.trim()};ed.oninput();ed.focus();return}
 if(a==='apply'){let {text,changes:logs}=fixDraft($('#edit').value.trim(),idx);result.drafts[idx].text=text;result.changes.push(...logs.map(([r,b,c])=>[r.startsWith(channels[idx])?r:channels[idx]+' · '+r,b,c]));modal.close();render();msg(logs.length?'Brand fixes applied. See View changes.':'Draft checked and updated.')}
})
field.value=samples[0][1];generate(false)
