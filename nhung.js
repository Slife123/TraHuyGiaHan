// Tự chỉnh chiều cao khung tra cứu trên trang slifegym theo nội dung.
addEventListener('message',e=>{
  const h=e.data&&e.data.slifeTraHuyCao;
  if(!(h>0&&h<20000))return;
  for(const f of document.querySelectorAll('iframe.slife-tra-huy'))
    if(f.contentWindow===e.source)f.style.height=Math.ceil(h)+'px';
});
