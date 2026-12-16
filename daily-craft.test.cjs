const fs=require('fs'),vm=require('vm'),assert=require('assert')
const read=f=>fs.readFileSync(f,'utf8')
const html=read(process.argv[2]||'index.html')
const script=html.split('<script>').pop().split('</script>')[0]
const noop=()=>{}, events={},app={querySelectorAll:()=>[],addEventListener:(k,f)=>(events[k]??=[]).push(f)}
let quota=false
const storage=new Map(),localStorage={setItem(k,v){if(quota)throw Error(); storage.set(k,v)},getItem:k=>storage.get(k),removeItem:k=>storage.delete(k)}
const fakeOld={type:'margins-lesson-pack',version:1,name:'Legacy',id:'legacy',lessons:Array.from({length:6},(_,i)=>({id:'day'+i,title:'Legacy example',passage:i?'A sentence.':'',brief:'Write freely'}))}
const fakeTrial={type:'margins-lesson-pack',version:2,name:'Practice',id:'practice',lessons:Array.from({length:14},(_,i)=>({
 id:'d'+(i+1),title:'Example',type:['copywork','sentence-remix','conversation'][i%3],
 source:{title:'Example',author:'Example',url:'https://example.org/',rightsBasis:'Synthetic',verifiedOn:'2026-12-16'},
 skills:['voice'],passage:'An example.',notice:'Listen',craftReveal:'Repeat',challenge:'Write',instructions:['First','Second'],invitations:['One','Two']
}))}
const context={release:process.argv[5]?read(process.argv[5]):JSON.stringify({...fakeTrial,id:'studio-fixture',lessons:fakeTrial.lessons.map(x=>({...x,type:'copywork',form:'prose',copyGuide:'Read slowly',passage:'test '.repeat(180),extension:'Extend',craftReveal:'test '.repeat(40),source:{...x.source,location:'Chapter',edition:'Test'}}))}),document:{getElementById:k=>k==='app'?app:null,querySelector:noop,querySelectorAll:()=>[],body:{dataset:{}},addEventListener:noop},window:{addEventListener:noop},location:{protocol:'file:',reload:noop},sessionStorage:localStorage,localStorage,events,assert,console,clearTimeout,setTimeout:noop,clearInterval,setInterval:noop,URL,confirm:()=>true,old:process.argv[3]?read(process.argv[3]):JSON.stringify(fakeOld),trial:process.argv[4]?read(process.argv[4]):JSON.stringify(fakeTrial),setQuota:x=>quota=x}
const tests=`
T.locked=false; S.screen='daily'
assert.match(importPack(old,'old'),/^Imported/)
assert.equal(pack().lessons.length,6)
render()
const fixture={type:'margins-lesson-pack',version:1,id:'test',name:'Test',lessons:[{id:'l',title:'Example',craftType:'copywork',passage:'Test',source:'String'}]}
importPack(JSON.stringify(fixture),'v1')
const pk=pack(),l=curLesson(),p=prog(pk,l)
p.craftCopy='Test'
if(typeof validatePack==='undefined'){
 finishLesson(pk,l);assert(!p.done);console.log('Baseline copy-only rejected')
}else{
 assert.match(importPack(trial,'trial'),/^Imported/)
 assert.equal(pack().lessons.length,14)
 const bytes=backup()
 assert.equal(JSON.stringify(readBackup(bytes)),JSON.stringify(S))
 assert.throws(()=>readBackup('{}'))
 S.theme='night';restore(bytes)
 flushSave();assert.equal(JSON.parse(localStorage.getItem(KEY)).theme,'paper')
 assert.equal(readBackup(localStorage.getItem(recoveryKey)).theme,'night')
 for(const change of [o=>o.version=5,o=>o.lessons[1].id='d1',o=>o.lessons[0].type='other',o=>o.lessons[0].source.url='javascript:void(0)']){
  const o=JSON.parse(trial);change(o);assert(!/^Updated/.test(importPack(JSON.stringify(o),'bad')))
 }
 const before=backup();setQuota(true);assert.match(importPack(old,'old',{path:'bad',sha:'bad'}),/Storage/);setQuota(false)
 assert(!S.daily.packShas.bad)
 console.log('PASS legacy, prototype, 14 lessons, backup, recovery, invalid input and quota')
}
if(typeof craftAction==='function'){
 const act=craftAction, daily=S.daily, trialPack=pack();
 for(const lesson of trialPack.lessons){
   daily.activeLesson=lesson.id;render()
   assert(app.innerHTML.includes('Make it yours'))
 }
 daily.activeLesson='d1'
 const current=currentPractice()
 act('hand');act('finish')
 assert(current.done);assert.equal(daily.samples.length,0)
 act('book')
 const help='<details><summary>Writing coach instructions</summary>'
 assert(app.innerHTML.split(help)[1].split('</details>')[0].includes('Go to Today'))
 assert(app.innerHTML.includes('Ask a writing coach')&&!app.innerHTML.includes('data-op="copyRequest"'))
 act('back');act('type');current.craftCopy='Three copied words'
 for(const n of [15,10,5]){act('duration',String(n));assert.equal(craftClockText(current),n+':00')}
 assert.equal(T.seconds,900)
 current.rebuild='An original thought';current.steal='Sounds different'
 act('finish');act('finish');assert.equal(daily.samples.length,1)
 assert.equal(totalWords(),3)
 act('next');assert.equal(curLesson().id,'d2')
 const mix=currentPractice();mix.mix0='first';mix.mix1='second';mix.rebuild='New subject';act('finish')
 act('next');act('invite','1')
 const conversation=currentPractice();assert.equal(conversation.invite,1)
 conversation.rebuild='Memory';act('finish');act('book')
 assert(app.innerHTML.split(help)[1].split('</details>')[0].includes('For feedback, open'))
 assert.equal((app.innerHTML.match(/data-op="copyRequest"/g)||[]).length,3)
 assert(app.innerHTML.includes('Daily → Settings → Check now'))
 assert.equal(daily.samples.length,3)
 const x=daily.samples[0];act('star',x.id);x.pending='A different thought';act('revise',x.id)
 assert.equal(x.text,'An original thought');assert.equal(daily.samples.at(-1).revisionOf,x.id)
 document.querySelector=k=>k.includes('select')?{value:S.drafts[0].id}:null
 act('draft',x.id);act('draft',x.id)
 assert.equal(draft().chunks.length,1);assert.equal(draft().chunks[0].text,x.text)
 const changed=JSON.parse(trial);changed.lessons[0].passage='Changed'
 importPack(JSON.stringify(changed),'update')
 assert.notEqual(current.snapshot.passage,'Changed')
 assert.equal(readBackup(backup()).daily.samples.length,4)
 assert.equal(parseMd('# Test\\n- One\\n- Two','a').highlights.length,2)
 assert.equal(parseMd('# Test\\n\\nOne\\n\\nTwo','a').highlights.length,2)
 console.log('PASS practice, duration, copy separation, notebook, versioning, draft deduplication, reimport, both Markdown formats')
 const click=(act,id)=>events.click[0]({target:{closest:()=>({dataset:{act,id}})}})
 click('undo');assert.equal(draft().chunks.length,0)
 importText('# Book\\n- First\\n- Other','book')
 const h=book().highlights[0]
 click('togglePrompt',h.id);click('shelve',h.id);assert.equal(S.shelf.length,1)
 click('unshelve',h.id);S.promptNotes[h.id]='Answer';click('moveNote')
 go('write');assert(app.innerHTML.includes('15:00'));go('read');assert(app.innerHTML.includes('Study this passage'));go('daily')
 assert.equal(draftParts(draft()).paras[0],'Answer')
 click('newDraft');click('newDraft');click('newDraft');assert.equal(S.drafts.length,3)
 studyHighlight(h.id);assert.equal(curLesson().passage,h.text);assert.equal(S.holder.length,1)
 deleteHighlights([h.id]);importText('# Book\\n- First\\n- Other','book')
 assert.equal(book().highlights.length,1)
 readBackup(backup())
 console.log('PASS undo, prompts, shelf, Write to Draft, limit, study, deletion memory')
 localStorage.setItem(GH_KEY,JSON.stringify({repo:'a/b',token:'fixture-only'}))
 assert(!backup().includes('fixture-only'))
 let status=200,sha='a',body=old,calls=0
 globalThis.fetch=async url=>{
   calls++
   if(status===0)throw Error()
   return {ok:status===200,status,json:()=>[{name:'test.json',type:'file',path:'packs/test.json',sha}],text:()=>body}
 }
 await syncPacks(true);assert.equal(S.daily.packShas['packs/test.json'],'a')
 const beforeCalls=calls;await syncPacks(true);assert.equal(calls,beforeCalls+1)
 sha='b';body='{';await syncPacks(true);assert.equal(S.daily.packShas['packs/test.json'],'a')
 body=old;setQuota(true);await syncPacks(true);setQuota(false);assert.equal(S.daily.packShas['packs/test.json'],'a')
 await syncPacks(true);assert.equal(S.daily.packShas['packs/test.json'],'b')
 for(const pair of [[401,'token'],[403,'refused'],[404,'folder'],[0,'connection']]){
  status=pair[0];await syncPacks(true);assert(T.syncMsg.includes(pair[1]))
 }
 console.log('PASS simulated sync, SHA skip/update, malformed JSON, quota retry, 401/403/404 and offline')
 const legacyData=JSON.parse(old)
 const saved=backup()
 S=defaults();S.screen='daily';importPack(old,'legacy')
 S.daily.sideOpen=true
 const original=pkey(pack(),curLesson())
 prog(pack(),curLesson()).rebuild='Keep me'
 S.promptNotes.note='Still here'
 S.drafts[0].chunks.push({id:'para',text:'My draft',source:'Test'})
 localStorage.setItem(GH_KEY,JSON.stringify({repo:'olaojo15/margins-data',token:'fixture-only'}))
 let reads=0
 const studySet=JSON.parse(release)
 const feed=[{type:'file',name:'study-'+studySet.id+'.json',path:'trial/study-'+studySet.id+'.json',sha:'new'},{type:'file',name:'request-ignore.json',path:'trial/request-ignore.json',sha:'ignore'}]
 globalThis.fetch=async url=>({ok:true,status:200,json:()=>url.includes('/trial?')?feed:[],text:()=>{reads++;assert(url.includes('ref=daily-craft-v2'));return url.includes('reply-')?JSON.stringify({type:'margins-reply',version:1,id:'testid',feedback:'Reply received.'}):release}})
 await syncPacks(true);await syncPacks(true)
 assert.equal(reads,1)
 assert.equal(S.daily.activePack,legacyData.id)
 assert.equal(S.daily.progress[original].rebuild,'Keep me')
 assert.equal(S.promptNotes.note,'Still here')
 assert.equal(S.drafts[0].chunks[0].text,'My draft')
 assert.equal(S.daily.packs.length,2)
 act('settings');assert(app.innerHTML.includes('Import passages'));assert(app.innerHTML.includes('Save backup'))
 act('collection');assert(!app.innerHTML.includes('>Packs<'))
 const item=works().find(x=>x.pk.id===JSON.parse(release).id)
 const key=pkey(item.pk,item.l)
 act('favourite',key);T.filter='star'
 assert.equal(filteredWorks(works()).length,1)
 assert(readBackup(backup()).daily.favourites[key])
 T.filter='new';assert(filteredWorks(works()).length)
 T.filter='';T.themeFilter=themesOf(item)[0]
 assert.equal(filteredWorks(works()).length,JSON.parse(release).lessons.length)
 T.themeFilter='';act('author',item.author);assert(filteredWorks(works()).every(x=>x.author===item.author))
 act('choose',key);assert.equal(curLesson().id,item.l.id)
 assert(app.innerHTML.includes('Make it yours'))
 for (const x of works().filter(x=>x.pk.id===item.pk.id)){
   act('choose',pkey(x.pk,x.l));assert(app.innerHTML.includes('Literary X-ray'))
   for(const n of [5,10,15]){
    act('duration',String(n));assert(app.innerHTML.includes(esc(x.l.passage)));assert(app.innerHTML.includes(esc(x.l.copyGuide)))
   }
 }
 S=defaults();S.screen='daily';await syncPacks(true)
 assert.equal(pack().id,item.pk.id)
 assert.equal(S.daily.view,'lesson')
 const bad=JSON.parse(release);bad.lessons[0].passage='One sentence.';assert.throws(()=>checkStudy(bad))
 const sample={id:'q',key:'test:q',date:today(),requestId:'testid',title:'Voice',skills:['voice'],text:'Only this entry.',feedback:'Keep local feedback',pending:'Never send this.'}
 S.daily.samples=[sample]
 assert(!JSON.stringify(feedbackRequest(sample)).includes('Never send'))
 feed.push({type:'file',name:'reply-testid.json',path:'trial/reply-testid.json',sha:'answer'})
 await syncPacks(true);assert.equal(sample.coachReply,'Reply received.');assert.equal(sample.feedback,'Keep local feedback')
 assert.equal(readBackup(backup()).daily.samples[0].coachReply,'Reply received.')
 const finished=currentPractice(),firstKey=pkey(pack(),curLesson())
 finished.done='2020-01-01';finished.craftCopy='Copied'
 S.daily.sessions=[{key:firstKey,copy:'Copied',reflection:'',hand:false}]
 finished.rebuild='An unfinished edit';suggestStudy();assert.equal(pkey(pack(),curLesson()),firstKey)
 finished.rebuild='';suggestStudy();assert.notEqual(pkey(pack(),curLesson()),firstKey)
 const earlier={...studySet,id:'craft-fortnight-01',lessons:[{...studySet.lessons[0],id:'old',passage:'Short.'}]}
 for(const busy of [true,false]){
  S=defaults();S.screen='daily';importPack(JSON.stringify(earlier),'old')
  if(busy)currentPractice().craftCopy='In progress'
  await syncPacks(true)
  assert.equal(pack().id,busy?earlier.id:studySet.id)
  if(busy)assert.equal(currentPractice().craftCopy,'In progress')
 }
 console.log('PASS full texts at all durations, short prose rejection, coaching privacy, reply sync, upgrade')
 console.log('PASS private release sync, legacy preservation, settings, multi-theme browsing, favourites, author and studio')
}
`
vm.runInNewContext(script.slice(0,script.lastIndexOf('})();'))+'(async()=>{'+tests+'})()})();',context)
