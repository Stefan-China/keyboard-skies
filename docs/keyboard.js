const ART={"web":true,"maps":{"bark":"./bark.webp?v=ffc6aa19bb","cliff_side_Diffuse":"./cliff_side_Diffuse.webp?v=66aa67d711","cliff_side_nor_gl":"./cliff_side_nor_gl.webp?v=6259f0d7ce","fabric_leather_02_nor_gl":"./fabric_leather_02_nor_gl.webp?v=e1c681b97a","gilt":"./gilt.webp?v=17f29497d8","knitted_fleece_nor_gl":"./knitted_fleece_nor_gl.webp?v=0b4b383cec","marble":"./marble.webp?v=7a3177f5ca","mossy_rock_Diffuse":"./mossy_rock_Diffuse.webp?v=1587e61266","mossy_rock_nor_gl":"./mossy_rock_nor_gl.webp?v=bc2e73e6ca","plumage":"./plumage.webp?v=2ec8ae3019","scales":"./scales.webp?v=74b92efb05"},"mesh":"./scene.bin?v=0c160fb9bd","mobile":{"maps":{"bark":"./m-bark.webp?v=543413be75","cliff_side_Diffuse":"./m-cliff_side_Diffuse.webp?v=56ea831cdb","cliff_side_nor_gl":"./m-cliff_side_nor_gl.webp?v=c8ce6e0970","fabric_leather_02_nor_gl":"./m-fabric_leather_02_nor_gl.webp?v=d75299c388","gilt":"./m-gilt.webp?v=a0903c4631","knitted_fleece_nor_gl":"./m-knitted_fleece_nor_gl.webp?v=5409feea0c","marble":"./m-marble.webp?v=3eaf49a3d8","mossy_rock_Diffuse":"./m-mossy_rock_Diffuse.webp?v=0579dc6789","mossy_rock_nor_gl":"./m-mossy_rock_nor_gl.webp?v=7b4437753a","plumage":"./m-plumage.webp?v=476bc89279","scales":"./m-scales.webp?v=63fb4e3e67"},"mesh":"./pocket.bin?v=f22d7d3bb7"},"pcm":"./orchestra.bin?v=3795cd3fd7","bank":{"key0":[0,2232,0.09776],"key1":[2232,2232,0.10291],"key2":[4464,2232,0.08851],"key3":[6696,2232,0.12038],"key4":[8928,2232,0.09908],"key5":[11160,2232,0.08059],"key6":[13392,2232,0.10174],"key7":[15624,2232,0.1006],"key8":[17856,2232,0.09629],"key9":[20088,2232,0.14024],"key10":[22320,2232,0.12479],"key11":[24552,2232,0.15002],"key12":[26784,1464,0.14399],"key13":[28248,1464,0.21142],"key14":[29712,1464,0.15046],"key15":[31176,1464,0.21283],"key16":[32640,1464,0.22628],"harp55":[34104,55679,0.27648],"harp62":[89783,55679,0.29714],"harp69":[145462,55679,0.1801],"harp76":[201141,55679,0.36981],"piano40":[256820,75360,0.32302],"piano62":[332180,75360,0.36812],"bell71":[407540,55679,0.56229],"bell81":[463219,55679,0.53784],"wood55":[518898,34320,0.48594],"wood65":[553218,34320,0.43892]},"foley":{"burst":[1175076,1192785],"clock":[1192785,1212606],"ice":[1212606,1230315],"lightning":[1230315,1248792],"owl":[1248792,1263621],"rain":[1263621,1335090],"roar":[1335090,1358751],"shards":[1358751,1371468],"sizzle":[1371468,1381689],"wings":[1381689,1392870]}};
(()=>{var hn=Uint8Array,us=Uint16Array,zu=Int32Array,ac=new hn([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),lc=new hn([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),ku=new hn([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),cc=function(i,e){for(var t=new us(31),n=0;n<31;++n)t[n]=e+=1<<i[n-1];for(var s=new zu(t[30]),n=1;n<30;++n)for(var r=t[n];r<t[n+1];++r)s[r]=r-t[n]<<5|n;return{b:t,r:s}},hc=cc(ac,2),uc=hc.b,Vu=hc.r;uc[28]=258,Vu[258]=28;var fc=cc(lc,0),Hu=fc.b,Sg=fc.r,Xa=new us(32768);for(ot=0;ot<32768;++ot)Jn=(ot&43690)>>1|(ot&21845)<<1,Jn=(Jn&52428)>>2|(Jn&13107)<<2,Jn=(Jn&61680)>>4|(Jn&3855)<<4,Xa[ot]=((Jn&65280)>>8|(Jn&255)<<8)>>1;var Jn,ot,js=(function(i,e,t){for(var n=i.length,s=0,r=new us(e);s<n;++s)i[s]&&++r[i[s]-1];var o=new us(e);for(s=1;s<e;++s)o[s]=o[s-1]+r[s-1]<<1;var a;if(t){a=new us(1<<e);var c=15-e;for(s=0;s<n;++s)if(i[s])for(var l=s<<4|i[s],f=e-i[s],h=o[i[s]-1]++<<f,u=h|(1<<f)-1;h<=u;++h)a[Xa[h]>>c]=l}else for(a=new us(n),s=0;s<n;++s)i[s]&&(a[s]=Xa[o[i[s]-1]++]>>15-i[s]);return a}),Qs=new hn(288);for(ot=0;ot<144;++ot)Qs[ot]=8;var ot;for(ot=144;ot<256;++ot)Qs[ot]=9;var ot;for(ot=256;ot<280;++ot)Qs[ot]=7;var ot;for(ot=280;ot<288;++ot)Qs[ot]=8;var ot,dc=new hn(32);for(ot=0;ot<32;++ot)dc[ot]=5;var ot;var Gu=js(Qs,9,1);var Wu=js(dc,5,1),Ga=function(i){for(var e=i[0],t=1;t<i.length;++t)i[t]>e&&(e=i[t]);return e},Tn=function(i,e,t){var n=e/8|0;return(i[n]|i[n+1]<<8)>>(e&7)&t},Wa=function(i,e){var t=e/8|0;return(i[t]|i[t+1]<<8|i[t+2]<<16)>>(e&7)},Xu=function(i){return(i+7)/8|0},qu=function(i,e,t){return(e==null||e<0)&&(e=0),(t==null||t>i.length)&&(t=i.length),new hn(i.subarray(e,t))};var Yu=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","invalid extra field","date not in range 1980-2099","filename too long","stream finishing","invalid zip data","comment too long"],En=function(i,e,t){var n=new Error(e||Yu[i]);if(n.code=i,Error.captureStackTrace&&Error.captureStackTrace(n,En),!t)throw n;return n},Zu=function(i,e,t,n){var s=i.length,r=n?n.length:0,o=s*8,a=!t,c=e.i,l=a||c!=2,f=e.f||0,h=e.p||0,u=e.b||0,p=e.l,g=e.d,x=e.m,m=e.n;if(!s||f&&!p)return a?new hn(0):t.subarray(0,e.b||0);a&&(t=new hn(s*3));var d=function(Ie){var Qe=t.length;if(Ie>Qe){var C=new hn(Math.max(Qe*2,Ie));C.set(t),t=C}};do{if(!p){f=Tn(i,h,1);var w=Tn(i,h+1,3);if(h+=3,w)if(w==1)p=Gu,g=Wu,x=9,m=5;else if(w==2){var E=Tn(i,h,31)+257,I=Tn(i,h+10,15)+4,U=E+Tn(i,h+5,31)+1;h+=14;for(var b=new hn(U),v=new hn(19),A=0;A<I;++A)v[ku[A]]=Tn(i,h+A*3,7);h+=I*3;for(var L=Ga(v),k=(1<<L)-1,W=js(v,L,1),A=0;A<U;){var $=W[Tn(i,h,k)];h+=$&15;var M=$>>4;if(M<16)b[A++]=M;else{var Z=0,D=0;for(M==16?(D=3+Tn(i,h,3),h+=2,Z=b[A-1]):M==17?(D=3+Tn(i,h,7),h+=3):M==18&&(D=11+Tn(i,h,127),h+=7);D--;)b[A++]=Z}}var P=b.subarray(0,E),B=b.subarray(E);x=Ga(P),m=Ga(B),p=js(P,x,1),g=js(B,m,1)}else En(1);else{var M=Xu(h)+4,y=i[M-4]|i[M-3]<<8,T=M+y;if(T>s){c&&En(0);break}l&&d(u+y),t.set(i.subarray(M,Math.min(T,M+t.length-u)),u),e.b=u+=y,e.p=h=T*8,e.f=f;continue}if(h>o){c&&En(0);break}}l&&d(u+131072);for(var H=(1<<x)-1,J=(1<<m)-1,ce=h;;ce=h){var Z=p[Wa(i,h)&H],ae=Z>>4;if(h+=Z&15,h>o){c&&En(0);break}if(Z||En(2),ae<256)t[u++]=ae;else if(ae==256){ce=h,p=null;break}else{var K=ae-254;if(ae>264){var A=ae-257,le=ac[A];K=Tn(i,h,(1<<le)-1)+uc[A],h+=le}var F=g[Wa(i,h)&J],ee=F>>4;F||En(3),h+=F&15;var B=Hu[ee];if(ee>3){var le=lc[ee];B+=Wa(i,h)&(1<<le)-1,h+=le}if(h>o){c&&En(0);break}l&&d(u+131072);var de=u+K;if(u<B){var pe=r-B,ye=Math.min(B,de);for(pe+u<0&&En(3);u<ye;++u)t[u]=n[pe+u]}for(;u<de;++u)t[u]=t[u-B]}}e.l=p,e.p=ce,e.b=u,e.f=f,p&&(f=1,e.m=x,e.d=g,e.n=m)}while(!f&&(l||u<t.length));return u!=t.length&&a?qu(t,0,u):t.subarray(0,u)};var $u=new hn(0);var Ju=function(i){(i[0]!=31||i[1]!=139||i[2]!=8)&&En(6,"invalid gzip data");var e=i[3],t=10;e&4&&(t+=(i[10]|i[11]<<8)+2);for(var n=(e>>3&1)+(e>>4&1);n>0;n-=!i[t++]);return t+(e&2)},Ku=function(i){var e=i.length;return(i[e-4]|i[e-3]<<8|i[e-2]<<16|i[e-1]<<24)>>>0};function pc(i,e){var t=Ju(i),n=i.length-t-8,s=Ku(i);return(n<0||s>n*1032)&&En(6,"invalid gzip data"),Zu(i.subarray(t,-8),{i:2},e&&e.out||new hn(s),e&&e.dictionary)}var ju=typeof TextDecoder<"u"&&new TextDecoder,Qu=0;try{ju.decode($u,{stream:!0}),Qu=1}catch{}var Ct=matchMedia("(pointer:coarse)").matches||navigator.maxTouchPoints>1||innerWidth<620;async function mc(i){if(!ART.web)return Uint8Array.from(atob(i),t=>t.charCodeAt(0));let e=await fetch(i);if(!e.ok)throw Error("Download failed for "+i);if(globalThis.DecompressionStream&&e.body){let t=e.body.pipeThrough(new DecompressionStream("gzip"));return new Uint8Array(await new Response(t).arrayBuffer())}return pc(new Uint8Array(await e.arrayBuffer()))}async function gc(){let i=Ct&&ART.web?ART.mobile:ART,[e,t]=await Promise.all([mc(i.mesh),mc(ART.pcm)]);ART.mesh=e,ART.pcm=t,ART.maps=i.maps}function vc(i,e,t){let n=M=>document.getElementById(M),s=n("pad"),r=n("joystick"),o=n("thumb"),a=n("hop"),c={x:0,y:0},l=null,f=null,h=0,u=0,p=0,g=()=>{l=null,c.x=c.y=0,o.style.transform="",r.classList.remove("active")},x=()=>{f=null,a.classList.remove("active")};function m(M){if(M.pointerId!==l)return;let y=(M.clientX-h)/p,T=(u-M.clientY)/p,E=Math.hypot(y,T),I=Math.max(1,E);o.style.transform="translate3d("+y*p/I+"px,"+-T*p/I+"px,0)";let U=Math.min(1,Math.max(0,(E-.13)/.82)),b=y/Math.max(.001,E),v=T/Math.max(.001,E);c.x=U*Math.sign(b)*Math.max(0,(Math.abs(b)-.168)/.832),c.y=U*(Math.abs(v)<.125?0:Math.abs(b)<.168?Math.sign(v):v)}s.onpointerdown=M=>{if(!i()||M.button!==0)return;M.preventDefault();let y=r.getBoundingClientRect();M.clientX<innerWidth*.52&&l===null?(e(),h=y.left+.5*y.width,u=y.top+.5*y.height,p=.298*y.width,l=M.pointerId,r.classList.add("active"),s.setPointerCapture(l),m(M)):M.clientX>=innerWidth*.52&&f===null&&(f=M.pointerId,a.classList.add("active"),s.setPointerCapture(f),t())},s.onpointermove=m;function d(M){M.pointerId===l&&g(),M.pointerId===f&&x()}s.onpointerup=s.onpointercancel=s.onlostpointercapture=d,a.onclick=M=>{!M.detail&&i()&&t()},s.oncontextmenu=M=>M.preventDefault();let w=()=>{g(),x()};return window.addEventListener("orientationchange",w),window.matchMedia("(orientation: portrait)").addEventListener?.("change",w),window.addEventListener("blur",w),{axes:c,reset:w}}var Gc=0,Sl=1,Wc=2;var wl=1,Xc=2,Vn=3,ii=0,$t=1,kt=2,hi=0,si=1,ui=2,Tl=3,El=4,qc=5,Ri=100,Yc=101,Zc=102,$c=103,Jc=104,Kc=200,jc=201,Qc=202,eh=203,ho=204,uo=205,th=206,nh=207,ih=208,sh=209,rh=210,oh=211,ah=212,lh=213,ch=214,zo=0,ko=1,Vo=2,Wi=3,Ho=4,Go=5,Wo=6,Xo=7,Al=0,hh=1,uh=2,fi=0,fh=1,dh=2,ph=3,mh=4,gh=5,vh=6,xh=7;var Cl=300,$i=301,Ji=302,qo=303,Yo=304,Tr=306,Ii=1e3,Ci=1001,fo=1002,tn=1003,_h=1004;var Er=1005;var pn=1006,Zo=1007;var Hn=1008;var Gn=1009,Rl=1010,Il=1011,Ns=1012,$o=1013,Wn=1014,Pn=1015,Fs=1016,Jo=1017,Ko=1018,Os=1020,Pl=35902,Dl=35899,Ll=1021,Ul=1022,bn=1023,As=1026,Bs=1027,jo=1028,Qo=1029,Ar=1030,ea=1031;var ta=1033,Cr=33776,Rr=33777,Ir=33778,Pr=33779,na=35840,ia=35841,sa=35842,ra=35843,oa=36196,aa=37492,la=37496,ca=37808,ha=37809,ua=37810,fa=37811,da=37812,pa=37813,ma=37814,ga=37815,va=37816,xa=37817,_a=37818,ya=37819,Ma=37820,ba=37821,Sa=36492,wa=36494,Ta=36495,Ea=36283,Aa=36284,Ca=36285,Ra=36286;var lr=2300,po=2301,lo=2302,gl=2400,vl=2401,xl=2402;var yh=3200,Mh=3201;var bh=0,Sh=1,di="",dn="srgb",Xi="srgb-linear",cr="linear",ht="srgb";var Gi=7680;var _l=519,wh=512,Th=513,Eh=514,Nl=515,Ah=516,Ch=517,Rh=518,Ih=519,yl=35044;var Fl="300 es",In=2e3,hr=2001;var ri=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},Vt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var qa=Math.PI/180,mo=180/Math.PI;function Dr(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Vt[i&255]+Vt[i>>8&255]+Vt[i>>16&255]+Vt[i>>24&255]+"-"+Vt[e&255]+Vt[e>>8&255]+"-"+Vt[e>>16&15|64]+Vt[e>>24&255]+"-"+Vt[t&63|128]+Vt[t>>8&255]+"-"+Vt[t>>16&255]+Vt[t>>24&255]+Vt[n&255]+Vt[n>>8&255]+Vt[n>>16&255]+Vt[n>>24&255]).toLowerCase()}function et(i,e,t){return Math.max(e,Math.min(t,i))}function ef(i,e){return(i%e+e)%e}function Ya(i,e,t){return(1-t)*i+t*e}function er(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Qt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Ye=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=et(this.x,e.x,t.x),this.y=et(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=et(this.x,e,t),this.y=et(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(et(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(et(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},oi=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let c=n[s+0],l=n[s+1],f=n[s+2],h=n[s+3],u=r[o+0],p=r[o+1],g=r[o+2],x=r[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=f,e[t+3]=h;return}if(a===1){e[t+0]=u,e[t+1]=p,e[t+2]=g,e[t+3]=x;return}if(h!==x||c!==u||l!==p||f!==g){let m=1-a,d=c*u+l*p+f*g+h*x,w=d>=0?1:-1,M=1-d*d;if(M>Number.EPSILON){let T=Math.sqrt(M),E=Math.atan2(T,d*w);m=Math.sin(m*E)/T,a=Math.sin(a*E)/T}let y=a*w;if(c=c*m+u*y,l=l*m+p*y,f=f*m+g*y,h=h*m+x*y,m===1-a){let T=1/Math.sqrt(c*c+l*l+f*f+h*h);c*=T,l*=T,f*=T,h*=T}}e[t]=c,e[t+1]=l,e[t+2]=f,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],f=n[s+3],h=r[o],u=r[o+1],p=r[o+2],g=r[o+3];return e[t]=a*g+f*h+c*p-l*u,e[t+1]=c*g+f*u+l*h-a*p,e[t+2]=l*g+f*p+a*u-c*h,e[t+3]=f*g-a*h-c*u-l*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(n/2),f=a(s/2),h=a(r/2),u=c(n/2),p=c(s/2),g=c(r/2);switch(o){case"XYZ":this._x=u*f*h+l*p*g,this._y=l*p*h-u*f*g,this._z=l*f*g+u*p*h,this._w=l*f*h-u*p*g;break;case"YXZ":this._x=u*f*h+l*p*g,this._y=l*p*h-u*f*g,this._z=l*f*g-u*p*h,this._w=l*f*h+u*p*g;break;case"ZXY":this._x=u*f*h-l*p*g,this._y=l*p*h+u*f*g,this._z=l*f*g+u*p*h,this._w=l*f*h-u*p*g;break;case"ZYX":this._x=u*f*h-l*p*g,this._y=l*p*h+u*f*g,this._z=l*f*g-u*p*h,this._w=l*f*h+u*p*g;break;case"YZX":this._x=u*f*h+l*p*g,this._y=l*p*h+u*f*g,this._z=l*f*g-u*p*h,this._w=l*f*h-u*p*g;break;case"XZY":this._x=u*f*h-l*p*g,this._y=l*p*h-u*f*g,this._z=l*f*g+u*p*h,this._w=l*f*h+u*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],f=t[6],h=t[10],u=n+a+h;if(u>0){let p=.5/Math.sqrt(u+1);this._w=.25/p,this._x=(f-c)*p,this._y=(r-l)*p,this._z=(o-s)*p}else if(n>a&&n>h){let p=2*Math.sqrt(1+n-a-h);this._w=(f-c)/p,this._x=.25*p,this._y=(s+o)/p,this._z=(r+l)/p}else if(a>h){let p=2*Math.sqrt(1+a-n-h);this._w=(r-l)/p,this._x=(s+o)/p,this._y=.25*p,this._z=(c+f)/p}else{let p=2*Math.sqrt(1+h-n-a);this._w=(o-s)/p,this._x=(r+l)/p,this._y=(c+f)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(et(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,f=t._w;return this._x=n*f+o*a+s*l-r*c,this._y=s*f+o*c+r*a-n*l,this._z=r*f+o*l+n*c-s*a,this._w=o*f-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+n*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let p=1-t;return this._w=p*o+t*this._w,this._x=p*n+t*this._x,this._y=p*s+t*this._y,this._z=p*r+t*this._z,this.normalize(),this}let l=Math.sqrt(c),f=Math.atan2(l,a),h=Math.sin((1-t)*f)/l,u=Math.sin(t*f)/l;return this._w=o*h+this._w*u,this._x=n*h+this._x*u,this._y=s*h+this._y*u,this._z=r*h+this._z*u,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},V=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(xc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(xc.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*s-a*n),f=2*(a*t-r*s),h=2*(r*n-o*t);return this.x=t+c*l+o*h-a*f,this.y=n+c*f+a*l-r*h,this.z=s+c*h+r*f-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=et(this.x,e.x,t.x),this.y=et(this.y,e.y,t.y),this.z=et(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=et(this.x,e,t),this.y=et(this.y,e,t),this.z=et(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(et(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Za.copy(this).projectOnVector(e),this.sub(Za)}reflect(e){return this.sub(Za.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(et(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Za=new V,xc=new oi,Xe=class i{constructor(e,t,n,s,r,o,a,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l)}set(e,t,n,s,r,o,a,c,l){let f=this.elements;return f[0]=e,f[1]=s,f[2]=a,f[3]=t,f[4]=r,f[5]=c,f[6]=n,f[7]=o,f[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],f=n[4],h=n[7],u=n[2],p=n[5],g=n[8],x=s[0],m=s[3],d=s[6],w=s[1],M=s[4],y=s[7],T=s[2],E=s[5],I=s[8];return r[0]=o*x+a*w+c*T,r[3]=o*m+a*M+c*E,r[6]=o*d+a*y+c*I,r[1]=l*x+f*w+h*T,r[4]=l*m+f*M+h*E,r[7]=l*d+f*y+h*I,r[2]=u*x+p*w+g*T,r[5]=u*m+p*M+g*E,r[8]=u*d+p*y+g*I,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],f=e[8];return t*o*f-t*a*l-n*r*f+n*a*c+s*r*l-s*o*c}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],f=e[8],h=f*o-a*l,u=a*c-f*r,p=l*r-o*c,g=t*h+n*u+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return e[0]=h*x,e[1]=(s*l-f*n)*x,e[2]=(a*n-s*o)*x,e[3]=u*x,e[4]=(f*t-s*c)*x,e[5]=(s*r-a*t)*x,e[6]=p*x,e[7]=(n*c-l*t)*x,e[8]=(o*t-n*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+e,-s*l,s*c,-s*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply($a.makeScale(e,t)),this}rotate(e){return this.premultiply($a.makeRotation(-e)),this}translate(e,t){return this.premultiply($a.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},$a=new Xe;function Ol(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Cs(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Ph(){let i=Cs("canvas");return i.style.display="block",i}var _c={};function Rs(i){i in _c||(_c[i]=!0,console.warn(i))}function Dh(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var yc=new Xe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Mc=new Xe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function tf(){let i={enabled:!0,workingColorSpace:Xi,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===ht&&(s.r=ni(s.r),s.g=ni(s.g),s.b=ni(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ht&&(s.r=Es(s.r),s.g=Es(s.g),s.b=Es(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===di?cr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Rs("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Rs("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Xi]:{primaries:e,whitePoint:n,transfer:cr,toXYZ:yc,fromXYZ:Mc,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:dn},outputColorSpaceConfig:{drawingBufferColorSpace:dn}},[dn]:{primaries:e,whitePoint:n,transfer:ht,toXYZ:yc,fromXYZ:Mc,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:dn}}}),i}var nt=tf();function ni(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Es(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var fs,go=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{fs===void 0&&(fs=Cs("canvas")),fs.width=e.width,fs.height=e.height;let s=fs.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=fs}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Cs("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=ni(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(ni(t[n]/255)*255):t[n]=ni(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},nf=0,Is=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:nf++}),this.uuid=Dr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Ja(s[o].image)):r.push(Ja(s[o]))}else r=Ja(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Ja(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?go.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var sf=0,Ka=new V,Gt=class i extends ri{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Ci,s=Ci,r=pn,o=Hn,a=bn,c=Gn,l=i.DEFAULT_ANISOTROPY,f=di){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:sf++}),this.uuid=Dr(),this.name="",this.source=new Is(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Ye(0,0),this.repeat=new Ye(1,1),this.center=new Ye(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Xe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Ka).x}get height(){return this.source.getSize(Ka).y}get depth(){return this.source.getSize(Ka).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Cl)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ii:e.x=e.x-Math.floor(e.x);break;case Ci:e.x=e.x<0?0:1;break;case fo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ii:e.y=e.y-Math.floor(e.y);break;case Ci:e.y=e.y<0?0:1;break;case fo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Gt.DEFAULT_IMAGE=null;Gt.DEFAULT_MAPPING=Cl;Gt.DEFAULT_ANISOTROPY=1;var bt=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,c=e.elements,l=c[0],f=c[4],h=c[8],u=c[1],p=c[5],g=c[9],x=c[2],m=c[6],d=c[10];if(Math.abs(f-u)<.01&&Math.abs(h-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(f+u)<.1&&Math.abs(h+x)<.1&&Math.abs(g+m)<.1&&Math.abs(l+p+d-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let M=(l+1)/2,y=(p+1)/2,T=(d+1)/2,E=(f+u)/4,I=(h+x)/4,U=(g+m)/4;return M>y&&M>T?M<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(M),s=E/n,r=I/n):y>T?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=E/s,r=U/s):T<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),n=I/r,s=U/r),this.set(n,s,r,t),this}let w=Math.sqrt((m-g)*(m-g)+(h-x)*(h-x)+(u-f)*(u-f));return Math.abs(w)<.001&&(w=1),this.x=(m-g)/w,this.y=(h-x)/w,this.z=(u-f)/w,this.w=Math.acos((l+p+d-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=et(this.x,e.x,t.x),this.y=et(this.y,e.y,t.y),this.z=et(this.z,e.z,t.z),this.w=et(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=et(this.x,e,t),this.y=et(this.y,e,t),this.z=et(this.z,e,t),this.w=et(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(et(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},vo=class extends ri{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:pn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new bt(0,0,e,t),this.scissorTest=!1,this.viewport=new bt(0,0,e,t);let s={width:e,height:t,depth:n.depth},r=new Gt(s);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:pn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Is(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Pt=class extends vo{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},ur=class extends Gt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=tn,this.minFilter=tn,this.wrapR=Ci,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ps=class extends Gt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=tn,this.minFilter=tn,this.wrapR=Ci,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Fn=class{constructor(e=new V(1/0,1/0,1/0),t=new V(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(An.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(An.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=An.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,An):An.fromBufferAttribute(r,o),An.applyMatrix4(e.matrixWorld),this.expandByPoint(An);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),zr.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),zr.copy(n.boundingBox)),zr.applyMatrix4(e.matrixWorld),this.union(zr)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,An),An.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(tr),kr.subVectors(this.max,tr),ds.subVectors(e.a,tr),ps.subVectors(e.b,tr),ms.subVectors(e.c,tr),Mi.subVectors(ps,ds),bi.subVectors(ms,ps),zi.subVectors(ds,ms);let t=[0,-Mi.z,Mi.y,0,-bi.z,bi.y,0,-zi.z,zi.y,Mi.z,0,-Mi.x,bi.z,0,-bi.x,zi.z,0,-zi.x,-Mi.y,Mi.x,0,-bi.y,bi.x,0,-zi.y,zi.x,0];return!ja(t,ds,ps,ms,kr)||(t=[1,0,0,0,1,0,0,0,1],!ja(t,ds,ps,ms,kr))?!1:(Vr.crossVectors(Mi,bi),t=[Vr.x,Vr.y,Vr.z],ja(t,ds,ps,ms,kr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,An).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(An).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Kn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Kn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Kn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Kn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Kn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Kn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Kn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Kn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Kn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Kn=[new V,new V,new V,new V,new V,new V,new V,new V],An=new V,zr=new Fn,ds=new V,ps=new V,ms=new V,Mi=new V,bi=new V,zi=new V,tr=new V,kr=new V,Vr=new V,ki=new V;function ja(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){ki.fromArray(i,r);let a=s.x*Math.abs(ki.x)+s.y*Math.abs(ki.y)+s.z*Math.abs(ki.z),c=e.dot(ki),l=t.dot(ki),f=n.dot(ki);if(Math.max(-Math.max(c,l,f),Math.min(c,l,f))>a)return!1}return!0}var rf=new Fn,nr=new V,Qa=new V,On=class{constructor(e=new V,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):rf.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;nr.subVectors(e,this.center);let t=nr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(nr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Qa.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(nr.copy(e.center).add(Qa)),this.expandByPoint(nr.copy(e.center).sub(Qa))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},jn=new V,el=new V,Hr=new V,Si=new V,tl=new V,Gr=new V,nl=new V,Ds=class{constructor(e=new V,t=new V(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,jn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=jn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(jn.copy(this.origin).addScaledVector(this.direction,t),jn.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){el.copy(e).add(t).multiplyScalar(.5),Hr.copy(t).sub(e).normalize(),Si.copy(this.origin).sub(el);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Hr),a=Si.dot(this.direction),c=-Si.dot(Hr),l=Si.lengthSq(),f=Math.abs(1-o*o),h,u,p,g;if(f>0)if(h=o*c-a,u=o*a-c,g=r*f,h>=0)if(u>=-g)if(u<=g){let x=1/f;h*=x,u*=x,p=h*(h+o*u+2*a)+u*(o*h+u+2*c)+l}else u=r,h=Math.max(0,-(o*u+a)),p=-h*h+u*(u+2*c)+l;else u=-r,h=Math.max(0,-(o*u+a)),p=-h*h+u*(u+2*c)+l;else u<=-g?(h=Math.max(0,-(-o*r+a)),u=h>0?-r:Math.min(Math.max(-r,-c),r),p=-h*h+u*(u+2*c)+l):u<=g?(h=0,u=Math.min(Math.max(-r,-c),r),p=u*(u+2*c)+l):(h=Math.max(0,-(o*r+a)),u=h>0?r:Math.min(Math.max(-r,-c),r),p=-h*h+u*(u+2*c)+l);else u=o>0?-r:r,h=Math.max(0,-(o*u+a)),p=-h*h+u*(u+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(el).addScaledVector(Hr,u),p}intersectSphere(e,t){jn.subVectors(e.center,this.origin);let n=jn.dot(this.direction),s=jn.dot(jn)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,c,l=1/this.direction.x,f=1/this.direction.y,h=1/this.direction.z,u=this.origin;return l>=0?(n=(e.min.x-u.x)*l,s=(e.max.x-u.x)*l):(n=(e.max.x-u.x)*l,s=(e.min.x-u.x)*l),f>=0?(r=(e.min.y-u.y)*f,o=(e.max.y-u.y)*f):(r=(e.max.y-u.y)*f,o=(e.min.y-u.y)*f),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),h>=0?(a=(e.min.z-u.z)*h,c=(e.max.z-u.z)*h):(a=(e.max.z-u.z)*h,c=(e.min.z-u.z)*h),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,jn)!==null}intersectTriangle(e,t,n,s,r){tl.subVectors(t,e),Gr.subVectors(n,e),nl.crossVectors(tl,Gr);let o=this.direction.dot(nl),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Si.subVectors(this.origin,e);let c=a*this.direction.dot(Gr.crossVectors(Si,Gr));if(c<0)return null;let l=a*this.direction.dot(tl.cross(Si));if(l<0||c+l>o)return null;let f=-a*Si.dot(nl);return f<0?null:this.at(f/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},pt=class i{constructor(e,t,n,s,r,o,a,c,l,f,h,u,p,g,x,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l,f,h,u,p,g,x,m)}set(e,t,n,s,r,o,a,c,l,f,h,u,p,g,x,m){let d=this.elements;return d[0]=e,d[4]=t,d[8]=n,d[12]=s,d[1]=r,d[5]=o,d[9]=a,d[13]=c,d[2]=l,d[6]=f,d[10]=h,d[14]=u,d[3]=p,d[7]=g,d[11]=x,d[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/gs.setFromMatrixColumn(e,0).length(),r=1/gs.setFromMatrixColumn(e,1).length(),o=1/gs.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),f=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){let u=o*f,p=o*h,g=a*f,x=a*h;t[0]=c*f,t[4]=-c*h,t[8]=l,t[1]=p+g*l,t[5]=u-x*l,t[9]=-a*c,t[2]=x-u*l,t[6]=g+p*l,t[10]=o*c}else if(e.order==="YXZ"){let u=c*f,p=c*h,g=l*f,x=l*h;t[0]=u+x*a,t[4]=g*a-p,t[8]=o*l,t[1]=o*h,t[5]=o*f,t[9]=-a,t[2]=p*a-g,t[6]=x+u*a,t[10]=o*c}else if(e.order==="ZXY"){let u=c*f,p=c*h,g=l*f,x=l*h;t[0]=u-x*a,t[4]=-o*h,t[8]=g+p*a,t[1]=p+g*a,t[5]=o*f,t[9]=x-u*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let u=o*f,p=o*h,g=a*f,x=a*h;t[0]=c*f,t[4]=g*l-p,t[8]=u*l+x,t[1]=c*h,t[5]=x*l+u,t[9]=p*l-g,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let u=o*c,p=o*l,g=a*c,x=a*l;t[0]=c*f,t[4]=x-u*h,t[8]=g*h+p,t[1]=h,t[5]=o*f,t[9]=-a*f,t[2]=-l*f,t[6]=p*h+g,t[10]=u-x*h}else if(e.order==="XZY"){let u=o*c,p=o*l,g=a*c,x=a*l;t[0]=c*f,t[4]=-h,t[8]=l*f,t[1]=u*h+x,t[5]=o*f,t[9]=p*h-g,t[2]=g*h-p,t[6]=a*f,t[10]=x*h+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(of,e,af)}lookAt(e,t,n){let s=this.elements;return un.subVectors(e,t),un.lengthSq()===0&&(un.z=1),un.normalize(),wi.crossVectors(n,un),wi.lengthSq()===0&&(Math.abs(n.z)===1?un.x+=1e-4:un.z+=1e-4,un.normalize(),wi.crossVectors(n,un)),wi.normalize(),Wr.crossVectors(un,wi),s[0]=wi.x,s[4]=Wr.x,s[8]=un.x,s[1]=wi.y,s[5]=Wr.y,s[9]=un.y,s[2]=wi.z,s[6]=Wr.z,s[10]=un.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],f=n[1],h=n[5],u=n[9],p=n[13],g=n[2],x=n[6],m=n[10],d=n[14],w=n[3],M=n[7],y=n[11],T=n[15],E=s[0],I=s[4],U=s[8],b=s[12],v=s[1],A=s[5],L=s[9],k=s[13],W=s[2],$=s[6],Z=s[10],D=s[14],P=s[3],B=s[7],H=s[11],J=s[15];return r[0]=o*E+a*v+c*W+l*P,r[4]=o*I+a*A+c*$+l*B,r[8]=o*U+a*L+c*Z+l*H,r[12]=o*b+a*k+c*D+l*J,r[1]=f*E+h*v+u*W+p*P,r[5]=f*I+h*A+u*$+p*B,r[9]=f*U+h*L+u*Z+p*H,r[13]=f*b+h*k+u*D+p*J,r[2]=g*E+x*v+m*W+d*P,r[6]=g*I+x*A+m*$+d*B,r[10]=g*U+x*L+m*Z+d*H,r[14]=g*b+x*k+m*D+d*J,r[3]=w*E+M*v+y*W+T*P,r[7]=w*I+M*A+y*$+T*B,r[11]=w*U+M*L+y*Z+T*H,r[15]=w*b+M*k+y*D+T*J,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],f=e[2],h=e[6],u=e[10],p=e[14],g=e[3],x=e[7],m=e[11],d=e[15];return g*(+r*c*h-s*l*h-r*a*u+n*l*u+s*a*p-n*c*p)+x*(+t*c*p-t*l*u+r*o*u-s*o*p+s*l*f-r*c*f)+m*(+t*l*h-t*a*p-r*o*h+n*o*p+r*a*f-n*l*f)+d*(-s*a*f-t*c*h+t*a*u+s*o*h-n*o*u+n*c*f)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],f=e[8],h=e[9],u=e[10],p=e[11],g=e[12],x=e[13],m=e[14],d=e[15],w=h*m*l-x*u*l+x*c*p-a*m*p-h*c*d+a*u*d,M=g*u*l-f*m*l-g*c*p+o*m*p+f*c*d-o*u*d,y=f*x*l-g*h*l+g*a*p-o*x*p-f*a*d+o*h*d,T=g*h*c-f*x*c-g*a*u+o*x*u+f*a*m-o*h*m,E=t*w+n*M+s*y+r*T;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let I=1/E;return e[0]=w*I,e[1]=(x*u*r-h*m*r-x*s*p+n*m*p+h*s*d-n*u*d)*I,e[2]=(a*m*r-x*c*r+x*s*l-n*m*l-a*s*d+n*c*d)*I,e[3]=(h*c*r-a*u*r-h*s*l+n*u*l+a*s*p-n*c*p)*I,e[4]=M*I,e[5]=(f*m*r-g*u*r+g*s*p-t*m*p-f*s*d+t*u*d)*I,e[6]=(g*c*r-o*m*r-g*s*l+t*m*l+o*s*d-t*c*d)*I,e[7]=(o*u*r-f*c*r+f*s*l-t*u*l-o*s*p+t*c*p)*I,e[8]=y*I,e[9]=(g*h*r-f*x*r-g*n*p+t*x*p+f*n*d-t*h*d)*I,e[10]=(o*x*r-g*a*r+g*n*l-t*x*l-o*n*d+t*a*d)*I,e[11]=(f*a*r-o*h*r-f*n*l+t*h*l+o*n*p-t*a*p)*I,e[12]=T*I,e[13]=(f*x*s-g*h*s+g*n*u-t*x*u-f*n*m+t*h*m)*I,e[14]=(g*a*s-o*x*s-g*n*c+t*x*c+o*n*m-t*a*m)*I,e[15]=(o*h*s-f*a*s+f*n*c-t*h*c-o*n*u+t*a*u)*I,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,c=e.z,l=r*o,f=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,f*a+n,f*c-s*o,0,l*c-s*a,f*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,f=o+o,h=a+a,u=r*l,p=r*f,g=r*h,x=o*f,m=o*h,d=a*h,w=c*l,M=c*f,y=c*h,T=n.x,E=n.y,I=n.z;return s[0]=(1-(x+d))*T,s[1]=(p+y)*T,s[2]=(g-M)*T,s[3]=0,s[4]=(p-y)*E,s[5]=(1-(u+d))*E,s[6]=(m+w)*E,s[7]=0,s[8]=(g+M)*I,s[9]=(m-w)*I,s[10]=(1-(u+x))*I,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=gs.set(s[0],s[1],s[2]).length(),o=gs.set(s[4],s[5],s[6]).length(),a=gs.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],Cn.copy(this);let l=1/r,f=1/o,h=1/a;return Cn.elements[0]*=l,Cn.elements[1]*=l,Cn.elements[2]*=l,Cn.elements[4]*=f,Cn.elements[5]*=f,Cn.elements[6]*=f,Cn.elements[8]*=h,Cn.elements[9]*=h,Cn.elements[10]*=h,t.setFromRotationMatrix(Cn),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,s,r,o,a=In,c=!1){let l=this.elements,f=2*r/(t-e),h=2*r/(n-s),u=(t+e)/(t-e),p=(n+s)/(n-s),g,x;if(c)g=r/(o-r),x=o*r/(o-r);else if(a===In)g=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===hr)g=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=f,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=In,c=!1){let l=this.elements,f=2/(t-e),h=2/(n-s),u=-(t+e)/(t-e),p=-(n+s)/(n-s),g,x;if(c)g=1/(o-r),x=o/(o-r);else if(a===In)g=-2/(o-r),x=-(o+r)/(o-r);else if(a===hr)g=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=f,l[4]=0,l[8]=0,l[12]=u,l[1]=0,l[5]=h,l[9]=0,l[13]=p,l[2]=0,l[6]=0,l[10]=g,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},gs=new V,Cn=new pt,of=new V(0,0,0),af=new V(1,1,1),wi=new V,Wr=new V,un=new V,bc=new pt,Sc=new oi,Bn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],f=s[9],h=s[2],u=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(et(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-f,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-et(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(et(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-h,p),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-et(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(u,p),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(et(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-f,l),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-et(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-f,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return bc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(bc,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Sc.setFromEuler(this),this.setFromQuaternion(Sc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Bn.DEFAULT_ORDER="XYZ";var fr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},lf=0,wc=new V,vs=new oi,Qn=new pt,Xr=new V,ir=new V,cf=new V,hf=new oi,Tc=new V(1,0,0),Ec=new V(0,1,0),Ac=new V(0,0,1),Cc={type:"added"},uf={type:"removed"},xs={type:"childadded",child:null},il={type:"childremoved",child:null},Wt=class i extends ri{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:lf++}),this.uuid=Dr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new V,t=new Bn,n=new oi,s=new V(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new pt},normalMatrix:{value:new Xe}}),this.matrix=new pt,this.matrixWorld=new pt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new fr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return vs.setFromAxisAngle(e,t),this.quaternion.multiply(vs),this}rotateOnWorldAxis(e,t){return vs.setFromAxisAngle(e,t),this.quaternion.premultiply(vs),this}rotateX(e){return this.rotateOnAxis(Tc,e)}rotateY(e){return this.rotateOnAxis(Ec,e)}rotateZ(e){return this.rotateOnAxis(Ac,e)}translateOnAxis(e,t){return wc.copy(e).applyQuaternion(this.quaternion),this.position.add(wc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Tc,e)}translateY(e){return this.translateOnAxis(Ec,e)}translateZ(e){return this.translateOnAxis(Ac,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Qn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Xr.copy(e):Xr.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),ir.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Qn.lookAt(ir,Xr,this.up):Qn.lookAt(Xr,ir,this.up),this.quaternion.setFromRotationMatrix(Qn),s&&(Qn.extractRotation(s.matrixWorld),vs.setFromRotationMatrix(Qn),this.quaternion.premultiply(vs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Cc),xs.child=e,this.dispatchEvent(xs),xs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(uf),il.child=e,this.dispatchEvent(il),il.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Qn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Qn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Qn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Cc),xs.child=e,this.dispatchEvent(xs),xs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ir,e,cf),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ir,hf,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,f=c.length;l<f;l++){let h=c[l];r(e.shapes,h)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),f=o(e.images),h=o(e.shapes),u=o(e.skeletons),p=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),f.length>0&&(n.images=f),h.length>0&&(n.shapes=h),u.length>0&&(n.skeletons=u),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let c=[];for(let l in a){let f=a[l];delete f.metadata,c.push(f)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};Wt.DEFAULT_UP=new V(0,1,0);Wt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Wt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Rn=new V,ei=new V,sl=new V,ti=new V,_s=new V,ys=new V,Rc=new V,rl=new V,ol=new V,al=new V,ll=new bt,cl=new bt,hl=new bt,Ai=class i{constructor(e=new V,t=new V,n=new V){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Rn.subVectors(e,t),s.cross(Rn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Rn.subVectors(s,t),ei.subVectors(n,t),sl.subVectors(e,t);let o=Rn.dot(Rn),a=Rn.dot(ei),c=Rn.dot(sl),l=ei.dot(ei),f=ei.dot(sl),h=o*l-a*a;if(h===0)return r.set(0,0,0),null;let u=1/h,p=(l*c-a*f)*u,g=(o*f-a*c)*u;return r.set(1-p-g,g,p)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,ti)===null?!1:ti.x>=0&&ti.y>=0&&ti.x+ti.y<=1}static getInterpolation(e,t,n,s,r,o,a,c){return this.getBarycoord(e,t,n,s,ti)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,ti.x),c.addScaledVector(o,ti.y),c.addScaledVector(a,ti.z),c)}static getInterpolatedAttribute(e,t,n,s,r,o){return ll.setScalar(0),cl.setScalar(0),hl.setScalar(0),ll.fromBufferAttribute(e,t),cl.fromBufferAttribute(e,n),hl.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(ll,r.x),o.addScaledVector(cl,r.y),o.addScaledVector(hl,r.z),o}static isFrontFacing(e,t,n,s){return Rn.subVectors(n,t),ei.subVectors(e,t),Rn.cross(ei).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Rn.subVectors(this.c,this.b),ei.subVectors(this.a,this.b),Rn.cross(ei).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;_s.subVectors(s,n),ys.subVectors(r,n),rl.subVectors(e,n);let c=_s.dot(rl),l=ys.dot(rl);if(c<=0&&l<=0)return t.copy(n);ol.subVectors(e,s);let f=_s.dot(ol),h=ys.dot(ol);if(f>=0&&h<=f)return t.copy(s);let u=c*h-f*l;if(u<=0&&c>=0&&f<=0)return o=c/(c-f),t.copy(n).addScaledVector(_s,o);al.subVectors(e,r);let p=_s.dot(al),g=ys.dot(al);if(g>=0&&p<=g)return t.copy(r);let x=p*l-c*g;if(x<=0&&l>=0&&g<=0)return a=l/(l-g),t.copy(n).addScaledVector(ys,a);let m=f*g-p*h;if(m<=0&&h-f>=0&&p-g>=0)return Rc.subVectors(r,s),a=(h-f)/(h-f+(p-g)),t.copy(s).addScaledVector(Rc,a);let d=1/(m+x+u);return o=x*d,a=u*d,t.copy(n).addScaledVector(_s,o).addScaledVector(ys,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Lh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ti={h:0,s:0,l:0},qr={h:0,s:0,l:0};function ul(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Ke=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=dn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,nt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=nt.workingColorSpace){return this.r=e,this.g=t,this.b=n,nt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=nt.workingColorSpace){if(e=ef(e,1),t=et(t,0,1),n=et(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=ul(o,r,e+1/3),this.g=ul(o,r,e),this.b=ul(o,r,e-1/3)}return nt.colorSpaceToWorking(this,s),this}setStyle(e,t=dn){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=dn){let n=Lh[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ni(e.r),this.g=ni(e.g),this.b=ni(e.b),this}copyLinearToSRGB(e){return this.r=Es(e.r),this.g=Es(e.g),this.b=Es(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=dn){return nt.workingToColorSpace(Ht.copy(this),e),Math.round(et(Ht.r*255,0,255))*65536+Math.round(et(Ht.g*255,0,255))*256+Math.round(et(Ht.b*255,0,255))}getHexString(e=dn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=nt.workingColorSpace){nt.workingToColorSpace(Ht.copy(this),t);let n=Ht.r,s=Ht.g,r=Ht.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,f=(a+o)/2;if(a===o)c=0,l=0;else{let h=o-a;switch(l=f<=.5?h/(o+a):h/(2-o-a),o){case n:c=(s-r)/h+(s<r?6:0);break;case s:c=(r-n)/h+2;break;case r:c=(n-s)/h+4;break}c/=6}return e.h=c,e.s=l,e.l=f,e}getRGB(e,t=nt.workingColorSpace){return nt.workingToColorSpace(Ht.copy(this),t),e.r=Ht.r,e.g=Ht.g,e.b=Ht.b,e}getStyle(e=dn){nt.workingToColorSpace(Ht.copy(this),e);let t=Ht.r,n=Ht.g,s=Ht.b;return e!==dn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Ti),this.setHSL(Ti.h+e,Ti.s+t,Ti.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Ti),e.getHSL(qr);let n=Ya(Ti.h,qr.h,t),s=Ya(Ti.s,qr.s,t),r=Ya(Ti.l,qr.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ht=new Ke;Ke.NAMES=Lh;var ff=0,ai=class extends ri{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ff++}),this.uuid=Dr(),this.name="",this.type="Material",this.blending=si,this.side=ii,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ho,this.blendDst=uo,this.blendEquation=Ri,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ke(0,0,0),this.blendAlpha=0,this.depthFunc=Wi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=_l,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Gi,this.stencilZFail=Gi,this.stencilZPass=Gi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==si&&(n.blending=this.blending),this.side!==ii&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==ho&&(n.blendSrc=this.blendSrc),this.blendDst!==uo&&(n.blendDst=this.blendDst),this.blendEquation!==Ri&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Wi&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==_l&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Gi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Gi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Gi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Zt=class extends ai{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ke(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Bn,this.combine=Al,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var It=new V,Yr=new Ye,df=0,rt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:df++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=yl,this.updateRanges=[],this.gpuType=Pn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Yr.fromBufferAttribute(this,t),Yr.applyMatrix3(e),this.setXY(t,Yr.x,Yr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)It.fromBufferAttribute(this,t),It.applyMatrix3(e),this.setXYZ(t,It.x,It.y,It.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)It.fromBufferAttribute(this,t),It.applyMatrix4(e),this.setXYZ(t,It.x,It.y,It.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)It.fromBufferAttribute(this,t),It.applyNormalMatrix(e),this.setXYZ(t,It.x,It.y,It.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)It.fromBufferAttribute(this,t),It.transformDirection(e),this.setXYZ(t,It.x,It.y,It.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=er(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Qt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=er(t,this.array)),t}setX(e,t){return this.normalized&&(t=Qt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=er(t,this.array)),t}setY(e,t){return this.normalized&&(t=Qt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=er(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Qt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=er(t,this.array)),t}setW(e,t){return this.normalized&&(t=Qt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Qt(t,this.array),n=Qt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=Qt(t,this.array),n=Qt(n,this.array),s=Qt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=Qt(t,this.array),n=Qt(n,this.array),s=Qt(s,this.array),r=Qt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==yl&&(e.usage=this.usage),e}};var dr=class extends rt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var pr=class extends rt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Bt=class extends rt{constructor(e,t,n){super(new Float32Array(e),t,n)}},pf=0,Mn=new pt,fl=new Wt,Ms=new V,fn=new Fn,sr=new Fn,Ft=new V,Et=class i extends ri{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:pf++}),this.uuid=Dr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Ol(e)?pr:dr)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Xe().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Mn.makeRotationFromQuaternion(e),this.applyMatrix4(Mn),this}rotateX(e){return Mn.makeRotationX(e),this.applyMatrix4(Mn),this}rotateY(e){return Mn.makeRotationY(e),this.applyMatrix4(Mn),this}rotateZ(e){return Mn.makeRotationZ(e),this.applyMatrix4(Mn),this}translate(e,t,n){return Mn.makeTranslation(e,t,n),this.applyMatrix4(Mn),this}scale(e,t,n){return Mn.makeScale(e,t,n),this.applyMatrix4(Mn),this}lookAt(e){return fl.lookAt(e),fl.updateMatrix(),this.applyMatrix4(fl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ms).negate(),this.translate(Ms.x,Ms.y,Ms.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Bt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Fn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new V(-1/0,-1/0,-1/0),new V(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];fn.setFromBufferAttribute(r),this.morphTargetsRelative?(Ft.addVectors(this.boundingBox.min,fn.min),this.boundingBox.expandByPoint(Ft),Ft.addVectors(this.boundingBox.max,fn.max),this.boundingBox.expandByPoint(Ft)):(this.boundingBox.expandByPoint(fn.min),this.boundingBox.expandByPoint(fn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new On);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new V,1/0);return}if(e){let n=this.boundingSphere.center;if(fn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];sr.setFromBufferAttribute(a),this.morphTargetsRelative?(Ft.addVectors(fn.min,sr.min),fn.expandByPoint(Ft),Ft.addVectors(fn.max,sr.max),fn.expandByPoint(Ft)):(fn.expandByPoint(sr.min),fn.expandByPoint(sr.max))}fn.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)Ft.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Ft));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],c=this.morphTargetsRelative;for(let l=0,f=a.count;l<f;l++)Ft.fromBufferAttribute(a,l),c&&(Ms.fromBufferAttribute(e,l),Ft.add(Ms)),s=Math.max(s,n.distanceToSquared(Ft))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new rt(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let U=0;U<n.count;U++)a[U]=new V,c[U]=new V;let l=new V,f=new V,h=new V,u=new Ye,p=new Ye,g=new Ye,x=new V,m=new V;function d(U,b,v){l.fromBufferAttribute(n,U),f.fromBufferAttribute(n,b),h.fromBufferAttribute(n,v),u.fromBufferAttribute(r,U),p.fromBufferAttribute(r,b),g.fromBufferAttribute(r,v),f.sub(l),h.sub(l),p.sub(u),g.sub(u);let A=1/(p.x*g.y-g.x*p.y);isFinite(A)&&(x.copy(f).multiplyScalar(g.y).addScaledVector(h,-p.y).multiplyScalar(A),m.copy(h).multiplyScalar(p.x).addScaledVector(f,-g.x).multiplyScalar(A),a[U].add(x),a[b].add(x),a[v].add(x),c[U].add(m),c[b].add(m),c[v].add(m))}let w=this.groups;w.length===0&&(w=[{start:0,count:e.count}]);for(let U=0,b=w.length;U<b;++U){let v=w[U],A=v.start,L=v.count;for(let k=A,W=A+L;k<W;k+=3)d(e.getX(k+0),e.getX(k+1),e.getX(k+2))}let M=new V,y=new V,T=new V,E=new V;function I(U){T.fromBufferAttribute(s,U),E.copy(T);let b=a[U];M.copy(b),M.sub(T.multiplyScalar(T.dot(b))).normalize(),y.crossVectors(E,b);let A=y.dot(c[U])<0?-1:1;o.setXYZW(U,M.x,M.y,M.z,A)}for(let U=0,b=w.length;U<b;++U){let v=w[U],A=v.start,L=v.count;for(let k=A,W=A+L;k<W;k+=3)I(e.getX(k+0)),I(e.getX(k+1)),I(e.getX(k+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new rt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,p=n.count;u<p;u++)n.setXYZ(u,0,0,0);let s=new V,r=new V,o=new V,a=new V,c=new V,l=new V,f=new V,h=new V;if(e)for(let u=0,p=e.count;u<p;u+=3){let g=e.getX(u+0),x=e.getX(u+1),m=e.getX(u+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,x),o.fromBufferAttribute(t,m),f.subVectors(o,r),h.subVectors(s,r),f.cross(h),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,m),a.add(f),c.add(f),l.add(f),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let u=0,p=t.count;u<p;u+=3)s.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),o.fromBufferAttribute(t,u+2),f.subVectors(o,r),h.subVectors(s,r),f.cross(h),n.setXYZ(u+0,f.x,f.y,f.z),n.setXYZ(u+1,f.x,f.y,f.z),n.setXYZ(u+2,f.x,f.y,f.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Ft.fromBufferAttribute(e,t),Ft.normalize(),e.setXYZ(t,Ft.x,Ft.y,Ft.z)}toNonIndexed(){function e(a,c){let l=a.array,f=a.itemSize,h=a.normalized,u=new l.constructor(c.length*f),p=0,g=0;for(let x=0,m=c.length;x<m;x++){a.isInterleavedBufferAttribute?p=c[x]*a.data.stride+a.offset:p=c[x]*f;for(let d=0;d<f;d++)u[g++]=l[p++]}return new rt(u,f,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=e(c,n);t.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let f=0,h=l.length;f<h;f++){let u=l[f],p=e(u,n);c.push(p)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],f=[];for(let h=0,u=l.length;h<u;h++){let p=l[h];f.push(p.toJSON(e.data))}f.length>0&&(s[c]=f,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let l in s){let f=s[l];this.setAttribute(l,f.clone(t))}let r=e.morphAttributes;for(let l in r){let f=[],h=r[l];for(let u=0,p=h.length;u<p;u++)f.push(h[u].clone(t));this.morphAttributes[l]=f}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,f=o.length;l<f;l++){let h=o[l];this.addGroup(h.start,h.count,h.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ic=new pt,Vi=new Ds,Zr=new On,Pc=new V,$r=new V,Jr=new V,Kr=new V,dl=new V,jr=new V,Dc=new V,Qr=new V,ut=class extends Wt{constructor(e=new Et,t=new Zt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){jr.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let f=a[c],h=r[c];f!==0&&(dl.fromBufferAttribute(h,e),o?jr.addScaledVector(dl,f):jr.addScaledVector(dl.sub(t),f))}t.add(jr)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Zr.copy(n.boundingSphere),Zr.applyMatrix4(r),Vi.copy(e.ray).recast(e.near),!(Zr.containsPoint(Vi.origin)===!1&&(Vi.intersectSphere(Zr,Pc)===null||Vi.origin.distanceToSquared(Pc)>(e.far-e.near)**2))&&(Ic.copy(r).invert(),Vi.copy(e.ray).applyMatrix4(Ic),!(n.boundingBox!==null&&Vi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Vi)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,f=r.attributes.uv1,h=r.attributes.normal,u=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=u.length;g<x;g++){let m=u[g],d=o[m.materialIndex],w=Math.max(m.start,p.start),M=Math.min(a.count,Math.min(m.start+m.count,p.start+p.count));for(let y=w,T=M;y<T;y+=3){let E=a.getX(y),I=a.getX(y+1),U=a.getX(y+2);s=eo(this,d,e,n,l,f,h,E,I,U),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,p.start),x=Math.min(a.count,p.start+p.count);for(let m=g,d=x;m<d;m+=3){let w=a.getX(m),M=a.getX(m+1),y=a.getX(m+2);s=eo(this,o,e,n,l,f,h,w,M,y),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,x=u.length;g<x;g++){let m=u[g],d=o[m.materialIndex],w=Math.max(m.start,p.start),M=Math.min(c.count,Math.min(m.start+m.count,p.start+p.count));for(let y=w,T=M;y<T;y+=3){let E=y,I=y+1,U=y+2;s=eo(this,d,e,n,l,f,h,E,I,U),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,p.start),x=Math.min(c.count,p.start+p.count);for(let m=g,d=x;m<d;m+=3){let w=m,M=m+1,y=m+2;s=eo(this,o,e,n,l,f,h,w,M,y),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function mf(i,e,t,n,s,r,o,a){let c;if(e.side===$t?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,e.side===ii,a),c===null)return null;Qr.copy(a),Qr.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(Qr);return l<t.near||l>t.far?null:{distance:l,point:Qr.clone(),object:i}}function eo(i,e,t,n,s,r,o,a,c,l){i.getVertexPosition(a,$r),i.getVertexPosition(c,Jr),i.getVertexPosition(l,Kr);let f=mf(i,e,t,n,$r,Jr,Kr,Dc);if(f){let h=new V;Ai.getBarycoord(Dc,$r,Jr,Kr,h),s&&(f.uv=Ai.getInterpolatedAttribute(s,a,c,l,h,new Ye)),r&&(f.uv1=Ai.getInterpolatedAttribute(r,a,c,l,h,new Ye)),o&&(f.normal=Ai.getInterpolatedAttribute(o,a,c,l,h,new V),f.normal.dot(n.direction)>0&&f.normal.multiplyScalar(-1));let u={a,b:c,c:l,normal:new V,materialIndex:0};Ai.getNormal($r,Jr,Kr,u.normal),f.face=u,f.barycoord=h}return f}var li=class i extends Et{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],f=[],h=[],u=0,p=0;g("z","y","x",-1,-1,n,t,e,o,r,0),g("z","y","x",1,-1,n,t,-e,o,r,1),g("x","z","y",1,1,e,n,t,s,o,2),g("x","z","y",1,-1,e,n,-t,s,o,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new Bt(l,3)),this.setAttribute("normal",new Bt(f,3)),this.setAttribute("uv",new Bt(h,2));function g(x,m,d,w,M,y,T,E,I,U,b){let v=y/I,A=T/U,L=y/2,k=T/2,W=E/2,$=I+1,Z=U+1,D=0,P=0,B=new V;for(let H=0;H<Z;H++){let J=H*A-k;for(let ce=0;ce<$;ce++){let ae=ce*v-L;B[x]=ae*w,B[m]=J*M,B[d]=W,l.push(B.x,B.y,B.z),B[x]=0,B[m]=0,B[d]=E>0?1:-1,f.push(B.x,B.y,B.z),h.push(ce/I),h.push(1-H/U),D+=1}}for(let H=0;H<U;H++)for(let J=0;J<I;J++){let ce=u+J+$*H,ae=u+J+$*(H+1),K=u+(J+1)+$*(H+1),le=u+(J+1)+$*H;c.push(ce,ae,le),c.push(ae,K,le),P+=6}a.addGroup(p,P,b),p+=P,u+=D}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Ki(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function Xt(i){let e={};for(let t=0;t<i.length;t++){let n=Ki(i[t]);for(let s in n)e[s]=n[s]}return e}function gf(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Bl(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:nt.workingColorSpace}var Uh={clone:Ki,merge:Xt},vf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,xf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,xt=class extends ai{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=vf,this.fragmentShader=xf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ki(e.uniforms),this.uniformsGroups=gf(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},mr=class extends Wt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new pt,this.projectionMatrix=new pt,this.projectionMatrixInverse=new pt,this.coordinateSystem=In,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ei=new V,Lc=new Ye,Uc=new Ye,Ot=class extends mr{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=mo*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(qa*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return mo*2*Math.atan(Math.tan(qa*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Ei.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ei.x,Ei.y).multiplyScalar(-e/Ei.z),Ei.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ei.x,Ei.y).multiplyScalar(-e/Ei.z)}getViewSize(e,t){return this.getViewBounds(e,Lc,Uc),t.subVectors(Uc,Lc)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(qa*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,t-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},bs=-90,Ss=1,xo=class extends Wt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ot(bs,Ss,e,t);s.layers=this.layers,this.add(s);let r=new Ot(bs,Ss,e,t);r.layers=this.layers,this.add(r);let o=new Ot(bs,Ss,e,t);o.layers=this.layers,this.add(o);let a=new Ot(bs,Ss,e,t);a.layers=this.layers,this.add(a);let c=new Ot(bs,Ss,e,t);c.layers=this.layers,this.add(c);let l=new Ot(bs,Ss,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,c]=t;for(let l of t)this.remove(l);if(e===In)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===hr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,f]=this.children,h=e.getRenderTarget(),u=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,o),e.setRenderTarget(n,2,s),e.render(t,a),e.setRenderTarget(n,3,s),e.render(t,c),e.setRenderTarget(n,4,s),e.render(t,l),n.texture.generateMipmaps=x,e.setRenderTarget(n,5,s),e.render(t,f),e.setRenderTarget(h,u,p),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},gr=class extends Gt{constructor(e=[],t=$i,n,s,r,o,a,c,l,f){super(e,t,n,s,r,o,a,c,l,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},_o=class extends Pt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new gr(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new li(5,5,5),r=new xt({name:"CubemapFromEquirect",uniforms:Ki(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:$t,blending:hi});r.uniforms.tEquirect.value=t;let o=new ut(s,r),a=t.minFilter;return t.minFilter===Hn&&(t.minFilter=pn),new xo(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},en=class extends Wt{constructor(){super(),this.isGroup=!0,this.type="Group"}},_f={type:"move"},Ls=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new en,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new en,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new V,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new V),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new en,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new V,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new V),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let x of e.hand.values()){let m=t.getJointPose(x,n),d=this._getHandJoint(l,x);m!==null&&(d.matrix.fromArray(m.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=m.radius),d.visible=m!==null}let f=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],u=f.position.distanceTo(h.position),p=.02,g=.005;l.inputState.pinching&&u>p+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&u<=p-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(_f)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new en;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}};var zn=class extends Wt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Bn,this.environmentIntensity=1,this.environmentRotation=new Bn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var yo=class extends Gt{constructor(e=null,t=1,n=1,s,r,o,a,c,l=tn,f=tn,h,u){super(null,o,a,c,l,f,s,r,h,u),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ci=class extends rt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},ws=new pt,Nc=new pt,to=[],Fc=new Fn,yf=new pt,rr=new ut,or=new On,Pi=class extends ut{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ci(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,yf)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Fn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ws),Fc.copy(e.boundingBox).applyMatrix4(ws),this.boundingBox.union(Fc)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new On),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ws),or.copy(e.boundingSphere).applyMatrix4(ws),this.boundingSphere.union(or)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(rr.geometry=this.geometry,rr.material=this.material,rr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),or.copy(this.boundingSphere),or.applyMatrix4(n),e.ray.intersectsSphere(or)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ws),Nc.multiplyMatrices(n,ws),rr.matrixWorld=Nc,rr.raycast(e,to);for(let o=0,a=to.length;o<a;o++){let c=to[o];c.instanceId=r,c.object=this,t.push(c)}to.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new ci(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new yo(new Float32Array(s*this.count),s,this.count,jo,Pn));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*e;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},pl=new V,Mf=new V,bf=new Xe,Nn=class{constructor(e=new V(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=pl.subVectors(n,t).cross(Mf.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(pl),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||bf.getNormalMatrix(e),s=this.coplanarPoint(pl).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Hi=new On,Sf=new Ye(.5,.5),no=new V,vr=class{constructor(e=new Nn,t=new Nn,n=new Nn,s=new Nn,r=new Nn,o=new Nn){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=In,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],c=r[2],l=r[3],f=r[4],h=r[5],u=r[6],p=r[7],g=r[8],x=r[9],m=r[10],d=r[11],w=r[12],M=r[13],y=r[14],T=r[15];if(s[0].setComponents(l-o,p-f,d-g,T-w).normalize(),s[1].setComponents(l+o,p+f,d+g,T+w).normalize(),s[2].setComponents(l+a,p+h,d+x,T+M).normalize(),s[3].setComponents(l-a,p-h,d-x,T-M).normalize(),n)s[4].setComponents(c,u,m,y).normalize(),s[5].setComponents(l-c,p-u,d-m,T-y).normalize();else if(s[4].setComponents(l-c,p-u,d-m,T-y).normalize(),t===In)s[5].setComponents(l+c,p+u,d+m,T+y).normalize();else if(t===hr)s[5].setComponents(c,u,m,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Hi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Hi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Hi)}intersectsSprite(e){Hi.center.set(0,0,0);let t=Sf.distanceTo(e.center);return Hi.radius=.7071067811865476+t,Hi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Hi)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(no.x=s.normal.x>0?e.max.x:e.min.x,no.y=s.normal.y>0?e.max.y:e.min.y,no.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(no)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Mo=class extends ai{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ke(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},bo=new V,So=new V,Oc=new pt,ar=new Ds,io=new On,ml=new V,Bc=new V,wo=class extends Wt{constructor(e=new Et,t=new Mo){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)bo.fromBufferAttribute(t,s-1),So.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=bo.distanceTo(So);e.setAttribute("lineDistance",new Bt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),io.copy(n.boundingSphere),io.applyMatrix4(s),io.radius+=r,e.ray.intersectsSphere(io)===!1)return;Oc.copy(s).invert(),ar.copy(e.ray).applyMatrix4(Oc);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,f=n.index,u=n.attributes.position;if(f!==null){let p=Math.max(0,o.start),g=Math.min(f.count,o.start+o.count);for(let x=p,m=g-1;x<m;x+=l){let d=f.getX(x),w=f.getX(x+1),M=so(this,e,ar,c,d,w,x);M&&t.push(M)}if(this.isLineLoop){let x=f.getX(g-1),m=f.getX(p),d=so(this,e,ar,c,x,m,g-1);d&&t.push(d)}}else{let p=Math.max(0,o.start),g=Math.min(u.count,o.start+o.count);for(let x=p,m=g-1;x<m;x+=l){let d=so(this,e,ar,c,x,x+1,x);d&&t.push(d)}if(this.isLineLoop){let x=so(this,e,ar,c,g-1,p,g-1);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function so(i,e,t,n,s,r,o){let a=i.geometry.attributes.position;if(bo.fromBufferAttribute(a,s),So.fromBufferAttribute(a,r),t.distanceSqToSegment(bo,So,ml,Bc)>n)return;ml.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(ml);if(!(l<e.near||l>e.far))return{distance:l,point:Bc.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var zc=new V,kc=new V,xr=class extends wo{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)zc.fromBufferAttribute(t,s),kc.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+zc.distanceTo(kc);e.setAttribute("lineDistance",new Bt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var To=class extends ai{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ke(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Vc=new pt,Ml=new Ds,ro=new On,oo=new V,_r=class extends Wt{constructor(e=new Et,t=new To){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ro.copy(n.boundingSphere),ro.applyMatrix4(s),ro.radius+=r,e.ray.intersectsSphere(ro)===!1)return;Vc.copy(s).invert(),Ml.copy(e.ray).applyMatrix4(Vc);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,h=n.attributes.position;if(l!==null){let u=Math.max(0,o.start),p=Math.min(l.count,o.start+o.count);for(let g=u,x=p;g<x;g++){let m=l.getX(g);oo.fromBufferAttribute(h,m),Hc(oo,m,c,s,e,t,this)}}else{let u=Math.max(0,o.start),p=Math.min(h.count,o.start+o.count);for(let g=u,x=p;g<x;g++)oo.fromBufferAttribute(h,g),Hc(oo,g,c,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Hc(i,e,t,n,s,r,o){let a=Ml.distanceSqToPoint(i);if(a<t){let c=new V;Ml.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var yr=class extends Gt{constructor(e,t,n,s,r,o,a,c,l){super(e,t,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},qi=class extends Gt{constructor(e,t,n=Wn,s,r,o,a=tn,c=tn,l,f=As,h=1){if(f!==As&&f!==Bs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:h};super(u,s,r,o,a,c,f,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Is(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Mr=class extends Gt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var Eo=class i extends Et{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],o=[];a(s),l(n),f(),this.setAttribute("position",new Bt(r,3)),this.setAttribute("normal",new Bt(r.slice(),3)),this.setAttribute("uv",new Bt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(w){let M=new V,y=new V,T=new V;for(let E=0;E<t.length;E+=3)p(t[E+0],M),p(t[E+1],y),p(t[E+2],T),c(M,y,T,w)}function c(w,M,y,T){let E=T+1,I=[];for(let U=0;U<=E;U++){I[U]=[];let b=w.clone().lerp(y,U/E),v=M.clone().lerp(y,U/E),A=E-U;for(let L=0;L<=A;L++)L===0&&U===E?I[U][L]=b:I[U][L]=b.clone().lerp(v,L/A)}for(let U=0;U<E;U++)for(let b=0;b<2*(E-U)-1;b++){let v=Math.floor(b/2);b%2===0?(u(I[U][v+1]),u(I[U+1][v]),u(I[U][v])):(u(I[U][v+1]),u(I[U+1][v+1]),u(I[U+1][v]))}}function l(w){let M=new V;for(let y=0;y<r.length;y+=3)M.x=r[y+0],M.y=r[y+1],M.z=r[y+2],M.normalize().multiplyScalar(w),r[y+0]=M.x,r[y+1]=M.y,r[y+2]=M.z}function f(){let w=new V;for(let M=0;M<r.length;M+=3){w.x=r[M+0],w.y=r[M+1],w.z=r[M+2];let y=m(w)/2/Math.PI+.5,T=d(w)/Math.PI+.5;o.push(y,1-T)}g(),h()}function h(){for(let w=0;w<o.length;w+=6){let M=o[w+0],y=o[w+2],T=o[w+4],E=Math.max(M,y,T),I=Math.min(M,y,T);E>.9&&I<.1&&(M<.2&&(o[w+0]+=1),y<.2&&(o[w+2]+=1),T<.2&&(o[w+4]+=1))}}function u(w){r.push(w.x,w.y,w.z)}function p(w,M){let y=w*3;M.x=e[y+0],M.y=e[y+1],M.z=e[y+2]}function g(){let w=new V,M=new V,y=new V,T=new V,E=new Ye,I=new Ye,U=new Ye;for(let b=0,v=0;b<r.length;b+=9,v+=6){w.set(r[b+0],r[b+1],r[b+2]),M.set(r[b+3],r[b+4],r[b+5]),y.set(r[b+6],r[b+7],r[b+8]),E.set(o[v+0],o[v+1]),I.set(o[v+2],o[v+3]),U.set(o[v+4],o[v+5]),T.copy(w).add(M).add(y).divideScalar(3);let A=m(T);x(E,v+0,w,A),x(I,v+2,M,A),x(U,v+4,y,A)}}function x(w,M,y,T){T<0&&w.x===1&&(o[M]=w.x-1),y.x===0&&y.z===0&&(o[M]=T/2/Math.PI+.5)}function m(w){return Math.atan2(w.z,-w.x)}function d(w){return Math.atan2(-w.y,Math.sqrt(w.x*w.x+w.z*w.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.details)}};var Yi=class i extends Eo{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var nn=class i extends Et{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),c=Math.floor(s),l=a+1,f=c+1,h=e/a,u=t/c,p=[],g=[],x=[],m=[];for(let d=0;d<f;d++){let w=d*u-o;for(let M=0;M<l;M++){let y=M*h-r;g.push(y,-w,0),x.push(0,0,1),m.push(M/a),m.push(1-d/c)}}for(let d=0;d<c;d++)for(let w=0;w<a;w++){let M=w+l*d,y=w+l*(d+1),T=w+1+l*(d+1),E=w+1+l*d;p.push(M,y,E),p.push(y,T,E)}this.setIndex(p),this.setAttribute("position",new Bt(g,3)),this.setAttribute("normal",new Bt(x,3)),this.setAttribute("uv",new Bt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},br=class i extends Et{constructor(e=.5,t=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],c=[],l=[],f=[],h=e,u=(t-e)/s,p=new V,g=new Ye;for(let x=0;x<=s;x++){for(let m=0;m<=n;m++){let d=r+m/n*o;p.x=h*Math.cos(d),p.y=h*Math.sin(d),c.push(p.x,p.y,p.z),l.push(0,0,1),g.x=(p.x/t+1)/2,g.y=(p.y/t+1)/2,f.push(g.x,g.y)}h+=u}for(let x=0;x<s;x++){let m=x*(n+1);for(let d=0;d<n;d++){let w=d+m,M=w,y=w+n+1,T=w+n+2,E=w+1;a.push(M,y,E),a.push(y,T,E)}}this.setIndex(a),this.setAttribute("position",new Bt(c,3)),this.setAttribute("normal",new Bt(l,3)),this.setAttribute("uv",new Bt(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var Ao=class extends ai{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=yh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Co=class extends ai{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function ao(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function wf(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Zi=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Ro=class extends Zi{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:gl,endingEnd:gl}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case vl:r=e,a=2*t-n;break;case xl:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case vl:o=e,c=2*n-t;break;case xl:o=1,c=n+s[1]-s[0];break;default:o=e-1,c=t}let l=(n-t)*.5,f=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-n),this._offsetPrev=r*f,this._offsetNext=o*f}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,f=this._offsetPrev,h=this._offsetNext,u=this._weightPrev,p=this._weightNext,g=(n-t)/(s-t),x=g*g,m=x*g,d=-u*m+2*u*x-u*g,w=(1+u)*m+(-1.5-2*u)*x+(-.5+u)*g+1,M=(-1-p)*m+(1.5+p)*x+.5*g,y=p*m-p*x;for(let T=0;T!==a;++T)r[T]=d*o[f+T]+w*o[l+T]+M*o[c+T]+y*o[h+T];return r}},Io=class extends Zi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,f=(n-t)/(s-t),h=1-f;for(let u=0;u!==a;++u)r[u]=o[l+u]*h+o[c+u]*f;return r}},Po=class extends Zi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},mn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ao(t,this.TimeBufferType),this.values=ao(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:ao(e.times,Array),values:ao(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Po(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Io(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ro(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case lr:t=this.InterpolantFactoryMethodDiscrete;break;case po:t=this.InterpolantFactoryMethodLinear;break;case lo:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return lr;case this.InterpolantFactoryMethodLinear:return po;case this.InterpolantFactoryMethodSmooth:return lo}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(s!==void 0&&wf(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===lo,r=e.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=e[a],f=e[a+1];if(l!==f&&(a!==1||l!==e[0]))if(s)c=!0;else{let h=a*n,u=h-n,p=h+n;for(let g=0;g!==n;++g){let x=t[h+g];if(x!==t[u+g]||x!==t[p+g]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let h=a*n,u=o*n;for(let p=0;p!==n;++p)t[u+p]=t[h+p]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};mn.prototype.ValueTypeName="";mn.prototype.TimeBufferType=Float32Array;mn.prototype.ValueBufferType=Float32Array;mn.prototype.DefaultInterpolation=po;var Di=class extends mn{constructor(e,t,n){super(e,t,n)}};Di.prototype.ValueTypeName="bool";Di.prototype.ValueBufferType=Array;Di.prototype.DefaultInterpolation=lr;Di.prototype.InterpolantFactoryMethodLinear=void 0;Di.prototype.InterpolantFactoryMethodSmooth=void 0;var Do=class extends mn{constructor(e,t,n,s){super(e,t,n,s)}};Do.prototype.ValueTypeName="color";var Lo=class extends mn{constructor(e,t,n,s){super(e,t,n,s)}};Lo.prototype.ValueTypeName="number";var Uo=class extends Zi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-t)/(s-t),l=e*a;for(let f=l+a;l!==f;l+=4)oi.slerpFlat(r,0,o,l-a,o,l,c);return r}},Sr=class extends mn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Uo(this.times,this.values,this.getValueSize(),e)}};Sr.prototype.ValueTypeName="quaternion";Sr.prototype.InterpolantFactoryMethodSmooth=void 0;var Li=class extends mn{constructor(e,t,n){super(e,t,n)}};Li.prototype.ValueTypeName="string";Li.prototype.ValueBufferType=Array;Li.prototype.DefaultInterpolation=lr;Li.prototype.InterpolantFactoryMethodLinear=void 0;Li.prototype.InterpolantFactoryMethodSmooth=void 0;var No=class extends mn{constructor(e,t,n,s){super(e,t,n,s)}};No.prototype.ValueTypeName="vector";var co={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},Fo=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(f){a++,r===!1&&s.onStart!==void 0&&s.onStart(f,o,a),r=!0},this.itemEnd=function(f){o++,s.onProgress!==void 0&&s.onProgress(f,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(f){s.onError!==void 0&&s.onError(f)},this.resolveURL=function(f){return c?c(f):f},this.setURLModifier=function(f){return c=f,this},this.addHandler=function(f,h){return l.push(f,h),this},this.removeHandler=function(f){let h=l.indexOf(f);return h!==-1&&l.splice(h,2),this},this.getHandler=function(f){for(let h=0,u=l.length;h<u;h+=2){let p=l[h],g=l[h+1];if(p.global&&(p.lastIndex=0),p.test(f))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Nh=new Fo,Us=class{constructor(e){this.manager=e!==void 0?e:Nh,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Us.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ts=new WeakMap,Oo=class extends Us{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=co.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let h=Ts.get(o);h===void 0&&(h=[],Ts.set(o,h)),h.push({onLoad:t,onError:s})}return o}let a=Cs("img");function c(){f(),t&&t(this);let h=Ts.get(this)||[];for(let u=0;u<h.length;u++){let p=h[u];p.onLoad&&p.onLoad(this)}Ts.delete(this),r.manager.itemEnd(e)}function l(h){f(),s&&s(h),co.remove(`image:${e}`);let u=Ts.get(this)||[];for(let p=0;p<u.length;p++){let g=u[p];g.onError&&g.onError(h)}Ts.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function f(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),co.add(`image:${e}`,a),r.manager.itemStart(e),a.src=e,a}};var wr=class extends Us{constructor(e){super(e)}load(e,t,n,s){let r=new Gt,o=new Oo(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}};var kn=class extends mr{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=f*this.view.offsetY,c=a-f*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var Bo=class extends Ot{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var zl="\\[\\]\\.:\\/",Tf=new RegExp("["+zl+"]","g"),kl="[^"+zl+"]",Ef="[^"+zl.replace("\\.","")+"]",Af=/((?:WC+[\/:])*)/.source.replace("WC",kl),Cf=/(WCOD+)?/.source.replace("WCOD",Ef),Rf=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",kl),If=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",kl),Pf=new RegExp("^"+Af+Cf+Rf+If+"$"),Df=["material","materials","bones","map"],bl=class{constructor(e,t,n){let s=n||Mt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Mt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Tf,"")}static parseTrackName(e){let t=Pf.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Df.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let c=n(a.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let f=0;f<e.length;f++)if(e[f].name===l){l=f;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[s];if(o===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Mt.Composite=bl;Mt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Mt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Mt.prototype.GetterByBindingType=[Mt.prototype._getValue_direct,Mt.prototype._getValue_array,Mt.prototype._getValue_arrayElement,Mt.prototype._getValue_toArray];Mt.prototype.SetterByBindingTypeAndVersioning=[[Mt.prototype._setValue_direct,Mt.prototype._setValue_direct_setNeedsUpdate,Mt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Mt.prototype._setValue_array,Mt.prototype._setValue_array_setNeedsUpdate,Mt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Mt.prototype._setValue_arrayElement,Mt.prototype._setValue_arrayElement_setNeedsUpdate,Mt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Mt.prototype._setValue_fromArray,Mt.prototype._setValue_fromArray_setNeedsUpdate,Mt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Cg=new Float32Array(1);function Vl(i,e,t,n){let s=Lf(n);switch(t){case Ll:return i*e;case jo:return i*e/s.components*s.byteLength;case Qo:return i*e/s.components*s.byteLength;case Ar:return i*e*2/s.components*s.byteLength;case ea:return i*e*2/s.components*s.byteLength;case Ul:return i*e*3/s.components*s.byteLength;case bn:return i*e*4/s.components*s.byteLength;case ta:return i*e*4/s.components*s.byteLength;case Cr:case Rr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ir:case Pr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ia:case ra:return Math.max(i,16)*Math.max(e,8)/4;case na:case sa:return Math.max(i,8)*Math.max(e,8)/2;case oa:case aa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case la:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ca:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ha:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case ua:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case fa:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case da:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case pa:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case ma:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case ga:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case va:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case xa:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case _a:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case ya:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Ma:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case ba:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Sa:case wa:case Ta:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Ea:case Aa:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Ca:case Ra:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Lf(i){switch(i){case Gn:case Rl:return{byteLength:1,components:1};case Ns:case Il:case Fs:return{byteLength:2,components:1};case Jo:case Ko:return{byteLength:2,components:4};case Wn:case $o:case Pn:return{byteLength:4,components:1};case Pl:case Dl:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function ru(){let i=null,e=!1,t=null,n=null;function s(r,o){t(r,o),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Nf(i){let e=new WeakMap;function t(a,c){let l=a.array,f=a.usage,h=l.byteLength,u=i.createBuffer();i.bindBuffer(c,u),i.bufferData(c,l,f),a.onUploadCallback();let p;if(l instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)p=i.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)p=i.SHORT;else if(l instanceof Uint32Array)p=i.UNSIGNED_INT;else if(l instanceof Int32Array)p=i.INT;else if(l instanceof Int8Array)p=i.BYTE;else if(l instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:u,type:p,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:h}}function n(a,c,l){let f=c.array,h=c.updateRanges;if(i.bindBuffer(l,a),h.length===0)i.bufferSubData(l,0,f);else{h.sort((p,g)=>p.start-g.start);let u=0;for(let p=1;p<h.length;p++){let g=h[u],x=h[p];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++u,h[u]=x)}h.length=u+1;for(let p=0,g=h.length;p<g;p++){let x=h[p];i.bufferSubData(l,x.start*f.BYTES_PER_ELEMENT,f,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(i.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let f=e.get(a);(!f||f.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var Ff=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Of=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Bf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,zf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,kf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Vf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Hf=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,Gf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Wf=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,Xf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,qf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Yf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Zf=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,$f=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Jf=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Kf=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,jf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Qf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ed=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,td=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,nd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,id=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,sd=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,rd=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,od=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,ad=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,ld=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,cd=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,hd=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ud=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,fd="gl_FragColor = linearToOutputTexel( gl_FragColor );",dd=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,pd=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,md=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,gd=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,vd=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,xd=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,_d=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,yd=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Md=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,bd=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Sd=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,wd=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Td=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Ed=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Ad=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,Cd=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,Rd=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Id=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Pd=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Dd=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Ld=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,Ud=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Nd=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Fd=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Od=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Bd=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,zd=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,kd=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Vd=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Hd=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Gd=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Wd=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Xd=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,qd=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Yd=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Zd=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,$d=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Jd=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Kd=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,jd=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Qd=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,ep=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,tp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,np=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ip=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,sp=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,rp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,op=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,ap=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,lp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,cp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,hp=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,up=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,fp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,pp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,mp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,gp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,vp=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,xp=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,_p=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,yp=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Mp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,bp=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,Sp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,wp=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,Tp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Ep=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Ap=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Cp=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Rp=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Ip=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Pp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Dp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Lp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,Up=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Np=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Fp=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Op=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Bp=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,zp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,kp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Vp=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,Hp=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Gp=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,Wp=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,Xp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,qp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Yp=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Zp=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,$p=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,Jp=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Kp=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,jp=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Qp=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,em=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,tm=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,nm=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,im=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,sm=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,rm=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,om=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,am=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,lm=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,cm=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,hm=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,um=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,fm=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,dm=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,pm=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Ze={alphahash_fragment:Ff,alphahash_pars_fragment:Of,alphamap_fragment:Bf,alphamap_pars_fragment:zf,alphatest_fragment:kf,alphatest_pars_fragment:Vf,aomap_fragment:Hf,aomap_pars_fragment:Gf,batching_pars_vertex:Wf,batching_vertex:Xf,begin_vertex:qf,beginnormal_vertex:Yf,bsdfs:Zf,iridescence_fragment:$f,bumpmap_pars_fragment:Jf,clipping_planes_fragment:Kf,clipping_planes_pars_fragment:jf,clipping_planes_pars_vertex:Qf,clipping_planes_vertex:ed,color_fragment:td,color_pars_fragment:nd,color_pars_vertex:id,color_vertex:sd,common:rd,cube_uv_reflection_fragment:od,defaultnormal_vertex:ad,displacementmap_pars_vertex:ld,displacementmap_vertex:cd,emissivemap_fragment:hd,emissivemap_pars_fragment:ud,colorspace_fragment:fd,colorspace_pars_fragment:dd,envmap_fragment:pd,envmap_common_pars_fragment:md,envmap_pars_fragment:gd,envmap_pars_vertex:vd,envmap_physical_pars_fragment:Cd,envmap_vertex:xd,fog_vertex:_d,fog_pars_vertex:yd,fog_fragment:Md,fog_pars_fragment:bd,gradientmap_pars_fragment:Sd,lightmap_pars_fragment:wd,lights_lambert_fragment:Td,lights_lambert_pars_fragment:Ed,lights_pars_begin:Ad,lights_toon_fragment:Rd,lights_toon_pars_fragment:Id,lights_phong_fragment:Pd,lights_phong_pars_fragment:Dd,lights_physical_fragment:Ld,lights_physical_pars_fragment:Ud,lights_fragment_begin:Nd,lights_fragment_maps:Fd,lights_fragment_end:Od,logdepthbuf_fragment:Bd,logdepthbuf_pars_fragment:zd,logdepthbuf_pars_vertex:kd,logdepthbuf_vertex:Vd,map_fragment:Hd,map_pars_fragment:Gd,map_particle_fragment:Wd,map_particle_pars_fragment:Xd,metalnessmap_fragment:qd,metalnessmap_pars_fragment:Yd,morphinstance_vertex:Zd,morphcolor_vertex:$d,morphnormal_vertex:Jd,morphtarget_pars_vertex:Kd,morphtarget_vertex:jd,normal_fragment_begin:Qd,normal_fragment_maps:ep,normal_pars_fragment:tp,normal_pars_vertex:np,normal_vertex:ip,normalmap_pars_fragment:sp,clearcoat_normal_fragment_begin:rp,clearcoat_normal_fragment_maps:op,clearcoat_pars_fragment:ap,iridescence_pars_fragment:lp,opaque_fragment:cp,packing:hp,premultiplied_alpha_fragment:up,project_vertex:fp,dithering_fragment:dp,dithering_pars_fragment:pp,roughnessmap_fragment:mp,roughnessmap_pars_fragment:gp,shadowmap_pars_fragment:vp,shadowmap_pars_vertex:xp,shadowmap_vertex:_p,shadowmask_pars_fragment:yp,skinbase_vertex:Mp,skinning_pars_vertex:bp,skinning_vertex:Sp,skinnormal_vertex:wp,specularmap_fragment:Tp,specularmap_pars_fragment:Ep,tonemapping_fragment:Ap,tonemapping_pars_fragment:Cp,transmission_fragment:Rp,transmission_pars_fragment:Ip,uv_pars_fragment:Pp,uv_pars_vertex:Dp,uv_vertex:Lp,worldpos_vertex:Up,background_vert:Np,background_frag:Fp,backgroundCube_vert:Op,backgroundCube_frag:Bp,cube_vert:zp,cube_frag:kp,depth_vert:Vp,depth_frag:Hp,distanceRGBA_vert:Gp,distanceRGBA_frag:Wp,equirect_vert:Xp,equirect_frag:qp,linedashed_vert:Yp,linedashed_frag:Zp,meshbasic_vert:$p,meshbasic_frag:Jp,meshlambert_vert:Kp,meshlambert_frag:jp,meshmatcap_vert:Qp,meshmatcap_frag:em,meshnormal_vert:tm,meshnormal_frag:nm,meshphong_vert:im,meshphong_frag:sm,meshphysical_vert:rm,meshphysical_frag:om,meshtoon_vert:am,meshtoon_frag:lm,points_vert:cm,points_frag:hm,shadow_vert:um,shadow_frag:fm,sprite_vert:dm,sprite_frag:pm},Ae={common:{diffuse:{value:new Ke(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Xe},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Xe}},envmap:{envMap:{value:null},envMapRotation:{value:new Xe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Xe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Xe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Xe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Xe},normalScale:{value:new Ye(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Xe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Xe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Xe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Xe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ke(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ke(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0},uvTransform:{value:new Xe}},sprite:{diffuse:{value:new Ke(16777215)},opacity:{value:1},center:{value:new Ye(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Xe},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0}}},Xn={basic:{uniforms:Xt([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.fog]),vertexShader:Ze.meshbasic_vert,fragmentShader:Ze.meshbasic_frag},lambert:{uniforms:Xt([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,Ae.lights,{emissive:{value:new Ke(0)}}]),vertexShader:Ze.meshlambert_vert,fragmentShader:Ze.meshlambert_frag},phong:{uniforms:Xt([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,Ae.lights,{emissive:{value:new Ke(0)},specular:{value:new Ke(1118481)},shininess:{value:30}}]),vertexShader:Ze.meshphong_vert,fragmentShader:Ze.meshphong_frag},standard:{uniforms:Xt([Ae.common,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.roughnessmap,Ae.metalnessmap,Ae.fog,Ae.lights,{emissive:{value:new Ke(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ze.meshphysical_vert,fragmentShader:Ze.meshphysical_frag},toon:{uniforms:Xt([Ae.common,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.gradientmap,Ae.fog,Ae.lights,{emissive:{value:new Ke(0)}}]),vertexShader:Ze.meshtoon_vert,fragmentShader:Ze.meshtoon_frag},matcap:{uniforms:Xt([Ae.common,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,{matcap:{value:null}}]),vertexShader:Ze.meshmatcap_vert,fragmentShader:Ze.meshmatcap_frag},points:{uniforms:Xt([Ae.points,Ae.fog]),vertexShader:Ze.points_vert,fragmentShader:Ze.points_frag},dashed:{uniforms:Xt([Ae.common,Ae.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ze.linedashed_vert,fragmentShader:Ze.linedashed_frag},depth:{uniforms:Xt([Ae.common,Ae.displacementmap]),vertexShader:Ze.depth_vert,fragmentShader:Ze.depth_frag},normal:{uniforms:Xt([Ae.common,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,{opacity:{value:1}}]),vertexShader:Ze.meshnormal_vert,fragmentShader:Ze.meshnormal_frag},sprite:{uniforms:Xt([Ae.sprite,Ae.fog]),vertexShader:Ze.sprite_vert,fragmentShader:Ze.sprite_frag},background:{uniforms:{uvTransform:{value:new Xe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ze.background_vert,fragmentShader:Ze.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Xe}},vertexShader:Ze.backgroundCube_vert,fragmentShader:Ze.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ze.cube_vert,fragmentShader:Ze.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ze.equirect_vert,fragmentShader:Ze.equirect_frag},distanceRGBA:{uniforms:Xt([Ae.common,Ae.displacementmap,{referencePosition:{value:new V},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ze.distanceRGBA_vert,fragmentShader:Ze.distanceRGBA_frag},shadow:{uniforms:Xt([Ae.lights,Ae.fog,{color:{value:new Ke(0)},opacity:{value:1}}]),vertexShader:Ze.shadow_vert,fragmentShader:Ze.shadow_frag}};Xn.physical={uniforms:Xt([Xn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Xe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Xe},clearcoatNormalScale:{value:new Ye(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Xe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Xe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Xe},sheen:{value:0},sheenColor:{value:new Ke(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Xe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Xe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Xe},transmissionSamplerSize:{value:new Ye},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Xe},attenuationDistance:{value:0},attenuationColor:{value:new Ke(0)},specularColor:{value:new Ke(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Xe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Xe},anisotropyVector:{value:new Ye},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Xe}}]),vertexShader:Ze.meshphysical_vert,fragmentShader:Ze.meshphysical_frag};var Ia={r:0,b:0,g:0},ji=new Bn,mm=new pt;function gm(i,e,t,n,s,r,o){let a=new Ke(0),c=r===!0?0:1,l,f,h=null,u=0,p=null;function g(M){let y=M.isScene===!0?M.background:null;return y&&y.isTexture&&(y=(M.backgroundBlurriness>0?t:e).get(y)),y}function x(M){let y=!1,T=g(M);T===null?d(a,c):T&&T.isColor&&(d(T,1),y=!0);let E=i.xr.getEnvironmentBlendMode();E==="additive"?n.buffers.color.setClear(0,0,0,1,o):E==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||y)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(M,y){let T=g(y);T&&(T.isCubeTexture||T.mapping===Tr)?(f===void 0&&(f=new ut(new li(1,1,1),new xt({name:"BackgroundCubeMaterial",uniforms:Ki(Xn.backgroundCube.uniforms),vertexShader:Xn.backgroundCube.vertexShader,fragmentShader:Xn.backgroundCube.fragmentShader,side:$t,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),f.geometry.deleteAttribute("normal"),f.geometry.deleteAttribute("uv"),f.onBeforeRender=function(E,I,U){this.matrixWorld.copyPosition(U.matrixWorld)},Object.defineProperty(f.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(f)),ji.copy(y.backgroundRotation),ji.x*=-1,ji.y*=-1,ji.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(ji.y*=-1,ji.z*=-1),f.material.uniforms.envMap.value=T,f.material.uniforms.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,f.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,f.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,f.material.uniforms.backgroundRotation.value.setFromMatrix4(mm.makeRotationFromEuler(ji)),f.material.toneMapped=nt.getTransfer(T.colorSpace)!==ht,(h!==T||u!==T.version||p!==i.toneMapping)&&(f.material.needsUpdate=!0,h=T,u=T.version,p=i.toneMapping),f.layers.enableAll(),M.unshift(f,f.geometry,f.material,0,0,null)):T&&T.isTexture&&(l===void 0&&(l=new ut(new nn(2,2),new xt({name:"BackgroundMaterial",uniforms:Ki(Xn.background.uniforms),vertexShader:Xn.background.vertexShader,fragmentShader:Xn.background.fragmentShader,side:ii,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=T,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=nt.getTransfer(T.colorSpace)!==ht,T.matrixAutoUpdate===!0&&T.updateMatrix(),l.material.uniforms.uvTransform.value.copy(T.matrix),(h!==T||u!==T.version||p!==i.toneMapping)&&(l.material.needsUpdate=!0,h=T,u=T.version,p=i.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null))}function d(M,y){M.getRGB(Ia,Bl(i)),n.buffers.color.setClear(Ia.r,Ia.g,Ia.b,y,o)}function w(){f!==void 0&&(f.geometry.dispose(),f.material.dispose(),f=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(M,y=1){a.set(M),c=y,d(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(M){c=M,d(a,c)},render:x,addToRenderList:m,dispose:w}}function vm(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,o=!1;function a(v,A,L,k,W){let $=!1,Z=h(k,L,A);r!==Z&&(r=Z,l(r.object)),$=p(v,k,L,W),$&&g(v,k,L,W),W!==null&&e.update(W,i.ELEMENT_ARRAY_BUFFER),($||o)&&(o=!1,y(v,A,L,k),W!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(W).buffer))}function c(){return i.createVertexArray()}function l(v){return i.bindVertexArray(v)}function f(v){return i.deleteVertexArray(v)}function h(v,A,L){let k=L.wireframe===!0,W=n[v.id];W===void 0&&(W={},n[v.id]=W);let $=W[A.id];$===void 0&&($={},W[A.id]=$);let Z=$[k];return Z===void 0&&(Z=u(c()),$[k]=Z),Z}function u(v){let A=[],L=[],k=[];for(let W=0;W<t;W++)A[W]=0,L[W]=0,k[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:A,enabledAttributes:L,attributeDivisors:k,object:v,attributes:{},index:null}}function p(v,A,L,k){let W=r.attributes,$=A.attributes,Z=0,D=L.getAttributes();for(let P in D)if(D[P].location>=0){let H=W[P],J=$[P];if(J===void 0&&(P==="instanceMatrix"&&v.instanceMatrix&&(J=v.instanceMatrix),P==="instanceColor"&&v.instanceColor&&(J=v.instanceColor)),H===void 0||H.attribute!==J||J&&H.data!==J.data)return!0;Z++}return r.attributesNum!==Z||r.index!==k}function g(v,A,L,k){let W={},$=A.attributes,Z=0,D=L.getAttributes();for(let P in D)if(D[P].location>=0){let H=$[P];H===void 0&&(P==="instanceMatrix"&&v.instanceMatrix&&(H=v.instanceMatrix),P==="instanceColor"&&v.instanceColor&&(H=v.instanceColor));let J={};J.attribute=H,H&&H.data&&(J.data=H.data),W[P]=J,Z++}r.attributes=W,r.attributesNum=Z,r.index=k}function x(){let v=r.newAttributes;for(let A=0,L=v.length;A<L;A++)v[A]=0}function m(v){d(v,0)}function d(v,A){let L=r.newAttributes,k=r.enabledAttributes,W=r.attributeDivisors;L[v]=1,k[v]===0&&(i.enableVertexAttribArray(v),k[v]=1),W[v]!==A&&(i.vertexAttribDivisor(v,A),W[v]=A)}function w(){let v=r.newAttributes,A=r.enabledAttributes;for(let L=0,k=A.length;L<k;L++)A[L]!==v[L]&&(i.disableVertexAttribArray(L),A[L]=0)}function M(v,A,L,k,W,$,Z){Z===!0?i.vertexAttribIPointer(v,A,L,W,$):i.vertexAttribPointer(v,A,L,k,W,$)}function y(v,A,L,k){x();let W=k.attributes,$=L.getAttributes(),Z=A.defaultAttributeValues;for(let D in $){let P=$[D];if(P.location>=0){let B=W[D];if(B===void 0&&(D==="instanceMatrix"&&v.instanceMatrix&&(B=v.instanceMatrix),D==="instanceColor"&&v.instanceColor&&(B=v.instanceColor)),B!==void 0){let H=B.normalized,J=B.itemSize,ce=e.get(B);if(ce===void 0)continue;let ae=ce.buffer,K=ce.type,le=ce.bytesPerElement,F=K===i.INT||K===i.UNSIGNED_INT||B.gpuType===$o;if(B.isInterleavedBufferAttribute){let ee=B.data,de=ee.stride,pe=B.offset;if(ee.isInstancedInterleavedBuffer){for(let ye=0;ye<P.locationSize;ye++)d(P.location+ye,ee.meshPerAttribute);v.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=ee.meshPerAttribute*ee.count)}else for(let ye=0;ye<P.locationSize;ye++)m(P.location+ye);i.bindBuffer(i.ARRAY_BUFFER,ae);for(let ye=0;ye<P.locationSize;ye++)M(P.location+ye,J/P.locationSize,K,H,de*le,(pe+J/P.locationSize*ye)*le,F)}else{if(B.isInstancedBufferAttribute){for(let ee=0;ee<P.locationSize;ee++)d(P.location+ee,B.meshPerAttribute);v.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=B.meshPerAttribute*B.count)}else for(let ee=0;ee<P.locationSize;ee++)m(P.location+ee);i.bindBuffer(i.ARRAY_BUFFER,ae);for(let ee=0;ee<P.locationSize;ee++)M(P.location+ee,J/P.locationSize,K,H,J*le,J/P.locationSize*ee*le,F)}}else if(Z!==void 0){let H=Z[D];if(H!==void 0)switch(H.length){case 2:i.vertexAttrib2fv(P.location,H);break;case 3:i.vertexAttrib3fv(P.location,H);break;case 4:i.vertexAttrib4fv(P.location,H);break;default:i.vertexAttrib1fv(P.location,H)}}}}w()}function T(){U();for(let v in n){let A=n[v];for(let L in A){let k=A[L];for(let W in k)f(k[W].object),delete k[W];delete A[L]}delete n[v]}}function E(v){if(n[v.id]===void 0)return;let A=n[v.id];for(let L in A){let k=A[L];for(let W in k)f(k[W].object),delete k[W];delete A[L]}delete n[v.id]}function I(v){for(let A in n){let L=n[A];if(L[v.id]===void 0)continue;let k=L[v.id];for(let W in k)f(k[W].object),delete k[W];delete L[v.id]}}function U(){b(),o=!0,r!==s&&(r=s,l(r.object))}function b(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:U,resetDefaultState:b,dispose:T,releaseStatesOfGeometry:E,releaseStatesOfProgram:I,initAttributes:x,enableAttribute:m,disableUnusedAttributes:w}}function xm(i,e,t){let n;function s(l){n=l}function r(l,f){i.drawArrays(n,l,f),t.update(f,n,1)}function o(l,f,h){h!==0&&(i.drawArraysInstanced(n,l,f,h),t.update(f,n,h))}function a(l,f,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,f,0,h);let p=0;for(let g=0;g<h;g++)p+=f[g];t.update(p,n,1)}function c(l,f,h,u){if(h===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<l.length;g++)o(l[g],f[g],u[g]);else{p.multiDrawArraysInstancedWEBGL(n,l,0,f,0,u,0,h);let g=0;for(let x=0;x<h;x++)g+=f[x]*u[x];t.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function _m(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let I=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(I.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(I){return!(I!==bn&&n.convert(I)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(I){let U=I===Fs&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(I!==Gn&&n.convert(I)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&I!==Pn&&!U)}function c(I){if(I==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";I="mediump"}return I==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",f=c(l);f!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",f,"instead."),l=f);let h=t.logarithmicDepthBuffer===!0,u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),d=i.getParameter(i.MAX_VERTEX_ATTRIBS),w=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=g>0,E=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:h,reversedDepthBuffer:u,maxTextures:p,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:d,maxVertexUniforms:w,maxVaryings:M,maxFragmentUniforms:y,vertexTextures:T,maxSamples:E}}function ym(i){let e=this,t=null,n=0,s=!1,r=!1,o=new Nn,a=new Xe,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,u){let p=h.length!==0||u||n!==0||s;return s=u,n=h.length,p},this.beginShadows=function(){r=!0,f(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,u){t=f(h,u,0)},this.setState=function(h,u,p){let g=h.clippingPlanes,x=h.clipIntersection,m=h.clipShadows,d=i.get(h);if(!s||g===null||g.length===0||r&&!m)r?f(null):l();else{let w=r?0:n,M=w*4,y=d.clippingState||null;c.value=y,y=f(g,u,M,p);for(let T=0;T!==M;++T)y[T]=t[T];d.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=w}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function f(h,u,p,g){let x=h!==null?h.length:0,m=null;if(x!==0){if(m=c.value,g!==!0||m===null){let d=p+x*4,w=u.matrixWorldInverse;a.getNormalMatrix(w),(m===null||m.length<d)&&(m=new Float32Array(d));for(let M=0,y=p;M!==x;++M,y+=4)o.copy(h[M]).applyMatrix4(w,a),o.normal.toArray(m,y),m[y+3]=o.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}function Mm(i){let e=new WeakMap;function t(o,a){return a===qo?o.mapping=$i:a===Yo&&(o.mapping=Ji),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===qo||a===Yo)if(e.has(o)){let c=e.get(o).texture;return t(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new _o(c.height);return l.fromEquirectangularTexture(i,o),e.set(o,l),o.addEventListener("dispose",s),t(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var ks=4,Fh=[.125,.215,.35,.446,.526,.582],ts=20,Hl=new kn,Oh=new Ke,Gl=null,Wl=0,Xl=0,ql=!1,es=(1+Math.sqrt(5))/2,zs=1/es,Bh=[new V(-es,zs,0),new V(es,zs,0),new V(-zs,0,es),new V(zs,0,es),new V(0,es,-zs),new V(0,es,zs),new V(-1,1,-1),new V(1,1,-1),new V(-1,1,1),new V(1,1,1)],bm=new V,La=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=bm}=r;Gl=this._renderer.getRenderTarget(),Wl=this._renderer.getActiveCubeFace(),Xl=this._renderer.getActiveMipmapLevel(),ql=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,n,s,c,a),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Vh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=kh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Gl,Wl,Xl),this._renderer.xr.enabled=ql,e.scissorTest=!1,Pa(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===$i||e.mapping===Ji?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Gl=this._renderer.getRenderTarget(),Wl=this._renderer.getActiveCubeFace(),Xl=this._renderer.getActiveMipmapLevel(),ql=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:pn,minFilter:pn,generateMipmaps:!1,type:Fs,format:bn,colorSpace:Xi,depthBuffer:!1},s=zh(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=zh(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Sm(r)),this._blurMaterial=wm(r,e,t)}return s}_compileMaterial(e){let t=new ut(this._lodPlanes[0],e);this._renderer.compile(t,Hl)}_sceneToCubeUV(e,t,n,s,r){let c=new Ot(90,1,t,n),l=[1,-1,1,1,1,1],f=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,p=h.toneMapping;h.getClearColor(Oh),h.toneMapping=fi,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(s),h.clearDepth(),h.setRenderTarget(null));let x=new Zt({name:"PMREM.Background",side:$t,depthWrite:!1,depthTest:!1}),m=new ut(new li,x),d=!1,w=e.background;w?w.isColor&&(x.color.copy(w),e.background=null,d=!0):(x.color.copy(Oh),d=!0);for(let M=0;M<6;M++){let y=M%3;y===0?(c.up.set(0,l[M],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+f[M],r.y,r.z)):y===1?(c.up.set(0,0,l[M]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+f[M],r.z)):(c.up.set(0,l[M],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+f[M]));let T=this._cubeSize;Pa(s,y*T,M>2?T:0,T,T),h.setRenderTarget(s),d&&h.render(m,c),h.render(e,c)}m.geometry.dispose(),m.material.dispose(),h.toneMapping=p,h.autoClear=u,e.background=w}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===$i||e.mapping===Ji;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Vh()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=kh());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new ut(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let c=this._cubeSize;Pa(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(o,Hl)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Bh[(s-r-1)%Bh.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,s,"latitudinal",r),this._halfBlur(o,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let f=3,h=new ut(this._lodPlanes[s],l),u=l.uniforms,p=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*ts-1),x=r/g,m=isFinite(r)?1+Math.floor(f*x):ts;m>ts&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${ts}`);let d=[],w=0;for(let I=0;I<ts;++I){let U=I/x,b=Math.exp(-U*U/2);d.push(b),I===0?w+=b:I<m&&(w+=2*b)}for(let I=0;I<d.length;I++)d[I]=d[I]/w;u.envMap.value=e.texture,u.samples.value=m,u.weights.value=d,u.latitudinal.value=o==="latitudinal",a&&(u.poleAxis.value=a);let{_lodMax:M}=this;u.dTheta.value=g,u.mipInt.value=M-n;let y=this._sizeLods[s],T=3*y*(s>M-ks?s-M+ks:0),E=4*(this._cubeSize-y);Pa(t,T,E,3*y,2*y),c.setRenderTarget(t),c.render(h,Hl)}};function Sm(i){let e=[],t=[],n=[],s=i,r=i-ks+1+Fh.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let c=1/a;o>i-ks?c=Fh[o-i+ks-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),f=-l,h=1+l,u=[f,f,h,f,h,h,f,f,h,h,f,h],p=6,g=6,x=3,m=2,d=1,w=new Float32Array(x*g*p),M=new Float32Array(m*g*p),y=new Float32Array(d*g*p);for(let E=0;E<p;E++){let I=E%3*2/3-1,U=E>2?0:-1,b=[I,U,0,I+2/3,U,0,I+2/3,U+1,0,I,U,0,I+2/3,U+1,0,I,U+1,0];w.set(b,x*g*E),M.set(u,m*g*E);let v=[E,E,E,E,E,E];y.set(v,d*g*E)}let T=new Et;T.setAttribute("position",new rt(w,x)),T.setAttribute("uv",new rt(M,m)),T.setAttribute("faceIndex",new rt(y,d)),e.push(T),s>ks&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function zh(i,e,t){let n=new Pt(i,e,t);return n.texture.mapping=Tr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Pa(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function wm(i,e,t){let n=new Float32Array(ts),s=new V(0,1,0);return new xt({name:"SphericalGaussianBlur",defines:{n:ts,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:nc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:hi,depthTest:!1,depthWrite:!1})}function kh(){return new xt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:nc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:hi,depthTest:!1,depthWrite:!1})}function Vh(){return new xt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:nc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:hi,depthTest:!1,depthWrite:!1})}function nc(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function Tm(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===qo||c===Yo,f=c===$i||c===Ji;if(l||f){let h=e.get(a),u=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==u)return t===null&&(t=new La(i)),h=l?t.fromEquirectangular(a,h):t.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),h.texture;if(h!==void 0)return h.texture;{let p=a.image;return l&&p&&p.height>0||f&&p&&s(p)?(t===null&&(t=new La(i)),h=l?t.fromEquirectangular(a):t.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),a.addEventListener("dispose",r),h.texture):null}}}return a}function s(a){let c=0,l=6;for(let f=0;f<l;f++)a[f]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function Em(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Rs("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Am(i,e,t,n){let s={},r=new WeakMap;function o(h){let u=h.target;u.index!==null&&e.remove(u.index);for(let g in u.attributes)e.remove(u.attributes[g]);u.removeEventListener("dispose",o),delete s[u.id];let p=r.get(u);p&&(e.remove(p),r.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,t.memory.geometries--}function a(h,u){return s[u.id]===!0||(u.addEventListener("dispose",o),s[u.id]=!0,t.memory.geometries++),u}function c(h){let u=h.attributes;for(let p in u)e.update(u[p],i.ARRAY_BUFFER)}function l(h){let u=[],p=h.index,g=h.attributes.position,x=0;if(p!==null){let w=p.array;x=p.version;for(let M=0,y=w.length;M<y;M+=3){let T=w[M+0],E=w[M+1],I=w[M+2];u.push(T,E,E,I,I,T)}}else if(g!==void 0){let w=g.array;x=g.version;for(let M=0,y=w.length/3-1;M<y;M+=3){let T=M+0,E=M+1,I=M+2;u.push(T,E,E,I,I,T)}}else return;let m=new(Ol(u)?pr:dr)(u,1);m.version=x;let d=r.get(h);d&&e.remove(d),r.set(h,m)}function f(h){let u=r.get(h);if(u){let p=h.index;p!==null&&u.version<p.version&&l(h)}else l(h);return r.get(h)}return{get:a,update:c,getWireframeAttribute:f}}function Cm(i,e,t){let n;function s(u){n=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function c(u,p){i.drawElements(n,p,r,u*o),t.update(p,n,1)}function l(u,p,g){g!==0&&(i.drawElementsInstanced(n,p,r,u*o,g),t.update(p,n,g))}function f(u,p,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,u,0,g);let m=0;for(let d=0;d<g;d++)m+=p[d];t.update(m,n,1)}function h(u,p,g,x){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let d=0;d<u.length;d++)l(u[d]/o,p[d],x[d]);else{m.multiDrawElementsInstancedWEBGL(n,p,0,r,u,0,x,0,g);let d=0;for(let w=0;w<g;w++)d+=p[w]*x[w];t.update(d,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=f,this.renderMultiDrawInstances=h}function Rm(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Im(i,e,t){let n=new WeakMap,s=new bt;function r(o,a,c){let l=o.morphTargetInfluences,f=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=f!==void 0?f.length:0,u=n.get(a);if(u===void 0||u.count!==h){let b=function(){I.dispose(),n.delete(a),a.removeEventListener("dispose",b)};u!==void 0&&u.texture.dispose();let p=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],d=a.morphAttributes.normal||[],w=a.morphAttributes.color||[],M=0;p===!0&&(M=1),g===!0&&(M=2),x===!0&&(M=3);let y=a.attributes.position.count*M,T=1;y>e.maxTextureSize&&(T=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let E=new Float32Array(y*T*4*h),I=new ur(E,y,T,h);I.type=Pn,I.needsUpdate=!0;let U=M*4;for(let v=0;v<h;v++){let A=m[v],L=d[v],k=w[v],W=y*T*4*v;for(let $=0;$<A.count;$++){let Z=$*U;p===!0&&(s.fromBufferAttribute(A,$),E[W+Z+0]=s.x,E[W+Z+1]=s.y,E[W+Z+2]=s.z,E[W+Z+3]=0),g===!0&&(s.fromBufferAttribute(L,$),E[W+Z+4]=s.x,E[W+Z+5]=s.y,E[W+Z+6]=s.z,E[W+Z+7]=0),x===!0&&(s.fromBufferAttribute(k,$),E[W+Z+8]=s.x,E[W+Z+9]=s.y,E[W+Z+10]=s.z,E[W+Z+11]=k.itemSize===4?s.w:1)}}u={count:h,texture:I,size:new Ye(y,T)},n.set(a,u),a.addEventListener("dispose",b)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let p=0;for(let x=0;x<l.length;x++)p+=l[x];let g=a.morphTargetsRelative?1:1-p;c.getUniforms().setValue(i,"morphTargetBaseInfluence",g),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",u.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function Pm(i,e,t,n){let s=new WeakMap;function r(c){let l=n.render.frame,f=c.geometry,h=e.get(c,f);if(s.get(h)!==l&&(e.update(h),s.set(h,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let u=c.skeleton;s.get(u)!==l&&(u.update(),s.set(u,l))}return h}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:o}}var ou=new Gt,Hh=new qi(1,1),au=new ur,lu=new Ps,cu=new gr,Gh=[],Wh=[],Xh=new Float32Array(16),qh=new Float32Array(9),Yh=new Float32Array(4);function Hs(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Gh[s];if(r===void 0&&(r=new Float32Array(s),Gh[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function Dt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Lt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Na(i,e){let t=Wh[e];t===void 0&&(t=new Int32Array(e),Wh[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Dm(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Lm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Dt(t,e))return;i.uniform2fv(this.addr,e),Lt(t,e)}}function Um(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Dt(t,e))return;i.uniform3fv(this.addr,e),Lt(t,e)}}function Nm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Dt(t,e))return;i.uniform4fv(this.addr,e),Lt(t,e)}}function Fm(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Dt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Lt(t,e)}else{if(Dt(t,n))return;Yh.set(n),i.uniformMatrix2fv(this.addr,!1,Yh),Lt(t,n)}}function Om(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Dt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Lt(t,e)}else{if(Dt(t,n))return;qh.set(n),i.uniformMatrix3fv(this.addr,!1,qh),Lt(t,n)}}function Bm(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Dt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Lt(t,e)}else{if(Dt(t,n))return;Xh.set(n),i.uniformMatrix4fv(this.addr,!1,Xh),Lt(t,n)}}function zm(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function km(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Dt(t,e))return;i.uniform2iv(this.addr,e),Lt(t,e)}}function Vm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Dt(t,e))return;i.uniform3iv(this.addr,e),Lt(t,e)}}function Hm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Dt(t,e))return;i.uniform4iv(this.addr,e),Lt(t,e)}}function Gm(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Wm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Dt(t,e))return;i.uniform2uiv(this.addr,e),Lt(t,e)}}function Xm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Dt(t,e))return;i.uniform3uiv(this.addr,e),Lt(t,e)}}function qm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Dt(t,e))return;i.uniform4uiv(this.addr,e),Lt(t,e)}}function Ym(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Hh.compareFunction=Nl,r=Hh):r=ou,t.setTexture2D(e||r,s)}function Zm(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||lu,s)}function $m(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||cu,s)}function Jm(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||au,s)}function Km(i){switch(i){case 5126:return Dm;case 35664:return Lm;case 35665:return Um;case 35666:return Nm;case 35674:return Fm;case 35675:return Om;case 35676:return Bm;case 5124:case 35670:return zm;case 35667:case 35671:return km;case 35668:case 35672:return Vm;case 35669:case 35673:return Hm;case 5125:return Gm;case 36294:return Wm;case 36295:return Xm;case 36296:return qm;case 35678:case 36198:case 36298:case 36306:case 35682:return Ym;case 35679:case 36299:case 36307:return Zm;case 35680:case 36300:case 36308:case 36293:return $m;case 36289:case 36303:case 36311:case 36292:return Jm}}function jm(i,e){i.uniform1fv(this.addr,e)}function Qm(i,e){let t=Hs(e,this.size,2);i.uniform2fv(this.addr,t)}function e0(i,e){let t=Hs(e,this.size,3);i.uniform3fv(this.addr,t)}function t0(i,e){let t=Hs(e,this.size,4);i.uniform4fv(this.addr,t)}function n0(i,e){let t=Hs(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function i0(i,e){let t=Hs(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function s0(i,e){let t=Hs(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function r0(i,e){i.uniform1iv(this.addr,e)}function o0(i,e){i.uniform2iv(this.addr,e)}function a0(i,e){i.uniform3iv(this.addr,e)}function l0(i,e){i.uniform4iv(this.addr,e)}function c0(i,e){i.uniform1uiv(this.addr,e)}function h0(i,e){i.uniform2uiv(this.addr,e)}function u0(i,e){i.uniform3uiv(this.addr,e)}function f0(i,e){i.uniform4uiv(this.addr,e)}function d0(i,e,t){let n=this.cache,s=e.length,r=Na(t,s);Dt(n,r)||(i.uniform1iv(this.addr,r),Lt(n,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||ou,r[o])}function p0(i,e,t){let n=this.cache,s=e.length,r=Na(t,s);Dt(n,r)||(i.uniform1iv(this.addr,r),Lt(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||lu,r[o])}function m0(i,e,t){let n=this.cache,s=e.length,r=Na(t,s);Dt(n,r)||(i.uniform1iv(this.addr,r),Lt(n,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||cu,r[o])}function g0(i,e,t){let n=this.cache,s=e.length,r=Na(t,s);Dt(n,r)||(i.uniform1iv(this.addr,r),Lt(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||au,r[o])}function v0(i){switch(i){case 5126:return jm;case 35664:return Qm;case 35665:return e0;case 35666:return t0;case 35674:return n0;case 35675:return i0;case 35676:return s0;case 5124:case 35670:return r0;case 35667:case 35671:return o0;case 35668:case 35672:return a0;case 35669:case 35673:return l0;case 5125:return c0;case 36294:return h0;case 36295:return u0;case 36296:return f0;case 35678:case 36198:case 36298:case 36306:case 35682:return d0;case 35679:case 36299:case 36307:return p0;case 35680:case 36300:case 36308:case 36293:return m0;case 36289:case 36303:case 36311:case 36292:return g0}}var Zl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Km(t.type)}},$l=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=v0(t.type)}},Jl=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},Yl=/(\w+)(\])?(\[|\.)?/g;function Zh(i,e){i.seq.push(e),i.map[e.id]=e}function x0(i,e,t){let n=i.name,s=n.length;for(Yl.lastIndex=0;;){let r=Yl.exec(n),o=Yl.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){Zh(t,l===void 0?new Zl(a,i,e):new $l(a,i,e));break}else{let h=t.map[a];h===void 0&&(h=new Jl(a),Zh(t,h)),t=h}}}var Vs=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);x0(r,o,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function $h(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var _0=37297,y0=0;function M0(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var Jh=new Xe;function b0(i){nt._getMatrix(Jh,nt.workingColorSpace,i);let e=`mat3( ${Jh.elements.map(t=>t.toFixed(4))} )`;switch(nt.getTransfer(i)){case cr:return[e,"LinearTransferOETF"];case ht:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Kh(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+M0(i.getShaderSource(e),a)}else return r}function S0(i,e){let t=b0(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function w0(i,e){let t;switch(e){case fh:t="Linear";break;case dh:t="Reinhard";break;case ph:t="Cineon";break;case mh:t="ACESFilmic";break;case vh:t="AgX";break;case xh:t="Neutral";break;case gh:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Da=new V;function T0(){nt.getLuminanceCoefficients(Da);let i=Da.x.toFixed(4),e=Da.y.toFixed(4),t=Da.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function E0(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Lr).join(`
`)}function A0(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function C0(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function Lr(i){return i!==""}function jh(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Qh(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var R0=/^[ \t]*#include +<([\w\d./]+)>/gm;function Kl(i){return i.replace(R0,P0)}var I0=new Map;function P0(i,e){let t=Ze[e];if(t===void 0){let n=I0.get(e);if(n!==void 0)t=Ze[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Kl(t)}var D0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function eu(i){return i.replace(D0,L0)}function L0(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function tu(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function U0(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===wl?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Xc?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Vn&&(e="SHADOWMAP_TYPE_VSM"),e}function N0(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case $i:case Ji:e="ENVMAP_TYPE_CUBE";break;case Tr:e="ENVMAP_TYPE_CUBE_UV";break}return e}function F0(i){let e="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===Ji&&(e="ENVMAP_MODE_REFRACTION"),e}function O0(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Al:e="ENVMAP_BLENDING_MULTIPLY";break;case hh:e="ENVMAP_BLENDING_MIX";break;case uh:e="ENVMAP_BLENDING_ADD";break}return e}function B0(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function z0(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,c=U0(t),l=N0(t),f=F0(t),h=O0(t),u=B0(t),p=E0(t),g=A0(r),x=s.createProgram(),m,d,w=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Lr).join(`
`),m.length>0&&(m+=`
`),d=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Lr).join(`
`),d.length>0&&(d+=`
`)):(m=[tu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+f:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Lr).join(`
`),d=[tu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+f:"",t.envMap?"#define "+h:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==fi?"#define TONE_MAPPING":"",t.toneMapping!==fi?Ze.tonemapping_pars_fragment:"",t.toneMapping!==fi?w0("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ze.colorspace_pars_fragment,S0("linearToOutputTexel",t.outputColorSpace),T0(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Lr).join(`
`)),o=Kl(o),o=jh(o,t),o=Qh(o,t),a=Kl(a),a=jh(a,t),a=Qh(a,t),o=eu(o),a=eu(a),t.isRawShaderMaterial!==!0&&(w=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,d=["#define varying in",t.glslVersion===Fl?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Fl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let M=w+m+o,y=w+d+a,T=$h(s,s.VERTEX_SHADER,M),E=$h(s,s.FRAGMENT_SHADER,y);s.attachShader(x,T),s.attachShader(x,E),t.index0AttributeName!==void 0?s.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function I(A){if(i.debug.checkShaderErrors){let L=s.getProgramInfoLog(x)||"",k=s.getShaderInfoLog(T)||"",W=s.getShaderInfoLog(E)||"",$=L.trim(),Z=k.trim(),D=W.trim(),P=!0,B=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(P=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,T,E);else{let H=Kh(s,T,"vertex"),J=Kh(s,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+$+`
`+H+`
`+J)}else $!==""?console.warn("THREE.WebGLProgram: Program Info Log:",$):(Z===""||D==="")&&(B=!1);B&&(A.diagnostics={runnable:P,programLog:$,vertexShader:{log:Z,prefix:m},fragmentShader:{log:D,prefix:d}})}s.deleteShader(T),s.deleteShader(E),U=new Vs(s,x),b=C0(s,x)}let U;this.getUniforms=function(){return U===void 0&&I(this),U};let b;this.getAttributes=function(){return b===void 0&&I(this),b};let v=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return v===!1&&(v=s.getProgramParameter(x,_0)),v},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=y0++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=T,this.fragmentShader=E,this}var k0=0,jl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Ql(e),t.set(e,n)),n}},Ql=class{constructor(e){this.id=k0++,this.code=e,this.usedTimes=0}};function V0(i,e,t,n,s,r,o){let a=new fr,c=new jl,l=new Set,f=[],h=s.logarithmicDepthBuffer,u=s.vertexTextures,p=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(b){return l.add(b),b===0?"uv":`uv${b}`}function m(b,v,A,L,k){let W=L.fog,$=k.geometry,Z=b.isMeshStandardMaterial?L.environment:null,D=(b.isMeshStandardMaterial?t:e).get(b.envMap||Z),P=D&&D.mapping===Tr?D.image.height:null,B=g[b.type];b.precision!==null&&(p=s.getMaxPrecision(b.precision),p!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",p,"instead."));let H=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,J=H!==void 0?H.length:0,ce=0;$.morphAttributes.position!==void 0&&(ce=1),$.morphAttributes.normal!==void 0&&(ce=2),$.morphAttributes.color!==void 0&&(ce=3);let ae,K,le,F;if(B){let $e=Xn[B];ae=$e.vertexShader,K=$e.fragmentShader}else ae=b.vertexShader,K=b.fragmentShader,c.update(b),le=c.getVertexShaderID(b),F=c.getFragmentShaderID(b);let ee=i.getRenderTarget(),de=i.state.buffers.depth.getReversed(),pe=k.isInstancedMesh===!0,ye=k.isBatchedMesh===!0,Ie=!!b.map,Qe=!!b.matcap,C=!!D,Me=!!b.aoMap,Re=!!b.lightMap,me=!!b.bumpMap,xe=!!b.normalMap,Ge=!!b.displacementMap,Te=!!b.emissiveMap,Ne=!!b.metalnessMap,Je=!!b.roughnessMap,tt=b.anisotropy>0,R=b.clearcoat>0,_=b.dispersion>0,X=b.iridescence>0,re=b.sheen>0,he=b.transmission>0,ie=tt&&!!b.anisotropyMap,Pe=R&&!!b.clearcoatMap,ve=R&&!!b.clearcoatNormalMap,O=R&&!!b.clearcoatRoughnessMap,se=X&&!!b.iridescenceMap,q=X&&!!b.iridescenceThicknessMap,oe=re&&!!b.sheenColorMap,be=re&&!!b.sheenRoughnessMap,Se=!!b.specularMap,ge=!!b.specularColorMap,Be=!!b.specularIntensityMap,N=he&&!!b.transmissionMap,ue=he&&!!b.thicknessMap,Y=!!b.gradientMap,fe=!!b.alphaMap,te=b.alphaTest>0,ne=!!b.alphaHash,Ee=!!b.extensions,Fe=fi;b.toneMapped&&(ee===null||ee.isXRRenderTarget===!0)&&(Fe=i.toneMapping);let it={shaderID:B,shaderType:b.type,shaderName:b.name,vertexShader:ae,fragmentShader:K,defines:b.defines,customVertexShaderID:le,customFragmentShaderID:F,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:p,batching:ye,batchingColor:ye&&k._colorsTexture!==null,instancing:pe,instancingColor:pe&&k.instanceColor!==null,instancingMorph:pe&&k.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:ee===null?i.outputColorSpace:ee.isXRRenderTarget===!0?ee.texture.colorSpace:Xi,alphaToCoverage:!!b.alphaToCoverage,map:Ie,matcap:Qe,envMap:C,envMapMode:C&&D.mapping,envMapCubeUVHeight:P,aoMap:Me,lightMap:Re,bumpMap:me,normalMap:xe,displacementMap:u&&Ge,emissiveMap:Te,normalMapObjectSpace:xe&&b.normalMapType===Sh,normalMapTangentSpace:xe&&b.normalMapType===bh,metalnessMap:Ne,roughnessMap:Je,anisotropy:tt,anisotropyMap:ie,clearcoat:R,clearcoatMap:Pe,clearcoatNormalMap:ve,clearcoatRoughnessMap:O,dispersion:_,iridescence:X,iridescenceMap:se,iridescenceThicknessMap:q,sheen:re,sheenColorMap:oe,sheenRoughnessMap:be,specularMap:Se,specularColorMap:ge,specularIntensityMap:Be,transmission:he,transmissionMap:N,thicknessMap:ue,gradientMap:Y,opaque:b.transparent===!1&&b.blending===si&&b.alphaToCoverage===!1,alphaMap:fe,alphaTest:te,alphaHash:ne,combine:b.combine,mapUv:Ie&&x(b.map.channel),aoMapUv:Me&&x(b.aoMap.channel),lightMapUv:Re&&x(b.lightMap.channel),bumpMapUv:me&&x(b.bumpMap.channel),normalMapUv:xe&&x(b.normalMap.channel),displacementMapUv:Ge&&x(b.displacementMap.channel),emissiveMapUv:Te&&x(b.emissiveMap.channel),metalnessMapUv:Ne&&x(b.metalnessMap.channel),roughnessMapUv:Je&&x(b.roughnessMap.channel),anisotropyMapUv:ie&&x(b.anisotropyMap.channel),clearcoatMapUv:Pe&&x(b.clearcoatMap.channel),clearcoatNormalMapUv:ve&&x(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:O&&x(b.clearcoatRoughnessMap.channel),iridescenceMapUv:se&&x(b.iridescenceMap.channel),iridescenceThicknessMapUv:q&&x(b.iridescenceThicknessMap.channel),sheenColorMapUv:oe&&x(b.sheenColorMap.channel),sheenRoughnessMapUv:be&&x(b.sheenRoughnessMap.channel),specularMapUv:Se&&x(b.specularMap.channel),specularColorMapUv:ge&&x(b.specularColorMap.channel),specularIntensityMapUv:Be&&x(b.specularIntensityMap.channel),transmissionMapUv:N&&x(b.transmissionMap.channel),thicknessMapUv:ue&&x(b.thicknessMap.channel),alphaMapUv:fe&&x(b.alphaMap.channel),vertexTangents:!!$.attributes.tangent&&(xe||tt),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,pointsUvs:k.isPoints===!0&&!!$.attributes.uv&&(Ie||fe),fog:!!W,useFog:b.fog===!0,fogExp2:!!W&&W.isFogExp2,flatShading:b.flatShading===!0&&b.wireframe===!1,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:de,skinning:k.isSkinnedMesh===!0,morphTargets:$.morphAttributes.position!==void 0,morphNormals:$.morphAttributes.normal!==void 0,morphColors:$.morphAttributes.color!==void 0,morphTargetsCount:J,morphTextureStride:ce,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:b.dithering,shadowMapEnabled:i.shadowMap.enabled&&A.length>0,shadowMapType:i.shadowMap.type,toneMapping:Fe,decodeVideoTexture:Ie&&b.map.isVideoTexture===!0&&nt.getTransfer(b.map.colorSpace)===ht,decodeVideoTextureEmissive:Te&&b.emissiveMap.isVideoTexture===!0&&nt.getTransfer(b.emissiveMap.colorSpace)===ht,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===kt,flipSided:b.side===$t,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:Ee&&b.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ee&&b.extensions.multiDraw===!0||ye)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return it.vertexUv1s=l.has(1),it.vertexUv2s=l.has(2),it.vertexUv3s=l.has(3),l.clear(),it}function d(b){let v=[];if(b.shaderID?v.push(b.shaderID):(v.push(b.customVertexShaderID),v.push(b.customFragmentShaderID)),b.defines!==void 0)for(let A in b.defines)v.push(A),v.push(b.defines[A]);return b.isRawShaderMaterial===!1&&(w(v,b),M(v,b),v.push(i.outputColorSpace)),v.push(b.customProgramCacheKey),v.join()}function w(b,v){b.push(v.precision),b.push(v.outputColorSpace),b.push(v.envMapMode),b.push(v.envMapCubeUVHeight),b.push(v.mapUv),b.push(v.alphaMapUv),b.push(v.lightMapUv),b.push(v.aoMapUv),b.push(v.bumpMapUv),b.push(v.normalMapUv),b.push(v.displacementMapUv),b.push(v.emissiveMapUv),b.push(v.metalnessMapUv),b.push(v.roughnessMapUv),b.push(v.anisotropyMapUv),b.push(v.clearcoatMapUv),b.push(v.clearcoatNormalMapUv),b.push(v.clearcoatRoughnessMapUv),b.push(v.iridescenceMapUv),b.push(v.iridescenceThicknessMapUv),b.push(v.sheenColorMapUv),b.push(v.sheenRoughnessMapUv),b.push(v.specularMapUv),b.push(v.specularColorMapUv),b.push(v.specularIntensityMapUv),b.push(v.transmissionMapUv),b.push(v.thicknessMapUv),b.push(v.combine),b.push(v.fogExp2),b.push(v.sizeAttenuation),b.push(v.morphTargetsCount),b.push(v.morphAttributeCount),b.push(v.numDirLights),b.push(v.numPointLights),b.push(v.numSpotLights),b.push(v.numSpotLightMaps),b.push(v.numHemiLights),b.push(v.numRectAreaLights),b.push(v.numDirLightShadows),b.push(v.numPointLightShadows),b.push(v.numSpotLightShadows),b.push(v.numSpotLightShadowsWithMaps),b.push(v.numLightProbes),b.push(v.shadowMapType),b.push(v.toneMapping),b.push(v.numClippingPlanes),b.push(v.numClipIntersection),b.push(v.depthPacking)}function M(b,v){a.disableAll(),v.supportsVertexTextures&&a.enable(0),v.instancing&&a.enable(1),v.instancingColor&&a.enable(2),v.instancingMorph&&a.enable(3),v.matcap&&a.enable(4),v.envMap&&a.enable(5),v.normalMapObjectSpace&&a.enable(6),v.normalMapTangentSpace&&a.enable(7),v.clearcoat&&a.enable(8),v.iridescence&&a.enable(9),v.alphaTest&&a.enable(10),v.vertexColors&&a.enable(11),v.vertexAlphas&&a.enable(12),v.vertexUv1s&&a.enable(13),v.vertexUv2s&&a.enable(14),v.vertexUv3s&&a.enable(15),v.vertexTangents&&a.enable(16),v.anisotropy&&a.enable(17),v.alphaHash&&a.enable(18),v.batching&&a.enable(19),v.dispersion&&a.enable(20),v.batchingColor&&a.enable(21),v.gradientMap&&a.enable(22),b.push(a.mask),a.disableAll(),v.fog&&a.enable(0),v.useFog&&a.enable(1),v.flatShading&&a.enable(2),v.logarithmicDepthBuffer&&a.enable(3),v.reversedDepthBuffer&&a.enable(4),v.skinning&&a.enable(5),v.morphTargets&&a.enable(6),v.morphNormals&&a.enable(7),v.morphColors&&a.enable(8),v.premultipliedAlpha&&a.enable(9),v.shadowMapEnabled&&a.enable(10),v.doubleSided&&a.enable(11),v.flipSided&&a.enable(12),v.useDepthPacking&&a.enable(13),v.dithering&&a.enable(14),v.transmission&&a.enable(15),v.sheen&&a.enable(16),v.opaque&&a.enable(17),v.pointsUvs&&a.enable(18),v.decodeVideoTexture&&a.enable(19),v.decodeVideoTextureEmissive&&a.enable(20),v.alphaToCoverage&&a.enable(21),b.push(a.mask)}function y(b){let v=g[b.type],A;if(v){let L=Xn[v];A=Uh.clone(L.uniforms)}else A=b.uniforms;return A}function T(b,v){let A;for(let L=0,k=f.length;L<k;L++){let W=f[L];if(W.cacheKey===v){A=W,++A.usedTimes;break}}return A===void 0&&(A=new z0(i,v,b,r),f.push(A)),A}function E(b){if(--b.usedTimes===0){let v=f.indexOf(b);f[v]=f[f.length-1],f.pop(),b.destroy()}}function I(b){c.remove(b)}function U(){c.dispose()}return{getParameters:m,getProgramCacheKey:d,getUniforms:y,acquireProgram:T,releaseProgram:E,releaseShaderCache:I,programs:f,dispose:U}}function H0(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function G0(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function nu(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function iu(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(h,u,p,g,x,m){let d=i[e];return d===void 0?(d={id:h.id,object:h,geometry:u,material:p,groupOrder:g,renderOrder:h.renderOrder,z:x,group:m},i[e]=d):(d.id=h.id,d.object=h,d.geometry=u,d.material=p,d.groupOrder=g,d.renderOrder=h.renderOrder,d.z=x,d.group=m),e++,d}function a(h,u,p,g,x,m){let d=o(h,u,p,g,x,m);p.transmission>0?n.push(d):p.transparent===!0?s.push(d):t.push(d)}function c(h,u,p,g,x,m){let d=o(h,u,p,g,x,m);p.transmission>0?n.unshift(d):p.transparent===!0?s.unshift(d):t.unshift(d)}function l(h,u){t.length>1&&t.sort(h||G0),n.length>1&&n.sort(u||nu),s.length>1&&s.sort(u||nu)}function f(){for(let h=e,u=i.length;h<u;h++){let p=i[h];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:f,sort:l}}function W0(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new iu,i.set(n,[o])):s>=r.length?(o=new iu,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function X0(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new V,color:new Ke};break;case"SpotLight":t={position:new V,direction:new V,color:new Ke,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new V,color:new Ke,distance:0,decay:0};break;case"HemisphereLight":t={direction:new V,skyColor:new Ke,groundColor:new Ke};break;case"RectAreaLight":t={color:new Ke,position:new V,halfWidth:new V,halfHeight:new V};break}return i[e.id]=t,t}}}function q0(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ye};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ye};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ye,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var Y0=0;function Z0(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function $0(i){let e=new X0,t=q0(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new V);let s=new V,r=new pt,o=new pt;function a(l){let f=0,h=0,u=0;for(let b=0;b<9;b++)n.probe[b].set(0,0,0);let p=0,g=0,x=0,m=0,d=0,w=0,M=0,y=0,T=0,E=0,I=0;l.sort(Z0);for(let b=0,v=l.length;b<v;b++){let A=l[b],L=A.color,k=A.intensity,W=A.distance,$=A.shadow&&A.shadow.map?A.shadow.map.texture:null;if(A.isAmbientLight)f+=L.r*k,h+=L.g*k,u+=L.b*k;else if(A.isLightProbe){for(let Z=0;Z<9;Z++)n.probe[Z].addScaledVector(A.sh.coefficients[Z],k);I++}else if(A.isDirectionalLight){let Z=e.get(A);if(Z.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){let D=A.shadow,P=t.get(A);P.shadowIntensity=D.intensity,P.shadowBias=D.bias,P.shadowNormalBias=D.normalBias,P.shadowRadius=D.radius,P.shadowMapSize=D.mapSize,n.directionalShadow[p]=P,n.directionalShadowMap[p]=$,n.directionalShadowMatrix[p]=A.shadow.matrix,w++}n.directional[p]=Z,p++}else if(A.isSpotLight){let Z=e.get(A);Z.position.setFromMatrixPosition(A.matrixWorld),Z.color.copy(L).multiplyScalar(k),Z.distance=W,Z.coneCos=Math.cos(A.angle),Z.penumbraCos=Math.cos(A.angle*(1-A.penumbra)),Z.decay=A.decay,n.spot[x]=Z;let D=A.shadow;if(A.map&&(n.spotLightMap[T]=A.map,T++,D.updateMatrices(A),A.castShadow&&E++),n.spotLightMatrix[x]=D.matrix,A.castShadow){let P=t.get(A);P.shadowIntensity=D.intensity,P.shadowBias=D.bias,P.shadowNormalBias=D.normalBias,P.shadowRadius=D.radius,P.shadowMapSize=D.mapSize,n.spotShadow[x]=P,n.spotShadowMap[x]=$,y++}x++}else if(A.isRectAreaLight){let Z=e.get(A);Z.color.copy(L).multiplyScalar(k),Z.halfWidth.set(A.width*.5,0,0),Z.halfHeight.set(0,A.height*.5,0),n.rectArea[m]=Z,m++}else if(A.isPointLight){let Z=e.get(A);if(Z.color.copy(A.color).multiplyScalar(A.intensity),Z.distance=A.distance,Z.decay=A.decay,A.castShadow){let D=A.shadow,P=t.get(A);P.shadowIntensity=D.intensity,P.shadowBias=D.bias,P.shadowNormalBias=D.normalBias,P.shadowRadius=D.radius,P.shadowMapSize=D.mapSize,P.shadowCameraNear=D.camera.near,P.shadowCameraFar=D.camera.far,n.pointShadow[g]=P,n.pointShadowMap[g]=$,n.pointShadowMatrix[g]=A.shadow.matrix,M++}n.point[g]=Z,g++}else if(A.isHemisphereLight){let Z=e.get(A);Z.skyColor.copy(A.color).multiplyScalar(k),Z.groundColor.copy(A.groundColor).multiplyScalar(k),n.hemi[d]=Z,d++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ae.LTC_FLOAT_1,n.rectAreaLTC2=Ae.LTC_FLOAT_2):(n.rectAreaLTC1=Ae.LTC_HALF_1,n.rectAreaLTC2=Ae.LTC_HALF_2)),n.ambient[0]=f,n.ambient[1]=h,n.ambient[2]=u;let U=n.hash;(U.directionalLength!==p||U.pointLength!==g||U.spotLength!==x||U.rectAreaLength!==m||U.hemiLength!==d||U.numDirectionalShadows!==w||U.numPointShadows!==M||U.numSpotShadows!==y||U.numSpotMaps!==T||U.numLightProbes!==I)&&(n.directional.length=p,n.spot.length=x,n.rectArea.length=m,n.point.length=g,n.hemi.length=d,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.pointShadow.length=M,n.pointShadowMap.length=M,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=w,n.pointShadowMatrix.length=M,n.spotLightMatrix.length=y+T-E,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=E,n.numLightProbes=I,U.directionalLength=p,U.pointLength=g,U.spotLength=x,U.rectAreaLength=m,U.hemiLength=d,U.numDirectionalShadows=w,U.numPointShadows=M,U.numSpotShadows=y,U.numSpotMaps=T,U.numLightProbes=I,n.version=Y0++)}function c(l,f){let h=0,u=0,p=0,g=0,x=0,m=f.matrixWorldInverse;for(let d=0,w=l.length;d<w;d++){let M=l[d];if(M.isDirectionalLight){let y=n.directional[h];y.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),h++}else if(M.isSpotLight){let y=n.spot[p];y.position.setFromMatrixPosition(M.matrixWorld),y.position.applyMatrix4(m),y.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),p++}else if(M.isRectAreaLight){let y=n.rectArea[g];y.position.setFromMatrixPosition(M.matrixWorld),y.position.applyMatrix4(m),o.identity(),r.copy(M.matrixWorld),r.premultiply(m),o.extractRotation(r),y.halfWidth.set(M.width*.5,0,0),y.halfHeight.set(0,M.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),g++}else if(M.isPointLight){let y=n.point[u];y.position.setFromMatrixPosition(M.matrixWorld),y.position.applyMatrix4(m),u++}else if(M.isHemisphereLight){let y=n.hemi[x];y.direction.setFromMatrixPosition(M.matrixWorld),y.direction.transformDirection(m),x++}}}return{setup:a,setupView:c,state:n}}function su(i){let e=new $0(i),t=[],n=[];function s(f){l.camera=f,t.length=0,n.length=0}function r(f){t.push(f)}function o(f){n.push(f)}function a(){e.setup(t)}function c(f){e.setupView(t,f)}let l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function J0(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new su(i),e.set(s,[a])):r>=o.length?(a=new su(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var K0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,j0=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function Q0(i,e,t){let n=new vr,s=new Ye,r=new Ye,o=new bt,a=new Ao({depthPacking:Mh}),c=new Co,l={},f=t.maxTextureSize,h={[ii]:$t,[$t]:ii,[kt]:kt},u=new xt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ye},radius:{value:4}},vertexShader:K0,fragmentShader:j0}),p=u.clone();p.defines.HORIZONTAL_PASS=1;let g=new Et;g.setAttribute("position",new rt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new ut(g,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=wl;let d=this.type;this.render=function(E,I,U){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;let b=i.getRenderTarget(),v=i.getActiveCubeFace(),A=i.getActiveMipmapLevel(),L=i.state;L.setBlending(hi),L.buffers.depth.getReversed()===!0?L.buffers.color.setClear(0,0,0,0):L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);let k=d!==Vn&&this.type===Vn,W=d===Vn&&this.type!==Vn;for(let $=0,Z=E.length;$<Z;$++){let D=E[$],P=D.shadow;if(P===void 0){console.warn("THREE.WebGLShadowMap:",D,"has no shadow.");continue}if(P.autoUpdate===!1&&P.needsUpdate===!1)continue;s.copy(P.mapSize);let B=P.getFrameExtents();if(s.multiply(B),r.copy(P.mapSize),(s.x>f||s.y>f)&&(s.x>f&&(r.x=Math.floor(f/B.x),s.x=r.x*B.x,P.mapSize.x=r.x),s.y>f&&(r.y=Math.floor(f/B.y),s.y=r.y*B.y,P.mapSize.y=r.y)),P.map===null||k===!0||W===!0){let J=this.type!==Vn?{minFilter:tn,magFilter:tn}:{};P.map!==null&&P.map.dispose(),P.map=new Pt(s.x,s.y,J),P.map.texture.name=D.name+".shadowMap",P.camera.updateProjectionMatrix()}i.setRenderTarget(P.map),i.clear();let H=P.getViewportCount();for(let J=0;J<H;J++){let ce=P.getViewport(J);o.set(r.x*ce.x,r.y*ce.y,r.x*ce.z,r.y*ce.w),L.viewport(o),P.updateMatrices(D,J),n=P.getFrustum(),y(I,U,P.camera,D,this.type)}P.isPointLightShadow!==!0&&this.type===Vn&&w(P,U),P.needsUpdate=!1}d=this.type,m.needsUpdate=!1,i.setRenderTarget(b,v,A)};function w(E,I){let U=e.update(x);u.defines.VSM_SAMPLES!==E.blurSamples&&(u.defines.VSM_SAMPLES=E.blurSamples,p.defines.VSM_SAMPLES=E.blurSamples,u.needsUpdate=!0,p.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new Pt(s.x,s.y)),u.uniforms.shadow_pass.value=E.map.texture,u.uniforms.resolution.value=E.mapSize,u.uniforms.radius.value=E.radius,i.setRenderTarget(E.mapPass),i.clear(),i.renderBufferDirect(I,null,U,u,x,null),p.uniforms.shadow_pass.value=E.mapPass.texture,p.uniforms.resolution.value=E.mapSize,p.uniforms.radius.value=E.radius,i.setRenderTarget(E.map),i.clear(),i.renderBufferDirect(I,null,U,p,x,null)}function M(E,I,U,b){let v=null,A=U.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(A!==void 0)v=A;else if(v=U.isPointLight===!0?c:a,i.localClippingEnabled&&I.clipShadows===!0&&Array.isArray(I.clippingPlanes)&&I.clippingPlanes.length!==0||I.displacementMap&&I.displacementScale!==0||I.alphaMap&&I.alphaTest>0||I.map&&I.alphaTest>0||I.alphaToCoverage===!0){let L=v.uuid,k=I.uuid,W=l[L];W===void 0&&(W={},l[L]=W);let $=W[k];$===void 0&&($=v.clone(),W[k]=$,I.addEventListener("dispose",T)),v=$}if(v.visible=I.visible,v.wireframe=I.wireframe,b===Vn?v.side=I.shadowSide!==null?I.shadowSide:I.side:v.side=I.shadowSide!==null?I.shadowSide:h[I.side],v.alphaMap=I.alphaMap,v.alphaTest=I.alphaToCoverage===!0?.5:I.alphaTest,v.map=I.map,v.clipShadows=I.clipShadows,v.clippingPlanes=I.clippingPlanes,v.clipIntersection=I.clipIntersection,v.displacementMap=I.displacementMap,v.displacementScale=I.displacementScale,v.displacementBias=I.displacementBias,v.wireframeLinewidth=I.wireframeLinewidth,v.linewidth=I.linewidth,U.isPointLight===!0&&v.isMeshDistanceMaterial===!0){let L=i.properties.get(v);L.light=U}return v}function y(E,I,U,b,v){if(E.visible===!1)return;if(E.layers.test(I.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&v===Vn)&&(!E.frustumCulled||n.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(U.matrixWorldInverse,E.matrixWorld);let k=e.update(E),W=E.material;if(Array.isArray(W)){let $=k.groups;for(let Z=0,D=$.length;Z<D;Z++){let P=$[Z],B=W[P.materialIndex];if(B&&B.visible){let H=M(E,B,b,v);E.onBeforeShadow(i,E,I,U,k,H,P),i.renderBufferDirect(U,null,k,H,E,P),E.onAfterShadow(i,E,I,U,k,H,P)}}}else if(W.visible){let $=M(E,W,b,v);E.onBeforeShadow(i,E,I,U,k,$,null),i.renderBufferDirect(U,null,k,$,E,null),E.onAfterShadow(i,E,I,U,k,$,null)}}let L=E.children;for(let k=0,W=L.length;k<W;k++)y(L[k],I,U,b,v)}function T(E){E.target.removeEventListener("dispose",T);for(let U in l){let b=l[U],v=E.target.uuid;v in b&&(b[v].dispose(),delete b[v])}}}var eg={[zo]:ko,[Vo]:Wo,[Ho]:Xo,[Wi]:Go,[ko]:zo,[Wo]:Vo,[Xo]:Ho,[Go]:Wi};function tg(i,e){function t(){let N=!1,ue=new bt,Y=null,fe=new bt(0,0,0,0);return{setMask:function(te){Y!==te&&!N&&(i.colorMask(te,te,te,te),Y=te)},setLocked:function(te){N=te},setClear:function(te,ne,Ee,Fe,it){it===!0&&(te*=Fe,ne*=Fe,Ee*=Fe),ue.set(te,ne,Ee,Fe),fe.equals(ue)===!1&&(i.clearColor(te,ne,Ee,Fe),fe.copy(ue))},reset:function(){N=!1,Y=null,fe.set(-1,0,0,0)}}}function n(){let N=!1,ue=!1,Y=null,fe=null,te=null;return{setReversed:function(ne){if(ue!==ne){let Ee=e.get("EXT_clip_control");ne?Ee.clipControlEXT(Ee.LOWER_LEFT_EXT,Ee.ZERO_TO_ONE_EXT):Ee.clipControlEXT(Ee.LOWER_LEFT_EXT,Ee.NEGATIVE_ONE_TO_ONE_EXT),ue=ne;let Fe=te;te=null,this.setClear(Fe)}},getReversed:function(){return ue},setTest:function(ne){ne?ee(i.DEPTH_TEST):de(i.DEPTH_TEST)},setMask:function(ne){Y!==ne&&!N&&(i.depthMask(ne),Y=ne)},setFunc:function(ne){if(ue&&(ne=eg[ne]),fe!==ne){switch(ne){case zo:i.depthFunc(i.NEVER);break;case ko:i.depthFunc(i.ALWAYS);break;case Vo:i.depthFunc(i.LESS);break;case Wi:i.depthFunc(i.LEQUAL);break;case Ho:i.depthFunc(i.EQUAL);break;case Go:i.depthFunc(i.GEQUAL);break;case Wo:i.depthFunc(i.GREATER);break;case Xo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}fe=ne}},setLocked:function(ne){N=ne},setClear:function(ne){te!==ne&&(ue&&(ne=1-ne),i.clearDepth(ne),te=ne)},reset:function(){N=!1,Y=null,fe=null,te=null,ue=!1}}}function s(){let N=!1,ue=null,Y=null,fe=null,te=null,ne=null,Ee=null,Fe=null,it=null;return{setTest:function($e){N||($e?ee(i.STENCIL_TEST):de(i.STENCIL_TEST))},setMask:function($e){ue!==$e&&!N&&(i.stencilMask($e),ue=$e)},setFunc:function($e,zt,Ut){(Y!==$e||fe!==zt||te!==Ut)&&(i.stencilFunc($e,zt,Ut),Y=$e,fe=zt,te=Ut)},setOp:function($e,zt,Ut){(ne!==$e||Ee!==zt||Fe!==Ut)&&(i.stencilOp($e,zt,Ut),ne=$e,Ee=zt,Fe=Ut)},setLocked:function($e){N=$e},setClear:function($e){it!==$e&&(i.clearStencil($e),it=$e)},reset:function(){N=!1,ue=null,Y=null,fe=null,te=null,ne=null,Ee=null,Fe=null,it=null}}}let r=new t,o=new n,a=new s,c=new WeakMap,l=new WeakMap,f={},h={},u=new WeakMap,p=[],g=null,x=!1,m=null,d=null,w=null,M=null,y=null,T=null,E=null,I=new Ke(0,0,0),U=0,b=!1,v=null,A=null,L=null,k=null,W=null,$=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Z=!1,D=0,P=i.getParameter(i.VERSION);P.indexOf("WebGL")!==-1?(D=parseFloat(/^WebGL (\d)/.exec(P)[1]),Z=D>=1):P.indexOf("OpenGL ES")!==-1&&(D=parseFloat(/^OpenGL ES (\d)/.exec(P)[1]),Z=D>=2);let B=null,H={},J=i.getParameter(i.SCISSOR_BOX),ce=i.getParameter(i.VIEWPORT),ae=new bt().fromArray(J),K=new bt().fromArray(ce);function le(N,ue,Y,fe){let te=new Uint8Array(4),ne=i.createTexture();i.bindTexture(N,ne),i.texParameteri(N,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(N,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ee=0;Ee<Y;Ee++)N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY?i.texImage3D(ue,0,i.RGBA,1,1,fe,0,i.RGBA,i.UNSIGNED_BYTE,te):i.texImage2D(ue+Ee,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,te);return ne}let F={};F[i.TEXTURE_2D]=le(i.TEXTURE_2D,i.TEXTURE_2D,1),F[i.TEXTURE_CUBE_MAP]=le(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),F[i.TEXTURE_2D_ARRAY]=le(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),F[i.TEXTURE_3D]=le(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ee(i.DEPTH_TEST),o.setFunc(Wi),me(!1),xe(Sl),ee(i.CULL_FACE),Me(hi);function ee(N){f[N]!==!0&&(i.enable(N),f[N]=!0)}function de(N){f[N]!==!1&&(i.disable(N),f[N]=!1)}function pe(N,ue){return h[N]!==ue?(i.bindFramebuffer(N,ue),h[N]=ue,N===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=ue),N===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=ue),!0):!1}function ye(N,ue){let Y=p,fe=!1;if(N){Y=u.get(ue),Y===void 0&&(Y=[],u.set(ue,Y));let te=N.textures;if(Y.length!==te.length||Y[0]!==i.COLOR_ATTACHMENT0){for(let ne=0,Ee=te.length;ne<Ee;ne++)Y[ne]=i.COLOR_ATTACHMENT0+ne;Y.length=te.length,fe=!0}}else Y[0]!==i.BACK&&(Y[0]=i.BACK,fe=!0);fe&&i.drawBuffers(Y)}function Ie(N){return g!==N?(i.useProgram(N),g=N,!0):!1}let Qe={[Ri]:i.FUNC_ADD,[Yc]:i.FUNC_SUBTRACT,[Zc]:i.FUNC_REVERSE_SUBTRACT};Qe[$c]=i.MIN,Qe[Jc]=i.MAX;let C={[Kc]:i.ZERO,[jc]:i.ONE,[Qc]:i.SRC_COLOR,[ho]:i.SRC_ALPHA,[rh]:i.SRC_ALPHA_SATURATE,[ih]:i.DST_COLOR,[th]:i.DST_ALPHA,[eh]:i.ONE_MINUS_SRC_COLOR,[uo]:i.ONE_MINUS_SRC_ALPHA,[sh]:i.ONE_MINUS_DST_COLOR,[nh]:i.ONE_MINUS_DST_ALPHA,[oh]:i.CONSTANT_COLOR,[ah]:i.ONE_MINUS_CONSTANT_COLOR,[lh]:i.CONSTANT_ALPHA,[ch]:i.ONE_MINUS_CONSTANT_ALPHA};function Me(N,ue,Y,fe,te,ne,Ee,Fe,it,$e){if(N===hi){x===!0&&(de(i.BLEND),x=!1);return}if(x===!1&&(ee(i.BLEND),x=!0),N!==qc){if(N!==m||$e!==b){if((d!==Ri||y!==Ri)&&(i.blendEquation(i.FUNC_ADD),d=Ri,y=Ri),$e)switch(N){case si:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ui:i.blendFunc(i.ONE,i.ONE);break;case Tl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case El:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}else switch(N){case si:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ui:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Tl:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case El:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}w=null,M=null,T=null,E=null,I.set(0,0,0),U=0,m=N,b=$e}return}te=te||ue,ne=ne||Y,Ee=Ee||fe,(ue!==d||te!==y)&&(i.blendEquationSeparate(Qe[ue],Qe[te]),d=ue,y=te),(Y!==w||fe!==M||ne!==T||Ee!==E)&&(i.blendFuncSeparate(C[Y],C[fe],C[ne],C[Ee]),w=Y,M=fe,T=ne,E=Ee),(Fe.equals(I)===!1||it!==U)&&(i.blendColor(Fe.r,Fe.g,Fe.b,it),I.copy(Fe),U=it),m=N,b=!1}function Re(N,ue){N.side===kt?de(i.CULL_FACE):ee(i.CULL_FACE);let Y=N.side===$t;ue&&(Y=!Y),me(Y),N.blending===si&&N.transparent===!1?Me(hi):Me(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),o.setFunc(N.depthFunc),o.setTest(N.depthTest),o.setMask(N.depthWrite),r.setMask(N.colorWrite);let fe=N.stencilWrite;a.setTest(fe),fe&&(a.setMask(N.stencilWriteMask),a.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),a.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),Te(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?ee(i.SAMPLE_ALPHA_TO_COVERAGE):de(i.SAMPLE_ALPHA_TO_COVERAGE)}function me(N){v!==N&&(N?i.frontFace(i.CW):i.frontFace(i.CCW),v=N)}function xe(N){N!==Gc?(ee(i.CULL_FACE),N!==A&&(N===Sl?i.cullFace(i.BACK):N===Wc?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):de(i.CULL_FACE),A=N}function Ge(N){N!==L&&(Z&&i.lineWidth(N),L=N)}function Te(N,ue,Y){N?(ee(i.POLYGON_OFFSET_FILL),(k!==ue||W!==Y)&&(i.polygonOffset(ue,Y),k=ue,W=Y)):de(i.POLYGON_OFFSET_FILL)}function Ne(N){N?ee(i.SCISSOR_TEST):de(i.SCISSOR_TEST)}function Je(N){N===void 0&&(N=i.TEXTURE0+$-1),B!==N&&(i.activeTexture(N),B=N)}function tt(N,ue,Y){Y===void 0&&(B===null?Y=i.TEXTURE0+$-1:Y=B);let fe=H[Y];fe===void 0&&(fe={type:void 0,texture:void 0},H[Y]=fe),(fe.type!==N||fe.texture!==ue)&&(B!==Y&&(i.activeTexture(Y),B=Y),i.bindTexture(N,ue||F[N]),fe.type=N,fe.texture=ue)}function R(){let N=H[B];N!==void 0&&N.type!==void 0&&(i.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function _(){try{i.compressedTexImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function X(){try{i.compressedTexImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function re(){try{i.texSubImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function he(){try{i.texSubImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ie(){try{i.compressedTexSubImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Pe(){try{i.compressedTexSubImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ve(){try{i.texStorage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function O(){try{i.texStorage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function se(){try{i.texImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function q(){try{i.texImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function oe(N){ae.equals(N)===!1&&(i.scissor(N.x,N.y,N.z,N.w),ae.copy(N))}function be(N){K.equals(N)===!1&&(i.viewport(N.x,N.y,N.z,N.w),K.copy(N))}function Se(N,ue){let Y=l.get(ue);Y===void 0&&(Y=new WeakMap,l.set(ue,Y));let fe=Y.get(N);fe===void 0&&(fe=i.getUniformBlockIndex(ue,N.name),Y.set(N,fe))}function ge(N,ue){let fe=l.get(ue).get(N);c.get(ue)!==fe&&(i.uniformBlockBinding(ue,fe,N.__bindingPointIndex),c.set(ue,fe))}function Be(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),f={},B=null,H={},h={},u=new WeakMap,p=[],g=null,x=!1,m=null,d=null,w=null,M=null,y=null,T=null,E=null,I=new Ke(0,0,0),U=0,b=!1,v=null,A=null,L=null,k=null,W=null,ae.set(0,0,i.canvas.width,i.canvas.height),K.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ee,disable:de,bindFramebuffer:pe,drawBuffers:ye,useProgram:Ie,setBlending:Me,setMaterial:Re,setFlipSided:me,setCullFace:xe,setLineWidth:Ge,setPolygonOffset:Te,setScissorTest:Ne,activeTexture:Je,bindTexture:tt,unbindTexture:R,compressedTexImage2D:_,compressedTexImage3D:X,texImage2D:se,texImage3D:q,updateUBOMapping:Se,uniformBlockBinding:ge,texStorage2D:ve,texStorage3D:O,texSubImage2D:re,texSubImage3D:he,compressedTexSubImage2D:ie,compressedTexSubImage3D:Pe,scissor:oe,viewport:be,reset:Be}}function ng(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Ye,f=new WeakMap,h,u=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(R,_){return p?new OffscreenCanvas(R,_):Cs("canvas")}function x(R,_,X){let re=1,he=tt(R);if((he.width>X||he.height>X)&&(re=X/Math.max(he.width,he.height)),re<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let ie=Math.floor(re*he.width),Pe=Math.floor(re*he.height);h===void 0&&(h=g(ie,Pe));let ve=_?g(ie,Pe):h;return ve.width=ie,ve.height=Pe,ve.getContext("2d").drawImage(R,0,0,ie,Pe),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+he.width+"x"+he.height+") to ("+ie+"x"+Pe+")."),ve}else return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+he.width+"x"+he.height+")."),R;return R}function m(R){return R.generateMipmaps}function d(R){i.generateMipmap(R)}function w(R){return R.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?i.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(R,_,X,re,he=!1){if(R!==null){if(i[R]!==void 0)return i[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let ie=_;if(_===i.RED&&(X===i.FLOAT&&(ie=i.R32F),X===i.HALF_FLOAT&&(ie=i.R16F),X===i.UNSIGNED_BYTE&&(ie=i.R8)),_===i.RED_INTEGER&&(X===i.UNSIGNED_BYTE&&(ie=i.R8UI),X===i.UNSIGNED_SHORT&&(ie=i.R16UI),X===i.UNSIGNED_INT&&(ie=i.R32UI),X===i.BYTE&&(ie=i.R8I),X===i.SHORT&&(ie=i.R16I),X===i.INT&&(ie=i.R32I)),_===i.RG&&(X===i.FLOAT&&(ie=i.RG32F),X===i.HALF_FLOAT&&(ie=i.RG16F),X===i.UNSIGNED_BYTE&&(ie=i.RG8)),_===i.RG_INTEGER&&(X===i.UNSIGNED_BYTE&&(ie=i.RG8UI),X===i.UNSIGNED_SHORT&&(ie=i.RG16UI),X===i.UNSIGNED_INT&&(ie=i.RG32UI),X===i.BYTE&&(ie=i.RG8I),X===i.SHORT&&(ie=i.RG16I),X===i.INT&&(ie=i.RG32I)),_===i.RGB_INTEGER&&(X===i.UNSIGNED_BYTE&&(ie=i.RGB8UI),X===i.UNSIGNED_SHORT&&(ie=i.RGB16UI),X===i.UNSIGNED_INT&&(ie=i.RGB32UI),X===i.BYTE&&(ie=i.RGB8I),X===i.SHORT&&(ie=i.RGB16I),X===i.INT&&(ie=i.RGB32I)),_===i.RGBA_INTEGER&&(X===i.UNSIGNED_BYTE&&(ie=i.RGBA8UI),X===i.UNSIGNED_SHORT&&(ie=i.RGBA16UI),X===i.UNSIGNED_INT&&(ie=i.RGBA32UI),X===i.BYTE&&(ie=i.RGBA8I),X===i.SHORT&&(ie=i.RGBA16I),X===i.INT&&(ie=i.RGBA32I)),_===i.RGB&&(X===i.UNSIGNED_INT_5_9_9_9_REV&&(ie=i.RGB9_E5),X===i.UNSIGNED_INT_10F_11F_11F_REV&&(ie=i.R11F_G11F_B10F)),_===i.RGBA){let Pe=he?cr:nt.getTransfer(re);X===i.FLOAT&&(ie=i.RGBA32F),X===i.HALF_FLOAT&&(ie=i.RGBA16F),X===i.UNSIGNED_BYTE&&(ie=Pe===ht?i.SRGB8_ALPHA8:i.RGBA8),X===i.UNSIGNED_SHORT_4_4_4_4&&(ie=i.RGBA4),X===i.UNSIGNED_SHORT_5_5_5_1&&(ie=i.RGB5_A1)}return(ie===i.R16F||ie===i.R32F||ie===i.RG16F||ie===i.RG32F||ie===i.RGBA16F||ie===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ie}function y(R,_){let X;return R?_===null||_===Wn||_===Os?X=i.DEPTH24_STENCIL8:_===Pn?X=i.DEPTH32F_STENCIL8:_===Ns&&(X=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):_===null||_===Wn||_===Os?X=i.DEPTH_COMPONENT24:_===Pn?X=i.DEPTH_COMPONENT32F:_===Ns&&(X=i.DEPTH_COMPONENT16),X}function T(R,_){return m(R)===!0||R.isFramebufferTexture&&R.minFilter!==tn&&R.minFilter!==pn?Math.log2(Math.max(_.width,_.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?_.mipmaps.length:1}function E(R){let _=R.target;_.removeEventListener("dispose",E),U(_),_.isVideoTexture&&f.delete(_)}function I(R){let _=R.target;_.removeEventListener("dispose",I),v(_)}function U(R){let _=n.get(R);if(_.__webglInit===void 0)return;let X=R.source,re=u.get(X);if(re){let he=re[_.__cacheKey];he.usedTimes--,he.usedTimes===0&&b(R),Object.keys(re).length===0&&u.delete(X)}n.remove(R)}function b(R){let _=n.get(R);i.deleteTexture(_.__webglTexture);let X=R.source,re=u.get(X);delete re[_.__cacheKey],o.memory.textures--}function v(R){let _=n.get(R);if(R.depthTexture&&(R.depthTexture.dispose(),n.remove(R.depthTexture)),R.isWebGLCubeRenderTarget)for(let re=0;re<6;re++){if(Array.isArray(_.__webglFramebuffer[re]))for(let he=0;he<_.__webglFramebuffer[re].length;he++)i.deleteFramebuffer(_.__webglFramebuffer[re][he]);else i.deleteFramebuffer(_.__webglFramebuffer[re]);_.__webglDepthbuffer&&i.deleteRenderbuffer(_.__webglDepthbuffer[re])}else{if(Array.isArray(_.__webglFramebuffer))for(let re=0;re<_.__webglFramebuffer.length;re++)i.deleteFramebuffer(_.__webglFramebuffer[re]);else i.deleteFramebuffer(_.__webglFramebuffer);if(_.__webglDepthbuffer&&i.deleteRenderbuffer(_.__webglDepthbuffer),_.__webglMultisampledFramebuffer&&i.deleteFramebuffer(_.__webglMultisampledFramebuffer),_.__webglColorRenderbuffer)for(let re=0;re<_.__webglColorRenderbuffer.length;re++)_.__webglColorRenderbuffer[re]&&i.deleteRenderbuffer(_.__webglColorRenderbuffer[re]);_.__webglDepthRenderbuffer&&i.deleteRenderbuffer(_.__webglDepthRenderbuffer)}let X=R.textures;for(let re=0,he=X.length;re<he;re++){let ie=n.get(X[re]);ie.__webglTexture&&(i.deleteTexture(ie.__webglTexture),o.memory.textures--),n.remove(X[re])}n.remove(R)}let A=0;function L(){A=0}function k(){let R=A;return R>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+s.maxTextures),A+=1,R}function W(R){let _=[];return _.push(R.wrapS),_.push(R.wrapT),_.push(R.wrapR||0),_.push(R.magFilter),_.push(R.minFilter),_.push(R.anisotropy),_.push(R.internalFormat),_.push(R.format),_.push(R.type),_.push(R.generateMipmaps),_.push(R.premultiplyAlpha),_.push(R.flipY),_.push(R.unpackAlignment),_.push(R.colorSpace),_.join()}function $(R,_){let X=n.get(R);if(R.isVideoTexture&&Ne(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&X.__version!==R.version){let re=R.image;if(re===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(re.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{F(X,R,_);return}}else R.isExternalTexture&&(X.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,X.__webglTexture,i.TEXTURE0+_)}function Z(R,_){let X=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&X.__version!==R.version){F(X,R,_);return}t.bindTexture(i.TEXTURE_2D_ARRAY,X.__webglTexture,i.TEXTURE0+_)}function D(R,_){let X=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&X.__version!==R.version){F(X,R,_);return}t.bindTexture(i.TEXTURE_3D,X.__webglTexture,i.TEXTURE0+_)}function P(R,_){let X=n.get(R);if(R.version>0&&X.__version!==R.version){ee(X,R,_);return}t.bindTexture(i.TEXTURE_CUBE_MAP,X.__webglTexture,i.TEXTURE0+_)}let B={[Ii]:i.REPEAT,[Ci]:i.CLAMP_TO_EDGE,[fo]:i.MIRRORED_REPEAT},H={[tn]:i.NEAREST,[_h]:i.NEAREST_MIPMAP_NEAREST,[Er]:i.NEAREST_MIPMAP_LINEAR,[pn]:i.LINEAR,[Zo]:i.LINEAR_MIPMAP_NEAREST,[Hn]:i.LINEAR_MIPMAP_LINEAR},J={[wh]:i.NEVER,[Ih]:i.ALWAYS,[Th]:i.LESS,[Nl]:i.LEQUAL,[Eh]:i.EQUAL,[Rh]:i.GEQUAL,[Ah]:i.GREATER,[Ch]:i.NOTEQUAL};function ce(R,_){if(_.type===Pn&&e.has("OES_texture_float_linear")===!1&&(_.magFilter===pn||_.magFilter===Zo||_.magFilter===Er||_.magFilter===Hn||_.minFilter===pn||_.minFilter===Zo||_.minFilter===Er||_.minFilter===Hn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(R,i.TEXTURE_WRAP_S,B[_.wrapS]),i.texParameteri(R,i.TEXTURE_WRAP_T,B[_.wrapT]),(R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY)&&i.texParameteri(R,i.TEXTURE_WRAP_R,B[_.wrapR]),i.texParameteri(R,i.TEXTURE_MAG_FILTER,H[_.magFilter]),i.texParameteri(R,i.TEXTURE_MIN_FILTER,H[_.minFilter]),_.compareFunction&&(i.texParameteri(R,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(R,i.TEXTURE_COMPARE_FUNC,J[_.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(_.magFilter===tn||_.minFilter!==Er&&_.minFilter!==Hn||_.type===Pn&&e.has("OES_texture_float_linear")===!1)return;if(_.anisotropy>1||n.get(_).__currentAnisotropy){let X=e.get("EXT_texture_filter_anisotropic");i.texParameterf(R,X.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(_.anisotropy,s.getMaxAnisotropy())),n.get(_).__currentAnisotropy=_.anisotropy}}}function ae(R,_){let X=!1;R.__webglInit===void 0&&(R.__webglInit=!0,_.addEventListener("dispose",E));let re=_.source,he=u.get(re);he===void 0&&(he={},u.set(re,he));let ie=W(_);if(ie!==R.__cacheKey){he[ie]===void 0&&(he[ie]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,X=!0),he[ie].usedTimes++;let Pe=he[R.__cacheKey];Pe!==void 0&&(he[R.__cacheKey].usedTimes--,Pe.usedTimes===0&&b(_)),R.__cacheKey=ie,R.__webglTexture=he[ie].texture}return X}function K(R,_,X){return Math.floor(Math.floor(R/X)/_)}function le(R,_,X,re){let ie=R.updateRanges;if(ie.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,_.width,_.height,X,re,_.data);else{ie.sort((q,oe)=>q.start-oe.start);let Pe=0;for(let q=1;q<ie.length;q++){let oe=ie[Pe],be=ie[q],Se=oe.start+oe.count,ge=K(be.start,_.width,4),Be=K(oe.start,_.width,4);be.start<=Se+1&&ge===Be&&K(be.start+be.count-1,_.width,4)===ge?oe.count=Math.max(oe.count,be.start+be.count-oe.start):(++Pe,ie[Pe]=be)}ie.length=Pe+1;let ve=i.getParameter(i.UNPACK_ROW_LENGTH),O=i.getParameter(i.UNPACK_SKIP_PIXELS),se=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,_.width);for(let q=0,oe=ie.length;q<oe;q++){let be=ie[q],Se=Math.floor(be.start/4),ge=Math.ceil(be.count/4),Be=Se%_.width,N=Math.floor(Se/_.width),ue=ge,Y=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Be),i.pixelStorei(i.UNPACK_SKIP_ROWS,N),t.texSubImage2D(i.TEXTURE_2D,0,Be,N,ue,Y,X,re,_.data)}R.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,ve),i.pixelStorei(i.UNPACK_SKIP_PIXELS,O),i.pixelStorei(i.UNPACK_SKIP_ROWS,se)}}function F(R,_,X){let re=i.TEXTURE_2D;(_.isDataArrayTexture||_.isCompressedArrayTexture)&&(re=i.TEXTURE_2D_ARRAY),_.isData3DTexture&&(re=i.TEXTURE_3D);let he=ae(R,_),ie=_.source;t.bindTexture(re,R.__webglTexture,i.TEXTURE0+X);let Pe=n.get(ie);if(ie.version!==Pe.__version||he===!0){t.activeTexture(i.TEXTURE0+X);let ve=nt.getPrimaries(nt.workingColorSpace),O=_.colorSpace===di?null:nt.getPrimaries(_.colorSpace),se=_.colorSpace===di||ve===O?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,_.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,_.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,se);let q=x(_.image,!1,s.maxTextureSize);q=Je(_,q);let oe=r.convert(_.format,_.colorSpace),be=r.convert(_.type),Se=M(_.internalFormat,oe,be,_.colorSpace,_.isVideoTexture);ce(re,_);let ge,Be=_.mipmaps,N=_.isVideoTexture!==!0,ue=Pe.__version===void 0||he===!0,Y=ie.dataReady,fe=T(_,q);if(_.isDepthTexture)Se=y(_.format===Bs,_.type),ue&&(N?t.texStorage2D(i.TEXTURE_2D,1,Se,q.width,q.height):t.texImage2D(i.TEXTURE_2D,0,Se,q.width,q.height,0,oe,be,null));else if(_.isDataTexture)if(Be.length>0){N&&ue&&t.texStorage2D(i.TEXTURE_2D,fe,Se,Be[0].width,Be[0].height);for(let te=0,ne=Be.length;te<ne;te++)ge=Be[te],N?Y&&t.texSubImage2D(i.TEXTURE_2D,te,0,0,ge.width,ge.height,oe,be,ge.data):t.texImage2D(i.TEXTURE_2D,te,Se,ge.width,ge.height,0,oe,be,ge.data);_.generateMipmaps=!1}else N?(ue&&t.texStorage2D(i.TEXTURE_2D,fe,Se,q.width,q.height),Y&&le(_,q,oe,be)):t.texImage2D(i.TEXTURE_2D,0,Se,q.width,q.height,0,oe,be,q.data);else if(_.isCompressedTexture)if(_.isCompressedArrayTexture){N&&ue&&t.texStorage3D(i.TEXTURE_2D_ARRAY,fe,Se,Be[0].width,Be[0].height,q.depth);for(let te=0,ne=Be.length;te<ne;te++)if(ge=Be[te],_.format!==bn)if(oe!==null)if(N){if(Y)if(_.layerUpdates.size>0){let Ee=Vl(ge.width,ge.height,_.format,_.type);for(let Fe of _.layerUpdates){let it=ge.data.subarray(Fe*Ee/ge.data.BYTES_PER_ELEMENT,(Fe+1)*Ee/ge.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,te,0,0,Fe,ge.width,ge.height,1,oe,it)}_.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,te,0,0,0,ge.width,ge.height,q.depth,oe,ge.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,te,Se,ge.width,ge.height,q.depth,0,ge.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else N?Y&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,te,0,0,0,ge.width,ge.height,q.depth,oe,be,ge.data):t.texImage3D(i.TEXTURE_2D_ARRAY,te,Se,ge.width,ge.height,q.depth,0,oe,be,ge.data)}else{N&&ue&&t.texStorage2D(i.TEXTURE_2D,fe,Se,Be[0].width,Be[0].height);for(let te=0,ne=Be.length;te<ne;te++)ge=Be[te],_.format!==bn?oe!==null?N?Y&&t.compressedTexSubImage2D(i.TEXTURE_2D,te,0,0,ge.width,ge.height,oe,ge.data):t.compressedTexImage2D(i.TEXTURE_2D,te,Se,ge.width,ge.height,0,ge.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):N?Y&&t.texSubImage2D(i.TEXTURE_2D,te,0,0,ge.width,ge.height,oe,be,ge.data):t.texImage2D(i.TEXTURE_2D,te,Se,ge.width,ge.height,0,oe,be,ge.data)}else if(_.isDataArrayTexture)if(N){if(ue&&t.texStorage3D(i.TEXTURE_2D_ARRAY,fe,Se,q.width,q.height,q.depth),Y)if(_.layerUpdates.size>0){let te=Vl(q.width,q.height,_.format,_.type);for(let ne of _.layerUpdates){let Ee=q.data.subarray(ne*te/q.data.BYTES_PER_ELEMENT,(ne+1)*te/q.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ne,q.width,q.height,1,oe,be,Ee)}_.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,q.width,q.height,q.depth,oe,be,q.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Se,q.width,q.height,q.depth,0,oe,be,q.data);else if(_.isData3DTexture)N?(ue&&t.texStorage3D(i.TEXTURE_3D,fe,Se,q.width,q.height,q.depth),Y&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,q.width,q.height,q.depth,oe,be,q.data)):t.texImage3D(i.TEXTURE_3D,0,Se,q.width,q.height,q.depth,0,oe,be,q.data);else if(_.isFramebufferTexture){if(ue)if(N)t.texStorage2D(i.TEXTURE_2D,fe,Se,q.width,q.height);else{let te=q.width,ne=q.height;for(let Ee=0;Ee<fe;Ee++)t.texImage2D(i.TEXTURE_2D,Ee,Se,te,ne,0,oe,be,null),te>>=1,ne>>=1}}else if(Be.length>0){if(N&&ue){let te=tt(Be[0]);t.texStorage2D(i.TEXTURE_2D,fe,Se,te.width,te.height)}for(let te=0,ne=Be.length;te<ne;te++)ge=Be[te],N?Y&&t.texSubImage2D(i.TEXTURE_2D,te,0,0,oe,be,ge):t.texImage2D(i.TEXTURE_2D,te,Se,oe,be,ge);_.generateMipmaps=!1}else if(N){if(ue){let te=tt(q);t.texStorage2D(i.TEXTURE_2D,fe,Se,te.width,te.height)}Y&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,oe,be,q)}else t.texImage2D(i.TEXTURE_2D,0,Se,oe,be,q);m(_)&&d(re),Pe.__version=ie.version,_.onUpdate&&_.onUpdate(_)}R.__version=_.version}function ee(R,_,X){if(_.image.length!==6)return;let re=ae(R,_),he=_.source;t.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+X);let ie=n.get(he);if(he.version!==ie.__version||re===!0){t.activeTexture(i.TEXTURE0+X);let Pe=nt.getPrimaries(nt.workingColorSpace),ve=_.colorSpace===di?null:nt.getPrimaries(_.colorSpace),O=_.colorSpace===di||Pe===ve?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,_.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,_.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,O);let se=_.isCompressedTexture||_.image[0].isCompressedTexture,q=_.image[0]&&_.image[0].isDataTexture,oe=[];for(let ne=0;ne<6;ne++)!se&&!q?oe[ne]=x(_.image[ne],!0,s.maxCubemapSize):oe[ne]=q?_.image[ne].image:_.image[ne],oe[ne]=Je(_,oe[ne]);let be=oe[0],Se=r.convert(_.format,_.colorSpace),ge=r.convert(_.type),Be=M(_.internalFormat,Se,ge,_.colorSpace),N=_.isVideoTexture!==!0,ue=ie.__version===void 0||re===!0,Y=he.dataReady,fe=T(_,be);ce(i.TEXTURE_CUBE_MAP,_);let te;if(se){N&&ue&&t.texStorage2D(i.TEXTURE_CUBE_MAP,fe,Be,be.width,be.height);for(let ne=0;ne<6;ne++){te=oe[ne].mipmaps;for(let Ee=0;Ee<te.length;Ee++){let Fe=te[Ee];_.format!==bn?Se!==null?N?Y&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Ee,0,0,Fe.width,Fe.height,Se,Fe.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Ee,Be,Fe.width,Fe.height,0,Fe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):N?Y&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Ee,0,0,Fe.width,Fe.height,Se,ge,Fe.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Ee,Be,Fe.width,Fe.height,0,Se,ge,Fe.data)}}}else{if(te=_.mipmaps,N&&ue){te.length>0&&fe++;let ne=tt(oe[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,fe,Be,ne.width,ne.height)}for(let ne=0;ne<6;ne++)if(q){N?Y&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,0,0,oe[ne].width,oe[ne].height,Se,ge,oe[ne].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,Be,oe[ne].width,oe[ne].height,0,Se,ge,oe[ne].data);for(let Ee=0;Ee<te.length;Ee++){let it=te[Ee].image[ne].image;N?Y&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Ee+1,0,0,it.width,it.height,Se,ge,it.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Ee+1,Be,it.width,it.height,0,Se,ge,it.data)}}else{N?Y&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,0,0,Se,ge,oe[ne]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,Be,Se,ge,oe[ne]);for(let Ee=0;Ee<te.length;Ee++){let Fe=te[Ee];N?Y&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Ee+1,0,0,Se,ge,Fe.image[ne]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Ee+1,Be,Se,ge,Fe.image[ne])}}}m(_)&&d(i.TEXTURE_CUBE_MAP),ie.__version=he.version,_.onUpdate&&_.onUpdate(_)}R.__version=_.version}function de(R,_,X,re,he,ie){let Pe=r.convert(X.format,X.colorSpace),ve=r.convert(X.type),O=M(X.internalFormat,Pe,ve,X.colorSpace),se=n.get(_),q=n.get(X);if(q.__renderTarget=_,!se.__hasExternalTextures){let oe=Math.max(1,_.width>>ie),be=Math.max(1,_.height>>ie);he===i.TEXTURE_3D||he===i.TEXTURE_2D_ARRAY?t.texImage3D(he,ie,O,oe,be,_.depth,0,Pe,ve,null):t.texImage2D(he,ie,O,oe,be,0,Pe,ve,null)}t.bindFramebuffer(i.FRAMEBUFFER,R),Te(_)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,re,he,q.__webglTexture,0,Ge(_)):(he===i.TEXTURE_2D||he>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&he<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,re,he,q.__webglTexture,ie),t.bindFramebuffer(i.FRAMEBUFFER,null)}function pe(R,_,X){if(i.bindRenderbuffer(i.RENDERBUFFER,R),_.depthBuffer){let re=_.depthTexture,he=re&&re.isDepthTexture?re.type:null,ie=y(_.stencilBuffer,he),Pe=_.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ve=Ge(_);Te(_)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ve,ie,_.width,_.height):X?i.renderbufferStorageMultisample(i.RENDERBUFFER,ve,ie,_.width,_.height):i.renderbufferStorage(i.RENDERBUFFER,ie,_.width,_.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Pe,i.RENDERBUFFER,R)}else{let re=_.textures;for(let he=0;he<re.length;he++){let ie=re[he],Pe=r.convert(ie.format,ie.colorSpace),ve=r.convert(ie.type),O=M(ie.internalFormat,Pe,ve,ie.colorSpace),se=Ge(_);X&&Te(_)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,se,O,_.width,_.height):Te(_)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,se,O,_.width,_.height):i.renderbufferStorage(i.RENDERBUFFER,O,_.width,_.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ye(R,_){if(_&&_.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,R),!(_.depthTexture&&_.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let re=n.get(_.depthTexture);re.__renderTarget=_,(!re.__webglTexture||_.depthTexture.image.width!==_.width||_.depthTexture.image.height!==_.height)&&(_.depthTexture.image.width=_.width,_.depthTexture.image.height=_.height,_.depthTexture.needsUpdate=!0),$(_.depthTexture,0);let he=re.__webglTexture,ie=Ge(_);if(_.depthTexture.format===As)Te(_)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,he,0,ie):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,he,0);else if(_.depthTexture.format===Bs)Te(_)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,he,0,ie):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,he,0);else throw new Error("Unknown depthTexture format")}function Ie(R){let _=n.get(R),X=R.isWebGLCubeRenderTarget===!0;if(_.__boundDepthTexture!==R.depthTexture){let re=R.depthTexture;if(_.__depthDisposeCallback&&_.__depthDisposeCallback(),re){let he=()=>{delete _.__boundDepthTexture,delete _.__depthDisposeCallback,re.removeEventListener("dispose",he)};re.addEventListener("dispose",he),_.__depthDisposeCallback=he}_.__boundDepthTexture=re}if(R.depthTexture&&!_.__autoAllocateDepthBuffer){if(X)throw new Error("target.depthTexture not supported in Cube render targets");let re=R.texture.mipmaps;re&&re.length>0?ye(_.__webglFramebuffer[0],R):ye(_.__webglFramebuffer,R)}else if(X){_.__webglDepthbuffer=[];for(let re=0;re<6;re++)if(t.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer[re]),_.__webglDepthbuffer[re]===void 0)_.__webglDepthbuffer[re]=i.createRenderbuffer(),pe(_.__webglDepthbuffer[re],R,!1);else{let he=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ie=_.__webglDepthbuffer[re];i.bindRenderbuffer(i.RENDERBUFFER,ie),i.framebufferRenderbuffer(i.FRAMEBUFFER,he,i.RENDERBUFFER,ie)}}else{let re=R.texture.mipmaps;if(re&&re.length>0?t.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer),_.__webglDepthbuffer===void 0)_.__webglDepthbuffer=i.createRenderbuffer(),pe(_.__webglDepthbuffer,R,!1);else{let he=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ie=_.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ie),i.framebufferRenderbuffer(i.FRAMEBUFFER,he,i.RENDERBUFFER,ie)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Qe(R,_,X){let re=n.get(R);_!==void 0&&de(re.__webglFramebuffer,R,R.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),X!==void 0&&Ie(R)}function C(R){let _=R.texture,X=n.get(R),re=n.get(_);R.addEventListener("dispose",I);let he=R.textures,ie=R.isWebGLCubeRenderTarget===!0,Pe=he.length>1;if(Pe||(re.__webglTexture===void 0&&(re.__webglTexture=i.createTexture()),re.__version=_.version,o.memory.textures++),ie){X.__webglFramebuffer=[];for(let ve=0;ve<6;ve++)if(_.mipmaps&&_.mipmaps.length>0){X.__webglFramebuffer[ve]=[];for(let O=0;O<_.mipmaps.length;O++)X.__webglFramebuffer[ve][O]=i.createFramebuffer()}else X.__webglFramebuffer[ve]=i.createFramebuffer()}else{if(_.mipmaps&&_.mipmaps.length>0){X.__webglFramebuffer=[];for(let ve=0;ve<_.mipmaps.length;ve++)X.__webglFramebuffer[ve]=i.createFramebuffer()}else X.__webglFramebuffer=i.createFramebuffer();if(Pe)for(let ve=0,O=he.length;ve<O;ve++){let se=n.get(he[ve]);se.__webglTexture===void 0&&(se.__webglTexture=i.createTexture(),o.memory.textures++)}if(R.samples>0&&Te(R)===!1){X.__webglMultisampledFramebuffer=i.createFramebuffer(),X.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let ve=0;ve<he.length;ve++){let O=he[ve];X.__webglColorRenderbuffer[ve]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,X.__webglColorRenderbuffer[ve]);let se=r.convert(O.format,O.colorSpace),q=r.convert(O.type),oe=M(O.internalFormat,se,q,O.colorSpace,R.isXRRenderTarget===!0),be=Ge(R);i.renderbufferStorageMultisample(i.RENDERBUFFER,be,oe,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ve,i.RENDERBUFFER,X.__webglColorRenderbuffer[ve])}i.bindRenderbuffer(i.RENDERBUFFER,null),R.depthBuffer&&(X.__webglDepthRenderbuffer=i.createRenderbuffer(),pe(X.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ie){t.bindTexture(i.TEXTURE_CUBE_MAP,re.__webglTexture),ce(i.TEXTURE_CUBE_MAP,_);for(let ve=0;ve<6;ve++)if(_.mipmaps&&_.mipmaps.length>0)for(let O=0;O<_.mipmaps.length;O++)de(X.__webglFramebuffer[ve][O],R,_,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,O);else de(X.__webglFramebuffer[ve],R,_,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0);m(_)&&d(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Pe){for(let ve=0,O=he.length;ve<O;ve++){let se=he[ve],q=n.get(se),oe=i.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(oe=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(oe,q.__webglTexture),ce(oe,se),de(X.__webglFramebuffer,R,se,i.COLOR_ATTACHMENT0+ve,oe,0),m(se)&&d(oe)}t.unbindTexture()}else{let ve=i.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(ve=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ve,re.__webglTexture),ce(ve,_),_.mipmaps&&_.mipmaps.length>0)for(let O=0;O<_.mipmaps.length;O++)de(X.__webglFramebuffer[O],R,_,i.COLOR_ATTACHMENT0,ve,O);else de(X.__webglFramebuffer,R,_,i.COLOR_ATTACHMENT0,ve,0);m(_)&&d(ve),t.unbindTexture()}R.depthBuffer&&Ie(R)}function Me(R){let _=R.textures;for(let X=0,re=_.length;X<re;X++){let he=_[X];if(m(he)){let ie=w(R),Pe=n.get(he).__webglTexture;t.bindTexture(ie,Pe),d(ie),t.unbindTexture()}}}let Re=[],me=[];function xe(R){if(R.samples>0){if(Te(R)===!1){let _=R.textures,X=R.width,re=R.height,he=i.COLOR_BUFFER_BIT,ie=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Pe=n.get(R),ve=_.length>1;if(ve)for(let se=0;se<_.length;se++)t.bindFramebuffer(i.FRAMEBUFFER,Pe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+se,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Pe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+se,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Pe.__webglMultisampledFramebuffer);let O=R.texture.mipmaps;O&&O.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Pe.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Pe.__webglFramebuffer);for(let se=0;se<_.length;se++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(he|=i.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(he|=i.STENCIL_BUFFER_BIT)),ve){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Pe.__webglColorRenderbuffer[se]);let q=n.get(_[se]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,q,0)}i.blitFramebuffer(0,0,X,re,0,0,X,re,he,i.NEAREST),c===!0&&(Re.length=0,me.length=0,Re.push(i.COLOR_ATTACHMENT0+se),R.depthBuffer&&R.resolveDepthBuffer===!1&&(Re.push(ie),me.push(ie),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,me)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Re))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ve)for(let se=0;se<_.length;se++){t.bindFramebuffer(i.FRAMEBUFFER,Pe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+se,i.RENDERBUFFER,Pe.__webglColorRenderbuffer[se]);let q=n.get(_[se]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Pe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+se,i.TEXTURE_2D,q,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Pe.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&c){let _=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[_])}}}function Ge(R){return Math.min(s.maxSamples,R.samples)}function Te(R){let _=n.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&_.__useRenderToTexture!==!1}function Ne(R){let _=o.render.frame;f.get(R)!==_&&(f.set(R,_),R.update())}function Je(R,_){let X=R.colorSpace,re=R.format,he=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||X!==Xi&&X!==di&&(nt.getTransfer(X)===ht?(re!==bn||he!==Gn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",X)),_}function tt(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(l.width=R.naturalWidth||R.width,l.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(l.width=R.displayWidth,l.height=R.displayHeight):(l.width=R.width,l.height=R.height),l}this.allocateTextureUnit=k,this.resetTextureUnits=L,this.setTexture2D=$,this.setTexture2DArray=Z,this.setTexture3D=D,this.setTextureCube=P,this.rebindTextures=Qe,this.setupRenderTarget=C,this.updateRenderTargetMipmap=Me,this.updateMultisampleRenderTarget=xe,this.setupDepthRenderbuffer=Ie,this.setupFrameBufferTexture=de,this.useMultisampledRTT=Te}function ig(i,e){function t(n,s=di){let r,o=nt.getTransfer(s);if(n===Gn)return i.UNSIGNED_BYTE;if(n===Jo)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ko)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Pl)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Dl)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Rl)return i.BYTE;if(n===Il)return i.SHORT;if(n===Ns)return i.UNSIGNED_SHORT;if(n===$o)return i.INT;if(n===Wn)return i.UNSIGNED_INT;if(n===Pn)return i.FLOAT;if(n===Fs)return i.HALF_FLOAT;if(n===Ll)return i.ALPHA;if(n===Ul)return i.RGB;if(n===bn)return i.RGBA;if(n===As)return i.DEPTH_COMPONENT;if(n===Bs)return i.DEPTH_STENCIL;if(n===jo)return i.RED;if(n===Qo)return i.RED_INTEGER;if(n===Ar)return i.RG;if(n===ea)return i.RG_INTEGER;if(n===ta)return i.RGBA_INTEGER;if(n===Cr||n===Rr||n===Ir||n===Pr)if(o===ht)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Cr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Rr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ir)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Pr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Cr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Rr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ir)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Pr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===na||n===ia||n===sa||n===ra)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===na)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ia)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===sa)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ra)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===oa||n===aa||n===la)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===oa||n===aa)return o===ht?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===la)return o===ht?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===ca||n===ha||n===ua||n===fa||n===da||n===pa||n===ma||n===ga||n===va||n===xa||n===_a||n===ya||n===Ma||n===ba)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===ca)return o===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ha)return o===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ua)return o===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===fa)return o===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===da)return o===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===pa)return o===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ma)return o===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ga)return o===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===va)return o===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===xa)return o===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===_a)return o===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ya)return o===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ma)return o===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ba)return o===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Sa||n===wa||n===Ta)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Sa)return o===ht?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===wa)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ta)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ea||n===Aa||n===Ca||n===Ra)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Ea)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Aa)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ca)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ra)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Os?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var sg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,rg=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,ec=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Mr(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new xt({vertexShader:sg,fragmentShader:rg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ut(new nn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},tc=class extends ri{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,f=null,h=null,u=null,p=null,g=null,x=typeof XRWebGLBinding<"u",m=new ec,d={},w=t.getContextAttributes(),M=null,y=null,T=[],E=[],I=new Ye,U=null,b=new Ot;b.viewport=new bt;let v=new Ot;v.viewport=new bt;let A=[b,v],L=new Bo,k=null,W=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(F){let ee=T[F];return ee===void 0&&(ee=new Ls,T[F]=ee),ee.getTargetRaySpace()},this.getControllerGrip=function(F){let ee=T[F];return ee===void 0&&(ee=new Ls,T[F]=ee),ee.getGripSpace()},this.getHand=function(F){let ee=T[F];return ee===void 0&&(ee=new Ls,T[F]=ee),ee.getHandSpace()};function $(F){let ee=E.indexOf(F.inputSource);if(ee===-1)return;let de=T[ee];de!==void 0&&(de.update(F.inputSource,F.frame,l||o),de.dispatchEvent({type:F.type,data:F.inputSource}))}function Z(){s.removeEventListener("select",$),s.removeEventListener("selectstart",$),s.removeEventListener("selectend",$),s.removeEventListener("squeeze",$),s.removeEventListener("squeezestart",$),s.removeEventListener("squeezeend",$),s.removeEventListener("end",Z),s.removeEventListener("inputsourceschange",D);for(let F=0;F<T.length;F++){let ee=E[F];ee!==null&&(E[F]=null,T[F].disconnect(ee))}k=null,W=null,m.reset();for(let F in d)delete d[F];e.setRenderTarget(M),p=null,u=null,h=null,s=null,y=null,le.stop(),n.isPresenting=!1,e.setPixelRatio(U),e.setSize(I.width,I.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(F){r=F,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(F){a=F,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(F){l=F},this.getBaseLayer=function(){return u!==null?u:p},this.getBinding=function(){return h===null&&x&&(h=new XRWebGLBinding(s,t)),h},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(F){if(s=F,s!==null){if(M=e.getRenderTarget(),s.addEventListener("select",$),s.addEventListener("selectstart",$),s.addEventListener("selectend",$),s.addEventListener("squeeze",$),s.addEventListener("squeezestart",$),s.addEventListener("squeezeend",$),s.addEventListener("end",Z),s.addEventListener("inputsourceschange",D),w.xrCompatible!==!0&&await t.makeXRCompatible(),U=e.getPixelRatio(),e.getSize(I),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let de=null,pe=null,ye=null;w.depth&&(ye=w.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,de=w.stencil?Bs:As,pe=w.stencil?Os:Wn);let Ie={colorFormat:t.RGBA8,depthFormat:ye,scaleFactor:r};h=this.getBinding(),u=h.createProjectionLayer(Ie),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),y=new Pt(u.textureWidth,u.textureHeight,{format:bn,type:Gn,depthTexture:new qi(u.textureWidth,u.textureHeight,pe,void 0,void 0,void 0,void 0,void 0,void 0,de),stencilBuffer:w.stencil,colorSpace:e.outputColorSpace,samples:w.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}else{let de={antialias:w.antialias,alpha:!0,depth:w.depth,stencil:w.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,t,de),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),y=new Pt(p.framebufferWidth,p.framebufferHeight,{format:bn,type:Gn,colorSpace:e.outputColorSpace,stencilBuffer:w.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),le.setContext(s),le.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function D(F){for(let ee=0;ee<F.removed.length;ee++){let de=F.removed[ee],pe=E.indexOf(de);pe>=0&&(E[pe]=null,T[pe].disconnect(de))}for(let ee=0;ee<F.added.length;ee++){let de=F.added[ee],pe=E.indexOf(de);if(pe===-1){for(let Ie=0;Ie<T.length;Ie++)if(Ie>=E.length){E.push(de),pe=Ie;break}else if(E[Ie]===null){E[Ie]=de,pe=Ie;break}if(pe===-1)break}let ye=T[pe];ye&&ye.connect(de)}}let P=new V,B=new V;function H(F,ee,de){P.setFromMatrixPosition(ee.matrixWorld),B.setFromMatrixPosition(de.matrixWorld);let pe=P.distanceTo(B),ye=ee.projectionMatrix.elements,Ie=de.projectionMatrix.elements,Qe=ye[14]/(ye[10]-1),C=ye[14]/(ye[10]+1),Me=(ye[9]+1)/ye[5],Re=(ye[9]-1)/ye[5],me=(ye[8]-1)/ye[0],xe=(Ie[8]+1)/Ie[0],Ge=Qe*me,Te=Qe*xe,Ne=pe/(-me+xe),Je=Ne*-me;if(ee.matrixWorld.decompose(F.position,F.quaternion,F.scale),F.translateX(Je),F.translateZ(Ne),F.matrixWorld.compose(F.position,F.quaternion,F.scale),F.matrixWorldInverse.copy(F.matrixWorld).invert(),ye[10]===-1)F.projectionMatrix.copy(ee.projectionMatrix),F.projectionMatrixInverse.copy(ee.projectionMatrixInverse);else{let tt=Qe+Ne,R=C+Ne,_=Ge-Je,X=Te+(pe-Je),re=Me*C/R*tt,he=Re*C/R*tt;F.projectionMatrix.makePerspective(_,X,re,he,tt,R),F.projectionMatrixInverse.copy(F.projectionMatrix).invert()}}function J(F,ee){ee===null?F.matrixWorld.copy(F.matrix):F.matrixWorld.multiplyMatrices(ee.matrixWorld,F.matrix),F.matrixWorldInverse.copy(F.matrixWorld).invert()}this.updateCamera=function(F){if(s===null)return;let ee=F.near,de=F.far;m.texture!==null&&(m.depthNear>0&&(ee=m.depthNear),m.depthFar>0&&(de=m.depthFar)),L.near=v.near=b.near=ee,L.far=v.far=b.far=de,(k!==L.near||W!==L.far)&&(s.updateRenderState({depthNear:L.near,depthFar:L.far}),k=L.near,W=L.far),L.layers.mask=F.layers.mask|6,b.layers.mask=L.layers.mask&3,v.layers.mask=L.layers.mask&5;let pe=F.parent,ye=L.cameras;J(L,pe);for(let Ie=0;Ie<ye.length;Ie++)J(ye[Ie],pe);ye.length===2?H(L,b,v):L.projectionMatrix.copy(b.projectionMatrix),ce(F,L,pe)};function ce(F,ee,de){de===null?F.matrix.copy(ee.matrixWorld):(F.matrix.copy(de.matrixWorld),F.matrix.invert(),F.matrix.multiply(ee.matrixWorld)),F.matrix.decompose(F.position,F.quaternion,F.scale),F.updateMatrixWorld(!0),F.projectionMatrix.copy(ee.projectionMatrix),F.projectionMatrixInverse.copy(ee.projectionMatrixInverse),F.isPerspectiveCamera&&(F.fov=mo*2*Math.atan(1/F.projectionMatrix.elements[5]),F.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(u===null&&p===null))return c},this.setFoveation=function(F){c=F,u!==null&&(u.fixedFoveation=F),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=F)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(L)},this.getCameraTexture=function(F){return d[F]};let ae=null;function K(F,ee){if(f=ee.getViewerPose(l||o),g=ee,f!==null){let de=f.views;p!==null&&(e.setRenderTargetFramebuffer(y,p.framebuffer),e.setRenderTarget(y));let pe=!1;de.length!==L.cameras.length&&(L.cameras.length=0,pe=!0);for(let C=0;C<de.length;C++){let Me=de[C],Re=null;if(p!==null)Re=p.getViewport(Me);else{let xe=h.getViewSubImage(u,Me);Re=xe.viewport,C===0&&(e.setRenderTargetTextures(y,xe.colorTexture,xe.depthStencilTexture),e.setRenderTarget(y))}let me=A[C];me===void 0&&(me=new Ot,me.layers.enable(C),me.viewport=new bt,A[C]=me),me.matrix.fromArray(Me.transform.matrix),me.matrix.decompose(me.position,me.quaternion,me.scale),me.projectionMatrix.fromArray(Me.projectionMatrix),me.projectionMatrixInverse.copy(me.projectionMatrix).invert(),me.viewport.set(Re.x,Re.y,Re.width,Re.height),C===0&&(L.matrix.copy(me.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),pe===!0&&L.cameras.push(me)}let ye=s.enabledFeatures;if(ye&&ye.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){h=n.getBinding();let C=h.getDepthInformation(de[0]);C&&C.isValid&&C.texture&&m.init(C,s.renderState)}if(ye&&ye.includes("camera-access")&&x){e.state.unbindTexture(),h=n.getBinding();for(let C=0;C<de.length;C++){let Me=de[C].camera;if(Me){let Re=d[Me];Re||(Re=new Mr,d[Me]=Re);let me=h.getCameraImage(Me);Re.sourceTexture=me}}}}for(let de=0;de<T.length;de++){let pe=E[de],ye=T[de];pe!==null&&ye!==void 0&&ye.update(pe,ee,l||o)}ae&&ae(F,ee),ee.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ee}),g=null}let le=new ru;le.setAnimationLoop(K),this.setAnimationLoop=function(F){ae=F},this.dispose=function(){}}},Qi=new Bn,og=new pt;function ag(i,e){function t(m,d){m.matrixAutoUpdate===!0&&m.updateMatrix(),d.value.copy(m.matrix)}function n(m,d){d.color.getRGB(m.fogColor.value,Bl(i)),d.isFog?(m.fogNear.value=d.near,m.fogFar.value=d.far):d.isFogExp2&&(m.fogDensity.value=d.density)}function s(m,d,w,M,y){d.isMeshBasicMaterial||d.isMeshLambertMaterial?r(m,d):d.isMeshToonMaterial?(r(m,d),h(m,d)):d.isMeshPhongMaterial?(r(m,d),f(m,d)):d.isMeshStandardMaterial?(r(m,d),u(m,d),d.isMeshPhysicalMaterial&&p(m,d,y)):d.isMeshMatcapMaterial?(r(m,d),g(m,d)):d.isMeshDepthMaterial?r(m,d):d.isMeshDistanceMaterial?(r(m,d),x(m,d)):d.isMeshNormalMaterial?r(m,d):d.isLineBasicMaterial?(o(m,d),d.isLineDashedMaterial&&a(m,d)):d.isPointsMaterial?c(m,d,w,M):d.isSpriteMaterial?l(m,d):d.isShadowMaterial?(m.color.value.copy(d.color),m.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(m,d){m.opacity.value=d.opacity,d.color&&m.diffuse.value.copy(d.color),d.emissive&&m.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(m.map.value=d.map,t(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.bumpMap&&(m.bumpMap.value=d.bumpMap,t(d.bumpMap,m.bumpMapTransform),m.bumpScale.value=d.bumpScale,d.side===$t&&(m.bumpScale.value*=-1)),d.normalMap&&(m.normalMap.value=d.normalMap,t(d.normalMap,m.normalMapTransform),m.normalScale.value.copy(d.normalScale),d.side===$t&&m.normalScale.value.negate()),d.displacementMap&&(m.displacementMap.value=d.displacementMap,t(d.displacementMap,m.displacementMapTransform),m.displacementScale.value=d.displacementScale,m.displacementBias.value=d.displacementBias),d.emissiveMap&&(m.emissiveMap.value=d.emissiveMap,t(d.emissiveMap,m.emissiveMapTransform)),d.specularMap&&(m.specularMap.value=d.specularMap,t(d.specularMap,m.specularMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest);let w=e.get(d),M=w.envMap,y=w.envMapRotation;M&&(m.envMap.value=M,Qi.copy(y),Qi.x*=-1,Qi.y*=-1,Qi.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Qi.y*=-1,Qi.z*=-1),m.envMapRotation.value.setFromMatrix4(og.makeRotationFromEuler(Qi)),m.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=d.reflectivity,m.ior.value=d.ior,m.refractionRatio.value=d.refractionRatio),d.lightMap&&(m.lightMap.value=d.lightMap,m.lightMapIntensity.value=d.lightMapIntensity,t(d.lightMap,m.lightMapTransform)),d.aoMap&&(m.aoMap.value=d.aoMap,m.aoMapIntensity.value=d.aoMapIntensity,t(d.aoMap,m.aoMapTransform))}function o(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,d.map&&(m.map.value=d.map,t(d.map,m.mapTransform))}function a(m,d){m.dashSize.value=d.dashSize,m.totalSize.value=d.dashSize+d.gapSize,m.scale.value=d.scale}function c(m,d,w,M){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.size.value=d.size*w,m.scale.value=M*.5,d.map&&(m.map.value=d.map,t(d.map,m.uvTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function l(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.rotation.value=d.rotation,d.map&&(m.map.value=d.map,t(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function f(m,d){m.specular.value.copy(d.specular),m.shininess.value=Math.max(d.shininess,1e-4)}function h(m,d){d.gradientMap&&(m.gradientMap.value=d.gradientMap)}function u(m,d){m.metalness.value=d.metalness,d.metalnessMap&&(m.metalnessMap.value=d.metalnessMap,t(d.metalnessMap,m.metalnessMapTransform)),m.roughness.value=d.roughness,d.roughnessMap&&(m.roughnessMap.value=d.roughnessMap,t(d.roughnessMap,m.roughnessMapTransform)),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)}function p(m,d,w){m.ior.value=d.ior,d.sheen>0&&(m.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),m.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(m.sheenColorMap.value=d.sheenColorMap,t(d.sheenColorMap,m.sheenColorMapTransform)),d.sheenRoughnessMap&&(m.sheenRoughnessMap.value=d.sheenRoughnessMap,t(d.sheenRoughnessMap,m.sheenRoughnessMapTransform))),d.clearcoat>0&&(m.clearcoat.value=d.clearcoat,m.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(m.clearcoatMap.value=d.clearcoatMap,t(d.clearcoatMap,m.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,t(d.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(m.clearcoatNormalMap.value=d.clearcoatNormalMap,t(d.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===$t&&m.clearcoatNormalScale.value.negate())),d.dispersion>0&&(m.dispersion.value=d.dispersion),d.iridescence>0&&(m.iridescence.value=d.iridescence,m.iridescenceIOR.value=d.iridescenceIOR,m.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(m.iridescenceMap.value=d.iridescenceMap,t(d.iridescenceMap,m.iridescenceMapTransform)),d.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=d.iridescenceThicknessMap,t(d.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),d.transmission>0&&(m.transmission.value=d.transmission,m.transmissionSamplerMap.value=w.texture,m.transmissionSamplerSize.value.set(w.width,w.height),d.transmissionMap&&(m.transmissionMap.value=d.transmissionMap,t(d.transmissionMap,m.transmissionMapTransform)),m.thickness.value=d.thickness,d.thicknessMap&&(m.thicknessMap.value=d.thicknessMap,t(d.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=d.attenuationDistance,m.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(m.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(m.anisotropyMap.value=d.anisotropyMap,t(d.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=d.specularIntensity,m.specularColor.value.copy(d.specularColor),d.specularColorMap&&(m.specularColorMap.value=d.specularColorMap,t(d.specularColorMap,m.specularColorMapTransform)),d.specularIntensityMap&&(m.specularIntensityMap.value=d.specularIntensityMap,t(d.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,d){d.matcap&&(m.matcap.value=d.matcap)}function x(m,d){let w=e.get(d).light;m.referencePosition.value.setFromMatrixPosition(w.matrixWorld),m.nearDistance.value=w.shadow.camera.near,m.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function lg(i,e,t,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(w,M){let y=M.program;n.uniformBlockBinding(w,y)}function l(w,M){let y=s[w.id];y===void 0&&(g(w),y=f(w),s[w.id]=y,w.addEventListener("dispose",m));let T=M.program;n.updateUBOMapping(w,T);let E=e.render.frame;r[w.id]!==E&&(u(w),r[w.id]=E)}function f(w){let M=h();w.__bindingPointIndex=M;let y=i.createBuffer(),T=w.__size,E=w.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,T,E),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,M,y),y}function h(){for(let w=0;w<a;w++)if(o.indexOf(w)===-1)return o.push(w),w;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(w){let M=s[w.id],y=w.uniforms,T=w.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let E=0,I=y.length;E<I;E++){let U=Array.isArray(y[E])?y[E]:[y[E]];for(let b=0,v=U.length;b<v;b++){let A=U[b];if(p(A,E,b,T)===!0){let L=A.__offset,k=Array.isArray(A.value)?A.value:[A.value],W=0;for(let $=0;$<k.length;$++){let Z=k[$],D=x(Z);typeof Z=="number"||typeof Z=="boolean"?(A.__data[0]=Z,i.bufferSubData(i.UNIFORM_BUFFER,L+W,A.__data)):Z.isMatrix3?(A.__data[0]=Z.elements[0],A.__data[1]=Z.elements[1],A.__data[2]=Z.elements[2],A.__data[3]=0,A.__data[4]=Z.elements[3],A.__data[5]=Z.elements[4],A.__data[6]=Z.elements[5],A.__data[7]=0,A.__data[8]=Z.elements[6],A.__data[9]=Z.elements[7],A.__data[10]=Z.elements[8],A.__data[11]=0):(Z.toArray(A.__data,W),W+=D.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,L,A.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(w,M,y,T){let E=w.value,I=M+"_"+y;if(T[I]===void 0)return typeof E=="number"||typeof E=="boolean"?T[I]=E:T[I]=E.clone(),!0;{let U=T[I];if(typeof E=="number"||typeof E=="boolean"){if(U!==E)return T[I]=E,!0}else if(U.equals(E)===!1)return U.copy(E),!0}return!1}function g(w){let M=w.uniforms,y=0,T=16;for(let I=0,U=M.length;I<U;I++){let b=Array.isArray(M[I])?M[I]:[M[I]];for(let v=0,A=b.length;v<A;v++){let L=b[v],k=Array.isArray(L.value)?L.value:[L.value];for(let W=0,$=k.length;W<$;W++){let Z=k[W],D=x(Z),P=y%T,B=P%D.boundary,H=P+B;y+=B,H!==0&&T-H<D.storage&&(y+=T-H),L.__data=new Float32Array(D.storage/Float32Array.BYTES_PER_ELEMENT),L.__offset=y,y+=D.storage}}}let E=y%T;return E>0&&(y+=T-E),w.__size=y,w.__cache={},this}function x(w){let M={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(M.boundary=4,M.storage=4):w.isVector2?(M.boundary=8,M.storage=8):w.isVector3||w.isColor?(M.boundary=16,M.storage=12):w.isVector4?(M.boundary=16,M.storage=16):w.isMatrix3?(M.boundary=48,M.storage=48):w.isMatrix4?(M.boundary=64,M.storage=64):w.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",w),M}function m(w){let M=w.target;M.removeEventListener("dispose",m);let y=o.indexOf(M.__bindingPointIndex);o.splice(y,1),i.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function d(){for(let w in s)i.deleteBuffer(s[w]);o=[],s={},r={}}return{bind:c,update:l,dispose:d}}var Ua=class{constructor(e={}){let{canvas:t=Ph(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:u=!1}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let g=new Uint32Array(4),x=new Int32Array(4),m=null,d=null,w=[],M=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=fi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let y=this,T=!1;this._outputColorSpace=dn;let E=0,I=0,U=null,b=-1,v=null,A=new bt,L=new bt,k=null,W=new Ke(0),$=0,Z=t.width,D=t.height,P=1,B=null,H=null,J=new bt(0,0,Z,D),ce=new bt(0,0,Z,D),ae=!1,K=new vr,le=!1,F=!1,ee=new pt,de=new V,pe=new bt,ye={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ie=!1;function Qe(){return U===null?P:1}let C=n;function Me(S,z){return t.getContext(S,z)}try{let S={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:f,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",Y,!1),t.addEventListener("webglcontextrestored",fe,!1),t.addEventListener("webglcontextcreationerror",te,!1),C===null){let z="webgl2";if(C=Me(z,S),C===null)throw Me(z)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(S){throw console.error("THREE.WebGLRenderer: "+S.message),S}let Re,me,xe,Ge,Te,Ne,Je,tt,R,_,X,re,he,ie,Pe,ve,O,se,q,oe,be,Se,ge,Be;function N(){Re=new Em(C),Re.init(),Se=new ig(C,Re),me=new _m(C,Re,e,Se),xe=new tg(C,Re),me.reversedDepthBuffer&&u&&xe.buffers.depth.setReversed(!0),Ge=new Rm(C),Te=new H0,Ne=new ng(C,Re,xe,Te,me,Se,Ge),Je=new Mm(y),tt=new Tm(y),R=new Nf(C),ge=new vm(C,R),_=new Am(C,R,Ge,ge),X=new Pm(C,_,R,Ge),q=new Im(C,me,Ne),ve=new ym(Te),re=new V0(y,Je,tt,Re,me,ge,ve),he=new ag(y,Te),ie=new W0,Pe=new J0(Re),se=new gm(y,Je,tt,xe,X,p,c),O=new Q0(y,X,me),Be=new lg(C,Ge,me,xe),oe=new xm(C,Re,Ge),be=new Cm(C,Re,Ge),Ge.programs=re.programs,y.capabilities=me,y.extensions=Re,y.properties=Te,y.renderLists=ie,y.shadowMap=O,y.state=xe,y.info=Ge}N();let ue=new tc(y,C);this.xr=ue,this.getContext=function(){return C},this.getContextAttributes=function(){return C.getContextAttributes()},this.forceContextLoss=function(){let S=Re.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){let S=Re.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return P},this.setPixelRatio=function(S){S!==void 0&&(P=S,this.setSize(Z,D,!1))},this.getSize=function(S){return S.set(Z,D)},this.setSize=function(S,z,j=!0){if(ue.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}Z=S,D=z,t.width=Math.floor(S*P),t.height=Math.floor(z*P),j===!0&&(t.style.width=S+"px",t.style.height=z+"px"),this.setViewport(0,0,S,z)},this.getDrawingBufferSize=function(S){return S.set(Z*P,D*P).floor()},this.setDrawingBufferSize=function(S,z,j){Z=S,D=z,P=j,t.width=Math.floor(S*j),t.height=Math.floor(z*j),this.setViewport(0,0,S,z)},this.getCurrentViewport=function(S){return S.copy(A)},this.getViewport=function(S){return S.copy(J)},this.setViewport=function(S,z,j,Q){S.isVector4?J.set(S.x,S.y,S.z,S.w):J.set(S,z,j,Q),xe.viewport(A.copy(J).multiplyScalar(P).round())},this.getScissor=function(S){return S.copy(ce)},this.setScissor=function(S,z,j,Q){S.isVector4?ce.set(S.x,S.y,S.z,S.w):ce.set(S,z,j,Q),xe.scissor(L.copy(ce).multiplyScalar(P).round())},this.getScissorTest=function(){return ae},this.setScissorTest=function(S){xe.setScissorTest(ae=S)},this.setOpaqueSort=function(S){B=S},this.setTransparentSort=function(S){H=S},this.getClearColor=function(S){return S.copy(se.getClearColor())},this.setClearColor=function(){se.setClearColor(...arguments)},this.getClearAlpha=function(){return se.getClearAlpha()},this.setClearAlpha=function(){se.setClearAlpha(...arguments)},this.clear=function(S=!0,z=!0,j=!0){let Q=0;if(S){let G=!1;if(U!==null){let _e=U.texture.format;G=_e===ta||_e===ea||_e===Qo}if(G){let _e=U.texture.type,Ce=_e===Gn||_e===Wn||_e===Ns||_e===Os||_e===Jo||_e===Ko,Le=se.getClearColor(),De=se.getClearAlpha(),He=Le.r,We=Le.g,ze=Le.b;Ce?(g[0]=He,g[1]=We,g[2]=ze,g[3]=De,C.clearBufferuiv(C.COLOR,0,g)):(x[0]=He,x[1]=We,x[2]=ze,x[3]=De,C.clearBufferiv(C.COLOR,0,x))}else Q|=C.COLOR_BUFFER_BIT}z&&(Q|=C.DEPTH_BUFFER_BIT),j&&(Q|=C.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),C.clear(Q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Y,!1),t.removeEventListener("webglcontextrestored",fe,!1),t.removeEventListener("webglcontextcreationerror",te,!1),se.dispose(),ie.dispose(),Pe.dispose(),Te.dispose(),Je.dispose(),tt.dispose(),X.dispose(),ge.dispose(),Be.dispose(),re.dispose(),ue.dispose(),ue.removeEventListener("sessionstart",Ut),ue.removeEventListener("sessionend",Fi),Ue.stop()};function Y(S){S.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function fe(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;let S=Ge.autoReset,z=O.enabled,j=O.autoUpdate,Q=O.needsUpdate,G=O.type;N(),Ge.autoReset=S,O.enabled=z,O.autoUpdate=j,O.needsUpdate=Q,O.type=G}function te(S){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function ne(S){let z=S.target;z.removeEventListener("dispose",ne),Ee(z)}function Ee(S){Fe(S),Te.remove(S)}function Fe(S){let z=Te.get(S).programs;z!==void 0&&(z.forEach(function(j){re.releaseProgram(j)}),S.isShaderMaterial&&re.releaseShaderCache(S))}this.renderBufferDirect=function(S,z,j,Q,G,_e){z===null&&(z=ye);let Ce=G.isMesh&&G.matrixWorld.determinant()<0,Le=Un(S,z,j,Q,G);xe.setMaterial(Q,Ce);let De=j.index,He=1;if(Q.wireframe===!0){if(De=_.getWireframeAttribute(j),De===void 0)return;He=2}let We=j.drawRange,ze=j.attributes.position,je=We.start*He,dt=(We.start+We.count)*He;_e!==null&&(je=Math.max(je,_e.start*He),dt=Math.min(dt,(_e.start+_e.count)*He)),De!==null?(je=Math.max(je,0),dt=Math.min(dt,De.count)):ze!=null&&(je=Math.max(je,0),dt=Math.min(dt,ze.count));let At=dt-je;if(At<0||At===1/0)return;ge.setup(G,Q,Le,j,De);let yt,vt=oe;if(De!==null&&(yt=R.get(De),vt=be,vt.setIndex(yt)),G.isMesh)Q.wireframe===!0?(xe.setLineWidth(Q.wireframeLinewidth*Qe()),vt.setMode(C.LINES)):vt.setMode(C.TRIANGLES);else if(G.isLine){let ke=Q.linewidth;ke===void 0&&(ke=1),xe.setLineWidth(ke*Qe()),G.isLineSegments?vt.setMode(C.LINES):G.isLineLoop?vt.setMode(C.LINE_LOOP):vt.setMode(C.LINE_STRIP)}else G.isPoints?vt.setMode(C.POINTS):G.isSprite&&vt.setMode(C.TRIANGLES);if(G.isBatchedMesh)if(G._multiDrawInstances!==null)Rs("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),vt.renderMultiDrawInstances(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount,G._multiDrawInstances);else if(Re.get("WEBGL_multi_draw"))vt.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else{let ke=G._multiDrawStarts,wt=G._multiDrawCounts,st=G._multiDrawCount,ln=De?R.get(De).bytesPerElement:1,hs=Te.get(Q).currentProgram.getUniforms();for(let cn=0;cn<st;cn++)hs.setValue(C,"_gl_DrawID",cn),vt.render(ke[cn]/ln,wt[cn])}else if(G.isInstancedMesh)vt.renderInstances(je,At,G.count);else if(j.isInstancedBufferGeometry){let ke=j._maxInstanceCount!==void 0?j._maxInstanceCount:1/0,wt=Math.min(j.instanceCount,ke);vt.renderInstances(je,At,wt)}else vt.render(je,At)};function it(S,z,j){S.transparent===!0&&S.side===kt&&S.forceSinglePass===!1?(S.side=$t,S.needsUpdate=!0,an(S,z,j),S.side=ii,S.needsUpdate=!0,an(S,z,j),S.side=kt):an(S,z,j)}this.compile=function(S,z,j=null){j===null&&(j=S),d=Pe.get(j),d.init(z),M.push(d),j.traverseVisible(function(G){G.isLight&&G.layers.test(z.layers)&&(d.pushLight(G),G.castShadow&&d.pushShadow(G))}),S!==j&&S.traverseVisible(function(G){G.isLight&&G.layers.test(z.layers)&&(d.pushLight(G),G.castShadow&&d.pushShadow(G))}),d.setupLights();let Q=new Set;return S.traverse(function(G){if(!(G.isMesh||G.isPoints||G.isLine||G.isSprite))return;let _e=G.material;if(_e)if(Array.isArray(_e))for(let Ce=0;Ce<_e.length;Ce++){let Le=_e[Ce];it(Le,j,G),Q.add(Le)}else it(_e,j,G),Q.add(_e)}),d=M.pop(),Q},this.compileAsync=function(S,z,j=null){let Q=this.compile(S,z,j);return new Promise(G=>{function _e(){if(Q.forEach(function(Ce){Te.get(Ce).currentProgram.isReady()&&Q.delete(Ce)}),Q.size===0){G(S);return}setTimeout(_e,10)}Re.get("KHR_parallel_shader_compile")!==null?_e():setTimeout(_e,10)})};let $e=null;function zt(S){$e&&$e(S)}function Ut(){Ue.stop()}function Fi(){Ue.start()}let Ue=new ru;Ue.setAnimationLoop(zt),typeof self<"u"&&Ue.setContext(self),this.setAnimationLoop=function(S){$e=S,ue.setAnimationLoop(S),S===null?Ue.stop():Ue.start()},ue.addEventListener("sessionstart",Ut),ue.addEventListener("sessionend",Fi),this.render=function(S,z){if(z!==void 0&&z.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),ue.enabled===!0&&ue.isPresenting===!0&&(ue.cameraAutoUpdate===!0&&ue.updateCamera(z),z=ue.getCamera()),S.isScene===!0&&S.onBeforeRender(y,S,z,U),d=Pe.get(S,M.length),d.init(z),M.push(d),ee.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),K.setFromProjectionMatrix(ee,In,z.reversedDepth),F=this.localClippingEnabled,le=ve.init(this.clippingPlanes,F),m=ie.get(S,w.length),m.init(),w.push(m),ue.enabled===!0&&ue.isPresenting===!0){let _e=y.xr.getDepthSensingMesh();_e!==null&&at(_e,z,-1/0,y.sortObjects)}at(S,z,0,y.sortObjects),m.finish(),y.sortObjects===!0&&m.sort(B,H),Ie=ue.enabled===!1||ue.isPresenting===!1||ue.hasDepthSensing()===!1,Ie&&se.addToRenderList(m,S),this.info.render.frame++,le===!0&&ve.beginShadows();let j=d.state.shadowsArray;O.render(j,S,z),le===!0&&ve.endShadows(),this.info.autoReset===!0&&this.info.reset();let Q=m.opaque,G=m.transmissive;if(d.setupLights(),z.isArrayCamera){let _e=z.cameras;if(G.length>0)for(let Ce=0,Le=_e.length;Ce<Le;Ce++){let De=_e[Ce];St(Q,G,S,De)}Ie&&se.render(S);for(let Ce=0,Le=_e.length;Ce<Le;Ce++){let De=_e[Ce];xn(m,S,De,De.viewport)}}else G.length>0&&St(Q,G,S,z),Ie&&se.render(S),xn(m,S,z);U!==null&&I===0&&(Ne.updateMultisampleRenderTarget(U),Ne.updateRenderTargetMipmap(U)),S.isScene===!0&&S.onAfterRender(y,S,z),ge.resetDefaultState(),b=-1,v=null,M.pop(),M.length>0?(d=M[M.length-1],le===!0&&ve.setGlobalState(y.clippingPlanes,d.state.camera)):d=null,w.pop(),w.length>0?m=w[w.length-1]:m=null};function at(S,z,j,Q){if(S.visible===!1)return;if(S.layers.test(z.layers)){if(S.isGroup)j=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(z);else if(S.isLight)d.pushLight(S),S.castShadow&&d.pushShadow(S);else if(S.isSprite){if(!S.frustumCulled||K.intersectsSprite(S)){Q&&pe.setFromMatrixPosition(S.matrixWorld).applyMatrix4(ee);let Ce=X.update(S),Le=S.material;Le.visible&&m.push(S,Ce,Le,j,pe.z,null)}}else if((S.isMesh||S.isLine||S.isPoints)&&(!S.frustumCulled||K.intersectsObject(S))){let Ce=X.update(S),Le=S.material;if(Q&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),pe.copy(S.boundingSphere.center)):(Ce.boundingSphere===null&&Ce.computeBoundingSphere(),pe.copy(Ce.boundingSphere.center)),pe.applyMatrix4(S.matrixWorld).applyMatrix4(ee)),Array.isArray(Le)){let De=Ce.groups;for(let He=0,We=De.length;He<We;He++){let ze=De[He],je=Le[ze.materialIndex];je&&je.visible&&m.push(S,Ce,je,j,pe.z,ze)}}else Le.visible&&m.push(S,Ce,Le,j,pe.z,null)}}let _e=S.children;for(let Ce=0,Le=_e.length;Ce<Le;Ce++)at(_e[Ce],z,j,Q)}function xn(S,z,j,Q){let G=S.opaque,_e=S.transmissive,Ce=S.transparent;d.setupLightsView(j),le===!0&&ve.setGlobalState(y.clippingPlanes,j),Q&&xe.viewport(A.copy(Q)),G.length>0&&Nt(G,z,j),_e.length>0&&Nt(_e,z,j),Ce.length>0&&Nt(Ce,z,j),xe.buffers.depth.setTest(!0),xe.buffers.depth.setMask(!0),xe.buffers.color.setMask(!0),xe.setPolygonOffset(!1)}function St(S,z,j,Q){if((j.isScene===!0?j.overrideMaterial:null)!==null)return;d.state.transmissionRenderTarget[Q.id]===void 0&&(d.state.transmissionRenderTarget[Q.id]=new Pt(1,1,{generateMipmaps:!0,type:Re.has("EXT_color_buffer_half_float")||Re.has("EXT_color_buffer_float")?Fs:Gn,minFilter:Hn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:nt.workingColorSpace}));let _e=d.state.transmissionRenderTarget[Q.id],Ce=Q.viewport||A;_e.setSize(Ce.z*y.transmissionResolutionScale,Ce.w*y.transmissionResolutionScale);let Le=y.getRenderTarget(),De=y.getActiveCubeFace(),He=y.getActiveMipmapLevel();y.setRenderTarget(_e),y.getClearColor(W),$=y.getClearAlpha(),$<1&&y.setClearColor(16777215,.5),y.clear(),Ie&&se.render(j);let We=y.toneMapping;y.toneMapping=fi;let ze=Q.viewport;if(Q.viewport!==void 0&&(Q.viewport=void 0),d.setupLightsView(Q),le===!0&&ve.setGlobalState(y.clippingPlanes,Q),Nt(S,j,Q),Ne.updateMultisampleRenderTarget(_e),Ne.updateRenderTargetMipmap(_e),Re.has("WEBGL_multisampled_render_to_texture")===!1){let je=!1;for(let dt=0,At=z.length;dt<At;dt++){let yt=z[dt],vt=yt.object,ke=yt.geometry,wt=yt.material,st=yt.group;if(wt.side===kt&&vt.layers.test(Q.layers)){let ln=wt.side;wt.side=$t,wt.needsUpdate=!0,wn(vt,j,Q,ke,wt,st),wt.side=ln,wt.needsUpdate=!0,je=!0}}je===!0&&(Ne.updateMultisampleRenderTarget(_e),Ne.updateRenderTargetMipmap(_e))}y.setRenderTarget(Le,De,He),y.setClearColor(W,$),ze!==void 0&&(Q.viewport=ze),y.toneMapping=We}function Nt(S,z,j){let Q=z.isScene===!0?z.overrideMaterial:null;for(let G=0,_e=S.length;G<_e;G++){let Ce=S[G],Le=Ce.object,De=Ce.geometry,He=Ce.group,We=Ce.material;We.allowOverride===!0&&Q!==null&&(We=Q),Le.layers.test(j.layers)&&wn(Le,z,j,De,We,He)}}function wn(S,z,j,Q,G,_e){S.onBeforeRender(y,z,j,Q,G,_e),S.modelViewMatrix.multiplyMatrices(j.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),G.onBeforeRender(y,z,j,Q,S,_e),G.transparent===!0&&G.side===kt&&G.forceSinglePass===!1?(G.side=$t,G.needsUpdate=!0,y.renderBufferDirect(j,z,Q,G,S,_e),G.side=ii,G.needsUpdate=!0,y.renderBufferDirect(j,z,Q,G,S,_e),G.side=kt):y.renderBufferDirect(j,z,Q,G,S,_e),S.onAfterRender(y,z,j,Q,G,_e)}function an(S,z,j){z.isScene!==!0&&(z=ye);let Q=Te.get(S),G=d.state.lights,_e=d.state.shadowsArray,Ce=G.state.version,Le=re.getParameters(S,G.state,_e,z,j),De=re.getProgramCacheKey(Le),He=Q.programs;Q.environment=S.isMeshStandardMaterial?z.environment:null,Q.fog=z.fog,Q.envMap=(S.isMeshStandardMaterial?tt:Je).get(S.envMap||Q.environment),Q.envMapRotation=Q.environment!==null&&S.envMap===null?z.environmentRotation:S.envMapRotation,He===void 0&&(S.addEventListener("dispose",ne),He=new Map,Q.programs=He);let We=He.get(De);if(We!==void 0){if(Q.currentProgram===We&&Q.lightsStateVersion===Ce)return Oi(S,Le),We}else Le.uniforms=re.getUniforms(S),S.onBeforeCompile(Le,y),We=re.acquireProgram(Le,De),He.set(De,We),Q.uniforms=Le.uniforms;let ze=Q.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(ze.clippingPlanes=ve.uniform),Oi(S,Le),Q.needsLights=$s(S),Q.lightsStateVersion=Ce,Q.needsLights&&(ze.ambientLightColor.value=G.state.ambient,ze.lightProbe.value=G.state.probe,ze.directionalLights.value=G.state.directional,ze.directionalLightShadows.value=G.state.directionalShadow,ze.spotLights.value=G.state.spot,ze.spotLightShadows.value=G.state.spotShadow,ze.rectAreaLights.value=G.state.rectArea,ze.ltc_1.value=G.state.rectAreaLTC1,ze.ltc_2.value=G.state.rectAreaLTC2,ze.pointLights.value=G.state.point,ze.pointLightShadows.value=G.state.pointShadow,ze.hemisphereLights.value=G.state.hemi,ze.directionalShadowMap.value=G.state.directionalShadowMap,ze.directionalShadowMatrix.value=G.state.directionalShadowMatrix,ze.spotShadowMap.value=G.state.spotShadowMap,ze.spotLightMatrix.value=G.state.spotLightMatrix,ze.spotLightMap.value=G.state.spotLightMap,ze.pointShadowMap.value=G.state.pointShadowMap,ze.pointShadowMatrix.value=G.state.pointShadowMatrix),Q.currentProgram=We,Q.uniformsList=null,We}function Ln(S){if(S.uniformsList===null){let z=S.currentProgram.getUniforms();S.uniformsList=Vs.seqWithValue(z.seq,S.uniforms)}return S.uniformsList}function Oi(S,z){let j=Te.get(S);j.outputColorSpace=z.outputColorSpace,j.batching=z.batching,j.batchingColor=z.batchingColor,j.instancing=z.instancing,j.instancingColor=z.instancingColor,j.instancingMorph=z.instancingMorph,j.skinning=z.skinning,j.morphTargets=z.morphTargets,j.morphNormals=z.morphNormals,j.morphColors=z.morphColors,j.morphTargetsCount=z.morphTargetsCount,j.numClippingPlanes=z.numClippingPlanes,j.numIntersection=z.numClipIntersection,j.vertexAlphas=z.vertexAlphas,j.vertexTangents=z.vertexTangents,j.toneMapping=z.toneMapping}function Un(S,z,j,Q,G){z.isScene!==!0&&(z=ye),Ne.resetTextureUnits();let _e=z.fog,Ce=Q.isMeshStandardMaterial?z.environment:null,Le=U===null?y.outputColorSpace:U.isXRRenderTarget===!0?U.texture.colorSpace:Xi,De=(Q.isMeshStandardMaterial?tt:Je).get(Q.envMap||Ce),He=Q.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,We=!!j.attributes.tangent&&(!!Q.normalMap||Q.anisotropy>0),ze=!!j.morphAttributes.position,je=!!j.morphAttributes.normal,dt=!!j.morphAttributes.color,At=fi;Q.toneMapped&&(U===null||U.isXRRenderTarget===!0)&&(At=y.toneMapping);let yt=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,vt=yt!==void 0?yt.length:0,ke=Te.get(Q),wt=d.state.lights;if(le===!0&&(F===!0||S!==v)){let Yt=S===v&&Q.id===b;ve.setState(Q,S,Yt)}let st=!1;Q.version===ke.__version?(ke.needsLights&&ke.lightsStateVersion!==wt.state.version||ke.outputColorSpace!==Le||G.isBatchedMesh&&ke.batching===!1||!G.isBatchedMesh&&ke.batching===!0||G.isBatchedMesh&&ke.batchingColor===!0&&G.colorTexture===null||G.isBatchedMesh&&ke.batchingColor===!1&&G.colorTexture!==null||G.isInstancedMesh&&ke.instancing===!1||!G.isInstancedMesh&&ke.instancing===!0||G.isSkinnedMesh&&ke.skinning===!1||!G.isSkinnedMesh&&ke.skinning===!0||G.isInstancedMesh&&ke.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&ke.instancingColor===!1&&G.instanceColor!==null||G.isInstancedMesh&&ke.instancingMorph===!0&&G.morphTexture===null||G.isInstancedMesh&&ke.instancingMorph===!1&&G.morphTexture!==null||ke.envMap!==De||Q.fog===!0&&ke.fog!==_e||ke.numClippingPlanes!==void 0&&(ke.numClippingPlanes!==ve.numPlanes||ke.numIntersection!==ve.numIntersection)||ke.vertexAlphas!==He||ke.vertexTangents!==We||ke.morphTargets!==ze||ke.morphNormals!==je||ke.morphColors!==dt||ke.toneMapping!==At||ke.morphTargetsCount!==vt)&&(st=!0):(st=!0,ke.__version=Q.version);let ln=ke.currentProgram;st===!0&&(ln=an(Q,z,G));let hs=!1,cn=!1,Ks=!1,Tt=ln.getUniforms(),_n=ke.uniforms;if(xe.useProgram(ln.program)&&(hs=!0,cn=!0,Ks=!0),Q.id!==b&&(b=Q.id,cn=!0),hs||v!==S){xe.buffers.depth.getReversed()&&S.reversedDepth!==!0&&(S._reversedDepth=!0,S.updateProjectionMatrix()),Tt.setValue(C,"projectionMatrix",S.projectionMatrix),Tt.setValue(C,"viewMatrix",S.matrixWorldInverse);let jt=Tt.map.cameraPosition;jt!==void 0&&jt.setValue(C,de.setFromMatrixPosition(S.matrixWorld)),me.logarithmicDepthBuffer&&Tt.setValue(C,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(Q.isMeshPhongMaterial||Q.isMeshToonMaterial||Q.isMeshLambertMaterial||Q.isMeshBasicMaterial||Q.isMeshStandardMaterial||Q.isShaderMaterial)&&Tt.setValue(C,"isOrthographic",S.isOrthographicCamera===!0),v!==S&&(v=S,cn=!0,Ks=!0)}if(G.isSkinnedMesh){Tt.setOptional(C,G,"bindMatrix"),Tt.setOptional(C,G,"bindMatrixInverse");let Yt=G.skeleton;Yt&&(Yt.boneTexture===null&&Yt.computeBoneTexture(),Tt.setValue(C,"boneTexture",Yt.boneTexture,Ne))}G.isBatchedMesh&&(Tt.setOptional(C,G,"batchingTexture"),Tt.setValue(C,"batchingTexture",G._matricesTexture,Ne),Tt.setOptional(C,G,"batchingIdTexture"),Tt.setValue(C,"batchingIdTexture",G._indirectTexture,Ne),Tt.setOptional(C,G,"batchingColorTexture"),G._colorsTexture!==null&&Tt.setValue(C,"batchingColorTexture",G._colorsTexture,Ne));let yn=j.morphAttributes;if((yn.position!==void 0||yn.normal!==void 0||yn.color!==void 0)&&q.update(G,j,ln),(cn||ke.receiveShadow!==G.receiveShadow)&&(ke.receiveShadow=G.receiveShadow,Tt.setValue(C,"receiveShadow",G.receiveShadow)),Q.isMeshGouraudMaterial&&Q.envMap!==null&&(_n.envMap.value=De,_n.flipEnvMap.value=De.isCubeTexture&&De.isRenderTargetTexture===!1?-1:1),Q.isMeshStandardMaterial&&Q.envMap===null&&z.environment!==null&&(_n.envMapIntensity.value=z.environmentIntensity),cn&&(Tt.setValue(C,"toneMappingExposure",y.toneMappingExposure),ke.needsLights&&$n(_n,Ks),_e&&Q.fog===!0&&he.refreshFogUniforms(_n,_e),he.refreshMaterialUniforms(_n,Q,P,D,d.state.transmissionRenderTarget[S.id]),Vs.upload(C,Ln(ke),_n,Ne)),Q.isShaderMaterial&&Q.uniformsNeedUpdate===!0&&(Vs.upload(C,Ln(ke),_n,Ne),Q.uniformsNeedUpdate=!1),Q.isSpriteMaterial&&Tt.setValue(C,"center",G.center),Tt.setValue(C,"modelViewMatrix",G.modelViewMatrix),Tt.setValue(C,"normalMatrix",G.normalMatrix),Tt.setValue(C,"modelMatrix",G.matrixWorld),Q.isShaderMaterial||Q.isRawShaderMaterial){let Yt=Q.uniformsGroups;for(let jt=0,Ha=Yt.length;jt<Ha;jt++){let Bi=Yt[jt];Be.update(Bi,ln),Be.bind(Bi,ln)}}return ln}function $n(S,z){S.ambientLightColor.needsUpdate=z,S.lightProbe.needsUpdate=z,S.directionalLights.needsUpdate=z,S.directionalLightShadows.needsUpdate=z,S.pointLights.needsUpdate=z,S.pointLightShadows.needsUpdate=z,S.spotLights.needsUpdate=z,S.spotLightShadows.needsUpdate=z,S.rectAreaLights.needsUpdate=z,S.hemisphereLights.needsUpdate=z}function $s(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return I},this.getRenderTarget=function(){return U},this.setRenderTargetTextures=function(S,z,j){let Q=Te.get(S);Q.__autoAllocateDepthBuffer=S.resolveDepthBuffer===!1,Q.__autoAllocateDepthBuffer===!1&&(Q.__useRenderToTexture=!1),Te.get(S.texture).__webglTexture=z,Te.get(S.depthTexture).__webglTexture=Q.__autoAllocateDepthBuffer?void 0:j,Q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(S,z){let j=Te.get(S);j.__webglFramebuffer=z,j.__useDefaultFramebuffer=z===void 0};let ls=C.createFramebuffer();this.setRenderTarget=function(S,z=0,j=0){U=S,E=z,I=j;let Q=!0,G=null,_e=!1,Ce=!1;if(S){let De=Te.get(S);if(De.__useDefaultFramebuffer!==void 0)xe.bindFramebuffer(C.FRAMEBUFFER,null),Q=!1;else if(De.__webglFramebuffer===void 0)Ne.setupRenderTarget(S);else if(De.__hasExternalTextures)Ne.rebindTextures(S,Te.get(S.texture).__webglTexture,Te.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){let ze=S.depthTexture;if(De.__boundDepthTexture!==ze){if(ze!==null&&Te.has(ze)&&(S.width!==ze.image.width||S.height!==ze.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Ne.setupDepthRenderbuffer(S)}}let He=S.texture;(He.isData3DTexture||He.isDataArrayTexture||He.isCompressedArrayTexture)&&(Ce=!0);let We=Te.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(We[z])?G=We[z][j]:G=We[z],_e=!0):S.samples>0&&Ne.useMultisampledRTT(S)===!1?G=Te.get(S).__webglMultisampledFramebuffer:Array.isArray(We)?G=We[j]:G=We,A.copy(S.viewport),L.copy(S.scissor),k=S.scissorTest}else A.copy(J).multiplyScalar(P).floor(),L.copy(ce).multiplyScalar(P).floor(),k=ae;if(j!==0&&(G=ls),xe.bindFramebuffer(C.FRAMEBUFFER,G)&&Q&&xe.drawBuffers(S,G),xe.viewport(A),xe.scissor(L),xe.setScissorTest(k),_e){let De=Te.get(S.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_CUBE_MAP_POSITIVE_X+z,De.__webglTexture,j)}else if(Ce){let De=z;for(let He=0;He<S.textures.length;He++){let We=Te.get(S.textures[He]);C.framebufferTextureLayer(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0+He,We.__webglTexture,j,De)}}else if(S!==null&&j!==0){let De=Te.get(S.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,De.__webglTexture,j)}b=-1},this.readRenderTargetPixels=function(S,z,j,Q,G,_e,Ce,Le=0){if(!(S&&S.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let De=Te.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&Ce!==void 0&&(De=De[Ce]),De){xe.bindFramebuffer(C.FRAMEBUFFER,De);try{let He=S.textures[Le],We=He.format,ze=He.type;if(!me.textureFormatReadable(We)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!me.textureTypeReadable(ze)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=S.width-Q&&j>=0&&j<=S.height-G&&(S.textures.length>1&&C.readBuffer(C.COLOR_ATTACHMENT0+Le),C.readPixels(z,j,Q,G,Se.convert(We),Se.convert(ze),_e))}finally{let He=U!==null?Te.get(U).__webglFramebuffer:null;xe.bindFramebuffer(C.FRAMEBUFFER,He)}}},this.readRenderTargetPixelsAsync=async function(S,z,j,Q,G,_e,Ce,Le=0){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let De=Te.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&Ce!==void 0&&(De=De[Ce]),De)if(z>=0&&z<=S.width-Q&&j>=0&&j<=S.height-G){xe.bindFramebuffer(C.FRAMEBUFFER,De);let He=S.textures[Le],We=He.format,ze=He.type;if(!me.textureFormatReadable(We))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!me.textureTypeReadable(ze))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let je=C.createBuffer();C.bindBuffer(C.PIXEL_PACK_BUFFER,je),C.bufferData(C.PIXEL_PACK_BUFFER,_e.byteLength,C.STREAM_READ),S.textures.length>1&&C.readBuffer(C.COLOR_ATTACHMENT0+Le),C.readPixels(z,j,Q,G,Se.convert(We),Se.convert(ze),0);let dt=U!==null?Te.get(U).__webglFramebuffer:null;xe.bindFramebuffer(C.FRAMEBUFFER,dt);let At=C.fenceSync(C.SYNC_GPU_COMMANDS_COMPLETE,0);return C.flush(),await Dh(C,At,4),C.bindBuffer(C.PIXEL_PACK_BUFFER,je),C.getBufferSubData(C.PIXEL_PACK_BUFFER,0,_e),C.deleteBuffer(je),C.deleteSync(At),_e}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(S,z=null,j=0){let Q=Math.pow(2,-j),G=Math.floor(S.image.width*Q),_e=Math.floor(S.image.height*Q),Ce=z!==null?z.x:0,Le=z!==null?z.y:0;Ne.setTexture2D(S,0),C.copyTexSubImage2D(C.TEXTURE_2D,j,0,0,Ce,Le,G,_e),xe.unbindTexture()};let cs=C.createFramebuffer(),Js=C.createFramebuffer();this.copyTextureToTexture=function(S,z,j=null,Q=null,G=0,_e=null){_e===null&&(G!==0?(Rs("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),_e=G,G=0):_e=0);let Ce,Le,De,He,We,ze,je,dt,At,yt=S.isCompressedTexture?S.mipmaps[_e]:S.image;if(j!==null)Ce=j.max.x-j.min.x,Le=j.max.y-j.min.y,De=j.isBox3?j.max.z-j.min.z:1,He=j.min.x,We=j.min.y,ze=j.isBox3?j.min.z:0;else{let yn=Math.pow(2,-G);Ce=Math.floor(yt.width*yn),Le=Math.floor(yt.height*yn),S.isDataArrayTexture?De=yt.depth:S.isData3DTexture?De=Math.floor(yt.depth*yn):De=1,He=0,We=0,ze=0}Q!==null?(je=Q.x,dt=Q.y,At=Q.z):(je=0,dt=0,At=0);let vt=Se.convert(z.format),ke=Se.convert(z.type),wt;z.isData3DTexture?(Ne.setTexture3D(z,0),wt=C.TEXTURE_3D):z.isDataArrayTexture||z.isCompressedArrayTexture?(Ne.setTexture2DArray(z,0),wt=C.TEXTURE_2D_ARRAY):(Ne.setTexture2D(z,0),wt=C.TEXTURE_2D),C.pixelStorei(C.UNPACK_FLIP_Y_WEBGL,z.flipY),C.pixelStorei(C.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),C.pixelStorei(C.UNPACK_ALIGNMENT,z.unpackAlignment);let st=C.getParameter(C.UNPACK_ROW_LENGTH),ln=C.getParameter(C.UNPACK_IMAGE_HEIGHT),hs=C.getParameter(C.UNPACK_SKIP_PIXELS),cn=C.getParameter(C.UNPACK_SKIP_ROWS),Ks=C.getParameter(C.UNPACK_SKIP_IMAGES);C.pixelStorei(C.UNPACK_ROW_LENGTH,yt.width),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,yt.height),C.pixelStorei(C.UNPACK_SKIP_PIXELS,He),C.pixelStorei(C.UNPACK_SKIP_ROWS,We),C.pixelStorei(C.UNPACK_SKIP_IMAGES,ze);let Tt=S.isDataArrayTexture||S.isData3DTexture,_n=z.isDataArrayTexture||z.isData3DTexture;if(S.isDepthTexture){let yn=Te.get(S),Yt=Te.get(z),jt=Te.get(yn.__renderTarget),Ha=Te.get(Yt.__renderTarget);xe.bindFramebuffer(C.READ_FRAMEBUFFER,jt.__webglFramebuffer),xe.bindFramebuffer(C.DRAW_FRAMEBUFFER,Ha.__webglFramebuffer);for(let Bi=0;Bi<De;Bi++)Tt&&(C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,Te.get(S).__webglTexture,G,ze+Bi),C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,Te.get(z).__webglTexture,_e,At+Bi)),C.blitFramebuffer(He,We,Ce,Le,je,dt,Ce,Le,C.DEPTH_BUFFER_BIT,C.NEAREST);xe.bindFramebuffer(C.READ_FRAMEBUFFER,null),xe.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else if(G!==0||S.isRenderTargetTexture||Te.has(S)){let yn=Te.get(S),Yt=Te.get(z);xe.bindFramebuffer(C.READ_FRAMEBUFFER,cs),xe.bindFramebuffer(C.DRAW_FRAMEBUFFER,Js);for(let jt=0;jt<De;jt++)Tt?C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,yn.__webglTexture,G,ze+jt):C.framebufferTexture2D(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,yn.__webglTexture,G),_n?C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,Yt.__webglTexture,_e,At+jt):C.framebufferTexture2D(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,Yt.__webglTexture,_e),G!==0?C.blitFramebuffer(He,We,Ce,Le,je,dt,Ce,Le,C.COLOR_BUFFER_BIT,C.NEAREST):_n?C.copyTexSubImage3D(wt,_e,je,dt,At+jt,He,We,Ce,Le):C.copyTexSubImage2D(wt,_e,je,dt,He,We,Ce,Le);xe.bindFramebuffer(C.READ_FRAMEBUFFER,null),xe.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else _n?S.isDataTexture||S.isData3DTexture?C.texSubImage3D(wt,_e,je,dt,At,Ce,Le,De,vt,ke,yt.data):z.isCompressedArrayTexture?C.compressedTexSubImage3D(wt,_e,je,dt,At,Ce,Le,De,vt,yt.data):C.texSubImage3D(wt,_e,je,dt,At,Ce,Le,De,vt,ke,yt):S.isDataTexture?C.texSubImage2D(C.TEXTURE_2D,_e,je,dt,Ce,Le,vt,ke,yt.data):S.isCompressedTexture?C.compressedTexSubImage2D(C.TEXTURE_2D,_e,je,dt,yt.width,yt.height,vt,yt.data):C.texSubImage2D(C.TEXTURE_2D,_e,je,dt,Ce,Le,vt,ke,yt);C.pixelStorei(C.UNPACK_ROW_LENGTH,st),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,ln),C.pixelStorei(C.UNPACK_SKIP_PIXELS,hs),C.pixelStorei(C.UNPACK_SKIP_ROWS,cn),C.pixelStorei(C.UNPACK_SKIP_IMAGES,Ks),_e===0&&z.generateMipmaps&&C.generateMipmap(wt),xe.unbindTexture()},this.initRenderTarget=function(S){Te.get(S).__webglFramebuffer===void 0&&Ne.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?Ne.setTextureCube(S,0):S.isData3DTexture?Ne.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?Ne.setTexture2DArray(S,0):Ne.setTexture2D(S,0),xe.unbindTexture()},this.resetState=function(){E=0,I=0,U=null,xe.reset(),ge.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return In}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=nt._getDrawingBufferColorSpace(e),t.unpackColorSpace=nt._getUnpackColorSpace()}};var Ur=["\u5F00\u5FC3\u679C\u677E\u6797","\u53EF\u53EF\u6E21\u53E3","\u5A01\u5316\u5F2F\u9053","\u7CD6\u679C\u5954\u88AD","\u9EC4\u94DC\u732B\u5934\u9E70","\u706F\u7B3C\u6E7E","\u673A\u68B0\u9601","\u6253\u5B57\u673A\u5927\u5385","\u9ED1\u52A0\u4ED1\u949F\u58F0","\u98CE\u66B4\u6E21\u6865","\u8584\u8377\u5C71\u9053","\u96EA\u7CD5\u4E91\u76D8","\u9AD8\u7A7A\u94A2\u4E1D","\u6C34\u6676\u753B\u5ECA","\u6781\u5149\u4E4B\u5DC5"],qn=[36,44,48,48,58,50,54,54,56,64,55,60,60,66,76],ft=[0];qn.forEach(i=>ft.push(ft.at(-1)+i));var Ve=(i,e,t)=>Math.max(e,Math.min(t,i)),lt=(i,e,t)=>i+(e-i)*t,Oe=i=>{let e=Math.sin(i*623.711+6172.94)*11612.723;return e-Math.floor(e)},Jt=(i,e,t)=>i>=e&&i<=t,mi=(i,...e)=>e.includes(i),cg=[["f8f0cd","94bf89","276344","114739","e2e7bc","aed5a3","cee39d"],["ffe1ae","f3ad58","dd7a37","582d22","fedd8d","85d6c7","f5c47d"],["e3f8fc","b6caff","98aaf4","66447f","d9e6ff","90e3e4","c8bafd"]],hg=["zxcvbnm","asdfghj","qwertyu","1234567","nm,./\u2190\u2192","ghjkl;\u21B5","tyuiop\u21B5","4567890"],Fa="abcdefghijklmnopqrstuvwxyz1234567890,./;\u2191\u2190\u2192\u21B5\u2726\u2318\u25C7\u2661\u2325\u21B9\u2193\u23CE",Rt=[],gn=[],Ui=[],Nr=(i,e,t,n,s={})=>gn.push({type:i,i:e,s:ft[e]+t,x:n,...s});for(let i=0;i<Ur.length;i++){let e=qn[i],t=ft[i],n=Math.floor(i/5);for(let s=i===0?-5:0;s<e;s++){let r=s+t,o=s/e,a=s>=e-2||s<3,c=Math.min(1,s/8,(e-s)/7),l=a?4:3,f=0,h=!1,u=!1,p=!1;if(s>=3&&!a)switch(i){case 0:l=s<10?4:3;break;case 1:l=s<17?5:s<32?4:3,h=s===20||s===33;break;case 2:f=Math.round(Math.sin(o*Math.PI*3)*2.85*c),l=2;break;case 3:u=Jt(s,13,21)||Jt(s,30,34);break;case 4:h=mi(s,15,33,44);break;case 5:l=Jt(s,18,34)?2:3,h=mi(s,22,23,38);break;case 6:l=2,f=Jt(s,11,18)?-2:Jt(s,20,29)?1:Jt(s,31,39)?-1:0,h=mi(s,19,30,40);break;case 7:l=3,f=Math.round(Math.sin(4*Math.PI*o)*2.3*c);break;case 8:u=Jt(s,21,29)||Jt(s,38,44),h=mi(s,14,15);break;case 9:h=mi(s,19,36,37,54),l=Jt(s,25,46)?2:3;break;case 10:h=mi(s,13,14,28,29,40,41);break;case 11:l=2,f=Math.round(Math.sin(3*Math.PI*o)*3.1*c),h=mi(s,20,33,48);break;case 12:l=Jt(s,13,42)?1:2,f=Jt(s,16,21)?1:Jt(s,27,33)?-1:0,h=mi(s,23,38,47,48);break;case 13:u=Jt(s,11,22)||Jt(s,36,47),h=s===31||s===52;break;case 14:l=Jt(s,42,54)?2:3,h=mi(s,18,19,37,38,60,61);break}p=s===0&&i>0;let g=Rt[r]={s:r,i,mid:f,half:l,keys:[],skip:h,pad:p,split:u,lamps:!h&&s>3&&s<e-3&&(s%8===4||s===e-5)};if(h)continue;let x=hg[(r+16)%8];for(let m=-l;m<=l;m++){if(u&&m===0)continue;let d=Math.abs(m)===l,w=x[(m+10)%7]||"\u21B5";d&&(w=m<0?["\u2191","\u21E7","\u21B9","\u2318","\u2190","\u2325","\u2191","\u2661"][(r+16)%8]:["\u21B5","\u21B5","\u2192","\u2661","\u2192","\u2726","\u21B5","\u2193"][(r+16)%8]),w==="\u21E7"&&(w="\u2191");let M=i!==7&&i!==11&&(r+8)%8===6&&l>=3&&!u&&!p;if(M&&Math.abs(m)===1)continue;let y=M&&m===0?3:1;y===3&&(w="\u2726");let T=0,E=Oe(r*31+m);i%5===1?T=d?1:E<.54?3:E<.72?1:0:i%5===2?T=d?3:Math.abs(m)%2?5:0:i%5===3?T=d?2:r%2?0:4:i%5===4?T=d?3:E<.24?1:0:T=d?r%3===0?3:2:E<.25?1:E<.39?4:E<.46?6:0,l>=3&&!d&&i%5===0&&Math.abs(m)===l-1&&(T=E<.35?3:1),y===3&&(T=2),p&&(w="\u2726"),g.keys.push({x:f+m,s:r,width:y,letter:Fa.indexOf(w),hex:p?"ffbd4f":cg[n][T],dark:!p&&(T===3||n===0&&T===2),hit:-10})}if(s>=4&&s<e-3&&(s-4)%3===0){let m=f;u&&(m=2),i===0&&(m=s<10?0:s<14?-1:s<=22?-2:s<26?-1:0),i===1&&s<19&&(m=2),i===2&&(m=f),i%5===3&&!u&&(m=1),Ui.push({x:m,s:r,i,taken:!1})}}}var mt=(i,e,t,n,s=1.8)=>Nr("wall",i,e,t,{n,h:s}),sn=(i,e,t,n,s)=>Nr("roll",i,e,t,{range:n,pace:s}),gi=(i,e,t,n)=>Nr("slide",i,e,0,{range:t,pace:n,n:3,h:1.8}),ns=(i,e,t)=>Nr("drop",i,e,t,{h:2.7,n:2});mt(0,17,0,1,.9);mt(0,17,1.5,2);mt(0,28,-2.5,2,.9);sn(1,11,-.5,2.4,1.85);mt(1,27,1.5,4);mt(2,12,3,2);mt(2,26,-2.5,2,.9);mt(2,38,1,2);sn(3,10,0,2.5,2);gi(3,26,2.6,1.7);sn(3,40,0,2.4,2.45);mt(4,9,1.5,4);mt(4,24,-1.5,4);sn(4,39,0,2.6,2.5);mt(4,50,0,5,.9);for(let i=5;i<=14;i++)switch(i){case 5:ns(i,11,0),sn(i,30,0,2,2),mt(i,44,1,3);break;case 6:mt(i,14,-3,2),ns(i,24,1.5),mt(i,36,.5,2),sn(i,46,0,2,2.25);break;case 7:mt(i,12,2,1,.9),mt(i,20,-3,2),mt(i,33,3,2),gi(i,46,2.4,2.3);break;case 8:gi(i,9,2.8,1.7),ns(i,25,1.5),gi(i,34,2.8,2.1),sn(i,48,0,2.6,2);break;case 9:mt(i,11,-1,5),sn(i,26,0,2,2.3),mt(i,44,.5,4,.9),ns(i,50,-1);break;case 10:sn(i,8,0,2.3,2.2),sn(i,21,-.5,2.3,2.5),mt(i,35,1,5),gi(i,48,2.65,2);break;case 11:mt(i,12,2,3),ns(i,25,-2),sn(i,40,0,2,1.92),mt(i,54,2,3,.9);break;case 12:sn(i,9,0,2,2.45),mt(i,18,1,3,.9),mt(i,30,-1,3,.9),ns(i,44,0),gi(i,53,2.7,2);break;case 13:mt(i,16,-2,3),sn(i,26,0,2.5,2.5),mt(i,41,2,3),mt(i,47,-2,3,.9),gi(i,59,2.6,2.32);break;case 14:gi(i,11,2.8,2.1),ns(i,25,-1),mt(i,32,1.5,4),sn(i,46,0,1.9,2.35),mt(i,54,-.5,4,.9),gi(i,68,2.6,2.5);break}for(let[i,e]of[[4,[[11,1],[19,1.5],[28,-1],[37,-1],[48,-1]]],[9,[[13,-1],[21,2],[31,-2],[41,2],[50,-1],[58,-1]]],[14,[[9,-1],[16,-2],[23,0],[34,1],[40,1],[49,-1],[58,-1],[68,-1]]]])for(let[t,n]of e)Nr("strike",i,t,n,{n:2,h:.73});for(let i of gn)i.i>=5&&i.type==="wall"&&i.h<1&&(i.type="spindle"),i.i>=6&&(i.type==="slide"||i.type==="wall")&&i.h>1&&(i.type="rotor");for(let i of Ui)gn.some(e=>e.s===i.s&&e.type==="wall"&&Math.abs(e.x-i.x)<e.n*.5)&&(i.x=Rt[i.s].mid+ug(i.s)*Math.min(Rt[i.s].half,2));function ug(i){return gn.find(e=>e.s===i).x>Rt[i].mid?-1:1}for(let i of gn)i.cx=i.x,i.y=0;function hu(i){for(let e of gn)e.range&&(e.cx=e.x+Math.sin(i*e.pace+e.s*.61)*e.range),e.type==="drop"&&(e.y=Ve((Math.sin(i*2.32+e.s*.842)+.1)*7.5,0,4))}function vn(i,e){let t=Rt[Math.round(e)];if(!t||t.skip)return null;for(let n of t.keys)if(Math.abs(n.x-i)<=n.width*.5)return n;return null}for(let i=0;i<6;i++){let e=ft.at(-1)+i;Rt[e]={...Rt[ft[1]],i:14,s:e,keys:Rt[ft[1]].keys.map(t=>({...t,s:e}))}}var uu=[];for(let i of Rt){if(!i.skip||Rt[i.s-1].skip)continue;let e=i.s+1;for(;Rt[e].skip;)e++;let t=Rt[i.s-1],n=Rt[e],s={lip:i.s-.5,end:e-.5,stage:i.i};t.takeoff=n.landing=s,uu.push(s)}function Gs(i){if(!i.belt)return uu.find(e=>e.stage===i.stage&&e.end>i.s-.6&&e.lip<i.s+14)}function ic(i,e){let t=ft.findIndex(o=>o>i)-1;if(![2,6,10,12].includes(t))return 0;let n=i-ft[t],s=qn[t],r=Ve(Math.min(n,s-n)/5,0,1);return t===2?2.65*Math.sin(n*Math.PI/s)**2:t===6?r*.83*Math.sin(.339*n):t===12?r*(.7*Math.cos(.25*n+e*.66)+.831*Math.sin(.24*n)):r*.69*Math.sin(.265*n)}var Oa={1:"CocoaHall",6:"ClockHall",7:"ClockHall",11:"CrystalHall",13:"CrystalHall"};function fu(i,e){let t=new ut(new nn(17,55,90,229),new xt({uniforms:e,vertexShader:`
 uniform float wind;
 varying vec3 P;
 void main(){
   vec4 pt=modelMatrix*vec4(position,1.);
   pt.y+=.106*sin(pt.x*2.1+wind+sin(pt.z+wind))+.077*sin(pt.z*2.03+wind*2.3);
   P=pt.xyz;
   gl_Position=projectionMatrix*viewMatrix*pt;
 }`,fragmentShader:`
 varying vec3 P;uniform float wind;uniform sampler2D mossy_rock_nor_gl;
 void main(){
   vec3 n=texture2D(mossy_rock_nor_gl,P.xz*.065+vec2(.0,wind*.031)).xyz;
   vec3 m=texture2D(mossy_rock_nor_gl,P.zx*.112+vec2(.0,wind*.027)).xyz;
   vec3 N=normalize(vec3(.55*(n.r+m.g-1.),1.,.36*(n.g+m.r-1.)));
   vec3 R=reflect(normalize(P-cameraPosition),N);
   vec3 color=mix(vec3(.192,.043,.016),vec3(.638,.261,.096),clamp(R.y,0.,1.));
   color+=vec3(1.,.823,.48)*(.4*pow(max(0.,R.x*.6+R.y*.8),14.)+.83*pow(max(0.,-.76*R.z+.65*R.y),55.));
   color*=.52+.48*smoothstep(1.72,4.25,abs(P.x));
   gl_FragColor=vec4(color,1.);
 }`}));return t.rotation.x=-Math.PI/2,i.add(t),(n,s,r,o)=>{if(t.visible=!1,!s.belt)for(let[a,c]of Object.entries(Oa)){let l=+a,f=ft[l],h=f+qn[l];if(f-s.s>34||h+5<s.s)continue;let u=l===6?3:l===11?15:5,p=l===6?32:h-f-3;for(let g=u;g<p;g+=6){let x=-f-g;if(!(x>-s.s+6||x<-s.s-47)){n(c,0,0,x);for(let m of[-1,1]){let d=l===1?16748824:l<10?16757046:7661567;o(1,6.37*m,3.4,x-2.49,3.8,d,.872),l===1&&n("Bonbon",7.28*m,1.94,x,1.31,-m*1.21,m*.48),(l===6||l===7)&&n("Rotor",7.187*m,2.22,x,2.417,-m*1.57,r*.657*m),l>10&&n("Snowflake",6.83*m,2.64,x,1.19,m*1.51,r*.44*m)}}}l===1&&(t.visible=!0,t.position.set(0,-1.72,-f-qn[1]/2))}}}function du(i,e,t){let n=t?0:Math.min(4,i.capabilities.maxSamples),s=new Pt(1,1,{depthTexture:new qi(1,1,Wn),samples:n}),r=new Pt(1,1,{depthBuffer:!1}),o=new Pt(1,1,{depthBuffer:!1}),a=new kn(-1,1,1,-1,0,2),c=new zn,l=new ut(new nn(2,2));l.frustumCulled=!1,c.add(l);let f=new Ye,h=new Ye,u=new Ye;function p(M,y){return new xt({defines:t?{PHONE:1}:{},uniforms:M,depthTest:!1,depthWrite:!1,vertexShader:"varying vec2 tc;void main(){tc=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`varying vec2 tc;uniform sampler2D source;uniform vec2 pixel;
`+y})}let g=p({source:{value:s.texture},pixel:{value:f}},`
    vec3 bright(vec2 q){
      vec3 c=texture2D(source,q).rgb;
      float peak=max(c.g,max(c.r,c.b));
      float l=dot(c,vec3(.27,.58,.15));
      return c*c*smoothstep(.67,1.,.54*peak+.46*l);
    }
    void main(){
      vec2 d=pixel*1.25;
      vec3 c=bright(tc)*2.+bright(tc+d)+bright(tc-d)+bright(tc+vec2(d.x,-d.y))+bright(tc+vec2(-d.x,d.y));
      gl_FragColor=vec4(c/6.,1.);
    }`),x=new V,m=p({source:{value:r.texture},pixel:{value:h},light:{value:x},zMap:{value:s.depthTexture}},`
    uniform vec3 light;
    uniform sampler2D zMap;
    void main(){
      vec3 total=texture2D(source,tc).rgb;
      vec2 stepper=vec2(.63,.26);
      for(int i=0;i<12;i++){
        float r=sqrt(float(i)+1.);
        total+=texture2D(source,tc+pixel*r*stepper*2.06).rgb;
        stepper=mat2(-.73737,.67549,-.67549,-.73737)*stepper;
      }
      float beams=0.;
      #ifndef PHONE
      if(light.z>0.){
        vec2 toward=light.xy-tc;
        float phase=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711,.005837))));
        for(int j=0;j<22;j++){
          float u=(float(j)+phase)*.036;
          beams+=smoothstep(.9981,.9999,texture2D(zMap,tc+toward*u).r)*(1.-u);
        }
        beams*=light.z*exp(-length(toward)*4.88)*.075;
      }
      #endif
      gl_FragColor=vec4(total/13.,beams);
    }`),d=p({source:{value:s.texture},zMap:{value:s.depthTexture},glow:{value:o.texture},pixel:{value:f},clip:{value:new Ye(e.near,e.far)},focus:{value:5},aperture:{value:1},storm:{value:0}},`
    uniform sampler2D zMap,glow;
    uniform vec2 clip;
    uniform float focus,aperture,storm;
    float depthAt(vec2 uv){
      float z=texture2D(zMap,uv).r;
      return clip.x*clip.y/(clip.y+z*(clip.x-clip.y));
    }
    #ifdef PHONE
    const int steps=6;
    #else
    const int steps=16;
    #endif
    vec3 focusColor(vec3 origin,float depth,float radius){
      if(radius<.45)return origin;
      vec2 ray=vec2(.919,.395);
      vec3 linear=origin*origin;
      float total=1.;
      for(int i=0;i<steps;i++){
        vec2 uv=tc+ray*pixel*radius*sqrt((float(i)+.61)/float(steps));
        vec3 s=texture2D(source,uv).rgb;
        float v=dot(s,vec3(.24,.66,.1));
        float weight=1.+1.75*smoothstep(.76,1.,v);
        #ifndef PHONE
          float d=depthAt(uv);
          weight*=smoothstep(min(.72*depth,focus+5.),min(.93*depth,focus+12.),d);
        #endif
        linear+=s*s*weight;
        total+=weight;
        ray=mat2(-.73737,.67549,-.67549,-.73737)*ray;
      }
      return sqrt(linear/total);
    }
    void main(){
      float d=depthAt(tc);
      float farDefocus=smoothstep(focus+6.4,focus+32.,d);
      float nearDefocus=1.-smoothstep(.21*focus,.76*focus,d);
      float radius=(farDefocus*4.65+nearDefocus*7.4)*aperture;
      vec3 color=focusColor(texture2D(source,tc).rgb,d,radius);
      #ifndef PHONE
        vec2 slope=vec2(dFdx(d),dFdy(d));
        if(d<22.){
          float shade=0.;
          vec2 dir=vec2(.934,.357);
          for(int i=0;i<8;i++){
            vec2 u=dir*clamp(31./d,1.9,9.)*(.6+.152*float(i));
            float z=depthAt(tc+u*pixel);
            float delta=d-z+clamp(dot(slope,u),-.24,.24);
            shade+=smoothstep(.024,.18,delta)*(1.-smoothstep(.32,1.24,delta));
            dir=mat2(-.73737,.67549,-.67549,-.73737)*dir;
          }
          color*=1.-shade*vec3(.046,.042,.033);
        }
      #endif
      vec2 c=tc-.5;
      vec4 atmosphere=texture2D(glow,tc);vec3 shine=atmosphere.rgb;
      vec3 tones=mix(vec3(1.04,.977,.903),vec3(.72,.918,1.18),storm);
      color+=shine*tones*(.172+.118*storm)*(1.-.62*color);
      color+=atmosphere.a*vec3(.315,.223,.124)*(1.-.78*color);
      color=color*(1.057-.143*dot(c,c))-.025;
      color+=vec3(.008,.014,.023)*(1.-smoothstep(.0,.62,color.g));
      vec3 shoulder=max(vec3(0.),color-.863);
      color=min(color,vec3(.863))+shoulder/(1.+shoulder*3.);
      gl_FragColor=vec4(color,1.);
    }`);function w(M,y){l.material=M,i.setRenderTarget(y),i.render(c,a)}return{begin(M){if(M<.8)return i.setRenderTarget(null),!1;i.getDrawingBufferSize(u),s.setSize(u.x,u.y),f.set(1/u.x,1/u.y);let y=Math.ceil(u.x/4),T=Math.ceil(u.y/4);return r.setSize(y,T),o.setSize(Math.ceil(y/2),Math.ceil(T/2)),h.set(1/y,1/T),i.setRenderTarget(s),!0},finish(M,y,T,E){let I=d.uniforms;I.focus.value=Math.max(1.9,e.position.distanceTo(M)),I.aperture.value=Math.min(u.x*1.3,u.y)/1080*(T?.64:1),I.storm.value=y,x.set(-.282,.042,-1).transformDirection(e.matrixWorldInverse);let U=.5/Math.tan(e.fov*Math.PI/360)/Math.max(.01,-x.z);x.set(.5+x.x*U/e.aspect,.5+x.y*U,E?1:0),w(g,r),w(m,o),w(d,null)}}}function pu(i,e,t,n,s,r,o,a){let c=r-s.time,l=t.x-s.x;if(c<0||c>.85||Math.abs(l)>1||t.width!==1)return 0;let{walls:f,glaze:h,code:u}=e,p=n*31+t.x*151,g=Math.abs(l)>.65,x=1-Ve((c-.26)/.33,0,1);if(x>0)for(let m of g?[Math.sign(l)]:[-1,1]){let d=Oe(p+m),w=c*(g?.91:1),M=w*(5.8+3.35*d-10.4*w),y=t.x+w*(m*(g?3.4:4.3)+l*1.6),T=-n+(Oe(p+124*m)-.75)*w*4.18,E=m*w*(5.2+d*4.75),I=i("Fragment",y,M,T,x,E*.36,-E*.62,w*(5+d*3));I!==void 0&&(f.setXYZW(I,g?0:m,c,+a,d),h.setXYZW(I,o.r,o.g,o.b,+t.dark),u.setXYZ(I,t.letter,1,0))}if(!g&&c<.59)for(let m=0;m<12;m++){let d=m*2.399+p,w=(.037+Oe(p+m)*.11)*(1-(c/.59)**3),M=c*(8+m*1.54),y=(Oe(p-m)*4.25+3.3)*c;i("Chip",t.x+Math.cos(d)*y,c*(3.54+5.19*Oe(p+m+52)-13.4*c),-n+Math.sin(d)*y,w,M,d,M*.73,w*.37,w*.65)}return 1-Ve((c-.64)/.21,0,1)}function mu(i){let e=[],t=new Yi(1,5),n=0;function s(){let r=new xt({depthWrite:!1,transparent:!0,uniforms:{life:{value:0},hot:{value:1}},vertexShader:`
   uniform float life;varying vec3 point,N,V;
   void main(){
     point=position;
     float bend=sin(6.*point.y+life*5.)*cos(7.*point.z+life*6.)*sin(5.*point.x-life*9.);
     vec4 p=modelViewMatrix*vec4(position*(1.+.17*bend),1.);
     N=normalMatrix*normal;V=-p.xyz;
     gl_Position=projectionMatrix*p;
   }`,fragmentShader:`
    uniform float life,hot;
    varying vec3 point,N,V;
    float hash(vec3 p){p=fract(p*.1031);p+=dot(p,p.yzx+33.33);return fract((p.x+p.y)*p.z);}
    float flow(vec3 v){
     vec3 q=floor(v),w=fract(v);w=w*w*(3.-2.*w);
     vec3 x=vec3(1,0,0),y=vec3(0,1,0),z=vec3(0,0,1);
     return mix(mix(mix(hash(q),hash(q+x),w.x),mix(hash(q+y),hash(q+y+x),w.x),w.y),
      mix(mix(hash(q+z),hash(q+z+x),w.x),mix(hash(q+y+z),hash(q+y+z+x),w.x),w.y),w.z);
    }
    void main(){
     vec3 p=point*(3.35+life*1.7);p.y-=life*3.74;
     float n=flow(p)*.52+flow(p*2.28)*.29+flow(p*4.43)*.146+flow(p*11.68)*.081;
     float f=max(0.,dot(normalize(N),normalize(V)));
     float heat=n*1.64+f*.32-life*1.34;
     vec3 smoke=mix(vec3(.076,.081,.132),vec3(.46,.29,.264),n);
     vec3 col=mix(smoke,mix(vec3(.078,.317,.823),vec3(.979,.16,.023),hot),smoothstep(.04,.439,heat));
     col=mix(col,mix(vec3(.191,.996,1.),vec3(1.,.761,.069),hot),smoothstep(.365,.743,heat));
     col=mix(col,vec3(1.,.976,.77),smoothstep(.739,1.017,heat));
     float a=smoothstep(.2,.467,n+.14*f-life*.48)*smoothstep(.0,.32,f);
     gl_FragColor=vec4(col,a*(1.-smoothstep(.36,.93,life)));}
   `}),o=new ut(t,r);return o.renderOrder=1,i.add(o),o}return{reset(){for(let r of e)r.visible=!1;n=0},burst(r,o,a,c,l,f){let h=e[n]||s();e[n++]=h,h.visible=!0,h.position.set(r,o+c*.31,a),h.scale.setScalar(c),h.material.uniforms.life.value=l,h.material.uniforms.hot.value=+f}}}var{sin:rn,cos:vi,PI:gu}=Math,Ni=(i,e,t)=>new V(i,e,t);function vu(i,e,t,n){let s=mu(i),r=n?2200:7500,o=new Float32Array(r*6);for(let D=0;D<r;D++)for(let P=0;P<6;P++)o[D*6+P]=P%3===0?D:P%3===1?P>2?1:0:Oe(D);let a=new Et;a.setAttribute("position",new rt(o,3));let c=new xr(a,new xt({uniforms:t,depthWrite:!1,transparent:!0,blending:ui,vertexShader:`
   uniform float wind;
   varying float visibility;
   float hash(float x){return fract(sin(x)*4853.43);}
   void main(){
    float i=position.x;
    vec3 vol=vec3(23.,13.,25.);
    vec3 world=vec3(hash(i*7.),hash(i*.46),position.z)*vol;
    world=mod(world+vec3(-4.2,-22.-hash(i*2.)*7.,2.)*wind-vec3(cameraPosition.x,0.,cameraPosition.z),vol);
    world+=vec3(cameraPosition.x-11.5,-2.,cameraPosition.z-22.);
    world+=vec3(.087,.54,-.046)*position.y*(.35+.75*position.z);
    vec4 pt=viewMatrix*vec4(world,1.);
    visibility=smoothstep(.76,4.,-pt.z)*(1.-smoothstep(7.,22.,-pt.z))*(.18+.25*position.z)*position.y;
    gl_Position=projectionMatrix*pt;
   }`,fragmentShader:"varying float visibility;void main(){gl_FragColor=vec4(.646,.849,1.,visibility);}"}));c.frustumCulled=!1,c.renderOrder=3,i.add(c);let l=new en,f=[];i.add(l);let h=new Et,u=new Float32Array(6e3*3),p=new Float32Array(6e3*4),g=new rt(u,3),x=new rt(p,4);h.setAttribute("position",g),h.setAttribute("color",x);let m=new Zt({vertexColors:!0,transparent:!0,side:kt,depthWrite:!1,blending:ui,forceSinglePass:!0}),d=new ut(h,m);d.frustumCulled=!1,d.renderOrder=3,l.add(d);let w=0;function M(D,P,B,H,J=1){if(w>5990)return;let ce=P.x-D.x,ae=P.y-D.y,K=Math.max(.001,Math.hypot(ce,ae));for(let le of[0,1,2,1,2,3]){let F=(le%2-.5)*B,ee=le<2?D:P;g.setXYZ(w,ee.x-ae/K*F,ee.y+ce/K*F,ee.z),x.setXYZW(w++,H[0],H[1],H[2],J)}}let y=[.36,.77,1],T=[1,.314,.044],E=[1,.98,.831];function I(D,P,B,H,J,ce=.064,ae=!1){let K=ae?9:27,le=D;for(let F=1;F<=K;F++){let ee=F/K,de=Math.floor(B*16)*37+F+H*103,pe=D.clone().lerp(P,ee),ye=rn(gu*ee)*ce*(ae?9:17);pe.x+=(Oe(de)-.5)*ye,pe.y+=(Oe(de+11)-.5)*ye*.61,M(le,pe,ce*7,J,.105),M(le,pe,ce*2.7,J,.48),M(le,pe,ce,E,.99),!ae&&F%6===2&&I(pe,pe.clone().add(Ni((Oe(de)-.5)*3.6,-1.71,1.13)),B,de,J,ce*.364,!0),le=pe}}let U=new br(.914,1,64);for(let D=0;D<10;D++){let P=new ut(U,new Zt({transparent:!0,depthWrite:!1,side:kt,blending:ui}));i.add(P),f.push(P)}let b=0;function v(D,P,B,H,J,ce,ae=gu/2){let K=f[b++];K&&(K.visible=!0,K.position.set(D,P,B),K.scale.setScalar(H),K.rotation.x=ae,K.material.color.set(J),K.material.opacity=ce)}function A(D,P,B,H,J,ce){if(H<0||H>1)return;let ae=1-H,K=J*(1-ae*ae),le=ce?16740641:4773887;s.burst(D,P,B,J*(.12+K/J*.73),H,ce),v(D,P,B,K*1.52,le,ae*.94),v(D,P,B,K*.82,16773052,ae*ae,.24),e(1,D,P,B,2.21*J,16776150,.48*ae**4),e(1,D,P,B,3.6*J,le,.58*ae*ae);for(let F=0;F<(n?72:147);F++){let ee=F*2.399,de=Oe(4*F+8)*2-1,pe=(.47+Oe(F*13)*.87)*Math.sqrt(1-de*de),ye=vi(ee)*pe,Ie=rn(ee)*pe,Qe=K*(.68+Oe(F)*.43),C=D+ye*Qe,Me=P+de*Qe+J*(H*.81-H*H*.67),Re=B+Ie*Qe,me=Ve(H*8,0,1),xe=F%4?le:16770454;e(0,C,Me,Re,J*ae*(.022+.059*Oe(F)),xe,.86*ae*me),F%4===0&&M(Ni(C,Me,Re),Ni(C+ye*J*.39*ae,Me+de*J*.32*ae,Re+Ie*J*.37*ae),J*ae*.014,ce?T:y,ae*me),F%5===2&&e(1,C,Me,Re,J*ae*.613,xe,.48*ae*me)}}let L=-1,k=null,W=new Map,$=new Map,Z=gn.filter(D=>D.type==="strike");return(D,P,B,H)=>{t.impact.value.set(0,0,0,0),w=0,b=0,s.reset();for(let le of f)le.visible=!1;let J=P.stage===9,ce=P.stage%5===4&&!P.belt;c.visible=J&&!H;let ae=P.stage===4,K=0;if((P.stage!==L||P.fresh||P.s<ft[P.stage]+.05)&&(W.clear(),k=null,L=P.stage),ce){let le=0,F=0,ee=0;if(!H&&!P.cleared)for(let C of Z){if(C.i!==P.stage)continue;let Me=C.s-P.s-1.15;if(Me>4.9||Me<-4.4)continue;let Re=Math.exp(-((Me-1.4)**2)*.62),me=Math.exp(-((Me+.56)**2)*1.38);le+=Re,F+=me,ee+=(me+.71*Re)*C.cx*.073}let de=rn(B*.93)*1.77,pe=3.22+.349*rn(B*2.37)+le*.31-F*.424,ye=-P.s-12.7-.9*vi(B*1.56)+F*1.99-le*.66,Ie=ae?1.91:1.84,Qe=.184*rn(B*.76)+ee-de*.055;if(P.cleared){k||(k={t:B,x:de,y:pe,z:-P.s-6.57});let C=(B-k.t)*1.042;if(!H){A(k.x,k.y,k.z,C,5.82,ae);for(let Me of[-1,1])A(k.x+3.63*Me,k.y+.27*Me,k.z+1.46,C-.143,3.466,!ae);K=.36*Math.exp(-C*5.8)}}else{if(ae){D("Owl",de,pe,ye,Ie,Qe,.093*rn(B*2.9),.18);for(let C of[-1,1]){let Me=.39*rn(B*4.76)+.04+.44*le-.26*F;D("Wing",de+C*Ie*.814,pe+.112,ye-.08-C*Qe,C*Ie,Qe,Me*C,.084,Ie,Ie),e(1,de+.86*C,pe+.29,ye+1.63,1.91,16741142,.74)}}else{D("Wyrm",de,pe,ye,Ie,Qe,.11*rn(B*2.3),.193+.131*F-.14*le);for(let C=0;C<21;C++){let Me=C*.324,Re=1-.031*C,me=de+(.8+Me*.47)*1.74*rn(B*1.43-Me),xe=pe+.82*Me*vi(B*1.23-Me*.82);D("Scale",me,xe,ye-1.26-C*1.36,1.62*Re,.71*vi(B*1.43-Me),.24*rn(B-Me),-.31*vi(B-Me))}for(let C of[-1,1])e(1,de+.93*C,pe+.15,ye+1.49,1.71,1620735,.89)}for(let C of Z){if(C.i!==P.stage)continue;let Me=C.s-P.s;if(Me<-6||Me>13)continue;let Re=Ni(de+rn(Qe)*(ae?1.72:2.49),pe-(ae?.31:1.02),ye+(ae?1.76:2.41)),me=Ni(C.cx,.176,-C.s),xe=ae?16734986:4771839;if(Me>1.15){v(me.x,.081,me.z,1.18+.09*vi(B*12),xe,.93),v(me.x,.083,me.z,.841,16733479,.88);for(let Te=0;Te<18;Te++){let Ne=Te*.349;e(1,me.x+1.03*vi(Ne),.131,me.z+.55*rn(Ne),.51,16726037,.841)}let Ge=Ve((6-Me)*.232,0,1);if(e(1,Re.x,Re.y,Re.z,Ge*4.2,xe,.88),!H&&Ge>0){e(0,Re.x,Re.y,Re.z,Ge*.75,16776419,.99);for(let Te=0;Te<22;Te++){let Ne=(B*1.82+Oe(Te))%1,Je=(1-Ne)*1.8,tt=Te*2.4+Ne*1.25;e(0,Re.x+Je*vi(tt),Re.y+Je*rn(tt),Re.z+.36*Je,.14,xe,Ge*Ne)}}}else{W.has(C.s)||W.set(C.s,{time:B-Ve((1.15-Me)/Math.max(2,P.vs),0,.46),x:C.cx});let Ge=B-W.get(C.s).time;if(!H&&Ge>=0&&Ge<.69){let Te=Math.exp(-Ge*5.8),Ne=3.85*(1-Math.exp(-Ge*6.1));if(t.impact.value.set(me.x,me.z,Te,+ae),v(me.x,.115,me.z,Ne,xe,Te*.96),Ge<.32)for(let Je=0;Je<5;Je++){let tt=Je*1.257+C.s,R=Ni(me.x+vi(tt)*Ne,.116+Oe(Je+C.s)*.36,me.z+rn(tt)*Ne);I(me,R,B,Je+C.s,ae?T:y,.014+.018*Te,!0)}}!H&&Me>-.65&&Ge<.355&&(I(Re,me,B,C.s,ae?T:y,.094),e(1,me.x,.74,me.z,3.427,xe,.89),K=Math.max(K,.26*Math.exp(-Ge*12))),v(me.x,.075,me.z,1.014,xe,.91),H?e(1,me.x,.45,me.z,1.92,xe,.91):A(me.x,.48,me.z,Ge*1.6,1.76,ae)}}}if(J&&!H){let C=B%2.8;if(C<.435){let Me=Math.floor(B/2.8)%2?1:-1;I(Ni(Me*11,12,-P.s-23),Ni(Me*6.9,-1,-P.s-16),B,7,y,.124),K=Math.max(K,.294*Math.exp(-C*8))}for(let Me=0;Me<113;Me++){let Re=-P.s+3-Oe(Me-364)*13,me=Oe(Me+14)*6-3,xe=(B*1.63+Oe(Me))%1;if(xe<.182){let Ge=xe*(3.4-17.52*xe);e(0,me-xe*.7,.061+Ge,Re,.043,11922943,.94),e(0,me+xe*.47,.054+.76*Ge,Re+xe*.34,.037,15137535,.84)}}}}return t.storm.value.set(+J,K,0),h.setDrawRange(0,w),d.visible=!!w,g.needsUpdate=x.needsUpdate=!0,ce&&!H?W:$}}function fg(){let e=new Float32Array(262144),t=24707,n=o=>o*o*(3-2*o);for(let o=4;o<=64;o*=2){let a=Float32Array.from({length:o*o*o},()=>((t=Math.imul(t,1664525)+1013904223|0)>>>0)/4294967296-.5),c=o-1,l=.88*(4/o)**.94;for(let f=0,h=0;f<64;f++){let u=f*o/64,p=Math.floor(u),g=n(u-p);for(let x=0;x<64;x++){let m=x*o/64,d=Math.floor(m),w=n(m-d),M=(d+o*p)*o,y=((d+1&c)+o*p)*o,T=(d+o*(p+1&c))*o,E=((d+1&c)+o*(p+1&c))*o;for(let I=0;I<64;I++,h++){let U=I*o/64,b=Math.floor(U),v=n(U-b),A=b+1&c;e[h]+=l*((1-g)*((1-w)*(a[M+b]*(1-v)+a[M+A]*v)+w*(a[y+b]*(1-v)+a[y+A]*v))+g*((1-w)*(a[T+b]*(1-v)+a[T+A]*v)+w*(a[E+b]*(1-v)+a[E+A]*v)))}}}}let s=new Uint8Array(4096*64*2);for(let o=0;o<e.length;o++){let a=o&63,c=o>>6&63,l=o>>12,f=h=>e[(a-h&63)+64*(c+h&63)+4096*(l-h&63)];s[2*o]=Ve((.5+e[o])*255,0,255),s[2*o+1]=Ve((.5+2.38*(e[o]-.6*f(1)-.4*f(3)))*255,0,255)}let r=new Ps(s,64,64,64);return r.format=Ar,r.magFilter=r.minFilter=pn,r.wrapS=r.wrapT=r.wrapR=Ii,r.needsUpdate=!0,r}function xu(i,e,t){let n=new zn,s=new kn(-1,1,1,-1,0,2),r=new Pt(4,4,{depthBuffer:!1}),o={storm:{value:new V},volume:{value:fg()},axes:{value:new Xe},origin:{value:new V},clock:{value:0},zone:{value:new V(1,0,0)},aspect:{value:new Ye}},a=new xt({uniforms:o,depthWrite:!1,depthTest:!1,vertexShader:"varying vec2 p;void main(){p=position.xy;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`
  precision highp sampler3D;
  uniform sampler3D volume;
  uniform vec3 origin,zone,storm;
  uniform vec2 aspect;
  uniform mat3 axes;
  uniform float clock;
  varying vec2 p;
  float hash(vec2 p){return fract(52.982*fract(dot(p,vec2(.06711056,.00583715))));}
  vec3 palette(vec3 a,vec3 b,vec3 c){return a*zone.x+b*zone.y+c*zone.z;}
  void main(){
   vec3 ray=normalize(axes*vec3(p*aspect,-1.));
   vec3 sun=normalize(vec3(-.282,.042,-1.));
   float h=ray.y;
   float d=distance(ray,sun);
   float hgt=smoothstep(-.23,.205,h);
   vec3 high=palette(vec3(.087,.623,.812),vec3(.034,.079,.276),vec3(.037,.167,.354));
   vec3 horizon=palette(vec3(.89,.944,.797),vec3(.68,.274,.51),vec3(.955,.643,.735));
   vec3 sky=mix(horizon,high,smoothstep(-.16,.113,h));
   sky+=vec3(.79,.353,.06)*exp(-d*5.6)*zone.x;
   sky+=vec3(.25,.07,.025)*exp(-d*12.)*(1.-zone.y);
   sky+=vec3(.87,.757,.56)*(1.-zone.y)*smoothstep(.0,.009,.037-d);
   sky+=vec3(1.,.55,.21)*(1.-zone.y)*.068/(.26+14.*d);
   vec2 projected=ray.xy/max(.23,-ray.z);
   vec2 star=projected*88.;
   float sparkle=hash(floor(star));
   sky+=step(.969,sparkle)*.744*exp(-length(fract(star)-.5)*9.)*(zone.y+zone.z)*hgt*(.7+.3*sin(370.*sparkle+clock*2.));
   float moon=distance(ray,normalize(vec3(.311,.064,-1.)));
   float inner=distance(ray,normalize(vec3(.292,.076,-1.)));
   sky+=zone.y*(vec3(.38,.55,.89)*exp(-moon*19.)+vec3(1.,.798,.514)*smoothstep(.0,.004,.057-moon)*smoothstep(.058,.063,inner));
   float ribbon=sin(projected.x*8.+1.+sin(projected.x*4.)+clock*.08);
   float band=h-.031-.045*ribbon-.041*sin(projected.x*5.);
   sky+=zone.z*vec3(.06,.71,.48)*exp(-abs(band)*14.)*(.76+.21*sin(195.*projected.x+clock)+.06*cos(projected.x*337.));
   vec3 shadow=palette(vec3(.241,.468,.558),vec3(.105,.128,.392),vec3(.22,.314,.681));
   vec3 mid=palette(vec3(.82,.891,.852),vec3(.387,.338,.656),vec3(.662,.686,.94));
   vec3 light=palette(vec3(1.,.958,.836),vec3(.945,.658,.677),vec3(1.,.88,.882));
   vec3 sum=vec3(0.);float trans=1.;
   vec3 eye=origin+vec3(clock*.83,0.,0.);
   float noise=hash(gl_FragCoord.xy);

   for(int i=0;i<34;i++){
    float a=(float(i)+.32*noise);
    float dist=10.+a*(1.26+.079*a);
    vec3 at=eye+dist*ray;
    float bank=smoothstep(8.,44.,abs(at.x));
    float thick=1.-smoothstep(.12,1.12,abs(at.y+15.)/(16.+bank*21.));
    float mask=bank*.54+smoothstep(4.,25.,-at.y)*.43;
    if(thick<.025||mask<.024)continue;
    vec3 tc=(at+vec3(12.78,8.23,37.66))*vec3(.015,.018,.014);
    vec2 n=texture(volume,tc).rg;
    float density=thick*.32+n.r*.785+mask*.56-.893;
    if(density>-.085){
     float detail=texture(volume,tc*3.28).r;
     density+=(detail-.5)*.21;
     float opacity=smoothstep(0.,.26,density)*.92;
     float exposure=clamp(.485+1.14*(n.g-.5)+at.y*.009-.39*density+.24*exp(-3.1*d),.0,1.);
     vec3 cloud=mix(shadow,mid,smoothstep(.0,.53,exposure));
     cloud=mix(cloud,light,smoothstep(.45,.96,exposure));
     cloud+=vec3(.35,.151,.027)*exp(-d*4.)*zone.x;
     cloud=mix(cloud,horizon,.22*smoothstep(52.,144.,dist));
     sum+=cloud*trans*opacity;
     trans*=1.-opacity;
     if(trans<.017)break;
    }
   }
   sky=mix(sky,shadow,smoothstep(.22,.73,-h)*.91);
   vec3 rgb=sum+trans*sky;
   rgb+=zone.x*(vec3(.155,.1,.05)*exp(-d*12.)+vec3(.6,.57,.47)*(1.-smoothstep(.03,.034,d)));
   if(storm.x>0.){
    vec2 cloud=texture(volume,vec3(ray.xy*vec2(.7,1.4)+vec2(clock*.013,.8),ray.z*.52+clock*.008)).rg;
    vec3 thunder=vec3(.012,.034,.133)+vec3(.236,.348,.47)*smoothstep(.04,.95,cloud.x+.172*cloud.y);
    thunder+=vec3(.06,.119,.106)*(1.-smoothstep(-.14,.112,h));
    rgb=mix(rgb,thunder,.81*storm.x);
   }
   rgb+=storm.y*vec3(.47,.66,1.);
   gl_FragColor=vec4(rgb+.02*(noise-.5),1.);
 }`});n.add(new ut(new nn(2,2),a));let c=new ut(new nn(2,2),new xt({uniforms:{cloud:{value:r.texture}},depthTest:!1,depthWrite:!1,vertexShader:"varying vec2 tc;void main(){tc=uv;gl_Position=vec4(position.xy,1.,1.);}",fragmentShader:"varying vec2 tc;uniform sampler2D cloud;void main(){gl_FragColor=texture2D(cloud,tc);}"}));c.layers.enable(1),c.frustumCulled=!1,c.renderOrder=-100,e.add(c);let l=o.zone.value,f=new V,h=-1,u=-1;return(p,g,x,m,d,w,M)=>{o.storm.value.copy(M),f.set(+(m===0),+(m===1),+(m===2)),h===-1||w?l.copy(f):l.lerp(f,1-Math.exp(-x*3.6));let y=Math.round(405*d/Math.sqrt(Math.max(1,t.aspect/1.7))),T=Math.round(y*t.aspect);if((T!==r.width||y!==r.height)&&(r.setSize(T,y),u=-1),g>=u&&m===h&&!p.loss&&M.y<.04&&g-u<(d<.8?.067:.034))return;u=g,h=m;let E=Math.tan(t.fov*Math.PI/360);t.updateMatrixWorld(),o.axes.value.setFromMatrix4(t.matrixWorld),o.aspect.value.set(t.aspect*E,E),o.origin.value.copy(t.position),o.clock.value=w?0:g,i.setRenderTarget(r),i.render(n,s),i.setRenderTarget(null)}}function _u(i,e,t,n,s){let r=n<.94,o=r||s<.85,a=t===2,c=["Citadel","TeaHouse","IcePalace"][t],l=a?"Evergreen":t===1?"Blossom":"Fir";if(a)for(let f=Math.floor(e.s/42);f<=e.s/42+2;f++)for(let h of[-1,1])i("Alps",h*(67+Oe(f+h)*15),-27,-f*42-76,20,f*.7,0,0,21+Oe(f)*7,17);for(let f of[1,-1]){let h=f<0?28:0,u=Math.floor((e.s-h-42)/68);for(let p=u;p<=u+3;p++){let g=-62-p*68-h,x=11.8+Oe(20*p+f)*2;if(g>-e.s+10||g<-e.s-127||Math.abs(-e.s-g)<(r?58:15))continue;let m=f*(42.6+Oe(p*18)*4),d=-6.25+Oe(p*44+f)*3,w=.67*p;if(i("Islet",m,d,g,x,w,0,0,x*.99,x*.86),i(c,m,d+.27,g,x*.701,w,0,0,x*(t===1?.58:.64),x*.74),t===1)for(let y of[-1,1])i(c,m+f*y*x*.55,d,g-3.8,3.66,.1,0,0,4.3,3.66);for(let y=0;y<(t?7:o?6:12);y++){let T=y*2.4,E=m+x*.868*Math.cos(T),I=g+x*.76*Math.sin(T);i(l,E,d+.02,I,(a?3.82:t?2.32:3.6)+Oe(5*y+p)*3.16,T)}i("Viaduct",m+f*19,d+.68,g+3,12,-.22*f,0,0,9.4,8),i("Cascade",m-f*x*.46,d+.52,g+x*.971,1.8,-f*.37,0,0,x*2.41,7);let M=m-f*(7.2+Oe(p)*3);i("Islet",M,d-3.84,g-24,5.3,2.9),i(c,M,d-3.72,g-24,3.9,1),i("Cascade",M,d-3.64,g-18.02,.85,0,0,0,11,1)}}for(let f=Math.floor(e.s/19);f<=e.s/19+3;f++){let h=f%2===0?-1:1,u=-f*19-21,p=h*(r?8.6+Oe(f)*2:14.95+2.1*Oe(f+5)),g=-5.51+Oe(49*f)*1.54;if(Math.abs(p-e.x)-5>(-e.s-u+6)*n*.61)continue;let x=3.52+Oe(f+2)*.64;if(i("Islet",p,g,u,x,f+.32,0,0,4.9,3.27),t)i(l,p,g,u,4.73+Oe(49*f)*1.67,f*.81),i(l,p-1.96,g,u-1,2.11,f+.4);else{let m=5.98+1.74*Oe(42*f);i("Maple",p-h*.82,g,u+1.05,m,f*2.4-.28,0,0,m*.972,m),i("Fir",p+h*2.04,g,u-1.6,6.2+Oe(f)*1.58,f),i("Fir",p-h*1.48,g,u-1.97,3.2+Oe(f*3)*1.8,f*.27),o||i("Oak",p+h*1.83,g,u+1.32,2.63,f*.17)}}}var yu=`
uniform sampler2D scales,gilt,plumage,marble,bark;
uniform vec4 expression;
uniform float wind;
uniform sampler2D cliff_side_Diffuse,cliff_side_nor_gl,mossy_rock_Diffuse,mossy_rock_nor_gl;
uniform sampler2D fabric_leather_02_nor_gl,knitted_fleece_nor_gl;
float saturate1(float x){return clamp(x,0.,1.);}
float mottling(vec2 uv){
 vec2 b=floor(uv),t=fract(uv);t=t*t*(3.-2.*t);
 return mix(mix(grain(b),grain(b+vec2(1,0)),t.x),mix(grain(b+vec2(0,1)),grain(b+1.),t.x),t.y);
}
vec3 triSample(sampler2D tex,vec3 p,vec3 m){
 return texture2D(tex,p.zy).rgb*m.x+texture2D(tex,p.xz).rgb*m.y+texture2D(tex,p.xy).rgb*m.z;
}
vec3 detailNormal(vec3 N,vec3 pos,vec2 uv,vec2 delta){
 vec3 dx=dFdx(pos),dy=dFdy(pos);
 vec2 du=dFdx(uv),dv=dFdy(uv);
 vec3 a=cross(dy,N),b=cross(N,dx);
 vec3 T=a*du.x+b*dv.x,B=a*du.y+b*dv.y;
 float s=inversesqrt(max(1.e-21,max(dot(T,T),dot(B,B))));
 return normalize(N+(delta.x*T+delta.y*B)*s);
}
float pad(vec2 p,vec2 radii){
 vec2 r=p/radii;return exp(-dot(r,r));
}
float line(vec2 p,vec2 a,vec2 b){
 vec2 v=b-a;return length(p-a-v*clamp(dot(p-a,v)/dot(v,v),0.,1.));
}
vec3 muzzle(vec3 col,vec3 pos,float detail){
 vec2 p=vec2(abs(pos.x),pos.y-.145);
 float joy=expression.x,shock=expression.y,ouch=expression.z;
 float cheek=pad(p-vec2(.219,.01),vec2(.076,.046));
 col=mix(col,vec3(1.,.505,.295),cheek*(.615+joy*.17+detail*.21));
 float spots=min(length(p-vec2(.185,.009)),min(length(p-vec2(.216,.021)),length(p-vec2(.242,.004))));
 col=mix(col,vec3(.63,.29,.138),.72*(1.-smoothstep(.003,.009,spots)));
 col+=.028*pad(p-vec2(.043,.002),vec2(.073,.049));
 col*=1.-.107*pad(p-vec2(.135,.103),vec2(.083,.097));
 col*=1.-.17*pad(p-vec2(.002,.012),vec2(.049,.023));
 if(p.x<.106 && abs(p.y)<.081){
  float width=.067+joy*.018-shock*.032-ouch*.017;
  float x=clamp(p.x/width,0.,1.);
  float joinY=-.012+ouch*.004;
  float upper=joinY+sin(x*3.14159)*mix(-.011,.007,max(shock,ouch))+(.006+joy*.008-ouch*.027)*x*x;
  float aperture=(.005+.051*joy+.047*shock+.009*ouch)*sqrt(max(0.,1.-x*x));
  float bottom=upper-aperture;
  float d=length(vec2(max(0.,p.x-width),p.y-clamp(p.y,bottom,upper)));
  d=min(d,line(p,vec2(0.,.01),vec2(0.,joinY)));
  float aa=clamp(.54*fwidth(p.y),.002,.008);
  float mask=1.-smoothstep(.005-aa,.005+aa,d);
  vec3 inner=mix(vec3(.156,.051,.084),vec3(.37,.124,.126),smoothstep(-.04,.002,p.y));
  float tongue=1.-smoothstep(.026,.033,length((p-vec2(.008,-.068))*vec2(.68,1.)));
  inner=mix(inner,vec3(1.,.42,.369),tongue*smoothstep(.002,.012,p.y-bottom));
  float teeth=(1.-smoothstep(.011,.016,abs(p.x-.013)))*(1.-smoothstep(.01,.015,abs(p.y-upper+.005)));
  inner=mix(inner,vec3(1.,.984,.895),teeth*joy*smoothstep(.001,.006,upper-p.y));
  col=mix(col,inner,mask);
 }
 return col;
}`,Mu=`
 #if defined(DRAGON) || defined(OWL) || defined(CRAFT)
   vec3 axis=pow(abs(normalize(localN)),vec3(6.));
   axis/=max(.001,axis.x+axis.y+axis.z);
   vec3 coord=vec3(local.xy,-local.z);
   float warmth=base.r-base.b;
   bool metal=warmth>.105 && base.g>.17 && base.r>base.g*1.08;
   float scaleMask=0.;
   float feather=0.;
   vec3 pattern=triSample(gilt,coord*.54,axis);
   #ifdef DRAGON
    scaleMask=step(.186,base.g)*step(.14,base.b-base.r)*(1.-step(.94,shine));
    vec3 skin=triSample(scales,coord*vec3(.42,.41,.45),axis);
    pattern=mix(pattern,skin,scaleMask);
   #endif
   #ifdef OWL
    feather=(1.-step(.42,shine))*step(.2,base.r);
    vec3 quill=triSample(plumage,coord*.493,axis);
    pattern=mix(pattern,quill,feather);
   #endif
   #ifdef CRAFT
    vec3 slab=triSample(marble,coord*.47,axis);
    vec3 grainWood=triSample(bark,coord*vec3(.71,.22,.71),axis);
    if (!metal)pattern=mix(grainWood,slab,smoothstep(.28,.55,base.b));
   #endif
   float rough=dot(pattern,vec3(.27,.6,.13));
   vec3 dx=dFdx(P),dy=dFdy(P);
   vec3 aa=cross(dy,N),bb=cross(N,dx);
   float det=dot(dx,aa);
   vec3 slope=(dFdx(rough)*aa+dFdy(rough)*bb)*sign(det);
   vec3 M=normalize(max(abs(det),.000001)*N-(.026+.009*scaleMask)*slope);
   vec3 env=reflect(-V,M);
   float direct=max(dot(M,L),0.);
   float gleam=pow(max(0.,dot(M,H)),48.);
   float polish=smoothstep(.46,.89,env.y);
   float etch=smoothstep(.35,.86,rough);
   if(shine<.952){
    if(scaleMask>.5){
      vec3 peacock=vec3(.11,.57,.78)+vec3(.195,.34,.223)*pow(f,1.4);
      vec3 blue=mix(base,pattern,.62)*(.58+rough*1.6);
      vec3 iridescence=peacock*(.065+.38*polish+pow(f,2.)*.52);
      col=blue*(.82+.26*M.y+direct*sun*.94)+iridescence*(.34+rough*1.24);
      col+=vec3(.24,.897,1.)*(smoothstep(.411,.733,rough)*.61+.53*gleam);
      N=M;
    }else if(feather>.5){
      col=col*(.54+1.47*rough)+sun*(direct*.081+gleam*.52)*pattern;
      col+=pattern*(.115+.21*rim);
    }else if(metal){
      vec3 bronze=mix(base,pattern,.385);
      float band=pow(max(0.,1.-abs(env.y-.39)),12.);
      col=bronze*(.4+.29*M.y+.31*polish+direct*.73+.42*etch)*(.53+.61*etch);
      col+=sun*vec3(1.,.85,.52)*(.16*rim+gleam*.83+band*.43)*(.4+etch);
      col+=vec3(.16,.046,.012);
      N=M;
    }
    #ifdef CRAFT
    else{
      float stone=smoothstep(.28,.55,base.b);
      col*=mix(.74+rough*.937,.195+1.03*rough,stone);
      col+=stone*(.34*sun*gleam+.081*polish)+.048*direct;
    }
    #endif
   }
 #endif
 #ifdef ROCK
  vec3 weights=pow(abs(N),vec3(4.));weights/=max(.01,weights.x+weights.y+weights.z);
  vec3 p=P*vec3(.21,.18,.21);
  float patchiness=mottling(P.xy*.53+P.z*.37);
  float greenery=smoothstep(.85,1.17,base.g/(base.r+.004))*.65+.45*smoothstep(-.59,.17,local.y+.31*patchiness-.13+.095*N.y);
  float moss=saturate1(greenery);
  vec3 stone=triSample(cliff_side_Diffuse,p,weights);
  vec3 lichen=triSample(mossy_rock_Diffuse,p*1.38,weights);
  vec3 rockN=triSample(cliff_side_nor_gl,p,weights);
  vec3 mossN=triSample(mossy_rock_nor_gl,p*1.38,weights);
  vec2 slope=mix(rockN,mossN,moss).rg-.5;
  vec3 perturbed=normalize(N+vec3(slope.x,slope.y,slope.x*.79)*1.73);
  float sunward=max(0.,dot(perturbed,L));
  float cracks=smoothstep(.21,.598,stone.r);
  vec3 color=mix(stone*vec3(.715,.812,.804)*(.77+.29*cracks),lichen*vec3(.83,1.17,.61),moss);
  color*=.62+base*1.16;
  vec3 light=vec3(.5,.567,.648)+.27*perturbed.y+1.18*sun*sunward;
  col=color*light*ambient+.046*vec3(.69,.94,1.)*pow(f,2.);
  if(shine>.05){
   col=base*(.71+1.08*sunward+.42*N.y+patchiness*.37);
   col+=sun*.065*max(0.,dot(-N,L));
  }
  col*=.7+.3*smoothstep(-1.2,.0,local.y);
 #endif
 #ifdef WATER
  float streaks=mottling(vec2(P.x*9.+P.z*4.,P.y*.53+wind*3.));
  float froth=mottling(vec2(P.x*5.,P.y*.96+wind*5.));
  col=mix(vec3(.138,.543,.565),vec3(.771,1.,.986),streaks*.74+froth*.46);
  col+=.34*pow(froth,3.)+.29*pow(streaks,5.);
 #endif
 #if defined(BAKED) || defined(CANDY)
  vec2 uv=local.xy+local.z*vec2(.736,.437);
  vec2 rough=texture2D(fabric_leather_02_nor_gl,uv*.72).rg-.5;
  float variation=mottling(uv*19.)-.5;
  float fine=mottling(uv*107.)-.5;
  vec3 R=reflect(-V,N);
  #ifdef BAKED
   float shell=smoothstep(.096,.136,abs(local.y));
   float speck=grain(floor(uv*262.));
   float pit=smoothstep(.13,.41,fine);
   vec3 M=detailNormal(N,P,uv,rough*2.2*shell);
   float porous=1.+(.16*variation+fine*.148+speck*.076-.262*pit)*shell;
   vec3 cream=vec3(1.,.947,.773)*(.938+.054*cos(local.y*91.));
   col=mix(cream,base,shell)*porous*(vec3(.58,.585,.63)+.227*M.y+.66*max(dot(M,L),0.)*sun);
   col*=.825+.17*smoothstep(.096,.19,abs(local.y));
   col+=.153*sun*pow(f,2.);
  #else
   bool cocoa=base.r>base.g*1.64&&base.r<.82&&shine<.31;
   vec3 M=detailNormal(N,P,uv,rough*(cocoa?.35:.17));
   R=reflect(-V,M);
   if(shine<.44){
    vec3 tint=mix(vec3(.86,.908,1.),sun,.5+.5*M.y);
    float direct=clamp(dot(M,L)*.66+.34,0.,1.);
    float gloss=pow(max(0.,dot(M,H)),cocoa?46.:92.);
    float softbox=pow(max(0.,dot(R,normalize(vec3(-.39,.72,.72)))),23.);
    col=base*(.69+.246*M.y+.58*sun*direct+variation*.068+fine*.057);
    col+=tint*(.44*gloss+.14*softbox+.226*rim+.065*smoothstep(.06,.42,R.y));
    col+=.079*vec3(1.,.899,.623)*pow(max(.0,M.y),4.);
    col+=.068*sun*smoothstep(.73,.914,spec);
    if(cocoa)col*=.875+.14*smoothstep(-.46,-.06,local.y);
   }
  #endif
 #endif
`;function bu(){let i=ART.mesh,e=new DataView(i.buffer),t={},n=0;for(;n<e.byteLength;){let s=String.fromCharCode(...i.slice(n,n+16)).replaceAll("\0",""),r=new V(...new Float32Array(i.buffer,n+16,3)),o=e.getUint32(n+28,!0),a=e.getUint32(n+32,!0);n+=36;let c=new Float32Array(o*3),l=new Int8Array(o*3),f=new Uint8Array(o*4);for(let u=0;u<o;u++,n+=20){for(let p=0;p<3;p++)c[u*3+p]=e.getFloat32(n+4*p,!0),l[u*3+p]=e.getInt8(n+12+p);f.set(i.subarray(n+16,n+20),4*u)}let h=new Et;h.setAttribute("position",new rt(c,3)),h.setAttribute("normal",new rt(l,3,!0)),h.setAttribute("paint",new rt(f,4,!0)),h.setIndex(new rt(new Uint16Array(i.buffer,n,a),1)),n+=2*a+a%2*2,h.userData.pivot=r,t[s]=h}return t}function Su(i,e,t){let n=document.createElement("canvas");n.width=i,n.height=e;let s=n.getContext("2d");t(s,n);let r=new yr(n);return r.anisotropy=4,r}function wu(){return Su(1536,1536,i=>{i.textAlign="center",i.textBaseline="middle";for(let e=0;e<=Fa.length;e++){if(e===52){let n=e%8*192+96,s=Math.floor(e/8)*192+96;i.strokeStyle="#fff",i.lineWidth=16,i.lineCap="round",i.lineJoin="round";for(let r of[-18,23])i.beginPath(),i.moveTo(n-44,s+r+13),i.lineTo(n,s+r-18),i.lineTo(n+44,s+r+13),i.stroke();continue}let t=Fa[e];i.fillStyle="white",i.font=e>39?'bold 93px "Arial Unicode MS", "Apple Symbols", sans-serif':"565 99px Dm, sans-serif",i.fillText(t,e%8*192+96,Math.floor(e/8)*192+96,138)}})}function Ba(i){return Su(128,128,e=>{if(i==="star")e.fillStyle="#fff",e.beginPath(),e.moveTo(64,0),e.bezierCurveTo(72,48,72,57,118,64),e.bezierCurveTo(72,71,72,80,64,128),e.bezierCurveTo(56,80,56,71,10,64),e.bezierCurveTo(56,57,56,48,64,0),e.fill();else if(i==="petal")e.fillStyle="#fff",e.beginPath(),e.ellipse(64,64,36,59,.58,0,Math.PI*2),e.fill();else{let t=e.createRadialGradient(64,64,0,64,64,64);for(let[n,s]of[[0,1],[.16,.68],[.38,.32],[.73,.068],[1,0]])t.addColorStop(n,"rgba(255,255,255,"+s+")");e.fillStyle=t,e.fillRect(0,0,128,128)}})}function Kt(i,e=!1,t=""){return new xt({uniforms:i,defines:e?{CAP:1}:["ROCK","WATER","CANOPY"].includes(t)?{[t]:1,FAR:1}:t?{[t]:1}:{},side:kt,vertexShader:`
 attribute vec4 paint;
 uniform float wind;
 varying vec3 n,P,local,localN;
 varying vec4 dye;
 #ifdef CAP
 attribute vec4 glaze,walls;
 attribute vec3 code;
 varying vec3 label; varying vec4 wallTop; varying float keyHeight;
 #endif
 void main(){
  localN=normal; local=position;vec4 p=vec4(position,1.);vec3 norm=normal;
  #ifdef CAP
   if(code.y>1.5){

    p.x=(position.x+sign(position.x)*(code.y-1.)*.5*smoothstep(0.,.236,abs(position.x)))/code.y;
    local.x=p.x;
    float top=smoothstep(-.27,-.005,position.y);
    p.y+=top*(.035-.384*position.x*position.x-.39*position.z*position.z);
    norm=mix(norm,vec3(0.,1.,position.z*.21),smoothstep(.7,.952,normal.y)*top);
   }
  #endif
  #ifdef USE_INSTANCING
   p=instanceMatrix*p;mat3 mat=mat3(instanceMatrix);
   norm=mat*(norm/vec3(dot(mat[0],mat[0]),dot(mat[1],mat[1]),dot(mat[2],mat[2])));
  #endif
  #ifdef FAR
   if(paint.g>1.17*paint.r&&position.y>.22){
    p.x+=position.y*position.y*(.033*sin(wind*1.81+p.z*.33)+.026*sin(wind*2.23+p.x*.39));
   }
  #endif
  vec4 w=modelMatrix*p;P=w.xyz;
  n=normalize(mat3(modelMatrix)*norm);
  dye=paint;
  #ifdef CAP
   dye=glaze;label=code;wallTop=walls;keyHeight=instanceMatrix[3].y;
  #endif
  gl_Position=projectionMatrix*viewMatrix*w;
 }`,fragmentShader:`
 varying vec3 n,P,local,localN;varying vec4 dye;
 uniform vec3 mist,ambient,sun;
 uniform vec4 impact;uniform vec3 paw,storm;uniform float mirrorPass;
 uniform sampler2D shadowTex;
 uniform mat4 shadowMat;
 #ifdef CAP
 varying vec3 label; varying vec4 wallTop; varying float keyHeight;
 uniform sampler2D atlas,rainGlass;uniform mat4 under;
 #endif
 float grain(vec2 p){return fract(52.982*fract(dot(p,vec2(.06711056,.00583715))));}
 ${yu}
 #ifndef FAR
 uniform sampler2D horizon;
 vec3 reflected(vec3 r,float bias){
   vec2 uv=clamp(.5+r.xy*vec2(.212,.37)/max(abs(r.z),.38),.008,.992);
   return texture2D(horizon,uv,bias).rgb;
 }
 #endif
 void main(){
  if(mirrorPass>.5&&P.y<0.)discard;
  vec3 N=normalize(n);vec3 V=normalize(cameraPosition-P);
  vec3 L=normalize(vec3(-.64,.88,-.56));
  float nl=dot(L,N);
  vec3 base=dye.rgb;
  float shine=dye.a;
  float f=1.-clamp(dot(V,N),0.,1.);
  vec3 H=normalize(L+V);float spec=clamp(dot(H,N),0.,1.);
  float rim=pow(f,3.);
  float depth=length(cameraPosition-P);
  vec3 col;
  #ifdef CAP
   float y=local.y;
   float up=smoothstep(.44,.865,N.y);
   float face=smoothstep(-.47,.014,y-.087*label.z);
   #ifdef FRAGMENT_KEY
    float fault=local.x+.24*local.z+.082*sin(18.*local.z+7.*y)+.036*sin(54.*local.z-27.*y);
    if(fault*wallTop.x<0.)discard;
    up=smoothstep(.44,.865,localN.y);
   #endif
   vec2 st=vec2(local.x*label.y,local.z);
   vec2 field=st+vec2(local.y*.62,local.y*.37);
   float fine=(grain(floor(field*277.))-.5);
   float tooth=grain(floor(field*161.))-.5;
   float fade=1.-smoothstep(4.,9.,depth);
   vec3 nf=normalize(N+vec3(tooth,0.,fine)*.041*fade);
   vec3 R=reflect(-V,nf);
   float edge=smoothstep(.258,.365,length(max(abs(local.xz)-.206,vec2(0.)))+.206);

   vec4 clearances=vec4(.5*label.y+st.x,.5*label.y-st.x,.5+st.y,.5-st.y)+.072;
   vec4 h=(wallTop-P.y+keyHeight+.052-.183*label.z)/clearances;
   #ifdef FRAGMENT_KEY
    h=vec4(-1.);
   #endif
   vec4 occ=smoothstep(vec4(-.08),vec4(1.43),h);
   vec4 toward=max(vec4(-N.x,N.x,-N.z,N.z),vec4(0.));
   float occlusion=clamp(dot(occ,vec4(.125)+.62*toward),0.,1.);
   float direct=1.-smoothstep(.46,1.28,max(h.x,h.z));
   float ao=mix(.41,1.,face)*(1.-.4*occlusion);
   float keyLight=max(dot(nf,L),0.);
   float skyLight=clamp(.5+.5*nf.y,0.,1.);

   vec3 bounce=mix(vec3(.156,.133,.107),vec3(.079,.068,.038),up);
   vec3 indirect=vec3(.251,.287,.333)+skyLight*vec3(.321,.327,.335);
   col=(base*(indirect+keyLight*vec3(.343,.32,.265)*direct)+bounce*.32)*ambient;
   col+=vec3(.08,.067,.031)*max(0.,-N.x)*face;
   col*=ao*(.89+.093*up);
   col+=vec3(.032,.031,.023)*(1.-face);
   float gloss=pow(max(0.,dot(nf,H)),46.);
   float fres=pow(1.-max(0.,dot(nf,V)),3.);
   vec3 window=normalize(vec3(-.32,.61,-1.));
   float box=pow(max(dot(R,window),0.),14.);
   float lip=pow(max(dot(R,normalize(vec3(.1,.94,.35))),0.),18.);
   float sheen=(.037+.33*fres)*(.25+smoothstep(-.19,.57,R.y))+.086*box;
   sheen+=gloss*.095+.107*lip+.206*edge*fres;
   sheen+=.17*pow(clamp(dot(R,normalize(vec3(.11,.958,-.26))),0.,1.),42.);
   sheen+=.082*edge*smoothstep(.06,.38,N.y)*(1.-smoothstep(.48,.87,N.y));
   sheen*=1.-.58*occlusion;
   col+=mix(vec3(.78,.906,1.),sun,box)*sheen*ao;
   col+=ao*(reflected(R,2.7)-.44)*(.075+.137*fres);
   col+=fade*(.032*tooth+.049*fine)*(.61+1.8*sheen);
   col+=vec3(.92,.449,.097)*label.z*((1.-up)*(.43+.53*(1.-face))+.18*edge+.036);
   #ifdef TYPEWRITER
   if(length(local.xz)>.36 && y>.012 && (shine>.5||label.y<1.1) && length(local.xz)<.422){
    float brass=1.-smoothstep(.006,.013,abs(length(local.xz)-.379));
    col=mix(col,vec3(.953,.72,.317)*(.88+spec*.37),brass*smoothstep(.013,.02,y));
   }
   #endif
   float nearPaw=length(P.xz-paw.xz);
   if(nearPaw<4.&&y>-.37){
    vec4 coords=shadowMat*vec4(P,1.);
    float occ=0.;
    vec2 uv=(coords.xy/coords.w)*.5+.5;
    for(int j=-1;j<=1;j++)for(int k=-1;k<=1;k++)
     occ+=texture2D(shadowTex,uv+vec2(float(j),float(k))*.0046).a;
    col*=1.-vec3(.35,.355,.217)*occ/9.;
    col*=1.-vec3(.54,.52,.39)*exp(-nearPaw*nearPaw*9.)/(1.+max(paw.y,0.)*3.);
   }
   vec2 uv=(vec2(mod(label.x,8.),7.-floor(label.x/8.))+.5+vec2(local.x*label.y,-local.z)*1.39)/8.;
   if(up>.9){
    float glyph=texture2D(atlas,uv).a;
    if(label.x==5.||label.x==9.){
     float dx=max(abs(st.x)-.071,0.);
     float nub=length(vec2(dx,st.y-.23));
     col*=1.-.31*(1.-smoothstep(.012,.027,nub));
     col+=.41*(1.-smoothstep(.009,.017,length(vec2(dx,st.y-.223))));
    }
    float bevel=texture2D(atlas,uv+vec2(0.,.00059)).a;
    float cut=1.-smoothstep(.29,.34,max(abs(local.x*label.y),abs(local.z))); glyph*=cut;col=mix(col,vec3(1.,.945,.8),.43*bevel*cut);
    vec3 ink=shine>.5?vec3(1.,.952,.826):vec3(.065,.139,.13);
    col=mix(col,ink,glyph);
   }

  #else
   vec3 diffuse=vec3(.632,.583,.698)+vec3(.23,.258,.21)*N.y;
   diffuse+=sun*(.53*max(0.,nl)+.16);
   col=base*diffuse*ambient;
   float illum=smoothstep(-.1,.75,nl);
   col+=vec3(.19,.051,.047)*illum;
   col+=vec3(.084,.09,.18)*pow(max(dot(N,normalize(vec3(1.,.24,.24))),0.),3.);
   col+=sun*(.65*pow(spec,19.)*(shine+.08)+(.06+.85*shine)*pow(spec,138.)+rim*(.23+.62*illum));
   if(shine>.35){
    vec3 R=reflect(-V,N);
    float glint=smoothstep(.40,.52,R.y)*(1.-smoothstep(.57,.78,R.y));
    col+=shine*(glint*.49+vec3(.48,.213,.035)*abs(R.x));
    col*=.82+.18*smoothstep(-.3,.2,R.y);
   }
   if(shine>.97)col=base*1.21+vec3(.1,.068,0.);
  #endif
  ${Mu}
  #ifndef FAR
   #ifndef CAP
   if(shine>.185 && shine<.97){
    vec3 refl=reflected(reflect(-V,N),shine>.58?.4:1.2);
    col=mix(col,col*.58+refl*.67,shine*.76+rim*.12);
   }
   #endif
  #endif
  #ifdef PIP

    float l=dot(N,normalize(vec3(-.44,.91,.37)));
    float soft=.21*smoothstep(-.42,-.28,l)+.19*smoothstep(.205,.285,l)+.12*smoothstep(.72,.84,l);
    vec3 toon=base*(vec3(.52,.503,.557)+soft)+sun*.028;
    if(shine<.33) col=mix(col,toon,.69);
    else col=mix(col,toon,.14);
    vec2 uv=(local.xy+vec2(local.z*.53,-.2*local.z));
    float fuzz=grain(floor(uv*vec2(287.,111.)))-.5;
    float grit=grain(floor(uv*346.))-.5;
    float weave=sin((uv.x-uv.y)*274.)*sin((uv.y+uv.x)*267.);
    bool fur=base.g>.69&&base.b>.57&&shine<.11;
    bool fabric=(base.r<.26&&base.g>.24)||(base.r>.76&&base.g<.39);
    if(fur) {
     col+=(.064*fuzz+.021*grit)+.078*pow(f,1.25);
     col+=vec3(.035,.031,.017);
    }else if(shine<.21){
     col*=1.+grit*.091+fuzz*.032;
     if(fabric)col+=.043*weave;
    }
    float id=floor(shine*255.+.5);
    if(id==32. && local.z<-.185) col=muzzle(col,local,grit);
    if(id==33.)col=base*(.88+.043*max(0.,N.y)+.066*fuzz);
    bool leather=base.r>.31 && base.g<.49 && base.b<.28 && base.g<base.r*.69;
    if(shine<.09&&(fabric||leather)){
      vec2 texcoord=uv*(fabric?.427:1.41);
      vec2 d=fabric?texture2D(knitted_fleece_nor_gl,texcoord).rg:texture2D(fabric_leather_02_nor_gl,texcoord).rg;
      vec3 fn=detailNormal(N,P,texcoord,(d-.5)*(fabric?1.94:2.27));
      col+=.34*(dot(fn,L)-nl)*vec3(.84,.83,.71);
      col+=.14*pow(clamp(dot(fn,H),0.,1.),22.);
    }
    if(shine<.95 && id!=33.) col+=sun*.27*smoothstep(.48,.86,f)*(.38+smoothstep(-.6,.43,nl));
    if(shine<.45 && id!=33.)col*=1.-.42*smoothstep(.8,.997,f);
  #endif
  #ifdef FAR
    float haze=smoothstep(22.,151.,depth);
    #if !defined(ROCK) && !defined(WATER) && !defined(CANOPY)
    if(base.g>base.r*1.12 && base.g>base.b*.86){
      col=base*(vec3(.39,.477,.52)+.2*N.y+.68*max(nl,0.))+vec3(.05,.044,.0);
      col+=sun*.135*smoothstep(.52,.87,nl);
      col+=.085*(grain(floor((P.xy+P.z*.72)*9.4))-.5);
    }else{
     vec3 surface=texture2D(cliff_side_Diffuse,(P.xy+.53*P.z)*.36).rgb;
     vec3 vein=texture2D(marble,(local.xy+local.z*.69)*.61).rgb;
     col*=mix(.65+.79*surface,.14+vein*1.05,step(.52,base.b));
    }
    #endif
    #ifdef CANOPY
     float brush=mottling((local.xy+local.z*.28)*vec2(29.,47.));
     float canopyLight=smoothstep(.14,1.12,local.y+.24*sin(6.*local.x-2.9*local.y));
     if(base.r>base.g*1.22 && base.g<.28){
       vec2 uv=vec2(local.x+local.z*.42,local.y)*vec2(11.,1.4);
       vec3 wood=texture2D(bark,uv*vec2(.12,.51)).rgb;
       col=(base*.66+.82*wood)*(.43+.18*N.y+sun*1.05*max(0.,nl));
       col+=.12*sun*pow(f,2.);
     }else{
       float faceLight=smoothstep(-.26,.86,nl);
       float light=.12+.54*canopyLight+.16*faceLight+.18*brush;
       vec3 shade=base*vec3(.37,.62,.64)+vec3(.0,.039,.109);
       vec3 tip=base*vec3(1.24,1.34,.87)+vec3(.083,.084,.03);
       col=mix(shade,tip,light)*ambient;
       col+=vec3(.154,.096,.023)*faceLight*canopyLight;
       col+=sun*.14*pow(f,2.)*canopyLight;
     }
    #endif
    float veil=clamp(.071+haze*.79+max(0.,-P.y-6.)*.014,0.,1.);
    col=mix(col*vec3(1.,.958,1.04),mix(mist*.72, mist*1.14, smoothstep(-18.,5.,P.y)),veil);
    col+=.04*sun*max(0.,N.y);

  #else
  float haze=smoothstep(8.,62.,depth);
  col=mix(col,mist,haze*.92);
  #endif
  if(storm.x>0.){
    col=mix(col,col*vec3(.49,.617,.781)+vec3(.021,.027,.058),storm.x);
    #ifdef CAP

     vec2 plane=P.xz;
     vec2 rings=plane*2.7;
     vec2 jitter=fract(rings)-.5;
     float seed=grain(floor(rings));
     float age=fract(seed*31.+wind*1.94);
     float r=length(jitter);
     float delta=r-age*.47;
     float capillary=sin(89.*delta)*exp(-abs(delta)*25.)*(1.-age);
     vec2 beads=plane*9.4;
     float q=grain(floor(beads));
     vec2 bead=fract(beads)-.5+vec2(q-.5,fract(q*183.6)-.5)*.5;
     float size=.068+.204*q;
     float w=1.-smoothstep(size-.045,size+.015,length(bead));
     w*=smoothstep(.29,.67,q)*(1.-smoothstep(4.9,10.,depth));
     vec2 slope=bead*w*2.86+normalize(jitter+.0001)*capillary*.115;
     vec3 water=normalize(mix(N,vec3(0.,1.,0.),.72)+vec3(slope.x,0.,slope.y));
     float bounce=pow(1.-clamp(dot(V,water),0.,1.),3.);
     vec3 reflectDir=reflect(-V,water);
     vec4 proj=under*vec4(P.x,.002,P.z,1.);
     vec2 sampleUV=.5+.5*proj.xy/proj.w+.294*water.xz;
     vec4 reflectedWorld=texture2D(rainGlass,clamp(sampleUV,.003,.997));
     vec3 environment=reflected(reflectDir,.81);
     vec3 reflectedSky=reflectedWorld.rgb+(1.-reflectedWorld.a)*environment*.872;
     col=mix(col,reflectedSky,up*(.204+.44*bounce+.064*w));
     float glint=pow(clamp(dot(water,normalize(vec3(.42,.53,-.721)+V)),.0,1.),89.);
     col+=up*(vec3(.136,.214,.259)*(bounce+glint)+(.27*max(0.,capillary)+.106*w));
     col+=up*(w*.67*smoothstep(.38,.84,dot(reflectDir,vec3(.3,.9,-.3)))+.16*pow(spec,41.));
    #endif
    #ifdef PIP
      col+=vec3(.092,.105,.148)*storm.x;
    #endif
  }
  #ifndef FAR
   vec3 electric=vec3(.19,.71,1.);
   vec3 heat=vec3(1.,.329,.037);
   #ifdef FRAGMENT_KEY
    float ember=(1.-smoothstep(.007,.054,abs(fault)))*abs(wallTop.x);
    col+=mix(electric,heat,wallTop.z)*(.34+ember*1.92+rim*.48)*exp(-wallTop.y*2.81);
    col+=.145*face;
   #endif
   if(impact.z>.001){
     vec3 fromHit=vec3(impact.x,.674,impact.y)-P;
     float intensity=impact.z*(.37+.87*max(0.,dot(N,normalize(fromHit))))/(.67+.52*dot(fromHit,fromHit));
     col+=mix(electric,heat,impact.w)*intensity*2.75;
   }
  #endif
  col+=storm.y*vec3(.19,.327,.46)*max(N.y,.11);
  col+=(grain(floor(gl_FragCoord.xy*.77))-.5)*.029;
  gl_FragColor=vec4(col,1.);
 }`})}var{sin:ct,cos:Sn}=Math;function sc(i,e){let t=new en,n=new en,s={},r=new en,o=new en;t.add(r),r.add(o),o.add(n),r.position.y=.565,o.position.y=-.565;function a(T,E){let I=i[T],U=new ut(I,e);U.position.copy(I.userData.pivot),E&&U.position.sub(i[E].userData.pivot),(E?s[E]:n).add(U),s[T]=U}a("Coat"),a("Head","Coat"),a("Collar","Coat"),a("Satchel","Coat");for(let T of["R","L"])a("Ear"+T,"Head"),a("Eye"+T,"Head"),a("Iris"+T,"Eye"+T),a("Brow"+T,"Head"),a("Arm"+T,"Coat"),a("Elbow"+T,"Arm"+T),a("Thigh"+T),a("Shin"+T,"Thigh"+T),a("Boot"+T,"Shin"+T);function c(T){let E=new Et,I=[],U=[],b=26;for(let L=0;L<=b;L++){let k=L===22||L===24?[255,183,68]:[242,76+T*24,24+T*12];for(let W=0;W<4;W++)if(U.push(...k,0),L>0&&W>0){let $=L*4+W;I.push($-5,$-4,$,$-5,$,$-1)}}let v=new rt(new Float32Array(12*(b+1)),3);E.setAttribute("position",v),E.setAttribute("paint",new rt(new Uint8Array(U),4,!0)),E.setIndex(I);let A=new ut(E,e);return A.frustumCulled=!1,s.Coat.add(A),(L,k,W)=>{for(let $=0;$<=b;$++){let Z=$/b,D=ct(L*(4+k*5)-Z*6+T);for(let P=0;P<4;P++){let B=P/3-.5,H=Z*(1-.23*T)*(1-($===b&&P!==0&&P!==3?.068:0)),J=-.17-H*(.598+.223*T-k*.21+ct(L*2+Z*2)*.069)+-B*.072,ce=.29+B*(.175-.037*T)+.013*ct(P*2)+H*(D*.108+k*.135+.13*W-.154-.26*T+.091*ct(H*5)),ae=.203+H*(.407+.11*T+k*.62)-B*.059+D*.035*H;v.setXYZ($*4+P,J,ce,ae)}}v.needsUpdate=!0,E.computeVertexNormals()}}let l=[c(0),c(1)],f=0,h=0,u=0,p=0,g=0,x=0,m=0,d=T=>Ve(T,0,1),w=T=>d(T)**2*(3-2*d(T)),M=T=>ct(d(T)*Math.PI);function y(T,E,I,U){let b=Math.hypot(T.vx,T.vs),v=T.crash,A=v?.age||0,L=1-Math.exp(-19*I);g=lt(g,Ve(b/2.4,0,1),L),x=lt(x,T.ground?0:1,L),f=b<.1&&T.ground&&!v?f+I:0;let k=T.fresh||f>2.35;if(T.fresh&&(p=2.17,g=x=m=0),k&&!T.fresh&&(p=lt(p,2.17,L*.17)),b>.12){let pe=Math.atan2(-T.vx,T.vs);p+=Math.atan2(ct(pe-p),Sn(pe-p))*L}v&&(p=lt(p,0,L*.7)),m=lt(m,-T.vx*.028,L),u=T.strides??u+b*I/(.48+.106*b);let W=(u-.2)*Math.PI,$=Sn(W),Z=ct(W),D=g*(1-x),P=ct(E*3.14),B=x*(v?0:1),H=v&&!v.drop?w(A/.18):0,J=v?.drop?w(A/.21):0,ce=M((E-T.landed)/.205)||0,ae=M((A-.63)/.21);if(t.position.set(T.x,T.y-.029-U,-T.s),t.rotation.y=p,r.rotation.set(0,0,0),r.position.y=.565,v)if(v.drop)r.rotation.set((v.side?2.25:1.62)*w(A/.49)+.15*ct(8*A),v.dir*.39*w(A/.75),v.dir*(.15+1.47*A)*J);else{let pe=w((A-.055)/.535),ye=w((A-.554)/.128);r.rotation.set(pe*1.59+.14*M((A-.08)/.44)-.22*ae,v.dir*pe*.63,v.dir*(.32*M(A/.65)+.128*pe)),r.position.y=.565-.231*ye+.056*ae}let K=(-.048+.122*(.5-.5*Sn(2*W)))*D;n.position.set(-.032*$*D,.009*P*(1-D)+K-.082*ce+.022*B,0),s.Coat.rotation.set(-.066-(.245+.073*Ve(b/10,0,1))*g+.045*Z*D-.144*ce+.063*B,.205*$*D,.092*$*D+m*.72+.018*ct(E*1.84)),s.Head.rotation.set(.165*g+.031*P+.116*B-.052*ct(W*2-.4)*D+.34*H-.15*ce,.164*ct(E*1.2)*(1-g)-$*D*.16,-.082*$*D+.029*Sn(E*2.3)),h=T.fresh?1:lt(h,k?1:0,L*(k?.19:.62)),s.Head.rotation.y=lt(s.Head.rotation.y,.64+.092*ct(1.56*E),h),s.Head.rotation.x=lt(s.Head.rotation.x,.141+ct(E*3)*.038,h),s.Head.rotation.z=lt(s.Head.rotation.z,.079+.052*Sn(2*E),h);let le=h*(.235+.765*w((Sn(1.17*E-1.12)-.15)/.72)),F=h*w((Sn(.95*E-2.47)-.949)/.045),ee=d(J+B*.53),de=h*w((ct(E*1.23+2.04)-.68)/.27);e.uniforms&&e.uniforms.expression.value.set(le,ee,H,Ve(.97-.4*g,0,1)),s.Head.rotation.y+=de*.295,s.Head.rotation.z-=F*.123+H*.18,s.Head.rotation.x-=.046*le+.085*J,s.Satchel.rotation.set(-.041-.21*(.5+.5*ct(W*2-.81))*D-.27*B-.13*ce,0,.152*Z*D),s.Collar.rotation.z=D*.076*ct(W-.44);for(let pe=0;pe<2;pe++){let ye=pe?"R":"L",Ie=pe?1:-1,Qe=1-.953*M((E+pe*.003+1.24)%3.68/.148),C=s["Iris"+ye];C.position.x=-de*.012+Ie*.002*le+H*.011*Sn(A*22),C.position.y=.004+ee*.007+ct(E*2.1)*.002+H*.009*ct(A*22),C.scale.setScalar(1-.18*ee),s["Eye"+ye].scale.y=v&&!v.drop&&A<.68?.081:lt(Qe,1.13,ee)*(1-.13*le)*(1-(pe?.13:.94)*F),s["Brow"+ye].position.y=.332+le*.011+ee*.012+Ie*de*.012-(pe?.009:-.008)*F-.009*g,s["Brow"+ye].rotation.z=Ie*((v?.drop?.29:H?-.37:.05)+.092*Sn(2.15*E));let Me=(u+pe)%2/2,Re=$*(pe?-1:1),me=s["Thigh"+ye],xe=s["Shin"+ye],Ge=s["Boot"+ye],Te=T.phaseLen||1.02,Ne=Ve(.145/Te,.086,.244),Je=d((Me-Ne)/(1-Ne)),tt=Te*Ne,R=Me<=Ne?lt(-tt,tt,Me/Ne):tt*Sn(Je*Math.PI)+.112*ct(2*Je*Math.PI),X=(.22*M(Je/.91)**1.45+.046*M((Je-.47)/.46))*D+.094,re=.331+n.position.y,he=Ve(re-X,.036,.268),ie=R*D,Pe=.144,ve=.119,O=Ve(Math.hypot(he,ie),.036,Pe+ve-5e-4),se=Math.acos(Ve((O*O-Pe*Pe-ve*ve)/(2*Pe*ve),-1,1)),q=Math.atan2(-ie,he)+Math.atan2(ve*ct(se),Pe+ve*Sn(se)),oe=-se,be=-q-oe-1.31*M(Je/.7)*D+.19*M((Je-.65)/.35)*D;if(q=lt(q,.32+Ie*.79,B),oe=lt(oe,-1.11+Ie*.28,B),be=lt(be,.09,B),v){let N=.4*ct(15*A+pe*3.14);q=lt(q,.14+N+.42*Ie,J),q=lt(q,.37+.74*M(A/.76)+N*(1-w(A/.94)),H),oe=lt(oe,-.68+.41*N,J),oe=lt(oe,-.69-.48*M((A-.14)/.63),H),be=lt(be,.21,H+J)}me.rotation.set(q,-.09*Ie*D,Ie*(.061+.14*B+.232*H+.21*J)),xe.rotation.x=oe,xe.position.y=-Pe,Ge.position.y=-ve,Ge.rotation.x=be;let Se=ct(19*A+Ie*.6),ge=s["Arm"+ye],Be=s["Elbow"+ye];if(ge.rotation.set(-Re*1.13*D-.35*g+.081+ct(E*3.1+pe)*.049+(H+J)*.49*Se,0,Ie*(.122+.2*g+B*1.15+J*(2.1+.37*Se)+H*(1.36+.63*M(A/.61)))),!pe){let N=h*w((ct(E*1.17-.18)-.52)/.4);ge.rotation.z-=N*(1.54+.26*ct(E*11.4)),ge.rotation.x+=N*.94,Be.rotation.z=-N*(1.1+.16*Sn(12.7*E))}Be.rotation.x=.14+(.89-.28*Re)*D+.23*B+.51*H+.36*J,s["Ear"+ye].rotation.set(.072+.072*Ie+.06*ct(E*3+pe)+g*.427+D*.21*ct(2*W-1.31+pe*.37)+.112*B+.4*ce+le*.087*Ie+F*.48*(1-pe)+J*.36-H*(.64+.28*ae),.08*Ie*ct(E*2),-Ie*(.15+.106*g+.073*ct(E*3.14+pe)+B*.25+H*.38+J*.14))}l.forEach(pe=>pe(E,g,B+J))}return{root:t,pose:y}}function Tu(i){let e=[],t=[],n={};for(let a of["star","soft","petal"]){let c=Ba(a),l=new Et,f=new rt(new Float32Array(2400),3),h=new rt(new Float32Array(3200),4),u=new rt(new Float32Array(800),1);l.setAttribute("position",f),l.setAttribute("style",h),l.setAttribute("size",u);let p=new xt({transparent:!0,depthWrite:!1,blending:a==="soft"?ui:si,uniforms:{tex:{value:c},resolution:{value:800}},vertexShader:`attribute vec4 style;attribute float size;varying vec4 col;uniform float resolution;
  void main(){col=style;vec4 pt=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*pt;gl_PointSize=min(330.,size*resolution/(-pt.z));}`,fragmentShader:`uniform sampler2D tex;varying vec4 col;
  void main(){gl_FragColor=texture2D(tex,gl_PointCoord)*col;}`}),g=new _r(l,p);g.frustumCulled=!1,g.renderOrder=4,i.add(g),t.push({geo:l,mat:p,pos:f,style:h,size:u,count:0})}function s(a,c,l,f,h,u,p){let g=t[a],x=g.count;if(x>=800||p<.001)return;let m=n[u]||(n[u]=new Ke(u).convertLinearToSRGB());g.pos.setXYZ(x,c,l,f),g.style.setXYZW(x,m.r,m.g,m.b,p),g.size.setX(x,h),g.count++}function r(a,c,l,f,h=8,u=1,p=0){for(let g=0;g<h;g++){let x=Math.random()*6.28,m=(.5+Math.random()*1.3)*u;e.push({x:a,y:c,z:l,a:Math.cos(x)*m,b:(1+Math.random()*1.5)*u,d:Math.sin(x)*m,life:1,decay:1.45+Math.random(),r:u*(.04+Math.random()*.135),c:g%3?f:16776414,mode:p})}}function o(a,c,l,f,h){for(let u=0;u<210;u++){let p=29,g=(Oe(u+21)*p+a.s*-1+p*201)%p-3,x=(Oe(u+100)-.5)*28+Math.sin(u+c*.5)*1.27,m=(8+Oe(u+34)*8-c*.153%8)%8-1.4,d=.025+Oe(u+199)*.065,w=(.57+.39*Math.sin(u+c*1.5))*Math.min(1,g*.4+.9);!h&&u%4===0?s(2,x,m,-a.s-g,d*1.45,16768116,w*.92):s(0,x,m,-a.s-g,d,16774060,w)}for(let u=e.length-1;u>=0;u--){let p=e[u];if(p.life-=l*p.decay,p.life<=0){e.splice(u,1);continue}p.x+=l*p.a,p.y+=l*p.b,p.z+=l*p.d,p.b-=l*4.4,s(p.mode,p.x,p.y,p.z,p.r*p.life,p.c,p.life),s(1,p.x,p.y,p.z,p.r*p.life*2,p.c,p.life*.48)}for(let u of t)u.geo.setDrawRange(0,u.count),u.pos.needsUpdate=u.style.needsUpdate=u.size.needsUpdate=!0,u.mat.uniforms.resolution.value=f,u.count=0}return{point:s,update:o,burst:r}}var dg=i=>document.getElementById(i),xi=(i,e,t)=>new V(i,e,t),{sin:qt,cos:Fr,PI:za}=Math,ka=i=>new Ke("#"+i).convertLinearToSRGB();function pg(i){let e=new Et,t=[],n=[];for(let r of[2,5,7,9,11,14,17,18])for(let o=0;o<4;o++)for(let a of[0,2,4,7])n.push(r*40+o*10+a);for(let[r,o]of Object.entries(i.attributes)){let a=o.itemSize,c=new o.array.constructor(n.length*a);n.forEach((l,f)=>c.set(o.array.subarray(l*a,(l+1)*a),f*a)),e.setAttribute(r,new rt(c,a,o.normalized))}for(let r=0;r<n.length-16;r++){let o=r%16===15?r-15:r+1;t.push(r,r+16,o,o,r+16,o+16)}let s=n.length-16;for(let r=1;r<15;r++)t.push(s,s+r+1,s+r);return e.setIndex(t),e}function Eu(i){if(i>.37)return 0;let e=Ve(i/.035,0,1),t=Math.max(0,i-.086);return e*e*(3-2*e)*Math.exp(-23*t)*Math.cos(32*t)}async function Au(){let i=new Ua({canvas:dg("sky"),antialias:!0,alpha:!0,powerPreference:"high-performance"}),e=new Ot(51,1,.065,213),t=new zn,n=du(i,e,Ct),s=new zn,r=new kn(-3.3,3.3,3.3,-3.3,.1,16),o=new Pt(256,256),a=new wr,c={};await Promise.all(Object.entries(ART.maps).map(async([O,se])=>{let q=await a.loadAsync(se);q.wrapT=q.wrapS=Ii,q.anisotropy=Ct?1:4,c[O]={value:q}}));let l=new Ot(107,1.77,.2,220),f=new Pt(Ct?192:384,Ct?108:216,{generateMipmaps:!0,minFilter:Hn});l.layers.set(1);let h=-10,u={horizon:{value:f.texture},rainGlass:{value:null},under:{value:new pt},mirrorPass:{value:0},...c,expression:{value:new bt},storm:{value:new V},impact:{value:new bt},wind:{value:0},sun:{value:xi(1,.884,.703)},ambient:{value:xi(1,1,1)},mist:{value:ka("ffd6be")},paw:{value:xi(0,0,0)},atlas:{value:wu()},shadowTex:{value:o.texture},shadowMat:{value:new pt}},p=xu(i,t,e),g=Kt(u,!1,"FAR"),x=Kt(u,!1,"PIP"),m=Kt(u),d=Kt(u,!0),w=Kt(u,!0);w.defines.TYPEWRITER=1;let M=Kt(u,!0);M.defines.FRAGMENT_KEY=1;let y=Kt(u,!1,"DRAGON"),T=Kt(u,!1,"OWL"),E=Kt(u,!1,"CRAFT"),I=Kt(u,!1,"CANOPY"),U=Kt(u,!1,"ROCK"),b=Kt(u,!1,"CANDY"),v=Kt(u,!1,"BAKED"),A=Kt(u,!1,"WATER"),L=new Ot,k=new pt().makeScale(1,-1,1);L.matrixAutoUpdate=!1,L.matrixWorldAutoUpdate=!1,L.layers.set(2);let W=new Pt(Ct?368:768,Ct?207:432);u.rainGlass.value=W.texture;let $=-10,Z=bu(),D=sc(Z,x),P=Tu(t);s.overrideMaterial=new Zt({color:0,side:kt}),s.add(D.root);let B=new Zt({color:6941439,transparent:!0,opacity:.33,depthWrite:!1}),H=sc(Z,B);t.add(H.root);let J={},ce=new Wt,ae={};Z.DistantCap=pg(Z.Cap),Z.Fragment=Z.DistantCap.clone(),Z.Chip=new Yi(1);let K=new Zt({color:16772270}),le={Cap:d,DistantCap:d,Ivory:d,Round:w,Fragment:M,Maple:I,Oak:I,Blossom:I,Evergreen:I,Fir:I,Islet:U,Cascade:A,Macaron:v,Chocolate:b,Mint:b,Bonbon:b,Alps:g,Citadel:g,TeaHouse:g,IcePalace:g,Viaduct:g,Wyrm:y,Scale:y,Owl:T,Wing:T,Rotor:E,Spindle:E,ClockHall:E,CrystalHall:E,CocoaHall:E,Gate:E,Lamp:E,Lantern:E,Chip:K};for(let[O,se]of Object.entries({Fragment:16,Chip:64,Round:550,Ivory:690,CocoaHall:12,ClockHall:16,CrystalHall:15,Owl:2,Wyrm:2,Wing:6,Scale:28,Rotor:56,Spindle:24,Cap:265,DistantCap:590,Socket:220,Chocolate:90,Gate:3,Comet:34,Lamp:34,Macaron:18,Bonbon:46,Balloon:8,Mint:8,Lantern:24,Snowflake:64,Maple:16,Fir:172,Oak:30,Islet:32,Alps:24,Citadel:15,Blossom:72,Evergreen:72,Cascade:16,TeaHouse:30,IcePalace:15,Viaduct:10})){let q=Z[O],oe=le[O]?.defines?.CAP;oe&&(q.setAttribute("walls",new ci(new Float32Array(se*4),4)),q.setAttribute("glaze",new ci(new Float32Array(se*4),4)),q.setAttribute("code",new ci(new Float32Array(se*3),3)));let be=new Pi(q,le[O]||m,se);!oe&&O!=="Socket"&&be.layers.enable(2),be.material.defines?.FAR&&be.layers.enable(1),be.frustumCulled=!1,be.count=0,J[O]=be,t.add(be)}function F(O,se,q,oe,be=1,Se=0,ge=0,Be=0,N=be,ue=be){if(Ct&&!["Cap","DistantCap","Round","Ivory"].includes(O)&&!D.root.userData.falling){let fe=oe-D.root.position.z,te=O==="Cascade"?3:Math.abs(be)*1.84;if(Math.abs(se-D.root.position.x)>Math.max(0,8-fe)*e.aspect*.72+te+2.9)return}let Y=J[O];if(!(Y.count>=Y.instanceMatrix.count))return Ie&&(q+=Qe(-oe)),ce.position.set(se,q,oe),ce.scale.set(be,N,ue),ce.rotation.set(Be,Se,ge),ce.updateMatrix(),Y.setMatrixAt(Y.count,ce.matrix),Y.count++}let ee=new Pi(new li(1,1,1),new Zt({color:726811}),740);ee.frustumCulled=!1,t.add(ee),J.Backing=ee;for(let[O,se]of[["Lip",16759357],["Ledge",11862011]]){let q=new Pi(new li(1,1,1),new Zt({color:se}),16);q.frustumCulled=!1,J[O]=q,t.add(q)}let de=new nn(1,1),pe=new Zt({map:Ba("soft"),transparent:!0,depthWrite:!1,opacity:.82,color:1709353}),ye=new Pi(de,pe,64);ye.frustumCulled=!1,J.Shadow=ye,t.add(ye);let Ie=!1,Qe=()=>0,C=fu(t,u),Me=(O,se,q,oe,...be)=>P.point(O,se,q+(Ie?Qe(-oe):0),oe,...be),Re=vu(t,Me,u,Ct),me=-1,xe=1;function Ge(){let O=innerWidth,se=innerHeight;i.setPixelRatio(Math.max(.65,Math.min(devicePixelRatio,Ct?1.78:1.8,Math.sqrt((Ct?94e4:31e5)/(O*se)))*xe)),i.setSize(O,se,!1),e.aspect=O/se,e.updateProjectionMatrix()}Ge();let Te=!1;window.addEventListener("resize",()=>{Ge(),Te=!0}),i.domElement.addEventListener("webglcontextrestored",()=>{Te=!0,h=-10});function Ne(O){let se=Math.floor(O/5);se!==me&&(me=se,u.mist.value=ka(["8ac6be","9078b1","a8c8ff"][se]),u.ambient.value=[xi(.988,1.01,.956),xi(.89,.83,.99),xi(.92,.99,1.08)][se],u.sun.value=[xi(1,.946,.66),xi(1,.737,.62),xi(.8,.91,1)][se])}function Je(O,se,q){var ue;let oe=Y=>Y?-.207*Eu(se-Y.hit):-1,be=0,Se=O.crash,ge=Se?.drop&&!Se.side?Ve((Se.age-.03)*3.2,0,1):0,Be=ge*ge*(3-2*ge),N=[-.046,-.012,.04,.097,-.047,-.012,.048,.098];for(let Y=Math.floor(O.s)-5;Y<O.s+(Ct?40:57);Y++){let fe=O.belt>0?Math.floor(O.belt):0,te=O.belt>0?Rt[(Y+fe+8)%8]:Rt[Y],ne=-Y+O.belt%1+(Be?Math.sign(Se.targetS-Y)*.57*Be:0);if(!te||te.skip||Ct&&Y<O.s-2.9&&!Se)continue;let{mid:Ee,half:Fe}=te,it=te.i===7||te.i===11,$e=te.i===1||te.i===6||te.i===13,zt=it?"Round":$e?"Ivory":Y-O.s>(Ct?7:14)?"DistantCap":"Cap",Ut=Z[zt].attributes,Fi=q.get(Y);for(let Ue of te.keys){let at=Fi?pu(F,Z.Fragment.attributes,Ue,Y,Fi,se,ae[ue=Ue.hex]||(ae[ue]=ka(Ue.hex)),te.i===4):0,xn=O.belt>0&&Ue.x===0&&Y===Math.round(O.belt%1)?O.belt%1*.22:se-Ue.hit,St=Eu(xn),Nt=xn<.44?Math.max(St,.74*Math.exp(-8*xn)):0,wn=Ue===O.key&&O.ground&&!O.fresh&&!O.belt?Ve(1-Math.hypot(O.vx,O.vs)*.45,0,1):0,an=Math.max(wn*.147,St*.207)+Math.min(0,St*.207),Ln=St*Ve((Ue.touchX||0)*.07,-.034,.034);Ue===O.key&&O.ground&&(be=an*.64);let Oi=$e||it?0:N[(Y+fe+8)%8],Un=Ue.x+(Be&&te.split?Math.sign(Ue.x-Ee)*.42*Be:0),$n=F(zt,Un,-an-.742*at,ne,Ue.width,0,-Ln,Oi,1,1);if(zt==="Cap"&&!O.belt){let S=(Ue.width+.98)*.5;if(Ut.walls.setXYZW($n,oe(vn(Ue.x-S,Y)),oe(vn(Ue.x+S,Y)),oe(vn(Ue.x,Y+1)),oe(vn(Ue.x,Y-1))),Nt>.07&&!O.crash)for(let z of[-1,1])Me(1,Un+z*.47*Ue.width,-.084,ne+.193,.62,16757302,.82*Nt),Me(1,Un+z*.167,-.094,ne+.472,.56,16747280,.62*Nt)}else Ut.walls.setXYZW($n,0,0,0,0);Y<O.s+(Ct?4:11)&&F("Socket",Un,0,ne);let $s=Ue.hex,ls=Ue.dark;if(it)ls=(te.s+Math.round(Ue.x))%4!==0,$s=ls?te.i===7?"163b36":"233950":"fff5cc";else if($e&&!te.pad){let S=[1,2,4,5,6].includes((Math.round(Ue.x)+21)%7);ls=te.i===1||S,$s=te.i===1?["682c19","943d1c","7c3524","562529"][(Y+Math.round(Ue.x)+9)%4]:S?"202030":te.i===6?"fff2c6":"caefff"}let cs=te.takeoff?"ffae32":$s,Js=ae[cs]||(ae[cs]=ka(cs));Ut.glaze.setXYZW($n,Js.r,Js.g,Js.b,te.takeoff?0:+ls),Ut.code.setXYZ($n,te.takeoff?52:Ue.letter,Ue.width,Nt),F("Backing",Un,-.923,ne,Ue.width,0,0,0,.2,1)}if(!O.belt&&(te.takeoff||te.landing)){let Ue=!!te.takeoff,at=ne+(Ue?-.496:.496);if(F(Ue?"Lip":"Ledge",Ee,-.154,at,Fe*2+1,0,0,0,.059,.032),Y-O.s<16&&!Se?.drop)for(let xn of[-1,1]){let St=Ee+xn*(Fe+.485);F(Ue?"Lip":"Ledge",St,.143,at,.046,0,0,0,.61,.068),Me(1,St,.42,at,.94,Ue?16751378:5439471,.83),Me(0,St,.42,at,.21,16777161,.92)}}if(te.lamps&&!O.belt)for(let Ue of[-1,1]){let at=Ee+Ue*(Fe+.568);F("Lamp",at,0,-Y),Me(1,at,.741,-Y+.04,.99,16757578,.91),Me(1,at,.741,-Y+.07,.57,16766859,.67)}}for(let Y of[Z.Cap,Z.DistantCap,Z.Round,Z.Ivory,Z.Fragment]){let fe=Y.attributes;fe.glaze.needsUpdate=fe.code.needsUpdate=fe.walls.needsUpdate=!0}if(O.belt)return .04*(1+qt(6.283*O.belt));for(let Y=1;Y<ft.length;Y++){let fe=ft[Y];if(!(fe<O.s-4.9||fe>O.s+59)){F("Gate",0,0,-fe);for(let te of[-1,1])Me(1,te*3.57,3.15,-fe,1.9,16751174,.77);Me(1,0,4.85,-fe+.38,1.69,16755781,.88);for(let te=0;te<18;te++)Me(0,(Oe(te)-.5)*6,(Oe(te+6)*5+se*.55)%4.3,-fe+.24,.106,16773801,.66)}}for(let Y of gn){if(Y.s<O.s-.95||Y.s>O.s+46)continue;let fe=-Y.s,te=Y.cx;if(Y.type!=="strike")if(Y.type==="rotor"||Y.type==="spindle"){let ne=Y.type==="rotor";for(let Ee=0;Ee<Y.n;Ee++){let Fe=te+Ee-(Y.n-1)*.5;ne?F("Rotor",Fe,.83,fe+Ee%2*.15,.824,0,(Ee%2?1:-1)*se*2.2,0,.817,.86):F("Spindle",Fe,.44,fe,1,0,0,se*4.7),F("Shadow",Fe,.038,fe,1.66,0,0,-za*.5,1.3,1)}}else if(Y.type==="roll")F("Mint",te,.635,fe,.862,se,.41,se*2.74),F("Shadow",te,.023,fe,2.3,0,0,-za*.5,1.4,1);else{if(Y.y>0)for(let ne=0;ne<12;ne++)Me(1,te+.9*Fr(ne*.524),.014,fe+.48*qt(ne*.524),.44,16721676,.98);for(let ne=0;ne<Y.n;ne++){let Ee=te+ne-(Y.n-1)*.5;for(let Fe=0;Fe<Y.h/.9-.002;Fe++)F("Chocolate",Ee,.45+Y.y+Fe*.9,fe);F("Shadow",Ee,.024,fe+.11,2.24,0,0,-za*.5,2.05,1)}}}for(let Y of Ui){if(Y.taken||Y.s<O.s-1||Y.s>O.s+46)continue;let fe=.464+qt(se*2.53+Y.s*.6)*.068;F("Comet",Y.x,fe,-Y.s,1,qt(se*3+Y.s)*.68,.09*Fr(se*3+Y.s)),Me(1,Y.x,fe,-Y.s,.947,16762413,.73),Me(0,Y.x-.14,fe+.14,-Y.s+.1,.135,16774588,.6+.4*qt(se*5+Y.s)),F("Shadow",Y.x,.004,-Y.s,.91,0,0,-za*.5,.41,1)}return Ve(be,0,.19)}function tt(O,se){for(let q=Math.floor(O.s/10)-1;q<Math.floor(O.s/10)+6;q++){let oe=q%2===0?-1:1,be=-q*10-3,Se=qt(q+se*.83)*.127,ge=oe*(6+1.82*Oe(q)+Oe(q+3));if(be<-O.s+4.76&&((!me||q%3===1)&&q%3!==2&&q>0&&F("Bonbon",ge,.76+Se+Oe(q+1)*1.74,be,1.28+Oe(q-1)*.9,-oe*.31,oe*-.39+Se*.28,-.13),(me||q%2===1)&&F("Macaron",ge+oe*1.87,-1.2-Se,be+1.74,1.984,oe+se*.09,-oe*.46,.36),q%3!==0&&F("Macaron",-ge*.89,.25+Se,be-2,1.24,-oe,.21+oe*.47,.39),!me&&q%3===2&&F("Bonbon",-ge*1.32,1.9+Se,be-4.3,1.26,oe*.17,oe*.32)),me){let Be=me===1,N=Be?"Lantern":"Snowflake";for(let ue=0;ue<2;ue++){let Y=(ue?-oe:oe)*(6.8+Oe(q+2*ue)*6),fe=1.4+4.25*Oe(8*q+ue)+.62*qt(se*.61+q+ue),te=1.03+Oe(q+ue)*1.22,ne=be-9-ue*6.4;F(N,Y,fe,ne,te,.28*qt(se*.43+ue+q),Be?.11*qt(q+se):se*.21+q),Me(1,Y,fe,ne,te*(Be?3:1.4),Be?16737548:8518399,.63)}}q%3===0&&!me&&F("Balloon",oe*(9.4+Oe(q)*2.15),2.6+.49*qt(se*.41+q)+Oe(q)*1.83,be-20,1.51+Oe(q+2)*1.19,se*.13,.069*qt(q+se*.34))}}let R=0,_=0,X=0,re=51,he=0,ie=0;function Pe(O,se,q,oe,be,Se){Te=!1,Ne(O.stage),u.wind.value=oe.less?0:se;for(let Ue of Object.values(J))Ue.count=0;let ge=oe.less?0:1;D.root.userData.falling=!!O.crash,D.root.position.set(O.x,O.y,-O.s);let Be=ic(O.s,se);Qe=O.belt?()=>0:Ue=>ic(Ue,se)-Be;let N=Re(F,O,se,oe.less);K.color.set(O.stage===4?16762975:11532799),Ie=!0;let ue=Je(O,se,N);Ie=!1,C(F,O,se,Me),(!Oa[O.stage]||O.stage===11||O.stage===13)&&tt(O,se),_u(F,O,me,e.aspect,Ct?Math.min(.8,xe):xe),D.pose(O,se,q,ue),H.root.visible=!!Se,Se&&(B.opacity=.315*Ve((Math.hypot(O.x-Se.x,O.s-Se.s)-.4)*1.5,0,1)*Ve(1+Se.s-O.s,0,1),H.pose(Se,se,q,0));for(let Ue of Object.values(J))Ue.instanceMatrix.needsUpdate=!0;let Y=e.aspect,fe=Ve(1.26/Y,1,1.53),te=Ve(O.vs*.075,0,.8)*ge,ne=be?1:1-Math.exp(-q*9.4);_=lt(_,O.x*.94,ne),X=lt(X,Ve(O.y,0,1.45)*.35,ne),re=lt(re,51+ge*Ve(O.vs*.66,0,8),ne*.6),e.fov=re,e.updateProjectionMatrix();let Ee=Gs(O),Fe=Ee?Ve((14-Ee.lip+O.s)/8,0,1)*Ve((Ee.end+.6-O.s)/2.7,0,1):0,it=Fe*Fe*(3-2*Fe);R=lt(R,it,be?1:1-Math.exp(-q*6));let $e=R*(oe.less?.68:1);if(e.position.set(_,(2.46+$e*2.2)*fe+X,4.93*fe-O.s+te*.31),e.rotation.set(-.218-.263*$e-Ve(1-Y,0,.6)*.095-.021*X,-O.vx*.008*ge,-O.vx*.003*ge,"YXZ"),O.stage%5===4&&!O.crash&&(e.rotation.x+=.051*(1-$e)),O.crash){let Ue=O.crash,at=Ue.age,xn=St=>{let Nt=Ve(St,0,1);return Nt*Nt*(3-2*Nt)};if(Ue.drop){let St=xn((at+.036)/(Ue.side?.61:.425)),Nt=fe*(oe.less?3.5:3.12),wn=O.y+.74,an=Ue.side?2.2*Ue.dir:0;e.position.set(lt(_,O.x+an,St),lt((2.46+$e*2.2)*fe,Nt+Math.min(0,wn*.2),St),-O.s+lt(4.93*fe,Ue.side?3:.086,St)),e.lookAt(O.x,lt(1.29,wn,St),-O.s);for(let Ln=0;Ln<16;Ln++){let Oi=Ln*2.38,Un=.71+Oe(Ln)*.69,$n=(at*6+Ln*.64)%3.3;Me(0,O.x+Un*Fr(Oi),O.y+$n,-O.s+Un*qt(Oi),.07,16771489,(1-$n/3.3)*St)}}else{let St=xn(at/.63),Nt=ge*.064*Math.exp(-at*9)*qt(52*at);if(e.position.set(_+Ue.dir*St*2.44*ge+Nt,2.46*fe+1.245*St+Nt,-Ue.s+4.93*fe-.84*St),e.lookAt(O.x,lt(1.31,.52+O.y*.64,xn(at/.45)),-O.s),at>.64&&!oe.less)for(let wn=0;wn<4;wn++){let an=at*6+wn*1.571;Me(0,O.x+.43*Fr(an)+Ue.dir*.21,1+.086*qt(2*an+at*3),-O.s+.42+.26*qt(an),.184,16768866,1)}}}let zt=u.impact.value;if(zt.z>0&&!oe.less&&!O.crash&&(e.rotation.z+=.009*zt.z*qt(se*54),e.position.y+=.064*zt.z*Fr(se*67)),oe.aura&&Me(1,O.x,O.y+.67,-O.s,2.67,[0,16749336,4521960,13268223][oe.aura],.69),O.chase>0){let Ue=O.s-ft[O.stage]-O.chase;if(Ue<9)for(let at=0;at<53;at++)Me(1,O.x+(Oe(at)-.5)*10,-.04+Oe(at+7)*3.5,-O.s+Math.min(4.4,Ue)+Oe(at),1.68,12989020,.22*Ve(1-Ue/9,0,1))}let Ut=-O.s;u.paw.value.copy(D.root.position),r.position.set(O.x-3.1,7,Ut-2.2),r.lookAt(O.x,0,Ut),r.updateMatrixWorld(),u.shadowMat.value.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),P.update(O,se,q,i.domElement.height,oe.less),p(O,se,q,me,xe*(Ct?.69:1),oe.less,u.storm.value),(se-h>(Ct?.51:.195)||be)&&(h=se,l.position.set(O.x,1.08,-O.s),i.setRenderTarget(f),i.render(t,l)),O.stage===9&&(se-$>(Ct?.049:.022)||se<$||be)&&($=se,e.updateMatrixWorld(),L.matrixWorld.multiplyMatrices(k,e.matrixWorld),L.matrixWorldInverse.copy(L.matrixWorld).invert(),L.projectionMatrix.copy(e.projectionMatrix),u.under.value.multiplyMatrices(L.projectionMatrix,L.matrixWorldInverse),u.mirrorPass.value=1,i.setRenderTarget(W),i.render(t,L),u.mirrorPass.value=0),i.setRenderTarget(o),i.render(s,r);let Fi=n.begin(xe);i.render(t,e),i.autoClear=!1,s.overrideMaterial=null,i.render(s,e),i.autoClear=!0,s.overrideMaterial=ve,Fi&&n.finish(D.root.position,u.storm.value.x,oe.less,me===0&&!Oa[O.stage]),q>.001&&(ie++,he+=q,ie>=(Ct?55:110)&&(he/ie>(Ct?.0218:.027)&&xe>.66&&(xe*=.84,Ge()),he=ie=0))}let ve=s.overrideMaterial;return{draw:Pe,get resized(){return Te},burst:P.burst,point:Me}}var Cu=()=>({speed:0,wins:0,stage:0,unlocked:0,step:0,trail:0,aura:0,rebirth:0,best:[],ghosts:[],race:!0,sound:!0,effects:!0,music:55,keys:32,less:!!globalThis.matchMedia?.("(prefers-reduced-motion: reduce)").matches,limit:100,auto:!1,times:0}),Ru=[16761694,16737170,7471067,14527743],_i=i=>(i.step+1)*(i.rebirth+1)*(1+i.trail+i.aura);function is(i){let e=i.speed,t=1;for(;t<100&&e>=t*5+10;)e-=t*5+10,t++;return[t,t===100?1:e/(t*5+10)]}function mg(i){let[e,t]=is(i);return Math.min(9.8,3.95+.53*(e-1+t)+Math.sqrt(i.speed)*.053)}function Iu(i,e=()=>{}){let t={},n=null,s=0,r=0,o=0,a=0,c=0,l=!1,f=0,h=0,u=!1,p=0,g=[];function x(){!u||h>120||t.loss||g.length/3<=h*16&&g.push(Math.round(t.x*100),Math.round(t.y*100),Math.round((t.s-ft[t.stage])*100))}function m(){let v=i.ghosts[t.stage],A=h*16;if(!i.race||!v||!u||A>=v.length/3-1||l||t.loss)return;let L=Math.floor(A),k=L*3,W=$=>(v[k+$]+(v[k+3+$]-v[k+$])*(A-L))*.01;return{x:W(0),y:W(1),s:ft[t.stage]+W(2),vs:(v[k+5]-v[k+2])*.16,vx:(v[k+3]-v[k])*.16,ground:W(1)<.08}}function d(v=i.stage){g=[],v=Ve(v,0,14),Object.assign(t,{x:0,y:0,s:ft[v],vx:0,vy:0,vs:0,stage:v,ground:!0,fresh:!0,loss:"",chase:0,cleared:!1,struck:null,key:null,belt:0,strides:0,phaseLen:.72,landed:-5,crash:null,contact:null,carry:0,openS:null,openX:null});for(let A of Ui)A.i===v&&(A.taken=!1);for(let A=ft[v]-2;A<ft[v+1];A++)for(let L of Rt[A]?.keys||[])L.hit=-10;l=!1,i.stage=v,n=null,s=o=0,r=.11,a=0,p=0,h=0,u=!1,f=0,e("reset",v)}d();function w(){s=.196}function M(v){let A=is(i)[0];i.speed+=v,e("step",v);let L=is(i)[0];L!==A&&e("level",L)}function y(v,A,L,k=!1){if(!A&&!k)return;t.phaseLen=.48+.106*A;let W=Math.floor(t.strides);k?(t.strides=W+1,t.landed=c):t.strides+=v/t.phaseLen,t.strides>=W+1&&(t.contact=L,L&&(L.touchX=t.x-L.x,(k||c-L.hit>.083)&&(L.hit=c)),e(k?"land":"foot",L))}function T(v,A){if(t.loss)return;t.loss=v;let L=v==="Missed the keys",k=t.openS??Math.round(t.s),W=Rt[k],$=Math.sign(t.x-(A?.cx??0))||Math.sign(t.vx)||1,Z=L&&W&&!W.skip&&Math.abs((t.openX??t.x)-W.mid)>W.half+.49;f=L?1.28:1.34;let D=t.s,P=A?.type==="roll"?.71:.33,B=vn(t.x+P*$,D-1.21);t.crash={drop:L,side:Z,targetS:k,targetX:W?.split?W.mid:t.openX??t.x,age:0,duration:f,x:t.x,s:t.s,y:t.y,dir:$,back:B?1.21:.46,kick:B?P:0,forward:Ve(t.vs*.084,-.28,.28),tilt:Math.atan2(-t.vx,t.vs),speed:Math.abs(t.vy),bounced:!1},t.key=null,t.contact=null,t.vs=t.vx=0,t.ground=!1,e("lose",v)}function E(){let v=t.stage,A=(Math.floor(v/5)+1)*(1+v%5),L=i.best[v];(!L||h<L)&&(i.best[v]=h,i.ghosts[v]=h<=120?g:null),g=[],i.wins+=A;let k={i:v,reward:A,runTime:h,record:!!L&&L>h};if(v===14){i.times++,i.stage=14,d(14),e("complete",k);return}i.stage=t.stage=v+1,i.unlocked=Math.max(v+1,i.unlocked),t.chase=0,t.cleared=!1,t.struck=null,h=0,u=!0;for(let W of Ui)W.i===v+1&&(W.taken=!1);for(let W=ft[v+1];W<ft[v+2];W++)for(let $ of Rt[W].keys)$.hit=-10;e("win",k)}function I(v){t.belt=0,l=v,o=0,t.fresh=!v,t.vx=0,t.vs=0}function U(v,A){if(c+=v,hu(c),t.loss){let K=t.crash,le=K.age+=v;if(K.drop)t.y=K.y-Math.min(1.64,K.speed*.19)*le-6.5*le*le,t.x=K.x+(K.side?K.dir*1.25*(1-Math.exp(-3*le)):(K.targetX-K.x)*(1-Math.exp(-14*le))),t.s=K.s+(K.side?K.forward*le:(K.targetS-K.s)*(1-Math.exp(-14*le)));else{let F=Ve((le-.046)/.6,0,1);if(t.s=K.s-K.back*(1-(1-F)**2),t.x=K.x+K.kick*(1-(1-F)**2),t.y=K.y*(1-F)+3.18*F*(1-F),F===1){if(!K.bounced){K.bounced=!0;let de=vn(t.x,t.s);de&&(de.hit=c),e("thud")}let ee=Ve((le-.646)/.245,0,1);t.y=.544*ee*(1-ee)}}f-=v,f<=0&&d();return}let L=ft[t.stage],k=qn[t.stage],W=t.s-L,$=+A.right-+A.left,Z=+A.up-+A.down,D=mg(i)*i.limit/100*(A.slow?.48:1);if(l){t.vs=D,y(D*v,D,vn(0,L)),o+=D*v,t.belt+=v*D,o>=.68&&(o-=.68,M(_i(i)),vn(0,L).hit=c,t.key=vn(0,L));return}(Z||$||s>0)&&(t.fresh=!1,u=!0),u&&(h+=v),x();let P=i.auto&&u?A.down?0:1:Z,B=Math.max(Math.hypot($,P),1),H=(K,le)=>K+Ve(le-K,-v*58,v*58);if(t.vx=H(t.vx,D*$/B),t.vs=H(t.vs,D*P/B),t.ground?r=.18:r-=v,s>0&&r>0){t.y<0&&(t.y=0,t.openS=t.openX=null);let K=Gs(t);K&&K.lip-t.s<1.52&&t.vs>0&&(t.carry=Ve((K.end-t.s+.21)/.7,0,5.3)),t.vy=8.14,t.ground=!1,r=s=0,e("jump")}s-=v,!t.ground&&t.carry&&P>0&&(t.vs=Math.max(t.vs,t.carry)),t.s+=t.vs*v,t.x+=t.vx*v,t.s<L-.35&&(t.s=L-.35,t.vs=0);let J=vn(t.x,t.s),ce=t.y;t.vy-=v*21.5,t.y+=v*t.vy;let ae=J&&t.vy<=0&&t.y<=.001&&ce>=-.035;if(!J&&t.vs>0&&t.vy<-5&&ce>=-.035&&t.y<.001&&Rt[Math.round(t.s)]?.skip){let K=vn(t.x,t.s+.235);K&&(t.s=K.s-.491,J=K)}if(!J&&t.y<.02&&ce>=-.04&&t.openS===null&&(t.openS=Math.round(t.s),t.openX=t.x),ae){t.carry=0,t.openS=t.openX=null;let K=!t.ground;K&&(t.key=J,o=.68),t.y=t.vy=0,t.ground=!0,t.key=J;let le=Math.hypot(t.vx,t.vs)*v;(J!==n||K)&&(t.fresh||(J.hit=c,J.touchX=t.x-J.x),n=J),y(le,le/v,J,K),o+=le,o>=.68&&c-a>.042&&(a=c,o-=.68,M(_i(i)))}else t.ground=!1,t.key=null,n=null;if(t.y<-.235&&r<=0){T("Missed the keys");return}if(t.s>=L+k-.05&&t.y>=-.01&&Math.abs(t.x)<3.57){E();return}if(t.s>L+k+.02){T("Aim for the arch");return}for(let K of gn){if(K.i!==t.stage||Math.abs(t.s-K.s)>1.1)continue;let le=Math.abs(t.x-K.cx),F=Math.abs(t.s-K.s);if(K.type==="roll"){if(Math.hypot(le,F,Math.max(0,t.y+.13-.65))<.838){T("Peppermint collision",K);return}}else if(F<.548&&le<K.n*.5+.135&&t.y<K.h+K.y-.022&&t.y+1.14>K.y){T({strike:"Jump or dodge the strike",spindle:"Jump over the roll",rotor:"Dodge the wheels"}[K.type]||(K.h>1?"Dodge the chocolate":"Jump over the chocolate"),K);return}}for(let K of Ui)K.i===t.stage&&!K.taken&&Math.abs(t.s-K.s)<.44&&Math.abs(t.x-K.x)<.555&&t.y<.95&&(K.taken=!0,M(_i(i)*3),e("sweet",K));if(!i.less&&(t.vs>1.8||Math.abs(t.vx)>1.8)&&(p-=v,p<=0&&(p=.06,e("trail"))),t.stage%5===4&&u){k-(t.s-L)<6.8&&!t.cleared&&(t.cleared=!0,e("defeat"));for(let le of gn)le.i===t.stage&&le.type==="strike"&&t.s>le.s-1.15&&t.s<le.s&&t.struck!==le.s&&(t.struck=le.s,e("strike",le.cx-t.x));t.chase=Math.max(0,(h-2.4)*(2.52+t.stage*.134)),t.chase>0&&t.chase>=W+.1&&T("The storm caught up")}}function b(v,A){let L=Math.max(1,Math.ceil(v*120));for(let k=0;k<L;k++)U(v/L,A)}return{p:t,rival:m,advance:b,reset:d,jump:w,train:I,get time(){return c},get timer(){return h},get training(){return l}}}var Pu=[[38,57,62,66,73,78,0,76,74,0,69],[45,57,61,64,71,73,0,0,0,71,73],[47,59,62,66,69,74,0,78,81,0,78],[43,55,59,62,69,76,0,0,74,0,0],[40,55,59,64,66,71,0,74,78,0,76],[42,57,61,64,69,73,0,0,69,0,0],[43,55,59,62,69,71,73,74,78,0,74],[45,57,62,64,69,76,0,0,0,0,0],[47,54,59,62,69,78,0,81,83,0,81],[42,57,61,64,69,76,0,0,73,0,69],[43,55,59,62,69,74,0,76,78,0,81],[38,57,62,66,71,83,0,0,81,0,0],[40,55,59,64,71,79,0,78,76,0,71],[43,55,59,62,69,74,0,0,71,0,74],[45,57,61,64,71,73,0,71,69,0,64],[38,57,62,66,69,74,0,0,0,0,0]],gg={piano:[40,62],wood:[55,65],bell:[71,81],harp:[55,62,69,76]};function Du(i){let e,t,n,s,r,o,a=-1,c=0,l={},f=!1,h={},u=0,p=0,g=.25,x=0,m=0,d=0,w=-1,M=Pu[0],y=0,T=!1,E=!1;function I(){if(!i.sound||!window.AudioContext)return;if(e){e.state==="suspended"&&e.resume().catch(()=>{});return}e=new AudioContext({latencyHint:"interactive"});let D=new Int16Array(ART.pcm.buffer);for(let[ce,[ae,K,le]]of Object.entries(ART.bank)){let F=e.createBuffer(1,K,24e3),ee=F.getChannelData(0);for(let de=0;de<K;de++)ee[de]=D[ae+de]/32768;h[ce]={buffer:F,rms:le}}t=e.createGain(),t.gain.value=.76,t.connect(e.destination),s=e.createGain(),s.connect(t),n=e.createGain();let P=e.createBiquadFilter();P.type="lowpass",P.frequency.value=2730,P.Q.value=-2,n.connect(P).connect(s),r=e.createGain(),r.connect(t);let B=e.createConvolver(),H=e.createGain(),J=e.createBuffer(2,Math.round(e.sampleRate*1.55),e.sampleRate);for(let ce=0;ce<2;ce++){let ae=J.getChannelData(ce),K=0;for(let le=Math.floor(e.sampleRate*.023);le<ae.length;le++)K=.58*K+.42*(Math.random()*2-1),ae[le]=K*(1-le/ae.length)**3}B.buffer=J,H.gain.value=.235,r.connect(B).connect(H).connect(t),o=e.createGain(),o.gain.value=0,o.connect(s);for(let[ce,[ae,K]]of Object.entries(ART.foley))e.decodeAudioData(ART.pcm.slice(ae,K).buffer).then(le=>{if(l[ce]=le,ce==="rain"){let F=e.createBufferSource();F.buffer=le,F.loop=!0,F.connect(o),F.start()}}).catch(()=>{});m=e.currentTime,b()}function U(D,P,B=1,H=0,J=0){let ce=l[D];if(!ce||!i.effects||!i.sound)return;let ae=e.createBufferSource(),K=e.createGain(),le=e.createStereoPanner();ae.buffer=ce,ae.playbackRate.value=B,K.gain.value=P,le.pan.value=J,ae.connect(K).connect(le).connect(s),ae.start(e.currentTime+H)}function b(){if(!e)return;let D=e.currentTime;t.gain.setTargetAtTime(i.sound?.76:0,D,.02),n.gain.setTargetAtTime(i.keys*.01,D,.035),s.gain.setTargetAtTime(i.effects?1:0,D,.02),r.gain.setTargetAtTime(i.music*.01*(T?.14:E?.36:1),D,.09)}function v(D,P,B,H,J,ce,ae=0){let K=h[D],le=e.createBufferSource(),F=e.createGain(),ee=e.createStereoPanner();ee.pan.value=H,le.buffer=K.buffer,le.playbackRate.value=P;let de=Math.min(B/K.rms,1.16);F.gain.setValueAtTime(de,J),ae&&F.gain.setTargetAtTime(1e-5,J+ae,.115),le.connect(F).connect(ee).connect(ce),le.start(J),ae&&le.stop(J+ae+1.1)}function A(D,P,B,H,J,ce=1.1,ae=r){let K=P+y,le=gg[D].reduce((F,ee)=>Math.abs(ee-K)<Math.abs(F-K)?ee:F);v(D+le,2**((K-le+(D==="harp"?.1:0))/12),H,J,B,ae,ce)}function L(D,P){let B=Math.floor(p/6)%16,H=p%6,J=Pu[(B+[0,8,4][P])%16],ce=.71+x*.35;M=J;let ae=P===1?"wood":P===2?"bell":"harp",K=J[H+5],le=[1,3,4,2,3,4];H===0&&(A("piano",J[0],D,.067*ce,-.08,g*5.7),A("piano",J[2],D+.021,.028,-.27,g*4.3),x>.37&&A("piano",J[4],D+.034,.016,.17,g*3)),K&&(x>.18||H%3===0)&&(A(ae,K,D,.052*ce,.21,g*(H%3===0?3.7:1.45)),x>.54&&H===0&&A("bell",K+12,D+.02,.011,-.24,1.7)),(H%3===0||x>.29&&H%2===0||x>.62)&&A(P===2?"piano":"harp",J[le[H]],D+.011,(H%3===0?.033:.022)*ce,-.32+.05*H,g*3),x>.56&&(H===0||H===3||H===5&&B%2===1)&&A("wood",J[H===0?0:H===3?1:2]+(H===0?12:0),D,.027,.03,.23),p++}function k(D,P){if(!e)return;let B=D.stage===9&&!P;B!==f&&(o.gain.setTargetAtTime(B?.124:0,e.currentTime,.141),f=B),D.fresh?a=-1:!D.belt&&!P&&!D.loss&&a!==D.stage&&l.roar&&l.owl&&(a=D.stage,a===4?(U("owl",.31),U("wings",.216,.88,.22,-.29)):a===9||a===14?U("roar",.32,a===14?.84:1):(a===6||a===7)&&U("clock",.17,.86)),(T!==!!P||E!==!!D.loss)&&(T=!!P,E=!!D.loss,b());let H=e.currentTime,J=Math.min(.1,H-m);if(m=H,T||E||!i.music||!i.sound){u=H+.065;return}let ce=Math.floor(D.stage/5);for(p||(y=[0,-3,2][ce]),x+=(Math.min(1,Math.hypot(D.vs,D.vx)*.123)-x)*(1-Math.exp(-J*2.4)),g+=(.278-x*.079-(D.chase>0?.014:0)-g)*(1-Math.exp(-J*.92)),u=Math.max(H+.002,u);u<H+.133;)p%6===0&&(y=[0,-3,2][ce]),L(u,ce),u+=g}function W(D,P){let B=e.currentTime;if(!i.keys||B-w<.085&&!D)return;w=B;let H=P?.letter||0,J=(d++*5+H%3)%11,ce=(d%2?1:-1)*.115,ae=(D?.68:P?.width===3?.735:P?.dark?.804:.863)*(1+(H%6-2.5)*.017+Math.random()*.026);v("key"+(D?11:J),ae,D?.094:.074-x*.023,ce,B,n),(D||x<.64)&&v("key"+(12+d%5),ae*.98,.015,-ce*.62,B+.085+.009*(1-x),n),(D||P?.width===3)&&v("key3",.49,.033,-ce,B+.006,n)}function $(D,P=.024){!e||!i.sound||D.forEach((B,H)=>A("bell",69+12*Math.log2(B/440),e.currentTime+H*.084,P,.15,1.1,s))}function Z(D,P,B){if(!e||!i.sound)return;let H=e.currentTime;if(D==="strike"){let J=i.stage===4,ce=.91+Math.random()*.18,ae=Math.max(-.58,Math.min(.58,(P||0)*.18));U(J?"burst":"lightning",H-c<1.25?.28:.404,ce,0,ae),U(J?"wings":"sizzle",.194,ce,.019,-ae),U("shards",.24,1.13*ce,.056,ae),c=H}D==="defeat"&&(U("burst",.48,.84),i.stage!==4&&U("ice",.403,1,.028),$([440,659.25,880,1108.72],.034)),D==="foot"&&W(!1,P),(D==="land"||D==="thud")&&W(!0,B),D==="level"&&$([587.3,740,880],.019),D==="jump"&&(v("key13",1.06,.021,0,H,n),A("harp",M[3]+12,H,.032,.22,.46,s)),D==="sweet"&&A("bell",M[1+P.s%4]+12,H,.025,.22,.4,s),D==="lose"&&(P!=="Missed the keys"&&(v("key11",.48,.089,0,H,n),v("key6",.52,.05,.15,H+.052,n)),[4,3,2,1].forEach((J,ce)=>A("wood",M[J]-(ce>1?12:0),H+.07*ce,.05,-.1,.33,s))),(D==="win"||D==="complete")&&$([293.7,440,587.3,740,880,1174.6],.036)}return{wake:I,event:Z,chime:$,update:k,volume:b,toggle(){i.sound=!i.sound,i.sound&&I(),b()}}}var gt=i=>document.getElementById(i),Uu="sugarstride.v1",we=Cu();try{Object.assign(we,JSON.parse(localStorage.getItem(Uu)||"{}"))}catch{}var Yn=()=>{try{localStorage.setItem(Uu,JSON.stringify(we))}catch{}},Zn=Du(we),ss,_t,qe,as=new Set,Dn="",Va=!0,Zs=0,Br=0,Lu=-1,rc=null,Ys=gt("book"),qs=gt("panel"),vg={"Missed the keys":"\u8E29\u7A7A\u4E86","Aim for the arch":"\u6CA1\u51B2\u8FDB\u62F1\u95E8","Peppermint collision":"\u649E\u4E0A\u8584\u8377\u5377","Jump or dodge the strike":"\u8EB2\u5F00\u6216\u8DF3\u51FA\u843D\u70B9","Jump over the roll":"\u8DF3\u8FC7\u6EDA\u7B52","Dodge the wheels":"\u8EB2\u5F00\u8F6C\u8F6E","Dodge the chocolate":"\u649E\u4E0A\u5927\u5757\u5DE7\u514B\u529B","Jump over the chocolate":"\u8DF3\u8FC7\u5DE7\u514B\u529B","The storm caught up":"\u98CE\u66B4\u8FFD\u4E0A\u6765\u4E86"},Or=i=>i.toFixed(2)+" s";function os(i,e=1.2){Xs("notice",i),Zs=(_t?.time||0)+e}function xg(i,e){if(i==="reset"){Va=!0,Br=0,Yn();return}Zn.event(i,e,qe.key);let t=_t.time,n=(s,r,o=1)=>ss.burst(qe.x,qe.y+.26,-qe.s,s,r,o);switch(i){case"sweet":n(16764501,we.less?2:10,.72);break;case"thud":case"land":we.less||n(16770952,13,.79);break;case"level":t>Zs-.3&&!_t.training&&os("\u7B49\u7EA7 "+e,.83),we.less||n(16773033,16);break;case"trail":ss.burst(qe.x,qe.y+.267,-qe.s,Ru[we.trail],1+we.trail,.48);break;case"step":(t>Lu+.58||e>_i(we))&&!we.less&&(Lu=t,Br=t+.49,gt("pop").textContent="+"+e);break;case"win":Yn(),os("+"+e.reward+" \u573A\u80DC   \xB7   "+Or(e.runTime)+(e.record?"   \xB7   \u4E2A\u4EBA\u6700\u4F73":""),1.94),we.less||(n(16754754,56,2),n(16740227,27,2.5));break;case"complete":rc=e,Yn(),yi("end");break;case"lose":os(vg[e]||e,qe.crash.duration-.08),!we.less&&!qe.crash.drop&&ss.burst(qe.x,qe.y+.84,-qe.s-.26,16756803,26,1.43);break}}function oc(){Zn.toggle(),Nu(),Yn()}function Nu(){let i=we.sound?"\u9759\u97F3":"\u5F00\u542F\u58F0\u97F3";gt("audio").title=i+" (m)",gt("audio").setAttribute("aria-label",i),gt("audio").querySelector("use").setAttribute("href",we.sound?"#loud":"#quiet")}var _g=["\u5E38\u9752\u5C71\u8C37","\u706F\u7B3C\u4E4B\u57CE","\u51B0\u5DDD\u4E4B\u51A0"],Fu=[["step","\u6B65\u5E45","\u53CC\u500D","\u4E09\u500D","\u56DB\u500D",[2,6,12]],["trail","\u62D6\u5C3E","\u73AB\u7470","\u8584\u8377","\u5170\u82B1",[1,4,9]],["aura","\u5149\u6655","\u871C\u91D1","\u78A7\u6E7E","\u7D2B\u6676",[3,7,12]]],yg=(i,e,t,n)=>`<button class="offer" data-id="${i}" ${t===null||t>we.wins?"disabled":""}><span>${e}<small>${n}</small></span><span>${t===null?"\u5DF2\u6EE1\u7EA7":t+" \u573A\u80DC"}</span></button>`,on=(i,e,t="")=>`<button data-id="${i}" class="${t}">${e}</button>`;function yi(i,e=""){Dn=i,as.clear(),rs.reset();let t,n="",s="Keyboard Skies",r=`<p class="balance">${we.wins} \u573A\u80DC &nbsp; \xB7 &nbsp; \u6BCF\u6B65 +${_i(we)} &nbsp; \xB7 &nbsp; \u7B49\u7EA7 ${is(we)[0]}</p>`;if(i==="pause")t="\u6682\u505C",n=`<p>${Ur[we.stage]} \xB7 ${Or(_t.timer)}${we.best[we.stage]?" \xB7 \u6700\u4F73 "+Or(we.best[we.stage]):""}</p>
  <div class="grid">${on("resume","\u7EE7\u7EED","mainBtn")}${on("again","\u91CD\u5F00\u672C\u5173")}${on("shop","\u5347\u7EA7")}${on("select","\u9009\u5173")}${on("guide","\u73A9\u6CD5\u8BF4\u660E")}${on("train","\u901F\u5EA6\u8BAD\u7EC3")}</div>
  <div class="slider"><label for="pace">\u901F\u5EA6\u4E0A\u9650</label><input type="range" min="65" max="100" step="5" id="pace" value="${we.limit}"><output id="percent" for="pace">${we.limit}%</output></div>
  <label class="setting">\u81EA\u52A8\u5954\u8DD1<input id="running" type="checkbox" ${we.auto?"checked":""}></label>
  <label class="setting">\u4E0E\u6700\u4F73\u56DE\u653E\u7ADE\u901F<input id="race" type="checkbox" ${we.race?"checked":""}></label>
  <label class="setting">\u51CF\u5C11\u52A8\u6001<input id="motion" type="checkbox" ${we.less?"checked":""}></label>
  <label class="setting">\u97F3\u6548<input id="sound" type="checkbox" ${we.effects?"checked":""}></label>
  <div class="slider"><label for="keys">\u952E\u58F0</label><input type="range" min="0" max="100" step="1" id="keys" value="${we.keys}"><output id="keyLevel" for="keys">${we.keys}%</output></div>
  <div class="slider"><label for="music">\u97F3\u4E50</label><input type="range" min="0" max="100" step="5" id="music" value="${we.music}"><output id="mix" for="music">${we.music}%</output></div>`;else if(i==="shop"){t="\u5347\u7EA7",n=r;for(let[c,l,...f]of Fu){let h=we[c],u={...we,[c]:h+1};n+=yg(c,l+(h>0?" \xB7 "+f[h-1]:""),h===3?null:f[3][h],h===3?"\u5DF2\u6EE1\u9636":f[h]+" \xB7 \u6BCF\u6B65 +"+_i(u))}let a=10+we.rebirth*3;n+=`<button class="offer" data-id="rebirth" ${is(we)[0]<a?"disabled":""}><span>\u91CD\u751F \xB7 \xD7${we.rebirth+2}<small>\u91CD\u7F6E\u901F\u5EA6\uFF0C\u6362\u53D6\u957F\u4E45\u500D\u7387</small></span><span>\u9700\u7B49\u7EA7 ${a}</span></button>`,n+=`<div class="grid small">${on("pause","\u83DC\u5355")}${on("resume","\u7EE7\u7EED","mainBtn")}</div>`}else if(i==="rebirth")t="\u5F00\u59CB\u65B0\u7684\u4E00\u751F\uFF1F",n=`<p>\u901F\u5EA6\u548C\u7B49\u7EA7\u4F1A\u91CD\u7F6E\uFF0C\u6BCF\u6B65\u4F1A\u7ED9\u4F60 +${_i({...we,rebirth:we.rebirth+1})} \u901F\u5EA6\u3002\u5DF2\u4E70\u7684\u5347\u7EA7\u3001\u80DC\u573A\u548C\u89E3\u9501\u7684\u5173\u5361\u5168\u90E8\u4FDD\u7559\u3002</p><div class="grid">${on("shop","\u8FD4\u56DE")}${on("confirm","\u91CD\u751F","mainBtn")}</div>`;else if(i==="guide")t="\u73A9\u6CD5\u8BF4\u660E",n=`<div class="guide"><p>\u7A7F\u8FC7\u6BCF\u5EA7\u91D1\u8272\u62F1\u95E8\u3002\u6BCF\u8DD1\u4E00\u6B65\u90FD\u5728\u63D0\u901F\uFF0C\u5E26\u7FC5\u8180\u7684\u706B\u661F\u4E00\u6B21\u7ED9\u4F60\u4E09\u6B65\u989D\u5916\u901F\u5EA6\u3002</p>
  <p>\u7528\u65B9\u5411\u952E\u6216 w\u3001a\u3001s\u3001d \u79FB\u52A8\uFF0C\u7A7A\u683C\u8DF3\uFF0C\u6309\u4F4F shift \u51CF\u901F\u3002\u624B\u673A\u4E0A\u62D6\u52A8\u5DE6\u4FA7\u6447\u6746\u5411\u524D\u8DD1\uFF0C\u5DE6\u53F3\u62E8\u52A8\u8F6C\u5411\uFF1B\u8F7B\u63A8\u6447\u6746\u5C31\u80FD\u51CF\u901F\uFF0C\u53F3\u4FA7\u6309\u952E\u8DF3\u3002</p>
  <p>\u91D1\u8272\u7BAD\u5934\u662F\u7F3A\u53E3\u524D\u7684\u6700\u540E\u4E00\u6392\u3002\u671D\u6DE1\u84DD\u8272\u7684\u8FB9\u7F18\u8DF3\uFF0C\u6216\u8DF3\u8FC7\u4F4E\u77EE\u7684\u680F\u6746\u3002\u7ED5\u5F00\u9AD8\u7684\u5DE7\u514B\u529B\u5757\uFF0C\u8EB2\u5F00\u8F6C\u8F6E\uFF0C\u8DF3\u8FC7\u6761\u7EB9\u6EDA\u7B52\u3002\u6BCF\u7B2C\u4E94\u5173\u6709\u5B88\u536B\uFF0C\u907F\u5F00\u5B83\u6807\u8BB0\u7684\u843D\u70B9\uFF0C\u8DD1\u8D62\u98CE\u66B4\u3002</p>
  <p>\u6309 u \u7528\u80DC\u573A\u4E70\u5347\u7EA7\uFF0Cm \u5207\u6362\u58F0\u97F3\uFF0CEsc \u6682\u505C\u3002\u5F00\u81EA\u52A8\u5954\u8DD1\u65F6\uFF0C\u5411\u524D\u63A8\u542F\u52A8\uFF0C\u5411\u540E\u62C9\u5239\u8F66\u3002</p></div>${on("pause","\u8FD4\u56DE\u83DC\u5355","wide")}`;else if(i==="select"){t="\u9009\u5173",n=`<p>${we.race?"\u4E0E\u6700\u4F73\u56DE\u653E\u7684\u84DD\u8272\u5E7D\u7075\u7ADE\u901F\uFF0C\u8D62\u66F4\u591A\u80DC\u573A\u3002":"\u91CD\u6253\u5173\u5361\u5237\u65B0\u6700\u5FEB\u65F6\u95F4\uFF0C\u8D62\u66F4\u591A\u80DC\u573A\u3002"}</p>`;for(let a=0;a<3;a++){n+="<h3>"+_g[a]+"</h3>";for(let c=a*5;c<a*5+5;c++)n+=`<button class="pick" data-id="stage${c}" ${c>we.unlocked?"disabled":""}><span>${c+1} \xB7 ${Ur[c]}</span><span>${c>we.unlocked?"\u672A\u89E3\u9501":we.best[c]?Or(we.best[c]):"\u5F00\u8DD1"}</span></button>`}n+=on("pause","\u8FD4\u56DE\u83DC\u5355","wide")}else i==="end"&&(t="\u4E91\u6D77\u4E4B\u4E0A",n=`<p>\u5168\u90E8 15 \u5173\u901A\u5173\u3002\u6700\u540E\u4E00\u5EA7\u62F1\u95E8\u7ED9\u4F60 ${rc.reward} \u573A\u80DC\u573A\uFF0C\u7528\u65F6${Or(rc.runTime)}\u3002</p>${r}<div class="grid">${on("stage0","\u518D\u8DD1\u4E00\u6B21","mainBtn")}${on("select","\u6700\u5FEB\u7EAA\u5F55")}</div>`);qs.innerHTML=`<button data-id="resume" aria-label="\u5173\u95ED\u5E76\u7EE7\u7EED" class="close"><svg aria-hidden="true"><use href="#cross"/></svg></button><div class="eyebrow"><svg aria-hidden="true"><use href="#wing"/></svg>${s}<svg aria-hidden="true"><use href="#wing"/></svg></div><h2 id="heading">${t}</h2>${n}`,Ys.open||Ys.showModal(),Ys.scrollTop=0,((e?qs.querySelector('[data-id="'+e+'"]:enabled'):null)||qs.querySelector(".mainBtn")||qs.querySelector("button")).focus({preventScroll:!0})}function Ws(i){Dn="",as.clear(),rs.reset(),Ys.open&&Ys.close(),i!==void 0&&(_t.reset(i),Zs=0),document.activeElement?.blur(),Yn()}qs.addEventListener("click",i=>{let e=i.target.closest("button")?.dataset.id;if(e)if(Zn.wake(),e==="resume")Ws();else if(e==="again")Ws(we.stage);else if(e.startsWith("stage"))Ws(+e.slice(5));else if(e==="train")Ws(we.stage),_t.train(!0);else if(e==="confirm")we.speed=0,we.rebirth++,Zn.chime([440,554,659,880,1108]),Ws(we.stage),os("\u91CD\u751F \xB7 \u6BCF\u6B65 +"+_i(we),1.7);else{let t=Fu.find(n=>n[0]===e);if(t){let n=t[5][we[e]];we.wins>=n&&(we.wins-=n,we[e]++,Yn(),Zn.chime([554,659,988]),yi("shop",e))}else yi(e)}});qs.addEventListener("input",i=>{let e=i.target;e.id==="pace"&&(gt("percent").textContent=e.value+"%",we.limit=+e.value),e.id==="race"&&(we.race=e.checked),e.id==="motion"&&(we.less=e.checked),e.id==="running"&&(we.auto=e.checked),(e.id==="sound"||e.id==="music"||e.id==="keys")&&(e.id==="sound"?we.effects=e.checked:e.id==="keys"?(we.keys=+e.value,gt("keyLevel").textContent=we.keys+"%"):(we.music=+e.value,gt("mix").textContent=we.music+"%"),!we.sound&&(e.id==="sound"?we.effects:we[e.id]>0)&&oc(),Zn.wake(),Zn.volume()),Yn()});Ys.addEventListener("cancel",i=>{i.preventDefault(),Dn!=="pause"&&Dn!=="end"?yi("pause"):Ws()});gt("shop").onclick=()=>yi("shop");gt("menu").onclick=()=>yi("pause");gt("audio").onclick=()=>{oc(),gt("audio").blur()};function Ou(i){!_t||Dn||(Zn.wake(),_t.training&&(_t.train(!1),Zs=0),i==="Space"&&_t.jump(),as.add(i))}window.addEventListener("keydown",i=>{if(!_t||Dn||i.ctrlKey||i.altKey||i.metaKey)return;let e=i.code;if(!(e==="Space"&&i.target instanceof HTMLButtonElement)&&["Escape","KeyP","KeyU","KeyM","Space","ArrowUp","ArrowRight","ArrowLeft","ArrowDown","KeyW","KeyA","KeyS","KeyD","ShiftLeft","ShiftRight"].includes(e)){if(i.preventDefault(),i.repeat)return;if(e==="Escape"||e==="KeyP"){yi("pause");return}if(e==="KeyU"){yi("shop");return}if(e==="KeyM"){oc();return}document.activeElement?.blur(),Ou(e)}});window.addEventListener("keyup",i=>as.delete(i.code));var rs=vc(()=>!!_t&&!Dn,()=>{Zn.wake(),_t.training&&(_t.train(!1),Zs=0)},()=>{Ou("Space"),as.delete("Space")});function Bu(){as.clear(),rs.reset(),_t&&!Dn&&!qe.fresh&&yi("pause"),Yn()}window.addEventListener("blur",Bu);document.addEventListener("visibilitychange",()=>{document.hidden&&Bu()});window.addEventListener("pagehide",Yn);function Xs(i,e){let t=gt(i);t.textContent!==String(e)&&(t.textContent=e)}function Mg(){let i=_t.time,[e,t]=is(we);Xs("speed",we.speed<1e4?we.speed:we.speed<1e6?Math.floor(we.speed/1e3)+"k":Math.floor(we.speed/1e6)+"m"),Xs("level","\u7B49\u7EA7 "+e),gt("exp").style.width=t*100+"%",Xs("stage","\u7B2C "+(qe.stage+1)+" \u5173"),Xs("name",Ur[qe.stage]),Xs("wins",we.wins>=1e4?Math.floor(we.wins/1e3)+"k":we.wins),gt("done").style.width=Ve((qe.s-ft[qe.stage])/qn[qe.stage]*100,0,100)+"%";let n=Math.round(parseFloat(gt("done").style.width));+gt("road").getAttribute("aria-valuenow")!==n&&gt("road").setAttribute("aria-valuenow",n);let s=we.less?16:qe.ground?Math.hypot(qe.vx,qe.vs)<.15?16:Math.floor(qe.strides%2*8):22+(qe.vy<0?1:0);gt("mini").style.backgroundPosition=s%8*100/7+"% "+Math.floor(s/8)*50+"%",gt("hint").classList.toggle("hide",!qe.fresh);let r=Gs(qe),o=r&&!qe.loss&&qe.ground&&qe.vs>0&&r.lip>=qe.s&&r.lip-qe.s<Math.min(.53*qe.vs,Math.max(1.42,.71*qe.vs-(r.end-r.lip)-.22));gt("hop").classList.toggle("cue",!!o),o?os("\u8DF3",.09):_t.training?os("\u8BAD\u7EC3 \xB7 \u79FB\u52A8\u8DD1\u5B8C\u6574\u6BB5",.1):qe.chase>0&&!qe.loss&&qe.s-ft[qe.stage]-qe.chase<7&&os("\u8DD1\u8D62\u98CE\u66B4",.1),gt("notice").style.opacity=i<Zs?1:0,gt("fade").style.opacity=qe.crash&&!we.less?Ve((qe.crash.age-qe.crash.duration+.21)*5.4,0,1):0,gt("pop").style.opacity=i<Br?1:0,i<Br&&(gt("pop").style.transform="translateY("+Math.round((Br-i)*72-36)+"px)")}async function bg(){await Promise.all([gc(),document.fonts.load("600 110px Dm"),document.fonts.load("550 30px Fraunces")]),ss=await Au(),_t=Iu(we,xg),qe=_t.p,Nu();let i=performance.now(),e=0;function t(n){let s=Ve((n-i)/1e3,0,.072);if(i=n,Zn.update(qe,Dn),Dn&&ss.resized&&ss.draw(qe,_t.time,0,we,!0,_t.rival()),!Dn&&s>0){let r=(...o)=>o.some(a=>as.has(a));_t.advance(s,{up:r("KeyW","ArrowUp")||Math.max(0,rs.axes.y),down:r("KeyS","ArrowDown")||Math.max(0,-rs.axes.y),left:r("KeyA","ArrowLeft")||Math.max(0,-rs.axes.x),right:r("KeyD","ArrowRight")||Math.max(0,rs.axes.x),slow:r("ShiftLeft","ShiftRight")}),ss.draw(qe,_t.time,s,we,Va,_t.rival()),Va&&(gt("loading").hidden=!0),Va=!1,Mg(),_t.time-e>2&&(Yn(),e=_t.time)}requestAnimationFrame(t)}requestAnimationFrame(t)}bg().catch(i=>{console.error(i);let e=gt("loading");e.hidden=!1,e.querySelector("span").textContent=/WebGL/i.test(i.message)?"\u8BF7\u7528\u652F\u6301 WebGL 2 \u5E76\u5F00\u542F\u786C\u4EF6\u52A0\u901F\u7684\u6D4F\u89C8\u5668\u6253\u5F00\u3002":"\u5173\u5361\u52A0\u8F7D\u5931\u8D25\uFF0C\u8BF7\u68C0\u67E5\u7F51\u7EDC\u540E\u91CD\u8BD5\u3002";let t=e.querySelector("button");t.hidden=!1,t.onclick=()=>location.reload()});})();
