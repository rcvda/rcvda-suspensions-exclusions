/* RCVDA Suspensions & Exclusions dashboard — front end. Hand-built inline SVG, no external libraries.
 * Loads suspensions-exclusions-data.json (jsDelivr live, bundled fallback), resolves borough colours
 * from rcvda-core tokens (DESIGN.md hex fallback), tracks dark mode, renders KPIs, SVG charts and a
 * GSS-keyed choropleth. Every categorical panel compares five boroughs with North East and England
 * benchmarks. Borough identity colours for place; UK Government Analysis Function palette for
 * non-identity series; AF single-hue grey sequential for the choropleth. Redcar & Cleveland spotlit. */
(function(){
"use strict";
var NS="http://www.w3.org/2000/svg";
var BOR=["DAR","HAR","MID","RED","STO"];
var AREAS=["DAR","HAR","MID","RED","STO","NE","ENG"];
var NM={DAR:"Darlington",HAR:"Hartlepool",MID:"Middlesbrough",RED:"Redcar & Cleveland",STO:"Stockton-on-Tees",NE:"North East (region, incl. Tees Valley)",ENG:"England"};
var XLAB={DAR:"Darlington",HAR:"Hartlepool",MID:"Middlesbrough",RED:"Redcar",STO:"Stockton",NE:"North East (region, incl. Tees Valley)",ENG:"England"};
var LA_HEX={DAR:"#900030",HAR:"#248000",MID:"#EF8A00",RED:"#217887",STO:"#1D8AD7"};
var LA_HEX_D={DAR:"#C24A72",HAR:"#5AAE3A",MID:"#F2A133",RED:"#4FA3B2",STO:"#5AAEE6"};
var LA_TOKEN={DAR:"--la-darlington",HAR:"--la-hartlepool",MID:"--la-middlesbrough",RED:"--la-redcar-cleveland",STO:"--la-stockton"};
var BENCH={NE:{l:"#8C8C8C",d:"#9AA3AD"},ENG:{l:"#4D4D4D",d:"#C8CED6"}};
var GSSNM={E06000005:"DAR",E06000001:"HAR",E06000002:"MID",E06000003:"RED",E06000004:"STO"};
var AF_L=["#12436D","#28A197","#801650","#F46A25","#3D3D3D","#A285D1"];
var AF_D=["#6BA8D9","#39C2B0","#CC5E8F","#F5894F","#BFBFBF","#C3A9E8"];
var DRAMP=["#e6e6e6","#b0b0b0","#727272","#333333"];
var MAPPLATE="#f3f5f8";
var VIC={
  "octagon-alert":'<path d="M7.86 2h8.28L22 7.86v8.28L16.14 22H7.86L2 16.14V7.86z"/><path d="M12 8v4"/><path d="M12 16h.01"/>',
  layers:'<path d="m12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83Z"/><path d="M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12"/><path d="M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17"/>',
  "users-round":'<path d="M18 21a8 8 0 0 0-16 0"/><circle cx="10" cy="8" r="5"/><path d="M22 20c0-3.37-2-6.5-4-8a5 5 0 0 0-.45-8.3"/>',
  "calendar-clock":'<path d="M21 7.5V6a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h3.5"/><path d="M16 2v4"/><path d="M8 2v4"/><path d="M3 10h5"/><circle cx="16" cy="16" r="6"/><path d="M16 14v2l1 1"/>',
  "map-pin":'<path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/>',
  library:'<path d="m16 6 4 14"/><path d="M12 6v14"/><path d="M8 8v12"/><path d="M4 4v16"/>',
  database:'<ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5v14a9 3 0 0 0 18 0V5"/><path d="M3 12a9 3 0 0 0 18 0"/>'
};
function vicon(n,sz){sz=sz||18;return '<svg class="vic" width="'+sz+'" height="'+sz+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+(VIC[n]||"")+'</svg>';}
function rootOf(host){return host.closest?host.closest(".rcvda-sx"):null;}
function hidOf(host){var r=rootOf(host);if(!r||!host.id)return{};r._hid=r._hid||{};r._hid[host.id]=r._hid[host.id]||{};return r._hid[host.id];}
function selOf(host){var r=rootOf(host);return(r&&r._sel)||null;}
function isBench(a){return a==="NE"||a==="ENG";}
function dimA(host,code){if(isBench(code))return 1;var s=selOf(host);return(s&&code!==s)?0.18:1;}
function cvar(n,fb){var v="";try{v=getComputedStyle(document.documentElement).getPropertyValue(n).trim();}catch(e){}return v||fb;}
function dark(){var t=document.documentElement.getAttribute("data-theme");if(t)return t==="dark";return !!(window.matchMedia&&matchMedia("(prefers-color-scheme:dark)").matches);}
function areaCol(a){if(a==="NE")return dark()?BENCH.NE.d:BENCH.NE.l;if(a==="ENG")return dark()?BENCH.ENG.d:BENCH.ENG.l;return dark()?LA_HEX_D[a]:cvar(LA_TOKEN[a],LA_HEX[a]);}
function laCol(c){return dark()?LA_HEX_D[c]:cvar(LA_TOKEN[c],LA_HEX[c]);}
function af(i){return (dark()?AF_D:AF_L)[i];}
function uiC(host){var cs=getComputedStyle(host);return{ink:cs.getPropertyValue("--n-ink").trim()||"#0e1f40",muted:cs.getPropertyValue("--n-muted").trim()||"#5a6b86",line:cs.getPropertyValue("--n-line").trim()||"#d9e0ea"};}
function el(tag,at){var e=document.createElementNS(NS,tag);if(at)for(var k in at)e.setAttribute(k,at[k]);return e;}
function commas(n){return n==null?"\u2014":Number(n).toLocaleString();}
function hx(h){h=h.replace("#","");return[parseInt(h.slice(0,2),16),parseInt(h.slice(2,4),16),parseInt(h.slice(4,6),16)];}
function lerp(stops,t){t=Math.max(0,Math.min(1,t));var x=t*(stops.length-1),i=Math.min(stops.length-2,Math.floor(x)),f=x-i,a=hx(stops[i]),b=hx(stops[i+1]);return"rgb("+Math.round(a[0]+(b[0]-a[0])*f)+","+Math.round(a[1]+(b[1]-a[1])*f)+","+Math.round(a[2]+(b[2]-a[2])*f)+")";}

/* ---- tooltip ---- */
var TIP;
function tipEl(){if(!TIP){TIP=document.createElement("div");TIP.className="sxtip";document.body.appendChild(TIP);}return TIP;}
function tipShow(host,evt,html){var t=tipEl();t.className="sxtip";t.innerHTML=html;t.style.opacity="1";tipMove(evt);}
function tipMove(evt){if(!TIP)return;var x=evt.clientX+14,y=evt.clientY+14;var w=TIP.offsetWidth,h=TIP.offsetHeight;if(x+w>innerWidth)x=evt.clientX-w-14;if(y+h>innerHeight)y=evt.clientY-h-14;TIP.style.left=x+"px";TIP.style.top=y+"px";}
function tipHide(){if(TIP)TIP.style.opacity="0";}
function hoverable(node,host,html){node.style.cursor="default";node.addEventListener("mouseenter",function(e){tipShow(host,e,html);});node.addEventListener("mousemove",tipMove);node.addEventListener("mouseleave",tipHide);}

/* ---- scales ---- */
function niceMax(v){if(v<=0)return 1;var p=Math.pow(10,Math.floor(Math.log10(v))),f=v/p;var n=f<=1?1:f<=2?2:f<=5?5:10;return n*p;}
function ticks(lo,hi,n){var out=[],step=(hi-lo)/n;for(var i=0;i<=n;i++)out.push(lo+step*i);return out;}
var VBW=360, VBH=248, PADL=34, PADR=12, PADT=12, PADB=50;
function axes(svg,host,lo,hi,fmt,cats,rot){
  var c=uiC(host),pw=VBW-PADL-PADR,ph=VBH-PADT-PADB;
  ticks(lo,hi,4).forEach(function(tv){
    var y=PADT+ph-(tv-lo)/(hi-lo)*ph;
    svg.appendChild(el("line",{x1:PADL,y1:y,x2:VBW-PADR,y2:y,stroke:c.line,"stroke-width":1}));
    var tx=el("text",{x:PADL-5,y:y+3.5,"text-anchor":"end",fill:c.muted,"font-size":9});tx.textContent=fmt(tv);svg.appendChild(tx);
  });
  if(cats)cats.forEach(function(lab,i){
    if(!rot&&cats.length>7&&i%2!==0&&i!==cats.length-1)return;
    var x=PADL+(i+0.5)/cats.length*pw,y=VBH-PADB+(rot?11:13);
    var a={x:x,y:y,fill:c.muted,"font-size":rot?8.5:9,"text-anchor":rot?"end":"middle"};
    if(rot)a.transform="rotate(-30 "+x.toFixed(1)+" "+y.toFixed(1)+")";
    var tx=el("text",a);tx.textContent=lab;svg.appendChild(tx);
  });
  return{pw:pw,ph:ph,x0:PADL,y0:PADT+ph,yFor:function(v){return PADT+ph-(v-lo)/(hi-lo)*ph;}};
}
function newSvg(host){var s=el("svg",{viewBox:"0 0 "+VBW+" "+VBH,class:"chart",role:"img"});host.innerHTML="";host.appendChild(s);return s;}

function barChart(host,o){ /* o:{val:{area:v}, cnt?:{area:n}, pct, unit} 5 boroughs + NE + England */
  var vals=AREAS.map(function(a){return o.val[a];}),s=newSvg(host),hi=niceMax(Math.max.apply(null,vals.filter(function(x){return x!=null;}))),
      A=axes(s,host,0,hi,function(v){return (Math.round(v*10)/10)+(o.pct?"%":"");},AREAS.map(function(a){return XLAB[a];}),true);
  var bw=A.pw/AREAS.length*0.62;
  AREAS.forEach(function(a,i){
    var v=o.val[a];if(v==null)return;
    var x=A.x0+(i+0.5)/AREAS.length*A.pw-bw/2,y=A.yFor(v),h=A.y0-y;
    var r=el("rect",{x:x,y:y,width:bw,height:Math.max(0,h),rx:3,fill:areaCol(a),"fill-opacity":dimA(host,a)});
    if(isBench(a))r.setAttribute("stroke-dasharray","0");
    var cnt=(o.cnt&&o.cnt[a]!=null)?(" \u00b7 "+commas(o.cnt[a])+" "+(o.unit||"")):"";
    hoverable(r,host,"<b>"+NM[a]+"</b>: "+v+(o.pct?"%":"")+cnt);
    s.appendChild(r);
  });
}
function groupedBar(host,o){ /* o:{groups:[{label,color,vals:[7 aligned AREAS]}], pct, unit} */
  var hid=hidOf(host),vis=o.groups.filter(function(g){return !hid[g.label];});
  var all=[];(vis.length?vis:o.groups).forEach(function(g){all=all.concat(g.vals.filter(function(x){return x!=null;}));});
  var s=newSvg(host),hi=niceMax(Math.max.apply(null,all.length?all:[0])),
      A=axes(s,host,0,hi,function(v){return (Math.round(v*10)/10)+(o.pct?"%":"");},AREAS.map(function(a){return XLAB[a];}),true);
  var gw=A.pw/AREAS.length*0.66,bw=gw/(vis.length||1);
  AREAS.forEach(function(a,ai){
    var gx=A.x0+(ai+0.5)/AREAS.length*A.pw-gw/2;
    vis.forEach(function(g,j){
      var v=g.vals[ai];if(v==null)return;
      var x=gx+j*bw,y=A.yFor(v),h=A.y0-y;
      var r=el("rect",{x:x,y:y,width:bw-1,height:Math.max(0,h),rx:2,fill:g.color,"fill-opacity":dimA(host,a)});
      var cnt="";
      hoverable(r,host,"<b>"+NM[a]+" \u2014 "+g.label+"</b>: "+v+(o.pct?"%":"")+cnt);
      s.appendChild(r);
    });
  });
  legend(host,o.groups.map(function(g){return{label:g.label,color:g.color};}));
}
function lineChart(host,o){ /* o:{labels, series:[{label,color,values,dash}], pct} */
  var hid=hidOf(host),_bn={};BOR.forEach(function(b){_bn[NM[b]]=1;});
  var vis=o.series.filter(function(se){return !hid[se.label];});
  var all=[];vis.forEach(function(se){all=all.concat(se.values.filter(function(x){return x!=null;}));});if(!all.length)all=[0];
  var lo=o.zero?0:Math.floor(Math.min.apply(null,all)),hi=Math.ceil(Math.max.apply(null,all));if(hi-lo<2){hi=lo+2;}
  var s=newSvg(host),A=axes(s,host,lo,hi,function(v){return (Math.round(v*10)/10)+(o.pct?"%":"");},o.labels,false);
  vis.forEach(function(se){
    var _s=selOf(host),op=(_s&&_bn[se.label]&&se.label!==NM[_s])?0.16:1;
    var d="";se.values.forEach(function(v,i){if(v==null)return;var x=A.x0+(i/(o.labels.length-1))*A.pw,y=A.yFor(v);d+=(d?"L":"M")+x.toFixed(1)+" "+y.toFixed(1);});
    s.appendChild(el("path",{d:d,fill:"none",stroke:se.color,"stroke-width":se.dash?1.4:2,"stroke-dasharray":se.dash||"","stroke-linejoin":"round","stroke-opacity":op}));
    if(!se.dash)se.values.forEach(function(v,i){if(v==null)return;var x=A.x0+(i/(o.labels.length-1))*A.pw,y=A.yFor(v);var ci=el("circle",{cx:x,cy:y,r:2.6,fill:se.color,"fill-opacity":op});hoverable(ci,host,"<b>"+se.label+"</b> "+o.labels[i]+": "+v+(o.pct?"%":""));s.appendChild(ci);});
  });
  var _x=o.series.filter(function(se){return !_bn[se.label];});
  if(_x.length)legend(host,_x.map(function(se){return{label:se.label,color:se.color};}));
}
function legend(host,items){var hid=hidOf(host);var d=document.createElement("div");d.className="legend";
  d.innerHTML=items.map(function(it){var off=!!hid[it.label];return '<button type="button" class="legitem'+(off?" is-off":"")+'" data-l="'+gesc(it.label)+'" aria-pressed="'+(off?"false":"true")+'"><i style="background:'+it.color+'"></i>'+it.label+'</button>';}).join("");
  d.addEventListener("click",function(e){var b=e.target.closest("button");if(!b)return;var l=b.getAttribute("data-l");hid[l]=!hid[l];var r=rootOf(host);if(r&&r._redraw)r._redraw();});
  host.appendChild(d);}

/* ---- choropleth ---- */
function eachCoord(g,cb){function r(ring){ring.forEach(function(c){cb(c[0],c[1]);});}if(g.type==="Polygon")g.coordinates.forEach(r);else if(g.type==="MultiPolygon")g.coordinates.forEach(function(p){p.forEach(r);});}
function makeProj(geo,W,H,pad){var mnx=1e9,mny=1e9,mxx=-1e9,mxy=-1e9;geo.features.forEach(function(f){eachCoord(f.geometry,function(lo,la){if(lo<mnx)mnx=lo;if(lo>mxx)mxx=lo;if(la<mny)mny=la;if(la>mxy)mxy=la;});});
  var k=Math.cos((mny+mxy)/2*Math.PI/180),lonS=(mxx-mnx)*k,latS=(mxy-mny),iw=W-2*pad,ih=H-2*pad,s=Math.min(iw/lonS,ih/latS),ox=pad+(iw-lonS*s)/2,oy=pad+(ih-latS*s)/2;
  return function(lo,la){return[ox+(lo-mnx)*k*s,oy+(mxy-la)*s];};}
function pathD(g,proj){var d="";function r(ring){ring.forEach(function(c,i){var p=proj(c[0],c[1]);d+=(i?"L":"M")+p[0].toFixed(1)+" "+p[1].toFixed(1);});d+="Z";}if(g.type==="Polygon")g.coordinates.forEach(r);else if(g.type==="MultiPolygon")g.coordinates.forEach(function(p){p.forEach(r);});return d;}
function polyArea(g){function ra(r){var a=0;for(var i=0;i<r.length-1;i++)a+=r[i][0]*r[i+1][1]-r[i+1][0]*r[i][1];return Math.abs(a/2);}var t=0;if(g.type==="Polygon")g.coordinates.forEach(function(r){t+=ra(r);});else if(g.type==="MultiPolygon")g.coordinates.forEach(function(p){p.forEach(function(r){t+=ra(r);});});return t;}
function centroid(g,proj){var sx=0,sy=0,n=0;eachCoord(g,function(lo,la){var p=proj(lo,la);sx+=p[0];sy+=p[1];n++;});return[sx/n,sy/n];}
function choropleth(host,geo,D,sel){
  var hl=D.headline,rate=hl.susp_rate;
  var W=760,H=440,s=el("svg",{viewBox:"0 0 "+W+" "+H,class:"chart",role:"img","aria-label":"Tees Valley boroughs by school suspension rate"});
  host.innerHTML="";host.appendChild(s);
  s.appendChild(el("rect",{x:0,y:0,width:W,height:H,rx:10,fill:MAPPLATE}));
  var proj=makeProj(geo,W,H,14),lo=hl.eng.susp,hi=Math.max.apply(null,BOR.map(function(b){return rate[b];}));
  var feats=geo.features.slice().map(function(f){var code=GSSNM[f.properties.LAD26CD];return{f:f,code:code,a:polyArea(f.geometry)};}).filter(function(x){return x.code;});
  feats.sort(function(a,b){return b.a-a.a;});
  feats.forEach(function(x){var dm=(sel&&x.code!==sel);
    var v=rate[x.code],t=(v-lo)/(hi-lo),fill=lerp(DRAMP,t),border=laCol(x.code);
    var p=el("path",{d:pathD(x.f.geometry,proj),fill:fill,"fill-opacity":dm?0.3:0.9,stroke:border,"stroke-width":dm?1.2:2.6,"stroke-opacity":dm?0.4:1,"stroke-linejoin":"round"});
    hoverable(p,host,"<b>"+NM[x.code]+"</b>: "+v+"% suspension rate \u00b7 "+commas(hl.susp_count[x.code])+" suspensions \u00b7 #"+hl.rank[x.code]+" of "+hl.la_n+" LAs");
    s.appendChild(p);
    var cen=centroid(x.f.geometry,proj);
    var lab=el("text",{x:cen[0],y:cen[1]+3,"text-anchor":"middle","font-size":13,"font-weight":"700",fill:"#1a1a1a","fill-opacity":dm?0.35:0.95});lab.textContent=v+"%";s.appendChild(lab);
  });
}

/* ---- data load ---- */
function loadJSON(src,fb){return fetch(src,{cache:"no-store"}).then(function(r){if(!r.ok)throw 0;return r.json();}).catch(function(){return fb?fetch(fb,{cache:"no-store"}).then(function(r){return r.json();}):Promise.reject();});}

/* ---- render ---- */
function kpi(k,v,n){return '<div class="kpi"><div class="k">'+k+'</div><div class="v">'+v+'</div><div class="n">'+n+'</div></div>';}
var SRCLINKS=[["DfE Suspensions and permanent exclusions in England","https://explore-education-statistics.service.gov.uk/find-statistics/suspensions-and-permanent-exclusions-in-england"]];
function linkSrc(s){for(var i=0;i<SRCLINKS.length;i++){var n=SRCLINKS[i][0],u=SRCLINKS[i][1];if(s.indexOf(n)>=0){s=s.split(n).join('<a href="'+u+'" target="_blank" rel="noopener">'+n+'</a>');}}return s;}
function panel(id,title,sub,src){return '<div class="panel"><h3>'+title+'</h3><p class="sub">'+sub+'</p><div class="chart-host" id="'+id+'"></div><p class="src">Source: '+linkSrc(src)+'</p></div>';}
function amap(bmap,ne,eng){var m={};BOR.forEach(function(b){m[b]=bmap[b];});m.NE=ne;m.ENG=eng;return m;}
function aarr(bmap,idx,ne,eng){return AREAS.map(function(a){return a==="NE"?ne[idx]:a==="ENG"?eng[idx]:bmap[a][idx];});}

function render(host,D,geo){
  var hl=D.headline,rel=D.meta.release,ph=D.by_phase,rs=D.reasons,ch=D.characteristics,dy=D.days;
  var SRC="DfE Suspensions and permanent exclusions in England, "+rel;
  host.innerHTML=
    (host.getAttribute("data-title")?'<h1>'+host.getAttribute("data-title")+'</h1>':'')+
    '<p class="lede">School suspensions and permanent exclusions across the five Tees Valley authorities, each compared with the North East region (the DfE statistical region, which includes Tees Valley) and England, from the DfE local-authority tables ('+rel+'). Redcar &amp; Cleveland is spotlit by default; use the borough key to focus any authority, or "Tees Valley" to compare.</p>'+
    '<div class="borkey" role="group" aria-label="Focus a borough"><span class="borkey-lab">Boroughs</span>'+
      '<button type="button" class="borchip'+(host._sel?"":" is-active")+'" data-bor="" aria-pressed="'+(host._sel?"false":"true")+'">Tees Valley</button>'+
      BOR.map(function(b){var on=host._sel===b;return '<button type="button" class="borchip'+(on?" is-active":"")+'" data-bor="'+b+'" aria-pressed="'+(on?"true":"false")+'"><i style="background:'+laCol(b)+'"></i>'+NM[b]+'</button>';}).join("")+
    '</div>'+
    '<div class="kpis">'+
      kpi("Redcar &amp; Cleveland suspension rate",hl.susp_rate.RED+"%","#"+hl.rank.RED+" of "+hl.la_n+" LAs in England \u00b7 NE region "+hl.ne.susp+"% \u00b7 England "+hl.eng.susp+"%")+
      kpi("Pupils suspended at least once",hl.one_plus_rate.RED+"%","Redcar &amp; Cleveland \u00b7 NE region "+hl.ne.one_plus+"% \u00b7 England "+hl.eng.one_plus+"%")+
      kpi("Permanent exclusion rate",hl.perm_rate.RED+"%","Redcar &amp; Cleveland \u00b7 NE region "+hl.ne.perm+"% \u00b7 England "+hl.eng.perm+"%")+
      kpi("Latest release",rel,"DfE suspensions &amp; exclusions")+
    '</div>'+
    '<div class="band"><h3>'+vicon("octagon-alert")+'Suspensions</h3><div class="rule"></div></div>'+
    '<div class="grid">'+
      panel("c-rate","Suspension rate, "+rel,"Suspensions as a share of pupils, each authority against the North East and England. The five include the highest LA in England.",SRC)+
      panel("c-trend","Suspension rate over time","Local-authority suspension rate with North East and England, 2015/16 onward. The 2019/20 and 2020/21 dips reflect COVID school closures.",SRC)+
      panel("c-oneplus","Pupils suspended at least once","The share of pupils with one or more suspensions \u2014 how many children are affected, not how many suspensions.",SRC)+
      panel("c-phase","By school phase","Suspension rate in primary, secondary and special schools \u2014 the pressure sits in secondary.",SRC)+
    '</div>'+
    '<div class="band"><h3>'+vicon("octagon-alert")+'Permanent exclusions</h3><div class="rule"></div></div>'+
    '<div class="grid">'+
      panel("c-perm","Permanent exclusion rate, "+rel,"Permanent exclusions as a share of pupils \u2014 rarer than suspension, and above England across the boroughs.",SRC)+
    '</div>'+
    '<div class="band"><h3>'+vicon("layers")+'Why \u2014 reasons</h3><div class="rule"></div></div>'+
    '<div class="grid">'+
      panel("c-reasons","Reasons for suspension","DfE records up to seventeen reasons; grouped here into three families. Persistent disruptive behaviour dominates locally more than nationally.",SRC)+
    '</div>'+
    '<div class="band"><h3>'+vicon("users-round")+'Who \u2014 characteristics</h3><div class="rule"></div></div>'+
    '<div class="grid">'+
      panel("c-sex","By sex","Suspension rate for boys and girls.",SRC)+
      panel("c-fsm","By free school meals","Pupils eligible for free school meals against those not eligible.",SRC)+
      panel("c-sen","By special educational needs","Pupils with an EHC plan, on SEN support, and with no identified SEN.",SRC)+
    '</div>'+
    '<div class="band"><h3>'+vicon("calendar-clock")+'Learning lost</h3><div class="rule"></div></div>'+
    '<div class="grid">'+
      panel("c-days","Days of learning lost per suspended pupil","Average school days a suspended pupil misses across the year \u2014 total suspension days divided by pupils suspended at least once.",SRC)+
    '</div>'+
    '<div class="band"><h3>'+vicon("map-pin")+'Where \u2014 suspension rate</h3><div class="rule"></div></div>'+
    '<div class="maprow">'+
      '<div class="panel wide"><h3>Suspension rate across Tees Valley</h3><p class="sub">Borough shading = suspension rate (need), floor = England ('+hl.eng.susp+'%); North East region '+hl.ne.susp+'%. Darker is higher. Boundaries ONS LAD (GSS-keyed).</p>'+
        '<div class="mapwrap"><div class="chart-host" id="c-map"></div></div>'+
        '<div class="legend" id="map-leg"></div>'+
        '<p class="src">Source: '+linkSrc(SRC+'. Boundaries ONS LAD (GSS-keyed).')+'</p></div>'+
    '</div>'+
    '<div class="band"><h3>'+vicon("library")+'Glossary</h3><div class="rule"></div></div>'+
    '<div class="glosswrap" id="c-gloss"></div>'+
    '<div class="foot">'+vicon("database",16)+'<div><b>A living dashboard.</b> Figures are read from the open-data repo <a href="https://github.com/rcvda/tees-valley-suspensions-exclusions" target="_blank" rel="noopener">rcvda/tees-valley-suspensions-exclusions</a> and refresh as new DfE releases are folded in; terms are defined in the shared <a href="https://github.com/rcvda/rcvda-glossary" target="_blank" rel="noopener">RCVDA glossary</a>. Underlying DfE data under the Open Government Licence v3.0; compiled by RCVDA (data CC BY 4.0).</div></div>';

  barChart(host.querySelector("#c-rate"),{val:amap(hl.susp_rate,hl.ne.susp,hl.eng.susp),cnt:hl.susp_count,unit:"suspensions",pct:true});
  lineChart(host.querySelector("#c-trend"),{labels:D.by_year.yr,pct:true,series:BOR.map(function(b){return{label:NM[b],color:laCol(b),values:D.by_year.susp[b]};}).concat([{label:"North East (region)",color:areaCol("NE"),values:D.by_year.susp.NE,dash:"2 3"},{label:"England",color:areaCol("ENG"),values:D.by_year.susp.ENG,dash:"5 4"}])});
  barChart(host.querySelector("#c-oneplus"),{val:amap(hl.one_plus_rate,hl.ne.one_plus,hl.eng.one_plus),pct:true});
  groupedBar(host.querySelector("#c-phase"),{pct:true,groups:[{label:"Primary",color:af(0),vals:aarr(ph.susp,0,ph.ne,ph.eng)},{label:"Secondary",color:af(1),vals:aarr(ph.susp,1,ph.ne,ph.eng)},{label:"Special",color:af(2),vals:aarr(ph.susp,2,ph.ne,ph.eng)}]});
  barChart(host.querySelector("#c-perm"),{val:amap(hl.perm_rate,hl.ne.perm,hl.eng.perm),cnt:hl.perm_count,unit:"exclusions",pct:true});
  groupedBar(host.querySelector("#c-reasons"),{pct:true,groups:[{label:rs.families[0],color:af(0),vals:aarr(rs.pct,0,rs.ne,rs.eng)},{label:rs.families[1],color:af(3),vals:aarr(rs.pct,1,rs.ne,rs.eng)},{label:rs.families[2],color:af(4),vals:aarr(rs.pct,2,rs.ne,rs.eng)}]});
  groupedBar(host.querySelector("#c-sex"),{pct:true,groups:[{label:"Male",color:af(0),vals:aarr(ch.sex,0,ch.ne_sex,ch.eng_sex)},{label:"Female",color:af(3),vals:aarr(ch.sex,1,ch.ne_sex,ch.eng_sex)}]});
  groupedBar(host.querySelector("#c-fsm"),{pct:true,groups:[{label:"FSM-eligible",color:af(1),vals:aarr(ch.fsm,0,ch.ne_fsm,ch.eng_fsm)},{label:"Not eligible",color:af(2),vals:aarr(ch.fsm,1,ch.ne_fsm,ch.eng_fsm)}]});
  groupedBar(host.querySelector("#c-sen"),{pct:true,groups:[{label:"EHC plan",color:af(0),vals:aarr(ch.sen,0,ch.ne_sen,ch.eng_sen)},{label:"SEN support",color:af(3),vals:aarr(ch.sen,1,ch.ne_sen,ch.eng_sen)},{label:"No identified SEN",color:af(5),vals:aarr(ch.sen,2,ch.ne_sen,ch.eng_sen)}]});
  barChart(host.querySelector("#c-days"),{val:amap(dy.avg_days,dy.ne_avg_days,dy.eng_avg_days),unit:"days"});
  choropleth(host.querySelector("#c-map"),geo,D,host._sel);
  host.querySelector("#map-leg").innerHTML='<span><i style="background:linear-gradient(90deg,'+DRAMP.join(",")+');border-radius:2px"></i>Lower \u2192 higher suspension rate</span>';
  glossPanel(host.querySelector("#c-gloss"));
}

/* ---- glossary ---- */
var GLOSS_WIRE=["suspension","permanent-exclusion","suspension-rate","one-plus-suspension-rate","persistent-disruptive-behaviour","free-school-meals","fsm-ever","special-educational-needs","ehc-plan","sen-support"];
var GMAP=null;
function gesc(s){return String(s).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c];});}
function buildGmap(g){
  var byId={};((g&&g.entries)||[]).forEach(function(e){byId[e.id]=e;});
  var list=[];
  GLOSS_WIRE.forEach(function(id){var e=byId[id];if(!e)return;
    var al=e.aliases;al=(al&&al.join)?al.slice():(typeof al==="string"?al.split("|"):[]);al.push(e.term);
    al=al.filter(function(x){return x&&String(x).length>1;});
    al.forEach(function(a){try{list.push({re:new RegExp("\\b"+String(a).replace(/[.*+?^${}()|[\]\\]/g,"\\$&")+"\\b","i"),e:e,len:String(a).length});}catch(_){}});
  });
  list.sort(function(a,b){return b.len-a.len;});
  GMAP={list:list,entries:GLOSS_WIRE.map(function(id){return byId[id];}).filter(Boolean)};
}
function glossPanel(host){
  if(!host)return;
  if(!GMAP||!GMAP.entries||!GMAP.entries.length){host.innerHTML='';return;}
  host.innerHTML='<dl class="gloss">'+GMAP.entries.map(function(e){
    var ab=(e.abbr&&e.abbr!==e.term)?' <span class="gl-abbr">('+gesc(e.abbr)+')</span>':'';
    var src=e.source_url?'<span class="gl-src"><a href="'+gesc(e.source_url)+'" target="_blank" rel="noopener">'+gesc(e.source||"Source")+'</a></span>':'';
    return '<dt>'+gesc(e.term)+ab+'</dt><dd>'+gesc(e.definition)+' '+src+'</dd>';
  }).join("")+'</dl>';
}
function glchip(e,label){
  var src=e.source_url?'<span class="gl-src">Source: <a href="'+gesc(e.source_url)+'" target="_blank" rel="noopener">'+gesc(e.source||e.source_url)+'</a></span>':'';
  return '<span class="gl" tabindex="0">'+gesc(label)+'<span class="gl-pop"><b class="gl-t">'+gesc(e.term)+'</b>'+gesc(e.definition)+src+'</span></span>';
}
function autoGlossEl(elm){
  var text=elm.textContent,marks=[],usedId={},usedPos=[];
  GMAP.list.forEach(function(it){if(usedId[it.e.id])return;var m=it.re.exec(text);if(!m)return;
    var s=m.index,en=s+m[0].length;if(usedPos.some(function(p){return s<p.e&&en>p.s;}))return;
    marks.push({s:s,e:en,txt:m[0],ent:it.e});usedPos.push({s:s,e:en});usedId[it.e.id]=1;});
  if(!marks.length)return;
  marks.sort(function(a,b){return a.s-b.s;});
  var out="",last=0;
  marks.forEach(function(mk){out+=gesc(text.slice(last,mk.s))+glchip(mk.ent,mk.txt);last=mk.e;});
  out+=gesc(text.slice(last));elm.innerHTML=out;
}
function autoGloss(host){if(!GMAP)return;
  [".lede",".panel h3",".panel .sub"].forEach(function(sel){var ns=host.querySelectorAll(sel);for(var i=0;i<ns.length;i++)autoGlossEl(ns[i]);});}
