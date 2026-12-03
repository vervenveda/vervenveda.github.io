// Local-only collector. No external fetch, provider credentials, page scraping or browser storage.
(async()=>{
 const $=id=>document.getElementById(id),status=$('status'),rows=$('rows');
 if(!['localhost','127.0.0.1','[::1]'].includes(location.hostname)){status.textContent='Use a disposable localhost origin only.';return}
 try{
 const response=await fetch('./fixtures/translation-provider-benchmark.v1.json',{cache:'no-store'});
 if(!response.ok)throw Error('Corpus unavailable');
 const bytes=await response.arrayBuffer(),corpus=JSON.parse(new TextDecoder().decode(bytes));
 const sha=Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',bytes)),x=>x.toString(16).padStart(2,'0')).join('');
 if(corpus.schema!=='vnv-provider-benchmark-v1'||corpus.sourceLanguage!=='en'||corpus.entries.length!==18||new Set(corpus.entries.map(e=>e.id)).size!==18||new Set(corpus.targets).size!==12)throw Error('Invalid corpus');
 for(const target of corpus.targets){const option=document.createElement('option');option.value=target;option.textContent=target;$('language').append(option)}
 let session=null,busy=false;
 const normalize=s=>s.trim().replace(/\s+/g,' ');
 const make=(tag,text)=>{const n=document.createElement(tag);n.textContent=text;return n};
 const update=()=>{ $('run').disabled=busy||!session||session.provider!=='browser-translator';$('export').disabled=busy||!session;$('prepare').disabled=busy;$('language').disabled=busy;$('provider').disabled=busy; };
 function prepare(){
 session={provider:$('provider').value,language:$('language').value,availability:'not-checked',records:[]};rows.replaceChildren();
 for(const e of corpus.entries){
 const article=document.createElement('article'),label=make('strong',e.id+' · '+e.category),source=make('p',e.source),input=document.createElement('textarea'),state=document.createElement('select'),preview=make('p','');
 input.setAttribute('aria-label','Translation for '+e.id);input.maxLength=4000;
 for(const v of ['not-run','returned','failed','unavailable']){const option=make('option',v);option.value=v;state.append(option)}
 state.setAttribute('aria-label','Result status for '+e.id);
 preview.lang=session.language;preview.dir=session.language==='ar'?'rtl':'ltr';
 const record={e,input,state,preview,elapsedMs:null};session.records.push(record);
 const sync=()=>{preview.textContent=state.value==='returned'?input.value:''};
 input.addEventListener('input',()=>{state.value=input.value.trim()?'returned':'not-run';sync()});state.addEventListener('change',sync);
 if(session.provider==='browser-translator'){input.readOnly=true;state.disabled=true}
 article.append(label,source,input,state,preview);rows.append(article);
 }
 status.textContent='Prepared 18 cases for '+session.provider+' / '+session.language+'.';update();
 }
 $('prepare').addEventListener('click',prepare);
 for(const id of ['provider','language'])$(id).addEventListener('change',()=>{session=null;rows.replaceChildren();status.textContent='Prepare the new selection.';update()});
 $('run').addEventListener('click',async()=>{
 if(busy||!session||session.provider!=='browser-translator')return;
 busy=true;update();let model=null;
 try{
 const api=window.Translator,options={sourceLanguage:'en',targetLanguage:session.language};
 session.availability=api?.availability?await api.availability(options):'unavailable';
 if(session.availability!=='available'||!api?.create){for(const r of session.records){r.input.value='';r.state.value='unavailable';r.preview.textContent='';r.elapsedMs=null}status.textContent='Installed model unavailable; no download requested.';return}
 model=await api.create(options);
 for(const r of session.records){
 const start=performance.now();r.input.value='';r.preview.textContent='';
 try{const value=await model.translate(r.e.source);if(typeof value!=='string'||!value.trim()||value.length>4000)throw Error('Invalid response');r.input.value=value;r.state.value='returned';r.preview.textContent=value}catch{r.state.value='failed'}
 r.elapsedMs=Math.round(performance.now()-start);
 }
 status.textContent='Collection complete. Independent language review still required.';
 }catch{session.availability='error';for(const r of session.records){r.input.value='';r.state.value='failed';r.preview.textContent='';r.elapsedMs=null}status.textContent='Browser model initialization failed.'}
 finally{try{model?.destroy?.()}catch{}busy=false;update()}
 });
 $('export').addEventListener('click',()=>{
 if(!session||busy)return;
 const results=session.records.map(r=>{
 const value=r.input.value.trim(),requested=r.state.value;
 const state=requested==='returned'?(value?(normalize(value)===normalize(r.e.source)?'unchanged':'returned'):'failed'):requested;
 const translation=['returned','unchanged'].includes(state)?value:null;
 return {id:r.e.id,category:r.e.category,source:r.e.source,translation,status:state,elapsedMs:r.elapsedMs,fixtureTextApplied:translation!==null&&normalize(r.preview.textContent)===normalize(value),linguisticReview:'pending'};
 });
 const count=s=>results.filter(r=>r.status===s).length;
 const report={schema:'vnv-provider-benchmark-result-v1',corpusSha256:sha,provider:session.provider,language:session.language,recordedAt:new Date().toISOString(),availability:session.availability,browser:navigator.userAgent,attempted:count('returned')+count('unchanged')+count('failed'),returned:count('returned'),unchanged:count('unchanged'),failed:count('failed'),unavailable:count('unavailable'),notRun:count('not-run'),fixtureApplied:results.filter(r=>r.fixtureTextApplied).length,renderedCoverage:null,accuracy:null,rows:results};
 const url=URL.createObjectURL(new Blob([JSON.stringify(report,null,2)],{type:'application/json'})),a=document.createElement('a');a.href=url;a.download='benchmark-'+session.provider+'-'+session.language+'.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);
 });
 $('language').value='fr';$('prepare').disabled=false;status.textContent='Choose a provider and prepare corpus.';
 }catch(e){status.textContent='Collector initialization failed: '+e.message}
})();
