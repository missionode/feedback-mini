const STORE_KEY='fb:data';
const PREFS_KEY='fb:prefs';
function readAll(){try{return JSON.parse(localStorage.getItem(STORE_KEY)||'[]')}catch(e){return []}}
function writeAll(arr){localStorage.setItem(STORE_KEY,JSON.stringify(arr))}
function addFeedback(entry){const all=readAll();all.push(entry);writeAll(all);autoSaveOPFS().catch(()=>{})}
function readPrefs(){try{return JSON.parse(localStorage.getItem(PREFS_KEY)||'{}')}catch(e){return {}}}
function writePrefs(obj){localStorage.setItem(PREFS_KEY,JSON.stringify(obj))}
function filterData({text='',rating='',tag='',date=''}){const all=readAll();return all.filter(r=>{if(rating&&String(r.rating)!==String(rating))return false;if(tag&&!(r.tags||[]).includes(tag))return false;if(date){const d=new Date(r.ts);const ymd=x=>x.toISOString().slice(0,10);if(ymd(d)!==date)return false}if(text&&!(r.comment||'').toLowerCase().includes(text.toLowerCase()))return false;return true})}
function statsRange(days){const since=daysAgo(days).getTime();const arr=readAll().filter(r=>r.ts>=since);return {avg:avg(arr.map(r=>r.rating)).toFixed(2),count:arr.length,series:arr.map(r=>r.rating)}}
function tagBreakdown(days){const since=daysAgo(days).getTime();const out={};readAll().filter(r=>r.ts>=since).forEach(r=>(r.tags||[]).forEach(t=>out[t]=(out[t]||0)+1));return out}
async function autoSaveOPFS(){const prefs=readPrefs();if(!prefs.autoOPFS)return;if(!('storage' in navigator)&&!('getDirectory' in (navigator.storage||{})))return;const root=await navigator.storage.getDirectory();const fname=prefs.opfsName||'feedback-backup.json';const handle=await root.getFileHandle(fname,{create:true});const writable=await handle.createWritable();await writable.write(JSON.stringify(readAll()));await writable.close()}
