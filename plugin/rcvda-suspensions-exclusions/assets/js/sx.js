/* RCVDA Suspensions & Exclusions dashboard — front end. Hand-built inline SVG, no external libraries.
 * Loads the year-aware suspensions-exclusions-data.json (jsDelivr live, bundled fallback), resolves
 * borough colours from rcvda-core tokens (DESIGN.md hex fallback), tracks dark mode, and renders a
 * YEAR-AWARE dashboard: a year selector drives the KPIs, bar panels and choropleth; trend charts show
 * the full series with the selected year marked. Every rate carries its underlying numbers (numerator
 * and denominator) in KPI sub-lines, every chart tooltip and the map. Every source citation is routed
 * through one source->URL registry. Five boroughs with North East and England benchmarks; Redcar &
 * Cleveland spotlit. */
(function(){
"use strict";
var NS="http://www.w3.org/2000/svg";
var BOR=["DAR","HAR","MID","RED","STO"];
var AREAS=["DAR","HAR","MID","RED","STO","NE","ENG"];
var NM={DAR:"Darlington",HAR:"Hartlepool",MID:"Middlesbrough",RED:"Redcar & Cleveland",STO:"Stockton-on-Tees",NE:"North East",ENG:"England"};
var XLAB={DAR:"Darlington",HAR:"Hartlepool",MID:"Middlesbrough",RED:"Redcar",STO:"Stockton",NE:"North East",ENG:"England"};
var LA_HEX={DAR:"#900030",HAR:"#248000",MID:"#EF8A00",RED:"#217887",STO:"#1D8AD7"};
var LA_HEX_D={DAR:"#C24A72",HAR:"#5AAE3A",MID:"#F2A133",RED:"#4FA3B2",STO:"#5AAEE6"};
var LA_TOKEN={DAR:"--la-darlington",HAR:"--la-hartlepool",MID:"--la-middlesbrough",RED:"--la-redcar-cleveland",STO:"--la-stockton"};
var BENCH={NE:{l:"#8C8C8C",d:"#9AA3AD"},ENG:{l:"#4D4D4D",d:"#C8CED6"}};
var GSSNM={E06000005:"DAR",E06000001:"HAR",E06000002:"MID",E06000003:"RED",E06000004:"STO"};
var AF_L=["#12436D","#28A197","#801650","#F46A25","#3D3D3D","#A285D1"];
var AF_D=["#6BA8D9","#39C2B0","#CC5E8F","#F5894F","#BFBFBF","#C3A9E8"];
var DRAMP=["#e6e6e6","#b0b0b0","#727272","#333333"];
var MAPPLATE="#f3f5f8";

/* ---- source registry: one place maps a source name to its URL ---- */
var SRC_REG=[
  ["DfE Suspensions and permanent exclusions in England","https://explore-education-statistics.service.gov.uk/find-statistics/suspensions-and-permanent-exclusions-in-england"],
  ["ONS Local Authority Districts","https://geoportal.statistics.gov.uk/datasets/ons::local-authority-districts-december-2024-boundaries-uk-bgc/about"],
  ["DfE Section 251 outturn","https://explore-education-statistics.service.gov.uk/find-statistics/la-and-school-expenditure"],
  ["DfE Get Information About Schools","https://get-information-schools.service.gov.uk/"],
  ["IPPR, Making the Difference","https://www.ippr.org/articles/making-the-difference"]
];
function linkSrc(s){for(var i=0;i<SRC_REG.length;i++){var n=SRC_REG[i][0],u=SRC_REG[i][1];if(u&&s.indexOf(n)>=0){s=s.split(n).join('<a href="'+u+'" target="_blank" rel="noopener">'+n+'</a>');}}return s;}

var VIC={
  "octagon-alert":'<path d="M7.86 2h8.28L22 7.86v8.28L16.14 22H7.86L2 16.14V7.86z"/><path d="M12 8v4"/><path d="M12 16h.01"/>',
  layers:'<path d="m12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83Z"/><path d="M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12"/><path d="M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17"/>',
  "users-round":'<path d="M18 21a8 8 0 0 0-16 0"/><circle cx="10" cy="8" r="5"/><path d="M22 20c0-3.37-2-6.5-4-8a5 5 0 0 0-.45-8.3"/>',
  "calendar-clock":'<path d="M21 7.5V6a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h3.5"/><path d="M16 2v4"/><path d="M8 2v4"/><path d="M3 10h5"/><circle cx="16" cy="16" r="6"/><path d="M16 14v2l1 1"/>',
  "map-pin":'<path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/>',
  library:'<path d="m16 6 4 14"/><path d="M12 6v14"/><path d="M8 8v12"/><path d="M4 4v16"/>',
  database:'<ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5v14a9 3 0 0 0 18 0V5"/><path d="M3 12a9 3 0 0 0 18 0"/>',
  calendar:'<path d="M8 2v4"/><path d="M16 2v4"/><rect width="18" height="18" x="3" y="4" rx="2"/><path d="M3 10h18"/>',
  "chevron-down":'<path d="m6 9 6 6 6-6"/>',
  coins:'<circle cx="8" cy="8" r="6"/><path d="M18.09 10.37A6 6 0 1 1 10.34 18"/><path d="M7 6h1v4"/><path d="m16.71 13.88.7.71-2.82 2.82"/>',
  banknote:'<rect width="20" height="12" x="2" y="6" rx="2"/><circle cx="12" cy="12" r="2"/><path d="M6 12h.01M18 12h.01"/>'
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
function pctf(v){return v==null?"\u2014":(Math.round(v*100)/100)+"%";}
function hx(h){h=h.replace("#","");return[parseInt(h.slice(0,2),16),parseInt(h.slice(2,4),16),parseInt(h.slice(4,6),16)];}
function lerp(stops,t){t=Math.max(0,Math.min(1,t));var x=t*(stops.length-1),i=Math.min(stops.length-2,Math.floor(x)),f=x-i,a=hx(stops[i]),b=hx(stops[i+1]);return"rgb("+Math.round(a[0]+(b[0]-a[0])*f)+","+Math.round(a[1]+(b[1]-a[1])*f)+","+Math.round(a[2]+(b[2]-a[2])*f)+")";}

/* numerator/denominator clause for a tooltip, e.g. " \u00b7 6,835 suspensions of 20,706 pupils" */
function cntClause(num,den,unit,denunit){
  if(num==null)return "";
  var s=" \u00b7 "+commas(num)+(unit?(" "+unit):"");
  if(den!=null)s+=" of "+commas(den)+(denunit?(" "+denunit):"");
  return s;
}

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
    if(!rot&&cats.length>8){var _st=Math.ceil(cats.length/7);if(i%_st!==0&&i!==cats.length-1)return;}
    var x=PADL+(i+0.5)/cats.length*pw,y=VBH-PADB+(rot?11:13);
    var a={x:x,y:y,fill:c.muted,"font-size":rot?8.5:9,"text-anchor":rot?"end":"middle"};
    if(rot)a.transform="rotate(-30 "+x.toFixed(1)+" "+y.toFixed(1)+")";
    var tx=el("text",a);tx.textContent=lab;svg.appendChild(tx);
  });
  return{pw:pw,ph:ph,x0:PADL,y0:PADT+ph,yFor:function(v){return PADT+ph-(v-lo)/(hi-lo)*ph;}};
}
function newSvg(host){var s=el("svg",{viewBox:"0 0 "+VBW+" "+VBH,class:"chart",role:"img"});host.innerHTML="";host.appendChild(s);return s;}
function emptyPanel(host,msg){var c=uiC(host);var s=el("svg",{viewBox:"0 0 "+VBW+" "+VBH,class:"chart",role:"img"});host.innerHTML="";host.appendChild(s);var t=el("text",{x:VBW/2,y:VBH/2,"text-anchor":"middle",fill:c.muted,"font-size":12});t.textContent=msg;s.appendChild(t);}
function allNull(arr){return arr.every(function(v){return v==null;});}