function boot(host){
  var src=host.getAttribute("data-src"),fb=host.getAttribute("data-fallback"),gsrc=host.getAttribute("data-geo"),gfb=host.getAttribute("data-geo-fallback");
  var gls=host.getAttribute("data-gloss"),glfb=host.getAttribute("data-gloss-fallback");
  host.innerHTML='<div class="loading">Loading\u2026</div>';
  host.addEventListener("click",function(e){var b=e.target.closest(".borkey .borchip");if(!b)return;var v=b.getAttribute("data-bor")||null;host._sel=(v&&host._sel!==v)?v:null;if(host._redraw)host._redraw();});
  Promise.all([loadJSON(src,fb),loadJSON(gsrc,gfb)]).then(function(res){
    var D=res[0],geo=res[1];
    if(host._sel===undefined)host._sel=(D.meta&&D.meta.spotlight)||null;
    var draw=function(){render(host,D,geo);autoGloss(host);};
    draw();host._redraw=draw;
    var mo=new MutationObserver(function(){if(host._redraw)host._redraw();});
    mo.observe(document.documentElement,{attributes:true,attributeFilter:["data-theme"]});
    if("ResizeObserver" in window){var _w=0,_raf=0;new ResizeObserver(function(en){var w=en&&en[0]?Math.round(en[0].contentRect.width):0;if(w===_w)return;_w=w;if(_raf)return;_raf=requestAnimationFrame(function(){_raf=0;if(host._redraw)host._redraw();});}).observe(host);}
    if(gls||glfb){loadJSON(gls,glfb).then(function(g){buildGmap(g);if(host._redraw)host._redraw();}).catch(function(){});}
  }).catch(function(){host.innerHTML='<div class="loading">Could not load the dashboard data.</div>';});
}
function init(){var hs=document.querySelectorAll(".rcvda-sx");for(var i=0;i<hs.length;i++)boot(hs[i]);}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init);else init();
})();
