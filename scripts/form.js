document.addEventListener('DOMContentLoaded',()=>{
  const starWrap=$('#stars');let rating=0;
  starWrap.addEventListener('click',e=>{const v=e.target.dataset.v;if(!v)return;rating=Number(v);updateStars()});
  function updateStars(){$$('.star').forEach(s=>{const v=Number(s.dataset.v);s.textContent=v<=rating?'★':'☆'})}
  const tagsDefault=['Service','Price','Ambience','Speed','Product','Cleanliness','Staff'];
  const wrap=$('#tagWrap');wrap.innerHTML=tagsDefault.map(t=>'<label class="chip px-2 py-1 rounded-full text-sm cursor-pointer"><input type="checkbox" value="'+t+'" class="mr-1">'+t+'</label>').join('');
  $('#submitBtn').addEventListener('click',()=>{
    const tags=Array.from(wrap.querySelectorAll('input:checked')).map(i=>i.value);
    const comment=$('#comment').value.trim();const contact=$('#contact').value.trim();const branch=$('#branch').value;
    if(!rating){alert('Please select a rating');return}
    addFeedback({id:crypto.randomUUID(),rating,tags,comment,contact,branch,ts:Date.now()});
    $('#thanks').classList.remove('hidden');setTimeout(()=>{$('#thanks').classList.add('hidden');updateStars();$$('#tagWrap input').forEach(i=>i.checked=false);$('#comment').value='';$('#contact').value='';$('#branch').value='';rating=0;updateStars()},1200)
  })
})
