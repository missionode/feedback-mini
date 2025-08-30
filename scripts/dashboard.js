document.addEventListener('DOMContentLoaded',()=>{
  const s1=statsRange(0);$('#avgToday').textContent=(s1.avg||'0.0');drawSpark($('#sparkToday'),s1.series);
  const s7=statsRange(7);$('#countWeek').textContent=s7.count;drawSpark($('#sparkWeek'),s7.series);
  const s30=statsRange(30);$('#avgMonth').textContent=(s30.avg||'0.0');drawSpark($('#sparkMonth'),s30.series);
  const tags=tagBreakdown(30);const labels=Object.keys(tags);const values=labels.map(k=>tags[k]);drawBar($('#tagChart'),labels,values);
  $('#tagLegend').innerHTML=labels.map(l=>'<span class="chip rounded-full px-2 py-0.5 text-xs">'+l+' • '+tags[l]+'</span>').join('');
  const lows=readAll().filter(r=>r.rating<=2).slice(-10).reverse();
  $('#lowList').innerHTML=lows.map(r=>'<li class="p-3 rounded-xl border border-red-100 bg-red-50"><div class="text-sm font-medium">Rating '+r.rating+' • '+(r.tags||[]).join(', ')+'</div><div class="text-xs text-slate-600">'+(r.comment||'')+'</div><div class="text-xs text-slate-500 mt-1">'+fmtDate(r.ts)+'</div></li>').join('')||'<li class="text-sm text-slate-500">No recent low ratings.</li>';
})
