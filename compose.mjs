export const SCHOOL='Stride School of Business'
export const samples=[
 ['Startup Pitch Day','SSB is hosting Startup Pitch Day this Friday at 4 PM in the Main Auditorium!!! Six student teams will pitch their ideas to a panel of founders. Register at the student desk.'],
 ['AI workshop','SSB is hosting an AWESOME AI workshop this Saturday at 11 AM in Lab 2!!! Learn to build your first chatbot in a hands-on session. Bring your laptop. DM us to register.'],
 ['Campus festival','Stride Business School is celebrating its annual cultural festival on 16 February from 3 PM at the amphitheatre!! The lineup includes live music, dance and street theatre. Sign up at the student desk.'],
 ['Student achievement','Our student team from S.S.B. won first place at the regional case competition!!! Their proposal helps local shops reduce food waste. Congratulations to the entire team!'],
 ['Applications open','Applications are OPEN for the Entrepreneurship Club at Stride B-School!!! First-year students can apply by 12 August. Email club@example.com to apply.']
]
export const channels=['LinkedIn','Instagram','WhatsApp'],limits=[700,420,300]
const names=/\b(?:stride['’]?s?\s+(?:school|sch(?:oo)?l|shcool|schooll|sc[h]?ool)\s*(?:(?:of|for|o[fv])\s*)?(?:biz|buss?in?esss?|busines|buisness|bussiness|buisiness|businesss|management)|stride\s+(?:b[ -]?school|school|business\s+school|school\s+of\s+biz|business\s+sch[o]+l|sob)|s[.]?\s*s[.]?\s*b\b(?:[.](?=\s+[a-z]|\s+[A-Z][a-z]+\s+(?:day|is|will)|$))?|stride|ssob)\b/gi
const links=/(?:https?:\/\/|www\.)[^\s<>]+|[\w.+-]+@[\w.-]+\.[a-z]{2,}|[@#][\p{L}\d_]+/giu
const len=x=>Array.from(x).length
export function normalize(source,log=[]){
 const rec=(before,after)=>{if(before!==after&&!log.some(v=>v[1]===before&&v[2]===after))log.push(['School name',before,after]);return after}
 return source.split(new RegExp('('+links.source+')',links.flags)).map((part,i)=>{
 if(i%2)return /^#(?:ssb|stride|strideschoolofbusiness)$/i.test(part)?rec(part,SCHOOL):part
 return part.replace(/\b(?:stride school of business|stride business school|stride|s\.?s\.?b\.?)\s*\((?:SSB|S\.S\.B\.?|Stride School of Business)\)/ig,m=>rec(m,SCHOOL)).replace(/\bS\.S\.B\./gi,(m,i,x)=>rec(m,SCHOOL+(i>0&&(/^[ ]+[A-Z][a-z]+ /.test(x.slice(i+m.length))||i+m.length===x.length)?'.':''))).replace(names,m=>rec(m,SCHOOL)).replace(new RegExp('(?:'+SCHOOL+'[ \\t]+){1,}'+SCHOOL,'g'),SCHOOL)
 }).join('')
}
const cleanup=(s,changes)=>s.split(new RegExp('('+links.source+')',links.flags)).map((part,i)=>{
 if(i%2)return part
 const fix=(r,to,why)=>{part=part.replace(r,(m,at,str)=>{let n=typeof to==='function'?to(m,at,str):to;if(m!==n&&!changes.some(c=>c[1]===m&&c[2]===n))changes.push([why,m,n]);return n})}
 fix(/\b(?:AWESOME|amazing|incredible|mind[- ]blowing|super exciting|unmissable|epic|fantastic)\b/gi,'','Removed hype')
 fix(/\b(?:guaranteed success|100% guaranteed|best ever|world[- ]class|game[- ]changing|once[- ]in[- ]a[- ]lifetime)\b/gi,'','Removed unsupported claim')
 fix(/!{2,}|!|\.{3,}/g,'.','Punctuation')
 fix(/\?{2,}/g,'?','Punctuation')
 fix(/\b[A-Z]{3,}\b/g,(m,at,s)=>/^(MBA|BBA|BCA|UGC|IIT|AICTE|NCR|SEO|INR|CEO|CTO|CMO|CFO|STEM|IST|PHD|MOU|IIM|TED|TEDX|IPL|BTECH|CAT|GST|GPA|CGPA|UPI|RSVP|IOT|PDF|NSS|NCC|HRM|PGDM|USA|CSR|FAQ|BFSI|UTC|GDSC|DSA|NPO|NGO)$/.test(m)||(!/^(OPEN|JOIN|NOW|APPLY|REGISTER|OUR|SAVE|THE|DATE|HURRY|TODAY|LAST|CHANCE|NEW|UPDATE|FREE|CAMPUS|LIVE|WIN|WON|ANNOUNCEMENT|ATTEND|TOMORROW|FRIDAY|SATURDAY|LIMITED|SEATS|EVENT|WORKSHOP|THIS|BIG|NEWS|CALLING|CLOSED|URGENT)$/.test(m)&&m.length<5)?m:(at===0||/[.?!]\s+$/.test(s.slice(0,at))?m[0]+m.slice(1).toLowerCase():m.toLowerCase()),'Sentence case')
 fix(/\bu\b(?=\s+(?:can|will|are|should)\b)/gi,'you','Clear wording')
 fix(/\b(?:pls|plz)\b/gi,'please','Clear wording')
 fix(/\b(?:asap)\b/gi,'as soon as possible','Clear wording')
 fix(/\b(?:dm us|dm me)\b/gi,'Message us','Clear wording')
 return part
}).join('').replace(/[ \t]+/g,' ').replace(/ +([,.?!])/g,'$1').replace(/\ban (?=[bcdfghjklmnpqrstvwxyz][a-z])/g,'a ').trim()
const cap=s=>/^(?:https?:|www\.|[\w.+-]+@)/i.test(s)?s:s.replace(/^[a-z]/,a=>a.toUpperCase())
const sentence=s=>!s?'':cap(s)+(/[.!?…:]$/.test(s)||/(?:https?:\/\/|www\.)\S+$/.test(s)?'':'.')
const themes=[
 [/pitch|startup|entrepreneur|founder/i,'Entrepreneurship','What makes a business idea worth backing?','Big ideas take the stage','🚀','Campus startups'],
 [/\bAI\b|chatbot|artificial intelligence/i,'AppliedAI','How do you put AI to work?','AI in action','💻','AI on campus'],
 [/won|winner|award|achievement|congratulat|champion|secured|medal|first place/i,'StudentSuccess','A milestone worth celebrating','A proud moment for our community','🏆','Student spotlight'],
 [/concert|cultural|music|festival|fest\b|dance/i,'CampusCulture','Campus culture in the spotlight','Feel the campus buzz','🎶','Campus culture'],
 [/application|admission|enrol|apply|registration/i,'StudentOpportunities','An opportunity for students','Ready for your next step?','📣','Applications'],
 [/alumni|reunion/i,'AlumniNetwork','Connecting our alumni community','Calling our alumni','🎓','Alumni update'],
 [/placement|internship|hiring|career|recruit/i,'CareerDevelopment','From campus to career','Career corner','💼','Career update'],
 [/workshop|seminar|masterclass|lecture|session|talk|webinar/i,'StudentLearning','Learning beyond the classroom','Time to learn something new','💡','Learning update'],
 [/sports|football|cricket|tournament/i,'CampusSports','Campus sports update','Game time','🏅','Campus sports'],
 [/deadline|reschedul|closure|cancel|closed|exam|postpone|notice/i,'CampusNews','Important campus information','A quick heads-up','📌','Important notice'],
 [/.*/,'CampusLife','Campus news','What’s happening on campus','📍','Campus update']]
function plan(text){
 const urgent=/\btoday\b|\btonight\b|\btomorrow\b|last (?:day|chance)|urgent|cancelled|deadline in|postponed/i.test(text)
 const evening=/\b(?:[4-9]|1[01])(?::\d\d)?\s*pm\b|evening/i.test(text)
 const past=/\b(?:won|finished|wrap(?:ped)?|hosted|celebrated|achieved|concluded)\b/i.test(text)
 return [
 ['9:15 AM',past?'Share the result while alumni and recruiters are catching up before work.':'Reach professionals and alumni before their first meetings.'],
 ['6:30 PM', evening?'Post the evening before the event so students can save it and make plans.':'After classes, students have time to browse and share a post with friends.'],
 ['12:30 PM',past?'The lunch break gives student groups time to share the news.':'A lunch break message gives students time to read the details and respond.']
 ].map(([time,reason],i)=>urgent?[['Now','Give professionals a chance to see this time-sensitive notice.'],['Within 15 minutes','Students may need time to change plans. Share the update before they leave.'],['Now','An immediate group alert helps students act on a short deadline.']][i]:[time,reason])
}
const fit=(s,n)=>{if(len(s)<=n)return s;let a=Array.from(s).slice(0,n-1).join('').replace(/\s+\S*$/,'').replace(/\s*\bStride(?: School(?: of(?: Business)?)?)?$/i,'').trim();return a?a+'…':''}
const ctaRX=/^(?:please |to )?(?:sign up|rsvp|join us|register|apply|send|message|email|visit|click|follow|share|save|book|confirm|contact|submit|enrol|learn more|bring|meet us|find out|congratulat|link\b|https?:|www\.|fill |tap |reach out)/i
export function build(raw){
 let changes=[],input=normalize(raw.trim(),changes),src=cleanup(input,changes)
 let hashtags=src.match(/#[\p{L}\d_]+/gu)||[]
 src=src.replace(/(^|\s)#[\p{L}\d_]+/gu,' ').replace(/ +/g,' ').trim()
 let parts=src.split(/(?<=[.!?])\s+|\n+/).map(s=>s.trim().replace(/^[•-]\s*/,'' )).filter(Boolean)
 if(!parts.length)parts=[hashtags.map(h=>h.slice(1)).join(' ')||input]
 if(parts.length===1&&parts[0].length>130)parts=parts[0].split(/(?=\b(?:Register at|Sign up at|Apply by|Register here|RSVP at)\b)/i).filter(Boolean)
 const topic=themes.find(([r])=>r.test(src.replaceAll(SCHOOL,''))), [,tag,li,ig,emoji,wa]=topic
 const facts=[],calls=[]
 parts.forEach((p,i)=>(i&&ctaRX.test(p)?calls:facts).push(sentence(p)))
 let call=calls.join(' '),body=facts.join(' '),slots=plan(src)
 const drafts=channels.map((name,i)=>{
 const max=limits[i], tags=i===2?'':[...new Set(['#'+tag,...hashtags.filter(h=>h.length<30),'#CampusLife','#StudentCommunity','#BusinessEducation'])].slice(0,i?4:2).join(' ')
 let lead=[li,emoji+' '+ig,'*'+wa+'*'][i]
 let copy=body,cta=call
 if(i===1){copy=copy.replace(SCHOOL+' is hosting ','Join us at '+SCHOOL+' for ').replace(SCHOOL+' is celebrating ','Join '+SCHOOL+' for ').replace(/\. (?=[A-Z])/g,'.\n');if(cta)cta='👉 '+cta}
 if(i===2){
 copy=copy.replace(SCHOOL+' is hosting ',SCHOOL+'\n').replace(SCHOOL+' is celebrating ',SCHOOL+'\n').replace(/\b(?:will be held|will take place) on /gi,'on ').replace(/\. (?=[A-Z])/g,'.\n')
 if(copy.includes(SCHOOL+'\n'))copy=copy.replace(SCHOOL+'\n',SCHOOL+'\n\n')
 if(facts.length>1&&copy.includes(SCHOOL+'\n')&&!/(?:\d|register|apply|bring|free|link|seat|fee|venue|deadline|contact|https?:|@|tomorrow|today|monday|tuesday|wednesday|thursday|friday|saturday|sunday)/i.test(facts.slice(1).join(' '))){copy=copy.split('.\n')[0].replace(/\.?$/,'.')}
 }
 if(i===2)copy=copy.replace(/\n\n(?:an? |its )?([a-zA-Z])/g,(m,c)=>'\n\n'+c.toUpperCase())
 if(!cta)cta=[/won|award|achievement/i.test(src)?'Join us in congratulating the team.':'Share this update with your network.', 'Save this post or share it with a friend.', 'Please share with your group.'][i]
 if(!copy.includes(SCHOOL)&&!cta.includes(SCHOOL)){lead+='\n'+SCHOOL;if(i===0)changes.push(['School name','Missing school name',SCHOOL])}
 const assemble=()=>[lead,copy,cta,tags].filter(Boolean).join('\n\n')
 if(len(assemble())>max){
 let original=len(assemble())
 lead=[li,emoji+' '+ig,'*'+wa+'*'][i]+'\n'+SCHOOL
 copy=copy.replaceAll('Join us at '+SCHOOL+' for ','').replaceAll('Join '+SCHOOL+' for ','').replaceAll(SCHOOL+' is hosting ','').replaceAll(SCHOOL+' is celebrating ','').replaceAll(SCHOOL,'').trim().replace(/^(?:is |at |[-,:. ]+)/,'')
 copy=cap(copy)
 if(len(cta)>Math.round(max*.34))cta=fit(cta,Math.round(max*.34))
 const room=max-len([lead,cta,tags].filter(Boolean).join('\n\n'))-2
 let short=fit(copy,room)
 if(short!==copy){let essentials=(copy.match(/https?:\/\/\S+|(?:\b(?:on|by|at|from|venue|date|time)\s*:?\s+)(?:[A-Z][a-z]+ \d{1,2}|\d{1,2} [A-Za-z]+|\d{1,2}(?::\d\d)?\s*(?:am|pm))\b/gi)||[]).filter(x=>!short.includes(x)).join(' · ');if(essentials&&len(essentials)<room*.6)short=[fit(copy,room-len(essentials)-1),essentials].filter(Boolean).join('\n')}
 copy=short
 changes.push([name+' length',original+' characters',len(assemble())+' characters'])
 }
 let text=assemble()
 if(!text.includes(SCHOOL))text=SCHOOL+'\n\n'+fit(text,max-SCHOOL.length-2)
 return {text,time:slots[i][0],reason:slots[i][1]}
 })
 return {input,changes,drafts}
}
export function fixDraft(raw,i){
 let changes=[],text=cleanup(normalize(raw,changes),changes)
 if(!text.includes(SCHOOL)){changes.push(['School name','Missing school name',SCHOOL]);text=SCHOOL+'\n\n'+text}
 let seen=0,allowed=[2,4,0][i]
 text=text.replace(/(^|\s)#[\p{L}\d_]+/gu,m=>++seen>allowed?'':m).trim()
 if(seen>allowed)changes.push([channels[i]+' format',seen+(seen===1?' hashtag':' hashtags'),allowed+' hashtags'])
 if(len(text)>limits[i]){let a=len(text);text=fit(text,limits[i]);if(!text.includes(SCHOOL))text=SCHOOL+'\n\n'+fit(text,limits[i]-SCHOOL.length-2);changes.push([channels[i]+' length',a+' characters',len(text)+' characters'])}
 return {text,changes}
}
export function audit(drafts){
 return [['Full school name',(s)=>s.includes(SCHOOL)&&normalize(s)===s],['Clear, measured tone',s=>!/(!!|\?\?|\b(?:awesome|amazing|incredible|unmissable|guaranteed success|best ever)\b)/i.test(s.replace(links,''))],['Channel length limits',(s,i)=>len(s)<=limits[i]],['Channel formatting',(s,i)=>i===2?!/(^|\s)#\w/.test(s):i===0?(s.match(/(^|\s)#\w/g)||[]).length<=2:(s.match(/(^|\s)#\w/g)||[]).length<=4]].map(([label,check])=>[label,drafts.every(({text},i)=>check(text,i))])
}