function barChart(host,o){ /* o:{val:{area:v}, num:{area:n}, den:{area:n}, unit, denunit, pct, vsuffix} */
  var vals=AREAS.map(function(a){return o.val[a];});
  if(allNull(vals)){emptyPanel(host,o.empty||"No data for this year");return;}
  var s=newSvg(host),hi=niceMax(Math.max.apply(null,vals.filter(function(x){return x!=null;}))),
      A=axes(s,host,0,hi,function(v){return (Math.round(v*10)/10)+(o.pct?"%":"");},AREAS.map(function(a){return XLAB[a];}),true);
  var bw=A.pw/AREAS.length*0.62;
  AREAS.forEach(function(a,i){
    var v=o.val[a];if(v==null)return;
    var x=A.x0+(i+0.5)/AREAS.length*A.pw-bw/2,y=A.yFor(v),h=A.y0-y;
    var r=el("rect",{x:x,y:y,width:bw,height:Math.max(0,h),rx:3,fill:areaCol(a),"fill-opacity":dimA(host,a)});
    var num=o.num&&o.num[a],den=o.den&&o.den[a];
    var vtxt=v+(o.pct?"%":"")+(o.vsuffix||"");
    hoverable(r,host,"<b>"+NM[a]+"</b>: "+vtxt+cntClause(num==null?null:num,den==null?null:den,o.unit,o.denunit));
    s.appendChild(r);
  });
  legend(host,[]);
}
function groupedBar(host,o){ /* o:{groups:[{label,color,vals,num,den}], pct, unit, denunit} vals/num/den aligned to AREAS */
  var hid=hidOf(host),vis=o.groups.filter(function(g){return !hid[g.label];});
  var all=[];(vis.length?vis:o.groups).forEach(function(g){all=all.concat(g.vals.filter(function(x){return x!=null;}));});
  if(!all.length){emptyPanel(host,o.empty||"No data for this year");legend(host,o.groups.map(function(g){return{label:g.label,color:g.color};}));return;}
  var s=newSvg(host),hi=niceMax(Math.max.apply(null,all)),
      A=axes(s,host,0,hi,function(v){return (Math.round(v*10)/10)+(o.pct?"%":"");},AREAS.map(function(a){return XLAB[a];}),true);
  var gw=A.pw/AREAS.length*0.66,bw=gw/(vis.length||1);
  AREAS.forEach(function(a,ai){
    var gx=A.x0+(ai+0.5)/AREAS.length*A.pw-gw/2;
    vis.forEach(function(g,j){
      var v=g.vals[ai];if(v==null)return;
      var x=gx+j*bw,y=A.yFor(v),h=A.y0-y;
      var r=el("rect",{x:x,y:y,width:bw-1,height:Math.max(0,h),rx:2,fill:g.color,"fill-opacity":dimA(host,a)});
      var num=g.num?g.num[ai]:null,den=g.den?g.den[ai]:null;
      hoverable(r,host,"<b>"+NM[a]+" \u2014 "+g.label+"</b>: "+v+(o.pct?"%":"")+cntClause(num,den,o.unit,o.denunit));
      s.appendChild(r);
    });
  });
  legend(host,o.groups.map(function(g){return{label:g.label,color:g.color};}));
}
function lineChart(host,o){ /* o:{labels, series:[{label,color,values,counts,dens,dash}], pct, unit, denunit, markIdx} */
  var hid=hidOf(host),_bn={};BOR.forEach(function(b){_bn[NM[b]]=1;});
  var vis=o.series.filter(function(se){return !hid[se.label];});
  var all=[];vis.forEach(function(se){all=all.concat(se.values.filter(function(x){return x!=null;}));});if(!all.length)all=[0];
  var lo=o.zero?0:Math.floor(Math.min.apply(null,all)),hi=Math.ceil(Math.max.apply(null,all));if(hi-lo<2){hi=lo+2;}
  var s=newSvg(host),A=axes(s,host,lo,hi,function(v){return (Math.round(v*10)/10)+(o.pct?"%":"");},o.labels,false);
  var xAt=function(i){return A.x0+(i/(o.labels.length-1))*A.pw;};
  if(o.markIdx!=null&&o.markIdx>=0){var mc=uiC(host);var mx=xAt(o.markIdx);s.appendChild(el("line",{x1:mx,y1:PADT,x2:mx,y2:A.y0,stroke:mc.muted,"stroke-width":1,"stroke-dasharray":"2 3","stroke-opacity":0.7}));
    var _ma=(o.markIdx>=o.labels.length-2)?"end":(o.markIdx<=1?"start":"middle");var ml=el("text",{x:mx,y:PADT-2,"text-anchor":_ma,fill:mc.muted,"font-size":8.5});ml.textContent=o.labels[o.markIdx];s.appendChild(ml);}
  vis.forEach(function(se){
    var _s=selOf(host),op=(_s&&_bn[se.label]&&se.label!==NM[_s])?0.16:1;
    var d="";se.values.forEach(function(v,i){if(v==null)return;var x=xAt(i),y=A.yFor(v);d+=(d?"L":"M")+x.toFixed(1)+" "+y.toFixed(1);});
    s.appendChild(el("path",{d:d,fill:"none",stroke:se.color,"stroke-width":se.dash?1.4:2,"stroke-dasharray":se.dash||"","stroke-linejoin":"round","stroke-opacity":op}));
    if(!se.dash)se.values.forEach(function(v,i){if(v==null)return;var x=xAt(i),y=A.yFor(v);var big=(i===o.markIdx);var ci=el("circle",{cx:x,cy:y,r:big?4:2.6,fill:se.color,"fill-opacity":op,stroke:big?"#fff":"none","stroke-width":big?1.4:0});
      var num=se.counts?se.counts[i]:null,den=se.dens?se.dens[i]:null;
      hoverable(ci,host,"<b>"+se.label+"</b> "+o.labels[i]+": "+v+(o.pct?"%":"")+cntClause(num,den,o.unit,o.denunit));s.appendChild(ci);});
  });
  var _x=o.series.filter(function(se){return !_bn[se.label];});
  if(_x.length)legend(host,_x.map(function(se){return{label:se.label,color:se.color};}));
}
function legend(host,items){var hid=hidOf(host);var d=document.createElement("div");d.className="legend";
  d.innerHTML=items.map(function(it){var off=!!hid[it.label];return '<button type="button" class="legitem'+(off?" is-off":"")+'" data-l="'+gesc(it.label)+'" aria-pressed="'+(off?"false":"true")+'"><i style="background:'+it.color+'"></i>'+it.label+'</button>';}).join("");
  d.addEventListener("click",function(e){var b=e.target.closest("button");if(!b)return;var l=b.getAttribute("data-l");hid[l]=!hid[l];var r=rootOf(host);if(r&&r._redraw)r._redraw();});
  host.appendChild(d);}

