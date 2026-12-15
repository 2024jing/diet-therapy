/* 小節小測驗：點選項立即顯示對錯與解析 */
(function(){
  const css=`.mini{background:#f0f9ff;border:2px solid #7dd3fc;border-radius:12px;padding:10px 14px;margin:14px 0 18px}
.mini .mt{display:block;color:#075985;font-size:15px;margin-bottom:4px}
.mini .mq{padding:8px 0;border-top:1px dashed #bae6fd}
.mini .mq:first-of-type{border-top:0}
.mini .mq p{margin:0 0 6px;font-size:16px;line-height:1.7}
.mini button{display:block;width:100%;text-align:left;background:#fff;border:1px solid #cbd5e1;border-radius:8px;padding:8px 10px;margin:5px 0;font-size:15px;line-height:1.5;color:#1f2937;cursor:pointer;font-family:inherit}
.mini button.ok{background:#dcfce7;border-color:#22c55e;font-weight:700}
.mini button.ng{background:#fee2e2;border-color:#ef4444}
.mini .me{display:none;background:#fff;border-left:4px solid #0ea5e9;padding:6px 10px;margin-top:6px;font-size:15px;line-height:1.7}
.mini .mq.done .me{display:block}
.mini .mr{font-size:13px;color:#0369a1;background:none;border:0;padding:2px 0;width:auto;display:inline;text-decoration:underline}`;
  const unGl=()=>{document.querySelectorAll('.mini [data-gl]').forEach(sp=>sp.replaceWith(document.createTextNode(sp.textContent)));};
  unGl(); try{window.markGl&&window.markGl();}catch(_){}
  const st=document.createElement('style'); st.textContent=css; document.head.appendChild(st);
  document.addEventListener('click',e=>{
    const b=e.target.closest('.mini button'); if(!b) return;
    const q=b.closest('.mq');
    if(b.classList.contains('mr')){q.classList.remove('done');q.querySelectorAll('button').forEach(x=>x.classList.remove('ok','ng'));return;}
    const btns=[...q.querySelectorAll('button:not(.mr)')], i=btns.indexOf(b), a=+q.dataset.a;
    btns.forEach(x=>x.classList.remove('ok','ng'));
    btns[a].classList.add('ok'); if(i!==a) b.classList.add('ng');
    const r=q.querySelector('.mres'); if(r) r.textContent=i===a?'✅ 答對了！':'❌ 再想想，正確答案已標示綠色。';
    q.classList.add('done');
  });
})();
