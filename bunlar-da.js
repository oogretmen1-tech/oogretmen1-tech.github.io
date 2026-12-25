/* "Bunlar da İşinize Yarar" bölümü — belirli gün sayfalarının altında.
   Kartları değiştirmek için yalnızca aşağıdaki KARTLAR listesini güncellemek yeterli. */
(function(){
var KARTLAR=[
 {et:'1. Sınıf · Yeni',ad:'Z Sesi Fasikülü',adres:'/z-sesi-fasikul.html',gorsel:'https://dijitalogretmen.org/dosyalar2/gorseller/sayfalar/z-sesi-fasikul/s-01.jpg'},
 {et:'1. Sınıf · Yeni · 15',ad:'Okuma Kitapçığı',adres:'/okuma-kitapcigi-15-a-n-e-t-i-l-o-k-u-r-ii-m-uu-s-oo-y-d-z.html',gorsel:'/onizleme-okuma-kitapcigi-15-a-n-e-t-i-l-o-k-u-r-ii-m-uu-s-oo-y-d-z.jpg'},
 {et:'1-4. Sınıf',ad:'Haftalık Ölçme',adres:'/ogrendiklerimizi-degerlendirelim.html',gorsel:'https://dijitalogretmen.org/dosyalar2/gorseller/sayfalar/ogrendiklerimizi-degerlendirelim/1-sinif-12-hafta-degerlendirme-kapak.jpg'},
 {et:'Aralık',ad:'ÇEDES Panosu',adres:'/cedes-aralik-pano.html',gorsel:'/cedes-pano/aralik-duyarlilik-bitmis.jpg'}
];
var yer=document.getElementById('bunlar-da'); if(!yer) return;
var css='.bdi{background:#fff;border:2px solid var(--altin,#C08A2E);border-radius:16px;padding:12px 12px 14px;margin:30px 0 8px}'+
'.bdi h2{margin:0 0 10px!important;border:0!important;padding:0!important;font-size:18px!important}'+
'.bdi-izgara{display:grid;grid-template-columns:repeat(4,1fr);gap:8px}'+
'.bdi-kart{display:flex;flex-direction:column;text-decoration:none;color:var(--metin,#0E1D33);border:2px solid var(--cizgi,#8CA4C1);border-radius:12px;overflow:hidden;background:#fff}'+
'.bdi-kart .on{aspect-ratio:1/1;position:relative;background:var(--acik,#E9EEF4)}'+
'.bdi-kart .on img{position:absolute;left:7%;top:7%;width:86%;height:86%;object-fit:contain}'+
'.bdi-kart .gv{padding:6px 6px 8px;text-align:center}'+
'.bdi-kart .et{display:block;font-size:9.5px;font-weight:700;color:var(--altin,#C08A2E);text-transform:uppercase}'+
'.bdi-kart b{display:block;font-size:12px;line-height:1.25;color:var(--lac2,#16345C)}'+
'.bdi-ana{display:block;text-align:center;margin-top:10px;font-weight:700;font-size:14px;color:var(--lac,#16345C);text-decoration:none}'+
'@media(min-width:720px){.bdi-kart b{font-size:15px}.bdi-kart .et{font-size:11px}.bdi-izgara{gap:12px}}';
var st=document.createElement('style'); st.textContent=css; document.head.appendChild(st);
var h='<h2>Bunlar da İşinize Yarar</h2><div class="bdi-izgara">';
KARTLAR.forEach(function(k){
 h+='<a class="bdi-kart" href="'+k.adres+'"><div class="on"><img src="'+k.gorsel+'" alt="'+k.ad+' ön izleme" loading="lazy"></div><div class="gv"><span class="et">'+k.et+'</span><b>'+k.ad+'</b></div></a>';
});
h+='</div><a class="bdi-ana" href="/">Bütün materyaller için ana sayfaya git</a>';
yer.className='bdi'; yer.innerHTML=h;
})();