/* ---- money helpers + stacked bar (cost section) ---- */
function gbpShort(n){if(n==null)return "—";var a=Math.abs(n);if(a>=1e6)return "£"+(Math.round(n/1e5)/10)+"m";if(a>=1e3)return "£"+Math.round(n/1e3)+"k";return "£"+Math.round(n);}
function gbpFull(n){return n==null?"—":"£"+Number(Math.round(n)).toLocaleString();}
function stackBar(host,o){ /* o:{areas, segs:[{label,color,prov,vals:{area:v}}], totals:{area:v}, fmt} */
  var A_=o.areas||BOR;
  var tot=A_.map(function(a){return (o.totals&&o.totals[a]!=null)?o.totals[a]:o.segs.reduce(function(s,g){return s+(g.vals[a]||0);},0);});
  var mx=Math.max.apply(null,tot.filter(function(x){return x!=null;}));
  if(!(mx>0)){emptyPanel(host,o.empty||"No data");legend(host,o.segs.map(function(g){return{label:g.label,color:g.color};}));return;}
  var s=newSvg(host),hi=niceMax(mx),
      A=axes(s,host,0,hi,o.fmt||gbpShort,A_.map(function(a){return XLAB[a];}),true);
  var bw=A.pw/A_.length*0.6;
  A_.forEach(function(a,i){
    var x=A.x0+(i+0.5)/A_.length*A.pw-bw/2, acc=0, op=o.nodim?1:dimA(host,a);
    o.segs.forEach(function(g){
      var v=g.vals[a]; if(v==null||v<=0)return;
      var y0=A.yFor(acc), y1=A.yFor(acc+v); acc+=v;
      var at={x:x,y:y1,width:bw,height:Math.max(0,y0-y1),fill:g.color,"fill-opacity":op};
      if(g.prov){at["fill-opacity"]=op*0.5;at.stroke=g.color;at["stroke-width"]=1;at["stroke-dasharray"]="3 2";}
      var r=el("rect",at);
      hoverable(r,host,g.tip?g.tip(a):("<b>"+NM[a]+" — "+g.label+"</b>: "+gbpFull(v)+(g.prov?" · provisional, pending FOI":"")));
      s.appendChild(r);
    });
  });
  legend(host,o.segs.map(function(g){return{label:g.label+(g.prov?" · prov.":""),color:g.color};}));
}

/* ---- choropleth ---- */
function eachCoord(g,cb){function r(ring){ring.forEach(function(c){cb(c[0],c[1]);});}if(g.type==="Polygon")g.coordinates.forEach(r);else if(g.type==="MultiPolygon")g.coordinates.forEach(function(p){p.forEach(r);});}
function makeProj(geo,W,H,pad){var mnx=1e9,mny=1e9,mxx=-1e9,mxy=-1e9;geo.features.forEach(function(f){eachCoord(f.geometry,function(lo,la){if(lo<mnx)mnx=lo;if(lo>mxx)mxx=lo;if(la<mny)mny=la;if(la>mxy)mxy=la;});});
  var k=Math.cos((mny+mxy)/2*Math.PI/180),lonS=(mxx-mnx)*k,latS=(mxy-mny),iw=W-2*pad,ih=H-2*pad,s=Math.min(iw/lonS,ih/latS),ox=pad+(iw-lonS*s)/2,oy=pad+(ih-latS*s)/2;
  return function(lo,la){return[ox+(lo-mnx)*k*s,oy+(mxy-la)*s];};}
