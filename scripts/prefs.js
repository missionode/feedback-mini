document.addEventListener('DOMContentLoaded',()=>{
  const st=()=>{const p=readPrefs();$('#autoStatus').textContent='Status: '+(p.autoOPFS?'enabled':'disabled')+(p.opfsName?(' • '+p.opfsName):'')}
  $('#btnExportAll').addEventListener('click',()=>dl('feedback.json',JSON.stringify(readAll(),null,2)))
  $('#importAll').addEventListener('change',e=>{const f=e.target.files[0];if(!f)return;const r=new FileReader();r.onload=()=>{try{const data=JSON.parse(r.result);if(Array.isArray(data)){writeAll(data);alert('Imported')}else alert('Invalid file')}catch(_){alert('Invalid JSON')}};r.readAsText(f)})
  $('#btnEnableAuto').addEventListener('click',async()=>{try{if(!navigator.storage||!navigator.storage.getDirectory){alert('OPFS not supported in this browser');return}const name=prompt('File name for OPFS backup','feedback-backup.json');if(!name)return;const p=readPrefs();p.autoOPFS=true;p.opfsName=name;writePrefs(p);await autoSaveOPFS();st()}catch(e){alert('Failed to enable auto-save')}})
  $('#btnWriteNow').addEventListener('click',()=>autoSaveOPFS().then(()=>alert('Written')).catch(()=>alert('Failed')))
  $('#btnForget').addEventListener('click',()=>{const p=readPrefs();p.autoOPFS=false;delete p.opfsName;writePrefs(p);st()})
  st()
})
