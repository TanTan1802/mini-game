// Tự động tạo bằng scripts/build-3d.js từ src/table3d/ — đừng sửa tay. Gồm Three.js (MIT) và GSAP (giấy phép "Standard no-charge").
(()=>{function Si(s){if(s===void 0)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return s}function Id(s,t){s.prototype=Object.create(t.prototype),s.prototype.constructor=s,s.__proto__=t}var ks={autoSleep:120,force3D:"auto",nullTargetWarn:1,units:{lineHeight:""}},zr={duration:.5,overwrite:!1,delay:0},ih,je,Te,Ln=1e8,me=1/Ln,Jc=Math.PI*2,n0=Jc/4,i0=0,Ld=Math.sqrt,s0=Math.cos,r0=Math.sin,an=function(t){return typeof t=="string"},Ue=function(t){return typeof t=="function"},bi=function(t){return typeof t=="number"},Dd=function(t){return typeof t>"u"},si=function(t){return typeof t=="object"},mn=function(t){return t!==!1},sh=function(){return typeof window<"u"},ro=function(t){return Ue(t)||an(t)},Nd=typeof ArrayBuffer=="function"&&ArrayBuffer.isView||function(){},rn=Array.isArray,a0=/random\([^)]+\)/g,o0=/,\s*/g,bd=/(?:-?\.?\d|\.)+/gi,l0=/[-+=.]*\d+[.e\-+]*\d*[e\-+]*\d*/g,Ud=/[-+=.]*\d+[.e-]*\d*[a-z%]*/g,Gc=/[-+=.]*\d+\.?\d*(?:e-|e\+)?\d*/gi,c0=/[+-]=-?[.\d]+/,h0=/[^,'"\[\]\s]+/gi,u0=/^[+\-=e\s\d]*\d+[.\d]*([a-z]*|%)\s*$/i,Ce,ni,$c,rh,Mn={},co={},Fd,Od=function(t){return(co=Vs(t,Mn))&&bn},Bd=function(t,e){return console.warn("Invalid property",t,"set to",e,"Missing plugin? gsap.registerPlugin()")},kr=function(t,e){return!e&&console.warn(t)},zd=function(t,e){return t&&(Mn[t]=e)&&co&&(co[t]=e)||Mn},Vr=function(){return 0},d0={suppressEvents:!0,isStart:!0,kill:!1},ao={suppressEvents:!0,kill:!1},f0={suppressEvents:!0},ah={},Vi=[],Kc={},kd,In={},Hc={},wd=30,oo=[],oh="",lh=function(t){var e=t[0],n,i;if(si(e)||Ue(e)||(t=[t]),!(n=(e._gsap||{}).harness)){for(i=oo.length;i--&&!oo[i].targetTest(e););n=oo[i]}for(i=t.length;i--;)t[i]&&(t[i]._gsap||(t[i]._gsap=new V0(t[i],n)))||t.splice(i,1);return t},Ur=function(t){return t._gsap||lh(Dn(t))[0]._gsap},p0=function(t,e,n){return(n=t[e])&&Ue(n)?t[e]():Dd(n)&&t.getAttribute&&t.getAttribute(e)||n},wi=function(t,e){return(t=t.split(",")).forEach(e)||t},m0=function(t){return Math.round(t*1e5)/1e5||0},Ee=function(t){return Math.round(t*1e7)/1e7||0},Vd=function(t,e){var n=e.charAt(0),i=parseFloat(e.substr(2));return t=parseFloat(t),n==="+"?t+i:n==="-"?t-i:n==="*"?t*i:t/i},g0=function(t,e){for(var n=e.length,i=0;t.indexOf(e[i])<0&&++i<n;);return i<n},ho=function(){var t=Vi.length,e=Vi.slice(0),n,i;for(Kc={},Vi.length=0,n=0;n<t;n++)i=e[n],i&&i._lazy&&(i.render(i._lazy[0],i._lazy[1],!0)._lazy=0)},ch=function(t){return!!(t._initted||t._startAt||t.add)},Gd=function(t,e,n,i){Vi.length&&!je&&ho(),t.render(e,n,i||!!(je&&e<0&&ch(t))),Vi.length&&!je&&ho()},Hd=function(t){var e=parseFloat(t);return(e||e===0)&&(t+"").match(h0).length<2?e:an(t)?t.trim():t},Wd=function(t){return t},Sn=function(t,e){for(var n in e)n in t||(t[n]=e[n]);return t},_0=function(t){return function(e,n){for(var i in n)i in e||i==="duration"&&t||i==="ease"||(e[i]=n[i])}},Vs=function(t,e){for(var n in e)t[n]=e[n];return t},Td=function s(t,e){for(var n in e)n!=="__proto__"&&n!=="constructor"&&n!=="prototype"&&(t[n]=si(e[n])?s(t[n]||(t[n]={}),e[n]):e[n]);return t},uo=function(t,e){var n={},i;for(i in t)i in e||(n[i]=t[i]);return n},Fr=function(t){var e=t.parent||Ce,n=t.keyframes?_0(rn(t.keyframes)):Sn;if(mn(t.inherit))for(;e;)n(t,e.vars.defaults),e=e.parent||e._dp;return t},x0=function(t,e){for(var n=t.length,i=n===e.length;i&&n--&&t[n]===e[n];);return n<0},Xd=function(t,e,n,i,r){n===void 0&&(n="_first"),i===void 0&&(i="_last");var a=t[i],o;if(r)for(o=e[r];a&&a[r]>o;)a=a._prev;return a?(e._next=a._next,a._next=e):(e._next=t[n],t[n]=e),e._next?e._next._prev=e:t[i]=e,e._prev=a,e.parent=e._dp=t,e},_o=function(t,e,n,i){n===void 0&&(n="_first"),i===void 0&&(i="_last");var r=e._prev,a=e._next;r?r._next=a:t[n]===e&&(t[n]=a),a?a._prev=r:t[i]===e&&(t[i]=r),e._next=e._prev=e.parent=null},Gi=function(t,e){t.parent&&(!e||t.parent.autoRemoveChildren)&&t.parent.remove&&t.parent.remove(t),t._act=0},fs=function(t,e){if(t&&(!e||e._end>t._dur||e._start<0))for(var n=t;n;)n._dirty=1,n=n.parent;return t},v0=function(t){for(var e=t.parent;e&&e.parent;)e._dirty=1,e.totalDuration(),e=e.parent;return t},Qc=function(t,e,n,i){return t._startAt&&(je?t._startAt.revert(ao):t.vars.immediateRender&&!t.vars.autoRevert||t._startAt.render(e,!0,i))},y0=function s(t){return!t||t._ts&&s(t.parent)},Ad=function(t){return t._repeat?Gs(t._tTime,t=t.duration()+t._rDelay)*t:0},Gs=function(t,e){var n=Math.floor(t=Ee(t/e));return t&&n===t?n-1:n},fo=function(t,e){return(t-e._start)*e._ts+(e._ts>=0?0:e._dirty?e.totalDuration():e._tDur)},xo=function(t){return t._end=Ee(t._start+(t._tDur/Math.abs(t._ts||t._rts||me)||0))},vo=function(t,e){var n=t._dp;return n&&n.smoothChildTiming&&t._ts&&(t._start=Ee(n._time-(t._ts>0?e/t._ts:((t._dirty?t.totalDuration():t._tDur)-e)/-t._ts)),xo(t),n._dirty||fs(n,t)),t},qd=function(t,e){var n;if((e._time||!e._dur&&e._initted||e._start<t._time&&(e._dur||!e.add))&&(n=fo(t.rawTime(),e),(!e._dur||Xr(0,e.totalDuration(),n)-e._tTime>me)&&e.render(n,!0)),fs(t,e)._dp&&t._initted&&t._time>=t._dur&&t._ts){if(t._dur<t.duration())for(n=t;n._dp;)n.rawTime()>=0&&n.totalTime(n._tTime),n=n._dp;t._zTime=-me}},ii=function(t,e,n,i){return e.parent&&Gi(e),e._start=Ee((bi(n)?n:!n&&po(e)&&(!t._last||t._last._start>=t._time)?t._last?t._last._start:t._time:n||t!==Ce?Pn(t,n,e):t._time)+e._delay),e._end=Ee(e._start+(e.totalDuration()/Math.abs(e.timeScale())||0)),Xd(t,e,"_first","_last",t._sort?"_start":0),po(e)||(t._recent=e),i||qd(t,e),t._ts<0&&vo(t,t._tTime),t},Yd=function(t,e){return(Mn.ScrollTrigger||Bd("scrollTrigger",e))&&Mn.ScrollTrigger.create(e,t)},Zd=function(t,e,n,i,r){if(dh(t,e,r),!t._initted)return 1;if(!n&&t._pt&&!je&&(t._dur&&t.vars.lazy!==!1||!t._dur&&t.vars.lazy)&&kd!==Vn.frame)return Vi.push(t),t._lazy=[r,i],1},M0=function s(t){var e=t.parent;return e&&e._ts&&e._initted&&!e._lock&&(e.rawTime()<0||s(e))},po=function(t){var e=t.data;return e==="isFromStart"||e==="isStart"},S0=function(t,e,n,i){var r=t.ratio,a=e<0||!e&&(!t._start&&M0(t)&&!(!t._initted&&po(t))||(t._ts<0||t._dp._ts<0)&&!po(t))?0:1,o=t._rDelay,l=0,c,h,u;if(o&&t._repeat&&(l=Xr(0,t._tDur,e),h=Gs(l,o),t._yoyo&&h&1&&(a=1-a),h!==Gs(t._tTime,o)&&(r=1-a,t.vars.repeatRefresh&&t._initted&&t.invalidate())),a!==r||je||i||t._zTime===me||!e&&t._zTime){if(!t._initted&&Zd(t,e,i,n,l))return;for(u=t._zTime,t._zTime=e||(n?me:0),n||(n=e&&!u),t.ratio=a,t._from&&(a=1-a),t._time=0,t._tTime=l,c=t._pt;c;)c.r(a,c.d),c=c._next;e<0&&Qc(t,e,n,!0),t._onUpdate&&!n&&yn(t,"onUpdate"),l&&t._repeat&&!n&&t.parent&&yn(t,"onRepeat"),(e>=t._tDur||e<0)&&t.ratio===a&&(a&&Gi(t,1),!n&&!je&&(yn(t,a?"onComplete":"onReverseComplete",!0),t._prom&&t._prom()))}else t._zTime||(t._zTime=e)},b0=function(t,e,n){var i;if(n>e)for(i=t._first;i&&i._start<=n;){if(i.data==="isPause"&&i._start>e)return i;i=i._next}else for(i=t._last;i&&i._start>=n;){if(i.data==="isPause"&&i._start<e)return i;i=i._prev}},Hs=function(t,e,n,i){var r=t._repeat,a=Ee(e)||0,o=t._tTime/t._tDur;return o&&!i&&(t._time*=a/t._dur),t._dur=a,t._tDur=r?r<0?1e10:Ee(a*(r+1)+t._rDelay*r):a,o>0&&!i&&vo(t,t._tTime=t._tDur*o),t.parent&&xo(t),n||fs(t.parent,t),t},Ed=function(t){return t instanceof pn?fs(t):Hs(t,t._dur)},w0={_start:0,endTime:Vr,totalDuration:Vr},Pn=function s(t,e,n){var i=t.labels,r=t._recent||w0,a=t.duration()>=Ln?r.endTime(!1):t._dur,o,l,c;return an(e)&&(isNaN(e)||e in i)?(l=e.charAt(0),c=e.substr(-1)==="%",o=e.indexOf("="),l==="<"||l===">"?(o>=0&&(e=e.replace(/=/,"")),(l==="<"?r._start:r.endTime(r._repeat>=0))+(parseFloat(e.substr(1))||0)*(c?(o<0?r:n).totalDuration()/100:1)):o<0?(e in i||(i[e]=a),i[e]):(l=parseFloat(e.charAt(o-1)+e.substr(o+1)),c&&n&&(l=l/100*(rn(n)?n[0]:n).totalDuration()),o>1?s(t,e.substr(0,o-1),n)+l:a+l)):e==null?a:+e},Or=function(t,e,n){var i=bi(e[1]),r=(i?2:1)+(t<2?0:1),a=e[r],o,l;if(i&&(a.duration=e[1]),a.parent=n,t){for(o=a,l=n;l&&!("immediateRender"in o);)o=l.vars.defaults||{},l=mn(l.vars.inherit)&&l.parent;a.immediateRender=mn(o.immediateRender),t<2?a.runBackwards=1:a.startAt=e[r-1]}return new ze(e[0],a,e[r+1])},Wi=function(t,e){return t||t===0?e(t):e},Xr=function(t,e,n){return n<t?t:n>e?e:n},Hi=function(t,e){return!an(t)||!(e=u0.exec(t))?"":e[1]},T0=function(t,e,n){return Wi(n,function(i){return Xr(t,e,i)})},jc=[].slice,Jd=function(t,e){return t&&si(t)&&"length"in t&&(!e&&!t.length||t.length-1 in t&&si(t[0]))&&!t.nodeType&&t!==ni},A0=function(t,e,n){return n===void 0&&(n=[]),t.forEach(function(i){var r;return an(i)&&!e||Jd(i,1)?(r=n).push.apply(r,Dn(i)):n.push(i)})||n},Dn=function(t,e,n){return Te&&!e&&Te.selector?Te.selector(t):an(t)&&!n&&($c||!Ws())?jc.call((e||rh).querySelectorAll(t),0):rn(t)?A0(t,n):Jd(t)?jc.call(t,0):t?[t]:[]},th=function(t){return t=Dn(t)[0]||kr("Invalid scope")||{},function(e){var n=t.current||t.nativeElement||t;return Dn(e,n.querySelectorAll?n:n===t?kr("Invalid scope")||rh.createElement("div"):t)}},$d=function(t){return t.sort(function(){return .5-Math.random()})},Kd=function(t){if(Ue(t))return t;var e=si(t)?t:{each:t},n=ps(e.ease),i=e.from||0,r=parseFloat(e.base)||0,a={},o=i>0&&i<1,l=isNaN(i)||o,c=e.axis,h=i,u=i;return an(i)?h=u={center:.5,edges:.5,end:1}[i]||0:!o&&l&&(h=i[0],u=i[1]),function(d,f,m){var _=(m||e).length,p=a[_],g,v,M,y,w,b,x,S,E;if(!p){if(E=e.grid==="auto"?0:(e.grid||[1,Ln])[1],!E){for(x=-Ln;x<(x=m[E++].getBoundingClientRect().left)&&E<_;);E<_&&E--}for(p=a[_]=[],g=l?Math.min(E,_)*h-.5:i%E,v=E===Ln?0:l?_*u/E-.5:i/E|0,x=0,S=Ln,b=0;b<_;b++)M=b%E-g,y=v-(b/E|0),p[b]=w=c?Math.abs(c==="y"?y:M):Ld(M*M+y*y),w>x&&(x=w),w<S&&(S=w);i==="random"&&$d(p),p.max=x-S,p.min=S,p.v=_=(parseFloat(e.amount)||parseFloat(e.each)*(E>_?_-1:c?c==="y"?_/E:E:Math.max(E,_/E))||0)*(i==="edges"?-1:1),p.b=_<0?r-_:r,p.u=Hi(e.amount||e.each)||0,n=n&&_<0?k0(n):n}return _=(p[d]-p.min)/p.max||0,Ee(p.b+(n?n(_):_)*p.v)+p.u}},eh=function(t){var e=Math.pow(10,((t+"").split(".")[1]||"").length);return function(n){var i=Ee(Math.round(parseFloat(n)/t)*t*e);return(i-i%1)/e+(bi(n)?0:Hi(n))}},Qd=function(t,e){var n=rn(t),i,r;return!n&&si(t)&&(i=n=t.radius||Ln,t.values?(t=Dn(t.values),(r=!bi(t[0]))&&(i*=i)):t=eh(t.increment)),Wi(e,n?Ue(t)?function(a){return r=t(a),Math.abs(r-a)<=i?r:a}:function(a){for(var o=parseFloat(r?a.x:a),l=parseFloat(r?a.y:0),c=Ln,h=0,u=t.length,d,f;u--;)r?(d=t[u].x-o,f=t[u].y-l,d=d*d+f*f):d=Math.abs(t[u]-o),d<c&&(c=d,h=u);return h=!i||c<=i?t[h]:a,r||h===a||bi(a)?h:h+Hi(a)}:eh(t))},jd=function(t,e,n,i){return Wi(rn(t)?!e:n===!0?!!(n=0):!i,function(){return rn(t)?t[~~(Math.random()*t.length)]:(n=n||1e-5)&&(i=n<1?Math.pow(10,(n+"").length-2):1)&&Math.floor(Math.round((t-n/2+Math.random()*(e-t+n*.99))/n)*n*i)/i})},E0=function(){for(var t=arguments.length,e=new Array(t),n=0;n<t;n++)e[n]=arguments[n];return function(i){return e.reduce(function(r,a){return a(r)},i)}},C0=function(t,e){return function(n){return t(parseFloat(n))+(e||Hi(n))}},R0=function(t,e,n){return ef(t,e,0,1,n)},tf=function(t,e,n){return Wi(n,function(i){return t[~~e(i)]})},P0=function s(t,e,n){var i=e-t;return rn(t)?tf(t,s(0,t.length),e):Wi(n,function(r){return(i+(r-t)%i)%i+t})},I0=function s(t,e,n){var i=e-t,r=i*2;return rn(t)?tf(t,s(0,t.length-1),e):Wi(n,function(a){return a=(r+(a-t)%r)%r||0,t+(a>i?r-a:a)})},hh=function(t){return t.replace(a0,function(e){var n=e.indexOf("[")+1,i=e.substring(n||7,n?e.indexOf("]"):e.length-1).split(o0);return jd(n?i:+i[0],n?0:+i[1],+i[2]||1e-5)})},ef=function(t,e,n,i,r){var a=e-t,o=i-n;return Wi(r,function(l){return n+((l-t)/a*o||0)})},L0=function s(t,e,n,i){var r=isNaN(t+e)?0:function(f){return(1-f)*t+f*e};if(!r){var a=an(t),o={},l,c,h,u,d;if(n===!0&&(i=1)&&(n=null),a)t={p:t},e={p:e};else if(rn(t)&&!rn(e)){for(h=[],u=t.length,d=u-2,c=1;c<u;c++)h.push(s(t[c-1],t[c]));u--,r=function(m){m*=u;var _=Math.min(d,~~m);return h[_](m-_)},n=e}else i||(t=Vs(rn(t)?[]:{},t));if(!h){for(l in e)uh.call(o,t,l,"get",e[l]);r=function(m){return ph(m,o)||(a?t.p:t)}}}return Wi(n,r)},Cd=function(t,e,n){var i=t.labels,r=Ln,a,o,l;for(a in i)o=i[a]-e,o<0==!!n&&o&&r>(o=Math.abs(o))&&(l=a,r=o);return l},yn=function(t,e,n){var i=t.vars,r=i[e],a=Te,o=t._ctx,l,c,h;if(r)return l=i[e+"Params"],c=i.callbackScope||t,n&&Vi.length&&ho(),o&&(Te=o),h=l?r.apply(c,l):r.call(c),Te=a,h},Dr=function(t){return Gi(t),t.scrollTrigger&&t.scrollTrigger.kill(!!je),t.progress()<1&&yn(t,"onInterrupt"),t},Bs,nf=[],sf=function(t){if(t)if(t=!t.name&&t.default||t,sh()||t.headless){var e=t.name,n=Ue(t),i=e&&!n&&t.init?function(){this._props=[]}:t,r={init:Vr,render:ph,add:uh,kill:j0,modifier:Q0,rawVars:0},a={targetTest:0,get:0,getSetter:hf,aliases:{},register:0};if(Ws(),t!==i){if(In[e])return;Sn(i,Sn(uo(t,r),a)),Vs(i.prototype,Vs(r,uo(t,a))),In[i.prop=e]=i,t.targetTest&&(oo.push(i),ah[e]=1),e=(e==="css"?"CSS":e.charAt(0).toUpperCase()+e.substr(1))+"Plugin"}zd(e,i),t.register&&t.register(bn,i,Xs)}else nf.push(t)},xe=255,Nr={aqua:[0,xe,xe],lime:[0,xe,0],silver:[192,192,192],black:[0,0,0],maroon:[128,0,0],teal:[0,128,128],blue:[0,0,xe],navy:[0,0,128],white:[xe,xe,xe],olive:[128,128,0],yellow:[xe,xe,0],orange:[xe,165,0],gray:[128,128,128],purple:[128,0,128],green:[0,128,0],red:[xe,0,0],pink:[xe,192,203],cyan:[0,xe,xe],transparent:[xe,xe,xe,0]},Wc=function(t,e,n){return t+=t<0?1:t>1?-1:0,(t*6<1?e+(n-e)*t*6:t<.5?n:t*3<2?e+(n-e)*(2/3-t)*6:e)*xe+.5|0},rf=function(t,e,n){var i=t?bi(t)?[t>>16,t>>8&xe,t&xe]:0:Nr.black,r,a,o,l,c,h,u,d,f,m;if(!i){if(t.substr(-1)===","&&(t=t.substr(0,t.length-1)),Nr[t])i=Nr[t];else if(t.charAt(0)==="#"){if(t.length<6&&(r=t.charAt(1),a=t.charAt(2),o=t.charAt(3),t="#"+r+r+a+a+o+o+(t.length===5?t.charAt(4)+t.charAt(4):"")),t.length===9)return i=parseInt(t.substr(1,6),16),[i>>16,i>>8&xe,i&xe,parseInt(t.substr(7),16)/255];t=parseInt(t.substr(1),16),i=[t>>16,t>>8&xe,t&xe]}else if(t.substr(0,3)==="hsl"){if(i=m=t.match(bd),!e)l=+i[0]%360/360,c=+i[1]/100,h=+i[2]/100,a=h<=.5?h*(c+1):h+c-h*c,r=h*2-a,i.length>3&&(i[3]*=1),i[0]=Wc(l+1/3,r,a),i[1]=Wc(l,r,a),i[2]=Wc(l-1/3,r,a);else if(~t.indexOf("="))return i=t.match(l0),n&&i.length<4&&(i[3]=1),i}else i=t.match(bd)||Nr.transparent;i=i.map(Number)}return e&&!m&&(r=i[0]/xe,a=i[1]/xe,o=i[2]/xe,u=Math.max(r,a,o),d=Math.min(r,a,o),h=(u+d)/2,u===d?l=c=0:(f=u-d,c=h>.5?f/(2-u-d):f/(u+d),l=u===r?(a-o)/f+(a<o?6:0):u===a?(o-r)/f+2:(r-a)/f+4,l*=60),i[0]=~~(l+.5),i[1]=~~(c*100+.5),i[2]=~~(h*100+.5)),n&&i.length<4&&(i[3]=1),i},af=function(t){var e=[],n=[],i=-1;return t.split(zs).forEach(function(r){var a=r.match(Ud)||[];e.push.apply(e,a),n.push(i+=a.length+1)}),e.c=n,e},Rd=function(t,e,n){var i="",r=(t+i).match(zs),a=e?"hsla(":"rgba(",o=0,l,c,h,u;if(!r)return t;if(r=r.map(function(d){return(d=rf(d,e,1))&&a+(e?d[0]+","+d[1]+"%,"+d[2]+"%,"+d[3]:d.join(","))+")"}),n&&(h=af(t),l=n.c,l.join(i)!==h.c.join(i)))for(c=t.replace(zs,"1").split(Ud),u=c.length-1;o<u;o++)i+=c[o]+(~l.indexOf(o)?r.shift()||a+"0,0,0,0)":(h.length?h:r.length?r:n).shift());if(!c)for(c=t.split(zs),u=c.length-1;o<u;o++)i+=c[o]+r[o];return i+c[u]},zs=(function(){var s="(?:\\b(?:(?:rgb|rgba|hsl|hsla)\\(.+?\\))|\\B#(?:[0-9a-f]{3,4}){1,2}\\b",t;for(t in Nr)s+="|"+t+"\\b";return new RegExp(s+")","gi")})(),D0=/hsl[a]?\(/,N0=function(t){var e=t.join(" "),n;if(zs.lastIndex=0,zs.test(e))return n=D0.test(e),t[1]=Rd(t[1],n),t[0]=Rd(t[0],n,af(t[1])),!0},Gr,Vn=(function(){var s=Date.now,t=500,e=33,n=s(),i=n,r=1e3/240,a=r,o=[],l,c,h,u,d,f,m=function _(p){var g=s()-i,v=p===!0,M,y,w,b;if((g>t||g<0)&&(n+=g-e),i+=g,w=i-n,M=w-a,(M>0||v)&&(b=++u.frame,d=w-u.time*1e3,u.time=w=w/1e3,a+=M+(M>=r?0:r-M),y=1),v||(l=c(_)),y)for(f=0;f<o.length;f++)o[f](w,d,b,p)};return u={time:0,frame:0,tick:function(){m(!0)},deltaRatio:function(p){return d/(1e3/(p||60))},wake:function(){Fd&&(!$c&&sh()&&(ni=$c=window,rh=ni.document||{},Mn.gsap=bn,(ni.gsapVersions||(ni.gsapVersions=[])).push(bn.version),Od(co||ni.GreenSockGlobals||!ni.gsap&&ni||{}),nf.forEach(sf)),h=typeof requestAnimationFrame<"u"&&requestAnimationFrame,l&&u.sleep(),c=h||function(p){return setTimeout(p,a-u.time*1e3+1|0)},Gr=1,m(2))},sleep:function(){(h?cancelAnimationFrame:clearTimeout)(l),Gr=0,c=Vr},lagSmoothing:function(p,g){t=p||1/0,e=Math.min(g||33,t)},fps:function(p){r=1e3/(p||240),a=u.time*1e3+r},add:function(p,g,v){var M=g?function(y,w,b,x){p(y,w,b,x),u.remove(M)}:p;return u.remove(p),o[v?"unshift":"push"](M),Ws(),M},remove:function(p,g){~(g=o.indexOf(p))&&o.splice(g,1)&&f>=g&&f--},_listeners:o},u})(),Ws=function(){return!Gr&&Vn.wake()},ae={},U0=/^[\d.\-M][\d.\-,\s]/,F0=/["']/g,O0=function(t){for(var e={},n=t.substr(1,t.length-3).split(":"),i=n[0],r=1,a=n.length,o,l,c;r<a;r++)l=n[r],o=r!==a-1?l.lastIndexOf(","):l.length,c=l.substr(0,o),e[i]=isNaN(c)?c.replace(F0,"").trim():+c,i=l.substr(o+1).trim();return e},B0=function(t){var e=t.indexOf("(")+1,n=t.indexOf(")"),i=t.indexOf("(",e);return t.substring(e,~i&&i<n?t.indexOf(")",n+1):n)},z0=function(t){var e=(t+"").split("("),n=ae[e[0]];return n&&e.length>1&&n.config?n.config.apply(null,~t.indexOf("{")?[O0(e[1])]:B0(t).split(",").map(Hd)):ae._CE&&U0.test(t)?ae._CE("",t):n},k0=function(t){return function(e){return 1-t(1-e)}},ps=function(t,e){return t&&(Ue(t)?t:ae[t]||z0(t))||e},gs=function(t,e,n,i){n===void 0&&(n=function(l){return 1-e(1-l)}),i===void 0&&(i=function(l){return l<.5?e(l*2)/2:1-e((1-l)*2)/2});var r={easeIn:e,easeOut:n,easeInOut:i},a;return wi(t,function(o){ae[o]=Mn[o]=r,ae[a=o.toLowerCase()]=n;for(var l in r)ae[a+(l==="easeIn"?".in":l==="easeOut"?".out":".inOut")]=ae[o+"."+l]=r[l]}),r},of=function(t){return function(e){return e<.5?(1-t(1-e*2))/2:.5+t((e-.5)*2)/2}},Xc=function s(t,e,n){var i=e>=1?e:1,r=(n||(t?.3:.45))/(e<1?e:1),a=r/Jc*(Math.asin(1/i)||0),o=function(h){return h===1?1:i*Math.pow(2,-10*h)*r0((h-a)*r)+1},l=t==="out"?o:t==="in"?function(c){return 1-o(1-c)}:of(o);return r=Jc/r,l.config=function(c,h){return s(t,c,h)},l},qc=function s(t,e){e===void 0&&(e=1.70158);var n=function(a){return a?--a*a*((e+1)*a+e)+1:0},i=t==="out"?n:t==="in"?function(r){return 1-n(1-r)}:of(n);return i.config=function(r){return s(t,r)},i};wi("Linear,Quad,Cubic,Quart,Quint,Strong",function(s,t){var e=t<5?t+1:t;gs(s+",Power"+(e-1),t?function(n){return Math.pow(n,e)}:function(n){return n},function(n){return 1-Math.pow(1-n,e)},function(n){return n<.5?Math.pow(n*2,e)/2:1-Math.pow((1-n)*2,e)/2})});ae.Linear.easeNone=ae.none=ae.Linear.easeIn;gs("Elastic",Xc("in"),Xc("out"),Xc());(function(s,t){var e=1/t,n=2*e,i=2.5*e,r=function(o){return o<e?s*o*o:o<n?s*Math.pow(o-1.5/t,2)+.75:o<i?s*(o-=2.25/t)*o+.9375:s*Math.pow(o-2.625/t,2)+.984375};gs("Bounce",function(a){return 1-r(1-a)},r)})(7.5625,2.75);gs("Expo",function(s){return Math.pow(2,10*(s-1))*s+s*s*s*s*s*s*(1-s)});gs("Circ",function(s){return-(Ld(1-s*s)-1)});gs("Sine",function(s){return s===1?1:-s0(s*n0)+1});gs("Back",qc("in"),qc("out"),qc());ae.SteppedEase=ae.steps=Mn.SteppedEase={config:function(t,e){t===void 0&&(t=1);var n=1/t,i=t+(e?0:1),r=e?1:0,a=1-me;return function(o){return((i*Xr(0,a,o)|0)+r)*n}}};zr.ease=ae["quad.out"];wi("onComplete,onUpdate,onStart,onRepeat,onReverseComplete,onInterrupt",function(s){return oh+=s+","+s+"Params,"});var V0=function(t,e){this.id=i0++,t._gsap=this,this.target=t,this.harness=e,this.get=e?e.get:p0,this.set=e?e.getSetter:hf},Hr=(function(){function s(e){this.vars=e,this._delay=+e.delay||0,(this._repeat=e.repeat===1/0?-2:e.repeat||0)&&(this._rDelay=e.repeatDelay||0,this._yoyo=!!e.yoyo||!!e.yoyoEase),this._ts=1,Hs(this,+e.duration,1,1),this.data=e.data,Te&&(this._ctx=Te,Te.data.push(this)),Gr||Vn.wake()}var t=s.prototype;return t.delay=function(n){return n||n===0?(this.parent&&this.parent.smoothChildTiming&&this.startTime(this._start+n-this._delay),this._delay=n,this):this._delay},t.duration=function(n){return arguments.length?this.totalDuration(this._repeat>0?n+(n+this._rDelay)*this._repeat:n):this.totalDuration()&&this._dur},t.totalDuration=function(n){return arguments.length?(this._dirty=0,Hs(this,this._repeat<0?n:(n-this._repeat*this._rDelay)/(this._repeat+1))):this._tDur},t.totalTime=function(n,i){if(Ws(),!arguments.length)return this._tTime;var r=this._dp;if(r&&r.smoothChildTiming&&this._ts){for(vo(this,n),!r._dp||r.parent||qd(r,this);r&&r.parent;)r.parent._time!==r._start+(r._ts>=0?r._tTime/r._ts:(r.totalDuration()-r._tTime)/-r._ts)&&r.totalTime(r._tTime,!0),r=r.parent;!this.parent&&this._dp.autoRemoveChildren&&(this._ts>0&&n<this._tDur||this._ts<0&&n>0||!this._tDur&&!n)&&ii(this._dp,this,this._start-this._delay)}return(this._tTime!==n||!this._dur&&!i||this._initted&&Math.abs(this._zTime)===me||!this._initted&&this._dur&&n||!n&&!this._initted&&(this.add||this._ptLookup))&&(this._ts||(this._pTime=n),Gd(this,n,i)),this},t.time=function(n,i){return arguments.length?this.totalTime(Math.min(this.totalDuration(),n+Ad(this))%(this._dur+this._rDelay)||(n?this._dur:0),i):this._time},t.totalProgress=function(n,i){return arguments.length?this.totalTime(this.totalDuration()*n,i):this.totalDuration()?Math.min(1,this._tTime/this._tDur):this.rawTime()>=0&&this._initted?1:0},t.progress=function(n,i){return arguments.length?this.totalTime(this.duration()*(this._yoyo&&!(this.iteration()&1)?1-n:n)+Ad(this),i):this.duration()?Math.min(1,this._time/this._dur):this.rawTime()>0?1:0},t.iteration=function(n,i){var r=this.duration()+this._rDelay;return arguments.length?this.totalTime(this._time+(n-1)*r,i):this._repeat?Gs(this._tTime,r)+1:1},t.timeScale=function(n,i){if(!arguments.length)return this._rts===-me?0:this._rts;if(this._rts===n)return this;var r=this.parent&&this._ts?fo(this.parent._time,this):this._tTime,a=this._rts<0;this._rts=+n||0,this._ts=this._ps||n===-me?0:this._rts;var o=this.totalDuration();return(a!==this._rts<0||r>0&&r<o)&&this.totalTime(Xr(-Math.abs(this._delay),o,r),i!==!1),xo(this),v0(this)},t.paused=function(n){if(!arguments.length)return this._ps;if(this._ps!==n)if(this._ps=n,n)this._pTime=this._tTime||Math.max(-this._delay,this.rawTime()),this._ts=this._act=0;else{Ws(),this._ts=this._rts;var i=this.parent&&!this.parent.smoothChildTiming?this.rawTime():this._tTime||this._pTime,r=this.progress()===1&&Math.abs(this._zTime)!==me,a;if(r)for(this._tTime-=me,a=this._first;a;){if(!a._dur&&a._zTime<0&&a._ts&&a._start<=i+me){r=!1;break}a=a._next}this.totalTime(i,r)}return this},t.startTime=function(n){if(arguments.length){this._start=Ee(n);var i=this.parent||this._dp;return i&&(i._sort||!this.parent)&&ii(i,this,this._start-this._delay),this}return this._start},t.endTime=function(n){return this._start+(mn(n)?this.totalDuration():this.duration())/Math.abs(this._ts||1)},t.rawTime=function(n){var i=this.parent||this._dp;return i?n&&(!this._ts||this._repeat&&this._time&&this.totalProgress()<1)?this._tTime%(this._dur+this._rDelay):this._ts?fo(i.rawTime(n),this):this._tTime:this._tTime},t.revert=function(n){n===void 0&&(n=f0);var i=je;return je=n,ch(this)&&(this.timeline&&this.timeline.revert(n),this.totalTime(-.01,n.suppressEvents)),this.data!=="nested"&&n.kill!==!1&&this.kill(),je=i,this},t.globalTime=function(n){for(var i=this,r=arguments.length?n:i.rawTime();i;)r=i._start+r/(Math.abs(i._ts)||1),i=i._dp;return!this.parent&&this._sat?this._sat.globalTime(n):r},t.repeat=function(n){return arguments.length?(this._repeat=n===1/0?-2:n,Ed(this)):this._repeat===-2?1/0:this._repeat},t.repeatDelay=function(n){if(arguments.length){var i=this._time;return this._rDelay=n,Ed(this),i?this.time(i):this}return this._rDelay},t.yoyo=function(n){return arguments.length?(this._yoyo=n,this):this._yoyo},t.seek=function(n,i){return this.totalTime(Pn(this,n),mn(i))},t.restart=function(n,i){return this.play().totalTime(n?-this._delay:0,mn(i)),this._dur||(this._zTime=-me),this},t.play=function(n,i){return n!=null&&this.seek(n,i),this.reversed(!1).paused(!1)},t.reverse=function(n,i){return n!=null&&this.seek(n||this.totalDuration(),i),this.reversed(!0).paused(!1)},t.pause=function(n,i){return n!=null&&this.seek(n,i),this.paused(!0)},t.resume=function(){return this.paused(!1)},t.reversed=function(n){return arguments.length?(!!n!==this.reversed()&&this.timeScale(-this._rts||(n?-me:0)),this):this._rts<0},t.invalidate=function(){return this._initted=this._act=0,this._zTime=-me,this},t.isActive=function(){var n=this.parent||this._dp,i=this._start,r;return!!(!n||this._ts&&this._initted&&n.isActive()&&(r=n.rawTime(!0))>=i&&r<this.endTime(!0)-me)},t.eventCallback=function(n,i,r){var a=this.vars;return arguments.length>1?(i?(a[n]=i,r&&(a[n+"Params"]=r),n==="onUpdate"&&(this._onUpdate=i)):delete a[n],this):a[n]},t.then=function(n){var i=this,r=i._prom;return new Promise(function(a){var o=Ue(n)?n:Wd,l=function(){var h=i.then;i.then=null,r&&r(),Ue(o)&&(o=o(i))&&(o.then||o===i)&&(i.then=h),a(o),i.then=h};i._initted&&i.totalProgress()===1&&i._ts>=0||!i._tTime&&i._ts<0?l():i._prom=l})},t.kill=function(){Dr(this)},s})();Sn(Hr.prototype,{_time:0,_start:0,_end:0,_tTime:0,_tDur:0,_dirty:0,_repeat:0,_yoyo:!1,parent:null,_initted:!1,_rDelay:0,_ts:1,_dp:0,ratio:0,_zTime:-me,_prom:0,_ps:!1,_rts:1});var pn=(function(s){Id(t,s);function t(n,i){var r;return n===void 0&&(n={}),r=s.call(this,n)||this,r.labels={},r.smoothChildTiming=!!n.smoothChildTiming,r.autoRemoveChildren=!!n.autoRemoveChildren,r._sort=mn(n.sortChildren),Ce&&ii(n.parent||Ce,Si(r),i),n.reversed&&r.reverse(),n.paused&&r.paused(!0),n.scrollTrigger&&Yd(Si(r),n.scrollTrigger),r}var e=t.prototype;return e.to=function(i,r,a){return Or(0,arguments,this),this},e.from=function(i,r,a){return Or(1,arguments,this),this},e.fromTo=function(i,r,a,o){return Or(2,arguments,this),this},e.set=function(i,r,a){return r.duration=0,r.parent=this,Fr(r).repeatDelay||(r.repeat=0),r.immediateRender=!!r.immediateRender,new ze(i,r,Pn(this,a),1),this},e.call=function(i,r,a){return ii(this,ze.delayedCall(0,i,r),a)},e.staggerTo=function(i,r,a,o,l,c,h){return a.duration=r,a.stagger=a.stagger||o,a.onComplete=c,a.onCompleteParams=h,a.parent=this,new ze(i,a,Pn(this,l)),this},e.staggerFrom=function(i,r,a,o,l,c,h){return a.runBackwards=1,Fr(a).immediateRender=mn(a.immediateRender),this.staggerTo(i,r,a,o,l,c,h)},e.staggerFromTo=function(i,r,a,o,l,c,h,u){return o.startAt=a,Fr(o).immediateRender=mn(o.immediateRender),this.staggerTo(i,r,o,l,c,h,u)},e.render=function(i,r,a){var o=this._time,l=this._dirty?this.totalDuration():this._tDur,c=this._dur,h=i<=0?0:Ee(i),u=this._zTime<0!=i<0&&(this._initted||!c),d,f,m,_,p,g,v,M,y,w,b,x;if(this!==Ce&&h>l&&i>=0&&(h=l),h!==this._tTime||a||u){if(o!==this._time&&c&&(h+=this._time-o,i+=this._time-o),d=h,y=this._start,M=this._ts,g=!M,u&&(c||(o=this._zTime),(i||!r)&&(this._zTime=i)),this._repeat){if(b=this._yoyo,p=c+this._rDelay,this._repeat<-1&&i<0)return this.totalTime(p*100+i,r,a);if(d=Ee(h%p),h===l?(_=this._repeat,d=c):(w=Ee(h/p),_=~~w,_&&_===w&&(d=c,_--),d>c&&(d=c)),w=Gs(this._tTime,p),!o&&this._tTime&&w!==_&&this._tTime-w*p-this._dur<=0&&(w=_),b&&_&1&&(d=c-d,x=1),_!==w&&!this._lock){var S=b&&w&1,E=S===(b&&_&1);if(_<w&&(S=!S),o=S?0:h%c?c:h,this._lock=1,this.render(o||(x?0:Ee(_*p)),r,!c)._lock=0,this._tTime=h,!r&&this.parent&&yn(this,"onRepeat"),this.vars.repeatRefresh&&!x&&(this.invalidate()._lock=1,w=_),o&&o!==this._time||g!==!this._ts||this.vars.onRepeat&&!this.parent&&!this._act)return this;if(c=this._dur,l=this._tDur,E&&(this._lock=2,o=S?c:-1e-4,this.render(o,!0),this.vars.repeatRefresh&&!x&&this.invalidate()),this._lock=0,!this._ts&&!g)return this}}if(this._hasPause&&!this._forcing&&this._lock<2&&(v=b0(this,Ee(o),Ee(d)),v&&(h-=d-(d=v._start))),this._tTime=h,this._time=d,this._act=!!M,this._initted||(this._onUpdate=this.vars.onUpdate,this._initted=1,this._zTime=i,o=0),!o&&h&&c&&!r&&!w&&(yn(this,"onStart"),this._tTime!==h))return this;if(d>=o&&i>=0)for(f=this._first;f;){if(m=f._next,(f._act||d>=f._start)&&f._ts&&v!==f){if(f.parent!==this)return this.render(i,r,a);if(f.render(f._ts>0?(d-f._start)*f._ts:(f._dirty?f.totalDuration():f._tDur)+(d-f._start)*f._ts,r,a),d!==this._time||!this._ts&&!g){v=0,m&&(h+=this._zTime=-me);break}}f=m}else{f=this._last;for(var C=i<0?i:d;f;){if(m=f._prev,(f._act||C<=f._end)&&f._ts&&v!==f){if(f.parent!==this)return this.render(i,r,a);if(f.render(f._ts>0?(C-f._start)*f._ts:(f._dirty?f.totalDuration():f._tDur)+(C-f._start)*f._ts,r,a||je&&ch(f)),d!==this._time||!this._ts&&!g){v=0,m&&(h+=this._zTime=C?-me:me);break}}f=m}}if(v&&!r&&(this.pause(),v.render(d>=o?0:-me)._zTime=d>=o?1:-1,this._ts))return this._start=y,xo(this),this.render(i,r,a);this._onUpdate&&!r&&yn(this,"onUpdate",!0),(h===l&&this._tTime>=this.totalDuration()||!h&&o)&&(y===this._start||Math.abs(M)!==Math.abs(this._ts))&&(this._lock||((i||!c)&&(h===l&&this._ts>0||!h&&this._ts<0)&&Gi(this,1),!r&&!(i<0&&!o)&&(h||o||!l)&&(yn(this,h===l&&i>=0?"onComplete":"onReverseComplete",!0),this._prom&&!(h<l&&this.timeScale()>0)&&this._prom())))}return this},e.add=function(i,r){var a=this;if(bi(r)||(r=Pn(this,r,i)),!(i instanceof Hr)){if(rn(i))return i.forEach(function(o){return a.add(o,r)}),this;if(an(i))return this.addLabel(i,r);if(Ue(i))i=ze.delayedCall(0,i);else return this}return this!==i?ii(this,i,r):this},e.getChildren=function(i,r,a,o){i===void 0&&(i=!0),r===void 0&&(r=!0),a===void 0&&(a=!0),o===void 0&&(o=-Ln);for(var l=[],c=this._first;c;)c._start>=o&&(c instanceof ze?r&&l.push(c):(a&&l.push(c),i&&l.push.apply(l,c.getChildren(!0,r,a)))),c=c._next;return l},e.getById=function(i){for(var r=this.getChildren(1,1,1),a=r.length;a--;)if(r[a].vars.id===i)return r[a]},e.remove=function(i){return an(i)?this.removeLabel(i):Ue(i)?this.killTweensOf(i):(i.parent===this&&_o(this,i),i===this._recent&&(this._recent=this._last),fs(this))},e.totalTime=function(i,r){return arguments.length?(this._forcing=1,!this._dp&&this._ts&&(this._start=Ee(Vn.time-(this._ts>0?i/this._ts:(this.totalDuration()-i)/-this._ts))),s.prototype.totalTime.call(this,i,r),this._forcing=0,this):this._tTime},e.addLabel=function(i,r){return this.labels[i]=Pn(this,r),this},e.removeLabel=function(i){return delete this.labels[i],this},e.addPause=function(i,r,a){var o=ze.delayedCall(0,r||Vr,a);return o.data="isPause",this._hasPause=1,ii(this,o,Pn(this,i))},e.removePause=function(i){var r=this._first;for(i=Pn(this,i);r;)r._start===i&&r.data==="isPause"&&Gi(r),r=r._next},e.killTweensOf=function(i,r,a){for(var o=this.getTweensOf(i,a),l=o.length;l--;)ki!==o[l]&&o[l].kill(i,r);return this},e.getTweensOf=function(i,r){for(var a=[],o=Dn(i),l=this._first,c=bi(r),h;l;)l instanceof ze?g0(l._targets,o)&&(c?(!ki||l._initted&&l._ts)&&l.globalTime(0)<=r&&l.globalTime(l.totalDuration())>r:!r||l.isActive())&&a.push(l):(h=l.getTweensOf(o,r)).length&&a.push.apply(a,h),l=l._next;return a},e.tweenTo=function(i,r){r=r||{};var a=this,o=Pn(a,i),l=r,c=l.startAt,h=l.onStart,u=l.onStartParams,d=l.immediateRender,f,m=ze.to(a,Sn({ease:r.ease||"none",lazy:!1,immediateRender:!1,time:o,overwrite:"auto",duration:r.duration||Math.abs((o-(c&&"time"in c?c.time:a._time))/a.timeScale())||me,onStart:function(){if(a.pause(),!f){var p=r.duration||Math.abs((o-(c&&"time"in c?c.time:a._time))/a.timeScale());m._dur!==p&&Hs(m,p,0,1).render(m._time,!0,!0),f=1}h&&h.apply(m,u||[])}},r));return d?m.render(0):m},e.tweenFromTo=function(i,r,a){return this.tweenTo(r,Sn({startAt:{time:Pn(this,i)}},a))},e.recent=function(){return this._recent},e.nextLabel=function(i){return i===void 0&&(i=this._time),Cd(this,Pn(this,i))},e.previousLabel=function(i){return i===void 0&&(i=this._time),Cd(this,Pn(this,i),1)},e.currentLabel=function(i){return arguments.length?this.seek(i,!0):this.previousLabel(this._time+me)},e.shiftChildren=function(i,r,a){a===void 0&&(a=0);var o=this._first,l=this.labels,c;for(i=Ee(i);o;)o._start>=a&&(o._start+=i,o._end+=i),o=o._next;if(r)for(c in l)l[c]>=a&&(l[c]+=i);return fs(this)},e.invalidate=function(i){var r=this._first;for(this._lock=0;r;)r.invalidate(i),r=r._next;return s.prototype.invalidate.call(this,i)},e.clear=function(i){i===void 0&&(i=!0);for(var r=this._first,a;r;)a=r._next,this.remove(r),r=a;return this._dp&&(this._time=this._tTime=this._pTime=0),i&&(this.labels={}),fs(this)},e.totalDuration=function(i){var r=0,a=this,o=a._last,l=Ln,c,h,u;if(arguments.length)return a.timeScale((a._repeat<0?a.duration():a.totalDuration())/(a.reversed()?-i:i));if(a._dirty){for(u=a.parent;o;)c=o._prev,o._dirty&&o.totalDuration(),h=o._start,h>l&&a._sort&&o._ts&&!a._lock?(a._lock=1,ii(a,o,h-o._delay,1)._lock=0):l=h,h<0&&o._ts&&(r-=h,(!u&&!a._dp||u&&u.smoothChildTiming)&&(a._start+=Ee(h/a._ts),a._time-=h,a._tTime-=h),a.shiftChildren(-h,!1,-1/0),l=0),o._end>r&&o._ts&&(r=o._end),o=c;Hs(a,a===Ce&&a._time>r?a._time:r,1,1),a._dirty=0}return a._tDur},t.updateRoot=function(i){if(Ce._ts&&(Gd(Ce,fo(i,Ce)),kd=Vn.frame),Vn.frame>=wd){wd+=ks.autoSleep||120;var r=Ce._first;if((!r||!r._ts)&&ks.autoSleep&&Vn._listeners.length<2){for(;r&&!r._ts;)r=r._next;r||Vn.sleep()}}},t})(Hr);Sn(pn.prototype,{_lock:0,_hasPause:0,_forcing:0});var G0=function(t,e,n,i,r,a,o){var l=new Xs(this._pt,t,e,0,1,K0,null,r),c=0,h=0,u,d,f,m,_,p,g,v;for(l.b=n,l.e=i,n+="",i+="",(g=~i.indexOf("random("))&&(i=hh(i)),a&&(v=[n,i],a(v,t,e),n=v[0],i=v[1]),d=n.match(Gc)||[];u=Gc.exec(i);)m=u[0],_=i.substring(c,u.index),f?f=(f+1)%5:_.substr(-5)==="rgba("&&(f=1),m!==d[h++]&&(p=parseFloat(d[h-1])||0,l._pt={_next:l._pt,p:_||h===1?_:",",s:p,c:m.charAt(1)==="="?Vd(p,m)-p:parseFloat(m)-p,m:f&&f<4?Math.round:0},c=Gc.lastIndex);return l.c=c<i.length?i.substring(c,i.length):"",l.fp=o,(c0.test(i)||g)&&(l.e=0),this._pt=l,l},uh=function(t,e,n,i,r,a,o,l,c,h){Ue(i)&&(i=i(r||0,t,a));var u=t[e],d=n!=="get"?n:Ue(u)?c?t[e.indexOf("set")||!Ue(t["get"+e.substr(3)])?e:"get"+e.substr(3)](c):t[e]():u,f=Ue(u)?c?Z0:cf:fh,m;if(an(i)&&(~i.indexOf("random(")&&(i=hh(i)),i.charAt(1)==="="&&(m=Vd(d,i)+(Hi(d)||0),(m||m===0)&&(i=m))),!h||d!==i||nh)return!isNaN(d*i)&&i!==""?(m=new Xs(this._pt,t,e,+d||0,i-(d||0),typeof u=="boolean"?$0:uf,0,f),c&&(m.fp=c),o&&m.modifier(o,this,t),this._pt=m):(!u&&!(e in t)&&Bd(e,i),G0.call(this,t,e,d,i,f,l||ks.stringFilter,c))},H0=function(t,e,n,i,r){if(Ue(t)&&(t=Br(t,r,e,n,i)),!si(t)||t.style&&t.nodeType||rn(t)||Nd(t))return an(t)?Br(t,r,e,n,i):t;var a={},o;for(o in t)a[o]=Br(t[o],r,e,n,i);return a},W0=function(t,e,n,i,r,a){var o,l,c,h;if(In[t]&&(o=new In[t]).init(r,o.rawVars?e[t]:H0(e[t],i,r,a,n),n,i,a)!==!1&&(n._pt=l=new Xs(n._pt,r,t,0,1,o.render,o,0,o.priority),n!==Bs))for(c=n._ptLookup[n._targets.indexOf(r)],h=o._props.length;h--;)c[o._props[h]]=l;return o},ki,nh,dh=function s(t,e,n){var i=t.vars,r=i.ease,a=i.startAt,o=i.immediateRender,l=i.lazy,c=i.onUpdate,h=i.runBackwards,u=i.yoyoEase,d=i.keyframes,f=i.autoRevert,m=t._dur,_=t._startAt,p=t._targets,g=t.parent,v=g&&g.data==="nested"?g.vars.targets:p,M=t._overwrite==="auto"&&!ih,y=t.timeline,w=i.easeReverse||u,b,x,S,E,C,L,U,D,P,B,H,z,Z;if(y&&(!d||!r)&&(r="none"),t._ease=ps(r,zr.ease),t._rEase=w&&(ps(w)||t._ease),t._from=!y&&!!i.runBackwards,t._from&&(t.ratio=1),!y||d&&!i.stagger){if(D=p[0]?Ur(p[0]).harness:0,z=D&&i[D.prop],b=uo(i,ah),_&&(_._zTime<0&&_.progress(1),e<0&&h&&o&&!f?_.render(-1,!0):_.revert(h&&m?ao:d0),_._lazy=0),a){if(Gi(t._startAt=ze.set(p,Sn({data:"isStart",overwrite:!1,parent:g,immediateRender:!0,lazy:!_&&mn(l),startAt:null,delay:0,onUpdate:c&&function(){return yn(t,"onUpdate")},stagger:0},a))),t._startAt._dp=0,t._startAt._sat=t,e<0&&(je||!o&&!f)&&t._startAt.revert(ao),o&&m&&e<=0&&n<=0){e&&(t._zTime=e);return}}else if(h&&m&&!_){if(e&&(o=!1),S=Sn({overwrite:!1,data:"isFromStart",lazy:o&&!_&&mn(l),immediateRender:o,stagger:0,parent:g},b),z&&(S[D.prop]=z),Gi(t._startAt=ze.set(p,S)),t._startAt._dp=0,t._startAt._sat=t,e<0&&(je?t._startAt.revert(ao):t._startAt.render(-1,!0)),t._zTime=e,!o)s(t._startAt,me,me);else if(!e)return}for(t._pt=t._ptCache=0,l=m&&mn(l)||l&&!m,x=0;x<p.length;x++){if(C=p[x],U=C._gsap||lh(p)[x]._gsap,t._ptLookup[x]=B={},Kc[U.id]&&Vi.length&&ho(),H=v===p?x:v.indexOf(C),D&&(P=new D).init(C,z||b,t,H,v)!==!1&&(t._pt=E=new Xs(t._pt,C,P.name,0,1,P.render,P,0,P.priority),P._props.forEach(function(W){B[W]=E}),P.priority&&(L=1)),!D||z)for(S in b)In[S]&&(P=W0(S,b,t,H,C,v))?P.priority&&(L=1):B[S]=E=uh.call(t,C,S,"get",b[S],H,v,0,i.stringFilter);t._op&&t._op[x]&&t.kill(C,t._op[x]),M&&t._pt&&(ki=t,Ce.killTweensOf(C,B,t.globalTime(e)),Z=!t.parent,ki=0),t._pt&&l&&(Kc[U.id]=1)}L&&eg(t),t._onInit&&t._onInit(t)}t._onUpdate=c,t._initted=(!t._op||t._pt)&&!Z,d&&e<=0&&y.render(Ln,!0,!0)},X0=function(t,e,n,i,r,a,o,l){var c=(t._pt&&t._ptCache||(t._ptCache={}))[e],h,u,d,f;if(!c)for(c=t._ptCache[e]=[],d=t._ptLookup,f=t._targets.length;f--;){if(h=d[f][e],h&&h.d&&h.d._pt)for(h=h.d._pt;h&&h.p!==e&&h.fp!==e;)h=h._next;if(!h)return nh=1,t.vars[e]="+=0",dh(t,o),nh=0,l?kr(e+" not eligible for reset. Try splitting into individual properties"):1;c.push(h)}for(f=c.length;f--;)u=c[f],h=u._pt||u,h.s=(i||i===0)&&!r?i:h.s+(i||0)+a*h.c,h.c=n-h.s,u.e&&(u.e=m0(n)+Hi(u.e)),u.b&&(u.b=h.s+Hi(u.b))},q0=function(t,e){var n=t[0]?Ur(t[0]).harness:0,i=n&&n.aliases,r,a,o,l;if(!i)return e;r=Vs({},e);for(a in i)if(a in r)for(l=i[a].split(","),o=l.length;o--;)r[l[o]]=r[a];return r},Y0=function(t,e,n,i){var r=e.ease||i||"power1.inOut",a,o;if(rn(e))o=n[t]||(n[t]=[]),e.forEach(function(l,c){return o.push({t:c/(e.length-1)*100,v:l,e:r})});else for(a in e)o=n[a]||(n[a]=[]),a==="ease"||o.push({t:parseFloat(t),v:e[a],e:r})},Br=function(t,e,n,i,r){return Ue(t)?t.call(e,n,i,r):an(t)&&~t.indexOf("random(")?hh(t):t},mo=oh+"repeat,repeatDelay,yoyo,repeatRefresh,yoyoEase,easeReverse,autoRevert",lf={};wi(mo+",id,stagger,delay,duration,paused,scrollTrigger",function(s){return lf[s]=1});mo=mo.split(",");var ze=(function(s){Id(t,s);function t(n,i,r,a){var o;typeof i=="number"&&(r.duration=i,i=r,r=null),o=s.call(this,a?i:Fr(i))||this;var l=o.vars,c=l.duration,h=l.delay,u=l.immediateRender,d=l.stagger,f=l.overwrite,m=l.keyframes,_=l.defaults,p=l.scrollTrigger,g=i.parent||Ce,v=(rn(n)||Nd(n)?bi(n[0]):"length"in i)?[n]:Dn(n),M,y,w,b,x,S,E,C;if(o._targets=v.length?lh(v):kr("GSAP target "+n+" not found. https://gsap.com",!ks.nullTargetWarn)||[],o._ptLookup=[],o._overwrite=f,m||d||ro(c)||ro(h)){i=o.vars;var L=i.easeReverse||i.yoyoEase;if(M=o.timeline=new pn({data:"nested",defaults:_||{},targets:g&&g.data==="nested"?g.vars.targets:v}),M.kill(),M.parent=M._dp=Si(o),M._start=0,d||ro(c)||ro(h)){if(b=v.length,E=d&&Kd(d),si(d))for(x in d)~mo.indexOf(x)&&(C||(C={}),C[x]=d[x]);for(y=0;y<b;y++)w=uo(i,lf),w.stagger=0,L&&(w.easeReverse=L),C&&Vs(w,C),S=v[y],w.duration=+Br(c,Si(o),y,S,v),w.delay=(+Br(h,Si(o),y,S,v)||0)-o._delay,!d&&b===1&&w.delay&&(o._delay=h=w.delay,o._start+=h,w.delay=0),M.to(S,w,E?E(y,S,v):0),M._ease=ae.none;M.duration()?c=h=0:o.timeline=0}else if(m){Fr(Sn(M.vars.defaults,{ease:"none"})),M._ease=ps(m.ease||i.ease||"none");var U=0,D,P,B;if(rn(m))m.forEach(function(H){return M.to(v,H,">")}),M.duration();else{w={};for(x in m)x==="ease"||x==="easeEach"||Y0(x,m[x],w,m.easeEach);for(x in w)for(D=w[x].sort(function(H,z){return H.t-z.t}),U=0,y=0;y<D.length;y++)P=D[y],B={ease:P.e,duration:(P.t-(y?D[y-1].t:0))/100*c},B[x]=P.v,M.to(v,B,U),U+=B.duration;M.duration()<c&&M.to({},{duration:c-M.duration()})}}c||o.duration(c=M.duration())}else o.timeline=0;return f===!0&&!ih&&(ki=Si(o),Ce.killTweensOf(v),ki=0),ii(g,Si(o),r),i.reversed&&o.reverse(),i.paused&&o.paused(!0),(u||!c&&!m&&o._start===Ee(g._time)&&mn(u)&&y0(Si(o))&&g.data!=="nested")&&(o._tTime=-me,o.render(Math.max(0,-h)||0)),p&&Yd(Si(o),p),o}var e=t.prototype;return e.render=function(i,r,a){var o=this._time,l=this._tDur,c=this._dur,h=i<0,u=i>l-me&&!h?l:i<me?0:i,d,f,m,_,p,g,v,M;if(!c)S0(this,i,r,a);else if(u!==this._tTime||!i||a||!this._initted&&this._tTime||this._startAt&&this._zTime<0!==h||this._lazy){if(d=u,M=this.timeline,this._repeat){if(_=c+this._rDelay,this._repeat<-1&&h)return this.totalTime(_*100+i,r,a);if(d=Ee(u%_),u===l?(m=this._repeat,d=c):(p=Ee(u/_),m=~~p,m&&m===p?(d=c,m--):d>c&&(d=c)),g=this._yoyo&&m&1,g&&(d=c-d),p=Gs(this._tTime,_),d===o&&!a&&this._initted&&m===p)return this._tTime=u,this;m!==p&&this.vars.repeatRefresh&&!g&&!this._lock&&d!==_&&this._initted&&(this._lock=a=1,this.render(Ee(_*m),!0).invalidate()._lock=0)}if(!this._initted){if(Zd(this,h?i:d,a,r,u))return this._tTime=0,this;if(o!==this._time&&!(a&&this.vars.repeatRefresh&&m!==p))return this;if(c!==this._dur)return this.render(i,r,a)}if(this._rEase){var y=d<o;if(y!==this._inv){var w=y?o:c-o;this._inv=y,this._from&&(this.ratio=1-this.ratio),this._invRatio=this.ratio,this._invTime=o,this._invRecip=w?(y?-1:1)/w:0,this._invScale=y?-this.ratio:1-this.ratio,this._invEase=y?this._rEase:this._ease}this.ratio=v=this._invRatio+this._invScale*this._invEase((d-this._invTime)*this._invRecip)}else this.ratio=v=this._ease(d/c);if(this._from&&(this.ratio=v=1-v),this._tTime=u,this._time=d,!this._act&&this._ts&&(this._act=1,this._lazy=0),!o&&u&&!r&&!p&&(yn(this,"onStart"),this._tTime!==u))return this;for(f=this._pt;f;)f.r(v,f.d),f=f._next;M&&M.render(i<0?i:M._dur*M._ease(d/this._dur),r,a)||this._startAt&&(this._zTime=i),this._onUpdate&&!r&&(h&&Qc(this,i,r,a),yn(this,"onUpdate")),this._repeat&&m!==p&&this.vars.onRepeat&&!r&&this.parent&&yn(this,"onRepeat"),(u===this._tDur||!u)&&this._tTime===u&&(h&&!this._onUpdate&&Qc(this,i,!0,!0),(i||!c)&&(u===this._tDur&&this._ts>0||!u&&this._ts<0)&&Gi(this,1),!r&&!(h&&!o)&&(u||o||g)&&(yn(this,u===l?"onComplete":"onReverseComplete",!0),this._prom&&!(u<l&&this.timeScale()>0)&&this._prom()))}return this},e.targets=function(){return this._targets},e.invalidate=function(i){return(!i||!this.vars.runBackwards)&&(this._startAt=0),this._pt=this._op=this._onUpdate=this._lazy=this.ratio=0,this._ptLookup=[],this.timeline&&this.timeline.invalidate(i),s.prototype.invalidate.call(this,i)},e.resetTo=function(i,r,a,o,l){Gr||Vn.wake(),this._ts||this.play();var c=Math.min(this._dur,(this._dp._time-this._start)*this._ts),h;return this._initted||dh(this,c),h=this._ease(c/this._dur),X0(this,i,r,a,o,h,c,l)?this.resetTo(i,r,a,o,1):(vo(this,0),this.parent||Xd(this._dp,this,"_first","_last",this._dp._sort?"_start":0),this.render(0))},e.kill=function(i,r){if(r===void 0&&(r="all"),!i&&(!r||r==="all"))return this._lazy=this._pt=0,this.parent?Dr(this):this.scrollTrigger&&this.scrollTrigger.kill(!!je),this;if(this.timeline){var a=this.timeline.totalDuration();return this.timeline.killTweensOf(i,r,ki&&ki.vars.overwrite!==!0)._first||Dr(this),this.parent&&a!==this.timeline.totalDuration()&&Hs(this,this._dur*this.timeline._tDur/a,0,1),this}var o=this._targets,l=i?Dn(i):o,c=this._ptLookup,h=this._pt,u,d,f,m,_,p,g;if((!r||r==="all")&&x0(o,l))return r==="all"&&(this._pt=0),Dr(this);for(u=this._op=this._op||[],r!=="all"&&(an(r)&&(_={},wi(r,function(v){return _[v]=1}),r=_),r=q0(o,r)),g=o.length;g--;)if(~l.indexOf(o[g])){d=c[g],r==="all"?(u[g]=r,m=d,f={}):(f=u[g]=u[g]||{},m=r);for(_ in m)p=d&&d[_],p&&((!("kill"in p.d)||p.d.kill(_)===!0)&&_o(this,p,"_pt"),delete d[_]),f!=="all"&&(f[_]=1)}return this._initted&&!this._pt&&h&&Dr(this),this},t.to=function(i,r){return new t(i,r,arguments[2])},t.from=function(i,r){return Or(1,arguments)},t.delayedCall=function(i,r,a,o){return new t(r,0,{immediateRender:!1,lazy:!1,overwrite:!1,delay:i,onComplete:r,onReverseComplete:r,onCompleteParams:a,onReverseCompleteParams:a,callbackScope:o})},t.fromTo=function(i,r,a){return Or(2,arguments)},t.set=function(i,r){return r.duration=0,r.repeatDelay||(r.repeat=0),new t(i,r)},t.killTweensOf=function(i,r,a){return Ce.killTweensOf(i,r,a)},t})(Hr);Sn(ze.prototype,{_targets:[],_lazy:0,_startAt:0,_op:0,_onInit:0});wi("staggerTo,staggerFrom,staggerFromTo",function(s){ze[s]=function(){var t=new pn,e=jc.call(arguments,0);return e.splice(s==="staggerFromTo"?5:4,0,0),t[s].apply(t,e)}});var fh=function(t,e,n){return t[e]=n},cf=function(t,e,n){return t[e](n)},Z0=function(t,e,n,i){return t[e](i.fp,n)},J0=function(t,e,n){return t.setAttribute(e,n)},hf=function(t,e){return Ue(t[e])?cf:Dd(t[e])&&t.setAttribute?J0:fh},uf=function(t,e){return e.set(e.t,e.p,Math.round((e.s+e.c*t)*1e6)/1e6,e)},$0=function(t,e){return e.set(e.t,e.p,!!(e.s+e.c*t),e)},K0=function(t,e){var n=e._pt,i="";if(!t&&e.b)i=e.b;else if(t===1&&e.e)i=e.e;else{for(;n;)i=n.p+(n.m?n.m(n.s+n.c*t):Math.round((n.s+n.c*t)*1e4)/1e4)+i,n=n._next;i+=e.c}e.set(e.t,e.p,i,e)},ph=function(t,e){for(var n=e._pt;n;)n.r(t,n.d),n=n._next},Q0=function(t,e,n,i){for(var r=this._pt,a;r;)a=r._next,r.p===i&&r.modifier(t,e,n),r=a},j0=function(t){for(var e=this._pt,n,i;e;)i=e._next,e.p===t&&!e.op||e.op===t?_o(this,e,"_pt"):e.dep||(n=1),e=i;return!n},tg=function(t,e,n,i){i.mSet(t,e,i.m.call(i.tween,n,i.mt),i)},eg=function(t){for(var e=t._pt,n,i,r,a;e;){for(n=e._next,i=r;i&&i.pr>e.pr;)i=i._next;(e._prev=i?i._prev:a)?e._prev._next=e:r=e,(e._next=i)?i._prev=e:a=e,e=n}t._pt=r},Xs=(function(){function s(e,n,i,r,a,o,l,c,h){this.t=n,this.s=r,this.c=a,this.p=i,this.r=o||uf,this.d=l||this,this.set=c||fh,this.pr=h||0,this._next=e,e&&(e._prev=this)}var t=s.prototype;return t.modifier=function(n,i,r){this.mSet=this.mSet||this.set,this.set=tg,this.m=n,this.mt=r,this.tween=i},s})();wi(oh+"parent,duration,ease,delay,overwrite,runBackwards,startAt,yoyo,immediateRender,repeat,repeatDelay,data,paused,reversed,lazy,callbackScope,stringFilter,id,yoyoEase,stagger,inherit,repeatRefresh,keyframes,autoRevert,scrollTrigger,easeReverse",function(s){return ah[s]=1});Mn.TweenMax=Mn.TweenLite=ze;Mn.TimelineLite=Mn.TimelineMax=pn;Ce=new pn({sortChildren:!1,defaults:zr,autoRemoveChildren:!0,id:"root",smoothChildTiming:!0});ks.stringFilter=N0;var ms=[],lo={},ng=[],Pd=0,ig=0,Yc=function(t){return(lo[t]||ng).map(function(e){return e()})},Wr=function(){var t=Date.now(),e=[];t-Pd>2&&(Yc("matchMediaInit"),ms.forEach(function(n){var i=n.queries,r=n.conditions,a,o,l,c;for(o in i)a=ni.matchMedia(i[o]).matches,a&&(l=1),a!==r[o]&&(r[o]=a,c=1);c&&(n.revert(),l&&e.push(n))}),Yc("matchMediaRevert"),e.forEach(function(n){return n.onMatch(n,function(i){return n.add(null,i)})}),Pd=t,Yc("matchMedia"))},df=(function(){function s(e,n){this.selector=n&&th(n),this.data=[],this._r=[],this.isReverted=!1,this.id=ig++,e&&this.add(e)}var t=s.prototype;return t.add=function(n,i,r){Ue(n)&&(r=i,i=n,n=Ue);var a=this,o=function(){var c=Te,h=a.selector,u;return c&&c!==a&&c.data.push(a),r&&(a.selector=th(r)),Te=a,u=i.apply(a,arguments),Ue(u)&&a._r.push(u),Te=c,a.selector=h,a.isReverted=!1,u};return a.last=o,n===Ue?o(a,function(l){return a.add(null,l)}):n?a[n]=o:o},t.ignore=function(n){var i=Te;Te=null,n(this),Te=i},t.getTweens=function(){var n=[];return this.data.forEach(function(i){return i instanceof s?n.push.apply(n,i.getTweens()):i instanceof ze&&!(i.parent&&i.parent.data==="nested")&&n.push(i)}),n},t.clear=function(){this._r.length=this.data.length=0},t.kill=function(n,i){var r=this;if(n?(function(){for(var o=r.getTweens(),l=r.data.length,c;l--;)c=r.data[l],c.data==="isFlip"&&(c.revert(),c.getChildren(!0,!0,!1).forEach(function(h){return o.splice(o.indexOf(h),1)}));for(o.map(function(h){return{g:h._dur||h._delay||h._sat&&!h._sat.vars.immediateRender?h.globalTime(0):-1/0,t:h}}).sort(function(h,u){return u.g-h.g||-1/0}).forEach(function(h){return h.t.revert(n)}),l=r.data.length;l--;)c=r.data[l],c instanceof pn?c.data!=="nested"&&(c.scrollTrigger&&c.scrollTrigger.revert(),c.kill()):!(c instanceof ze)&&c.revert&&c.revert(n);r._r.forEach(function(h){return h(n,r)}),r.isReverted=!0})():this.data.forEach(function(o){return o.kill&&o.kill()}),this.clear(),i){for(var a=ms.length;a--;)ms[a].id===this.id&&ms.splice(a,1);this._mqs&&this._mqs.forEach(function(o){return o.removeListener?o.removeListener(Wr):o.removeEventListener("change",Wr)}),this._mqs=null}},t.revert=function(n){this.kill(n||{})},s})(),sg=(function(){function s(e){this.contexts=[],this.scope=e,Te&&Te.data.push(this)}var t=s.prototype;return t.add=function(n,i,r){si(n)||(n={matches:n});var a=new df(0,r||this.scope),o=a.conditions={},l,c,h;Te&&!a.selector&&(a.selector=Te.selector),this.contexts.push(a),i=a.add("onMatch",i),a.queries=n;for(c in n)c==="all"?h=1:(l=ni.matchMedia(n[c]),l&&(ms.indexOf(a)<0&&ms.push(a),(o[c]=l.matches)&&(h=1),l.addListener?l.addListener(Wr):l.addEventListener("change",Wr),(a._mqs||(a._mqs=[])).push(l)));return h&&i(a,function(u){return a.add(null,u)}),this},t.revert=function(n){this.kill(n||{})},t.kill=function(n){this.contexts.forEach(function(i){return i.kill(n,!0)})},s})(),go={registerPlugin:function(){for(var t=arguments.length,e=new Array(t),n=0;n<t;n++)e[n]=arguments[n];e.forEach(function(i){return sf(i)})},timeline:function(t){return new pn(t)},getTweensOf:function(t,e){return Ce.getTweensOf(t,e)},getProperty:function(t,e,n,i){an(t)&&(t=Dn(t)[0]);var r=Ur(t||{}).get,a=n?Wd:Hd;return n==="native"&&(n=""),t&&(e?a((In[e]&&In[e].get||r)(t,e,n,i)):function(o,l,c){return a((In[o]&&In[o].get||r)(t,o,l,c))})},quickSetter:function(t,e,n){if(t=Dn(t),t.length>1){var i=t.map(function(h){return bn.quickSetter(h,e,n)}),r=i.length;return function(h){for(var u=r;u--;)i[u](h)}}t=t[0]||{};var a=In[e],o=Ur(t),l=o.harness&&(o.harness.aliases||{})[e]||e,c=a?function(h){var u=new a;Bs._pt=0,u.init(t,n?h+n:h,Bs,0,[t]),u.render(1,u),Bs._pt&&ph(1,Bs)}:o.set(t,l);return a?c:function(h){return c(t,l,n?h+n:h,o,1)}},quickTo:function(t,e,n){var i,r=bn.to(t,Sn((i={},i[e]="+=0.1",i.paused=!0,i.stagger=0,i),n||{})),a=function(l,c,h){return r.resetTo(e,l,c,h)};return a.tween=r,a},isTweening:function(t){return Ce.getTweensOf(t,!0).length>0},defaults:function(t){return t&&t.ease&&(t.ease=ps(t.ease,zr.ease)),Td(zr,t||{})},config:function(t){return Td(ks,t||{})},registerEffect:function(t){var e=t.name,n=t.effect,i=t.plugins,r=t.defaults,a=t.extendTimeline;(i||"").split(",").forEach(function(o){return o&&!In[o]&&!Mn[o]&&kr(e+" effect requires "+o+" plugin.")}),Hc[e]=function(o,l,c){return n(Dn(o),Sn(l||{},r),c)},a&&(pn.prototype[e]=function(o,l,c){return this.add(Hc[e](o,si(l)?l:(c=l)&&{},this),c)})},registerEase:function(t,e){ae[t]=ps(e)},parseEase:function(t,e){return arguments.length?ps(t,e):ae},getById:function(t){return Ce.getById(t)},exportRoot:function(t,e){t===void 0&&(t={});var n=new pn(t),i,r;for(n.smoothChildTiming=mn(t.smoothChildTiming),Ce.remove(n),n._dp=0,n._time=n._tTime=Ce._time,i=Ce._first;i;)r=i._next,(e||!(!i._dur&&i instanceof ze&&i.vars.onComplete===i._targets[0]))&&ii(n,i,i._start-i._delay),i=r;return ii(Ce,n,0),n},context:function(t,e){return t?new df(t,e):Te},matchMedia:function(t){return new sg(t)},matchMediaRefresh:function(){return ms.forEach(function(t){var e=t.conditions,n,i;for(i in e)e[i]&&(e[i]=!1,n=1);n&&t.revert()})||Wr()},addEventListener:function(t,e){var n=lo[t]||(lo[t]=[]);~n.indexOf(e)||n.push(e)},removeEventListener:function(t,e){var n=lo[t],i=n&&n.indexOf(e);i>=0&&n.splice(i,1)},utils:{wrap:P0,wrapYoyo:I0,distribute:Kd,random:jd,snap:Qd,normalize:R0,getUnit:Hi,clamp:T0,splitColor:rf,toArray:Dn,selector:th,mapRange:ef,pipe:E0,unitize:C0,interpolate:L0,shuffle:$d},install:Od,effects:Hc,ticker:Vn,updateRoot:pn.updateRoot,plugins:In,globalTimeline:Ce,core:{PropTween:Xs,globals:zd,Tween:ze,Timeline:pn,Animation:Hr,getCache:Ur,_removeLinkedListItem:_o,reverting:function(){return je},context:function(t){return t&&Te&&(Te.data.push(t),t._ctx=Te),Te},suppressOverwrites:function(t){return ih=t}}};wi("to,from,fromTo,delayedCall,set,killTweensOf",function(s){return go[s]=ze[s]});Vn.add(pn.updateRoot);Bs=go.to({},{duration:0});var rg=function(t,e){for(var n=t._pt;n&&n.p!==e&&n.op!==e&&n.fp!==e;)n=n._next;return n},ag=function(t,e){var n=t._targets,i,r,a;for(i in e)for(r=n.length;r--;)a=t._ptLookup[r][i],a&&(a=a.d)&&(a._pt&&(a=rg(a,i)),a&&a.modifier&&a.modifier(e[i],t,n[r],i))},Zc=function(t,e){return{name:t,headless:1,rawVars:1,init:function(i,r,a){a._onInit=function(o){var l,c;if(an(r)&&(l={},wi(r,function(h){return l[h]=1}),r=l),e){l={};for(c in r)l[c]=e(r[c]);r=l}ag(o,r)}}}},bn=go.registerPlugin({name:"attr",init:function(t,e,n,i,r){var a,o,l;this.tween=n;for(a in e)l=t.getAttribute(a)||"",o=this.add(t,"setAttribute",(l||0)+"",e[a],i,r,0,0,a),o.op=a,o.b=l,this._props.push(a)},render:function(t,e){for(var n=e._pt;n;)je?n.set(n.t,n.p,n.b,n):n.r(t,n.d),n=n._next}},{name:"endArray",headless:1,init:function(t,e){for(var n=e.length;n--;)this.add(t,n,t[n]||0,e[n],0,0,0,0,0,1)}},Zc("roundProps",eh),Zc("modifiers"),Zc("snap",Qd))||go;ze.version=pn.version=bn.version="3.15.1";Fd=1;sh()&&Ws();var ES=ae.Power0,CS=ae.Power1,RS=ae.Power2,PS=ae.Power3,IS=ae.Power4,LS=ae.Linear,DS=ae.Quad,NS=ae.Cubic,US=ae.Quart,FS=ae.Quint,OS=ae.Strong,BS=ae.Elastic,zS=ae.Back,kS=ae.SteppedEase,VS=ae.Bounce,GS=ae.Sine,HS=ae.Expo,WS=ae.Circ;var ep=0,nu=1,np=2;var As=1,Dl=2,es=3,gi=0,en=1,qe=2,Es=0,ns=1,Cs=2,iu=3,su=4,ip=5;var Rs=100,sp=101,rp=102,ap=103,op=104,lp=200,cp=201,hp=202,up=203,ru=204,au=205,dp=206,fp=207,pp=208,mp=209,gp=210,_p=211,xp=212,vp=213,yp=214,jo=0,tl=1,el=2,or=3,nl=4,il=5,sl=6,rl=7,Nl=0,Mp=1,Sp=2,_i=0,ou=1,lu=2,cu=3,hu=4,uu=5,du=6,Fa=7,Gh="attached",bp="detached",fu=300,Ui=301,is=302,Oa=303,Ba=304,lr=1e3,oi=1001,al=1002,Pe=1003,Ul=1004;var pu=1005;var un=1006,wp=1007;var Ps=1008;var _n=1009,mu=1010,gu=1011,wr=1012,Fl=1013,Qn=1014,xn=1015,jn=1016,Ol=1017,Bl=1018,Is=1020,_u=35902,xu=35899,vu=1021,yu=1022,On=1023,hi=1026,xi=1027,zl=1028,kl=1029,ss=1030,Vl=1031;var Gl=1033,za=33776,ka=33777,Va=33778,Ga=33779,Hl=35840,Wl=35841,Xl=35842,ql=35843,Yl=36196,Zl=37492,Jl=37496,$l=37488,Kl=37489,Ha=37490,Ql=37491,jl=37808,tc=37809,ec=37810,nc=37811,ic=37812,sc=37813,rc=37814,ac=37815,oc=37816,lc=37817,cc=37818,hc=37819,uc=37820,dc=37821,fc=36492,pc=36494,mc=36495,gc=36283,_c=36284,Wa=36285,xc=36286;var ra=2300,ol=2301,Ko=2302,Hh=2303,Wh=2400,Xh=2401,qh=2402;var Tp=3200;var Xa=0,Ap=1,Fi="",Ae="srgb",aa="srgb-linear",oa="linear",fe="srgb";var Qo=7680;var Ep=519,Cp=512,Rp=513,Pp=514,Mu=515,Ip=516,Lp=517,Su=518,bu=519,Dp=35044,Ls=35048;var wu="300 es",Un=2e3,cr=2001;function og(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}var lg={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(lg.Float16Array=Float16Array);function cg(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function la(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Np(){let s=la("canvas");return s.style.display="block",s}var ff={},hr=null;function Tu(...s){let t="THREE."+s.shift();hr?hr("log",t,...s):console.log(t,...s)}function Up(s){let t=s[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=s[1];e&&e.isStackTrace?s[0]+=" "+e.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function Bt(...s){s=Up(s);let t="THREE."+s.shift();if(hr)hr("warn",t,...s);else{let e=s[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...s)}}function kt(...s){s=Up(s);let t="THREE."+s.shift();if(hr)hr("error",t,...s);else{let e=s[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...s)}}function li(...s){let t=s.join(" ");t in ff||(ff[t]=!0,Bt(...s))}function Fp(s,t,e){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Op={[jo]:jo,[el]:sl,[nl]:nl,[or]:il,[tl]:tl,[sl]:el,[rl]:rl,[il]:or},ui=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let i=n[t];if(i!==void 0){let r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let r=0,a=i.length;r<a;r++)i[r].call(this,t);t.target=null}}},on=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],pf=1234567,ea=Math.PI/180,ur=180/Math.PI;function rs(){let s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(on[s&255]+on[s>>8&255]+on[s>>16&255]+on[s>>24&255]+"-"+on[t&255]+on[t>>8&255]+"-"+on[t>>16&15|64]+on[t>>24&255]+"-"+on[e&63|128]+on[e>>8&255]+"-"+on[e>>16&255]+on[e>>24&255]+on[n&255]+on[n>>8&255]+on[n>>16&255]+on[n>>24&255]).toLowerCase()}function Qt(s,t,e){return Math.max(t,Math.min(e,s))}function Au(s,t){return(s%t+t)%t}function hg(s,t,e,n,i){return n+(s-t)*(i-n)/(e-t)}function ug(s,t,e){return s!==t?(e-s)/(t-s):0}function na(s,t,e){return(1-e)*s+e*t}function dg(s,t,e,n){return na(s,t,1-Math.exp(-e*n))}function fg(s,t=1){return t-Math.abs(Au(s,t*2)-t)}function pg(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*(3-2*s))}function mg(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*s*(s*(s*6-15)+10))}function gg(s,t){return s+Math.floor(Math.random()*(t-s+1))}function _g(s,t){return s+Math.random()*(t-s)}function xg(s){return s*(.5-Math.random())}function vg(s){s!==void 0&&(pf=s);let t=pf+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function yg(s){return s*ea}function Mg(s){return s*ur}function Sg(s){return s>0&&Number.isInteger(s)&&2**Math.round(Math.log2(s))===s}function bg(s){return Math.pow(2,Math.ceil(Math.log2(s)))}function qa(s){return Math.pow(2,Math.floor(Math.log2(s)))}function wg(s,t,e,n,i){let r=Math.cos,a=Math.sin,o=r(e/2),l=a(e/2),c=r((t+n)/2),h=a((t+n)/2),u=r((t-n)/2),d=a((t-n)/2),f=r((n-t)/2),m=a((n-t)/2);switch(i){case"XYX":s.set(o*h,l*u,l*d,o*c);break;case"YZY":s.set(l*d,o*h,l*u,o*c);break;case"ZXZ":s.set(l*u,l*d,o*h,o*c);break;case"XZX":s.set(o*h,l*m,l*f,o*c);break;case"YXY":s.set(l*f,o*h,l*m,o*c);break;case"ZYZ":s.set(l*m,l*f,o*h,o*c);break;default:Bt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function Eu(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Bp(s,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return s;let e=Eu(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/e,-1)}function zp(s,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return s;let e=Eu(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*e)}var Ds={DEG2RAD:ea,RAD2DEG:ur,generateUUID:rs,clamp:Qt,euclideanModulo:Au,mapLinear:hg,inverseLerp:ug,lerp:na,damp:dg,pingpong:fg,smoothstep:pg,smootherstep:mg,randInt:gg,randFloat:_g,randFloatSpread:xg,seededRandom:vg,degToRad:yg,radToDeg:Mg,isPowerOfTwo:Sg,ceilPowerOfTwo:bg,floorPowerOfTwo:qa,setQuaternionFromProperEuler:wg,normalize:zp,denormalize:Bp},Du=class Du{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Qt(this.x,t.x,e.x),this.y=Qt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Qt(this.x,t,e),this.y=Qt(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Qt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Qt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*i+t.x,this.y=r*i+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Du.prototype.isVector2=!0;var at=Du,ve=class{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,a,o){let l=n[i+0],c=n[i+1],h=n[i+2],u=n[i+3],d=r[a+0],f=r[a+1],m=r[a+2],_=r[a+3];if(u!==_||l!==d||c!==f||h!==m){let p=l*d+c*f+h*m+u*_;p<0&&(d=-d,f=-f,m=-m,_=-_,p=-p);let g=1-o;if(p<.9995){let v=Math.acos(p),M=Math.sin(v);g=Math.sin(g*v)/M,o=Math.sin(o*v)/M,l=l*g+d*o,c=c*g+f*o,h=h*g+m*o,u=u*g+_*o}else{l=l*g+d*o,c=c*g+f*o,h=h*g+m*o,u=u*g+_*o;let v=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=v,c*=v,h*=v,u*=v}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,i,r,a){let o=n[i],l=n[i+1],c=n[i+2],h=n[i+3],u=r[a],d=r[a+1],f=r[a+2],m=r[a+3];return t[e]=o*m+h*u+l*f-c*d,t[e+1]=l*m+h*d+c*u-o*f,t[e+2]=c*m+h*f+o*d-l*u,t[e+3]=h*m-o*u-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,i=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(i/2),u=o(r/2),d=l(n/2),f=l(i/2),m=l(r/2);switch(a){case"XYZ":this._x=d*h*u+c*f*m,this._y=c*f*u-d*h*m,this._z=c*h*m+d*f*u,this._w=c*h*u-d*f*m;break;case"YXZ":this._x=d*h*u+c*f*m,this._y=c*f*u-d*h*m,this._z=c*h*m-d*f*u,this._w=c*h*u+d*f*m;break;case"ZXY":this._x=d*h*u-c*f*m,this._y=c*f*u+d*h*m,this._z=c*h*m+d*f*u,this._w=c*h*u-d*f*m;break;case"ZYX":this._x=d*h*u-c*f*m,this._y=c*f*u+d*h*m,this._z=c*h*m-d*f*u,this._w=c*h*u+d*f*m;break;case"YZX":this._x=d*h*u+c*f*m,this._y=c*f*u+d*h*m,this._z=c*h*m-d*f*u,this._w=c*h*u-d*f*m;break;case"XZY":this._x=d*h*u-c*f*m,this._y=c*f*u-d*h*m,this._z=c*h*m+d*f*u,this._w=c*h*u+d*f*m;break;default:Bt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=n+o+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-i)*f}else if(n>o&&n>u){let f=2*Math.sqrt(1+n-o-u);this._w=(h-l)/f,this._x=.25*f,this._y=(i+a)/f,this._z=(r+c)/f}else if(o>u){let f=2*Math.sqrt(1+o-n-u);this._w=(r-c)/f,this._x=(i+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-n-o);this._w=(a-i)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Qt(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,i=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+i*c-r*l,this._y=i*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-i*o,this._w=a*h-n*o-i*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,i=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,i=-i,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+i*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+i*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Nu=class Nu{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(mf.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(mf.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*i-o*n),h=2*(o*e-r*i),u=2*(r*n-a*e);return this.x=e+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=i+l*u+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Qt(this.x,t.x,e.x),this.y=Qt(this.y,t.y,e.y),this.z=Qt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Qt(this.x,t,e),this.y=Qt(this.y,t,e),this.z=Qt(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Qt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,i=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=i*l-r*o,this.y=r*a-n*l,this.z=n*o-i*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return mh.copy(this).projectOnVector(t),this.sub(mh)}reflect(t){return this.sub(mh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Qt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Nu.prototype.isVector3=!0;var I=Nu,mh=new I,mf=new ve,Uu=class Uu{constructor(t,e,n,i,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,a,o,l,c)}set(t,e,n,i,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=i,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],m=n[8],_=i[0],p=i[3],g=i[6],v=i[1],M=i[4],y=i[7],w=i[2],b=i[5],x=i[8];return r[0]=a*_+o*v+l*w,r[3]=a*p+o*M+l*b,r[6]=a*g+o*y+l*x,r[1]=c*_+h*v+u*w,r[4]=c*p+h*M+u*b,r[7]=c*g+h*y+u*x,r[2]=d*_+f*v+m*w,r[5]=d*p+f*M+m*b,r[8]=d*g+f*y+m*x,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+i*r*c-i*a*l}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,d=o*l-h*r,f=c*r-a*l,m=e*u+n*d+i*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/m;return t[0]=u*_,t[1]=(i*c-h*n)*_,t[2]=(o*n-i*a)*_,t[3]=d*_,t[4]=(h*e-i*l)*_,t[5]=(i*r-o*e)*_,t[6]=f*_,t[7]=(n*l-c*e)*_,t[8]=(a*e-n*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-i*c,i*l,-i*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return li("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(gh.makeScale(t,e)),this}rotate(t){return li("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(gh.makeRotation(-t)),this}translate(t,e){return li("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(gh.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Uu.prototype.isMatrix3=!0;var Zt=Uu,gh=new Zt,gf=new Zt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),_f=new Zt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Tg(){let s={enabled:!0,workingColorSpace:aa,spaces:{},convert:function(i,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===fe&&(i.r=Pi(i.r),i.g=Pi(i.g),i.b=Pi(i.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===fe&&(i.r=ar(i.r),i.g=ar(i.g),i.b=ar(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Fi?oa:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,a){return i.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[aa]:{primaries:t,whitePoint:n,transfer:oa,toXYZ:gf,fromXYZ:_f,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ae},outputColorSpaceConfig:{drawingBufferColorSpace:Ae}},[Ae]:{primaries:t,whitePoint:n,transfer:fe,toXYZ:gf,fromXYZ:_f,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ae}}}),s}var re=Tg();function Pi(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function ar(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var qs,ll=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{qs===void 0&&(qs=la("canvas")),qs.width=t.width,qs.height=t.height;let i=qs.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),n=qs}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=la("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let a=0;a<r.length;a++)r[a]=Pi(r[a]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Pi(e[n]/255)*255):e[n]=Pi(e[n]);return{data:e,width:t.width,height:t.height}}else return Bt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Ag=0,dr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Ag++}),this.uuid=rs(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?r.push(_h(i[a].image)):r.push(_h(i[a]))}else r=_h(i);n.url=r}return e||(t.images[this.uuid]=n),n}};function _h(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?ll.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(Bt("Texture: Unable to serialize Texture."),{})}var Eg=0,xh=new I,dn=class s extends ui{constructor(t=s.DEFAULT_IMAGE,e=s.DEFAULT_MAPPING,n=oi,i=oi,r=un,a=Ps,o=On,l=_n,c=s.DEFAULT_ANISOTROPY,h=Fi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Eg++}),this.uuid=rs(),this.name="",this.source=new dr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new at(0,0),this.repeat=new at(1,1),this.center=new at(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Zt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(xh).x}get height(){return this.source.getSize(xh).y}get depth(){return this.source.getSize(xh).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Bt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){Bt(`Texture.setValues(): property '${e}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==fu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case lr:t.x=t.x-Math.floor(t.x);break;case oi:t.x=t.x<0?0:1;break;case al:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case lr:t.y=t.y-Math.floor(t.y);break;case oi:t.y=t.y<0?0:1;break;case al:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};dn.DEFAULT_IMAGE=null;dn.DEFAULT_MAPPING=fu;dn.DEFAULT_ANISOTROPY=1;var Fu=class Fu{constructor(t=0,e=0,n=0,i=1){this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*i+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*i+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*i+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*i+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=Qt(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r,l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],m=l[9],_=l[2],p=l[6],g=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-_)<.01&&Math.abs(m-p)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+_)<.1&&Math.abs(m+p)<.1&&Math.abs(c+f+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let M=(c+1)/2,y=(f+1)/2,w=(g+1)/2,b=(h+d)/4,x=(u+_)/4,S=(m+p)/4;return M>y&&M>w?M<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(M),i=b/n,r=x/n):y>w?y<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(y),n=b/i,r=S/i):w<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(w),n=x/r,i=S/r),this.set(n,i,r,e),this}let v=Math.sqrt((p-m)*(p-m)+(u-_)*(u-_)+(d-h)*(d-h));return Math.abs(v)<.001&&(v=1),this.x=(p-m)/v,this.y=(u-_)/v,this.z=(d-h)/v,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Qt(this.x,t.x,e.x),this.y=Qt(this.y,t.y,e.y),this.z=Qt(this.z,t.z,e.z),this.w=Qt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Qt(this.x,t,e),this.y=Qt(this.y,t,e),this.z=Qt(this.z,t,e),this.w=Qt(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Qt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Fu.prototype.isVector4=!0;var he=Fu,cl=class extends ui{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:un,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new he(0,0,t,e),this.scissorTest=!1,this.viewport=new he(0,0,t,e),this.textures=[];let i=n.count;for(let r=0;r<i;r++)this.textures[r]=new dn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:un,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let i=this._depthTexture;this.textures.length===0&&i!==null&&i.renderTarget===this&&(i.image.width=t,i.image.height=e,i.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let i=Object.assign({},t.textures[e].image);this.textures[e].source=new dr(i)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},An=class extends cl{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},ca=class extends dn{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Pe,this.minFilter=Pe,this.wrapR=oi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var hl=class extends dn{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Pe,this.minFilter=Pe,this.wrapR=oi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Ll=class Ll{constructor(t,e,n,i,r,a,o,l,c,h,u,d,f,m,_,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,a,o,l,c,h,u,d,f,m,_,p)}set(t,e,n,i,r,a,o,l,c,h,u,d,f,m,_,p){let g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=i,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=h,g[10]=u,g[14]=d,g[3]=f,g[7]=m,g[11]=_,g[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ll().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,i=1/Ys.setFromMatrixColumn(t,0).length(),r=1/Ys.setFromMatrixColumn(t,1).length(),a=1/Ys.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,i=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=a*h,f=a*u,m=o*h,_=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=f+m*c,e[5]=d-_*c,e[9]=-o*l,e[2]=_-d*c,e[6]=m+f*c,e[10]=a*l}else if(t.order==="YXZ"){let d=l*h,f=l*u,m=c*h,_=c*u;e[0]=d+_*o,e[4]=m*o-f,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=f*o-m,e[6]=_+d*o,e[10]=a*l}else if(t.order==="ZXY"){let d=l*h,f=l*u,m=c*h,_=c*u;e[0]=d-_*o,e[4]=-a*u,e[8]=m+f*o,e[1]=f+m*o,e[5]=a*h,e[9]=_-d*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let d=a*h,f=a*u,m=o*h,_=o*u;e[0]=l*h,e[4]=m*c-f,e[8]=d*c+_,e[1]=l*u,e[5]=_*c+d,e[9]=f*c-m,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let d=a*l,f=a*c,m=o*l,_=o*c;e[0]=l*h,e[4]=_-d*u,e[8]=m*u+f,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=f*u+m,e[10]=d-_*u}else if(t.order==="XZY"){let d=a*l,f=a*c,m=o*l,_=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+_,e[5]=a*h,e[9]=f*u-m,e[2]=m*u-f,e[6]=o*h,e[10]=_*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Cg,t,Rg)}lookAt(t,e,n){let i=this.elements;return wn.subVectors(t,e),wn.lengthSq()===0&&(wn.z=1),wn.normalize(),Xi.crossVectors(n,wn),Xi.lengthSq()===0&&(Math.abs(n.z)===1?wn.x+=1e-4:wn.z+=1e-4,wn.normalize(),Xi.crossVectors(n,wn)),Xi.normalize(),yo.crossVectors(wn,Xi),i[0]=Xi.x,i[4]=yo.x,i[8]=wn.x,i[1]=Xi.y,i[5]=yo.y,i[9]=wn.y,i[2]=Xi.z,i[6]=yo.z,i[10]=wn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],m=n[2],_=n[6],p=n[10],g=n[14],v=n[3],M=n[7],y=n[11],w=n[15],b=i[0],x=i[4],S=i[8],E=i[12],C=i[1],L=i[5],U=i[9],D=i[13],P=i[2],B=i[6],H=i[10],z=i[14],Z=i[3],W=i[7],j=i[11],lt=i[15];return r[0]=a*b+o*C+l*P+c*Z,r[4]=a*x+o*L+l*B+c*W,r[8]=a*S+o*U+l*H+c*j,r[12]=a*E+o*D+l*z+c*lt,r[1]=h*b+u*C+d*P+f*Z,r[5]=h*x+u*L+d*B+f*W,r[9]=h*S+u*U+d*H+f*j,r[13]=h*E+u*D+d*z+f*lt,r[2]=m*b+_*C+p*P+g*Z,r[6]=m*x+_*L+p*B+g*W,r[10]=m*S+_*U+p*H+g*j,r[14]=m*E+_*D+p*z+g*lt,r[3]=v*b+M*C+y*P+w*Z,r[7]=v*x+M*L+y*B+w*W,r[11]=v*S+M*U+y*H+w*j,r[15]=v*E+M*D+y*z+w*lt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],f=t[14],m=t[3],_=t[7],p=t[11],g=t[15],v=l*f-c*d,M=o*f-c*u,y=o*d-l*u,w=a*f-c*h,b=a*d-l*h,x=a*u-o*h;return e*(_*v-p*M+g*y)-n*(m*v-p*w+g*b)+i*(m*M-_*w+g*x)-r*(m*y-_*b+p*x)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-n*(r*h-o*l)+i*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],f=t[11],m=t[12],_=t[13],p=t[14],g=t[15],v=e*o-n*a,M=e*l-i*a,y=e*c-r*a,w=n*l-i*o,b=n*c-r*o,x=i*c-r*l,S=h*_-u*m,E=h*p-d*m,C=h*g-f*m,L=u*p-d*_,U=u*g-f*_,D=d*g-f*p,P=v*D-M*U+y*L+w*C-b*E+x*S;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let B=1/P;return t[0]=(o*D-l*U+c*L)*B,t[1]=(i*U-n*D-r*L)*B,t[2]=(_*x-p*b+g*w)*B,t[3]=(d*b-u*x-f*w)*B,t[4]=(l*C-a*D-c*E)*B,t[5]=(e*D-i*C+r*E)*B,t[6]=(p*y-m*x-g*M)*B,t[7]=(h*x-d*y+f*M)*B,t[8]=(a*U-o*C+c*S)*B,t[9]=(n*C-e*U-r*S)*B,t[10]=(m*b-_*y+g*v)*B,t[11]=(u*y-h*b-f*v)*B,t[12]=(o*E-a*L-l*S)*B,t[13]=(e*L-n*E+i*S)*B,t[14]=(_*M-m*w-p*v)*B,t[15]=(h*w-u*M+d*v)*B,this}scale(t){let e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-i*l,c*l+i*o,0,c*o+i*l,h*o+n,h*l-i*a,0,c*l-i*o,h*l+i*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,a){return this.set(1,n,r,0,t,1,a,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,u=o+o,d=r*c,f=r*h,m=r*u,_=a*h,p=a*u,g=o*u,v=l*c,M=l*h,y=l*u,w=n.x,b=n.y,x=n.z;return i[0]=(1-(_+g))*w,i[1]=(f+y)*w,i[2]=(m-M)*w,i[3]=0,i[4]=(f-y)*b,i[5]=(1-(d+g))*b,i[6]=(p+v)*b,i[7]=0,i[8]=(m+M)*x,i[9]=(p-v)*x,i[10]=(1-(d+_))*x,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements;t.x=i[12],t.y=i[13],t.z=i[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=Ys.set(i[0],i[1],i[2]).length(),o=Ys.set(i[4],i[5],i[6]).length(),l=Ys.set(i[8],i[9],i[10]).length();r<0&&(a=-a),Gn.copy(this);let c=1/a,h=1/o,u=1/l;return Gn.elements[0]*=c,Gn.elements[1]*=c,Gn.elements[2]*=c,Gn.elements[4]*=h,Gn.elements[5]*=h,Gn.elements[6]*=h,Gn.elements[8]*=u,Gn.elements[9]*=u,Gn.elements[10]*=u,e.setFromRotationMatrix(Gn),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,i,r,a,o=Un,l=!1){let c=this.elements,h=2*r/(e-t),u=2*r/(n-i),d=(e+t)/(e-t),f=(n+i)/(n-i),m,_;if(l)m=r/(a-r),_=a*r/(a-r);else if(o===Un)m=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(o===cr)m=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,i,r,a,o=Un,l=!1){let c=this.elements,h=2/(e-t),u=2/(n-i),d=-(e+t)/(e-t),f=-(n+i)/(n-i),m,_;if(l)m=1/(a-r),_=a/(a-r);else if(o===Un)m=-2/(a-r),_=-(a+r)/(a-r);else if(o===cr)m=-1/(a-r),_=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=m,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};Ll.prototype.isMatrix4=!0;var Wt=Ll,Ys=new I,Gn=new Wt,Cg=new I(0,0,0),Rg=new I(1,1,1),Xi=new I,yo=new I,wn=new I,xf=new Wt,vf=new ve,gn=class s{constructor(t=0,e=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,r=i[0],a=i[4],o=i[8],l=i[1],c=i[5],h=i[9],u=i[2],d=i[6],f=i[10];switch(e){case"XYZ":this._y=Math.asin(Qt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Qt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Qt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Qt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Qt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-Qt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Bt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return xf.makeRotationFromQuaternion(t),this.setFromRotationMatrix(xf,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return vf.setFromEuler(this),this.setFromQuaternion(vf,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};gn.DEFAULT_ORDER="XYZ";var ha=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Pg=0,yf=new I,Zs=new ve,Ti=new Wt,Mo=new I,qr=new I,Ig=new I,Lg=new ve,Mf=new I(1,0,0),Sf=new I(0,1,0),bf=new I(0,0,1),wf={type:"added"},Dg={type:"removed"},Js={type:"childadded",child:null},vh={type:"childremoved",child:null},yh=!0,Mh=!0,Ke=class s extends ui{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Pg++}),this.uuid=rs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let t=new I,e=new gn,n=new ve,i=new I(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Wt},normalMatrix:{value:new Zt}}),this.matrix=new Wt,this.matrixWorld=new Wt,this.matrixAutoUpdate=yh,this.matrixWorldAutoUpdate=Mh,this.matrixWorldNeedsUpdate=!1,this.layers=new ha,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Zs.setFromAxisAngle(t,e),this.quaternion.multiply(Zs),this}rotateOnWorldAxis(t,e){return Zs.setFromAxisAngle(t,e),this.quaternion.premultiply(Zs),this}rotateX(t){return this.rotateOnAxis(Mf,t)}rotateY(t){return this.rotateOnAxis(Sf,t)}rotateZ(t){return this.rotateOnAxis(bf,t)}translateOnAxis(t,e){return yf.copy(t).applyQuaternion(this.quaternion),this.position.add(yf.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Mf,t)}translateY(t){return this.translateOnAxis(Sf,t)}translateZ(t){return this.translateOnAxis(bf,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ti.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Mo.copy(t):Mo.set(t,e,n);let i=this.parent;this.updateWorldMatrix(!0,!1),qr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ti.lookAt(qr,Mo,this.up):Ti.lookAt(Mo,qr,this.up),this.quaternion.setFromRotationMatrix(Ti),i&&(Ti.extractRotation(i.matrixWorld),Zs.setFromRotationMatrix(Ti),this.quaternion.premultiply(Zs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(kt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(wf),Js.child=t,this.dispatchEvent(Js),Js.child=null):kt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Dg),vh.child=t,this.dispatchEvent(vh),vh.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ti.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ti.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ti),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(wf),Js.child=t,this.dispatchEvent(Js),Js.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(qr,t,Ig),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(qr,Lg,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,i=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*i,r[13]+=n-r[1]*e-r[5]*n-r[9]*i,r[14]+=i-r[2]*e-r[6]*n-r[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,i.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(i.count=this.count),this.isInstancedMesh&&(i.type="InstancedMesh",i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(i.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(o=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));i.material=o}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];i.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),d=a(t.skeletons),f=a(t.animations),m=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),m.length>0&&(n.nodes=m)}return n.object=i,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return li('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),yh}static set DEFAULT_MATRIX_AUTO_UPDATE(t){li('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),yh=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return li('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Mh}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){li('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Mh=t}};Ke.DEFAULT_UP=new I(0,1,0);var tn=class extends Ke{constructor(){super(),this.isGroup=!0,this.type="Group"}},Ng={type:"move"},fr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new tn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new tn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new tn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let _ of t.hand.values()){let p=e.getJointPose(_,n),g=this._getHandJoint(c,_);p!==null&&(g.matrix.fromArray(p.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=p.radius),g.visible=p!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,m=.005;c.inputState.pinching&&d>f+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Ng)))}return o!==null&&(o.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new tn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},kp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Hn={h:0,s:0,l:0},_s={h:0,s:0,l:0};function Sh(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}var Gt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ae){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,re.colorSpaceToWorking(this,e),this}setRGB(t,e,n,i=re.workingColorSpace){return this.r=t,this.g=e,this.b=n,re.colorSpaceToWorking(this,i),this}setHSL(t,e,n,i=re.workingColorSpace){if(t=Au(t,1),e=Qt(e,0,1),n=Qt(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Sh(a,r,t+1/3),this.g=Sh(a,r,t),this.b=Sh(a,r,t-1/3)}return re.colorSpaceToWorking(this,i),this}setStyle(t,e=Ae){function n(r){r!==void 0&&parseFloat(r)<1&&Bt("Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Bt("Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=i[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Bt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ae){let n=kp[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Bt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Pi(t.r),this.g=Pi(t.g),this.b=Pi(t.b),this}copyLinearToSRGB(t){return this.r=ar(t.r),this.g=ar(t.g),this.b=ar(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ae){return re.workingToColorSpace(ln.copy(this),t),Math.round(Qt(ln.r*255,0,255))*65536+Math.round(Qt(ln.g*255,0,255))*256+Math.round(Qt(ln.b*255,0,255))}getHexString(t=Ae){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=re.workingColorSpace){re.workingToColorSpace(ln.copy(this),e);let n=ln.r,i=ln.g,r=ln.b,a=Math.max(n,i,r),o=Math.min(n,i,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(i-r)/u+(i<r?6:0);break;case i:l=(r-n)/u+2;break;case r:l=(n-i)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=re.workingColorSpace){return re.workingToColorSpace(ln.copy(this),e),t.r=ln.r,t.g=ln.g,t.b=ln.b,t}getStyle(t=Ae){re.workingToColorSpace(ln.copy(this),t);let e=ln.r,n=ln.g,i=ln.b;return t!==Ae?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(Hn),this.setHSL(Hn.h+t,Hn.s+e,Hn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Hn),t.getHSL(_s),Hn.s===0&&(Hn.h=_s.h),_s.s===0&&(_s.h=Hn.h);let n=na(Hn.h,_s.h,e),i=na(Hn.s,_s.s,e),r=na(Hn.l,_s.l,e);return this.setHSL(n,i,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*i,this.g=r[1]*e+r[4]*n+r[7]*i,this.b=r[2]*e+r[5]*n+r[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ln=new Gt;Gt.NAMES=kp;var Yn=class extends Ke{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new gn,this.environmentIntensity=1,this.environmentRotation=new gn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Wn=new I,Ai=new I,bh=new I,Ei=new I,$s=new I,Ks=new I,Tf=new I,wh=new I,Th=new I,Ah=new I,Eh=new he,Ch=new he,Rh=new he,ua=class s{constructor(t=new I,e=new I,n=new I){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),Wn.subVectors(t,e),i.cross(Wn);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(t,e,n,i,r){Wn.subVectors(i,e),Ai.subVectors(n,e),bh.subVectors(t,e);let a=Wn.dot(Wn),o=Wn.dot(Ai),l=Wn.dot(bh),c=Ai.dot(Ai),h=Ai.dot(bh),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(c*l-o*h)*d,m=(a*h-o*l)*d;return r.set(1-f-m,m,f)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,Ei)===null?!1:Ei.x>=0&&Ei.y>=0&&Ei.x+Ei.y<=1}static getInterpolation(t,e,n,i,r,a,o,l){return this.getBarycoord(t,e,n,i,Ei)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ei.x),l.addScaledVector(a,Ei.y),l.addScaledVector(o,Ei.z),l)}static getInterpolatedAttribute(t,e,n,i,r,a){return Eh.setScalar(0),Ch.setScalar(0),Rh.setScalar(0),Eh.fromBufferAttribute(t,e),Ch.fromBufferAttribute(t,n),Rh.fromBufferAttribute(t,i),a.setScalar(0),a.addScaledVector(Eh,r.x),a.addScaledVector(Ch,r.y),a.addScaledVector(Rh,r.z),a}static isFrontFacing(t,e,n,i){return Wn.subVectors(n,e),Ai.subVectors(t,e),Wn.cross(Ai).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Wn.subVectors(this.c,this.b),Ai.subVectors(this.a,this.b),Wn.cross(Ai).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return s.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return s.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,r){return s.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}containsPoint(t){return s.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return s.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,r=this.c,a,o;$s.subVectors(i,n),Ks.subVectors(r,n),wh.subVectors(t,n);let l=$s.dot(wh),c=Ks.dot(wh);if(l<=0&&c<=0)return e.copy(n);Th.subVectors(t,i);let h=$s.dot(Th),u=Ks.dot(Th);if(h>=0&&u<=h)return e.copy(i);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(n).addScaledVector($s,a);Ah.subVectors(t,r);let f=$s.dot(Ah),m=Ks.dot(Ah);if(m>=0&&f<=m)return e.copy(r);let _=f*c-l*m;if(_<=0&&c>=0&&m<=0)return o=c/(c-m),e.copy(n).addScaledVector(Ks,o);let p=h*m-f*u;if(p<=0&&u-h>=0&&f-m>=0)return Tf.subVectors(r,i),o=(u-h)/(u-h+(f-m)),e.copy(i).addScaledVector(Tf,o);let g=1/(p+_+d);return a=_*g,o=d*g,e.copy(n).addScaledVector($s,a).addScaledVector(Ks,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Zn=class{constructor(t=new I(1/0,1/0,1/0),e=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Xn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Xn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Xn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Xn):Xn.fromBufferAttribute(r,a),Xn.applyMatrix4(t.matrixWorld),this.expandByPoint(Xn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),So.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),So.copy(n.boundingBox)),So.applyMatrix4(t.matrixWorld),this.union(So)}let i=t.children;for(let r=0,a=i.length;r<a;r++)this.expandByObject(i[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Xn),Xn.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Yr),bo.subVectors(this.max,Yr),Qs.subVectors(t.a,Yr),js.subVectors(t.b,Yr),tr.subVectors(t.c,Yr),!Ph(Ug,Qs,js,tr,bo)))return!1;qi.subVectors(js,Qs),Yi.subVectors(tr,js),xs.subVectors(Qs,tr);let e=[0,-qi.z,qi.y,0,-Yi.z,Yi.y,0,-xs.z,xs.y,qi.z,0,-qi.x,Yi.z,0,-Yi.x,xs.z,0,-xs.x,-qi.y,qi.x,0,-Yi.y,Yi.x,0,-xs.y,xs.x,0];return Ph(e,Qs,js,tr,bo)?(wo.crossVectors(qi,Yi),e=[wo.x,wo.y,wo.z],Ph(e,Qs,js,tr,bo)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Xn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Xn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ci[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ci[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ci[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ci[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ci[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ci[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ci[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ci[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ci),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Ci=[new I,new I,new I,new I,new I,new I,new I,new I],Xn=new I,So=new Zn,Qs=new I,js=new I,tr=new I,qi=new I,Yi=new I,xs=new I,Yr=new I,bo=new I,wo=new I,vs=new I,Ug=[1,0,0,0,1,0,0,0,1];function Ph(s,t,e,n,i){for(let r=0,a=s.length-3;r<=a;r+=3){vs.fromArray(s,r);let o=i.x*Math.abs(vs.x)+i.y*Math.abs(vs.y)+i.z*Math.abs(vs.z),l=t.dot(vs),c=e.dot(vs),h=n.dot(vs);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var ke=new I,To=new at,Fg=0,Ge=class extends ui{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Fg++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Dp,this.updateRanges=[],this.gpuType=xn,this.version=0,this._normalizationScale=t!==void 0?Eu(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)To.fromBufferAttribute(this,e),To.applyMatrix3(t),this.setXY(e,To.x,To.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)ke.fromBufferAttribute(this,e),ke.applyMatrix3(t),this.setXYZ(e,ke.x,ke.y,ke.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)ke.fromBufferAttribute(this,e),ke.applyMatrix4(t),this.setXYZ(e,ke.x,ke.y,ke.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)ke.fromBufferAttribute(this,e),ke.applyNormalMatrix(t),this.setXYZ(e,ke.x,ke.y,ke.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)ke.fromBufferAttribute(this,e),ke.transformDirection(t),this.setXYZ(e,ke.x,ke.y,ke.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Bp(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):zp(t,this.array)}};var Ii=class extends Ge{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var da=class extends Ge{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Ft=class extends Ge{constructor(t,e,n){super(new Float32Array(t),e,n)}},Og=new Zn,Zr=new I,Ih=new I,Jn=class{constructor(t=new I,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Og.setFromPoints(t).getCenter(n);let i=0;for(let r=0,a=t.length;r<a;r++)i=Math.max(i,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Zr.subVectors(t,this.center);let e=Zr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(Zr,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ih.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Zr.copy(t.center).add(Ih)),this.expandByPoint(Zr.copy(t.center).sub(Ih))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Bg=0,Nn=new Wt,Lh=new Ke,er=new I,Tn=new Zn,Jr=new Zn,ri=new I,Ao=new I,Eo=new I,pe=class s extends ui{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Bg++}),this.uuid=rs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(og(t)?da:Ii)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Zt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Nn.makeRotationFromQuaternion(t),this.applyMatrix4(Nn),this}rotateX(t){return Nn.makeRotationX(t),this.applyMatrix4(Nn),this}rotateY(t){return Nn.makeRotationY(t),this.applyMatrix4(Nn),this}rotateZ(t){return Nn.makeRotationZ(t),this.applyMatrix4(Nn),this}translate(t,e,n){return Nn.makeTranslation(t,e,n),this.applyMatrix4(Nn),this}scale(t,e,n){return Nn.makeScale(t,e,n),this.applyMatrix4(Nn),this}lookAt(t){return Lh.lookAt(t),Lh.updateMatrix(),this.applyMatrix4(Lh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(er).negate(),this.translate(er.x,er.y,er.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let i=0,r=t.length;i<r;i++){let a=t[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Ft(n,3))}else{let n=Math.min(t.length,e.count);for(let i=0;i<n;i++){let r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&Bt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Zn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){kt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let r=e[n];Tn.setFromBufferAttribute(r),this.morphTargetsRelative?(Ao.addVectors(this.boundingBox.min,Tn.min),Eo.addVectors(this.boundingBox.max,Tn.max),this.boundingBox.expandByPoint(Ao),this.boundingBox.expandByPoint(Eo)):(this.boundingBox.expandByPoint(Tn.min),this.boundingBox.expandByPoint(Tn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&kt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Jn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){kt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(t){let n=this.boundingSphere.center;if(Tn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Jr.setFromBufferAttribute(o),this.morphTargetsRelative?(Ao.addVectors(Tn.min,Jr.min),Eo.addVectors(Tn.max,Jr.max),Tn.expandByPoint(Ao),Tn.expandByPoint(Eo)):(Tn.expandByPoint(Jr.min),Tn.expandByPoint(Jr.max))}Tn.getCenter(n);let i=0;for(let r=0,a=t.count;r<a;r++)ri.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(ri));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)ri.fromBufferAttribute(o,c),l&&(er.fromBufferAttribute(t,c),ri.add(er)),i=Math.max(i,n.distanceToSquared(ri))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&kt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){kt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,i=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Ge(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let E=0;E<n.count;E++)o[E]=new I,l[E]=new I;let h=new I,u=new I,d=new I,f=new at,m=new at,_=new at,p=new I,g=new I;function v(E,C,L){c[E]=c[C]=c[L]=1,h.fromBufferAttribute(n,E),u.fromBufferAttribute(n,C),d.fromBufferAttribute(n,L),f.fromBufferAttribute(r,E),m.fromBufferAttribute(r,C),_.fromBufferAttribute(r,L),u.sub(h),d.sub(h),m.sub(f),_.sub(f);let U=1/(m.x*_.y-_.x*m.y);isFinite(U)&&(p.copy(u).multiplyScalar(_.y).addScaledVector(d,-m.y).multiplyScalar(U),g.copy(d).multiplyScalar(m.x).addScaledVector(u,-_.x).multiplyScalar(U),o[E].add(p),o[C].add(p),o[L].add(p),l[E].add(g),l[C].add(g),l[L].add(g))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let E=0,C=M.length;E<C;++E){let L=M[E],U=L.start,D=L.count;for(let P=U,B=Math.min(t.count,U+D);P<B;P+=3)v(t.getX(P+0),t.getX(P+1),t.getX(P+2))}let y=new I,w=new I,b=new I,x=new I;function S(E){b.fromBufferAttribute(i,E),x.copy(b);let C=o[E];y.copy(C),y.sub(b.multiplyScalar(b.dot(C))).normalize(),y.lengthSq()===0&&(Math.abs(x.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(x,y).normalize()),w.crossVectors(x,C);let U=w.dot(l[E])<0?-1:1;a.setXYZW(E,y.x,y.y,y.z,U)}for(let E=0,C=n.count;E<C;++E)c[E]&&S(E);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Ge(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let i=new I,r=new I,a=new I,o=new I,l=new I,c=new I,h=new I,u=new I;if(t)for(let d=0,f=t.count;d<f;d+=3){let m=t.getX(d+0),_=t.getX(d+1),p=t.getX(d+2);i.fromBufferAttribute(e,m),r.fromBufferAttribute(e,_),a.fromBufferAttribute(e,p),h.subVectors(a,r),u.subVectors(i,r),h.cross(u),o.fromBufferAttribute(n,m),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,p),o.add(h),l.add(h),c.add(h),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)i.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),h.subVectors(a,r),u.subVectors(i,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)ri.fromBufferAttribute(t,e),ri.normalize(),t.setXYZ(e,ri.x,ri.y,ri.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h),f=0,m=0;for(let _=0,p=l.length;_<p;_++){o.isInterleavedBufferAttribute?f=l[_]*o.data.stride+o.offset:f=l[_]*h;for(let g=0;g<h;g++)d[m++]=c[f++]}return new Ge(d,h,u)}if(this.index===null)return Bt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new s,n=this.index.array,i=this.attributes;for(let o in i){let l=i[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=t(d,n);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let i={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(t.data))}h.length>0&&(i[l]=h,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let i=t.attributes;for(let c in i){let h=i[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Dh=new I,zg=new I,kg=new Zt,qn=class{constructor(t=new I(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let i=Dh.subVectors(n,e).cross(zg.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let i=t.delta(Dh),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(i,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||kg.getNormalMatrix(t),i=this.coplanarPoint(Dh).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Vg=0,$n=class extends ui{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Vg++}),this.uuid=rs(),this.name="",this.type="Material",this.blending=ns,this.side=gi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ru,this.blendDst=au,this.blendEquation=Rs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Gt(0,0,0),this.blendAlpha=0,this.depthFunc=or,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ep,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Qo,this.stencilZFail=Qo,this.stencilZPass=Qo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Bt(`Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){Bt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector2&&n&&n.isVector2||i&&i.isEuler&&n&&n.isEuler||i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=i(t.textures),a=i(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Gt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new qn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new at().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new at().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Ri=new I,Nh=new I,Co=new I,Ro=new I,pr=class{constructor(t=new I,e=new I(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ri)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Ri.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ri.copy(this.origin).addScaledVector(this.direction,e),Ri.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){Nh.copy(t).add(e).multiplyScalar(.5),Co.copy(e).sub(t).normalize(),Ro.copy(this.origin).sub(Nh);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Co),o=Ro.dot(this.direction),l=-Ro.dot(Co),c=Ro.lengthSq(),h=Math.abs(1-a*a),u,d,f,m;if(h>0)if(u=a*l-o,d=a*o-l,m=r*h,u>=0)if(d>=-m)if(d<=m){let _=1/h;u*=_,d*=_,f=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d<=-m?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=m?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(Nh).addScaledVector(Co,d),f}intersectSphere(t,e){if(t.radius<0)return null;Ri.subVectors(t.center,this.origin);let n=Ri.dot(this.direction),i=Ri.dot(Ri)-n*n,r=t.radius*t.radius;if(i>r)return null;let a=Math.sqrt(r-i),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,i=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,i=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,a=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,a=(t.min.y-d.y)*h),n>a||r>i||((r>n||isNaN(n))&&(n=r),(a<i||isNaN(i))&&(i=a),u>=0?(o=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(o=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),n>l||o>i)||((o>n||n!==n)&&(n=o),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,Ri)!==null}intersectTriangle(t,e,n,i,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,u=t.x-a.x,d=t.y-a.y,f=t.z-a.z,m=e.x-a.x,_=e.y-a.y,p=e.z-a.z,g=n.x-a.x,v=n.y-a.y,M=n.z-a.z,y=Math.abs(l),w=Math.abs(c),b=Math.abs(h),x,S,E,C,L,U,D,P,B,H,z,Z;if(y>=w&&y>=b?(E=l,U=u,B=m,Z=g,l>=0?(x=c,S=h,C=d,L=f,D=_,P=p,H=v,z=M):(x=h,S=c,C=f,L=d,D=p,P=_,H=M,z=v)):w>=b?(E=c,U=d,B=_,Z=v,c>=0?(x=h,S=l,C=f,L=u,D=p,P=m,H=M,z=g):(x=l,S=h,C=u,L=f,D=m,P=p,H=g,z=M)):(E=h,U=f,B=p,Z=M,h>=0?(x=l,S=c,C=u,L=d,D=m,P=_,H=g,z=v):(x=c,S=l,C=d,L=u,D=_,P=m,H=v,z=g)),E===0)return null;let W=x/E,j=S/E,lt=1/E,At=C-W*U,Xt=L-j*U,Y=D-W*B,dt=P-j*B,bt=H-W*Z,Nt=z-j*Z,ft=bt*dt-Nt*Y,tt=At*Nt-Xt*bt,Ct=Y*Xt-dt*At;if(i){if(ft<0||tt<0||Ct<0)return null}else if((ft<0||tt<0||Ct<0)&&(ft>0||tt>0||Ct>0))return null;let ct=ft+tt+Ct;if(ct===0)return null;let Et=lt*(ft*U+tt*B+Ct*Z);return(ct>0?Et<0:Et>0)?null:this.at(Et/ct,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},mr=class extends $n{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Gt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new gn,this.combine=Nl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Af=new Wt,ys=new pr,Po=new Jn,Ef=new I,Io=new I,Lo=new I,Do=new I,Cf=new I,Rf=new I,Pf=new I,No=new at,Uo=new at,Fo=new at,Uh=new he,Oo=new he,If=new I,Bo=new I,ue=class extends Ke{constructor(t=new pe,e=new mr){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let i=this.geometry,r=i.attributes[t],a=i.morphAttributes[t],o=i.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){Oo.setScalar(0);for(let c=0,h=a.length;c<h;c++){let u=l[c];u!==0&&(Uh.fromBufferAttribute(a[c],e),o?Oo.addScaledVector(Uh,u):Oo.addScaledVector(Uh.sub(n),u))}n.add(Oo)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Po.copy(n.boundingSphere),Po.applyMatrix4(r),ys.copy(t.ray).recast(t.near),!(Po.containsPoint(ys.origin)===!1&&(ys.intersectSphere(Po,Ef)===null||ys.origin.distanceToSquared(Ef)>(t.far-t.near)**2))&&(Af.copy(r).invert(),ys.copy(t.ray).applyMatrix4(Af),!(n.boundingBox!==null&&ys.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ys)))}_computeIntersections(t,e,n){let i,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,_=d.length;m<_;m++){let p=d[m],g=a[p.materialIndex],v=Math.max(p.start,f.start),M=Math.min(o.count,Math.min(p.start+p.count,f.start+f.count));for(let y=v,w=M;y<w;y+=3){let b=o.getX(y),x=o.getX(y+1),S=o.getX(y+2);i=zo(this,g,t,n,c,h,u,b,x,S),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=p.materialIndex,e.push(i))}}else{let m=Math.max(0,f.start),_=Math.min(o.count,f.start+f.count);for(let p=m,g=_;p<g;p+=3){let v=o.getX(p),M=o.getX(p+1),y=o.getX(p+2);i=zo(this,a,t,n,c,h,u,v,M,y),i&&(i.faceIndex=Math.floor(p/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(a))for(let m=0,_=d.length;m<_;m++){let p=d[m],g=a[p.materialIndex],v=Math.max(p.start,f.start),M=Math.min(l.count,Math.min(p.start+p.count,f.start+f.count));for(let y=v,w=M;y<w;y+=3){let b=y,x=y+1,S=y+2;i=zo(this,g,t,n,c,h,u,b,x,S),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=p.materialIndex,e.push(i))}}else{let m=Math.max(0,f.start),_=Math.min(l.count,f.start+f.count);for(let p=m,g=_;p<g;p+=3){let v=p,M=p+1,y=p+2;i=zo(this,a,t,n,c,h,u,v,M,y),i&&(i.faceIndex=Math.floor(p/3),e.push(i))}}}};function Gg(s,t,e,n,i,r,a,o){let l;if(t.side===en?l=n.intersectTriangle(a,r,i,!0,o):l=n.intersectTriangle(i,r,a,t.side===gi,o),l===null)return null;Bo.copy(o),Bo.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo(Bo);return c<e.near||c>e.far?null:{distance:c,point:Bo.clone(),object:s}}function zo(s,t,e,n,i,r,a,o,l,c){s.getVertexAttribute("position",o,Io),s.getVertexAttribute("position",l,Lo),s.getVertexAttribute("position",c,Do);let h=Gg(s,t,e,n,Io,Lo,Do,If);if(h){let u=new I;ua.getBarycoord(If,Io,Lo,Do,u),i&&(s.getVertexAttribute("uv",o,No),s.getVertexAttribute("uv",l,Uo),s.getVertexAttribute("uv",c,Fo),h.uv=new at().addScaledVector(No,u.x).addScaledVector(Uo,u.y).addScaledVector(Fo,u.z)),r&&(s.getVertexAttribute("uv1",o,No),s.getVertexAttribute("uv1",l,Uo),s.getVertexAttribute("uv1",c,Fo),h.uv1=new at().addScaledVector(No,u.x).addScaledVector(Uo,u.y).addScaledVector(Fo,u.z)),a&&(s.getVertexAttribute("normal",o,Cf),s.getVertexAttribute("normal",l,Rf),s.getVertexAttribute("normal",c,Pf),h.normal=new I().addScaledVector(Cf,u.x).addScaledVector(Rf,u.y).addScaledVector(Pf,u.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new I,materialIndex:0};ua.getNormal(Io,Lo,Do,d.normal),h.face=d,h.barycoord=u}return h}var $r=new he,Lf=new he,Df=new he,Nf=new he,Kr=new he,ko=new I,Fh=new Jn,Uf=new Wt,Oh=new pr,fa=class extends ue{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Gh,this.bindMatrix=new Wt,this.bindMatrixInverse=new Wt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new Zn),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,ko),this.boundingBox.expandByPoint(ko)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Jn),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,ko),this.boundingSphere.expandByPoint(ko)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}raycast(t,e){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Fh.copy(this.boundingSphere),Fh.applyMatrix4(i),t.ray.intersectsSphere(Fh)!==!1&&(Uf.copy(i).invert(),Oh.copy(t.ray).applyMatrix4(Uf),!(this.boundingBox!==null&&Oh.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,Oh)))}getVertexAttribute(t,e,n){return super.getVertexAttribute(t,e,n),t==="position"?this.applyBoneTransform(e,n):(t==="normal"||t==="tangent")&&(Kr.set(n.x,n.y,n.z,0),this.applyBoneTransform(e,Kr),n.x=Kr.x,n.y=Kr.y,n.z=Kr.z),n}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new he,e=this.geometry.attributes.skinWeight;for(let n=0,i=e.count;n<i;n++){t.fromBufferAttribute(e,n);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===Gh?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===bp?this.bindMatrixInverse.copy(this.bindMatrix).invert():Bt("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let n=this.skeleton,i=this.geometry;Lf.fromBufferAttribute(i.attributes.skinIndex,t),Df.fromBufferAttribute(i.attributes.skinWeight,t),e.isVector4?($r.copy(e),e.set(0,0,0,0)):($r.set(e.x,e.y,e.z,1),e.set(0,0,0)),$r.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let a=Df.getComponent(r);if(a!==0){let o=Lf.getComponent(r);Nf.copy($r).applyMatrix4(n.boneInverses[o]).applyMatrix4(n.bones[o].matrixWorld),e.addScaledVector(Nf,a)}}return e.isVector4&&(e.w=$r.w),e.applyMatrix4(this.bindMatrixInverse)}},gr=class extends Ke{constructor(){super(),this.isBone=!0,this.type="Bone"}},_r=class extends dn{constructor(t=null,e=1,n=1,i,r,a,o,l,c=Pe,h=Pe,u,d){super(null,a,o,l,c,h,i,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Ff=new Wt,Hg=new Wt,pa=class s{constructor(t=[],e=[]){this.uuid=rs(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){Bt("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new Wt)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let n=new Wt;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let t=this.bones,e=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,a=t.length;r<a;r++){let o=t[r]?t[r].matrixWorld:Hg;Ff.multiplyMatrices(o,e[r]),Ff.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new s(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let n=new _r(e,t,t,On,xn);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){let i=this.bones[e];if(i.name===t)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,i=t.bones.length;n<i;n++){let r=t.bones[n],a=e[r];a===void 0&&(Bt("Skeleton: No bone found with UUID:",r),a=new gr),this.bones.push(a),this.boneInverses.push(new Wt().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){let t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,n=this.boneInverses;for(let i=0,r=e.length;i<r;i++){let a=e[i];t.bones.push(a.uuid);let o=n[i];t.boneInverses.push(o.toArray())}return t}},di=class extends Ge{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},nr=new Wt,Of=new Wt,Vo=[],Bf=new Zn,Wg=new Wt,Qr=new ue,jr=new Jn,Ss=class extends ue{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new di(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Wg)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Zn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,nr),Bf.copy(t.boundingBox).applyMatrix4(nr),this.boundingBox.union(Bf)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Jn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,nr),jr.copy(t.boundingSphere).applyMatrix4(nr),this.boundingSphere.union(jr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=i[a+o]}raycast(t,e){let n=this.matrixWorld,i=this.count;if(Qr.geometry=this.geometry,Qr.material=this.material,Qr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),jr.copy(this.boundingSphere),jr.applyMatrix4(n),t.ray.intersectsSphere(jr)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,nr),Of.multiplyMatrices(n,nr),Qr.matrixWorld=Of,Qr.raycast(t,Vo);for(let a=0,o=Vo.length;a<o;a++){let l=Vo[a];l.instanceId=r,l.object=this,e.push(l)}Vo.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new di(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new _r(new Float32Array(i*this.count),i,this.count,zl,xn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=i*t;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Ms=new Jn,Xg=new at(.5,.5),Go=new I,Ji=class{constructor(t=new qn,e=new qn,n=new qn,i=new qn,r=new qn,a=new qn){this.planes=[t,e,n,i,r,a]}set(t,e,n,i,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(i),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Un,n=!1){let i=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],u=r[5],d=r[6],f=r[7],m=r[8],_=r[9],p=r[10],g=r[11],v=r[12],M=r[13],y=r[14],w=r[15];if(i[0].setComponents(c-a,f-h,g-m,w-v).normalize(),i[1].setComponents(c+a,f+h,g+m,w+v).normalize(),i[2].setComponents(c+o,f+u,g+_,w+M).normalize(),i[3].setComponents(c-o,f-u,g-_,w-M).normalize(),n)i[4].setComponents(l,d,p,y).normalize(),i[5].setComponents(c-l,f-d,g-p,w-y).normalize();else if(i[4].setComponents(c-l,f-d,g-p,w-y).normalize(),e===Un)i[5].setComponents(c+l,f+d,g+p,w+y).normalize();else if(e===cr)i[5].setComponents(l,d,p,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ms.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ms.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ms)}intersectsSprite(t){Ms.center.set(0,0,0);let e=Xg.distanceTo(t.center);return Ms.radius=.7071067811865476+e,Ms.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ms)}intersectsSphere(t){let e=this.planes,n=t.center,i=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let i=e[n];if(Go.x=i.normal.x>0?t.max.x:t.min.x,Go.y=i.normal.y>0?t.max.y:t.min.y,Go.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(Go)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},zf=new Wt,ul=class s{constructor(){this.coordinateSystem=Un,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let i=0;i<e.length;i++){let r=e[i];zf.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[i]===void 0&&(n[i]=new Ji),n[i].setFromProjectionMatrix(zf,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let i=0;i<t._count;i++)e[i]===void 0&&(e[i]=new Ji),e[i].copy(n[i]);return this._count=t._count,this}clone(){return new s().copy(this)}};var Li=class extends $n{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Gt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},kf=new Wt,Yh=new pr,Ho=new Jn,Wo=new I,$i=class extends Ke{constructor(t=new pe,e=new Li){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ho.copy(n.boundingSphere),Ho.applyMatrix4(i),Ho.radius+=r,t.ray.intersectsSphere(Ho)===!1)return;kf.copy(i).invert(),Yh.copy(t.ray).applyMatrix4(kf);let o=r/i.getMaxScaleOnAxis(),l=o*o,c=n.index,u=n.attributes.position;if(c!==null){let d=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let m=d,_=f;m<_;m++){let p=c.getX(m);Wo.fromBufferAttribute(u,p),Vf(Wo,p,l,i,t,e,this)}}else{let d=Math.max(0,a.start),f=Math.min(u.count,a.start+a.count);for(let m=d,_=f;m<_;m++)Wo.fromBufferAttribute(u,m),Vf(Wo,m,l,i,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Vf(s,t,e,n,i,r,a){let o=Yh.distanceSqToPoint(s);if(o<e){let l=new I;Yh.closestPointToPoint(s,l),l.applyMatrix4(n);let c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var ma=class extends dn{constructor(t=[],e=Ui,n,i,r,a,o,l,c,h){super(t,e,n,i,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},En=class extends dn{constructor(t,e,n,i,r,a,o,l,c){super(t,e,n,i,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Di=class extends dn{constructor(t,e,n=Qn,i,r,a,o=Pe,l=Pe,c,h=hi,u=1){if(h!==hi&&h!==xi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:u};super(d,i,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new dr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},ga=class extends Di{constructor(t,e=Qn,n=Ui,i,r,a=Pe,o=Pe,l,c=hi){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,n,i,r,a,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},_a=class extends dn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Fn=class s extends pe{constructor(t=1,e=1,n=1,i=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:a};let o=this;i=Math.floor(i),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],d=0,f=0;m("z","y","x",-1,-1,n,e,t,a,r,0),m("z","y","x",1,-1,n,e,-t,a,r,1),m("x","z","y",1,1,t,n,e,i,a,2),m("x","z","y",1,-1,t,n,-e,i,a,3),m("x","y","z",1,-1,t,e,n,i,r,4),m("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new Ft(c,3)),this.setAttribute("normal",new Ft(h,3)),this.setAttribute("uv",new Ft(u,2));function m(_,p,g,v,M,y,w,b,x,S,E){let C=y/x,L=w/S,U=y/2,D=w/2,P=b/2,B=x+1,H=S+1,z=0,Z=0,W=new I;for(let j=0;j<H;j++){let lt=j*L-D;for(let At=0;At<B;At++){let Xt=At*C-U;W[_]=Xt*v,W[p]=lt*M,W[g]=P,c.push(W.x,W.y,W.z),W[_]=0,W[p]=0,W[g]=b>0?1:-1,h.push(W.x,W.y,W.z),u.push(At/x),u.push(1-j/S),z+=1}}for(let j=0;j<S;j++)for(let lt=0;lt<x;lt++){let At=d+lt+B*j,Xt=d+lt+B*(j+1),Y=d+(lt+1)+B*(j+1),dt=d+(lt+1)+B*j;l.push(At,Xt,dt),l.push(Xt,Y,dt),Z+=6}o.addGroup(f,Z,E),f+=Z,d+=z}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var xa=class s extends pe{constructor(t=1,e=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new I,h=new at;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){let f=n+u/e*i;c.x=t*Math.cos(f),c.y=t*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[d]/t+1)/2,h.y=(a[d+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Ft(a,3)),this.setAttribute("normal",new Ft(o,3)),this.setAttribute("uv",new Ft(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.segments,t.thetaStart,t.thetaLength)}},xr=class s extends pe{constructor(t=1,e=1,n=1,i=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;i=Math.floor(i),r=Math.floor(r);let h=[],u=[],d=[],f=[],m=0,_=[],p=n/2,g=0;v(),a===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new Ft(u,3)),this.setAttribute("normal",new Ft(d,3)),this.setAttribute("uv",new Ft(f,2));function v(){let y=new I,w=new I,b=0,x=(e-t)/n;for(let S=0;S<=r;S++){let E=[],C=S/r,L=C*(e-t)+t;for(let U=0;U<=i;U++){let D=U/i,P=D*l+o,B=Math.sin(P),H=Math.cos(P);w.x=L*B,w.y=-C*n+p,w.z=L*H,u.push(w.x,w.y,w.z),y.set(B,x,H).normalize(),d.push(y.x,y.y,y.z),f.push(D,1-C),E.push(m++)}_.push(E)}for(let S=0;S<i;S++)for(let E=0;E<r;E++){let C=_[E][S],L=_[E+1][S],U=_[E+1][S+1],D=_[E][S+1];(t>0||E!==0)&&(h.push(C,L,D),b+=3),(e>0||E!==r-1)&&(h.push(L,U,D),b+=3)}c.addGroup(g,b,0),g+=b}function M(y){let w=m,b=new at,x=new I,S=0,E=y===!0?t:e,C=y===!0?1:-1;for(let U=1;U<=i;U++)u.push(0,p*C,0),d.push(0,C,0),f.push(.5,.5),m++;let L=m;for(let U=0;U<=i;U++){let P=U/i*l+o,B=Math.cos(P),H=Math.sin(P);x.x=E*H,x.y=p*C,x.z=E*B,u.push(x.x,x.y,x.z),d.push(0,C,0),b.x=B*.5+.5,b.y=H*.5*C+.5,f.push(b.x,b.y),m++}for(let U=0;U<i;U++){let D=w+U,P=L+U;y===!0?h.push(P,P+1,D):h.push(P+1,P,D),S+=3}c.addGroup(g,S,y===!0?1:2),g+=S}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},va=class s extends xr{constructor(t=1,e=1,n=32,i=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,i,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new s(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Cn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Bt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,i=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(i),e.push(r),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),i=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(i=Math.floor(o+(l-o)/2),c=n[i]-a,c<0)o=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===a)return i/(r-1);let h=n[i],d=n[i+1]-h,f=(a-h)/d;return(i+f)/(r-1)}getTangent(t,e){let i=t-1e-4,r=t+1e-4;i<0&&(i=0),r>1&&(r=1);let a=this.getPoint(i),o=this.getPoint(r),l=e||(a.isVector2?new at:new I);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new I,i=[],r=[],a=[],o=new I,l=new Wt;for(let f=0;f<=t;f++){let m=f/t;i[f]=this.getTangentAt(m,new I)}r[0]=new I,a[0]=new I;let c=Number.MAX_VALUE,h=Math.abs(i[0].x),u=Math.abs(i[0].y),d=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],o),a[0].crossVectors(i[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(i[f-1],i[f]),o.length()>Number.EPSILON){o.normalize();let m=Math.acos(Qt(i[f-1].dot(i[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,m))}a[f].crossVectors(i[f],r[f])}if(e===!0){let f=Math.acos(Qt(r[0].dot(r[t]),-1,1));f/=t,i[0].dot(o.crossVectors(r[0],r[t]))>0&&(f=-f);for(let m=1;m<=t;m++)r[m].applyMatrix4(l.makeRotationAxis(i[m],f*m)),a[m].crossVectors(i[m],r[m])}return{tangents:i,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},vr=class extends Cn{constructor(t=0,e=0,n=1,i=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new at){let n=e,i=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(a?r=0:r=i),this.aClockwise===!0&&!a&&(r===i?r=-i:r=r-i);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},dl=class extends vr{constructor(t,e,n,i,r,a){super(t,e,n,n,i,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Cu(){let s=0,t=0,e=0,n=0;function i(r,a,o,l){s=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){i(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let d=(a-r)/c-(o-r)/(c+h)+(o-a)/h,f=(o-a)/h-(l-a)/(h+u)+(l-o)/u;d*=h,f*=h,i(a,o,d,f)},calc:function(r){let a=r*r,o=a*r;return s+t*r+e*a+n*o}}}var Gf=new I,Hf=new I,Bh=new Cu,zh=new Cu,kh=new Cu,fl=class extends Cn{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new I){let n=e,i=this.points,r=i.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=i[(o-1)%r]:(Hf.subVectors(i[0],i[1]).add(i[0]),c=Hf);let u=i[o%r],d=i[(o+1)%r];if(this.closed||o+2<r?h=i[(o+2)%r]:(Gf.subVectors(i[r-1],i[r-2]).add(i[r-1]),h=Gf),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(u),f),_=Math.pow(u.distanceToSquared(d),f),p=Math.pow(d.distanceToSquared(h),f);_<1e-4&&(_=1),m<1e-4&&(m=_),p<1e-4&&(p=_),Bh.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,m,_,p),zh.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,m,_,p),kh.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,m,_,p)}else this.curveType==="catmullrom"&&(Bh.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),zh.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),kh.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set(Bh.calc(l),zh.calc(l),kh.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new I().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Wf(s,t,e,n,i){let r=(n-t)*.5,a=(i-e)*.5,o=s*s,l=s*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*s+e}function qg(s,t){let e=1-s;return e*e*t}function Yg(s,t){return 2*(1-s)*s*t}function Zg(s,t){return s*s*t}function ia(s,t,e,n){return qg(s,t)+Yg(s,e)+Zg(s,n)}function Jg(s,t){let e=1-s;return e*e*e*t}function $g(s,t){let e=1-s;return 3*e*e*s*t}function Kg(s,t){return 3*(1-s)*s*s*t}function Qg(s,t){return s*s*s*t}function sa(s,t,e,n,i){return Jg(s,t)+$g(s,e)+Kg(s,n)+Qg(s,i)}var ya=class extends Cn{constructor(t=new at,e=new at,n=new at,i=new at){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new at){let n=e,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(sa(t,i.x,r.x,a.x,o.x),sa(t,i.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},pl=class extends Cn{constructor(t=new I,e=new I,n=new I,i=new I){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new I){let n=e,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(sa(t,i.x,r.x,a.x,o.x),sa(t,i.y,r.y,a.y,o.y),sa(t,i.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ma=class extends Cn{constructor(t=new at,e=new at){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new at){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new at){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ml=class extends Cn{constructor(t=new I,e=new I){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new I){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new I){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Sa=class extends Cn{constructor(t=new at,e=new at,n=new at){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new at){let n=e,i=this.v0,r=this.v1,a=this.v2;return n.set(ia(t,i.x,r.x,a.x),ia(t,i.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},gl=class extends Cn{constructor(t=new I,e=new I,n=new I){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new I){let n=e,i=this.v0,r=this.v1,a=this.v2;return n.set(ia(t,i.x,r.x,a.x),ia(t,i.y,r.y,a.y),ia(t,i.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ba=class extends Cn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new at){let n=e,i=this.points,r=(i.length-1)*t,a=Math.floor(r),o=r-a,l=i[a===0?a:a-1],c=i[a],h=i[a>i.length-2?i.length-1:a+1],u=i[a>i.length-3?i.length-1:a+2];return n.set(Wf(o,l.x,c.x,h.x,u.x),Wf(o,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new at().fromArray(i))}return this}},Zh=Object.freeze({__proto__:null,ArcCurve:dl,CatmullRomCurve3:fl,CubicBezierCurve:ya,CubicBezierCurve3:pl,EllipseCurve:vr,LineCurve:Ma,LineCurve3:ml,QuadraticBezierCurve:Sa,QuadraticBezierCurve3:gl,SplineCurve:ba}),_l=class extends Cn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Zh[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),i=this.getCurveLengths(),r=0;for(;r<i.length;){if(i[r]>=n){let a=i[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let i=0,r=this.curves;i<r.length;i++){let a=r[i],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(new Zh[i.type]().fromJSON(i))}return this.cacheLengths=null,this}},wa=class extends _l{constructor(t){super(),this.type="Path",this.currentPoint=new at,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Ma(this.currentPoint.clone(),new at(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){let r=new Sa(this.currentPoint.clone(),new at(t,e),new at(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,r,a){let o=new ya(this.currentPoint.clone(),new at(t,e),new at(n,i),new at(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new ba(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,i,r,a),this}absarc(t,e,n,i,r,a){return this.absellipse(t,e,n,n,i,r,a),this}ellipse(t,e,n,i,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,i,r,a,o,l),this}absellipse(t,e,n,i,r,a,o,l){let c=new vr(t,e,n,i,r,a,o,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},fi=class extends wa{constructor(t){super(t),this.uuid=rs(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,i=this.holes.length;n<i;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let i=this.holes[e];t.holes.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(new wa().fromJSON(i))}return this}};function jg(s,t,e=2){let n=t&&t.length,i=n?t[0]*e:s.length,r=Vp(s,0,i,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=s_(s,t,r,e)),s.length>80*e){o=s[0],l=s[1];let h=o,u=l;for(let d=e;d<i;d+=e){let f=s[d],m=s[d+1];f<o&&(o=f),m<l&&(l=m),f>h&&(h=f),m>u&&(u=m)}c=Math.max(h-o,u-l),c=c!==0?32767/c:0}return Ta(r,a,e,o,l,c,0),a}function Vp(s,t,e,n,i){let r;if(i===m_(s,t,e,n)>0)for(let a=t;a<e;a+=n)r=Xf(a/n|0,s[a],s[a+1],r);else for(let a=e-n;a>=t;a-=n)r=Xf(a/n|0,s[a],s[a+1],r);return r&&yr(r,r.next)&&(Ea(r),r=r.next),r}function bs(s,t){if(!s)return s;t||(t=s);let e=s,n;do if(n=!1,!e.steiner&&(yr(e,e.next)||Re(e.prev,e,e.next)===0)){if(Ea(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Ta(s,t,e,n,i,r,a){if(!s)return;!a&&r&&c_(s,n,i,r);let o=s;for(;s.prev!==s.next;){let l=s.prev,c=s.next;if(r?e_(s,n,i,r):t_(s)){t.push(l.i,s.i,c.i),Ea(s),s=c.next,o=c.next;continue}if(s=c,s===o){a?a===1?(s=n_(bs(s),t),Ta(s,t,e,n,i,r,2)):a===2&&i_(s,t,e,n,i,r):Ta(bs(s),t,e,n,i,r,1);break}}}function t_(s){let t=s.prev,e=s,n=s.next;if(Re(t,e,n)>=0)return!1;let i=t.x,r=e.x,a=n.x,o=t.y,l=e.y,c=n.y,h=Math.min(i,r,a),u=Math.min(o,l,c),d=Math.max(i,r,a),f=Math.max(o,l,c),m=n.next;for(;m!==t;){if(m.x>=h&&m.x<=d&&m.y>=u&&m.y<=f&&ta(i,o,r,l,a,c,m.x,m.y)&&Re(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function e_(s,t,e,n){let i=s.prev,r=s,a=s.next;if(Re(i,r,a)>=0)return!1;let o=i.x,l=r.x,c=a.x,h=i.y,u=r.y,d=a.y,f=Math.min(o,l,c),m=Math.min(h,u,d),_=Math.max(o,l,c),p=Math.max(h,u,d),g=Jh(f,m,t,e,n),v=Jh(_,p,t,e,n),M=s.prevZ,y=s.nextZ;for(;M&&M.z>=g&&y&&y.z<=v;){if(M.x>=f&&M.x<=_&&M.y>=m&&M.y<=p&&M!==i&&M!==a&&ta(o,h,l,u,c,d,M.x,M.y)&&Re(M.prev,M,M.next)>=0||(M=M.prevZ,y.x>=f&&y.x<=_&&y.y>=m&&y.y<=p&&y!==i&&y!==a&&ta(o,h,l,u,c,d,y.x,y.y)&&Re(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;M&&M.z>=g;){if(M.x>=f&&M.x<=_&&M.y>=m&&M.y<=p&&M!==i&&M!==a&&ta(o,h,l,u,c,d,M.x,M.y)&&Re(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;y&&y.z<=v;){if(y.x>=f&&y.x<=_&&y.y>=m&&y.y<=p&&y!==i&&y!==a&&ta(o,h,l,u,c,d,y.x,y.y)&&Re(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function n_(s,t){let e=s;do{let n=e.prev,i=e.next.next;!yr(n,i)&&Hp(n,e,e.next,i)&&Aa(n,i)&&Aa(i,n)&&(t.push(n.i,e.i,i.i),Ea(e),Ea(e.next),e=s=i),e=e.next}while(e!==s);return bs(e)}function i_(s,t,e,n,i,r){let a=s;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&d_(a,o)){let l=Wp(a,o);a=bs(a,a.next),l=bs(l,l.next),Ta(a,t,e,n,i,r,0),Ta(l,t,e,n,i,r,0);return}o=o.next}a=a.next}while(a!==s)}function s_(s,t,e,n){let i=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*n,l=r<a-1?t[r+1]*n:s.length,c=Vp(s,o,l,n,!1);c===c.next&&(c.steiner=!0),i.push(u_(c))}i.sort(r_);for(let r=0;r<i.length;r++)e=a_(i[r],e);return e}function r_(s,t){let e=s.x-t.x;if(e===0&&(e=s.y-t.y,e===0)){let n=(s.next.y-s.y)/(s.next.x-s.x),i=(t.next.y-t.y)/(t.next.x-t.x);e=n-i}return e}function a_(s,t){let e=o_(s,t);if(!e)return t;let n=Wp(e,s);return bs(n,n.next),bs(e,e.next)}function o_(s,t){let e=t,n=s.x,i=s.y,r=-1/0,a;if(yr(s,e))return e;do{if(yr(s,e.next))return e.next;if(i<=e.y&&i>=e.next.y&&e.next.y!==e.y){let u=e.x+(i-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=n&&u>r&&(r=u,a=e.x<e.next.x?e:e.next,u===n))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;e=a;do{if(n>=e.x&&e.x>=l&&n!==e.x&&Gp(i<c?n:r,i,l,c,i<c?r:n,i,e.x,e.y)){let u=Math.abs(i-e.y)/(n-e.x);Aa(e,s)&&(u<h||u===h&&(e.x>a.x||e.x===a.x&&l_(a,e)))&&(a=e,h=u)}e=e.next}while(e!==o);return a}function l_(s,t){return Re(s.prev,s,t.prev)<0&&Re(t.next,s,s.next)<0}function c_(s,t,e,n){let i=s;do i.z===0&&(i.z=Jh(i.x,i.y,t,e,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,h_(i)}function h_(s){let t,e=1;do{let n=s,i;s=null;let r=null;for(t=0;n;){t++;let a=n,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(i=n,n=n.nextZ,o--):(i=a,a=a.nextZ,l--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;n=a}r.nextZ=null,e*=2}while(t>1);return s}function Jh(s,t,e,n,i){return s=(s-e)*i|0,t=(t-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,s|t<<1}function u_(s){let t=s,e=s;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==s);return e}function Gp(s,t,e,n,i,r,a,o){return(i-a)*(t-o)>=(s-a)*(r-o)&&(s-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(i-a)*(n-o)}function ta(s,t,e,n,i,r,a,o){return!(s===a&&t===o)&&Gp(s,t,e,n,i,r,a,o)}function d_(s,t){return s.next.i!==t.i&&s.prev.i!==t.i&&!f_(s,t)&&(Aa(s,t)&&Aa(t,s)&&p_(s,t)&&(Re(s.prev,s,t.prev)||Re(s,t.prev,t))||yr(s,t)&&Re(s.prev,s,s.next)>0&&Re(t.prev,t,t.next)>0)}function Re(s,t,e){return(t.y-s.y)*(e.x-t.x)-(t.x-s.x)*(e.y-t.y)}function yr(s,t){return s.x===t.x&&s.y===t.y}function Hp(s,t,e,n){let i=qo(Re(s,t,e)),r=qo(Re(s,t,n)),a=qo(Re(e,n,s)),o=qo(Re(e,n,t));return!!(i!==r&&a!==o||i===0&&Xo(s,e,t)||r===0&&Xo(s,n,t)||a===0&&Xo(e,s,n)||o===0&&Xo(e,t,n))}function Xo(s,t,e){return t.x<=Math.max(s.x,e.x)&&t.x>=Math.min(s.x,e.x)&&t.y<=Math.max(s.y,e.y)&&t.y>=Math.min(s.y,e.y)}function qo(s){return s>0?1:s<0?-1:0}function f_(s,t){let e=s;do{if(e.i!==s.i&&e.next.i!==s.i&&e.i!==t.i&&e.next.i!==t.i&&Hp(e,e.next,s,t))return!0;e=e.next}while(e!==s);return!1}function Aa(s,t){return Re(s.prev,s,s.next)<0?Re(s,t,s.next)>=0&&Re(s,s.prev,t)>=0:Re(s,t,s.prev)<0||Re(s,s.next,t)<0}function p_(s,t){let e=s,n=!1,i=(s.x+t.x)/2,r=(s.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&i<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==s);return n}function Wp(s,t){let e=$h(s.i,s.x,s.y),n=$h(t.i,t.x,t.y),i=s.next,r=t.prev;return s.next=t,t.prev=s,e.next=i,i.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Xf(s,t,e,n){let i=$h(s,t,e);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function Ea(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function $h(s,t,e){return{i:s,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function m_(s,t,e,n){let i=0;for(let r=t,a=e-n;r<e;r+=n)i+=(s[a]-s[r])*(s[r+1]+s[a+1]),a=r;return i}var Kh=class{static triangulate(t,e,n=2){return jg(t,e,n)}},ci=class s{static area(t){let e=t.length,n=0;for(let i=e-1,r=0;r<e;i=r++)n+=t[i].x*t[r].y-t[r].x*t[i].y;return n*.5}static isClockWise(t){return s.area(t)<0}static triangulateShape(t,e){let n=[],i=[],r=[];qf(t),Yf(n,t);let a=t.length;e.forEach(qf);for(let l=0;l<e.length;l++)i.push(a),a+=e[l].length,Yf(n,e[l]);let o=Kh.triangulate(n,i);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function qf(s){let t=s.length;t>2&&s[t-1].equals(s[0])&&s.pop()}function Yf(s,t){for(let e=0;e<t.length;e++)s.push(t[e].x),s.push(t[e].y)}var Mr=class s extends pe{constructor(t=new fi([new at(.5,.5),new at(-.5,.5),new at(-.5,-.5),new at(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,i=[],r=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];a(c)}this.setAttribute("position",new Ft(i,3)),this.setAttribute("uv",new Ft(r,2)),this.computeVertexNormals();function a(o){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,m=e.bevelSize!==void 0?e.bevelSize:f-.1,_=e.bevelOffset!==void 0?e.bevelOffset:0,p=e.bevelSegments!==void 0?e.bevelSegments:3,g=e.extrudePath,v=e.UVGenerator!==void 0?e.UVGenerator:g_,M,y=!1,w,b,x,S;if(g){M=g.getSpacedPoints(h),y=!0,d=!1;let K=g.isCatmullRomCurve3?g.closed:!1;w=g.computeFrenetFrames(h,K),b=new I,x=new I,S=new I}d||(p=0,f=0,m=0,_=0);let E=o.extractPoints(c),C=E.shape,L=E.holes;!ci.isClockWise(C)&&(C=C.reverse());for(let K=0,et=L.length;K<et;K++){let rt=L[K];ci.isClockWise(rt)&&(L[K]=rt.reverse())}function D(K){let rt=10000000000000001e-36,pt=K[0];for(let vt=1;vt<=K.length;vt++){let Jt=vt%K.length,Ut=K[Jt],te=Ut.x-pt.x,ie=Ut.y-pt.y,ce=te*te+ie*ie,O=Math.max(Math.abs(Ut.x),Math.abs(Ut.y),Math.abs(pt.x),Math.abs(pt.y)),Oe=rt*O*O;if(ce<=Oe){K.splice(Jt,1),vt--;continue}pt=Ut}}D(C),L.forEach(D);let P=L.length,B=C;for(let K=0;K<P;K++){let et=L[K];C=C.concat(et)}function H(K,et,rt){return et||kt("ExtrudeGeometry: vec does not exist"),K.clone().addScaledVector(et,rt)}let z=C.length;function Z(K,et,rt){let pt,vt,Jt,Ut=K.x-et.x,te=K.y-et.y,ie=rt.x-K.x,ce=rt.y-K.y,O=Ut*Ut+te*te,Oe=Ut*ce-te*ie;if(Math.abs(Oe)>Number.EPSILON){let ee=Math.sqrt(O),ge=Math.sqrt(ie*ie+ce*ce),ht=et.x-te/ee,De=et.y+Ut/ee,zt=rt.x-ce/ge,Yt=rt.y+ie/ge,R=((zt-ht)*ce-(Yt-De)*ie)/(Ut*ce-te*ie);pt=ht+Ut*R-K.x,vt=De+te*R-K.y;let T=pt*pt+vt*vt;if(T<=2)return new at(pt,vt);Jt=Math.sqrt(T/2)}else{let ee=!1;Ut>Number.EPSILON?ie>Number.EPSILON&&(ee=!0):Ut<-Number.EPSILON?ie<-Number.EPSILON&&(ee=!0):Math.sign(te)===Math.sign(ce)&&(ee=!0),ee?(pt=-te,vt=Ut,Jt=Math.sqrt(O)):(pt=Ut,vt=te,Jt=Math.sqrt(O/2))}return new at(pt/Jt,vt/Jt)}let W=[];for(let K=0,et=B.length,rt=et-1,pt=K+1;K<et;K++,rt++,pt++)rt===et&&(rt=0),pt===et&&(pt=0),W[K]=Z(B[K],B[rt],B[pt]);let j=[],lt,At=W.concat();for(let K=0,et=P;K<et;K++){let rt=L[K];lt=[];for(let pt=0,vt=rt.length,Jt=vt-1,Ut=pt+1;pt<vt;pt++,Jt++,Ut++)Jt===vt&&(Jt=0),Ut===vt&&(Ut=0),lt[pt]=Z(rt[pt],rt[Jt],rt[Ut]);j.push(lt),At=At.concat(lt)}let Xt;if(p===0)Xt=ci.triangulateShape(B,L);else{let K=[],et=[];for(let rt=0;rt<p;rt++){let pt=rt/p,vt=f*Math.cos(pt*Math.PI/2),Jt=m*Math.sin(pt*Math.PI/2)+_;for(let Ut=0,te=B.length;Ut<te;Ut++){let ie=H(B[Ut],W[Ut],Jt);tt(ie.x,ie.y,-vt),pt===0&&K.push(ie)}for(let Ut=0,te=P;Ut<te;Ut++){let ie=L[Ut];lt=j[Ut];let ce=[];for(let O=0,Oe=ie.length;O<Oe;O++){let ee=H(ie[O],lt[O],Jt);tt(ee.x,ee.y,-vt),pt===0&&ce.push(ee)}pt===0&&et.push(ce)}}Xt=ci.triangulateShape(K,et)}let Y=Xt.length,dt=m+_;for(let K=0;K<z;K++){let et=d?H(C[K],At[K],dt):C[K];y?(x.copy(w.normals[0]).multiplyScalar(et.x),b.copy(w.binormals[0]).multiplyScalar(et.y),S.copy(M[0]).add(x).add(b),tt(S.x,S.y,S.z)):tt(et.x,et.y,0)}for(let K=1;K<=h;K++)for(let et=0;et<z;et++){let rt=d?H(C[et],At[et],dt):C[et];y?(x.copy(w.normals[K]).multiplyScalar(rt.x),b.copy(w.binormals[K]).multiplyScalar(rt.y),S.copy(M[K]).add(x).add(b),tt(S.x,S.y,S.z)):tt(rt.x,rt.y,u/h*K)}for(let K=p-1;K>=0;K--){let et=K/p,rt=f*Math.cos(et*Math.PI/2),pt=m*Math.sin(et*Math.PI/2)+_;for(let vt=0,Jt=B.length;vt<Jt;vt++){let Ut=H(B[vt],W[vt],pt);tt(Ut.x,Ut.y,u+rt)}for(let vt=0,Jt=L.length;vt<Jt;vt++){let Ut=L[vt];lt=j[vt];for(let te=0,ie=Ut.length;te<ie;te++){let ce=H(Ut[te],lt[te],pt);y?tt(ce.x,ce.y+M[h-1].y,M[h-1].x+rt):tt(ce.x,ce.y,u+rt)}}}bt(),Nt();function bt(){let K=i.length/3;if(d){let et=0,rt=z*et;for(let pt=0;pt<Y;pt++){let vt=Xt[pt];Ct(vt[2]+rt,vt[1]+rt,vt[0]+rt)}et=h+p*2,rt=z*et;for(let pt=0;pt<Y;pt++){let vt=Xt[pt];Ct(vt[0]+rt,vt[1]+rt,vt[2]+rt)}}else{for(let et=0;et<Y;et++){let rt=Xt[et];Ct(rt[2],rt[1],rt[0])}for(let et=0;et<Y;et++){let rt=Xt[et];Ct(rt[0]+z*h,rt[1]+z*h,rt[2]+z*h)}}n.addGroup(K,i.length/3-K,0)}function Nt(){let K=i.length/3,et=0;ft(B,et),et+=B.length;for(let rt=0,pt=L.length;rt<pt;rt++){let vt=L[rt];ft(vt,et),et+=vt.length}n.addGroup(K,i.length/3-K,1)}function ft(K,et){let rt=K.length;for(;--rt>=0;){let pt=rt,vt=rt-1;vt<0&&(vt=K.length-1);for(let Jt=0,Ut=h+p*2;Jt<Ut;Jt++){let te=z*Jt,ie=z*(Jt+1),ce=et+pt+te,O=et+vt+te,Oe=et+vt+ie,ee=et+pt+ie;ct(ce,O,Oe,ee)}}}function tt(K,et,rt){l.push(K),l.push(et),l.push(rt)}function Ct(K,et,rt){Et(K),Et(et),Et(rt);let pt=i.length/3,vt=v.generateTopUV(n,i,pt-3,pt-2,pt-1);qt(vt[0]),qt(vt[1]),qt(vt[2])}function ct(K,et,rt,pt){Et(K),Et(et),Et(pt),Et(et),Et(rt),Et(pt);let vt=i.length/3,Jt=v.generateSideWallUV(n,i,vt-6,vt-3,vt-2,vt-1);qt(Jt[0]),qt(Jt[1]),qt(Jt[3]),qt(Jt[1]),qt(Jt[2]),qt(Jt[3])}function Et(K){i.push(l[K*3+0]),i.push(l[K*3+1]),i.push(l[K*3+2])}function qt(K){r.push(K.x),r.push(K.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return __(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];n.push(o)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new Zh[i.type]().fromJSON(i)),new s(n,t.options)}},g_={generateTopUV:function(s,t,e,n,i){let r=t[e*3],a=t[e*3+1],o=t[n*3],l=t[n*3+1],c=t[i*3],h=t[i*3+1];return[new at(r,a),new at(o,l),new at(c,h)]},generateSideWallUV:function(s,t,e,n,i,r){let a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],u=t[n*3+2],d=t[i*3],f=t[i*3+1],m=t[i*3+2],_=t[r*3],p=t[r*3+1],g=t[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new at(a,1-l),new at(c,1-u),new at(d,1-m),new at(_,1-g)]:[new at(o,1-l),new at(h,1-u),new at(f,1-m),new at(p,1-g)]}};function __(s,t,e){if(e.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){let r=s[n];e.shapes.push(r.uuid)}else e.shapes.push(s.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Ca=class s extends pe{constructor(t=[new at(0,-.5),new at(.5,0),new at(0,.5)],e=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:i},e=Math.floor(e),i=Qt(i,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],h=1/e,u=new I,d=new at,f=new I,m=new I,_=new I,p=0,g=0;for(let v=0;v<=t.length-1;v++)switch(v){case 0:p=t[v+1].x-t[v].x,g=t[v+1].y-t[v].y,f.x=g*1,f.y=-p,f.z=g*0,_.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:_.normalize(),l.push(_.x,_.y,_.z);break;default:p=t[v+1].x-t[v].x,g=t[v+1].y-t[v].y,f.x=g*1,f.y=-p,f.z=g*0,m.copy(f),f.x+=_.x,f.y+=_.y,f.z+=_.z,f.normalize(),l.push(f.x,f.y,f.z),_.copy(m)}for(let v=0;v<=e;v++){let M=n+v*h*i,y=Math.sin(M),w=Math.cos(M);for(let b=0;b<=t.length-1;b++){u.x=t[b].x*y,u.y=t[b].y,u.z=t[b].x*w,a.push(u.x,u.y,u.z),d.x=v/e,d.y=b/(t.length-1),o.push(d.x,d.y);let x=l[3*b+0]*y,S=l[3*b+1],E=l[3*b+0]*w;c.push(x,S,E)}}for(let v=0;v<e;v++)for(let M=0;M<t.length-1;M++){let y=M+v*t.length,w=y,b=y+t.length,x=y+t.length+1,S=y+1;r.push(w,b,S),r.push(x,S,b)}this.setIndex(r),this.setAttribute("position",new Ft(a,3)),this.setAttribute("uv",new Ft(o,2)),this.setAttribute("normal",new Ft(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.points,t.segments,t.phiStart,t.phiLength)}};var pi=class s extends pe{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(i),c=o+1,h=l+1,u=t/o,d=e/l,f=[],m=[],_=[],p=[];for(let g=0;g<h;g++){let v=g*d-a;for(let M=0;M<c;M++){let y=M*u-r;m.push(y,-v,0),_.push(0,0,1),p.push(M/o),p.push(1-g/l)}}for(let g=0;g<l;g++)for(let v=0;v<o;v++){let M=v+c*g,y=v+c*(g+1),w=v+1+c*(g+1),b=v+1+c*g;f.push(M,y,b),f.push(y,w,b)}this.setIndex(f),this.setAttribute("position",new Ft(m,3)),this.setAttribute("normal",new Ft(_,3)),this.setAttribute("uv",new Ft(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.widthSegments,t.heightSegments)}};var Ra=class s extends pe{constructor(t=new fi([new at(0,.5),new at(-.5,-.5),new at(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],i=[],r=[],a=[],o=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(o,l,h),o+=l,l=0;this.setIndex(n),this.setAttribute("position",new Ft(i,3)),this.setAttribute("normal",new Ft(r,3)),this.setAttribute("uv",new Ft(a,2));function c(h){let u=i.length/3,d=h.extractPoints(e),f=d.shape,m=d.holes;ci.isClockWise(f)===!1&&(f=f.reverse());for(let p=0,g=m.length;p<g;p++){let v=m[p];ci.isClockWise(v)===!0&&(m[p]=v.reverse())}let _=ci.triangulateShape(f,m);for(let p=0,g=m.length;p<g;p++){let v=m[p];f=f.concat(v)}for(let p=0,g=f.length;p<g;p++){let v=f[p];i.push(v.x,v.y,0),r.push(0,0,1),a.push(v.x,v.y)}for(let p=0,g=_.length;p<g;p++){let v=_[p],M=v[0]+u,y=v[1]+u,w=v[2]+u;n.push(M,y,w),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return x_(e,t)}static fromJSON(t,e){let n=[];for(let i=0,r=t.shapes.length;i<r;i++){let a=e[t.shapes[i]];n.push(a)}return new s(n,t.curveSegments)}};function x_(s,t){if(t.shapes=[],Array.isArray(s))for(let e=0,n=s.length;e<n;e++){let i=s[e];t.shapes.push(i.uuid)}else t.shapes.push(s.uuid);return t}var Ki=class s extends pe{constructor(t=1,e=32,n=16,i=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new I,d=new I,f=[],m=[],_=[],p=[];for(let g=0;g<=n;g++){let v=[],M=g/n,y=a+M*o,w=t*Math.cos(y),b=Math.sqrt(t*t-w*w),x=0;g===0&&a===0?x=.5/e:g===n&&l===Math.PI&&(x=-.5/e);for(let S=0;S<=e;S++){let E=S/e,C=i+E*r;u.x=-b*Math.cos(C),u.y=w,u.z=b*Math.sin(C),m.push(u.x,u.y,u.z),d.copy(u).normalize(),_.push(d.x,d.y,d.z),p.push(E+x,1-M),v.push(c++)}h.push(v)}for(let g=0;g<n;g++)for(let v=0;v<e;v++){let M=h[g][v+1],y=h[g][v],w=h[g+1][v],b=h[g+1][v+1];(g!==0||a>0)&&f.push(M,y,b),(g!==n-1||l<Math.PI)&&f.push(y,w,b)}this.setIndex(f),this.setAttribute("position",new Ft(m,3)),this.setAttribute("normal",new Ft(_,3)),this.setAttribute("uv",new Ft(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Pa=class s extends pe{constructor(t=1,e=.4,n=12,i=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),i=Math.floor(i);let l=[],c=[],h=[],u=[],d=new I,f=new I,m=new I;for(let _=0;_<=n;_++){let p=a+_/n*o;for(let g=0;g<=i;g++){let v=g/i*r;f.x=(t+e*Math.cos(p))*Math.cos(v),f.y=(t+e*Math.cos(p))*Math.sin(v),f.z=e*Math.sin(p),c.push(f.x,f.y,f.z),d.x=t*Math.cos(v),d.y=t*Math.sin(v),m.subVectors(f,d).normalize(),h.push(m.x,m.y,m.z),u.push(g/i),u.push(_/n)}}for(let _=1;_<=n;_++)for(let p=1;p<=i;p++){let g=(i+1)*_+p-1,v=(i+1)*(_-1)+p-1,M=(i+1)*(_-1)+p,y=(i+1)*_+p;l.push(g,v,y),l.push(v,M,y)}this.setIndex(l),this.setAttribute("position",new Ft(c,3)),this.setAttribute("normal",new Ft(h,3)),this.setAttribute("uv",new Ft(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var ws=class extends $n{constructor(t){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new Gt(0),this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.fog=t.fog,this}};function Ns(s){let t={};for(let e in s){t[e]={};for(let n in s[e]){let i=s[e][n];if(Zf(i))i.isRenderTargetTexture?(Bt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone();else if(Array.isArray(i))if(Zf(i[0])){let r=[];for(let a=0,o=i.length;a<o;a++)r[a]=i[a].clone();t[e][n]=r}else t[e][n]=i.slice();else t[e][n]=i}}return t}function cn(s){let t={};for(let e=0;e<s.length;e++){let n=Ns(s[e]);for(let i in n)t[i]=n[i]}return t}function Zf(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function v_(s){let t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function Ru(s){let t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:re.workingColorSpace}var Xp={clone:Ns,merge:cn},y_=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,M_=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,mi=class extends $n{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=y_,this.fragmentShader=M_,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ns(t.uniforms),this.uniformsGroups=v_(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let i in this.uniforms){let a=this.uniforms[i].value;a&&a.isTexture?e.uniforms[i]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[i]={type:"m4",value:a.toArray()}:e.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let i=t.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=e[i.value]||null;break;case"c":this.uniforms[n].value=new Gt().setHex(i.value);break;case"v2":this.uniforms[n].value=new at().fromArray(i.value);break;case"v3":this.uniforms[n].value=new I().fromArray(i.value);break;case"v4":this.uniforms[n].value=new he().fromArray(i.value);break;case"m3":this.uniforms[n].value=new Zt().fromArray(i.value);break;case"m4":this.uniforms[n].value=new Wt().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},xl=class extends mi{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Fe=class extends $n{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Gt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Gt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Xa,this.normalScale=new at(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new gn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Ia=class extends $n{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Gt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Gt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Xa,this.normalScale=new at(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new gn,this.combine=Nl,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},vl=class extends $n{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Tp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},yl=class extends $n{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function ir(s,t){return!s||s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function Yo(s){return s!==void 0&&s.inTangents!==void 0&&s.outTangents!==void 0}var Qi=class{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<i)){for(let o=n+2;;){if(i===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=i,i=e[++n],t<i)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(i=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=t*i;for(let a=0;a!==i;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Ml=class extends Qi{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Wh,endingEnd:Wh}}intervalChanged_(t,e,n){let i=this.parameterPositions,r=t-2,a=t+1,o=i[r],l=i[a];if(o===void 0)switch(this.getSettings_().endingStart){case Xh:r=t,o=2*e-n;break;case qh:r=i.length-2,o=e+i[r]-i[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Xh:a=t,l=2*n-e;break;case qh:a=1,l=n+i[1]-i[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,m=(n-e)/(i-e),_=m*m,p=_*m,g=-d*p+2*d*_-d*m,v=(1+d)*p+(-1.5-2*d)*_+(-.5+d)*m+1,M=(-1-f)*p+(1.5+f)*_+.5*m,y=f*p-f*_;for(let w=0;w!==o;++w)r[w]=g*a[h+w]+v*a[c+w]+M*a[l+w]+y*a[u+w];return r}},Sl=class extends Qi{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(i-e),u=1-h;for(let d=0;d!==o;++d)r[d]=a[c+d]*u+a[l+d]*h;return r}},bl=class extends Qi{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}},wl=class extends Qi{interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let m=(n-e)/(i-e),_=1-m;for(let p=0;p!==o;++p)r[p]=a[c+p]*_+a[l+p]*m;return r}let d=o*2,f=t-1;for(let m=0;m!==o;++m){let _=a[c+m],p=a[l+m],g=f*d+m*2,v=u[g],M=u[g+1],y=t*d+m*2,w=h[y],b=h[y+1],x=b_(n,e,v,w,i);r[m]=qp(x,_,M,b,p)}return r}};function qp(s,t,e,n,i){let r=1-s;return r*r*r*t+3*r*r*s*e+3*r*s*s*n+s*s*s*i}function S_(s,t,e,n,i){let r=1-s;return 3*r*r*(e-t)+6*r*s*(n-e)+3*s*s*(i-n)}function b_(s,t,e,n,i){let r=(s-t)/(i-t);for(let a=0;a<8;a++){let o=qp(r,t,e,n,i)-s;if(Math.abs(o)<1e-10)break;let l=S_(r,t,e,n,i);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Rn=class{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=ir(e,this.TimeBufferType),this.values=ir(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:ir(t.times,Array),values:ir(t.values,Array)};let i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i),Yo(t.settings)&&(n.settings={inTangents:ir(t.settings.inTangents,Array),outTangents:ir(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new bl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Sl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Ml(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new wl(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case ra:e=this.InterpolantFactoryMethodDiscrete;break;case ol:e=this.InterpolantFactoryMethodLinear;break;case Ko:e=this.InterpolantFactoryMethodSmooth;break;case Hh:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Bt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ra;case this.InterpolantFactoryMethodLinear:return ol;case this.InterpolantFactoryMethodSmooth:return Ko;case this.InterpolantFactoryMethodBezier:return Hh}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t;Yo(this.settings)&&(Jf(this.settings.inTangents,t),Jf(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t;Yo(this.settings)&&($f(this.settings.inTangents,t),$f(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,i=n.length,r=0,a=i-1;for(;r!==i&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==i){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(kt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,i=this.values,r=n.length;r===0&&(kt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){kt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){kt("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(i!==void 0&&cg(i))for(let o=0,l=i.length;o!==l;++o){let c=i[o];if(isNaN(c)){kt("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Ko,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(i)l=!0;else{let u=o*n,d=u-n,f=u+n;for(let m=0;m!==n;++m){let _=e[u+m];if(_!==e[d+m]||_!==e[f+m]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let u=o*n,d=a*n;for(let f=0;f!==n;++f)e[d+f]=e[u+f]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,Yo(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}};function Jf(s,t){for(let e=0,n=s.length;e!==n;e+=2)s[e]+=t}function $f(s,t){for(let e=0,n=s.length;e!==n;e+=2)s[e]*=t}Rn.prototype.ValueTypeName="";Rn.prototype.TimeBufferType=Float32Array;Rn.prototype.ValueBufferType=Float32Array;Rn.prototype.DefaultInterpolation=ol;var ji=class extends Rn{constructor(t,e,n){super(t,e,n)}};ji.prototype.ValueTypeName="bool";ji.prototype.ValueBufferType=Array;ji.prototype.DefaultInterpolation=ra;ji.prototype.InterpolantFactoryMethodLinear=void 0;ji.prototype.InterpolantFactoryMethodSmooth=void 0;var Tl=class extends Rn{constructor(t,e,n,i){super(t,e,n,i)}};Tl.prototype.ValueTypeName="color";var Al=class extends Rn{constructor(t,e,n,i){super(t,e,n,i)}};Al.prototype.ValueTypeName="number";var El=class extends Qi{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(i-e),c=t*o;for(let h=c+o;c!==h;c+=4)ve.slerpFlat(r,0,a,c-o,a,c,l);return r}},La=class extends Rn{constructor(t,e,n,i){super(t,e,n,i)}InterpolantFactoryMethodLinear(t){return new El(this.times,this.values,this.getValueSize(),t)}};La.prototype.ValueTypeName="quaternion";La.prototype.InterpolantFactoryMethodSmooth=void 0;var ts=class extends Rn{constructor(t,e,n){super(t,e,n)}};ts.prototype.ValueTypeName="string";ts.prototype.ValueBufferType=Array;ts.prototype.DefaultInterpolation=ra;ts.prototype.InterpolantFactoryMethodLinear=void 0;ts.prototype.InterpolantFactoryMethodSmooth=void 0;var Cl=class extends Rn{constructor(t,e,n,i){super(t,e,n,i)}};Cl.prototype.ValueTypeName="vector";var Rl=class{constructor(t,e,n){let i=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&i.onStart!==void 0&&i.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,i.onProgress!==void 0&&i.onProgress(h,a,o),a===o&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],m=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Yp=new Rl,Pl=class{constructor(t){this.manager=t!==void 0?t:Yp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,r){n.load(t,i,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Pl.DEFAULT_MATERIAL_NAME="__DEFAULT";var Sr=class extends Ke{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Gt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Ni=class extends Sr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ke.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Gt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Vh=new Wt,Kf=new I,Qf=new I,Da=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new at(512,512),this.mapType=_n,this.map=null,this.mapPass=null,this.matrix=new Wt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ji,this._frameExtents=new at(1,1),this._viewportCount=1,this._viewports=[new he(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Kf.setFromMatrixPosition(t.matrixWorld),e.position.copy(Kf),Qf.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Qf),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,i){Vh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Vh,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=i?i.z/r.x:1,o=i?i.w/r.y:1,l=i?i.x/r.x:0,c=i?i.y/r.y:0;t.coordinateSystem===cr||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(Vh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Zo=new I,Jo=new ve,ai=new I,Na=class extends Ke{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Wt,this.projectionMatrix=new Wt,this.projectionMatrixInverse=new Wt,this.coordinateSystem=Un,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Zo,Jo,ai),ai.x===1&&ai.y===1&&ai.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Zo,Jo,ai.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let i=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(Zo,Jo,ai),ai.x===1&&ai.y===1&&ai.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Zo,Jo,ai.set(1,1,1)).invert(),i}clone(){return new this.constructor().copy(this)}},Zi=new I,jf=new at,tp=new at,Ve=class extends Na{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=ur*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(ea*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ur*2*Math.atan(Math.tan(ea*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Zi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Zi.x,Zi.y).multiplyScalar(-t/Zi.z),Zi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Zi.x,Zi.y).multiplyScalar(-t/Zi.z)}getViewSize(t,e){return this.getViewBounds(t,jf,tp),e.subVectors(tp,jf)}setViewOffset(t,e,n,i,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(ea*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,r=-.5*i,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*i/l,e-=a.offsetY*n/c,i*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Qh=class extends Da{constructor(){super(new Ve(90,1,.5,500)),this.isPointLightShadow=!0}},Ts=class extends Sr{constructor(t,e,n=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Qh}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},Ua=class extends Na{constructor(t=-1,e=1,n=1,i=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-t,a=n+t,o=i+e,l=i-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},jh=class extends Da{constructor(){super(new Ua(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Kn=class extends Sr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ke.DEFAULT_UP),this.updateMatrix(),this.target=new Ke,this.shadow=new jh}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var sr=-90,rr=1,br=class extends Ke{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Ve(sr,rr,t,e);i.layers=this.layers,this.add(i);let r=new Ve(sr,rr,t,e);r.layers=this.layers,this.add(r);let a=new Ve(sr,rr,t,e);a.layers=this.layers,this.add(a);let o=new Ve(sr,rr,t,e);o.layers=this.layers,this.add(o);let l=new Ve(sr,rr,t,e);l.layers=this.layers,this.add(l);let c=new Ve(sr,rr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,i,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===Un)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===cr)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let _=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;t.isWebGLRenderer===!0?p=t.state.buffers.depth.getReversed():p=t.reversedDepthBuffer,t.setRenderTarget(n,0,i),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,i),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,i),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,i),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,i),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=_,t.setRenderTarget(n,5,i),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},Il=class extends Ve{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Pu="\\[\\]\\.:\\/",w_=new RegExp("["+Pu+"]","g"),Iu="[^"+Pu+"]",T_="[^"+Pu.replace("\\.","")+"]",A_=/((?:WC+[\/:])*)/.source.replace("WC",Iu),E_=/(WCOD+)?/.source.replace("WCOD",T_),C_=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Iu),R_=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Iu),P_=new RegExp("^"+A_+E_+C_+R_+"$"),I_=["material","materials","bones","map"],$o=["__proto__","constructor","prototype"],tu=class{constructor(t,e,n){let i=n||Se.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Se=class s{constructor(t,e,n){this.path=e,this.parsedPath=n||s.parseTrackName(e),this.node=s.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new s.Composite(t,e,n):new s(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(w_,"")}static parseTrackName(t){let e=P_.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);I_.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,i=e.propertyName,r=e.propertyIndex;if(t||(t=s.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Bt("PropertyBinding: No target node found for track: "+this.path+".");return}if($o.includes(n)||$o.includes(e.objectIndex)||$o.includes(i)||$o.includes(r)){kt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){kt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){kt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){kt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){kt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){kt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){kt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){kt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[i];if(a===void 0){let c=e.nodeName;kt("PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){kt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){kt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){kt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Se.Composite=tu;Se.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Se.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Se.prototype.GetterByBindingType=[Se.prototype._getValue_direct,Se.prototype._getValue_array,Se.prototype._getValue_arrayElement,Se.prototype._getValue_toArray];Se.prototype.SetterByBindingTypeAndVersioning=[[Se.prototype._setValue_direct,Se.prototype._setValue_direct_setNeedsUpdate,Se.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Se.prototype._setValue_array,Se.prototype._setValue_array_setNeedsUpdate,Se.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Se.prototype._setValue_arrayElement,Se.prototype._setValue_arrayElement_setNeedsUpdate,Se.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Se.prototype._setValue_fromArray,Se.prototype._setValue_fromArray_setNeedsUpdate,Se.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var qS=new Float32Array(1);var Ou=class Ou{constructor(t,e,n,i){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,i){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=i,this}};Ou.prototype.isMatrix2=!0;var eu=Ou;function Lu(s,t,e,n){let i=L_(n);switch(e){case vu:return s*t;case zl:return s*t/i.components*i.byteLength;case kl:return s*t/i.components*i.byteLength;case ss:return s*t*2/i.components*i.byteLength;case Vl:return s*t*2/i.components*i.byteLength;case yu:return s*t*3/i.components*i.byteLength;case On:return s*t*4/i.components*i.byteLength;case Gl:return s*t*4/i.components*i.byteLength;case za:case ka:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Va:case Ga:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Wl:case ql:return Math.max(s,16)*Math.max(t,8)/4;case Hl:case Xl:return Math.max(s,8)*Math.max(t,8)/2;case Yl:case Zl:case $l:case Kl:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Jl:case Ha:case Ql:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case jl:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case tc:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case ec:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case nc:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case ic:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case sc:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case rc:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case ac:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case oc:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case lc:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case cc:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case hc:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case uc:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case dc:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case fc:case pc:case mc:return Math.ceil(s/4)*Math.ceil(t/4)*16;case gc:case _c:return Math.ceil(s/4)*Math.ceil(t/4)*8;case Wa:case xc:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function L_(s){switch(s){case _n:case mu:return{byteLength:1,components:1};case wr:case gu:case jn:return{byteLength:2,components:1};case Ol:case Bl:return{byteLength:2,components:4};case Qn:case Fl:case xn:return{byteLength:4,components:1};case _u:case xu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Bt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function mm(){let s=null,t=!1,e=null,n=null;function i(r,a){n=s.requestAnimationFrame(i),e(r,a)}return{start:function(){t!==!0&&e!==null&&s!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function N_(s){let t=new WeakMap;function e(l,c){let h=l.array,u=l.usage,d=h.byteLength,f=s.createBuffer();s.bindBuffer(c,f),s.bufferData(c,h,u),l.onUploadCallback();let m;if(h instanceof Float32Array)m=s.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)m=s.HALF_FLOAT;else if(h instanceof Uint16Array)m=s.UNSIGNED_SHORT;else if(h instanceof Int16Array)m=s.SHORT;else if(h instanceof Uint32Array)m=s.UNSIGNED_INT;else if(h instanceof Int32Array)m=s.INT;else if(h instanceof Int8Array)m=s.BYTE;else if(h instanceof Uint8Array)m=s.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)m=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:m,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:d}}function n(l,c,h){let u=c.array,d=c.updateRanges;if(s.bindBuffer(h,l),d.length===0)s.bufferSubData(h,0,u);else{d.sort(i);let f=0;for(let m=1;m<d.length;m++){let _=d[f],p=d[m];p.start<=_.start+_.count+1?_.count=Math.max(_.count,p.start+p.count-_.start):(++f,d[f]=p)}d.length=f+1;for(let m=0,_=d.length;m<_;m++){let p=d[m];s.bufferSubData(h,p.start*u.BYTES_PER_ELEMENT,u,p.start,p.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(s.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let u=t.get(l);(!u||u.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var U_=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,F_=`#ifdef USE_ALPHAHASH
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
#endif`,O_=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,B_=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,z_=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,k_=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,V_=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,G_=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,H_=`#ifdef USE_BATCHING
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
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,W_=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,X_=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,q_=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Y_=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Z_=`#ifdef USE_IRIDESCENCE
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
#endif`,J_=`#ifdef USE_BUMPMAP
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
#endif`,$_=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,K_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Q_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,j_=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,tx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,ex=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,nx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,ix=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,sx=`#define PI 3.141592653589793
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
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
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
} // validated`,rx=`vec3 transformedNormal = objectNormal;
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
#endif`,ax=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ox=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,lx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,cx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,hx="gl_FragColor = linearToOutputTexel( gl_FragColor );",ux=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,dx=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,fx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,px=`#ifdef USE_ENVMAP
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
#endif`,mx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,gx=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,_x=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,xx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,vx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,yx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Mx=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Sx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,bx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,wx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Tx=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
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
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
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
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,Ax=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,Ex=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Cx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Rx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Px=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Ix=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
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
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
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
#endif`,Lx=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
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
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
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
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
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
		return 0.5 / max( gv + gl, EPSILON );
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
		float roughness = max( material.clearcoatRoughness, 0.045 );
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
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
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
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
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
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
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
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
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
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,Dx=`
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
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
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
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Nx=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Ux=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Fx=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,Ox=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Bx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,zx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,kx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Vx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Gx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Hx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Wx=`#if defined( USE_POINTS_UV )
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
#endif`,Xx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,qx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Yx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Zx=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Jx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,$x=`#ifdef USE_MORPHTARGETS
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
#endif`,Kx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Qx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#ifdef DOUBLE_SIDED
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
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,jx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,tv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ev=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,nv=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,iv=`#ifdef USE_NORMALMAP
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
#endif`,sv=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,rv=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,av=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,ov=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,lv=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,cv=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,hv=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,uv=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dv=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,fv=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,pv=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,mv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,gv=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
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
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,_v=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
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
#endif`,xv=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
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
#endif`,vv=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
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
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
}`,yv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Mv=`#ifdef USE_SKINNING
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
#endif`,Sv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,bv=`#ifdef USE_SKINNING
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
#endif`,wv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Tv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Av=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Ev=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Cv=`#ifdef USE_TRANSMISSION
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
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Rv=`#ifdef USE_TRANSMISSION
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
#endif`,Pv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,Iv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,Lv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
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
#endif`,Dv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Nv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Uv=`uniform sampler2D t2D;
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
}`,Fv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ov=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Bv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,zv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,kv=`#include <common>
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
}`,Vv=`#if DEPTH_PACKING == 3200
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
}`,Gv=`#define DISTANCE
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
}`,Hv=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,Wv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Xv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,qv=`uniform float scale;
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
}`,Yv=`uniform vec3 diffuse;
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
}`,Zv=`#include <common>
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
}`,Jv=`uniform vec3 diffuse;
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
}`,$v=`#define LAMBERT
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
}`,Kv=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,Qv=`#define MATCAP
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
}`,jv=`#define MATCAP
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
}`,ty=`#define NORMAL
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
}`,ey=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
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
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,ny=`#define PHONG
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
}`,iy=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,sy=`#define STANDARD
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
}`,ry=`#define STANDARD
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
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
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
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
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
}`,ay=`#define TOON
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
}`,oy=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
}`,ly=`uniform float size;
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
}`,cy=`uniform vec3 diffuse;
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
}`,hy=`#include <common>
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
}`,uy=`uniform vec3 color;
uniform float opacity;
#include <common>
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
	#include <premultiplied_alpha_fragment>
}`,dy=`uniform float rotation;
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
}`,fy=`uniform vec3 diffuse;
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
}`,jt={alphahash_fragment:U_,alphahash_pars_fragment:F_,alphamap_fragment:O_,alphamap_pars_fragment:B_,alphatest_fragment:z_,alphatest_pars_fragment:k_,aomap_fragment:V_,aomap_pars_fragment:G_,batching_pars_vertex:H_,batching_vertex:W_,begin_vertex:X_,beginnormal_vertex:q_,bsdfs:Y_,iridescence_fragment:Z_,bumpmap_pars_fragment:J_,clipping_planes_fragment:$_,clipping_planes_pars_fragment:K_,clipping_planes_pars_vertex:Q_,clipping_planes_vertex:j_,color_fragment:tx,color_pars_fragment:ex,color_pars_vertex:nx,color_vertex:ix,common:sx,defaultnormal_vertex:rx,displacementmap_pars_vertex:ax,displacementmap_vertex:ox,emissivemap_fragment:lx,emissivemap_pars_fragment:cx,colorspace_fragment:hx,colorspace_pars_fragment:ux,envmap_fragment:dx,envmap_common_pars_fragment:fx,envmap_pars_fragment:px,envmap_pars_vertex:mx,envmap_physical_pars_fragment:Ax,envmap_vertex:gx,fog_vertex:_x,fog_pars_vertex:xx,fog_fragment:vx,fog_pars_fragment:yx,gradientmap_pars_fragment:Mx,lightmap_pars_fragment:Sx,lights_lambert_fragment:bx,lights_lambert_pars_fragment:wx,lights_pars_begin:Tx,lights_toon_fragment:Ex,lights_toon_pars_fragment:Cx,lights_phong_fragment:Rx,lights_phong_pars_fragment:Px,lights_physical_fragment:Ix,lights_physical_pars_fragment:Lx,lights_fragment_begin:Dx,lights_fragment_maps:Nx,lights_fragment_end:Ux,lightprobes_pars_fragment:Fx,logdepthbuf_fragment:Ox,logdepthbuf_pars_fragment:Bx,logdepthbuf_pars_vertex:zx,logdepthbuf_vertex:kx,map_fragment:Vx,map_pars_fragment:Gx,map_particle_fragment:Hx,map_particle_pars_fragment:Wx,metalnessmap_fragment:Xx,metalnessmap_pars_fragment:qx,morphinstance_vertex:Yx,morphcolor_vertex:Zx,morphnormal_vertex:Jx,morphtarget_pars_vertex:$x,morphtarget_vertex:Kx,normal_fragment_begin:Qx,normal_fragment_maps:jx,normal_pars_fragment:tv,normal_pars_vertex:ev,normal_vertex:nv,normalmap_pars_fragment:iv,clearcoat_normal_fragment_begin:sv,clearcoat_normal_fragment_maps:rv,clearcoat_pars_fragment:av,iridescence_pars_fragment:ov,opaque_fragment:lv,packing:cv,premultiplied_alpha_fragment:hv,project_vertex:uv,dithering_fragment:dv,dithering_pars_fragment:fv,roughnessmap_fragment:pv,roughnessmap_pars_fragment:mv,shadowmap_pars_fragment:gv,shadowmap_pars_vertex:_v,shadowmap_vertex:xv,shadowmask_pars_fragment:vv,skinbase_vertex:yv,skinning_pars_vertex:Mv,skinning_vertex:Sv,skinnormal_vertex:bv,specularmap_fragment:wv,specularmap_pars_fragment:Tv,tonemapping_fragment:Av,tonemapping_pars_fragment:Ev,transmission_fragment:Cv,transmission_pars_fragment:Rv,uv_pars_fragment:Pv,uv_pars_vertex:Iv,uv_vertex:Lv,worldpos_vertex:Dv,background_vert:Nv,background_frag:Uv,backgroundCube_vert:Fv,backgroundCube_frag:Ov,cube_vert:Bv,cube_frag:zv,depth_vert:kv,depth_frag:Vv,distance_vert:Gv,distance_frag:Hv,equirect_vert:Wv,equirect_frag:Xv,linedashed_vert:qv,linedashed_frag:Yv,meshbasic_vert:Zv,meshbasic_frag:Jv,meshlambert_vert:$v,meshlambert_frag:Kv,meshmatcap_vert:Qv,meshmatcap_frag:jv,meshnormal_vert:ty,meshnormal_frag:ey,meshphong_vert:ny,meshphong_frag:iy,meshphysical_vert:sy,meshphysical_frag:ry,meshtoon_vert:ay,meshtoon_frag:oy,points_vert:ly,points_frag:cy,shadow_vert:hy,shadow_frag:uy,sprite_vert:dy,sprite_frag:fy},Ja=class extends An{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new ma(i),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Fn(5,5,5),r=new mi({name:"CubemapFromEquirect",uniforms:Ns(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:en,blending:Es});r.uniforms.tEquirect.value=e;let a=new ue(i,r),o=e.minFilter;return e.minFilter===Ps&&(e.minFilter=un),new br(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,i=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,i);t.setRenderTarget(r)}},Mc=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new br(1,10,null),this._boxMesh=new ue(new Fn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===Ui||t.mapping===is?(this._cubemapMaterial===null&&(this._cubemapMaterial=Jp(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Zp(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let i=this._boxMesh,r=this._cubeCamera;i.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,i),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Jp(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Zp(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Sc(s,t,e){return new Ja(s,{minFilter:Ps,generateMipmaps:t,type:jn,colorSpace:aa,depthBuffer:e})}function Er(s,t,e){return new mi({name:s,uniforms:t,vertexShader:jt.cube_vert,fragmentShader:e,side:en,blending:Es,depthTest:!1,depthWrite:!1})}function Zp(s){return Er(s+"EquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function Jp(s){return Er(s+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var py=256,$p=256,my=512,ku=class{constructor(t){this._cubeMapGenerator=new Mc(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let i=e*9-1,r=(i<0?Math.max(i+1,0):Math.pow(2,i))/64,a=Math.min(Math.max(qa(6/r),16),py),o=Math.min(2*a,$p),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=Sc(a,!1,!1),n.texture.minFilter=un);let u=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=gy());let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(h*h),d.level.value=Math.log2(u.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,i=t.mapping===Ui||t.mapping===is?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(qa(i),$p),my);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Sc(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function gy(){return Er("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var wt={common:{diffuse:{value:new Gt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Zt},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Zt}},envmap:{envMap:{value:null},envMapRotation:{value:new Zt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Zt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Zt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Zt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Zt},normalScale:{value:new at(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Zt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Zt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Zt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Zt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Gt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Gt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0},uvTransform:{value:new Zt}},sprite:{diffuse:{value:new Gt(16777215)},opacity:{value:1},center:{value:new at(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Zt},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0}}},yi={basic:{uniforms:cn([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.fog]),vertexShader:jt.meshbasic_vert,fragmentShader:jt.meshbasic_frag},lambert:{uniforms:cn([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,wt.lights,{emissive:{value:new Gt(0)},envMapIntensity:{value:1}}]),vertexShader:jt.meshlambert_vert,fragmentShader:jt.meshlambert_frag},phong:{uniforms:cn([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,wt.lights,{emissive:{value:new Gt(0)},specular:{value:new Gt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:jt.meshphong_vert,fragmentShader:jt.meshphong_frag},standard:{uniforms:cn([wt.common,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.roughnessmap,wt.metalnessmap,wt.fog,wt.lights,{emissive:{value:new Gt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:jt.meshphysical_vert,fragmentShader:jt.meshphysical_frag},toon:{uniforms:cn([wt.common,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.gradientmap,wt.fog,wt.lights,{emissive:{value:new Gt(0)}}]),vertexShader:jt.meshtoon_vert,fragmentShader:jt.meshtoon_frag},matcap:{uniforms:cn([wt.common,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,{matcap:{value:null}}]),vertexShader:jt.meshmatcap_vert,fragmentShader:jt.meshmatcap_frag},points:{uniforms:cn([wt.points,wt.fog]),vertexShader:jt.points_vert,fragmentShader:jt.points_frag},dashed:{uniforms:cn([wt.common,wt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:jt.linedashed_vert,fragmentShader:jt.linedashed_frag},depth:{uniforms:cn([wt.common,wt.displacementmap]),vertexShader:jt.depth_vert,fragmentShader:jt.depth_frag},normal:{uniforms:cn([wt.common,wt.bumpmap,wt.normalmap,wt.displacementmap,{opacity:{value:1}}]),vertexShader:jt.meshnormal_vert,fragmentShader:jt.meshnormal_frag},sprite:{uniforms:cn([wt.sprite,wt.fog]),vertexShader:jt.sprite_vert,fragmentShader:jt.sprite_frag},background:{uniforms:{uvTransform:{value:new Zt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:jt.background_vert,fragmentShader:jt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Zt}},vertexShader:jt.backgroundCube_vert,fragmentShader:jt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:jt.cube_vert,fragmentShader:jt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:jt.equirect_vert,fragmentShader:jt.equirect_frag},distance:{uniforms:cn([wt.common,wt.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:jt.distance_vert,fragmentShader:jt.distance_frag},shadow:{uniforms:cn([wt.lights,wt.fog,{color:{value:new Gt(0)},opacity:{value:1}}]),vertexShader:jt.shadow_vert,fragmentShader:jt.shadow_frag}};yi.physical={uniforms:cn([yi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Zt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Zt},clearcoatNormalScale:{value:new at(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Zt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Zt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Zt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Zt},sheen:{value:0},sheenColor:{value:new Gt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Zt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Zt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Zt},transmissionSamplerSize:{value:new at},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Zt},attenuationDistance:{value:0},attenuationColor:{value:new Gt(0)},specularColor:{value:new Gt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Zt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Zt},anisotropyVector:{value:new at},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Zt}}]),vertexShader:jt.meshphysical_vert,fragmentShader:jt.meshphysical_frag};var vc={r:0,b:0,g:0},_y=new Wt,gm=new Zt;gm.set(-1,0,0,0,1,0,0,0,1);function xy(s,t,e,n,i,r){let a=new Gt(0),o=i===!0?0:1,l,c,h=null,u=0,d=null,f=new WeakMap,m=null;function _(w){let b=w.isScene===!0?w.background:null;if(b&&b.isTexture){let x=b.mapping;(x===Ui||x===is||x===Oa||x===Ba)&&w.backgroundBlurriness>0&&b.isPMREMTexture===!1?b=p(w):b=t.get(b)}return b}function p(w){let b=w.background,x=f.get(w);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},f.set(w,x));let S=w.backgroundBlurriness;if(x.texture!==b||x.version!==b.pmremVersion||x.blurriness!==S){let E=b.image;if(!(E&&(b.isCubeTexture===!0?E.length===6&&E.includes(void 0)===!1:E.height>0)))return null;m===null&&(m=new ku(s)),x.renderTarget=m.fromTexture(b,S,x.renderTarget),x.texture!==b&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),b.addEventListener("dispose",x.onTextureDispose),x.texture=b),x.version=b.pmremVersion,x.blurriness=S}return x.renderTarget.texture}function g(w){let b=!1,x=_(w);x===null?M(a,o):x&&x.isColor&&(M(x,1),b=!0);let S=s.xr.getEnvironmentBlendMode();S==="additive"?e.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(s.autoClear||b)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function v(w,b){let x=_(b);x&&x.isCubeTexture?(c===void 0&&(c=new ue(new Fn(1,1,1),new mi({name:"BackgroundCubeMaterial",uniforms:Ns(yi.backgroundCube.uniforms),vertexShader:yi.backgroundCube.vertexShader,fragmentShader:yi.backgroundCube.fragmentShader,side:en,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(S,E,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(_y.makeRotationFromEuler(b.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(gm),c.material.toneMapped=re.getTransfer(x.colorSpace)!==fe,(h!==x||u!==x.version||d!==s.toneMapping)&&(c.material.needsUpdate=!0,h=x,u=x.version,d=s.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new ue(new pi(2,2),new mi({name:"BackgroundMaterial",uniforms:Ns(yi.background.uniforms),vertexShader:yi.background.vertexShader,fragmentShader:yi.background.fragmentShader,side:gi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=re.getTransfer(x.colorSpace)!==fe,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(h!==x||u!==x.version||d!==s.toneMapping)&&(l.material.needsUpdate=!0,h=x,u=x.version,d=s.toneMapping),l.layers.enableAll(),w.unshift(l,l.geometry,l.material,0,0,null))}function M(w,b){w.getRGB(vc,Ru(s)),e.buffers.color.setClear(vc.r,vc.g,vc.b,b,r)}function y(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,m!==null&&(m.dispose(),m=null)}return{getClearColor:function(){return a},setClearColor:function(w,b=1){a.set(w),o=b,M(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(w){o=w,M(a,o)},render:g,addToRenderList:v,dispose:y}}function vy(s,t){let e=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=d(null),r=i,a=!1;function o(L,U,D,P,B){let H=!1,z=u(L,P,D,U);r!==z&&(r=z,c(r.object)),H=f(L,P,D,B),H&&m(L,P,D,B),B!==null&&t.update(B,s.ELEMENT_ARRAY_BUFFER),(H||a)&&(a=!1,y(L,U,D,P),B!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(B).buffer))}function l(){return s.createVertexArray()}function c(L){return s.bindVertexArray(L)}function h(L){return s.deleteVertexArray(L)}function u(L,U,D,P){let B=P.wireframe===!0,H=n[U.id];H===void 0&&(H={},n[U.id]=H);let z=L.isInstancedMesh===!0?L.id:0,Z=H[z];Z===void 0&&(Z={},H[z]=Z);let W=Z[D.id];W===void 0&&(W={},Z[D.id]=W);let j=W[B];return j===void 0&&(j=d(l()),W[B]=j),j}function d(L){let U=[],D=[],P=[];for(let B=0;B<e;B++)U[B]=0,D[B]=0,P[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:D,attributeDivisors:P,object:L,attributes:{},index:null}}function f(L,U,D,P){let B=r.attributes,H=U.attributes,z=0,Z=D.getAttributes();for(let W in Z)if(Z[W].location>=0){let lt=B[W],At=H[W];if(At===void 0&&(W==="instanceMatrix"&&L.instanceMatrix&&(At=L.instanceMatrix),W==="instanceColor"&&L.instanceColor&&(At=L.instanceColor)),lt===void 0||lt.attribute!==At||At&&lt.data!==At.data)return!0;z++}return r.attributesNum!==z||r.index!==P}function m(L,U,D,P){let B={},H=U.attributes,z=0,Z=D.getAttributes();for(let W in Z)if(Z[W].location>=0){let lt=H[W];lt===void 0&&(W==="instanceMatrix"&&L.instanceMatrix&&(lt=L.instanceMatrix),W==="instanceColor"&&L.instanceColor&&(lt=L.instanceColor));let At={};At.attribute=lt,lt&&lt.data&&(At.data=lt.data),B[W]=At,z++}r.attributes=B,r.attributesNum=z,r.index=P}function _(){let L=r.newAttributes;for(let U=0,D=L.length;U<D;U++)L[U]=0}function p(L){g(L,0)}function g(L,U){let D=r.newAttributes,P=r.enabledAttributes,B=r.attributeDivisors;D[L]=1,P[L]===0&&(s.enableVertexAttribArray(L),P[L]=1),B[L]!==U&&(s.vertexAttribDivisor(L,U),B[L]=U)}function v(){let L=r.newAttributes,U=r.enabledAttributes;for(let D=0,P=U.length;D<P;D++)U[D]!==L[D]&&(s.disableVertexAttribArray(D),U[D]=0)}function M(L,U,D,P,B,H,z){z===!0?s.vertexAttribIPointer(L,U,D,B,H):s.vertexAttribPointer(L,U,D,P,B,H)}function y(L,U,D,P){_();let B=P.attributes,H=D.getAttributes(),z=U.defaultAttributeValues;for(let Z in H){let W=H[Z];if(W.location>=0){let j=B[Z];if(j===void 0&&(Z==="instanceMatrix"&&L.instanceMatrix&&(j=L.instanceMatrix),Z==="instanceColor"&&L.instanceColor&&(j=L.instanceColor)),j!==void 0){let lt=j.normalized,At=j.itemSize,Xt=t.get(j);if(Xt===void 0)continue;let Y=Xt.buffer,dt=Xt.type,bt=Xt.bytesPerElement,Nt=dt===s.INT||dt===s.UNSIGNED_INT||j.gpuType===Fl;if(j.isInterleavedBufferAttribute){let ft=j.data,tt=ft.isInterleavedBuffer===!0?ft.stride:ft.itemSize,Ct=j.offset;if(ft.isInstancedInterleavedBuffer||ft.isInstancedBufferAttribute){for(let ct=0;ct<W.locationSize;ct++)g(W.location+ct,ft.meshPerAttribute);L.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=ft.meshPerAttribute*ft.count)}else for(let ct=0;ct<W.locationSize;ct++)p(W.location+ct);s.bindBuffer(s.ARRAY_BUFFER,Y);for(let ct=0;ct<W.locationSize;ct++)M(W.location+ct,At/W.locationSize,dt,lt,tt*bt,(Ct+At/W.locationSize*ct)*bt,Nt)}else{if(j.isInstancedBufferAttribute){for(let ft=0;ft<W.locationSize;ft++)g(W.location+ft,j.meshPerAttribute);L.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let ft=0;ft<W.locationSize;ft++)p(W.location+ft);s.bindBuffer(s.ARRAY_BUFFER,Y);for(let ft=0;ft<W.locationSize;ft++)M(W.location+ft,At/W.locationSize,dt,lt,At*bt,At/W.locationSize*ft*bt,Nt)}}else if(z!==void 0){let lt=z[Z];if(lt!==void 0)switch(lt.length){case 2:s.vertexAttrib2fv(W.location,lt);break;case 3:s.vertexAttrib3fv(W.location,lt);break;case 4:s.vertexAttrib4fv(W.location,lt);break;default:s.vertexAttrib1fv(W.location,lt)}}}}v()}function w(){E();for(let L in n){let U=n[L];for(let D in U){let P=U[D];for(let B in P){let H=P[B];for(let z in H)h(H[z].object),delete H[z];delete P[B]}}delete n[L]}}function b(L){if(n[L.id]===void 0)return;let U=n[L.id];for(let D in U){let P=U[D];for(let B in P){let H=P[B];for(let z in H)h(H[z].object),delete H[z];delete P[B]}}delete n[L.id]}function x(L){for(let U in n){let D=n[U];for(let P in D){let B=D[P];if(B[L.id]===void 0)continue;let H=B[L.id];for(let z in H)h(H[z].object),delete H[z];delete B[L.id]}}}function S(L){for(let U in n){let D=n[U],P=L.isInstancedMesh===!0?L.id:0,B=D[P];if(B!==void 0){for(let H in B){let z=B[H];for(let Z in z)h(z[Z].object),delete z[Z];delete B[H]}delete D[P],Object.keys(D).length===0&&delete n[U]}}}function E(){C(),a=!0,r!==i&&(r=i,c(r.object))}function C(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:E,resetDefaultState:C,dispose:w,releaseStatesOfGeometry:b,releaseStatesOfObject:S,releaseStatesOfProgram:x,initAttributes:_,enableAttribute:p,disableUnusedAttributes:v}}function yy(s,t,e){let n;function i(l){n=l}function r(l,c){s.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,h){h!==0&&(s.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let d=0;for(let f=0;f<h;f++)d+=c[f];e.update(d,n,1)}this.setMode=i,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function My(s,t,e,n){let i;function r(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){let x=t.get("EXT_texture_filter_anisotropic");i=s.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(x){return!(x!==On&&n.convert(x)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){let S=x===jn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(x!==_n&&x!==xn&&!S&&n.convert(x)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(Bt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&Bt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&Bt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),m=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=s.getParameter(s.MAX_TEXTURE_SIZE),p=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),g=s.getParameter(s.MAX_VERTEX_ATTRIBS),v=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),M=s.getParameter(s.MAX_VARYING_VECTORS),y=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),w=s.getParameter(s.MAX_SAMPLES),b=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:m,maxTextureSize:_,maxCubemapSize:p,maxAttributes:g,maxVertexUniforms:v,maxVaryings:M,maxFragmentUniforms:y,maxSamples:w,samples:b}}function Sy(s){let t=this,e=null,n=0,i=!1,r=!1,a=new qn,o=new Zt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||i;return i=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){let m=u.clippingPlanes,_=u.clipIntersection,p=u.clipShadows,g=s.get(u);if(!i||m===null||m.length===0||r&&!p)r?h(null):c();else{let v=r?0:n,M=v*4,y=g.clippingState||null;l.value=y,y=h(m,d,M,f);for(let w=0;w!==M;++w)y[w]=e[w];g.clippingState=y,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,f,m){let _=u!==null?u.length:0,p=null;if(_!==0){if(p=l.value,m!==!0||p===null){let g=f+_*4,v=d.matrixWorldInverse;o.getNormalMatrix(v),(p===null||p.length<g)&&(p=new Float32Array(g));for(let M=0,y=f;M!==_;++M,y+=4)a.copy(u[M]).applyMatrix4(v,o),a.normal.toArray(p,y),p[y+3]=a.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,p}}var Kp=256,by=3,wy=20,_m=256,xm=16,Ty=3,Ay=new I,Ey=new Gt,Ar=class s{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Mc(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,i=100,r={}){let{size:a=256,position:o=Ay}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,d=l.autoClearColor,f=l.autoClearDepth,m=l.autoClearStencil,_=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(t.background=l.getClearColor(Ey));let p=new br(n,i,h);return p.position.copy(o),p.update(l,t),l.autoClear=u,l.autoClearColor=d,l.autoClearDepth=f,l.autoClearStencil=m,t.background=_,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Kp,qa(t))}_fromTexture(t,e){t.mapping===Ui||t.mapping===is?this._setSize(t.image.length===0?Kp:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Sc(t,!1,!1),n=Math.log2(t)-by;for(let i=0;i<=n;i++)e.texture.mipmaps.push({width:t>>i,height:t>>i});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Sc(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Cy(),this._integrationMaterial=Ry());let e=this._cubeSize,n=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/xm);for(let a=0;a<=n;a++){let o=s.lodToRoughness(a,n);if(a>n-Ty)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(_m*Math.pow(o,4)))+.5:0;i.roughness.value=o,i.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Py());let n=this._blurMaterial,i=n.uniforms,r=this._sourceTarget;i.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,i.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),i.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function Cy(){return Er("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${_m}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Ry(){return Er("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:xm}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Py(){return Er("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${wy}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function Iy(s){let t=new WeakMap,e=new WeakMap,n=null;function i(d,f=!1){return d==null?null:f?a(d):r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===Oa||f===Ba)if(t.has(d)){let m=t.get(d).texture;return o(m,d.mapping)}else{let m=d.image;if(m&&m.height>0){let _=new Ja(m.height);return _.fromEquirectangularTexture(s,d),t.set(d,_),d.addEventListener("dispose",c),o(_.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,m=f===Oa||f===Ba,_=f===Ui||f===is;if(m||_){let p=e.get(d),g=p!==void 0?p.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==g)return n===null&&(n=new Ar(s)),p=m?n.fromEquirectangular(d,p):n.fromCubemap(d,p),p.texture.pmremVersion=d.pmremVersion,e.set(d,p),p.texture;if(p!==void 0)return p.texture;{let v=d.image;return m&&v&&v.height>0||_&&v&&l(v)?(n===null&&(n=new Ar(s)),p=m?n.fromEquirectangular(d):n.fromCubemap(d),p.texture.pmremVersion=d.pmremVersion,e.set(d,p),d.addEventListener("dispose",h),p.texture):null}}}return d}function o(d,f){return f===Oa?d.mapping=Ui:f===Ba&&(d.mapping=is),d}function l(d){let f=0,m=6;for(let _=0;_<m;_++)d[_]!==void 0&&f++;return f===m}function c(d){let f=d.target;f.removeEventListener("dispose",c);let m=t.get(f);m!==void 0&&(t.delete(f),m.dispose())}function h(d){let f=d.target;f.removeEventListener("dispose",h);let m=e.get(f);m!==void 0&&(e.delete(f),m.dispose())}function u(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:u}}function Ly(s){let t={};function e(n){if(t[n]!==void 0)return t[n];let i=s.getExtension(n);return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let i=e(n);return i===null&&li("WebGLRenderer: "+n+" extension not supported."),i}}}function Dy(s,t,e,n){let i={},r=new WeakMap,a=new FinalizationRegistry(m=>delete i[m]);function o(m){l(m.target)}function l(m){m.index!==null&&t.remove(m.index);for(let p in m.attributes)t.remove(m.attributes[p]);m.removeEventListener("dispose",o),delete i[m.id],a.unregister(m);let _=r.get(m);_&&(t.remove(_),r.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,e.memory.geometries--}function c(m,_){return i[_.id]!==void 0||(_.addEventListener("dispose",o),i[_.id]=new WeakRef(_),a.register(_,_.id,_),e.memory.geometries++),_}function h(m){let _=m.attributes;for(let p in _)t.update(_[p],s.ARRAY_BUFFER)}function u(m){let _=m.index,p=m.attributes.position,g=0;if(p===void 0)return;let v=_!==null?_.count:p.count-1,M=p.count>=65535?da:Ii,y=new M(Math.ceil(v/3)*6,1),w=y.array;if(_!==null){let x=_.array;g=_.version;for(let S=0,E=0;S<v;S+=3){let C=x[S+0],L=x[S+1],U=x[S+2];w[E++]=C,w[E++]=L,w[E++]=L,w[E++]=U,w[E++]=U,w[E++]=C}}else{g=p.version;for(let x=0,S=0;x<v;x+=3){let E=x+0,C=x+1,L=x+2;w[S++]=E,w[S++]=C,w[S++]=C,w[S++]=L,w[S++]=L,w[S++]=E}}y.version=g;let b=r.get(m);b&&t.remove(b),r.set(m,y)}function d(m){let _=r.get(m);if(_){let p=m.index;p!==null&&_.version<p.version&&u(m)}else u(m);return r.get(m)}function f(){for(let m in i){let _=i[m].deref();_!==void 0&&l(_)}}return{get:c,update:h,getWireframeAttribute:d,dispose:f}}function Ny(s,t,e){let n;function i(u){n=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,d){s.drawElements(n,d,r,u*a),e.update(d,n,1)}function c(u,d,f){f!==0&&(s.drawElementsInstanced(n,d,r,u*a,f),e.update(d,n,f))}function h(u,d,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,u,0,f);let _=0;for(let p=0;p<f;p++)_+=d[p];e.update(_,n,1)}this.setMode=i,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function Uy(s){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case s.TRIANGLES:e.triangles+=o*(r/3);break;case s.LINES:e.lines+=o*(r/2);break;case s.LINE_STRIP:e.lines+=o*(r-1);break;case s.LINE_LOOP:e.lines+=o*r;break;case s.POINTS:e.points+=o*r;break;default:kt("WebGLInfo: Unknown draw mode:",a);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function Fy(s,t,e){let n=new WeakMap,i=new he;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(o);if(d===void 0||d.count!==u){let E=function(){x.dispose(),n.delete(o),o.removeEventListener("dispose",E)};d!==void 0&&d.texture.dispose();let f=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],M=0;f===!0&&(M=1),m===!0&&(M=2),_===!0&&(M=3);let y=o.attributes.position.count*M,w=1;y>t.maxTextureSize&&(w=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let b=new Float32Array(y*w*4*u),x=new ca(b,y,w,u);x.type=xn,x.needsUpdate=!0;let S=M*4;for(let C=0;C<u;C++){let L=p[C],U=g[C],D=v[C],P=y*w*4*C;for(let B=0;B<L.count;B++){let H=B*S;f===!0&&(i.fromBufferAttribute(L,B),b[P+H+0]=i.x,b[P+H+1]=i.y,b[P+H+2]=i.z,b[P+H+3]=0),m===!0&&(i.fromBufferAttribute(U,B),b[P+H+4]=i.x,b[P+H+5]=i.y,b[P+H+6]=i.z,b[P+H+7]=0),_===!0&&(i.fromBufferAttribute(D,B),b[P+H+8]=i.x,b[P+H+9]=i.y,b[P+H+10]=i.z,b[P+H+11]=D.itemSize===4?i.w:1)}}d={count:u,texture:x,size:new at(y,w)},n.set(o,d),o.addEventListener("dispose",E)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",a.morphTexture,e);else{let f=0;for(let _=0;_<c.length;_++)f+=c[_];let m=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(s,"morphTargetBaseInfluence",m),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",d.size)}return{update:r}}function Oy(s,t,e,n,i){let r=new WeakMap;function a(c){let h=i.render.frame,u=c.geometry,d=t.get(c,u);if(r.get(d)!==h&&(t.update(d),r.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,s.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return d}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var By={[ou]:"LINEAR_TONE_MAPPING",[lu]:"REINHARD_TONE_MAPPING",[cu]:"CINEON_TONE_MAPPING",[hu]:"ACES_FILMIC_TONE_MAPPING",[du]:"AGX_TONE_MAPPING",[Fa]:"NEUTRAL_TONE_MAPPING",[uu]:"CUSTOM_TONE_MAPPING"};function zy(s,t,e,n,i,r){let a=new An(t,e,{type:s,depthBuffer:i,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new pe;h.setAttribute("position",new Ft([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Ft([0,2,0,0,2,0],2));let u=new xl({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),d=new ue(h,u),f=new Ua(-1,1,1,-1,0,1),m=null,_=null,p=!1,g,v=null,M=[],y=!1,w=performance.now();this.setSize=function(b,x){a.setSize(b,x),o!==null&&o.setSize(b,x),l!==null&&l.setSize(b,x);for(let S=0;S<M.length;S++){let E=M[S];E.setSize&&E.setSize(b,x)}},this.setEffects=function(b){M=b,y=M.length>0&&M[0].isRenderPass===!0;let x=a.width,S=a.height;M.length>0&&o===null&&(o=new An(x,S,{type:jn,depthBuffer:!1,stencilBuffer:!1}),l=new An(x,S,{type:jn,depthBuffer:!1,stencilBuffer:!1}));let E=i===!0&&M.some(C=>C.needsDepthTexture===!0);E!==(a.depthTexture!==null)&&(E===!0&&c===null&&(c=new Di(x,S),r===!0&&(c.format=xi,c.type=Is)),a.dispose(),a.depthTexture=E?c:null,a.resolveDepthBuffer=E,a.storeMultisampledDepthBuffer=E);for(let C=0;C<M.length;C++){let L=M[C];L.setSize&&L.setSize(x,S),E&&L.needsDepthTexture===!0&&L.setDepthTexture&&L.setDepthTexture(c)}},this.begin=function(b,x){if(p||b.toneMapping===_i&&M.length===0)return!1;if(v=x,x!==null){let S=x.width,E=x.height;(a.width!==S||a.height!==E)&&this.setSize(S,E)}return y===!1&&b.setRenderTarget(a),g=b.toneMapping,b.toneMapping=_i,!0},this.hasRenderPass=function(){return y},this.end=function(b){b.toneMapping=g,p=!0;let x=performance.now(),S=(x-w)/1e3;w=x;let E=a,C=o;for(let L=0;L<M.length;L++){let U=M[L];U.enabled!==!1&&(U.render(b,C,E,S),U.needsSwap!==!1&&(E=C,C=C===o?l:o))}if(m!==b.outputColorSpace||_!==b.toneMapping){m=b.outputColorSpace,_=b.toneMapping,u.defines={},re.getTransfer(m)===fe&&(u.defines.SRGB_TRANSFER="");let L=By[_];L&&(u.defines[L]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=E.texture,b.setRenderTarget(v),b.render(d,f),v=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}var vm=new dn,ym=new Di(1,1),Mm=new ga(1),Sm=new ca,bm=new hl,wm=new ma,Qp=[],jp=[],tm=new Float32Array(16),em=new Float32Array(9),nm=new Float32Array(4);function Cr(s,t,e){let n=s[0];if(n<=0||n>0)return s;let i=t*e,r=Qp[i];if(r===void 0&&(r=new Float32Array(i),Qp[i]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,s[a].toArray(r,o)}return r}function Ye(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function Ze(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function bc(s,t){let e=jp[t];e===void 0&&(e=new Int32Array(t),jp[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function ky(s,t){let e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function Vy(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ye(e,t))return;s.uniform2fv(this.addr,t),Ze(e,t)}}function Gy(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ye(e,t))return;s.uniform3fv(this.addr,t),Ze(e,t)}}function Hy(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ye(e,t))return;s.uniform4fv(this.addr,t),Ze(e,t)}}function Wy(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ye(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),Ze(e,t)}else{if(Ye(e,n))return;nm.set(n),s.uniformMatrix2fv(this.addr,!1,nm),Ze(e,n)}}function Xy(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ye(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),Ze(e,t)}else{if(Ye(e,n))return;em.set(n),s.uniformMatrix3fv(this.addr,!1,em),Ze(e,n)}}function qy(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ye(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),Ze(e,t)}else{if(Ye(e,n))return;tm.set(n),s.uniformMatrix4fv(this.addr,!1,tm),Ze(e,n)}}function Yy(s,t){let e=this.cache;t=Number(t),e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function Zy(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ye(e,t))return;s.uniform2iv(this.addr,t),Ze(e,t)}}function Jy(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ye(e,t))return;s.uniform3iv(this.addr,t),Ze(e,t)}}function $y(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ye(e,t))return;s.uniform4iv(this.addr,t),Ze(e,t)}}function Ky(s,t){let e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function Qy(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ye(e,t))return;s.uniform2uiv(this.addr,t),Ze(e,t)}}function jy(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ye(e,t))return;s.uniform3uiv(this.addr,t),Ze(e,t)}}function tM(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ye(e,t))return;s.uniform4uiv(this.addr,t),Ze(e,t)}}function wc(s){return s.version===0&&(s.compareFunction=bu,s.needsUpdate=!0),s}function eM(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?r=wc(ym):r=vm,e.setTexture2D(t||r,i)}function nM(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||bm,i)}function iM(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_CUBE_SHADOW?r=wc(Mm):r=wm,e.setTextureCube(t||r,i)}function sM(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||Sm,i)}function rM(s){switch(s){case 5126:return ky;case 35664:return Vy;case 35665:return Gy;case 35666:return Hy;case 35674:return Wy;case 35675:return Xy;case 35676:return qy;case 5124:case 35670:return Yy;case 35667:case 35671:return Zy;case 35668:case 35672:return Jy;case 35669:case 35673:return $y;case 5125:return Ky;case 36294:return Qy;case 36295:return jy;case 36296:return tM;case 35678:case 36198:case 36298:case 36306:case 35682:return eM;case 35679:case 36299:case 36307:return nM;case 35680:case 36300:case 36308:case 36293:return iM;case 36289:case 36303:case 36311:case 36292:return sM}}function aM(s,t){s.uniform1fv(this.addr,t)}function oM(s,t){let e=Cr(t,this.size,2);s.uniform2fv(this.addr,e)}function lM(s,t){let e=Cr(t,this.size,3);s.uniform3fv(this.addr,e)}function cM(s,t){let e=Cr(t,this.size,4);s.uniform4fv(this.addr,e)}function hM(s,t){let e=Cr(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function uM(s,t){let e=Cr(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function dM(s,t){let e=Cr(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function fM(s,t){s.uniform1iv(this.addr,t)}function pM(s,t){s.uniform2iv(this.addr,t)}function mM(s,t){s.uniform3iv(this.addr,t)}function gM(s,t){s.uniform4iv(this.addr,t)}function _M(s,t){s.uniform1uiv(this.addr,t)}function xM(s,t){s.uniform2uiv(this.addr,t)}function vM(s,t){s.uniform3uiv(this.addr,t)}function yM(s,t){s.uniform4uiv(this.addr,t)}function MM(s,t,e){let n=this.cache,i=t.length,r=bc(e,i);Ye(n,r)||(s.uniform1iv(this.addr,r),Ze(n,r));let a;this.type===s.SAMPLER_2D_SHADOW?a=wc(ym):a=vm;for(let o=0;o!==i;++o)e.setTexture2D(t[o]||a,r[o])}function SM(s,t,e){let n=this.cache,i=t.length,r=bc(e,i);Ye(n,r)||(s.uniform1iv(this.addr,r),Ze(n,r));for(let a=0;a!==i;++a)e.setTexture3D(t[a]||bm,r[a])}function bM(s,t,e){let n=this.cache,i=t.length,r=bc(e,i);Ye(n,r)||(s.uniform1iv(this.addr,r),Ze(n,r));let a;this.type===s.SAMPLER_CUBE_SHADOW?a=wc(Mm):a=wm;for(let o=0;o!==i;++o)e.setTextureCube(t[o]||a,r[o])}function wM(s,t,e){let n=this.cache,i=t.length,r=bc(e,i);Ye(n,r)||(s.uniform1iv(this.addr,r),Ze(n,r));for(let a=0;a!==i;++a)e.setTexture2DArray(t[a]||Sm,r[a])}function TM(s){switch(s){case 5126:return aM;case 35664:return oM;case 35665:return lM;case 35666:return cM;case 35674:return hM;case 35675:return uM;case 35676:return dM;case 5124:case 35670:return fM;case 35667:case 35671:return pM;case 35668:case 35672:return mM;case 35669:case 35673:return gM;case 5125:return _M;case 36294:return xM;case 36295:return vM;case 36296:return yM;case 35678:case 36198:case 36298:case 36306:case 35682:return MM;case 35679:case 36299:case 36307:return SM;case 35680:case 36300:case 36308:case 36293:return bM;case 36289:case 36303:case 36311:case 36292:return wM}}var Vu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=rM(e.type)}},Gu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=TM(e.type)}},Hu=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let i=this.seq;for(let r=0,a=i.length;r!==a;++r){let o=i[r];o.setValue(t,e[o.id],n)}}},Bu=/(\w+)(\])?(\[|\.)?/g;function im(s,t){s.seq.push(t),s.map[t.id]=t}function AM(s,t,e){let n=s.name,i=n.length;for(Bu.lastIndex=0;;){let r=Bu.exec(n),a=Bu.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===i){im(e,c===void 0?new Vu(o,s,t):new Gu(o,s,t));break}else{let u=e.map[o];u===void 0&&(u=new Hu(o),im(e,u)),e=u}}}var Tr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);AM(o,l,this)}let i=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?i.push(a):r.push(a);i.length>0&&(this.seq=i.concat(r))}setValue(t,e,n,i){let r=this.map[e];r!==void 0&&r.setValue(t,n,i)}setOptional(t,e,n){let i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,i)}}static seqWithValue(t,e){let n=[];for(let i=0,r=t.length;i!==r;++i){let a=t[i];a.id in e&&n.push(a)}return n}};function sm(s,t,e){let n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}var EM=37297,CM=0;function RM(s,t){let e=s.split(`
`),n=[],i=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=i;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var rm=new Zt;function PM(s){re._getMatrix(rm,re.workingColorSpace,s);let t=`mat3( ${rm.elements.map(e=>e.toFixed(4))} )`;switch(re.getTransfer(s)){case oa:return[t,"LinearTransferOETF"];case fe:return[t,"sRGBTransferOETF"];default:return Bt("WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function am(s,t,e){let n=s.getShaderParameter(t,s.COMPILE_STATUS),r=(s.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+RM(s.getShaderSource(t),o)}else return r}function IM(s,t){let e=PM(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var LM={[ou]:"Linear",[lu]:"Reinhard",[cu]:"Cineon",[hu]:"ACESFilmic",[du]:"AgX",[Fa]:"Neutral",[uu]:"Custom"};function DM(s,t){let e=LM[t];return e===void 0?(Bt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var yc=new I;function NM(){re.getLuminanceCoefficients(yc);let s=yc.x.toFixed(4),t=yc.y.toFixed(4),e=yc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function UM(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Za).join(`
`)}function FM(s){let t=[];for(let e in s){let n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function OM(s,t){let e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(t,i),a=r.name,o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:s.getAttribLocation(t,a),locationSize:o}}return e}function Za(s){return s!==""}function om(s,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function lm(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var BM=/^[ \t]*#include +<([\w\d./]+)>/gm;function Wu(s){return s.replace(BM,zM)}function zM(s,t){let e=jt[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Wu(e)}var kM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function cm(s){return s.replace(kM,VM)}function VM(s,t,e,n){let i="";for(let r=parseInt(t);r<parseInt(e);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function hm(s){let t=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?t+=`
#define HIGH_PRECISION`:s.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var GM={[As]:"SHADOWMAP_TYPE_PCF",[es]:"SHADOWMAP_TYPE_VSM"};function HM(s){return GM[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var WM={[is]:"ENVMAP_MODE_REFRACTION"};function XM(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":WM[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}var qM={[Nl]:"ENVMAP_BLENDING_MULTIPLY",[Mp]:"ENVMAP_BLENDING_MIX",[Sp]:"ENVMAP_BLENDING_ADD"};function YM(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":qM[s.combine]||"ENVMAP_BLENDING_NONE"}function ZM(s,t,e,n){let i=s.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=HM(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=XM(e),u=YM(e),d=UM(e),f=FM(r),m=i.createProgram(),_,p,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(_=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Za).join(`
`),_.length>0&&(_+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Za).join(`
`),p.length>0&&(p+=`
`)):(_=[hm(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Za).join(`
`),p=[hm(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==_i?"#define TONE_MAPPING":"",e.toneMapping!==_i?jt.tonemapping_pars_fragment:"",e.toneMapping!==_i?DM("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",jt.colorspace_pars_fragment,IM("linearToOutputTexel",e.outputColorSpace),NM(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Za).join(`
`)),a=Wu(a),a=om(a,e),a=lm(a,e),o=Wu(o),o=om(o,e),o=lm(o,e),a=cm(a),o=cm(o),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,_=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,p=["#define varying in",e.glslVersion===wu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===wu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let v=g+_+a,M=g+p+o,y=sm(i,i.VERTEX_SHADER,v),w=sm(i,i.FRAGMENT_SHADER,M);i.attachShader(m,y),i.attachShader(m,w),e.index0AttributeName!==void 0?i.bindAttribLocation(m,0,e.index0AttributeName):e.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,"position"),i.linkProgram(m);function b(C){if(s.debug.checkShaderErrors){let L=i.getProgramInfoLog(m)||"",U=i.getShaderInfoLog(y)||"",D=i.getShaderInfoLog(w)||"",P=L.trim(),B=U.trim(),H=D.trim(),z=!0,Z=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1)if(z=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,m,y,w);else{let W=am(i,y,"vertex"),j=am(i,w,"fragment");kt("WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+P+`
`+W+`
`+j)}else P!==""?Bt("WebGLProgram: Program Info Log:",P):(B===""||H==="")&&(Z=!1);Z&&(C.diagnostics={runnable:z,programLog:P,vertexShader:{log:B,prefix:_},fragmentShader:{log:H,prefix:p}})}i.deleteShader(y),i.deleteShader(w),x=new Tr(i,m),S=OM(i,m)}let x;this.getUniforms=function(){return x===void 0&&b(this),x};let S;this.getAttributes=function(){return S===void 0&&b(this),S};let E=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=i.getProgramParameter(m,EM)),E},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=CM++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=y,this.fragmentShader=w,this}var JM=0,Xu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let i=this._getShaderCacheForMaterial(t);return i.has(e)===!1&&(i.add(e),e.usedTimes++),i.has(n)===!1&&(i.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new qu(t),e.set(t,n)),n}},qu=class{constructor(t){this.id=JM++,this.code=t,this.usedTimes=0}};function $M(s){return s===ss||s===Ha||s===Wa}function KM(s,t,e,n,i,r){let a=new ha,o=new Xu,l=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(x){return l.add(x),x===0?"uv":`uv${x}`}function m(x,S,E,C,L,U){let D=C.fog,P=L.geometry,B=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?C.environment:null,H=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,z=t.get(x.envMap||B,H),Z=d[x.type],W=n.precision;x.precision!==null&&(W=n.getMaxPrecision(x.precision),W!==x.precision&&Bt("WebGLProgram.getParameters:",x.precision,"not supported, using",W,"instead."));let j=P.morphAttributes.position||P.morphAttributes.normal||P.morphAttributes.color,lt=j!==void 0?j.length:0,At=0;P.morphAttributes.position!==void 0&&(At=1),P.morphAttributes.normal!==void 0&&(At=2),P.morphAttributes.color!==void 0&&(At=3);let Xt,Y,dt,bt;if(Z){let St=yi[Z];Xt=St.vertexShader,Y=St.fragmentShader}else{Xt=x.vertexShader,Y=x.fragmentShader;let St=o.getVertexShaderStage(x),Kt=o.getFragmentShaderStage(x);o.update(x,St,Kt),dt=St.id,bt=Kt.id}let Nt=s.getRenderTarget(),ft=s.state.buffers.depth.getReversed(),tt=L.isInstancedMesh===!0,Ct=L.isBatchedMesh===!0,ct=!!x.map,Et=!!x.matcap,qt=!!z,K=qt&&z.isPMREMTexture===!0,et=!!x.aoMap,rt=!!x.lightMap,pt=!!x.bumpMap&&x.wireframe===!1,vt=!!x.normalMap,Jt=!!x.displacementMap,Ut=!!x.emissiveMap,te=!!x.metalnessMap,ie=!!x.roughnessMap,ce=x.anisotropy>0,O=x.clearcoat>0,Oe=x.diffuseRoughness>0,ee=x.dispersion>0,ge=x.retroreflectivity>0,ht=x.iridescence>0,De=x.sheen>0,zt=x.transmission>0,Yt=ce&&!!x.anisotropyMap,R=O&&!!x.clearcoatMap,T=O&&!!x.clearcoatNormalMap,k=O&&!!x.clearcoatRoughnessMap,nt=Oe&&!!x.diffuseRoughnessMap,Q=ht&&!!x.iridescenceMap,ut=ht&&!!x.iridescenceThicknessMap,gt=De&&!!x.sheenColorMap,J=De&&!!x.sheenRoughnessMap,$=!!x.specularMap,mt=!!x.specularColorMap,Rt=!!x.specularIntensityMap,N=zt&&!!x.transmissionMap,q=zt&&!!x.thicknessMap,it=!!x.gradientMap,ot=!!x.alphaMap,yt=x.alphaTest>0,Mt=!!x.alphaHash,Vt=!!x.extensions,st=_i;x.toneMapped&&(Nt===null||Nt.isXRRenderTarget===!0)&&(st=s.toneMapping);let $t=K?z.isCompressedCubeTexture?z.image[0].mipmaps:z.mipmaps:null,Dt={shaderID:Z,shaderType:x.type,shaderName:x.name,vertexShader:Xt,fragmentShader:Y,defines:x.defines,customVertexShaderID:dt,customFragmentShaderID:bt,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:W,batching:Ct,batchingColor:Ct&&L._colorsTexture!==null,instancing:tt,instancingColor:tt&&L.instanceColor!==null,instancingMorph:tt&&L.morphTexture!==null,outputColorSpace:Nt===null?s.outputColorSpace:Nt.isXRRenderTarget===!0?Nt.texture.colorSpace:re.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:ct,matcap:Et,envMap:qt,envMapMode:qt&&z.mapping,envMapPMREM:K,envMapMaxLod:K?$t.length-1:null,envMapSize:K?$t[0].width:null,aoMap:et,lightMap:rt,bumpMap:pt,normalMap:vt,displacementMap:Jt,emissiveMap:Ut,normalMapObjectSpace:vt&&x.normalMapType===Ap,normalMapTangentSpace:vt&&x.normalMapType===Xa,packedNormalMap:vt&&x.normalMapType===Xa&&$M(x.normalMap.format),metalnessMap:te,roughnessMap:ie,anisotropy:ce,anisotropyMap:Yt,clearcoat:O,clearcoatMap:R,clearcoatNormalMap:T,clearcoatRoughnessMap:k,diffuseRoughness:Oe,diffuseRoughnessMap:nt,dispersion:ee,retroreflection:ge,iridescence:ht,iridescenceMap:Q,iridescenceThicknessMap:ut,sheen:De,sheenColorMap:gt,sheenRoughnessMap:J,specularMap:$,specularColorMap:mt,specularIntensityMap:Rt,transmission:zt,transmissionMap:N,thicknessMap:q,gradientMap:it,opaque:x.transparent===!1&&x.blending===ns&&x.alphaToCoverage===!1,alphaMap:ot,alphaTest:yt,alphaHash:Mt,combine:x.combine,mapUv:ct&&f(x.map.channel),aoMapUv:et&&f(x.aoMap.channel),lightMapUv:rt&&f(x.lightMap.channel),bumpMapUv:pt&&f(x.bumpMap.channel),normalMapUv:vt&&f(x.normalMap.channel),displacementMapUv:Jt&&f(x.displacementMap.channel),emissiveMapUv:Ut&&f(x.emissiveMap.channel),metalnessMapUv:te&&f(x.metalnessMap.channel),roughnessMapUv:ie&&f(x.roughnessMap.channel),anisotropyMapUv:Yt&&f(x.anisotropyMap.channel),clearcoatMapUv:R&&f(x.clearcoatMap.channel),clearcoatNormalMapUv:T&&f(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:k&&f(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:nt&&f(x.diffuseRoughnessMap.channel),iridescenceMapUv:Q&&f(x.iridescenceMap.channel),iridescenceThicknessMapUv:ut&&f(x.iridescenceThicknessMap.channel),sheenColorMapUv:gt&&f(x.sheenColorMap.channel),sheenRoughnessMapUv:J&&f(x.sheenRoughnessMap.channel),specularMapUv:$&&f(x.specularMap.channel),specularColorMapUv:mt&&f(x.specularColorMap.channel),specularIntensityMapUv:Rt&&f(x.specularIntensityMap.channel),transmissionMapUv:N&&f(x.transmissionMap.channel),thicknessMapUv:q&&f(x.thicknessMap.channel),alphaMapUv:ot&&f(x.alphaMap.channel),vertexTangents:!!P.attributes.tangent&&(vt||ce),vertexNormals:!!P.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!P.attributes.color&&P.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!P.attributes.uv&&(ct||ot),fog:!!D,useFog:x.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||P.attributes.normal===void 0&&vt===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:ft,skinning:L.isSkinnedMesh===!0,hasPositionAttribute:P.attributes.position!==void 0,morphTargets:P.morphAttributes.position!==void 0,morphNormals:P.morphAttributes.normal!==void 0,morphColors:P.morphAttributes.color!==void 0,morphTargetsCount:lt,morphTextureStride:At,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbeGrids:U.filter(St=>St.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:s.shadowMap.enabled&&E.length>0,shadowMapType:s.shadowMap.type,toneMapping:st,decodeVideoTexture:ct&&x.map.isVideoTexture===!0&&re.getTransfer(x.map.colorSpace)===fe,decodeVideoTextureEmissive:Ut&&x.emissiveMap.isVideoTexture===!0&&re.getTransfer(x.emissiveMap.colorSpace)===fe,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===qe,flipSided:x.side===en,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Vt&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Vt&&x.extensions.multiDraw===!0||Ct)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Dt.vertexUv1s=l.has(1),Dt.vertexUv2s=l.has(2),Dt.vertexUv3s=l.has(3),l.clear(),Dt}function _(x){let S=[];if(x.shaderID?S.push(x.shaderID):(S.push(x.customVertexShaderID),S.push(x.customFragmentShaderID)),x.defines!==void 0)for(let E in x.defines)S.push(E),S.push(x.defines[E]);return x.isRawShaderMaterial===!1&&(p(S,x),g(S,x)),S.push(x.customProgramCacheKey),S.join()}function p(x,S){x.push(S.precision),x.push(S.outputColorSpace),x.push(S.envMapMode),x.push(S.envMapPMREM),x.push(S.envMapMaxLod),x.push(S.envMapSize),x.push(S.mapUv),x.push(S.alphaMapUv),x.push(S.lightMapUv),x.push(S.aoMapUv),x.push(S.bumpMapUv),x.push(S.normalMapUv),x.push(S.displacementMapUv),x.push(S.emissiveMapUv),x.push(S.metalnessMapUv),x.push(S.roughnessMapUv),x.push(S.anisotropyMapUv),x.push(S.clearcoatMapUv),x.push(S.clearcoatNormalMapUv),x.push(S.clearcoatRoughnessMapUv),x.push(S.diffuseRoughnessMapUv),x.push(S.iridescenceMapUv),x.push(S.iridescenceThicknessMapUv),x.push(S.sheenColorMapUv),x.push(S.sheenRoughnessMapUv),x.push(S.specularMapUv),x.push(S.specularColorMapUv),x.push(S.specularIntensityMapUv),x.push(S.transmissionMapUv),x.push(S.thicknessMapUv),x.push(S.combine),x.push(S.fogExp2),x.push(S.sizeAttenuation),x.push(S.morphTargetsCount),x.push(S.numSunLights),x.push(S.numDirLights),x.push(S.numPointLights),x.push(S.numSpotLights),x.push(S.numSpotLightMaps),x.push(S.numHemiLights),x.push(S.numRectAreaLights),x.push(S.numSunLightShadows),x.push(S.numDirLightShadows),x.push(S.numPointLightShadows),x.push(S.numSpotLightShadows),x.push(S.numSpotLightShadowsWithMaps),x.push(S.numLightProbeGrids),x.push(S.shadowMapType),x.push(S.toneMapping),x.push(S.numClippingPlanes),x.push(S.numClipIntersection),x.push(S.depthPacking)}function g(x,S){a.disableAll(),S.instancing&&a.enable(0),S.instancingColor&&a.enable(1),S.instancingMorph&&a.enable(2),S.matcap&&a.enable(3),S.envMap&&a.enable(4),S.normalMapObjectSpace&&a.enable(5),S.normalMapTangentSpace&&a.enable(6),S.clearcoat&&a.enable(7),S.iridescence&&a.enable(8),S.alphaTest&&a.enable(9),S.vertexColors&&a.enable(10),S.vertexAlphas&&a.enable(11),S.vertexUv1s&&a.enable(12),S.vertexUv2s&&a.enable(13),S.vertexUv3s&&a.enable(14),S.vertexTangents&&a.enable(15),S.anisotropy&&a.enable(16),S.alphaHash&&a.enable(17),S.batching&&a.enable(18),S.dispersion&&a.enable(19),S.retroreflection&&a.enable(24),S.diffuseRoughness&&a.enable(25),S.batchingColor&&a.enable(20),S.gradientMap&&a.enable(21),S.packedNormalMap&&a.enable(22),S.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),S.numLightProbeGrids>0&&a.enable(22),S.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function v(x){let S=d[x.type],E;if(S){let C=yi[S];E=Xp.clone(C.uniforms)}else E=x.uniforms;return E}function M(x,S){let E=h.get(S);return E!==void 0?++E.usedTimes:(E=new ZM(s,S,x,i),c.push(E),h.set(S,E)),E}function y(x){if(--x.usedTimes===0){let S=c.indexOf(x);c[S]=c[c.length-1],c.pop(),h.delete(x.cacheKey),x.destroy()}}function w(x){o.remove(x)}function b(){o.dispose()}return{getParameters:m,getProgramCacheKey:_,getUniforms:v,acquireProgram:M,releaseProgram:y,releaseShaderCache:w,programs:c,dispose:b}}function QM(){let s=new WeakMap;function t(a){return s.has(a)}function e(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function n(a){s.delete(a)}function i(a,o,l){s.get(a)[o]=l}function r(){s=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:r}}function jM(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.materialVariant!==t.materialVariant?s.materialVariant-t.materialVariant:s.z!==t.z?s.z-t.z:s.id-t.id}function um(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function dm(){let s=[],t=0,e=[],n=[],i=[];function r(){t=0,e.length=0,n.length=0,i.length=0}function a(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function o(d,f,m,_,p,g){let v=s[t];return v===void 0?(v={id:d.id,object:d,geometry:f,material:m,materialVariant:a(d),groupOrder:_,renderOrder:d.renderOrder,z:p,group:g},s[t]=v):(v.id=d.id,v.object=d,v.geometry=f,v.material=m,v.materialVariant=a(d),v.groupOrder=_,v.renderOrder=d.renderOrder,v.z=p,v.group=g),t++,v}function l(d,f,m,_,p,g,v){v.reversedDepth===!0&&(p=-p);let M=o(d,f,m,_,p,g);m.transmission>0?n.push(M):m.transparent===!0?i.push(M):e.push(M)}function c(d,f,m,_,p,g){let v=o(d,f,m,_,p,g);m.transmission>0?n.unshift(v):m.transparent===!0?i.unshift(v):e.unshift(v)}function h(d,f){e.length>1&&e.sort(d||jM),n.length>1&&n.sort(f||um),i.length>1&&i.sort(f||um)}function u(){for(let d=t,f=s.length;d<f;d++){let m=s[d];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:n,transparent:i,init:r,push:l,unshift:c,finish:u,sort:h}}function t1(){let s=new WeakMap;function t(n,i){let r=s.get(n),a;return r===void 0?(a=new dm,s.set(n,[a])):i>=r.length?(a=new dm,r.push(a)):a=r[i],a}function e(){s=new WeakMap}return{get:t,dispose:e}}function e1(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new I,color:new Gt};break;case"SpotLight":e={position:new I,direction:new I,color:new Gt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new I,color:new Gt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new I,skyColor:new Gt,groundColor:new Gt};break;case"RectAreaLight":e={color:new Gt,position:new I,halfWidth:new I,halfHeight:new I};break}return s[t.id]=e,e}}}function n1(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new at};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new at};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new at,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}var i1=0;function s1(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function r1(s){let t=new e1,e=n1(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new I,r=new Wt,a=new Wt;function o(c){let h=0,u=0,d=0,f=0,m=0,_=0,p=0,g=0,v=0,M=0,y=0,w=0,b=0,x=0,S=0,E=0;c.sort(s1);for(let L=0,U=c.length;L<U;L++){let D=c[L],P=D.color,B=D.intensity,H=D.distance,z=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===ss?z=D.shadow.map.texture:z=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)h+=P.r*B,u+=P.g*B,d+=P.b*B;else if(D.isSunLight){let Z=t.get(D);if(Z.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let W=D.shadow,j=e.get(D);j.shadowIntensity=W.intensity,j.shadowBias=W.bias,j.shadowNormalBias=W.normalBias,j.shadowRadius=W.radius,j.shadowMapSize.copy(W.mapSize).multiply(W.getFrameExtents()),n.sunShadow[m]=j,n.sunShadowMap[m]=z;let lt=W.getViewportCount();for(let At=0;At<lt;At++)n.sunShadowMatrix[_+At]=W.getMatrix(At),n.sunShadowCascade[_+At]=W._cascadeData[At];_+=lt,m++}n.sun[f]=Z,f++}else if(D.isDirectionalLight){let Z=t.get(D);if(Z.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let W=D.shadow,j=e.get(D);j.shadowIntensity=W.intensity,j.shadowBias=W.bias,j.shadowNormalBias=W.normalBias,j.shadowRadius=W.radius,j.shadowMapSize=W.mapSize,n.directionalShadow[p]=j,n.directionalShadowMap[p]=z,n.directionalShadowMatrix[p]=D.shadow.matrix,w++}n.directional[p]=Z,p++}else if(D.isSpotLight){let Z=t.get(D);Z.position.setFromMatrixPosition(D.matrixWorld),Z.color.copy(P).multiplyScalar(B),Z.distance=H,Z.coneCos=Math.cos(D.angle),Z.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),Z.decay=D.decay,n.spot[v]=Z;let W=D.shadow;if(D.map&&(n.spotLightMap[S]=D.map,S++,W.updateMatrices(D),D.castShadow&&E++),n.spotLightMatrix[v]=W.matrix,D.castShadow){let j=e.get(D);j.shadowIntensity=W.intensity,j.shadowBias=W.bias,j.shadowNormalBias=W.normalBias,j.shadowRadius=W.radius,j.shadowMapSize=W.mapSize,n.spotShadow[v]=j,n.spotShadowMap[v]=z,x++}v++}else if(D.isRectAreaLight){let Z=t.get(D);Z.color.copy(P).multiplyScalar(B),Z.halfWidth.set(D.width*.5,0,0),Z.halfHeight.set(0,D.height*.5,0),n.rectArea[M]=Z,M++}else if(D.isPointLight){let Z=t.get(D);if(Z.color.copy(D.color).multiplyScalar(D.intensity),Z.distance=D.distance,Z.decay=D.decay,D.castShadow){let W=D.shadow,j=e.get(D);j.shadowIntensity=W.intensity,j.shadowBias=W.bias,j.shadowNormalBias=W.normalBias,j.shadowRadius=W.radius,j.shadowMapSize=W.mapSize,j.shadowCameraNear=W.camera.near,j.shadowCameraFar=W.camera.far,n.pointShadow[g]=j,n.pointShadowMap[g]=z,n.pointShadowMatrix[g]=D.shadow.matrix,b++}n.point[g]=Z,g++}else if(D.isHemisphereLight){let Z=t.get(D);Z.skyColor.copy(D.color).multiplyScalar(B),Z.groundColor.copy(D.groundColor).multiplyScalar(B),n.hemi[y]=Z,y++}}M>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=wt.LTC_FLOAT_1,n.rectAreaLTC2=wt.LTC_FLOAT_2):(n.rectAreaLTC1=wt.LTC_HALF_1,n.rectAreaLTC2=wt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let C=n.hash;(C.sunLength!==f||C.directionalLength!==p||C.pointLength!==g||C.spotLength!==v||C.rectAreaLength!==M||C.hemiLength!==y||C.numSunShadows!==m||C.numDirectionalShadows!==w||C.numPointShadows!==b||C.numSpotShadows!==x||C.numSpotMaps!==S)&&(n.sun.length=f,n.directional.length=p,n.spot.length=v,n.rectArea.length=M,n.point.length=g,n.hemi.length=y,n.sunShadow.length=m,n.sunShadowMap.length=m,n.sunShadowMatrix.length=_,n.sunShadowCascade.length=_,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.directionalShadowMatrix.length=w,n.pointShadow.length=b,n.pointShadowMap.length=b,n.pointShadowMatrix.length=b,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+S-E,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=E,C.sunLength=f,C.directionalLength=p,C.pointLength=g,C.spotLength=v,C.rectAreaLength=M,C.hemiLength=y,C.numSunShadows=m,C.numDirectionalShadows=w,C.numPointShadows=b,C.numSpotShadows=x,C.numSpotMaps=S,n.version=i1++)}function l(c,h){let u=0,d=0,f=0,m=0,_=0,p=0,g=h.matrixWorldInverse;for(let v=0,M=c.length;v<M;v++){let y=c[v];if(y.isSunLight){let w=n.sun[u];w.direction.setFromMatrixPosition(y.matrixWorld),w.direction.transformDirection(g),u++}else if(y.isDirectionalLight){let w=n.directional[d];w.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),w.direction.sub(i),w.direction.transformDirection(g),d++}else if(y.isSpotLight){let w=n.spot[m];w.position.setFromMatrixPosition(y.matrixWorld),w.position.applyMatrix4(g),w.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),w.direction.sub(i),w.direction.transformDirection(g),m++}else if(y.isRectAreaLight){let w=n.rectArea[_];w.position.setFromMatrixPosition(y.matrixWorld),w.position.applyMatrix4(g),a.identity(),r.copy(y.matrixWorld),r.premultiply(g),a.extractRotation(r),w.halfWidth.set(y.width*.5,0,0),w.halfHeight.set(0,y.height*.5,0),w.halfWidth.applyMatrix4(a),w.halfHeight.applyMatrix4(a),_++}else if(y.isPointLight){let w=n.point[f];w.position.setFromMatrixPosition(y.matrixWorld),w.position.applyMatrix4(g),f++}else if(y.isHemisphereLight){let w=n.hemi[p];w.direction.setFromMatrixPosition(y.matrixWorld),w.direction.transformDirection(g),p++}}}return{setup:o,setupView:l,state:n}}function fm(s){let t=new r1(s),e=[],n=[],i=[];function r(u){h.camera=u,e.length=0,n.length=0,i.length=0}function a(u){u.isLightProbeGrid?i.push(u):e.push(u)}function o(u){n.push(u)}function l(){t.setup(e),i.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function c(u){t.setupView(e,u)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function a1(s){let t=new WeakMap;function e(i,r=0){let a=t.get(i),o;return a===void 0?(o=new fm(s),t.set(i,[o])):r>=a.length?(o=new fm(s),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var o1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,l1=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,c1=[new I(1,0,0),new I(-1,0,0),new I(0,1,0),new I(0,-1,0),new I(0,0,1),new I(0,0,-1)],h1=[new I(0,-1,0),new I(0,-1,0),new I(0,0,1),new I(0,0,-1),new I(0,-1,0),new I(0,-1,0)],pm=new Wt,Ya=new I,zu=new I;function u1(s,t,e){let n=new Ji,i=new at,r=new at,a=new he,o=new vl,l=new yl,c={},h=e.maxTextureSize,u={[gi]:en,[en]:gi,[qe]:qe},d=new mi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new at},radius:{value:4}},vertexShader:o1,fragmentShader:l1}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let m=new pe;m.setAttribute("position",new Ge(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new ue(m,d),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=As;let g=this.type;this.render=function(b,x,S){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||b.length===0)return;this.type===Dl&&(Bt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=As);let E=s.getRenderTarget(),C=s.getActiveCubeFace(),L=s.getActiveMipmapLevel(),U=s.state;U.setBlending(Es),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);let D=g!==this.type;D&&x.traverse(function(P){P.material&&(Array.isArray(P.material)?P.material.forEach(B=>B.needsUpdate=!0):P.material.needsUpdate=!0)});for(let P=0,B=b.length;P<B;P++){let H=b[P],z=H.shadow;if(z===void 0){Bt("WebGLShadowMap:",H,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;i.copy(z.mapSize);let Z=z.getFrameExtents();i.multiply(Z),r.copy(z.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/Z.x),i.x=r.x*Z.x,z.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/Z.y),i.y=r.y*Z.y,z.mapSize.y=r.y));let W=s.state.buffers.depth.getReversed();if(z.camera._reversedDepth=W,z.map===null||D===!0){if(z.map!==null&&(z.map.depthTexture!==null&&(z.map.depthTexture.dispose(),z.map.depthTexture=null),z.map.dispose()),this.type===es){if(H.isPointLight){Bt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}z.map=new An(i.x,i.y,{format:ss,type:jn,minFilter:un,magFilter:un,generateMipmaps:!1}),z.map.texture.name=H.name+".shadowMap",z.map.depthTexture=new Di(i.x,i.y,xn),z.map.depthTexture.name=H.name+".shadowMapDepth",z.map.depthTexture.format=hi,z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=Pe,z.map.depthTexture.magFilter=Pe}else H.isPointLight?(z.map=new Ja(i.x),z.map.depthTexture=new ga(i.x,Qn)):(z.map=new An(i.x,i.y),z.map.depthTexture=new Di(i.x,i.y,Qn)),z.map.depthTexture.name=H.name+".shadowMap",z.map.depthTexture.format=hi,this.type===As?(z.map.depthTexture.compareFunction=W?Su:Mu,z.map.depthTexture.minFilter=un,z.map.depthTexture.magFilter=un):(z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=Pe,z.map.depthTexture.magFilter=Pe);z.camera.updateProjectionMatrix()}z.map.isWebGLCubeRenderTarget!==!0&&(z.map.width!==i.x||z.map.height!==i.y)&&z.map.setSize(i.x,i.y);let j=z.map.isWebGLCubeRenderTarget?6:z.getViewportCount();H.isPointLight!==!0&&z.updateMatrices(H,S);let lt=(z.camera.layers.mask&4294967294)!==0?z.camera.layers:S.layers;for(let At=0;At<j;At++){let Xt=z.getCamera(At);if(H.isPointLight){let Y=z.camera,dt=z.matrix,bt=H.distance||Y.far;bt!==Y.far&&(Y.far=bt,Y.updateProjectionMatrix()),Ya.setFromMatrixPosition(H.matrixWorld),Y.position.copy(Ya),zu.copy(Y.position),zu.add(c1[At]),Y.up.copy(h1[At]),Y.lookAt(zu),Y.updateMatrixWorld(),dt.makeTranslation(-Ya.x,-Ya.y,-Ya.z),pm.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),z._frustum.setFromProjectionMatrix(pm,Y.coordinateSystem,Y.reversedDepth)}if(z.map.isWebGLCubeRenderTarget)s.setRenderTarget(z.map,At),s.clear();else{At===0&&(s.setRenderTarget(z.map),s.clear());let Y=z.getViewport(At);a.set(r.x*Y.x,r.y*Y.y,r.x*Y.z,r.y*Y.w),U.viewport(a)}n=z.getFrustum(At),y(x,S,Xt,H,lt,this.type)}z.isPointLightShadow!==!0&&this.type===es&&v(z,S),z.needsUpdate=!1}g=this.type,p.needsUpdate=!1,s.setRenderTarget(E,C,L)};function v(b,x){let S=t.update(_);d.defines.VSM_SAMPLES!==b.blurSamples&&(d.defines.VSM_SAMPLES=b.blurSamples,f.defines.VSM_SAMPLES=b.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),b.mapPass===null?b.mapPass=new An(i.x,i.y,{format:ss,type:jn}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),d.uniforms.shadow_pass.value=b.map.depthTexture,d.uniforms.resolution.value.set(b.map.width,b.map.height),d.uniforms.radius.value=b.radius,s.setRenderTarget(b.mapPass),s.clear(),s.renderBufferDirect(x,null,S,d,_,null),f.uniforms.shadow_pass.value=b.mapPass.texture,f.uniforms.resolution.value.set(b.map.width,b.map.height),f.uniforms.radius.value=b.radius,s.setRenderTarget(b.map),s.clear(),s.renderBufferDirect(x,null,S,f,_,null)}function M(b,x,S,E){let C=null,L=S.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(L!==void 0)C=L;else if(C=S.isPointLight===!0?l:o,s.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let U=C.uuid,D=x.uuid,P=c[U];P===void 0&&(P={},c[U]=P);let B=P[D];B===void 0&&(B=C.clone(),P[D]=B,x.addEventListener("dispose",w)),C=B}if(C.visible=x.visible,C.wireframe=x.wireframe,E===es?C.side=x.shadowSide!==null?x.shadowSide:x.side:C.side=x.shadowSide!==null?x.shadowSide:u[x.side],C.alphaMap=x.alphaMap,C.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,C.map=x.map,C.clipShadows=x.clipShadows,C.clippingPlanes=x.clippingPlanes,C.clipIntersection=x.clipIntersection,C.displacementMap=x.displacementMap,C.displacementScale=x.displacementScale,C.displacementBias=x.displacementBias,C.wireframeLinewidth=x.wireframeLinewidth,C.linewidth=x.linewidth,S.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let U=s.properties.get(C);U.light=S}return C}function y(b,x,S,E,C,L){if(b.visible===!1)return;if(b.layers.test(C)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&L===es)&&(!b.frustumCulled||b.intersectsFrustum(n))){b.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,b.matrixWorld);let P=t.update(b),B=b.material;if(Array.isArray(B)){let H=P.groups;for(let z=0,Z=H.length;z<Z;z++){let W=H[z],j=B[W.materialIndex];if(j&&j.visible){let lt=M(b,j,E,L);b.onBeforeShadow(s,b,x,S,P,lt,W),s.renderBufferDirect(S,null,P,lt,b,W),b.onAfterShadow(s,b,x,S,P,lt,W)}}}else if(B.visible){let H=M(b,B,E,L);b.onBeforeShadow(s,b,x,S,P,H,null),s.renderBufferDirect(S,null,P,H,b,null),b.onAfterShadow(s,b,x,S,P,H,null)}}let D=b.children;for(let P=0,B=D.length;P<B;P++)y(D[P],x,S,E,C,L)}function w(b){b.target.removeEventListener("dispose",w);for(let S in c){let E=c[S],C=b.target.uuid;C in E&&(E[C].dispose(),delete E[C])}}}function d1(s,t){function e(){let N=!1,q=new he,it=null,ot=new he(0,0,0,0);return{setMask:function(yt){it!==yt&&!N&&(s.colorMask(yt,yt,yt,yt),it=yt)},setLocked:function(yt){N=yt},setClear:function(yt,Mt,Vt,st,$t){$t===!0&&(yt*=st,Mt*=st,Vt*=st),q.set(yt,Mt,Vt,st),ot.equals(q)===!1&&(s.clearColor(yt,Mt,Vt,st),ot.copy(q))},reset:function(){N=!1,it=null,ot.set(-1,0,0,0)}}}function n(){let N=!1,q=!1,it=null,ot=null,yt=null;return{setReversed:function(Mt){if(q!==Mt){let Vt=t.get("EXT_clip_control");Mt?Vt.clipControlEXT(Vt.LOWER_LEFT_EXT,Vt.ZERO_TO_ONE_EXT):Vt.clipControlEXT(Vt.LOWER_LEFT_EXT,Vt.NEGATIVE_ONE_TO_ONE_EXT),q=Mt;let st=yt;yt=null,this.setClear(st)}},getReversed:function(){return q},setTest:function(Mt){Mt?ft(s.DEPTH_TEST):tt(s.DEPTH_TEST)},setMask:function(Mt){it!==Mt&&!N&&(s.depthMask(Mt),it=Mt)},setFunc:function(Mt){if(q&&(Mt=Op[Mt]),ot!==Mt){switch(Mt){case jo:s.depthFunc(s.NEVER);break;case tl:s.depthFunc(s.ALWAYS);break;case el:s.depthFunc(s.LESS);break;case or:s.depthFunc(s.LEQUAL);break;case nl:s.depthFunc(s.EQUAL);break;case il:s.depthFunc(s.GEQUAL);break;case sl:s.depthFunc(s.GREATER);break;case rl:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}ot=Mt}},setLocked:function(Mt){N=Mt},setClear:function(Mt){yt!==Mt&&(yt=Mt,q&&(Mt=1-Mt),s.clearDepth(Mt))},reset:function(){N=!1,it=null,ot=null,yt=null,q=!1}}}function i(){let N=!1,q=null,it=null,ot=null,yt=null,Mt=null,Vt=null,st=null,$t=null;return{setTest:function(Dt){N||(Dt?ft(s.STENCIL_TEST):tt(s.STENCIL_TEST))},setMask:function(Dt){q!==Dt&&!N&&(s.stencilMask(Dt),q=Dt)},setFunc:function(Dt,St,Kt){(it!==Dt||ot!==St||yt!==Kt)&&(s.stencilFunc(Dt,St,Kt),it=Dt,ot=St,yt=Kt)},setOp:function(Dt,St,Kt){(Mt!==Dt||Vt!==St||st!==Kt)&&(s.stencilOp(Dt,St,Kt),Mt=Dt,Vt=St,st=Kt)},setLocked:function(Dt){N=Dt},setClear:function(Dt){$t!==Dt&&(s.clearStencil(Dt),$t=Dt)},reset:function(){N=!1,q=null,it=null,ot=null,yt=null,Mt=null,Vt=null,st=null,$t=null}}}let r=new e,a=new n,o=new i,l={},c=new WeakMap,h={},u={},d={},f=new WeakMap,m=[],_=null,p=!1,g=null,v=null,M=null,y=null,w=null,b=null,x=null,S=new Gt(0,0,0),E=0,C=!1,L=null,U=null,D=null,P=null,B=null,H=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),z=!1,Z=0,W=s.getParameter(s.VERSION);W.indexOf("WebGL")!==-1?(Z=parseFloat(/^WebGL (\d)/.exec(W)[1]),z=Z>=1):W.indexOf("OpenGL ES")!==-1&&(Z=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),z=Z>=2);let j=null,lt={},At=s.getParameter(s.SCISSOR_BOX),Xt=s.getParameter(s.VIEWPORT),Y=new he().fromArray(At),dt=new he().fromArray(Xt);function bt(N,q,it,ot){let yt=new Uint8Array(4),Mt=s.createTexture();s.bindTexture(N,Mt),s.texParameteri(N,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(N,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Vt=0;Vt<it;Vt++)N===s.TEXTURE_3D||N===s.TEXTURE_2D_ARRAY?s.texImage3D(q,0,s.RGBA,1,1,ot,0,s.RGBA,s.UNSIGNED_BYTE,yt):s.texImage2D(q+Vt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,yt);return Mt}let Nt={};Nt[s.TEXTURE_2D]=bt(s.TEXTURE_2D,s.TEXTURE_2D,1),Nt[s.TEXTURE_CUBE_MAP]=bt(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),Nt[s.TEXTURE_2D_ARRAY]=bt(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Nt[s.TEXTURE_3D]=bt(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ft(s.DEPTH_TEST),a.setFunc(or),vt(!1),Jt(nu),ft(s.CULL_FACE),rt(Es);function ft(N){h[N]!==!0&&(s.enable(N),h[N]=!0)}function tt(N){h[N]!==!1&&(s.disable(N),h[N]=!1)}function Ct(N,q){return N===s.FRAMEBUFFER?d[s.DRAW_FRAMEBUFFER]===q&&d[s.READ_FRAMEBUFFER]===q?!1:(s.bindFramebuffer(s.FRAMEBUFFER,q),d[s.DRAW_FRAMEBUFFER]=q,d[s.READ_FRAMEBUFFER]=q,!0):d[N]===q?!1:(s.bindFramebuffer(N,q),d[N]=q,!0)}function ct(N){return N===s.FRAMEBUFFER&&(N=s.DRAW_FRAMEBUFFER),d[N]||null}function Et(N,q){let it=m,ot=!1;if(N){it=f.get(q),it===void 0&&(it=[],f.set(q,it));let yt=N.textures;if(it.length!==yt.length||it[0]!==s.COLOR_ATTACHMENT0){for(let Mt=0,Vt=yt.length;Mt<Vt;Mt++)it[Mt]=s.COLOR_ATTACHMENT0+Mt;it.length=yt.length,ot=!0}}else it[0]!==s.BACK&&(it[0]=s.BACK,ot=!0);ot&&s.drawBuffers(it)}function qt(N){return _!==N?(s.useProgram(N),_=N,!0):!1}let K={[Rs]:s.FUNC_ADD,[sp]:s.FUNC_SUBTRACT,[rp]:s.FUNC_REVERSE_SUBTRACT};K[ap]=s.MIN,K[op]=s.MAX;let et={[lp]:s.ZERO,[cp]:s.ONE,[hp]:s.SRC_COLOR,[ru]:s.SRC_ALPHA,[gp]:s.SRC_ALPHA_SATURATE,[pp]:s.DST_COLOR,[dp]:s.DST_ALPHA,[up]:s.ONE_MINUS_SRC_COLOR,[au]:s.ONE_MINUS_SRC_ALPHA,[mp]:s.ONE_MINUS_DST_COLOR,[fp]:s.ONE_MINUS_DST_ALPHA,[_p]:s.CONSTANT_COLOR,[xp]:s.ONE_MINUS_CONSTANT_COLOR,[vp]:s.CONSTANT_ALPHA,[yp]:s.ONE_MINUS_CONSTANT_ALPHA};function rt(N,q,it,ot,yt,Mt,Vt,st,$t,Dt){if(N===Es){p===!0&&(tt(s.BLEND),p=!1);return}if(p===!1&&(ft(s.BLEND),p=!0),N!==ip){if(N!==g||Dt!==C){if((v!==Rs||w!==Rs)&&(s.blendEquation(s.FUNC_ADD),v=Rs,w=Rs),Dt)switch(N){case ns:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Cs:s.blendFunc(s.ONE,s.ONE);break;case iu:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case su:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:kt("WebGLState: Invalid blending: ",N);break}else switch(N){case ns:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Cs:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case iu:kt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case su:kt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:kt("WebGLState: Invalid blending: ",N);break}M=null,y=null,b=null,x=null,S.set(0,0,0),E=0,g=N,C=Dt}return}yt=yt||q,Mt=Mt||it,Vt=Vt||ot,(q!==v||yt!==w)&&(s.blendEquationSeparate(K[q],K[yt]),v=q,w=yt),(it!==M||ot!==y||Mt!==b||Vt!==x)&&(s.blendFuncSeparate(et[it],et[ot],et[Mt],et[Vt]),M=it,y=ot,b=Mt,x=Vt),(st.equals(S)===!1||$t!==E)&&(s.blendColor(st.r,st.g,st.b,$t),S.copy(st),E=$t),g=N,C=!1}function pt(N,q){N.side===qe?tt(s.CULL_FACE):ft(s.CULL_FACE);let it=N.side===en;q&&(it=!it),vt(it),N.blending===ns&&N.transparent===!1?rt(Es):rt(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),a.setFunc(N.depthFunc),a.setTest(N.depthTest),a.setMask(N.depthWrite),r.setMask(N.colorWrite);let ot=N.stencilWrite;o.setTest(ot),ot&&(o.setMask(N.stencilWriteMask),o.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),o.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),te(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?ft(s.SAMPLE_ALPHA_TO_COVERAGE):tt(s.SAMPLE_ALPHA_TO_COVERAGE)}function vt(N){L!==N&&(N?s.frontFace(s.CW):s.frontFace(s.CCW),L=N)}function Jt(N){N!==ep?(ft(s.CULL_FACE),N!==U&&(N===nu?s.cullFace(s.BACK):N===np?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):tt(s.CULL_FACE),U=N}function Ut(N){N!==D&&(z&&s.lineWidth(N),D=N)}function te(N,q,it){N?(ft(s.POLYGON_OFFSET_FILL),(P!==q||B!==it)&&(P=q,B=it,a.getReversed()&&(q=-q,it=-it),s.polygonOffset(q,it))):tt(s.POLYGON_OFFSET_FILL)}function ie(N){N?ft(s.SCISSOR_TEST):tt(s.SCISSOR_TEST)}function ce(N){N===void 0&&(N=s.TEXTURE0+H-1),j!==N&&(s.activeTexture(N),j=N)}function O(N,q,it){it===void 0&&(j===null?it=s.TEXTURE0+H-1:it=j);let ot=lt[it];ot===void 0&&(ot={type:void 0,texture:void 0},lt[it]=ot),(ot.type!==N||ot.texture!==q)&&(j!==it&&(s.activeTexture(it),j=it),s.bindTexture(N,q||Nt[N]),ot.type=N,ot.texture=q)}function Oe(){let N=lt[j];N!==void 0&&N.type!==void 0&&(s.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function ee(){try{s.compressedTexImage2D(...arguments)}catch(N){kt("WebGLState:",N)}}function ge(){try{s.compressedTexImage3D(...arguments)}catch(N){kt("WebGLState:",N)}}function ht(){try{s.texSubImage2D(...arguments)}catch(N){kt("WebGLState:",N)}}function De(){try{s.texSubImage3D(...arguments)}catch(N){kt("WebGLState:",N)}}function zt(){try{s.compressedTexSubImage2D(...arguments)}catch(N){kt("WebGLState:",N)}}function Yt(){try{s.compressedTexSubImage3D(...arguments)}catch(N){kt("WebGLState:",N)}}function R(){try{s.texStorage2D(...arguments)}catch(N){kt("WebGLState:",N)}}function T(){try{s.texStorage3D(...arguments)}catch(N){kt("WebGLState:",N)}}function k(){try{s.texImage2D(...arguments)}catch(N){kt("WebGLState:",N)}}function nt(){try{s.texImage3D(...arguments)}catch(N){kt("WebGLState:",N)}}function Q(N){return u[N]!==void 0?u[N]:s.getParameter(N)}function ut(N,q){u[N]!==q&&(s.pixelStorei(N,q),u[N]=q)}function gt(N){Y.equals(N)===!1&&(s.scissor(N.x,N.y,N.z,N.w),Y.copy(N))}function J(N){dt.equals(N)===!1&&(s.viewport(N.x,N.y,N.z,N.w),dt.copy(N))}function $(N,q){let it=c.get(q);it===void 0&&(it=new WeakMap,c.set(q,it));let ot=it.get(N);ot===void 0&&(ot=s.getUniformBlockIndex(q,N.name),s.uniformBlockBinding(q,ot,ot),it.set(N,ot))}function mt(N,q,it){let yt=c.get(q).get(N);l[yt]!==it&&(s.bindBufferBase(s.UNIFORM_BUFFER,yt,it),l[yt]=it)}function Rt(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),h={},u={},j=null,lt={},d={},l={},f=new WeakMap,m=[],_=null,p=!1,g=null,v=null,M=null,y=null,w=null,b=null,x=null,S=new Gt(0,0,0),E=0,C=!1,L=null,U=null,D=null,P=null,B=null,Y.set(0,0,s.canvas.width,s.canvas.height),dt.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ft,disable:tt,bindFramebuffer:Ct,getBoundFramebuffer:ct,drawBuffers:Et,useProgram:qt,setBlending:rt,setMaterial:pt,setFlipSided:vt,setCullFace:Jt,setLineWidth:Ut,setPolygonOffset:te,setScissorTest:ie,activeTexture:ce,bindTexture:O,unbindTexture:Oe,compressedTexImage2D:ee,compressedTexImage3D:ge,texImage2D:k,texImage3D:nt,pixelStorei:ut,getParameter:Q,updateUBOMapping:$,uniformBlockBinding:mt,texStorage2D:R,texStorage3D:T,texSubImage2D:ht,texSubImage3D:De,compressedTexSubImage2D:zt,compressedTexSubImage3D:Yt,scissor:gt,viewport:J,reset:Rt}}function f1(s,t,e,n,i,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new at,h=new WeakMap,u=new Set,d,f=new WeakMap,m=new Set,_=new FinalizationRegistry(R=>m.delete(R)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(R,T){return p?new OffscreenCanvas(R,T):la("canvas")}function v(R,T,k){let nt=1,Q=Yt(R);if((Q.width>k||Q.height>k)&&(nt=k/Math.max(Q.width,Q.height)),nt<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let ut=Math.floor(nt*Q.width),gt=Math.floor(nt*Q.height);d===void 0&&(d=g(ut,gt));let J=T?g(ut,gt):d;return J.width=ut,J.height=gt,J.getContext("2d").drawImage(R,0,0,ut,gt),Bt("WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+ut+"x"+gt+")."),J}else return"data"in R&&Bt("WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),R;return R}function M(R){return R.type===xn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:R.generateMipmaps}function y(R){s.generateMipmap(R)}function w(R){return R.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?s.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function b(R,T,k,nt,Q,ut=!1){if(R!==null){if(s[R]!==void 0)return s[R];Bt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let gt;nt&&(gt=t.get("EXT_texture_norm16"),gt||Bt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let J=T;if(T===s.RED&&(k===s.FLOAT&&(J=s.R32F),k===s.HALF_FLOAT&&(J=s.R16F),k===s.UNSIGNED_BYTE&&(J=s.R8),k===s.UNSIGNED_SHORT&&gt&&(J=gt.R16_EXT),k===s.SHORT&&gt&&(J=gt.R16_SNORM_EXT)),T===s.RED_INTEGER&&(k===s.UNSIGNED_BYTE&&(J=s.R8UI),k===s.UNSIGNED_SHORT&&(J=s.R16UI),k===s.UNSIGNED_INT&&(J=s.R32UI),k===s.BYTE&&(J=s.R8I),k===s.SHORT&&(J=s.R16I),k===s.INT&&(J=s.R32I)),T===s.RG&&(k===s.FLOAT&&(J=s.RG32F),k===s.HALF_FLOAT&&(J=s.RG16F),k===s.UNSIGNED_BYTE&&(J=s.RG8),k===s.UNSIGNED_SHORT&&gt&&(J=gt.RG16_EXT),k===s.SHORT&&gt&&(J=gt.RG16_SNORM_EXT)),T===s.RG_INTEGER&&(k===s.UNSIGNED_BYTE&&(J=s.RG8UI),k===s.UNSIGNED_SHORT&&(J=s.RG16UI),k===s.UNSIGNED_INT&&(J=s.RG32UI),k===s.BYTE&&(J=s.RG8I),k===s.SHORT&&(J=s.RG16I),k===s.INT&&(J=s.RG32I)),T===s.RGB_INTEGER&&(k===s.UNSIGNED_BYTE&&(J=s.RGB8UI),k===s.UNSIGNED_SHORT&&(J=s.RGB16UI),k===s.UNSIGNED_INT&&(J=s.RGB32UI),k===s.BYTE&&(J=s.RGB8I),k===s.SHORT&&(J=s.RGB16I),k===s.INT&&(J=s.RGB32I)),T===s.RGBA_INTEGER&&(k===s.UNSIGNED_BYTE&&(J=s.RGBA8UI),k===s.UNSIGNED_SHORT&&(J=s.RGBA16UI),k===s.UNSIGNED_INT&&(J=s.RGBA32UI),k===s.BYTE&&(J=s.RGBA8I),k===s.SHORT&&(J=s.RGBA16I),k===s.INT&&(J=s.RGBA32I)),T===s.RGB&&(k===s.UNSIGNED_SHORT&&gt&&(J=gt.RGB16_EXT),k===s.SHORT&&gt&&(J=gt.RGB16_SNORM_EXT),k===s.UNSIGNED_INT_5_9_9_9_REV&&(J=s.RGB9_E5),k===s.UNSIGNED_INT_10F_11F_11F_REV&&(J=s.R11F_G11F_B10F)),T===s.RGBA){let $=ut?oa:re.getTransfer(Q);k===s.FLOAT&&(J=s.RGBA32F),k===s.HALF_FLOAT&&(J=s.RGBA16F),k===s.UNSIGNED_BYTE&&(J=$===fe?s.SRGB8_ALPHA8:s.RGBA8),k===s.UNSIGNED_SHORT&&gt&&(J=gt.RGBA16_EXT),k===s.SHORT&&gt&&(J=gt.RGBA16_SNORM_EXT),k===s.UNSIGNED_SHORT_4_4_4_4&&(J=s.RGBA4),k===s.UNSIGNED_SHORT_5_5_5_1&&(J=s.RGB5_A1)}return(J===s.R16F||J===s.R32F||J===s.RG16F||J===s.RG32F||J===s.RGBA16F||J===s.RGBA32F)&&t.get("EXT_color_buffer_float"),J}function x(R,T){let k;return R?T===null||T===Qn||T===Is?k=s.DEPTH24_STENCIL8:T===xn?k=s.DEPTH32F_STENCIL8:T===wr&&(k=s.DEPTH24_STENCIL8,Bt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Qn||T===Is?k=s.DEPTH_COMPONENT24:T===xn?k=s.DEPTH_COMPONENT32F:T===wr&&(k=s.DEPTH_COMPONENT16),k}function S(R,T){return M(R)===!0||R.isFramebufferTexture&&R.minFilter!==Pe&&R.minFilter!==un?Math.log2(Math.max(T.width,T.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?T.mipmaps.length:1}function E(R){let T=new WeakRef(R);n.get(R).__ref=T,m.add(T),_.register(R,T,T)}function C(R){let T=n.get(R).__ref;T!==void 0&&(m.delete(T),_.unregister(T))}function L(R){D(R.target)}function U(R){P(R.target)}function D(R){R.removeEventListener("dispose",L),C(R),H(R),R.isVideoTexture&&h.delete(R),R.isHTMLTexture&&u.delete(R)}function P(R){R.removeEventListener("dispose",U),C(R),Z(R)}function B(){for(let R of m){let T=R.deref();T!==void 0&&(T.isRenderTarget===!0?P(T):D(T))}m.clear(),u.clear()}function H(R){let T=n.get(R);if(T.__webglInit===void 0)return;let k=R.source,nt=f.get(k);if(nt){let Q=nt[T.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&z(R),Object.keys(nt).length===0&&f.delete(k)}n.remove(R)}function z(R){let T=n.get(R);s.deleteTexture(T.__webglTexture);let k=R.source,nt=f.get(k);delete nt[T.__cacheKey],a.memory.textures--}function Z(R){let T=n.get(R);T.__depthDisposeCallback&&T.__depthDisposeCallback();let k=R.depthTexture;if(k&&k.renderTarget===R&&D(k),R.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(T.__webglFramebuffer[Q]))for(let ut=0;ut<T.__webglFramebuffer[Q].length;ut++)s.deleteFramebuffer(T.__webglFramebuffer[Q][ut]);else s.deleteFramebuffer(T.__webglFramebuffer[Q]);T.__webglDepthbuffer&&s.deleteRenderbuffer(T.__webglDepthbuffer[Q])}else{if(Array.isArray(T.__webglFramebuffer))for(let Q=0;Q<T.__webglFramebuffer.length;Q++)s.deleteFramebuffer(T.__webglFramebuffer[Q]);else s.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&s.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&s.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let Q=0;Q<T.__webglColorRenderbuffer.length;Q++)T.__webglColorRenderbuffer[Q]&&s.deleteRenderbuffer(T.__webglColorRenderbuffer[Q]);T.__webglDepthRenderbuffer&&s.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let nt=R.textures;for(let Q=0,ut=nt.length;Q<ut;Q++){let gt=n.get(nt[Q]);gt.__webglTexture&&(s.deleteTexture(gt.__webglTexture),a.memory.textures--),n.remove(nt[Q])}n.remove(R)}let W=0;function j(){W=0}function lt(){return W}function At(R){W=R}function Xt(){let R=W;return R>=i.maxTextures&&Bt("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+i.maxTextures),W+=1,R}function Y(R){let T=[];return T.push(R.wrapS),T.push(R.wrapT),T.push(R.wrapR||0),T.push(R.magFilter),T.push(R.minFilter),T.push(R.anisotropy),T.push(R.internalFormat),T.push(R.format),T.push(R.type),T.push(R.generateMipmaps),T.push(R.mipmapsAutoUpdate),T.push(R.premultiplyAlpha),T.push(R.flipY),T.push(R.unpackAlignment),T.push(R.colorSpace),T.join()}function dt(R,T){let k=n.get(R);if(R.isVideoTexture&&De(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&k.__version!==R.version){let nt=R.image;if(nt===null)Bt("WebGLRenderer: Texture marked for update but no image data found.");else if(nt.complete===!1)Bt("WebGLRenderer: Texture marked for update but image is incomplete");else{rt(k,R,T);return}}else R.isExternalTexture&&(k.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(s.TEXTURE_2D,k.__webglTexture,s.TEXTURE0+T)}function bt(R,T){let k=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&k.__version!==R.version){rt(k,R,T);return}else R.isExternalTexture&&(k.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(s.TEXTURE_2D_ARRAY,k.__webglTexture,s.TEXTURE0+T)}function Nt(R,T){let k=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&k.__version!==R.version){rt(k,R,T);return}e.bindTexture(s.TEXTURE_3D,k.__webglTexture,s.TEXTURE0+T)}function ft(R,T){let k=n.get(R);if(R.version>0&&k.__version!==R.version){pt(k,R,T);return}e.bindTexture(s.TEXTURE_CUBE_MAP,k.__webglTexture,s.TEXTURE0+T)}let tt={[lr]:s.REPEAT,[oi]:s.CLAMP_TO_EDGE,[al]:s.MIRRORED_REPEAT},Ct={[Pe]:s.NEAREST,[Ul]:s.NEAREST_MIPMAP_NEAREST,[pu]:s.NEAREST_MIPMAP_LINEAR,[un]:s.LINEAR,[wp]:s.LINEAR_MIPMAP_NEAREST,[Ps]:s.LINEAR_MIPMAP_LINEAR},ct={[Cp]:s.NEVER,[bu]:s.ALWAYS,[Rp]:s.LESS,[Mu]:s.LEQUAL,[Pp]:s.EQUAL,[Su]:s.GEQUAL,[Ip]:s.GREATER,[Lp]:s.NOTEQUAL};function Et(R,T){let k=T.magFilter,nt=T.minFilter;if(T.type===xn&&T.format!==hi&&T.format!==xi&&t.has("OES_texture_float_linear")===!1&&((k!==Pe||nt!==Pe&&nt!==Ul)&&li("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),k=Pe,nt=nt!==Pe&&nt!==un&&T.mipmaps.length>0?Ul:Pe),s.texParameteri(R,s.TEXTURE_WRAP_S,tt[T.wrapS]),s.texParameteri(R,s.TEXTURE_WRAP_T,tt[T.wrapT]),(R===s.TEXTURE_3D||R===s.TEXTURE_2D_ARRAY)&&s.texParameteri(R,s.TEXTURE_WRAP_R,tt[T.wrapR]),s.texParameteri(R,s.TEXTURE_MAG_FILTER,Ct[k]),s.texParameteri(R,s.TEXTURE_MIN_FILTER,Ct[nt]),T.compareFunction&&(s.texParameteri(R,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(R,s.TEXTURE_COMPARE_FUNC,ct[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===Pe||T.minFilter!==pu&&T.minFilter!==Ps||T.type===xn&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){let Q=t.get("EXT_texture_filter_anisotropic");s.texParameterf(R,Q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,i.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function qt(R,T){let k=!1;R.__webglInit===void 0&&(R.__webglInit=!0,T.addEventListener("dispose",L),E(T));let nt=T.source,Q=f.get(nt);Q===void 0&&(Q={},f.set(nt,Q));let ut=Y(T);if(ut!==R.__cacheKey){Q[ut]===void 0&&(Q[ut]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,k=!0),Q[ut].usedTimes++;let gt=Q[R.__cacheKey];gt!==void 0&&(Q[R.__cacheKey].usedTimes--,gt.usedTimes===0&&z(T)),R.__cacheKey=ut,R.__webglTexture=Q[ut].texture}return k}function K(R,T,k){return Math.floor(Math.floor(R/k)/T)}function et(R,T,k,nt){let ut=R.updateRanges;if(ut.length===0)e.texSubImage2D(s.TEXTURE_2D,0,0,0,T.width,T.height,k,nt,T.data);else{ut.sort((Rt,N)=>Rt.start-N.start);let gt=0;for(let Rt=1;Rt<ut.length;Rt++){let N=ut[gt],q=ut[Rt],it=N.start+N.count,ot=K(q.start,T.width,4),yt=K(N.start,T.width,4);q.start<=it+1&&ot===yt&&K(q.start+q.count-1,T.width,4)===ot?N.count=Math.max(N.count,q.start+q.count-N.start):(++gt,ut[gt]=q)}ut.length=gt+1;let J=e.getParameter(s.UNPACK_ROW_LENGTH),$=e.getParameter(s.UNPACK_SKIP_PIXELS),mt=e.getParameter(s.UNPACK_SKIP_ROWS);e.pixelStorei(s.UNPACK_ROW_LENGTH,T.width);for(let Rt=0,N=ut.length;Rt<N;Rt++){let q=ut[Rt],it=Math.floor(q.start/4),ot=Math.ceil(q.count/4),yt=it%T.width,Mt=Math.floor(it/T.width),Vt=ot,st=1;e.pixelStorei(s.UNPACK_SKIP_PIXELS,yt),e.pixelStorei(s.UNPACK_SKIP_ROWS,Mt),e.texSubImage2D(s.TEXTURE_2D,0,yt,Mt,Vt,st,k,nt,T.data)}R.clearUpdateRanges(),e.pixelStorei(s.UNPACK_ROW_LENGTH,J),e.pixelStorei(s.UNPACK_SKIP_PIXELS,$),e.pixelStorei(s.UNPACK_SKIP_ROWS,mt)}}function rt(R,T,k){let nt=s.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(nt=s.TEXTURE_2D_ARRAY),T.isData3DTexture&&(nt=s.TEXTURE_3D);let Q=qt(R,T),ut=T.source;e.bindTexture(nt,R.__webglTexture,s.TEXTURE0+k);let gt=n.get(ut);if(ut.version!==gt.__version||Q===!0){if(e.activeTexture(s.TEXTURE0+k),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){let st=re.getPrimaries(re.workingColorSpace),$t=T.colorSpace===Fi?null:re.getPrimaries(T.colorSpace),Dt=T.colorSpace===Fi||st===$t?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Dt)}e.pixelStorei(s.UNPACK_ALIGNMENT,T.unpackAlignment);let $=v(T.image,!1,i.maxTextureSize);$=zt(T,$);let mt=r.convert(T.format,T.colorSpace),Rt=r.convert(T.type),N=b(T.internalFormat,mt,Rt,T.normalized,T.colorSpace,T.isVideoTexture);Et(nt,T);let q,it=T.mipmaps,ot=T.isVideoTexture!==!0,yt=gt.__version===void 0||Q===!0,Mt=ut.dataReady,Vt=S(T,$);if(T.isDepthTexture)N=x(T.format===xi,T.type),yt&&(ot?e.texStorage2D(s.TEXTURE_2D,1,N,$.width,$.height):e.texImage2D(s.TEXTURE_2D,0,N,$.width,$.height,0,mt,Rt,null));else if(T.isDataTexture)if(it.length>0){ot&&yt&&e.texStorage2D(s.TEXTURE_2D,Vt,N,it[0].width,it[0].height);for(let st=0,$t=it.length;st<$t;st++)q=it[st],ot?Mt&&e.texSubImage2D(s.TEXTURE_2D,st,0,0,q.width,q.height,mt,Rt,q.data):e.texImage2D(s.TEXTURE_2D,st,N,q.width,q.height,0,mt,Rt,q.data);T.generateMipmaps=!1}else ot?(yt&&e.texStorage2D(s.TEXTURE_2D,Vt,N,$.width,$.height),Mt&&et(T,$,mt,Rt)):e.texImage2D(s.TEXTURE_2D,0,N,$.width,$.height,0,mt,Rt,$.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){ot&&yt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Vt,N,it[0].width,it[0].height,$.depth);for(let st=0,$t=it.length;st<$t;st++)if(q=it[st],T.format!==On)if(mt!==null)if(ot){if(Mt)if(T.layerUpdates.size>0){let Dt=Lu(q.width,q.height,T.format,T.type);for(let St of T.layerUpdates){let Kt=q.data.subarray(St*Dt/q.data.BYTES_PER_ELEMENT,(St+1)*Dt/q.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,st,0,0,St,q.width,q.height,1,mt,Kt)}}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,st,0,0,0,q.width,q.height,$.depth,mt,q.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,st,N,q.width,q.height,$.depth,0,q.data,0,0);else Bt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ot?Mt&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,st,0,0,0,q.width,q.height,$.depth,mt,Rt,q.data):e.texImage3D(s.TEXTURE_2D_ARRAY,st,N,q.width,q.height,$.depth,0,mt,Rt,q.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{ot&&yt&&e.texStorage2D(s.TEXTURE_2D,Vt,N,it[0].width,it[0].height);for(let st=0,$t=it.length;st<$t;st++)q=it[st],T.format!==On?mt!==null?ot?Mt&&e.compressedTexSubImage2D(s.TEXTURE_2D,st,0,0,q.width,q.height,mt,q.data):e.compressedTexImage2D(s.TEXTURE_2D,st,N,q.width,q.height,0,q.data):Bt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ot?Mt&&e.texSubImage2D(s.TEXTURE_2D,st,0,0,q.width,q.height,mt,Rt,q.data):e.texImage2D(s.TEXTURE_2D,st,N,q.width,q.height,0,mt,Rt,q.data)}else if(T.isDataArrayTexture)if(ot){if(yt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Vt,N,$.width,$.height,$.depth),Mt)if(T.layerUpdates.size>0){let st=Lu($.width,$.height,T.format,T.type);for(let $t of T.layerUpdates){let Dt=$.data.subarray($t*st/$.data.BYTES_PER_ELEMENT,($t+1)*st/$.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,$t,$.width,$.height,1,mt,Rt,Dt)}T.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,$.width,$.height,$.depth,mt,Rt,$.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,N,$.width,$.height,$.depth,0,mt,Rt,$.data);else if(T.isData3DTexture)ot?(yt&&e.texStorage3D(s.TEXTURE_3D,Vt,N,$.width,$.height,$.depth),Mt&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,$.width,$.height,$.depth,mt,Rt,$.data)):e.texImage3D(s.TEXTURE_3D,0,N,$.width,$.height,$.depth,0,mt,Rt,$.data);else if(T.isFramebufferTexture){if(yt)if(ot)e.texStorage2D(s.TEXTURE_2D,Vt,N,$.width,$.height);else{let st=$.width,$t=$.height;for(let Dt=0;Dt<Vt;Dt++)e.texImage2D(s.TEXTURE_2D,Dt,N,st,$t,0,mt,Rt,null),st>>=1,$t>>=1}}else if(T.isHTMLTexture){if(typeof s.texElementSubImage2D=="function"){let st=s.canvas;if(st.getAttribute("content")!=="drawable"&&st.setAttribute("content","drawable"),$.hasAttribute("drawable")||$.setAttribute("drawable",""),$.parentNode!==st){st.appendChild($),u.add(T),st.onpaint=Kt=>{let Be=Kt.changedElements;for(let zn of u)Be.includes(zn.image)&&(zn.needsUpdate=!0)},st.requestPaint();return}let $t;try{$t=st.getElementImageDefaultSize($)}catch(Kt){if(Kt.name!=="InvalidStateError")throw Kt;st.requestPaint();return}let Dt=Math.ceil($t.width),St=Math.ceil($t.height);if(Dt===0||St===0)return;(yt||R.__width!==Dt||R.__height!==St)&&(e.texImage2D(s.TEXTURE_2D,0,s.RGBA8,Dt,St,0,s.RGBA,s.UNSIGNED_BYTE,null),R.__width=Dt,R.__height=St),s.texElementSubImage2D(s.TEXTURE_2D,0,0,0,$,{width:Dt,height:St}),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(it.length>0){if(ot&&yt){let st=Yt(it[0]);e.texStorage2D(s.TEXTURE_2D,Vt,N,st.width,st.height)}for(let st=0,$t=it.length;st<$t;st++)q=it[st],ot?Mt&&e.texSubImage2D(s.TEXTURE_2D,st,0,0,mt,Rt,q):e.texImage2D(s.TEXTURE_2D,st,N,mt,Rt,q);T.generateMipmaps=!1}else if(ot){if(yt){let st=Yt($);e.texStorage2D(s.TEXTURE_2D,Vt,N,st.width,st.height)}Mt&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,mt,Rt,$)}else e.texImage2D(s.TEXTURE_2D,0,N,mt,Rt,$);M(T)&&T.mipmapsAutoUpdate===!0&&y(nt),gt.__version=ut.version,T.onUpdate&&T.onUpdate(T)}R.__version=T.version}function pt(R,T,k){if(T.image.length!==6)return;let nt=qt(R,T),Q=T.source;e.bindTexture(s.TEXTURE_CUBE_MAP,R.__webglTexture,s.TEXTURE0+k);let ut=n.get(Q);if(Q.version!==ut.__version||nt===!0){e.activeTexture(s.TEXTURE0+k);let gt=re.getPrimaries(re.workingColorSpace),J=T.colorSpace===Fi?null:re.getPrimaries(T.colorSpace),$=T.colorSpace===Fi||gt===J?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(s.UNPACK_ALIGNMENT,T.unpackAlignment),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,$);let mt=T.isCompressedTexture||T.image[0].isCompressedTexture,Rt=T.image[0]&&T.image[0].isDataTexture,N=[];for(let St=0;St<6;St++)!mt&&!Rt?N[St]=v(T.image[St],!0,i.maxCubemapSize):N[St]=Rt?T.image[St].image:T.image[St],N[St]=zt(T,N[St]);let q=N[0],it=r.convert(T.format,T.colorSpace),ot=r.convert(T.type),yt=b(T.internalFormat,it,ot,T.normalized,T.colorSpace),Mt=T.isVideoTexture!==!0,Vt=ut.__version===void 0||nt===!0,st=Q.dataReady,$t=S(T,q);Et(s.TEXTURE_CUBE_MAP,T);let Dt;if(T.isDepthTexture){if(yt=x(T.format===xi,T.type),Vt)if(Mt)e.texStorage2D(s.TEXTURE_CUBE_MAP,1,yt,q.width,q.height);else for(let St=0;St<6;St++)e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,yt,q.width,q.height,0,it,ot,null)}else if(mt){Mt&&Vt&&e.texStorage2D(s.TEXTURE_CUBE_MAP,$t,yt,q.width,q.height);for(let St=0;St<6;St++){Dt=N[St].mipmaps;for(let Kt=0;Kt<Dt.length;Kt++){let Be=Dt[Kt];T.format!==On?it!==null?Mt?st&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+St,Kt,0,0,Be.width,Be.height,it,Be.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+St,Kt,yt,Be.width,Be.height,0,Be.data):Bt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Mt?st&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+St,Kt,0,0,Be.width,Be.height,it,ot,Be.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+St,Kt,yt,Be.width,Be.height,0,it,ot,Be.data)}}}else{if(Dt=T.mipmaps,Mt&&Vt){Dt.length>0&&$t++;let St=Yt(N[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,$t,yt,St.width,St.height)}for(let St=0;St<6;St++)if(Rt){Mt?st&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,0,0,N[St].width,N[St].height,it,ot,N[St].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,yt,N[St].width,N[St].height,0,it,ot,N[St].data);for(let Kt=0;Kt<Dt.length;Kt++){let zn=Dt[Kt].image[St].image;Mt?st&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+St,Kt+1,0,0,zn.width,zn.height,it,ot,zn.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+St,Kt+1,yt,zn.width,zn.height,0,it,ot,zn.data)}}else{Mt?st&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,0,0,it,ot,N[St]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,yt,it,ot,N[St]);for(let Kt=0;Kt<Dt.length;Kt++){let Be=Dt[Kt];Mt?st&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+St,Kt+1,0,0,it,ot,Be.image[St]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+St,Kt+1,yt,it,ot,Be.image[St])}}}M(T)&&T.mipmapsAutoUpdate===!0&&y(s.TEXTURE_CUBE_MAP),ut.__version=Q.version,T.onUpdate&&T.onUpdate(T)}R.__version=T.version}function vt(R,T,k,nt,Q,ut){let gt=r.convert(k.format,k.colorSpace),J=r.convert(k.type),$=b(k.internalFormat,gt,J,k.normalized,k.colorSpace),mt=n.get(T),Rt=n.get(k);if(Rt.__renderTarget=T,!mt.__hasExternalTextures){let N=Math.max(1,T.width>>ut),q=Math.max(1,T.height>>ut);Q===s.TEXTURE_3D||Q===s.TEXTURE_2D_ARRAY?e.texImage3D(Q,ut,$,N,q,T.depth,0,gt,J,null):e.texImage2D(Q,ut,$,N,q,0,gt,J,null)}e.bindFramebuffer(s.FRAMEBUFFER,R),ht(T)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,nt,Q,Rt.__webglTexture,0,ge(T)):(Q===s.TEXTURE_2D||Q>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,nt,Q,Rt.__webglTexture,ut),e.bindFramebuffer(s.FRAMEBUFFER,null)}function Jt(R,T,k){if(s.bindRenderbuffer(s.RENDERBUFFER,R),T.depthBuffer){let nt=T.depthTexture,Q=nt&&nt.isDepthTexture?nt.type:null,ut=x(T.stencilBuffer,Q),gt=T.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;ht(T)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ge(T),ut,T.width,T.height):k?s.renderbufferStorageMultisample(s.RENDERBUFFER,ge(T),ut,T.width,T.height):s.renderbufferStorage(s.RENDERBUFFER,ut,T.width,T.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,gt,s.RENDERBUFFER,R)}else{let nt=T.textures;for(let Q=0;Q<nt.length;Q++){let ut=nt[Q],gt=r.convert(ut.format,ut.colorSpace),J=r.convert(ut.type),$=b(ut.internalFormat,gt,J,ut.normalized,ut.colorSpace);ht(T)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ge(T),$,T.width,T.height):k?s.renderbufferStorageMultisample(s.RENDERBUFFER,ge(T),$,T.width,T.height):s.renderbufferStorage(s.RENDERBUFFER,$,T.width,T.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Ut(R,T,k){let nt=T.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(s.FRAMEBUFFER,R),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let Q=n.get(T.depthTexture);Q.__renderTarget=T;let ut=nt?T.depthTexture.image[0]:T.depthTexture.image;(!Q.__webglTexture||ut.width!==T.width||ut.height!==T.height)&&(ut.width=T.width,ut.height=T.height,T.depthTexture.needsUpdate=!0),nt?ft(T.depthTexture,0):dt(T.depthTexture,0);let gt=Q.__webglTexture,J=ge(T),$=nt?s.TEXTURE_CUBE_MAP_POSITIVE_X+k:s.TEXTURE_2D,mt=T.depthTexture.format===xi?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(T.depthTexture.format===hi)ht(T)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,mt,$,gt,0,J):s.framebufferTexture2D(s.FRAMEBUFFER,mt,$,gt,0);else if(T.depthTexture.format===xi)ht(T)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,mt,$,gt,0,J):s.framebufferTexture2D(s.FRAMEBUFFER,mt,$,gt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function te(R){let T=n.get(R),k=R.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==R.depthTexture){let nt=R.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),nt){let Q=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,nt.removeEventListener("dispose",Q)};nt.addEventListener("dispose",Q),T.__depthDisposeCallback=Q}T.__boundDepthTexture=nt}if(R.depthTexture&&!T.__autoAllocateDepthBuffer)if(k)for(let nt=0;nt<6;nt++)Ut(T.__webglFramebuffer[nt],R,nt);else R.texture.mipmaps.length>0?Ut(T.__webglFramebuffer[0],R,0):Ut(T.__webglFramebuffer,R,0);else if(k){T.__webglDepthbuffer=[];for(let nt=0;nt<6;nt++)if(e.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer[nt]),T.__webglDepthbuffer[nt]===void 0)T.__webglDepthbuffer[nt]=s.createRenderbuffer(),Jt(T.__webglDepthbuffer[nt],R,!1);else{let Q=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ut=T.__webglDepthbuffer[nt];s.bindRenderbuffer(s.RENDERBUFFER,ut),s.framebufferRenderbuffer(s.FRAMEBUFFER,Q,s.RENDERBUFFER,ut)}}else if(R.texture.mipmaps.length>0?e.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer[0]):e.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=s.createRenderbuffer(),Jt(T.__webglDepthbuffer,R,!1);else{let Q=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ut=T.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,ut),s.framebufferRenderbuffer(s.FRAMEBUFFER,Q,s.RENDERBUFFER,ut)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function ie(R,T,k){let nt=n.get(R);T!==void 0&&vt(nt.__webglFramebuffer,R,R.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),k!==void 0&&te(R)}function ce(R){let T=R.texture,k=n.get(R),nt=n.get(T);R.addEventListener("dispose",U),E(R);let Q=R.textures,ut=R.isWebGLCubeRenderTarget===!0,gt=Q.length>1;if(gt||(nt.__webglTexture===void 0&&(nt.__webglTexture=s.createTexture()),nt.__version=T.version,a.memory.textures++),ut){k.__webglFramebuffer=[];for(let J=0;J<6;J++)if(T.mipmaps.length>0){k.__webglFramebuffer[J]=[];for(let $=0;$<T.mipmaps.length;$++)k.__webglFramebuffer[J][$]=s.createFramebuffer()}else k.__webglFramebuffer[J]=s.createFramebuffer()}else{if(T.mipmaps.length>0){k.__webglFramebuffer=[];for(let J=0;J<T.mipmaps.length;J++)k.__webglFramebuffer[J]=s.createFramebuffer()}else k.__webglFramebuffer=s.createFramebuffer();if(gt)for(let J=0,$=Q.length;J<$;J++){let mt=n.get(Q[J]);mt.__webglTexture===void 0&&(mt.__webglTexture=s.createTexture(),a.memory.textures++)}if(R.samples>0&&ht(R)===!1){k.__webglMultisampledFramebuffer=s.createFramebuffer(),k.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let J=0;J<Q.length;J++){let $=Q[J];k.__webglColorRenderbuffer[J]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,k.__webglColorRenderbuffer[J]);let mt=r.convert($.format,$.colorSpace),Rt=r.convert($.type),N=b($.internalFormat,mt,Rt,$.normalized,$.colorSpace,R.isXRRenderTarget===!0),q=ge(R);s.renderbufferStorageMultisample(s.RENDERBUFFER,q,N,R.width,R.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+J,s.RENDERBUFFER,k.__webglColorRenderbuffer[J])}s.bindRenderbuffer(s.RENDERBUFFER,null),R.depthBuffer&&(k.__webglDepthRenderbuffer=s.createRenderbuffer(),Jt(k.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(ut){e.bindTexture(s.TEXTURE_CUBE_MAP,nt.__webglTexture),Et(s.TEXTURE_CUBE_MAP,T);for(let J=0;J<6;J++)if(T.mipmaps.length>0)for(let $=0;$<T.mipmaps.length;$++)vt(k.__webglFramebuffer[J][$],R,T,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+J,$);else vt(k.__webglFramebuffer[J],R,T,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+J,0);M(T)?y(s.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}else if(gt){for(let J=0,$=Q.length;J<$;J++){let mt=Q[J],Rt=n.get(mt),N=s.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(N=R.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(N,Rt.__webglTexture),Et(N,mt),vt(k.__webglFramebuffer,R,mt,s.COLOR_ATTACHMENT0+J,N,0),M(mt)&&y(N)}e.unbindTexture()}else{let J=s.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(J=R.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(J,nt.__webglTexture),Et(J,T),T.mipmaps.length>0)for(let $=0;$<T.mipmaps.length;$++)vt(k.__webglFramebuffer[$],R,T,s.COLOR_ATTACHMENT0,J,$);else vt(k.__webglFramebuffer,R,T,s.COLOR_ATTACHMENT0,J,0);M(T)?y(J):T.mipmaps.length>0&&s.texParameteri(J,s.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}R.depthBuffer&&te(R)}function O(R){let T=R.textures;for(let k=0,nt=T.length;k<nt;k++){let Q=T[k];if(M(Q)&&Q.mipmapsAutoUpdate===!0){let ut=w(R),gt=n.get(Q).__webglTexture;e.bindTexture(ut,gt),y(ut),e.unbindTexture()}}}let Oe=[];function ee(R){if(R.samples>0){if(ht(R)===!1){let T=R.textures,k=R.width,nt=R.height,Q=s.COLOR_BUFFER_BIT,ut=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,gt=n.get(R),J=T.length>1;if(J)for(let mt=0;mt<T.length;mt++)e.bindFramebuffer(s.FRAMEBUFFER,gt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+mt,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,gt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+mt,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,gt.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?e.bindFramebuffer(s.DRAW_FRAMEBUFFER,gt.__webglFramebuffer[0]):e.bindFramebuffer(s.DRAW_FRAMEBUFFER,gt.__webglFramebuffer);for(let mt=0;mt<T.length;mt++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(Q|=s.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(Q|=s.STENCIL_BUFFER_BIT)),J){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,gt.__webglColorRenderbuffer[mt]);let Rt=n.get(T[mt]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,Rt,0)}s.blitFramebuffer(0,0,k,nt,0,0,k,nt,Q,s.NEAREST),l===!0&&(Oe.length=0,Oe.push(s.COLOR_ATTACHMENT0+mt),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&Oe.push(ut),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Oe))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),J)for(let mt=0;mt<T.length;mt++){e.bindFramebuffer(s.FRAMEBUFFER,gt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+mt,s.RENDERBUFFER,gt.__webglColorRenderbuffer[mt]);let Rt=n.get(T[mt]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,gt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+mt,s.TEXTURE_2D,Rt,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,gt.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&l){let T=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[T])}}}function ge(R){return Math.min(i.maxSamples,R.samples)}function ht(R){let T=n.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function De(R){let T=a.render.frame;h.get(R)!==T&&(h.set(R,T),R.update())}function zt(R,T){let k=R.colorSpace,nt=R.format,Q=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||k!==aa&&k!==Fi&&(re.getTransfer(k)===fe?(nt!==On||Q!==_n)&&Bt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):kt("WebGLTextures: Unsupported texture color space:",k)),T}function Yt(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=Xt,this.resetTextureUnits=j,this.getTextureUnits=lt,this.setTextureUnits=At,this.setTexture2D=dt,this.setTexture2DArray=bt,this.setTexture3D=Nt,this.setTextureCube=ft,this.rebindTextures=ie,this.setupRenderTarget=ce,this.updateRenderTargetMipmap=O,this.updateMultisampleRenderTarget=ee,this.setupDepthRenderbuffer=te,this.setupFrameBufferTexture=vt,this.useMultisampledRTT=ht,this.dispose=B}function p1(s,t){function e(n,i=Fi){let r,a=re.getTransfer(i);if(n===_n)return s.UNSIGNED_BYTE;if(n===Ol)return s.UNSIGNED_SHORT_4_4_4_4;if(n===Bl)return s.UNSIGNED_SHORT_5_5_5_1;if(n===_u)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===xu)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===mu)return s.BYTE;if(n===gu)return s.SHORT;if(n===wr)return s.UNSIGNED_SHORT;if(n===Fl)return s.INT;if(n===Qn)return s.UNSIGNED_INT;if(n===xn)return s.FLOAT;if(n===jn)return s.HALF_FLOAT;if(n===vu)return s.ALPHA;if(n===yu)return s.RGB;if(n===On)return s.RGBA;if(n===hi)return s.DEPTH_COMPONENT;if(n===xi)return s.DEPTH_STENCIL;if(n===zl)return s.RED;if(n===kl)return s.RED_INTEGER;if(n===ss)return s.RG;if(n===Vl)return s.RG_INTEGER;if(n===Gl)return s.RGBA_INTEGER;if(n===za||n===ka||n===Va||n===Ga)if(a===fe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===za)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ka)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Va)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ga)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===za)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ka)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Va)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ga)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Hl||n===Wl||n===Xl||n===ql)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Hl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Wl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Xl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ql)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Yl||n===Zl||n===Jl||n===$l||n===Kl||n===Ha||n===Ql)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Yl||n===Zl)return a===fe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Jl)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===$l)return r.COMPRESSED_R11_EAC;if(n===Kl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Ha)return r.COMPRESSED_RG11_EAC;if(n===Ql)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===jl||n===tc||n===ec||n===nc||n===ic||n===sc||n===rc||n===ac||n===oc||n===lc||n===cc||n===hc||n===uc||n===dc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===jl)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===tc)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ec)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===nc)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ic)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===sc)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===rc)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ac)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===oc)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===lc)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===cc)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===hc)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===uc)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===dc)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===fc||n===pc||n===mc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===fc)return a===fe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===pc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===mc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===gc||n===_c||n===Wa||n===xc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===gc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===_c)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Wa)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===xc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Is?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:e}}var m1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,g1=`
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

}`,Yu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new _a(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new mi({vertexShader:m1,fragmentShader:g1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ue(new pi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Zu=class extends ui{constructor(t,e){super();let n=this,i=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,m=null,_=typeof XRWebGLBinding<"u",p=new Yu,g={},v=e.getContextAttributes(),M=null,y=null,w=[],b=[],x=new at,S=null,E=null,C=new Ve;C.viewport=new he;let L=new Ve;L.viewport=new he;let U=[C,L],D=new Il,P=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let dt=w[Y];return dt===void 0&&(dt=new fr,w[Y]=dt),dt.getTargetRaySpace()},this.getControllerGrip=function(Y){let dt=w[Y];return dt===void 0&&(dt=new fr,w[Y]=dt),dt.getGripSpace()},this.getHand=function(Y){let dt=w[Y];return dt===void 0&&(dt=new fr,w[Y]=dt),dt.getHandSpace()};function H(Y){let dt=b.indexOf(Y.inputSource);if(dt===-1)return;let bt=w[dt];bt!==void 0&&(bt.update(Y.inputSource,Y.frame,c||a),bt.dispatchEvent({type:Y.type,data:Y.inputSource}))}function z(){i.removeEventListener("select",H),i.removeEventListener("selectstart",H),i.removeEventListener("selectend",H),i.removeEventListener("squeeze",H),i.removeEventListener("squeezestart",H),i.removeEventListener("squeezeend",H),i.removeEventListener("end",z),i.removeEventListener("inputsourceschange",Z);for(let Y=0;Y<w.length;Y++){let dt=b[Y];dt!==null&&(b[Y]=null,w[Y].disconnect(dt))}P=null,B=null,p.reset();for(let Y in g)delete g[Y];if(t.setRenderTarget(M),f=null,d=null,u=null,i=null,y=null,Xt.stop(),n.isPresenting=!1,t.setPixelRatio(S),t.setSize(x.width,x.height,!1),E!==null){let Y=E.camera;Y.fov=E.fov,Y.zoom=E.zoom,Y.updateProjectionMatrix(),E=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,n.isPresenting===!0&&Bt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){o=Y,n.isPresenting===!0&&Bt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Y){c=Y},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&_&&(u=new XRWebGLBinding(i,e)),u},this.getFrame=function(){return m},this.getSession=function(){return i},this.setSession=async function(Y){if(i=Y,i!==null){if(M=t.getRenderTarget(),i.addEventListener("select",H),i.addEventListener("selectstart",H),i.addEventListener("selectend",H),i.addEventListener("squeeze",H),i.addEventListener("squeezestart",H),i.addEventListener("squeezeend",H),i.addEventListener("end",z),i.addEventListener("inputsourceschange",Z),v.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(x),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let bt=null,Nt=null,ft=null;v.depth&&(ft=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,bt=v.stencil?xi:hi,Nt=v.stencil?Is:Qn);let tt={colorFormat:e.RGBA8,depthFormat:ft,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(tt),i.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),y=new An(d.textureWidth,d.textureHeight,{format:On,type:_n,depthTexture:new Di(d.textureWidth,d.textureHeight,Nt,void 0,void 0,void 0,void 0,void 0,void 0,bt),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let bt={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(i,e,bt),i.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new An(f.framebufferWidth,f.framebufferHeight,{format:On,type:_n,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await i.requestReferenceSpace(o),Xt.setContext(i),Xt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function Z(Y){for(let dt=0;dt<Y.removed.length;dt++){let bt=Y.removed[dt],Nt=b.indexOf(bt);Nt>=0&&(b[Nt]=null,w[Nt].disconnect(bt))}for(let dt=0;dt<Y.added.length;dt++){let bt=Y.added[dt],Nt=b.indexOf(bt);if(Nt===-1){for(let tt=0;tt<w.length;tt++)if(tt>=b.length){b.push(bt),Nt=tt;break}else if(b[tt]===null){b[tt]=bt,Nt=tt;break}if(Nt===-1)break}let ft=w[Nt];ft&&ft.connect(bt)}}function W(Y,dt){dt===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(dt.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(i===null)return;let dt=Y.near,bt=Y.far;p.texture!==null&&(p.depthNear>0&&(dt=p.depthNear),p.depthFar>0&&(bt=p.depthFar)),D.near=L.near=C.near=dt,D.far=L.far=C.far=bt,(P!==D.near||B!==D.far)&&(i.updateRenderState({depthNear:D.near,depthFar:D.far}),P=D.near,B=D.far),D.layers.mask=Y.layers.mask|6,C.layers.mask=D.layers.mask&-5,L.layers.mask=D.layers.mask&-3;let Nt=Y.parent,ft=D.cameras;W(D,Nt);for(let tt=0;tt<ft.length;tt++)W(ft[tt],Nt);D.projectionMatrix.copy(C.projectionMatrix),D.projectionMatrixInverse.copy(C.projectionMatrixInverse),E===null&&Y.isPerspectiveCamera&&(E={camera:Y,fov:Y.fov,zoom:Y.zoom}),j(Y,D,Nt)};function j(Y,dt,bt){bt===null?Y.matrix.copy(dt.matrixWorld):(Y.matrix.copy(bt.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(dt.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(dt.projectionMatrix),Y.projectionMatrixInverse.copy(dt.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=ur*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(Y){l=Y,d!==null&&(d.fixedFoveation=Y),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Y)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(D)},this.getCameraTexture=function(Y){return g[Y]};let lt=null;function At(Y,dt){if(h=dt.getViewerPose(c||a),m=dt,h!==null){let bt=h.views;f!==null&&(t.setRenderTargetFramebuffer(y,f.framebuffer),t.setRenderTarget(y));let Nt=!1;bt.length!==D.cameras.length&&(D.cameras.length=0,Nt=!0);for(let ct=0;ct<bt.length;ct++){let Et=bt[ct],qt=null;if(f!==null)qt=f.getViewport(Et);else{let et=u.getViewSubImage(d,Et);qt=et.viewport,ct===0&&(t.setRenderTargetTextures(y,et.colorTexture,et.depthStencilTexture),t.setRenderTarget(y))}let K=U[ct];K===void 0&&(K=new Ve,K.layers.enable(ct),K.viewport=new he,U[ct]=K),K.matrix.fromArray(Et.transform.matrix),K.matrix.decompose(K.position,K.quaternion,K.scale),K.projectionMatrix.fromArray(Et.projectionMatrix),K.projectionMatrixInverse.copy(K.projectionMatrix).invert(),K.viewport.set(qt.x,qt.y,qt.width,qt.height),ct===0&&(D.matrix.copy(K.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),Nt===!0&&D.cameras.push(K)}let ft=i.enabledFeatures;if(ft&&ft.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&_){u=n.getBinding();let ct=u.getDepthInformation(bt[0]);ct&&ct.isValid&&ct.texture&&p.init(ct,i.renderState)}if(ft&&ft.includes("camera-access")&&_){t.state.unbindTexture(),u=n.getBinding();for(let ct=0;ct<bt.length;ct++){let Et=bt[ct].camera;if(Et){let qt=g[Et];qt||(qt=new _a,g[Et]=qt);let K=u.getCameraImage(Et);qt.sourceTexture=K}}}}for(let bt=0;bt<w.length;bt++){let Nt=b[bt],ft=w[bt];Nt!==null&&ft!==void 0&&ft.update(Nt,dt,c||a)}lt&&lt(Y,dt),dt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:dt}),m=null}let Xt=new mm;Xt.setAnimationLoop(At),this.setAnimationLoop=function(Y){lt=Y},this.dispose=function(){}}},_1=new Wt,Tm=new Zt;Tm.set(-1,0,0,0,1,0,0,0,1);function x1(s,t){function e(p,g){p.matrixAutoUpdate===!0&&p.updateMatrix(),g.value.copy(p.matrix)}function n(p,g){g.color.getRGB(p.fogColor.value,Ru(s)),g.isFog?(p.fogNear.value=g.near,p.fogFar.value=g.far):g.isFogExp2&&(p.fogDensity.value=g.density)}function i(p,g,v,M,y){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(p,g):g.isMeshLambertMaterial?(r(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(p,g),u(p,g)):g.isMeshPhongMaterial?(r(p,g),h(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(p,g),d(p,g),g.isMeshPhysicalMaterial&&f(p,g,y)):g.isMeshMatcapMaterial?(r(p,g),m(p,g)):g.isMeshDepthMaterial?r(p,g):g.isMeshDistanceMaterial?(r(p,g),_(p,g)):g.isMeshNormalMaterial?r(p,g):g.isLineBasicMaterial?(a(p,g),g.isLineDashedMaterial&&o(p,g)):g.isPointsMaterial?l(p,g,v,M):g.isSpriteMaterial?c(p,g):g.isShadowMaterial?(p.color.value.copy(g.color),p.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(p,g){p.opacity.value=g.opacity,g.color&&p.diffuse.value.copy(g.color),g.emissive&&p.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(p.map.value=g.map,e(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.bumpMap&&(p.bumpMap.value=g.bumpMap,e(g.bumpMap,p.bumpMapTransform),p.bumpScale.value=g.bumpScale,g.side===en&&(p.bumpScale.value*=-1)),g.normalMap&&(p.normalMap.value=g.normalMap,e(g.normalMap,p.normalMapTransform),p.normalScale.value.copy(g.normalScale),g.side===en&&p.normalScale.value.negate()),g.displacementMap&&(p.displacementMap.value=g.displacementMap,e(g.displacementMap,p.displacementMapTransform),p.displacementScale.value=g.displacementScale,p.displacementBias.value=g.displacementBias),g.emissiveMap&&(p.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,p.emissiveMapTransform)),g.specularMap&&(p.specularMap.value=g.specularMap,e(g.specularMap,p.specularMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest);let v=t.get(g),M=v.envMap,y=v.envMapRotation;M&&(p.envMap.value=M,p.envMapRotation.value.setFromMatrix4(_1.makeRotationFromEuler(y)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(Tm),p.reflectivity.value=g.reflectivity,p.ior.value=g.ior,p.refractionRatio.value=g.refractionRatio),g.lightMap&&(p.lightMap.value=g.lightMap,p.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,p.lightMapTransform)),g.aoMap&&(p.aoMap.value=g.aoMap,p.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,p.aoMapTransform))}function a(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,g.map&&(p.map.value=g.map,e(g.map,p.mapTransform))}function o(p,g){p.dashSize.value=g.dashSize,p.totalSize.value=g.dashSize+g.gapSize,p.scale.value=g.scale}function l(p,g,v,M){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.size.value=g.size*v,p.scale.value=M*.5,g.map&&(p.map.value=g.map,e(g.map,p.uvTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function c(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.rotation.value=g.rotation,g.map&&(p.map.value=g.map,e(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function h(p,g){p.specular.value.copy(g.specular),p.shininess.value=Math.max(g.shininess,1e-4)}function u(p,g){g.gradientMap&&(p.gradientMap.value=g.gradientMap)}function d(p,g){p.metalness.value=g.metalness,g.metalnessMap&&(p.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,p.metalnessMapTransform)),p.roughness.value=g.roughness,g.roughnessMap&&(p.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,p.roughnessMapTransform)),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)}function f(p,g,v){p.ior.value=g.ior,g.diffuseRoughness>0&&(p.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),g.sheen>0&&(p.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),p.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(p.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,p.sheenColorMapTransform)),g.sheenRoughnessMap&&(p.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,p.sheenRoughnessMapTransform))),g.clearcoat>0&&(p.clearcoat.value=g.clearcoat,p.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(p.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,p.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(p.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===en&&p.clearcoatNormalScale.value.negate())),g.dispersion>0&&(p.dispersion.value=g.dispersion),g.retroreflectivity>0&&(p.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(p.iridescence.value=g.iridescence,p.iridescenceIOR.value=g.iridescenceIOR,p.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(p.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,p.iridescenceMapTransform)),g.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),g.transmission>0&&(p.transmission.value=g.transmission,p.transmissionSamplerMap.value=v.texture,p.transmissionSamplerSize.value.set(v.width,v.height),g.transmissionMap&&(p.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,p.transmissionMapTransform)),p.thickness.value=g.thickness,g.thicknessMap&&(p.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=g.attenuationDistance,p.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(p.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(p.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=g.specularIntensity,p.specularColor.value.copy(g.specularColor),g.specularColorMap&&(p.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,p.specularColorMapTransform)),g.specularIntensityMap&&(p.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,p.specularIntensityMapTransform))}function m(p,g){g.matcap&&(p.matcap.value=g.matcap)}function _(p,g){let v=t.get(g).light;p.referencePosition.value.setFromMatrixPosition(v.matrixWorld),p.nearDistance.value=v.shadow.camera.near,p.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function v1(s,t,e,n){let i={},r={};function a(v,M){let y=M.program;n.uniformBlockBinding(v,y,i[v.id])}function o(v,M){let y=i[v.id];y===void 0&&(m(v),y=l(v),i[v.id]=y,v.addEventListener("dispose",p));let w=M.program;n.updateUBOMapping(v,w);let b=t.render.frame;r[v.id]!==b&&(c(v),r[v.id]=b)}function l(v){let M=s.createBuffer(),y=v.__size,w=v.usage;return s.bindBuffer(s.UNIFORM_BUFFER,M),s.bufferData(s.UNIFORM_BUFFER,y,w),s.bindBuffer(s.UNIFORM_BUFFER,null),M}function c(v){let M=i[v.id],y=v.uniforms,w=v.__cache;s.bindBuffer(s.UNIFORM_BUFFER,M);for(let b=0,x=y.length;b<x;b++){let S=y[b];if(Array.isArray(S))for(let E=0,C=S.length;E<C;E++)h(S[E],b,E,w);else h(S,b,0,w)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function h(v,M,y,w){if(d(v,M,y,w)===!0){let b=v.__offset,x=v.value;if(Array.isArray(x)){let S=0;for(let E=0;E<x.length;E++){let C=x[E],L=_(C,!0);u(C,v.__data,S),S+=L.storage/Float32Array.BYTES_PER_ELEMENT}}else u(x,v.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,b,v.__data)}}function u(v,M,y){typeof v=="number"||typeof v=="boolean"?M[y]=v:v.isMatrix3?(M[y]=v.elements[0],M[y+1]=v.elements[1],M[y+2]=v.elements[2],M[y+3]=0,M[y+4]=v.elements[3],M[y+5]=v.elements[4],M[y+6]=v.elements[5],M[y+7]=0,M[y+8]=v.elements[6],M[y+9]=v.elements[7],M[y+10]=v.elements[8],M[y+11]=0):ArrayBuffer.isView(v)?M.set(v.subarray(0,M.length-y),y):v.toArray(M,y)}function d(v,M,y,w){let b=v.value,x=M+"_"+y;if(Array.isArray(b)){w[x]===void 0&&(w[x]=[]);let S=w[x],E=!1;for(let C=0;C<b.length;C++)f(b[C],S,C)===!0&&(E=!0);return E}return f(b,w,x)}function f(v,M,y){if(M[y]===void 0)return typeof v=="number"||typeof v=="boolean"?M[y]=v:ArrayBuffer.isView(v)?M[y]=v.slice():M[y]=v.clone(),!0;{let w=M[y];if(typeof v=="number"||typeof v=="boolean"){if(w!==v)return M[y]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(w.equals(v)===!1)return w.copy(v),!0}}return!1}function m(v){let M=v.uniforms,y=0,w=16;for(let x=0,S=M.length;x<S;x++){let E=Array.isArray(M[x])?M[x]:[M[x]];for(let C=0,L=E.length;C<L;C++){let U=E[C],D=Array.isArray(U.value)?U.value:[U.value],P=Array.isArray(M[x])||Array.isArray(U.value),B=y;for(let z=0,Z=D.length;z<Z;z++){let W=D[z],j=_(W,P),lt=y%w,At=lt%j.boundary,Xt=lt+At;y+=At,Xt!==0&&w-Xt<j.storage&&(y+=w-Xt),z===0&&(B=y),y+=j.storage}let H=U.type==="int"?Int32Array:U.type==="uint"?Uint32Array:Float32Array;U.__data=new H((y-B)/Float32Array.BYTES_PER_ELEMENT),U.__offset=B}}let b=y%w;return b>0&&(y+=w-b),v.__size=y,v.__cache={},this}function _(v,M){let y={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(y.boundary=4,y.storage=4):v.isVector2?(y.boundary=8,y.storage=8):v.isVector3||v.isColor?(y.boundary=16,y.storage=12):v.isVector4?(y.boundary=16,y.storage=16):v.isMatrix3?(y.boundary=16,y.storage=48):v.isMatrix4?(y.boundary=16,y.storage=64):v.isTexture?Bt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(y.boundary=16,y.storage=v.byteLength):Bt("WebGLRenderer: Unsupported uniform value type.",v),M===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function p(v){let M=v.target;M.removeEventListener("dispose",p),s.deleteBuffer(i[M.id]),delete i[M.id],delete r[M.id]}function g(){for(let v in i)s.deleteBuffer(i[v]);i={},r={}}return{bind:a,update:o,dispose:g}}var y1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),vi=null;function M1(){return vi===null&&(vi=new _r(y1,16,16,ss,jn),vi.name="DFG_LUT",vi.minFilter=un,vi.magFilter=un,vi.wrapS=oi,vi.wrapT=oi,vi.generateMipmaps=!1,vi.needsUpdate=!0),vi}var as=class{constructor(t={}){let{canvas:e=Np(),context:n=null,depth:i=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=_n}=t;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=a;let _=f,p=new Set([Gl,Vl,kl]),g=new Set([_n,Qn,wr,Is,Ol,Bl]),v=new Uint32Array(4),M=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[],intensity:[]},w=null,b=null,x=[],S=[],E=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=_i,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,L=!1,U=null,D=null,P=null,B=null;this._outputColorSpace=Ae;let H=0,z=0,Z=null,W=-1,j=null,lt=new he,At=new he,Xt=null,Y=new Gt(0),dt=0,bt=e.width,Nt=e.height,ft=1,tt=null,Ct=null,ct=new he(0,0,bt,Nt),Et=new he(0,0,bt,Nt),qt=!1,K=new Ji,et=new ul,rt=!1,pt=!1,vt=new Wt,Jt=new I,Ut=new he,te={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ie=!1;function ce(){return Z===null?ft:1}let O=n;function Oe(A,F){return e.getContext(A,F)}let ee,ge,ht,De,zt,Yt,R,T,k,nt,Q,ut,gt,J,$,mt,Rt,N,q,it,ot,yt,Mt;try{let A={alpha:!0,depth:i,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",$t,!1),e.addEventListener("webglcontextrestored",Dt,!1),e.addEventListener("webglcontextcreationerror",St,!1),O===null){let F="webgl2";if(O=Oe(F,A),O===null)throw Oe(F)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Vt()}catch(A){throw e.removeEventListener("webglcontextlost",$t,!1),e.removeEventListener("webglcontextrestored",Dt,!1),e.removeEventListener("webglcontextcreationerror",St,!1),kt("WebGLRenderer: "+A.message),A}function Vt(){ee=new Ly(O),ee.init(),ot=new p1(O,ee),ge=new My(O,ee,t,ot),ht=new d1(O,ee),ge.reversedDepthBuffer&&d&&ht.buffers.depth.setReversed(!0),D=O.createFramebuffer(),P=O.createFramebuffer(),B=O.createFramebuffer(),De=new Uy(O),zt=new QM,Yt=new f1(O,ee,ht,zt,ge,ot,De),R=new Iy(C),T=new N_(O),yt=new vy(O,T),k=new Dy(O,T,De,yt),nt=new Oy(O,k,T,yt,De),N=new Fy(O,ge,Yt),$=new Sy(zt),Q=new KM(C,R,ee,ge,yt,$),ut=new x1(C,zt),gt=new t1,J=new a1(ee),Rt=new xy(C,R,ht,nt,m,l),mt=new u1(C,nt,ge),Mt=new v1(O,De,ge,ht),q=new yy(O,ee,De),it=new Ny(O,ee,De),De.programs=Q.programs,C.capabilities=ge,C.extensions=ee,C.properties=zt,C.renderLists=gt,C.shadowMap=mt,C.state=ht,C.info=De}_!==_n&&(E=new zy(_,e.width,e.height,o,i,r));let st=new Zu(C,O);this.xr=st,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){let A=ee.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=ee.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return ft},this.setPixelRatio=function(A){A===void 0||A===ft||(ft=A,this.setSize(bt,Nt,!1))},this.getSize=function(A){return A.set(bt,Nt)},this.setSize=function(A,F,X=!0){if(st.isPresenting){Bt("WebGLRenderer: Can't change size while VR device is presenting.");return}bt=A,Nt=F,e.width=Math.floor(A*ft),e.height=Math.floor(F*ft),X===!0&&(e.style.width=A+"px",e.style.height=F+"px"),E!==null&&E.setSize(e.width,e.height),this.setViewport(0,0,A,F)},this.getDrawingBufferSize=function(A){return A.set(bt*ft,Nt*ft).floor()},this.setDrawingBufferSize=function(A,F,X){bt=A,Nt=F,ft=X,e.width=Math.floor(A*X),e.height=Math.floor(F*X),E!==null&&E.setSize(e.width,e.height),this.setViewport(0,0,A,F)},this.setEffects=function(A){if(_===_n){kt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let F=0;F<A.length;F++)if(A[F].isOutputPass===!0){Bt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}E.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(lt)},this.getViewport=function(A){return A.copy(ct)},this.setViewport=function(A,F,X,V){A.isVector4?ct.set(A.x,A.y,A.z,A.w):ct.set(A,F,X,V),ht.viewport(lt.copy(ct).multiplyScalar(ce()).round())},this.getScissor=function(A){return A.copy(Et)},this.setScissor=function(A,F,X,V){A.isVector4?Et.set(A.x,A.y,A.z,A.w):Et.set(A,F,X,V),ht.scissor(At.copy(Et).multiplyScalar(ce()).round())},this.getScissorTest=function(){return qt},this.setScissorTest=function(A){ht.setScissorTest(qt=A)},this.setOpaqueSort=function(A){tt=A},this.setTransparentSort=function(A){Ct=A},this.getClearColor=function(A){return A.copy(Rt.getClearColor())},this.setClearColor=function(){Rt.setClearColor(...arguments)},this.getClearAlpha=function(){return Rt.getClearAlpha()},this.setClearAlpha=function(){Rt.setClearAlpha(...arguments)},this.clear=function(A=!0,F=!0,X=!0){let V=0;if(A){let G=!1;if(Z!==null){let _t=Z.texture.format;G=p.has(_t)}if(G){let _t=Z.texture.type,Pt=g.has(_t),xt=Rt.getClearColor(),Tt=Rt.getClearAlpha(),Ot=xt.r,Ht=xt.g,se=xt.b;Pt?(v[0]=Ot,v[1]=Ht,v[2]=se,v[3]=Tt,O.clearBufferuiv(O.COLOR,0,v)):(M[0]=Ot,M[1]=Ht,M[2]=se,M[3]=Tt,O.clearBufferiv(O.COLOR,0,M))}else V|=O.COLOR_BUFFER_BIT}F&&(V|=O.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),X&&(V|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),V!==0&&O.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),U=A},this.dispose=function(){e.removeEventListener("webglcontextlost",$t,!1),e.removeEventListener("webglcontextrestored",Dt,!1),e.removeEventListener("webglcontextcreationerror",St,!1),E!==null&&E.dispose(),Rt.dispose(),gt.dispose(),J.dispose(),Yt.dispose(),zt.dispose(),R.dispose(),nt.dispose(),k.dispose(),yt.dispose(),Mt.dispose(),Q.dispose(),st.dispose(),st.removeEventListener("sessionstart",fd),st.removeEventListener("sessionend",pd),hs.stop()};function $t(A){A.preventDefault(),Tu("WebGLRenderer: Context Lost."),L=!0}function Dt(){Tu("WebGLRenderer: Context Restored."),L=!1;let A=De.autoReset,F=mt.enabled,X=mt.autoUpdate,V=mt.needsUpdate,G=mt.type;Vt(),De.autoReset=A,mt.enabled=F,mt.autoUpdate=X,mt.needsUpdate=V,mt.type=G}function St(A){kt("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function Kt(A){let F=A.target;F.removeEventListener("dispose",Kt),Be(F)}function Be(A){zn(A),zt.remove(A)}function zn(A){let F=zt.get(A).programs;F!==void 0&&(F.forEach(function(X){Q.releaseProgram(X)}),(A.isShaderMaterial||A.isNodeMaterial)&&Q.releaseShaderCache(A))}this.renderBufferDirect=function(A,F,X,V,G,_t){F===null&&(F=te);let Pt=G.isMesh&&G.matrixWorld.determinantAffine()<0,xt=jm(A,F,X,V,G);ht.setMaterial(V,Pt);let Tt=X.index,Ot=1;if(V.wireframe===!0){if(Tt=k.getWireframeAttribute(X),Tt===void 0)return;Ot=2}let Ht=X.drawRange,se=X.attributes.position,Lt=Ht.start*Ot,ne=(Ht.start+Ht.count)*Ot;_t!==null&&(Lt=Math.max(Lt,_t.start*Ot),ne=Math.min(ne,(_t.start+_t.count)*Ot)),Tt!==null?(Lt=Math.max(Lt,0),ne=Math.min(ne,Tt.count)):se!=null&&(Lt=Math.max(Lt,0),ne=Math.min(ne,se.count));let Ne=ne-Lt;if(Ne<0||Ne===1/0)return;yt.setup(G,V,xt,X,Tt);let ye,_e=q;if(Tt!==null&&(ye=T.get(Tt),_e=it,_e.setIndex(ye)),G.isMesh)V.wireframe===!0?(ht.setLineWidth(V.wireframeLinewidth*ce()),_e.setMode(O.LINES)):_e.setMode(O.TRIANGLES);else if(G.isLine){let nn=V.linewidth;nn===void 0&&(nn=1),ht.setLineWidth(nn*ce()),G.isLineSegments?_e.setMode(O.LINES):G.isLineLoop?_e.setMode(O.LINE_LOOP):_e.setMode(O.LINE_STRIP)}else G.isPoints?_e.setMode(O.POINTS):G.isSprite&&_e.setMode(O.TRIANGLES);if(G.isBatchedMesh)if(ee.get("WEBGL_multi_draw"))_e.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else{let nn=G._multiDrawStarts,It=G._multiDrawCounts,hn=G._multiDrawCount,de=Tt?T.get(Tt).bytesPerElement:1,us=zt.get(V).currentProgram.getUniforms();for(let sn=0;sn<hn;sn++)us.setValue(O,"_gl_DrawID",sn),_e.render(nn[sn]/de,It[sn])}else if(G.isInstancedMesh)_e.renderInstances(Lt,Ne,G.count);else if(X.isInstancedBufferGeometry){let nn=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,It=Math.min(X.instanceCount,nn);_e.renderInstances(Lt,Ne,It)}else _e.render(Lt,Ne)};function dd(A,F,X,V){U!==null&&A.isNodeMaterial&&U.setObject(V,A),rt===!0&&$.setState(A,X,!1),A.transparent===!0&&A.side===qe&&A.forceSinglePass===!1?(A.side=en,A.needsUpdate=!0,Lr(A,F,V),A.side=gi,A.needsUpdate=!0,Lr(A,F,V),A.side=qe):Lr(A,F,V)}this.compile=function(A,F,X=null){X===null&&(X=A),U!==null&&U.renderStart(A,F,X),b=J.get(X),b.init(F),S.push(b),X.traverseVisible(function(G){G.isLight&&G.layers.test(F.layers)&&(b.pushLight(G),G.castShadow&&b.pushShadow(G))}),A!==X&&A.traverseVisible(function(G){G.isLight&&G.layers.test(F.layers)&&(b.pushLight(G),G.castShadow&&b.pushShadow(G))}),b.setupLights(),U!==null&&U.updateLights(b.state.lightsArray),pt=this.localClippingEnabled,rt=$.init(this.clippingPlanes,pt),rt===!0&&$.setGlobalState(this.clippingPlanes,F),U!==null&&mt.render(b.state.shadowsArray,X,F);let V=new Set;return A.traverse(function(G){if(!(G.isMesh||G.isPoints||G.isLine||G.isSprite))return;let _t=G.material;if(_t)if(Array.isArray(_t))for(let Pt=0;Pt<_t.length;Pt++){let xt=_t[Pt];dd(xt,X,F,G),V.add(xt)}else dd(_t,X,F,G),V.add(_t)}),b=S.pop(),U!==null&&U.renderEnd(),V},this.compileAsync=function(A,F,X=null){let V=this.compile(A,F,X);return new Promise(G=>{function _t(){if(V.forEach(function(Pt){let Tt=zt.get(Pt).currentProgram;(Tt===void 0||Tt.isReady())&&V.delete(Pt)}),V.size===0){G(A);return}setTimeout(_t,10)}ee.get("KHR_parallel_shader_compile")!==null?_t():setTimeout(_t,10)})};let kc=null;function Km(A){kc&&kc(A)}function fd(){hs.stop()}function pd(){hs.start()}let hs=new mm;hs.setAnimationLoop(Km),typeof self<"u"&&hs.setContext(self),this.setAnimationLoop=function(A){kc=A,st.setAnimationLoop(A),A===null?hs.stop():hs.start()},st.addEventListener("sessionstart",fd),st.addEventListener("sessionend",pd),this.render=function(A,F){if(F!==void 0&&F.isCamera!==!0){kt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;U!==null&&U.renderStart(A,F);let X=st.enabled===!0&&st.isPresenting===!0,V=E!==null&&(Z===null||X)&&E.begin(C,Z);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),st.enabled===!0&&st.isPresenting===!0&&(E===null||E.isCompositing()===!1)&&(st.cameraAutoUpdate===!0&&st.updateCamera(F),F=st.getCamera()),A.isScene===!0&&A.onBeforeRender(C,A,F,Z),b=J.get(A,S.length),b.init(F),b.state.textureUnits=Yt.getTextureUnits(),S.push(b),vt.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),F.isArrayCamera?et.setFromArrayCamera(F):K.setFromProjectionMatrix(vt,Un,F.reversedDepth),pt=this.localClippingEnabled,rt=$.init(this.clippingPlanes,pt),w=gt.get(A,x.length),w.init(),x.push(w),this.info.render.frame++,st.enabled===!0&&st.isPresenting===!0){let Pt=C.xr.getDepthSensingMesh();Pt!==null&&Vc(Pt,F,-1/0,C.sortObjects)}Vc(A,F,0,C.sortObjects),w.finish(),U!==null&&U.updateLights(b.state.lightsArray),C.sortObjects===!0&&w.sort(tt,Ct),ie=st.enabled===!1||st.isPresenting===!1||st.hasDepthSensing()===!1,ie&&Rt.addToRenderList(w,A),this.info.autoReset===!0&&this.info.reset(),rt===!0&&$.beginShadows();let G=b.state.shadowsArray;if(mt.render(G,A,F),rt===!0&&$.endShadows(),(V&&E.hasRenderPass())===!1){let Pt=w.opaque,xt=w.transmissive;if(b.setupLights(),F.isArrayCamera){let Tt=F.cameras;if(xt.length>0)for(let Ot=0,Ht=Tt.length;Ot<Ht;Ot++){let se=Tt[Ot];gd(Pt,xt,A,se)}ie&&Rt.render(A);for(let Ot=0,Ht=Tt.length;Ot<Ht;Ot++){let se=Tt[Ot];md(w,A,se,se.viewport)}}else xt.length>0&&gd(Pt,xt,A,F),ie&&Rt.render(A),md(w,A,F)}Z!==null&&z===0&&(Yt.updateMultisampleRenderTarget(Z),Yt.updateRenderTargetMipmap(Z)),V&&E.end(C),A.isScene===!0&&A.onAfterRender(C,A,F),yt.resetDefaultState(),W=-1,j=null,S.pop(),S.length>0?(b=S[S.length-1],Yt.setTextureUnits(b.state.textureUnits),rt===!0&&$.setGlobalState(C.clippingPlanes,b.state.camera)):b=null,x.pop(),x.length>0?w=x[x.length-1]:w=null,U!==null&&U.renderEnd()};function Vc(A,F,X,V){if(A.visible===!1)return;if(A.layers.test(F.layers)){if(A.isGroup)X=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(F);else if(A.isLight)b.pushLight(A),A.castShadow&&b.pushShadow(A);else if(A.isSprite){let Pt=F.isArrayCamera?et:K;if(!A.frustumCulled||A.intersectsFrustum(Pt)){V&&Ut.setFromMatrixPosition(A.matrixWorld).applyMatrix4(vt);let xt=nt.update(A),Tt=A.material;Tt.visible&&w.push(A,xt,Tt,X,Ut.z,null,F)}}else if(A.isMesh||A.isLine||A.isPoints){let Pt=F.isArrayCamera?et:K;if(!A.frustumCulled||A.intersectsFrustum(Pt)){let xt=nt.update(A),Tt=A.material;if(V&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),Ut.copy(A.boundingSphere.center)):(xt.boundingSphere===null&&xt.computeBoundingSphere(),Ut.copy(xt.boundingSphere.center)),Ut.applyMatrix4(A.matrixWorld).applyMatrix4(vt)),Array.isArray(Tt)){let Ot=xt.groups;for(let Ht=0,se=Ot.length;Ht<se;Ht++){let Lt=Ot[Ht],ne=Tt[Lt.materialIndex];ne&&ne.visible&&w.push(A,xt,ne,X,Ut.z,Lt,F)}}else Tt.visible&&w.push(A,xt,Tt,X,Ut.z,null,F)}}}let _t=A.children;for(let Pt=0,xt=_t.length;Pt<xt;Pt++)Vc(_t[Pt],F,X,V)}function md(A,F,X,V){let{opaque:G,transmissive:_t,transparent:Pt}=A;b.setupLightsView(X),rt===!0&&$.setGlobalState(C.clippingPlanes,X),V&&ht.viewport(lt.copy(V)),G.length>0&&io(G,F,X),_t.length>0&&io(_t,F,X),Pt.length>0&&io(Pt,F,X),ht.buffers.depth.setTest(!0),ht.buffers.depth.setMask(!0),ht.buffers.color.setMask(!0),ht.setPolygonOffset(!1)}function gd(A,F,X,V){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[V.id]===void 0){let Lt=ee.has("EXT_color_buffer_half_float")||ee.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[V.id]=new An(1,1,{generateMipmaps:!0,type:Lt?jn:_n,minFilter:Ps,samples:Math.max(4,ge.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:re.workingColorSpace})}let _t=b.state.transmissionRenderTarget[V.id],Pt=V.viewport||lt;_t.setSize(Pt.z*C.transmissionResolutionScale,Pt.w*C.transmissionResolutionScale);let xt=C.getRenderTarget(),Tt=C.getActiveCubeFace(),Ot=C.getActiveMipmapLevel();C.setRenderTarget(_t),C.getClearColor(Y),dt=C.getClearAlpha(),dt<1&&C.setClearColor(16777215,.5),C.clear(),ie&&Rt.render(X);let Ht=C.toneMapping;C.toneMapping=_i;let se=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),b.setupLightsView(V),rt===!0&&$.setGlobalState(C.clippingPlanes,V),io(A,X,V),Yt.updateMultisampleRenderTarget(_t),Yt.updateRenderTargetMipmap(_t),ee.has("WEBGL_multisampled_render_to_texture")===!1){let Lt=!1;for(let ne=0,Ne=F.length;ne<Ne;ne++){let ye=F[ne],{object:_e,geometry:nn,material:It,group:hn}=ye;if(It.side===qe&&_e.layers.test(V.layers)){let de=It.side;It.side=en,It.needsUpdate=!0,_d(_e,X,V,nn,It,hn),It.side=de,It.needsUpdate=!0,Lt=!0}}Lt===!0&&(Yt.updateMultisampleRenderTarget(_t),Yt.updateRenderTargetMipmap(_t))}C.setRenderTarget(xt,Tt,Ot),C.setClearColor(Y,dt),se!==void 0&&(V.viewport=se),C.toneMapping=Ht}function io(A,F,X){let V=F.isScene===!0?F.overrideMaterial:null;for(let G=0,_t=A.length;G<_t;G++){let Pt=A[G],{object:xt,geometry:Tt,group:Ot}=Pt,Ht=Pt.material;Ht.allowOverride===!0&&V!==null&&(Ht=V),xt.layers.test(X.layers)&&_d(xt,F,X,Tt,Ht,Ot)}}function _d(A,F,X,V,G,_t){U!==null&&G.isNodeMaterial&&U.setObject(A,G),A.onBeforeRender(C,F,X,V,G,_t),A.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),G.onBeforeRender(C,F,X,V,A,_t),G.transparent===!0&&G.side===qe&&G.forceSinglePass===!1?(G.side=en,G.needsUpdate=!0,C.renderBufferDirect(X,F,V,G,A,_t),G.side=gi,G.needsUpdate=!0,C.renderBufferDirect(X,F,V,G,A,_t),G.side=qe):C.renderBufferDirect(X,F,V,G,A,_t),A.onAfterRender(C,F,X,V,G,_t)}function xd(A){let F=0;for(let X of A)X.texture!==null&&F++;return F}function Lr(A,F,X){F.isScene!==!0&&(F=te);let V=zt.get(A),G=b.state.lights,_t=b.state.shadowsArray,Pt=G.state.version,xt=Q.getParameters(A,G.state,_t,F,X,b.state.lightProbeGridArray),Tt=Q.getProgramCacheKey(xt),Ot=V.programs;V.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?F.environment:null,V.fog=F.fog;let Ht=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;V.envMap=R.get(A.envMap||V.environment,Ht),V.envMapRotation=V.environment!==null&&A.envMap===null?F.environmentRotation:A.envMapRotation,Ot===void 0&&(A.addEventListener("dispose",Kt),Ot=new Map,V.programs=Ot,V.programVariants=new Map);let se=Ot.get(Tt);if(se!==void 0){if(V.currentProgram===se&&V.lightsStateVersion===Pt)return yd(A,xt),se}else xt.uniforms=Q.getUniforms(A),U!==null&&A.isNodeMaterial&&U.build(A,X,xt),A.onBeforeCompile(xt,C),se=Q.acquireProgram(xt,Tt),Ot.set(Tt,se),V.uniforms=xt.uniforms;let Lt=V.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Lt.clippingPlanes=$.uniform),yd(A,xt),V.needsLights=e0(A),V.lightsStateVersion=Pt,V.needsLights&&(Lt.ambientLightColor.value=G.state.ambient,Lt.sunLights.value=G.state.sun,Lt.sunLightShadows.value=G.state.sunShadow,Lt.directionalLights.value=G.state.directional,Lt.directionalLightShadows.value=G.state.directionalShadow,Lt.spotLights.value=G.state.spot,Lt.spotLightShadows.value=G.state.spotShadow,Lt.rectAreaLights.value=G.state.rectArea,Lt.ltc_1.value=G.state.rectAreaLTC1,Lt.ltc_2.value=G.state.rectAreaLTC2,Lt.pointLights.value=G.state.point,Lt.pointLightShadows.value=G.state.pointShadow,Lt.hemisphereLights.value=G.state.hemi,Lt.sunShadowMatrix.value=G.state.sunShadowMatrix,Lt.sunShadowCascade.value=G.state.sunShadowCascade,Lt.directionalShadowMatrix.value=G.state.directionalShadowMatrix,Lt.spotLightMatrix.value=G.state.spotLightMatrix,Lt.spotLightMap.value=G.state.spotLightMap,Lt.pointShadowMatrix.value=G.state.pointShadowMatrix),V.numLightProbeGrids=xd(b.state.lightProbeGridArray),V.currentProgram=se,V.uniformsList=null,se}function Qm(A,F,X,V,G){let _t=zt.get(A),Pt=_t.currentProgram.id+","+V+","+G,xt=_t.programVariants.get(Pt);return xt===void 0?(xt=Lr(A,F,X),_t.programVariants.set(Pt,xt)):(_t.currentProgram=xt,_t.uniformsList=null,_t.outputColorSpace=V,_t.toneMapping=G),xt}function vd(A){if(A.uniformsList===null){let F=A.currentProgram.getUniforms();A.uniformsList=Tr.seqWithValue(F.seq,A.uniforms)}return A.uniformsList}function yd(A,F){let X=zt.get(A);X.outputColorSpace=F.outputColorSpace,X.batching=F.batching,X.batchingColor=F.batchingColor,X.instancing=F.instancing,X.instancingColor=F.instancingColor,X.instancingMorph=F.instancingMorph,X.skinning=F.skinning,X.morphTargets=F.morphTargets,X.morphNormals=F.morphNormals,X.morphColors=F.morphColors,X.morphTargetsCount=F.morphTargetsCount,X.numClippingPlanes=F.numClippingPlanes,X.numIntersection=F.numClipIntersection,X.vertexAlphas=F.vertexAlphas,X.vertexTangents=F.vertexTangents,X.toneMapping=F.toneMapping}function jm(A,F,X,V,G){F.isScene!==!0&&(F=te),Yt.resetTextureUnits();let _t=F.fog,Pt=V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial?F.environment:null,xt=Z===null?C.outputColorSpace:Z.isXRRenderTarget===!0?Z.texture.colorSpace:re.workingColorSpace,Tt=V.isMeshStandardMaterial||V.isMeshLambertMaterial&&!V.envMap||V.isMeshPhongMaterial&&!V.envMap,Ot=R.get(V.envMap||Pt,Tt),Ht=V.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,se=!!X.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),Lt=!!X.morphAttributes.position,ne=!!X.morphAttributes.normal,Ne=!!X.morphAttributes.color,ye=_i;V.toneMapped&&(Z===null||Z.isXRRenderTarget===!0)&&(ye=C.toneMapping);let _e=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,nn=_e!==void 0?_e.length:0,It=zt.get(V),hn=b.state.lights;if(rt===!0&&(pt===!0||A!==j)){let Me=A===j&&V.id===W;$.setState(V,A,Me)}let de=!1,us=!1;V.version===It.__version?It.needsLights&&It.lightsStateVersion!==hn.state.version||G.isBatchedMesh&&It.batching===!1||!G.isBatchedMesh&&It.batching===!0||G.isBatchedMesh&&It.batchingColor===!0&&G._colorsTexture===null||G.isBatchedMesh&&It.batchingColor===!1&&G._colorsTexture!==null||G.isInstancedMesh&&It.instancing===!1||!G.isInstancedMesh&&It.instancing===!0||G.isSkinnedMesh&&It.skinning===!1||!G.isSkinnedMesh&&It.skinning===!0||G.isInstancedMesh&&It.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&It.instancingColor===!1&&G.instanceColor!==null||G.isInstancedMesh&&It.instancingMorph===!0&&G.morphTexture===null||G.isInstancedMesh&&It.instancingMorph===!1&&G.morphTexture!==null||It.envMap!==Ot||V.fog===!0&&It.fog!==_t||It.numClippingPlanes!==void 0&&(It.numClippingPlanes!==$.numPlanes||It.numIntersection!==$.numIntersection)||It.vertexAlphas!==Ht||It.vertexTangents!==se||It.morphTargets!==Lt||It.morphNormals!==ne||It.morphColors!==Ne||It.morphTargetsCount!==nn||It.numLightProbeGrids!==xd(b.state.lightProbeGridArray)?de=!0:(It.outputColorSpace!==xt||It.toneMapping!==ye)&&(us=!0):(de=!0,It.__version=V.version);let sn=It.currentProgram;(de===!0||us===!0)&&(sn=us===!0?Qm(V,F,G,xt,ye):Lr(V,F,G),U&&V.isNodeMaterial&&U.onUpdateProgram(V,sn,It));let so=!1,zi=!1,ds=!1,le=sn.getUniforms(),$e=It.uniforms;if(ht.useProgram(sn.program)&&(so=!0,zi=!0,ds=!0),V.id!==W&&(W=V.id,zi=!0),so||j!==A){ht.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),le.setValue(O,"projectionMatrix",A.projectionMatrix),le.setValue(O,"viewMatrix",A.matrixWorldInverse);let Xe=le.map.cameraPosition;Xe!==void 0&&Xe.setValue(O,Jt.setFromMatrixPosition(A.matrixWorld)),ge.logarithmicDepthBuffer&&le.setValue(O,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&le.setValue(O,"isOrthographic",A.isOrthographicCamera===!0),j!==A&&(j=A,zi=!0,ds=!0)}if(It.needsLights&&(hn.state.sunShadowMap.length>0&&le.setValue(O,"sunShadowMap",hn.state.sunShadowMap,Yt),hn.state.directionalShadowMap.length>0&&le.setValue(O,"directionalShadowMap",hn.state.directionalShadowMap,Yt),hn.state.spotShadowMap.length>0&&le.setValue(O,"spotShadowMap",hn.state.spotShadowMap,Yt),hn.state.pointShadowMap.length>0&&le.setValue(O,"pointShadowMap",hn.state.pointShadowMap,Yt)),G.isSkinnedMesh){le.setOptional(O,G,"bindMatrix"),le.setOptional(O,G,"bindMatrixInverse");let Me=G.skeleton;Me&&(Me.boneTexture===null&&Me.computeBoneTexture(),le.setValue(O,"boneTexture",Me.boneTexture,Yt))}G.isBatchedMesh&&(le.setOptional(O,G,"batchingTexture"),le.setValue(O,"batchingTexture",G._matricesTexture,Yt),le.setOptional(O,G,"batchingIdTexture"),le.setValue(O,"batchingIdTexture",G._indirectTexture,Yt),le.setOptional(O,G,"batchingColorTexture"),G._colorsTexture!==null&&le.setValue(O,"batchingColorTexture",G._colorsTexture,Yt));let kn=X.morphAttributes;if((kn.position!==void 0||kn.normal!==void 0||kn.color!==void 0)&&N.update(G,X,sn),(zi||It.receiveShadow!==G.receiveShadow)&&(It.receiveShadow=G.receiveShadow,le.setValue(O,"receiveShadow",G.receiveShadow)),(V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial)&&V.envMap===null&&F.environment!==null&&($e.envMapIntensity.value=F.environmentIntensity),$e.dfgLUT!==void 0&&($e.dfgLUT.value=M1()),zi){if(le.setValue(O,"toneMappingExposure",C.toneMappingExposure),It.needsLights&&t0($e,ds),_t&&V.fog===!0&&ut.refreshFogUniforms($e,_t),ut.refreshMaterialUniforms($e,V,ft,Nt,b.state.transmissionRenderTarget[A.id]),It.needsLights&&It.numLightProbeGrids>0){let Me=y,Xe=0;for(let ei of b.state.lightProbeGridArray)ei.texture!==null&&(Me.textures[Xe]=ei.texture,Me.min[Xe]=ei.boundingBox.min,Me.max[Xe]=ei.boundingBox.max,Me.resolution[Xe]=ei.resolution,Me.intensity[Xe]=ei.intensity,Xe++);for(let ei in Me)Me[ei].length=Xe;$e.probesSH.value=Me.textures,$e.probesMin.value=Me.min,$e.probesMax.value=Me.max,$e.probesResolution.value=Me.resolution,$e.probesIntensity.value=Me.intensity}Tr.upload(O,vd(It),$e,Yt)}if(V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(Tr.upload(O,vd(It),$e,Yt),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&le.setValue(O,"center",G.center),le.setValue(O,"modelViewMatrix",G.modelViewMatrix),le.setValue(O,"normalMatrix",G.normalMatrix),le.setValue(O,"modelMatrix",G.matrixWorld),V.uniformsGroups!==void 0){let Me=V.uniformsGroups;for(let Xe=0,ei=Me.length;Xe<ei;Xe++){let Sd=Me[Xe];Mt.update(Sd,sn),Mt.bind(Sd,sn)}}return sn}function t0(A,F){A.ambientLightColor.needsUpdate=F,A.sunLights.needsUpdate=F,A.sunLightShadows.needsUpdate=F,A.directionalLights.needsUpdate=F,A.directionalLightShadows.needsUpdate=F,A.pointLights.needsUpdate=F,A.pointLightShadows.needsUpdate=F,A.spotLights.needsUpdate=F,A.spotLightShadows.needsUpdate=F,A.rectAreaLights.needsUpdate=F,A.hemisphereLights.needsUpdate=F}function e0(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return H},this.getActiveMipmapLevel=function(){return z},this.getRenderTarget=function(){return Z},this.setRenderTargetTextures=function(A,F,X){let V=zt.get(A);V.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,V.__autoAllocateDepthBuffer===!1&&(V.__useRenderToTexture=!1),zt.get(A.texture).__webglTexture=F,zt.get(A.depthTexture).__webglTexture=V.__autoAllocateDepthBuffer?void 0:X,V.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,F){let X=zt.get(A);X.__webglFramebuffer=F,X.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(A,F=0,X=0){Z=A,H=F,z=X;let V=null,G=!1,_t=!1;if(A){let xt=zt.get(A);if(xt.__useDefaultFramebuffer!==void 0){ht.bindFramebuffer(O.FRAMEBUFFER,xt.__webglFramebuffer),lt.copy(A.viewport),At.copy(A.scissor),Xt=A.scissorTest,ht.viewport(lt),ht.scissor(At),ht.setScissorTest(Xt),W=-1;return}else if(xt.__webglFramebuffer===void 0)Yt.setupRenderTarget(A);else if(xt.__hasExternalTextures)Yt.rebindTextures(A,zt.get(A.texture).__webglTexture,zt.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let Ht=A.depthTexture;if(xt.__boundDepthTexture!==Ht){if(Ht!==null&&zt.has(Ht)&&(A.width!==Ht.image.width||A.height!==Ht.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Yt.setupDepthRenderbuffer(A)}}let Tt=A.texture;(Tt.isData3DTexture||Tt.isDataArrayTexture||Tt.isCompressedArrayTexture)&&(_t=!0);let Ot=zt.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Ot[F])?V=Ot[F][X]:V=Ot[F],G=!0):A.samples>0&&Yt.useMultisampledRTT(A)===!1?V=zt.get(A).__webglMultisampledFramebuffer:Array.isArray(Ot)?V=Ot[X]:V=Ot,lt.copy(A.viewport),At.copy(A.scissor),Xt=A.scissorTest}else lt.copy(ct).multiplyScalar(ft).round(),At.copy(Et).multiplyScalar(ft).round(),Xt=qt;if(X!==0&&(V=D),ht.bindFramebuffer(O.FRAMEBUFFER,V)&&ht.drawBuffers(A,V),ht.viewport(lt),ht.scissor(At),ht.setScissorTest(Xt),G){let xt=zt.get(A.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+F,xt.__webglTexture,X)}else if(_t){let xt=F;for(let Tt=0;Tt<A.textures.length;Tt++){let Ot=zt.get(A.textures[Tt]);O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0+Tt,Ot.__webglTexture,X,xt)}}else if(A!==null&&X!==0){let xt=zt.get(A.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,xt.__webglTexture,X)}W=-1};function Md(A){let F=zt.get(A);return(F.__readFormat!==A.format||F.__readType!==A.type)&&(F.__readFormat=A.format,F.__readType=A.type,F.__formatReadable=ge.textureFormatReadable(A.format),F.__typeReadable=ge.textureTypeReadable(A.type)),F}this.readRenderTargetPixels=function(A,F,X,V,G,_t,Pt,xt=0){if(!(A&&A.isWebGLRenderTarget)){kt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Tt=zt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Pt!==void 0&&(Tt=Tt[Pt]),Array.isArray(Tt)&&(Tt=Tt[0]),Tt){let Ot=ht.getBoundFramebuffer(O.READ_FRAMEBUFFER);ht.bindFramebuffer(O.READ_FRAMEBUFFER,Tt);try{let Ht=A.textures[xt],se=Ht.format,Lt=Ht.type;A.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+xt);let ne=Md(Ht);if(ne.__formatReadable===!1){kt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ne.__typeReadable===!1){kt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=A.width-V&&X>=0&&X<=A.height-G&&O.readPixels(F,X,V,G,ot.convert(se),ot.convert(Lt),_t)}finally{ht.bindFramebuffer(O.READ_FRAMEBUFFER,Ot)}}},this.readRenderTargetPixelsAsync=async function(A,F,X,V,G,_t,Pt,xt=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Tt=zt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Pt!==void 0&&(Tt=Tt[Pt]),Array.isArray(Tt)&&(Tt=Tt[0]),Tt)if(F>=0&&F<=A.width-V&&X>=0&&X<=A.height-G){let Ot=ht.getBoundFramebuffer(O.READ_FRAMEBUFFER);ht.bindFramebuffer(O.READ_FRAMEBUFFER,Tt);let Ht=A.textures[xt],se=Ht.format,Lt=Ht.type;A.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+xt);let ne=Md(Ht);if(ne.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ne.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ne=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,Ne),O.bufferData(O.PIXEL_PACK_BUFFER,_t.byteLength,O.STREAM_READ),O.readPixels(F,X,V,G,ot.convert(se),ot.convert(Lt),0),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),ht.bindFramebuffer(O.READ_FRAMEBUFFER,Ot);let ye=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await Fp(O,ye,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,Ne),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,_t),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),O.deleteBuffer(Ne),O.deleteSync(ye),_t}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,F=null,X=0){let V=Math.pow(2,-X),G=Math.floor(A.image.width*V),_t=Math.floor(A.image.height*V),Pt=F!==null?F.x:0,xt=F!==null?F.y:0;Yt.setTexture2D(A,0),ht.activeTexture(O.TEXTURE0),O.copyTexSubImage2D(O.TEXTURE_2D,X,0,0,Pt,xt,G,_t),ht.unbindTexture()},this.copyTextureToTexture=function(A,F,X=null,V=null,G=0,_t=0){let Pt,xt,Tt,Ot,Ht,se,Lt,ne,Ne,ye=A.isCompressedTexture?A.mipmaps[_t]:A.image;if(X!==null)Pt=X.max.x-X.min.x,xt=X.max.y-X.min.y,Tt=X.isBox3?X.max.z-X.min.z:1,Ot=X.min.x,Ht=X.min.y,se=X.isBox3?X.min.z:0;else{let le=Math.pow(2,-G);Pt=Math.floor(A.width*le),xt=Math.floor(A.height*le),A.isDataArrayTexture?Tt=ye.depth:A.isData3DTexture?Tt=Math.floor(ye.depth*le):Tt=1,Ot=0,Ht=0,se=0}V!==null?(Lt=V.x,ne=V.y,Ne=V.z):(Lt=0,ne=0,Ne=0);let _e=ot.convert(F.format),nn=ot.convert(F.type),It;F.isData3DTexture?(Yt.setTexture3D(F,0),It=O.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(Yt.setTexture2DArray(F,0),It=O.TEXTURE_2D_ARRAY):(Yt.setTexture2D(F,0),It=O.TEXTURE_2D),ht.activeTexture(O.TEXTURE0),ht.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,F.flipY),ht.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),ht.pixelStorei(O.UNPACK_ALIGNMENT,F.unpackAlignment);let hn=ht.getParameter(O.UNPACK_ROW_LENGTH),de=ht.getParameter(O.UNPACK_IMAGE_HEIGHT),us=ht.getParameter(O.UNPACK_SKIP_PIXELS),sn=ht.getParameter(O.UNPACK_SKIP_ROWS),so=ht.getParameter(O.UNPACK_SKIP_IMAGES);ht.pixelStorei(O.UNPACK_ROW_LENGTH,ye.width),ht.pixelStorei(O.UNPACK_IMAGE_HEIGHT,ye.height),ht.pixelStorei(O.UNPACK_SKIP_PIXELS,Ot),ht.pixelStorei(O.UNPACK_SKIP_ROWS,Ht),ht.pixelStorei(O.UNPACK_SKIP_IMAGES,se);let zi=A.isDataArrayTexture||A.isData3DTexture,ds=F.isDataArrayTexture||F.isData3DTexture;if(A.isDepthTexture){let le=zt.get(A),$e=zt.get(F),kn=zt.get(le.__renderTarget),Me=zt.get($e.__renderTarget);ht.bindFramebuffer(O.READ_FRAMEBUFFER,kn.__webglFramebuffer),ht.bindFramebuffer(O.DRAW_FRAMEBUFFER,Me.__webglFramebuffer);for(let Xe=0;Xe<Tt;Xe++)zi&&(O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,zt.get(A).__webglTexture,G,se+Xe),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,zt.get(F).__webglTexture,_t,Ne+Xe)),O.blitFramebuffer(Ot,Ht,Ot+Pt,Ht+xt,Lt,ne,Lt+Pt,ne+xt,O.DEPTH_BUFFER_BIT,O.NEAREST);ht.bindFramebuffer(O.READ_FRAMEBUFFER,null),ht.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(G!==0||A.isRenderTargetTexture||zt.has(A)){let le=zt.get(A),$e=zt.get(F);ht.bindFramebuffer(O.READ_FRAMEBUFFER,P),ht.bindFramebuffer(O.DRAW_FRAMEBUFFER,B);for(let kn=0;kn<Tt;kn++)zi?O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,le.__webglTexture,G,se+kn):O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,le.__webglTexture,G),ds?O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,$e.__webglTexture,_t,Ne+kn):O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,$e.__webglTexture,_t),G!==0?O.blitFramebuffer(Ot,Ht,Ot+Pt,Ht+xt,Lt,ne,Lt+Pt,ne+xt,O.COLOR_BUFFER_BIT,O.NEAREST):ds?O.copyTexSubImage3D(It,_t,Lt,ne,Ne+kn,Ot,Ht,Pt,xt):O.copyTexSubImage2D(It,_t,Lt,ne,Ot,Ht,Pt,xt);ht.bindFramebuffer(O.READ_FRAMEBUFFER,null),ht.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else ds?A.isDataTexture||A.isData3DTexture?O.texSubImage3D(It,_t,Lt,ne,Ne,Pt,xt,Tt,_e,nn,ye.data):F.isCompressedArrayTexture?O.compressedTexSubImage3D(It,_t,Lt,ne,Ne,ye.width,ye.height,Tt,_e,ye.data):O.texSubImage3D(It,_t,Lt,ne,Ne,Pt,xt,Tt,_e,nn,ye):A.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,_t,Lt,ne,Pt,xt,_e,nn,ye.data):A.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,_t,Lt,ne,ye.width,ye.height,_e,ye.data):O.texSubImage2D(O.TEXTURE_2D,_t,Lt,ne,Pt,xt,_e,nn,ye);ht.pixelStorei(O.UNPACK_ROW_LENGTH,hn),ht.pixelStorei(O.UNPACK_IMAGE_HEIGHT,de),ht.pixelStorei(O.UNPACK_SKIP_PIXELS,us),ht.pixelStorei(O.UNPACK_SKIP_ROWS,sn),ht.pixelStorei(O.UNPACK_SKIP_IMAGES,so),_t===0&&F.generateMipmaps===!0&&F.mipmapsAutoUpdate===!0&&O.generateMipmap(It),ht.unbindTexture()},this.initRenderTarget=function(A){zt.get(A).__webglFramebuffer===void 0&&Yt.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?Yt.setTextureCube(A,0):A.isData3DTexture?Yt.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?Yt.setTexture2DArray(A,0):Yt.setTexture2D(A,0),ht.unbindTexture()},this.resetState=function(){H=0,z=0,Z=null,ht.reset(),yt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Un}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=re._getDrawingBufferColorSpace(t),e.unpackColorSpace=re._getUnpackColorSpace()}};var Am=["A","2","3","4","5","6","7","8","9","10","J","Q","K"],Em=["S","C","D","H"];var S1={S:"\u2660",C:"\u2663",D:"\u2666",H:"\u2665"},Cm="\uFE0E";function Rm(s){if(!s||typeof s!="string")return 52;let t=Am.indexOf(s.slice(0,-1)),e=Em.indexOf(s.slice(-1));return t<0||e<0?52:e*13+t}function Ju(s=150,t=!1,e=document){let n=Math.round(s),i=Math.round(s*1.4),r=e.createElement("canvas");r.width=n*13,r.height=i*5;let a=r.getContext("2d"),o='"Playfair Display", Georgia, "Times New Roman", serif';for(let l=0;l<4;l++)for(let c=0;c<13;c++)w1(a,c*n,l*i,n,i,Am[c],Em[l],o,t);return A1(a,0,4*i,n,i,o),E1(a,n,4*i,n,i),r}function b1(s,t,e,n,i){let r=s.createRadialGradient(t+n*.28,e+i*.18,0,t+n*.28,e+i*.18,Math.hypot(n,i)*.85);r.addColorStop(0,"#fffdf7"),r.addColorStop(.55,"#f6eedb"),r.addColorStop(1,"#e9dcbc"),s.fillStyle=r,s.fillRect(t,e,n,i),s.strokeStyle="rgba(60, 40, 10, .32)",s.lineWidth=Math.max(1,n*.012),Tc(s,t+n*.012,e+n*.012,n-n*.024,i-n*.024,n*.09),s.stroke()}function w1(s,t,e,n,i,r,a,o,l){b1(s,t,e,n,i),T1(s,t,e,n,i);let c=a==="H"||a==="D",h=c?"#b3172f":"#0b0c10",u=S1[a]+Cm;s.save(),s.fillStyle=h,s.textAlign="center",s.textBaseline="alphabetic",s.textBaseline="middle";let d=typeof window<"u"&&window.ART;d&&["J","Q","K"].includes(r)?d.drawCourt(s,t,e,n,r,c):r==="A"?(s.font=`${Math.round(n*.82)}px ${o}`,s.fillStyle="rgba(0,0,0,.12)",s.fillText(u,t+n/2+n*.008,e+i*.54+n*.016),s.fillStyle=h,s.fillText(u,t+n/2,e+i*.54)):(s.font=`${Math.round(n*.58)}px ${o}`,s.fillText(u,t+n/2,e+i*.54));let f=()=>{let m=l?r==="10"?.34:.38:.3,_=t+n*(l?.2:.17);s.font=`800 ${Math.round(n*m)}px ${o}`,s.fillText(r,_,e+i*.03+n*m),s.font=`${Math.round(n*(l?.28:.22))}px ${o}`,s.fillText(u,_,e+i*.03+n*(m+(l?.27:.23)))};s.fillStyle=h,s.textAlign="center",s.textBaseline="alphabetic",f(),s.save(),s.translate(t+n/2,e+i/2),s.rotate(Math.PI),s.translate(-(t+n/2),-(e+i/2)),f(),s.restore(),s.restore()}function T1(s,t,e,n,i){let r=s.createLinearGradient(t,e,t+n,e+i);r.addColorStop(0,"rgba(255,255,255,.42)"),r.addColorStop(.3,"rgba(255,255,255,0)"),r.addColorStop(.75,"rgba(255,255,255,0)"),r.addColorStop(1,"rgba(255,255,255,.1)"),s.fillStyle=r,s.fillRect(t,e,n,i)}function A1(s,t,e,n,i,r){s.save();let a=s.createRadialGradient(t+n*.4,e+i*.35,0,t+n*.4,e+i*.35,Math.hypot(n,i)*.7);a.addColorStop(0,"#b8243b"),a.addColorStop(1,"#5e0f1b"),s.fillStyle=a,s.fillRect(t,e,n,i),s.beginPath(),s.rect(t,e,n,i),s.clip(),s.strokeStyle="rgba(246, 226, 122, .22)",s.lineWidth=Math.max(1,n*.03);let o=n*.14;for(let c=-i;c<n+i;c+=o)s.beginPath(),s.moveTo(t+c,e),s.lineTo(t+c+i,e+i),s.stroke(),s.beginPath(),s.moveTo(t+c,e+i),s.lineTo(t+c+i,e),s.stroke();let l=n*.05;s.strokeStyle="#f4ecd8",s.lineWidth=l,Tc(s,t+l/2,e+l/2,n-l,i-l,n*.08),s.stroke(),s.strokeStyle="#d4af37",s.lineWidth=Math.max(1,n*.016),Tc(s,t+l*1.05,e+l*1.05,n-l*2.1,i-l*2.1,n*.06),s.stroke(),s.fillStyle="#f6e27a",s.shadowColor="rgba(0,0,0,.6)",s.shadowBlur=n*.05,s.globalAlpha=.88,s.textAlign="center",s.textBaseline="middle",s.font=`${Math.round(n*.38)}px ${r}`,s.fillText("\u2660"+Cm,t+n/2,e+i/2),s.restore()}function E1(s,t,e,n,i){let r=n,a=n/1.86;s.save(),s.translate(t,e),s.scale(1,i/a);let o=s.createLinearGradient(0,0,0,a);o.addColorStop(0,"#ffe27a"),o.addColorStop(1,"#d4a017"),s.fillStyle=o,Tc(s,r*.03,a*.06,r*.94,a*.88,a*.4),s.fill(),s.fillStyle="#5a3d00",s.textAlign="center",s.textBaseline="middle",s.font=`900 ${Math.round(a*.66)}px "Be Vietnam Pro", system-ui, sans-serif`,s.fillText("\u0102N",r/2,a*.54),s.restore()}function Tc(s,t,e,n,i,r){s.beginPath(),s.moveTo(t+r,e),s.arcTo(t+n,e,t+n,e+i,r),s.arcTo(t+n,e+i,t,e+i,r),s.arcTo(t,e+i,t,e,r),s.arcTo(t,e,t+n,e,r),s.closePath()}var Pm=1.4,I1=.02;function L1(s=4){let e=Pm,n=.1,i=new fi;i.moveTo(-1/2+n,-e/2),i.lineTo(1/2-n,-e/2),i.quadraticCurveTo(1/2,-e/2,1/2,-e/2+n),i.lineTo(1/2,e/2-n),i.quadraticCurveTo(1/2,e/2,1/2-n,e/2),i.lineTo(-1/2+n,e/2),i.quadraticCurveTo(-1/2,e/2,-1/2,e/2-n),i.lineTo(-1/2,-e/2+n),i.quadraticCurveTo(-1/2,-e/2,-1/2+n,-e/2);let r=new Ra(i,s),a=r.attributes.position,o=new Float32Array(a.count*2);for(let l=0;l<a.count;l++)o[l*2]=a.getX(l)/1+.5,o[l*2+1]=a.getY(l)/e+.5;return r.setAttribute("uv",new Ft(o,2)),r}function D1(s=4,t=I1){let e=L1(s),n=e.attributes.position,i=e.attributes.uv,r=e.index.array,a=[],o=[],l=[],c=[],h=t/2;for(let _=0;_<n.count;_++)a.push(n.getX(_),n.getY(_),h),o.push(0,0,1),l.push(i.getX(_),i.getY(_));for(let _=0;_<r.length;_+=3)c.push(r[_],r[_+1],r[_+2]);let u=n.count;for(let _=0;_<n.count;_++)a.push(n.getX(_),n.getY(_),-h),o.push(0,0,-1),l.push(i.getX(_),i.getY(_)+2);for(let _=0;_<r.length;_+=3)c.push(u+r[_],u+r[_+2],u+r[_+1]);let d=[];for(let _=0;_<n.count;_++){let p=n.getX(_),g=n.getY(_);(Math.abs(p)>.4||Math.abs(g)>Pm/2-.1)&&d.push([p,g])}d.sort((_,p)=>Math.atan2(_[1],_[0])-Math.atan2(p[1],p[0]));let f=a.length/3;d.forEach(([_,p],g)=>{let v=Math.hypot(_,p)||1;a.push(_,p,h,_,p,-h),o.push(_/v,p/v,0,_/v,p/v,0),l.push(-1,g/d.length,-1,g/d.length)});for(let _=0;_<d.length;_++){let p=f+_*2,g=f+(_+1)%d.length*2;c.push(p,p+1,g,g,p+1,g+1)}let m=new pe;return m.setAttribute("position",new Ft(a,3)),m.setAttribute("normal",new Ft(o,3)),m.setAttribute("uv",new Ft(l,2)),m.setIndex(c),e.dispose(),m}var Ac=class{constructor(t,e=192,n={value:0}){this.max=e,this.uTime=n;let i=D1();this.shineAttr=new di(new Float32Array(e),1),this.shineAttr.setUsage(Ls),this.atlasAttr=new di(new Float32Array(e),1),this.fxAttr=new di(new Float32Array(e*4),4),this.atlasAttr.setUsage(Ls),this.tintAttr=new di(new Float32Array(e*4),4),this.fxAttr.setUsage(Ls),this.tintAttr.setUsage(Ls),i.setAttribute("atlasIndex",this.atlasAttr),i.setAttribute("cardFx",this.fxAttr),i.setAttribute("cardTint",this.tintAttr),i.setAttribute("cardShine",this.shineAttr);let r=new Fe({map:t,roughness:.4,metalness:.02,side:gi});r.onBeforeCompile=a=>{a.uniforms.uTime=this.uTime,a.uniforms.uCells={value:[13,5]},a.uniforms.uBack={value:52},a.uniforms.uBadge={value:53},a.vertexShader=`
        attribute float atlasIndex;
        attribute vec4 cardFx;
        attribute vec4 cardTint;
        attribute float cardShine;
        uniform float uTime;
        varying float vAtlas;
        varying vec4 vFx;
        varying vec4 vTint;
        varying vec2 vCardUv;
        varying float vShine;
        ${a.vertexShader}`.replace("#include <uv_vertex>",`#include <uv_vertex>
          vAtlas = atlasIndex;
          vFx = cardFx;
          vTint = cardTint;
          vShine = cardShine;
          vCardUv = uv;`).replace("#include <project_vertex>",`
          vec4 mvPosition = vec4( transformed, 1.0 );
          #ifdef USE_INSTANCING
            mvPosition = instanceMatrix * mvPosition;
          #endif
          // nh\u1EA5p nh\xF4 0..5px, m\u1ED7i l\xE1 l\u1EC7ch nh\u1ECBp theo ch\u1EC9 s\u1ED1 atlas
          mvPosition.y += cardFx.y * 5.0 * (0.5 + 0.5 * sin(uTime * 3.2 + atlasIndex * 1.7));
          mvPosition = modelViewMatrix * mvPosition;
          gl_Position = projectionMatrix * mvPosition;`),a.fragmentShader=`
        uniform float uTime;
        uniform vec2 uCells;
        uniform float uBack;
        uniform float uBadge;
        varying float vAtlas;
        varying vec4 vFx;
        varying vec4 vTint;
        varying vec2 vCardUv;
        varying float vShine;
        vec2 cellUv(float idx, vec2 cuv) {
          cuv = mix(vec2(0.004), vec2(0.996), cuv);           // ch\u1EEBa n\u1EEDa texel: kh\xF4ng lem sang \xF4 b\xEAn c\u1EA1nh
          // vAtlas \u0111\u01B0\u1EE3c n\u1ED9i suy qua tam gi\xE1c \u2192 c\xF3 th\u1EC3 l\xE0 25.9999: l\xE0m tr\xF2n tr\u01B0\u1EDBc, r\u1ED3i t\xE1ch h\xE0ng / c\u1ED9t
          // b\u1EB1ng ph\xE9p tr\u1EEB (mod / chia s\u1ED1 th\u1EF1c \u1EDF bi\xEAn b\u1ED9i s\u1ED1 13 r\u01A1i sang \xF4 b\xEAn c\u1EA1nh \u2192 l\xE1 \xC1t b\u1ECB l\u1EABn)
          idx = floor(idx + 0.5);
          float row = floor((idx + 0.5) / uCells.x);
          float col = idx - row * uCells.x;
          return (cuv + vec2(col, uCells.y - 1.0 - row)) / uCells;
        }
        ${a.fragmentShader}`.replace("#include <map_fragment>",`
          bool isEdge = vCardUv.x < -0.5;
          bool front = !isEdge && vCardUv.y < 1.5;
          float idx = front ? vAtlas : uBack;
          vec2 cuv = vec2(vCardUv.x, front ? vCardUv.y : vCardUv.y - 2.0);
          if (!front) cuv.x = 1.0 - cuv.x;                     // m\u1EB7t sau nh\xECn t\u1EEB ph\xEDa kia: l\u1EADt ngang l\u1EA1i
          vec4 texel = isEdge ? vec4(0.93, 0.89, 0.80, 1.0) : texture2D(map, cellUv(idx, cuv));
          if (isEdge) texel.rgb *= 0.86 + 0.14 * sin(vCardUv.y * 6.2832 * 3.0); // m\xE9p gi\u1EA5y: l\u1EDBp gi\u1EA5y \xE9p
          float eaten = step(1.5, vTint.a);
          float edgeOn = vTint.a - 2.0 * eaten;
          if (front && eaten > 0.5) {
            // l\xE1 \u0111\xE3 \u0103n: gi\u1EA5y v\xE0ng (nh\u01B0 l\xE1 DOM) + huy hi\u1EC7u "\u0102N" d\u01B0\u1EDBi g\xF3c tr\xEAn-tr\xE1i
            texel.rgb *= mix(vec3(1.0, 0.97, 0.82), vec3(0.98, 0.86, 0.55), 1.0 - vCardUv.y);
            vec2 b = (vCardUv - vec2(0.05, 0.465)) / vec2(0.27, 0.105);
            if (b.x > 0.0 && b.x < 1.0 && b.y > 0.0 && b.y < 1.0) {
              vec4 bt = texture2D(map, cellUv(uBadge, b));
              texel.rgb = mix(texel.rgb, bt.rgb, bt.a);
            }
          }
          if (front && edgeOn > 0.0) {
            // vi\u1EC1n m\xE0u nh\xF3m ph\u1ECFm: vi\u1EC1n m\u1EA3nh quanh l\xE1 + d\u1EA3i \u0111\u1EADm \u1EDF m\xE9p d\u01B0\u1EDBi (gi\u1ED1ng l\xE1 DOM)
            vec2 e = min(vCardUv, 1.0 - vCardUv) * vec2(1.0, 1.4);
            float ring = 1.0 - smoothstep(0.022, 0.034, min(e.x, e.y));
            float band = 1.0 - smoothstep(0.05, 0.062, vCardUv.y * 1.4);
            texel.rgb = mix(texel.rgb, vTint.rgb, max(ring, band) * edgeOn);
          }
          diffuseColor *= texel;
          // l\xE1 kh\xF4ng \u0111\xE1nh \u0111\u01B0\u1EE3c: x\xE1m + t\u1ED1i b\u1EDBt
          float lum = dot(diffuseColor.rgb, vec3(0.299, 0.587, 0.114));
          diffuseColor.rgb = mix(diffuseColor.rgb, vec3(lum), 0.55 * vFx.z) * (1.0 - 0.4 * vFx.z);`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
          // vi\u1EC1n v\xE0ng ph\xE1t s\xE1ng (l\xE1 \u0111ang ch\u1ECDn / g\u1EE3i \xFD / v\u1EEBa \u0111\xE1nh) \u2014 c\u1EA3 m\u1EB7t sau v\xE0 m\xE9p l\xE1
          vec2 luv = vCardUv.x < -0.5 ? vec2(0.0) : vec2(vCardUv.x, mod(vCardUv.y, 2.0));
          vec2 e2 = min(luv, 1.0 - luv) * vec2(1.0, 1.4);
          float edge = 1.0 - smoothstep(0.0, 0.075, min(e2.x, e2.y));
          float pulse = mix(1.0, 0.55 + 0.45 * sin(uTime * 4.0), vFx.w);
          totalEmissiveRadiance += vec3(1.0, 0.78, 0.25) * vFx.x * pulse * (edge * 1.6 + 0.08);
          totalEmissiveRadiance += diffuseColor.rgb * 0.16; // gi\u1EA5y t\u1EF1 s\xE1ng nh\u1EB9: gi\u1EEF m\xE0u kem nh\u01B0 l\xE1 DOM
          // v\u1EC7t s\xE1ng qu\xE9t ch\xE9o (th\u1EAFng v\xE1n): d\u1EA3i s\xE1ng ch\u1EA1y t\u1EEB g\xF3c d\u01B0\u1EDBi-tr\xE1i l\xEAn g\xF3c tr\xEAn-ph\u1EA3i trong 0,7 gi\xE2y
          if (vShine > 0.0 && vCardUv.x >= 0.0) {
            float st = (uTime - vShine) / 0.7;
            if (st > 0.0 && st < 1.0) {
              float d = (luv.x + luv.y / 1.4) * 0.5 - (st * 1.5 - 0.25);
              totalEmissiveRadiance += vec3(1.0, 0.92, 0.62) * exp(-d * d * 180.0) * 0.9 * sin(st * 3.14159);
            }
          }`)},r.customProgramCacheKey=()=>"vct-card-v4",this.material=r,this.mesh=new Ss(i,r,e),this.mesh.instanceMatrix.setUsage(Ls),this.mesh.castShadow=!0,this.mesh.receiveShadow=!1,this.mesh.frustumCulled=!1,this.mesh.count=0,this.owners=[],this._m=new Wt,this._q=new ve,this._e=new gn(0,0,0,"XYZ"),this._p=new I,this._s=new I}alloc(t){if(this.mesh.count>=this.max)return!1;let e=this.mesh.count++;return this.owners[e]=t,t.idx=e,this.write(t),!0}free(t){let e=t.idx;if(e==null||e<0||this.owners[e]!==t)return;let n=this.mesh.count-1;if(e!==n){let i=this.owners[n];this.owners[e]=i,i.idx=e,this.write(i)}this.owners[n]=null,this.mesh.count=n,t.idx=-1,this.dirty=!0}write(t){let e=t.idx;if(e==null||e<0)return;this._e.set(t.rx,t.ry,t.rz),this._q.setFromEuler(this._e),this._p.set(t.x,t.y,t.z);let n=Math.max(1e-4,t.s);this._s.set(n,n,n),this._m.compose(this._p,this._q,this._s),this.mesh.setMatrixAt(e,this._m),this.atlasAttr.array[e]=t.atlas;let i=this.fxAttr.array;i[e*4]=t.glow||0,i[e*4+1]=t.bob||0,i[e*4+2]=t.dim||0,i[e*4+3]=t.pulse||0;let r=this.tintAttr.array,a=t.tint;r[e*4]=a?a[0]:0,r[e*4+1]=a?a[1]:0,r[e*4+2]=a?a[2]:0,r[e*4+3]=(a?1:0)+(t.eaten?2:0),this.shineAttr.array[e]=t.shineAt||0,this.dirty=!0}writeAll(){for(let t=0;t<this.mesh.count;t++)this.write(this.owners[t])}flush(){this.dirty&&(this.mesh.instanceMatrix.needsUpdate=!0,this.atlasAttr.needsUpdate=!0,this.fxAttr.needsUpdate=!0,this.tintAttr.needsUpdate=!0,this.shineAttr.needsUpdate=!0,this.dirty=!1)}get count(){return this.mesh.count}dispose(){this.mesh.geometry.dispose(),this.material.dispose()}};var Im=30,os=[{name:"cao",dpr:1.75,shadow:1024,cell:160,aa:!0},{name:"v\u1EEBa",dpr:1.5,shadow:512,cell:128,aa:!0},{name:"th\u1EA5p",dpr:1.15,shadow:0,cell:104,aa:!1}],Ec=class{constructor(t,{tier:e=0,onSlow:n}={}){this.host=t,this.tierIdx=e,this.onSlow=n,this.W=1,this.H=1,this.D=1e3,this.uTime={value:0},this.scene=new Yn,this.camera=new Ve(Im,1,10,5e3),this.shake={x:0,y:0},this._createRenderer(),this.hemi=new Ni(16775920,6965808,2.5),this.scene.add(this.hemi),this.sun=new Kn(16774112,1.35),this.scene.add(this.sun,this.sun.target),this.lamp=new Ts(16769452,.55,0,0),this.lampBase=.55,this.scene.add(this.lamp);let i=r=>{let a=new ws({opacity:r});return a.depthWrite=!1,a};this.tablePlane=new ue(new pi(1,1),i(.34)),this.handPlane=new ue(new pi(1,1),i(.26));for(let r of[this.tablePlane,this.handPlane])r.receiveShadow=!0,r.renderOrder=-1,this.scene.add(r);this.handPlane.visible=!1,this.table={cx:0,cy:0,tilt:.4,n:new I(0,0,1),p:new I},this.big=document.documentElement.classList.contains("big-mode"),this.atlasCanvas=Ju(os[this.tierIdx].cell,this.big),this.atlas=new En(this.atlasCanvas),this.atlas.colorSpace=Ae,this.atlas.anisotropy=Math.min(4,this.renderer.capabilities.getMaxAnisotropy()),this.cards=new Ac(this.atlas,192,this.uTime),this.scene.add(this.cards.mesh),this.burst=new Ku(this.scene),this._applyTier(),this.busyUntil=0,this.ambient=!1,this.needs=!0,this.running=!1,this._frames=[],this._slowWindows=0,this._tick=this._tick.bind(this)}_createRenderer(){let t=os[this.tierIdx],e=new as({antialias:t.aa,alpha:!0,powerPreference:"high-performance",premultipliedAlpha:!0});e.setClearColor(0,0),e.shadowMap.type=es;let n=e.domElement;n.className="g3d-canvas",n.setAttribute("aria-hidden","true"),n.addEventListener("webglcontextlost",i=>{i.preventDefault(),this.lost=!0,this.onSlow&&this.onSlow("lost")}),this.host.appendChild(n),this.renderer=e}_applyTier(){let t=os[this.tierIdx];this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,t.dpr)),this.renderer.shadowMap.enabled=t.shadow>0,this.sun.castShadow=t.shadow>0,t.shadow&&(this.sun.shadow.mapSize.set(t.shadow,t.shadow),this.sun.shadow.radius=6,this.sun.shadow.blurSamples=10,this.sun.shadow.bias=-5e-4,this.sun.shadow.map&&(this.sun.shadow.map.dispose(),this.sun.shadow.map=null)),this.tablePlane.visible=t.shadow>0,this.cards.material.needsUpdate=!0,this.resize(this.W,this.H,!0)}degrade(){return this.tierIdx>=os.length-1?!1:(this.tierIdx++,this._applyTier(),this.redrawAtlas(),!0)}resize(t,e,n){if(t=Math.max(1,Math.round(t)),e=Math.max(1,Math.round(e)),!n&&t===this.W&&e===this.H)return;this.W=t,this.H=e,this.renderer.setSize(t,e,!1),this.D=e/2/Math.tan(Ds.degToRad(Im/2));let i=this.camera;i.aspect=t/e,i.near=this.D*.55,i.far=this.D*1.45,i.position.set(this.shake.x,this.shake.y,this.D),i.updateProjectionMatrix();let r=Math.max(t,e);this.sun.position.set(-.22*r,.62*r,this.D*.9),this.sun.target.position.set(0,0,0);let a=this.sun.shadow.camera;a.left=-r*.75,a.right=r*.75,a.top=r*.75,a.bottom=-r*.75,a.near=1,a.far=this.D*3,a.updateProjectionMatrix(),this.burst.setScale(Math.min(t,e)),this.needs=!0}flat(t,e,n=0,i=new I){let r=(this.D-n)/this.D;return i.set((t-this.W/2)*r,(this.H/2-e)*r,n)}onTable(t,e,n=0,i=new I){let r=this.table,a=new I(0,0,this.D),o=new I(t-this.W/2,this.H/2-e,0).sub(a),l=o.dot(r.n),c=Math.abs(l)<1e-6?1:(r.p.clone().sub(a).dot(r.n)+n)/l;return i.copy(a).addScaledVector(o,c)}sizeAt(t,e){return t*(this.D-e)/this.D}setTable(t,e,n,i,r){let a=this.table;a.tilt=r,a.p.set(t-this.W/2,this.H/2-e,0),a.n.set(0,Math.sin(r),Math.cos(r)),this.tablePlane.position.copy(a.p),this.tablePlane.rotation.set(-r,0,0),this.tablePlane.scale.set(n*1.25,i*1.4,1),this.lamp.position.copy(a.p).addScaledVector(a.n,this.D*.45),this.needs=!0}setHand(t,e,n,i){if(!n){this.handPlane.visible=!1;return}this.handPlane.visible=os[this.tierIdx].shadow>0,this.flat(t,e,-14,this.handPlane.position),this.handPlane.scale.set(n*1.1,i*1.5,1),this.needs=!0}keepAlive(t){this.busyUntil=Math.max(this.busyUntil,performance.now()+t),this.start()}requestRender(){this.needs=!0,this.start()}start(){this.running||this.lost||(this.running=!0,this._last=0,this._gsap.ticker.add(this._tick))}stop(){this.running&&(this.running=!1,this._gsap.ticker.remove(this._tick))}useTicker(t){this._gsap=t}_tick(t){let e=performance.now(),n=this.isBusy&&this.isBusy()||e<this.busyUntil||this.burst.alive,i=this.ambient&&!this.noAmbient&&(!this._lastAmbient||e-this._lastAmbient>31);if(!n&&!i&&!this.needs){(!this.ambient||this.noAmbient)&&this.stop();return}i&&(n||(this._ambSlow=e-this._lastAmbient>60&&e-this._lastAmbient<400?(this._ambSlow||0)+1:0,this._ambSlow>12&&(this.noAmbient=!0)),this._lastAmbient=e),n?this._watch(e):this._prevNow=0,this.uTime.value=t,this.onFrame&&this.onFrame(n),this.burst.update(e),this.cards.flush(),this.renderer.render(this.scene,this.camera),this.needs=!1}_watch(t){let e=this._frames;if(this._prevNow&&t-this._prevNow<400&&e.push(t-this._prevNow),this._prevNow=t,e.length<45)return;e.sort((i,r)=>i-r);let n=e[e.length>>1];e.length=0,n>31?++this._slowWindows>=2&&(this._slowWindows=0,!this.degrade()&&this.onSlow&&this.onSlow("slow")):this._slowWindows=0}redrawAtlas(){let t=Ju(os[this.tierIdx].cell,this.big),e=this.atlasCanvas.getContext("2d");(t.width!==this.atlasCanvas.width||t.height!==this.atlasCanvas.height)&&(this.atlasCanvas.width=t.width,this.atlasCanvas.height=t.height,this.atlas.dispose()),e.clearRect(0,0,this.atlasCanvas.width,this.atlasCanvas.height),e.drawImage(t,0,0),this.atlas.needsUpdate=!0,this.requestRender()}dispose(){this.stop(),this.cards.dispose(),this.atlas.dispose(),this.burst.dispose(),this.renderer.dispose(),this.renderer.domElement.remove()}},Ku=class{constructor(t,e=260){this.max=e,this.pos=new Float32Array(e*3),this.col=new Float32Array(e*3),this.vel=new Float32Array(e*3);let n=new pe;n.setAttribute("position",new Ge(this.pos,3)),n.setAttribute("color",new Ge(this.col,3));let i=document.createElement("canvas");i.width=i.height=64;let r=i.getContext("2d"),a=r.createRadialGradient(32,32,0,32,32,32);a.addColorStop(0,"rgba(255,255,240,1)"),a.addColorStop(.25,"rgba(255,220,120,.9)"),a.addColorStop(1,"rgba(255,180,40,0)"),r.fillStyle=a,r.fillRect(0,0,64,64),this.tex=new En(i),this.mat=new Li({size:14,map:this.tex,vertexColors:!0,transparent:!0,depthWrite:!1,blending:Cs,sizeAttenuation:!0}),this.points=new $i(n,this.mat),this.points.frustumCulled=!1,this.points.visible=!1,this.points.renderOrder=5,t.add(this.points),this.alive=!1,this.scale=600}setScale(t){this.scale=t,this.mat.size=Math.max(9,t*.03)}fire(t,e=140,n={}){e=Math.min(e,this.max);let i=this.scale;this.kind=n.ring?"ring":"burst";for(let r=0;r<this.max;r++){let a=r<e,o=Math.random()*Math.PI*2,l=.35+Math.random()*.9,c=i*(.35+Math.random()*.75);this.pos.set(a?[t.x,t.y,t.z+10]:[0,0,-1e5],r*3),n.ring?this.vel.set([Math.cos(o)*i*1.25,Math.sin(o)*i*.8,(Math.random()-.3)*i*.25],r*3):this.vel.set([Math.cos(o)*c*.9,Math.sin(o)*c*.6+l*i*.7,(Math.random()*.8+.2)*i*.6],r*3);let h=Math.random();n.red?this.col.set([1,.25+h*.35,.12+h*.1],r*3):this.col.set([1,.72+h*.25,.25+h*.35],r*3)}this.n=e,this.t0=performance.now(),this.prev=this.t0,this.alive=!0,this.points.visible=!0,this.mat.opacity=1,this.points.geometry.attributes.color.needsUpdate=!0}update(t){if(!this.alive)return;let e=Math.min(.05,(t-this.prev)/1e3);this.prev=t;let n=(t-this.t0)/1e3,i=this.kind==="ring",r=i?0:this.scale*1.6,a=i?.93:.985;for(let l=0;l<this.n;l++){let c=l*3;this.vel[c+1]-=r*e,this.vel[c]*=a,this.vel[c+2]*=.97,i&&(this.vel[c+1]*=a),this.pos[c]+=this.vel[c]*e,this.pos[c+1]+=this.vel[c+1]*e,this.pos[c+2]+=this.vel[c+2]*e}this.points.geometry.attributes.position.needsUpdate=!0;let o=i?.75:1.4;this.mat.opacity=Math.max(0,1-Math.max(0,n-o/2)/(o/2)),n>o&&(this.alive=!1,this.points.visible=!1)}dispose(){this.points.geometry.dispose(),this.mat.dispose(),this.tex.dispose()}};var N1={reveal:1,meld:1,eaten:1},Lm={pile:1,old:1},U1=220;function Dm(s,t,e={}){let n=[],i=s;if(e.deal){for(let c of s.keys())n.push({type:"gather",key:c});i=new Map}let r=[];for(let c of t)c.zone==="seat"&&c.seat&&!r.includes(c.seat)&&r.push(c.seat);let a=r.length+1,o=new Set,l=0;for(let c of t){o.add(c.key);let h=i.get(c.key);if(h)h.zone==="hand"&&c.zone!=="hand"?n.push({type:"play",key:c.key,from:null,delay:c.delay||0}):h.zone!==c.zone&&!(Lm[h.zone]&&Lm[c.zone])?n.push({type:"toss",key:c.key,toHand:c.zone==="hand",delay:(c.order||0)*40}):n.push({type:"move",key:c.key,zoneChanged:h.zone!==c.zone});else if(e.deal&&(c.zone==="hand"||c.zone==="seat")){let u=c.zone==="hand"?0:r.indexOf(c.seat)+1;n.push({type:"deal",key:c.key,delay:Math.min(1500,(c.order*a+u)*62)})}else(c.zone==="pile"||c.zone==="pond")&&c.from?n.push({type:"play",key:c.key,from:c.from,delay:c.delay||0}):c.zone==="hand"?n.push({type:"draw",key:c.key,from:"stock",delay:0}):c.zone==="seat"?n.push({type:"draw",key:c.key,from:"deck",delay:0}):c.zone==="board"?n.push({type:"draw",key:c.key,from:"deck",delay:l++*U1}):N1[c.zone]?n.push({type:"reveal",key:c.key,from:c.seat||null,delay:(c.order||0)*55}):n.push({type:"appear",key:c.key})}if(!e.deal){let c=0;for(let[h,u]of s)o.has(h)||(e.clearTo&&(u.zone==="pile"||u.zone==="old")?n.push({type:"clear",key:h,to:e.clearTo,delay:c++*35}):n.push({type:"remove",key:h}))}return n}var Qu=Ds.degToRad,Us=(s,t,e)=>s+(t-s)*e,F1=14,He={deal:.74,dealScale:.6,play:.44,lift:.13,land:.34,hover:.22,move:.42,handMove:.24,clear:.52,remove:.3,reveal:.5,win:1.7},O1={old:1.5,pile:8,stock:2,pond:3,meld:3,eaten:4,seat:3,reveal:3,board:4},B1=(s,t)=>!s&&!t||s&&t&&s[0]===t[0]&&s[1]===t[1]&&s[2]===t[2],Cc=class{constructor(t,e){this.scene=t,this.gsap=e,this.cards=new Map,this.retired=new Set,this.active=new Set,this.hoverKey=null,this.snap=null,this.uid=0,t.isBusy=()=>this.active.size>0,t.onFrame=n=>this._frame(n)}sync(t,e={}){if(!t)return;let n=this.scene;this.snap=t,n.resize(t.W,t.H),n.setTable(t.table.x,t.table.y,t.table.w,t.table.h,Qu(t.table.tiltDeg+(t.table.flat?0:F1))),t.hand?n.setHand(t.hand.x,t.hand.y,t.hand.w,t.hand.h):n.setHand(0,0,0,0);let i=new Map(t.items.map(l=>[l.key,l])),r=new Map([...this.cards].map(([l,c])=>[l,{zone:c.zone}])),a=Dm(r,t.items,e);for(let l of a){let c=i.get(l.key);switch(l.type){case"gather":this._gather(this.cards.get(l.key));break;case"deal":this._deal(c,l.delay);break;case"play":this._play(c,l.from,l.delay,e.chop);break;case"reveal":this._reveal(c,l.from,l.delay);break;case"draw":this._draw(c,l.from,l.delay);break;case"toss":this._toss(this.cards.get(l.key),c,l.delay);break;case"appear":this._appear(c);break;case"move":this._move(this.cards.get(l.key),c);break;case"clear":this._clear(this.cards.get(l.key),l.to,l.delay);break;case"remove":this._remove(this.cards.get(l.key));break;default:break}}for(let[l,c]of this.cards){let h=i.get(l);h&&(c.item=h,(!B1(c.tint,h.tint)||!!c.eaten!=!!h.eaten)&&(c.tint=h.tint,c.eaten=h.eaten,n.cards.dirty=!0))}for(let l of e.flights||[])this.flight(l.from,l.to,l.delay||0);e.deal&&this._deckStack();let o=!1;for(let[l,c]of this.cards){let h=i.get(l);if(!h)continue;let u=this._fx(h);(u.pulse||u.bob)&&(o=!0),(c.glow!==u.glow||c.dim!==u.dim||c.bob!==u.bob)&&this._tween(c,"fx",{glow:u.glow,dim:u.dim,bob:u.bob,duration:.22,ease:"power2.out"}),c.pulse=u.pulse}n.ambient=o,n.requestRender()}hover(t){if(t===this.hoverKey)return;let e=this.hoverKey;this.hoverKey=t;for(let n of[e,t]){let i=n&&this.cards.get(n),r=i&&this.snap&&this.snap.items.find(a=>a.key===n);if(i&&r&&r.zone==="hand"&&(!this._busyCard(i)||i.tw.pos.sliding)){let a=this._target(r);this._slide(i,a,He.hover)}}}win(t){let e=this.scene,n=[...this.cards.values()].filter(c=>c.zone==="pile");n.length||(n=[...this.cards.values()].filter(c=>c.zone==="meld"&&c.item&&c.item.seat===t).slice(0,12)),n.length||(n=[...this.cards.values()].filter(c=>c.item&&c.item.highlight&&c.zone!=="hand")),!n.length&&t==="hand"&&(n=[...this.cards.values()].filter(c=>c.zone==="hand")),n.forEach((c,h)=>{let u=c.item?this._target(c.item):{x:c.x,y:c.y,z:c.z,rx:c.rx,ry:c.ry,s:c.s,rz:c.rz};this._timeline(c,"pos",{delay:h*.05}).to(c,{z:u.z+130,s:u.s*1.3,duration:He.win*.55,ease:"elastic.out(1, 0.55)"},0).to(c,{x:u.x,y:u.y,rx:u.rx,ry:u.ry,duration:.25,ease:"power2.out"},0).to(c,{rz:u.rz+Math.PI*4,duration:He.win*.8,ease:"power3.out"},0).to(c,{z:u.z,s:u.s,duration:He.win*.25,ease:"power3.in"},He.win*.75).add(()=>{c.rz=u.rz,h===n.length-1&&this._impact(c,.6)})});let i=e.camera,r=this.gsap.timeline({onUpdate:()=>i.updateProjectionMatrix()});r.to(i,{zoom:1.035,duration:.42,ease:"power2.out"}).to(i,{zoom:1,duration:1,ease:"elastic.out(1, 0.5)"}),this._track(r);let a=t&&this.snap&&this.snap.anchors[t]||this.snap&&this.snap.table||{x:e.W/2,y:e.H/2},o=n.length?new I(n[0].x,n[0].y,n[0].z):e.onTable(a.x,a.y,20);e.burst.fire(o,240);let l=this.gsap.ticker.time+.25;n.forEach((c,h)=>{c.shineAt=l+h*.07}),e.cards.dirty=!0,this.lampFlash(2.2,1.5),e.keepAlive(1900+n.length*70),e.requestRender()}lampFlash(t,e,n){let i=this.scene,r=i.lamp;if(!r)return;n&&r.color.set(n);let a=this.gsap.timeline({onComplete:()=>r.color.set(16769452)});a.to(r,{intensity:t,duration:e*.18,ease:"power2.out"}).to(r,{intensity:i.lampBase,duration:e*.82,ease:"power2.inOut"}),this._track(a)}lose(t,e=8){let n=a=>a.item&&(!this._busyCard(a)||a.tw.pos.sliding),i=[...this.cards.values()].filter(a=>a.zone==="hand"&&n(a));if(!i.length&&t&&(i=[...this.cards.values()].filter(a=>a.item&&a.item.seat===t&&a.card&&n(a))),[...this.cards.values()].some(a=>a.item&&a.card&&(a.zone==="hand"||a.item.seat===t)&&!n(a))&&e>0){setTimeout(()=>this.lose(t,e-1),250);return}i.forEach((a,o)=>{let l=this._target(a.item),c=this._fx(a.item).dim,h=Math.max(14,l.s*.4);this._timeline(a,"pos",{delay:o*.04}).to(a,{x:l.x,y:l.y-h,z:l.z,rx:l.rx-.7,rz:l.rz+(o%2?-.16:.16),s:l.s,dim:1,duration:.6,ease:"bounce.out"}).to(a,{...l,dim:c,duration:.6,ease:"power2.inOut"},"+=1.1")}),this.scene.requestRender()}chop(){let t=this.scene,e=[...this.cards.values()].filter(l=>l.zone==="pile");if(e.length){let l=e[Math.floor(e.length/2)];setTimeout(()=>t.burst.fire(new I(l.x,l.y,l.z),220,{ring:!0,red:!0}),60)}this.lampFlash(2.2,.9,16742986),t.keepAlive(1200);let n=this.scene.shake,i=this.scene.camera,r=this.gsap.timeline({onUpdate:()=>{i.position.x=n.x,i.position.y=n.y}}),a=9;for(let l=0;l<a;l++)r.to(n,{x:(l%2?-1:1)*(12+Math.random()*8)*(1-l/a),y:(Math.random()-.5)*26*(1-l/a),duration:.045,ease:"none"});r.to(n,{x:0,y:0,duration:.06}),this._track(r);let o=this.gsap.timeline({onUpdate:()=>i.updateProjectionMatrix()});o.to(i,{zoom:1.05,duration:.09,ease:"power3.out"}).to(i,{zoom:1,duration:.7,ease:"elastic.out(1, 0.45)"}),this._track(o)}_impact(t,e){let n=this.gsap.ticker.time;if(!(n-(this.hitAt||-1)<.18)){this.hitAt=n;for(let i of this.cards.values()){if(i===t||!i.item||i.zone!=="pile"&&i.zone!=="old"&&i.zone!=="pond"||this._busyCard(i))continue;let r=this._target(i.item),a=this._timeline(i,"pos");a.sliding=!0,a.to(i,{z:r.z+16+22*e,rz:r.rz+(Math.random()-.5)*.3*e,duration:.1,ease:"power2.out"}).to(i,{...r,duration:.24,ease:"bounce.out"})}this.onImpact&&t.item&&this.onImpact(t.item,e)}}_deal(t,e){let n=this._target(t),i=this._create(t,this._fromAnchor("deck",n.s*.3,!0,6+Math.random()*3));i.rz+=(Math.random()-.5)*.9,this._fly(i,n,{delay:e/1e3,duration:He.deal,ease:"power2.out",arc:n.s*1.7,turns:Math.random()<.5?1:-1,scaleEase:"back.out(1.5)",scaleDuration:He.dealScale})}_play(t,e,n,i){let r=this._target(t),a=this.cards.get(t.key),o=!!a;a||(a=this._create(t,this._fromAnchor(e,r.s*.55,!0,10))),a.zone=t.zone,this._fly(a,r,{delay:(n||0)/1e3+(o?0:.04),lift:o?40:0,duration:He.play*(i?1.05:1),ease:"power1.in",arc:r.s*(i?3.6:2.6),wobble:.5,turns:this._turn(t),bump:i?1.24:1.13,flash:!0,impact:i?.9:.35})}_turn(t){return(t.order===0||!this.turnDir)&&(this.turnDir=Math.random()<.5?1:-1),this.turnDir}_reveal(t,e,n){let i=this._target(t),r=this._create(t,this._fromAnchor(e,i.s*.6,!0,6));this._fly(r,i,{delay:n/1e3,duration:He.reveal,ease:"power2.out",arc:i.s*.8})}_draw(t,e,n){let i=this._target(t),r=this._create(t,this._fromAnchor(this.snap&&this.snap.anchors[e]?e:"deck",i.s*.55,!0,8));n&&(r.s=1e-4),this._fly(r,i,{delay:(n||0)/1e3,duration:He.deal,ease:"power2.out",arc:i.s*1.3,wobble:.3,scaleEase:"back.out(1.4)",scaleDuration:He.dealScale})}_toss(t,e,n){if(!t){this._appear(e);return}t.zone=e.zone,t.item=e;let i=this._target(e);this._fly(t,i,{delay:(n||0)/1e3,lift:14,duration:He.play,ease:"power1.inOut",arc:Math.max(i.s,t.s)*2.4,wobble:.4,turns:1,bump:1.15,flash:!0})}flight(t,e,n){let i=this.snap,r=i&&i.anchors[e];if(!r)return;let a=this._fromAnchor(t,this.scene.sizeAt(46,8),!0,8),o=this._create({key:"FLY:"+this.uid++,card:null,zone:"deck"},a);this._retire(o);let l=this.scene.onTable(r.x,r.y,16);this._fly(o,{x:l.x,y:l.y,z:l.z,rx:a.rx,ry:Math.PI,rz:(Math.random()-.5)*.8,s:a.s*.55},{delay:(n||0)/1e3,duration:He.deal*.8,ease:"power2.inOut",arc:a.s*1.2}).to(o,{s:1e-4,duration:.12,ease:"power2.in"}).add(()=>this._free(o))}_appear(t){let e=this._target(t),n=this._create(t,{...e,s:1e-4});this._tween(n,"pos",{s:e.s,duration:.32,ease:"back.out(1.6)"})}_move(t,e){if(!t)return;t.zone=e.zone,t.item=e;let n=this._target(e);this._busyCard(t)&&!t.tw.pos.sliding||Math.abs(t.x-n.x)+Math.abs(t.y-n.y)+Math.abs(t.z-n.z)+Math.abs(t.s-n.s)*2+(Math.abs(t.rx-n.rx)+Math.abs(t.ry-n.ry)+Math.abs(t.rz-n.rz))*40<.5||this._slide(t,n,e.zone==="hand"?He.handMove:He.move)}_slide(t,e,n){this._tween(t,"pos",{...e,duration:n,ease:"power2.out"}).sliding=!0}_settle(t){this.cards.get(t.key)===t&&t.item&&this._move(t,t.item)}_clear(t,e,n){if(!t)return;this._retire(t);let i=this.snap&&this.snap.anchors[e]||null,r=i?this.scene.onTable(i.x,i.y,14):new I(t.x,t.y,t.z);this._timeline(t,"pos",{delay:n/1e3,onComplete:()=>this._free(t)}).to(t,{z:t.z+60,rz:t.rz+(Math.random()-.5)*.8,duration:.16,ease:"power2.out"}).to(t,{x:r.x,y:r.y,z:r.z,s:t.s*.22,rz:t.rz+(Math.random()<.5?-1:1)*Math.PI*1.5,duration:He.clear,ease:"power2.in"}).to(t,{s:1e-4,duration:.08})}_remove(t){t&&(this._retire(t),this._tween(t,"pos",{s:1e-4,z:t.z+8,duration:He.remove,ease:"power2.in",onComplete:()=>this._free(t)}))}_gather(t){if(!t)return;this._retire(t);let e=this.snap&&this.snap.anchors.deck,n=e?this.scene.onTable(e.x,e.y,4):new I(t.x,t.y,t.z);this._timeline(t,"pos",{delay:Math.random()*.12,onComplete:()=>this._free(t)}).to(t,{x:n.x,y:n.y,z:n.z,s:t.s*.3,ry:Math.PI,rx:-this.scene.table.tilt,duration:.42,ease:"power2.in"}).to(t,{s:1e-4,duration:.08})}_deckStack(){let t=this.snap&&this.snap.anchors.deck;if(!t)return;let e=Math.min(1.6,Math.max(.6,this.snap.items.length*.05));for(let n=0;n<6;n++){let i=this.scene.onTable(t.x,t.y,2+n*1.6),r=this._create({key:"DECK:"+this.uid++,card:null,zone:"deck"},{x:i.x+n*.6,y:i.y+n*.8,z:i.z,rx:-this.scene.table.tilt,ry:Math.PI,rz:n%2?.03:-.02,s:1e-4});this._retire(r);let a=this.scene.sizeAt(46,i.z);this._timeline(r,"pos",{onComplete:()=>this._free(r)}).to(r,{s:a,duration:.2,ease:"power2.out",delay:n*.02}).to(r,{s:1e-4,z:r.z+12,duration:.16,ease:"power2.in"},.15+e*(5-n)/6)}}_fly(t,e,n){let i=this._timeline(t,"pos",{delay:n.delay||0});n.lift&&i.to(t,{z:t.z+n.lift,duration:He.lift,ease:"power2.out"});let r={},a={t:0},o=n.wobble?(Math.random()-.5)*n.wobble:0,l=(Math.random()-.5)*.5,c=(n.turns||0)*Math.PI*2;return i.add(()=>{Object.assign(r,{x:t.x,y:t.y,z:t.z,rx:t.rx,ry:t.ry,rz:t.rz,s:t.s}),Math.abs(r.ry-e.ry)>Math.PI&&(r.ry+=r.ry>e.ry?-Math.PI*2:Math.PI*2)}),i.to(a,{t:1,duration:n.duration,ease:n.ease,onUpdate:()=>{let h=a.t,u=Math.sin(h*Math.PI);t.x=Us(r.x,e.x,h),t.y=Us(r.y,e.y,h),t.z=Us(r.z,e.z,h)+u*(n.arc||0),t.rx=Us(r.rx,e.rx,h)+u*-.32*(n.arc?1:0),t.ry=Us(r.ry,e.ry,h)+u*o,t.rz=Us(r.rz,e.rz,h)+u*l-c*(1-h),n.scaleEase||(t.s=Us(r.s,e.s,h))}}),n.scaleEase&&i.fromTo(t,{s:t.s},{s:e.s,duration:n.scaleDuration||n.duration,ease:n.scaleEase,immediateRender:!1},"<"),n.impact&&i.add(()=>this._impact(t,n.impact)),n.bump&&i.to(t,{s:e.s*n.bump,z:e.z+e.s*(n.bump-1)*2,duration:He.land*.35,ease:"power2.out"}).to(t,{s:e.s,z:e.z,duration:He.land*.65,ease:"bounce.out"}),n.flash&&i.fromTo(t,{glow:1},{glow:()=>this._fx(t.item||{}).glow,duration:.8,ease:"power2.out"},"<"),i}_target(t){let e=this.scene,n=!!t.card;if(t.zone==="hand"){let a=this.hoverKey===t.key,o=t.order*3+(t.selected?12:0)+(a?22:0),l=e.flat(t.x,t.y-(a?11:0),o);return{x:l.x,y:l.y,z:l.z,rx:a?.16:0,ry:0,rz:-Qu(t.rot),s:e.sizeAt(t.w,o)}}let i=(O1[t.zone]||3)+t.order*(t.zone==="stock"?1.6:2.5),r=e.onTable(t.x,t.y,i);return{x:r.x,y:r.y,z:r.z,rx:-e.table.tilt,ry:n?0:Math.PI,rz:(n?-1:1)*Qu(t.rot),s:e.sizeAt(t.w,r.z)}}_fx(t){let e=this.snap||{},n=t.zone==="hand"&&e.myTurn&&e.hasPlay&&!t.unplayable&&!t.selected;return{glow:t.selected?1:t.highlight?.9:n?.4:0,pulse:t.highlight||n?1:0,bob:t.highlight?1:n?.5:0,dim:t.unplayable?1:0}}_fromAnchor(t,e,n,i){let r=this.scene,a=t&&this.snap&&this.snap.anchors[t]||this.snap&&this.snap.anchors.deck||{x:r.W/2,y:r.H/3},o=r.onTable(a.x,a.y,i||4);return{x:o.x,y:o.y,z:o.z,rx:-r.table.tilt,ry:n?Math.PI:0,rz:0,s:e}}_create(t,e){let n={key:t.key,card:t.card,zone:t.zone,item:t,atlas:t.card?Rm(t.card):52,tint:t.tint||null,eaten:!!t.eaten,x:0,y:0,z:0,rx:0,ry:0,rz:0,s:1,glow:0,bob:0,dim:0,pulse:0,idx:-1,tw:{},...e};return this.scene.cards.alloc(n)&&t.zone!=="deck"&&this.cards.set(t.key,n),n}_retire(t){this.cards.get(t.key)===t&&this.cards.delete(t.key),t.retiredAs=this.uid++,this.retired.add(t)}_free(t){for(let e in t.tw)t.tw[e]&&t.tw[e].kill();this.retired.delete(t),this.cards.get(t.key)===t&&this.cards.delete(t.key),this.scene.cards.free(t),this.scene.requestRender()}_busyCard(t){return!!(t.tw.pos&&this.active.has(t.tw.pos))}_tween(t,e,n){t.tw[e]&&t.tw[e].kill();let i=this.gsap.to(t,n);return t.tw[e]=i,this._track(i,e==="pos"?t:null)}_timeline(t,e,n={}){t.tw[e]&&t.tw[e].kill();let i=this.gsap.timeline(n);return t.tw[e]=i,this._track(i,e==="pos"?t:null)}_track(t,e){this.active.add(t);let n=()=>{this.active.delete(t),this.scene.requestRender()},i=t.eventCallback("onComplete");return t.eventCallback("onComplete",()=>{i&&i(),n(),e&&e.tw.pos===t&&this._settle(e)}),t.eventCallback("onInterrupt",n),this.scene.start(),t}_frame(t){if(!t&&!this.scene.cards.dirty)return;let e=this.scene.cards;for(let n of this.cards.values())e.write(n);for(let n of this.retired)e.write(n)}debug(){return{cards:this.cards.size,retired:this.retired.size,instances:this.scene.cards.count,active:this.active.size,tier:this.scene.tierIdx,list:[...this.cards.values()].map(t=>({key:t.key,zone:t.zone,x:Math.round(t.x),y:Math.round(t.y),z:Math.round(t.z),s:Math.round(t.s),idx:t.idx})),gpu:(()=>{let t=this.scene.cards,e=(n,i,r)=>Array.from(n.array.slice(i*r,i*r+r),a=>Math.round(a*100)/100);return Array.from({length:t.count},(n,i)=>({i,atlas:t.atlasAttr.array[i],fx:e(t.fxAttr,i,4),tint:e(t.tintAttr,i,4),m:e(t.mesh.instanceMatrix,i,16).filter((r,a)=>a>=12&&a<15)}))})()}}clearAll(){for(let t of[...this.cards.values(),...this.retired])this._free(t);this.cards.clear(),this.retired.clear()}};function z1(s,t){if(t.has(s))return t.get(s);let e=0,n=getComputedStyle(s).transform;if(n&&n!=="none"){let i=n.match(/matrix(3d)?\(([^)]+)\)/);if(i){let r=i[2].split(",").map(Number);e=Math.atan2(r[1],r[0])*180/Math.PI}}return t.set(s,e),e}function k1(s,t,e){let n=0;for(let i=s;i&&i!==t;i=i.parentElement)n+=z1(i,e);return n}var Rc=(s,t)=>({x:s.left+s.width/2-t.left,y:s.top+s.height/2-t.top}),V1=[[".my-panel, .xd-me","hand"],[".xd-seat, .xd-dcards","xd"],[".pk-board","board"],[".pile-cur","pile"],[".pile-old","old"],[".seat-cards.reveal","reveal"],[".ph-stock","stock"],[".ph-row.disc","pond"],[".ph-melds","meld"],[".ph-eaten","eaten"],[".seat-cards","seat"]];function G1(s){if(!s)return null;s=s.trim();let t,e,n,i=s.match(/^#([0-9a-f]{6})$/i);if(i){let a=parseInt(i[1],16);t=a>>16,e=a>>8&255,n=a&255}else{let a=s.match(/rgba?\(([^)]+)\)/);if(!a)return null;[t,e,n]=a[1].split(",").map(Number)}let r=a=>(a/=255,a<=.04045?a/12.92:((a+.055)/1.055)**2.4);return[r(t),r(e),r(n)]}function Nm(s){let t=s.querySelector(".ct-wrap, .xd-layout"),e=s.querySelector(".ct-felt, .xd-felt");if(!t||!e)return null;let n=e.hasAttribute("data-g3d-flat"),i=s.getBoundingClientRect(),r=new Map,a=new Map,o=e.getBoundingClientRect(),l=parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--table-tilt"))||0,c=document.body.classList.contains("lite"),h={W:i.width,H:i.height,table:{...Rc(o,i),w:o.width,h:o.height,tiltDeg:c||n?0:l,flat:n},hand:null,anchors:{},items:[],myTurn:!!s.querySelector(".my-panel.active"),hasPlay:!!s.querySelector(".pile-cur")},u=s.querySelector(".my-panel .hand-fan, .my-panel .hole, .xd-me .xd-hand");if(u){let _=u.getBoundingClientRect();h.hand={...Rc(_,i),w:_.width,h:_.height}}for(let _ of s.querySelectorAll("[data-anchor]")){let p=_.dataset.anchor,g=p.startsWith("seat-")&&_.querySelector(".seat-av")||_;h.anchors[p]=Rc(g.getBoundingClientRect(),i)}let d=!!s.querySelector(".ph-stock.can"),f={},m=s.querySelectorAll(".ct-table .playing-card, .my-panel .hand-fan .playing-card, .my-panel .hole .playing-card, .xd-hand .playing-card");for(let _ of m){if(_.closest(".deck"))continue;let p="table",g=null;for(let[U,D]of V1)if(g=_.closest(U),g){p=D;break}let v=_.closest('[data-anchor^="seat-"]'),M=!v&&_.closest('[data-key^="pond-"]'),y=v?v.dataset.anchor:M?"seat-"+M.dataset.key.slice(5):null,w=_.classList.contains("back")?null:_.dataset.card||null;p==="xd"&&(p=w?"reveal":"seat");let b=p+"|"+(y||""),x=(f[b]=(f[b]||0)+1)-1,S=w||`B:${y||p}:${_.dataset.key||x}`,E=_.matches(".g0,.g1,.g2,.g3")?_:_.closest(".ph-row.meld"),C=null;E&&(a.has(E)||a.set(E,G1(getComputedStyle(E).getPropertyValue("--mc"))),C=a.get(E));let L=_.getBoundingClientRect();h.items.push({key:S,card:w,zone:p,seat:y,order:x,...Rc(L,i),w:_.offsetWidth,h:_.offsetHeight,rot:k1(_,t,r),selected:_.classList.contains("selected"),highlight:_.classList.contains("highlight")||p==="stock"&&d&&!_.nextElementSibling?.classList.contains("playing-card"),unplayable:_.classList.contains("unplayable")||!!_.closest(".seat.folded"),eaten:_.classList.contains("ph-ate")||p==="eaten",tint:C,from:_.dataset.flipFrom||null,delay:Number(_.dataset.flipDelay||0)})}return h}var $a=new I;function Bn(s,t,e,n,i,r){let a=2*Math.PI*i/4,o=Math.max(r-2*i,0),l=Math.PI/4;$a.copy(t),$a[n]=0,$a.normalize();let c=.5*a/(a+o),h=1-$a.angleTo(s)/l;return Math.sign($a[e])===1?h*c:o/(a+o)+c+c*(1-h)}var Pc=class s extends Fn{constructor(t=1,e=1,n=1,i=2,r=.1){let a=i*2+1;if(r=Math.min(t/2,e/2,n/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:i,radius:r},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let l=new I,c=new I,h=new I(t,e,n).divideScalar(2).subScalar(r),u=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,m=u.length/6,_=new I,p=.5/a;for(let g=0,v=0;g<u.length;g+=3,v+=2)switch(l.fromArray(u,g),c.copy(l),c.x-=Math.sign(c.x)*p,c.y-=Math.sign(c.y)*p,c.z-=Math.sign(c.z)*p,c.normalize(),u[g+0]=h.x*Math.sign(l.x)+c.x*r,u[g+1]=h.y*Math.sign(l.y)+c.y*r,u[g+2]=h.z*Math.sign(l.z)+c.z*r,d[g+0]=c.x,d[g+1]=c.y,d[g+2]=c.z,Math.floor(g/m)){case 0:_.set(1,0,0),f[v+0]=Bn(_,c,"z","y",r,n),f[v+1]=1-Bn(_,c,"y","z",r,e);break;case 1:_.set(-1,0,0),f[v+0]=1-Bn(_,c,"z","y",r,n),f[v+1]=1-Bn(_,c,"y","z",r,e);break;case 2:_.set(0,1,0),f[v+0]=1-Bn(_,c,"x","z",r,t),f[v+1]=Bn(_,c,"z","x",r,n);break;case 3:_.set(0,-1,0),f[v+0]=1-Bn(_,c,"x","z",r,t),f[v+1]=1-Bn(_,c,"z","x",r,n);break;case 4:_.set(0,0,1),f[v+0]=1-Bn(_,c,"x","y",r,t),f[v+1]=1-Bn(_,c,"y","x",r,e);break;case 5:_.set(0,0,-1),f[v+0]=Bn(_,c,"x","y",r,t),f[v+1]=1-Bn(_,c,"y","x",r,e);break}}static fromJSON(t){return new s(t.width,t.height,t.depth,t.segments,t.radius)}};var Fm=[1,6,2,5,3,4],H1=[[[1,0,0],[0,1,0],[0,0,1]],[[-1,0,0],[0,1,0],[0,0,-1]],[[0,0,-1],[0,1,0],[1,0,0]],[[0,0,1],[0,1,0],[-1,0,0]],[[1,0,0],[0,0,-1],[0,1,0]],[[1,0,0],[0,0,1],[0,-1,0]]],W1={1:[4],2:[0,8],3:[0,4,8],4:[0,2,6,8],5:[0,2,4,6,8],6:[0,2,3,5,6,8]},Um=30;function X1(s,t=0){let e=Math.max(0,Fm.indexOf(s)),[n,i,r]=H1[e],a=new Wt().set(n[0],n[1],n[2],0,i[0],i[1],i[2],0,r[0],r[1],r[2],0,0,0,0,1),o=new ve().setFromRotationMatrix(a);return new ve().setFromAxisAngle(new I(0,0,1),t).multiply(o)}function q1(s,t=3.4){let e=[[.4,1],[.68,.34],[.84,.1]];if(s<e[0][0]){let i=s/e[0][0];return t*(1-i*i)}for(let i=1;i<e.length;i++)if(s<e[i][0]){let r=e[i-1][0],a=(s-r)/(e[i][0]-r);return e[i-1][1]*4*a*(1-a)}let n=e[e.length-1][0];if(s<.92){let i=(s-n)/(.92-n);return e[e.length-1][1]*4*i*(1-i)}return 0}function Y1(s,t,e,n){let i=s.createRadialGradient(t+n*.3,e+n*.25,0,t+n*.3,e+n*.25,n*.95);i.addColorStop(0,"#ffffff"),i.addColorStop(.6,"#f2ecdf"),i.addColorStop(1,"#d9cfb9"),s.fillStyle=i,s.fillRect(t,e,n,n)}function Z1(s,t,e,n,i){let r=n*.15,a=(n-r*2)/3;for(let o of W1[i]){let l=t+r+a*(o%3+.5),c=e+r+a*(Math.floor(o/3)+.5),h=i===1,u=a*(h?.47:.39),d=s.createRadialGradient(l-u*.3,c-u*.4,0,l,c,u);d.addColorStop(0,h?"#ff6b6b":"#555"),d.addColorStop(1,h?"#a51d33":"#111"),s.fillStyle=d,s.beginPath(),s.arc(l,c,u,0,Math.PI*2),s.fill()}}function J1(s,t,e,n=document){let i=n.createElement("canvas");i.width=s*3,i.height=s*2;let r=i.getContext("2d");for(let a=0;a<6;a++){let o=a%3*s,l=Math.floor(a/3)*s,c=Fm[a];if(Y1(r,o,l,s),!t){Z1(r,o,l,s,c);continue}let h=t[c-1]||{};if(h.svg){let u=new Image;u.onload=()=>{r.drawImage(u,o+s*.16,l+s*.16,s*.68,s*.68),e&&e()},u.src="data:image/svg+xml;charset=utf-8,"+encodeURIComponent(h.svg.replace("<svg ",'<svg xmlns="http://www.w3.org/2000/svg" width="128" height="128" '))}else h.text&&(r.textAlign="center",r.textBaseline="middle",r.font=`${Math.round(s*.62)}px "Apple Color Emoji", "Segoe UI Emoji", "Noto Color Emoji", sans-serif`,r.fillText(h.text,o+s/2,l+s*.54))}return i}function $1(s){let t=new Fe({map:s,roughness:.26,metalness:0});return t.onBeforeCompile=e=>{e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vObjPos;
varying vec3 vObjN;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vObjPos = position;
vObjN = normal;`),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vObjPos;
varying vec3 vObjN;`).replace("#include <map_fragment>",`
        vec3 an = abs(vObjN);
        vec3 p = vObjPos;
        float f; vec2 fuv;
        if (an.z >= an.x && an.z >= an.y) { if (vObjN.z > 0.0) { f = 0.0; fuv = p.xy; } else { f = 1.0; fuv = vec2(-p.x, p.y); } }
        else if (an.x >= an.y) { if (vObjN.x > 0.0) { f = 2.0; fuv = vec2(-p.z, p.y); } else { f = 3.0; fuv = vec2(p.z, p.y); } }
        else { if (vObjN.y > 0.0) { f = 4.0; fuv = vec2(p.x, -p.z); } else { f = 5.0; fuv = vec2(p.x, p.z); } }
        fuv = clamp(fuv + 0.5, 0.01, 0.99);
        float row = floor((f + 0.5) / 3.0);
        float col = f - row * 3.0;
        vec4 texel = texture2D(map, vec2((col + fuv.x) / 3.0, (fuv.y + 1.0 - row) / 2.0));
        diffuseColor *= texel;`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
totalEmissiveRadiance += diffuseColor.rgb * 0.14;`)},t.customProgramCacheKey=()=>"vct-dice-v1",t}var ju=(s,t=3)=>1-(1-s)**t;function K1(s,t=!0){return s.length?s.length===1?t&&s[0]===6:s.every(e=>e===s[0]):!1}var td=class{constructor(t,e=160){this.max=e;let n=()=>({pos:new Float32Array(e*3),col:new Float32Array(e*3),vel:new Float32Array(e*3),age:new Float32Array(e),life:new Float32Array(e),n:0});this.d=n(),this.g=n();let i=l=>{let c=new pe;return c.setAttribute("position",new Ge(l.pos,3)),c.setAttribute("color",new Ge(l.col,3)),c},r=document.createElement("canvas");r.width=r.height=32;let a=r.getContext("2d"),o=a.createRadialGradient(16,16,0,16,16,16);o.addColorStop(0,"rgba(255,255,255,1)"),o.addColorStop(1,"rgba(255,255,255,0)"),a.fillStyle=o,a.fillRect(0,0,32,32),this.tex=new En(r),this.dust=new $i(i(this.d),new Li({size:10,map:this.tex,vertexColors:!0,transparent:!0,opacity:.5,depthWrite:!1,blending:ns})),this.gold=new $i(i(this.g),new Li({size:12,map:this.tex,vertexColors:!0,transparent:!0,depthWrite:!1,blending:Cs}));for(let l of[this.dust,this.gold])l.frustumCulled=!1,t.add(l);this.clear()}clear(){for(let t of[this.d,this.g])t.pos.fill(-1e5),t.n=0,t.life.fill(0);this.dust.geometry.attributes.position.needsUpdate=!0,this.gold.geometry.attributes.position.needsUpdate=!0}_emit(t,e,n,i,r,a,o,l,c,h,u){let d=t.n++%this.max;t.pos.set([e,n,i],d*3),t.vel.set([r,a,o],d*3),t.col.set([c,h,u],d*3),t.age[d]=0,t.life[d]=l}puff(t,e,n,i,r=9){for(let a=0;a<r;a++){let o=Math.random()*Math.PI*2,l=i*(.9+Math.random()*.9);this._emit(this.d,t+Math.cos(o)*i*.45,e+Math.sin(o)*i*.35,n,Math.cos(o)*l,Math.sin(o)*l*.7,i*.3*Math.random(),.45+Math.random()*.2,.92,.88,.8)}this.dust.material.size=Math.max(6,i*.28),this.dust.geometry.attributes.color.needsUpdate=!0}burst(t,e,n,i,r=70){for(let a=0;a<r;a++){let o=Math.random()*Math.PI*2,l=i*(2+Math.random()*3.2),c=Math.random();this._emit(this.g,t,e,n+i*.3,Math.cos(o)*l,Math.sin(o)*l*.8+i*2.2,i*(1+Math.random()*2),.9+Math.random()*.5,1,.72+c*.25,.25+c*.35)}this.gold.material.size=Math.max(8,i*.32),this.gold.geometry.attributes.color.needsUpdate=!0}get alive(){return this.d.life.some((t,e)=>this.d.age[e]<t)||this.g.life.some((t,e)=>this.g.age[e]<t)}update(t,e){for(let[n,i,r]of[[this.d,0,.9],[this.g,e*9,.985]])for(let a=0;a<this.max;a++){if(n.age[a]>=n.life[a]){n.pos[a*3+2]=-1e5;continue}n.age[a]+=t;let o=a*3;n.vel[o+1]-=i*t,n.vel[o]*=r,n.vel[o+1]*=n===this.d?r:1,n.vel[o+2]*=r,n.pos[o]+=n.vel[o]*t,n.pos[o+1]+=n.vel[o+1]*t,n.pos[o+2]+=n.vel[o+2]*t}this.dust.geometry.attributes.position.needsUpdate=!0,this.gold.geometry.attributes.position.needsUpdate=!0}},Ic=class{constructor(t,e={}){this.gsap=t,this.maxDpr=e.dpr||1.75,this.shadows=e.shadows!==!1;let n=document.createElement("div");n.className="g3d-dice-host hidden",document.body.appendChild(n),this.host=n;let i=new as({alpha:!0,antialias:!0,powerPreference:"low-power"});i.setClearColor(0,0),i.outputColorSpace=Ae,i.shadowMap.enabled=this.shadows,i.shadowMap.type=Dl,i.domElement.className="g3d-canvas",n.appendChild(i.domElement),i.domElement.addEventListener("webglcontextlost",a=>{a.preventDefault(),this.lost=!0,e.onLost&&e.onLost()}),this.renderer=i,this.scene=new Yn,this.camera=new Ve(Um,1,1,1e3),this.scene.add(new Ni(16777215,7360560,2.1));let r=new Kn(16774370,1.6);r.castShadow=this.shadows,r.shadow.mapSize.set(512,512),r.shadow.radius=4,this.sun=r,this.scene.add(r,r.target),this.floor=new ue(new pi(1,1),new ws({opacity:.32})),this.floor.receiveShadow=!0,this.scene.add(this.floor),this.geo=new Pc(1,1,1,4,.13),this.sparks=new td(this.scene),this.mats=new Map,this.pool=[],this.active=[],this.W=0,this.H=0,this._tick=()=>this._frame()}_material(t){let e=t?t.map(n=>n.text||"svg").join("|"):"pips";if(!this.mats.has(e)){let n=new En(null);n.colorSpace=Ae,n.anisotropy=4,n.image=J1(128,t,()=>{n.needsUpdate=!0}),n.needsUpdate=!0,this.mats.set(e,$1(n))}return this.mats.get(e)}_mesh(t){let e=this.pool.pop()||new ue(this.geo,t);return e.material=t,e.castShadow=this.shadows,e.visible=!0,this.scene.add(e),e}_bounds(t){let e=1/0,n=1/0,i=-1/0,r=-1/0,a=0;for(let l of t){let c=l.el.getBoundingClientRect();e=Math.min(e,c.left),n=Math.min(n,c.top),i=Math.max(i,c.right),r=Math.max(r,c.bottom),a=Math.max(a,l.el.offsetWidth||c.width)}let o=a*4;return{x:e-o,y:n-o,w:i-e+o*2,h:r-n+o*2,s:a}}roll(t){if(t=t.filter(c=>c.el&&c.el.isConnected),!t.length||this.lost)return Promise.resolve();this._finish(!0);let e=this._bounds(t);this.box=e,this.list=t;let n=Math.min(window.devicePixelRatio||1,this.maxDpr);this.renderer.setPixelRatio(n),(Math.round(e.w)!==this.W||Math.round(e.h)!==this.H)&&(this.W=Math.round(e.w),this.H=Math.round(e.h),this.renderer.setSize(this.W,this.H,!1));let i=this.H/2/Math.tan(Ds.degToRad(Um/2));this.D=i;let r=this.camera;r.aspect=this.W/this.H,r.near=i*.3,r.far=i*1.6,r.position.set(0,0,i),r.updateProjectionMatrix();let a=Math.max(this.W,this.H);this.sun.position.set(-.35*a,.55*a,i*.8);let o=this.sun.shadow.camera;o.left=-a,o.right=a,o.top=a,o.bottom=-a,o.near=1,o.far=i*3,o.updateProjectionMatrix(),this.floor.scale.set(this.W*1.2,this.H*1.2,1),this.floor.position.set(0,0,-e.s);let l=performance.now();return this.prevNow=l,this.sparks.clear(),this.special=K1(t.map(c=>c.value),!t[0].faces),this.dice=t.map((c,h)=>{let u=c.el.offsetWidth||40,d=this._mesh(this._material(c.faces||null)),f=c.mode||"throw",m=c.rz!=null?c.rz:0,_=X1(c.value,m),p=new I(Math.random()-.5,Math.random()-.5,(Math.random()-.5)*.6).normalize(),g=f==="throw"?(3.4+Math.random()*1.4)*Math.PI*2:Math.PI*2+Math.random(),v=f==="throw"?{x:-(2.9+Math.random()*.5)*u+h*.35*u,y:(2+Math.random()*.5)*u-h*.3*u}:{x:0,y:0};return{...c,s:u,mesh:d,mode:f,final:_,axis:p,turns:g,off:v,t0:l+(c.delay||0),dur:Math.max(250,c.duration||(f==="throw"?1050:520)),done:!1,lastT:0}}),this.host.classList.remove("hidden","fade"),this.gsap.ticker.add(this._tick),this._frame(),new Promise(c=>{this._resolve=c})}_frame(){let t=performance.now(),e=this.box,n=this._bounds(this.list);e.x=n.x+(n.w-this.W)/2,e.y=n.y+(n.h-this.H)/2;let i=this.host.style;i.left=`${e.x}px`,i.top=`${e.y}px`,i.width=`${this.W}px`,i.height=`${this.H}px`;let r=!0,a=new ve;for(let l of this.dice){this.settledAt||(l.el.style.opacity="0");let c=l.el.getBoundingClientRect(),h=c.left+c.width/2-e.x-this.W/2,u=this.H/2-(c.top+c.height/2-e.y),d=Math.min(1,Math.max(0,(t-l.t0)/l.dur));d<1&&(r=!1);let f=l.s,m,_;l.mode==="throw"?(m=q1(d)*f,_=ju(d,3)):(m=(d<.6?1.1*4*(d/.6)*(1-d/.6):.2*4*((d-.6)/.4)*(1-(d-.6)/.4))*f,_=ju(d,2));let p=l.mesh;p.scale.setScalar(f),p.position.set(h+l.off.x*(1-_),u+l.off.y*(1-_),-f/2+m);let g=l.turns*(1-ju(d,l.mode==="throw"?2.4:2));a.setFromAxisAngle(l.axis,g),p.quaternion.copy(l.final).multiply(a),p.visible=!this.settledAt&&(t>=l.t0||l.mode==="settle");let v=l.mode==="throw"?[.4,.68,.84]:[.6];for(let M of v)l.lastT<M&&d>=M&&this.sparks.puff(p.position.x,p.position.y,-f,f,M===v[0]?18:9);l.lastT<1&&d>=1&&this.special&&this.sparks.burst(p.position.x,p.position.y,-f/2,f),l.lastT=d}let o=Math.min(.05,(t-this.prevNow)/1e3);if(this.prevNow=t,this.sparks.update(o,this.box.s),this.renderer.render(this.scene,this.camera),r){if(!this.settledAt){this.settledAt=t;for(let c of this.dice)c.el.style.opacity="";for(let c of this.dice)c.mesh.visible=!1;let l=this._resolve;this._resolve=null,l&&l()}(!this.sparks.alive||t-this.settledAt>1600)&&this._finish(!1)}}_finish(t){if(!this.dice)return;this.gsap.ticker.remove(this._tick);for(let n of this.dice)n.el.style.opacity="",n.mesh.visible=!1,this.scene.remove(n.mesh),this.pool.push(n.mesh);this.dice=null,this.settledAt=0,this.sparks.clear(),t?this.host.classList.add("hidden"):(this.host.classList.add("fade"),setTimeout(()=>{this.dice||this.host.classList.add("hidden")},160));let e=this._resolve;this._resolve=null,e&&e()}dispose(){this._finish(!0),this.renderer.dispose(),this.host.remove()}};var Lc=class extends Yn{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let t=new Fn;t.deleteAttribute("uv");let e=new Fe({side:en}),n=new Fe,i=new Ts(16777215,900,28,2);i.position.set(.418,16.199,.3),this.add(i);let r=new ue(t,e);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let a=new Ss(t,n,6),o=new Ke;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),a.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),a.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),a.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),a.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),a.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),a.setMatrixAt(5,o.matrix),this.add(a);let l=new ue(t,Rr(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);let c=new ue(t,Rr(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let h=new ue(t,Rr(17));h.position.set(14.904,12.198,-1.832),h.scale.set(.15,4.265,6.331),this.add(h);let u=new ue(t,Rr(43));u.position.set(-.462,8.89,14.52),u.scale.set(4.38,5.441,.088),this.add(u);let d=new ue(t,Rr(20));d.position.set(3.235,11.486,-12.541),d.scale.set(2.5,2,.1),this.add(d);let f=new ue(t,Rr(100));f.position.set(0,20,0),f.scale.set(1,.1,1),this.add(f)}dispose(){super.dispose();let t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(let e of t)e.dispose()}};function Rr(s){return new Ia({color:0,emissive:16777215,emissiveIntensity:s})}var oe=Math.PI,we=(s,t=16,e=12)=>new Ki(s,t,e),be=(s,t,e,n=18,i=!1)=>new xr(s,t,e,n,1,i),nd=(s,t,e=12)=>new va(s,t,e),fn=(s,t,e=oe*2,n=28)=>new Pa(s,t,8,n,e),ed=(s,t,e)=>new Fn(s,t,e),id=(s,t=26)=>new Ca(s.map(([e,n])=>new at(e,n)),t),ti={prop:new Fe({vertexColors:!0,roughness:.45,metalness:.02,side:qe}),fx:new Fe({vertexColors:!0,roughness:.35,metalness:0,emissive:16777215,emissiveIntensity:.22})},ls=class{constructor(){this.list=[]}add(t,e,n=[0,0,0],i=[0,0,0],r=[1,1,1]){let a=new Wt().compose(new I(...n),new ve().setFromEuler(new gn(...i)),new I(...typeof r=="number"?[r,r,r]:r));return t.applyMatrix4(a),this.list.push([t,e]),this}mesh(t){let e=[],n=[],i=[],r=[],a=new Gt;for(let[l,c]of this.list){let h=e.length/3,u=l.attributes.position,d=l.attributes.normal;a.set(c);for(let f=0;f<u.count;f++)e.push(u.getX(f),u.getY(f),u.getZ(f)),n.push(d.getX(f),d.getY(f),d.getZ(f)),i.push(a.r,a.g,a.b);if(l.index)for(let f=0;f<l.index.count;f++)r.push(h+l.index.getX(f));else for(let f=0;f<u.count;f++)r.push(h+f);l.dispose()}let o=new pe;return o.setAttribute("position",new Ft(e,3)),o.setAttribute("normal",new Ft(n,3)),o.setAttribute("color",new Ft(i,3)),o.setIndex(r),new ue(o,t)}};function Bm(s,t){let e="#f0c040";switch(t){case 3:s.add(new Ki(1.17,28,12,0,oe*2,0,oe*.42),"#e85d3a",[0,.06,-.02]).add(fn(1.13,.05),"#b8432a",[0,.36,-.02],[oe/2,0,0]).add(be(.95,.95,.07,28),"#c4472a",[0,.33,.95],[.3,0,0],[.92,1,1.05]).add(we(.09),"#9e3520",[0,1.23,-.02]);break;case 4:s.add(id([[0,1.28],[.7,1.24],[.94,1.08],[1.1,.5],[1.12,.42],[1.62,.12],[1.6,.06],[1.08,.36]]),"#59613c").add(fn(1.11,.06),"#2f3322",[0,.46,0],[oe/2,0,0]);break;case 5:s.add(fn(1.2,.085,oe),"#2a2e37",[0,0,0]),[-1,1].forEach(n=>s.add(be(.34,.34,.24,22),"#e85d3a",[n*1.12,-.12,0],[0,0,oe/2]).add(be(.22,.22,.27,18),"#ffb199",[n*1.13,-.12,0],[0,0,oe/2]));break;case 6:s.add(be(.74,.68,.24,28,!0),e,[0,1,0]).add(be(.68,.66,.24,28),"#c62f3c",[0,.98,0]).add(fn(.7,.05),"#d49a20",[0,.88,0],[oe/2,0,0]);for(let n=0;n<7;n++){let i=n/7*oe*2,r=Math.sin(i)*.72,a=Math.cos(i)*.72;s.add(nd(.2,.44,4),e,[r,1.28,a],[0,i,0],[1,1,.45]).add(we(.075,8,6),n%2?"#3d7be2":"#e2483d",[r,1.52,a])}s.add(we(.1,10,8),"#e2483d",[0,1,.75]);break;case 7:s.add(id([[0,1.62],[.06,1.6],[1.72,.32],[1.7,.27],[0,1.4]],36),"#ead39a"),[.35,.62,.9].forEach(n=>s.add(fn(1.72*n,.018,oe*2,36),"#b8954a",[0,1.62-1.3*n+.02,0],[oe/2,0,0])),s.add(fn(1.7,.035,oe*2,40),"#a8843c",[0,.3,0],[oe/2,0,0]);break;case 8:[-1,1].forEach(n=>s.add(nd(.27,.46,14),"#ff5c8a",[.5+n*.27,1.04-n*.13,.42],[0,0,n*oe/2-.45],[1,1,.6])),s.add(we(.14),"#e0436f",[.5,1.04,.46]);break;case 9:s.add(be(.86,.82,.5,26),"#f7f5ee",[0,.98,-.03]),[[0,1.52,0,.62],[-.5,1.42,.12,.46],[.5,1.42,.12,.46],[.05,1.42,.45,.42],[0,1.42,-.45,.45]].forEach(([n,i,r,a])=>s.add(we(a,18,12),"#ffffff",[n,i,r],[0,0,0],[1,.8,1]));break;case 10:[0,1,2,3].forEach(n=>s.add(fn(1.07-n*.05,.13),n%2?"#2b5096":"#1d3a6b",[0,.5+n*.17,-.02],[oe/2-.08,0,0])),s.add(be(.88,.95,.1,26),"#16305c",[0,.98,-.02]);break;case 11:[[.72,.66,.68,1],[.95,.32,.58,.66]].forEach(([n,i,r,a])=>{for(let o=0;o<5;o++){let l=o/5*oe*2;s.add(we(.14*a,10,8),"#ffd23f",[n+Math.sin(l)*.17*a,i+Math.cos(l)*.17*a,r-Math.sin(l)*.09*a],[0,.6,0],[1,1,.5])}s.add(we(.085*a,8,6),"#e8742a",[n+.03,i,r+.06])});break;case 12:s.add(fn(1.13,.06,oe),"#f3eee6"),[-1,1].forEach(n=>s.add(we(.26,16,14),"#fbf8f2",[n*.46,1.62,0],[0,0,-n*.14],[.9,2.7,.55]).add(we(.17,12,12),"#ffb9c9",[n*.46,1.6,.09],[0,0,-n*.14],[.85,2.9,.5]));break;default:}}function sd(s,t,e){let n=new fi;for(let i=0;i<10;i++){let r=i/10*oe*2,a=i%2?t:s;n[i?"lineTo":"moveTo"](Math.sin(r)*a,Math.cos(r)*a)}return new Mr(n,{depth:e,bevelEnabled:!1})}function zm(s,t,e){let n=(r,a,o=0)=>[e[0]+r,e[1]+a,e[2]+o],i=(r,a,o,l)=>{for(let c=0;c<5;c++){let h=c/5*oe*2;s.add(we(.07*l,8,6),"#ffd23f",n(r+Math.sin(h)*.09*l,a+Math.cos(h)*.09*l,o),[0,0,0],[1,1,.6])}s.add(we(.045*l,6,5),"#e8742a",n(r,a,o+.04))};switch(t){case 1:s.add(be(.09,.06,.55,14),"#2b2f38",n(0,.12)).add(we(.18,16,12),"#c8ccd4",n(0,.48)).add(fn(.14,.03),"#5d6370",n(0,.38),[oe/2,0,0]);break;case 2:s.add(be(.21,.15,.56,18),"#d9a878",n(0,.2)).add(be(.215,.205,.14,18),"#f7ead2",n(0,.45)).add(be(.23,.23,.05,18),"#ffffff",n(0,.54)).add(be(.03,.03,.42,8),"#e85d3a",n(.05,.72),[0,0,-.15]);for(let r=0;r<7;r++)s.add(we(.045,6,5),"#3a2418",n(Math.sin(r*.9)*.16,0+r%2*.07,Math.cos(r*.9)*.16));break;case 3:s.add(ed(.44,.64,.07),"#dc2f3a",n(0,.26)).add(be(.11,.11,.1,18),"#f2c94c",n(0,.24),[oe/2,0,0]).add(ed(.44,.03,.08),"#f2c94c",n(0,.44));break;case 4:for(let r=0;r<9;r++)s.add(ed(.17,.72,.02),r%2?"#ff8a5a":"#e85d3a",n(Math.sin((r-4)*.2)*.4,Math.cos((r-4)*.2)*.4,r*.006),[0,0,-(r-4)*.2]);s.add(we(.06),"#9e3520",n(0,0,.05));break;case 5:s.add(be(.025,.04,1.1,7),"#6b4423",n(0,.45),[0,0,.1]).add(be(.02,.025,.45,6),"#6b4423",n(.13,.66),[0,0,-.7]).add(be(.02,.025,.4,6),"#6b4423",n(-.2,.5),[0,0,.8]),[[-.06,1,.03,1.1],[.28,.82,.03,1],[-.34,.64,.03,1],[.02,.6,.05,.85],[-.14,.8,.05,.8]].forEach(r=>i(...r));break;case 6:s.add(be(.025,.03,.8,7),"#8a5a2b",n(0,.32)).add(sd(.42,.18,.1),"#ff3c47",n(0,.98,-.05)).add(fn(.43,.025),"#ffd23f",n(0,.98)).add(we(.12,10,8),"#ffe27a",n(0,.98,.04));break;case 7:s.add(be(.025,.03,.7,7),"#8a5a2b",n(0,.28)).add(we(.3,18,12),"#ff8a2a",n(0,.86),[0,0,0],[1.35,.85,.7]).add(nd(.26,.36,4),"#ffb347",n(.5,.86),[0,0,oe/2],[1,1,.3]).add(we(.05,8,6),"#2b1d14",n(-.28,.92,.16)),[-.08,.1].forEach(r=>s.add(fn(.23,.02),"#ffd23f",n(r,.86),[0,oe/2,0],[.9,1,1]));break;case 8:s.add(be(.27,.27,.2,20),"#c98a3a",n(0,.18)).add(fn(.25,.04),"#e3a752",n(0,.28),[oe/2,0,0]).add(sd(.14,.07,.03),"#9a5f1f",n(0,.3),[-oe/2,0,0]);break;default:}}var Ka=(s,t)=>new ls().add(s,t).mesh(ti.fx),Om=s=>id([[0,-s],[s*.7,-s*.7],[s,0],[s*.6,s*.9],[0,s*2]],12),Qa={happy:{make(s){for(let t=0;t<6;t++)s.add(Ka(sd(.24,.11,.09),t%2?"#ff8fb0":"#ffd23f"))},at(s,t){s.forEach((e,n)=>{let i=(t+n/6)*oe*2;e.position.set(Math.sin(i)*1.5,.72+Math.sin(i*2+n)*.28,Math.cos(i)*1.4),e.rotation.set(0,i*2,t*oe*4+n),e.scale.setScalar(.8+.3*Math.sin((t*2+n/3)*oe*2))})}},sad:{make(s){let t=new ls;[[0,0,0,.36],[-.4,-.06,0,.27],[.4,-.06,0,.28],[.14,.14,0,.27],[-.18,.1,.1,.26]].forEach(([e,n,i,r])=>t.add(we(r,14,10),"#8e9ab0",[e,n,i])),s.add(t.mesh(ti.fx));for(let e=0;e<7;e++)s.add(Ka(Om(e<5?.055:.075),e<5?"#7cc4ff":"#9fdcff"))},at(s,t){s[0].position.set(Math.sin(t*oe*2)*.12,1.5,.35);for(let e=1;e<6;e++){let n=(t*2+e*.23)%1;s[e].position.set((e-3)*.26,1.25-n*.8,.75),s[e].scale.setScalar(n>.85?(1-n)/.15:1)}for(let e=6;e<8;e++){let n=(t+(e-6)*.5)%1;s[e].position.set((e===6?-1:1)*(.5+n*.1),-.55-n*.75,.95),s[e].scale.setScalar(Math.min(1,n*5)*(n>.85?(1-n)/.15:1))}}},smug:{make(s){for(let t=0;t<4;t++){let e=new fi;for(let n=0;n<8;n++){let i=n/8*oe*2,r=n%2?.07:.32;e[n?"lineTo":"moveTo"](Math.sin(i)*r,Math.cos(i)*r)}s.add(Ka(new Mr(e,{depth:.05,bevelEnabled:!1}),"#fff0a0"))}},at(s,t){[[1.25,.75],[-1.3,.3],[.95,-.55],[-.9,1.15]].forEach(([e,n],i)=>{let r=(t*2+i*.27)%1;s[i].position.set(e,n,.7),s[i].rotation.z=r*1.5,s[i].scale.setScalar(Math.max(.001,Math.sin(r*oe)))})}},nervous:{make(s){for(let t=0;t<6;t++)s.add(Ka(Om(.085),"#8fd8ff"))},at(s,t){s.forEach((e,n)=>{let i=n%2?1:-1,r=(t+n/6)%1,a=.35+(n>>1)*.4;e.position.set(i*(.9+Math.cos(a)*r*.75),.45+Math.sin(a)*r*.75-r*r*.35,.6),e.rotation.z=-i*(1.1-a*.5),e.scale.setScalar(Math.max(.001,Math.sin(r*oe))*1.1)})}},thinking:{make(s){["#ffd23f","#ffe58a","#ffd23f"].forEach(t=>s.add(Ka(we(.13,14,10),t)))},at(s,t){s.forEach((e,n)=>{let i=(t*3-n*.14+1)%1;e.position.set(.75+n*.32,1.12+(i<.4?Math.sin(i/.4*oe)*.26:0),.5)})}}};var We=Math.PI,Pr=(s,t=0,e=1)=>Math.max(t,Math.min(e,s)),Fs=(s,t,e)=>{let n=Pr((e-s)/(t-s));return n*n*(3-2*n)},Dc=1,Mi=()=>(Dc=Dc*16807%2147483647,Dc/2147483647);function km(s,t,e){let r=new Float32Array(1225),a=new I,o=new I,l=new I,c=new I,h=[];for(let M=0;M<t.length;M+=3){let y=(b,x)=>b.set(s[x*3],s[x*3+1],s[x*3+2]).sub(e);y(a,t[M]),y(o,t[M+1]),y(l,t[M+2]);let w=[a,o,l].map(b=>Math.asin(b.y/b.length()));h.push([a.clone(),o.clone().sub(a),l.clone().sub(a),Math.min(...w)-.12,Math.max(...w)+.12])}let u=new I,d=new I,f=new I,m=new I;for(let M=0;M<=24;M++)for(let y=0;y<=48;y++){let w=(M/24-.5)*We,b=y/48*We*2;u.set(Math.sin(b)*Math.cos(w),Math.sin(w),Math.cos(b)*Math.cos(w));let x=0;for(let[S,E,C,L,U]of h){if(w<L||w>U)continue;d.crossVectors(u,C);let D=E.dot(d);if(Math.abs(D)<1e-9)continue;m.copy(S).negate();let P=m.dot(d)/D;if(P<-.001||P>1.001)continue;f.crossVectors(m,E);let B=u.dot(f)/D;if(B<-.001||P+B>1.001)continue;let H=C.dot(f)/D;H>x&&(x=H)}r[M*49+y]=x}for(let M=23;M>=0;M--)for(let y=0;y<=48;y++)r[M*49+y]||(r[M*49+y]=r[(M+1)*49+y]);let _=(M,y)=>r[Pr(M,0,24)*49+(y%48+48)%48],p=r.slice();for(let M=0;M<=24;M++)for(let y=0;y<=48;y++){let b=Math.abs(Math.abs(y/48*2-1)-.5)<.17?Math.min(_(M,y),Math.max(_(M+3,y),.9*_(M+4,y))):_(M,y);p[M*49+y]=b||_(M+1,y)}let g=p.slice(),v=(M,y)=>p[Pr(M,0,24)*49+(y%48+48)%48];for(let M=0;M<=24;M++)for(let y=0;y<=48;y++)g[M*49+y]=(v(M,y)*2+v(M-1,y)+v(M+1,y)+v(M,y-1)+v(M,y+1))/6;return M=>{let y=Math.asin(Pr(M.y,-1,1))/We+.5,w=Math.atan2(M.x,M.z)/(We*2);w<0&&(w+=1);let b=w*48,x=y*24,S=Math.min(47,Math.floor(b)),E=Math.min(23,Math.floor(x)),C=b-S,L=x-E,U=(D,P)=>g[D*49+P];return(U(E,S)*(1-C)+U(E,S+1)*C)*(1-L)+(U(E+1,S)*(1-C)+U(E+1,S+1)*C)*L}}var Q1=new I(0,-1,0),ja=class s{constructor(t,e,n){this.C=t,this.R=e,this.col=new Gt(n),this.pos=[],this.nor=[],this.uv=[],this.c=[],this.td=[],this.ix=[],Dc=7}at(t,e=1){return t.clone().multiplyScalar(this.R(t)*e).add(this.C)}static line(t,e){let n=Math.abs(t),i=e.front??.5,r=e.temple??.3,a=e.burn??-.3,o=e.nape??-.55;return n<.62?i-.05*Fs(0,.62,n):n<1.12?i-.05+(r-i+.05)*Fs(.62,1.12,n):n<1.42?r+(a-r)*Fs(1.12,1.4,n):n<1.85?a+(.02-a)*Fs(1.42,1.5,n):.02+(o-.02)*Fs(1.85,2.3,n)}cap(t={}){let i=this.pos.length/3,r=t.k||1.035,a=this.col.clone().multiplyScalar(t.dark||.8);for(let o=0;o<=16;o++)for(let l=0;l<=60;l++){let c=(l/60*2-1)*We,h=Math.asin(s.line(c,t)),u=We/2-(We/2-h)*o/16,d=new I(Math.sin(c)*Math.cos(u),Math.sin(u),Math.cos(c)*Math.cos(u)),f=this.at(d,o===16?1:r);this.pos.push(f.x,f.y,f.z),this.nor.push(d.x,d.y,d.z),this.td.push(0,-1,0),this.uv.push(l/3,o/16),this.c.push(a.r,a.g,a.b)}if(!t.noEdge)for(let o=0;o<120;o++){let l=(o/120*2-1)*We,c=s.line(l,t)+.015+Mi()*.05,h=Math.sqrt(1-c*c),u=Math.abs(l)<1.2;this.grow(new I(Math.sin(l)*h,c,Math.cos(l)*h),u?.34:.2,{w:.06,mess:.4,flat:.3,lift:d=>1.005+.05*Math.sin(d*We*.7),F:()=>u?new I(Math.sin(l)*.6,.6,-.8):new I(0,-1,-.5)},4)}for(let o=0;o<16;o++)for(let l=0;l<60;l++){let c=i+o*61+l,h=c+60+1;this.ix.push(c,h,c+1,h,h+1,c+1)}}tuft(t,e,n={}){let i=t.length,r=5,a=this.pos.length/3,o=n.flat??.42,l=1+(Mi()-.5)*(n.vary??.17),c=new I,h=new I,u=new I;for(let d=0;d<i;d++){let f=d/(i-1),m=t[d];c.copy(t[Math.min(i-1,d+1)]).sub(t[Math.max(0,d-1)]).normalize(),h.copy(m).sub(this.C),n.hangN&&m.y<this.C.y-.2&&(h.y=0),h.normalize(),u.crossVectors(c,h).normalize(),h.crossVectors(u,c);let _=n.blunt?f>.94?.55:1:Math.pow(1-f,.62)*1.05,p=e*Math.max(.03,Math.min(1,.45+f*4)*_),g=l*(.74+.34*Fs(0,.35,f)-.08*f);for(let v=0;v<=r;v++){let M=-v/r*We*2,y=Math.cos(M),w=Math.sin(M);this.pos.push(m.x+(u.x*y+h.x*w*o)*p,m.y+(u.y*y+h.y*w*o)*p,m.z+(u.z*y+h.z*w*o)*p);let b=u.x*y*o+h.x*w,x=u.y*y*o+h.y*w,S=u.z*y*o+h.z*w,E=Math.hypot(b,x,S)||1;this.nor.push(b/E,x/E,S/E),this.td.push(c.x,c.y,c.z),this.uv.push(v/r*1.5+l*7,f*.8),this.c.push(this.col.r*g,this.col.g*g,this.col.b*g)}}for(let d=0;d<i-1;d++)for(let f=0;f<r;f++){let m=a+d*(r+1)+f,_=m+r+1;this.ix.push(m,m+1,_,_,m+1,_+1)}}groom(t){let e=Math.round((t.n||260)*1.7),n=t.seg||9;for(let i=0;i<e;i++){let r=1-(i+.5)/e*1.62,a=(i*2.39996+Mi()*.12)%(We*2)-We;if(r<s.line(a,t)+(t.inset??.02))continue;let o=Math.sqrt(1-r*r),l=new I(Math.sin(a)*o,r,Math.cos(a)*o);t.skip&&t.skip(l)||this.grow(l,t.len(l)*(.88+Mi()*.24),t,n)}}grow(t,e,n,i=9){let r=t.clone(),a=[],o=e/i,l=(Mi()-.5)*(n.mess??.18),c=new I,h=null,u=new I,d=1+Mi()*.035;for(let f=0;f<=i;f++){let m=f/i,_=(n.lift?n.lift(m,t):1.05+.05*Math.sin(m*We))*d;if(h){h=h.clone(),u.lerp(Q1,.3).normalize(),h.addScaledVector(u,o);let p=n.curl||0;p&&(h.x+=Math.sin(f*1.3+l*30)*p,h.z+=Math.cos(f*1.3+l*30)*p),n.fall&&n.fall(h,m,t),a.push(h);continue}a.push(this.at(r,_)),c.copy(n.F(r,t)),c.addScaledVector(new I().crossVectors(r,c),l),c.addScaledVector(r,-c.dot(r)),c.lengthSq()<1e-6&&c.set(0,-1,.01),r.addScaledVector(c.normalize(),o/this.R(r)).normalize(),n.hang!==void 0&&r.y<n.hang&&(h=a[a.length-1],u.copy(h).sub(a[Math.max(0,a.length-2)]).normalize())}this.tuft(a,(typeof n.w=="function"?n.w(t):n.w||.16)*(.62+Mi()*.3),{...n,hangN:n.hang!==void 0})}geometry(){let t=new pe;return t.setAttribute("position",new Ft(this.pos,3)),t.setAttribute("normal",new Ft(this.nor,3)),t.setAttribute("uv",new Ft(this.uv,2)),t.setAttribute("sdir",new Ft(this.td,3)),t.setAttribute("color",new Ft(this.c,3)),t.setIndex(this.ix),t}},Je=(s,t,e)=>new I(s,t,e);function Vm(s,t,e,n){if(t===7)return!1;let i=o=>e&&o.y>.62,r=o=>e?()=>1.045:o,a=n?{burn:-.12,nape:-.5}:{};if(t===0)s.cap(a),s.groom({...a,n:420,skip:i,w:o=>o.y>.45?.17:.115,len:o=>o.y>.5?1.2-.3*Math.max(0,o.z):.42,lift:r((o,l)=>1.05+(l.y>.45?.02+.15*Math.sin(Math.min(1,.12+o*.95)*We):.015*(1-o))),F:o=>o.y>.45&&o.z>-.35?Je(.75,-.15,.85):Je(0,-1,o.z>0?-.25:0)});else if(t===1)s.cap(a),s.groom({...a,n:420,skip:i,w:o=>o.y>.4?.17:.11,len:o=>o.y>.4?.95:.32,mess:.5,lift:r((o,l)=>1.05+(l.y>.4?o*(.3+.32*Math.max(0,l.z+.25)):.02*o)),F:o=>o.y>.4?Je(o.x*.25,.5,-.75):Je(0,-1,-.35)});else if(t===2)s.cap({burn:-.1,nape:-.6}),s.groom({burn:-.12,nape:-.6,n:400,skip:i,w:.19,seg:16,hang:-.12,mess:.08,curl:.012,len:o=>3.5+(o.z>.2?-.5:.35),lift:r(o=>1.06+.13*Math.min(1,o*5)),F:o=>Je((o.x>=0?1:-1)*.9,-.9,-.42-.3*Math.max(0,o.z)),fall:(o,l,c)=>{c.z<.35?o.z-=.012:o.z+=.03,o.x*=1.006}});else if(t===3){s.cap({burn:-.05,nape:-.55});let o=Je(0,.86,-.5).normalize();s.groom({burn:-.05,nape:-.55,n:380,skip:i,w:.13,flat:.3,mess:.05,len:h=>Math.acos(Pr(h.dot(o),-1,1))*1.12,lift:()=>1.05,F:h=>o.clone().sub(h)});let l=s.at(o,1.24);e||((h,u)=>{for(let d=0;d<h;d++){let f=d/h*We*2,m=[];for(let p=0;p<=9;p++){let g=p/9,v=f+g*2.6,M=Math.sin(g*We);m.push(Je(l.x+Math.cos(v)*u*(.35+.65*M),l.y+(g-.45)*u*1.35,l.z+Math.sin(v)*u*(.35+.65*M)))}let _=s.C;s.C=l,s.tuft(m,.17,{flat:.6}),s.C=_}})(20,.42),[-1,1].forEach(h=>s.grow(Je(h*.86,.34,.48).normalize(),1.15,{w:.055,F:()=>Je(h*.15,-1,.05),hang:.1,mess:.1,lift:()=>1.07}))}else if(t===4){s.cap(a);let o=400;for(let l=0;l<o;l++){let c=1-(l+.5)/o*1.55,h=l*2.39996%(We*2)-We;if(c<ja.line(h,{...a,burn:n?-.25:0})+.02||e&&c>.6)continue;let u=Math.sqrt(1-c*c),d=Je(Math.sin(h)*u,c,Math.cos(h)*u),f=e?1.08:1.1+.16*Fs(-.3,.6,c)+(n?.08:0)+Mi()*.07,m=s.at(d,f),_=new I().crossVectors(d,Je(.3,1,.2)).normalize(),p=new I().crossVectors(d,_),g=Mi()*6,v=.075+Mi()*.05,M=[];for(let y=0;y<=11;y++){let w=g+y*.78;M.push(m.clone().addScaledVector(_,Math.cos(w)*v).addScaledVector(p,Math.sin(w)*v).addScaledVector(d,-.09+y*.02))}s.tuft(M,.082,{flat:.9,vary:.5})}}else if(t===5){if(s.cap({burn:-.1,nape:-.55}),s.groom({burn:-.12,nape:-.55,front:.6,n:420,skip:o=>i(o)||o.z>.5&&o.y<.66&&Math.abs(o.x)<.5,w:.18,seg:13,hang:-.15,mess:.05,blunt:!0,len:o=>1+Math.acos(Pr(-o.y,-1,1))*.66,lift:r(o=>1.06+.15*Math.min(1,o*3)),F:o=>o.z>0?Je((o.x>=0?1:-1)*1.5,-.7,-.75):Je(o.x*1.2,-1,o.z*.5),fall:(o,l)=>{l>.75&&(o.x*=.985)}}),!e)for(let o=-9;o<=9;o++){let l=o/9*.62;s.grow(Je(l*.72,.9,.42).normalize(),1-Math.abs(l)*.08,{w:.115,blunt:!0,mess:.03,F:c=>Je(l*.55,-.75,.5),lift:c=>1.09+.05*Math.sin(c*We)})}}else if(t===6){s.cap(a);let o=.38;s.groom({...a,n:440,skip:i,w:l=>l.y>.35?.16:.11,mess:.08,len:l=>l.y>.35?1.3-.75*Math.max(0,Math.abs(l.x)-.25):.42,lift:r((l,c)=>1.05+(c.y>.35&&c.x<o?.16*Math.sin(Math.min(1,l*.9+.1)*We):.03)),F:(l,c)=>c.y<=.35?Je(0,-1,-.3):c.x>o?Je(1,-.8,-.45):Je(-1,.05-Math.max(0,-l.x)*.9,-.3)})}return e&&(t===0||t===1||t===6)&&s.groom({...a,n:260,skip:o=>o.y>.5,w:.11,len:()=>.34,F:()=>Je(0,-1,-.2),lift:()=>1.04}),!0}var Ie={x:6.2,y0:-8.6,y1:8,w:1152,h:768};function Gm(s,t){let e=s.bone,n=t.joints,i=s.n,r=t.pos,a=new Float32Array(i),o=new Float32Array(i),l=new Uint8Array(s.bones.length);s.bones.forEach(([f],m)=>{l[m]=/^(arm|fore|twist|hand|f\d)/.test(f)?1:0});let c=n[e.armL],h=n[e.handL],u=[h[0]-c[0],h[1]-c[1],h[2]-c[2]],d=u[0]**2+u[1]**2+u[2]**2;for(let f=0;f<i;f++){a[f]=((Math.abs(r[f*3])-c[0])*u[0]+(r[f*3+1]-c[1])*u[1]+(r[f*3+2]-c[2])*u[2])/d;for(let m=0;m<4;m++)l[s.skinI[f*4+m]]&&(o[f]+=s.skinW[f*4+m]/255)}return{armT:a,armW:o,armL:Math.sqrt(d)}}function j1(s,t,e){let n=new Float32Array(e*3);for(let i=0;i<t.length;i+=4){let r=t[i]*3,a=t[i+1]*3,o=t[i+2]*3,l=t[i+3]*3,c=s[o]-s[r],h=s[o+1]-s[r+1],u=s[o+2]-s[r+2],d=s[l]-s[a],f=s[l+1]-s[a+1],m=s[l+2]-s[a+2],_=h*m-u*f,p=u*d-c*m,g=c*f-h*d;for(let v=0;v<4;v++){let M=t[i+v]*3;v===3&&t[i+3]===t[i+2]||(n[M]+=_,n[M+1]+=p,n[M+2]+=g)}}for(let i=0;i<e*3;i+=3){let r=Math.hypot(n[i],n[i+1],n[i+2])||1;n[i]/=r,n[i+1]/=r,n[i+2]/=r}return n}function to(s,t,e){let n=e.quads,i=s.n,r=t.pos.slice(),a=t.pos;if(e.smooth){let v=new Map,M=(y,w)=>{let b=v.get(y);b||v.set(y,b=new Set),b.add(w)};for(let y=0;y<n.length;y+=4)for(let w=0;w<4;w++){let b=n[y+w],x=n[y+(w+1)%4];b!==x&&(M(b,x),M(x,b))}for(let y=0;y<e.smooth;y++){let w=r.slice();for(let[b,x]of v)if(!(x.size<4))for(let S=0;S<3;S++){let E=0;for(let C of x)E+=w[C*3+S];r[b*3+S]=w[b*3+S]*.5+E/x.size*.5}}}let o=j1(r,n,i),l=new Set(n),c=new Float32Array(i),h=[0,0,0];for(let v of l){let M=v*3,y=e.off(v,a[M],a[M+1],a[M+2]);c[v]=e.f(v,a[M],a[M+1],a[M+2]),h[0]=r[M]+o[M]*y,h[1]=r[M+1]+o[M+1]*y,h[2]=r[M+2]+o[M+2]*y,e.move&&e.move(h,v,a[M+1]),r[M]=h[0],r[M+1]=h[1],r[M+2]=h[2]}let u=[],d=new Map,f=[],m=v=>{let M=d.get(v);if(M===void 0){d.set(v,M=u.length);let y={};for(let w=0;w<4;w++){let b=s.skinW[v*4+w];b&&(y[s.skinI[v*4+w]]=(y[s.skinI[v*4+w]]||0)+b/255)}u.push({p:[r[v*3],r[v*3+1],r[v*3+2]],w:y,r:[a[v*3],a[v*3+1],a[v*3+2]]})}return M},_=(v,M)=>{let y=v<M?v+"_"+M:M+"_"+v,w=d.get(y);if(w===void 0){let b=u[m(v)],x=u[m(M)],S=c[v]/(c[v]-c[M]),E=(L,U)=>L.map((D,P)=>D+(U[P]-D)*S),C={};for(let L in b.w)C[L]=b.w[L]*(1-S);for(let L in x.w)C[L]=(C[L]||0)+x.w[L]*S;d.set(y,w=u.length),u.push({p:E(b.p,x.p),w:C,r:E(b.r,x.r),e:!0})}return w},p=[],g=(v,M,y)=>{let w=[v,M,y],b=[],x=-1,S=-1;for(let E=0;E<3;E++){let C=w[E],L=w[(E+1)%3];if(c[C]>0&&b.push(m(C)),c[C]>0!=c[L]>0){let U=_(C,L);b.push(U),c[C]>0?x=U:S=U}}if(!(b.length<3)){for(let E=1;E<b.length-1;E++)f.push(b[0],b[E],b[E+1]);x>=0&&S>=0&&x!==S&&p.push([x,S])}};for(let v=0;v<n.length;v+=4)g(n[v],n[v+1],n[v+2]),n[v+3]!==n[v+2]&&g(n[v],n[v+2],n[v+3]);return{V:u,tri:f,edges:p}}var Hm=(s,t)=>{let e=s.map(()=>[0,0,0]);for(let n=0;n<t.length;n+=3){let[i,r,a]=[s[t[n]].p,s[t[n+1]].p,s[t[n+2]].p],o=[r[0]-i[0],r[1]-i[1],r[2]-i[2]],l=[a[0]-i[0],a[1]-i[1],a[2]-i[2]],c=[o[1]*l[2]-o[2]*l[1],o[2]*l[0]-o[0]*l[2],o[0]*l[1]-o[1]*l[0]];for(let h=0;h<3;h++)for(let u=0;u<3;u++)e[t[n+h]][u]+=c[u]}return e.forEach(n=>{let i=Math.hypot(...n)||1;n[0]/=i,n[1]/=i,n[2]/=i}),e};function Nc(s,t=.07){let e=Hm(s.V,s.tri),n=new Map,i=r=>{let a=n.get(r);if(a===void 0){let o=s.V[r];n.set(r,a=s.V.length),s.V.push({p:o.p.map((l,c)=>l-e[r][c]*t),w:o.w,r:o.r,dark:1})}return a};for(let[r,a]of s.edges){let o=i(r),l=i(a),c=s.V.length;s.V.push({...s.V[r]},{...s.V[a]}),s.tri.push(c,l,c+1,c,o,l)}return s}function rd(s){let t=new Map(s.edges.map(([n,i])=>[n,i])),e=[];for(;t.size;){let n=t.keys().next().value,i=[],r=n;for(;t.has(r);){i.push(r);let a=t.get(r);t.delete(r),r=a}i.length>5&&e.push(i)}return e}function ad(s,t=5){for(let e of rd(s))for(let n=0;n<t;n++){let i=e.map(r=>s.V[r].p.slice());e.forEach((r,a)=>{let o=i[(a+e.length-1)%e.length],l=i[(a+1)%e.length];for(let c=0;c<3;c++)s.V[r].p[c]=i[a][c]*.5+(o[c]+l[c])*.25})}return s}function eo(s,t,e,n={}){let i=s.V,r=[0,0,0];t.forEach(u=>i[u].p.forEach((d,f)=>{r[f]+=d/t.length}));let a=[...t,t[0]],o=i.length,l=[],c=0;a.forEach(u=>{let d=i[u].p,f=Math.hypot(d[0]-r[0],d[2]-r[2])||1,m=[(d[0]-r[0])/f,(d[2]-r[2])/f],_=Math.abs(Math.atan2(m[0],m[1])),p=n.gap?Math.min(1,Math.max(0,(_-n.gap)/.12)):1;l.push(p),e.forEach(([g,v],M)=>{let y=n.point&&M===e.length-1?n.point*Math.exp(-((_-n.gap-.25)**2)/.06):0;i.push({p:[d[0]+m[0]*v,d[1]+g*(p>0?1:0)-y,d[2]+m[1]*v+y*.12],w:i[u].w,r:[0,-99,0],col:n.col})})});let h=e.length;for(let u=0;u<a.length-1;u++)if(!(l[u]<=0&&l[u+1]<=0))for(let d=0;d<h-1;d++){let f=o+u*h+d;s.tri.push(f,f+1,f+h,f+h,f+1,f+h+1)}}function Uc(s,t){let e=Hm(s.V,s.tri),n=[],i=[],r=[],a=[],o=[],l=[],c=[],h=new Map,u=(f,m)=>{let _=f*2+m,p=h.get(_);if(p!==void 0)return p;h.set(_,p=n.length/3);let g=s.V[f];n.push(...g.p),i.push(...e[f]);let v=g.r[1]<-50,M=(g.r[0]+Ie.x)/(Ie.x*4)+(m?.5:0),y=(g.r[1]-Ie.y0)/(Ie.y1-Ie.y0);r.push(v?.004:M,v?.996:y);let w=g.col||t||[1,1,1],b=g.dark?.55:1;l.push(w[0]*b,w[1]*b,w[2]*b);let x=Object.entries(g.w).sort((E,C)=>C[1]-E[1]).slice(0,4),S=x.reduce((E,C)=>E+C[1],0)||1;for(let E=0;E<4;E++)a.push(x[E]?+x[E][0]:0),o.push(x[E]?x[E][1]/S:0);return p};for(let f=0;f<s.tri.length;f+=3){let m=[s.tri[f],s.tri[f+1],s.tri[f+2]],_=e[m[0]][2]+e[m[1]][2]+e[m[2]][2]<0?1:0;c.push(...m.map(p=>u(p,_)))}let d=new pe;return d.setAttribute("position",new Ft(n,3)),d.setAttribute("normal",new Ft(i,3)),d.setAttribute("uv",new Ft(r,2)),d.setAttribute("color",new Ft(l,3)),d.setAttribute("skinIndex",new Ii(a,4)),d.setAttribute("skinWeight",new Ft(o,4)),d.setIndex(c),d}function Fc(s,t=!0,e="#ffffff"){if(typeof document>"u")return null;let n=document.createElement("canvas");n.width=Ie.w,n.height=Ie.h;let i=n.getContext("2d");i.fillStyle=e,i.fillRect(0,0,Ie.w,Ie.h);let r=Ie.w/(Ie.x*4),a=Ie.h/(Ie.y1-Ie.y0);[0,1].forEach(l=>{i.save(),i.beginPath(),i.rect(l*Ie.w/2+0,0,Ie.w/2,Ie.h),i.clip(),i.translate(Ie.w/4+l*Ie.w/2,Ie.h*Ie.y1/(Ie.y1-Ie.y0)),i.scale(r,-a),i.lineCap=i.lineJoin="round",s(i,!!l),i.restore()}),i.fillStyle=e,i.fillRect(0,0,12,10);let o=new En(n);return t&&(o.colorSpace=Ae),o.anisotropy=4,o}var Qe=Math.PI,Wm=-6.6,Oi=(s,t=0,e=1)=>Math.max(t,Math.min(e,s)),vn=(s,t,e)=>new I(s,t,e),od=()=>typeof document<"u";function Le(s,t){let e=parseInt(s.slice(1),16),n=i=>Math.max(0,Math.min(255,Math.round(i*t)));return"#"+(n(e>>16&255)<<16|n(e>>8&255)<<8|n(e&255)).toString(16).padStart(6,"0")}var Bi=(s,t,e)=>"#"+new Gt(s).lerp(new Gt(t),e).getHexString(),Ir=s=>{let t=new Gt(s);return[t.r,t.g,t.b]};function tS(s,t=1){return s.onBeforeCompile=e=>{e.uniforms.uSilk={value:t},e.vertexShader=`attribute vec3 sdir; varying vec3 vSd;
`+e.vertexShader.replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
vSd = normalMatrix * sdir;`),e.fragmentShader=`varying vec3 vSd; uniform float uSilk;
`+e.fragmentShader.replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
    #if NUM_DIR_LIGHTS > 0
    { vec3 kl = directionalLights[0].direction; vec3 kh = normalize(kl + geometryViewDir); float ns = (diffuseColor.g - vColor.g * 0.8) * 0.5;
      vec3 kt = normalize(normalize(vSd) + normal * (0.1 + ns)); float th = dot(kt, kh); float a = sqrt(max(0.0, 1.0 - th * th)); float f = clamp(dot(normal, kl) * 0.8 + 0.25, 0.0, 1.0);
      vec3 k2 = normalize(normalize(vSd) - normal * (0.16 - ns)); float t2 = dot(k2, kh); float b = sqrt(max(0.0, 1.0 - t2 * t2));
      reflectedLight.directSpecular += uSilk * f * (vec3(0.13, 0.12, 0.108) * pow(a, 90.0) + (diffuseColor.rgb * 1.3 + 0.03) * pow(b, 22.0) * 0.55); }
    #endif`)},s}function eS(s){return s.onBeforeCompile=t=>{t.fragmentShader=t.fragmentShader.replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
    #if NUM_DIR_LIGHTS > 0
    { float nl = dot(normal, directionalLights[0].direction); float w = clamp((nl + 0.45) / 1.45, 0.0, 1.0) - clamp(nl, 0.0, 1.0);
      reflectedLight.directDiffuse += diffuseColor.rgb * vec3(1.0, 0.42, 0.3) * w * 0.42;
      float fr = pow(1.0 - clamp(dot(normal, geometryViewDir), 0.0, 1.0), 3.0); reflectedLight.directDiffuse += diffuseColor.rgb * vec3(1.0, 0.72, 0.6) * fr * 0.22; }
    #endif`)},s}var Oc=s=>{let t=Math.sin(s*127.1+11.7)*43758.5453;return t-Math.floor(t)},Xm=[3,4,7,9,10];function nS(s){return s.figure?s.figure===2?"female":"male":s.outfit===5||[2,3,5].includes(s.hair)||[8,11].includes(s.acc)?"female":"male"}function ld(s,t,e){let n=document.createElement("canvas");n.width=s,n.height=t,e(n.getContext("2d"),s,t);let i=new En(n);return i.anisotropy=4,i}var cs;function iS(){return cs||!od()?cs||null:(cs=ld(256,64,(s,t,e)=>{s.fillStyle="#e4e4e4",s.fillRect(0,0,t,e);for(let n=0;n<300;n++){let i=n*97.3%t,r=n*53%100/100;s.fillStyle=r>.5?`rgba(255,255,255,${.1+r*.35})`:`rgba(70,60,60,${.1+r*.5})`,s.fillRect(i,0,.8+r*1.6,e)}}),cs.colorSpace=Ae,cs.wrapS=cs.wrapT=lr,cs)}var sS=["#5a3a22","#7a4a24","#8a5528","#4f7a4a","#7c5a2a","#6b4fb0","#2f6fb5","#5f8796"];function rS(s){if(!od())return null;let t=ld(256,256,e=>{e.fillStyle="#f7f3ef",e.fillRect(0,0,256,256);let n=128,i=e.createRadialGradient(n,n,50,n,n,128);i.addColorStop(0,"rgba(255,255,255,0)"),i.addColorStop(1,"rgba(190,150,140,.55)"),e.fillStyle=i,e.fillRect(0,0,256,256);let r=72,a=e.createRadialGradient(n,n+14,8,n,n,r);a.addColorStop(0,Le(s,1.75)),a.addColorStop(.55,Le(s,1.15)),a.addColorStop(.86,Le(s,.7)),a.addColorStop(1,Le(s,.28)),e.fillStyle=a,e.beginPath(),e.arc(n,n,r,0,7),e.fill();for(let l=0;l<90;l++){let c=l*2.4;e.strokeStyle=l%2?"rgba(255,240,210,.16)":"rgba(20,10,5,.2)",e.lineWidth=1.6,e.beginPath(),e.moveTo(n+Math.cos(c)*32,n+Math.sin(c)*32),e.lineTo(n+Math.cos(c)*(52+l%5*4),n+Math.sin(c)*(52+l%5*4)),e.stroke()}e.fillStyle="#0b0706",e.beginPath(),e.arc(n,n,32,0,7),e.fill();let o=e.createLinearGradient(0,n-r,0,n);o.addColorStop(0,"rgba(20,8,4,.6)"),o.addColorStop(1,"rgba(20,8,4,0)"),e.fillStyle=o,e.beginPath(),e.arc(n,n,r,0,7),e.fill(),e.fillStyle="#fff",e.beginPath(),e.arc(n-24,n-26,15,0,7),e.fill(),e.globalAlpha=.65,e.beginPath(),e.arc(n+24,n+24,7,0,7),e.fill()});return t.colorSpace=Ae,t}function aS(s,t,e,n,i){if(!od())return null;let r=768,a=Math.round(r*(s.y1-s.y0)/(2*s.x)),o=ld(r,a,l=>{l.fillStyle=t,l.fillRect(0,0,r,a);let c=r/(2*s.x);l.translate(r/2,s.y1*c),l.scale(c,-c),l.lineCap="round";let h=(x,S,E,C,L,U)=>{l.save(),l.translate(x,S),l.scale(E,C);let D=l.createRadialGradient(0,0,0,0,0,1),P=oS(L);D.addColorStop(0,`rgba(${P},${U})`),D.addColorStop(1,`rgba(${P},0)`),l.fillStyle=D,l.fillRect(-1,-1,2,2),l.restore()},u=s.eye[0],d=s.eye[1],f=s.mouth,m=Bi(t,"#e0405a",.6),_=Le(t,.62);[-1,1].forEach(x=>{h(x*(u+.17),f+(d-f)*.42,.33,.25,m,n?.5:.14),h(x*u,d+.13,.3,.17,n?Bi(t,"#a04a50",.55):_,n?.5:.28),h(x*u,d-.16,.24,.08,_,.25)}),h(0,f+(d-f)*.5,.17,.15,m,n?.35:.22),n||(h(0,f-.3,.55,.34,Bi(t,"#4a4a52",.6),.44),h(0,f+.15,.3,.09,Bi(t,"#4a4a52",.6),.4));let p=n?Bi(t,"#c8283f",.62):Bi(t,"#a05048",.27),g=s.mw,v=n?.078:.058,M=n?.105:.082;l.fillStyle=p,l.beginPath(),l.moveTo(-g,f),l.quadraticCurveTo(-g*.5,f+v*.8,-.06,f+v*1.15),l.quadraticCurveTo(0,f+v*.75,.06,f+v*1.15),l.quadraticCurveTo(g*.5,f+v*.8,g,f),l.quadraticCurveTo(g*.5,f-M*1.25,0,f-M*1.2),l.quadraticCurveTo(-g*.5,f-M*1.25,-g,f),l.fill(),h(0,f-M*.55,g*.5,M*.45,"#ffffff",n?.3:.1),h(0,f-M*1.75,g*.7,.06,_,.4),l.strokeStyle=Le(p,.5),l.lineWidth=.014,l.beginPath(),l.moveTo(-g*.98,f+.004),l.quadraticCurveTo(0,f-.012,g*.98,f+.004),l.stroke();let y=Bi(e,"#2a1a12",.45),w=s.brow,b=n?.05:.094;[-1,1].forEach(x=>{let S=E=>[x*(u-.23+E*.5),w+Math.sin(Math.min(1,E*1.2)*Qe*.6)*(n?.07:.045)-(E>.7?(E-.7)*.2:0)];l.strokeStyle=y,l.globalAlpha=.6,l.lineCap="butt";for(let E=0;E<=24;E++){let C=E/24,L=S(C),U=S(Math.min(1,C+.05));l.lineWidth=b*(C<.15?.5+C*3.6:1.05-(C-.15)*.95),l.beginPath(),l.moveTo(...L),l.lineTo(...U),l.stroke()}l.globalAlpha=.8,l.lineWidth=.013;for(let E=0;E<46;E++){let C=E/46,L=S(C),U=b*(1.1-C*.75)*.55;l.beginPath(),l.moveTo(L[0],L[1]-U),l.lineTo(L[0]+x*(.03+C*.05),L[1]+U*(1-C*.7)),l.stroke()}l.globalAlpha=1,l.lineCap="round"})});return o.colorSpace=Ae,o}var oS=s=>{let t=parseInt(s.slice(1),16);return`${t>>16},${t>>8&255},${t&255}`};function lS(s,t){let e=s.prep||(s.prep=new Map);if(e.has(t))return e.get(t);let n=s.figs[t],i=n.pos,r=s.bone,a=n.joints,o=Gm(s,n),l=P=>vn(...a[r[P]]),c=s.quads.body,h=[],u=[],d=P=>{let B=0;for(let H=0;H<4;H++)(s.skinI[P*4+H]===r.head||s.skinI[P*4+H]===r.neck)&&(B+=s.skinW[P*4+H]);return B/255};for(let P=0;P<c.length;P+=4)([0,1,2,3].some(B=>d(c[P+B])>.5||d(c[P+B])>.02&&Math.abs(i[c[P+B]*3])<.8)?h:u).push(c[P],c[P+1],c[P+2],c[P+3]);let f=n.eyes[0],m=new Map;n.morphs.open.i.forEach((P,B)=>m.set(P,n.morphs.open.d[B*3+1]));let _=[...new Set(h)].filter(P=>Math.abs(i[P*3])<.04&&i[P*3+1]<f[1]-.35&&i[P*3+1]>a[r.head][1]-.7),p=_.filter(P=>i[P*3+1]<f[1]-.55).reduce((P,B)=>Math.max(P,i[B*3+2]),-9),g=_.filter(P=>i[P*3+2]>p-.2&&i[P*3+1]<f[1]-.5).sort((P,B)=>i[P*3+1]-i[B*3+1]),v=f[1]-.72,M=0;for(let P=1;P<g.length;P++){let B=(m.get(g[P])||0)-(m.get(g[P-1])||0);B>M&&(M=B,v=(i[g[P]*3+1]+i[g[P-1]*3+1])/2)}let y=h.reduce((P,B)=>Math.max(P,i[B*3+1]),-99),w=v-.38,b=vn(0,f[1]+.14,0),x=-9,S=9;for(let P of h)i[P*3+1]>f[1]+.25&&(x=Math.max(x,i[P*3+2]),S=Math.min(S,i[P*3+2]));b.z=(x+S)/2;let E={x:1.15,y0:w-.35,y1:f[1]+.75,eye:f,mouth:v,mw:.27,brow:f[1]+(t==="female"?.33:.3)},C=[];for(let P=0;P<h.length;P+=4)[0,1,2,3].every(B=>i[h[P+B]*3+1]>w)&&C.push(h[P],h[P+1],h[P+2],h[P],h[P+2],h[P+3]);let L=km(i,C,b),U={x:L(vn(1,.25,0).normalize()),f:L(vn(0,.45,1).normalize()),b:L(vn(0,.2,-1).normalize()),y:y-b.y},D={fig:n,info:o,headQ:h,bodyQ:u,L:E,C:b,skull:L,r:U,J0:l,top:y,chin:w};return e.set(t,D),D}var Bc=class{constructor(t,e,n){this.c=t,this.H=n;let i=this.g=nS(t),r=this.female=i==="female",a=this.M=lS(n,i),o=n.bone,l=a.fig.joints;this.own=[];let c=e.SKIN[t.skin],h=e.HAIR_COLORS[t.hairColor];this.skin=c;let u=this.K=-Wm/(a.C.y+8.17);this.root=new tn;let d=this.body=new tn;this.root.add(d);let f=this.rig=new tn;f.scale.setScalar(u),f.position.set(0,-a.C.y*u,0),d.add(f),this.bones=n.bones.map(([M,y],w)=>{let b=new gr;b.name=M;let x=y<0?[0,0,0]:l[y];return b.position.set(l[w][0]-x[0],l[w][1]-x[1],l[w][2]-x[2]),b}),n.bones.forEach(([,M],y)=>(M<0?f:this.bones[M]).add(this.bones[y])),this.B=Object.fromEntries(n.bones.map(([M],y)=>[M,this.bones[y]])),this.rest=this.bones.map(M=>M.position.clone()),this.root.updateMatrixWorld(!0),this.skel=new pa(this.bones,l.map(M=>new Wt().makeTranslation(-M[0],-M[1],-M[2])));let m=this._dress(e.OUTFIT_COLORS[t.outfitColor]);this._headMesh(h,m),this._limbs(m),this._eyes(sS[t.hairColor]);let _=this.hg=new tn,p=l[o.head];_.position.set(-p[0],-p[1],-p[2]),this.B.head.add(_);let g=new ja(a.C,a.skull,h);if(Vm(g,t.hair,Xm.includes(t.acc),r)&&(this.hairMat=this._own(new Fe({map:iS(),vertexColors:!0,roughness:.58,side:qe})),tS(this.hairMat),_.add(this._mesh(g.geometry(),this.hairMat))),this._accessory(t.acc),t.prop){let M=new ls;zm(M,t.prop,[0,0,0]);let y=this._mesh(M.mesh(ti.prop).geometry,ti.prop);this.prop=new tn,y.scale.setScalar(1.5),this.prop.add(y),this.propSide=t.pose===2||t.pose===4?"L":"R",this.B["hand"+this.propSide].add(this.prop)}this.shadowMat=this._own(new mr({color:0,transparent:!0,opacity:.3,depthWrite:!1}));let v=this.shadow=new ue(new xa(1.25,28),this.shadowMat);v.rotation.x=-Qe/2,v.position.y=Wm-.02,this.root.add(v),this.fx=new tn,this.fx.scale.setScalar(.62),this.fx.position.y=.05,this.root.add(this.fx),this.chibi=1,this._hands()}_own(t){return this.own.push(t),t}_mesh(t,e){let n=new ue(t,e);return n.castShadow=n.receiveShadow=!0,n}_skinned(t,e){let n=new fa(t,e);return n.bind(this.skel,new Wt),n.frustumCulled=!1,n.castShadow=n.receiveShadow=!0,this.rig.add(n),n}_sub(t){let e=this.H,n=this.M.fig.pos,i=new Map,r=[],a=[],o=new pe;for(let[d,f]of t){let m=a.length;for(let _=0;_<d.length;_+=4){let p=[0,1,2,3].map(g=>{let v=i.get(d[_+g]);return v===void 0&&(i.set(d[_+g],v=r.length),r.push(d[_+g])),v});a.push(p[0],p[1],p[2]),p[3]!==p[2]&&a.push(p[0],p[2],p[3])}o.addGroup(m,a.length-m,f)}let l=r.length,c=new Float32Array(l*3),h=new Uint16Array(l*4),u=new Float32Array(l*4);return r.forEach((d,f)=>{for(let m=0;m<3;m++)c[f*3+m]=n[d*3+m];for(let m=0;m<4;m++)h[f*4+m]=e.skinI[d*4+m],u[f*4+m]=e.skinW[d*4+m]/255}),o.setAttribute("position",new Ge(c,3)),o.setAttribute("skinIndex",new Ii(h,4)),o.setAttribute("skinWeight",new Ft(u,4)),o.setIndex(a),o.computeVertexNormals(),{g:o,map:i,src:r}}_headMesh(t,e){let{M:n,H:i}=this,r=n.fig.pos,a=n.L,o=this.skin,l=n.headQ,c=[],h=[],u=[],d=hS(n,i),f=cS(n);for(let S=0;S<l.length;S+=4){let E=!0,C=0;if(![0,1,2,3].every(L=>{let U=l[S+L];return e(U,r[U*3],r[U*3+1],r[U*3+2])>.2})){for(let L=0;L<4;L++){let U=l[S+L],D=r[U*3],P=r[U*3+1],B=r[U*3+2];(Math.abs(D)>a.x-.03||P<a.y0+.02||P>a.y1-.02||d[U*3+2]<-.25)&&(E=!1),f.has(U)&&C++}(C===4?u:E?c:h).push(l[S],l[S+1],l[S+2],l[S+3])}}let m=[];for(let S=0;S<i.quads.lash.length;S+=4)r[i.quads.lash[S]*3+1]+r[i.quads.lash[S+2]*3+1]>2*a.eye[1]+.02&&m.push(...i.quads.lash.slice(S,S+4));let{g:_,map:p,src:g}=this._sub([[h,0],[c,1],[u,2],[m,3],[i.quads.teeth,4],[i.quads.tongue,5]]),v=new Float32Array(g.length*2),M=i.parts.lash[0];g.forEach((S,E)=>{let C=S-M;C>=0&&C<i.parts.lash[1]?(v[E*2]=i.lashUV[C*2],v[E*2+1]=i.lashUV[C*2+1]):(v[E*2]=r[S*3]/(2*a.x)+.5,v[E*2+1]=(r[S*3+1]-a.y0)/(a.y1-a.y0))}),_.setAttribute("uv",new Ge(v,2));let y=S=>eS(this._own(new Fe({roughness:.52,...S})));this.skinMat=y({color:o});let w=y({map:aS(a,o,t,this.female)});this.faceMap=w.map;let b=S=>this._own(new Fe(S));this.headMesh=this._skinned(_,[this.skinMat,w,b({color:"#7a2230",roughness:.5,side:qe}),b({color:"#1c110c",roughness:.8,side:qe}),b({color:"#fffaf2",roughness:.25}),b({color:"#d85a62",roughness:.4})]),this.base=_.attributes.position.array.slice(),this.morph={};for(let S in n.fig.morphs){let E=n.fig.morphs[S],C=[],L=[];E.i.forEach((U,D)=>{let P=p.get(U);P!==void 0&&(C.push(P),L.push(E.d[D*3],E.d[D*3+1],E.d[D*3+2]))}),this.morph[S]={i:C,d:L}}let x=new Set;{let S=n.fig.morphs.open;S.i.forEach((E,C)=>{S.d[C*3+1]<-.02&&x.add(E)})}this.lowIx=g.map((S,E)=>[S,E]).filter(([S])=>S>=i.parts.teeth[0]&&S<i.parts.teeth[0]+i.parts.teeth[1]&&x.has(S)).map(S=>S[1]),this.lowY=this.lowIx.reduce((S,E)=>Math.min(S,this.base[E*3+1]),99),this.tongueIx=g.map((S,E)=>[S,E]).filter(([S])=>S>=i.parts.tongue[0]&&S<i.parts.tongue[0]+i.parts.tongue[1]).map(S=>S[1])}_limbs(t){let{M:e,H:n}=this,i=e.fig.pos,r=[],a=o=>t(o,i[o*3],i[o*3+1],i[o*3+2])>.16;for(let o=0;o<e.bodyQ.length;o+=4)[0,1,2,3].every(l=>a(e.bodyQ[o+l]))||r.push(e.bodyQ[o],e.bodyQ[o+1],e.bodyQ[o+2],e.bodyQ[o+3]);r.length&&this._skinned(this._sub([[r,0]]).g,this.skinMat)}_eyes(t){let{M:e,H:n}=this,i=e.fig.joints[n.bone.head],r=rS(t);this.irisMap=r;let a=this._own(new Fe({map:r,color:r?16777215:t,roughness:.1})),[o,l]=n.parts.eyeL,c=0;for(let h=o;h<o+l;h++)c=Math.max(c,Math.abs(e.fig.pos[h*3]-e.fig.eyes[0][0]));this.eyes=e.fig.eyes.map(h=>{let u=new Ki(c*1,28,20),d=u.attributes.position,f=u.attributes.uv;for(let _=0;_<d.count;_++){let p=d.getZ(_)>0;f.setXY(_,p?d.getX(_)/c*.5+.5:.02,p?d.getY(_)/c*.5+.5:.02)}let m=this._mesh(u,a);return m.castShadow=!1,m.position.set(h[0]-i[0],h[1]-i[1],h[2]-i[2]),this.B.head.add(m),m})}_dress(t){let{M:e,H:n,c:i,female:r}=this,a=i.outfit,o=e.fig.joints,l=n.bone,{armT:c,armW:h,armL:u}=e.info,d=n.quads.tights,f=a===6,m=a===5,_=a===7,p=a===4||_,g=a===2,v=a===1,M=o[l.neck],y=o[l.armL],w=o[l.thighL][1],b=o[l.footL][1],x=o[l.shinL][1],S=o[l.spine][1],E=f?"#f6f4ee":t,C="#e8c05a",L=a===0||a===3?.36:m?.1:.985,U=w-(v?.15:g||f?.7:p?.55:.25),D=p?.36:g||f?.1:v?0:m?-.26:-.02,P=y[1]-(r?.95:.9),B=(tt,Ct,ct,Et)=>{let qt=h[tt],K=qt>.5&&c[tt]>.1?(L-c[tt])*u:3,et=qt>.5?3:m?ct-w+.4:ct-U;return Math.min(K,et,Math.max(M[1]+D+(Et-M[2])*(p?-.12:-.42)-ct,Math.min((Math.abs(Ct)-.85)*1.5,M[1]+.45-ct)))},H=v?.24:g||f?.17:p?.08:m?.07:.1,z=tt=>h[tt]>.5?Oi(c[tt]):0,Z=to(n,e.fig,{quads:d,smooth:m?6:p?5:9,f:B,off:(tt,Ct,ct)=>H+(h[tt]>.5?a===0||a===3?.13*Oi(c[tt]*3):g?.05:_?.16*z(tt):.05:p||m?0:.11*Oi((P-ct)/2))+(v&&(h[tt]>.5&&c[tt]>.9||h[tt]<.5&&ct<U+.28)?-.13:0)});ad(Z,6),Nc(Z,.08);let W=rd(Z).filter(tt=>tt.every(Ct=>Z.V[Ct].p[1]>P&&Math.abs(Z.V[Ct].p[0])<1.2))[0],j=Ir(Le(E,g?1.6:1));W&&p&&eo(Z,W,[[-.06,.03],[.2,0],[.4,-.03],[.42,-.08]],{gap:.04,col:Ir(_?Le(E,.7):E)}),W&&g&&eo(Z,W,[[-.1,0],[.13,0],[.17,.06],[-.1,.2]],{gap:.14,point:.2,col:[.95,.95,.96]}),W&&f&&eo(Z,W,[[-.08,.02],[.3,.02],[.33,-.05]],{gap:.12,col:Ir(t)}),W&&(a===0||a===3)&&eo(Z,W,[[-.09,.035],[.05,.035],[.09,-.02],[.02,-.07]],{col:Ir(Le(a===3?"#f7f0df":E,.85))});let lt={neck:M,sh:y,hipY:w,hemY:U,waist:S,bust:P,female:r,armL:o[l.handL],elbow:o[l.foreL],col:E,fabric:t,gold:C,o:a},At=(tt,Ct,ct,Et={})=>this._skinned(Uc(tt),this._own(new Fe({map:Ct,bumpMap:ct,bumpScale:1.6,color:Ct?16777215:E,vertexColors:!0,roughness:.82,side:qe,...Et})));this.top=At(Z,Fc((tt,Ct)=>Ym(tt,Ct,lt),!0,"#ffffff"),Fc((tt,Ct)=>pS(tt,Ct,lt),!1,"#808080"),p||m?{roughness:.42}:{});let Xt=["#35507c","#33363f","#23283a","#3f4c66","#f3efe6",null,"#2b3038","#f3efe6"][a],Y=g?Le(t,.42):Xt,dt=()=>-1;if(!m){let tt=p?.5:0;dt=(et,rt,pt)=>h[et]>.3?-1:Math.min(U+.7-pt,pt-(b-(p?.25:.05)));let Ct=Nc(to(n,e.fig,{quads:d,smooth:5,f:dt,off:(et,rt,pt)=>.04+.1*Oi((w-.6-pt)/1.5)+tt*Oi((w-1.5-pt)/4)}),.06);this._skinned(Uc(Ct,Ir(Y)),this._own(new Fe({vertexColors:!0,roughness:.85,side:qe})));let ct=g||f?"#1c1816":p?"#7c2d2a":"#f2efe9",Et=(et,rt,pt)=>b+.12-pt,qt=to(n,e.fig,{quads:d,smooth:4,f:Et,off:()=>.12,move:et=>{et[1]<-8.02&&(et[1]=-8.17)}});qt.V.forEach(et=>{et.col=Ir(et.p[1]<-7.98?g||f?"#0d0b0a":"#ffffff":ct)}),this._skinned(Uc(qt),this._own(new Fe({vertexColors:!0,roughness:.5,side:qe})));let K=dt;dt=(et,rt,pt)=>Math.max(K(et,rt,pt),Et(et,rt,pt))}if(m||p){let tt=n.parts.skirt[0],Ct=-9;for(let Et=tt;Et<tt+n.parts.skirt[1];Et++)Ct=Math.max(Ct,e.fig.pos[Et*3+1]);let ct=to(n,e.fig,{quads:n.quads.skirt,smooth:2,f:(Et,qt,K,et)=>m?1:Math.min(K-(x-1.3),.86-Math.abs(Math.sin(Math.atan2(qt,et-.2)))),off:()=>m?.1:.2,move:(Et,qt,K)=>{let et=Oi((Ct-K)/(Ct+7)),rt=Math.atan2(Et[0],Et[2]);if(m){let pt=1-.13*Math.exp(-et*22)+et*.62+Math.cos(rt*11)*.075*Math.sqrt(et);Et[0]*=pt,Et[2]*=pt,Et[1]-=et*.75}else{let pt=1-.12*Math.exp(-et*22);Et[0]*=pt,Et[2]*=pt,Et[2]+=Math.sin(Et[0]*3.2)*.05*et+Math.sign(Et[2])*et*.12}}});m&&ct.V.forEach(Et=>{let qt=Oi((Ct-Et.r[1])/(Ct+7));Et.w={[l.hips]:1}}),ad(ct,3),Nc(ct,.05),At(ct,Fc((Et,qt)=>fS(Et,qt,lt),!0,"#ffffff"),null,{roughness:.42})}let bt=new ls,Nt=o[l.chest],ft=(tt,Ct)=>uS(Z,tt,Ct);if(v){let tt=Le(E,.86);bt.add(fn(.68,.28,Qe*2,34),tt,[0,M[1]+.02,M[2]-.12],[Qe/2+.36,0,0],[1.05,1,1.15]),bt.add(we(.62,22,16),tt,[0,M[1]-.32,M[2]-.72],[.2,0,0],[1.05,.9,.55]),[-.2,.2].forEach(Ct=>{let ct=M[1]-.85;bt.add(be(.025,.025,.75,7),"#f4ecd8",[Ct,ct,ft(Ct,ct)+.05],[.12,0,0]).add(be(.035,.035,.12,8),"#c9a23a",[Ct,ct-.42,ft(Ct,ct-.42)+.05])})}if(g&&[.55,1.05].forEach(tt=>{let Ct=P-tt-.35;bt.add(be(.065,.065,.04,14),"#17130f",[.05,Ct,ft(.05,Ct)+.02],[Qe/2,0,0])}),f&&[-.38,.38].forEach(tt=>[.1,.65,1.2,1.75].forEach(Ct=>{let ct=P+.35-Ct;bt.add(we(.065,10,8),"#8f8a7c",[tt,ct,ft(tt,ct)+.01])})),p)for(let tt=0;tt<4;tt++){let Ct=.12+tt*.26,ct=M[1]+.02-tt*.2-tt*tt*.035;bt.add(we(.05,10,8),C,[-Ct,ct,ft(-Ct,ct)+.03])}if(m)for(let tt=-8;tt<=8;tt++){let Ct=tt*.17;bt.add(we(.052,10,8),"#fdf6ec",[Math.sin(Ct)*.62,M[1]-.12-Math.cos(Ct)*.3,M[2]+.02+Math.cos(Ct)*.78])}if(bt.list.length){let tt=this._mesh(bt.mesh(ti.prop).geometry,ti.prop);tt.position.set(-Nt[0],-Nt[1],-Nt[2]),this.B.chest.add(tt)}return m?(tt,Ct,ct,Et)=>Math.max(B(tt,Ct,ct,Et),h[tt]<.3?w-ct:-1):(tt,Ct,ct,Et)=>Math.max(B(tt,Ct,ct,Et),dt(tt,Ct,ct,Et))}_accessory(t){if(!t)return;let{M:e}=this,{C:n,r:i,L:r,skull:a}=e,o=new ls,l=this.c.hair===7?1:1.09;if(t===1||t===2){let[f,m,_]=r.eye,p=_+.3,g=t===2,v=g?"#15161a":"#3a2519";[-1,1].forEach(M=>{o.add(fn(.3,.028,Qe*2,36),v,[M*(f+.03),m-.03,p],[0,M*.16,0],[1.08,g?.86:.95,1]),g&&o.add(we(.3,22,14),"#1b1d25",[M*(f+.03),m-.03,p],[0,M*.16,0],[1.05,.83,.12]),o.add(be(.02,.02,1.15,6),v,[M*(f+.42),m+.02,p-.62],[Qe/2,0,M*.12])}),o.add(be(.022,.022,.15,8),v,[0,m+.02,p+.03],[0,0,Qe/2]),this.hg.add(this._mesh(o.mesh(ti.prop).geometry,ti.prop));return}Bm(o,t);let c=this._mesh(o.mesh(ti.prop).geometry,ti.prop),h=new tn;if(h.add(c),this.hg.add(h),t===8||t===11){let f=vn(.66,.6,.6).normalize(),m=n.clone().addScaledVector(f,a(f)*1.14),_=t===8?vn(.5,1.04,.46):vn(.8,.52,.64);c.position.copy(_).negate(),h.position.copy(m),h.rotation.set(-.2,.75,0),h.scale.setScalar(t===8?.75:.95);return}let u=Xm.includes(t),d=(i.f+i.b)/2;h.position.copy(n),h.position.y+=u?i.y*.1:0,h.scale.set(i.x*l,i.y*l/.98,d*l/.95),t===9&&(h.position.y-=.42),t===10&&(h.position.y-=.12),t===6&&(h.position.y-=.22),t===7&&(h.scale.set(d*1.02,i.y*.86,d*1.02),h.position.y+=.1),t===5&&(h.position.y-=.12),(t===6||t===12)&&(h.position.y+=this.c.hair===7?0:.05,h.rotation.x=-.08),(t===12||t===6)&&h.scale.set(i.x*l*1,i.x*l*1.22,i.x*l),h.rotation.x+=u?-.06:0}_hands(){let{M:t,H:e}=this,n=t.fig.joints,i=e.bone;this.hand={};let r=vn(...n[i.chest]);for(let a of["L","R"]){let o=a==="L"?1:-1,l=p=>vn(...n[i[p+a]]),c=l("f31").sub(l("hand")).normalize(),h=l("f21").sub(l("f51")),u=new I().crossVectors(c,h).normalize();u.x*-o+u.y*-.5<0&&u.negate();let d=new Wt().makeBasis(c,u,new I().crossVectors(c,u)),f=new ve().setFromRotationMatrix(d).invert(),m=l("arm").sub(l("clav")),_={s:o,S:a,S0:l("arm"),up:l("fore").sub(l("arm")),fo:l("hand").sub(l("fore")),restInv:f,chest:r,clav:l("clav"),cs:m,fd:c,n:u,len:l("f31").sub(l("hand")).length(),axis:{}};for(let p=1;p<=5;p++){let g=l(`f${p}2`).sub(l(`f${p}1`)).normalize();_.axis[p]=p===1?new I().crossVectors(g,h.clone().negate().add(u).normalize()).normalize():new I().crossVectors(g,u).normalize()}this.hand[a]=_}}_arm(t,e){let n=this.hand[t],i=n.s,r=this.B,a=n.up.length(),o=n.fo.length(),l=a+o,c=P=>vn(P[0]*i,P[1],P[2]),h=Oi((e.T[1]+.1)*.55)+(e.sh||0),u=new ve().setFromAxisAngle(vn(0,0,1),i*h);r["clav"+t].quaternion.copy(u);let d=n.clav.clone().add(n.cs.clone().applyQuaternion(u)),f=n.S0.clone().add(c(e.T).multiplyScalar(l)).sub(d),m=Math.min(f.length(),l*.995);f.normalize();let _=c(e.P);_.addScaledVector(f,-_.dot(f)).normalize();let p=(a*a-o*o+m*m)/(2*m),g=Math.sqrt(Math.max(0,a*a-p*p)),v=f.clone().multiplyScalar(p).addScaledVector(_,g),M=f.clone().multiplyScalar(m).sub(v),y=new ve().setFromUnitVectors(n.up.clone().normalize(),v.clone().normalize()),w=new ve().setFromUnitVectors(n.fo.clone().normalize().applyQuaternion(y),M.clone().normalize()).multiply(y),b=c(e.F).normalize(),x=c(e.N);x.addScaledVector(b,-x.dot(b)).normalize();let S=new ve().setFromRotationMatrix(new Wt().makeBasis(b,x,new I().crossVectors(b,x))).multiply(n.restInv),E=w.clone().invert().multiply(S),C=n.fo.clone().normalize(),L=vn(E.x,E.y,E.z).dot(C),U=new ve(C.x*L,C.y*L,C.z*L,E.w).normalize();U.w<0&&U.set(-U.x,-U.y,-U.z,-U.w);let D=new ve().slerp(U,.6);r["arm"+t].quaternion.copy(u.clone().invert().multiply(y)),r["fore"+t].quaternion.copy(y.clone().invert().multiply(w)),r["twist"+t].quaternion.copy(D),r["hand"+t].quaternion.copy(w.clone().multiply(D).invert().multiply(S));for(let P=1;P<=5;P++){let B=(Array.isArray(e.c)?e.c[P-1]:e.c??.25)*(P===1&&!Array.isArray(e.c)?.5:1);[.95,1.25,.8].forEach((H,z)=>r[`f${P}${z+1}${t}`].quaternion.setFromAxisAngle(n.axis[P],B*H*(P===1?.6:1.15)))}this.prop&&this.propSide===t&&(this.prop.position.copy(n.fd).multiplyScalar(n.len*.95).addScaledVector(n.n,.24),this.prop.quaternion.copy(S).invert().multiply(new ve().setFromAxisAngle(vn(1,0,0),.12)))}_stand(t,e){let n=this.c,i=Math.sin(e*Qe*2),r=Math.sin(e*Qe*4+(t==="L"?0:1));return this.prop&&this.propSide===t?{T:[.1,-.33+i*.012,.5],P:[.55,-1,-.35],F:[-.35,.12,1],N:[-1,0,-.35],c:[.7,.95,.98,1,1]}:n.pose===1?{T:[.1,-.66,.05],P:[1,.1,-.45],F:[-.75,-.42,.55],N:[-.55,-.2,-.8],c:.35}:n.pose===3?t==="R"?{T:[-.42,-.42,.5],P:[.8,-.75,0],F:[-1,.16,0],N:[0,-.1,-1],c:.3}:{T:[-.4,-.5,.44],P:[.8,-.75,0],F:[-1,.05,.1],N:[0,0,-1],c:.3}:n.pose===2&&t==="R"?{T:[.13+Math.sin(e*Qe*8)*.06,.16,.42],P:[.6,-1,-.25],F:[.12+Math.sin(e*Qe*8)*.42,1,.05],N:[0,-.05,1],c:.1}:n.pose===4&&t==="R"?{T:[-.02,-.26+i*.02,.6],P:[.6,-1,-.1],F:[-.75,0,.75],N:[-.7,0,-.7],c:[-.45,1.05,1.1,1.1,1.1]}:{T:[.13+r*.008,-.93,.13+r*.02],P:[.35,0,-1],F:[-.08,-1,.16],N:[-1,0,-.1],c:.28}}_face(){let t=this.c,e={},n=0;t.eyes===1?Object.assign(e,{blinkL:.8,blinkR:.8,smile:.35}):t.eyes===3?e.wide=.5:t.eyes===4&&Object.assign(e,{blinkL:.38,blinkR:.38}),t.eyes===2&&(this.wink=!0);let i=r=>{for(let a in r)e[a]=(e[a]||0)+r[a]};return t.mouth===0?i({smile:.5,press:.18}):t.mouth===1?i({smile:.95,open:.22,part:.2}):t.mouth===2?i({open:.42,pucker:.25,browUp:.7}):t.mouth===3?(i({smile:.6,open:.3}),n=1):i({press:.25,browDown:.12}),{m:e,tongue:n}}_applyFace(t,e){let n=this.headMesh.geometry,i=n.attributes.position;i.array.set(this.base);for(let a in t){let o=t[a],l=this.morph[a];if(!(!l||Math.abs(o)<.002))for(let c=0;c<l.i.length;c++){let h=l.i[c]*3;i.array[h]+=l.d[c*3]*o,i.array[h+1]+=l.d[c*3+1]*o,i.array[h+2]+=l.d[c*3+2]*o}}let r=Math.min(1,(t.open||0)*2);if(r)for(let a of this.lowIx)i.array[a*3+2]-=.1*r,i.array[a*3+1]-=(.05+(this.base[a*3+1]-this.lowY)*.75)*r;if(e)for(let a of this.tongueIx){let o=this.base[a*3+2],l=Oi((o-this.M.L.eye[2]+.55)/.5);i.array[a*3+2]+=.42*l*e,i.array[a*3+1]-=.16*l*l*e}i.needsUpdate=!0,n.computeVertexNormals()}pose(t,e,n){let{root:i,body:r,fx:a,B:o}=this,l=(x=1,S=0)=>Math.sin((e*x+S)*Qe*2),c=(x,S)=>e>x&&e<S?Math.sin((e-x)/(S-x)*Qe):0;this.bones.forEach((x,S)=>{x.quaternion.identity(),x.position.copy(this.rest[S])}),i.rotation.set(0,0,0),i.position.set(0,0,0),r.position.set(0,0,0);let h=this._stand("L",e),u=this._stand("R",e),{m:d,tongue:f}=this._face(),m=0,_=[0,0],p=[0,0,0],g=[0,0,0],v=[l(2)*.012,0,0],M=[0,0,0],y=[0,0,0],w=0,b=0;switch(t){case"happy":{let x=Math.abs(l(1));m=x*x*.42,b=1-x,p[1]=l(1,.25)*.16,g[2]=l(1)*.08,v[0]=-.14,v[1]=-l(1,.25)*.14,y[0]=-.16+l(2)*.06,y[2]=l(1)*.16;let E=C=>({T:[.2+.05*l(1,C),.62+.2*l(2,C),.22],P:[1,-.4,-.1],F:[-.15,1,.1],N:[-.4,0,1],c:[.7,1.1,1.1,1.1,1.1],sh:.12});if(h=E(0),u=E(.5),this.prop){let C=this.propSide==="L"?h:u;C.F=[-.2,.3,1],C.N=[-1,0,0]}d={smile:1.05,open:.42+.14*x,blinkL:.62+.25*x,blinkR:.62+.25*x,browUp:.8},f=0;break}case"sad":{let x=l(1);g[0]=.14,v[0]=.13+l(1)*.03,M[0]=.12,y[0]=.2,y[1]=l(2)*.13,y[2]=-.1,p[2]=.03,h={T:[.05,-.9,.24],P:[.4,0,-1],F:[0,-1,.2],N:[-1,0,0],c:.35,sh:-.12};let S={T:[-.2,.17+x*.012,.55],P:[.7,-1,.1],F:[-.62,.78,-.12],N:[-.15,-.1,-1],c:.22};u=S,this.prop&&this.propSide==="R"&&(u=this._stand("R",e),h=S),d={down:.95,browSad:1.1,blinkL:.55+c(.3,.6)*.45,blinkR:.55+c(.3,.6)*.45,press:.15},f=0,_[1]=-.25;break}case"smug":p[1]=-.2,w=-.12,p[2]=.05,v[1]=-.12+l(1)*.05,v[0]-=.07,y[1]=.34+l(1)*.07,y[0]=-.13+c(.45,.75)*.13,y[2]=.12+l(1)*.03,this.crossed=!0;{let x=this.c.pose;this.c={...this.c,pose:3},this.prop?(h={T:[.1,-.66,.05],P:[1,.1,-.45],F:[-.75,-.42,.55],N:[-.55,-.2,-.8],c:.35},this.propSide==="L"&&(u=h,h=this._stand("L",e))):(h=this._stand("L",e),u=this._stand("R",e)),this.c={...this.c,pose:x}}d={smile:.8,browUpL:1.2,browDown:.2,blinkL:.3,blinkR:.36,squint:.2},f=0,_[0]=-.3;break;case"nervous":{w=l(4)*.022,v[0]=.1,y[0]=.06,y[1]=l(1)*.22,y[2]=l(4,.2)*.025;let S=E=>({T:[-.13,.12+l(4,E)*.008,.34],P:[.75,-1,.3],F:[-.1,1,-.05],N:[-1,0,-.35],c:.15,sh:.18});if(h=S(0),u=S(.5),this.prop){let E=this._stand(this.propSide,e);this.propSide==="L"?h=E:u=E}d={stretch:.8,open:.16,wide:.9,browSad:1,browUp:.5},f=0,_[0]=l(1,.1)*.5;break}case"thinking":{p[1]=.12,v[1]=.06,y[0]=-.06+l(1)*.03,y[1]=-.2+l(1,.2)*.08,y[2]=-.13+l(1)*.03;let x=.55+Math.max(0,l(4))*.3,S={T:[-.25,0,.47],P:[.45,-1,.15],F:[-.45,.9,.1],N:[-.5,.1,-.9],c:[.1,x*.6,.95,1,1]},E={T:[-.42,-.46,.4],P:[.8,-.8,0],F:[-1,.12,.1],N:[0,.3,-1],c:.3};this.prop&&this.propSide==="R"?h=S:(u=S,this.prop||(h=E)),d={pucker:.25,press:.2,browUpL:.9,browDown:.35,blinkL:c(.62,.68),blinkR:c(.62,.68)},f=0,_[0]=-.35,_[1]=.35;break}default:{w=l(1)*.07,p[2]=-l(1)*.03,g[2]=l(1)*.035,v[1]=l(1,.1)*.07,i.rotation.y=l(1)*.1,y[0]=l(2)*.025,y[1]=l(1,-.08)*.2,y[2]=l(1,.2)*.05,_[0]=l(1,-.02)*.32;let x=Math.max(c(.28,.335),c(.78,.835));d.blinkL=Math.max(d.blinkL||0,x),d.blinkR=Math.max(d.blinkR||0,x),this.wink&&(d.blinkL=Math.max(d.blinkL,c(.42,.7)),d.smile=(d.smile||0)+c(.4,.72)*.4),d.smile=(d.smile||0)+c(.5,.95)*.2}}if(o.hips.position.x+=w/this.K*.6,o.hips.rotation.set(...p),o.spine.rotation.set(...g),o.chest.rotation.set(...v),o.neck.rotation.set(y[0]*.35+M[0],y[1]*.35,y[2]*.35),o.head.rotation.set(y[0]*.65,y[1]*.65,y[2]*.65),o.head.scale.setScalar(this.chibi),this._arm("L",h),this._arm("R",u),["L","R"].forEach(x=>{let S=x==="L"?1:-1,E=t==="happy"?.3*b:.02;o["thigh"+x].rotation.set(-E,-p[1],-S*.075-p[2]),o["shin"+x].rotation.set(E*2,0,0),o["foot"+x].rotation.set(-E,0,S*.06),t==="happy"&&(m-=0)}),t==="happy"&&(m-=(1-Math.cos(.3*b))*2.6*this.K*2),r.position.y=m,this.shadow.scale.setScalar(1-Math.max(0,m)*.4),this.eyes.forEach(x=>{x.rotation.set(-_[1]*.5,_[0]*.55-0,0)}),n)return d;this._applyFace(d,f),this.fxKind!==t&&(this._clearFx(),this.fxKind=t,Qa[t]&&Qa[t].make(a)),Qa[t]&&Qa[t].at(a.children,e)}times(t,e){let i=[0],r=null,a=new I,o=["head","handL","handR"];for(let d=0;d<=120;d++){let f=this.pose(t,d/120,!0);this.rig.updateWorldMatrix(!0,!0);let m=[];for(let _ of o)a.set(0,_==="head"?.5:0,_==="head"?1:0).applyMatrix4(this.B[_].matrixWorld),m.push(a.x,a.y,a.z);if(m.push(((f.blinkL||0)+(f.blinkR||0))*.07,(f.smile||0)*.08,(f.open||0)*.15),r){let _=0;m.forEach((p,g)=>{_+=(p-r[g])**2}),i.push(i[d-1]+Math.sqrt(_))}r=m}let l=i[120],c=i.map((d,f)=>d+l*.5*f/120),h=[],u=0;for(let d=0;d<e;d++){let f=c[120]*d/e;for(;u<119&&c[u+1]<=f;)u++;h.push((u+(f-c[u])/(c[u+1]-c[u]||1))/120)}return h}_clearFx(){for(let t of[...this.fx.children])this.fx.remove(t),t.geometry.dispose()}dispose(){this.root.traverse(t=>{t.geometry&&t.geometry.dispose()}),this.own.forEach(t=>{["map","bumpMap"].forEach(e=>{t[e]&&t[e]!==cs&&t[e].dispose()}),t.dispose()}),this.skel.dispose()}};function cS(s){if(s.bag)return s.bag;let t=s.fig.pos,e=s.L,n=s.headQ,i=new Map;for(let l=0;l<n.length;l+=4)for(let c=0;c<4;c++){let h=n[l+c];Math.abs(t[h*3])>.55||Math.abs(t[h*3+1]-e.mouth)>.6||(i.has(h)||i.set(h,new Set),i.get(h).add(n[l+(c+1)%4]).add(n[l+(c+3)%4]))}let r=l=>Math.abs(t[l*3])<.5&&t[l*3+2]<e.eye[2]-.2,a=[...i.keys()].filter(l=>Math.abs(t[l*3])<.3&&Math.abs(t[l*3+1]-e.mouth)<.12&&t[l*3+2]<e.eye[2]-.3&&t[l*3+2]>e.eye[2]-1.1),o=new Set(a);for(;a.length;)for(let l of i.get(a.pop())||[])i.has(l)&&!o.has(l)&&r(l)&&(o.add(l),a.push(l));for(let l of i.keys()){let c=t[l*3+2];Math.abs(t[l*3])<.42&&Math.abs(t[l*3+1]-e.mouth)<.26&&c<e.eye[2]-.08+(Math.abs(t[l*3])>.25?-.12:0)&&o.add(l)}return s.bag=o}function hS(s,t){if(s.hn)return s.hn;let e=s.fig.pos,n=new Float32Array(t.n*3),i=s.headQ;for(let r=0;r<i.length;r+=4){let[a,o,l,c]=[0,1,2,3].map(f=>i[r+f]*3),h=[e[l]-e[a],e[l+1]-e[a+1],e[l+2]-e[a+2]],u=[e[c]-e[o],e[c+1]-e[o+1],e[c+2]-e[o+2]],d=[h[1]*u[2]-h[2]*u[1],h[2]*u[0]-h[0]*u[2],h[0]*u[1]-h[1]*u[0]];for(let f of[a,o,l,c])for(let m=0;m<3;m++)n[f+m]+=d[m]}for(let r=0;r<n.length;r+=3){let a=Math.hypot(n[r],n[r+1],n[r+2])||1;n[r]/=a,n[r+1]/=a,n[r+2]/=a}return s.hn=n}function uS(s,t,e){let n=9,i=.8;for(let r of s.V){if(r.p[2]<0||r.r[1]<-50)continue;let a=(r.p[0]-t)**2+(r.p[1]-e)**2;a<n&&(n=a,i=r.p[2])}return i}function Os(s,t,e,n,i){[-1,1].forEach(r=>{let[a,o]=[t.sh[0],t.sh[1]],[l,c]=[t.armL[0],t.armL[1]],h=a+(l-a)*e,u=o+(c-o)*e,d=Math.hypot(l-a,c-o),f=-(c-o)/d,m=(l-a)/d;s.strokeStyle=i,s.lineWidth=n,s.beginPath(),s.moveTo(r*(h-f),u-m),s.lineTo(r*(h+f),u+m),s.stroke()})}function dS(s,t,e,n,i,r){s.fillStyle=i;for(let a=0;a<5;a++){let o=a*1.2566;s.beginPath(),s.ellipse(t+Math.cos(o)*n*.6,e+Math.sin(o)*n*.6,n*.48,n*.36,o,0,7),s.fill()}s.fillStyle=r,s.beginPath(),s.arc(t,e,n*.24,0,7),s.fill()}function qm(s,t,e,n,i,r,a){s.save(),s.translate(t,e),s.scale(n,n),s.strokeStyle=r,s.lineWidth=.05,s.beginPath(),s.moveTo(-.9,-1.2),s.bezierCurveTo(-.5,-.4,.1,-.5,.5,.5),s.moveTo(-.3,-.5),s.quadraticCurveTo(-.6,0,-.5,.45),s.moveTo(.1,-.2),s.quadraticCurveTo(.5,-.4,.8,-.2),s.stroke(),[[-.5,.5,.28],[.5,.6,.34],[.85,-.15,.24],[-.1,-.3,.26],[-.7,-.8,.22]].forEach(([o,l,c])=>dS(s,o,l,c,i,a)),s.restore()}function Ym(s,t,e){let{col:n,o:i,neck:r,sh:a,bust:o,hemY:l,gold:c,fabric:h}=e,u=m=>{s.fillStyle=m,s.fillRect(-7,-9,14,20)};u(n);let d=Le(n,.8),f=Le(n,1.22);if(i===0&&(Os(s,e,.335,.05,d),!t)){let m=o-.12;s.fillStyle="#fff",s.beginPath();for(let _=0;_<10;_++){let p=_/10*Qe*2+Qe/2,g=_%2?.27:.62;s[_?"lineTo":"moveTo"](Math.cos(p)*g,m+Math.sin(p)*g)}s.closePath(),s.fill()}if(i===3){s.fillStyle="#f7f0df";for(let m=r[1]+1;m>l-1;m-=.62)s.fillRect(-2,m,4,.27);[.08,.2,.32].forEach(m=>Os(s,e,m,.2,"#f7f0df"))}if(i===1&&(Os(s,e,.95,.42,d),s.fillStyle=d,s.fillRect(-3,l-.3,6,.58),t||(s.fillStyle=Le(n,.9),s.strokeStyle=Le(n,.66),s.lineWidth=.035,s.beginPath(),s.moveTo(-.62,o-1.25),s.lineTo(.62,o-1.25),s.lineTo(1,o-2),s.lineTo(.95,o-2.45),s.lineTo(-.95,o-2.45),s.lineTo(-1,o-2),s.closePath(),s.fill(),s.stroke())),i===2&&(Os(s,e,.975,.16,"#f7f7f9"),!t)){let m=o-.75,_=.74,p=r[1]+.3;s.fillStyle="#f5f6fa",s.beginPath(),s.moveTo(-_,p),s.lineTo(_,p),s.lineTo(.05,m),s.lineTo(-.02,m),s.fill(),s.fillStyle="#c42a38",s.beginPath(),s.moveTo(-.12,p),s.lineTo(.12,p),s.lineTo(.1,r[1]-.52),s.lineTo(.17,m+.3),s.lineTo(0,m),s.lineTo(-.17,m+.3),s.lineTo(-.1,r[1]-.52),s.fill(),s.strokeStyle="#e8a0a4",s.lineWidth=.035;for(let g=r[1]-.7;g>m+.2;g-=.2)s.beginPath(),s.moveTo(-.13,g),s.lineTo(.13,g+.1),s.stroke();[-1,1].forEach(g=>{s.fillStyle=Le(n,.72),s.strokeStyle=Le(n,.42),s.lineWidth=.03,s.beginPath(),s.moveTo(g*.55,p),s.lineTo(g*1.02,r[1]-.62),s.lineTo(g*.8,r[1]-.72),s.lineTo(g*.92,r[1]-.9),s.lineTo(g*.03,m-.05),s.closePath(),s.fill(),s.stroke(),s.strokeRect(g>0?.62:-1.18,l+.75,.56,.14)}),s.strokeStyle=Le(n,.42),s.beginPath(),s.moveTo(.03,m),s.quadraticCurveTo(.1,l+.6,.35,l-.3),s.stroke(),s.fillStyle="#fff",s.beginPath(),s.moveTo(.72,o+.12),s.lineTo(.8,o+.32),s.lineTo(.93,o+.18),s.lineTo(1.02,o+.34),s.lineTo(1.1,o+.14),s.fill()}if(i===4||i===7){let m=i===7?c:Le(n,1.45);if(i===7){Os(s,e,.95,.22,c);for(let _=9;_>-9;_-=1.02)for(let p=-6;p<=6;p+=1.02){let g=p+(Math.round(_/1.02)%2?.51:0);s.strokeStyle=c,s.lineWidth=.045,s.beginPath(),s.arc(g,_,.28,0,7),s.stroke(),s.lineWidth=.035,s.strokeRect(g-.09,_-.09,.18,.18),[0,1,2,3].forEach(v=>{let M=v*Qe/2+Qe/4;s.beginPath(),s.moveTo(g+Math.cos(M)*.13,_+Math.sin(M)*.13),s.lineTo(g+Math.cos(M)*.27,_+Math.sin(M)*.27),s.stroke()})}}else qm(s,t?0:.55,o-.55,.85,Bi(n,"#ffffff",.82),m,"#ffd76a"),Os(s,e,.97,.05,m);t||(s.strokeStyle=Le(n,.62),s.lineWidth=.035,s.beginPath(),s.moveTo(0,r[1]+.3),s.quadraticCurveTo(-.3,r[1]-.15,-1.15,o+.4),s.stroke())}if(i===5){let m=s.createLinearGradient(0,o,0,l);m.addColorStop(0,f),m.addColorStop(1,n),u(m),s.fillStyle="rgba(255,255,255,.75)";for(let _=0;_<260;_++){let p=r[1]-Oc(_)**1.5*2.9;s.beginPath(),s.arc((Oc(_+.5)-.5)*3,p,.014+_%4*.008,0,7),s.fill()}s.strokeStyle=c,s.lineWidth=.16,s.beginPath(),s.moveTo(-3,e.waist+.15),s.lineTo(3,e.waist+.15),s.stroke()}i===6&&(Os(s,e,.955,.24,h),t||(s.strokeStyle="#b9b4a6",s.lineWidth=.035,s.beginPath(),s.moveTo(.62,r[1]),s.lineTo(.58,e.waist),s.moveTo(-.62,r[1]),s.lineTo(-.58,e.waist),s.stroke()),s.fillStyle=h,s.fillRect(-3,l-.4,6,e.waist-l+.25),s.fillStyle=Le(h,.75),s.fillRect(-3,e.waist-.28,6,.16))}function fS(s,t,e){let{col:n,gold:i,o:r}=e;if(s.fillStyle=n,s.fillRect(-7,-9,14,20),r===5){let a=s.createLinearGradient(0,1,0,-7.5);a.addColorStop(0,n),a.addColorStop(1,Le(n,1.35)),s.fillStyle=a,s.fillRect(-7,-9,14,20),s.fillStyle="rgba(255,255,255,.7)";for(let o=0;o<420;o++)s.beginPath(),s.arc((Oc(o+.5)-.5)*6,1-Oc(o)*8.5,.015+o%4*.01,0,7),s.fill()}r===4&&qm(s,.2,-3.6,1.4,Bi(n,"#ffffff",.82),Le(n,1.45),"#ffd76a"),r===7&&Ym(s,!0,e)}function pS(s,t,e){if(s.fillStyle="#808080",s.fillRect(-7,-9,14,20),e.o===5)return;let n=(r,a,o)=>{[["#ffffff",0],["#000000",a*.55]].forEach(([l,c])=>{s.strokeStyle=l,s.globalAlpha=o,s.lineWidth=a,s.beginPath(),s.moveTo(r[0][0],r[0][1]-c),s.quadraticCurveTo(r[1][0],r[1][1]-c,r[2][0],r[2][1]-c),s.stroke()}),s.globalAlpha=1},i=e.o===1?1.3:e.o===4||e.o===7?.5:1;s.filter="blur(2px)",[-1,1].forEach(r=>{let[a,o]=[e.sh[0],e.sh[1]],[l,c]=[e.elbow[0],e.elbow[1]];[[.75,.55,.5],[.95,1,.42],[1.1,1.5,.36]].forEach(([h,u,d],f)=>n([[r*(a-.15),o-.75-f*.14],[r*(a-.4-h*.3),o-.9-u*.4],[r*(a-.3-h),o-.8-u*.75]],.09*i,d*i));for(let h=-2;h<=2;h++)n([[r*(l-.34+h*.12),c+.32-h*.16],[r*(l+.02+h*.1),c-.1-h*.12],[r*(l+.36+h*.08),c-.22-h*.12]],.075*i,.42*i);[0,.4,.85].forEach((h,u)=>n([[r*1.35,e.waist-h+.25],[r*.9,e.waist-h-.02],[r*(.35+u*.1),e.waist-h+.12]],.09*i,.4*i))}),s.filter="none"}var mS={Uint16Array,Int16Array,Uint8Array,Float32Array};function Zm(s){let e=new DataView(s).getUint32(0,!0),n=JSON.parse(new TextDecoder().decode(new Uint8Array(s,4,e))),i=4+e,r=c=>{let[h,u,d]=n.buf[c];return new mS[h](s,i+u,d)},a=Object.fromEntries(n.bones.map((c,h)=>[c[0],h])),o={};for(let c in n.parts)o[c]=r("q_"+c);let l={};for(let c in n.figs){let h=n.figs[c],u=Float32Array.from(r(c+"_p"),f=>f/n.scale),d={};for(let f of h.morphs)d[f]={i:r(`${c}_${f}_i`),d:Float32Array.from(r(`${c}_${f}_d`),m=>m/n.mscale)};l[c]={pos:u,joints:h.joints,eyes:h.eyes,morphs:d}}return{n:n.n,bones:n.bones,bone:a,parts:n.parts,quads:o,skinI:r("skinI"),skinW:r("skinW"),lashUV:r("lashUV"),figs:l}}var cd={idle:{n:30,ms:4600},happy:{n:32,ms:1700},sad:{n:26,ms:3400},smug:{n:26,ms:3400},nervous:{n:20,ms:1e3},thinking:{n:28,ms:3600}},ud=typeof navigator<"u"&&navigator.deviceMemory&&navigator.deviceMemory<=4,gS=ud?8e6:14e6,Jm=ud?8e7:14e7,$m=20,_S=Math.tan($m/2*Math.PI/180),no={bust:{ar:1,unit:1.95,cy:-.2,l:.12,r:.12,t:.42,b:0,disc:!0},half:{ar:1.12,unit:2.08,cy:-.46,l:.24,r:.24,t:.26,b:0,fade:.08,wide:{l:.36,r:.36,t:.38}},three:{ar:198/112,unit:3.05,cy:-1.62,l:.12,r:.12,t:.14,b:0,fade:.07},full:{ar:198/112,unit:4.5,cy:-2.95,l:.1,r:.1,t:.1,b:.03},pawn:{ar:198/112,unit:4.7,cy:-2.75,l:.1,r:.1,t:.1,b:.03,chibi:1.75}},hd=(s,t)=>{let e=no[s];return e.wide&&(t==="happy"||t==="smug")?{...e,...e.wide}:e},xS=".seat-av, .pill-av, .cn-av, .dock-av, .base-av, .lu-fig, .profile-avatar, .pawn, .bc-dealer, .xd-dfig, .tl-me-av, .pk-me-av",vS=".seat-av, .pill-av, .cn-av, .oq-hud, .tl-me-av, .pk-me-av",yS={idle:1,sad:1,smug:1,thinking:1};function MS(s,t,e=gS){return Math.max(12,Math.min(s,Math.floor(e/t)))}function SS(s,t){s.shadowMap.enabled=!0,s.shadowMap.type=As,s.toneMapping=Fa,s.toneMappingExposure=1;let e=new Ar(s);t.environment=e.fromScene(new Lc,.04).texture,t.environmentIntensity=.42,e.dispose(),t.add(new Ni(16774378,9071218,.62));let n=new Kn(16773346,1.6);n.position.set(-3.2,4.6,7.5),n.castShadow=!0,n.shadow.mapSize.set(640,640),n.shadow.bias=-6e-4,n.shadow.normalBias=.045,n.shadow.radius=5,Object.assign(n.shadow.camera,{left:-4,right:4,top:4,bottom:-7,near:1,far:22}),t.add(n),t.userData.key=n;let i=new Kn(16763034,1.9);i.position.set(4,2.8,-4),t.add(i);let r=new Kn(11127551,.8);r.position.set(-4,1.5,-3.5),t.add(r)}function bS(s,t){let e=s.length-1;for(;e>0&&s[e]>t;)e--;let n=e+1<s.length?s[e+1]:1;return e+Math.min(.999,(t-s[e])/(n-s[e]||1))}var zc=class{constructor(t){this.o=t,this.A=t.Avatar;let e=this.renderer=new as({alpha:!0,antialias:!0,powerPreference:"low-power"});e.setPixelRatio(1),e.setClearColor(0,0),e.autoClear=!1,e.domElement.addEventListener("webglcontextlost",()=>{this.stop(),t.onLost&&t.onLost()}),this.gw=0,this.gh=0;let n=this.scene=new Yn;SS(e,n),this.turn=new tn,n.add(this.turn),this.cam=new Ve($m,1,.5,60),this.chars=new Map,this.sheets=new Map,this.jobs=[],this.on=new Map,this.live=document.getElementsByClassName("c3d"),this.raf=0,this.gap=0,this.nextBake=0,this.sumDt=0,this.cntDt=0,this.ema=16,this.last=0,this.calm=!1,this._tick=this._tick.bind(this),fetch(t.model||"models/human.bin").then(i=>{if(!i.ok)throw new Error("HTTP "+i.status);return i.arrayBuffer()}).then(i=>{this.H=Zm(i),this.wake()}).catch(i=>{this.dead||(console.warn("Kh\xF4ng t\u1EA3i \u0111\u01B0\u1EE3c l\u01B0\u1EDBi nh\xE2n v\u1EADt:",i),t.onLost&&t.onLost())}),this.mo=new MutationObserver(()=>this.scan()),this.mo.observe(document.body,{childList:!0,subtree:!0}),this.scan()}stop(){this.mo.disconnect(),cancelAnimationFrame(this.raf),this.raf=0,this.dead=!0;for(let t of this.sheets.values())t.canvas.width=0;for(let t of this.chars.values())t.dispose();this.on.clear(),this.sheets.clear(),this.chars.clear(),this.jobs=[],this.renderer.dispose()}scan(){if(this.dead)return;let t=!1;for(let e=0;e<this.live.length;e++){let n=this.live[e];this.on.has(n)||(this._mount(n),t=!0)}t&&this.wake()}wake(){!this.raf&&!this.dead&&(this.raf=requestAnimationFrame(this._tick))}_mount(t){let e=this.A.info(t.dataset.av3),n={el:t,inf:e,emo:e&&e.emotion||"idle",t0:performance.now(),frame:-1,sheet:null,cv:null};this.on.set(t,n),e&&(n.anim=!!t.closest(xS),n.liveView=!!t.closest(".ae-preview"),n.kind=e.full?t.closest(".pawn")?"pawn":n.liveView||t.closest(".bc-dealer, .xd-dfig")?"three":"full":t.closest(vS)?"half":"bust",!(!n.liveView&&this._ready(n))&&(n.liveView&&this.lastLive?(t.appendChild(this.lastLive),n.ghost=this.lastLive,this.lastLive=null):t.appendChild(this.A.node(t.dataset.av3)),e.emotion&&this.o.onEmote&&this.o.onEmote(t,e.emotion)))}_ready(t){if(!t.sheet){let e=t.el.offsetWidth;if(!e)return!1;let n=hd(t.kind,t.emo),i=Math.min(window.devicePixelRatio||1,ud||e>130?2:3),r=Math.max(24,Math.round(e*i)),a=Math.round(r*(1+n.l+n.r)),o=Math.round(r*n.ar*(1+n.t+n.b)),l=t.inf,c=[l.id,t.kind,t.emo,r,l.ring||"",l.noBg?1:0,t.anim?"a":"s"].join("|"),h=this.sheets.get(c);if(!h){let u=cd[t.emo]||cd.idle,d=t.anim?MS(u.n,a*o*4):1,f=Math.min(d,Math.max(1,Math.floor(4096/a)),Math.ceil(Math.sqrt(d*o/a))),m=document.createElement("canvas");m.width=m.height=1,h={id:c,inf:l,kind:t.kind,emo:t.emo,px:r,fw:a,fh:o,n:d,cols:f,ms:u.ms,canvas:m,g:m.getContext("2d"),done:0,bytes:0},this.sheets.set(c,h),this.jobs.push(h)}t.sheet=h}return t.sheet.used=performance.now(),t.sheet.done?(this._show(t),!0):!1}_show(t){let e=t.sheet;t.cv=document.createElement("canvas"),t.cv.width=e.fw,t.cv.height=e.fh,this._place(t.cv,t.kind,t.emo),t.g=t.cv.getContext("2d"),t.el.replaceChildren(t.cv),t.frame=-1,this._draw(t,0)}_place(t,e,n){let i=hd(e,n);t.className="c3d-cv",t.style.cssText=`left:${-i.l*100}%;top:${-i.t*100}%;width:${(1+i.l+i.r)*100}%;height:${(1+i.t+i.b)*100}%`}_draw(t,e){let n=t.sheet,i=Math.floor(e)%n.n,r=yS[n.emo]&&n.done>=n.n&&n.n>1?Math.round((e-Math.floor(e))*4)/4:0,a=i+r;if(a===t.frame)return;t.frame=a;let o=t.g,l=c=>o.drawImage(n.canvas,c%n.cols*n.fw,Math.floor(c/n.cols)*n.fh,n.fw,n.fh,0,0,n.fw,n.fh);o.clearRect(0,0,n.fw,n.fh),l(i),r&&(o.globalAlpha=r,l((i+1)%n.n),o.globalAlpha=1)}_evict(){let t=0;for(let n of this.sheets.values())t+=n.bytes;if(t<Jm)return;let e=new Set([...this.on.values()].map(n=>n.sheet));for(let n of[...this.sheets.values()].sort((i,r)=>(i.used||0)-(r.used||0))){if(t<Jm*.7)break;e.has(n)||!n.used||!n.bytes||(t-=n.bytes,n.canvas.width=0,this.sheets.delete(n.id),this.jobs=this.jobs.filter(i=>i!==n))}}_tick(t){if(this.raf=0,this.dead)return;let e=Math.min(200,t-(this.last||t));this.last=t,e&&(this.ema+=(e-this.ema)*.02),e&&(this.sumDt+=e,this.cntDt++),this.ema>34&&!this.jobs.length?this.calm=!0:this.ema<22&&(this.calm=!1);let n=!1,i=t-(this.lookAt||0)>500;if(i){this.lookAt=t;for(let r of this.sheets.values())r.seen=!1}for(let[r,a]of this.on){if(!r.isConnected){this._unmount(a),this.on.delete(r);continue}if(!a.inf)continue;if((i||a.vis===void 0)&&(a.vis=r.offsetWidth>0),a.sheet&&a.vis&&(a.sheet.seen=!0),!a.vis){a.wait=!0;continue}if(a.wait=!1,a.liveView){this._liveFrame(a,t),n=!0;continue}if(!a.cv){this._ready(a)||(n=!0);continue}if(!a.anim)continue;n=!0;let o=a.sheet;o.done<o.n||this.calm&&a.emo==="idle"&&!r.closest(".turn")||(this._draw(a,bS(o.at,((t-a.t0)/o.ms+this._phase(a))%1)),o.used=t)}this._bake(),this.jobs.some(r=>r.seen)&&(n=!0),n?this.wake():[...this.on.values()].some(r=>r.wait)&&(clearTimeout(this.tm),this.tm=setTimeout(()=>this.wake(),400))}_phase(t){if(t.ph===void 0){let e=0;for(let n of t.inf.id)e=(e*31+n.charCodeAt(0))%997;t.ph=t.emo==="idle"?e/997:0}return t.ph}_bake(){let t=performance.now();if(!(!this.H||t<this.nextBake)){if(this.cntDt&&this.jobs.length){let e=this.sumDt/this.cntDt;this.gap=e>26?Math.min(2500,this.gap*1.6+40):this.gap*.75,this.gap<12&&(this.gap=0),this.sumDt=this.cntDt=0}for(;this.jobs.length;){let e=this.jobs.find(r=>r.seen&&!r.done)||this.jobs.find(r=>r.seen);if(!e)return;let n=this._char(e.inf);if(!n.ready){this.jobs.length>1&&this.jobs.push(this.jobs.splice(this.jobs.indexOf(e),1)[0]);return}if(e.bytes||(e.canvas.width=e.cols*e.fw,e.canvas.height=Math.ceil(e.n/e.cols)*e.fh,e.bytes=e.canvas.width*e.canvas.height*4,this._evict()),this._render(n,e.kind,e.emo,e.n===1?.12:(e.at||(e.at=n.times(e.emo,e.n)))[e.done],e.fw,e.fh),this._compose(e.g,e.done%e.cols*e.fw,Math.floor(e.done/e.cols)*e.fh,e),++e.done>=e.n&&this.jobs.splice(this.jobs.indexOf(e),1),performance.now()-t>6||this.gap){this.nextBake=performance.now()+this.gap;return}}}}_char(t){let e=this.chars.get(t.id);if(e)this.chars.delete(t.id);else{e=new Bc(t.c,this.A,this.H);let n=()=>{e.ready=!0,this.wake()};if(this.renderer.compileAsync(e.root,this.cam,this.scene).then(n,n),this.chars.size>7){let[i,r]=this.chars.entries().next().value;r.dispose(),this.chars.delete(i)}}return this.chars.set(t.id,e),e}_render(t,e,n,i,r,a,o=0){let l=this.renderer;(r>this.gw||a>this.gh)&&(this.gw=Math.max(this.gw,r),this.gh=Math.max(this.gh,a),l.setSize(this.gw,this.gh,!1));let c=hd(e,n),h=this.cam;t.chibi=c.chibi||1,t.pose(n,i),this.turn.clear(),this.turn.add(t.root),this.turn.rotation.y=o;let u=c.unit*c.ar,d=u*(1+c.t+c.b)/2,f=c.cy+u*(c.t-c.b)/2,m=c.unit*(c.r-c.l)/2,_=d/_S;h.aspect=r/a,h.position.set(m,f+_*.045,_),h.lookAt(m,f,0),h.updateProjectionMatrix();let p=this.scene.userData.key,g=c.unit<3;p&&this.near!==g&&(this.near=g,Object.assign(p.shadow.camera,g?{left:-2.1,right:2.1,top:2.2,bottom:-3}:{left:-4,right:4,top:4,bottom:-7}),p.shadow.camera.updateProjectionMatrix()),l.setScissorTest(!0),l.setViewport(0,0,r,a),l.setScissor(0,0,r,a),l.clear(),l.render(this.scene,h)}_compose(t,e,n,i){let{fw:r,fh:a,px:o}=i,l=this.renderer.domElement,c=this.gh-a;if(t.save(),t.beginPath(),t.rect(e,n,r,a),t.clip(),no[i.kind].disc){let h=e+r/2,u=n+a-o/2,d=o/2;if(!i.inf.noBg){let f=this.A.BG[i.inf.c.bg],m=t.createRadialGradient(h-d*.3,u-d*.45,d*.1,h,u,d);m.addColorStop(0,"#ffffff"),m.addColorStop(.35,f),m.addColorStop(.82,f),m.addColorStop(1,"rgba(40,20,20,.55)"),t.beginPath(),t.arc(h,u,d,0,7),t.fillStyle=f,t.fill(),t.fillStyle=m,t.fill()}i.inf.ring&&(t.beginPath(),t.arc(h,u,d*.945,0,7),t.lineWidth=d*.11,t.strokeStyle=i.inf.ring,t.stroke()),t.beginPath(),t.moveTo(e,n),t.lineTo(e+r,n),t.lineTo(e+r,u),t.lineTo(h+d,u),t.arc(h,u,d,0,Math.PI),t.lineTo(e,u),t.closePath(),t.clip()}t.drawImage(l,0,c,r,a,e,n,r,a),this._fade(t,e,n,r,a,no[i.kind].fade),t.restore()}_fade(t,e,n,i,r,a){if(!a)return;let o=r*a,l=t.createLinearGradient(0,n+r-o,0,n+r);l.addColorStop(0,"rgba(0,0,0,0)"),l.addColorStop(1,"rgba(0,0,0,1)"),t.globalCompositeOperation="destination-out",t.fillStyle=l,t.fillRect(e,n+r-o,i,o),t.globalCompositeOperation="source-over"}_liveFrame(t,e){if(t.el.offsetWidth===0||!this.H||t.lastT&&e-t.lastT<30)return;if(t.lastT=e,!t.cv){let o=no[t.kind],l=Math.round(t.el.offsetWidth*Math.min(2,window.devicePixelRatio||1)),c=t.cv=document.createElement("canvas");c.width=Math.round(l*(1+o.l+o.r)),c.height=Math.round(l*o.ar*(1+o.t+o.b)),this._place(c,t.kind),t.g=c.getContext("2d"),t.el.replaceChildren(c),this.spin=this.spin||{yaw:0,v:0},c.style.touchAction="pan-y",c.style.pointerEvents="auto",c.style.cursor="grab",c.onpointerdown=h=>{this.spin.x=h.clientX,c.setPointerCapture(h.pointerId)},c.onpointermove=h=>{if(this.spin.x==null)return;let u=h.clientX-this.spin.x;this.spin.x=h.clientX,this.spin.yaw+=u*.022,this.spin.v=u*.022},c.onpointerup=c.onpointercancel=()=>{this.spin.x=null}}let n=this.spin;if(n.x==null){n.yaw+=n.v,n.v*=.93;let o=Math.round(n.yaw/(Math.PI*2))*Math.PI*2;Math.abs(n.v)<.01&&(n.yaw+=(o-n.yaw)*.05)}let i=t.cv.width,r=t.cv.height,a=this._char(t.inf);a.ready&&(this._render(a,t.kind,"idle",e/cd.idle.ms%1,i,r,n.yaw),t.g.clearRect(0,0,i,r),t.g.drawImage(this.renderer.domElement,0,this.gh-r,i,r,0,0,i,r),this._fade(t.g,0,0,i,r,no[t.kind].fade))}_unmount(t){t.liveView&&t.cv&&(this.lastLive=t.cv)}debug(){return{todo:this.jobs.filter(t=>t.seen).map(t=>`${t.kind} ${t.emo} ${t.fw}x${t.fh} ${t.done}/${t.n}`),gap:Math.round(this.gap),on:this.on.size,shown:[...this.on.values()].filter(t=>t.cv).length,jobs:this.jobs.length,sheets:this.sheets.size,mb:Math.round([...this.sheets.values()].reduce((t,e)=>t+e.bytes,0)/1e5)/10,calm:this.calm}}};function wS(s,t={}){let e=new Ec(s,{tier:t.tier||0,onSlow:t.onSlow});e.useTicker(bn);let n=new Cc(e,bn);return n.onImpact=(i,r)=>{if(!window.FX||!window.FX.impact)return;let a=s.getBoundingClientRect();window.FX.impact({left:a.left+i.x-i.w/2,top:a.top+i.y-i.w*.7,width:i.w,height:i.w*1.4},r,{red:r>.7})},bn.globalTimeline.timeScale(t.slow?1/t.slow:1),document.fonts&&document.fonts.load&&Promise.all([document.fonts.load('800 40px "Playfair Display"'),document.fonts.load('40px "Playfair Display"')]).then(()=>e.redrawAtlas()).catch(()=>{}),{sync(i,r){let a=Nm(i);if(!a)return!1;let o=document.documentElement.classList.contains("big-mode");return o!==e.big&&(e.big=o,e.redrawAtlas()),n.sync(a,r||{}),!0},hover(i){n.hover(i)},fx(i,r){i==="win"?n.win(r):i==="chop"?n.chop():i==="lose"?n.lose(r):i==="fly"&&r&&n.flight(r.from,r.to,r.delay)},setSlow(i){bn.globalTimeline.timeScale(i?1/i:1)},clear(){n.clearAll(),e.ambient=!1,e.requestRender()},tier(){return os[e.tierIdx].name},degrade(){let i=e.degrade();return e.requestRender(),i},debug(){return n.debug()},destroy(){n.clearAll(),e.dispose()}}}function TS(s={}){return new Ic(bn,{dpr:s.lite?1.25:1.75,shadows:!s.lite,onLost:s.onLost})}function AS(s){return new zc(s)}window.Table3DEngine={create:wS,createDice:TS,createChars:AS,version:3};})();
/*! Bundled license information:

gsap/gsap-core.js:
  (*!
   * GSAP 3.15.1
   * https://gsap.com
   *
   * @license Copyright 2008-2026, GreenSock. All rights reserved.
   * Subject to the terms at https://gsap.com/standard-license
   * @author: Jack Doyle, jack@greensock.com
  *)

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
