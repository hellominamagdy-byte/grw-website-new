/* GRW phone feature screens: one animated mini-UI per card (no text except the feature title) */
(function(){
var css='.scr{position:absolute;left:calc(13 * var(--u));right:calc(20 * var(--u));top:calc(62 * var(--u));bottom:calc(13 * var(--u));border-radius:0 0 calc(36 * var(--u)) calc(36 * var(--u));background:linear-gradient(#fff,#eef2ff);opacity:1;transform:none;padding:0;align-items:stretch;clip-path:circle(0% at 50% 36%);transition:clip-path .45s cubic-bezier(.5,0,.75,0);display:flex;flex-direction:column;pointer-events:none;overflow:hidden}'
+'.scr.on{clip-path:circle(150% at 50% 36%);transition:clip-path .85s cubic-bezier(.22,1,.36,1)}'
+'.sc-bar{display:flex;align-items:center;gap:calc(12 * var(--u));padding:calc(10 * var(--u)) calc(16 * var(--u)) calc(6 * var(--u));flex:none}'
+'.sc-bar .sc-ic{margin:0;width:calc(40 * var(--u));height:calc(40 * var(--u));box-shadow:0 calc(4 * var(--u)) calc(10 * var(--u)) rgba(45,90,241,.3)}'
+'.sc-tt{font-size:calc(17 * var(--u));line-height:1.2;font-weight:800;color:#1f46c4;text-align:start;margin:0;min-height:0;width:auto;display:block;justify-content:flex-start}'
+'.sc-body{flex:1;position:relative}.sc-body svg{width:100%;height:100%;display:block}'
+'.scr[dir=rtl] .sc-body svg{transform:scaleX(-1)}'
+'.pt.pulse{animation:ptp .7s ease}@keyframes ptp{40%{transform:scale(1.018)}}'
+'.scr.sw .sc-bar,.scr.sw .sc-body{animation:scSw .6s cubic-bezier(.22,1,.36,1) both}@keyframes scSw{from{opacity:0;transform:translateY(18px) scale(.985)}to{opacity:1;transform:none}}'
+'@keyframes scUp{from{opacity:0;transform:translateY(16px)}to{opacity:1;transform:none}}.sc-up{animation:scUp .7s cubic-bezier(.22,1,.36,1) both}'
+'@keyframes scPop{from{opacity:0;transform:scale(.5)}to{opacity:1;transform:none}}.sc-pop{transform-box:fill-box;transform-origin:center;animation:scPop .6s cubic-bezier(.34,1.56,.64,1) both}'
+'@keyframes scDraw{to{stroke-dashoffset:0}}.sc-draw{stroke-dasharray:1;stroke-dashoffset:1;animation:scDraw 1.5s cubic-bezier(.4,0,.2,1) both}'
+'@keyframes scGrow{from{transform:scaleY(0)}to{transform:none}}.sc-grow{transform-box:fill-box;transform-origin:50% 100%;animation:scGrow .8s cubic-bezier(.22,1,.36,1) both}'
+'@keyframes scX{from{transform:scaleX(0)}to{transform:none}}.sc-x{transform-box:fill-box;transform-origin:0 50%;animation:scX .9s cubic-bezier(.22,1,.36,1) both}'
+'@keyframes scSeg{from{stroke-dasharray:0 100}}.sc-seg{animation:scSeg 1.1s cubic-bezier(.4,0,.2,1) both}'
+'@keyframes scFade{from{opacity:0}}.sc-fade{animation:scFade .6s ease both}'
+'@keyframes scDot{0%,60%,100%{opacity:.25;transform:translateY(0)}30%{opacity:1;transform:translateY(-3px)}}.sc-dot{transform-box:fill-box;animation:scDot 1.1s infinite}'
+'@keyframes scPulse{0%{transform:scale(1);opacity:.5}100%{transform:scale(1.9);opacity:0}}.sc-pulse{transform-box:fill-box;transform-origin:center;animation:scPulse 1.4s ease-out infinite}';
var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
var B='#2D5AF1',L='#e4ebfe',N='#2D5AF1',P2,P3,P4,P5,G='#2D5AF1',R='#9bb2f9',SK='#e4ebfe';
function mix(h,t){var n=parseInt(h.slice(1),16),r=n>>16,g=n>>8&255,b=n&255;function m(c){return Math.round(c+(255-c)*t);}return '#'+((1<<24)+(m(r)<<16)+(m(g)<<8)+m(b)).toString(16).slice(1);}
var ACC=['#2D5AF1', '#2D5AF1', '#2D5AF1', '#2D5AF1', '#2D5AF1', '#2D5AF1', '#2D5AF1', '#2D5AF1', '#2D5AF1', '#2D5AF1', '#2D5AF1', '#2D5AF1', '#2D5AF1', '#2D5AF1', '#2D5AF1', '#2D5AF1', '#2D5AF1', '#2D5AF1'];
function pal(i){B=ACC[i]||'#2D5AF1';P2=mix(B,.55);P3=mix(B,.78);P4=mix('#2D5AF1',.93);P5=mix('#2D5AF1',.86);}
function d(t){return ' style="animation-delay:'+(0.3+t).toFixed(2)+'s"';}
function rect(x,y,w,h,r,f,t,c,extra){return '<rect class="'+(c||'sc-up')+'" x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+f+'"'+(extra||'')+d(t)+'/>';}
function card(x,y,w,h,t){return rect(x,y,w,h,18,'#fff',t,'sc-up',' stroke="'+SK+'"');}
function ln(x,y,w,t,f){return rect(x,y,w,9,4.5,f||L,t,'sc-x');}
function circ(x,y,r,f,t,c,extra){return '<circle class="'+(c||'sc-pop')+'" cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+f+'"'+(extra||'')+d(t)+'/>';}
function pill(x,y,w,h,f,t,s){return rect(x,y,w,h,h/2,f,t,'sc-up',s?' stroke="'+B+'"':'');}
function path(dd,col,w,t,fill){return '<path class="sc-draw" pathLength="1" d="'+dd+'" fill="'+(fill||'none')+'" stroke="'+col+'" stroke-width="'+w+'" stroke-linecap="round" stroke-linejoin="round"'+d(t)+'/>';}
function star(cx,cy,s,f,t){return '<path class="sc-pop" d="M'+cx+' '+(cy-s)+' Q'+cx+' '+cy+' '+(cx+s)+' '+cy+' Q'+cx+' '+cy+' '+cx+' '+(cy+s)+' Q'+cx+' '+cy+' '+(cx-s)+' '+cy+' Q'+cx+' '+cy+' '+cx+' '+(cy-s)+'Z" fill="'+f+'"'+d(t)+'/>';}
function grid(){var s='';for(var i=0;i<4;i++)s+='<line x1="20" x2="281" y1="'+(40+i*62)+'" y2="'+(40+i*62)+'" stroke="'+SK+'"/>';return s;}
function candles(osc){
 var s=card(20,8,261,262,0),D=[[30,36,40,26],[36,32,39,29],[32,42,45,30],[42,48,52,40],[48,44,51,41],[44,55,58,43],[55,60,64,53],[60,56,63,54],[56,66,69,55],[66,72,76,64],[72,70,77,67],[70,80,84,68]];
 function Y(p){return 232-p*2.15;}
 for(var g=0;g<4;g++)s+='<line x1="34" x2="267" y1="'+(40+g*40)+'" y2="'+(40+g*40)+'" stroke="'+SK+'" stroke-dasharray="3 5"/>';
 var pts=[];
 for(var i=0;i<D.length;i++){var x=40+i*18.5,o=D[i][0],c=D[i][1],h=D[i][2],l=D[i][3],up=c>=o,col=up?G:R,yt=Y(Math.max(o,c)),hh=Math.max(Math.abs(Y(o)-Y(c)),5);
  s+='<g class="sc-grow"'+d(.15+i*.07)+'><line x1="'+x+'" x2="'+x+'" y1="'+Y(h)+'" y2="'+Y(l)+'" stroke="'+col+'" stroke-width="2" stroke-linecap="round"/><rect x="'+(x-5.5)+'" y="'+yt+'" width="11" height="'+hh+'" rx="3" fill="'+col+'"/></g>';
  pts.push([x,Y((o+c)/2)]);}
 var dd='M'+pts[0][0]+' '+pts[0][1];for(var k=1;k<pts.length;k++){var px=pts[k-1],cx=pts[k],mx=(px[0]+cx[0])/2;dd+=' C'+mx+' '+px[1]+' '+mx+' '+cx[1]+' '+cx[0]+' '+cx[1];}
 s+=path(dd,'#2D5AF1',2.5,.9).replace('stroke-linecap','opacity=".35" stroke-linecap');
 var ly=Y(D[11][1]);s+='<line class="sc-x" x1="34" x2="248" y1="'+ly+'" y2="'+ly+'" stroke="'+B+'" stroke-dasharray="4 4" opacity=".5"'+d(1.2)+'/>'+rect(250,ly-9,28,18,9,B,1.3,'sc-pop');
 for(var v=0;v<12;v++){var vh=6+((v*7)%5)*4;s+=rect(35+v*18.5,262-vh-4,10,vh,3,v%3==1?L:P3,.5+v*.04,'sc-grow');}
 for(var c2=0;c2<4;c2++)s+=pill(20+c2*66,288,58,24,c2==1?B:'#fff',.6+c2*.06,c2!=1);
 if(osc){s+=ln(26,336,200,1)+ln(26,358,150,1.1)+ln(26,380,175,1.2);}
 else{s+=pill(20,330,126,48,B,.7)+pill(155,330,126,48,'#fff',.8,1)+ln(26,404,200,1)+ln(26,426,150,1.1);}
 return s;}
var T=[
function(){/*0 KYC*/var s='';for(var i=0;i<3;i++){s+=circ(50+i*100,34,15,i<2?B:'#fff',i*.12,'sc-pop',i==2?' stroke="'+B+'" stroke-width="3"':'');if(i<2)s+='<path class="sc-draw" pathLength="1" d="M'+(42+i*100)+' 34 l6 6 l11 -12" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"'+d(.4+i*.2)+'/>';if(i<2)s+=rect(66+i*100,32,68,4,2,B,.1+i*.2,'sc-x');}
 s+=circ(250,34,15,B,.3,'sc-pulse',' opacity=".3"');
 s+='<g class="sc-up"'+d(.3)+'><rect x="24" y="86" width="253" height="158" rx="18" fill="url(#kg)"/><circle cx="76" cy="150" r="26" fill="#ffffff" opacity=".9"/><rect x="120" y="126" width="120" height="10" rx="5" fill="#fff" opacity=".85"/><rect x="120" y="150" width="90" height="10" rx="5" fill="#fff" opacity=".55"/><rect x="120" y="174" width="105" height="10" rx="5" fill="#fff" opacity=".55"/></g>';
 s+='<defs><linearGradient id="kg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="'+mix(B,.15)+'"/><stop offset="1" stop-color="'+B+'"/></linearGradient></defs>';
 s+='<rect x="24" y="86" width="253" height="3" rx="1.5" fill="#fff" opacity=".9"><animate attributeName="y" values="86;240;86" dur="2.2s" begin=".5s" repeatCount="indefinite"/></rect>';
 s+=ln(26,276,200,.7)+ln(26,298,140,.8)+pill(24,380,253,52,B,.9)+'<path class="sc-draw" pathLength="1" d="M138 406 l9 9 l17 -19" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"'+d(1.3)+'/>';return s;},
function(){return candles(0);},
function(){/*2 live data*/var s=grid();s+=path('M24 230 C60 200 80 250 120 200 S180 140 210 150 S250 90 278 70','#fff',0,0);
 s=grid()+'<path class="sc-fade" d="M24 230 C60 200 80 250 120 200 S180 140 210 150 S250 90 278 70 L278 290 L24 290Z" fill="url(#lg)"'+d(.8)+'/><defs><linearGradient id="lg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="'+B+'" stop-opacity=".25"/><stop offset="1" stop-color="'+B+'" stop-opacity="0"/></linearGradient></defs>'
 +path('M24 230 C60 200 80 250 120 200 S180 140 210 150 S250 90 278 70',B,3.5,0)+circ(278,70,6,B,1.5,'sc-pop')+circ(278,70,6,B,1.6,'sc-pulse');
 for(var i=0;i<3;i++){var y=326+i*62;s+=card(24,y,253,50,.9+i*.12)+circ(54,y+25,14,L,1+i*.12)+ln(80,y+14,90,1+i*.12,P4)+ln(80,y+30,60,1.05+i*.12)+rect(206,y+18,56,14,7,i==1?P3:B,1.1+i*.12,'sc-x');}return s;},
function(){/*3 donut*/var s='',seg=[[45,B,0],[30,P2,45],[25,P4,75]];
 s+='<g transform="translate(150 130) rotate(-90)">';for(var i=0;i<3;i++)s+='<circle class="sc-seg" r="70" cx="0" cy="0" fill="none" stroke="'+seg[i][1]+'" stroke-width="26" pathLength="100" stroke-dasharray="'+(seg[i][0]-1.2)+' '+(101.2-seg[i][0])+'" stroke-dashoffset="'+(-seg[i][2])+'"'+d(i*.2)+'/>';s+='</g>';
 s+=circ(150,130,34,'#fff',.8)+'<rect class="sc-pop" x="136" y="124" width="28" height="12" rx="6" fill="'+L+'"'+d(1)+'/>';
 for(var j=0;j<3;j++){var y=252+j*58;s+=card(24,y,253,46,1+j*.12)+circ(50,y+23,9,seg[j][1],1.05+j*.12)+ln(72,y+18,100,1.1+j*.12)+rect(204,y+17,56,12,6,L,1.15+j*.12,'sc-x');}return s;},
function(){/*4 news*/var s='';for(var i=0;i<3;i++){var y=14+i*128;s+=card(24,y,253,112,i*.14)+rect(36,y+12,88,88,14,i==0?B:(i==1?P2:P4),i*.14+.1,'sc-pop')+ln(138,y+20,110,i*.14+.2)+ln(138,y+40,90,i*.14+.25)+ln(138,y+60,100,i*.14+.3)+pill(138,y+80,52,16,SK,i*.14+.35);}return s;},
function(){/*5 AI*/var s=circ(150,50,26,B,0)+star(150,50,13,'#fff',.4);
 s+=rect(24,110,190,64,18,'#fff',.4,'sc-up',' stroke="'+SK+'"')+ln(40,130,130,.6)+ln(40,148,90,.7)
 +rect(87,196,190,50,18,B,.8)+ln(104,216,120,1,P5)
 +rect(24,268,212,84,18,'#fff',1.2,'sc-up',' stroke="'+SK+'"')+ln(40,288,150,1.4)+ln(40,306,170,1.5)+ln(40,324,100,1.6);
 s+='<g class="sc-up"'+d(1.9)+'><rect x="24" y="376" width="76" height="40" rx="20" fill="#fff" stroke="'+SK+'"/>'+[0,1,2].map(function(i){return '<circle class="sc-dot" cx="'+(46+i*16)+'" cy="396" r="4.5" fill="'+B+'" style="animation-delay:'+(i*.18)+'s"/>';}).join('')+'</g>';
 s+=pill(24,440,253,46,'#fff',2.1,1)+circ(255,463,14,B,2.2);return s;},
function(){/*6 learn*/var s='<g class="sc-up"'+d(0)+'><rect x="24" y="14" width="253" height="170" rx="20" fill="url(#vg)"/></g><defs><linearGradient id="vg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="'+mix(B,.15)+'"/><stop offset="1" stop-color="#1c3fd6"/></linearGradient></defs>';
 s+=circ(150,99,30,'#ffffff',.4,'sc-pulse',' opacity=".5"')+circ(150,99,30,'#fff',.4)+'<path class="sc-pop" d="M141 84 L165 99 L141 114Z" fill="'+B+'"'+d(.6)+'/>';
 s+=rect(24,206,253,8,4,L,.6)+rect(24,206,150,8,4,B,.8,'sc-x');
 for(var i=0;i<2;i++){var y=240+i*74;s+=card(24,y,253,62,.9+i*.15)+circ(56,y+31,16,i==0?B:L,1+i*.15)+(i==0?'<path class="sc-draw" pathLength="1" d="M48 '+(y+31)+' l6 6 l11 -12" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"'+d(1.3)+'/>':'')+ln(84,y+19,120,1+i*.15)+ln(84,y+36,80,1.05+i*.15);}return s;},
function(){/*7 broker support*/var s=circ(150,48,28,B,0)+'<path class="sc-draw" pathLength="1" d="M136 52 v-6 a14 14 0 0 1 28 0 v6" stroke="#fff" stroke-width="3.5" fill="none" stroke-linecap="round"'+d(.4)+'/>'+rect(131,50,8,13,4,'#fff',.5,'sc-pop')+rect(161,50,8,13,4,'#fff',.55,'sc-pop');
 s+=rect(24,106,200,56,18,'#fff',.5,'sc-up',' stroke="'+SK+'"')+ln(40,124,140,.7)+ln(40,141,90,.8)+rect(77,184,200,56,18,B,.9)+ln(94,202,130,1.1,P5)+ln(94,219,80,1.2,P5)+rect(24,262,170,56,18,'#fff',1.3,'sc-up',' stroke="'+SK+'"')+ln(40,280,110,1.5)+ln(40,297,70,1.6);
 s+=pill(24,420,253,50,'#fff',1.8,1)+circ(252,445,15,B,1.9);return s;},
function(){/*8 personalized*/var s='',k=[.7,.35,.55,.85];for(var i=0;i<4;i++){var y=20+i*92;s+=card(24,y,253,78,i*.12)+ln(42,y+16,110,i*.12+.1)+rect(42,y+48,217,8,4,L,i*.12+.15)
 +'<rect x="42" y="'+(y+48)+'" height="8" rx="4" fill="'+B+'" width="0"><animate attributeName="width" from="0" to="'+(217*k[i])+'" dur="1s" begin="'+(0.5+i*.15)+'s" fill="freeze" calcMode="spline" keyTimes="0;1" keySplines=".22 1 .36 1"/></rect>'
 +'<circle cx="42" cy="'+(y+52)+'" r="11" fill="#fff" stroke="'+B+'" stroke-width="3"><animate attributeName="cx" from="42" to="'+(42+217*k[i])+'" dur="1s" begin="'+(0.5+i*.15)+'s" fill="freeze" calcMode="spline" keyTimes="0;1" keySplines=".22 1 .36 1"/></circle>';}return s;},
function(){/*9 loyalty*/var s='<g transform="translate(150 120) rotate(-90)"><circle r="70" fill="none" stroke="'+L+'" stroke-width="16"/><circle class="sc-seg" r="70" fill="none" stroke="'+B+'" stroke-width="16" stroke-linecap="round" pathLength="100" stroke-dasharray="72 100"'+d(.2)+'/></g>';
 s+=star(150,120,26,B,.8)+star(188,92,8,P3,1)+star(112,150,6,P3,1.1);
 s+=rect(40,246,221,6,3,L,.8)+rect(40,246,150,6,3,B,1,'sc-x');for(var i=0;i<4;i++)s+=circ(40+i*73.6,249,10,i<3?B:'#fff',.9+i*.1,'sc-pop',i==3?' stroke="'+B+'" stroke-width="3"':'');
 for(var j=0;j<2;j++){var x=24+j*130;s+=card(x,300,123,120,1.2+j*.15)+rect(x+14,314,95,50,12,j?P4:P2,1.3+j*.15,'sc-pop')+ln(x+14,380,80,1.4+j*.15)+ln(x+14,398,50,1.45+j*.15);}return s;},
function(){/*10 advanced tools*/var s='';for(var i=0;i<4;i++)s+=pill(24+i*66,16,58,28,i==1?B:'#fff',i*.08,i!=1);
 var h=[90,150,110,190,130,210,160,100];for(var j=0;j<8;j++)s+=rect(30+j*31,330-h[j],20,h[j],6,j==5?B:P3,.3+j*.07,'sc-grow');
 s+='<line x1="24" x2="277" y1="332" y2="332" stroke="'+SK+'"/>'+card(24,356,253,56,1)+ln(40,372,120,1.1)+rect(224,370,38,20,10,B,1.2,'sc-pop')+card(24,424,253,56,1.2)+ln(40,440,100,1.3)+rect(224,438,38,20,10,L,1.4,'sc-pop');return s;},
function(){return candles(1);},
function(){/*12 document*/var s=rect(34,10,233,300,18,'#fff',0,'sc-up',' stroke="'+SK+'"')+rect(54,32,90,12,6,P3,.2,'sc-x');
 for(var i=0;i<9;i++){var y=64+i*28;s+=ln(54,y,(i%3==2?120:190),.25+i*.05);if(i==1||i==4||i==6)s+='<rect x="50" y="'+(y-5)+'" width="'+(i==4?150:180)+'" height="19" rx="6" fill="'+B+'" opacity="0"><animate attributeName="opacity" from="0" to=".18" dur=".5s" begin="'+(1+i*.2)+'s" fill="freeze"/></rect>';}
 s+='<rect x="34" y="10" width="233" height="3" rx="1.5" fill="'+B+'" opacity=".8"><animate attributeName="y" values="10;306;10" dur="2.6s" begin=".6s" repeatCount="indefinite"/></rect>';
 s+=card(24,336,253,70,1)+circ(58,371,16,B,1.1)+ln(86,358,130,1.15)+ln(86,376,90,1.2)+pill(24,430,253,48,B,1.4);return s;},
function(){/*13 premium news*/var s=card(24,14,253,190,0)+rect(36,26,229,100,14,B,.1,'sc-pop')+star(246,46,12,'#fff',.7)+ln(40,146,170,.5)+ln(40,166,120,.55)+pill(40,182,52,14,SK,.6);
 for(var i=0;i<2;i++){var y=222+i*84;s+=card(24,y,253,72,.5+i*.14)+rect(36,y+10,52,52,12,i?P4:P2,.6+i*.14,'sc-pop')+ln(102,y+18,130,.65+i*.14)+ln(102,y+36,100,.7+i*.14)+ln(102,y+52,60,.75+i*.14);}return s;},
function(){/*14 early access reports*/var s='';for(var i=0;i<3;i++){var y=14+i*140;s+=card(24,y,253,126,i*.15);for(var j=0;j<6;j++)s+=rect(42+j*22,y+100-(20+((i+2)*j*11)%58),14,20+((i+2)*j*11)%58,4,j==4?B:P3,i*.15+.2+j*.06,'sc-grow');s+=ln(178,y+24,70,i*.15+.3)+ln(178,y+44,50,i*.15+.35)+(i==0?circ(250,y+22,6,B,.6,'sc-pulse')+circ(250,y+22,6,B,.5):'');}return s;},
function(){/*15 direct broker*/var s=circ(150,56,32,B,0,'sc-pop')+circ(150,56,32,B,.2,'sc-pulse',' opacity=".35"')+'<path class="sc-draw" pathLength="1" d="M138 48 q0 -8 12 -8 q12 0 12 8 v12 q0 4 -4 4 h-16 q-4 0 -4 -4Z" stroke="#fff" stroke-width="3" fill="none" stroke-linejoin="round"'+d(.4)+'/>';
 s+=ln(100,112,100,.6)+ln(120,130,60,.7);
 for(var i=0;i<3;i++){var left=i!=1;s+=rect(left?24:87,164+i*72,190,56,18,left?'#fff':B,.8+i*.15,'sc-up',left?' stroke="'+SK+'"':'')+ln(left?40:104,182+i*72,120,.9+i*.15,left?L:P5)+ln(left?40:104,199+i*72,70,.95+i*.15,left?L:P5);}
 s+=circ(110,440,26,'#fff',1.4,'sc-pop',' stroke="'+SK+'"')+circ(190,440,26,B,1.5);return s;},
function(){/*16 calendar*/var s='',c=0;for(var r=0;r<5;r++)for(var q=0;q<7;q++){var x=38+q*37,y=36+r*44,sel=(r==2&&q==3);if(sel)s+=circ(x,y,17,B,.9,'sc-pop')+circ(x,y,17,B,1.2,'sc-pulse',' opacity=".3"');s+=circ(x,y,sel?5:4.5,sel?'#fff':P4,.05*c,'sc-pop');c++;}
 for(var i=0;i<3;i++)s+=pill(24+i*86,276,78,38,i==1?B:'#fff',1.1+i*.1,i!=1);
 s+=card(24,336,253,62,1.4)+circ(56,367,16,L,1.5)+ln(84,354,120,1.55)+ln(84,372,80,1.6)+pill(24,424,253,52,B,1.7)+'<path class="sc-draw" pathLength="1" d="M138 450 l9 9 l17 -19" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"'+d(2)+'/>';return s;},
function(){/*17 community*/var s='';for(var i=0;i<5;i++)s+=circ(54+i*42,40,24,[B,P2,P3,P4,L][i],i*.08,'sc-pop',' stroke="#fff" stroke-width="4"');
 for(var j=0;j<2;j++){var y=96+j*160;s+=card(24,y,253,146,.5+j*.2)+circ(56,y+34,18,j?P2:B,.6+j*.2)+ln(86,y+24,100,.65+j*.2)+ln(86,y+42,60,.7+j*.2)+ln(40,y+78,200,.75+j*.2)+ln(40,y+96,150,.8+j*.2)+pill(40,y+116,56,18,L,.85+j*.2)+pill(104,y+116,56,18,L,.9+j*.2);}
 s+=pill(24,424,253,52,B,1.3);return s;}
];
window.GRW_screen=function(i){pal(i);var f=T[i]||T[0];return '<svg viewBox="0 0 301 500" preserveAspectRatio="xMidYMin meet" xmlns="http://www.w3.org/2000/svg">'+f()+'</svg>';};
})();
