'use strict';
const $ = id => document.getElementById(id);
const months = 'Januari Februari Maret April Mei Juni Juli Agustus September Oktober November Desember'.split(' ');
const shortMonths = 'Jan Feb Mar Apr Mei Jun Jul Agu Sep Okt Nov Des'.split(' ');
const days = ['Senin–Jumat','Sabtu–Minggu'];
const ranges = ['0','1–7','8–18','19–38','39–84','≥85'];
const groups = ['Pengunjung Baru','Pengunjung Lama'];
const colors = ['#bf430d','#006e70'];
const labels = {days, months, pages:ranges};
const titles = {days:'Jenis hari',months:'Bulan',pages:'Halaman produk'};
const num = value => value.toLocaleString('id-ID');
const dec = value => value.toFixed(2).replace('.',',');
const pct = value => value == null ? '—' : dec(value)+'%';
const fraction = v => num(v.buy)+'/'+num(v.n);
const charts = {};
const data = {};
const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)');
let month = -1, day = -1;

// Tiap entri adalah agregat kunjungan. Hitung rasio dari jumlah, bukan rata-rata persentase.
function stats(rows){
  let n=0,buy=0;
  for(const r of rows){n+=r[4];buy+=r[5];}
  return {n,buy,rate:n ? 100*buy/n : null};
}
const pair = rows => groups.map((_,i)=>stats(rows.filter(r=>r[2]===i)));
const gap = ([a,b]) => a.n && b.n ? a.rate-b.rate : null;
function summarize(rows){
  const overall=stats(rows), [a,b]=pair(rows);
  for(const [i,v] of [a,b].entries()){
    const id=i?'back':'new';
    $(id+'Rate').textContent=pct(v.rate);
    $(id+'Count').textContent=v.n ? num(v.buy)+' dari '+num(v.n)+' kunjungan' : 'Tidak ada kunjungan';
  }
  $('total').textContent=num(overall.n);
  $('orders').textContent=num(overall.buy);
  $('rate').textContent=pct(overall.rate);
  const other=overall.n-a.n-b.n;
  $('other').textContent=other ? 'Total mencakup '+num(other)+' kunjungan kategori lainnya.' : 'Tidak ada kunjungan kategori lainnya pada pilihan ini.';
  const diff=gap([a,b]);
  let text;
  if(diff===null) text='Kedua kelompok belum bisa dibandingkan.<p>Pilih bulan atau jenis hari lain agar kedua kelompok memiliki data.</p>';
  else {
    const higher=diff>0?'Pengunjung Baru':'Pengunjung Lama';
    text=diff===0?'Tingkat pembelian kedua kelompok sama.':'Tingkat pembelian '+higher+' <b>'+dec(Math.abs(diff))+' poin persentase lebih tinggi.</b>';
    let note=a.buy===b.buy?'Jumlah kunjungan dengan pembelian sama.':(a.buy>b.buy?'Pengunjung Baru':'Pengunjung Lama')+' mencatat lebih banyak kunjungan yang menghasilkan pembelian.';
    if(Math.min(a.n,b.n)<30) note='Jumlah kunjungan salah satu kelompok kurang dari 30. Baca persentase dengan hati-hati.';
    text+='<p>'+note+'</p>';
  }
  $('insight').innerHTML=text;
}
const noteIds={days:'dayNote',months:'monthNote',pages:'pageNote'};
const people=groups;
function strongest(rows){
  return rows.reduce((best,row)=>!best||row.value>best.value?row:best,null);
}
function updateChartNote(id,chart){
  const rows=data[id];
  const visible=groups.map((_,j)=>j).filter(j=>chart.isDatasetVisible(j));
  const note=$(noteIds[id]);
  const compared=rows.map((p,i)=>({i,diff:gap(p)})).filter(r=>r.diff!==null);
  const label=i=>labels[id][i]+(id==='pages'?' halaman':'');
  const peak=j=>strongest(rows.map((p,i)=>({i,value:p[j].rate})).filter(r=>r.value!==null));
  if(id==='months'){
    const feb=rows[1][0];
    $('monthLimit').textContent='Tidak ada data untuk Januari dan April. Titik di 0% berarti ada kunjungan, tetapi tidak ada pembelian.'+(visible.includes(0)?(feb.n?' Februari hanya mencatat satu kunjungan dari Pengunjung Baru.':' Tidak ada kunjungan dari Pengunjung Baru pada Februari untuk jenis hari yang dipilih.'):'');
  }
  if(id==='pages'){
    $('pagesScope').textContent=(month<0?'Semua bulan':months[month])+' · '+(day<0?'Semua hari':days[day])+' · '+(visible.length===2?'Semakin panjang garis, semakin besar selisih tingkat pembelian kedua kelompok.':'Grafik hanya menampilkan data '+people[visible[0]]+'.');
    const row=rows[0],both=visible.length===2;
    $('example').textContent='Baris 0 berarti pengunjung tidak membuka halaman produk.'+(both&&row.every(v=>v.n)?' Pada baris ini, '+num(row[0].buy)+' dari '+num(row[0].n)+' kunjungan dari Pengunjung Baru ('+pct(row[0].rate)+') dan '+num(row[1].buy)+' dari '+num(row[1].n)+' kunjungan dari Pengunjung Lama ('+pct(row[1].rate)+') berakhir dengan pembelian.':'');
    const low=rows.flatMap(p=>visible.map(j=>p[j])).filter(v=>v.n && v.n<30).length;
    $('pageLimit').textContent='Angka dalam kurung menunjukkan kunjungan dengan pembelian dibagi total kunjungan. Tanda — berarti tidak ada data.'+(low?' '+low+' kelompok memiliki kurang dari 30 kunjungan.':'');
  }
  if(visible.length===1){
    const j=visible[0], top=peak(j);
    note.textContent=top?'Tingkat pembelian tertinggi untuk '+people[j]+' mencapai '+pct(top.value)+' ('+label(top.i)+', '+fraction(rows[top.i][j])+' kunjungan).':'Tidak ada data untuk pilihan ini. Ubah filter atau tekan Reset.';
    return;
  }
  if(!compared.length){
    note.textContent='Tidak ada pasangan yang bisa dibandingkan. Ubah bulan atau jenis hari untuk melihat kedua kelompok.';
    return;
  }
  const wins=compared.filter(r=>r.diff>0).length;
  const all=compared.every(r=>r.diff>0)?0:compared.every(r=>r.diff<0)?1:null;
  const points=d=>dec(Math.abs(d))+' poin persentase';
  if(id==='days'){
    if(all!==null && compared.length===2){
      const [a,b]=compared.map(r=>Math.abs(r.diff));
      note.textContent='Tingkat pembelian '+people[all]+' lebih tinggi pada kedua jenis hari. Selisihnya '+dec(a)+' poin persentase pada hari biasa dan '+dec(b)+' pada akhir pekan.';
    }else{
      note.textContent=rows.map((p,i)=>{
        const d=gap(p);
        return days[i]+(d===null?' belum bisa dibandingkan':d===0?' sama untuk kedua kelompok':', '+people[d>0?0:1]+' lebih tinggi '+points(d));
      }).join('. ')+'.';
    }
  }else if(id==='months'){
    const a=peak(0),b=peak(1);
    const peaks=a.i===b.i?'Keduanya mencapai puncak pada '+label(a.i)+'.':'Puncak untuk Pengunjung Baru terjadi pada '+label(a.i)+' dan untuk Pengunjung Lama pada '+label(b.i)+'.';
    note.textContent='Tingkat pembelian Pengunjung Baru lebih tinggi pada '+wins+' dari '+compared.length+' bulan yang bisa dibandingkan. '+peaks;
  }else{
    const top=strongest(compared.map(r=>({...r,value:Math.abs(r.diff)})));
    if(!top.value){
      note.textContent='Tingkat pembelian sama pada semua rentang yang bisa dibandingkan.';
      return;
    }
    const lead=all===null?'Tingkat pembelian Pengunjung Baru lebih tinggi pada '+wins+' dari '+compared.length+' rentang yang bisa dibandingkan. ':'Tingkat pembelian '+people[all]+' lebih tinggi pada '+compared.length+' rentang yang bisa dibandingkan. ';
    const small=rows[top.i].some(v=>v.n<30);
    note.textContent=lead+('Selisih terbesar mencapai '+points(top.diff)+' pada '+label(top.i)+'.'+(small?' Sampel pada rentang ini kecil.':''));
  }
}
function updateNotes(){
  const m=month<0?'Semua bulan':months[month], d=day<0?'Semua hari':days[day];
  $('daysScope').innerHTML=m+' · Hari biasa dan akhir pekan'+(day>=0?' · <b>Pilihan '+d+'</b>':'');
  $('monthsScope').innerHTML='Semua bulan · '+d+(month>=0?' · <b>Pilihan '+m+'</b>':'');
  $('pagesScope').textContent=m+' · '+d;

  $('tables').innerHTML=Object.keys(data).map(id=>'<table><caption>'+titles[id]+' · '+$(id+'Scope').textContent+'</caption><thead><tr><th>Kelompok</th><th>Pengunjung Baru</th><th>Pengunjung Lama</th><th>Selisih¹</th></tr></thead><tbody>'+
    data[id].map((p,i)=>'<tr><th scope="row">'+labels[id][i]+'</th>'+p.map(v=>'<td>'+pct(v.rate)+'<span>'+(v.n?fraction(v):'Tanpa data')+'</span></td>').join('')+'<td>'+(gap(p)==null?'—':dec(gap(p)))+'</td></tr>').join('')+'</tbody></table>').join('')+'<p>¹ Tingkat pembelian Pengunjung Baru dikurangi tingkat pembelian Pengunjung Lama, dalam poin persentase. Semua baris mengikuti cakupan grafik masing-masing.</p>';
}
function ceiling(rows,base){
  return Math.max(base,Math.ceil(Math.max(...rows.flat().map(v=>v.rate||0))/10)*10);
}
function drawText(ctx,text,x,y,align='center',color='#53545d',size=12,bold=false){
  ctx.font=(bold?'600 ':'')+size+'px Arial';
  ctx.fillStyle=color;ctx.textAlign=align;ctx.textBaseline='middle';ctx.fillText(text,x,y);
}
// Semua grafik memakai koordinat skala Chart.js untuk menjaga keselarasan saat ukuran layar berubah.
const annotations={
  id:'annotations',
  beforeDraw(chart){
    const id=chart.canvas.id;
    if(id==='pages')return;
    const {ctx,scales:{x},chartArea:a}=chart;
    const selected=id==='days'?day:month;
    ctx.save();
    for(let i=0;i<data[id].length;i++){
      const missing=data[id][i].every(v=>!v.n);
      if(i!==selected&&!missing)continue;
      const w=x.width/data[id].length*(id==='months'?0.72:0.95);
      ctx.fillStyle=missing?'#e9e2d780':'#ffe5c9';
      ctx.fillRect(x.getPixelForValue(i)-w/2,a.top,w,a.height);
    }
    ctx.restore();
  },
  beforeDatasetsDraw(chart){
    if(chart.canvas.id!=='pages'||!chart.isDatasetVisible(0)||!chart.isDatasetVisible(1))return;
    const ctx=chart.ctx;
    ctx.save();ctx.strokeStyle='#9c9789';ctx.lineWidth=3;
    data.pages.forEach((p,i)=>{
      if(gap(p)==null)return;
      const [a,b]=groups.map((_,j)=>chart.getDatasetMeta(j).data[i]);
      if(!a||!b)return;
      ctx.beginPath();ctx.moveTo(a.x,a.y);ctx.lineTo(b.x,b.y);ctx.stroke();
    });
    ctx.restore();
  },
  afterDatasetsDraw(chart){
    const id=chart.canvas.id, {ctx,width,scales:{x,y}}=chart;
    ctx.save();
    if(id==='days'){
      const small=width<400;
      groups.forEach((_,j)=>{
        if(!chart.isDatasetVisible(j))return;
        chart.getDatasetMeta(j).data.forEach((bar,i)=>{
          const v=data.days[i][j];
          drawText(ctx,pct(v.rate),bar.x,(v.n?bar.y:y.bottom)-10,'center','#161923',small?13:14,true);
        });
      });
    }
    if(id==='pages'){
      const col=j=>width-(width<760?228:251)+(width<760?153:167)*j;
      drawText(ctx,'Jumlah halaman',0,9,'left','#414652',12,true);
      drawText(ctx,'produk yang dibuka',0,24,'left','#414652',12,true);
      groups.forEach((name,j)=>{
        if(chart.isDatasetVisible(j))drawText(ctx,name,col(j),14,'center','#414652',13,true);
      });
      data.pages.forEach((p,i)=>{
        const cy=y.getPixelForValue(i);
        drawText(ctx,['0 (tidak ada)','1–7','8–18','19–38','39–84','85 atau lebih'][i],0,cy,'left','#161923',14,true);
        p.forEach((v,j)=>{
          if(!chart.isDatasetVisible(j))return;
          const value=v.n?pct(v.rate)+'  ('+fraction(v)+')':'—';
          drawText(ctx,value,col(j),cy,'center',j?'#146660':colors[0],width<760?12:13,true);
        });
      });
    }
    ctx.restore();
  }
};
function createChart(id){
  const bar=id==='days', horizontal=id==='pages';
  const dataset=groups.map((label,j)=>({
    label,data:[],backgroundColor:colors[j],borderColor:colors[j],borderRadius:4,
    maxBarThickness:70,categoryPercentage:.82,barPercentage:.89,
    clip:bar?undefined:8,pointStyle:j?'rect':'circle',pointRadius:horizontal?6:4.5,
    pointBorderColor:'#fff',pointBorderWidth:1.3,borderWidth:bar?0:2.6,
    borderDash:j?[6,3]:[],spanGaps:false,showLine:!horizontal&&!bar
  }));
  const ticks={color:'#404552',font:{size:13},autoSkip:false,maxRotation:0};
  const numeric={title:{display:true,text:'Tingkat pembelian (%)',color:'#384749',font:{size:12,weight:'bold'}},min:0,max:40,border:{display:false},grid:{color:'#46375a23',drawTicks:false},
    ticks:{...ticks,padding:6,stepSize:10,callback:v=>v+'%'}};
  const categories={title:{display:true,text:bar?'Jenis hari':'Bulan kunjungan',color:'#384749',font:{size:12,weight:'bold'}},type:'category',offset:true,border:{display:false},grid:{display:false},ticks:{...ticks,padding:9}};
  const chart=new Chart($(id),{
    type:bar?'bar':horizontal?'scatter':'line',plugins:[annotations],
    data:{labels:id==='months'?shortMonths:labels[id],datasets:dataset},
    options:{responsive:true,maintainAspectRatio:false,events:[],animation:reduceMotion.matches?false:{duration:420},
      plugins:{legend:{display:false},tooltip:{enabled:false}},
      layout:{padding:{top:bar?16:horizontal?0:8,right:bar?2:0,left:0,bottom:0}},
      scales:horizontal?{x:{...numeric,position:'top'},y:{min:-.5,max:5.5,reverse:true,display:false}}:{x:categories,y:numeric},
      onResize(c,{width}){
        if(horizontal)c.options.layout.padding={left:128,right:width<760?308:340,bottom:0,top:0};
        else c.options.scales.x.ticks.font.size=width<480?12:13;
      }
    }
  });
  const legend=$(id).closest('article').querySelector('.legend');
  legend.innerHTML=groups.map((name,j)=>'<button aria-pressed="true" aria-label="Tampilkan '+name+' pada grafik '+titles[id]+'"><i class="'+(j?'back':'')+'"></i>'+name+'</button>').join('');
  [...legend.children].forEach((btn,j)=>btn.onclick=()=>{
    hideTip();
    chart.setDatasetVisibility(j,!chart.isDatasetVisible(j));
    syncLegend(chart);
    chart.update();
  });
  attachEvents(chart);
  return chart;
}
function syncLegend(chart){
  const id=chart.canvas.id;
  const keys=chart.canvas.closest('article').querySelector('.legend').children;
  const available=groups.map((_,j)=>data[id].some(p=>p[j].n>0));
  // Jika filter baru menyisakan seri tersembunyi saja, pulihkan kedua seri.
  if(!available.some((ok,j)=>ok && chart.isDatasetVisible(j))){
    groups.forEach((_,j)=>chart.setDatasetVisibility(j,true));
  }
  groups.forEach((name,j)=>{
    const visible=chart.isDatasetVisible(j);
    const locked=visible && !(available[1-j] && chart.isDatasetVisible(1-j));
    keys[j].classList.toggle('unavailable',!available[j]);
    keys[j].setAttribute('aria-pressed',visible);
    keys[j].disabled=locked||!available[j];
    keys[j].title=!available[j]?'Tidak ada kunjungan untuk kelompok ini':locked?'Satu kelompok dengan data harus tetap terlihat':(visible?'Sembunyikan ':'Tampilkan ')+name;
    keys[j].setAttribute('aria-label',name+' · '+titles[id]+' · '+keys[j].title);
  });
  updateChartNote(id,chart);
}
function hideTip(){ $('tip').hidden=true; }
function showTip(chart,i){
  const id=chart.canvas.id, p=data[id][i], tip=$('tip');
  let title=id==='pages'?(i===0?'Tidak membuka halaman produk':ranges[i]+' halaman produk'):labels[id][i];
  if(id==='months'&&day>=0)title+=' · '+days[day];
  if(id==='days'&&month>=0)title+=' · '+months[month];
  const shown=p.map((v,j)=>({...v,j})).filter(v=>chart.isDatasetVisible(v.j));
  const diff=shown.length===2?gap(p):null;
  const active=id==='months'?month:day;
  let note=shown.length===1?'':diff==null?'Perbandingan belum tersedia.':'Selisih '+dec(Math.abs(diff))+' poin persentase.';
  if(shown.some(v=>v.n>0&&v.n<30))note+=' Sampel kecil (&lt;30 kunjungan).';
  if(id!=='pages'&&p.some(v=>v.n))note+=active===i?' Pilih lagi untuk membatalkan.':' Pilih untuk memfilter.';
  tip.innerHTML='<strong>'+title+'</strong>'+shown.map(({j,...v})=>'<div><i class="'+(j?'back':'')+'"></i>'+groups[j]+'<b>'+pct(v.rate)+'</b></div><span>'+(v.n?num(v.buy)+' dari '+num(v.n)+' kunjungan menghasilkan pembelian.':'Tidak ada kunjungan.')+'</span>').join('')+(note?'<small>'+note+'</small>':'');
  tip.hidden=false;
  const rect=chart.canvas.getBoundingClientRect();
  const x=rect.left+(id==='pages'?chart.width/2:chart.scales.x.getPixelForValue(i));
  const y=rect.top+(id==='pages'?chart.scales.y.getPixelForValue(i):chart.chartArea.top+25);
  tip.style.left=Math.max(6,Math.min(innerWidth-tip.offsetWidth-6,x-tip.offsetWidth/2))+'px';
  tip.style.top=Math.max(5,Math.min(innerHeight-tip.offsetHeight-5,y>tip.offsetHeight+18?y-tip.offsetHeight-13:y+20))+'px';
}
function attachEvents(chart){
  const el=chart.canvas,id=el.id;
  let index=0;
  el.addEventListener('focus',()=>{index=Math.max(0,id==='months'?month:id==='days'?day:0);});
  function locate(e){
    const r=el.getBoundingClientRect();
    const value=id==='pages'?chart.scales.y.getValueForPixel(e.clientY-r.top):chart.scales.x.getValueForPixel(e.clientX-r.left);
    index=Math.min(labels[id].length-1,Math.max(0,Math.round(value)));
    el.style.cursor=id==='pages'||!data[id][index].some(v=>v.n)?'help':'pointer';
    showTip(chart,index);
  }
  function select(){
    if(id==='pages'||!data[id][index].some(v=>v.n))return;
    const filter=$(id==='days'?'day':'month');
    filter.value=Number(filter.value)===index?-1:index;
    render();showTip(chart,index);
  }
  el.addEventListener('pointermove',e=>{if(e.pointerType==='mouse')locate(e);});
  el.addEventListener('pointerleave',e=>{if(e.pointerType==='mouse')hideTip();});
  el.addEventListener('click',e=>{locate(e);select();});
  el.addEventListener('blur',hideTip);
  el.addEventListener('keydown',e=>{
    if(e.key==='Enter'||e.key===' '){e.preventDefault();showTip(chart,index);select();return;}
    if(!e.key.startsWith('Arrow'))return;
    e.preventDefault();
    index=(index+labels[id].length+(['ArrowRight','ArrowDown'].includes(e.key)?1:-1))%labels[id].length;
    showTip(chart,index);
  });
}
function render(reset=false){
  hideTip();
  month=Number($('month').value);day=Number($('day').value);
  for(const id of ['month','day'])$(id).parentElement.classList.toggle('active',$(id).value!=='-1');
  const inMonth=r=>month<0||r[0]===month;
  const inDay=r=>day<0||r[1]===day;
  const rows=summary.filter(r=>inMonth(r)&&inDay(r));
  summarize(rows);
  data.days=days.map((_,i)=>pair(summary.filter(r=>inMonth(r)&&r[1]===i)));
  data.months=months.map((_,i)=>pair(summary.filter(r=>inDay(r)&&r[0]===i)));
  data.pages=ranges.map((_,i)=>pair(rows.filter(r=>r[3]===i)));
  updateNotes();
  for(const id of Object.keys(data)){
    const chart=charts[id]??=createChart(id);
    const axis=chart.options.scales[id==='pages'?'x':'y'];
    axis.max=ceiling(data[id],id==='days'?30:40);
    axis.ticks.stepSize=axis.max>50?20:10;
    groups.forEach((_,j)=>{
      if(reset)chart.setDatasetVisibility(j,true);
      chart.data.datasets[j].data=data[id].map((p,i)=>id==='pages'?{x:p[j].rate,y:i}:p[j].rate);
    });
    syncLegend(chart);
    chart.update();
  }
}
$('about').onclick=()=>{hideTip();$('info').showModal();};
$('info').onclick=e=>{const r=$('info').getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)$('info').close();};
document.addEventListener('keydown',e=>{if(e.key==='Escape')hideTip();});
document.addEventListener('pointerdown',e=>{if(e.target.tagName!=='CANVAS')hideTip();});
window.addEventListener('scroll',hideTip,{passive:true});
window.addEventListener('resize',hideTip);
async function start(){
  try{
    months.forEach((name,i)=>{if(summary.some(r=>r[0]===i))$('month').add(new Option(name,i));});
    $('month').disabled=$('day').disabled=$('reset').disabled=true;
    $('insight').textContent='Memuat grafik…';
    await loadCharts();
    $('month').onchange=$('day').onchange=()=>render();
    $('reset').onclick=()=>{$('month').value=$('day').value=-1;render(true);};
    render();
    $('month').disabled=$('day').disabled=$('reset').disabled=false;
  }catch(e){
    $('insight').textContent='';
    $('error').hidden=false;
    console.error(e);
  }
}
function loadScript(src, integrity){
  return new Promise((resolve,reject)=>{
    const node=document.createElement('script');
    node.src=src;
    if(integrity){node.integrity=integrity;node.crossOrigin='anonymous';}
    const timeout=setTimeout(()=>{
      node.remove();
      reject(new Error('Waktu tunggu pustaka grafik habis'));
    },integrity?3500:10000);
    node.onload=()=>{
      clearTimeout(timeout);
      if(window.Chart)resolve();
      else reject(new Error('Chart.js tidak tersedia'));
    };
    node.onerror=()=>{clearTimeout(timeout);reject(new Error('Gagal memuat '+src));};
    document.head.append(node);
  });
}
async function loadCharts(){
  if(window.Chart)return;
  if(location.protocol!=='file:'){
    try{
      await loadScript('https://cdn.jsdelivr.net/npm/chart.js@4.5.1/dist/chart.umd.min.js','sha384-jb8JQMbMoBUzgWatfe6COACi2ljcDdZQ2OxczGA3bGNeWe+6DChMTBJemed7ZnvJ');
      return;
    }catch{ /* Salinan lokal memakai versi yang sama. */ }
  }
  await loadScript('vendor/chart.umd.min.js');
}
start();


$('mini').append(document.querySelector('.scene').cloneNode(true));
$('download').href=$('csv2').href='data/online_shoppers_intention.csv';
function route(){
 const options=['beranda','ringkasan','tren','produk'];
 const i=Math.max(0,options.indexOf(location.hash.slice(1)));
 document.body.classList.toggle('home',!i);
 document.querySelectorAll('nav a').forEach((a,j)=>j===i?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'));
 document.querySelectorAll('article').forEach((article,j)=>article.hidden=i!==j+1);
 document.querySelector('.heading h1').textContent=['','Ringkasan belanja','Tren bulanan','Aktivitas Belanja'][i];
 hideTip();
 window.scrollTo(0,0);
 const chart=charts[['','days','months','pages'][i]];
 if(chart){chart.resize();chart.update()}
}
window.addEventListener('hashchange',route);
route();
