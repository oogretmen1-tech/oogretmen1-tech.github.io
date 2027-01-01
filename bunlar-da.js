/* "Bunlar da İşinize Yarar" bölümü — belirli gün, ÇEDES ve "Elif Artık Okuyor" sayfalarının altında.
   Yeni fasikül ya da kitapçık çıkınca FASIKUL ve KITAPCIK satırlarını, ay değişince ÇEDES ve Dilimizin Zenginlikleri kartlarını güncelle. */
(function(){
var FASIKUL={et:'1. Sınıf · Yeni',ad:'B Sesi Fasikülü',adres:'/b-sesi-fasikul.html',gorsel:'/sayfalar/b-sesi-fasikul/s-01.jpg'};
var KITAPCIK={et:'1. Sınıf · Yeni',ad:'Okuma Kitapçığı 17',adres:'/okuma-kitapcigi-17-a-n-e-t-i-l-o-k-u-r-ii-m-uu-s-oo-y-d-z-cc-b.html',gorsel:'https://dijitalogretmen.org/dosyalar3/gorseller/sayfalar/okuma-kitapcigi-17-a-n-e-t-i-l-o-k-u-r-ii-m-uu-s-oo-y-d-z-cc-b/s-01.jpg'};
var hikaye=/elif-artik-okuyor/.test(location.pathname);
var cedes=/\/cedes-/.test(location.pathname);
var ELIF={et:'Hikâye Kitabı · Yeni',ad:'Elif Artık Okuyor 3',adres:'/elif-artik-okuyor-3-ses-grubu.html',gorsel:'/onizleme-elif-artik-okuyor-3.jpg'};
var OLCME={et:'1-4. Sınıf',ad:'Haftalık Ölçme',adres:'/ogrendiklerimizi-degerlendirelim.html',gorsel:'https://dijitalogretmen.org/dosyalar2/gorseller/sayfalar/ogrendiklerimizi-degerlendirelim/1-sinif-12-hafta-degerlendirme-kapak.jpg'};
var GUNLER={et:'Pano ve Etkinlik',ad:'Belirli Gün ve Haftalar',adres:'/belirli-gun-ve-haftalar-etkinlikleri.html',gorsel:'/onizleme-pano-23nisan-bitmis-pano.jpg'};
var DILIMIZ={et:'Aralık · 1-4. Sınıf',ad:'Dilimizin Zenginlikleri',adres:'/dilimizin-zenginlikleri-aralik.html',gorsel:'https://dijitalogretmen.org/dosyalar2/dilimizin-zenginlikleri/aralik/1-sinif/s-01-k.jpg'};
var KARTLAR=cedes?[ELIF,DILIMIZ,GUNLER,OLCME,FASIKUL,KITAPCIK]:hikaye?[
 FASIKUL,
 KITAPCIK,
 {et:'İnteraktif Ders',ad:'Hayat Bilgisi',adres:'/1-sinif-hayat-bilgisi.html',gorsel:'https://dijitalogretmen.org/dosyalar/gorseller/sayfalar/1-sinif-hayat-bilgisi/019e94205114.webp',doldur:1},
 GUNLER,
 {et:'Aralık',ad:'ÇEDES Değerler Eğitimi',adres:'/cedes-aralik.html',gorsel:'/cedes-pano/aralik-duyarlilik-bitmis.jpg'},
 DILIMIZ
]:[
 FASIKUL,
 KITAPCIK,
 OLCME,
 {et:'Aralık',ad:'ÇEDES Panosu',adres:'/cedes-aralik-pano.html',gorsel:'/cedes-pano/aralik-duyarlilik-bitmis.jpg'}
];
var yer=document.getElementById('bunlar-da'); if(!yer) return;
var css='.bdi{background:#fff;border:2px solid var(--altin,#C08A2E);border-radius:16px;padding:12px 12px 14px;margin:30px 0 8px}'+
'.bdi h2{margin:0 0 10px!important;border:0!important;padding:0!important;font-size:18px!important}'+
'.bdi-izgara{display:grid;grid-template-columns:repeat(4,1fr);gap:8px}'+
'.bdi-kart{display:flex;flex-direction:column;text-decoration:none;color:var(--metin,#0E1D33);border:2px solid var(--cizgi,#8CA4C1);border-radius:12px;overflow:hidden;background:#fff}'+
'.bdi-kart .on{aspect-ratio:1/1;position:relative;background:var(--acik,#E9EEF4)}'+
'.bdi-kart .on img{position:absolute;left:7%;top:7%;width:86%;height:86%;object-fit:contain}'+
'.bdi-kart .on img.dolu{left:0;top:0;width:100%;height:100%;object-fit:cover;object-position:50% 100%}'+
'.bdi-hikaye{max-width:720px;margin:26px auto 0;box-sizing:border-box;width:calc(100% - 20px);--altin:#C08A2E}'+
'.bdi-hikaye .bdi-izgara{grid-template-columns:repeat(3,1fr);gap:10px}'+
'body.kitapModu .bdi-hikaye{margin-bottom:140px}'+
'@media(min-width:720px){.bdi-hikaye .bdi-izgara{gap:14px}.bdi-hikaye .on{aspect-ratio:4/3!important}}'+
'.ustBar{transition:transform .25s ease}.ustBar.bdi-gizli{transform:translateY(-250%)}'+
'#bdiGit{background:#fff}body:not(.kitapModu) #bdiGit{display:none}@media(max-width:600px){body.kitapModu .ustBar{gap:7px!important}body.kitapModu .ustBar .modBtn{padding:7px 10px;font-size:12px}}'+
'@media(max-width:599px){.bdi .bdi-izgara{grid-template-columns:repeat(2,1fr)!important;gap:10px}.bdi .bdi-kart .on{aspect-ratio:4/3}.bdi .bdi-kart b{font-size:14px}.bdi .bdi-kart .et{font-size:11px}.bdi .bdi-kart .gv{padding:8px 6px 10px}.bdi .bdi-ana{font-size:15px;padding:6px 0}}@media(max-width:400px){body.kitapModu .bdi-hikaye{margin-bottom:200px}}'+
'@media print{.bdi{display:none!important}}'+
'.bdi-kart .gv{padding:6px 6px 8px;text-align:center}'+
'.bdi-kart .et{display:block;font-size:9.5px;font-weight:700;color:var(--altin,#C08A2E);text-transform:uppercase}'+
'.bdi-kart b{display:block;font-size:12px;line-height:1.25;color:var(--lac2,#16345C)}'+
'.bdi-ana{display:block;text-align:center;margin-top:10px;font-weight:700;font-size:14px;color:var(--lac,#16345C);text-decoration:none}'+
'@media(min-width:720px){.bdi-kart b{font-size:15px}.bdi-kart .et{font-size:11px}.bdi-izgara{gap:12px}}';
var st=document.createElement('style'); st.textContent=css; document.head.appendChild(st);
var h='<h2>Bunlar da İşinize Yarar</h2><div class="bdi-izgara">';
KARTLAR.forEach(function(k){
 h+='<a class="bdi-kart" href="'+k.adres+'"><div class="on"><img src="'+k.gorsel+'" alt="'+k.ad+' ön izleme"'+(k.doldur?' class="dolu"':'')+' loading="lazy"></div><div class="gv"><span class="et">'+k.et+'</span><b>'+k.ad+'</b></div></a>';
});
h+='</div><a class="bdi-ana" href="/">Bütün materyaller için ana sayfaya git</a>';
yer.className=(hikaye||cedes)?'bdi bdi-hikaye ekran':'bdi'; yer.innerHTML=h;
/* Kitap modunda ekranın ortasındaki sayfa çevirme oku kartların üstüne binmesin */
var ok=document.querySelector('.cevirBar');
if(hikaye&&ok&&window.IntersectionObserver) new IntersectionObserver(function(e){ ok.style.visibility=e[e.length-1].isIntersecting?'hidden':''; },{rootMargin:'-44% 0px -44% 0px'}).observe(yer);
/* Kitap ekranı doldurduğu için kartlar aşağıda kalıyor; üst şeritteki düğme doğrudan kartlara indirir */
var ust=document.querySelector('.ustBar');
if(hikaye&&ust){
 var git=document.createElement('button'); git.type='button'; git.className='modBtn'; git.id='bdiGit'; git.textContent='Diğer Materyaller';
 git.addEventListener('click',function(){ yer.scrollIntoView({behavior:'smooth',block:'center'}); });
 ust.appendChild(git);
 /* Aşağı inilince şerit yukarı çekilsin, resmin üstünde asılı kalmasın; en üste dönünce yeniden görünsün */
 var son=0;
 window.addEventListener('scroll',function(){
  var y=window.pageYOffset, kitap=document.body.classList.contains('kitapModu');
  if(y<=40) ust.classList.remove('bdi-gizli');
  else if(kitap||y>son+4) ust.classList.add('bdi-gizli');
  else if(y<son-4) ust.classList.remove('bdi-gizli');
  son=y;
 },{passive:true});
}
})();