function pathD(g,proj){var d="";function r(ring){ring.forEach(function(c,i){var p=proj(c[0],c[1]);d+=(i?"L":"M")+p[0].toFixed(1)+" "+p[1].toFixed(1);});d+="Z";}if(g.type==="Polygon")g.coordinates.forEach(r);else if(g.type==="MultiPolygon")g.coordinates.forEach(function(p){p.forEach(r);});return d;}
function polyArea(g){function ra(r){var a=0;for(var i=0;i<r.length-1;i++)a+=r[i][0]*r[i+1][1]-r[i+1][0]*r[i][1];return Math.abs(a/2);}var t=0;if(g.type==="Polygon")g.coordinates.forEach(function(r){t+=ra(r);});else if(g.type==="MultiPolygon")g.coordinates.forEach(function(p){p.forEach(function(r){t+=ra(r);});});return t;}
function centroid(g,proj){var sx=0,sy=0,n=0;eachCoord(g,function(lo,la){var p=proj(lo,la);sx+=p[0];sy+=p[1];n++;});return[sx/n,sy/n];}
function choropleth(host,geo,D,y,sel){
  var rate={},cnt={},rnk=D.rank.pos,lan=D.rank.la_n[y];
  BOR.forEach(function(b){rate[b]=D.headline.susp.rate[b][y];cnt[b]=D.headline.susp.num[b][y];});
  var engRate=D.headline.susp.rate.ENG[y],neRate=D.headline.susp.rate.NE[y];
  var W=760,H=440,s=el("svg",{viewBox:"0 0 "+W+" "+H,class:"chart",role:"img","aria-label":"Tees Valley boroughs by school suspension rate"});
  host.innerHTML="";host.appendChild(s);
  s.appendChild(el("rect",{x:0,y:0,width:W,height:H,rx:10,fill:MAPPLATE}));
  var proj=makeProj(geo,W,H,14),ratesV=BOR.map(function(b){return rate[b];}).filter(function(x){return x!=null;});
  var lo=(engRate!=null?engRate:Math.min.apply(null,ratesV)),hi=Math.max.apply(null,ratesV.length?ratesV:[1]);if(hi<=lo)hi=lo+1;
  var feats=geo.features.slice().map(function(f){var code=GSSNM[f.properties.LAD26CD];return{f:f,code:code,a:polyArea(f.geometry)};}).filter(function(x){return x.code;});
  feats.sort(function(a,b){return b.a-a.a;});
  feats.forEach(function(x){var dm=(sel&&x.code!==sel);
    var v=rate[x.code],t=(v==null?0:(v-lo)/(hi-lo)),fill=v==null?"#dcdcdc":lerp(DRAMP,t),border=laCol(x.code);
    var p=el("path",{d:pathD(x.f.geometry,proj),fill:fill,"fill-opacity":dm?0.3:0.9,stroke:border,"stroke-width":dm?1.2:2.6,"stroke-opacity":dm?0.4:1,"stroke-linejoin":"round"});
    var rkt=(rnk[x.code]&&rnk[x.code][y]!=null)?(" \u00b7 #"+rnk[x.code][y]+" of "+commas(lan)+" LAs"):"";
    hoverable(p,host,"<b>"+NM[x.code]+"</b>: "+pctf(v)+cntClause(cnt[x.code],null,"suspensions")+rkt);
    s.appendChild(p);
    var cen=centroid(x.f.geometry,proj);
    var lab=el("text",{x:cen[0],y:cen[1]+3,"text-anchor":"middle","font-size":13,"font-weight":"700",fill:"#1a1a1a","fill-opacity":dm?0.35:0.95});lab.textContent=(v==null?"\u2014":v+"%");s.appendChild(lab);
  });
}

/* ---- data load ---- */
function loadJSON(src,fb){return fetch(src,{cache:"no-store"}).then(function(r){if(!r.ok)throw 0;return r.json();}).catch(function(){return fb?fetch(fb,{cache:"no-store"}).then(function(r){return r.json();}):Promise.reject();});}

/* ---- render helpers ---- */
function kpi(k,v,n){return '<div class="kpi"><div class="k">'+k+'</div><div class="v">'+v+'</div><div class="n">'+n+'</div></div>';}
function panel(id,title,sub,src,cls){return '<div class="panel'+(cls?' '+cls:'')+'"><h3>'+title+'</h3><p class="sub">'+sub+'</p><div class="chart-host" id="'+id+'"></div><p class="src">Source: '+linkSrc(src)+'</p></div>';}
function atY(obj,y){var m={};AREAS.forEach(function(a){m[a]=obj[a]?obj[a][y]:null;});return m;}          /* {AREA:[..]} -> {AREA:val} */
function arrY(obj,y){return AREAS.map(function(a){return obj[a]?obj[a][y]:null;});}                        /* {AREA:[..]} -> [vals aligned AREAS] */
function phArr(D,pk,field,y){return AREAS.map(function(a){return D.phase[a][pk][field][y];});}
function chArr(D,grp,lab,field,y){return AREAS.map(function(a){var c=D.characteristics[grp][a][lab];return c?c[field][y]:null;});}
function reArr(D,fam,field,y,pfx){pfx=pfx||"";return AREAS.map(function(a){var r=D.reasons[a];if(field==="all"){var ak=r[pfx+"all"];return ak?ak[y]:null;}var fk=r[pfx+field];return fk?fk[fam][y]:null;});}

