(()=>{
const base=document.querySelector('link[rel=canonical]').href;
const meta=k=>document.querySelector('meta[property="og:'+k+'"]').content;
const bar=document.querySelector('.hs-share');
const copy=async(btn,txt)=>{
 const old=btn.textContent;
 try {await navigator.clipboard.writeText(txt);btn.textContent='Copied';setTimeout(()=>btn.textContent=old,2000)}
 catch{window.prompt('Copy this link or caption',txt)}
};
const pin=(url,media,description)=>'https://www.pinterest.com/pin/create/button/?'+new URLSearchParams({url,media,description});
bar.querySelector('[data-copy]').onclick=e=>copy(e.currentTarget,document.title+'\n'+meta('description')+'\n'+base);
const share=bar.querySelector('[data-native]');
if(navigator.share){share.hidden=false;share.onclick=async()=>{try{await navigator.share({title:document.title,url:base})}catch(e){if(e.name!=='AbortError')copy(share,base)}}}
const viewer=document.getElementById('viewer');
if(!viewer)return;
const img=document.getElementById('viewerImage'),save=viewer.querySelector('.hs-pin'),link=viewer.querySelector('.hs-copy');
const update=()=>{
 if(!img.getAttribute('src'))return;
 const url=img.dataset.pinUrl||base+'#design='+encodeURIComponent(img.src.split('/').pop());
 save.href=pin(url,img.dataset.pinMedia||img.src,img.dataset.pinDescription||img.alt+' | H-Square Design, Lahore, Pakistan');
 link.onclick=()=>copy(link,url);
};
new MutationObserver(update).observe(img,{attributes:true,attributeFilter:['src','alt']});
function openPin(){
 const id=new URLSearchParams(location.search).get('project');
 const target=location.hash.startsWith('#design=')?location.hash:(/^\d+$/.test(id||'')?document.querySelector('.card img[data-pin-url*="?project='+id+'#"]')?.dataset.pinUrl.match(/#design=.+$/)?.[0]:null);
 if(!target)return;
 const card=[...document.querySelectorAll('.card img[data-pin-media]')].find(el=>'#design='+encodeURIComponent((el.dataset.originalMedia||el.dataset.pinMedia).split('/').pop())===target);
 if(card)card.closest('.card').click();
}
openPin();update();window.addEventListener('hashchange',openPin);
})();