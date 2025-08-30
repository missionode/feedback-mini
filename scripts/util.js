window.$=sel=>document.querySelector(sel);window.$$=sel=>Array.from(document.querySelectorAll(sel));
function fmtDate(ts){const d=new Date(ts);return d.toLocaleString()}
function daysAgo(n){const d=new Date();d.setDate(d.getDate()-n);d.setHours(0,0,0,0);return d}
function avg(arr){return arr.length?arr.reduce((a,b)=>a+b,0)/arr.length:0}
function dl(filename,text){const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([text],{type:'application/json'}));a.download=filename;a.click();URL.revokeObjectURL(a.href)}