function render(host,D,geo){
  var M=D.meta,YRS=M.years,y=host._yr,rel=M.release,yl=YRS[y];
  var H=D.headline,sel=host._sel;
  var SRC="DfE Suspensions and permanent exclusions in England, "+rel;
  var isLatest=(y===M.latest_index);
  // KPI sub-lines carry the underlying numbers (numerator + denominator)
  var rRate=H.susp.rate.RED[y],rNum=H.susp.num.RED[y],rDen=H.susp.den.RED[y];
  var opNum=H.one_plus.num.RED[y],peNum=H.perm.num.RED[y];
  var rnk=(D.rank.pos.RED[y]!=null)?("#"+D.rank.pos.RED[y]+" of "+commas(D.rank.la_n[y])+" LAs"):"rank n/a";
  var kSusp=pctf(rRate)==="\u2014"?"\u2014":(rRate+"%");
  var reasonNote=(D.reasons.basis[y]==="single")
    ?"Before 2020/21 each suspension had a single recorded reason; the shares below are of all suspensions."
    :"From 2020/21 DfE records up to three reasons per suspension, so shares are of all suspensions and need not sum to 100%.";
  var permReasonNote=(D.reasons.basis[y]==="single")
    ?"Before 2020/21 each permanent exclusion had a single recorded reason; the shares are of all permanent exclusions."
    :"From 2020/21 DfE records up to three reasons per permanent exclusion, so shares are of all permanent exclusions and need not sum to 100%.";
  var scArea=sel||"RED",_sc=D.schools&&D.schools[scArea];
  var scNote=(_sc&&_sc.secondary!=null)?(" In "+yl+", "+NM[scArea]+" had "+commas(_sc.secondary)+" secondary, "+commas(_sc.primary)+" primary and "+commas(_sc.special)+" special state-funded schools.") : "";
  var C=D.cost||null;
  var SRC251="DfE Section 251 outturn, "+(C?C.meta.year:yl);

  host.innerHTML=
    (host.getAttribute("data-title")?'<h1>'+host.getAttribute("data-title")+'</h1>':'')+
    '<p class="lede">School suspensions and permanent exclusions across the five Tees Valley authorities, each compared with the North East region (the DfE statistical region, which includes Tees Valley) and England. Figures are from the DfE local-authority tables, which restate every year back to 2006/07 \u2014 use the year selector to move through the series. Redcar &amp; Cleveland is spotlit by default; use the borough key to focus an authority, or "Tees Valley" to compare.</p>'+
    '<div class="borkey" role="group" aria-label="Controls">'+
      '<span class="borkey-lab">Boroughs</span>'+
      '<button type="button" class="borchip'+(sel?"":" is-active")+'" data-bor="" aria-pressed="'+(sel?"false":"true")+'">Tees Valley</button>'+
      BOR.map(function(b){var on=sel===b;return '<button type="button" class="borchip'+(on?" is-active":"")+'" data-bor="'+b+'" aria-pressed="'+(on?"true":"false")+'"><i style="background:'+laCol(b)+'"></i>'+NM[b]+'</button>';}).join("")+
      '<div class="yearsel-wrap">'+
        '<button type="button" class="yeartoggle" aria-haspopup="listbox" aria-expanded="false" title="Choose academic year">'+vicon("calendar",16)+'<span class="yeartoggle-lab">'+YRS[y]+(y===M.latest_index?" \u00b7 latest":"")+'</span>'+vicon("chevron-down",14)+'</button>'+
        '<div class="yearpop" role="dialog" aria-label="Choose academic year"><div class="yearpop-lab">Academic year</div>'+
          '<ul class="yearmenu" role="listbox">'+YRS.map(function(lab,i){return {lab:lab,i:i};}).reverse().map(function(o){var on=o.i===y;return '<li><button type="button" role="option" class="yritem'+(on?" is-active":"")+'" data-y="'+o.i+'" aria-selected="'+(on?"true":"false")+'">'+o.lab+(o.i===M.latest_index?' <span class="yritem-tag">latest</span>':'')+'</button></li>';}).join("")+'</ul>'+
        '</div>'+
      '</div>'+
    '</div>'+
    '<div class="kpis">'+
      kpi("Redcar &amp; Cleveland suspension rate",kSusp,cntClause(rNum,rDen,"suspensions","pupils").replace(/^ \u00b7 /,"")+" \u00b7 "+rnk+" \u00b7 NE "+pctf(H.susp.rate.NE[y])+" \u00b7 England "+pctf(H.susp.rate.ENG[y]))+
      kpi("Pupils suspended at least once",pctf(H.one_plus.rate.RED[y]),commas(opNum)+" pupils (Redcar &amp; Cleveland) \u00b7 NE "+pctf(H.one_plus.rate.NE[y])+" \u00b7 England "+pctf(H.one_plus.rate.ENG[y]))+
      kpi("Permanent exclusion rate",pctf(H.perm.rate.RED[y]),commas(peNum)+" exclusions (Redcar &amp; Cleveland) \u00b7 NE "+pctf(H.perm.rate.NE[y])+" \u00b7 England "+pctf(H.perm.rate.ENG[y]))+
      kpi("Year shown",yl,isLatest?"latest DfE release":("latest available: "+rel))+
    '</div>'+
    '<div class="band"><h3>'+vicon("octagon-alert")+'Suspensions</h3><div class="rule"></div></div>'+
    '<div class="grid">'+
      panel("c-rate","Suspension rate, "+yl,"Suspensions as a share of pupils, each authority against the North East and England.",SRC)+
      panel("c-trend","Suspension rate over time","Local-authority suspension rate with North East and England, 2006/07 onward; "+yl+" is marked. The 2019/20 and 2020/21 dips reflect COVID school closures.",SRC)+
      panel("c-oneplus","Pupils suspended at least once, "+yl,"The share of pupils with one or more suspensions \u2014 how many children are affected, not how many suspensions.",SRC)+
      panel("c-phase","By school phase, "+yl,"Suspension rate in primary, secondary and special schools \u2014 the pressure sits in secondary."+scNote,SRC)+
      (D.termly?panel("c-term","Within the year, "+D.termly.years[D.termly.years.length-1],"Autumn, spring and summer within the latest year \u2014 suspensions build through the autumn and spring terms. Termly data runs from 2016/17.",SRC):"")+
    '</div>'+
    '<div class="band"><h3>'+vicon("octagon-alert")+'Permanent exclusions</h3><div class="rule"></div></div>'+
    '<div class="grid">'+
      panel("c-perm","Permanent exclusion rate, "+yl,"Permanent exclusions as a share of pupils \u2014 rarer than suspension.",SRC)+
      panel("c-perm-sen","Permanent exclusion by SEN, "+yl,"Permanent-exclusion rate by special educational need \u2014 pupils with an EHC plan, on SEN support, and with no identified SEN.",SRC)+
      panel("c-perm-fsm","Permanent exclusion by free school meals, "+yl,"Permanent-exclusion rate for pupils eligible for free school meals against those not eligible \u2014 current FSM eligibility.",SRC)+
      panel("c-perm-reasons","Permanent exclusion by reason, "+yl,"Recorded reasons for permanent exclusion, in the same three families as suspensions. Counts are small. "+permReasonNote,SRC,"wide")+
    '</div>'+
    '<div class="band"><h3>'+vicon("layers")+'Why \u2014 reasons</h3><div class="rule"></div></div>'+
    '<div class="grid">'+
      panel("c-reasons","Reasons for suspension, "+yl,"DfE reasons grouped into three families. "+reasonNote,SRC)+
    '</div>'+
    '<div class="band"><h3>'+vicon("users-round")+'Who \u2014 characteristics</h3><div class="rule"></div></div>'+
    '<div class="grid">'+
      panel("c-sex","By sex, "+yl,"Suspension rate for girls and boys.",SRC)+
      panel("c-fsm","By free school meals, "+yl,"Pupils eligible for free school meals against those not eligible \u2014 current FSM eligibility.",SRC)+
      panel("c-sen","By special educational needs, "+yl,"Pupils with an EHC plan, on SEN support, and with no identified SEN.",SRC)+
    '</div>'+
    '<div class="band"><h3>'+vicon("calendar-clock")+'Learning lost</h3><div class="rule"></div></div>'+
    '<div class="grid">'+
      panel("c-days","Days of learning lost per suspended pupil, "+yl,"Average school days a suspended pupil misses across the year. Collected from 2013/14.",SRC)+
    '</div>'+
    '<div class="band"><h3>'+vicon("map-pin")+'Where \u2014 suspension rate</h3><div class="rule"></div></div>'+
    '<div class="maprow">'+
      '<div class="panel wide"><h3>Suspension rate across Tees Valley, '+yl+'</h3><p class="sub">Borough shading = suspension rate (need), floor = England ('+pctf(H.susp.rate.ENG[y])+'); North East region '+pctf(H.susp.rate.NE[y])+'. Darker is higher. Boundaries ONS LAD (GSS-keyed).</p>'+
        '<div class="mapwrap"><div class="chart-host" id="c-map"></div></div>'+
        '<div class="legend" id="map-leg"></div>'+
        '<p class="src">Source: '+linkSrc(SRC)+'. Boundaries '+linkSrc("ONS Local Authority Districts")+' (GSS-keyed).</p></div>'+
    '</div>'+
    (C?(
      '<div class="band"><h3>'+vicon("coins")+'The cost of exclusion</h3><div class="rule"></div></div>'+
      '<p class="lede">What permanent exclusion costs, in three layers. The annual figures are the actual cost of alternative provision (AP) each council reports in its Section 251 outturn; the lifetime figures apply '+linkSrc("IPPR, Making the Difference")+'’s national per-pupil estimate to the exact local permanent-exclusion counts. Items marked <b>provisional</b> are estimated pending Freedom of Information responses from Middlesbrough, Stockton and Darlington (requested December 2026) — read them as indicative, not confirmed.</p>'+
      '<div class="kpis">'+
        kpi("AP spent now, "+C.meta.year,gbpShort(C.annual.TV.total),"across the five boroughs — the annual cost the system already pays")+
        kpi("Lifetime cost, one year",gbpShort(C.excl.TV.lifetime.low)+"–"+gbpShort(C.excl.TV.lifetime.high),commas(C.excl.TV.perm)+" permanent exclusions in "+C.meta.year+" · IPPR estimate")+
        kpi("Lifetime cost, all years",gbpShort(C.cumulative.TV.lifetime.low)+"–"+gbpShort(C.cumulative.TV.lifetime.high),commas(C.cumulative.TV.perm)+" exclusions since 2006/07 · IPPR estimate")+
      '</div>'+
      '<div class="grid">'+
        panel("c-cost-annual","Annual cost of alternative provision, "+C.meta.year,"What each council spends on AP now, from its Section 251 outturn: its local AP school, pupils placed in independent or out-of-area AP (provisional), hospital education, other support, and — for academised AP — the base place funding paid directly by government.",SRC251)+
        panel("c-cost-perplace","Cost per AP place, "+C.meta.year,"Local AP cost per place — each council’s own AP-school spend plus recouped base funding, over its AP roll.",SRC251)+
        panel("c-cost-life","Lifetime cost of one year’s exclusions, "+C.meta.year,"Each year’s permanent exclusions carry a lifetime cost to the state. Solid bar = conservative estimate; the lighter cap reaches the headline estimate.","IPPR, Making the Difference")+
      '</div>'+
      '<div class="grid"><div class="panel wide"><h3>Independent &amp; out-of-area AP placements — provisional</h3>'+
        '<p class="sub">These councils commission AP beyond their own AP school. The spend is exact; the number of placements is estimated from spend over a unit-cost band (£25k–£50k a year) and is pending FOI. Hartlepool and Redcar &amp; Cleveland place only in their own AP, so have none.</p>'+
        '<table class="covtbl"><thead><tr><th>Borough</th><th>Independent AP spend</th><th>Est. placements</th><th>Range</th></tr></thead><tbody>'+
        ["MID","STO","DAR"].map(function(b){var e=C.indep_est[b];if(!e)return"";return '<tr><td><span class="bn"><i style="background:'+laCol(b)+'"></i>'+NM[b]+'</span></td><td>'+gbpFull(e.spend)+'</td><td>~'+commas(e.central)+'</td><td>'+commas(e.low)+'–'+commas(e.high)+'</td></tr>';}).join("")+
        '</tbody></table>'+
        '<p class="src">Placement counts are provisional estimates pending FOI to Middlesbrough, Stockton and Darlington (requested December 2026). Spend: '+linkSrc(SRC251)+'.</p></div></div>'+
      '<div class="foot">'+vicon("banknote",16)+'<div><b>How these are worked out.</b> Annual AP cost: DfE Section 251 outturn '+C.meta.year+' (the PRU/AP-setting column), decomposed by spend line, plus the £'+commas(C.meta.base_place)+' statutory base place recouped for academised AP. AP type and roll: '+linkSrc("DfE Get Information About Schools")+'. Lifetime cost: exact DfE permanent-exclusion counts × IPPR’s national estimate (£'+commas(C.meta.ippr.low)+' conservative to £'+commas(C.meta.ippr.high)+' per pupil) — the counts are exact, the per-pupil figure is a national estimate applied locally. Independent-placement counts are provisional pending FOI.</div></div>'
    ):'')+
    '<div class="band"><h3>'+vicon("library")+'Glossary</h3><div class="rule"></div></div>'+
    '<div class="glosswrap" id="c-gloss"></div>'+
    '<div class="foot">'+vicon("database",16)+'<div><b>A living dashboard.</b> Figures are read from the open-data repo <a href="https://github.com/rcvda/tees-valley-suspensions-exclusions" target="_blank" rel="noopener">rcvda/tees-valley-suspensions-exclusions</a> and refresh as new DfE releases are folded in; terms are defined in the shared <a href="https://github.com/rcvda/rcvda-glossary" target="_blank" rel="noopener">RCVDA glossary</a>. Underlying DfE data under the Open Government Licence v3.0; compiled by RCVDA  (data CC BY 4.0). <b>Cite this data:</b> <a href="https://doi.org/10.5281/zenodo.25157050" target="_blank" rel="noopener">doi.org/10.5281/zenodo.25157050</a>.</div></div>';

  barChart(host.querySelector("#c-rate"),{val:atY(H.susp.rate,y),num:atY(H.susp.num,y),den:atY(H.susp.den,y),unit:"suspensions",denunit:"pupils",pct:true});
  lineChart(host.querySelector("#c-trend"),{labels:YRS,pct:true,unit:"suspensions",denunit:"pupils",markIdx:y,series:BOR.map(function(b){return{label:NM[b],color:laCol(b),values:H.susp.rate[b],counts:H.susp.num[b],dens:H.susp.den[b]};}).concat([{label:"North East (region)",color:areaCol("NE"),values:H.susp.rate.NE,counts:H.susp.num.NE,dens:H.susp.den.NE,dash:"2 3"},{label:"England",color:areaCol("ENG"),values:H.susp.rate.ENG,counts:H.susp.num.ENG,dens:H.susp.den.ENG,dash:"5 4"}])});
  barChart(host.querySelector("#c-oneplus"),{val:atY(H.one_plus.rate,y),num:atY(H.one_plus.num,y),den:atY(H.one_plus.den,y),unit:"pupils suspended",denunit:"pupils",pct:true});
  groupedBar(host.querySelector("#c-phase"),{pct:true,unit:"suspensions",denunit:"pupils",groups:[
    {label:"Primary",color:af(0),vals:phArr(D,"primary","rate",y),num:phArr(D,"primary","num",y),den:phArr(D,"primary","den",y)},
    {label:"Secondary",color:af(1),vals:phArr(D,"secondary","rate",y),num:phArr(D,"secondary","num",y),den:phArr(D,"secondary","den",y)},
    {label:"Special",color:af(2),vals:phArr(D,"special","rate",y),num:phArr(D,"special","num",y),den:phArr(D,"special","den",y)}]});
  barChart(host.querySelector("#c-perm"),{val:atY(H.perm.rate,y),num:atY(H.perm.num,y),den:atY(H.perm.den,y),unit:"exclusions",denunit:"pupils",pct:true});
  var RF=D.reasons.families;
  groupedBar(host.querySelector("#c-reasons"),{pct:true,unit:"suspensions",denunit:"suspensions",groups:[
    {label:RF[0],color:af(0),vals:reArr(D,RF[0],"pct",y),num:reArr(D,RF[0],"num",y),den:reArr(D,null,"all",y)},
    {label:RF[1],color:af(3),vals:reArr(D,RF[1],"pct",y),num:reArr(D,RF[1],"num",y),den:reArr(D,null,"all",y)},
    {label:RF[2],color:af(4),vals:reArr(D,RF[2],"pct",y),num:reArr(D,RF[2],"num",y),den:reArr(D,null,"all",y)}]});
  groupedBar(host.querySelector("#c-perm-reasons"),{pct:true,unit:"exclusions",denunit:"exclusions",groups:[
    {label:RF[0],color:af(0),vals:reArr(D,RF[0],"pct",y,"perm_"),num:reArr(D,RF[0],"num",y,"perm_"),den:reArr(D,null,"all",y,"perm_")},
    {label:RF[1],color:af(3),vals:reArr(D,RF[1],"pct",y,"perm_"),num:reArr(D,RF[1],"num",y,"perm_"),den:reArr(D,null,"all",y,"perm_")},
    {label:RF[2],color:af(4),vals:reArr(D,RF[2],"pct",y,"perm_"),num:reArr(D,RF[2],"num",y,"perm_"),den:reArr(D,null,"all",y,"perm_")}]});
  var SX=D.characteristics.sex.labels,FS=D.characteristics.fsm.labels,SN=D.characteristics.sen.labels;
  groupedBar(host.querySelector("#c-sex"),{pct:true,unit:"suspensions",denunit:"pupils",groups:[
    {label:SX[1],color:af(0),vals:chArr(D,"sex",SX[1],"rate",y),num:chArr(D,"sex",SX[1],"num",y),den:chArr(D,"sex",SX[1],"den",y)},
    {label:SX[0],color:af(1),vals:chArr(D,"sex",SX[0],"rate",y),num:chArr(D,"sex",SX[0],"num",y),den:chArr(D,"sex",SX[0],"den",y)}]});
  groupedBar(host.querySelector("#c-fsm"),{pct:true,unit:"suspensions",denunit:"pupils",groups:[
    {label:FS[0],color:af(1),vals:chArr(D,"fsm",FS[0],"rate",y),num:chArr(D,"fsm",FS[0],"num",y),den:chArr(D,"fsm",FS[0],"den",y)},
    {label:FS[1],color:af(2),vals:chArr(D,"fsm",FS[1],"rate",y),num:chArr(D,"fsm",FS[1],"num",y),den:chArr(D,"fsm",FS[1],"den",y)}]});
  groupedBar(host.querySelector("#c-sen"),{pct:true,unit:"suspensions",denunit:"pupils",groups:[
    {label:SN[0],color:af(0),vals:chArr(D,"sen",SN[0],"rate",y),num:chArr(D,"sen",SN[0],"num",y),den:chArr(D,"sen",SN[0],"den",y)},
    {label:SN[1],color:af(3),vals:chArr(D,"sen",SN[1],"rate",y),num:chArr(D,"sen",SN[1],"num",y),den:chArr(D,"sen",SN[1],"den",y)},
    {label:SN[2],color:af(5),vals:chArr(D,"sen",SN[2],"rate",y),num:chArr(D,"sen",SN[2],"num",y),den:chArr(D,"sen",SN[2],"den",y)}]});
  barChart(host.querySelector("#c-days"),{val:atY(reKey(D.days,"avg_days"),y),num:atY(reKey(D.days,"avg_num"),y),unit:"suspensions on average",vsuffix:" days",empty:"Not collected before 2013/14"});
  choropleth(host.querySelector("#c-map"),geo,D,y,sel);
  host.querySelector("#map-leg").innerHTML='<span><i style="background:linear-gradient(90deg,'+DRAMP.join(",")+');border-radius:2px"></i>Lower \u2192 higher suspension rate</span>';
  // SEN permanent-exclusion breakdown
  var _ps=host.querySelector("#c-perm-sen");
  if(_ps){var SNp=D.characteristics.sen.labels;groupedBar(_ps,{pct:true,unit:"exclusions",denunit:"pupils",groups:[
    {label:SNp[0],color:af(0),vals:chArr(D,"sen",SNp[0],"perm_rate",y),num:chArr(D,"sen",SNp[0],"perm_num",y),den:chArr(D,"sen",SNp[0],"den",y)},
    {label:SNp[1],color:af(3),vals:chArr(D,"sen",SNp[1],"perm_rate",y),num:chArr(D,"sen",SNp[1],"perm_num",y),den:chArr(D,"sen",SNp[1],"den",y)},
    {label:SNp[2],color:af(5),vals:chArr(D,"sen",SNp[2],"perm_rate",y),num:chArr(D,"sen",SNp[2],"perm_num",y),den:chArr(D,"sen",SNp[2],"den",y)}]});}
  // FSM permanent-exclusion breakdown
  var _pf=host.querySelector("#c-perm-fsm");
  if(_pf){var FSp=D.characteristics.fsm.labels;groupedBar(_pf,{pct:true,unit:"exclusions",denunit:"pupils",groups:[
    {label:FSp[0],color:af(1),vals:chArr(D,"fsm",FSp[0],"perm_rate",y),num:chArr(D,"fsm",FSp[0],"perm_num",y),den:chArr(D,"fsm",FSp[0],"den",y)},
    {label:FSp[1],color:af(2),vals:chArr(D,"fsm",FSp[1],"perm_rate",y),num:chArr(D,"fsm",FSp[1],"perm_num",y),den:chArr(D,"fsm",FSp[1],"den",y)}]});}
  // Within the year (termly)
  var _tm=host.querySelector("#c-term");
  if(_tm&&D.termly){var TY=D.termly.years,tl=TY.length-1,TMS=D.termly.terms;
    groupedBar(_tm,{pct:true,unit:"suspensions",denunit:"pupils",groups:TMS.map(function(t,ti){return{
      label:t.replace(" term",""),color:af(ti),
      vals:AREAS.map(function(a){return D.termly[a]&&D.termly[a][t]?D.termly[a][t].susp_rate[tl]:null;}),
      num:AREAS.map(function(a){return D.termly[a]&&D.termly[a][t]?D.termly[a][t].susp_num[tl]:null;}),
      den:AREAS.map(function(a){return D.termly[a]&&D.termly[a][t]?D.termly[a][t].den[tl]:null;})};})});}
  // Cost of exclusion
  if(C){
    var mk=function(f){var m={};BOR.forEach(function(b){m[b]=C.annual[b][f];});return m;};
    stackBar(host.querySelector("#c-cost-annual"),{areas:BOR,nodim:true,
      totals:(function(){var m={};BOR.forEach(function(b){m[b]=C.annual[b].total;});return m;})(),segs:[
      {label:"Local AP",color:af(0),vals:mk("local")},
      {label:"Independent",color:af(3),prov:true,vals:mk("indep")},
      {label:"Hospital",color:af(1),vals:mk("hosp")},
      {label:"Other",color:af(2),vals:mk("other")},
      {label:"Base place",color:af(5),vals:mk("base")}]});
    stackBar(host.querySelector("#c-cost-perplace"),{areas:BOR,nodim:true,segs:[
      {label:"Cost per AP place",color:af(0),vals:(function(){var m={};BOR.forEach(function(b){m[b]=C.annual[b].per_place_local;});return m;})()}]});
    var lifeTip=function(a){var l=C.excl[a].lifetime;return "<b>"+NM[a]+" \u2014 lifetime cost</b>: "+gbpFull(l.low)+" (conservative) to "+gbpFull(l.high)+" (headline) \u00b7 "+commas(C.excl[a].perm)+" exclusions \u00d7 IPPR estimate";};
    stackBar(host.querySelector("#c-cost-life"),{areas:BOR,nodim:true,
      totals:(function(){var m={};BOR.forEach(function(b){var l=C.excl[b].lifetime;m[b]=l?l.high:null;});return m;})(),segs:[
      {label:"Conservative (\u00a3170k/pupil)",color:af(0),tip:lifeTip,vals:(function(){var m={};BOR.forEach(function(b){var l=C.excl[b].lifetime;m[b]=l?l.low:null;});return m;})()},
      {label:"Up to \u00a3370k headline",color:af(5),tip:lifeTip,vals:(function(){var m={};BOR.forEach(function(b){var l=C.excl[b].lifetime;m[b]=l?(l.high-l.low):null;});return m;})()}]});
  }
  glossPanel(host.querySelector("#c-gloss"));
}
/* days is {AREA:{field:[..]}}; lift one field to {AREA:[..]} */
function reKey(obj,field){var m={};AREAS.forEach(function(a){m[a]=obj[a]?obj[a][field]:null;});return m;}

/* ---- glossary ---- */
var GLOSS_WIRE=["suspension","permanent-exclusion","suspension-rate","one-plus-suspension-rate","persistent-disruptive-behaviour","free-school-meals","fsm-ever","special-educational-needs","ehc-plan","sen-support","alternative-provision","pupil-referral-unit","alternative-provision-academy","hospital-education","independent-alternative-provision","section-251","dedicated-schools-grant","high-needs-funding","place-funding","top-up-funding","recoupment"];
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
// Slide an open explanation sideways so it stays inside the window, 8px clear of either edge.
function keepPopInView(e){
  var gl=e.target.closest&&e.target.closest(".gl");if(!gl)return;
  requestAnimationFrame(function(){
    var pop=gl.querySelector(".gl-pop");if(!pop)return;
    pop.style.left="";
    var r=pop.getBoundingClientRect();if(!r.width)return;
    var shift=Math.min(0,document.documentElement.clientWidth-8-r.right);
    shift=Math.max(shift,8-r.left);
    if(shift)pop.style.left=shift+"px";
  });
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
  host.addEventListener("mouseover",keepPopInView);
  host.addEventListener("focusin",keepPopInView);
  function closeYear(){var w=host.querySelector(".yearsel-wrap.is-open");if(w){w.classList.remove("is-open");var t=w.querySelector(".yeartoggle");if(t)t.setAttribute("aria-expanded","false");}}
  host.addEventListener("click",function(e){
    var yt=e.target.closest(".yeartoggle");
    if(yt){e.stopPropagation();var w=yt.closest(".yearsel-wrap");var open=w.classList.toggle("is-open");yt.setAttribute("aria-expanded",open?"true":"false");if(open){var a=w.querySelector(".yritem.is-active");if(a)a.scrollIntoView({block:"nearest"});}return;}
    var yi2=e.target.closest(".yritem");
    if(yi2){var yi=parseInt(yi2.getAttribute("data-y"),10);closeYear();if(!isNaN(yi)&&yi!==host._yr){host._yr=yi;if(host._redraw)host._redraw();}return;}
    var b=e.target.closest(".borkey .borchip");if(!b)return;var v=b.getAttribute("data-bor")||null;host._sel=(v&&host._sel!==v)?v:null;if(host._redraw)host._redraw();
  });
  document.addEventListener("click",function(e){var w=host.querySelector(".yearsel-wrap.is-open");if(w&&!w.contains(e.target))closeYear();});
  Promise.all([loadJSON(src,fb),loadJSON(gsrc,gfb)]).then(function(res){
    var D=res[0],geo=res[1];
    if(host._sel===undefined)host._sel=(D.meta&&D.meta.spotlight)||null;
    if(host._yr===undefined||host._yr==null)host._yr=(D.meta&&D.meta.latest_index!=null)?D.meta.latest_index:(D.meta.years.length-1);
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
