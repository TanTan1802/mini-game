// Tự động tạo bằng scripts/build-3d.js từ src/table3d/ — đừng sửa tay. Gồm Three.js (MIT) và GSAP (giấy phép "Standard no-charge").
(()=>{function Ei(s){if(s===void 0)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return s}function Hd(s,t){s.prototype=Object.create(t.prototype),s.prototype.constructor=s,s.__proto__=t}var Ws={autoSleep:120,force3D:"auto",nullTargetWarn:1,units:{lineHeight:""}},Hr={duration:.5,overwrite:!1,delay:0},ph,tn,Ee,Un=1e8,ge=1/Un,oh=Math.PI*2,mm=oh/4,gm=0,Wd=Math.sqrt,_m=Math.cos,xm=Math.sin,on=function(t){return typeof t=="string"},Oe=function(t){return typeof t=="function"},Ci=function(t){return typeof t=="number"},Xd=function(t){return typeof t>"u"},hi=function(t){return typeof t=="object"},_n=function(t){return t!==!1},mh=function(){return typeof window<"u"},fa=function(t){return Oe(t)||on(t)},qd=typeof ArrayBuffer=="function"&&ArrayBuffer.isView||function(){},rn=Array.isArray,vm=/random\([^)]+\)/g,ym=/,\s*/g,Ud=/(?:-?\.?\d|\.)+/gi,Mm=/[-+=.]*\d+[.e\-+]*\d*[e\-+]*\d*/g,Yd=/[-+=.]*\d+[.e-]*\d*[a-z%]*/g,jc=/[-+=.]*\d+\.?\d*(?:e-|e\+)?\d*/gi,Sm=/[+-]=-?[.\d]+/,bm=/[^,'"\[\]\s]+/gi,wm=/^[+\-=e\s\d]*\d+[.\d]*([a-z]*|%)\s*$/i,Pe,li,ah,gh,Sn={},_a={},Zd,$d=function(t){return(_a=Xs(t,Sn))&&wn},Jd=function(t,e){return console.warn("Invalid property",t,"set to",e,"Missing plugin? gsap.registerPlugin()")},Wr=function(t,e){return!e&&console.warn(t)},Kd=function(t,e){return t&&(Sn[t]=e)&&_a&&(_a[t]=e)||Sn},Xr=function(){return 0},Tm={suppressEvents:!0,isStart:!0,kill:!1},pa={suppressEvents:!0,kill:!1},Am={suppressEvents:!0},_h={},Wi=[],lh={},Qd,Nn={},th={},Fd=30,ma=[],xh="",vh=function(t){var e=t[0],n,i;if(hi(e)||Oe(e)||(t=[t]),!(n=(e._gsap||{}).harness)){for(i=ma.length;i--&&!ma[i].targetTest(e););n=ma[i]}for(i=t.length;i--;)t[i]&&(t[i]._gsap||(t[i]._gsap=new tg(t[i],n)))||t.splice(i,1);return t},kr=function(t){return t._gsap||vh(Fn(t))[0]._gsap},Em=function(t,e,n){return(n=t[e])&&Oe(n)?t[e]():Xd(n)&&t.getAttribute&&t.getAttribute(e)||n},Ri=function(t,e){return(t=t.split(",")).forEach(e)||t},Cm=function(t){return Math.round(t*1e5)/1e5||0},Re=function(t){return Math.round(t*1e7)/1e7||0},jd=function(t,e){var n=e.charAt(0),i=parseFloat(e.substr(2));return t=parseFloat(t),n==="+"?t+i:n==="-"?t-i:n==="*"?t*i:t/i},Rm=function(t,e){for(var n=e.length,i=0;t.indexOf(e[i])<0&&++i<n;);return i<n},xa=function(){var t=Wi.length,e=Wi.slice(0),n,i;for(lh={},Wi.length=0,n=0;n<t;n++)i=e[n],i&&i._lazy&&(i.render(i._lazy[0],i._lazy[1],!0)._lazy=0)},yh=function(t){return!!(t._initted||t._startAt||t.add)},tf=function(t,e,n,i){Wi.length&&!tn&&xa(),t.render(e,n,i||!!(tn&&e<0&&yh(t))),Wi.length&&!tn&&xa()},ef=function(t){var e=parseFloat(t);return(e||e===0)&&(t+"").match(bm).length<2?e:on(t)?t.trim():t},nf=function(t){return t},bn=function(t,e){for(var n in e)n in t||(t[n]=e[n]);return t},Pm=function(t){return function(e,n){for(var i in n)i in e||i==="duration"&&t||i==="ease"||(e[i]=n[i])}},Xs=function(t,e){for(var n in e)t[n]=e[n];return t},Od=function s(t,e){for(var n in e)n!=="__proto__"&&n!=="constructor"&&n!=="prototype"&&(t[n]=hi(e[n])?s(t[n]||(t[n]={}),e[n]):e[n]);return t},va=function(t,e){var n={},i;for(i in t)i in e||(n[i]=t[i]);return n},zr=function(t){var e=t.parent||Pe,n=t.keyframes?Pm(rn(t.keyframes)):bn;if(_n(t.inherit))for(;e;)n(t,e.vars.defaults),e=e.parent||e._dp;return t},Im=function(t,e){for(var n=t.length,i=n===e.length;i&&n--&&t[n]===e[n];);return n<0},sf=function(t,e,n,i,r){n===void 0&&(n="_first"),i===void 0&&(i="_last");var o=t[i],a;if(r)for(a=e[r];o&&o[r]>a;)o=o._prev;return o?(e._next=o._next,o._next=e):(e._next=t[n],t[n]=e),e._next?e._next._prev=e:t[i]=e,e._prev=o,e.parent=e._dp=t,e},wa=function(t,e,n,i){n===void 0&&(n="_first"),i===void 0&&(i="_last");var r=e._prev,o=e._next;r?r._next=o:t[n]===e&&(t[n]=o),o?o._prev=r:t[i]===e&&(t[i]=r),e._next=e._prev=e.parent=null},Xi=function(t,e){t.parent&&(!e||t.parent.autoRemoveChildren)&&t.parent.remove&&t.parent.remove(t),t._act=0},ms=function(t,e){if(t&&(!e||e._end>t._dur||e._start<0))for(var n=t;n;)n._dirty=1,n=n.parent;return t},Lm=function(t){for(var e=t.parent;e&&e.parent;)e._dirty=1,e.totalDuration(),e=e.parent;return t},ch=function(t,e,n,i){return t._startAt&&(tn?t._startAt.revert(pa):t.vars.immediateRender&&!t.vars.autoRevert||t._startAt.render(e,!0,i))},Dm=function s(t){return!t||t._ts&&s(t.parent)},Bd=function(t){return t._repeat?qs(t._tTime,t=t.duration()+t._rDelay)*t:0},qs=function(t,e){var n=Math.floor(t=Re(t/e));return t&&n===t?n-1:n},ya=function(t,e){return(t-e._start)*e._ts+(e._ts>=0?0:e._dirty?e.totalDuration():e._tDur)},Ta=function(t){return t._end=Re(t._start+(t._tDur/Math.abs(t._ts||t._rts||ge)||0))},Aa=function(t,e){var n=t._dp;return n&&n.smoothChildTiming&&t._ts&&(t._start=Re(n._time-(t._ts>0?e/t._ts:((t._dirty?t.totalDuration():t._tDur)-e)/-t._ts)),Ta(t),n._dirty||ms(n,t)),t},rf=function(t,e){var n;if((e._time||!e._dur&&e._initted||e._start<t._time&&(e._dur||!e.add))&&(n=ya(t.rawTime(),e),(!e._dur||$r(0,e.totalDuration(),n)-e._tTime>ge)&&e.render(n,!0)),ms(t,e)._dp&&t._initted&&t._time>=t._dur&&t._ts){if(t._dur<t.duration())for(n=t;n._dp;)n.rawTime()>=0&&n.totalTime(n._tTime),n=n._dp;t._zTime=-ge}},ci=function(t,e,n,i){return e.parent&&Xi(e),e._start=Re((Ci(n)?n:!n&&Ma(e)&&(!t._last||t._last._start>=t._time)?t._last?t._last._start:t._time:n||t!==Pe?Dn(t,n,e):t._time)+e._delay),e._end=Re(e._start+(e.totalDuration()/Math.abs(e.timeScale())||0)),sf(t,e,"_first","_last",t._sort?"_start":0),Ma(e)||(t._recent=e),i||rf(t,e),t._ts<0&&Aa(t,t._tTime),t},of=function(t,e){return(Sn.ScrollTrigger||Jd("scrollTrigger",e))&&Sn.ScrollTrigger.create(e,t)},af=function(t,e,n,i,r){if(bh(t,e,r),!t._initted)return 1;if(!n&&t._pt&&!tn&&(t._dur&&t.vars.lazy!==!1||!t._dur&&t.vars.lazy)&&Qd!==Zn.frame)return Wi.push(t),t._lazy=[r,i],1},Nm=function s(t){var e=t.parent;return e&&e._ts&&e._initted&&!e._lock&&(e.rawTime()<0||s(e))},Ma=function(t){var e=t.data;return e==="isFromStart"||e==="isStart"},Um=function(t,e,n,i){var r=t.ratio,o=e<0||!e&&(!t._start&&Nm(t)&&!(!t._initted&&Ma(t))||(t._ts<0||t._dp._ts<0)&&!Ma(t))?0:1,a=t._rDelay,l=0,c,h,u;if(a&&t._repeat&&(l=$r(0,t._tDur,e),h=qs(l,a),t._yoyo&&h&1&&(o=1-o),h!==qs(t._tTime,a)&&(r=1-o,t.vars.repeatRefresh&&t._initted&&t.invalidate())),o!==r||tn||i||t._zTime===ge||!e&&t._zTime){if(!t._initted&&af(t,e,i,n,l))return;for(u=t._zTime,t._zTime=e||(n?ge:0),n||(n=e&&!u),t.ratio=o,t._from&&(o=1-o),t._time=0,t._tTime=l,c=t._pt;c;)c.r(o,c.d),c=c._next;e<0&&ch(t,e,n,!0),t._onUpdate&&!n&&Mn(t,"onUpdate"),l&&t._repeat&&!n&&t.parent&&Mn(t,"onRepeat"),(e>=t._tDur||e<0)&&t.ratio===o&&(o&&Xi(t,1),!n&&!tn&&(Mn(t,o?"onComplete":"onReverseComplete",!0),t._prom&&t._prom()))}else t._zTime||(t._zTime=e)},Fm=function(t,e,n){var i;if(n>e)for(i=t._first;i&&i._start<=n;){if(i.data==="isPause"&&i._start>e)return i;i=i._next}else for(i=t._last;i&&i._start>=n;){if(i.data==="isPause"&&i._start<e)return i;i=i._prev}},Ys=function(t,e,n,i){var r=t._repeat,o=Re(e)||0,a=t._tTime/t._tDur;return a&&!i&&(t._time*=o/t._dur),t._dur=o,t._tDur=r?r<0?1e10:Re(o*(r+1)+t._rDelay*r):o,a>0&&!i&&Aa(t,t._tTime=t._tDur*a),t.parent&&Ta(t),n||ms(t.parent,t),t},kd=function(t){return t instanceof gn?ms(t):Ys(t,t._dur)},Om={_start:0,endTime:Xr,totalDuration:Xr},Dn=function s(t,e,n){var i=t.labels,r=t._recent||Om,o=t.duration()>=Un?r.endTime(!1):t._dur,a,l,c;return on(e)&&(isNaN(e)||e in i)?(l=e.charAt(0),c=e.substr(-1)==="%",a=e.indexOf("="),l==="<"||l===">"?(a>=0&&(e=e.replace(/=/,"")),(l==="<"?r._start:r.endTime(r._repeat>=0))+(parseFloat(e.substr(1))||0)*(c?(a<0?r:n).totalDuration()/100:1)):a<0?(e in i||(i[e]=o),i[e]):(l=parseFloat(e.charAt(a-1)+e.substr(a+1)),c&&n&&(l=l/100*(rn(n)?n[0]:n).totalDuration()),a>1?s(t,e.substr(0,a-1),n)+l:o+l)):e==null?o:+e},Vr=function(t,e,n){var i=Ci(e[1]),r=(i?2:1)+(t<2?0:1),o=e[r],a,l;if(i&&(o.duration=e[1]),o.parent=n,t){for(a=o,l=n;l&&!("immediateRender"in a);)a=l.vars.defaults||{},l=_n(l.vars.inherit)&&l.parent;o.immediateRender=_n(a.immediateRender),t<2?o.runBackwards=1:o.startAt=e[r-1]}return new He(e[0],o,e[r+1])},Yi=function(t,e){return t||t===0?e(t):e},$r=function(t,e,n){return n<t?t:n>e?e:n},qi=function(t,e){return!on(t)||!(e=wm.exec(t))?"":e[1]},Bm=function(t,e,n){return Yi(n,function(i){return $r(t,e,i)})},hh=[].slice,lf=function(t,e){return t&&hi(t)&&"length"in t&&(!e&&!t.length||t.length-1 in t&&hi(t[0]))&&!t.nodeType&&t!==li},km=function(t,e,n){return n===void 0&&(n=[]),t.forEach(function(i){var r;return on(i)&&!e||lf(i,1)?(r=n).push.apply(r,Fn(i)):n.push(i)})||n},Fn=function(t,e,n){return Ee&&!e&&Ee.selector?Ee.selector(t):on(t)&&!n&&(ah||!Zs())?hh.call((e||gh).querySelectorAll(t),0):rn(t)?km(t,n):lf(t)?hh.call(t,0):t?[t]:[]},uh=function(t){return t=Fn(t)[0]||Wr("Invalid scope")||{},function(e){var n=t.current||t.nativeElement||t;return Fn(e,n.querySelectorAll?n:n===t?Wr("Invalid scope")||gh.createElement("div"):t)}},cf=function(t){return t.sort(function(){return .5-Math.random()})},hf=function(t){if(Oe(t))return t;var e=hi(t)?t:{each:t},n=gs(e.ease),i=e.from||0,r=parseFloat(e.base)||0,o={},a=i>0&&i<1,l=isNaN(i)||a,c=e.axis,h=i,u=i;return on(i)?h=u={center:.5,edges:.5,end:1}[i]||0:!a&&l&&(h=i[0],u=i[1]),function(d,f,p){var x=(p||e).length,m=o[x],g,v,b,y,M,S,_,w,C;if(!m){if(C=e.grid==="auto"?0:(e.grid||[1,Un])[1],!C){for(_=-Un;_<(_=p[C++].getBoundingClientRect().left)&&C<x;);C<x&&C--}for(m=o[x]=[],g=l?Math.min(C,x)*h-.5:i%C,v=C===Un?0:l?x*u/C-.5:i/C|0,_=0,w=Un,S=0;S<x;S++)b=S%C-g,y=v-(S/C|0),m[S]=M=c?Math.abs(c==="y"?y:b):Wd(b*b+y*y),M>_&&(_=M),M<w&&(w=M);i==="random"&&cf(m),m.max=_-w,m.min=w,m.v=x=(parseFloat(e.amount)||parseFloat(e.each)*(C>x?x-1:c?c==="y"?x/C:C:Math.max(C,x/C))||0)*(i==="edges"?-1:1),m.b=x<0?r-x:r,m.u=qi(e.amount||e.each)||0,n=n&&x<0?jm(n):n}return x=(m[d]-m.min)/m.max||0,Re(m.b+(n?n(x):x)*m.v)+m.u}},dh=function(t){var e=Math.pow(10,((t+"").split(".")[1]||"").length);return function(n){var i=Re(Math.round(parseFloat(n)/t)*t*e);return(i-i%1)/e+(Ci(n)?0:qi(n))}},uf=function(t,e){var n=rn(t),i,r;return!n&&hi(t)&&(i=n=t.radius||Un,t.values?(t=Fn(t.values),(r=!Ci(t[0]))&&(i*=i)):t=dh(t.increment)),Yi(e,n?Oe(t)?function(o){return r=t(o),Math.abs(r-o)<=i?r:o}:function(o){for(var a=parseFloat(r?o.x:o),l=parseFloat(r?o.y:0),c=Un,h=0,u=t.length,d,f;u--;)r?(d=t[u].x-a,f=t[u].y-l,d=d*d+f*f):d=Math.abs(t[u]-a),d<c&&(c=d,h=u);return h=!i||c<=i?t[h]:o,r||h===o||Ci(o)?h:h+qi(o)}:dh(t))},df=function(t,e,n,i){return Yi(rn(t)?!e:n===!0?!!(n=0):!i,function(){return rn(t)?t[~~(Math.random()*t.length)]:(n=n||1e-5)&&(i=n<1?Math.pow(10,(n+"").length-2):1)&&Math.floor(Math.round((t-n/2+Math.random()*(e-t+n*.99))/n)*n*i)/i})},zm=function(){for(var t=arguments.length,e=new Array(t),n=0;n<t;n++)e[n]=arguments[n];return function(i){return e.reduce(function(r,o){return o(r)},i)}},Vm=function(t,e){return function(n){return t(parseFloat(n))+(e||qi(n))}},Gm=function(t,e,n){return pf(t,e,0,1,n)},ff=function(t,e,n){return Yi(n,function(i){return t[~~e(i)]})},Hm=function s(t,e,n){var i=e-t;return rn(t)?ff(t,s(0,t.length),e):Yi(n,function(r){return(i+(r-t)%i)%i+t})},Wm=function s(t,e,n){var i=e-t,r=i*2;return rn(t)?ff(t,s(0,t.length-1),e):Yi(n,function(o){return o=(r+(o-t)%r)%r||0,t+(o>i?r-o:o)})},Mh=function(t){return t.replace(vm,function(e){var n=e.indexOf("[")+1,i=e.substring(n||7,n?e.indexOf("]"):e.length-1).split(ym);return df(n?i:+i[0],n?0:+i[1],+i[2]||1e-5)})},pf=function(t,e,n,i,r){var o=e-t,a=i-n;return Yi(r,function(l){return n+((l-t)/o*a||0)})},Xm=function s(t,e,n,i){var r=isNaN(t+e)?0:function(f){return(1-f)*t+f*e};if(!r){var o=on(t),a={},l,c,h,u,d;if(n===!0&&(i=1)&&(n=null),o)t={p:t},e={p:e};else if(rn(t)&&!rn(e)){for(h=[],u=t.length,d=u-2,c=1;c<u;c++)h.push(s(t[c-1],t[c]));u--,r=function(p){p*=u;var x=Math.min(d,~~p);return h[x](p-x)},n=e}else i||(t=Xs(rn(t)?[]:{},t));if(!h){for(l in e)Sh.call(a,t,l,"get",e[l]);r=function(p){return Th(p,a)||(o?t.p:t)}}}return Yi(n,r)},zd=function(t,e,n){var i=t.labels,r=Un,o,a,l;for(o in i)a=i[o]-e,a<0==!!n&&a&&r>(a=Math.abs(a))&&(l=o,r=a);return l},Mn=function(t,e,n){var i=t.vars,r=i[e],o=Ee,a=t._ctx,l,c,h;if(r)return l=i[e+"Params"],c=i.callbackScope||t,n&&Wi.length&&xa(),a&&(Ee=a),h=l?r.apply(c,l):r.call(c),Ee=o,h},Or=function(t){return Xi(t),t.scrollTrigger&&t.scrollTrigger.kill(!!tn),t.progress()<1&&Mn(t,"onInterrupt"),t},Gs,mf=[],gf=function(t){if(t)if(t=!t.name&&t.default||t,mh()||t.headless){var e=t.name,n=Oe(t),i=e&&!n&&t.init?function(){this._props=[]}:t,r={init:Xr,render:Th,add:Sh,kill:dg,modifier:ug,rawVars:0},o={targetTest:0,get:0,getSetter:Sf,aliases:{},register:0};if(Zs(),t!==i){if(Nn[e])return;bn(i,bn(va(t,r),o)),Xs(i.prototype,Xs(r,va(t,o))),Nn[i.prop=e]=i,t.targetTest&&(ma.push(i),_h[e]=1),e=(e==="css"?"CSS":e.charAt(0).toUpperCase()+e.substr(1))+"Plugin"}Kd(e,i),t.register&&t.register(wn,i,$s)}else mf.push(t)},ye=255,Br={aqua:[0,ye,ye],lime:[0,ye,0],silver:[192,192,192],black:[0,0,0],maroon:[128,0,0],teal:[0,128,128],blue:[0,0,ye],navy:[0,0,128],white:[ye,ye,ye],olive:[128,128,0],yellow:[ye,ye,0],orange:[ye,165,0],gray:[128,128,128],purple:[128,0,128],green:[0,128,0],red:[ye,0,0],pink:[ye,192,203],cyan:[0,ye,ye],transparent:[ye,ye,ye,0]},eh=function(t,e,n){return t+=t<0?1:t>1?-1:0,(t*6<1?e+(n-e)*t*6:t<.5?n:t*3<2?e+(n-e)*(2/3-t)*6:e)*ye+.5|0},_f=function(t,e,n){var i=t?Ci(t)?[t>>16,t>>8&ye,t&ye]:0:Br.black,r,o,a,l,c,h,u,d,f,p;if(!i){if(t.substr(-1)===","&&(t=t.substr(0,t.length-1)),Br[t])i=Br[t];else if(t.charAt(0)==="#"){if(t.length<6&&(r=t.charAt(1),o=t.charAt(2),a=t.charAt(3),t="#"+r+r+o+o+a+a+(t.length===5?t.charAt(4)+t.charAt(4):"")),t.length===9)return i=parseInt(t.substr(1,6),16),[i>>16,i>>8&ye,i&ye,parseInt(t.substr(7),16)/255];t=parseInt(t.substr(1),16),i=[t>>16,t>>8&ye,t&ye]}else if(t.substr(0,3)==="hsl"){if(i=p=t.match(Ud),!e)l=+i[0]%360/360,c=+i[1]/100,h=+i[2]/100,o=h<=.5?h*(c+1):h+c-h*c,r=h*2-o,i.length>3&&(i[3]*=1),i[0]=eh(l+1/3,r,o),i[1]=eh(l,r,o),i[2]=eh(l-1/3,r,o);else if(~t.indexOf("="))return i=t.match(Mm),n&&i.length<4&&(i[3]=1),i}else i=t.match(Ud)||Br.transparent;i=i.map(Number)}return e&&!p&&(r=i[0]/ye,o=i[1]/ye,a=i[2]/ye,u=Math.max(r,o,a),d=Math.min(r,o,a),h=(u+d)/2,u===d?l=c=0:(f=u-d,c=h>.5?f/(2-u-d):f/(u+d),l=u===r?(o-a)/f+(o<a?6:0):u===o?(a-r)/f+2:(r-o)/f+4,l*=60),i[0]=~~(l+.5),i[1]=~~(c*100+.5),i[2]=~~(h*100+.5)),n&&i.length<4&&(i[3]=1),i},xf=function(t){var e=[],n=[],i=-1;return t.split(Hs).forEach(function(r){var o=r.match(Yd)||[];e.push.apply(e,o),n.push(i+=o.length+1)}),e.c=n,e},Vd=function(t,e,n){var i="",r=(t+i).match(Hs),o=e?"hsla(":"rgba(",a=0,l,c,h,u;if(!r)return t;if(r=r.map(function(d){return(d=_f(d,e,1))&&o+(e?d[0]+","+d[1]+"%,"+d[2]+"%,"+d[3]:d.join(","))+")"}),n&&(h=xf(t),l=n.c,l.join(i)!==h.c.join(i)))for(c=t.replace(Hs,"1").split(Yd),u=c.length-1;a<u;a++)i+=c[a]+(~l.indexOf(a)?r.shift()||o+"0,0,0,0)":(h.length?h:r.length?r:n).shift());if(!c)for(c=t.split(Hs),u=c.length-1;a<u;a++)i+=c[a]+r[a];return i+c[u]},Hs=(function(){var s="(?:\\b(?:(?:rgb|rgba|hsl|hsla)\\(.+?\\))|\\B#(?:[0-9a-f]{3,4}){1,2}\\b",t;for(t in Br)s+="|"+t+"\\b";return new RegExp(s+")","gi")})(),qm=/hsl[a]?\(/,Ym=function(t){var e=t.join(" "),n;if(Hs.lastIndex=0,Hs.test(e))return n=qm.test(e),t[1]=Vd(t[1],n),t[0]=Vd(t[0],n,xf(t[1])),!0},qr,Zn=(function(){var s=Date.now,t=500,e=33,n=s(),i=n,r=1e3/240,o=r,a=[],l,c,h,u,d,f,p=function x(m){var g=s()-i,v=m===!0,b,y,M,S;if((g>t||g<0)&&(n+=g-e),i+=g,M=i-n,b=M-o,(b>0||v)&&(S=++u.frame,d=M-u.time*1e3,u.time=M=M/1e3,o+=b+(b>=r?0:r-b),y=1),v||(l=c(x)),y)for(f=0;f<a.length;f++)a[f](M,d,S,m)};return u={time:0,frame:0,tick:function(){p(!0)},deltaRatio:function(m){return d/(1e3/(m||60))},wake:function(){Zd&&(!ah&&mh()&&(li=ah=window,gh=li.document||{},Sn.gsap=wn,(li.gsapVersions||(li.gsapVersions=[])).push(wn.version),$d(_a||li.GreenSockGlobals||!li.gsap&&li||{}),mf.forEach(gf)),h=typeof requestAnimationFrame<"u"&&requestAnimationFrame,l&&u.sleep(),c=h||function(m){return setTimeout(m,o-u.time*1e3+1|0)},qr=1,p(2))},sleep:function(){(h?cancelAnimationFrame:clearTimeout)(l),qr=0,c=Xr},lagSmoothing:function(m,g){t=m||1/0,e=Math.min(g||33,t)},fps:function(m){r=1e3/(m||240),o=u.time*1e3+r},add:function(m,g,v){var b=g?function(y,M,S,_){m(y,M,S,_),u.remove(b)}:m;return u.remove(m),a[v?"unshift":"push"](b),Zs(),b},remove:function(m,g){~(g=a.indexOf(m))&&a.splice(g,1)&&f>=g&&f--},_listeners:a},u})(),Zs=function(){return!qr&&Zn.wake()},oe={},Zm=/^[\d.\-M][\d.\-,\s]/,$m=/["']/g,Jm=function(t){for(var e={},n=t.substr(1,t.length-3).split(":"),i=n[0],r=1,o=n.length,a,l,c;r<o;r++)l=n[r],a=r!==o-1?l.lastIndexOf(","):l.length,c=l.substr(0,a),e[i]=isNaN(c)?c.replace($m,"").trim():+c,i=l.substr(a+1).trim();return e},Km=function(t){var e=t.indexOf("(")+1,n=t.indexOf(")"),i=t.indexOf("(",e);return t.substring(e,~i&&i<n?t.indexOf(")",n+1):n)},Qm=function(t){var e=(t+"").split("("),n=oe[e[0]];return n&&e.length>1&&n.config?n.config.apply(null,~t.indexOf("{")?[Jm(e[1])]:Km(t).split(",").map(ef)):oe._CE&&Zm.test(t)?oe._CE("",t):n},jm=function(t){return function(e){return 1-t(1-e)}},gs=function(t,e){return t&&(Oe(t)?t:oe[t]||Qm(t))||e},xs=function(t,e,n,i){n===void 0&&(n=function(l){return 1-e(1-l)}),i===void 0&&(i=function(l){return l<.5?e(l*2)/2:1-e((1-l)*2)/2});var r={easeIn:e,easeOut:n,easeInOut:i},o;return Ri(t,function(a){oe[a]=Sn[a]=r,oe[o=a.toLowerCase()]=n;for(var l in r)oe[o+(l==="easeIn"?".in":l==="easeOut"?".out":".inOut")]=oe[a+"."+l]=r[l]}),r},vf=function(t){return function(e){return e<.5?(1-t(1-e*2))/2:.5+t((e-.5)*2)/2}},nh=function s(t,e,n){var i=e>=1?e:1,r=(n||(t?.3:.45))/(e<1?e:1),o=r/oh*(Math.asin(1/i)||0),a=function(h){return h===1?1:i*Math.pow(2,-10*h)*xm((h-o)*r)+1},l=t==="out"?a:t==="in"?function(c){return 1-a(1-c)}:vf(a);return r=oh/r,l.config=function(c,h){return s(t,c,h)},l},ih=function s(t,e){e===void 0&&(e=1.70158);var n=function(o){return o?--o*o*((e+1)*o+e)+1:0},i=t==="out"?n:t==="in"?function(r){return 1-n(1-r)}:vf(n);return i.config=function(r){return s(t,r)},i};Ri("Linear,Quad,Cubic,Quart,Quint,Strong",function(s,t){var e=t<5?t+1:t;xs(s+",Power"+(e-1),t?function(n){return Math.pow(n,e)}:function(n){return n},function(n){return 1-Math.pow(1-n,e)},function(n){return n<.5?Math.pow(n*2,e)/2:1-Math.pow((1-n)*2,e)/2})});oe.Linear.easeNone=oe.none=oe.Linear.easeIn;xs("Elastic",nh("in"),nh("out"),nh());(function(s,t){var e=1/t,n=2*e,i=2.5*e,r=function(a){return a<e?s*a*a:a<n?s*Math.pow(a-1.5/t,2)+.75:a<i?s*(a-=2.25/t)*a+.9375:s*Math.pow(a-2.625/t,2)+.984375};xs("Bounce",function(o){return 1-r(1-o)},r)})(7.5625,2.75);xs("Expo",function(s){return Math.pow(2,10*(s-1))*s+s*s*s*s*s*s*(1-s)});xs("Circ",function(s){return-(Wd(1-s*s)-1)});xs("Sine",function(s){return s===1?1:-_m(s*mm)+1});xs("Back",ih("in"),ih("out"),ih());oe.SteppedEase=oe.steps=Sn.SteppedEase={config:function(t,e){t===void 0&&(t=1);var n=1/t,i=t+(e?0:1),r=e?1:0,o=1-ge;return function(a){return((i*$r(0,o,a)|0)+r)*n}}};Hr.ease=oe["quad.out"];Ri("onComplete,onUpdate,onStart,onRepeat,onReverseComplete,onInterrupt",function(s){return xh+=s+","+s+"Params,"});var tg=function(t,e){this.id=gm++,t._gsap=this,this.target=t,this.harness=e,this.get=e?e.get:Em,this.set=e?e.getSetter:Sf},Yr=(function(){function s(e){this.vars=e,this._delay=+e.delay||0,(this._repeat=e.repeat===1/0?-2:e.repeat||0)&&(this._rDelay=e.repeatDelay||0,this._yoyo=!!e.yoyo||!!e.yoyoEase),this._ts=1,Ys(this,+e.duration,1,1),this.data=e.data,Ee&&(this._ctx=Ee,Ee.data.push(this)),qr||Zn.wake()}var t=s.prototype;return t.delay=function(n){return n||n===0?(this.parent&&this.parent.smoothChildTiming&&this.startTime(this._start+n-this._delay),this._delay=n,this):this._delay},t.duration=function(n){return arguments.length?this.totalDuration(this._repeat>0?n+(n+this._rDelay)*this._repeat:n):this.totalDuration()&&this._dur},t.totalDuration=function(n){return arguments.length?(this._dirty=0,Ys(this,this._repeat<0?n:(n-this._repeat*this._rDelay)/(this._repeat+1))):this._tDur},t.totalTime=function(n,i){if(Zs(),!arguments.length)return this._tTime;var r=this._dp;if(r&&r.smoothChildTiming&&this._ts){for(Aa(this,n),!r._dp||r.parent||rf(r,this);r&&r.parent;)r.parent._time!==r._start+(r._ts>=0?r._tTime/r._ts:(r.totalDuration()-r._tTime)/-r._ts)&&r.totalTime(r._tTime,!0),r=r.parent;!this.parent&&this._dp.autoRemoveChildren&&(this._ts>0&&n<this._tDur||this._ts<0&&n>0||!this._tDur&&!n)&&ci(this._dp,this,this._start-this._delay)}return(this._tTime!==n||!this._dur&&!i||this._initted&&Math.abs(this._zTime)===ge||!this._initted&&this._dur&&n||!n&&!this._initted&&(this.add||this._ptLookup))&&(this._ts||(this._pTime=n),tf(this,n,i)),this},t.time=function(n,i){return arguments.length?this.totalTime(Math.min(this.totalDuration(),n+Bd(this))%(this._dur+this._rDelay)||(n?this._dur:0),i):this._time},t.totalProgress=function(n,i){return arguments.length?this.totalTime(this.totalDuration()*n,i):this.totalDuration()?Math.min(1,this._tTime/this._tDur):this.rawTime()>=0&&this._initted?1:0},t.progress=function(n,i){return arguments.length?this.totalTime(this.duration()*(this._yoyo&&!(this.iteration()&1)?1-n:n)+Bd(this),i):this.duration()?Math.min(1,this._time/this._dur):this.rawTime()>0?1:0},t.iteration=function(n,i){var r=this.duration()+this._rDelay;return arguments.length?this.totalTime(this._time+(n-1)*r,i):this._repeat?qs(this._tTime,r)+1:1},t.timeScale=function(n,i){if(!arguments.length)return this._rts===-ge?0:this._rts;if(this._rts===n)return this;var r=this.parent&&this._ts?ya(this.parent._time,this):this._tTime,o=this._rts<0;this._rts=+n||0,this._ts=this._ps||n===-ge?0:this._rts;var a=this.totalDuration();return(o!==this._rts<0||r>0&&r<a)&&this.totalTime($r(-Math.abs(this._delay),a,r),i!==!1),Ta(this),Lm(this)},t.paused=function(n){if(!arguments.length)return this._ps;if(this._ps!==n)if(this._ps=n,n)this._pTime=this._tTime||Math.max(-this._delay,this.rawTime()),this._ts=this._act=0;else{Zs(),this._ts=this._rts;var i=this.parent&&!this.parent.smoothChildTiming?this.rawTime():this._tTime||this._pTime,r=this.progress()===1&&Math.abs(this._zTime)!==ge,o;if(r)for(this._tTime-=ge,o=this._first;o;){if(!o._dur&&o._zTime<0&&o._ts&&o._start<=i+ge){r=!1;break}o=o._next}this.totalTime(i,r)}return this},t.startTime=function(n){if(arguments.length){this._start=Re(n);var i=this.parent||this._dp;return i&&(i._sort||!this.parent)&&ci(i,this,this._start-this._delay),this}return this._start},t.endTime=function(n){return this._start+(_n(n)?this.totalDuration():this.duration())/Math.abs(this._ts||1)},t.rawTime=function(n){var i=this.parent||this._dp;return i?n&&(!this._ts||this._repeat&&this._time&&this.totalProgress()<1)?this._tTime%(this._dur+this._rDelay):this._ts?ya(i.rawTime(n),this):this._tTime:this._tTime},t.revert=function(n){n===void 0&&(n=Am);var i=tn;return tn=n,yh(this)&&(this.timeline&&this.timeline.revert(n),this.totalTime(-.01,n.suppressEvents)),this.data!=="nested"&&n.kill!==!1&&this.kill(),tn=i,this},t.globalTime=function(n){for(var i=this,r=arguments.length?n:i.rawTime();i;)r=i._start+r/(Math.abs(i._ts)||1),i=i._dp;return!this.parent&&this._sat?this._sat.globalTime(n):r},t.repeat=function(n){return arguments.length?(this._repeat=n===1/0?-2:n,kd(this)):this._repeat===-2?1/0:this._repeat},t.repeatDelay=function(n){if(arguments.length){var i=this._time;return this._rDelay=n,kd(this),i?this.time(i):this}return this._rDelay},t.yoyo=function(n){return arguments.length?(this._yoyo=n,this):this._yoyo},t.seek=function(n,i){return this.totalTime(Dn(this,n),_n(i))},t.restart=function(n,i){return this.play().totalTime(n?-this._delay:0,_n(i)),this._dur||(this._zTime=-ge),this},t.play=function(n,i){return n!=null&&this.seek(n,i),this.reversed(!1).paused(!1)},t.reverse=function(n,i){return n!=null&&this.seek(n||this.totalDuration(),i),this.reversed(!0).paused(!1)},t.pause=function(n,i){return n!=null&&this.seek(n,i),this.paused(!0)},t.resume=function(){return this.paused(!1)},t.reversed=function(n){return arguments.length?(!!n!==this.reversed()&&this.timeScale(-this._rts||(n?-ge:0)),this):this._rts<0},t.invalidate=function(){return this._initted=this._act=0,this._zTime=-ge,this},t.isActive=function(){var n=this.parent||this._dp,i=this._start,r;return!!(!n||this._ts&&this._initted&&n.isActive()&&(r=n.rawTime(!0))>=i&&r<this.endTime(!0)-ge)},t.eventCallback=function(n,i,r){var o=this.vars;return arguments.length>1?(i?(o[n]=i,r&&(o[n+"Params"]=r),n==="onUpdate"&&(this._onUpdate=i)):delete o[n],this):o[n]},t.then=function(n){var i=this,r=i._prom;return new Promise(function(o){var a=Oe(n)?n:nf,l=function(){var h=i.then;i.then=null,r&&r(),Oe(a)&&(a=a(i))&&(a.then||a===i)&&(i.then=h),o(a),i.then=h};i._initted&&i.totalProgress()===1&&i._ts>=0||!i._tTime&&i._ts<0?l():i._prom=l})},t.kill=function(){Or(this)},s})();bn(Yr.prototype,{_time:0,_start:0,_end:0,_tTime:0,_tDur:0,_dirty:0,_repeat:0,_yoyo:!1,parent:null,_initted:!1,_rDelay:0,_ts:1,_dp:0,ratio:0,_zTime:-ge,_prom:0,_ps:!1,_rts:1});var gn=(function(s){Hd(t,s);function t(n,i){var r;return n===void 0&&(n={}),r=s.call(this,n)||this,r.labels={},r.smoothChildTiming=!!n.smoothChildTiming,r.autoRemoveChildren=!!n.autoRemoveChildren,r._sort=_n(n.sortChildren),Pe&&ci(n.parent||Pe,Ei(r),i),n.reversed&&r.reverse(),n.paused&&r.paused(!0),n.scrollTrigger&&of(Ei(r),n.scrollTrigger),r}var e=t.prototype;return e.to=function(i,r,o){return Vr(0,arguments,this),this},e.from=function(i,r,o){return Vr(1,arguments,this),this},e.fromTo=function(i,r,o,a){return Vr(2,arguments,this),this},e.set=function(i,r,o){return r.duration=0,r.parent=this,zr(r).repeatDelay||(r.repeat=0),r.immediateRender=!!r.immediateRender,new He(i,r,Dn(this,o),1),this},e.call=function(i,r,o){return ci(this,He.delayedCall(0,i,r),o)},e.staggerTo=function(i,r,o,a,l,c,h){return o.duration=r,o.stagger=o.stagger||a,o.onComplete=c,o.onCompleteParams=h,o.parent=this,new He(i,o,Dn(this,l)),this},e.staggerFrom=function(i,r,o,a,l,c,h){return o.runBackwards=1,zr(o).immediateRender=_n(o.immediateRender),this.staggerTo(i,r,o,a,l,c,h)},e.staggerFromTo=function(i,r,o,a,l,c,h,u){return a.startAt=o,zr(a).immediateRender=_n(a.immediateRender),this.staggerTo(i,r,a,l,c,h,u)},e.render=function(i,r,o){var a=this._time,l=this._dirty?this.totalDuration():this._tDur,c=this._dur,h=i<=0?0:Re(i),u=this._zTime<0!=i<0&&(this._initted||!c),d,f,p,x,m,g,v,b,y,M,S,_;if(this!==Pe&&h>l&&i>=0&&(h=l),h!==this._tTime||o||u){if(a!==this._time&&c&&(h+=this._time-a,i+=this._time-a),d=h,y=this._start,b=this._ts,g=!b,u&&(c||(a=this._zTime),(i||!r)&&(this._zTime=i)),this._repeat){if(S=this._yoyo,m=c+this._rDelay,this._repeat<-1&&i<0)return this.totalTime(m*100+i,r,o);if(d=Re(h%m),h===l?(x=this._repeat,d=c):(M=Re(h/m),x=~~M,x&&x===M&&(d=c,x--),d>c&&(d=c)),M=qs(this._tTime,m),!a&&this._tTime&&M!==x&&this._tTime-M*m-this._dur<=0&&(M=x),S&&x&1&&(d=c-d,_=1),x!==M&&!this._lock){var w=S&&M&1,C=w===(S&&x&1);if(x<M&&(w=!w),a=w?0:h%c?c:h,this._lock=1,this.render(a||(_?0:Re(x*m)),r,!c)._lock=0,this._tTime=h,!r&&this.parent&&Mn(this,"onRepeat"),this.vars.repeatRefresh&&!_&&(this.invalidate()._lock=1,M=x),a&&a!==this._time||g!==!this._ts||this.vars.onRepeat&&!this.parent&&!this._act)return this;if(c=this._dur,l=this._tDur,C&&(this._lock=2,a=w?c:-1e-4,this.render(a,!0),this.vars.repeatRefresh&&!_&&this.invalidate()),this._lock=0,!this._ts&&!g)return this}}if(this._hasPause&&!this._forcing&&this._lock<2&&(v=Fm(this,Re(a),Re(d)),v&&(h-=d-(d=v._start))),this._tTime=h,this._time=d,this._act=!!b,this._initted||(this._onUpdate=this.vars.onUpdate,this._initted=1,this._zTime=i,a=0),!a&&h&&c&&!r&&!M&&(Mn(this,"onStart"),this._tTime!==h))return this;if(d>=a&&i>=0)for(f=this._first;f;){if(p=f._next,(f._act||d>=f._start)&&f._ts&&v!==f){if(f.parent!==this)return this.render(i,r,o);if(f.render(f._ts>0?(d-f._start)*f._ts:(f._dirty?f.totalDuration():f._tDur)+(d-f._start)*f._ts,r,o),d!==this._time||!this._ts&&!g){v=0,p&&(h+=this._zTime=-ge);break}}f=p}else{f=this._last;for(var A=i<0?i:d;f;){if(p=f._prev,(f._act||A<=f._end)&&f._ts&&v!==f){if(f.parent!==this)return this.render(i,r,o);if(f.render(f._ts>0?(A-f._start)*f._ts:(f._dirty?f.totalDuration():f._tDur)+(A-f._start)*f._ts,r,o||tn&&yh(f)),d!==this._time||!this._ts&&!g){v=0,p&&(h+=this._zTime=A?-ge:ge);break}}f=p}}if(v&&!r&&(this.pause(),v.render(d>=a?0:-ge)._zTime=d>=a?1:-1,this._ts))return this._start=y,Ta(this),this.render(i,r,o);this._onUpdate&&!r&&Mn(this,"onUpdate",!0),(h===l&&this._tTime>=this.totalDuration()||!h&&a)&&(y===this._start||Math.abs(b)!==Math.abs(this._ts))&&(this._lock||((i||!c)&&(h===l&&this._ts>0||!h&&this._ts<0)&&Xi(this,1),!r&&!(i<0&&!a)&&(h||a||!l)&&(Mn(this,h===l&&i>=0?"onComplete":"onReverseComplete",!0),this._prom&&!(h<l&&this.timeScale()>0)&&this._prom())))}return this},e.add=function(i,r){var o=this;if(Ci(r)||(r=Dn(this,r,i)),!(i instanceof Yr)){if(rn(i))return i.forEach(function(a){return o.add(a,r)}),this;if(on(i))return this.addLabel(i,r);if(Oe(i))i=He.delayedCall(0,i);else return this}return this!==i?ci(this,i,r):this},e.getChildren=function(i,r,o,a){i===void 0&&(i=!0),r===void 0&&(r=!0),o===void 0&&(o=!0),a===void 0&&(a=-Un);for(var l=[],c=this._first;c;)c._start>=a&&(c instanceof He?r&&l.push(c):(o&&l.push(c),i&&l.push.apply(l,c.getChildren(!0,r,o)))),c=c._next;return l},e.getById=function(i){for(var r=this.getChildren(1,1,1),o=r.length;o--;)if(r[o].vars.id===i)return r[o]},e.remove=function(i){return on(i)?this.removeLabel(i):Oe(i)?this.killTweensOf(i):(i.parent===this&&wa(this,i),i===this._recent&&(this._recent=this._last),ms(this))},e.totalTime=function(i,r){return arguments.length?(this._forcing=1,!this._dp&&this._ts&&(this._start=Re(Zn.time-(this._ts>0?i/this._ts:(this.totalDuration()-i)/-this._ts))),s.prototype.totalTime.call(this,i,r),this._forcing=0,this):this._tTime},e.addLabel=function(i,r){return this.labels[i]=Dn(this,r),this},e.removeLabel=function(i){return delete this.labels[i],this},e.addPause=function(i,r,o){var a=He.delayedCall(0,r||Xr,o);return a.data="isPause",this._hasPause=1,ci(this,a,Dn(this,i))},e.removePause=function(i){var r=this._first;for(i=Dn(this,i);r;)r._start===i&&r.data==="isPause"&&Xi(r),r=r._next},e.killTweensOf=function(i,r,o){for(var a=this.getTweensOf(i,o),l=a.length;l--;)Hi!==a[l]&&a[l].kill(i,r);return this},e.getTweensOf=function(i,r){for(var o=[],a=Fn(i),l=this._first,c=Ci(r),h;l;)l instanceof He?Rm(l._targets,a)&&(c?(!Hi||l._initted&&l._ts)&&l.globalTime(0)<=r&&l.globalTime(l.totalDuration())>r:!r||l.isActive())&&o.push(l):(h=l.getTweensOf(a,r)).length&&o.push.apply(o,h),l=l._next;return o},e.tweenTo=function(i,r){r=r||{};var o=this,a=Dn(o,i),l=r,c=l.startAt,h=l.onStart,u=l.onStartParams,d=l.immediateRender,f,p=He.to(o,bn({ease:r.ease||"none",lazy:!1,immediateRender:!1,time:a,overwrite:"auto",duration:r.duration||Math.abs((a-(c&&"time"in c?c.time:o._time))/o.timeScale())||ge,onStart:function(){if(o.pause(),!f){var m=r.duration||Math.abs((a-(c&&"time"in c?c.time:o._time))/o.timeScale());p._dur!==m&&Ys(p,m,0,1).render(p._time,!0,!0),f=1}h&&h.apply(p,u||[])}},r));return d?p.render(0):p},e.tweenFromTo=function(i,r,o){return this.tweenTo(r,bn({startAt:{time:Dn(this,i)}},o))},e.recent=function(){return this._recent},e.nextLabel=function(i){return i===void 0&&(i=this._time),zd(this,Dn(this,i))},e.previousLabel=function(i){return i===void 0&&(i=this._time),zd(this,Dn(this,i),1)},e.currentLabel=function(i){return arguments.length?this.seek(i,!0):this.previousLabel(this._time+ge)},e.shiftChildren=function(i,r,o){o===void 0&&(o=0);var a=this._first,l=this.labels,c;for(i=Re(i);a;)a._start>=o&&(a._start+=i,a._end+=i),a=a._next;if(r)for(c in l)l[c]>=o&&(l[c]+=i);return ms(this)},e.invalidate=function(i){var r=this._first;for(this._lock=0;r;)r.invalidate(i),r=r._next;return s.prototype.invalidate.call(this,i)},e.clear=function(i){i===void 0&&(i=!0);for(var r=this._first,o;r;)o=r._next,this.remove(r),r=o;return this._dp&&(this._time=this._tTime=this._pTime=0),i&&(this.labels={}),ms(this)},e.totalDuration=function(i){var r=0,o=this,a=o._last,l=Un,c,h,u;if(arguments.length)return o.timeScale((o._repeat<0?o.duration():o.totalDuration())/(o.reversed()?-i:i));if(o._dirty){for(u=o.parent;a;)c=a._prev,a._dirty&&a.totalDuration(),h=a._start,h>l&&o._sort&&a._ts&&!o._lock?(o._lock=1,ci(o,a,h-a._delay,1)._lock=0):l=h,h<0&&a._ts&&(r-=h,(!u&&!o._dp||u&&u.smoothChildTiming)&&(o._start+=Re(h/o._ts),o._time-=h,o._tTime-=h),o.shiftChildren(-h,!1,-1/0),l=0),a._end>r&&a._ts&&(r=a._end),a=c;Ys(o,o===Pe&&o._time>r?o._time:r,1,1),o._dirty=0}return o._tDur},t.updateRoot=function(i){if(Pe._ts&&(tf(Pe,ya(i,Pe)),Qd=Zn.frame),Zn.frame>=Fd){Fd+=Ws.autoSleep||120;var r=Pe._first;if((!r||!r._ts)&&Ws.autoSleep&&Zn._listeners.length<2){for(;r&&!r._ts;)r=r._next;r||Zn.sleep()}}},t})(Yr);bn(gn.prototype,{_lock:0,_hasPause:0,_forcing:0});var eg=function(t,e,n,i,r,o,a){var l=new $s(this._pt,t,e,0,1,hg,null,r),c=0,h=0,u,d,f,p,x,m,g,v;for(l.b=n,l.e=i,n+="",i+="",(g=~i.indexOf("random("))&&(i=Mh(i)),o&&(v=[n,i],o(v,t,e),n=v[0],i=v[1]),d=n.match(jc)||[];u=jc.exec(i);)p=u[0],x=i.substring(c,u.index),f?f=(f+1)%5:x.substr(-5)==="rgba("&&(f=1),p!==d[h++]&&(m=parseFloat(d[h-1])||0,l._pt={_next:l._pt,p:x||h===1?x:",",s:m,c:p.charAt(1)==="="?jd(m,p)-m:parseFloat(p)-m,m:f&&f<4?Math.round:0},c=jc.lastIndex);return l.c=c<i.length?i.substring(c,i.length):"",l.fp=a,(Sm.test(i)||g)&&(l.e=0),this._pt=l,l},Sh=function(t,e,n,i,r,o,a,l,c,h){Oe(i)&&(i=i(r||0,t,o));var u=t[e],d=n!=="get"?n:Oe(u)?c?t[e.indexOf("set")||!Oe(t["get"+e.substr(3)])?e:"get"+e.substr(3)](c):t[e]():u,f=Oe(u)?c?ag:Mf:wh,p;if(on(i)&&(~i.indexOf("random(")&&(i=Mh(i)),i.charAt(1)==="="&&(p=jd(d,i)+(qi(d)||0),(p||p===0)&&(i=p))),!h||d!==i||fh)return!isNaN(d*i)&&i!==""?(p=new $s(this._pt,t,e,+d||0,i-(d||0),typeof u=="boolean"?cg:bf,0,f),c&&(p.fp=c),a&&p.modifier(a,this,t),this._pt=p):(!u&&!(e in t)&&Jd(e,i),eg.call(this,t,e,d,i,f,l||Ws.stringFilter,c))},ng=function(t,e,n,i,r){if(Oe(t)&&(t=Gr(t,r,e,n,i)),!hi(t)||t.style&&t.nodeType||rn(t)||qd(t))return on(t)?Gr(t,r,e,n,i):t;var o={},a;for(a in t)o[a]=Gr(t[a],r,e,n,i);return o},ig=function(t,e,n,i,r,o){var a,l,c,h;if(Nn[t]&&(a=new Nn[t]).init(r,a.rawVars?e[t]:ng(e[t],i,r,o,n),n,i,o)!==!1&&(n._pt=l=new $s(n._pt,r,t,0,1,a.render,a,0,a.priority),n!==Gs))for(c=n._ptLookup[n._targets.indexOf(r)],h=a._props.length;h--;)c[a._props[h]]=l;return a},Hi,fh,bh=function s(t,e,n){var i=t.vars,r=i.ease,o=i.startAt,a=i.immediateRender,l=i.lazy,c=i.onUpdate,h=i.runBackwards,u=i.yoyoEase,d=i.keyframes,f=i.autoRevert,p=t._dur,x=t._startAt,m=t._targets,g=t.parent,v=g&&g.data==="nested"?g.vars.targets:m,b=t._overwrite==="auto"&&!ph,y=t.timeline,M=i.easeReverse||u,S,_,w,C,A,I,N,R,D,F,V,z,Y;if(y&&(!d||!r)&&(r="none"),t._ease=gs(r,Hr.ease),t._rEase=M&&(gs(M)||t._ease),t._from=!y&&!!i.runBackwards,t._from&&(t.ratio=1),!y||d&&!i.stagger){if(R=m[0]?kr(m[0]).harness:0,z=R&&i[R.prop],S=va(i,_h),x&&(x._zTime<0&&x.progress(1),e<0&&h&&a&&!f?x.render(-1,!0):x.revert(h&&p?pa:Tm),x._lazy=0),o){if(Xi(t._startAt=He.set(m,bn({data:"isStart",overwrite:!1,parent:g,immediateRender:!0,lazy:!x&&_n(l),startAt:null,delay:0,onUpdate:c&&function(){return Mn(t,"onUpdate")},stagger:0},o))),t._startAt._dp=0,t._startAt._sat=t,e<0&&(tn||!a&&!f)&&t._startAt.revert(pa),a&&p&&e<=0&&n<=0){e&&(t._zTime=e);return}}else if(h&&p&&!x){if(e&&(a=!1),w=bn({overwrite:!1,data:"isFromStart",lazy:a&&!x&&_n(l),immediateRender:a,stagger:0,parent:g},S),z&&(w[R.prop]=z),Xi(t._startAt=He.set(m,w)),t._startAt._dp=0,t._startAt._sat=t,e<0&&(tn?t._startAt.revert(pa):t._startAt.render(-1,!0)),t._zTime=e,!a)s(t._startAt,ge,ge);else if(!e)return}for(t._pt=t._ptCache=0,l=p&&_n(l)||l&&!p,_=0;_<m.length;_++){if(A=m[_],N=A._gsap||vh(m)[_]._gsap,t._ptLookup[_]=F={},lh[N.id]&&Wi.length&&xa(),V=v===m?_:v.indexOf(A),R&&(D=new R).init(A,z||S,t,V,v)!==!1&&(t._pt=C=new $s(t._pt,A,D.name,0,1,D.render,D,0,D.priority),D._props.forEach(function(O){F[O]=C}),D.priority&&(I=1)),!R||z)for(w in S)Nn[w]&&(D=ig(w,S,t,V,A,v))?D.priority&&(I=1):F[w]=C=Sh.call(t,A,w,"get",S[w],V,v,0,i.stringFilter);t._op&&t._op[_]&&t.kill(A,t._op[_]),b&&t._pt&&(Hi=t,Pe.killTweensOf(A,F,t.globalTime(e)),Y=!t.parent,Hi=0),t._pt&&l&&(lh[N.id]=1)}I&&pg(t),t._onInit&&t._onInit(t)}t._onUpdate=c,t._initted=(!t._op||t._pt)&&!Y,d&&e<=0&&y.render(Un,!0,!0)},sg=function(t,e,n,i,r,o,a,l){var c=(t._pt&&t._ptCache||(t._ptCache={}))[e],h,u,d,f;if(!c)for(c=t._ptCache[e]=[],d=t._ptLookup,f=t._targets.length;f--;){if(h=d[f][e],h&&h.d&&h.d._pt)for(h=h.d._pt;h&&h.p!==e&&h.fp!==e;)h=h._next;if(!h)return fh=1,t.vars[e]="+=0",bh(t,a),fh=0,l?Wr(e+" not eligible for reset. Try splitting into individual properties"):1;c.push(h)}for(f=c.length;f--;)u=c[f],h=u._pt||u,h.s=(i||i===0)&&!r?i:h.s+(i||0)+o*h.c,h.c=n-h.s,u.e&&(u.e=Cm(n)+qi(u.e)),u.b&&(u.b=h.s+qi(u.b))},rg=function(t,e){var n=t[0]?kr(t[0]).harness:0,i=n&&n.aliases,r,o,a,l;if(!i)return e;r=Xs({},e);for(o in i)if(o in r)for(l=i[o].split(","),a=l.length;a--;)r[l[a]]=r[o];return r},og=function(t,e,n,i){var r=e.ease||i||"power1.inOut",o,a;if(rn(e))a=n[t]||(n[t]=[]),e.forEach(function(l,c){return a.push({t:c/(e.length-1)*100,v:l,e:r})});else for(o in e)a=n[o]||(n[o]=[]),o==="ease"||a.push({t:parseFloat(t),v:e[o],e:r})},Gr=function(t,e,n,i,r){return Oe(t)?t.call(e,n,i,r):on(t)&&~t.indexOf("random(")?Mh(t):t},Sa=xh+"repeat,repeatDelay,yoyo,repeatRefresh,yoyoEase,easeReverse,autoRevert",yf={};Ri(Sa+",id,stagger,delay,duration,paused,scrollTrigger",function(s){return yf[s]=1});Sa=Sa.split(",");var He=(function(s){Hd(t,s);function t(n,i,r,o){var a;typeof i=="number"&&(r.duration=i,i=r,r=null),a=s.call(this,o?i:zr(i))||this;var l=a.vars,c=l.duration,h=l.delay,u=l.immediateRender,d=l.stagger,f=l.overwrite,p=l.keyframes,x=l.defaults,m=l.scrollTrigger,g=i.parent||Pe,v=(rn(n)||qd(n)?Ci(n[0]):"length"in i)?[n]:Fn(n),b,y,M,S,_,w,C,A;if(a._targets=v.length?vh(v):Wr("GSAP target "+n+" not found. https://gsap.com",!Ws.nullTargetWarn)||[],a._ptLookup=[],a._overwrite=f,p||d||fa(c)||fa(h)){i=a.vars;var I=i.easeReverse||i.yoyoEase;if(b=a.timeline=new gn({data:"nested",defaults:x||{},targets:g&&g.data==="nested"?g.vars.targets:v}),b.kill(),b.parent=b._dp=Ei(a),b._start=0,d||fa(c)||fa(h)){if(S=v.length,C=d&&hf(d),hi(d))for(_ in d)~Sa.indexOf(_)&&(A||(A={}),A[_]=d[_]);for(y=0;y<S;y++)M=va(i,yf),M.stagger=0,I&&(M.easeReverse=I),A&&Xs(M,A),w=v[y],M.duration=+Gr(c,Ei(a),y,w,v),M.delay=(+Gr(h,Ei(a),y,w,v)||0)-a._delay,!d&&S===1&&M.delay&&(a._delay=h=M.delay,a._start+=h,M.delay=0),b.to(w,M,C?C(y,w,v):0),b._ease=oe.none;b.duration()?c=h=0:a.timeline=0}else if(p){zr(bn(b.vars.defaults,{ease:"none"})),b._ease=gs(p.ease||i.ease||"none");var N=0,R,D,F;if(rn(p))p.forEach(function(V){return b.to(v,V,">")}),b.duration();else{M={};for(_ in p)_==="ease"||_==="easeEach"||og(_,p[_],M,p.easeEach);for(_ in M)for(R=M[_].sort(function(V,z){return V.t-z.t}),N=0,y=0;y<R.length;y++)D=R[y],F={ease:D.e,duration:(D.t-(y?R[y-1].t:0))/100*c},F[_]=D.v,b.to(v,F,N),N+=F.duration;b.duration()<c&&b.to({},{duration:c-b.duration()})}}c||a.duration(c=b.duration())}else a.timeline=0;return f===!0&&!ph&&(Hi=Ei(a),Pe.killTweensOf(v),Hi=0),ci(g,Ei(a),r),i.reversed&&a.reverse(),i.paused&&a.paused(!0),(u||!c&&!p&&a._start===Re(g._time)&&_n(u)&&Dm(Ei(a))&&g.data!=="nested")&&(a._tTime=-ge,a.render(Math.max(0,-h)||0)),m&&of(Ei(a),m),a}var e=t.prototype;return e.render=function(i,r,o){var a=this._time,l=this._tDur,c=this._dur,h=i<0,u=i>l-ge&&!h?l:i<ge?0:i,d,f,p,x,m,g,v,b;if(!c)Um(this,i,r,o);else if(u!==this._tTime||!i||o||!this._initted&&this._tTime||this._startAt&&this._zTime<0!==h||this._lazy){if(d=u,b=this.timeline,this._repeat){if(x=c+this._rDelay,this._repeat<-1&&h)return this.totalTime(x*100+i,r,o);if(d=Re(u%x),u===l?(p=this._repeat,d=c):(m=Re(u/x),p=~~m,p&&p===m?(d=c,p--):d>c&&(d=c)),g=this._yoyo&&p&1,g&&(d=c-d),m=qs(this._tTime,x),d===a&&!o&&this._initted&&p===m)return this._tTime=u,this;p!==m&&this.vars.repeatRefresh&&!g&&!this._lock&&d!==x&&this._initted&&(this._lock=o=1,this.render(Re(x*p),!0).invalidate()._lock=0)}if(!this._initted){if(af(this,h?i:d,o,r,u))return this._tTime=0,this;if(a!==this._time&&!(o&&this.vars.repeatRefresh&&p!==m))return this;if(c!==this._dur)return this.render(i,r,o)}if(this._rEase){var y=d<a;if(y!==this._inv){var M=y?a:c-a;this._inv=y,this._from&&(this.ratio=1-this.ratio),this._invRatio=this.ratio,this._invTime=a,this._invRecip=M?(y?-1:1)/M:0,this._invScale=y?-this.ratio:1-this.ratio,this._invEase=y?this._rEase:this._ease}this.ratio=v=this._invRatio+this._invScale*this._invEase((d-this._invTime)*this._invRecip)}else this.ratio=v=this._ease(d/c);if(this._from&&(this.ratio=v=1-v),this._tTime=u,this._time=d,!this._act&&this._ts&&(this._act=1,this._lazy=0),!a&&u&&!r&&!m&&(Mn(this,"onStart"),this._tTime!==u))return this;for(f=this._pt;f;)f.r(v,f.d),f=f._next;b&&b.render(i<0?i:b._dur*b._ease(d/this._dur),r,o)||this._startAt&&(this._zTime=i),this._onUpdate&&!r&&(h&&ch(this,i,r,o),Mn(this,"onUpdate")),this._repeat&&p!==m&&this.vars.onRepeat&&!r&&this.parent&&Mn(this,"onRepeat"),(u===this._tDur||!u)&&this._tTime===u&&(h&&!this._onUpdate&&ch(this,i,!0,!0),(i||!c)&&(u===this._tDur&&this._ts>0||!u&&this._ts<0)&&Xi(this,1),!r&&!(h&&!a)&&(u||a||g)&&(Mn(this,u===l?"onComplete":"onReverseComplete",!0),this._prom&&!(u<l&&this.timeScale()>0)&&this._prom()))}return this},e.targets=function(){return this._targets},e.invalidate=function(i){return(!i||!this.vars.runBackwards)&&(this._startAt=0),this._pt=this._op=this._onUpdate=this._lazy=this.ratio=0,this._ptLookup=[],this.timeline&&this.timeline.invalidate(i),s.prototype.invalidate.call(this,i)},e.resetTo=function(i,r,o,a,l){qr||Zn.wake(),this._ts||this.play();var c=Math.min(this._dur,(this._dp._time-this._start)*this._ts),h;return this._initted||bh(this,c),h=this._ease(c/this._dur),sg(this,i,r,o,a,h,c,l)?this.resetTo(i,r,o,a,1):(Aa(this,0),this.parent||sf(this._dp,this,"_first","_last",this._dp._sort?"_start":0),this.render(0))},e.kill=function(i,r){if(r===void 0&&(r="all"),!i&&(!r||r==="all"))return this._lazy=this._pt=0,this.parent?Or(this):this.scrollTrigger&&this.scrollTrigger.kill(!!tn),this;if(this.timeline){var o=this.timeline.totalDuration();return this.timeline.killTweensOf(i,r,Hi&&Hi.vars.overwrite!==!0)._first||Or(this),this.parent&&o!==this.timeline.totalDuration()&&Ys(this,this._dur*this.timeline._tDur/o,0,1),this}var a=this._targets,l=i?Fn(i):a,c=this._ptLookup,h=this._pt,u,d,f,p,x,m,g;if((!r||r==="all")&&Im(a,l))return r==="all"&&(this._pt=0),Or(this);for(u=this._op=this._op||[],r!=="all"&&(on(r)&&(x={},Ri(r,function(v){return x[v]=1}),r=x),r=rg(a,r)),g=a.length;g--;)if(~l.indexOf(a[g])){d=c[g],r==="all"?(u[g]=r,p=d,f={}):(f=u[g]=u[g]||{},p=r);for(x in p)m=d&&d[x],m&&((!("kill"in m.d)||m.d.kill(x)===!0)&&wa(this,m,"_pt"),delete d[x]),f!=="all"&&(f[x]=1)}return this._initted&&!this._pt&&h&&Or(this),this},t.to=function(i,r){return new t(i,r,arguments[2])},t.from=function(i,r){return Vr(1,arguments)},t.delayedCall=function(i,r,o,a){return new t(r,0,{immediateRender:!1,lazy:!1,overwrite:!1,delay:i,onComplete:r,onReverseComplete:r,onCompleteParams:o,onReverseCompleteParams:o,callbackScope:a})},t.fromTo=function(i,r,o){return Vr(2,arguments)},t.set=function(i,r){return r.duration=0,r.repeatDelay||(r.repeat=0),new t(i,r)},t.killTweensOf=function(i,r,o){return Pe.killTweensOf(i,r,o)},t})(Yr);bn(He.prototype,{_targets:[],_lazy:0,_startAt:0,_op:0,_onInit:0});Ri("staggerTo,staggerFrom,staggerFromTo",function(s){He[s]=function(){var t=new gn,e=hh.call(arguments,0);return e.splice(s==="staggerFromTo"?5:4,0,0),t[s].apply(t,e)}});var wh=function(t,e,n){return t[e]=n},Mf=function(t,e,n){return t[e](n)},ag=function(t,e,n,i){return t[e](i.fp,n)},lg=function(t,e,n){return t.setAttribute(e,n)},Sf=function(t,e){return Oe(t[e])?Mf:Xd(t[e])&&t.setAttribute?lg:wh},bf=function(t,e){return e.set(e.t,e.p,Math.round((e.s+e.c*t)*1e6)/1e6,e)},cg=function(t,e){return e.set(e.t,e.p,!!(e.s+e.c*t),e)},hg=function(t,e){var n=e._pt,i="";if(!t&&e.b)i=e.b;else if(t===1&&e.e)i=e.e;else{for(;n;)i=n.p+(n.m?n.m(n.s+n.c*t):Math.round((n.s+n.c*t)*1e4)/1e4)+i,n=n._next;i+=e.c}e.set(e.t,e.p,i,e)},Th=function(t,e){for(var n=e._pt;n;)n.r(t,n.d),n=n._next},ug=function(t,e,n,i){for(var r=this._pt,o;r;)o=r._next,r.p===i&&r.modifier(t,e,n),r=o},dg=function(t){for(var e=this._pt,n,i;e;)i=e._next,e.p===t&&!e.op||e.op===t?wa(this,e,"_pt"):e.dep||(n=1),e=i;return!n},fg=function(t,e,n,i){i.mSet(t,e,i.m.call(i.tween,n,i.mt),i)},pg=function(t){for(var e=t._pt,n,i,r,o;e;){for(n=e._next,i=r;i&&i.pr>e.pr;)i=i._next;(e._prev=i?i._prev:o)?e._prev._next=e:r=e,(e._next=i)?i._prev=e:o=e,e=n}t._pt=r},$s=(function(){function s(e,n,i,r,o,a,l,c,h){this.t=n,this.s=r,this.c=o,this.p=i,this.r=a||bf,this.d=l||this,this.set=c||wh,this.pr=h||0,this._next=e,e&&(e._prev=this)}var t=s.prototype;return t.modifier=function(n,i,r){this.mSet=this.mSet||this.set,this.set=fg,this.m=n,this.mt=r,this.tween=i},s})();Ri(xh+"parent,duration,ease,delay,overwrite,runBackwards,startAt,yoyo,immediateRender,repeat,repeatDelay,data,paused,reversed,lazy,callbackScope,stringFilter,id,yoyoEase,stagger,inherit,repeatRefresh,keyframes,autoRevert,scrollTrigger,easeReverse",function(s){return _h[s]=1});Sn.TweenMax=Sn.TweenLite=He;Sn.TimelineLite=Sn.TimelineMax=gn;Pe=new gn({sortChildren:!1,defaults:Hr,autoRemoveChildren:!0,id:"root",smoothChildTiming:!0});Ws.stringFilter=Ym;var _s=[],ga={},mg=[],Gd=0,gg=0,sh=function(t){return(ga[t]||mg).map(function(e){return e()})},Zr=function(){var t=Date.now(),e=[];t-Gd>2&&(sh("matchMediaInit"),_s.forEach(function(n){var i=n.queries,r=n.conditions,o,a,l,c;for(a in i)o=li.matchMedia(i[a]).matches,o&&(l=1),o!==r[a]&&(r[a]=o,c=1);c&&(n.revert(),l&&e.push(n))}),sh("matchMediaRevert"),e.forEach(function(n){return n.onMatch(n,function(i){return n.add(null,i)})}),Gd=t,sh("matchMedia"))},wf=(function(){function s(e,n){this.selector=n&&uh(n),this.data=[],this._r=[],this.isReverted=!1,this.id=gg++,e&&this.add(e)}var t=s.prototype;return t.add=function(n,i,r){Oe(n)&&(r=i,i=n,n=Oe);var o=this,a=function(){var c=Ee,h=o.selector,u;return c&&c!==o&&c.data.push(o),r&&(o.selector=uh(r)),Ee=o,u=i.apply(o,arguments),Oe(u)&&o._r.push(u),Ee=c,o.selector=h,o.isReverted=!1,u};return o.last=a,n===Oe?a(o,function(l){return o.add(null,l)}):n?o[n]=a:a},t.ignore=function(n){var i=Ee;Ee=null,n(this),Ee=i},t.getTweens=function(){var n=[];return this.data.forEach(function(i){return i instanceof s?n.push.apply(n,i.getTweens()):i instanceof He&&!(i.parent&&i.parent.data==="nested")&&n.push(i)}),n},t.clear=function(){this._r.length=this.data.length=0},t.kill=function(n,i){var r=this;if(n?(function(){for(var a=r.getTweens(),l=r.data.length,c;l--;)c=r.data[l],c.data==="isFlip"&&(c.revert(),c.getChildren(!0,!0,!1).forEach(function(h){return a.splice(a.indexOf(h),1)}));for(a.map(function(h){return{g:h._dur||h._delay||h._sat&&!h._sat.vars.immediateRender?h.globalTime(0):-1/0,t:h}}).sort(function(h,u){return u.g-h.g||-1/0}).forEach(function(h){return h.t.revert(n)}),l=r.data.length;l--;)c=r.data[l],c instanceof gn?c.data!=="nested"&&(c.scrollTrigger&&c.scrollTrigger.revert(),c.kill()):!(c instanceof He)&&c.revert&&c.revert(n);r._r.forEach(function(h){return h(n,r)}),r.isReverted=!0})():this.data.forEach(function(a){return a.kill&&a.kill()}),this.clear(),i){for(var o=_s.length;o--;)_s[o].id===this.id&&_s.splice(o,1);this._mqs&&this._mqs.forEach(function(a){return a.removeListener?a.removeListener(Zr):a.removeEventListener("change",Zr)}),this._mqs=null}},t.revert=function(n){this.kill(n||{})},s})(),_g=(function(){function s(e){this.contexts=[],this.scope=e,Ee&&Ee.data.push(this)}var t=s.prototype;return t.add=function(n,i,r){hi(n)||(n={matches:n});var o=new wf(0,r||this.scope),a=o.conditions={},l,c,h;Ee&&!o.selector&&(o.selector=Ee.selector),this.contexts.push(o),i=o.add("onMatch",i),o.queries=n;for(c in n)c==="all"?h=1:(l=li.matchMedia(n[c]),l&&(_s.indexOf(o)<0&&_s.push(o),(a[c]=l.matches)&&(h=1),l.addListener?l.addListener(Zr):l.addEventListener("change",Zr),(o._mqs||(o._mqs=[])).push(l)));return h&&i(o,function(u){return o.add(null,u)}),this},t.revert=function(n){this.kill(n||{})},t.kill=function(n){this.contexts.forEach(function(i){return i.kill(n,!0)})},s})(),ba={registerPlugin:function(){for(var t=arguments.length,e=new Array(t),n=0;n<t;n++)e[n]=arguments[n];e.forEach(function(i){return gf(i)})},timeline:function(t){return new gn(t)},getTweensOf:function(t,e){return Pe.getTweensOf(t,e)},getProperty:function(t,e,n,i){on(t)&&(t=Fn(t)[0]);var r=kr(t||{}).get,o=n?nf:ef;return n==="native"&&(n=""),t&&(e?o((Nn[e]&&Nn[e].get||r)(t,e,n,i)):function(a,l,c){return o((Nn[a]&&Nn[a].get||r)(t,a,l,c))})},quickSetter:function(t,e,n){if(t=Fn(t),t.length>1){var i=t.map(function(h){return wn.quickSetter(h,e,n)}),r=i.length;return function(h){for(var u=r;u--;)i[u](h)}}t=t[0]||{};var o=Nn[e],a=kr(t),l=a.harness&&(a.harness.aliases||{})[e]||e,c=o?function(h){var u=new o;Gs._pt=0,u.init(t,n?h+n:h,Gs,0,[t]),u.render(1,u),Gs._pt&&Th(1,Gs)}:a.set(t,l);return o?c:function(h){return c(t,l,n?h+n:h,a,1)}},quickTo:function(t,e,n){var i,r=wn.to(t,bn((i={},i[e]="+=0.1",i.paused=!0,i.stagger=0,i),n||{})),o=function(l,c,h){return r.resetTo(e,l,c,h)};return o.tween=r,o},isTweening:function(t){return Pe.getTweensOf(t,!0).length>0},defaults:function(t){return t&&t.ease&&(t.ease=gs(t.ease,Hr.ease)),Od(Hr,t||{})},config:function(t){return Od(Ws,t||{})},registerEffect:function(t){var e=t.name,n=t.effect,i=t.plugins,r=t.defaults,o=t.extendTimeline;(i||"").split(",").forEach(function(a){return a&&!Nn[a]&&!Sn[a]&&Wr(e+" effect requires "+a+" plugin.")}),th[e]=function(a,l,c){return n(Fn(a),bn(l||{},r),c)},o&&(gn.prototype[e]=function(a,l,c){return this.add(th[e](a,hi(l)?l:(c=l)&&{},this),c)})},registerEase:function(t,e){oe[t]=gs(e)},parseEase:function(t,e){return arguments.length?gs(t,e):oe},getById:function(t){return Pe.getById(t)},exportRoot:function(t,e){t===void 0&&(t={});var n=new gn(t),i,r;for(n.smoothChildTiming=_n(t.smoothChildTiming),Pe.remove(n),n._dp=0,n._time=n._tTime=Pe._time,i=Pe._first;i;)r=i._next,(e||!(!i._dur&&i instanceof He&&i.vars.onComplete===i._targets[0]))&&ci(n,i,i._start-i._delay),i=r;return ci(Pe,n,0),n},context:function(t,e){return t?new wf(t,e):Ee},matchMedia:function(t){return new _g(t)},matchMediaRefresh:function(){return _s.forEach(function(t){var e=t.conditions,n,i;for(i in e)e[i]&&(e[i]=!1,n=1);n&&t.revert()})||Zr()},addEventListener:function(t,e){var n=ga[t]||(ga[t]=[]);~n.indexOf(e)||n.push(e)},removeEventListener:function(t,e){var n=ga[t],i=n&&n.indexOf(e);i>=0&&n.splice(i,1)},utils:{wrap:Hm,wrapYoyo:Wm,distribute:hf,random:df,snap:uf,normalize:Gm,getUnit:qi,clamp:Bm,splitColor:_f,toArray:Fn,selector:uh,mapRange:pf,pipe:zm,unitize:Vm,interpolate:Xm,shuffle:cf},install:$d,effects:th,ticker:Zn,updateRoot:gn.updateRoot,plugins:Nn,globalTimeline:Pe,core:{PropTween:$s,globals:Kd,Tween:He,Timeline:gn,Animation:Yr,getCache:kr,_removeLinkedListItem:wa,reverting:function(){return tn},context:function(t){return t&&Ee&&(Ee.data.push(t),t._ctx=Ee),Ee},suppressOverwrites:function(t){return ph=t}}};Ri("to,from,fromTo,delayedCall,set,killTweensOf",function(s){return ba[s]=He[s]});Zn.add(gn.updateRoot);Gs=ba.to({},{duration:0});var xg=function(t,e){for(var n=t._pt;n&&n.p!==e&&n.op!==e&&n.fp!==e;)n=n._next;return n},vg=function(t,e){var n=t._targets,i,r,o;for(i in e)for(r=n.length;r--;)o=t._ptLookup[r][i],o&&(o=o.d)&&(o._pt&&(o=xg(o,i)),o&&o.modifier&&o.modifier(e[i],t,n[r],i))},rh=function(t,e){return{name:t,headless:1,rawVars:1,init:function(i,r,o){o._onInit=function(a){var l,c;if(on(r)&&(l={},Ri(r,function(h){return l[h]=1}),r=l),e){l={};for(c in r)l[c]=e(r[c]);r=l}vg(a,r)}}}},wn=ba.registerPlugin({name:"attr",init:function(t,e,n,i,r){var o,a,l;this.tween=n;for(o in e)l=t.getAttribute(o)||"",a=this.add(t,"setAttribute",(l||0)+"",e[o],i,r,0,0,o),a.op=o,a.b=l,this._props.push(o)},render:function(t,e){for(var n=e._pt;n;)tn?n.set(n.t,n.p,n.b,n):n.r(t,n.d),n=n._next}},{name:"endArray",headless:1,init:function(t,e){for(var n=e.length;n--;)this.add(t,n,t[n]||0,e[n],0,0,0,0,0,1)}},rh("roundProps",dh),rh("modifiers"),rh("snap",uf))||ba;He.version=gn.version=wn.version="3.15.1";Zd=1;mh()&&Zs();var VS=oe.Power0,GS=oe.Power1,HS=oe.Power2,WS=oe.Power3,XS=oe.Power4,qS=oe.Linear,YS=oe.Quad,ZS=oe.Cubic,$S=oe.Quart,JS=oe.Quint,KS=oe.Strong,QS=oe.Elastic,jS=oe.Back,tb=oe.SteppedEase,eb=oe.Bounce,nb=oe.Sine,ib=oe.Expo,sb=oe.Circ;var fp=0,fu=1,pp=2;var Cs=1,zl=2,ss=3,yi=0,en=1,je=2,Rs=0,rs=1,Ps=2,pu=3,mu=4,Vl=5;var Is=100,mp=101,gp=102,_p=103,xp=104,Gl=200,vp=201,yp=202,Mp=203,gu=204,Vo=205,Sp=206,bp=207,wp=208,Tp=209,Ap=210,Ep=211,Cp=212,Rp=213,Pp=214,ol=0,al=1,ll=2,ur=3,cl=4,hl=5,ul=6,dl=7,Hl=0,Ip=1,Lp=2,Mi=0,_u=1,xu=2,vu=3,yu=4,Mu=5,Su=6,Go=7,jh="attached",Dp="detached",bu=300,zi=301,os=302,Ho=303,Wo=304,dr=1e3,fi=1001,fl=1002,Le=1003,Wl=1004;var wu=1005;var dn=1006,Np=1007;var Ls=1008;var vn=1009,Tu=1010,Au=1011,Cr=1012,Xl=1013,si=1014,yn=1015,ri=1016,ql=1017,Yl=1018,Ds=1020,Eu=35902,Cu=35899,Ru=1021,Pu=1022,Vn=1023,gi=1026,Si=1027,Zl=1028,$l=1029,as=1030,Jl=1031;var Kl=1033,Xo=33776,qo=33777,Yo=33778,Zo=33779,Ql=35840,jl=35841,tc=35842,ec=35843,nc=36196,ic=37492,sc=37496,rc=37488,oc=37489,$o=37490,ac=37491,lc=37808,cc=37809,hc=37810,uc=37811,dc=37812,fc=37813,pc=37814,mc=37815,gc=37816,_c=37817,xc=37818,vc=37819,yc=37820,Mc=37821,Sc=36492,bc=36494,wc=36495,Tc=36283,Ac=36284,Jo=36285,Ec=36286;var co=2300,pl=2301,sl=2302,tu=2303,eu=2400,nu=2401,iu=2402;var Up=3200;var Ko=0,Fp=1,Vi="",Ce="srgb",ho="srgb-linear",uo="linear",pe="srgb";var rl=7680;var Op=519,Bp=512,kp=513,zp=514,Iu=515,Vp=516,Gp=517,Lu=518,Du=519,Hp=35044,Ns=35048;var Nu="300 es",Bn=2e3,fr=2001;function yg(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}var Mg={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Mg.Float16Array=Float16Array);function Sg(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function fo(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Wp(){let s=fo("canvas");return s.style.display="block",s}var Tf={},pr=null;function Uu(...s){let t="THREE."+s.shift();pr?pr("log",t,...s):console.log(t,...s)}function Xp(s){let t=s[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=s[1];e&&e.isStackTrace?s[0]+=" "+e.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function zt(...s){s=Xp(s);let t="THREE."+s.shift();if(pr)pr("warn",t,...s);else{let e=s[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...s)}}function Gt(...s){s=Xp(s);let t="THREE."+s.shift();if(pr)pr("error",t,...s);else{let e=s[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...s)}}function pi(...s){let t=s.join(" ");t in Tf||(Tf[t]=!0,zt(...s))}function qp(s,t,e){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Yp={[ol]:ol,[ll]:ul,[cl]:cl,[ur]:hl,[al]:al,[ul]:ll,[dl]:dl,[hl]:ur},_i=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let i=n[t];if(i!==void 0){let r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,t);t.target=null}}},an=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Af=1234567,ro=Math.PI/180,mr=180/Math.PI;function ls(){let s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(an[s&255]+an[s>>8&255]+an[s>>16&255]+an[s>>24&255]+"-"+an[t&255]+an[t>>8&255]+"-"+an[t>>16&15|64]+an[t>>24&255]+"-"+an[e&63|128]+an[e>>8&255]+"-"+an[e>>16&255]+an[e>>24&255]+an[n&255]+an[n>>8&255]+an[n>>16&255]+an[n>>24&255]).toLowerCase()}function Kt(s,t,e){return Math.max(t,Math.min(e,s))}function Fu(s,t){return(s%t+t)%t}function bg(s,t,e,n,i){return n+(s-t)*(i-n)/(e-t)}function wg(s,t,e){return s!==t?(e-s)/(t-s):0}function oo(s,t,e){return(1-e)*s+e*t}function Tg(s,t,e,n){return oo(s,t,1-Math.exp(-e*n))}function Ag(s,t=1){return t-Math.abs(Fu(s,t*2)-t)}function Eg(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*(3-2*s))}function Cg(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*s*(s*(s*6-15)+10))}function Rg(s,t){return s+Math.floor(Math.random()*(t-s+1))}function Pg(s,t){return s+Math.random()*(t-s)}function Ig(s){return s*(.5-Math.random())}function Lg(s){s!==void 0&&(Af=s);let t=Af+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Dg(s){return s*ro}function Ng(s){return s*mr}function Ug(s){return s>0&&Number.isInteger(s)&&2**Math.round(Math.log2(s))===s}function Fg(s){return Math.pow(2,Math.ceil(Math.log2(s)))}function Qo(s){return Math.pow(2,Math.floor(Math.log2(s)))}function Og(s,t,e,n,i){let r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+n)/2),h=o((t+n)/2),u=r((t-n)/2),d=o((t-n)/2),f=r((n-t)/2),p=o((n-t)/2);switch(i){case"XYX":s.set(a*h,l*u,l*d,a*c);break;case"YZY":s.set(l*d,a*h,l*u,a*c);break;case"ZXZ":s.set(l*u,l*d,a*h,a*c);break;case"XZX":s.set(a*h,l*p,l*f,a*c);break;case"YXY":s.set(l*f,a*h,l*p,a*c);break;case"ZYZ":s.set(l*p,l*f,a*h,a*c);break;default:zt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function Ou(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Zp(s,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return s;let e=Ou(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/e,-1)}function $p(s,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return s;let e=Ou(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*e)}var Us={DEG2RAD:ro,RAD2DEG:mr,generateUUID:ls,clamp:Kt,euclideanModulo:Fu,mapLinear:bg,inverseLerp:wg,lerp:oo,damp:Tg,pingpong:Ag,smoothstep:Eg,smootherstep:Cg,randInt:Rg,randFloat:Pg,randFloatSpread:Ig,seededRandom:Lg,degToRad:Dg,radToDeg:Ng,isPowerOfTwo:Ug,ceilPowerOfTwo:Fg,floorPowerOfTwo:Qo,setQuaternionFromProperEuler:Og,normalize:$p,denormalize:Zp},Hu=class Hu{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Kt(this.x,t.x,e.x),this.y=Kt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Kt(this.x,t,e),this.y=Kt(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Kt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Kt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*i+t.x,this.y=r*i+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Hu.prototype.isVector2=!0;var at=Hu,_e=class{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,o,a){let l=n[i+0],c=n[i+1],h=n[i+2],u=n[i+3],d=r[o+0],f=r[o+1],p=r[o+2],x=r[o+3];if(u!==x||l!==d||c!==f||h!==p){let m=l*d+c*f+h*p+u*x;m<0&&(d=-d,f=-f,p=-p,x=-x,m=-m);let g=1-a;if(m<.9995){let v=Math.acos(m),b=Math.sin(v);g=Math.sin(g*v)/b,a=Math.sin(a*v)/b,l=l*g+d*a,c=c*g+f*a,h=h*g+p*a,u=u*g+x*a}else{l=l*g+d*a,c=c*g+f*a,h=h*g+p*a,u=u*g+x*a;let v=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=v,c*=v,h*=v,u*=v}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,i,r,o){let a=n[i],l=n[i+1],c=n[i+2],h=n[i+3],u=r[o],d=r[o+1],f=r[o+2],p=r[o+3];return t[e]=a*p+h*u+l*f-c*d,t[e+1]=l*p+h*d+c*u-a*f,t[e+2]=c*p+h*f+a*d-l*u,t[e+3]=h*p-a*u-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,i=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(i/2),u=a(r/2),d=l(n/2),f=l(i/2),p=l(r/2);switch(o){case"XYZ":this._x=d*h*u+c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u-d*f*p;break;case"YXZ":this._x=d*h*u+c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u+d*f*p;break;case"ZXY":this._x=d*h*u-c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u-d*f*p;break;case"ZYX":this._x=d*h*u-c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u+d*f*p;break;case"YZX":this._x=d*h*u+c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u-d*f*p;break;case"XZY":this._x=d*h*u-c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u+d*f*p;break;default:zt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=n+a+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(o-i)*f}else if(n>a&&n>u){let f=2*Math.sqrt(1+n-a-u);this._w=(h-l)/f,this._x=.25*f,this._y=(i+o)/f,this._z=(r+c)/f}else if(a>u){let f=2*Math.sqrt(1+a-n-u);this._w=(r-c)/f,this._x=(i+o)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-n-a);this._w=(o-i)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Kt(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,i=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+i*c-r*l,this._y=i*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-i*a,this._w=o*h-n*a-i*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,i=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,i=-i,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+i*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+i*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Wu=class Wu{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Ef.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Ef.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*i-a*n),h=2*(a*e-r*i),u=2*(r*n-o*e);return this.x=e+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=i+l*u+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Kt(this.x,t.x,e.x),this.y=Kt(this.y,t.y,e.y),this.z=Kt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Kt(this.x,t,e),this.y=Kt(this.y,t,e),this.z=Kt(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Kt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,i=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=i*l-r*a,this.y=r*o-n*l,this.z=n*a-i*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Ah.copy(this).projectOnVector(t),this.sub(Ah)}reflect(t){return this.sub(Ah.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Kt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Wu.prototype.isVector3=!0;var L=Wu,Ah=new L,Ef=new _e,Xu=class Xu{constructor(t,e,n,i,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,o,a,l,c)}set(t,e,n,i,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=i,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],p=n[8],x=i[0],m=i[3],g=i[6],v=i[1],b=i[4],y=i[7],M=i[2],S=i[5],_=i[8];return r[0]=o*x+a*v+l*M,r[3]=o*m+a*b+l*S,r[6]=o*g+a*y+l*_,r[1]=c*x+h*v+u*M,r[4]=c*m+h*b+u*S,r[7]=c*g+h*y+u*_,r[2]=d*x+f*v+p*M,r[5]=d*m+f*b+p*S,r[8]=d*g+f*y+p*_,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+i*r*c-i*o*l}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,d=a*l-h*r,f=c*r-o*l,p=e*u+n*d+i*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return t[0]=u*x,t[1]=(i*c-h*n)*x,t[2]=(a*n-i*o)*x,t[3]=d*x,t[4]=(h*e-i*l)*x,t[5]=(i*r-a*e)*x,t[6]=f*x,t[7]=(n*l-c*e)*x,t[8]=(o*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-i*c,i*l,-i*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return pi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Eh.makeScale(t,e)),this}rotate(t){return pi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Eh.makeRotation(-t)),this}translate(t,e){return pi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Eh.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Xu.prototype.isMatrix3=!0;var Zt=Xu,Eh=new Zt,Cf=new Zt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Rf=new Zt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Bg(){let s={enabled:!0,workingColorSpace:ho,spaces:{},convert:function(i,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===pe&&(i.r=Ui(i.r),i.g=Ui(i.g),i.b=Ui(i.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===pe&&(i.r=hr(i.r),i.g=hr(i.g),i.b=hr(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Vi?uo:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,o){return i.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[ho]:{primaries:t,whitePoint:n,transfer:uo,toXYZ:Cf,fromXYZ:Rf,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ce},outputColorSpaceConfig:{drawingBufferColorSpace:Ce}},[Ce]:{primaries:t,whitePoint:n,transfer:pe,toXYZ:Cf,fromXYZ:Rf,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ce}}}),s}var se=Bg();function Ui(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function hr(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var Js,ml=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Js===void 0&&(Js=fo("canvas")),Js.width=t.width,Js.height=t.height;let i=Js.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),n=Js}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=fo("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=Ui(r[o]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Ui(e[n]/255)*255):e[n]=Ui(e[n]);return{data:e,width:t.width,height:t.height}}else return zt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},kg=0,gr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:kg++}),this.uuid=ls(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(Ch(i[o].image)):r.push(Ch(i[o]))}else r=Ch(i);n.url=r}return e||(t.images[this.uuid]=n),n}};function Ch(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?ml.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(zt("Texture: Unable to serialize Texture."),{})}var zg=0,Rh=new L,fn=class s extends _i{constructor(t=s.DEFAULT_IMAGE,e=s.DEFAULT_MAPPING,n=fi,i=fi,r=dn,o=Ls,a=Vn,l=vn,c=s.DEFAULT_ANISOTROPY,h=Vi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:zg++}),this.uuid=ls(),this.name="",this.source=new gr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new at(0,0),this.repeat=new at(1,1),this.center=new at(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Zt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Rh).x}get height(){return this.source.getSize(Rh).y}get depth(){return this.source.getSize(Rh).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){zt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){zt(`Texture.setValues(): property '${e}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==bu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case dr:t.x=t.x-Math.floor(t.x);break;case fi:t.x=t.x<0?0:1;break;case fl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case dr:t.y=t.y-Math.floor(t.y);break;case fi:t.y=t.y<0?0:1;break;case fl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};fn.DEFAULT_IMAGE=null;fn.DEFAULT_MAPPING=bu;fn.DEFAULT_ANISOTROPY=1;var qu=class qu{constructor(t=0,e=0,n=0,i=1){this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*i+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=Kt(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r,l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],p=l[9],x=l[2],m=l[6],g=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-x)<.01&&Math.abs(p-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+x)<.1&&Math.abs(p+m)<.1&&Math.abs(c+f+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let b=(c+1)/2,y=(f+1)/2,M=(g+1)/2,S=(h+d)/4,_=(u+x)/4,w=(p+m)/4;return b>y&&b>M?b<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(b),i=S/n,r=_/n):y>M?y<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(y),n=S/i,r=w/i):M<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(M),n=_/r,i=w/r),this.set(n,i,r,e),this}let v=Math.sqrt((m-p)*(m-p)+(u-x)*(u-x)+(d-h)*(d-h));return Math.abs(v)<.001&&(v=1),this.x=(m-p)/v,this.y=(u-x)/v,this.z=(d-h)/v,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Kt(this.x,t.x,e.x),this.y=Kt(this.y,t.y,e.y),this.z=Kt(this.z,t.z,e.z),this.w=Kt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Kt(this.x,t,e),this.y=Kt(this.y,t,e),this.z=Kt(this.z,t,e),this.w=Kt(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Kt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};qu.prototype.isVector4=!0;var he=qu,gl=class extends _i{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:dn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new he(0,0,t,e),this.scissorTest=!1,this.viewport=new he(0,0,t,e),this.textures=[];let i=n.count;for(let r=0;r<i;r++)this.textures[r]=new fn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:dn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],l=a.images?a.images[0]:a.image;l.width=t,l.height=e,l.depth=n,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}let i=this._depthTexture;this.textures.length===0&&i!==null&&i.renderTarget===this&&(i.image.width=t,i.image.height=e,i.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let i=Object.assign({},t.textures[e].image);this.textures[e].source=new gr(i)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},En=class extends gl{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},po=class extends fn{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Le,this.minFilter=Le,this.wrapR=fi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var _l=class extends fn{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Le,this.minFilter=Le,this.wrapR=fi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var kl=class kl{constructor(t,e,n,i,r,o,a,l,c,h,u,d,f,p,x,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,o,a,l,c,h,u,d,f,p,x,m)}set(t,e,n,i,r,o,a,l,c,h,u,d,f,p,x,m){let g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=i,g[1]=r,g[5]=o,g[9]=a,g[13]=l,g[2]=c,g[6]=h,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=x,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new kl().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,i=1/Ks.setFromMatrixColumn(t,0).length(),r=1/Ks.setFromMatrixColumn(t,1).length(),o=1/Ks.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,i=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=o*h,f=o*u,p=a*h,x=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=f+p*c,e[5]=d-x*c,e[9]=-a*l,e[2]=x-d*c,e[6]=p+f*c,e[10]=o*l}else if(t.order==="YXZ"){let d=l*h,f=l*u,p=c*h,x=c*u;e[0]=d+x*a,e[4]=p*a-f,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=f*a-p,e[6]=x+d*a,e[10]=o*l}else if(t.order==="ZXY"){let d=l*h,f=l*u,p=c*h,x=c*u;e[0]=d-x*a,e[4]=-o*u,e[8]=p+f*a,e[1]=f+p*a,e[5]=o*h,e[9]=x-d*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let d=o*h,f=o*u,p=a*h,x=a*u;e[0]=l*h,e[4]=p*c-f,e[8]=d*c+x,e[1]=l*u,e[5]=x*c+d,e[9]=f*c-p,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let d=o*l,f=o*c,p=a*l,x=a*c;e[0]=l*h,e[4]=x-d*u,e[8]=p*u+f,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=f*u+p,e[10]=d-x*u}else if(t.order==="XZY"){let d=o*l,f=o*c,p=a*l,x=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+x,e[5]=o*h,e[9]=f*u-p,e[2]=p*u-f,e[6]=a*h,e[10]=x*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Vg,t,Gg)}lookAt(t,e,n){let i=this.elements;return Tn.subVectors(t,e),Tn.lengthSq()===0&&(Tn.z=1),Tn.normalize(),Zi.crossVectors(n,Tn),Zi.lengthSq()===0&&(Math.abs(n.z)===1?Tn.x+=1e-4:Tn.z+=1e-4,Tn.normalize(),Zi.crossVectors(n,Tn)),Zi.normalize(),Ea.crossVectors(Tn,Zi),i[0]=Zi.x,i[4]=Ea.x,i[8]=Tn.x,i[1]=Zi.y,i[5]=Ea.y,i[9]=Tn.y,i[2]=Zi.z,i[6]=Ea.z,i[10]=Tn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],p=n[2],x=n[6],m=n[10],g=n[14],v=n[3],b=n[7],y=n[11],M=n[15],S=i[0],_=i[4],w=i[8],C=i[12],A=i[1],I=i[5],N=i[9],R=i[13],D=i[2],F=i[6],V=i[10],z=i[14],Y=i[3],O=i[7],q=i[11],j=i[15];return r[0]=o*S+a*A+l*D+c*Y,r[4]=o*_+a*I+l*F+c*O,r[8]=o*w+a*N+l*V+c*q,r[12]=o*C+a*R+l*z+c*j,r[1]=h*S+u*A+d*D+f*Y,r[5]=h*_+u*I+d*F+f*O,r[9]=h*w+u*N+d*V+f*q,r[13]=h*C+u*R+d*z+f*j,r[2]=p*S+x*A+m*D+g*Y,r[6]=p*_+x*I+m*F+g*O,r[10]=p*w+x*N+m*V+g*q,r[14]=p*C+x*R+m*z+g*j,r[3]=v*S+b*A+y*D+M*Y,r[7]=v*_+b*I+y*F+M*O,r[11]=v*w+b*N+y*V+M*q,r[15]=v*C+b*R+y*z+M*j,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],f=t[14],p=t[3],x=t[7],m=t[11],g=t[15],v=l*f-c*d,b=a*f-c*u,y=a*d-l*u,M=o*f-c*h,S=o*d-l*h,_=o*u-a*h;return e*(x*v-m*b+g*y)-n*(p*v-m*M+g*S)+i*(p*b-x*M+g*_)-r*(p*y-x*S+m*_)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[1],o=t[5],a=t[9],l=t[2],c=t[6],h=t[10];return e*(o*h-a*c)-n*(r*h-a*l)+i*(r*c-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],f=t[11],p=t[12],x=t[13],m=t[14],g=t[15],v=e*a-n*o,b=e*l-i*o,y=e*c-r*o,M=n*l-i*a,S=n*c-r*a,_=i*c-r*l,w=h*x-u*p,C=h*m-d*p,A=h*g-f*p,I=u*m-d*x,N=u*g-f*x,R=d*g-f*m,D=v*R-b*N+y*I+M*A-S*C+_*w;if(D===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let F=1/D;return t[0]=(a*R-l*N+c*I)*F,t[1]=(i*N-n*R-r*I)*F,t[2]=(x*_-m*S+g*M)*F,t[3]=(d*S-u*_-f*M)*F,t[4]=(l*A-o*R-c*C)*F,t[5]=(e*R-i*A+r*C)*F,t[6]=(m*y-p*_-g*b)*F,t[7]=(h*_-d*y+f*b)*F,t[8]=(o*N-a*A+c*w)*F,t[9]=(n*A-e*N-r*w)*F,t[10]=(p*S-x*y+g*v)*F,t[11]=(u*y-h*S-f*v)*F,t[12]=(a*C-o*I-l*w)*F,t[13]=(e*I-n*C+i*w)*F,t[14]=(x*b-p*M-m*v)*F,t[15]=(h*M-u*b+d*v)*F,this}scale(t){let e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-i*l,c*l+i*a,0,c*a+i*l,h*a+n,h*l-i*o,0,c*l-i*a,h*l+i*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,o){return this.set(1,n,r,0,t,1,o,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,u=a+a,d=r*c,f=r*h,p=r*u,x=o*h,m=o*u,g=a*u,v=l*c,b=l*h,y=l*u,M=n.x,S=n.y,_=n.z;return i[0]=(1-(x+g))*M,i[1]=(f+y)*M,i[2]=(p-b)*M,i[3]=0,i[4]=(f-y)*S,i[5]=(1-(d+g))*S,i[6]=(m+v)*S,i[7]=0,i[8]=(p+b)*_,i[9]=(m-v)*_,i[10]=(1-(d+x))*_,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements;t.x=i[12],t.y=i[13],t.z=i[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=Ks.set(i[0],i[1],i[2]).length(),a=Ks.set(i[4],i[5],i[6]).length(),l=Ks.set(i[8],i[9],i[10]).length();r<0&&(o=-o),$n.copy(this);let c=1/o,h=1/a,u=1/l;return $n.elements[0]*=c,$n.elements[1]*=c,$n.elements[2]*=c,$n.elements[4]*=h,$n.elements[5]*=h,$n.elements[6]*=h,$n.elements[8]*=u,$n.elements[9]*=u,$n.elements[10]*=u,e.setFromRotationMatrix($n),n.x=o,n.y=a,n.z=l,this}makePerspective(t,e,n,i,r,o,a=Bn,l=!1){let c=this.elements,h=2*r/(e-t),u=2*r/(n-i),d=(e+t)/(e-t),f=(n+i)/(n-i),p,x;if(l)p=r/(o-r),x=o*r/(o-r);else if(a===Bn)p=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===fr)p=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,i,r,o,a=Bn,l=!1){let c=this.elements,h=2/(e-t),u=2/(n-i),d=-(e+t)/(e-t),f=-(n+i)/(n-i),p,x;if(l)p=1/(o-r),x=o/(o-r);else if(a===Bn)p=-2/(o-r),x=-(o+r)/(o-r);else if(a===fr)p=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};kl.prototype.isMatrix4=!0;var qt=kl,Ks=new L,$n=new qt,Vg=new L(0,0,0),Gg=new L(1,1,1),Zi=new L,Ea=new L,Tn=new L,Pf=new qt,If=new _e,xn=class s{constructor(t=0,e=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,r=i[0],o=i[4],a=i[8],l=i[1],c=i[5],h=i[9],u=i[2],d=i[6],f=i[10];switch(e){case"XYZ":this._y=Math.asin(Kt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Kt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Kt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Kt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Kt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Kt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:zt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Pf.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Pf,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return If.setFromEuler(this),this.setFromQuaternion(If,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};xn.DEFAULT_ORDER="XYZ";var mo=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Hg=0,Lf=new L,Qs=new _e,Pi=new qt,Ca=new L,Jr=new L,Wg=new L,Xg=new _e,Df=new L(1,0,0),Nf=new L(0,1,0),Uf=new L(0,0,1),Ff={type:"added"},qg={type:"removed"},js={type:"childadded",child:null},Ph={type:"childremoved",child:null},Ih=!0,Lh=!0,Qe=class s extends _i{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Hg++}),this.uuid=ls(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let t=new L,e=new xn,n=new _e,i=new L(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new qt},normalMatrix:{value:new Zt}}),this.matrix=new qt,this.matrixWorld=new qt,this.matrixAutoUpdate=Ih,this.matrixWorldAutoUpdate=Lh,this.matrixWorldNeedsUpdate=!1,this.layers=new mo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Qs.setFromAxisAngle(t,e),this.quaternion.multiply(Qs),this}rotateOnWorldAxis(t,e){return Qs.setFromAxisAngle(t,e),this.quaternion.premultiply(Qs),this}rotateX(t){return this.rotateOnAxis(Df,t)}rotateY(t){return this.rotateOnAxis(Nf,t)}rotateZ(t){return this.rotateOnAxis(Uf,t)}translateOnAxis(t,e){return Lf.copy(t).applyQuaternion(this.quaternion),this.position.add(Lf.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Df,t)}translateY(t){return this.translateOnAxis(Nf,t)}translateZ(t){return this.translateOnAxis(Uf,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Pi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Ca.copy(t):Ca.set(t,e,n);let i=this.parent;this.updateWorldMatrix(!0,!1),Jr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Pi.lookAt(Jr,Ca,this.up):Pi.lookAt(Ca,Jr,this.up),this.quaternion.setFromRotationMatrix(Pi),i&&(Pi.extractRotation(i.matrixWorld),Qs.setFromRotationMatrix(Pi),this.quaternion.premultiply(Qs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Gt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Ff),js.child=t,this.dispatchEvent(js),js.child=null):Gt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(qg),Ph.child=t,this.dispatchEvent(Ph),Ph.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Pi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Pi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Pi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Ff),js.child=t,this.dispatchEvent(js),js.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Jr,t,Wg),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Jr,Xg,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,i=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*i,r[13]+=n-r[1]*e-r[5]*n-r[9]*i,r[14]+=i-r[2]*e-r[6]*n-r[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,i.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(i.count=this.count),this.isInstancedMesh&&(i.type="InstancedMesh",i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(i.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(a=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));i.material=a}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];i.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),d=o(t.skeletons),f=o(t.animations),p=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),p.length>0&&(n.nodes=p)}return n.object=i,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return pi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Ih}static set DEFAULT_MATRIX_AUTO_UPDATE(t){pi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Ih=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return pi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Lh}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){pi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Lh=t}};Qe.DEFAULT_UP=new L(0,1,0);var ke=class extends Qe{constructor(){super(),this.isGroup=!0,this.type="Group"}},Yg={type:"move"},_r=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ke,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ke,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ke,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let x of t.hand.values()){let m=e.getJointPose(x,n),g=this._getHandJoint(c,x);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,p=.005;c.inputState.pinching&&d>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Yg)))}return a!==null&&(a.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new ke;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Jp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Jn={h:0,s:0,l:0},vs={h:0,s:0,l:0};function Dh(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}var Ht=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ce){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,se.colorSpaceToWorking(this,e),this}setRGB(t,e,n,i=se.workingColorSpace){return this.r=t,this.g=e,this.b=n,se.colorSpaceToWorking(this,i),this}setHSL(t,e,n,i=se.workingColorSpace){if(t=Fu(t,1),e=Kt(e,0,1),n=Kt(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Dh(o,r,t+1/3),this.g=Dh(o,r,t),this.b=Dh(o,r,t-1/3)}return se.colorSpaceToWorking(this,i),this}setStyle(t,e=Ce){function n(r){r!==void 0&&parseFloat(r)<1&&zt("Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:zt("Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);zt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ce){let n=Jp[t.toLowerCase()];return n!==void 0?this.setHex(n,e):zt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ui(t.r),this.g=Ui(t.g),this.b=Ui(t.b),this}copyLinearToSRGB(t){return this.r=hr(t.r),this.g=hr(t.g),this.b=hr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ce){return se.workingToColorSpace(ln.copy(this),t),Math.round(Kt(ln.r*255,0,255))*65536+Math.round(Kt(ln.g*255,0,255))*256+Math.round(Kt(ln.b*255,0,255))}getHexString(t=Ce){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=se.workingColorSpace){se.workingToColorSpace(ln.copy(this),e);let n=ln.r,i=ln.g,r=ln.b,o=Math.max(n,i,r),a=Math.min(n,i,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(i-r)/u+(i<r?6:0);break;case i:l=(r-n)/u+2;break;case r:l=(n-i)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=se.workingColorSpace){return se.workingToColorSpace(ln.copy(this),e),t.r=ln.r,t.g=ln.g,t.b=ln.b,t}getStyle(t=Ce){se.workingToColorSpace(ln.copy(this),t);let e=ln.r,n=ln.g,i=ln.b;return t!==Ce?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(Jn),this.setHSL(Jn.h+t,Jn.s+e,Jn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Jn),t.getHSL(vs),Jn.s===0&&(Jn.h=vs.h),vs.s===0&&(vs.h=Jn.h);let n=oo(Jn.h,vs.h,e),i=oo(Jn.s,vs.s,e),r=oo(Jn.l,vs.l,e);return this.setHSL(n,i,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*i,this.g=r[1]*e+r[4]*n+r[7]*i,this.b=r[2]*e+r[5]*n+r[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ln=new Ht;Ht.NAMES=Jp;var Cn=class extends Qe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new xn,this.environmentIntensity=1,this.environmentRotation=new xn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Kn=new L,Ii=new L,Nh=new L,Li=new L,tr=new L,er=new L,Of=new L,Uh=new L,Fh=new L,Oh=new L,Bh=new he,kh=new he,zh=new he,go=class s{constructor(t=new L,e=new L,n=new L){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),Kn.subVectors(t,e),i.cross(Kn);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(t,e,n,i,r){Kn.subVectors(i,e),Ii.subVectors(n,e),Nh.subVectors(t,e);let o=Kn.dot(Kn),a=Kn.dot(Ii),l=Kn.dot(Nh),c=Ii.dot(Ii),h=Ii.dot(Nh),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(c*l-a*h)*d,p=(o*h-a*l)*d;return r.set(1-f-p,p,f)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,Li)===null?!1:Li.x>=0&&Li.y>=0&&Li.x+Li.y<=1}static getInterpolation(t,e,n,i,r,o,a,l){return this.getBarycoord(t,e,n,i,Li)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Li.x),l.addScaledVector(o,Li.y),l.addScaledVector(a,Li.z),l)}static getInterpolatedAttribute(t,e,n,i,r,o){return Bh.setScalar(0),kh.setScalar(0),zh.setScalar(0),Bh.fromBufferAttribute(t,e),kh.fromBufferAttribute(t,n),zh.fromBufferAttribute(t,i),o.setScalar(0),o.addScaledVector(Bh,r.x),o.addScaledVector(kh,r.y),o.addScaledVector(zh,r.z),o}static isFrontFacing(t,e,n,i){return Kn.subVectors(n,e),Ii.subVectors(t,e),Kn.cross(Ii).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Kn.subVectors(this.c,this.b),Ii.subVectors(this.a,this.b),Kn.cross(Ii).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return s.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return s.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,r){return s.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}containsPoint(t){return s.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return s.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,r=this.c,o,a;tr.subVectors(i,n),er.subVectors(r,n),Uh.subVectors(t,n);let l=tr.dot(Uh),c=er.dot(Uh);if(l<=0&&c<=0)return e.copy(n);Fh.subVectors(t,i);let h=tr.dot(Fh),u=er.dot(Fh);if(h>=0&&u<=h)return e.copy(i);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),e.copy(n).addScaledVector(tr,o);Oh.subVectors(t,r);let f=tr.dot(Oh),p=er.dot(Oh);if(p>=0&&f<=p)return e.copy(r);let x=f*c-l*p;if(x<=0&&c>=0&&p<=0)return a=c/(c-p),e.copy(n).addScaledVector(er,a);let m=h*p-f*u;if(m<=0&&u-h>=0&&f-p>=0)return Of.subVectors(r,i),a=(u-h)/(u-h+(f-p)),e.copy(i).addScaledVector(Of,a);let g=1/(m+x+d);return o=x*g,a=d*g,e.copy(n).addScaledVector(tr,o).addScaledVector(er,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},ti=class{constructor(t=new L(1/0,1/0,1/0),e=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Qn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Qn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Qn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Qn):Qn.fromBufferAttribute(r,o),Qn.applyMatrix4(t.matrixWorld),this.expandByPoint(Qn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ra.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ra.copy(n.boundingBox)),Ra.applyMatrix4(t.matrixWorld),this.union(Ra)}let i=t.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Qn),Qn.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Kr),Pa.subVectors(this.max,Kr),nr.subVectors(t.a,Kr),ir.subVectors(t.b,Kr),sr.subVectors(t.c,Kr),!Vh(Zg,nr,ir,sr,Pa)))return!1;$i.subVectors(ir,nr),Ji.subVectors(sr,ir),ys.subVectors(nr,sr);let e=[0,-$i.z,$i.y,0,-Ji.z,Ji.y,0,-ys.z,ys.y,$i.z,0,-$i.x,Ji.z,0,-Ji.x,ys.z,0,-ys.x,-$i.y,$i.x,0,-Ji.y,Ji.x,0,-ys.y,ys.x,0];return Vh(e,nr,ir,sr,Pa)?(Ia.crossVectors($i,Ji),e=[Ia.x,Ia.y,Ia.z],Vh(e,nr,ir,sr,Pa)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Qn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Qn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Di[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Di[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Di[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Di[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Di[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Di[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Di[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Di[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Di),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Di=[new L,new L,new L,new L,new L,new L,new L,new L],Qn=new L,Ra=new ti,nr=new L,ir=new L,sr=new L,$i=new L,Ji=new L,ys=new L,Kr=new L,Pa=new L,Ia=new L,Ms=new L,Zg=[1,0,0,0,1,0,0,0,1];function Vh(s,t,e,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){Ms.fromArray(s,r);let a=i.x*Math.abs(Ms.x)+i.y*Math.abs(Ms.y)+i.z*Math.abs(Ms.z),l=t.dot(Ms),c=e.dot(Ms),h=n.dot(Ms);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var We=new L,La=new at,$g=0,Be=class extends _i{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:$g++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Hp,this.updateRanges=[],this.gpuType=yn,this.version=0,this._normalizationScale=t!==void 0?Ou(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)La.fromBufferAttribute(this,e),La.applyMatrix3(t),this.setXY(e,La.x,La.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)We.fromBufferAttribute(this,e),We.applyMatrix3(t),this.setXYZ(e,We.x,We.y,We.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)We.fromBufferAttribute(this,e),We.applyMatrix4(t),this.setXYZ(e,We.x,We.y,We.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)We.fromBufferAttribute(this,e),We.applyNormalMatrix(t),this.setXYZ(e,We.x,We.y,We.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)We.fromBufferAttribute(this,e),We.transformDirection(t),this.setXYZ(e,We.x,We.y,We.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Zp(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):$p(t,this.array)}};var Fi=class extends Be{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var _o=class extends Be{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Ot=class extends Be{constructor(t,e,n){super(new Float32Array(t),e,n)}},Jg=new ti,Qr=new L,Gh=new L,ei=class{constructor(t=new L,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Jg.setFromPoints(t).getCenter(n);let i=0;for(let r=0,o=t.length;r<o;r++)i=Math.max(i,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Qr.subVectors(t,this.center);let e=Qr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(Qr,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Gh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Qr.copy(t.center).add(Gh)),this.expandByPoint(Qr.copy(t.center).sub(Gh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Kg=0,On=new qt,Hh=new Qe,rr=new L,An=new ti,jr=new ti,ui=new L,Da=new L,Na=new L,me=class s extends _i{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Kg++}),this.uuid=ls(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(yg(t)?_o:Fi)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Zt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return On.makeRotationFromQuaternion(t),this.applyMatrix4(On),this}rotateX(t){return On.makeRotationX(t),this.applyMatrix4(On),this}rotateY(t){return On.makeRotationY(t),this.applyMatrix4(On),this}rotateZ(t){return On.makeRotationZ(t),this.applyMatrix4(On),this}translate(t,e,n){return On.makeTranslation(t,e,n),this.applyMatrix4(On),this}scale(t,e,n){return On.makeScale(t,e,n),this.applyMatrix4(On),this}lookAt(t){return Hh.lookAt(t),Hh.updateMatrix(),this.applyMatrix4(Hh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(rr).negate(),this.translate(rr.x,rr.y,rr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let i=0,r=t.length;i<r;i++){let o=t[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Ot(n,3))}else{let n=Math.min(t.length,e.count);for(let i=0;i<n;i++){let r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&zt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ti);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Gt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let r=e[n];An.setFromBufferAttribute(r),this.morphTargetsRelative?(Da.addVectors(this.boundingBox.min,An.min),Na.addVectors(this.boundingBox.max,An.max),this.boundingBox.expandByPoint(Da),this.boundingBox.expandByPoint(Na)):(this.boundingBox.expandByPoint(An.min),this.boundingBox.expandByPoint(An.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Gt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ei);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Gt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(t){let n=this.boundingSphere.center;if(An.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];jr.setFromBufferAttribute(a),this.morphTargetsRelative?(Da.addVectors(An.min,jr.min),Na.addVectors(An.max,jr.max),An.expandByPoint(Da),An.expandByPoint(Na)):(An.expandByPoint(jr.min),An.expandByPoint(jr.max))}An.getCenter(n);let i=0;for(let r=0,o=t.count;r<o;r++)ui.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(ui));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)ui.fromBufferAttribute(a,c),l&&(rr.fromBufferAttribute(t,c),ui.add(rr)),i=Math.max(i,n.distanceToSquared(ui))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&Gt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Gt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,i=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new Be(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let C=0;C<n.count;C++)a[C]=new L,l[C]=new L;let h=new L,u=new L,d=new L,f=new at,p=new at,x=new at,m=new L,g=new L;function v(C,A,I){c[C]=c[A]=c[I]=1,h.fromBufferAttribute(n,C),u.fromBufferAttribute(n,A),d.fromBufferAttribute(n,I),f.fromBufferAttribute(r,C),p.fromBufferAttribute(r,A),x.fromBufferAttribute(r,I),u.sub(h),d.sub(h),p.sub(f),x.sub(f);let N=1/(p.x*x.y-x.x*p.y);isFinite(N)&&(m.copy(u).multiplyScalar(x.y).addScaledVector(d,-p.y).multiplyScalar(N),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-x.x).multiplyScalar(N),a[C].add(m),a[A].add(m),a[I].add(m),l[C].add(g),l[A].add(g),l[I].add(g))}let b=this.groups;b.length===0&&(b=[{start:0,count:t.count}]);for(let C=0,A=b.length;C<A;++C){let I=b[C],N=I.start,R=I.count;for(let D=N,F=Math.min(t.count,N+R);D<F;D+=3)v(t.getX(D+0),t.getX(D+1),t.getX(D+2))}let y=new L,M=new L,S=new L,_=new L;function w(C){S.fromBufferAttribute(i,C),_.copy(S);let A=a[C];y.copy(A),y.sub(S.multiplyScalar(S.dot(A))).normalize(),y.lengthSq()===0&&(Math.abs(_.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(_,y).normalize()),M.crossVectors(_,A);let N=M.dot(l[C])<0?-1:1;o.setXYZW(C,y.x,y.y,y.z,N)}for(let C=0,A=n.count;C<A;++C)c[C]&&w(C);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Be(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let i=new L,r=new L,o=new L,a=new L,l=new L,c=new L,h=new L,u=new L;if(t)for(let d=0,f=t.count;d<f;d+=3){let p=t.getX(d+0),x=t.getX(d+1),m=t.getX(d+2);i.fromBufferAttribute(e,p),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,m),h.subVectors(o,r),u.subVectors(i,r),h.cross(u),a.fromBufferAttribute(n,p),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,m),a.add(h),l.add(h),c.add(h),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)i.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),h.subVectors(o,r),u.subVectors(i,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)ui.fromBufferAttribute(t,e),ui.normalize(),t.setXYZ(e,ui.x,ui.y,ui.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,u=a.normalized,d=new c.constructor(l.length*h),f=0,p=0;for(let x=0,m=l.length;x<m;x++){a.isInterleavedBufferAttribute?f=l[x]*a.data.stride+a.offset:f=l[x]*h;for(let g=0;g<h;g++)d[p++]=c[f++]}return new Be(d,h,u)}if(this.index===null)return zt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new s,n=this.index.array,i=this.attributes;for(let a in i){let l=i[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=t(d,n);l.push(f)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let i={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(t.data))}h.length>0&&(i[l]=h,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let i=t.attributes;for(let c in i){let h=i[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Wh=new L,Qg=new L,jg=new Zt,jn=class{constructor(t=new L(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let i=Wh.subVectors(n,e).cross(Qg.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let i=t.delta(Wh),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(i,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||jg.getNormalMatrix(t),i=this.coplanarPoint(Wh).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},t_=0,ni=class extends _i{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:t_++}),this.uuid=ls(),this.name="",this.type="Material",this.blending=rs,this.side=yi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=gu,this.blendDst=Vo,this.blendEquation=Is,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ht(0,0,0),this.blendAlpha=0,this.depthFunc=ur,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Op,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=rl,this.stencilZFail=rl,this.stencilZPass=rl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){zt(`Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){zt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector2&&n&&n.isVector2||i&&i.isEuler&&n&&n.isEuler||i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=i(t.textures),o=i(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Ht().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new jn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new at().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new at().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Ni=new L,Xh=new L,Ua=new L,Fa=new L,xr=class{constructor(t=new L,e=new L(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ni)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Ni.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ni.copy(this.origin).addScaledVector(this.direction,e),Ni.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){Xh.copy(t).add(e).multiplyScalar(.5),Ua.copy(e).sub(t).normalize(),Fa.copy(this.origin).sub(Xh);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Ua),a=Fa.dot(this.direction),l=-Fa.dot(Ua),c=Fa.lengthSq(),h=Math.abs(1-o*o),u,d,f,p;if(h>0)if(u=o*l-a,d=o*a-l,p=r*h,u>=0)if(d>=-p)if(d<=p){let x=1/h;u*=x,d*=x,f=u*(u+o*d+2*a)+d*(o*u+d+2*l)+c}else d=r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d<=-p?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=p?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(Xh).addScaledVector(Ua,d),f}intersectSphere(t,e){if(t.radius<0)return null;Ni.subVectors(t.center,this.origin);let n=Ni.dot(this.direction),i=Ni.dot(Ni)-n*n,r=t.radius*t.radius;if(i>r)return null;let o=Math.sqrt(r-i),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,i=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,i=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),u>=0?(a=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(a=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),n>l||a>i)||((a>n||n!==n)&&(n=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,Ni)!==null}intersectTriangle(t,e,n,i,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,u=t.x-o.x,d=t.y-o.y,f=t.z-o.z,p=e.x-o.x,x=e.y-o.y,m=e.z-o.z,g=n.x-o.x,v=n.y-o.y,b=n.z-o.z,y=Math.abs(l),M=Math.abs(c),S=Math.abs(h),_,w,C,A,I,N,R,D,F,V,z,Y;if(y>=M&&y>=S?(C=l,N=u,F=p,Y=g,l>=0?(_=c,w=h,A=d,I=f,R=x,D=m,V=v,z=b):(_=h,w=c,A=f,I=d,R=m,D=x,V=b,z=v)):M>=S?(C=c,N=d,F=x,Y=v,c>=0?(_=h,w=l,A=f,I=u,R=m,D=p,V=b,z=g):(_=l,w=h,A=u,I=f,R=p,D=m,V=g,z=b)):(C=h,N=f,F=m,Y=b,h>=0?(_=l,w=c,A=u,I=d,R=p,D=x,V=g,z=v):(_=c,w=l,A=d,I=u,R=x,D=p,V=v,z=g)),C===0)return null;let O=_/C,q=w/C,j=1/C,ct=A-O*N,kt=I-q*N,$=R-O*F,gt=D-q*F,Et=V-O*Y,It=z-q*Y,lt=Et*gt-It*$,Ut=ct*It-kt*Et,de=$*kt-gt*ct;if(i){if(lt<0||Ut<0||de<0)return null}else if((lt<0||Ut<0||de<0)&&(lt>0||Ut>0||de>0))return null;let et=lt+Ut+de;if(et===0)return null;let ut=j*(lt*N+Ut*F+de*Y);return(et>0?ut<0:ut>0)?null:this.at(ut/et,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},vr=class extends ni{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ht(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xn,this.combine=Hl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Bf=new qt,Ss=new xr,Oa=new ei,kf=new L,Ba=new L,ka=new L,za=new L,zf=new L,Vf=new L,Gf=new L,Va=new at,Ga=new at,Ha=new at,qh=new he,Wa=new he,Hf=new L,Xa=new L,re=class extends Qe{constructor(t=new me,e=new vr){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let i=this.geometry,r=i.attributes[t],o=i.morphAttributes[t],a=i.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(o&&l){Wa.setScalar(0);for(let c=0,h=o.length;c<h;c++){let u=l[c];u!==0&&(qh.fromBufferAttribute(o[c],e),a?Wa.addScaledVector(qh,u):Wa.addScaledVector(qh.sub(n),u))}n.add(Wa)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Oa.copy(n.boundingSphere),Oa.applyMatrix4(r),Ss.copy(t.ray).recast(t.near),!(Oa.containsPoint(Ss.origin)===!1&&(Ss.intersectSphere(Oa,kf)===null||Ss.origin.distanceToSquared(kf)>(t.far-t.near)**2))&&(Bf.copy(r).invert(),Ss.copy(t.ray).applyMatrix4(Bf),!(n.boundingBox!==null&&Ss.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Ss)))}_computeIntersections(t,e,n){let i,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,x=d.length;p<x;p++){let m=d[p],g=o[m.materialIndex],v=Math.max(m.start,f.start),b=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let y=v,M=b;y<M;y+=3){let S=a.getX(y),_=a.getX(y+1),w=a.getX(y+2);i=qa(this,g,t,n,c,h,u,S,_,w),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{let p=Math.max(0,f.start),x=Math.min(a.count,f.start+f.count);for(let m=p,g=x;m<g;m+=3){let v=a.getX(m),b=a.getX(m+1),y=a.getX(m+2);i=qa(this,o,t,n,c,h,u,v,b,y),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,x=d.length;p<x;p++){let m=d[p],g=o[m.materialIndex],v=Math.max(m.start,f.start),b=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let y=v,M=b;y<M;y+=3){let S=y,_=y+1,w=y+2;i=qa(this,g,t,n,c,h,u,S,_,w),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{let p=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let m=p,g=x;m<g;m+=3){let v=m,b=m+1,y=m+2;i=qa(this,o,t,n,c,h,u,v,b,y),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}}};function e_(s,t,e,n,i,r,o,a){let l;if(t.side===en?l=n.intersectTriangle(o,r,i,!0,a):l=n.intersectTriangle(i,r,o,t.side===yi,a),l===null)return null;Xa.copy(a),Xa.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo(Xa);return c<e.near||c>e.far?null:{distance:c,point:Xa.clone(),object:s}}function qa(s,t,e,n,i,r,o,a,l,c){s.getVertexAttribute("position",a,Ba),s.getVertexAttribute("position",l,ka),s.getVertexAttribute("position",c,za);let h=e_(s,t,e,n,Ba,ka,za,Hf);if(h){let u=new L;go.getBarycoord(Hf,Ba,ka,za,u),i&&(s.getVertexAttribute("uv",a,Va),s.getVertexAttribute("uv",l,Ga),s.getVertexAttribute("uv",c,Ha),h.uv=new at().addScaledVector(Va,u.x).addScaledVector(Ga,u.y).addScaledVector(Ha,u.z)),r&&(s.getVertexAttribute("uv1",a,Va),s.getVertexAttribute("uv1",l,Ga),s.getVertexAttribute("uv1",c,Ha),h.uv1=new at().addScaledVector(Va,u.x).addScaledVector(Ga,u.y).addScaledVector(Ha,u.z)),o&&(s.getVertexAttribute("normal",a,zf),s.getVertexAttribute("normal",l,Vf),s.getVertexAttribute("normal",c,Gf),h.normal=new L().addScaledVector(zf,u.x).addScaledVector(Vf,u.y).addScaledVector(Gf,u.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new L,materialIndex:0};go.getNormal(Ba,ka,za,d.normal),h.face=d,h.barycoord=u}return h}var to=new he,Wf=new he,Xf=new he,qf=new he,eo=new he,Ya=new L,Yh=new ei,Yf=new qt,Zh=new xr,xo=class extends re{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=jh,this.bindMatrix=new qt,this.bindMatrixInverse=new qt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new ti),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Ya),this.boundingBox.expandByPoint(Ya)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new ei),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Ya),this.boundingSphere.expandByPoint(Ya)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}raycast(t,e){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Yh.copy(this.boundingSphere),Yh.applyMatrix4(i),t.ray.intersectsSphere(Yh)!==!1&&(Yf.copy(i).invert(),Zh.copy(t.ray).applyMatrix4(Yf),!(this.boundingBox!==null&&Zh.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,Zh)))}getVertexAttribute(t,e,n){return super.getVertexAttribute(t,e,n),t==="position"?this.applyBoneTransform(e,n):(t==="normal"||t==="tangent")&&(eo.set(n.x,n.y,n.z,0),this.applyBoneTransform(e,eo),n.x=eo.x,n.y=eo.y,n.z=eo.z),n}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new he,e=this.geometry.attributes.skinWeight;for(let n=0,i=e.count;n<i;n++){t.fromBufferAttribute(e,n);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===jh?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Dp?this.bindMatrixInverse.copy(this.bindMatrix).invert():zt("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let n=this.skeleton,i=this.geometry;Wf.fromBufferAttribute(i.attributes.skinIndex,t),Xf.fromBufferAttribute(i.attributes.skinWeight,t),e.isVector4?(to.copy(e),e.set(0,0,0,0)):(to.set(e.x,e.y,e.z,1),e.set(0,0,0)),to.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let o=Xf.getComponent(r);if(o!==0){let a=Wf.getComponent(r);qf.copy(to).applyMatrix4(n.boneInverses[a]).applyMatrix4(n.bones[a].matrixWorld),e.addScaledVector(qf,o)}}return e.isVector4&&(e.w=to.w),e.applyMatrix4(this.bindMatrixInverse)}},yr=class extends Qe{constructor(){super(),this.isBone=!0,this.type="Bone"}},Mr=class extends fn{constructor(t=null,e=1,n=1,i,r,o,a,l,c=Le,h=Le,u,d){super(null,o,a,l,c,h,i,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Zf=new qt,n_=new qt,vo=class s{constructor(t=[],e=[]){this.uuid=ls(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){zt("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new qt)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let n=new qt;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let t=this.bones,e=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,o=t.length;r<o;r++){let a=t[r]?t[r].matrixWorld:n_;Zf.multiplyMatrices(a,e[r]),Zf.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new s(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let n=new Mr(e,t,t,Vn,yn);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){let i=this.bones[e];if(i.name===t)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,i=t.bones.length;n<i;n++){let r=t.bones[n],o=e[r];o===void 0&&(zt("Skeleton: No bone found with UUID:",r),o=new yr),this.bones.push(o),this.boneInverses.push(new qt().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){let t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,n=this.boneInverses;for(let i=0,r=e.length;i<r;i++){let o=e[i];t.bones.push(o.uuid);let a=n[i];t.boneInverses.push(a.toArray())}return t}},xi=class extends Be{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},or=new qt,$f=new qt,Za=[],Jf=new ti,i_=new qt,no=new re,io=new ei,ws=class extends re{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new xi(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,i_)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ti),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,or),Jf.copy(t.boundingBox).applyMatrix4(or),this.boundingBox.union(Jf)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ei),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,or),io.copy(t.boundingSphere).applyMatrix4(or),this.boundingSphere.union(io)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(t,e){let n=this.matrixWorld,i=this.count;if(no.geometry=this.geometry,no.material=this.material,no.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),io.copy(this.boundingSphere),io.applyMatrix4(n),t.ray.intersectsSphere(io)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,or),$f.multiplyMatrices(n,or),no.matrixWorld=$f,no.raycast(t,Za);for(let o=0,a=Za.length;o<a;o++){let l=Za[o];l.instanceId=r,l.object=this,e.push(l)}Za.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new xi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Mr(new Float32Array(i*this.count),i,this.count,Zl,yn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=i*t;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},bs=new ei,s_=new at(.5,.5),$a=new L,Qi=class{constructor(t=new jn,e=new jn,n=new jn,i=new jn,r=new jn,o=new jn){this.planes=[t,e,n,i,r,o]}set(t,e,n,i,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Bn,n=!1){let i=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],u=r[5],d=r[6],f=r[7],p=r[8],x=r[9],m=r[10],g=r[11],v=r[12],b=r[13],y=r[14],M=r[15];if(i[0].setComponents(c-o,f-h,g-p,M-v).normalize(),i[1].setComponents(c+o,f+h,g+p,M+v).normalize(),i[2].setComponents(c+a,f+u,g+x,M+b).normalize(),i[3].setComponents(c-a,f-u,g-x,M-b).normalize(),n)i[4].setComponents(l,d,m,y).normalize(),i[5].setComponents(c-l,f-d,g-m,M-y).normalize();else if(i[4].setComponents(c-l,f-d,g-m,M-y).normalize(),e===Bn)i[5].setComponents(c+l,f+d,g+m,M+y).normalize();else if(e===fr)i[5].setComponents(l,d,m,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),bs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),bs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(bs)}intersectsSprite(t){bs.center.set(0,0,0);let e=s_.distanceTo(t.center);return bs.radius=.7071067811865476+e,bs.applyMatrix4(t.matrixWorld),this.intersectsSphere(bs)}intersectsSphere(t){let e=this.planes,n=t.center,i=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let i=e[n];if($a.x=i.normal.x>0?t.max.x:t.min.x,$a.y=i.normal.y>0?t.max.y:t.min.y,$a.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint($a)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Kf=new qt,xl=class s{constructor(){this.coordinateSystem=Bn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let i=0;i<e.length;i++){let r=e[i];Kf.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[i]===void 0&&(n[i]=new Qi),n[i].setFromProjectionMatrix(Kf,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let i=0;i<t._count;i++)e[i]===void 0&&(e[i]=new Qi),e[i].copy(n[i]);return this._count=t._count,this}clone(){return new s().copy(this)}};var Oi=class extends ni{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ht(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Qf=new qt,su=new xr,Ja=new ei,Ka=new L,ji=class extends Qe{constructor(t=new me,e=new Oi){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ja.copy(n.boundingSphere),Ja.applyMatrix4(i),Ja.radius+=r,t.ray.intersectsSphere(Ja)===!1)return;Qf.copy(i).invert(),su.copy(t.ray).applyMatrix4(Qf);let a=r/i.getMaxScaleOnAxis(),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){let d=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let p=d,x=f;p<x;p++){let m=c.getX(p);Ka.fromBufferAttribute(u,m),jf(Ka,m,l,i,t,e,this)}}else{let d=Math.max(0,o.start),f=Math.min(u.count,o.start+o.count);for(let p=d,x=f;p<x;p++)Ka.fromBufferAttribute(u,p),jf(Ka,p,l,i,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function jf(s,t,e,n,i,r,o){let a=su.distanceSqToPoint(s);if(a<e){let l=new L;su.closestPointToPoint(s,l),l.applyMatrix4(n);let c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var yo=class extends fn{constructor(t=[],e=zi,n,i,r,o,a,l,c,h){super(t,e,n,i,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Rn=class extends fn{constructor(t,e,n,i,r,o,a,l,c){super(t,e,n,i,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Bi=class extends fn{constructor(t,e,n=si,i,r,o,a=Le,l=Le,c,h=gi,u=1){if(h!==gi&&h!==Si)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:u};super(d,i,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new gr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Mo=class extends Bi{constructor(t,e=si,n=zi,i,r,o=Le,a=Le,l,c=gi){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,n,i,r,o,a,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},So=class extends fn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},pn=class s extends me{constructor(t=1,e=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};let a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],d=0,f=0;p("z","y","x",-1,-1,n,e,t,o,r,0),p("z","y","x",1,-1,n,e,-t,o,r,1),p("x","z","y",1,1,t,n,e,i,o,2),p("x","z","y",1,-1,t,n,-e,i,o,3),p("x","y","z",1,-1,t,e,n,i,r,4),p("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new Ot(c,3)),this.setAttribute("normal",new Ot(h,3)),this.setAttribute("uv",new Ot(u,2));function p(x,m,g,v,b,y,M,S,_,w,C){let A=y/_,I=M/w,N=y/2,R=M/2,D=S/2,F=_+1,V=w+1,z=0,Y=0,O=new L;for(let q=0;q<V;q++){let j=q*I-R;for(let ct=0;ct<F;ct++){let kt=ct*A-N;O[x]=kt*v,O[m]=j*b,O[g]=D,c.push(O.x,O.y,O.z),O[x]=0,O[m]=0,O[g]=S>0?1:-1,h.push(O.x,O.y,O.z),u.push(ct/_),u.push(1-q/w),z+=1}}for(let q=0;q<w;q++)for(let j=0;j<_;j++){let ct=d+j+F*q,kt=d+j+F*(q+1),$=d+(j+1)+F*(q+1),gt=d+(j+1)+F*q;l.push(ct,kt,gt),l.push(kt,$,gt),Y+=6}a.addGroup(f,Y,C),f+=Y,d+=z}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var bo=class s extends me{constructor(t=1,e=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new L,h=new at;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){let f=n+u/e*i;c.x=t*Math.cos(f),c.y=t*Math.sin(f),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[d]/t+1)/2,h.y=(o[d+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Ot(o,3)),this.setAttribute("normal",new Ot(a,3)),this.setAttribute("uv",new Ot(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Sr=class s extends me{constructor(t=1,e=1,n=1,i=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;i=Math.floor(i),r=Math.floor(r);let h=[],u=[],d=[],f=[],p=0,x=[],m=n/2,g=0;v(),o===!1&&(t>0&&b(!0),e>0&&b(!1)),this.setIndex(h),this.setAttribute("position",new Ot(u,3)),this.setAttribute("normal",new Ot(d,3)),this.setAttribute("uv",new Ot(f,2));function v(){let y=new L,M=new L,S=0,_=(e-t)/n;for(let w=0;w<=r;w++){let C=[],A=w/r,I=A*(e-t)+t;for(let N=0;N<=i;N++){let R=N/i,D=R*l+a,F=Math.sin(D),V=Math.cos(D);M.x=I*F,M.y=-A*n+m,M.z=I*V,u.push(M.x,M.y,M.z),y.set(F,_,V).normalize(),d.push(y.x,y.y,y.z),f.push(R,1-A),C.push(p++)}x.push(C)}for(let w=0;w<i;w++)for(let C=0;C<r;C++){let A=x[C][w],I=x[C+1][w],N=x[C+1][w+1],R=x[C][w+1];(t>0||C!==0)&&(h.push(A,I,R),S+=3),(e>0||C!==r-1)&&(h.push(I,N,R),S+=3)}c.addGroup(g,S,0),g+=S}function b(y){let M=p,S=new at,_=new L,w=0,C=y===!0?t:e,A=y===!0?1:-1;for(let N=1;N<=i;N++)u.push(0,m*A,0),d.push(0,A,0),f.push(.5,.5),p++;let I=p;for(let N=0;N<=i;N++){let D=N/i*l+a,F=Math.cos(D),V=Math.sin(D);_.x=C*V,_.y=m*A,_.z=C*F,u.push(_.x,_.y,_.z),d.push(0,A,0),S.x=F*.5+.5,S.y=V*.5*A+.5,f.push(S.x,S.y),p++}for(let N=0;N<i;N++){let R=M+N,D=I+N;y===!0?h.push(D,D+1,R):h.push(D+1,D,R),w+=3}c.addGroup(g,w,y===!0?1:2),g+=w}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},wo=class s extends Sr{constructor(t=1,e=1,n=32,i=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,i,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new s(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Pn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){zt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,i=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(i),e.push(r),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),i=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(i=Math.floor(a+(l-a)/2),c=n[i]-o,c<0)a=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===o)return i/(r-1);let h=n[i],d=n[i+1]-h,f=(o-h)/d;return(i+f)/(r-1)}getTangent(t,e){let i=t-1e-4,r=t+1e-4;i<0&&(i=0),r>1&&(r=1);let o=this.getPoint(i),a=this.getPoint(r),l=e||(o.isVector2?new at:new L);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new L,i=[],r=[],o=[],a=new L,l=new qt;for(let f=0;f<=t;f++){let p=f/t;i[f]=this.getTangentAt(p,new L)}r[0]=new L,o[0]=new L;let c=Number.MAX_VALUE,h=Math.abs(i[0].x),u=Math.abs(i[0].y),d=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],a),o[0].crossVectors(i[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(i[f-1],i[f]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(Kt(i[f-1].dot(i[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,p))}o[f].crossVectors(i[f],r[f])}if(e===!0){let f=Math.acos(Kt(r[0].dot(r[t]),-1,1));f/=t,i[0].dot(a.crossVectors(r[0],r[t]))>0&&(f=-f);for(let p=1;p<=t;p++)r[p].applyMatrix4(l.makeRotationAxis(i[p],f*p)),o[p].crossVectors(i[p],r[p])}return{tangents:i,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},br=class extends Pn{constructor(t=0,e=0,n=1,i=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new at){let n=e,i=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(o?r=0:r=i),this.aClockwise===!0&&!o&&(r===i?r=-i:r=r-i);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},vl=class extends br{constructor(t,e,n,i,r,o){super(t,e,n,n,i,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Bu(){let s=0,t=0,e=0,n=0;function i(r,o,a,l){s=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){i(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let d=(o-r)/c-(a-r)/(c+h)+(a-o)/h,f=(a-o)/h-(l-o)/(h+u)+(l-a)/u;d*=h,f*=h,i(o,a,d,f)},calc:function(r){let o=r*r,a=o*r;return s+t*r+e*o+n*a}}}var tp=new L,ep=new L,$h=new Bu,Jh=new Bu,Kh=new Bu,yl=class extends Pn{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new L){let n=e,i=this.points,r=i.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=i[(a-1)%r]:(ep.subVectors(i[0],i[1]).add(i[0]),c=ep);let u=i[a%r],d=i[(a+1)%r];if(this.closed||a+2<r?h=i[(a+2)%r]:(tp.subVectors(i[r-1],i[r-2]).add(i[r-1]),h=tp),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(u),f),x=Math.pow(u.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(h),f);x<1e-4&&(x=1),p<1e-4&&(p=x),m<1e-4&&(m=x),$h.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,p,x,m),Jh.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,p,x,m),Kh.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,p,x,m)}else this.curveType==="catmullrom"&&($h.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),Jh.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),Kh.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set($h.calc(l),Jh.calc(l),Kh.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new L().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function np(s,t,e,n,i){let r=(n-t)*.5,o=(i-e)*.5,a=s*s,l=s*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*s+e}function r_(s,t){let e=1-s;return e*e*t}function o_(s,t){return 2*(1-s)*s*t}function a_(s,t){return s*s*t}function ao(s,t,e,n){return r_(s,t)+o_(s,e)+a_(s,n)}function l_(s,t){let e=1-s;return e*e*e*t}function c_(s,t){let e=1-s;return 3*e*e*s*t}function h_(s,t){return 3*(1-s)*s*s*t}function u_(s,t){return s*s*s*t}function lo(s,t,e,n,i){return l_(s,t)+c_(s,e)+h_(s,n)+u_(s,i)}var To=class extends Pn{constructor(t=new at,e=new at,n=new at,i=new at){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new at){let n=e,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(lo(t,i.x,r.x,o.x,a.x),lo(t,i.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ml=class extends Pn{constructor(t=new L,e=new L,n=new L,i=new L){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new L){let n=e,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(lo(t,i.x,r.x,o.x,a.x),lo(t,i.y,r.y,o.y,a.y),lo(t,i.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ao=class extends Pn{constructor(t=new at,e=new at){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new at){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new at){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Sl=class extends Pn{constructor(t=new L,e=new L){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new L){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new L){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Eo=class extends Pn{constructor(t=new at,e=new at,n=new at){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new at){let n=e,i=this.v0,r=this.v1,o=this.v2;return n.set(ao(t,i.x,r.x,o.x),ao(t,i.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},bl=class extends Pn{constructor(t=new L,e=new L,n=new L){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new L){let n=e,i=this.v0,r=this.v1,o=this.v2;return n.set(ao(t,i.x,r.x,o.x),ao(t,i.y,r.y,o.y),ao(t,i.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Co=class extends Pn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new at){let n=e,i=this.points,r=(i.length-1)*t,o=Math.floor(r),a=r-o,l=i[o===0?o:o-1],c=i[o],h=i[o>i.length-2?i.length-1:o+1],u=i[o>i.length-3?i.length-1:o+2];return n.set(np(a,l.x,c.x,h.x,u.x),np(a,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new at().fromArray(i))}return this}},ru=Object.freeze({__proto__:null,ArcCurve:vl,CatmullRomCurve3:yl,CubicBezierCurve:To,CubicBezierCurve3:Ml,EllipseCurve:br,LineCurve:Ao,LineCurve3:Sl,QuadraticBezierCurve:Eo,QuadraticBezierCurve3:bl,SplineCurve:Co}),wl=class extends Pn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ru[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),i=this.getCurveLengths(),r=0;for(;r<i.length;){if(i[r]>=n){let o=i[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let i=0,r=this.curves;i<r.length;i++){let o=r[i],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(new ru[i.type]().fromJSON(i))}return this.cacheLengths=null,this}},Ro=class extends wl{constructor(t){super(),this.type="Path",this.currentPoint=new at,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Ao(this.currentPoint.clone(),new at(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){let r=new Eo(this.currentPoint.clone(),new at(t,e),new at(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,r,o){let a=new To(this.currentPoint.clone(),new at(t,e),new at(n,i),new at(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Co(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,i,r,o),this}absarc(t,e,n,i,r,o){return this.absellipse(t,e,n,n,i,r,o),this}ellipse(t,e,n,i,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,i,r,o,a,l),this}absellipse(t,e,n,i,r,o,a,l){let c=new br(t,e,n,i,r,o,a,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},vi=class extends Ro{constructor(t){super(t),this.uuid=ls(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,i=this.holes.length;n<i;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let i=this.holes[e];t.holes.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(new Ro().fromJSON(i))}return this}};function d_(s,t,e=2){let n=t&&t.length,i=n?t[0]*e:s.length,r=Kp(s,0,i,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=__(s,t,r,e)),s.length>80*e){a=s[0],l=s[1];let h=a,u=l;for(let d=e;d<i;d+=e){let f=s[d],p=s[d+1];f<a&&(a=f),p<l&&(l=p),f>h&&(h=f),p>u&&(u=p)}c=Math.max(h-a,u-l),c=c!==0?32767/c:0}return Po(r,o,e,a,l,c,0),o}function Kp(s,t,e,n,i){let r;if(i===C_(s,t,e,n)>0)for(let o=t;o<e;o+=n)r=ip(o/n|0,s[o],s[o+1],r);else for(let o=e-n;o>=t;o-=n)r=ip(o/n|0,s[o],s[o+1],r);return r&&wr(r,r.next)&&(Lo(r),r=r.next),r}function Ts(s,t){if(!s)return s;t||(t=s);let e=s,n;do if(n=!1,!e.steiner&&(wr(e,e.next)||Ie(e.prev,e,e.next)===0)){if(Lo(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Po(s,t,e,n,i,r,o){if(!s)return;!o&&r&&S_(s,n,i,r);let a=s;for(;s.prev!==s.next;){let l=s.prev,c=s.next;if(r?p_(s,n,i,r):f_(s)){t.push(l.i,s.i,c.i),Lo(s),s=c.next,a=c.next;continue}if(s=c,s===a){o?o===1?(s=m_(Ts(s),t),Po(s,t,e,n,i,r,2)):o===2&&g_(s,t,e,n,i,r):Po(Ts(s),t,e,n,i,r,1);break}}}function f_(s){let t=s.prev,e=s,n=s.next;if(Ie(t,e,n)>=0)return!1;let i=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,h=Math.min(i,r,o),u=Math.min(a,l,c),d=Math.max(i,r,o),f=Math.max(a,l,c),p=n.next;for(;p!==t;){if(p.x>=h&&p.x<=d&&p.y>=u&&p.y<=f&&so(i,a,r,l,o,c,p.x,p.y)&&Ie(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function p_(s,t,e,n){let i=s.prev,r=s,o=s.next;if(Ie(i,r,o)>=0)return!1;let a=i.x,l=r.x,c=o.x,h=i.y,u=r.y,d=o.y,f=Math.min(a,l,c),p=Math.min(h,u,d),x=Math.max(a,l,c),m=Math.max(h,u,d),g=ou(f,p,t,e,n),v=ou(x,m,t,e,n),b=s.prevZ,y=s.nextZ;for(;b&&b.z>=g&&y&&y.z<=v;){if(b.x>=f&&b.x<=x&&b.y>=p&&b.y<=m&&b!==i&&b!==o&&so(a,h,l,u,c,d,b.x,b.y)&&Ie(b.prev,b,b.next)>=0||(b=b.prevZ,y.x>=f&&y.x<=x&&y.y>=p&&y.y<=m&&y!==i&&y!==o&&so(a,h,l,u,c,d,y.x,y.y)&&Ie(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;b&&b.z>=g;){if(b.x>=f&&b.x<=x&&b.y>=p&&b.y<=m&&b!==i&&b!==o&&so(a,h,l,u,c,d,b.x,b.y)&&Ie(b.prev,b,b.next)>=0)return!1;b=b.prevZ}for(;y&&y.z<=v;){if(y.x>=f&&y.x<=x&&y.y>=p&&y.y<=m&&y!==i&&y!==o&&so(a,h,l,u,c,d,y.x,y.y)&&Ie(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function m_(s,t){let e=s;do{let n=e.prev,i=e.next.next;!wr(n,i)&&jp(n,e,e.next,i)&&Io(n,i)&&Io(i,n)&&(t.push(n.i,e.i,i.i),Lo(e),Lo(e.next),e=s=i),e=e.next}while(e!==s);return Ts(e)}function g_(s,t,e,n,i,r){let o=s;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&T_(o,a)){let l=t0(o,a);o=Ts(o,o.next),l=Ts(l,l.next),Po(o,t,e,n,i,r,0),Po(l,t,e,n,i,r,0);return}a=a.next}o=o.next}while(o!==s)}function __(s,t,e,n){let i=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*n,l=r<o-1?t[r+1]*n:s.length,c=Kp(s,a,l,n,!1);c===c.next&&(c.steiner=!0),i.push(w_(c))}i.sort(x_);for(let r=0;r<i.length;r++)e=v_(i[r],e);return e}function x_(s,t){let e=s.x-t.x;if(e===0&&(e=s.y-t.y,e===0)){let n=(s.next.y-s.y)/(s.next.x-s.x),i=(t.next.y-t.y)/(t.next.x-t.x);e=n-i}return e}function v_(s,t){let e=y_(s,t);if(!e)return t;let n=t0(e,s);return Ts(n,n.next),Ts(e,e.next)}function y_(s,t){let e=t,n=s.x,i=s.y,r=-1/0,o;if(wr(s,e))return e;do{if(wr(s,e.next))return e.next;if(i<=e.y&&i>=e.next.y&&e.next.y!==e.y){let u=e.x+(i-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=n&&u>r&&(r=u,o=e.x<e.next.x?e:e.next,u===n))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;e=o;do{if(n>=e.x&&e.x>=l&&n!==e.x&&Qp(i<c?n:r,i,l,c,i<c?r:n,i,e.x,e.y)){let u=Math.abs(i-e.y)/(n-e.x);Io(e,s)&&(u<h||u===h&&(e.x>o.x||e.x===o.x&&M_(o,e)))&&(o=e,h=u)}e=e.next}while(e!==a);return o}function M_(s,t){return Ie(s.prev,s,t.prev)<0&&Ie(t.next,s,s.next)<0}function S_(s,t,e,n){let i=s;do i.z===0&&(i.z=ou(i.x,i.y,t,e,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,b_(i)}function b_(s){let t,e=1;do{let n=s,i;s=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(i=n,n=n.nextZ,a--):(i=o,o=o.nextZ,l--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;n=o}r.nextZ=null,e*=2}while(t>1);return s}function ou(s,t,e,n,i){return s=(s-e)*i|0,t=(t-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,s|t<<1}function w_(s){let t=s,e=s;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==s);return e}function Qp(s,t,e,n,i,r,o,a){return(i-o)*(t-a)>=(s-o)*(r-a)&&(s-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(i-o)*(n-a)}function so(s,t,e,n,i,r,o,a){return!(s===o&&t===a)&&Qp(s,t,e,n,i,r,o,a)}function T_(s,t){return s.next.i!==t.i&&s.prev.i!==t.i&&!A_(s,t)&&(Io(s,t)&&Io(t,s)&&E_(s,t)&&(Ie(s.prev,s,t.prev)||Ie(s,t.prev,t))||wr(s,t)&&Ie(s.prev,s,s.next)>0&&Ie(t.prev,t,t.next)>0)}function Ie(s,t,e){return(t.y-s.y)*(e.x-t.x)-(t.x-s.x)*(e.y-t.y)}function wr(s,t){return s.x===t.x&&s.y===t.y}function jp(s,t,e,n){let i=ja(Ie(s,t,e)),r=ja(Ie(s,t,n)),o=ja(Ie(e,n,s)),a=ja(Ie(e,n,t));return!!(i!==r&&o!==a||i===0&&Qa(s,e,t)||r===0&&Qa(s,n,t)||o===0&&Qa(e,s,n)||a===0&&Qa(e,t,n))}function Qa(s,t,e){return t.x<=Math.max(s.x,e.x)&&t.x>=Math.min(s.x,e.x)&&t.y<=Math.max(s.y,e.y)&&t.y>=Math.min(s.y,e.y)}function ja(s){return s>0?1:s<0?-1:0}function A_(s,t){let e=s;do{if(e.i!==s.i&&e.next.i!==s.i&&e.i!==t.i&&e.next.i!==t.i&&jp(e,e.next,s,t))return!0;e=e.next}while(e!==s);return!1}function Io(s,t){return Ie(s.prev,s,s.next)<0?Ie(s,t,s.next)>=0&&Ie(s,s.prev,t)>=0:Ie(s,t,s.prev)<0||Ie(s,s.next,t)<0}function E_(s,t){let e=s,n=!1,i=(s.x+t.x)/2,r=(s.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&i<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==s);return n}function t0(s,t){let e=au(s.i,s.x,s.y),n=au(t.i,t.x,t.y),i=s.next,r=t.prev;return s.next=t,t.prev=s,e.next=i,i.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function ip(s,t,e,n){let i=au(s,t,e);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function Lo(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function au(s,t,e){return{i:s,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function C_(s,t,e,n){let i=0;for(let r=t,o=e-n;r<e;r+=n)i+=(s[o]-s[r])*(s[r+1]+s[o+1]),o=r;return i}var lu=class{static triangulate(t,e,n=2){return d_(t,e,n)}},mi=class s{static area(t){let e=t.length,n=0;for(let i=e-1,r=0;r<e;i=r++)n+=t[i].x*t[r].y-t[r].x*t[i].y;return n*.5}static isClockWise(t){return s.area(t)<0}static triangulateShape(t,e){let n=[],i=[],r=[];sp(t),rp(n,t);let o=t.length;e.forEach(sp);for(let l=0;l<e.length;l++)i.push(o),o+=e[l].length,rp(n,e[l]);let a=lu.triangulate(n,i);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function sp(s){let t=s.length;t>2&&s[t-1].equals(s[0])&&s.pop()}function rp(s,t){for(let e=0;e<t.length;e++)s.push(t[e].x),s.push(t[e].y)}var Tr=class s extends me{constructor(t=new vi([new at(.5,.5),new at(-.5,.5),new at(-.5,-.5),new at(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,i=[],r=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new Ot(i,3)),this.setAttribute("uv",new Ot(r,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:f-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,g=e.extrudePath,v=e.UVGenerator!==void 0?e.UVGenerator:R_,b,y=!1,M,S,_,w;if(g){b=g.getSpacedPoints(h),y=!0,d=!1;let X=g.isCatmullRomCurve3?g.closed:!1;M=g.computeFrenetFrames(h,X),S=new L,_=new L,w=new L}d||(m=0,f=0,p=0,x=0);let C=a.extractPoints(c),A=C.shape,I=C.holes;!mi.isClockWise(A)&&(A=A.reverse());for(let X=0,rt=I.length;X<rt;X++){let ot=I[X];mi.isClockWise(ot)&&(I[X]=ot.reverse())}function R(X){let ot=10000000000000001e-36,ht=X[0];for(let ft=1;ft<=X.length;ft++){let Lt=ft%X.length,Ft=X[Lt],jt=Ft.x-ht.x,ne=Ft.y-ht.y,ce=jt*jt+ne*ne,k=Math.max(Math.abs(Ft.x),Math.abs(Ft.y),Math.abs(ht.x),Math.abs(ht.y)),Ve=ot*k*k;if(ce<=Ve){X.splice(Lt,1),ft--;continue}ht=Ft}}R(A),I.forEach(R);let D=I.length,F=A;for(let X=0;X<D;X++){let rt=I[X];A=A.concat(rt)}function V(X,rt,ot){return rt||Gt("ExtrudeGeometry: vec does not exist"),X.clone().addScaledVector(rt,ot)}let z=A.length;function Y(X,rt,ot){let ht,ft,Lt,Ft=X.x-rt.x,jt=X.y-rt.y,ne=ot.x-X.x,ce=ot.y-X.y,k=Ft*Ft+jt*jt,Ve=Ft*ce-jt*ne;if(Math.abs(Ve)>Number.EPSILON){let te=Math.sqrt(k),xe=Math.sqrt(ne*ne+ce*ce),pt=rt.x-jt/te,Ue=rt.y+Ft/te,Vt=ot.x-ce/xe,Yt=ot.y+ne/xe,P=((Vt-pt)*ce-(Yt-Ue)*ne)/(Ft*ce-jt*ne);ht=pt+Ft*P-X.x,ft=Ue+jt*P-X.y;let T=ht*ht+ft*ft;if(T<=2)return new at(ht,ft);Lt=Math.sqrt(T/2)}else{let te=!1;Ft>Number.EPSILON?ne>Number.EPSILON&&(te=!0):Ft<-Number.EPSILON?ne<-Number.EPSILON&&(te=!0):Math.sign(jt)===Math.sign(ce)&&(te=!0),te?(ht=-jt,ft=Ft,Lt=Math.sqrt(k)):(ht=Ft,ft=jt,Lt=Math.sqrt(k/2))}return new at(ht/Lt,ft/Lt)}let O=[];for(let X=0,rt=F.length,ot=rt-1,ht=X+1;X<rt;X++,ot++,ht++)ot===rt&&(ot=0),ht===rt&&(ht=0),O[X]=Y(F[X],F[ot],F[ht]);let q=[],j,ct=O.concat();for(let X=0,rt=D;X<rt;X++){let ot=I[X];j=[];for(let ht=0,ft=ot.length,Lt=ft-1,Ft=ht+1;ht<ft;ht++,Lt++,Ft++)Lt===ft&&(Lt=0),Ft===ft&&(Ft=0),j[ht]=Y(ot[ht],ot[Lt],ot[Ft]);q.push(j),ct=ct.concat(j)}let kt;if(m===0)kt=mi.triangulateShape(F,I);else{let X=[],rt=[];for(let ot=0;ot<m;ot++){let ht=ot/m,ft=f*Math.cos(ht*Math.PI/2),Lt=p*Math.sin(ht*Math.PI/2)+x;for(let Ft=0,jt=F.length;Ft<jt;Ft++){let ne=V(F[Ft],O[Ft],Lt);Ut(ne.x,ne.y,-ft),ht===0&&X.push(ne)}for(let Ft=0,jt=D;Ft<jt;Ft++){let ne=I[Ft];j=q[Ft];let ce=[];for(let k=0,Ve=ne.length;k<Ve;k++){let te=V(ne[k],j[k],Lt);Ut(te.x,te.y,-ft),ht===0&&ce.push(te)}ht===0&&rt.push(ce)}}kt=mi.triangulateShape(X,rt)}let $=kt.length,gt=p+x;for(let X=0;X<z;X++){let rt=d?V(A[X],ct[X],gt):A[X];y?(_.copy(M.normals[0]).multiplyScalar(rt.x),S.copy(M.binormals[0]).multiplyScalar(rt.y),w.copy(b[0]).add(_).add(S),Ut(w.x,w.y,w.z)):Ut(rt.x,rt.y,0)}for(let X=1;X<=h;X++)for(let rt=0;rt<z;rt++){let ot=d?V(A[rt],ct[rt],gt):A[rt];y?(_.copy(M.normals[X]).multiplyScalar(ot.x),S.copy(M.binormals[X]).multiplyScalar(ot.y),w.copy(b[X]).add(_).add(S),Ut(w.x,w.y,w.z)):Ut(ot.x,ot.y,u/h*X)}for(let X=m-1;X>=0;X--){let rt=X/m,ot=f*Math.cos(rt*Math.PI/2),ht=p*Math.sin(rt*Math.PI/2)+x;for(let ft=0,Lt=F.length;ft<Lt;ft++){let Ft=V(F[ft],O[ft],ht);Ut(Ft.x,Ft.y,u+ot)}for(let ft=0,Lt=I.length;ft<Lt;ft++){let Ft=I[ft];j=q[ft];for(let jt=0,ne=Ft.length;jt<ne;jt++){let ce=V(Ft[jt],j[jt],ht);y?Ut(ce.x,ce.y+b[h-1].y,b[h-1].x+ot):Ut(ce.x,ce.y,u+ot)}}}Et(),It();function Et(){let X=i.length/3;if(d){let rt=0,ot=z*rt;for(let ht=0;ht<$;ht++){let ft=kt[ht];de(ft[2]+ot,ft[1]+ot,ft[0]+ot)}rt=h+m*2,ot=z*rt;for(let ht=0;ht<$;ht++){let ft=kt[ht];de(ft[0]+ot,ft[1]+ot,ft[2]+ot)}}else{for(let rt=0;rt<$;rt++){let ot=kt[rt];de(ot[2],ot[1],ot[0])}for(let rt=0;rt<$;rt++){let ot=kt[rt];de(ot[0]+z*h,ot[1]+z*h,ot[2]+z*h)}}n.addGroup(X,i.length/3-X,0)}function It(){let X=i.length/3,rt=0;lt(F,rt),rt+=F.length;for(let ot=0,ht=I.length;ot<ht;ot++){let ft=I[ot];lt(ft,rt),rt+=ft.length}n.addGroup(X,i.length/3-X,1)}function lt(X,rt){let ot=X.length;for(;--ot>=0;){let ht=ot,ft=ot-1;ft<0&&(ft=X.length-1);for(let Lt=0,Ft=h+m*2;Lt<Ft;Lt++){let jt=z*Lt,ne=z*(Lt+1),ce=rt+ht+jt,k=rt+ft+jt,Ve=rt+ft+ne,te=rt+ht+ne;et(ce,k,Ve,te)}}}function Ut(X,rt,ot){l.push(X),l.push(rt),l.push(ot)}function de(X,rt,ot){ut(X),ut(rt),ut(ot);let ht=i.length/3,ft=v.generateTopUV(n,i,ht-3,ht-2,ht-1);Tt(ft[0]),Tt(ft[1]),Tt(ft[2])}function et(X,rt,ot,ht){ut(X),ut(rt),ut(ht),ut(rt),ut(ot),ut(ht);let ft=i.length/3,Lt=v.generateSideWallUV(n,i,ft-6,ft-3,ft-2,ft-1);Tt(Lt[0]),Tt(Lt[1]),Tt(Lt[3]),Tt(Lt[1]),Tt(Lt[2]),Tt(Lt[3])}function ut(X){i.push(l[X*3+0]),i.push(l[X*3+1]),i.push(l[X*3+2])}function Tt(X){r.push(X.x),r.push(X.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return P_(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new ru[i.type]().fromJSON(i)),new s(n,t.options)}},R_={generateTopUV:function(s,t,e,n,i){let r=t[e*3],o=t[e*3+1],a=t[n*3],l=t[n*3+1],c=t[i*3],h=t[i*3+1];return[new at(r,o),new at(a,l),new at(c,h)]},generateSideWallUV:function(s,t,e,n,i,r){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],u=t[n*3+2],d=t[i*3],f=t[i*3+1],p=t[i*3+2],x=t[r*3],m=t[r*3+1],g=t[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new at(o,1-l),new at(c,1-u),new at(d,1-p),new at(x,1-g)]:[new at(a,1-l),new at(h,1-u),new at(f,1-p),new at(m,1-g)]}};function P_(s,t,e){if(e.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){let r=s[n];e.shapes.push(r.uuid)}else e.shapes.push(s.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Do=class s extends me{constructor(t=[new at(0,-.5),new at(.5,0),new at(0,.5)],e=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:i},e=Math.floor(e),i=Kt(i,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/e,u=new L,d=new at,f=new L,p=new L,x=new L,m=0,g=0;for(let v=0;v<=t.length-1;v++)switch(v){case 0:m=t[v+1].x-t[v].x,g=t[v+1].y-t[v].y,f.x=g*1,f.y=-m,f.z=g*0,x.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:x.normalize(),l.push(x.x,x.y,x.z);break;default:m=t[v+1].x-t[v].x,g=t[v+1].y-t[v].y,f.x=g*1,f.y=-m,f.z=g*0,p.copy(f),f.x+=x.x,f.y+=x.y,f.z+=x.z,f.normalize(),l.push(f.x,f.y,f.z),x.copy(p)}for(let v=0;v<=e;v++){let b=n+v*h*i,y=Math.sin(b),M=Math.cos(b);for(let S=0;S<=t.length-1;S++){u.x=t[S].x*y,u.y=t[S].y,u.z=t[S].x*M,o.push(u.x,u.y,u.z),d.x=v/e,d.y=S/(t.length-1),a.push(d.x,d.y);let _=l[3*S+0]*y,w=l[3*S+1],C=l[3*S+0]*M;c.push(_,w,C)}}for(let v=0;v<e;v++)for(let b=0;b<t.length-1;b++){let y=b+v*t.length,M=y,S=y+t.length,_=y+t.length+1,w=y+1;r.push(M,S,w),r.push(_,w,S)}this.setIndex(r),this.setAttribute("position",new Ot(o,3)),this.setAttribute("uv",new Ot(a,2)),this.setAttribute("normal",new Ot(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.points,t.segments,t.phiStart,t.phiLength)}};var kn=class s extends me{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(i),c=a+1,h=l+1,u=t/a,d=e/l,f=[],p=[],x=[],m=[];for(let g=0;g<h;g++){let v=g*d-o;for(let b=0;b<c;b++){let y=b*u-r;p.push(y,-v,0),x.push(0,0,1),m.push(b/a),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let v=0;v<a;v++){let b=v+c*g,y=v+c*(g+1),M=v+1+c*(g+1),S=v+1+c*g;f.push(b,y,S),f.push(y,M,S)}this.setIndex(f),this.setAttribute("position",new Ot(p,3)),this.setAttribute("normal",new Ot(x,3)),this.setAttribute("uv",new Ot(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.widthSegments,t.heightSegments)}};var No=class s extends me{constructor(t=new vi([new at(0,.5),new at(-.5,-.5),new at(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],i=[],r=[],o=[],a=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new Ot(i,3)),this.setAttribute("normal",new Ot(r,3)),this.setAttribute("uv",new Ot(o,2));function c(h){let u=i.length/3,d=h.extractPoints(e),f=d.shape,p=d.holes;mi.isClockWise(f)===!1&&(f=f.reverse());for(let m=0,g=p.length;m<g;m++){let v=p[m];mi.isClockWise(v)===!0&&(p[m]=v.reverse())}let x=mi.triangulateShape(f,p);for(let m=0,g=p.length;m<g;m++){let v=p[m];f=f.concat(v)}for(let m=0,g=f.length;m<g;m++){let v=f[m];i.push(v.x,v.y,0),r.push(0,0,1),o.push(v.x,v.y)}for(let m=0,g=x.length;m<g;m++){let v=x[m],b=v[0]+u,y=v[1]+u,M=v[2]+u;n.push(b,y,M),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return I_(e,t)}static fromJSON(t,e){let n=[];for(let i=0,r=t.shapes.length;i<r;i++){let o=e[t.shapes[i]];n.push(o)}return new s(n,t.curveSegments)}};function I_(s,t){if(t.shapes=[],Array.isArray(s))for(let e=0,n=s.length;e<n;e++){let i=s[e];t.shapes.push(i.uuid)}else t.shapes.push(s.uuid);return t}var ts=class s extends me{constructor(t=1,e=32,n=16,i=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new L,d=new L,f=[],p=[],x=[],m=[];for(let g=0;g<=n;g++){let v=[],b=g/n,y=o+b*a,M=t*Math.cos(y),S=Math.sqrt(t*t-M*M),_=0;g===0&&o===0?_=.5/e:g===n&&l===Math.PI&&(_=-.5/e);for(let w=0;w<=e;w++){let C=w/e,A=i+C*r;u.x=-S*Math.cos(A),u.y=M,u.z=S*Math.sin(A),p.push(u.x,u.y,u.z),d.copy(u).normalize(),x.push(d.x,d.y,d.z),m.push(C+_,1-b),v.push(c++)}h.push(v)}for(let g=0;g<n;g++)for(let v=0;v<e;v++){let b=h[g][v+1],y=h[g][v],M=h[g+1][v],S=h[g+1][v+1];(g!==0||o>0)&&f.push(b,y,S),(g!==n-1||l<Math.PI)&&f.push(y,M,S)}this.setIndex(f),this.setAttribute("position",new Ot(p,3)),this.setAttribute("normal",new Ot(x,3)),this.setAttribute("uv",new Ot(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Uo=class s extends me{constructor(t=1,e=.4,n=12,i=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),i=Math.floor(i);let l=[],c=[],h=[],u=[],d=new L,f=new L,p=new L;for(let x=0;x<=n;x++){let m=o+x/n*a;for(let g=0;g<=i;g++){let v=g/i*r;f.x=(t+e*Math.cos(m))*Math.cos(v),f.y=(t+e*Math.cos(m))*Math.sin(v),f.z=e*Math.sin(m),c.push(f.x,f.y,f.z),d.x=t*Math.cos(v),d.y=t*Math.sin(v),p.subVectors(f,d).normalize(),h.push(p.x,p.y,p.z),u.push(g/i),u.push(x/n)}}for(let x=1;x<=n;x++)for(let m=1;m<=i;m++){let g=(i+1)*x+m-1,v=(i+1)*(x-1)+m-1,b=(i+1)*(x-1)+m,y=(i+1)*x+m;l.push(g,v,y),l.push(v,b,y)}this.setIndex(l),this.setAttribute("position",new Ot(c,3)),this.setAttribute("normal",new Ot(h,3)),this.setAttribute("uv",new Ot(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var As=class extends ni{constructor(t){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new Ht(0),this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.fog=t.fog,this}};function Fs(s){let t={};for(let e in s){t[e]={};for(let n in s[e]){let i=s[e][n];if(op(i))i.isRenderTargetTexture?(zt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone();else if(Array.isArray(i))if(op(i[0])){let r=[];for(let o=0,a=i.length;o<a;o++)r[o]=i[o].clone();t[e][n]=r}else t[e][n]=i.slice();else t[e][n]=i}}return t}function cn(s){let t={};for(let e=0;e<s.length;e++){let n=Fs(s[e]);for(let i in n)t[i]=n[i]}return t}function op(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function L_(s){let t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function ku(s){let t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:se.workingColorSpace}var e0={clone:Fs,merge:cn},D_=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,N_=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,zn=class extends ni{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=D_,this.fragmentShader=N_,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Fs(t.uniforms),this.uniformsGroups=L_(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let i in this.uniforms){let o=this.uniforms[i].value;o&&o.isTexture?e.uniforms[i]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[i]={type:"m4",value:o.toArray()}:e.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let i=t.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=e[i.value]||null;break;case"c":this.uniforms[n].value=new Ht().setHex(i.value);break;case"v2":this.uniforms[n].value=new at().fromArray(i.value);break;case"v3":this.uniforms[n].value=new L().fromArray(i.value);break;case"v4":this.uniforms[n].value=new he().fromArray(i.value);break;case"m3":this.uniforms[n].value=new Zt().fromArray(i.value);break;case"m4":this.uniforms[n].value=new qt().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Tl=class extends zn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},De=class extends ni{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ht(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ht(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ko,this.normalScale=new at(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Fo=class extends ni{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ht(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ht(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ko,this.normalScale=new at(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xn,this.combine=Hl,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Al=class extends ni{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Up,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},El=class extends ni{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function ar(s,t){return!s||s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function tl(s){return s!==void 0&&s.inTangents!==void 0&&s.outTangents!==void 0}var es=class{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<i)){for(let a=n+2;;){if(i===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=i,i=e[++n],t<i)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(i=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=t*i;for(let o=0;o!==i;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Cl=class extends es{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:eu,endingEnd:eu}}intervalChanged_(t,e,n){let i=this.parameterPositions,r=t-2,o=t+1,a=i[r],l=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case nu:r=t,a=2*e-n;break;case iu:r=i.length-2,a=e+i[r]-i[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case nu:o=t,l=2*n-e;break;case iu:o=1,l=n+i[1]-i[0];break;default:o=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-e)/(i-e),x=p*p,m=x*p,g=-d*m+2*d*x-d*p,v=(1+d)*m+(-1.5-2*d)*x+(-.5+d)*p+1,b=(-1-f)*m+(1.5+f)*x+.5*p,y=f*m-f*x;for(let M=0;M!==a;++M)r[M]=g*o[h+M]+v*o[c+M]+b*o[l+M]+y*o[u+M];return r}},Rl=class extends es{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(i-e),u=1-h;for(let d=0;d!==a;++d)r[d]=o[c+d]*u+o[l+d]*h;return r}},Pl=class extends es{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}},Il=class extends es{interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this.inTangents,u=this.outTangents;if(!h||!u){let p=(n-e)/(i-e),x=1-p;for(let m=0;m!==a;++m)r[m]=o[c+m]*x+o[l+m]*p;return r}let d=a*2,f=t-1;for(let p=0;p!==a;++p){let x=o[c+p],m=o[l+p],g=f*d+p*2,v=u[g],b=u[g+1],y=t*d+p*2,M=h[y],S=h[y+1],_=F_(n,e,v,M,i);r[p]=n0(_,x,b,S,m)}return r}};function n0(s,t,e,n,i){let r=1-s;return r*r*r*t+3*r*r*s*e+3*r*s*s*n+s*s*s*i}function U_(s,t,e,n,i){let r=1-s;return 3*r*r*(e-t)+6*r*s*(n-e)+3*s*s*(i-n)}function F_(s,t,e,n,i){let r=(s-t)/(i-t);for(let o=0;o<8;o++){let a=n0(r,t,e,n,i)-s;if(Math.abs(a)<1e-10)break;let l=U_(r,t,e,n,i);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var In=class{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=ar(e,this.TimeBufferType),this.values=ar(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:ar(t.times,Array),values:ar(t.values,Array)};let i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i),tl(t.settings)&&(n.settings={inTangents:ar(t.settings.inTangents,Array),outTangents:ar(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Pl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Rl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Cl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Il(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case co:e=this.InterpolantFactoryMethodDiscrete;break;case pl:e=this.InterpolantFactoryMethodLinear;break;case sl:e=this.InterpolantFactoryMethodSmooth;break;case tu:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return zt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return co;case this.InterpolantFactoryMethodLinear:return pl;case this.InterpolantFactoryMethodSmooth:return sl;case this.InterpolantFactoryMethodBezier:return tu}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t;tl(this.settings)&&(ap(this.settings.inTangents,t),ap(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t;tl(this.settings)&&(lp(this.settings.inTangents,t),lp(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,i=n.length,r=0,o=i-1;for(;r!==i&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==i){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Gt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,i=this.values,r=n.length;r===0&&(Gt("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){Gt("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){Gt("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(i!==void 0&&Sg(i))for(let a=0,l=i.length;a!==l;++a){let c=i[a];if(isNaN(c)){Gt("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===sl,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(i)l=!0;else{let u=a*n,d=u-n,f=u+n;for(let p=0;p!==n;++p){let x=e[u+p];if(x!==e[d+p]||x!==e[f+p]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let u=a*n,d=o*n;for(let f=0;f!==n;++f)e[d+f]=e[u+f]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,tl(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}};function ap(s,t){for(let e=0,n=s.length;e!==n;e+=2)s[e]+=t}function lp(s,t){for(let e=0,n=s.length;e!==n;e+=2)s[e]*=t}In.prototype.ValueTypeName="";In.prototype.TimeBufferType=Float32Array;In.prototype.ValueBufferType=Float32Array;In.prototype.DefaultInterpolation=pl;var ns=class extends In{constructor(t,e,n){super(t,e,n)}};ns.prototype.ValueTypeName="bool";ns.prototype.ValueBufferType=Array;ns.prototype.DefaultInterpolation=co;ns.prototype.InterpolantFactoryMethodLinear=void 0;ns.prototype.InterpolantFactoryMethodSmooth=void 0;var Ll=class extends In{constructor(t,e,n,i){super(t,e,n,i)}};Ll.prototype.ValueTypeName="color";var Dl=class extends In{constructor(t,e,n,i){super(t,e,n,i)}};Dl.prototype.ValueTypeName="number";var Nl=class extends es{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(i-e),c=t*a;for(let h=c+a;c!==h;c+=4)_e.slerpFlat(r,0,o,c-a,o,c,l);return r}},Oo=class extends In{constructor(t,e,n,i){super(t,e,n,i)}InterpolantFactoryMethodLinear(t){return new Nl(this.times,this.values,this.getValueSize(),t)}};Oo.prototype.ValueTypeName="quaternion";Oo.prototype.InterpolantFactoryMethodSmooth=void 0;var is=class extends In{constructor(t,e,n){super(t,e,n)}};is.prototype.ValueTypeName="string";is.prototype.ValueBufferType=Array;is.prototype.DefaultInterpolation=co;is.prototype.InterpolantFactoryMethodLinear=void 0;is.prototype.InterpolantFactoryMethodSmooth=void 0;var Ul=class extends In{constructor(t,e,n,i){super(t,e,n,i)}};Ul.prototype.ValueTypeName="vector";var Fl=class{constructor(t,e,n){let i=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&i.onStart!==void 0&&i.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,i.onProgress!==void 0&&i.onProgress(h,o,a),o===a&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],p=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},i0=new Fl,Ol=class{constructor(t){this.manager=t!==void 0?t:i0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,r){n.load(t,i,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Ol.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ar=class extends Qe{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ht(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},ki=class extends Ar{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Qe.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ht(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Qh=new qt,cp=new L,hp=new L,Bo=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new at(512,512),this.mapType=vn,this.map=null,this.mapPass=null,this.matrix=new qt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Qi,this._frameExtents=new at(1,1),this._viewportCount=1,this._viewports=[new he(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;cp.setFromMatrixPosition(t.matrixWorld),e.position.copy(cp),hp.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(hp),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,i){Qh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Qh,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=i?i.z/r.x:1,a=i?i.w/r.y:1,l=i?i.x/r.x:0,c=i?i.y/r.y:0;t.coordinateSystem===fr||t.reversedDepth?e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),e.multiply(Qh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},el=new L,nl=new _e,di=new L,ko=class extends Qe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new qt,this.projectionMatrix=new qt,this.projectionMatrixInverse=new qt,this.coordinateSystem=Bn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(el,nl,di),di.x===1&&di.y===1&&di.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(el,nl,di.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let i=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(el,nl,di),di.x===1&&di.y===1&&di.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(el,nl,di.set(1,1,1)).invert(),i}clone(){return new this.constructor().copy(this)}},Ki=new L,up=new at,dp=new at,Xe=class extends ko{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=mr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(ro*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return mr*2*Math.atan(Math.tan(ro*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Ki.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ki.x,Ki.y).multiplyScalar(-t/Ki.z),Ki.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ki.x,Ki.y).multiplyScalar(-t/Ki.z)}getViewSize(t,e){return this.getViewBounds(t,up,dp),e.subVectors(dp,up)}setViewOffset(t,e,n,i,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(ro*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,r=-.5*i,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*i/l,e-=o.offsetY*n/c,i*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var cu=class extends Bo{constructor(){super(new Xe(90,1,.5,500)),this.isPointLightShadow=!0}},Es=class extends Ar{constructor(t,e,n=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new cu}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},zo=class extends ko{constructor(t=-1,e=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-t,o=n+t,a=i+e,l=i-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},hu=class extends Bo{constructor(){super(new zo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ii=class extends Ar{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Qe.DEFAULT_UP),this.updateMatrix(),this.target=new Qe,this.shadow=new hu}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var lr=-90,cr=1,Er=class extends Qe{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Xe(lr,cr,t,e);i.layers=this.layers,this.add(i);let r=new Xe(lr,cr,t,e);r.layers=this.layers,this.add(r);let o=new Xe(lr,cr,t,e);o.layers=this.layers,this.add(o);let a=new Xe(lr,cr,t,e);a.layers=this.layers,this.add(a);let l=new Xe(lr,cr,t,e);l.layers=this.layers,this.add(l);let c=new Xe(lr,cr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,i,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===Bn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===fr)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=x,t.setRenderTarget(n,5,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Bl=class extends Xe{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var zu="\\[\\]\\.:\\/",O_=new RegExp("["+zu+"]","g"),Vu="[^"+zu+"]",B_="[^"+zu.replace("\\.","")+"]",k_=/((?:WC+[\/:])*)/.source.replace("WC",Vu),z_=/(WCOD+)?/.source.replace("WCOD",B_),V_=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Vu),G_=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Vu),H_=new RegExp("^"+k_+z_+V_+G_+"$"),W_=["material","materials","bones","map"],il=["__proto__","constructor","prototype"],uu=class{constructor(t,e,n){let i=n||we.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},we=class s{constructor(t,e,n){this.path=e,this.parsedPath=n||s.parseTrackName(e),this.node=s.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new s.Composite(t,e,n):new s(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(O_,"")}static parseTrackName(t){let e=H_.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);W_.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,i=e.propertyName,r=e.propertyIndex;if(t||(t=s.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){zt("PropertyBinding: No target node found for track: "+this.path+".");return}if(il.includes(n)||il.includes(e.objectIndex)||il.includes(i)||il.includes(r)){Gt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){Gt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Gt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Gt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Gt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Gt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Gt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){Gt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[i];if(o===void 0){let c=e.nodeName;Gt("PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){Gt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Gt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(o[r]===void 0){Gt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};we.Composite=uu;we.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};we.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};we.prototype.GetterByBindingType=[we.prototype._getValue_direct,we.prototype._getValue_array,we.prototype._getValue_arrayElement,we.prototype._getValue_toArray];we.prototype.SetterByBindingTypeAndVersioning=[[we.prototype._setValue_direct,we.prototype._setValue_direct_setNeedsUpdate,we.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[we.prototype._setValue_array,we.prototype._setValue_array_setNeedsUpdate,we.prototype._setValue_array_setMatrixWorldNeedsUpdate],[we.prototype._setValue_arrayElement,we.prototype._setValue_arrayElement_setNeedsUpdate,we.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[we.prototype._setValue_fromArray,we.prototype._setValue_fromArray_setNeedsUpdate,we.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var ob=new Float32Array(1);var Yu=class Yu{constructor(t,e,n,i){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,i){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=i,this}};Yu.prototype.isMatrix2=!0;var du=Yu;function Gu(s,t,e,n){let i=X_(n);switch(e){case Ru:return s*t;case Zl:return s*t/i.components*i.byteLength;case $l:return s*t/i.components*i.byteLength;case as:return s*t*2/i.components*i.byteLength;case Jl:return s*t*2/i.components*i.byteLength;case Pu:return s*t*3/i.components*i.byteLength;case Vn:return s*t*4/i.components*i.byteLength;case Kl:return s*t*4/i.components*i.byteLength;case Xo:case qo:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Yo:case Zo:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case jl:case ec:return Math.max(s,16)*Math.max(t,8)/4;case Ql:case tc:return Math.max(s,8)*Math.max(t,8)/2;case nc:case ic:case rc:case oc:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case sc:case $o:case ac:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case lc:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case cc:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case hc:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case uc:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case dc:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case fc:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case pc:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case mc:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case gc:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case _c:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case xc:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case vc:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case yc:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case Mc:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case Sc:case bc:case wc:return Math.ceil(s/4)*Math.ceil(t/4)*16;case Tc:case Ac:return Math.ceil(s/4)*Math.ceil(t/4)*8;case Jo:case Ec:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function X_(s){switch(s){case vn:case Tu:return{byteLength:1,components:1};case Cr:case Au:case ri:return{byteLength:2,components:1};case ql:case Yl:return{byteLength:2,components:4};case si:case Xl:case yn:return{byteLength:4,components:1};case Eu:case Cu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?zt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function T0(){let s=null,t=!1,e=null,n=null;function i(r,o){n=s.requestAnimationFrame(i),e(r,o)}return{start:function(){t!==!0&&e!==null&&s!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function Y_(s){let t=new WeakMap;function e(l,c){let h=l.array,u=l.usage,d=h.byteLength,f=s.createBuffer();s.bindBuffer(c,f),s.bufferData(c,h,u),l.onUploadCallback();let p;if(h instanceof Float32Array)p=s.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)p=s.HALF_FLOAT;else if(h instanceof Uint16Array)p=s.UNSIGNED_SHORT;else if(h instanceof Int16Array)p=s.SHORT;else if(h instanceof Uint32Array)p=s.UNSIGNED_INT;else if(h instanceof Int32Array)p=s.INT;else if(h instanceof Int8Array)p=s.BYTE;else if(h instanceof Uint8Array)p=s.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)p=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:p,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:d}}function n(l,c,h){let u=c.array,d=c.updateRanges;if(s.bindBuffer(h,l),d.length===0)s.bufferSubData(h,0,u);else{d.sort(i);let f=0;for(let p=1;p<d.length;p++){let x=d[f],m=d[p];m.start<=x.start+x.count+1?x.count=Math.max(x.count,m.start+m.count-x.start):(++f,d[f]=m)}d.length=f+1;for(let p=0,x=d.length;p<x;p++){let m=d[p];s.bufferSubData(h,m.start*u.BYTES_PER_ELEMENT,u,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(s.deleteBuffer(c.buffer),t.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let u=t.get(l);(!u||u.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:o,update:a}}var Z_=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,$_=`#ifdef USE_ALPHAHASH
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
#endif`,J_=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,K_=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Q_=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,j_=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,tx=`#ifdef USE_AOMAP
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
#endif`,ex=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,nx=`#ifdef USE_BATCHING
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
#endif`,ix=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,sx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,rx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,ox=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,ax=`#ifdef USE_IRIDESCENCE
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
#endif`,lx=`#ifdef USE_BUMPMAP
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
#endif`,cx=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,hx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,ux=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,dx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,fx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,px=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,mx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,gx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,_x=`#define PI 3.141592653589793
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
} // validated`,xx=`vec3 transformedNormal = objectNormal;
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
#endif`,vx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,yx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Mx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Sx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,bx="gl_FragColor = linearToOutputTexel( gl_FragColor );",wx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Tx=`#ifdef USE_ENVMAP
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
#endif`,Ax=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Ex=`#ifdef USE_ENVMAP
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
#endif`,Cx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Rx=`#ifdef USE_ENVMAP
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
#endif`,Px=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Ix=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Lx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Dx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Nx=`#ifdef USE_GRADIENTMAP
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
}`,Ux=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Fx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Ox=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Bx=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,kx=`#ifdef USE_ANISOTROPY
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
#endif`,zx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Vx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Gx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Hx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Wx=`PhysicalMaterial material;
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
#endif`,Xx=`uniform sampler2D dfgLUT;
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
}`,qx=`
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
#endif`,Yx=`#if defined( RE_IndirectDiffuse )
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
#endif`,Zx=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,$x=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Jx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Kx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Qx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,jx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,tv=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,ev=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,nv=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,iv=`#if defined( USE_POINTS_UV )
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
#endif`,sv=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,rv=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,ov=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,av=`#if defined( USE_MORPHCOLORS )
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
#endif`,lv=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,cv=`#ifdef USE_MORPHTARGETS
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
#endif`,hv=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,uv=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,dv=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,fv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,pv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,mv=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,gv=`#ifdef USE_NORMALMAP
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
#endif`,_v=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,xv=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,vv=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,yv=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Mv=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Sv=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,bv=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,wv=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Tv=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Av=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Ev=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Cv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Rv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Pv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Iv=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Lv=`float getShadowMask() {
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
}`,Dv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Nv=`#ifdef USE_SKINNING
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
#endif`,Uv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Fv=`#ifdef USE_SKINNING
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
#endif`,Ov=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Bv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,kv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,zv=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Vv=`#ifdef USE_TRANSMISSION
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
#endif`,Gv=`#ifdef USE_TRANSMISSION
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
#endif`,Hv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Wv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Xv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,qv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Yv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Zv=`uniform sampler2D t2D;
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
}`,$v=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Jv=`uniform float backgroundBlurriness;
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
}`,Kv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Qv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,jv=`#include <common>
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
}`,ty=`#if DEPTH_PACKING == 3200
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
}`,ey=`#define DISTANCE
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
}`,ny=`#define DISTANCE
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
}`,iy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,sy=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ry=`uniform float scale;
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
}`,oy=`uniform vec3 diffuse;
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
}`,ay=`#include <common>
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
}`,ly=`uniform vec3 diffuse;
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
}`,cy=`#define LAMBERT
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
}`,hy=`#define LAMBERT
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
}`,uy=`#define MATCAP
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
}`,dy=`#define MATCAP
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
}`,fy=`#define NORMAL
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
}`,py=`#define NORMAL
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
}`,my=`#define PHONG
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
}`,gy=`#define PHONG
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
}`,_y=`#define STANDARD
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
}`,xy=`#define STANDARD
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
}`,vy=`#define TOON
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
}`,yy=`#define TOON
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
}`,My=`uniform float size;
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
}`,Sy=`uniform vec3 diffuse;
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
}`,by=`#include <common>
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
}`,wy=`uniform vec3 color;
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
}`,Ty=`uniform float rotation;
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
}`,Ay=`uniform vec3 diffuse;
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
}`,Qt={alphahash_fragment:Z_,alphahash_pars_fragment:$_,alphamap_fragment:J_,alphamap_pars_fragment:K_,alphatest_fragment:Q_,alphatest_pars_fragment:j_,aomap_fragment:tx,aomap_pars_fragment:ex,batching_pars_vertex:nx,batching_vertex:ix,begin_vertex:sx,beginnormal_vertex:rx,bsdfs:ox,iridescence_fragment:ax,bumpmap_pars_fragment:lx,clipping_planes_fragment:cx,clipping_planes_pars_fragment:hx,clipping_planes_pars_vertex:ux,clipping_planes_vertex:dx,color_fragment:fx,color_pars_fragment:px,color_pars_vertex:mx,color_vertex:gx,common:_x,defaultnormal_vertex:xx,displacementmap_pars_vertex:vx,displacementmap_vertex:yx,emissivemap_fragment:Mx,emissivemap_pars_fragment:Sx,colorspace_fragment:bx,colorspace_pars_fragment:wx,envmap_fragment:Tx,envmap_common_pars_fragment:Ax,envmap_pars_fragment:Ex,envmap_pars_vertex:Cx,envmap_physical_pars_fragment:kx,envmap_vertex:Rx,fog_vertex:Px,fog_pars_vertex:Ix,fog_fragment:Lx,fog_pars_fragment:Dx,gradientmap_pars_fragment:Nx,lightmap_pars_fragment:Ux,lights_lambert_fragment:Fx,lights_lambert_pars_fragment:Ox,lights_pars_begin:Bx,lights_toon_fragment:zx,lights_toon_pars_fragment:Vx,lights_phong_fragment:Gx,lights_phong_pars_fragment:Hx,lights_physical_fragment:Wx,lights_physical_pars_fragment:Xx,lights_fragment_begin:qx,lights_fragment_maps:Yx,lights_fragment_end:Zx,lightprobes_pars_fragment:$x,logdepthbuf_fragment:Jx,logdepthbuf_pars_fragment:Kx,logdepthbuf_pars_vertex:Qx,logdepthbuf_vertex:jx,map_fragment:tv,map_pars_fragment:ev,map_particle_fragment:nv,map_particle_pars_fragment:iv,metalnessmap_fragment:sv,metalnessmap_pars_fragment:rv,morphinstance_vertex:ov,morphcolor_vertex:av,morphnormal_vertex:lv,morphtarget_pars_vertex:cv,morphtarget_vertex:hv,normal_fragment_begin:uv,normal_fragment_maps:dv,normal_pars_fragment:fv,normal_pars_vertex:pv,normal_vertex:mv,normalmap_pars_fragment:gv,clearcoat_normal_fragment_begin:_v,clearcoat_normal_fragment_maps:xv,clearcoat_pars_fragment:vv,iridescence_pars_fragment:yv,opaque_fragment:Mv,packing:Sv,premultiplied_alpha_fragment:bv,project_vertex:wv,dithering_fragment:Tv,dithering_pars_fragment:Av,roughnessmap_fragment:Ev,roughnessmap_pars_fragment:Cv,shadowmap_pars_fragment:Rv,shadowmap_pars_vertex:Pv,shadowmap_vertex:Iv,shadowmask_pars_fragment:Lv,skinbase_vertex:Dv,skinning_pars_vertex:Nv,skinning_vertex:Uv,skinnormal_vertex:Fv,specularmap_fragment:Ov,specularmap_pars_fragment:Bv,tonemapping_fragment:kv,tonemapping_pars_fragment:zv,transmission_fragment:Vv,transmission_pars_fragment:Gv,uv_pars_fragment:Hv,uv_pars_vertex:Wv,uv_vertex:Xv,worldpos_vertex:qv,background_vert:Yv,background_frag:Zv,backgroundCube_vert:$v,backgroundCube_frag:Jv,cube_vert:Kv,cube_frag:Qv,depth_vert:jv,depth_frag:ty,distance_vert:ey,distance_frag:ny,equirect_vert:iy,equirect_frag:sy,linedashed_vert:ry,linedashed_frag:oy,meshbasic_vert:ay,meshbasic_frag:ly,meshlambert_vert:cy,meshlambert_frag:hy,meshmatcap_vert:uy,meshmatcap_frag:dy,meshnormal_vert:fy,meshnormal_frag:py,meshphong_vert:my,meshphong_frag:gy,meshphysical_vert:_y,meshphysical_frag:xy,meshtoon_vert:vy,meshtoon_frag:yy,points_vert:My,points_frag:Sy,shadow_vert:by,shadow_frag:wy,sprite_vert:Ty,sprite_frag:Ay},ea=class extends En{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new yo(i),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new pn(5,5,5),r=new zn({name:"CubemapFromEquirect",uniforms:Fs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:en,blending:Rs});r.uniforms.tEquirect.value=e;let o=new re(i,r),a=e.minFilter;return e.minFilter===Ls&&(e.minFilter=dn),new Er(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,i=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,i);t.setRenderTarget(r)}},Pc=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Er(1,10,null),this._boxMesh=new re(new pn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===zi||t.mapping===os?(this._cubemapMaterial===null&&(this._cubemapMaterial=r0(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=s0(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let i=this._boxMesh,r=this._cubeCamera;i.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,i),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=r0(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=s0(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Ic(s,t,e){return new ea(s,{minFilter:Ls,generateMipmaps:t,type:ri,colorSpace:ho,depthBuffer:e})}function Ir(s,t,e){return new zn({name:s,uniforms:t,vertexShader:Qt.cube_vert,fragmentShader:e,side:en,blending:Rs,depthTest:!1,depthWrite:!1})}function s0(s){return Ir(s+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function r0(s){return Ir(s+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Ey=256,o0=256,Cy=512,Ju=class{constructor(t){this._cubeMapGenerator=new Pc(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let i=e*9-1,r=(i<0?Math.max(i+1,0):Math.pow(2,i))/64,o=Math.min(Math.max(Qo(6/r),16),Ey),a=Math.min(2*o,o0),l=2/a,c=2/o,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=Ic(o,!1,!1),n.texture.minFilter=dn);let u=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=Ry());let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(h*h),d.level.value=Math.log2(u.width/a),d.sourceSize.value=a,d.radius.value=o>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,i=t.mapping===zi||t.mapping===os?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Qo(i),o0),Cy);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Ic(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function Ry(){return Ir("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var wt={common:{diffuse:{value:new Ht(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Zt},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Zt}},envmap:{envMap:{value:null},envMapRotation:{value:new Zt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Zt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Zt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Zt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Zt},normalScale:{value:new at(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Zt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Zt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Zt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Zt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ht(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Ht(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0},uvTransform:{value:new Zt}},sprite:{diffuse:{value:new Ht(16777215)},opacity:{value:1},center:{value:new at(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Zt},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0}}},wi={basic:{uniforms:cn([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.fog]),vertexShader:Qt.meshbasic_vert,fragmentShader:Qt.meshbasic_frag},lambert:{uniforms:cn([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,wt.lights,{emissive:{value:new Ht(0)},envMapIntensity:{value:1}}]),vertexShader:Qt.meshlambert_vert,fragmentShader:Qt.meshlambert_frag},phong:{uniforms:cn([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,wt.lights,{emissive:{value:new Ht(0)},specular:{value:new Ht(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Qt.meshphong_vert,fragmentShader:Qt.meshphong_frag},standard:{uniforms:cn([wt.common,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.roughnessmap,wt.metalnessmap,wt.fog,wt.lights,{emissive:{value:new Ht(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Qt.meshphysical_vert,fragmentShader:Qt.meshphysical_frag},toon:{uniforms:cn([wt.common,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.gradientmap,wt.fog,wt.lights,{emissive:{value:new Ht(0)}}]),vertexShader:Qt.meshtoon_vert,fragmentShader:Qt.meshtoon_frag},matcap:{uniforms:cn([wt.common,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,{matcap:{value:null}}]),vertexShader:Qt.meshmatcap_vert,fragmentShader:Qt.meshmatcap_frag},points:{uniforms:cn([wt.points,wt.fog]),vertexShader:Qt.points_vert,fragmentShader:Qt.points_frag},dashed:{uniforms:cn([wt.common,wt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Qt.linedashed_vert,fragmentShader:Qt.linedashed_frag},depth:{uniforms:cn([wt.common,wt.displacementmap]),vertexShader:Qt.depth_vert,fragmentShader:Qt.depth_frag},normal:{uniforms:cn([wt.common,wt.bumpmap,wt.normalmap,wt.displacementmap,{opacity:{value:1}}]),vertexShader:Qt.meshnormal_vert,fragmentShader:Qt.meshnormal_frag},sprite:{uniforms:cn([wt.sprite,wt.fog]),vertexShader:Qt.sprite_vert,fragmentShader:Qt.sprite_frag},background:{uniforms:{uvTransform:{value:new Zt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Qt.background_vert,fragmentShader:Qt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Zt}},vertexShader:Qt.backgroundCube_vert,fragmentShader:Qt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Qt.cube_vert,fragmentShader:Qt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Qt.equirect_vert,fragmentShader:Qt.equirect_frag},distance:{uniforms:cn([wt.common,wt.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Qt.distance_vert,fragmentShader:Qt.distance_frag},shadow:{uniforms:cn([wt.lights,wt.fog,{color:{value:new Ht(0)},opacity:{value:1}}]),vertexShader:Qt.shadow_vert,fragmentShader:Qt.shadow_frag}};wi.physical={uniforms:cn([wi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Zt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Zt},clearcoatNormalScale:{value:new at(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Zt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Zt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Zt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Zt},sheen:{value:0},sheenColor:{value:new Ht(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Zt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Zt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Zt},transmissionSamplerSize:{value:new at},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Zt},attenuationDistance:{value:0},attenuationColor:{value:new Ht(0)},specularColor:{value:new Ht(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Zt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Zt},anisotropyVector:{value:new at},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Zt}}]),vertexShader:Qt.meshphysical_vert,fragmentShader:Qt.meshphysical_frag};var Cc={r:0,b:0,g:0},Py=new qt,A0=new Zt;A0.set(-1,0,0,0,1,0,0,0,1);function Iy(s,t,e,n,i,r){let o=new Ht(0),a=i===!0?0:1,l,c,h=null,u=0,d=null,f=new WeakMap,p=null;function x(M){let S=M.isScene===!0?M.background:null;if(S&&S.isTexture){let _=S.mapping;(_===zi||_===os||_===Ho||_===Wo)&&M.backgroundBlurriness>0&&S.isPMREMTexture===!1?S=m(M):S=t.get(S)}return S}function m(M){let S=M.background,_=f.get(M);_===void 0&&(_={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){_.texture.removeEventListener("dispose",_.onTextureDispose),_.texture=null,_.renderTarget.dispose(),_.renderTarget=null}},f.set(M,_));let w=M.backgroundBlurriness;if(_.texture!==S||_.version!==S.pmremVersion||_.blurriness!==w){let C=S.image;if(!(C&&(S.isCubeTexture===!0?C.length===6&&C.includes(void 0)===!1:C.height>0)))return null;p===null&&(p=new Ju(s)),_.renderTarget=p.fromTexture(S,w,_.renderTarget),_.texture!==S&&(_.texture!==null&&_.texture.removeEventListener("dispose",_.onTextureDispose),S.addEventListener("dispose",_.onTextureDispose),_.texture=S),_.version=S.pmremVersion,_.blurriness=w}return _.renderTarget.texture}function g(M){let S=!1,_=x(M);_===null?b(o,a):_&&_.isColor&&(b(_,1),S=!0);let w=s.xr.getEnvironmentBlendMode();w==="additive"?e.buffers.color.setClear(0,0,0,1,r):w==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(s.autoClear||S)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function v(M,S){let _=x(S);_&&_.isCubeTexture?(c===void 0&&(c=new re(new pn(1,1,1),new zn({name:"BackgroundCubeMaterial",uniforms:Fs(wi.backgroundCube.uniforms),vertexShader:wi.backgroundCube.vertexShader,fragmentShader:wi.backgroundCube.fragmentShader,side:en,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(w,C,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=_,c.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Py.makeRotationFromEuler(S.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(A0),c.material.toneMapped=se.getTransfer(_.colorSpace)!==pe,(h!==_||u!==_.version||d!==s.toneMapping)&&(c.material.needsUpdate=!0,h=_,u=_.version,d=s.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new re(new kn(2,2),new zn({name:"BackgroundMaterial",uniforms:Fs(wi.background.uniforms),vertexShader:wi.background.vertexShader,fragmentShader:wi.background.fragmentShader,side:yi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=se.getTransfer(_.colorSpace)!==pe,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(h!==_||u!==_.version||d!==s.toneMapping)&&(l.material.needsUpdate=!0,h=_,u=_.version,d=s.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null))}function b(M,S){M.getRGB(Cc,ku(s)),e.buffers.color.setClear(Cc.r,Cc.g,Cc.b,S,r)}function y(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return o},setClearColor:function(M,S=1){o.set(M),a=S,b(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(M){a=M,b(o,a)},render:g,addToRenderList:v,dispose:y}}function Ly(s,t){let e=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=d(null),r=i,o=!1;function a(I,N,R,D,F){let V=!1,z=u(I,D,R,N);r!==z&&(r=z,c(r.object)),V=f(I,D,R,F),V&&p(I,D,R,F),F!==null&&t.update(F,s.ELEMENT_ARRAY_BUFFER),(V||o)&&(o=!1,y(I,N,R,D),F!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(F).buffer))}function l(){return s.createVertexArray()}function c(I){return s.bindVertexArray(I)}function h(I){return s.deleteVertexArray(I)}function u(I,N,R,D){let F=D.wireframe===!0,V=n[N.id];V===void 0&&(V={},n[N.id]=V);let z=I.isInstancedMesh===!0?I.id:0,Y=V[z];Y===void 0&&(Y={},V[z]=Y);let O=Y[R.id];O===void 0&&(O={},Y[R.id]=O);let q=O[F];return q===void 0&&(q=d(l()),O[F]=q),q}function d(I){let N=[],R=[],D=[];for(let F=0;F<e;F++)N[F]=0,R[F]=0,D[F]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:R,attributeDivisors:D,object:I,attributes:{},index:null}}function f(I,N,R,D){let F=r.attributes,V=N.attributes,z=0,Y=R.getAttributes();for(let O in Y)if(Y[O].location>=0){let j=F[O],ct=V[O];if(ct===void 0&&(O==="instanceMatrix"&&I.instanceMatrix&&(ct=I.instanceMatrix),O==="instanceColor"&&I.instanceColor&&(ct=I.instanceColor)),j===void 0||j.attribute!==ct||ct&&j.data!==ct.data)return!0;z++}return r.attributesNum!==z||r.index!==D}function p(I,N,R,D){let F={},V=N.attributes,z=0,Y=R.getAttributes();for(let O in Y)if(Y[O].location>=0){let j=V[O];j===void 0&&(O==="instanceMatrix"&&I.instanceMatrix&&(j=I.instanceMatrix),O==="instanceColor"&&I.instanceColor&&(j=I.instanceColor));let ct={};ct.attribute=j,j&&j.data&&(ct.data=j.data),F[O]=ct,z++}r.attributes=F,r.attributesNum=z,r.index=D}function x(){let I=r.newAttributes;for(let N=0,R=I.length;N<R;N++)I[N]=0}function m(I){g(I,0)}function g(I,N){let R=r.newAttributes,D=r.enabledAttributes,F=r.attributeDivisors;R[I]=1,D[I]===0&&(s.enableVertexAttribArray(I),D[I]=1),F[I]!==N&&(s.vertexAttribDivisor(I,N),F[I]=N)}function v(){let I=r.newAttributes,N=r.enabledAttributes;for(let R=0,D=N.length;R<D;R++)N[R]!==I[R]&&(s.disableVertexAttribArray(R),N[R]=0)}function b(I,N,R,D,F,V,z){z===!0?s.vertexAttribIPointer(I,N,R,F,V):s.vertexAttribPointer(I,N,R,D,F,V)}function y(I,N,R,D){x();let F=D.attributes,V=R.getAttributes(),z=N.defaultAttributeValues;for(let Y in V){let O=V[Y];if(O.location>=0){let q=F[Y];if(q===void 0&&(Y==="instanceMatrix"&&I.instanceMatrix&&(q=I.instanceMatrix),Y==="instanceColor"&&I.instanceColor&&(q=I.instanceColor)),q!==void 0){let j=q.normalized,ct=q.itemSize,kt=t.get(q);if(kt===void 0)continue;let $=kt.buffer,gt=kt.type,Et=kt.bytesPerElement,It=gt===s.INT||gt===s.UNSIGNED_INT||q.gpuType===Xl;if(q.isInterleavedBufferAttribute){let lt=q.data,Ut=lt.isInterleavedBuffer===!0?lt.stride:lt.itemSize,de=q.offset;if(lt.isInstancedInterleavedBuffer||lt.isInstancedBufferAttribute){for(let et=0;et<O.locationSize;et++)g(O.location+et,lt.meshPerAttribute);I.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=lt.meshPerAttribute*lt.count)}else for(let et=0;et<O.locationSize;et++)m(O.location+et);s.bindBuffer(s.ARRAY_BUFFER,$);for(let et=0;et<O.locationSize;et++)b(O.location+et,ct/O.locationSize,gt,j,Ut*Et,(de+ct/O.locationSize*et)*Et,It)}else{if(q.isInstancedBufferAttribute){for(let lt=0;lt<O.locationSize;lt++)g(O.location+lt,q.meshPerAttribute);I.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let lt=0;lt<O.locationSize;lt++)m(O.location+lt);s.bindBuffer(s.ARRAY_BUFFER,$);for(let lt=0;lt<O.locationSize;lt++)b(O.location+lt,ct/O.locationSize,gt,j,ct*Et,ct/O.locationSize*lt*Et,It)}}else if(z!==void 0){let j=z[Y];if(j!==void 0)switch(j.length){case 2:s.vertexAttrib2fv(O.location,j);break;case 3:s.vertexAttrib3fv(O.location,j);break;case 4:s.vertexAttrib4fv(O.location,j);break;default:s.vertexAttrib1fv(O.location,j)}}}}v()}function M(){C();for(let I in n){let N=n[I];for(let R in N){let D=N[R];for(let F in D){let V=D[F];for(let z in V)h(V[z].object),delete V[z];delete D[F]}}delete n[I]}}function S(I){if(n[I.id]===void 0)return;let N=n[I.id];for(let R in N){let D=N[R];for(let F in D){let V=D[F];for(let z in V)h(V[z].object),delete V[z];delete D[F]}}delete n[I.id]}function _(I){for(let N in n){let R=n[N];for(let D in R){let F=R[D];if(F[I.id]===void 0)continue;let V=F[I.id];for(let z in V)h(V[z].object),delete V[z];delete F[I.id]}}}function w(I){for(let N in n){let R=n[N],D=I.isInstancedMesh===!0?I.id:0,F=R[D];if(F!==void 0){for(let V in F){let z=F[V];for(let Y in z)h(z[Y].object),delete z[Y];delete F[V]}delete R[D],Object.keys(R).length===0&&delete n[N]}}}function C(){A(),o=!0,r!==i&&(r=i,c(r.object))}function A(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:C,resetDefaultState:A,dispose:M,releaseStatesOfGeometry:S,releaseStatesOfObject:w,releaseStatesOfProgram:_,initAttributes:x,enableAttribute:m,disableUnusedAttributes:v}}function Dy(s,t,e){let n;function i(l){n=l}function r(l,c){s.drawArrays(n,l,c),e.update(c,n,1)}function o(l,c,h){h!==0&&(s.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function a(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let d=0;for(let f=0;f<h;f++)d+=c[f];e.update(d,n,1)}this.setMode=i,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function Ny(s,t,e,n){let i;function r(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){let _=t.get("EXT_texture_filter_anisotropic");i=s.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(_){return!(_!==Vn&&n.convert(_)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(_){let w=_===ri&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(_!==vn&&_!==yn&&!w&&n.convert(_)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(zt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&zt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&zt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),p=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),g=s.getParameter(s.MAX_VERTEX_ATTRIBS),v=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),b=s.getParameter(s.MAX_VARYING_VECTORS),y=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),M=s.getParameter(s.MAX_SAMPLES),S=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:v,maxVaryings:b,maxFragmentUniforms:y,maxSamples:M,samples:S}}function Uy(s){let t=this,e=null,n=0,i=!1,r=!1,o=new jn,a=new Zt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||i;return i=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){let p=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,g=s.get(u);if(!i||p===null||p.length===0||r&&!m)r?h(null):c();else{let v=r?0:n,b=v*4,y=g.clippingState||null;l.value=y,y=h(p,d,b,f);for(let M=0;M!==b;++M)y[M]=e[M];g.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,f,p){let x=u!==null?u.length:0,m=null;if(x!==0){if(m=l.value,p!==!0||m===null){let g=f+x*4,v=d.matrixWorldInverse;a.getNormalMatrix(v),(m===null||m.length<g)&&(m=new Float32Array(g));for(let b=0,y=f;b!==x;++b,y+=4)o.copy(u[b]).applyMatrix4(v,a),o.normal.toArray(m,y),m[y+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}var a0=256,Fy=3,Oy=20,E0=256,C0=16,By=3,ky=new L,zy=new Ht,Pr=class s{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Pc(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,i=100,r={}){let{size:o=256,position:a=ky}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,d=l.autoClearColor,f=l.autoClearDepth,p=l.autoClearStencil,x=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(t.background=l.getClearColor(zy));let m=new Er(n,i,h);return m.position.copy(a),m.update(l,t),l.autoClear=u,l.autoClearColor=d,l.autoClearDepth=f,l.autoClearStencil=p,t.background=x,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(a0,Qo(t))}_fromTexture(t,e){t.mapping===zi||t.mapping===os?this._setSize(t.image.length===0?a0:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Ic(t,!1,!1),n=Math.log2(t)-Fy;for(let i=0;i<=n;i++)e.texture.mipmaps.push({width:t>>i,height:t>>i});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Ic(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Vy(),this._integrationMaterial=Gy());let e=this._cubeSize,n=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/C0);for(let o=0;o<=n;o++){let a=s.lodToRoughness(o,n);if(o>n-By)r.roughness.value=a,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let l=a>0?Math.log2(e)+.5*Math.log2(6/(E0*Math.pow(a,4)))+.5:0;i.roughness.value=a,i.lodBias.value=l,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Hy());let n=this._blurMaterial,i=n.uniforms,r=this._sourceTarget;i.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,i.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),i.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function Vy(){return Ir("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${E0}u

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
	`)}function Gy(){return Ir("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:C0}},`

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
	`)}function Hy(){return Ir("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Oy}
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
	`)}function Wy(s){let t=new WeakMap,e=new WeakMap,n=null;function i(d,f=!1){return d==null?null:f?o(d):r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===Ho||f===Wo)if(t.has(d)){let p=t.get(d).texture;return a(p,d.mapping)}else{let p=d.image;if(p&&p.height>0){let x=new ea(p.height);return x.fromEquirectangularTexture(s,d),t.set(d,x),d.addEventListener("dispose",c),a(x.texture,d.mapping)}else return null}}return d}function o(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,p=f===Ho||f===Wo,x=f===zi||f===os;if(p||x){let m=e.get(d),g=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==g)return n===null&&(n=new Pr(s)),m=p?n.fromEquirectangular(d,m):n.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),m.texture;if(m!==void 0)return m.texture;{let v=d.image;return p&&v&&v.height>0||x&&v&&l(v)?(n===null&&(n=new Pr(s)),m=p?n.fromEquirectangular(d):n.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),d.addEventListener("dispose",h),m.texture):null}}}return d}function a(d,f){return f===Ho?d.mapping=zi:f===Wo&&(d.mapping=os),d}function l(d){let f=0,p=6;for(let x=0;x<p;x++)d[x]!==void 0&&f++;return f===p}function c(d){let f=d.target;f.removeEventListener("dispose",c);let p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function h(d){let f=d.target;f.removeEventListener("dispose",h);let p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function u(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:u}}function Xy(s){let t={};function e(n){if(t[n]!==void 0)return t[n];let i=s.getExtension(n);return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let i=e(n);return i===null&&pi("WebGLRenderer: "+n+" extension not supported."),i}}}function qy(s,t,e,n){let i={},r=new WeakMap,o=new FinalizationRegistry(p=>delete i[p]);function a(p){l(p.target)}function l(p){p.index!==null&&t.remove(p.index);for(let m in p.attributes)t.remove(p.attributes[m]);p.removeEventListener("dispose",a),delete i[p.id],o.unregister(p);let x=r.get(p);x&&(t.remove(x),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function c(p,x){return i[x.id]!==void 0||(x.addEventListener("dispose",a),i[x.id]=new WeakRef(x),o.register(x,x.id,x),e.memory.geometries++),x}function h(p){let x=p.attributes;for(let m in x)t.update(x[m],s.ARRAY_BUFFER)}function u(p){let x=p.index,m=p.attributes.position,g=0;if(m===void 0)return;let v=x!==null?x.count:m.count-1,b=m.count>=65535?_o:Fi,y=new b(Math.ceil(v/3)*6,1),M=y.array;if(x!==null){let _=x.array;g=x.version;for(let w=0,C=0;w<v;w+=3){let A=_[w+0],I=_[w+1],N=_[w+2];M[C++]=A,M[C++]=I,M[C++]=I,M[C++]=N,M[C++]=N,M[C++]=A}}else{g=m.version;for(let _=0,w=0;_<v;_+=3){let C=_+0,A=_+1,I=_+2;M[w++]=C,M[w++]=A,M[w++]=A,M[w++]=I,M[w++]=I,M[w++]=C}}y.version=g;let S=r.get(p);S&&t.remove(S),r.set(p,y)}function d(p){let x=r.get(p);if(x){let m=p.index;m!==null&&x.version<m.version&&u(p)}else u(p);return r.get(p)}function f(){for(let p in i){let x=i[p].deref();x!==void 0&&l(x)}}return{get:c,update:h,getWireframeAttribute:d,dispose:f}}function Yy(s,t,e){let n;function i(u){n=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function l(u,d){s.drawElements(n,d,r,u*o),e.update(d,n,1)}function c(u,d,f){f!==0&&(s.drawElementsInstanced(n,d,r,u*o,f),e.update(d,n,f))}function h(u,d,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,u,0,f);let x=0;for(let m=0;m<f;m++)x+=d[m];e.update(x,n,1)}this.setMode=i,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function Zy(s){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case s.TRIANGLES:e.triangles+=a*(r/3);break;case s.LINES:e.lines+=a*(r/2);break;case s.LINE_STRIP:e.lines+=a*(r-1);break;case s.LINE_LOOP:e.lines+=a*r;break;case s.POINTS:e.points+=a*r;break;default:Gt("WebGLInfo: Unknown draw mode:",o);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function $y(s,t,e){let n=new WeakMap,i=new he;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(a);if(d===void 0||d.count!==u){let C=function(){_.dispose(),n.delete(a),a.removeEventListener("dispose",C)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],b=0;f===!0&&(b=1),p===!0&&(b=2),x===!0&&(b=3);let y=a.attributes.position.count*b,M=1;y>t.maxTextureSize&&(M=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let S=new Float32Array(y*M*4*u),_=new po(S,y,M,u);_.type=yn,_.needsUpdate=!0;let w=b*4;for(let A=0;A<u;A++){let I=m[A],N=g[A],R=v[A],D=y*M*4*A;for(let F=0;F<I.count;F++){let V=F*w;f===!0&&(i.fromBufferAttribute(I,F),S[D+V+0]=i.x,S[D+V+1]=i.y,S[D+V+2]=i.z,S[D+V+3]=0),p===!0&&(i.fromBufferAttribute(N,F),S[D+V+4]=i.x,S[D+V+5]=i.y,S[D+V+6]=i.z,S[D+V+7]=0),x===!0&&(i.fromBufferAttribute(R,F),S[D+V+8]=i.x,S[D+V+9]=i.y,S[D+V+10]=i.z,S[D+V+11]=R.itemSize===4?i.w:1)}}d={count:u,texture:_,size:new at(y,M)},n.set(a,d),a.addEventListener("dispose",C)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",o.morphTexture,e);else{let f=0;for(let x=0;x<c.length;x++)f+=c[x];let p=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(s,"morphTargetBaseInfluence",p),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",d.size)}return{update:r}}function Jy(s,t,e,n,i){let r=new WeakMap;function o(c){let h=i.render.frame,u=c.geometry,d=t.get(c,u);if(r.get(d)!==h&&(t.update(d),r.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,s.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return d}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:a}}var Ky={[_u]:"LINEAR_TONE_MAPPING",[xu]:"REINHARD_TONE_MAPPING",[vu]:"CINEON_TONE_MAPPING",[yu]:"ACES_FILMIC_TONE_MAPPING",[Su]:"AGX_TONE_MAPPING",[Go]:"NEUTRAL_TONE_MAPPING",[Mu]:"CUSTOM_TONE_MAPPING"};function Qy(s,t,e,n,i,r){let o=new En(t,e,{type:s,depthBuffer:i,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new me;h.setAttribute("position",new Ot([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Ot([0,2,0,0,2,0],2));let u=new Tl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new re(h,u),f=new zo(-1,1,1,-1,0,1),p=null,x=null,m=!1,g,v=null,b=[],y=!1,M=performance.now();this.setSize=function(S,_){o.setSize(S,_),a!==null&&a.setSize(S,_),l!==null&&l.setSize(S,_);for(let w=0;w<b.length;w++){let C=b[w];C.setSize&&C.setSize(S,_)}},this.setEffects=function(S){b=S,y=b.length>0&&b[0].isRenderPass===!0;let _=o.width,w=o.height;b.length>0&&a===null&&(a=new En(_,w,{type:ri,depthBuffer:!1,stencilBuffer:!1}),l=new En(_,w,{type:ri,depthBuffer:!1,stencilBuffer:!1}));let C=i===!0&&b.some(A=>A.needsDepthTexture===!0);C!==(o.depthTexture!==null)&&(C===!0&&c===null&&(c=new Bi(_,w),r===!0&&(c.format=Si,c.type=Ds)),o.dispose(),o.depthTexture=C?c:null,o.resolveDepthBuffer=C,o.storeMultisampledDepthBuffer=C);for(let A=0;A<b.length;A++){let I=b[A];I.setSize&&I.setSize(_,w),C&&I.needsDepthTexture===!0&&I.setDepthTexture&&I.setDepthTexture(c)}},this.begin=function(S,_){if(m||S.toneMapping===Mi&&b.length===0)return!1;if(v=_,_!==null){let w=_.width,C=_.height;(o.width!==w||o.height!==C)&&this.setSize(w,C)}return y===!1&&S.setRenderTarget(o),g=S.toneMapping,S.toneMapping=Mi,!0},this.hasRenderPass=function(){return y},this.end=function(S){S.toneMapping=g,m=!0;let _=performance.now(),w=(_-M)/1e3;M=_;let C=o,A=a;for(let I=0;I<b.length;I++){let N=b[I];N.enabled!==!1&&(N.render(S,A,C,w),N.needsSwap!==!1&&(C=A,A=A===a?l:a))}if(p!==S.outputColorSpace||x!==S.toneMapping){p=S.outputColorSpace,x=S.toneMapping,u.defines={},se.getTransfer(p)===pe&&(u.defines.SRGB_TRANSFER="");let I=Ky[x];I&&(u.defines[I]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=C.texture,S.setRenderTarget(v),S.render(d,f),v=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}var R0=new fn,P0=new Bi(1,1),I0=new Mo(1),L0=new po,D0=new _l,N0=new yo,l0=[],c0=[],h0=new Float32Array(16),u0=new Float32Array(9),d0=new Float32Array(4);function Lr(s,t,e){let n=s[0];if(n<=0||n>0)return s;let i=t*e,r=l0[i];if(r===void 0&&(r=new Float32Array(i),l0[i]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,s[o].toArray(r,a)}return r}function Ze(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function $e(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function Lc(s,t){let e=c0[t];e===void 0&&(e=new Int32Array(t),c0[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function jy(s,t){let e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function t1(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ze(e,t))return;s.uniform2fv(this.addr,t),$e(e,t)}}function e1(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ze(e,t))return;s.uniform3fv(this.addr,t),$e(e,t)}}function n1(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ze(e,t))return;s.uniform4fv(this.addr,t),$e(e,t)}}function i1(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ze(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),$e(e,t)}else{if(Ze(e,n))return;d0.set(n),s.uniformMatrix2fv(this.addr,!1,d0),$e(e,n)}}function s1(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ze(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),$e(e,t)}else{if(Ze(e,n))return;u0.set(n),s.uniformMatrix3fv(this.addr,!1,u0),$e(e,n)}}function r1(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ze(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),$e(e,t)}else{if(Ze(e,n))return;h0.set(n),s.uniformMatrix4fv(this.addr,!1,h0),$e(e,n)}}function o1(s,t){let e=this.cache;t=Number(t),e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function a1(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ze(e,t))return;s.uniform2iv(this.addr,t),$e(e,t)}}function l1(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ze(e,t))return;s.uniform3iv(this.addr,t),$e(e,t)}}function c1(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ze(e,t))return;s.uniform4iv(this.addr,t),$e(e,t)}}function h1(s,t){let e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function u1(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ze(e,t))return;s.uniform2uiv(this.addr,t),$e(e,t)}}function d1(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ze(e,t))return;s.uniform3uiv(this.addr,t),$e(e,t)}}function f1(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ze(e,t))return;s.uniform4uiv(this.addr,t),$e(e,t)}}function Dc(s){return s.version===0&&(s.compareFunction=Du,s.needsUpdate=!0),s}function p1(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?r=Dc(P0):r=R0,e.setTexture2D(t||r,i)}function m1(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||D0,i)}function g1(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_CUBE_SHADOW?r=Dc(I0):r=N0,e.setTextureCube(t||r,i)}function _1(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||L0,i)}function x1(s){switch(s){case 5126:return jy;case 35664:return t1;case 35665:return e1;case 35666:return n1;case 35674:return i1;case 35675:return s1;case 35676:return r1;case 5124:case 35670:return o1;case 35667:case 35671:return a1;case 35668:case 35672:return l1;case 35669:case 35673:return c1;case 5125:return h1;case 36294:return u1;case 36295:return d1;case 36296:return f1;case 35678:case 36198:case 36298:case 36306:case 35682:return p1;case 35679:case 36299:case 36307:return m1;case 35680:case 36300:case 36308:case 36293:return g1;case 36289:case 36303:case 36311:case 36292:return _1}}function v1(s,t){s.uniform1fv(this.addr,t)}function y1(s,t){let e=Lr(t,this.size,2);s.uniform2fv(this.addr,e)}function M1(s,t){let e=Lr(t,this.size,3);s.uniform3fv(this.addr,e)}function S1(s,t){let e=Lr(t,this.size,4);s.uniform4fv(this.addr,e)}function b1(s,t){let e=Lr(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function w1(s,t){let e=Lr(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function T1(s,t){let e=Lr(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function A1(s,t){s.uniform1iv(this.addr,t)}function E1(s,t){s.uniform2iv(this.addr,t)}function C1(s,t){s.uniform3iv(this.addr,t)}function R1(s,t){s.uniform4iv(this.addr,t)}function P1(s,t){s.uniform1uiv(this.addr,t)}function I1(s,t){s.uniform2uiv(this.addr,t)}function L1(s,t){s.uniform3uiv(this.addr,t)}function D1(s,t){s.uniform4uiv(this.addr,t)}function N1(s,t,e){let n=this.cache,i=t.length,r=Lc(e,i);Ze(n,r)||(s.uniform1iv(this.addr,r),$e(n,r));let o;this.type===s.SAMPLER_2D_SHADOW?o=Dc(P0):o=R0;for(let a=0;a!==i;++a)e.setTexture2D(t[a]||o,r[a])}function U1(s,t,e){let n=this.cache,i=t.length,r=Lc(e,i);Ze(n,r)||(s.uniform1iv(this.addr,r),$e(n,r));for(let o=0;o!==i;++o)e.setTexture3D(t[o]||D0,r[o])}function F1(s,t,e){let n=this.cache,i=t.length,r=Lc(e,i);Ze(n,r)||(s.uniform1iv(this.addr,r),$e(n,r));let o;this.type===s.SAMPLER_CUBE_SHADOW?o=Dc(I0):o=N0;for(let a=0;a!==i;++a)e.setTextureCube(t[a]||o,r[a])}function O1(s,t,e){let n=this.cache,i=t.length,r=Lc(e,i);Ze(n,r)||(s.uniform1iv(this.addr,r),$e(n,r));for(let o=0;o!==i;++o)e.setTexture2DArray(t[o]||L0,r[o])}function B1(s){switch(s){case 5126:return v1;case 35664:return y1;case 35665:return M1;case 35666:return S1;case 35674:return b1;case 35675:return w1;case 35676:return T1;case 5124:case 35670:return A1;case 35667:case 35671:return E1;case 35668:case 35672:return C1;case 35669:case 35673:return R1;case 5125:return P1;case 36294:return I1;case 36295:return L1;case 36296:return D1;case 35678:case 36198:case 36298:case 36306:case 35682:return N1;case 35679:case 36299:case 36307:return U1;case 35680:case 36300:case 36308:case 36293:return F1;case 36289:case 36303:case 36311:case 36292:return O1}}var Ku=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=x1(e.type)}},Qu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=B1(e.type)}},ju=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let i=this.seq;for(let r=0,o=i.length;r!==o;++r){let a=i[r];a.setValue(t,e[a.id],n)}}},Zu=/(\w+)(\])?(\[|\.)?/g;function f0(s,t){s.seq.push(t),s.map[t.id]=t}function k1(s,t,e){let n=s.name,i=n.length;for(Zu.lastIndex=0;;){let r=Zu.exec(n),o=Zu.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===i){f0(e,c===void 0?new Ku(a,s,t):new Qu(a,s,t));break}else{let u=e.map[a];u===void 0&&(u=new ju(a),f0(e,u)),e=u}}}var Rr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);k1(a,l,this)}let i=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?i.push(o):r.push(o);i.length>0&&(this.seq=i.concat(r))}setValue(t,e,n,i){let r=this.map[e];r!==void 0&&r.setValue(t,n,i)}setOptional(t,e,n){let i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,i)}}static seqWithValue(t,e){let n=[];for(let i=0,r=t.length;i!==r;++i){let o=t[i];o.id in e&&n.push(o)}return n}};function p0(s,t,e){let n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}var z1=37297,V1=0;function G1(s,t){let e=s.split(`
`),n=[],i=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=i;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var m0=new Zt;function H1(s){se._getMatrix(m0,se.workingColorSpace,s);let t=`mat3( ${m0.elements.map(e=>e.toFixed(4))} )`;switch(se.getTransfer(s)){case uo:return[t,"LinearTransferOETF"];case pe:return[t,"sRGBTransferOETF"];default:return zt("WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function g0(s,t,e){let n=s.getShaderParameter(t,s.COMPILE_STATUS),r=(s.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+G1(s.getShaderSource(t),a)}else return r}function W1(s,t){let e=H1(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var X1={[_u]:"Linear",[xu]:"Reinhard",[vu]:"Cineon",[yu]:"ACESFilmic",[Su]:"AgX",[Go]:"Neutral",[Mu]:"Custom"};function q1(s,t){let e=X1[t];return e===void 0?(zt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Rc=new L;function Y1(){se.getLuminanceCoefficients(Rc);let s=Rc.x.toFixed(4),t=Rc.y.toFixed(4),e=Rc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Z1(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ta).join(`
`)}function $1(s){let t=[];for(let e in s){let n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function J1(s,t){let e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(t,i),o=r.name,a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:s.getAttribLocation(t,o),locationSize:a}}return e}function ta(s){return s!==""}function _0(s,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function x0(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var K1=/^[ \t]*#include +<([\w\d./]+)>/gm;function td(s){return s.replace(K1,Q1)}function Q1(s,t){let e=Qt[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return td(e)}var j1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function v0(s){return s.replace(j1,tM)}function tM(s,t,e,n){let i="";for(let r=parseInt(t);r<parseInt(e);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function y0(s){let t=`precision ${s.precision} float;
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
#define LOW_PRECISION`),t}var eM={[Cs]:"SHADOWMAP_TYPE_PCF",[ss]:"SHADOWMAP_TYPE_VSM"};function nM(s){return eM[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var iM={[os]:"ENVMAP_MODE_REFRACTION"};function sM(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":iM[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}var rM={[Hl]:"ENVMAP_BLENDING_MULTIPLY",[Ip]:"ENVMAP_BLENDING_MIX",[Lp]:"ENVMAP_BLENDING_ADD"};function oM(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":rM[s.combine]||"ENVMAP_BLENDING_NONE"}function aM(s,t,e,n){let i=s.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=nM(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=sM(e),u=oM(e),d=Z1(e),f=$1(r),p=i.createProgram(),x,m,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(ta).join(`
`),x.length>0&&(x+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(ta).join(`
`),m.length>0&&(m+=`
`)):(x=[y0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ta).join(`
`),m=[y0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Mi?"#define TONE_MAPPING":"",e.toneMapping!==Mi?Qt.tonemapping_pars_fragment:"",e.toneMapping!==Mi?q1("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Qt.colorspace_pars_fragment,W1("linearToOutputTexel",e.outputColorSpace),Y1(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ta).join(`
`)),o=td(o),o=_0(o,e),o=x0(o,e),a=td(a),a=_0(a,e),a=x0(a,e),o=v0(o),a=v0(a),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,x=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,m=["#define varying in",e.glslVersion===Nu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Nu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let v=g+x+o,b=g+m+a,y=p0(i,i.VERTEX_SHADER,v),M=p0(i,i.FRAGMENT_SHADER,b);i.attachShader(p,y),i.attachShader(p,M),e.index0AttributeName!==void 0?i.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&i.bindAttribLocation(p,0,"position"),i.linkProgram(p);function S(A){if(s.debug.checkShaderErrors){let I=i.getProgramInfoLog(p)||"",N=i.getShaderInfoLog(y)||"",R=i.getShaderInfoLog(M)||"",D=I.trim(),F=N.trim(),V=R.trim(),z=!0,Y=!0;if(i.getProgramParameter(p,i.LINK_STATUS)===!1)if(z=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,p,y,M);else{let O=g0(i,y,"vertex"),q=g0(i,M,"fragment");Gt("WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(p,i.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+D+`
`+O+`
`+q)}else D!==""?zt("WebGLProgram: Program Info Log:",D):(F===""||V==="")&&(Y=!1);Y&&(A.diagnostics={runnable:z,programLog:D,vertexShader:{log:F,prefix:x},fragmentShader:{log:V,prefix:m}})}i.deleteShader(y),i.deleteShader(M),_=new Rr(i,p),w=J1(i,p)}let _;this.getUniforms=function(){return _===void 0&&S(this),_};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let C=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=i.getProgramParameter(p,z1)),C},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=V1++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=y,this.fragmentShader=M,this}var lM=0,ed=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let i=this._getShaderCacheForMaterial(t);return i.has(e)===!1&&(i.add(e),e.usedTimes++),i.has(n)===!1&&(i.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new nd(t),e.set(t,n)),n}},nd=class{constructor(t){this.id=lM++,this.code=t,this.usedTimes=0}};function cM(s){return s===as||s===$o||s===Jo}function hM(s,t,e,n,i,r){let o=new mo,a=new ed,l=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(_){return l.add(_),_===0?"uv":`uv${_}`}function p(_,w,C,A,I,N){let R=A.fog,D=I.geometry,F=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?A.environment:null,V=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,z=t.get(_.envMap||F,V),Y=d[_.type],O=n.precision;_.precision!==null&&(O=n.getMaxPrecision(_.precision),O!==_.precision&&zt("WebGLProgram.getParameters:",_.precision,"not supported, using",O,"instead."));let q=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,j=q!==void 0?q.length:0,ct=0;D.morphAttributes.position!==void 0&&(ct=1),D.morphAttributes.normal!==void 0&&(ct=2),D.morphAttributes.color!==void 0&&(ct=3);let kt,$,gt,Et;if(Y){let bt=wi[Y];kt=bt.vertexShader,$=bt.fragmentShader}else{kt=_.vertexShader,$=_.fragmentShader;let bt=a.getVertexShaderStage(_),Jt=a.getFragmentShaderStage(_);a.update(_,bt,Jt),gt=bt.id,Et=Jt.id}let It=s.getRenderTarget(),lt=s.state.buffers.depth.getReversed(),Ut=I.isInstancedMesh===!0,de=I.isBatchedMesh===!0,et=!!_.map,ut=!!_.matcap,Tt=!!z,X=Tt&&z.isPMREMTexture===!0,rt=!!_.aoMap,ot=!!_.lightMap,ht=!!_.bumpMap&&_.wireframe===!1,ft=!!_.normalMap,Lt=!!_.displacementMap,Ft=!!_.emissiveMap,jt=!!_.metalnessMap,ne=!!_.roughnessMap,ce=_.anisotropy>0,k=_.clearcoat>0,Ve=_.diffuseRoughness>0,te=_.dispersion>0,xe=_.retroreflectivity>0,pt=_.iridescence>0,Ue=_.sheen>0,Vt=_.transmission>0,Yt=ce&&!!_.anisotropyMap,P=k&&!!_.clearcoatMap,T=k&&!!_.clearcoatNormalMap,G=k&&!!_.clearcoatRoughnessMap,nt=Ve&&!!_.diffuseRoughnessMap,tt=pt&&!!_.iridescenceMap,mt=pt&&!!_.iridescenceThicknessMap,xt=Ue&&!!_.sheenColorMap,K=Ue&&!!_.sheenRoughnessMap,Q=!!_.specularMap,_t=!!_.specularColorMap,Ct=!!_.specularIntensityMap,U=Vt&&!!_.transmissionMap,J=Vt&&!!_.thicknessMap,it=!!_.gradientMap,dt=!!_.alphaMap,Mt=_.alphaTest>0,St=!!_.alphaHash,Wt=!!_.extensions,st=Mi;_.toneMapped&&(It===null||It.isXRRenderTarget===!0)&&(st=s.toneMapping);let $t=X?z.isCompressedCubeTexture?z.image[0].mipmaps:z.mipmaps:null,Nt={shaderID:Y,shaderType:_.type,shaderName:_.name,vertexShader:kt,fragmentShader:$,defines:_.defines,customVertexShaderID:gt,customFragmentShaderID:Et,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:O,batching:de,batchingColor:de&&I._colorsTexture!==null,instancing:Ut,instancingColor:Ut&&I.instanceColor!==null,instancingMorph:Ut&&I.morphTexture!==null,outputColorSpace:It===null?s.outputColorSpace:It.isXRRenderTarget===!0?It.texture.colorSpace:se.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:et,matcap:ut,envMap:Tt,envMapMode:Tt&&z.mapping,envMapPMREM:X,envMapMaxLod:X?$t.length-1:null,envMapSize:X?$t[0].width:null,aoMap:rt,lightMap:ot,bumpMap:ht,normalMap:ft,displacementMap:Lt,emissiveMap:Ft,normalMapObjectSpace:ft&&_.normalMapType===Fp,normalMapTangentSpace:ft&&_.normalMapType===Ko,packedNormalMap:ft&&_.normalMapType===Ko&&cM(_.normalMap.format),metalnessMap:jt,roughnessMap:ne,anisotropy:ce,anisotropyMap:Yt,clearcoat:k,clearcoatMap:P,clearcoatNormalMap:T,clearcoatRoughnessMap:G,diffuseRoughness:Ve,diffuseRoughnessMap:nt,dispersion:te,retroreflection:xe,iridescence:pt,iridescenceMap:tt,iridescenceThicknessMap:mt,sheen:Ue,sheenColorMap:xt,sheenRoughnessMap:K,specularMap:Q,specularColorMap:_t,specularIntensityMap:Ct,transmission:Vt,transmissionMap:U,thicknessMap:J,gradientMap:it,opaque:_.transparent===!1&&_.blending===rs&&_.alphaToCoverage===!1,alphaMap:dt,alphaTest:Mt,alphaHash:St,combine:_.combine,mapUv:et&&f(_.map.channel),aoMapUv:rt&&f(_.aoMap.channel),lightMapUv:ot&&f(_.lightMap.channel),bumpMapUv:ht&&f(_.bumpMap.channel),normalMapUv:ft&&f(_.normalMap.channel),displacementMapUv:Lt&&f(_.displacementMap.channel),emissiveMapUv:Ft&&f(_.emissiveMap.channel),metalnessMapUv:jt&&f(_.metalnessMap.channel),roughnessMapUv:ne&&f(_.roughnessMap.channel),anisotropyMapUv:Yt&&f(_.anisotropyMap.channel),clearcoatMapUv:P&&f(_.clearcoatMap.channel),clearcoatNormalMapUv:T&&f(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:G&&f(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:nt&&f(_.diffuseRoughnessMap.channel),iridescenceMapUv:tt&&f(_.iridescenceMap.channel),iridescenceThicknessMapUv:mt&&f(_.iridescenceThicknessMap.channel),sheenColorMapUv:xt&&f(_.sheenColorMap.channel),sheenRoughnessMapUv:K&&f(_.sheenRoughnessMap.channel),specularMapUv:Q&&f(_.specularMap.channel),specularColorMapUv:_t&&f(_.specularColorMap.channel),specularIntensityMapUv:Ct&&f(_.specularIntensityMap.channel),transmissionMapUv:U&&f(_.transmissionMap.channel),thicknessMapUv:J&&f(_.thicknessMap.channel),alphaMapUv:dt&&f(_.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(ft||ce),vertexNormals:!!D.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!D.attributes.uv&&(et||dt),fog:!!R,useFog:_.fog===!0,fogExp2:!!R&&R.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||D.attributes.normal===void 0&&ft===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:lt,skinning:I.isSkinnedMesh===!0,hasPositionAttribute:D.attributes.position!==void 0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:j,morphTextureStride:ct,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbeGrids:N.filter(bt=>bt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:s.shadowMap.enabled&&C.length>0,shadowMapType:s.shadowMap.type,toneMapping:st,decodeVideoTexture:et&&_.map.isVideoTexture===!0&&se.getTransfer(_.map.colorSpace)===pe,decodeVideoTextureEmissive:Ft&&_.emissiveMap.isVideoTexture===!0&&se.getTransfer(_.emissiveMap.colorSpace)===pe,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===je,flipSided:_.side===en,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:Wt&&_.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Wt&&_.extensions.multiDraw===!0||de)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Nt.vertexUv1s=l.has(1),Nt.vertexUv2s=l.has(2),Nt.vertexUv3s=l.has(3),l.clear(),Nt}function x(_){let w=[];if(_.shaderID?w.push(_.shaderID):(w.push(_.customVertexShaderID),w.push(_.customFragmentShaderID)),_.defines!==void 0)for(let C in _.defines)w.push(C),w.push(_.defines[C]);return _.isRawShaderMaterial===!1&&(m(w,_),g(w,_)),w.push(_.customProgramCacheKey),w.join()}function m(_,w){_.push(w.precision),_.push(w.outputColorSpace),_.push(w.envMapMode),_.push(w.envMapPMREM),_.push(w.envMapMaxLod),_.push(w.envMapSize),_.push(w.mapUv),_.push(w.alphaMapUv),_.push(w.lightMapUv),_.push(w.aoMapUv),_.push(w.bumpMapUv),_.push(w.normalMapUv),_.push(w.displacementMapUv),_.push(w.emissiveMapUv),_.push(w.metalnessMapUv),_.push(w.roughnessMapUv),_.push(w.anisotropyMapUv),_.push(w.clearcoatMapUv),_.push(w.clearcoatNormalMapUv),_.push(w.clearcoatRoughnessMapUv),_.push(w.diffuseRoughnessMapUv),_.push(w.iridescenceMapUv),_.push(w.iridescenceThicknessMapUv),_.push(w.sheenColorMapUv),_.push(w.sheenRoughnessMapUv),_.push(w.specularMapUv),_.push(w.specularColorMapUv),_.push(w.specularIntensityMapUv),_.push(w.transmissionMapUv),_.push(w.thicknessMapUv),_.push(w.combine),_.push(w.fogExp2),_.push(w.sizeAttenuation),_.push(w.morphTargetsCount),_.push(w.numSunLights),_.push(w.numDirLights),_.push(w.numPointLights),_.push(w.numSpotLights),_.push(w.numSpotLightMaps),_.push(w.numHemiLights),_.push(w.numRectAreaLights),_.push(w.numSunLightShadows),_.push(w.numDirLightShadows),_.push(w.numPointLightShadows),_.push(w.numSpotLightShadows),_.push(w.numSpotLightShadowsWithMaps),_.push(w.numLightProbeGrids),_.push(w.shadowMapType),_.push(w.toneMapping),_.push(w.numClippingPlanes),_.push(w.numClipIntersection),_.push(w.depthPacking)}function g(_,w){o.disableAll(),w.instancing&&o.enable(0),w.instancingColor&&o.enable(1),w.instancingMorph&&o.enable(2),w.matcap&&o.enable(3),w.envMap&&o.enable(4),w.normalMapObjectSpace&&o.enable(5),w.normalMapTangentSpace&&o.enable(6),w.clearcoat&&o.enable(7),w.iridescence&&o.enable(8),w.alphaTest&&o.enable(9),w.vertexColors&&o.enable(10),w.vertexAlphas&&o.enable(11),w.vertexUv1s&&o.enable(12),w.vertexUv2s&&o.enable(13),w.vertexUv3s&&o.enable(14),w.vertexTangents&&o.enable(15),w.anisotropy&&o.enable(16),w.alphaHash&&o.enable(17),w.batching&&o.enable(18),w.dispersion&&o.enable(19),w.retroreflection&&o.enable(24),w.diffuseRoughness&&o.enable(25),w.batchingColor&&o.enable(20),w.gradientMap&&o.enable(21),w.packedNormalMap&&o.enable(22),w.vertexNormals&&o.enable(23),_.push(o.mask),o.disableAll(),w.fog&&o.enable(0),w.useFog&&o.enable(1),w.flatShading&&o.enable(2),w.logarithmicDepthBuffer&&o.enable(3),w.reversedDepthBuffer&&o.enable(4),w.skinning&&o.enable(5),w.morphTargets&&o.enable(6),w.morphNormals&&o.enable(7),w.morphColors&&o.enable(8),w.premultipliedAlpha&&o.enable(9),w.shadowMapEnabled&&o.enable(10),w.doubleSided&&o.enable(11),w.flipSided&&o.enable(12),w.useDepthPacking&&o.enable(13),w.dithering&&o.enable(14),w.transmission&&o.enable(15),w.sheen&&o.enable(16),w.opaque&&o.enable(17),w.pointsUvs&&o.enable(18),w.decodeVideoTexture&&o.enable(19),w.decodeVideoTextureEmissive&&o.enable(20),w.alphaToCoverage&&o.enable(21),w.numLightProbeGrids>0&&o.enable(22),w.hasPositionAttribute&&o.enable(23),_.push(o.mask)}function v(_){let w=d[_.type],C;if(w){let A=wi[w];C=e0.clone(A.uniforms)}else C=_.uniforms;return C}function b(_,w){let C=h.get(w);return C!==void 0?++C.usedTimes:(C=new aM(s,w,_,i),c.push(C),h.set(w,C)),C}function y(_){if(--_.usedTimes===0){let w=c.indexOf(_);c[w]=c[c.length-1],c.pop(),h.delete(_.cacheKey),_.destroy()}}function M(_){a.remove(_)}function S(){a.dispose()}return{getParameters:p,getProgramCacheKey:x,getUniforms:v,acquireProgram:b,releaseProgram:y,releaseShaderCache:M,programs:c,dispose:S}}function uM(){let s=new WeakMap;function t(o){return s.has(o)}function e(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function n(o){s.delete(o)}function i(o,a,l){s.get(o)[a]=l}function r(){s=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:r}}function dM(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.materialVariant!==t.materialVariant?s.materialVariant-t.materialVariant:s.z!==t.z?s.z-t.z:s.id-t.id}function M0(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function S0(){let s=[],t=0,e=[],n=[],i=[];function r(){t=0,e.length=0,n.length=0,i.length=0}function o(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function a(d,f,p,x,m,g){let v=s[t];return v===void 0?(v={id:d.id,object:d,geometry:f,material:p,materialVariant:o(d),groupOrder:x,renderOrder:d.renderOrder,z:m,group:g},s[t]=v):(v.id=d.id,v.object=d,v.geometry=f,v.material=p,v.materialVariant=o(d),v.groupOrder=x,v.renderOrder=d.renderOrder,v.z=m,v.group=g),t++,v}function l(d,f,p,x,m,g,v){v.reversedDepth===!0&&(m=-m);let b=a(d,f,p,x,m,g);p.transmission>0?n.push(b):p.transparent===!0?i.push(b):e.push(b)}function c(d,f,p,x,m,g){let v=a(d,f,p,x,m,g);p.transmission>0?n.unshift(v):p.transparent===!0?i.unshift(v):e.unshift(v)}function h(d,f){e.length>1&&e.sort(d||dM),n.length>1&&n.sort(f||M0),i.length>1&&i.sort(f||M0)}function u(){for(let d=t,f=s.length;d<f;d++){let p=s[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:i,init:r,push:l,unshift:c,finish:u,sort:h}}function fM(){let s=new WeakMap;function t(n,i){let r=s.get(n),o;return r===void 0?(o=new S0,s.set(n,[o])):i>=r.length?(o=new S0,r.push(o)):o=r[i],o}function e(){s=new WeakMap}return{get:t,dispose:e}}function pM(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new L,color:new Ht};break;case"SpotLight":e={position:new L,direction:new L,color:new Ht,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new L,color:new Ht,distance:0,decay:0};break;case"HemisphereLight":e={direction:new L,skyColor:new Ht,groundColor:new Ht};break;case"RectAreaLight":e={color:new Ht,position:new L,halfWidth:new L,halfHeight:new L};break}return s[t.id]=e,e}}}function mM(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new at};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new at};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new at,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}var gM=0;function _M(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function xM(s){let t=new pM,e=mM(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new L,r=new qt,o=new qt;function a(c){let h=0,u=0,d=0,f=0,p=0,x=0,m=0,g=0,v=0,b=0,y=0,M=0,S=0,_=0,w=0,C=0;c.sort(_M);for(let I=0,N=c.length;I<N;I++){let R=c[I],D=R.color,F=R.intensity,V=R.distance,z=null;if(R.shadow&&R.shadow.map&&(R.shadow.map.texture.format===as?z=R.shadow.map.texture:z=R.shadow.map.depthTexture||R.shadow.map.texture),R.isAmbientLight)h+=D.r*F,u+=D.g*F,d+=D.b*F;else if(R.isSunLight){let Y=t.get(R);if(Y.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let O=R.shadow,q=e.get(R);q.shadowIntensity=O.intensity,q.shadowBias=O.bias,q.shadowNormalBias=O.normalBias,q.shadowRadius=O.radius,q.shadowMapSize.copy(O.mapSize).multiply(O.getFrameExtents()),n.sunShadow[p]=q,n.sunShadowMap[p]=z;let j=O.getViewportCount();for(let ct=0;ct<j;ct++)n.sunShadowMatrix[x+ct]=O.getMatrix(ct),n.sunShadowCascade[x+ct]=O._cascadeData[ct];x+=j,p++}n.sun[f]=Y,f++}else if(R.isDirectionalLight){let Y=t.get(R);if(Y.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let O=R.shadow,q=e.get(R);q.shadowIntensity=O.intensity,q.shadowBias=O.bias,q.shadowNormalBias=O.normalBias,q.shadowRadius=O.radius,q.shadowMapSize=O.mapSize,n.directionalShadow[m]=q,n.directionalShadowMap[m]=z,n.directionalShadowMatrix[m]=R.shadow.matrix,M++}n.directional[m]=Y,m++}else if(R.isSpotLight){let Y=t.get(R);Y.position.setFromMatrixPosition(R.matrixWorld),Y.color.copy(D).multiplyScalar(F),Y.distance=V,Y.coneCos=Math.cos(R.angle),Y.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),Y.decay=R.decay,n.spot[v]=Y;let O=R.shadow;if(R.map&&(n.spotLightMap[w]=R.map,w++,O.updateMatrices(R),R.castShadow&&C++),n.spotLightMatrix[v]=O.matrix,R.castShadow){let q=e.get(R);q.shadowIntensity=O.intensity,q.shadowBias=O.bias,q.shadowNormalBias=O.normalBias,q.shadowRadius=O.radius,q.shadowMapSize=O.mapSize,n.spotShadow[v]=q,n.spotShadowMap[v]=z,_++}v++}else if(R.isRectAreaLight){let Y=t.get(R);Y.color.copy(D).multiplyScalar(F),Y.halfWidth.set(R.width*.5,0,0),Y.halfHeight.set(0,R.height*.5,0),n.rectArea[b]=Y,b++}else if(R.isPointLight){let Y=t.get(R);if(Y.color.copy(R.color).multiplyScalar(R.intensity),Y.distance=R.distance,Y.decay=R.decay,R.castShadow){let O=R.shadow,q=e.get(R);q.shadowIntensity=O.intensity,q.shadowBias=O.bias,q.shadowNormalBias=O.normalBias,q.shadowRadius=O.radius,q.shadowMapSize=O.mapSize,q.shadowCameraNear=O.camera.near,q.shadowCameraFar=O.camera.far,n.pointShadow[g]=q,n.pointShadowMap[g]=z,n.pointShadowMatrix[g]=R.shadow.matrix,S++}n.point[g]=Y,g++}else if(R.isHemisphereLight){let Y=t.get(R);Y.skyColor.copy(R.color).multiplyScalar(F),Y.groundColor.copy(R.groundColor).multiplyScalar(F),n.hemi[y]=Y,y++}}b>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=wt.LTC_FLOAT_1,n.rectAreaLTC2=wt.LTC_FLOAT_2):(n.rectAreaLTC1=wt.LTC_HALF_1,n.rectAreaLTC2=wt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let A=n.hash;(A.sunLength!==f||A.directionalLength!==m||A.pointLength!==g||A.spotLength!==v||A.rectAreaLength!==b||A.hemiLength!==y||A.numSunShadows!==p||A.numDirectionalShadows!==M||A.numPointShadows!==S||A.numSpotShadows!==_||A.numSpotMaps!==w)&&(n.sun.length=f,n.directional.length=m,n.spot.length=v,n.rectArea.length=b,n.point.length=g,n.hemi.length=y,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.directionalShadowMatrix.length=M,n.pointShadow.length=S,n.pointShadowMap.length=S,n.pointShadowMatrix.length=S,n.spotShadow.length=_,n.spotShadowMap.length=_,n.spotLightMatrix.length=_+w-C,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=C,A.sunLength=f,A.directionalLength=m,A.pointLength=g,A.spotLength=v,A.rectAreaLength=b,A.hemiLength=y,A.numSunShadows=p,A.numDirectionalShadows=M,A.numPointShadows=S,A.numSpotShadows=_,A.numSpotMaps=w,n.version=gM++)}function l(c,h){let u=0,d=0,f=0,p=0,x=0,m=0,g=h.matrixWorldInverse;for(let v=0,b=c.length;v<b;v++){let y=c[v];if(y.isSunLight){let M=n.sun[u];M.direction.setFromMatrixPosition(y.matrixWorld),M.direction.transformDirection(g),u++}else if(y.isDirectionalLight){let M=n.directional[d];M.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),M.direction.sub(i),M.direction.transformDirection(g),d++}else if(y.isSpotLight){let M=n.spot[p];M.position.setFromMatrixPosition(y.matrixWorld),M.position.applyMatrix4(g),M.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),M.direction.sub(i),M.direction.transformDirection(g),p++}else if(y.isRectAreaLight){let M=n.rectArea[x];M.position.setFromMatrixPosition(y.matrixWorld),M.position.applyMatrix4(g),o.identity(),r.copy(y.matrixWorld),r.premultiply(g),o.extractRotation(r),M.halfWidth.set(y.width*.5,0,0),M.halfHeight.set(0,y.height*.5,0),M.halfWidth.applyMatrix4(o),M.halfHeight.applyMatrix4(o),x++}else if(y.isPointLight){let M=n.point[f];M.position.setFromMatrixPosition(y.matrixWorld),M.position.applyMatrix4(g),f++}else if(y.isHemisphereLight){let M=n.hemi[m];M.direction.setFromMatrixPosition(y.matrixWorld),M.direction.transformDirection(g),m++}}}return{setup:a,setupView:l,state:n}}function b0(s){let t=new xM(s),e=[],n=[],i=[];function r(u){h.camera=u,e.length=0,n.length=0,i.length=0}function o(u){u.isLightProbeGrid?i.push(u):e.push(u)}function a(u){n.push(u)}function l(){t.setup(e),i.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function c(u){t.setupView(e,u)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function vM(s){let t=new WeakMap;function e(i,r=0){let o=t.get(i),a;return o===void 0?(a=new b0(s),t.set(i,[a])):r>=o.length?(a=new b0(s),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var yM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,MM=`uniform sampler2D shadow_pass;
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
}`,SM=[new L(1,0,0),new L(-1,0,0),new L(0,1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1)],bM=[new L(0,-1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1),new L(0,-1,0),new L(0,-1,0)],w0=new qt,jo=new L,$u=new L;function wM(s,t,e){let n=new Qi,i=new at,r=new at,o=new he,a=new Al,l=new El,c={},h=e.maxTextureSize,u={[yi]:en,[en]:yi,[je]:je},d=new zn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new at},radius:{value:4}},vertexShader:yM,fragmentShader:MM}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let p=new me;p.setAttribute("position",new Be(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new re(p,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Cs;let g=this.type;this.render=function(S,_,w){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||S.length===0)return;this.type===zl&&(zt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Cs);let C=s.getRenderTarget(),A=s.getActiveCubeFace(),I=s.getActiveMipmapLevel(),N=s.state;N.setBlending(Rs),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let R=g!==this.type;R&&_.traverse(function(D){D.material&&(Array.isArray(D.material)?D.material.forEach(F=>F.needsUpdate=!0):D.material.needsUpdate=!0)});for(let D=0,F=S.length;D<F;D++){let V=S[D],z=V.shadow;if(z===void 0){zt("WebGLShadowMap:",V,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;i.copy(z.mapSize);let Y=z.getFrameExtents();i.multiply(Y),r.copy(z.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/Y.x),i.x=r.x*Y.x,z.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/Y.y),i.y=r.y*Y.y,z.mapSize.y=r.y));let O=s.state.buffers.depth.getReversed();if(z.camera._reversedDepth=O,z.map===null||R===!0){if(z.map!==null&&(z.map.depthTexture!==null&&(z.map.depthTexture.dispose(),z.map.depthTexture=null),z.map.dispose()),this.type===ss){if(V.isPointLight){zt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}z.map=new En(i.x,i.y,{format:as,type:ri,minFilter:dn,magFilter:dn,generateMipmaps:!1}),z.map.texture.name=V.name+".shadowMap",z.map.depthTexture=new Bi(i.x,i.y,yn),z.map.depthTexture.name=V.name+".shadowMapDepth",z.map.depthTexture.format=gi,z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=Le,z.map.depthTexture.magFilter=Le}else V.isPointLight?(z.map=new ea(i.x),z.map.depthTexture=new Mo(i.x,si)):(z.map=new En(i.x,i.y),z.map.depthTexture=new Bi(i.x,i.y,si)),z.map.depthTexture.name=V.name+".shadowMap",z.map.depthTexture.format=gi,this.type===Cs?(z.map.depthTexture.compareFunction=O?Lu:Iu,z.map.depthTexture.minFilter=dn,z.map.depthTexture.magFilter=dn):(z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=Le,z.map.depthTexture.magFilter=Le);z.camera.updateProjectionMatrix()}z.map.isWebGLCubeRenderTarget!==!0&&(z.map.width!==i.x||z.map.height!==i.y)&&z.map.setSize(i.x,i.y);let q=z.map.isWebGLCubeRenderTarget?6:z.getViewportCount();V.isPointLight!==!0&&z.updateMatrices(V,w);let j=(z.camera.layers.mask&4294967294)!==0?z.camera.layers:w.layers;for(let ct=0;ct<q;ct++){let kt=z.getCamera(ct);if(V.isPointLight){let $=z.camera,gt=z.matrix,Et=V.distance||$.far;Et!==$.far&&($.far=Et,$.updateProjectionMatrix()),jo.setFromMatrixPosition(V.matrixWorld),$.position.copy(jo),$u.copy($.position),$u.add(SM[ct]),$.up.copy(bM[ct]),$.lookAt($u),$.updateMatrixWorld(),gt.makeTranslation(-jo.x,-jo.y,-jo.z),w0.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),z._frustum.setFromProjectionMatrix(w0,$.coordinateSystem,$.reversedDepth)}if(z.map.isWebGLCubeRenderTarget)s.setRenderTarget(z.map,ct),s.clear();else{ct===0&&(s.setRenderTarget(z.map),s.clear());let $=z.getViewport(ct);o.set(r.x*$.x,r.y*$.y,r.x*$.z,r.y*$.w),N.viewport(o)}n=z.getFrustum(ct),y(_,w,kt,V,j,this.type)}z.isPointLightShadow!==!0&&this.type===ss&&v(z,w),z.needsUpdate=!1}g=this.type,m.needsUpdate=!1,s.setRenderTarget(C,A,I)};function v(S,_){let w=t.update(x);d.defines.VSM_SAMPLES!==S.blurSamples&&(d.defines.VSM_SAMPLES=S.blurSamples,f.defines.VSM_SAMPLES=S.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),S.mapPass===null?S.mapPass=new En(i.x,i.y,{format:as,type:ri}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),d.uniforms.shadow_pass.value=S.map.depthTexture,d.uniforms.resolution.value.set(S.map.width,S.map.height),d.uniforms.radius.value=S.radius,s.setRenderTarget(S.mapPass),s.clear(),s.renderBufferDirect(_,null,w,d,x,null),f.uniforms.shadow_pass.value=S.mapPass.texture,f.uniforms.resolution.value.set(S.map.width,S.map.height),f.uniforms.radius.value=S.radius,s.setRenderTarget(S.map),s.clear(),s.renderBufferDirect(_,null,w,f,x,null)}function b(S,_,w,C){let A=null,I=w.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(I!==void 0)A=I;else if(A=w.isPointLight===!0?l:a,s.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let N=A.uuid,R=_.uuid,D=c[N];D===void 0&&(D={},c[N]=D);let F=D[R];F===void 0&&(F=A.clone(),D[R]=F,_.addEventListener("dispose",M)),A=F}if(A.visible=_.visible,A.wireframe=_.wireframe,C===ss?A.side=_.shadowSide!==null?_.shadowSide:_.side:A.side=_.shadowSide!==null?_.shadowSide:u[_.side],A.alphaMap=_.alphaMap,A.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,A.map=_.map,A.clipShadows=_.clipShadows,A.clippingPlanes=_.clippingPlanes,A.clipIntersection=_.clipIntersection,A.displacementMap=_.displacementMap,A.displacementScale=_.displacementScale,A.displacementBias=_.displacementBias,A.wireframeLinewidth=_.wireframeLinewidth,A.linewidth=_.linewidth,w.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let N=s.properties.get(A);N.light=w}return A}function y(S,_,w,C,A,I){if(S.visible===!1)return;if(S.layers.test(A)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&I===ss)&&(!S.frustumCulled||S.intersectsFrustum(n))){S.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,S.matrixWorld);let D=t.update(S),F=S.material;if(Array.isArray(F)){let V=D.groups;for(let z=0,Y=V.length;z<Y;z++){let O=V[z],q=F[O.materialIndex];if(q&&q.visible){let j=b(S,q,C,I);S.onBeforeShadow(s,S,_,w,D,j,O),s.renderBufferDirect(w,null,D,j,S,O),S.onAfterShadow(s,S,_,w,D,j,O)}}}else if(F.visible){let V=b(S,F,C,I);S.onBeforeShadow(s,S,_,w,D,V,null),s.renderBufferDirect(w,null,D,V,S,null),S.onAfterShadow(s,S,_,w,D,V,null)}}let R=S.children;for(let D=0,F=R.length;D<F;D++)y(R[D],_,w,C,A,I)}function M(S){S.target.removeEventListener("dispose",M);for(let w in c){let C=c[w],A=S.target.uuid;A in C&&(C[A].dispose(),delete C[A])}}}function TM(s,t){function e(){let U=!1,J=new he,it=null,dt=new he(0,0,0,0);return{setMask:function(Mt){it!==Mt&&!U&&(s.colorMask(Mt,Mt,Mt,Mt),it=Mt)},setLocked:function(Mt){U=Mt},setClear:function(Mt,St,Wt,st,$t){$t===!0&&(Mt*=st,St*=st,Wt*=st),J.set(Mt,St,Wt,st),dt.equals(J)===!1&&(s.clearColor(Mt,St,Wt,st),dt.copy(J))},reset:function(){U=!1,it=null,dt.set(-1,0,0,0)}}}function n(){let U=!1,J=!1,it=null,dt=null,Mt=null;return{setReversed:function(St){if(J!==St){let Wt=t.get("EXT_clip_control");St?Wt.clipControlEXT(Wt.LOWER_LEFT_EXT,Wt.ZERO_TO_ONE_EXT):Wt.clipControlEXT(Wt.LOWER_LEFT_EXT,Wt.NEGATIVE_ONE_TO_ONE_EXT),J=St;let st=Mt;Mt=null,this.setClear(st)}},getReversed:function(){return J},setTest:function(St){St?lt(s.DEPTH_TEST):Ut(s.DEPTH_TEST)},setMask:function(St){it!==St&&!U&&(s.depthMask(St),it=St)},setFunc:function(St){if(J&&(St=Yp[St]),dt!==St){switch(St){case ol:s.depthFunc(s.NEVER);break;case al:s.depthFunc(s.ALWAYS);break;case ll:s.depthFunc(s.LESS);break;case ur:s.depthFunc(s.LEQUAL);break;case cl:s.depthFunc(s.EQUAL);break;case hl:s.depthFunc(s.GEQUAL);break;case ul:s.depthFunc(s.GREATER);break;case dl:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}dt=St}},setLocked:function(St){U=St},setClear:function(St){Mt!==St&&(Mt=St,J&&(St=1-St),s.clearDepth(St))},reset:function(){U=!1,it=null,dt=null,Mt=null,J=!1}}}function i(){let U=!1,J=null,it=null,dt=null,Mt=null,St=null,Wt=null,st=null,$t=null;return{setTest:function(Nt){U||(Nt?lt(s.STENCIL_TEST):Ut(s.STENCIL_TEST))},setMask:function(Nt){J!==Nt&&!U&&(s.stencilMask(Nt),J=Nt)},setFunc:function(Nt,bt,Jt){(it!==Nt||dt!==bt||Mt!==Jt)&&(s.stencilFunc(Nt,bt,Jt),it=Nt,dt=bt,Mt=Jt)},setOp:function(Nt,bt,Jt){(St!==Nt||Wt!==bt||st!==Jt)&&(s.stencilOp(Nt,bt,Jt),St=Nt,Wt=bt,st=Jt)},setLocked:function(Nt){U=Nt},setClear:function(Nt){$t!==Nt&&(s.clearStencil(Nt),$t=Nt)},reset:function(){U=!1,J=null,it=null,dt=null,Mt=null,St=null,Wt=null,st=null,$t=null}}}let r=new e,o=new n,a=new i,l={},c=new WeakMap,h={},u={},d={},f=new WeakMap,p=[],x=null,m=!1,g=null,v=null,b=null,y=null,M=null,S=null,_=null,w=new Ht(0,0,0),C=0,A=!1,I=null,N=null,R=null,D=null,F=null,V=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),z=!1,Y=0,O=s.getParameter(s.VERSION);O.indexOf("WebGL")!==-1?(Y=parseFloat(/^WebGL (\d)/.exec(O)[1]),z=Y>=1):O.indexOf("OpenGL ES")!==-1&&(Y=parseFloat(/^OpenGL ES (\d)/.exec(O)[1]),z=Y>=2);let q=null,j={},ct=s.getParameter(s.SCISSOR_BOX),kt=s.getParameter(s.VIEWPORT),$=new he().fromArray(ct),gt=new he().fromArray(kt);function Et(U,J,it,dt){let Mt=new Uint8Array(4),St=s.createTexture();s.bindTexture(U,St),s.texParameteri(U,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(U,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Wt=0;Wt<it;Wt++)U===s.TEXTURE_3D||U===s.TEXTURE_2D_ARRAY?s.texImage3D(J,0,s.RGBA,1,1,dt,0,s.RGBA,s.UNSIGNED_BYTE,Mt):s.texImage2D(J+Wt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,Mt);return St}let It={};It[s.TEXTURE_2D]=Et(s.TEXTURE_2D,s.TEXTURE_2D,1),It[s.TEXTURE_CUBE_MAP]=Et(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),It[s.TEXTURE_2D_ARRAY]=Et(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),It[s.TEXTURE_3D]=Et(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),lt(s.DEPTH_TEST),o.setFunc(ur),ft(!1),Lt(fu),lt(s.CULL_FACE),ot(Rs);function lt(U){h[U]!==!0&&(s.enable(U),h[U]=!0)}function Ut(U){h[U]!==!1&&(s.disable(U),h[U]=!1)}function de(U,J){return U===s.FRAMEBUFFER?d[s.DRAW_FRAMEBUFFER]===J&&d[s.READ_FRAMEBUFFER]===J?!1:(s.bindFramebuffer(s.FRAMEBUFFER,J),d[s.DRAW_FRAMEBUFFER]=J,d[s.READ_FRAMEBUFFER]=J,!0):d[U]===J?!1:(s.bindFramebuffer(U,J),d[U]=J,!0)}function et(U){return U===s.FRAMEBUFFER&&(U=s.DRAW_FRAMEBUFFER),d[U]||null}function ut(U,J){let it=p,dt=!1;if(U){it=f.get(J),it===void 0&&(it=[],f.set(J,it));let Mt=U.textures;if(it.length!==Mt.length||it[0]!==s.COLOR_ATTACHMENT0){for(let St=0,Wt=Mt.length;St<Wt;St++)it[St]=s.COLOR_ATTACHMENT0+St;it.length=Mt.length,dt=!0}}else it[0]!==s.BACK&&(it[0]=s.BACK,dt=!0);dt&&s.drawBuffers(it)}function Tt(U){return x!==U?(s.useProgram(U),x=U,!0):!1}let X={[Is]:s.FUNC_ADD,[mp]:s.FUNC_SUBTRACT,[gp]:s.FUNC_REVERSE_SUBTRACT};X[_p]=s.MIN,X[xp]=s.MAX;let rt={[Gl]:s.ZERO,[vp]:s.ONE,[yp]:s.SRC_COLOR,[gu]:s.SRC_ALPHA,[Ap]:s.SRC_ALPHA_SATURATE,[wp]:s.DST_COLOR,[Sp]:s.DST_ALPHA,[Mp]:s.ONE_MINUS_SRC_COLOR,[Vo]:s.ONE_MINUS_SRC_ALPHA,[Tp]:s.ONE_MINUS_DST_COLOR,[bp]:s.ONE_MINUS_DST_ALPHA,[Ep]:s.CONSTANT_COLOR,[Cp]:s.ONE_MINUS_CONSTANT_COLOR,[Rp]:s.CONSTANT_ALPHA,[Pp]:s.ONE_MINUS_CONSTANT_ALPHA};function ot(U,J,it,dt,Mt,St,Wt,st,$t,Nt){if(U===Rs){m===!0&&(Ut(s.BLEND),m=!1);return}if(m===!1&&(lt(s.BLEND),m=!0),U!==Vl){if(U!==g||Nt!==A){if((v!==Is||M!==Is)&&(s.blendEquation(s.FUNC_ADD),v=Is,M=Is),Nt)switch(U){case rs:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Ps:s.blendFunc(s.ONE,s.ONE);break;case pu:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case mu:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:Gt("WebGLState: Invalid blending: ",U);break}else switch(U){case rs:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Ps:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case pu:Gt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case mu:Gt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Gt("WebGLState: Invalid blending: ",U);break}b=null,y=null,S=null,_=null,w.set(0,0,0),C=0,g=U,A=Nt}return}Mt=Mt||J,St=St||it,Wt=Wt||dt,(J!==v||Mt!==M)&&(s.blendEquationSeparate(X[J],X[Mt]),v=J,M=Mt),(it!==b||dt!==y||St!==S||Wt!==_)&&(s.blendFuncSeparate(rt[it],rt[dt],rt[St],rt[Wt]),b=it,y=dt,S=St,_=Wt),(st.equals(w)===!1||$t!==C)&&(s.blendColor(st.r,st.g,st.b,$t),w.copy(st),C=$t),g=U,A=!1}function ht(U,J){U.side===je?Ut(s.CULL_FACE):lt(s.CULL_FACE);let it=U.side===en;J&&(it=!it),ft(it),U.blending===rs&&U.transparent===!1?ot(Rs):ot(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),o.setFunc(U.depthFunc),o.setTest(U.depthTest),o.setMask(U.depthWrite),r.setMask(U.colorWrite);let dt=U.stencilWrite;a.setTest(dt),dt&&(a.setMask(U.stencilWriteMask),a.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),a.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),jt(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?lt(s.SAMPLE_ALPHA_TO_COVERAGE):Ut(s.SAMPLE_ALPHA_TO_COVERAGE)}function ft(U){I!==U&&(U?s.frontFace(s.CW):s.frontFace(s.CCW),I=U)}function Lt(U){U!==fp?(lt(s.CULL_FACE),U!==N&&(U===fu?s.cullFace(s.BACK):U===pp?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Ut(s.CULL_FACE),N=U}function Ft(U){U!==R&&(z&&s.lineWidth(U),R=U)}function jt(U,J,it){U?(lt(s.POLYGON_OFFSET_FILL),(D!==J||F!==it)&&(D=J,F=it,o.getReversed()&&(J=-J,it=-it),s.polygonOffset(J,it))):Ut(s.POLYGON_OFFSET_FILL)}function ne(U){U?lt(s.SCISSOR_TEST):Ut(s.SCISSOR_TEST)}function ce(U){U===void 0&&(U=s.TEXTURE0+V-1),q!==U&&(s.activeTexture(U),q=U)}function k(U,J,it){it===void 0&&(q===null?it=s.TEXTURE0+V-1:it=q);let dt=j[it];dt===void 0&&(dt={type:void 0,texture:void 0},j[it]=dt),(dt.type!==U||dt.texture!==J)&&(q!==it&&(s.activeTexture(it),q=it),s.bindTexture(U,J||It[U]),dt.type=U,dt.texture=J)}function Ve(){let U=j[q];U!==void 0&&U.type!==void 0&&(s.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function te(){try{s.compressedTexImage2D(...arguments)}catch(U){Gt("WebGLState:",U)}}function xe(){try{s.compressedTexImage3D(...arguments)}catch(U){Gt("WebGLState:",U)}}function pt(){try{s.texSubImage2D(...arguments)}catch(U){Gt("WebGLState:",U)}}function Ue(){try{s.texSubImage3D(...arguments)}catch(U){Gt("WebGLState:",U)}}function Vt(){try{s.compressedTexSubImage2D(...arguments)}catch(U){Gt("WebGLState:",U)}}function Yt(){try{s.compressedTexSubImage3D(...arguments)}catch(U){Gt("WebGLState:",U)}}function P(){try{s.texStorage2D(...arguments)}catch(U){Gt("WebGLState:",U)}}function T(){try{s.texStorage3D(...arguments)}catch(U){Gt("WebGLState:",U)}}function G(){try{s.texImage2D(...arguments)}catch(U){Gt("WebGLState:",U)}}function nt(){try{s.texImage3D(...arguments)}catch(U){Gt("WebGLState:",U)}}function tt(U){return u[U]!==void 0?u[U]:s.getParameter(U)}function mt(U,J){u[U]!==J&&(s.pixelStorei(U,J),u[U]=J)}function xt(U){$.equals(U)===!1&&(s.scissor(U.x,U.y,U.z,U.w),$.copy(U))}function K(U){gt.equals(U)===!1&&(s.viewport(U.x,U.y,U.z,U.w),gt.copy(U))}function Q(U,J){let it=c.get(J);it===void 0&&(it=new WeakMap,c.set(J,it));let dt=it.get(U);dt===void 0&&(dt=s.getUniformBlockIndex(J,U.name),s.uniformBlockBinding(J,dt,dt),it.set(U,dt))}function _t(U,J,it){let Mt=c.get(J).get(U);l[Mt]!==it&&(s.bindBufferBase(s.UNIFORM_BUFFER,Mt,it),l[Mt]=it)}function Ct(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),h={},u={},q=null,j={},d={},l={},f=new WeakMap,p=[],x=null,m=!1,g=null,v=null,b=null,y=null,M=null,S=null,_=null,w=new Ht(0,0,0),C=0,A=!1,I=null,N=null,R=null,D=null,F=null,$.set(0,0,s.canvas.width,s.canvas.height),gt.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:lt,disable:Ut,bindFramebuffer:de,getBoundFramebuffer:et,drawBuffers:ut,useProgram:Tt,setBlending:ot,setMaterial:ht,setFlipSided:ft,setCullFace:Lt,setLineWidth:Ft,setPolygonOffset:jt,setScissorTest:ne,activeTexture:ce,bindTexture:k,unbindTexture:Ve,compressedTexImage2D:te,compressedTexImage3D:xe,texImage2D:G,texImage3D:nt,pixelStorei:mt,getParameter:tt,updateUBOMapping:Q,uniformBlockBinding:_t,texStorage2D:P,texStorage3D:T,texSubImage2D:pt,texSubImage3D:Ue,compressedTexSubImage2D:Vt,compressedTexSubImage3D:Yt,scissor:xt,viewport:K,reset:Ct}}function AM(s,t,e,n,i,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new at,h=new WeakMap,u=new Set,d,f=new WeakMap,p=new Set,x=new FinalizationRegistry(P=>p.delete(P)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(P,T){return m?new OffscreenCanvas(P,T):fo("canvas")}function v(P,T,G){let nt=1,tt=Yt(P);if((tt.width>G||tt.height>G)&&(nt=G/Math.max(tt.width,tt.height)),nt<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let mt=Math.floor(nt*tt.width),xt=Math.floor(nt*tt.height);d===void 0&&(d=g(mt,xt));let K=T?g(mt,xt):d;return K.width=mt,K.height=xt,K.getContext("2d").drawImage(P,0,0,mt,xt),zt("WebGLRenderer: Texture has been resized from ("+tt.width+"x"+tt.height+") to ("+mt+"x"+xt+")."),K}else return"data"in P&&zt("WebGLRenderer: Image in DataTexture is too big ("+tt.width+"x"+tt.height+")."),P;return P}function b(P){return P.type===yn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:P.generateMipmaps}function y(P){s.generateMipmap(P)}function M(P){return P.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?s.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function S(P,T,G,nt,tt,mt=!1){if(P!==null){if(s[P]!==void 0)return s[P];zt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let xt;nt&&(xt=t.get("EXT_texture_norm16"),xt||zt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let K=T;if(T===s.RED&&(G===s.FLOAT&&(K=s.R32F),G===s.HALF_FLOAT&&(K=s.R16F),G===s.UNSIGNED_BYTE&&(K=s.R8),G===s.UNSIGNED_SHORT&&xt&&(K=xt.R16_EXT),G===s.SHORT&&xt&&(K=xt.R16_SNORM_EXT)),T===s.RED_INTEGER&&(G===s.UNSIGNED_BYTE&&(K=s.R8UI),G===s.UNSIGNED_SHORT&&(K=s.R16UI),G===s.UNSIGNED_INT&&(K=s.R32UI),G===s.BYTE&&(K=s.R8I),G===s.SHORT&&(K=s.R16I),G===s.INT&&(K=s.R32I)),T===s.RG&&(G===s.FLOAT&&(K=s.RG32F),G===s.HALF_FLOAT&&(K=s.RG16F),G===s.UNSIGNED_BYTE&&(K=s.RG8),G===s.UNSIGNED_SHORT&&xt&&(K=xt.RG16_EXT),G===s.SHORT&&xt&&(K=xt.RG16_SNORM_EXT)),T===s.RG_INTEGER&&(G===s.UNSIGNED_BYTE&&(K=s.RG8UI),G===s.UNSIGNED_SHORT&&(K=s.RG16UI),G===s.UNSIGNED_INT&&(K=s.RG32UI),G===s.BYTE&&(K=s.RG8I),G===s.SHORT&&(K=s.RG16I),G===s.INT&&(K=s.RG32I)),T===s.RGB_INTEGER&&(G===s.UNSIGNED_BYTE&&(K=s.RGB8UI),G===s.UNSIGNED_SHORT&&(K=s.RGB16UI),G===s.UNSIGNED_INT&&(K=s.RGB32UI),G===s.BYTE&&(K=s.RGB8I),G===s.SHORT&&(K=s.RGB16I),G===s.INT&&(K=s.RGB32I)),T===s.RGBA_INTEGER&&(G===s.UNSIGNED_BYTE&&(K=s.RGBA8UI),G===s.UNSIGNED_SHORT&&(K=s.RGBA16UI),G===s.UNSIGNED_INT&&(K=s.RGBA32UI),G===s.BYTE&&(K=s.RGBA8I),G===s.SHORT&&(K=s.RGBA16I),G===s.INT&&(K=s.RGBA32I)),T===s.RGB&&(G===s.UNSIGNED_SHORT&&xt&&(K=xt.RGB16_EXT),G===s.SHORT&&xt&&(K=xt.RGB16_SNORM_EXT),G===s.UNSIGNED_INT_5_9_9_9_REV&&(K=s.RGB9_E5),G===s.UNSIGNED_INT_10F_11F_11F_REV&&(K=s.R11F_G11F_B10F)),T===s.RGBA){let Q=mt?uo:se.getTransfer(tt);G===s.FLOAT&&(K=s.RGBA32F),G===s.HALF_FLOAT&&(K=s.RGBA16F),G===s.UNSIGNED_BYTE&&(K=Q===pe?s.SRGB8_ALPHA8:s.RGBA8),G===s.UNSIGNED_SHORT&&xt&&(K=xt.RGBA16_EXT),G===s.SHORT&&xt&&(K=xt.RGBA16_SNORM_EXT),G===s.UNSIGNED_SHORT_4_4_4_4&&(K=s.RGBA4),G===s.UNSIGNED_SHORT_5_5_5_1&&(K=s.RGB5_A1)}return(K===s.R16F||K===s.R32F||K===s.RG16F||K===s.RG32F||K===s.RGBA16F||K===s.RGBA32F)&&t.get("EXT_color_buffer_float"),K}function _(P,T){let G;return P?T===null||T===si||T===Ds?G=s.DEPTH24_STENCIL8:T===yn?G=s.DEPTH32F_STENCIL8:T===Cr&&(G=s.DEPTH24_STENCIL8,zt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===si||T===Ds?G=s.DEPTH_COMPONENT24:T===yn?G=s.DEPTH_COMPONENT32F:T===Cr&&(G=s.DEPTH_COMPONENT16),G}function w(P,T){return b(P)===!0||P.isFramebufferTexture&&P.minFilter!==Le&&P.minFilter!==dn?Math.log2(Math.max(T.width,T.height))+1:P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?T.mipmaps.length:1}function C(P){let T=new WeakRef(P);n.get(P).__ref=T,p.add(T),x.register(P,T,T)}function A(P){let T=n.get(P).__ref;T!==void 0&&(p.delete(T),x.unregister(T))}function I(P){R(P.target)}function N(P){D(P.target)}function R(P){P.removeEventListener("dispose",I),A(P),V(P),P.isVideoTexture&&h.delete(P),P.isHTMLTexture&&u.delete(P)}function D(P){P.removeEventListener("dispose",N),A(P),Y(P)}function F(){for(let P of p){let T=P.deref();T!==void 0&&(T.isRenderTarget===!0?D(T):R(T))}p.clear(),u.clear()}function V(P){let T=n.get(P);if(T.__webglInit===void 0)return;let G=P.source,nt=f.get(G);if(nt){let tt=nt[T.__cacheKey];tt.usedTimes--,tt.usedTimes===0&&z(P),Object.keys(nt).length===0&&f.delete(G)}n.remove(P)}function z(P){let T=n.get(P);s.deleteTexture(T.__webglTexture);let G=P.source,nt=f.get(G);delete nt[T.__cacheKey],o.memory.textures--}function Y(P){let T=n.get(P);T.__depthDisposeCallback&&T.__depthDisposeCallback();let G=P.depthTexture;if(G&&G.renderTarget===P&&R(G),P.isWebGLCubeRenderTarget)for(let tt=0;tt<6;tt++){if(Array.isArray(T.__webglFramebuffer[tt]))for(let mt=0;mt<T.__webglFramebuffer[tt].length;mt++)s.deleteFramebuffer(T.__webglFramebuffer[tt][mt]);else s.deleteFramebuffer(T.__webglFramebuffer[tt]);T.__webglDepthbuffer&&s.deleteRenderbuffer(T.__webglDepthbuffer[tt])}else{if(Array.isArray(T.__webglFramebuffer))for(let tt=0;tt<T.__webglFramebuffer.length;tt++)s.deleteFramebuffer(T.__webglFramebuffer[tt]);else s.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&s.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&s.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let tt=0;tt<T.__webglColorRenderbuffer.length;tt++)T.__webglColorRenderbuffer[tt]&&s.deleteRenderbuffer(T.__webglColorRenderbuffer[tt]);T.__webglDepthRenderbuffer&&s.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let nt=P.textures;for(let tt=0,mt=nt.length;tt<mt;tt++){let xt=n.get(nt[tt]);xt.__webglTexture&&(s.deleteTexture(xt.__webglTexture),o.memory.textures--),n.remove(nt[tt])}n.remove(P)}let O=0;function q(){O=0}function j(){return O}function ct(P){O=P}function kt(){let P=O;return P>=i.maxTextures&&zt("WebGLTextures: Trying to use "+(P+1)+" texture units while this GPU supports only "+i.maxTextures),O+=1,P}function $(P){let T=[];return T.push(P.wrapS),T.push(P.wrapT),T.push(P.wrapR||0),T.push(P.magFilter),T.push(P.minFilter),T.push(P.anisotropy),T.push(P.internalFormat),T.push(P.format),T.push(P.type),T.push(P.generateMipmaps),T.push(P.mipmapsAutoUpdate),T.push(P.premultiplyAlpha),T.push(P.flipY),T.push(P.unpackAlignment),T.push(P.colorSpace),T.join()}function gt(P,T){let G=n.get(P);if(P.isVideoTexture&&Ue(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&G.__version!==P.version){let nt=P.image;if(nt===null)zt("WebGLRenderer: Texture marked for update but no image data found.");else if(nt.complete===!1)zt("WebGLRenderer: Texture marked for update but image is incomplete");else{ot(G,P,T);return}}else P.isExternalTexture&&(G.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(s.TEXTURE_2D,G.__webglTexture,s.TEXTURE0+T)}function Et(P,T){let G=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&G.__version!==P.version){ot(G,P,T);return}else P.isExternalTexture&&(G.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(s.TEXTURE_2D_ARRAY,G.__webglTexture,s.TEXTURE0+T)}function It(P,T){let G=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&G.__version!==P.version){ot(G,P,T);return}e.bindTexture(s.TEXTURE_3D,G.__webglTexture,s.TEXTURE0+T)}function lt(P,T){let G=n.get(P);if(P.version>0&&G.__version!==P.version){ht(G,P,T);return}e.bindTexture(s.TEXTURE_CUBE_MAP,G.__webglTexture,s.TEXTURE0+T)}let Ut={[dr]:s.REPEAT,[fi]:s.CLAMP_TO_EDGE,[fl]:s.MIRRORED_REPEAT},de={[Le]:s.NEAREST,[Wl]:s.NEAREST_MIPMAP_NEAREST,[wu]:s.NEAREST_MIPMAP_LINEAR,[dn]:s.LINEAR,[Np]:s.LINEAR_MIPMAP_NEAREST,[Ls]:s.LINEAR_MIPMAP_LINEAR},et={[Bp]:s.NEVER,[Du]:s.ALWAYS,[kp]:s.LESS,[Iu]:s.LEQUAL,[zp]:s.EQUAL,[Lu]:s.GEQUAL,[Vp]:s.GREATER,[Gp]:s.NOTEQUAL};function ut(P,T){let G=T.magFilter,nt=T.minFilter;if(T.type===yn&&T.format!==gi&&T.format!==Si&&t.has("OES_texture_float_linear")===!1&&((G!==Le||nt!==Le&&nt!==Wl)&&pi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),G=Le,nt=nt!==Le&&nt!==dn&&T.mipmaps.length>0?Wl:Le),s.texParameteri(P,s.TEXTURE_WRAP_S,Ut[T.wrapS]),s.texParameteri(P,s.TEXTURE_WRAP_T,Ut[T.wrapT]),(P===s.TEXTURE_3D||P===s.TEXTURE_2D_ARRAY)&&s.texParameteri(P,s.TEXTURE_WRAP_R,Ut[T.wrapR]),s.texParameteri(P,s.TEXTURE_MAG_FILTER,de[G]),s.texParameteri(P,s.TEXTURE_MIN_FILTER,de[nt]),T.compareFunction&&(s.texParameteri(P,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(P,s.TEXTURE_COMPARE_FUNC,et[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===Le||T.minFilter!==wu&&T.minFilter!==Ls||T.type===yn&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){let tt=t.get("EXT_texture_filter_anisotropic");s.texParameterf(P,tt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,i.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function Tt(P,T){let G=!1;P.__webglInit===void 0&&(P.__webglInit=!0,T.addEventListener("dispose",I),C(T));let nt=T.source,tt=f.get(nt);tt===void 0&&(tt={},f.set(nt,tt));let mt=$(T);if(mt!==P.__cacheKey){tt[mt]===void 0&&(tt[mt]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,G=!0),tt[mt].usedTimes++;let xt=tt[P.__cacheKey];xt!==void 0&&(tt[P.__cacheKey].usedTimes--,xt.usedTimes===0&&z(T)),P.__cacheKey=mt,P.__webglTexture=tt[mt].texture}return G}function X(P,T,G){return Math.floor(Math.floor(P/G)/T)}function rt(P,T,G,nt){let mt=P.updateRanges;if(mt.length===0)e.texSubImage2D(s.TEXTURE_2D,0,0,0,T.width,T.height,G,nt,T.data);else{mt.sort((Ct,U)=>Ct.start-U.start);let xt=0;for(let Ct=1;Ct<mt.length;Ct++){let U=mt[xt],J=mt[Ct],it=U.start+U.count,dt=X(J.start,T.width,4),Mt=X(U.start,T.width,4);J.start<=it+1&&dt===Mt&&X(J.start+J.count-1,T.width,4)===dt?U.count=Math.max(U.count,J.start+J.count-U.start):(++xt,mt[xt]=J)}mt.length=xt+1;let K=e.getParameter(s.UNPACK_ROW_LENGTH),Q=e.getParameter(s.UNPACK_SKIP_PIXELS),_t=e.getParameter(s.UNPACK_SKIP_ROWS);e.pixelStorei(s.UNPACK_ROW_LENGTH,T.width);for(let Ct=0,U=mt.length;Ct<U;Ct++){let J=mt[Ct],it=Math.floor(J.start/4),dt=Math.ceil(J.count/4),Mt=it%T.width,St=Math.floor(it/T.width),Wt=dt,st=1;e.pixelStorei(s.UNPACK_SKIP_PIXELS,Mt),e.pixelStorei(s.UNPACK_SKIP_ROWS,St),e.texSubImage2D(s.TEXTURE_2D,0,Mt,St,Wt,st,G,nt,T.data)}P.clearUpdateRanges(),e.pixelStorei(s.UNPACK_ROW_LENGTH,K),e.pixelStorei(s.UNPACK_SKIP_PIXELS,Q),e.pixelStorei(s.UNPACK_SKIP_ROWS,_t)}}function ot(P,T,G){let nt=s.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(nt=s.TEXTURE_2D_ARRAY),T.isData3DTexture&&(nt=s.TEXTURE_3D);let tt=Tt(P,T),mt=T.source;e.bindTexture(nt,P.__webglTexture,s.TEXTURE0+G);let xt=n.get(mt);if(mt.version!==xt.__version||tt===!0){if(e.activeTexture(s.TEXTURE0+G),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){let st=se.getPrimaries(se.workingColorSpace),$t=T.colorSpace===Vi?null:se.getPrimaries(T.colorSpace),Nt=T.colorSpace===Vi||st===$t?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Nt)}e.pixelStorei(s.UNPACK_ALIGNMENT,T.unpackAlignment);let Q=v(T.image,!1,i.maxTextureSize);Q=Vt(T,Q);let _t=r.convert(T.format,T.colorSpace),Ct=r.convert(T.type),U=S(T.internalFormat,_t,Ct,T.normalized,T.colorSpace,T.isVideoTexture);ut(nt,T);let J,it=T.mipmaps,dt=T.isVideoTexture!==!0,Mt=xt.__version===void 0||tt===!0,St=mt.dataReady,Wt=w(T,Q);if(T.isDepthTexture)U=_(T.format===Si,T.type),Mt&&(dt?e.texStorage2D(s.TEXTURE_2D,1,U,Q.width,Q.height):e.texImage2D(s.TEXTURE_2D,0,U,Q.width,Q.height,0,_t,Ct,null));else if(T.isDataTexture)if(it.length>0){dt&&Mt&&e.texStorage2D(s.TEXTURE_2D,Wt,U,it[0].width,it[0].height);for(let st=0,$t=it.length;st<$t;st++)J=it[st],dt?St&&e.texSubImage2D(s.TEXTURE_2D,st,0,0,J.width,J.height,_t,Ct,J.data):e.texImage2D(s.TEXTURE_2D,st,U,J.width,J.height,0,_t,Ct,J.data);T.generateMipmaps=!1}else dt?(Mt&&e.texStorage2D(s.TEXTURE_2D,Wt,U,Q.width,Q.height),St&&rt(T,Q,_t,Ct)):e.texImage2D(s.TEXTURE_2D,0,U,Q.width,Q.height,0,_t,Ct,Q.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){dt&&Mt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Wt,U,it[0].width,it[0].height,Q.depth);for(let st=0,$t=it.length;st<$t;st++)if(J=it[st],T.format!==Vn)if(_t!==null)if(dt){if(St)if(T.layerUpdates.size>0){let Nt=Gu(J.width,J.height,T.format,T.type);for(let bt of T.layerUpdates){let Jt=J.data.subarray(bt*Nt/J.data.BYTES_PER_ELEMENT,(bt+1)*Nt/J.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,st,0,0,bt,J.width,J.height,1,_t,Jt)}}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,st,0,0,0,J.width,J.height,Q.depth,_t,J.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,st,U,J.width,J.height,Q.depth,0,J.data,0,0);else zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else dt?St&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,st,0,0,0,J.width,J.height,Q.depth,_t,Ct,J.data):e.texImage3D(s.TEXTURE_2D_ARRAY,st,U,J.width,J.height,Q.depth,0,_t,Ct,J.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{dt&&Mt&&e.texStorage2D(s.TEXTURE_2D,Wt,U,it[0].width,it[0].height);for(let st=0,$t=it.length;st<$t;st++)J=it[st],T.format!==Vn?_t!==null?dt?St&&e.compressedTexSubImage2D(s.TEXTURE_2D,st,0,0,J.width,J.height,_t,J.data):e.compressedTexImage2D(s.TEXTURE_2D,st,U,J.width,J.height,0,J.data):zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):dt?St&&e.texSubImage2D(s.TEXTURE_2D,st,0,0,J.width,J.height,_t,Ct,J.data):e.texImage2D(s.TEXTURE_2D,st,U,J.width,J.height,0,_t,Ct,J.data)}else if(T.isDataArrayTexture)if(dt){if(Mt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Wt,U,Q.width,Q.height,Q.depth),St)if(T.layerUpdates.size>0){let st=Gu(Q.width,Q.height,T.format,T.type);for(let $t of T.layerUpdates){let Nt=Q.data.subarray($t*st/Q.data.BYTES_PER_ELEMENT,($t+1)*st/Q.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,$t,Q.width,Q.height,1,_t,Ct,Nt)}T.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,Q.width,Q.height,Q.depth,_t,Ct,Q.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,U,Q.width,Q.height,Q.depth,0,_t,Ct,Q.data);else if(T.isData3DTexture)dt?(Mt&&e.texStorage3D(s.TEXTURE_3D,Wt,U,Q.width,Q.height,Q.depth),St&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,Q.width,Q.height,Q.depth,_t,Ct,Q.data)):e.texImage3D(s.TEXTURE_3D,0,U,Q.width,Q.height,Q.depth,0,_t,Ct,Q.data);else if(T.isFramebufferTexture){if(Mt)if(dt)e.texStorage2D(s.TEXTURE_2D,Wt,U,Q.width,Q.height);else{let st=Q.width,$t=Q.height;for(let Nt=0;Nt<Wt;Nt++)e.texImage2D(s.TEXTURE_2D,Nt,U,st,$t,0,_t,Ct,null),st>>=1,$t>>=1}}else if(T.isHTMLTexture){if(typeof s.texElementSubImage2D=="function"){let st=s.canvas;if(st.getAttribute("content")!=="drawable"&&st.setAttribute("content","drawable"),Q.hasAttribute("drawable")||Q.setAttribute("drawable",""),Q.parentNode!==st){st.appendChild(Q),u.add(T),st.onpaint=Jt=>{let Ge=Jt.changedElements;for(let qn of u)Ge.includes(qn.image)&&(qn.needsUpdate=!0)},st.requestPaint();return}let $t;try{$t=st.getElementImageDefaultSize(Q)}catch(Jt){if(Jt.name!=="InvalidStateError")throw Jt;st.requestPaint();return}let Nt=Math.ceil($t.width),bt=Math.ceil($t.height);if(Nt===0||bt===0)return;(Mt||P.__width!==Nt||P.__height!==bt)&&(e.texImage2D(s.TEXTURE_2D,0,s.RGBA8,Nt,bt,0,s.RGBA,s.UNSIGNED_BYTE,null),P.__width=Nt,P.__height=bt),s.texElementSubImage2D(s.TEXTURE_2D,0,0,0,Q,{width:Nt,height:bt}),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(it.length>0){if(dt&&Mt){let st=Yt(it[0]);e.texStorage2D(s.TEXTURE_2D,Wt,U,st.width,st.height)}for(let st=0,$t=it.length;st<$t;st++)J=it[st],dt?St&&e.texSubImage2D(s.TEXTURE_2D,st,0,0,_t,Ct,J):e.texImage2D(s.TEXTURE_2D,st,U,_t,Ct,J);T.generateMipmaps=!1}else if(dt){if(Mt){let st=Yt(Q);e.texStorage2D(s.TEXTURE_2D,Wt,U,st.width,st.height)}St&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,_t,Ct,Q)}else e.texImage2D(s.TEXTURE_2D,0,U,_t,Ct,Q);b(T)&&T.mipmapsAutoUpdate===!0&&y(nt),xt.__version=mt.version,T.onUpdate&&T.onUpdate(T)}P.__version=T.version}function ht(P,T,G){if(T.image.length!==6)return;let nt=Tt(P,T),tt=T.source;e.bindTexture(s.TEXTURE_CUBE_MAP,P.__webglTexture,s.TEXTURE0+G);let mt=n.get(tt);if(tt.version!==mt.__version||nt===!0){e.activeTexture(s.TEXTURE0+G);let xt=se.getPrimaries(se.workingColorSpace),K=T.colorSpace===Vi?null:se.getPrimaries(T.colorSpace),Q=T.colorSpace===Vi||xt===K?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(s.UNPACK_ALIGNMENT,T.unpackAlignment),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Q);let _t=T.isCompressedTexture||T.image[0].isCompressedTexture,Ct=T.image[0]&&T.image[0].isDataTexture,U=[];for(let bt=0;bt<6;bt++)!_t&&!Ct?U[bt]=v(T.image[bt],!0,i.maxCubemapSize):U[bt]=Ct?T.image[bt].image:T.image[bt],U[bt]=Vt(T,U[bt]);let J=U[0],it=r.convert(T.format,T.colorSpace),dt=r.convert(T.type),Mt=S(T.internalFormat,it,dt,T.normalized,T.colorSpace),St=T.isVideoTexture!==!0,Wt=mt.__version===void 0||nt===!0,st=tt.dataReady,$t=w(T,J);ut(s.TEXTURE_CUBE_MAP,T);let Nt;if(T.isDepthTexture){if(Mt=_(T.format===Si,T.type),Wt)if(St)e.texStorage2D(s.TEXTURE_CUBE_MAP,1,Mt,J.width,J.height);else for(let bt=0;bt<6;bt++)e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,Mt,J.width,J.height,0,it,dt,null)}else if(_t){St&&Wt&&e.texStorage2D(s.TEXTURE_CUBE_MAP,$t,Mt,J.width,J.height);for(let bt=0;bt<6;bt++){Nt=U[bt].mipmaps;for(let Jt=0;Jt<Nt.length;Jt++){let Ge=Nt[Jt];T.format!==Vn?it!==null?St?st&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+bt,Jt,0,0,Ge.width,Ge.height,it,Ge.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+bt,Jt,Mt,Ge.width,Ge.height,0,Ge.data):zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):St?st&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+bt,Jt,0,0,Ge.width,Ge.height,it,dt,Ge.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+bt,Jt,Mt,Ge.width,Ge.height,0,it,dt,Ge.data)}}}else{if(Nt=T.mipmaps,St&&Wt){Nt.length>0&&$t++;let bt=Yt(U[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,$t,Mt,bt.width,bt.height)}for(let bt=0;bt<6;bt++)if(Ct){St?st&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,0,0,U[bt].width,U[bt].height,it,dt,U[bt].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,Mt,U[bt].width,U[bt].height,0,it,dt,U[bt].data);for(let Jt=0;Jt<Nt.length;Jt++){let qn=Nt[Jt].image[bt].image;St?st&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+bt,Jt+1,0,0,qn.width,qn.height,it,dt,qn.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+bt,Jt+1,Mt,qn.width,qn.height,0,it,dt,qn.data)}}else{St?st&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,0,0,it,dt,U[bt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,Mt,it,dt,U[bt]);for(let Jt=0;Jt<Nt.length;Jt++){let Ge=Nt[Jt];St?st&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+bt,Jt+1,0,0,it,dt,Ge.image[bt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+bt,Jt+1,Mt,it,dt,Ge.image[bt])}}}b(T)&&T.mipmapsAutoUpdate===!0&&y(s.TEXTURE_CUBE_MAP),mt.__version=tt.version,T.onUpdate&&T.onUpdate(T)}P.__version=T.version}function ft(P,T,G,nt,tt,mt){let xt=r.convert(G.format,G.colorSpace),K=r.convert(G.type),Q=S(G.internalFormat,xt,K,G.normalized,G.colorSpace),_t=n.get(T),Ct=n.get(G);if(Ct.__renderTarget=T,!_t.__hasExternalTextures){let U=Math.max(1,T.width>>mt),J=Math.max(1,T.height>>mt);tt===s.TEXTURE_3D||tt===s.TEXTURE_2D_ARRAY?e.texImage3D(tt,mt,Q,U,J,T.depth,0,xt,K,null):e.texImage2D(tt,mt,Q,U,J,0,xt,K,null)}e.bindFramebuffer(s.FRAMEBUFFER,P),pt(T)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,nt,tt,Ct.__webglTexture,0,xe(T)):(tt===s.TEXTURE_2D||tt>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&tt<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,nt,tt,Ct.__webglTexture,mt),e.bindFramebuffer(s.FRAMEBUFFER,null)}function Lt(P,T,G){if(s.bindRenderbuffer(s.RENDERBUFFER,P),T.depthBuffer){let nt=T.depthTexture,tt=nt&&nt.isDepthTexture?nt.type:null,mt=_(T.stencilBuffer,tt),xt=T.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;pt(T)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,xe(T),mt,T.width,T.height):G?s.renderbufferStorageMultisample(s.RENDERBUFFER,xe(T),mt,T.width,T.height):s.renderbufferStorage(s.RENDERBUFFER,mt,T.width,T.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,xt,s.RENDERBUFFER,P)}else{let nt=T.textures;for(let tt=0;tt<nt.length;tt++){let mt=nt[tt],xt=r.convert(mt.format,mt.colorSpace),K=r.convert(mt.type),Q=S(mt.internalFormat,xt,K,mt.normalized,mt.colorSpace);pt(T)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,xe(T),Q,T.width,T.height):G?s.renderbufferStorageMultisample(s.RENDERBUFFER,xe(T),Q,T.width,T.height):s.renderbufferStorage(s.RENDERBUFFER,Q,T.width,T.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Ft(P,T,G){let nt=T.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(s.FRAMEBUFFER,P),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let tt=n.get(T.depthTexture);tt.__renderTarget=T;let mt=nt?T.depthTexture.image[0]:T.depthTexture.image;(!tt.__webglTexture||mt.width!==T.width||mt.height!==T.height)&&(mt.width=T.width,mt.height=T.height,T.depthTexture.needsUpdate=!0),nt?lt(T.depthTexture,0):gt(T.depthTexture,0);let xt=tt.__webglTexture,K=xe(T),Q=nt?s.TEXTURE_CUBE_MAP_POSITIVE_X+G:s.TEXTURE_2D,_t=T.depthTexture.format===Si?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(T.depthTexture.format===gi)pt(T)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,_t,Q,xt,0,K):s.framebufferTexture2D(s.FRAMEBUFFER,_t,Q,xt,0);else if(T.depthTexture.format===Si)pt(T)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,_t,Q,xt,0,K):s.framebufferTexture2D(s.FRAMEBUFFER,_t,Q,xt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function jt(P){let T=n.get(P),G=P.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==P.depthTexture){let nt=P.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),nt){let tt=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,nt.removeEventListener("dispose",tt)};nt.addEventListener("dispose",tt),T.__depthDisposeCallback=tt}T.__boundDepthTexture=nt}if(P.depthTexture&&!T.__autoAllocateDepthBuffer)if(G)for(let nt=0;nt<6;nt++)Ft(T.__webglFramebuffer[nt],P,nt);else P.texture.mipmaps.length>0?Ft(T.__webglFramebuffer[0],P,0):Ft(T.__webglFramebuffer,P,0);else if(G){T.__webglDepthbuffer=[];for(let nt=0;nt<6;nt++)if(e.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer[nt]),T.__webglDepthbuffer[nt]===void 0)T.__webglDepthbuffer[nt]=s.createRenderbuffer(),Lt(T.__webglDepthbuffer[nt],P,!1);else{let tt=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,mt=T.__webglDepthbuffer[nt];s.bindRenderbuffer(s.RENDERBUFFER,mt),s.framebufferRenderbuffer(s.FRAMEBUFFER,tt,s.RENDERBUFFER,mt)}}else if(P.texture.mipmaps.length>0?e.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer[0]):e.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=s.createRenderbuffer(),Lt(T.__webglDepthbuffer,P,!1);else{let tt=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,mt=T.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,mt),s.framebufferRenderbuffer(s.FRAMEBUFFER,tt,s.RENDERBUFFER,mt)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function ne(P,T,G){let nt=n.get(P);T!==void 0&&ft(nt.__webglFramebuffer,P,P.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),G!==void 0&&jt(P)}function ce(P){let T=P.texture,G=n.get(P),nt=n.get(T);P.addEventListener("dispose",N),C(P);let tt=P.textures,mt=P.isWebGLCubeRenderTarget===!0,xt=tt.length>1;if(xt||(nt.__webglTexture===void 0&&(nt.__webglTexture=s.createTexture()),nt.__version=T.version,o.memory.textures++),mt){G.__webglFramebuffer=[];for(let K=0;K<6;K++)if(T.mipmaps.length>0){G.__webglFramebuffer[K]=[];for(let Q=0;Q<T.mipmaps.length;Q++)G.__webglFramebuffer[K][Q]=s.createFramebuffer()}else G.__webglFramebuffer[K]=s.createFramebuffer()}else{if(T.mipmaps.length>0){G.__webglFramebuffer=[];for(let K=0;K<T.mipmaps.length;K++)G.__webglFramebuffer[K]=s.createFramebuffer()}else G.__webglFramebuffer=s.createFramebuffer();if(xt)for(let K=0,Q=tt.length;K<Q;K++){let _t=n.get(tt[K]);_t.__webglTexture===void 0&&(_t.__webglTexture=s.createTexture(),o.memory.textures++)}if(P.samples>0&&pt(P)===!1){G.__webglMultisampledFramebuffer=s.createFramebuffer(),G.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let K=0;K<tt.length;K++){let Q=tt[K];G.__webglColorRenderbuffer[K]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,G.__webglColorRenderbuffer[K]);let _t=r.convert(Q.format,Q.colorSpace),Ct=r.convert(Q.type),U=S(Q.internalFormat,_t,Ct,Q.normalized,Q.colorSpace,P.isXRRenderTarget===!0),J=xe(P);s.renderbufferStorageMultisample(s.RENDERBUFFER,J,U,P.width,P.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+K,s.RENDERBUFFER,G.__webglColorRenderbuffer[K])}s.bindRenderbuffer(s.RENDERBUFFER,null),P.depthBuffer&&(G.__webglDepthRenderbuffer=s.createRenderbuffer(),Lt(G.__webglDepthRenderbuffer,P,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(mt){e.bindTexture(s.TEXTURE_CUBE_MAP,nt.__webglTexture),ut(s.TEXTURE_CUBE_MAP,T);for(let K=0;K<6;K++)if(T.mipmaps.length>0)for(let Q=0;Q<T.mipmaps.length;Q++)ft(G.__webglFramebuffer[K][Q],P,T,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+K,Q);else ft(G.__webglFramebuffer[K],P,T,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+K,0);b(T)?y(s.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}else if(xt){for(let K=0,Q=tt.length;K<Q;K++){let _t=tt[K],Ct=n.get(_t),U=s.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(U=P.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(U,Ct.__webglTexture),ut(U,_t),ft(G.__webglFramebuffer,P,_t,s.COLOR_ATTACHMENT0+K,U,0),b(_t)&&y(U)}e.unbindTexture()}else{let K=s.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(K=P.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(K,nt.__webglTexture),ut(K,T),T.mipmaps.length>0)for(let Q=0;Q<T.mipmaps.length;Q++)ft(G.__webglFramebuffer[Q],P,T,s.COLOR_ATTACHMENT0,K,Q);else ft(G.__webglFramebuffer,P,T,s.COLOR_ATTACHMENT0,K,0);b(T)?y(K):T.mipmaps.length>0&&s.texParameteri(K,s.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}P.depthBuffer&&jt(P)}function k(P){let T=P.textures;for(let G=0,nt=T.length;G<nt;G++){let tt=T[G];if(b(tt)&&tt.mipmapsAutoUpdate===!0){let mt=M(P),xt=n.get(tt).__webglTexture;e.bindTexture(mt,xt),y(mt),e.unbindTexture()}}}let Ve=[];function te(P){if(P.samples>0){if(pt(P)===!1){let T=P.textures,G=P.width,nt=P.height,tt=s.COLOR_BUFFER_BIT,mt=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,xt=n.get(P),K=T.length>1;if(K)for(let _t=0;_t<T.length;_t++)e.bindFramebuffer(s.FRAMEBUFFER,xt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+_t,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,xt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+_t,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,xt.__webglMultisampledFramebuffer),P.texture.mipmaps.length>0?e.bindFramebuffer(s.DRAW_FRAMEBUFFER,xt.__webglFramebuffer[0]):e.bindFramebuffer(s.DRAW_FRAMEBUFFER,xt.__webglFramebuffer);for(let _t=0;_t<T.length;_t++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(tt|=s.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(tt|=s.STENCIL_BUFFER_BIT)),K){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,xt.__webglColorRenderbuffer[_t]);let Ct=n.get(T[_t]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,Ct,0)}s.blitFramebuffer(0,0,G,nt,0,0,G,nt,tt,s.NEAREST),l===!0&&(Ve.length=0,Ve.push(s.COLOR_ATTACHMENT0+_t),P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&Ve.push(mt),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Ve))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),K)for(let _t=0;_t<T.length;_t++){e.bindFramebuffer(s.FRAMEBUFFER,xt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+_t,s.RENDERBUFFER,xt.__webglColorRenderbuffer[_t]);let Ct=n.get(T[_t]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,xt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+_t,s.TEXTURE_2D,Ct,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,xt.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&l){let T=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[T])}}}function xe(P){return Math.min(i.maxSamples,P.samples)}function pt(P){let T=n.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function Ue(P){let T=o.render.frame;h.get(P)!==T&&(h.set(P,T),P.update())}function Vt(P,T){let G=P.colorSpace,nt=P.format,tt=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||G!==ho&&G!==Vi&&(se.getTransfer(G)===pe?(nt!==Vn||tt!==vn)&&zt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Gt("WebGLTextures: Unsupported texture color space:",G)),T}function Yt(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=kt,this.resetTextureUnits=q,this.getTextureUnits=j,this.setTextureUnits=ct,this.setTexture2D=gt,this.setTexture2DArray=Et,this.setTexture3D=It,this.setTextureCube=lt,this.rebindTextures=ne,this.setupRenderTarget=ce,this.updateRenderTargetMipmap=k,this.updateMultisampleRenderTarget=te,this.setupDepthRenderbuffer=jt,this.setupFrameBufferTexture=ft,this.useMultisampledRTT=pt,this.dispose=F}function EM(s,t){function e(n,i=Vi){let r,o=se.getTransfer(i);if(n===vn)return s.UNSIGNED_BYTE;if(n===ql)return s.UNSIGNED_SHORT_4_4_4_4;if(n===Yl)return s.UNSIGNED_SHORT_5_5_5_1;if(n===Eu)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===Cu)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===Tu)return s.BYTE;if(n===Au)return s.SHORT;if(n===Cr)return s.UNSIGNED_SHORT;if(n===Xl)return s.INT;if(n===si)return s.UNSIGNED_INT;if(n===yn)return s.FLOAT;if(n===ri)return s.HALF_FLOAT;if(n===Ru)return s.ALPHA;if(n===Pu)return s.RGB;if(n===Vn)return s.RGBA;if(n===gi)return s.DEPTH_COMPONENT;if(n===Si)return s.DEPTH_STENCIL;if(n===Zl)return s.RED;if(n===$l)return s.RED_INTEGER;if(n===as)return s.RG;if(n===Jl)return s.RG_INTEGER;if(n===Kl)return s.RGBA_INTEGER;if(n===Xo||n===qo||n===Yo||n===Zo)if(o===pe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Xo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===qo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Yo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Zo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Xo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===qo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Yo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Zo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ql||n===jl||n===tc||n===ec)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Ql)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===jl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===tc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ec)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===nc||n===ic||n===sc||n===rc||n===oc||n===$o||n===ac)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===nc||n===ic)return o===pe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===sc)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===rc)return r.COMPRESSED_R11_EAC;if(n===oc)return r.COMPRESSED_SIGNED_R11_EAC;if(n===$o)return r.COMPRESSED_RG11_EAC;if(n===ac)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===lc||n===cc||n===hc||n===uc||n===dc||n===fc||n===pc||n===mc||n===gc||n===_c||n===xc||n===vc||n===yc||n===Mc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===lc)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===cc)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===hc)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===uc)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===dc)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===fc)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===pc)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===mc)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===gc)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===_c)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===xc)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===vc)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===yc)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Mc)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Sc||n===bc||n===wc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Sc)return o===pe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===bc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===wc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Tc||n===Ac||n===Jo||n===Ec)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Tc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Ac)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Jo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ec)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ds?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:e}}var CM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,RM=`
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

}`,id=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new So(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new zn({vertexShader:CM,fragmentShader:RM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new re(new kn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},sd=class extends _i{constructor(t,e){super();let n=this,i=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,p=null,x=typeof XRWebGLBinding<"u",m=new id,g={},v=e.getContextAttributes(),b=null,y=null,M=[],S=[],_=new at,w=null,C=null,A=new Xe;A.viewport=new he;let I=new Xe;I.viewport=new he;let N=[A,I],R=new Bl,D=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let gt=M[$];return gt===void 0&&(gt=new _r,M[$]=gt),gt.getTargetRaySpace()},this.getControllerGrip=function($){let gt=M[$];return gt===void 0&&(gt=new _r,M[$]=gt),gt.getGripSpace()},this.getHand=function($){let gt=M[$];return gt===void 0&&(gt=new _r,M[$]=gt),gt.getHandSpace()};function V($){let gt=S.indexOf($.inputSource);if(gt===-1)return;let Et=M[gt];Et!==void 0&&(Et.update($.inputSource,$.frame,c||o),Et.dispatchEvent({type:$.type,data:$.inputSource}))}function z(){i.removeEventListener("select",V),i.removeEventListener("selectstart",V),i.removeEventListener("selectend",V),i.removeEventListener("squeeze",V),i.removeEventListener("squeezestart",V),i.removeEventListener("squeezeend",V),i.removeEventListener("end",z),i.removeEventListener("inputsourceschange",Y);for(let $=0;$<M.length;$++){let gt=S[$];gt!==null&&(S[$]=null,M[$].disconnect(gt))}D=null,F=null,m.reset();for(let $ in g)delete g[$];if(t.setRenderTarget(b),f=null,d=null,u=null,i=null,y=null,kt.stop(),n.isPresenting=!1,t.setPixelRatio(w),t.setSize(_.width,_.height,!1),C!==null){let $=C.camera;$.fov=C.fov,$.zoom=C.zoom,$.updateProjectionMatrix(),C=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){r=$,n.isPresenting===!0&&zt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){a=$,n.isPresenting===!0&&zt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function($){c=$},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(i,e)),u},this.getFrame=function(){return p},this.getSession=function(){return i},this.setSession=async function($){if(i=$,i!==null){if(b=t.getRenderTarget(),i.addEventListener("select",V),i.addEventListener("selectstart",V),i.addEventListener("selectend",V),i.addEventListener("squeeze",V),i.addEventListener("squeezestart",V),i.addEventListener("squeezeend",V),i.addEventListener("end",z),i.addEventListener("inputsourceschange",Y),v.xrCompatible!==!0&&await e.makeXRCompatible(),w=t.getPixelRatio(),t.getSize(_),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let Et=null,It=null,lt=null;v.depth&&(lt=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Et=v.stencil?Si:gi,It=v.stencil?Ds:si);let Ut={colorFormat:e.RGBA8,depthFormat:lt,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(Ut),i.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),y=new En(d.textureWidth,d.textureHeight,{format:Vn,type:vn,depthTexture:new Bi(d.textureWidth,d.textureHeight,It,void 0,void 0,void 0,void 0,void 0,void 0,Et),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let Et={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(i,e,Et),i.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new En(f.framebufferWidth,f.framebufferHeight,{format:Vn,type:vn,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await i.requestReferenceSpace(a),kt.setContext(i),kt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function Y($){for(let gt=0;gt<$.removed.length;gt++){let Et=$.removed[gt],It=S.indexOf(Et);It>=0&&(S[It]=null,M[It].disconnect(Et))}for(let gt=0;gt<$.added.length;gt++){let Et=$.added[gt],It=S.indexOf(Et);if(It===-1){for(let Ut=0;Ut<M.length;Ut++)if(Ut>=S.length){S.push(Et),It=Ut;break}else if(S[Ut]===null){S[Ut]=Et,It=Ut;break}if(It===-1)break}let lt=M[It];lt&&lt.connect(Et)}}function O($,gt){gt===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(gt.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(i===null)return;let gt=$.near,Et=$.far;m.texture!==null&&(m.depthNear>0&&(gt=m.depthNear),m.depthFar>0&&(Et=m.depthFar)),R.near=I.near=A.near=gt,R.far=I.far=A.far=Et,(D!==R.near||F!==R.far)&&(i.updateRenderState({depthNear:R.near,depthFar:R.far}),D=R.near,F=R.far),R.layers.mask=$.layers.mask|6,A.layers.mask=R.layers.mask&-5,I.layers.mask=R.layers.mask&-3;let It=$.parent,lt=R.cameras;O(R,It);for(let Ut=0;Ut<lt.length;Ut++)O(lt[Ut],It);R.projectionMatrix.copy(A.projectionMatrix),R.projectionMatrixInverse.copy(A.projectionMatrixInverse),C===null&&$.isPerspectiveCamera&&(C={camera:$,fov:$.fov,zoom:$.zoom}),q($,R,It)};function q($,gt,Et){Et===null?$.matrix.copy(gt.matrixWorld):($.matrix.copy(Et.matrixWorld),$.matrix.invert(),$.matrix.multiply(gt.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(gt.projectionMatrix),$.projectionMatrixInverse.copy(gt.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=mr*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return R},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function($){l=$,d!==null&&(d.fixedFoveation=$),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=$)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(R)},this.getCameraTexture=function($){return g[$]};let j=null;function ct($,gt){if(h=gt.getViewerPose(c||o),p=gt,h!==null){let Et=h.views;f!==null&&(t.setRenderTargetFramebuffer(y,f.framebuffer),t.setRenderTarget(y));let It=!1;Et.length!==R.cameras.length&&(R.cameras.length=0,It=!0);for(let et=0;et<Et.length;et++){let ut=Et[et],Tt=null;if(f!==null)Tt=f.getViewport(ut);else{let rt=u.getViewSubImage(d,ut);Tt=rt.viewport,et===0&&(t.setRenderTargetTextures(y,rt.colorTexture,rt.depthStencilTexture),t.setRenderTarget(y))}let X=N[et];X===void 0&&(X=new Xe,X.layers.enable(et),X.viewport=new he,N[et]=X),X.matrix.fromArray(ut.transform.matrix),X.matrix.decompose(X.position,X.quaternion,X.scale),X.projectionMatrix.fromArray(ut.projectionMatrix),X.projectionMatrixInverse.copy(X.projectionMatrix).invert(),X.viewport.set(Tt.x,Tt.y,Tt.width,Tt.height),et===0&&(R.matrix.copy(X.matrix),R.matrix.decompose(R.position,R.quaternion,R.scale)),It===!0&&R.cameras.push(X)}let lt=i.enabledFeatures;if(lt&&lt.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&x){u=n.getBinding();let et=u.getDepthInformation(Et[0]);et&&et.isValid&&et.texture&&m.init(et,i.renderState)}if(lt&&lt.includes("camera-access")&&x){t.state.unbindTexture(),u=n.getBinding();for(let et=0;et<Et.length;et++){let ut=Et[et].camera;if(ut){let Tt=g[ut];Tt||(Tt=new So,g[ut]=Tt);let X=u.getCameraImage(ut);Tt.sourceTexture=X}}}}for(let Et=0;Et<M.length;Et++){let It=S[Et],lt=M[Et];It!==null&&lt!==void 0&&lt.update(It,gt,c||o)}j&&j($,gt),gt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:gt}),p=null}let kt=new T0;kt.setAnimationLoop(ct),this.setAnimationLoop=function($){j=$},this.dispose=function(){}}},PM=new qt,U0=new Zt;U0.set(-1,0,0,0,1,0,0,0,1);function IM(s,t){function e(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,ku(s)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function i(m,g,v,b,y){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),u(m,g)):g.isMeshPhongMaterial?(r(m,g),h(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),d(m,g),g.isMeshPhysicalMaterial&&f(m,g,y)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),x(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(o(m,g),g.isLineDashedMaterial&&a(m,g)):g.isPointsMaterial?l(m,g,v,b):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,e(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===en&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,e(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===en&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,e(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,e(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let v=t.get(g),b=v.envMap,y=v.envMapRotation;b&&(m.envMap.value=b,m.envMapRotation.value.setFromMatrix4(PM.makeRotationFromEuler(y)).transpose(),b.isCubeTexture&&b.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(U0),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,m.aoMapTransform))}function o(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform))}function a(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,v,b){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*v,m.scale.value=b*.5,g.map&&(m.map.value=g.map,e(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function u(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function d(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function f(m,g,v){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===en&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function x(m,g){let v=t.get(g).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function LM(s,t,e,n){let i={},r={};function o(v,b){let y=b.program;n.uniformBlockBinding(v,y,i[v.id])}function a(v,b){let y=i[v.id];y===void 0&&(p(v),y=l(v),i[v.id]=y,v.addEventListener("dispose",m));let M=b.program;n.updateUBOMapping(v,M);let S=t.render.frame;r[v.id]!==S&&(c(v),r[v.id]=S)}function l(v){let b=s.createBuffer(),y=v.__size,M=v.usage;return s.bindBuffer(s.UNIFORM_BUFFER,b),s.bufferData(s.UNIFORM_BUFFER,y,M),s.bindBuffer(s.UNIFORM_BUFFER,null),b}function c(v){let b=i[v.id],y=v.uniforms,M=v.__cache;s.bindBuffer(s.UNIFORM_BUFFER,b);for(let S=0,_=y.length;S<_;S++){let w=y[S];if(Array.isArray(w))for(let C=0,A=w.length;C<A;C++)h(w[C],S,C,M);else h(w,S,0,M)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function h(v,b,y,M){if(d(v,b,y,M)===!0){let S=v.__offset,_=v.value;if(Array.isArray(_)){let w=0;for(let C=0;C<_.length;C++){let A=_[C],I=x(A,!0);u(A,v.__data,w),w+=I.storage/Float32Array.BYTES_PER_ELEMENT}}else u(_,v.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,S,v.__data)}}function u(v,b,y){typeof v=="number"||typeof v=="boolean"?b[y]=v:v.isMatrix3?(b[y]=v.elements[0],b[y+1]=v.elements[1],b[y+2]=v.elements[2],b[y+3]=0,b[y+4]=v.elements[3],b[y+5]=v.elements[4],b[y+6]=v.elements[5],b[y+7]=0,b[y+8]=v.elements[6],b[y+9]=v.elements[7],b[y+10]=v.elements[8],b[y+11]=0):ArrayBuffer.isView(v)?b.set(v.subarray(0,b.length-y),y):v.toArray(b,y)}function d(v,b,y,M){let S=v.value,_=b+"_"+y;if(Array.isArray(S)){M[_]===void 0&&(M[_]=[]);let w=M[_],C=!1;for(let A=0;A<S.length;A++)f(S[A],w,A)===!0&&(C=!0);return C}return f(S,M,_)}function f(v,b,y){if(b[y]===void 0)return typeof v=="number"||typeof v=="boolean"?b[y]=v:ArrayBuffer.isView(v)?b[y]=v.slice():b[y]=v.clone(),!0;{let M=b[y];if(typeof v=="number"||typeof v=="boolean"){if(M!==v)return b[y]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(M.equals(v)===!1)return M.copy(v),!0}}return!1}function p(v){let b=v.uniforms,y=0,M=16;for(let _=0,w=b.length;_<w;_++){let C=Array.isArray(b[_])?b[_]:[b[_]];for(let A=0,I=C.length;A<I;A++){let N=C[A],R=Array.isArray(N.value)?N.value:[N.value],D=Array.isArray(b[_])||Array.isArray(N.value),F=y;for(let z=0,Y=R.length;z<Y;z++){let O=R[z],q=x(O,D),j=y%M,ct=j%q.boundary,kt=j+ct;y+=ct,kt!==0&&M-kt<q.storage&&(y+=M-kt),z===0&&(F=y),y+=q.storage}let V=N.type==="int"?Int32Array:N.type==="uint"?Uint32Array:Float32Array;N.__data=new V((y-F)/Float32Array.BYTES_PER_ELEMENT),N.__offset=F}}let S=y%M;return S>0&&(y+=M-S),v.__size=y,v.__cache={},this}function x(v,b){let y={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(y.boundary=4,y.storage=4):v.isVector2?(y.boundary=8,y.storage=8):v.isVector3||v.isColor?(y.boundary=16,y.storage=12):v.isVector4?(y.boundary=16,y.storage=16):v.isMatrix3?(y.boundary=16,y.storage=48):v.isMatrix4?(y.boundary=16,y.storage=64):v.isTexture?zt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(y.boundary=16,y.storage=v.byteLength):zt("WebGLRenderer: Unsupported uniform value type.",v),b===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function m(v){let b=v.target;b.removeEventListener("dispose",m),s.deleteBuffer(i[b.id]),delete i[b.id],delete r[b.id]}function g(){for(let v in i)s.deleteBuffer(i[v]);i={},r={}}return{bind:o,update:a,dispose:g}}var DM=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),bi=null;function NM(){return bi===null&&(bi=new Mr(DM,16,16,as,ri),bi.name="DFG_LUT",bi.minFilter=dn,bi.magFilter=dn,bi.wrapS=fi,bi.wrapT=fi,bi.generateMipmaps=!1,bi.needsUpdate=!0),bi}var Ti=class{constructor(t={}){let{canvas:e=Wp(),context:n=null,depth:i=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=vn}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let x=f,m=new Set([Kl,Jl,$l]),g=new Set([vn,si,Cr,Ds,ql,Yl]),v=new Uint32Array(4),b=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[],intensity:[]},M=null,S=null,_=[],w=[],C=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Mi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,I=!1,N=null,R=null,D=null,F=null;this._outputColorSpace=Ce;let V=0,z=0,Y=null,O=-1,q=null,j=new he,ct=new he,kt=null,$=new Ht(0),gt=0,Et=e.width,It=e.height,lt=1,Ut=null,de=null,et=new he(0,0,Et,It),ut=new he(0,0,Et,It),Tt=!1,X=new Qi,rt=new xl,ot=!1,ht=!1,ft=new qt,Lt=new L,Ft=new he,jt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ne=!1;function ce(){return Y===null?lt:1}let k=n;function Ve(E,B){return e.getContext(E,B)}let te,xe,pt,Ue,Vt,Yt,P,T,G,nt,tt,mt,xt,K,Q,_t,Ct,U,J,it,dt,Mt,St;try{let E={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",$t,!1),e.addEventListener("webglcontextrestored",Nt,!1),e.addEventListener("webglcontextcreationerror",bt,!1),k===null){let B="webgl2";if(k=Ve(B,E),k===null)throw Ve(B)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Wt()}catch(E){throw e.removeEventListener("webglcontextlost",$t,!1),e.removeEventListener("webglcontextrestored",Nt,!1),e.removeEventListener("webglcontextcreationerror",bt,!1),Gt("WebGLRenderer: "+E.message),E}function Wt(){te=new Xy(k),te.init(),dt=new EM(k,te),xe=new Ny(k,te,t,dt),pt=new TM(k,te),xe.reversedDepthBuffer&&d&&pt.buffers.depth.setReversed(!0),R=k.createFramebuffer(),D=k.createFramebuffer(),F=k.createFramebuffer(),Ue=new Zy(k),Vt=new uM,Yt=new AM(k,te,pt,Vt,xe,dt,Ue),P=new Wy(A),T=new Y_(k),Mt=new Ly(k,T),G=new qy(k,T,Ue,Mt),nt=new Jy(k,G,T,Mt,Ue),U=new $y(k,xe,Yt),Q=new Uy(Vt),tt=new hM(A,P,te,xe,Mt,Q),mt=new IM(A,Vt),xt=new fM,K=new vM(te),Ct=new Iy(A,P,pt,nt,p,l),_t=new wM(A,nt,xe),St=new LM(k,Ue,xe,pt),J=new Dy(k,te,Ue),it=new Yy(k,te,Ue),Ue.programs=tt.programs,A.capabilities=xe,A.extensions=te,A.properties=Vt,A.renderLists=xt,A.shadowMap=_t,A.state=pt,A.info=Ue}x!==vn&&(C=new Qy(x,e.width,e.height,a,i,r));let st=new sd(A,k);this.xr=st,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){let E=te.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=te.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return lt},this.setPixelRatio=function(E){E===void 0||E===lt||(lt=E,this.setSize(Et,It,!1))},this.getSize=function(E){return E.set(Et,It)},this.setSize=function(E,B,Z=!0){if(st.isPresenting){zt("WebGLRenderer: Can't change size while VR device is presenting.");return}Et=E,It=B,e.width=Math.floor(E*lt),e.height=Math.floor(B*lt),Z===!0&&(e.style.width=E+"px",e.style.height=B+"px"),C!==null&&C.setSize(e.width,e.height),this.setViewport(0,0,E,B)},this.getDrawingBufferSize=function(E){return E.set(Et*lt,It*lt).floor()},this.setDrawingBufferSize=function(E,B,Z){Et=E,It=B,lt=Z,e.width=Math.floor(E*Z),e.height=Math.floor(B*Z),C!==null&&C.setSize(e.width,e.height),this.setViewport(0,0,E,B)},this.setEffects=function(E){if(x===vn){Gt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(E){for(let B=0;B<E.length;B++)if(E[B].isOutputPass===!0){zt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}C.setEffects(E||[])},this.getCurrentViewport=function(E){return E.copy(j)},this.getViewport=function(E){return E.copy(et)},this.setViewport=function(E,B,Z,H){E.isVector4?et.set(E.x,E.y,E.z,E.w):et.set(E,B,Z,H),pt.viewport(j.copy(et).multiplyScalar(ce()).round())},this.getScissor=function(E){return E.copy(ut)},this.setScissor=function(E,B,Z,H){E.isVector4?ut.set(E.x,E.y,E.z,E.w):ut.set(E,B,Z,H),pt.scissor(ct.copy(ut).multiplyScalar(ce()).round())},this.getScissorTest=function(){return Tt},this.setScissorTest=function(E){pt.setScissorTest(Tt=E)},this.setOpaqueSort=function(E){Ut=E},this.setTransparentSort=function(E){de=E},this.getClearColor=function(E){return E.copy(Ct.getClearColor())},this.setClearColor=function(){Ct.setClearColor(...arguments)},this.getClearAlpha=function(){return Ct.getClearAlpha()},this.setClearAlpha=function(){Ct.setClearAlpha(...arguments)},this.clear=function(E=!0,B=!0,Z=!0){let H=0;if(E){let W=!1;if(Y!==null){let vt=Y.texture.format;W=m.has(vt)}if(W){let vt=Y.texture.type,Rt=g.has(vt),yt=Ct.getClearColor(),At=Ct.getClearAlpha(),Bt=yt.r,Xt=yt.g,ie=yt.b;Rt?(v[0]=Bt,v[1]=Xt,v[2]=ie,v[3]=At,k.clearBufferuiv(k.COLOR,0,v)):(b[0]=Bt,b[1]=Xt,b[2]=ie,b[3]=At,k.clearBufferiv(k.COLOR,0,b))}else H|=k.COLOR_BUFFER_BIT}B&&(H|=k.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Z&&(H|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),H!==0&&k.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(E){E.setRenderer(this),N=E},this.dispose=function(){e.removeEventListener("webglcontextlost",$t,!1),e.removeEventListener("webglcontextrestored",Nt,!1),e.removeEventListener("webglcontextcreationerror",bt,!1),C!==null&&C.dispose(),Ct.dispose(),xt.dispose(),K.dispose(),Yt.dispose(),Vt.dispose(),P.dispose(),nt.dispose(),G.dispose(),Mt.dispose(),St.dispose(),tt.dispose(),st.dispose(),st.removeEventListener("sessionstart",Td),st.removeEventListener("sessionend",Ad),ds.stop()};function $t(E){E.preventDefault(),Uu("WebGLRenderer: Context Lost."),I=!0}function Nt(){Uu("WebGLRenderer: Context Restored."),I=!1;let E=Ue.autoReset,B=_t.enabled,Z=_t.autoUpdate,H=_t.needsUpdate,W=_t.type;Wt(),Ue.autoReset=E,_t.enabled=B,_t.autoUpdate=Z,_t.needsUpdate=H,_t.type=W}function bt(E){Gt("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function Jt(E){let B=E.target;B.removeEventListener("dispose",Jt),Ge(B)}function Ge(E){qn(E),Vt.remove(E)}function qn(E){let B=Vt.get(E).programs;B!==void 0&&(B.forEach(function(Z){tt.releaseProgram(Z)}),(E.isShaderMaterial||E.isNodeMaterial)&&tt.releaseShaderCache(E))}this.renderBufferDirect=function(E,B,Z,H,W,vt){B===null&&(B=jt);let Rt=W.isMesh&&W.matrixWorld.determinantAffine()<0,yt=dm(E,B,Z,H,W);pt.setMaterial(H,Rt);let At=Z.index,Bt=1;if(H.wireframe===!0){if(At=G.getWireframeAttribute(Z),At===void 0)return;Bt=2}let Xt=Z.drawRange,ie=Z.attributes.position,Dt=Xt.start*Bt,ee=(Xt.start+Xt.count)*Bt;vt!==null&&(Dt=Math.max(Dt,vt.start*Bt),ee=Math.min(ee,(vt.start+vt.count)*Bt)),At!==null?(Dt=Math.max(Dt,0),ee=Math.min(ee,At.count)):ie!=null&&(Dt=Math.max(Dt,0),ee=Math.min(ee,ie.count));let Fe=ee-Dt;if(Fe<0||Fe===1/0)return;Mt.setup(W,H,yt,Z,At);let Me,ve=J;if(At!==null&&(Me=T.get(At),ve=it,ve.setIndex(Me)),W.isMesh)H.wireframe===!0?(pt.setLineWidth(H.wireframeLinewidth*ce()),ve.setMode(k.LINES)):ve.setMode(k.TRIANGLES);else if(W.isLine){let nn=H.linewidth;nn===void 0&&(nn=1),pt.setLineWidth(nn*ce()),W.isLineSegments?ve.setMode(k.LINES):W.isLineLoop?ve.setMode(k.LINE_LOOP):ve.setMode(k.LINE_STRIP)}else W.isPoints?ve.setMode(k.POINTS):W.isSprite&&ve.setMode(k.TRIANGLES);if(W.isBatchedMesh)if(te.get("WEBGL_multi_draw"))ve.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{let nn=W._multiDrawStarts,Pt=W._multiDrawCounts,un=W._multiDrawCount,fe=At?T.get(At).bytesPerElement:1,fs=Vt.get(H).currentProgram.getUniforms();for(let sn=0;sn<un;sn++)fs.setValue(k,"_gl_DrawID",sn),ve.render(nn[sn]/fe,Pt[sn])}else if(W.isInstancedMesh)ve.renderInstances(Dt,Fe,W.count);else if(Z.isInstancedBufferGeometry){let nn=Z._maxInstanceCount!==void 0?Z._maxInstanceCount:1/0,Pt=Math.min(Z.instanceCount,nn);ve.renderInstances(Dt,Fe,Pt)}else ve.render(Dt,Fe)};function wd(E,B,Z,H){N!==null&&E.isNodeMaterial&&N.setObject(H,E),ot===!0&&Q.setState(E,Z,!1),E.transparent===!0&&E.side===je&&E.forceSinglePass===!1?(E.side=en,E.needsUpdate=!0,Fr(E,B,H),E.side=yi,E.needsUpdate=!0,Fr(E,B,H),E.side=je):Fr(E,B,H)}this.compile=function(E,B,Z=null){Z===null&&(Z=E),N!==null&&N.renderStart(E,B,Z),S=K.get(Z),S.init(B),w.push(S),Z.traverseVisible(function(W){W.isLight&&W.layers.test(B.layers)&&(S.pushLight(W),W.castShadow&&S.pushShadow(W))}),E!==Z&&E.traverseVisible(function(W){W.isLight&&W.layers.test(B.layers)&&(S.pushLight(W),W.castShadow&&S.pushShadow(W))}),S.setupLights(),N!==null&&N.updateLights(S.state.lightsArray),ht=this.localClippingEnabled,ot=Q.init(this.clippingPlanes,ht),ot===!0&&Q.setGlobalState(this.clippingPlanes,B),N!==null&&_t.render(S.state.shadowsArray,Z,B);let H=new Set;return E.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;let vt=W.material;if(vt)if(Array.isArray(vt))for(let Rt=0;Rt<vt.length;Rt++){let yt=vt[Rt];wd(yt,Z,B,W),H.add(yt)}else wd(vt,Z,B,W),H.add(vt)}),S=w.pop(),N!==null&&N.renderEnd(),H},this.compileAsync=function(E,B,Z=null){let H=this.compile(E,B,Z);return new Promise(W=>{function vt(){if(H.forEach(function(Rt){let At=Vt.get(Rt).currentProgram;(At===void 0||At.isReady())&&H.delete(Rt)}),H.size===0){W(E);return}setTimeout(vt,10)}te.get("KHR_parallel_shader_compile")!==null?vt():setTimeout(vt,10)})};let Kc=null;function hm(E){Kc&&Kc(E)}function Td(){ds.stop()}function Ad(){ds.start()}let ds=new T0;ds.setAnimationLoop(hm),typeof self<"u"&&ds.setContext(self),this.setAnimationLoop=function(E){Kc=E,st.setAnimationLoop(E),E===null?ds.stop():ds.start()},st.addEventListener("sessionstart",Td),st.addEventListener("sessionend",Ad),this.render=function(E,B){if(B!==void 0&&B.isCamera!==!0){Gt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;N!==null&&N.renderStart(E,B);let Z=st.enabled===!0&&st.isPresenting===!0,H=C!==null&&(Y===null||Z)&&C.begin(A,Y);if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),st.enabled===!0&&st.isPresenting===!0&&(C===null||C.isCompositing()===!1)&&(st.cameraAutoUpdate===!0&&st.updateCamera(B),B=st.getCamera()),E.isScene===!0&&E.onBeforeRender(A,E,B,Y),S=K.get(E,w.length),S.init(B),S.state.textureUnits=Yt.getTextureUnits(),w.push(S),ft.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),B.isArrayCamera?rt.setFromArrayCamera(B):X.setFromProjectionMatrix(ft,Bn,B.reversedDepth),ht=this.localClippingEnabled,ot=Q.init(this.clippingPlanes,ht),M=xt.get(E,_.length),M.init(),_.push(M),this.info.render.frame++,st.enabled===!0&&st.isPresenting===!0){let Rt=A.xr.getDepthSensingMesh();Rt!==null&&Qc(Rt,B,-1/0,A.sortObjects)}Qc(E,B,0,A.sortObjects),M.finish(),N!==null&&N.updateLights(S.state.lightsArray),A.sortObjects===!0&&M.sort(Ut,de),ne=st.enabled===!1||st.isPresenting===!1||st.hasDepthSensing()===!1,ne&&Ct.addToRenderList(M,E),this.info.autoReset===!0&&this.info.reset(),ot===!0&&Q.beginShadows();let W=S.state.shadowsArray;if(_t.render(W,E,B),ot===!0&&Q.endShadows(),(H&&C.hasRenderPass())===!1){let Rt=M.opaque,yt=M.transmissive;if(S.setupLights(),B.isArrayCamera){let At=B.cameras;if(yt.length>0)for(let Bt=0,Xt=At.length;Bt<Xt;Bt++){let ie=At[Bt];Cd(Rt,yt,E,ie)}ne&&Ct.render(E);for(let Bt=0,Xt=At.length;Bt<Xt;Bt++){let ie=At[Bt];Ed(M,E,ie,ie.viewport)}}else yt.length>0&&Cd(Rt,yt,E,B),ne&&Ct.render(E),Ed(M,E,B)}Y!==null&&z===0&&(Yt.updateMultisampleRenderTarget(Y),Yt.updateRenderTargetMipmap(Y)),H&&C.end(A),E.isScene===!0&&E.onAfterRender(A,E,B),Mt.resetDefaultState(),O=-1,q=null,w.pop(),w.length>0?(S=w[w.length-1],Yt.setTextureUnits(S.state.textureUnits),ot===!0&&Q.setGlobalState(A.clippingPlanes,S.state.camera)):S=null,_.pop(),_.length>0?M=_[_.length-1]:M=null,N!==null&&N.renderEnd()};function Qc(E,B,Z,H){if(E.visible===!1)return;if(E.layers.test(B.layers)){if(E.isGroup)Z=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(B);else if(E.isLight)S.pushLight(E),E.castShadow&&S.pushShadow(E);else if(E.isSprite){let Rt=B.isArrayCamera?rt:X;if(!E.frustumCulled||E.intersectsFrustum(Rt)){H&&Ft.setFromMatrixPosition(E.matrixWorld).applyMatrix4(ft);let yt=nt.update(E),At=E.material;At.visible&&M.push(E,yt,At,Z,Ft.z,null,B)}}else if(E.isMesh||E.isLine||E.isPoints){let Rt=B.isArrayCamera?rt:X;if(!E.frustumCulled||E.intersectsFrustum(Rt)){let yt=nt.update(E),At=E.material;if(H&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Ft.copy(E.boundingSphere.center)):(yt.boundingSphere===null&&yt.computeBoundingSphere(),Ft.copy(yt.boundingSphere.center)),Ft.applyMatrix4(E.matrixWorld).applyMatrix4(ft)),Array.isArray(At)){let Bt=yt.groups;for(let Xt=0,ie=Bt.length;Xt<ie;Xt++){let Dt=Bt[Xt],ee=At[Dt.materialIndex];ee&&ee.visible&&M.push(E,yt,ee,Z,Ft.z,Dt,B)}}else At.visible&&M.push(E,yt,At,Z,Ft.z,null,B)}}}let vt=E.children;for(let Rt=0,yt=vt.length;Rt<yt;Rt++)Qc(vt[Rt],B,Z,H)}function Ed(E,B,Z,H){let{opaque:W,transmissive:vt,transparent:Rt}=E;S.setupLightsView(Z),ot===!0&&Q.setGlobalState(A.clippingPlanes,Z),H&&pt.viewport(j.copy(H)),W.length>0&&ua(W,B,Z),vt.length>0&&ua(vt,B,Z),Rt.length>0&&ua(Rt,B,Z),pt.buffers.depth.setTest(!0),pt.buffers.depth.setMask(!0),pt.buffers.color.setMask(!0),pt.setPolygonOffset(!1)}function Cd(E,B,Z,H){if((Z.isScene===!0?Z.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[H.id]===void 0){let Dt=te.has("EXT_color_buffer_half_float")||te.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[H.id]=new En(1,1,{generateMipmaps:!0,type:Dt?ri:vn,minFilter:Ls,samples:Math.max(4,xe.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:se.workingColorSpace})}let vt=S.state.transmissionRenderTarget[H.id],Rt=H.viewport||j;vt.setSize(Rt.z*A.transmissionResolutionScale,Rt.w*A.transmissionResolutionScale);let yt=A.getRenderTarget(),At=A.getActiveCubeFace(),Bt=A.getActiveMipmapLevel();A.setRenderTarget(vt),A.getClearColor($),gt=A.getClearAlpha(),gt<1&&A.setClearColor(16777215,.5),A.clear(),ne&&Ct.render(Z);let Xt=A.toneMapping;A.toneMapping=Mi;let ie=H.viewport;if(H.viewport!==void 0&&(H.viewport=void 0),S.setupLightsView(H),ot===!0&&Q.setGlobalState(A.clippingPlanes,H),ua(E,Z,H),Yt.updateMultisampleRenderTarget(vt),Yt.updateRenderTargetMipmap(vt),te.has("WEBGL_multisampled_render_to_texture")===!1){let Dt=!1;for(let ee=0,Fe=B.length;ee<Fe;ee++){let Me=B[ee],{object:ve,geometry:nn,material:Pt,group:un}=Me;if(Pt.side===je&&ve.layers.test(H.layers)){let fe=Pt.side;Pt.side=en,Pt.needsUpdate=!0,Rd(ve,Z,H,nn,Pt,un),Pt.side=fe,Pt.needsUpdate=!0,Dt=!0}}Dt===!0&&(Yt.updateMultisampleRenderTarget(vt),Yt.updateRenderTargetMipmap(vt))}A.setRenderTarget(yt,At,Bt),A.setClearColor($,gt),ie!==void 0&&(H.viewport=ie),A.toneMapping=Xt}function ua(E,B,Z){let H=B.isScene===!0?B.overrideMaterial:null;for(let W=0,vt=E.length;W<vt;W++){let Rt=E[W],{object:yt,geometry:At,group:Bt}=Rt,Xt=Rt.material;Xt.allowOverride===!0&&H!==null&&(Xt=H),yt.layers.test(Z.layers)&&Rd(yt,B,Z,At,Xt,Bt)}}function Rd(E,B,Z,H,W,vt){N!==null&&W.isNodeMaterial&&N.setObject(E,W),E.onBeforeRender(A,B,Z,H,W,vt),E.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),W.onBeforeRender(A,B,Z,H,E,vt),W.transparent===!0&&W.side===je&&W.forceSinglePass===!1?(W.side=en,W.needsUpdate=!0,A.renderBufferDirect(Z,B,H,W,E,vt),W.side=yi,W.needsUpdate=!0,A.renderBufferDirect(Z,B,H,W,E,vt),W.side=je):A.renderBufferDirect(Z,B,H,W,E,vt),E.onAfterRender(A,B,Z,H,W,vt)}function Pd(E){let B=0;for(let Z of E)Z.texture!==null&&B++;return B}function Fr(E,B,Z){B.isScene!==!0&&(B=jt);let H=Vt.get(E),W=S.state.lights,vt=S.state.shadowsArray,Rt=W.state.version,yt=tt.getParameters(E,W.state,vt,B,Z,S.state.lightProbeGridArray),At=tt.getProgramCacheKey(yt),Bt=H.programs;H.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?B.environment:null,H.fog=B.fog;let Xt=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;H.envMap=P.get(E.envMap||H.environment,Xt),H.envMapRotation=H.environment!==null&&E.envMap===null?B.environmentRotation:E.envMapRotation,Bt===void 0&&(E.addEventListener("dispose",Jt),Bt=new Map,H.programs=Bt,H.programVariants=new Map);let ie=Bt.get(At);if(ie!==void 0){if(H.currentProgram===ie&&H.lightsStateVersion===Rt)return Ld(E,yt),ie}else yt.uniforms=tt.getUniforms(E),N!==null&&E.isNodeMaterial&&N.build(E,Z,yt),E.onBeforeCompile(yt,A),ie=tt.acquireProgram(yt,At),Bt.set(At,ie),H.uniforms=yt.uniforms;let Dt=H.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Dt.clippingPlanes=Q.uniform),Ld(E,yt),H.needsLights=pm(E),H.lightsStateVersion=Rt,H.needsLights&&(Dt.ambientLightColor.value=W.state.ambient,Dt.sunLights.value=W.state.sun,Dt.sunLightShadows.value=W.state.sunShadow,Dt.directionalLights.value=W.state.directional,Dt.directionalLightShadows.value=W.state.directionalShadow,Dt.spotLights.value=W.state.spot,Dt.spotLightShadows.value=W.state.spotShadow,Dt.rectAreaLights.value=W.state.rectArea,Dt.ltc_1.value=W.state.rectAreaLTC1,Dt.ltc_2.value=W.state.rectAreaLTC2,Dt.pointLights.value=W.state.point,Dt.pointLightShadows.value=W.state.pointShadow,Dt.hemisphereLights.value=W.state.hemi,Dt.sunShadowMatrix.value=W.state.sunShadowMatrix,Dt.sunShadowCascade.value=W.state.sunShadowCascade,Dt.directionalShadowMatrix.value=W.state.directionalShadowMatrix,Dt.spotLightMatrix.value=W.state.spotLightMatrix,Dt.spotLightMap.value=W.state.spotLightMap,Dt.pointShadowMatrix.value=W.state.pointShadowMatrix),H.numLightProbeGrids=Pd(S.state.lightProbeGridArray),H.currentProgram=ie,H.uniformsList=null,ie}function um(E,B,Z,H,W){let vt=Vt.get(E),Rt=vt.currentProgram.id+","+H+","+W,yt=vt.programVariants.get(Rt);return yt===void 0?(yt=Fr(E,B,Z),vt.programVariants.set(Rt,yt)):(vt.currentProgram=yt,vt.uniformsList=null,vt.outputColorSpace=H,vt.toneMapping=W),yt}function Id(E){if(E.uniformsList===null){let B=E.currentProgram.getUniforms();E.uniformsList=Rr.seqWithValue(B.seq,E.uniforms)}return E.uniformsList}function Ld(E,B){let Z=Vt.get(E);Z.outputColorSpace=B.outputColorSpace,Z.batching=B.batching,Z.batchingColor=B.batchingColor,Z.instancing=B.instancing,Z.instancingColor=B.instancingColor,Z.instancingMorph=B.instancingMorph,Z.skinning=B.skinning,Z.morphTargets=B.morphTargets,Z.morphNormals=B.morphNormals,Z.morphColors=B.morphColors,Z.morphTargetsCount=B.morphTargetsCount,Z.numClippingPlanes=B.numClippingPlanes,Z.numIntersection=B.numClipIntersection,Z.vertexAlphas=B.vertexAlphas,Z.vertexTangents=B.vertexTangents,Z.toneMapping=B.toneMapping}function dm(E,B,Z,H,W){B.isScene!==!0&&(B=jt),Yt.resetTextureUnits();let vt=B.fog,Rt=H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial?B.environment:null,yt=Y===null?A.outputColorSpace:Y.isXRRenderTarget===!0?Y.texture.colorSpace:se.workingColorSpace,At=H.isMeshStandardMaterial||H.isMeshLambertMaterial&&!H.envMap||H.isMeshPhongMaterial&&!H.envMap,Bt=P.get(H.envMap||Rt,At),Xt=H.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,ie=!!Z.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),Dt=!!Z.morphAttributes.position,ee=!!Z.morphAttributes.normal,Fe=!!Z.morphAttributes.color,Me=Mi;H.toneMapped&&(Y===null||Y.isXRRenderTarget===!0)&&(Me=A.toneMapping);let ve=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,nn=ve!==void 0?ve.length:0,Pt=Vt.get(H),un=S.state.lights;if(ot===!0&&(ht===!0||E!==q)){let be=E===q&&H.id===O;Q.setState(H,E,be)}let fe=!1,fs=!1;H.version===Pt.__version?Pt.needsLights&&Pt.lightsStateVersion!==un.state.version||W.isBatchedMesh&&Pt.batching===!1||!W.isBatchedMesh&&Pt.batching===!0||W.isBatchedMesh&&Pt.batchingColor===!0&&W._colorsTexture===null||W.isBatchedMesh&&Pt.batchingColor===!1&&W._colorsTexture!==null||W.isInstancedMesh&&Pt.instancing===!1||!W.isInstancedMesh&&Pt.instancing===!0||W.isSkinnedMesh&&Pt.skinning===!1||!W.isSkinnedMesh&&Pt.skinning===!0||W.isInstancedMesh&&Pt.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&Pt.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&Pt.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&Pt.instancingMorph===!1&&W.morphTexture!==null||Pt.envMap!==Bt||H.fog===!0&&Pt.fog!==vt||Pt.numClippingPlanes!==void 0&&(Pt.numClippingPlanes!==Q.numPlanes||Pt.numIntersection!==Q.numIntersection)||Pt.vertexAlphas!==Xt||Pt.vertexTangents!==ie||Pt.morphTargets!==Dt||Pt.morphNormals!==ee||Pt.morphColors!==Fe||Pt.morphTargetsCount!==nn||Pt.numLightProbeGrids!==Pd(S.state.lightProbeGridArray)?fe=!0:(Pt.outputColorSpace!==yt||Pt.toneMapping!==Me)&&(fs=!0):(fe=!0,Pt.__version=H.version);let sn=Pt.currentProgram;(fe===!0||fs===!0)&&(sn=fs===!0?um(H,B,W,yt,Me):Fr(H,B,W),N&&H.isNodeMaterial&&N.onUpdateProgram(H,sn,Pt));let da=!1,Gi=!1,ps=!1,le=sn.getUniforms(),Ke=Pt.uniforms;if(pt.useProgram(sn.program)&&(da=!0,Gi=!0,ps=!0),H.id!==O&&(O=H.id,Gi=!0),da||q!==E){pt.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),le.setValue(k,"projectionMatrix",E.projectionMatrix),le.setValue(k,"viewMatrix",E.matrixWorldInverse);let Ye=le.map.cameraPosition;Ye!==void 0&&Ye.setValue(k,Lt.setFromMatrixPosition(E.matrixWorld)),xe.logarithmicDepthBuffer&&le.setValue(k,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&le.setValue(k,"isOrthographic",E.isOrthographicCamera===!0),q!==E&&(q=E,Gi=!0,ps=!0)}if(Pt.needsLights&&(un.state.sunShadowMap.length>0&&le.setValue(k,"sunShadowMap",un.state.sunShadowMap,Yt),un.state.directionalShadowMap.length>0&&le.setValue(k,"directionalShadowMap",un.state.directionalShadowMap,Yt),un.state.spotShadowMap.length>0&&le.setValue(k,"spotShadowMap",un.state.spotShadowMap,Yt),un.state.pointShadowMap.length>0&&le.setValue(k,"pointShadowMap",un.state.pointShadowMap,Yt)),W.isSkinnedMesh){le.setOptional(k,W,"bindMatrix"),le.setOptional(k,W,"bindMatrixInverse");let be=W.skeleton;be&&(be.boneTexture===null&&be.computeBoneTexture(),le.setValue(k,"boneTexture",be.boneTexture,Yt))}W.isBatchedMesh&&(le.setOptional(k,W,"batchingTexture"),le.setValue(k,"batchingTexture",W._matricesTexture,Yt),le.setOptional(k,W,"batchingIdTexture"),le.setValue(k,"batchingIdTexture",W._indirectTexture,Yt),le.setOptional(k,W,"batchingColorTexture"),W._colorsTexture!==null&&le.setValue(k,"batchingColorTexture",W._colorsTexture,Yt));let Yn=Z.morphAttributes;if((Yn.position!==void 0||Yn.normal!==void 0||Yn.color!==void 0)&&U.update(W,Z,sn),(Gi||Pt.receiveShadow!==W.receiveShadow)&&(Pt.receiveShadow=W.receiveShadow,le.setValue(k,"receiveShadow",W.receiveShadow)),(H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial)&&H.envMap===null&&B.environment!==null&&(Ke.envMapIntensity.value=B.environmentIntensity),Ke.dfgLUT!==void 0&&(Ke.dfgLUT.value=NM()),Gi){if(le.setValue(k,"toneMappingExposure",A.toneMappingExposure),Pt.needsLights&&fm(Ke,ps),vt&&H.fog===!0&&mt.refreshFogUniforms(Ke,vt),mt.refreshMaterialUniforms(Ke,H,lt,It,S.state.transmissionRenderTarget[E.id]),Pt.needsLights&&Pt.numLightProbeGrids>0){let be=y,Ye=0;for(let ai of S.state.lightProbeGridArray)ai.texture!==null&&(be.textures[Ye]=ai.texture,be.min[Ye]=ai.boundingBox.min,be.max[Ye]=ai.boundingBox.max,be.resolution[Ye]=ai.resolution,be.intensity[Ye]=ai.intensity,Ye++);for(let ai in be)be[ai].length=Ye;Ke.probesSH.value=be.textures,Ke.probesMin.value=be.min,Ke.probesMax.value=be.max,Ke.probesResolution.value=be.resolution,Ke.probesIntensity.value=be.intensity}Rr.upload(k,Id(Pt),Ke,Yt)}if(H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(Rr.upload(k,Id(Pt),Ke,Yt),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&le.setValue(k,"center",W.center),le.setValue(k,"modelViewMatrix",W.modelViewMatrix),le.setValue(k,"normalMatrix",W.normalMatrix),le.setValue(k,"modelMatrix",W.matrixWorld),H.uniformsGroups!==void 0){let be=H.uniformsGroups;for(let Ye=0,ai=be.length;Ye<ai;Ye++){let Nd=be[Ye];St.update(Nd,sn),St.bind(Nd,sn)}}return sn}function fm(E,B){E.ambientLightColor.needsUpdate=B,E.sunLights.needsUpdate=B,E.sunLightShadows.needsUpdate=B,E.directionalLights.needsUpdate=B,E.directionalLightShadows.needsUpdate=B,E.pointLights.needsUpdate=B,E.pointLightShadows.needsUpdate=B,E.spotLights.needsUpdate=B,E.spotLightShadows.needsUpdate=B,E.rectAreaLights.needsUpdate=B,E.hemisphereLights.needsUpdate=B}function pm(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return V},this.getActiveMipmapLevel=function(){return z},this.getRenderTarget=function(){return Y},this.setRenderTargetTextures=function(E,B,Z){let H=Vt.get(E);H.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,H.__autoAllocateDepthBuffer===!1&&(H.__useRenderToTexture=!1),Vt.get(E.texture).__webglTexture=B,Vt.get(E.depthTexture).__webglTexture=H.__autoAllocateDepthBuffer?void 0:Z,H.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,B){let Z=Vt.get(E);Z.__webglFramebuffer=B,Z.__useDefaultFramebuffer=B===void 0},this.setRenderTarget=function(E,B=0,Z=0){Y=E,V=B,z=Z;let H=null,W=!1,vt=!1;if(E){let yt=Vt.get(E);if(yt.__useDefaultFramebuffer!==void 0){pt.bindFramebuffer(k.FRAMEBUFFER,yt.__webglFramebuffer),j.copy(E.viewport),ct.copy(E.scissor),kt=E.scissorTest,pt.viewport(j),pt.scissor(ct),pt.setScissorTest(kt),O=-1;return}else if(yt.__webglFramebuffer===void 0)Yt.setupRenderTarget(E);else if(yt.__hasExternalTextures)Yt.rebindTextures(E,Vt.get(E.texture).__webglTexture,Vt.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let Xt=E.depthTexture;if(yt.__boundDepthTexture!==Xt){if(Xt!==null&&Vt.has(Xt)&&(E.width!==Xt.image.width||E.height!==Xt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Yt.setupDepthRenderbuffer(E)}}let At=E.texture;(At.isData3DTexture||At.isDataArrayTexture||At.isCompressedArrayTexture)&&(vt=!0);let Bt=Vt.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Bt[B])?H=Bt[B][Z]:H=Bt[B],W=!0):E.samples>0&&Yt.useMultisampledRTT(E)===!1?H=Vt.get(E).__webglMultisampledFramebuffer:Array.isArray(Bt)?H=Bt[Z]:H=Bt,j.copy(E.viewport),ct.copy(E.scissor),kt=E.scissorTest}else j.copy(et).multiplyScalar(lt).round(),ct.copy(ut).multiplyScalar(lt).round(),kt=Tt;if(Z!==0&&(H=R),pt.bindFramebuffer(k.FRAMEBUFFER,H)&&pt.drawBuffers(E,H),pt.viewport(j),pt.scissor(ct),pt.setScissorTest(kt),W){let yt=Vt.get(E.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+B,yt.__webglTexture,Z)}else if(vt){let yt=B;for(let At=0;At<E.textures.length;At++){let Bt=Vt.get(E.textures[At]);k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0+At,Bt.__webglTexture,Z,yt)}}else if(E!==null&&Z!==0){let yt=Vt.get(E.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,yt.__webglTexture,Z)}O=-1};function Dd(E){let B=Vt.get(E);return(B.__readFormat!==E.format||B.__readType!==E.type)&&(B.__readFormat=E.format,B.__readType=E.type,B.__formatReadable=xe.textureFormatReadable(E.format),B.__typeReadable=xe.textureTypeReadable(E.type)),B}this.readRenderTargetPixels=function(E,B,Z,H,W,vt,Rt,yt=0){if(!(E&&E.isWebGLRenderTarget)){Gt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let At=Vt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Rt!==void 0&&(At=At[Rt]),Array.isArray(At)&&(At=At[0]),At){let Bt=pt.getBoundFramebuffer(k.READ_FRAMEBUFFER);pt.bindFramebuffer(k.READ_FRAMEBUFFER,At);try{let Xt=E.textures[yt],ie=Xt.format,Dt=Xt.type;E.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+yt);let ee=Dd(Xt);if(ee.__formatReadable===!1){Gt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ee.__typeReadable===!1){Gt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=E.width-H&&Z>=0&&Z<=E.height-W&&k.readPixels(B,Z,H,W,dt.convert(ie),dt.convert(Dt),vt)}finally{pt.bindFramebuffer(k.READ_FRAMEBUFFER,Bt)}}},this.readRenderTargetPixelsAsync=async function(E,B,Z,H,W,vt,Rt,yt=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let At=Vt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Rt!==void 0&&(At=At[Rt]),Array.isArray(At)&&(At=At[0]),At)if(B>=0&&B<=E.width-H&&Z>=0&&Z<=E.height-W){let Bt=pt.getBoundFramebuffer(k.READ_FRAMEBUFFER);pt.bindFramebuffer(k.READ_FRAMEBUFFER,At);let Xt=E.textures[yt],ie=Xt.format,Dt=Xt.type;E.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+yt);let ee=Dd(Xt);if(ee.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ee.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Fe=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,Fe),k.bufferData(k.PIXEL_PACK_BUFFER,vt.byteLength,k.STREAM_READ),k.readPixels(B,Z,H,W,dt.convert(ie),dt.convert(Dt),0),k.bindBuffer(k.PIXEL_PACK_BUFFER,null),pt.bindFramebuffer(k.READ_FRAMEBUFFER,Bt);let Me=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await qp(k,Me,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,Fe),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,vt),k.bindBuffer(k.PIXEL_PACK_BUFFER,null),k.deleteBuffer(Fe),k.deleteSync(Me),vt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,B=null,Z=0){let H=Math.pow(2,-Z),W=Math.floor(E.image.width*H),vt=Math.floor(E.image.height*H),Rt=B!==null?B.x:0,yt=B!==null?B.y:0;Yt.setTexture2D(E,0),pt.activeTexture(k.TEXTURE0),k.copyTexSubImage2D(k.TEXTURE_2D,Z,0,0,Rt,yt,W,vt),pt.unbindTexture()},this.copyTextureToTexture=function(E,B,Z=null,H=null,W=0,vt=0){let Rt,yt,At,Bt,Xt,ie,Dt,ee,Fe,Me=E.isCompressedTexture?E.mipmaps[vt]:E.image;if(Z!==null)Rt=Z.max.x-Z.min.x,yt=Z.max.y-Z.min.y,At=Z.isBox3?Z.max.z-Z.min.z:1,Bt=Z.min.x,Xt=Z.min.y,ie=Z.isBox3?Z.min.z:0;else{let le=Math.pow(2,-W);Rt=Math.floor(E.width*le),yt=Math.floor(E.height*le),E.isDataArrayTexture?At=Me.depth:E.isData3DTexture?At=Math.floor(Me.depth*le):At=1,Bt=0,Xt=0,ie=0}H!==null?(Dt=H.x,ee=H.y,Fe=H.z):(Dt=0,ee=0,Fe=0);let ve=dt.convert(B.format),nn=dt.convert(B.type),Pt;B.isData3DTexture?(Yt.setTexture3D(B,0),Pt=k.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(Yt.setTexture2DArray(B,0),Pt=k.TEXTURE_2D_ARRAY):(Yt.setTexture2D(B,0),Pt=k.TEXTURE_2D),pt.activeTexture(k.TEXTURE0),pt.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,B.flipY),pt.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),pt.pixelStorei(k.UNPACK_ALIGNMENT,B.unpackAlignment);let un=pt.getParameter(k.UNPACK_ROW_LENGTH),fe=pt.getParameter(k.UNPACK_IMAGE_HEIGHT),fs=pt.getParameter(k.UNPACK_SKIP_PIXELS),sn=pt.getParameter(k.UNPACK_SKIP_ROWS),da=pt.getParameter(k.UNPACK_SKIP_IMAGES);pt.pixelStorei(k.UNPACK_ROW_LENGTH,Me.width),pt.pixelStorei(k.UNPACK_IMAGE_HEIGHT,Me.height),pt.pixelStorei(k.UNPACK_SKIP_PIXELS,Bt),pt.pixelStorei(k.UNPACK_SKIP_ROWS,Xt),pt.pixelStorei(k.UNPACK_SKIP_IMAGES,ie);let Gi=E.isDataArrayTexture||E.isData3DTexture,ps=B.isDataArrayTexture||B.isData3DTexture;if(E.isDepthTexture){let le=Vt.get(E),Ke=Vt.get(B),Yn=Vt.get(le.__renderTarget),be=Vt.get(Ke.__renderTarget);pt.bindFramebuffer(k.READ_FRAMEBUFFER,Yn.__webglFramebuffer),pt.bindFramebuffer(k.DRAW_FRAMEBUFFER,be.__webglFramebuffer);for(let Ye=0;Ye<At;Ye++)Gi&&(k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Vt.get(E).__webglTexture,W,ie+Ye),k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Vt.get(B).__webglTexture,vt,Fe+Ye)),k.blitFramebuffer(Bt,Xt,Bt+Rt,Xt+yt,Dt,ee,Dt+Rt,ee+yt,k.DEPTH_BUFFER_BIT,k.NEAREST);pt.bindFramebuffer(k.READ_FRAMEBUFFER,null),pt.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else if(W!==0||E.isRenderTargetTexture||Vt.has(E)){let le=Vt.get(E),Ke=Vt.get(B);pt.bindFramebuffer(k.READ_FRAMEBUFFER,D),pt.bindFramebuffer(k.DRAW_FRAMEBUFFER,F);for(let Yn=0;Yn<At;Yn++)Gi?k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,le.__webglTexture,W,ie+Yn):k.framebufferTexture2D(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,le.__webglTexture,W),ps?k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Ke.__webglTexture,vt,Fe+Yn):k.framebufferTexture2D(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,Ke.__webglTexture,vt),W!==0?k.blitFramebuffer(Bt,Xt,Bt+Rt,Xt+yt,Dt,ee,Dt+Rt,ee+yt,k.COLOR_BUFFER_BIT,k.NEAREST):ps?k.copyTexSubImage3D(Pt,vt,Dt,ee,Fe+Yn,Bt,Xt,Rt,yt):k.copyTexSubImage2D(Pt,vt,Dt,ee,Bt,Xt,Rt,yt);pt.bindFramebuffer(k.READ_FRAMEBUFFER,null),pt.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else ps?E.isDataTexture||E.isData3DTexture?k.texSubImage3D(Pt,vt,Dt,ee,Fe,Rt,yt,At,ve,nn,Me.data):B.isCompressedArrayTexture?k.compressedTexSubImage3D(Pt,vt,Dt,ee,Fe,Me.width,Me.height,At,ve,Me.data):k.texSubImage3D(Pt,vt,Dt,ee,Fe,Rt,yt,At,ve,nn,Me):E.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,vt,Dt,ee,Rt,yt,ve,nn,Me.data):E.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,vt,Dt,ee,Me.width,Me.height,ve,Me.data):k.texSubImage2D(k.TEXTURE_2D,vt,Dt,ee,Rt,yt,ve,nn,Me);pt.pixelStorei(k.UNPACK_ROW_LENGTH,un),pt.pixelStorei(k.UNPACK_IMAGE_HEIGHT,fe),pt.pixelStorei(k.UNPACK_SKIP_PIXELS,fs),pt.pixelStorei(k.UNPACK_SKIP_ROWS,sn),pt.pixelStorei(k.UNPACK_SKIP_IMAGES,da),vt===0&&B.generateMipmaps===!0&&B.mipmapsAutoUpdate===!0&&k.generateMipmap(Pt),pt.unbindTexture()},this.initRenderTarget=function(E){Vt.get(E).__webglFramebuffer===void 0&&Yt.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?Yt.setTextureCube(E,0):E.isData3DTexture?Yt.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?Yt.setTexture2DArray(E,0):Yt.setTexture2D(E,0),pt.unbindTexture()},this.resetState=function(){V=0,z=0,Y=null,pt.reset(),Mt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Bn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=se._getDrawingBufferColorSpace(t),e.unpackColorSpace=se._getUnpackColorSpace()}};var F0=["A","2","3","4","5","6","7","8","9","10","J","Q","K"],O0=["S","C","D","H"];var UM={S:"\u2660",C:"\u2663",D:"\u2666",H:"\u2665"},B0="\uFE0E";function k0(s){if(!s||typeof s!="string")return 52;let t=F0.indexOf(s.slice(0,-1)),e=O0.indexOf(s.slice(-1));return t<0||e<0?52:e*13+t}function rd(s=150,t=!1,e=document){let n=Math.round(s),i=Math.round(s*1.4),r=e.createElement("canvas");r.width=n*13,r.height=i*5;let o=r.getContext("2d"),a='"Playfair Display", Georgia, "Times New Roman", serif';for(let l=0;l<4;l++)for(let c=0;c<13;c++)OM(o,c*n,l*i,n,i,F0[c],O0[l],a,t);return kM(o,0,4*i,n,i,a),zM(o,n,4*i,n,i),r}function FM(s,t,e,n,i){let r=s.createRadialGradient(t+n*.28,e+i*.18,0,t+n*.28,e+i*.18,Math.hypot(n,i)*.85);r.addColorStop(0,"#fffdf7"),r.addColorStop(.55,"#f6eedb"),r.addColorStop(1,"#e9dcbc"),s.fillStyle=r,s.fillRect(t,e,n,i),s.strokeStyle="rgba(60, 40, 10, .32)",s.lineWidth=Math.max(1,n*.012),Nc(s,t+n*.012,e+n*.012,n-n*.024,i-n*.024,n*.09),s.stroke()}function OM(s,t,e,n,i,r,o,a,l){FM(s,t,e,n,i),BM(s,t,e,n,i);let c=o==="H"||o==="D",h=c?"#b3172f":"#0b0c10",u=UM[o]+B0;s.save(),s.fillStyle=h,s.textAlign="center",s.textBaseline="alphabetic",s.textBaseline="middle";let d=typeof window<"u"&&window.ART;d&&["J","Q","K"].includes(r)?d.drawCourt(s,t,e,n,r,c):r==="A"?(s.font=`${Math.round(n*.82)}px ${a}`,s.fillStyle="rgba(0,0,0,.12)",s.fillText(u,t+n/2+n*.008,e+i*.54+n*.016),s.fillStyle=h,s.fillText(u,t+n/2,e+i*.54)):(s.font=`${Math.round(n*.58)}px ${a}`,s.fillText(u,t+n/2,e+i*.54));let f=()=>{let p=l?r==="10"?.34:.38:.3,x=t+n*(l?.2:.17);s.font=`800 ${Math.round(n*p)}px ${a}`,s.fillText(r,x,e+i*.03+n*p),s.font=`${Math.round(n*(l?.28:.22))}px ${a}`,s.fillText(u,x,e+i*.03+n*(p+(l?.27:.23)))};s.fillStyle=h,s.textAlign="center",s.textBaseline="alphabetic",f(),s.save(),s.translate(t+n/2,e+i/2),s.rotate(Math.PI),s.translate(-(t+n/2),-(e+i/2)),f(),s.restore(),s.restore()}function BM(s,t,e,n,i){let r=s.createLinearGradient(t,e,t+n,e+i);r.addColorStop(0,"rgba(255,255,255,.42)"),r.addColorStop(.3,"rgba(255,255,255,0)"),r.addColorStop(.75,"rgba(255,255,255,0)"),r.addColorStop(1,"rgba(255,255,255,.1)"),s.fillStyle=r,s.fillRect(t,e,n,i)}function kM(s,t,e,n,i,r){s.save();let o=s.createRadialGradient(t+n*.4,e+i*.35,0,t+n*.4,e+i*.35,Math.hypot(n,i)*.7);o.addColorStop(0,"#b8243b"),o.addColorStop(1,"#5e0f1b"),s.fillStyle=o,s.fillRect(t,e,n,i),s.beginPath(),s.rect(t,e,n,i),s.clip(),s.strokeStyle="rgba(246, 226, 122, .22)",s.lineWidth=Math.max(1,n*.03);let a=n*.14;for(let c=-i;c<n+i;c+=a)s.beginPath(),s.moveTo(t+c,e),s.lineTo(t+c+i,e+i),s.stroke(),s.beginPath(),s.moveTo(t+c,e+i),s.lineTo(t+c+i,e),s.stroke();let l=n*.05;s.strokeStyle="#f4ecd8",s.lineWidth=l,Nc(s,t+l/2,e+l/2,n-l,i-l,n*.08),s.stroke(),s.strokeStyle="#d4af37",s.lineWidth=Math.max(1,n*.016),Nc(s,t+l*1.05,e+l*1.05,n-l*2.1,i-l*2.1,n*.06),s.stroke(),s.fillStyle="#f6e27a",s.shadowColor="rgba(0,0,0,.6)",s.shadowBlur=n*.05,s.globalAlpha=.88,s.textAlign="center",s.textBaseline="middle",s.font=`${Math.round(n*.38)}px ${r}`,s.fillText("\u2660"+B0,t+n/2,e+i/2),s.restore()}function zM(s,t,e,n,i){let r=n,o=n/1.86;s.save(),s.translate(t,e),s.scale(1,i/o);let a=s.createLinearGradient(0,0,0,o);a.addColorStop(0,"#ffe27a"),a.addColorStop(1,"#d4a017"),s.fillStyle=a,Nc(s,r*.03,o*.06,r*.94,o*.88,o*.4),s.fill(),s.fillStyle="#5a3d00",s.textAlign="center",s.textBaseline="middle",s.font=`900 ${Math.round(o*.66)}px "Be Vietnam Pro", system-ui, sans-serif`,s.fillText("\u0102N",r/2,o*.54),s.restore()}function Nc(s,t,e,n,i,r){s.beginPath(),s.moveTo(t+r,e),s.arcTo(t+n,e,t+n,e+i,r),s.arcTo(t+n,e+i,t,e+i,r),s.arcTo(t,e+i,t,e,r),s.arcTo(t,e,t+n,e,r),s.closePath()}var z0=1.4,WM=.02;function XM(s=4){let e=z0,n=.1,i=new vi;i.moveTo(-1/2+n,-e/2),i.lineTo(1/2-n,-e/2),i.quadraticCurveTo(1/2,-e/2,1/2,-e/2+n),i.lineTo(1/2,e/2-n),i.quadraticCurveTo(1/2,e/2,1/2-n,e/2),i.lineTo(-1/2+n,e/2),i.quadraticCurveTo(-1/2,e/2,-1/2,e/2-n),i.lineTo(-1/2,-e/2+n),i.quadraticCurveTo(-1/2,-e/2,-1/2+n,-e/2);let r=new No(i,s),o=r.attributes.position,a=new Float32Array(o.count*2);for(let l=0;l<o.count;l++)a[l*2]=o.getX(l)/1+.5,a[l*2+1]=o.getY(l)/e+.5;return r.setAttribute("uv",new Ot(a,2)),r}function qM(s=4,t=WM){let e=XM(s),n=e.attributes.position,i=e.attributes.uv,r=e.index.array,o=[],a=[],l=[],c=[],h=t/2;for(let x=0;x<n.count;x++)o.push(n.getX(x),n.getY(x),h),a.push(0,0,1),l.push(i.getX(x),i.getY(x));for(let x=0;x<r.length;x+=3)c.push(r[x],r[x+1],r[x+2]);let u=n.count;for(let x=0;x<n.count;x++)o.push(n.getX(x),n.getY(x),-h),a.push(0,0,-1),l.push(i.getX(x),i.getY(x)+2);for(let x=0;x<r.length;x+=3)c.push(u+r[x],u+r[x+2],u+r[x+1]);let d=[];for(let x=0;x<n.count;x++){let m=n.getX(x),g=n.getY(x);(Math.abs(m)>.4||Math.abs(g)>z0/2-.1)&&d.push([m,g])}d.sort((x,m)=>Math.atan2(x[1],x[0])-Math.atan2(m[1],m[0]));let f=o.length/3;d.forEach(([x,m],g)=>{let v=Math.hypot(x,m)||1;o.push(x,m,h,x,m,-h),a.push(x/v,m/v,0,x/v,m/v,0),l.push(-1,g/d.length,-1,g/d.length)});for(let x=0;x<d.length;x++){let m=f+x*2,g=f+(x+1)%d.length*2;c.push(m,m+1,g,g,m+1,g+1)}let p=new me;return p.setAttribute("position",new Ot(o,3)),p.setAttribute("normal",new Ot(a,3)),p.setAttribute("uv",new Ot(l,2)),p.setIndex(c),e.dispose(),p}var Uc=class{constructor(t,e=192,n={value:0}){this.max=e,this.uTime=n;let i=qM();this.shineAttr=new xi(new Float32Array(e),1),this.shineAttr.setUsage(Ns),this.atlasAttr=new xi(new Float32Array(e),1),this.fxAttr=new xi(new Float32Array(e*4),4),this.atlasAttr.setUsage(Ns),this.tintAttr=new xi(new Float32Array(e*4),4),this.fxAttr.setUsage(Ns),this.tintAttr.setUsage(Ns),i.setAttribute("atlasIndex",this.atlasAttr),i.setAttribute("cardFx",this.fxAttr),i.setAttribute("cardTint",this.tintAttr),i.setAttribute("cardShine",this.shineAttr);let r=new De({map:t,roughness:.4,metalness:.02,side:yi});r.onBeforeCompile=o=>{o.uniforms.uTime=this.uTime,o.uniforms.uCells={value:[13,5]},o.uniforms.uBack={value:52},o.uniforms.uBadge={value:53},o.vertexShader=`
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
        ${o.vertexShader}`.replace("#include <uv_vertex>",`#include <uv_vertex>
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
          gl_Position = projectionMatrix * mvPosition;`),o.fragmentShader=`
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
        ${o.fragmentShader}`.replace("#include <map_fragment>",`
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
          }`)},r.customProgramCacheKey=()=>"vct-card-v4",this.material=r,this.mesh=new ws(i,r,e),this.mesh.instanceMatrix.setUsage(Ns),this.mesh.castShadow=!0,this.mesh.receiveShadow=!1,this.mesh.frustumCulled=!1,this.mesh.count=0,this.owners=[],this._m=new qt,this._q=new _e,this._e=new xn(0,0,0,"XYZ"),this._p=new L,this._s=new L}alloc(t){if(this.mesh.count>=this.max)return!1;let e=this.mesh.count++;return this.owners[e]=t,t.idx=e,this.write(t),!0}free(t){let e=t.idx;if(e==null||e<0||this.owners[e]!==t)return;let n=this.mesh.count-1;if(e!==n){let i=this.owners[n];this.owners[e]=i,i.idx=e,this.write(i)}this.owners[n]=null,this.mesh.count=n,t.idx=-1,this.dirty=!0}write(t){let e=t.idx;if(e==null||e<0)return;this._e.set(t.rx,t.ry,t.rz),this._q.setFromEuler(this._e),this._p.set(t.x,t.y,t.z);let n=Math.max(1e-4,t.s);this._s.set(n,n,n),this._m.compose(this._p,this._q,this._s),this.mesh.setMatrixAt(e,this._m),this.atlasAttr.array[e]=t.atlas;let i=this.fxAttr.array;i[e*4]=t.glow||0,i[e*4+1]=t.bob||0,i[e*4+2]=t.dim||0,i[e*4+3]=t.pulse||0;let r=this.tintAttr.array,o=t.tint;r[e*4]=o?o[0]:0,r[e*4+1]=o?o[1]:0,r[e*4+2]=o?o[2]:0,r[e*4+3]=(o?1:0)+(t.eaten?2:0),this.shineAttr.array[e]=t.shineAt||0,this.dirty=!0}writeAll(){for(let t=0;t<this.mesh.count;t++)this.write(this.owners[t])}flush(){this.dirty&&(this.mesh.instanceMatrix.needsUpdate=!0,this.atlasAttr.needsUpdate=!0,this.fxAttr.needsUpdate=!0,this.tintAttr.needsUpdate=!0,this.shineAttr.needsUpdate=!0,this.dirty=!1)}get count(){return this.mesh.count}dispose(){this.mesh.geometry.dispose(),this.material.dispose()}};var V0=30,cs=[{name:"cao",dpr:1.75,shadow:1024,cell:160,aa:!0},{name:"v\u1EEBa",dpr:1.5,shadow:512,cell:128,aa:!0},{name:"th\u1EA5p",dpr:1.15,shadow:0,cell:104,aa:!1}],Fc=class{constructor(t,{tier:e=0,onSlow:n}={}){this.host=t,this.tierIdx=e,this.onSlow=n,this.W=1,this.H=1,this.D=1e3,this.uTime={value:0},this.scene=new Cn,this.camera=new Xe(V0,1,10,5e3),this.shake={x:0,y:0},this._createRenderer(),this.hemi=new ki(16775920,6965808,2.5),this.scene.add(this.hemi),this.sun=new ii(16774112,1.35),this.scene.add(this.sun,this.sun.target),this.lamp=new Es(16769452,.55,0,0),this.lampBase=.55,this.scene.add(this.lamp);let i=r=>{let o=new As({opacity:r});return o.depthWrite=!1,o};this.tablePlane=new re(new kn(1,1),i(.34)),this.handPlane=new re(new kn(1,1),i(.26));for(let r of[this.tablePlane,this.handPlane])r.receiveShadow=!0,r.renderOrder=-1,this.scene.add(r);this.handPlane.visible=!1,this.table={cx:0,cy:0,tilt:.4,n:new L(0,0,1),p:new L},this.big=document.documentElement.classList.contains("big-mode"),this.atlasCanvas=rd(cs[this.tierIdx].cell,this.big),this.atlas=new Rn(this.atlasCanvas),this.atlas.colorSpace=Ce,this.atlas.anisotropy=Math.min(4,this.renderer.capabilities.getMaxAnisotropy()),this.cards=new Uc(this.atlas,192,this.uTime),this.scene.add(this.cards.mesh),this.burst=new ad(this.scene),this._applyTier(),this.busyUntil=0,this.ambient=!1,this.needs=!0,this.running=!1,this._frames=[],this._slowWindows=0,this._tick=this._tick.bind(this)}_createRenderer(){let t=cs[this.tierIdx],e=new Ti({antialias:t.aa,alpha:!0,powerPreference:"high-performance",premultipliedAlpha:!0});e.setClearColor(0,0),e.shadowMap.type=ss;let n=e.domElement;n.className="g3d-canvas",n.setAttribute("aria-hidden","true"),n.addEventListener("webglcontextlost",i=>{i.preventDefault(),this.lost=!0,this.onSlow&&this.onSlow("lost")}),this.host.appendChild(n),this.renderer=e}_applyTier(){let t=cs[this.tierIdx];this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,t.dpr)),this.renderer.shadowMap.enabled=t.shadow>0,this.sun.castShadow=t.shadow>0,t.shadow&&(this.sun.shadow.mapSize.set(t.shadow,t.shadow),this.sun.shadow.radius=6,this.sun.shadow.blurSamples=10,this.sun.shadow.bias=-5e-4,this.sun.shadow.map&&(this.sun.shadow.map.dispose(),this.sun.shadow.map=null)),this.tablePlane.visible=t.shadow>0,this.cards.material.needsUpdate=!0,this.resize(this.W,this.H,!0)}degrade(){return this.tierIdx>=cs.length-1?!1:(this.tierIdx++,this._applyTier(),this.redrawAtlas(),!0)}resize(t,e,n){if(t=Math.max(1,Math.round(t)),e=Math.max(1,Math.round(e)),!n&&t===this.W&&e===this.H)return;this.W=t,this.H=e,this.renderer.setSize(t,e,!1),this.D=e/2/Math.tan(Us.degToRad(V0/2));let i=this.camera;i.aspect=t/e,i.near=this.D*.55,i.far=this.D*1.45,i.position.set(this.shake.x,this.shake.y,this.D),i.updateProjectionMatrix();let r=Math.max(t,e);this.sun.position.set(-.22*r,.62*r,this.D*.9),this.sun.target.position.set(0,0,0);let o=this.sun.shadow.camera;o.left=-r*.75,o.right=r*.75,o.top=r*.75,o.bottom=-r*.75,o.near=1,o.far=this.D*3,o.updateProjectionMatrix(),this.burst.setScale(Math.min(t,e)),this.needs=!0}flat(t,e,n=0,i=new L){let r=(this.D-n)/this.D;return i.set((t-this.W/2)*r,(this.H/2-e)*r,n)}onTable(t,e,n=0,i=new L){let r=this.table,o=new L(0,0,this.D),a=new L(t-this.W/2,this.H/2-e,0).sub(o),l=a.dot(r.n),c=Math.abs(l)<1e-6?1:(r.p.clone().sub(o).dot(r.n)+n)/l;return i.copy(o).addScaledVector(a,c)}sizeAt(t,e){return t*(this.D-e)/this.D}setTable(t,e,n,i,r){let o=this.table;o.tilt=r,o.p.set(t-this.W/2,this.H/2-e,0),o.n.set(0,Math.sin(r),Math.cos(r)),this.tablePlane.position.copy(o.p),this.tablePlane.rotation.set(-r,0,0),this.tablePlane.scale.set(n*1.25,i*1.4,1),this.lamp.position.copy(o.p).addScaledVector(o.n,this.D*.45),this.needs=!0}setHand(t,e,n,i){if(!n){this.handPlane.visible=!1;return}this.handPlane.visible=cs[this.tierIdx].shadow>0,this.flat(t,e,-14,this.handPlane.position),this.handPlane.scale.set(n*1.1,i*1.5,1),this.needs=!0}keepAlive(t){this.busyUntil=Math.max(this.busyUntil,performance.now()+t),this.start()}requestRender(){this.needs=!0,this.start()}start(){this.running||this.lost||(this.running=!0,this._last=0,this._gsap.ticker.add(this._tick))}stop(){this.running&&(this.running=!1,this._gsap.ticker.remove(this._tick))}useTicker(t){this._gsap=t}_tick(t){let e=performance.now(),n=this.isBusy&&this.isBusy()||e<this.busyUntil||this.burst.alive,i=this.ambient&&!this.noAmbient&&(!this._lastAmbient||e-this._lastAmbient>31);if(!n&&!i&&!this.needs){(!this.ambient||this.noAmbient)&&this.stop();return}i&&(n||(this._ambSlow=e-this._lastAmbient>60&&e-this._lastAmbient<400?(this._ambSlow||0)+1:0,this._ambSlow>12&&(this.noAmbient=!0)),this._lastAmbient=e),n?this._watch(e):this._prevNow=0,this.uTime.value=t,this.onFrame&&this.onFrame(n),this.burst.update(e),this.cards.flush(),this.renderer.render(this.scene,this.camera),this.needs=!1}_watch(t){let e=this._frames;if(this._prevNow&&t-this._prevNow<400&&e.push(t-this._prevNow),this._prevNow=t,e.length<45)return;e.sort((i,r)=>i-r);let n=e[e.length>>1];e.length=0,n>31?++this._slowWindows>=2&&(this._slowWindows=0,!this.degrade()&&this.onSlow&&this.onSlow("slow")):this._slowWindows=0}redrawAtlas(){let t=rd(cs[this.tierIdx].cell,this.big),e=this.atlasCanvas.getContext("2d");(t.width!==this.atlasCanvas.width||t.height!==this.atlasCanvas.height)&&(this.atlasCanvas.width=t.width,this.atlasCanvas.height=t.height,this.atlas.dispose()),e.clearRect(0,0,this.atlasCanvas.width,this.atlasCanvas.height),e.drawImage(t,0,0),this.atlas.needsUpdate=!0,this.requestRender()}dispose(){this.stop(),this.cards.dispose(),this.atlas.dispose(),this.burst.dispose(),this.renderer.dispose(),this.renderer.domElement.remove()}},ad=class{constructor(t,e=260){this.max=e,this.pos=new Float32Array(e*3),this.col=new Float32Array(e*3),this.vel=new Float32Array(e*3);let n=new me;n.setAttribute("position",new Be(this.pos,3)),n.setAttribute("color",new Be(this.col,3));let i=document.createElement("canvas");i.width=i.height=64;let r=i.getContext("2d"),o=r.createRadialGradient(32,32,0,32,32,32);o.addColorStop(0,"rgba(255,255,240,1)"),o.addColorStop(.25,"rgba(255,220,120,.9)"),o.addColorStop(1,"rgba(255,180,40,0)"),r.fillStyle=o,r.fillRect(0,0,64,64),this.tex=new Rn(i),this.mat=new Oi({size:14,map:this.tex,vertexColors:!0,transparent:!0,depthWrite:!1,blending:Ps,sizeAttenuation:!0}),this.points=new ji(n,this.mat),this.points.frustumCulled=!1,this.points.visible=!1,this.points.renderOrder=5,t.add(this.points),this.alive=!1,this.scale=600}setScale(t){this.scale=t,this.mat.size=Math.max(9,t*.03)}fire(t,e=140,n={}){e=Math.min(e,this.max);let i=this.scale;this.kind=n.ring?"ring":"burst";for(let r=0;r<this.max;r++){let o=r<e,a=Math.random()*Math.PI*2,l=.35+Math.random()*.9,c=i*(.35+Math.random()*.75);this.pos.set(o?[t.x,t.y,t.z+10]:[0,0,-1e5],r*3),n.ring?this.vel.set([Math.cos(a)*i*1.25,Math.sin(a)*i*.8,(Math.random()-.3)*i*.25],r*3):this.vel.set([Math.cos(a)*c*.9,Math.sin(a)*c*.6+l*i*.7,(Math.random()*.8+.2)*i*.6],r*3);let h=Math.random();n.red?this.col.set([1,.25+h*.35,.12+h*.1],r*3):this.col.set([1,.72+h*.25,.25+h*.35],r*3)}this.n=e,this.t0=performance.now(),this.prev=this.t0,this.alive=!0,this.points.visible=!0,this.mat.opacity=1,this.points.geometry.attributes.color.needsUpdate=!0}update(t){if(!this.alive)return;let e=Math.min(.05,(t-this.prev)/1e3);this.prev=t;let n=(t-this.t0)/1e3,i=this.kind==="ring",r=i?0:this.scale*1.6,o=i?.93:.985;for(let l=0;l<this.n;l++){let c=l*3;this.vel[c+1]-=r*e,this.vel[c]*=o,this.vel[c+2]*=.97,i&&(this.vel[c+1]*=o),this.pos[c]+=this.vel[c]*e,this.pos[c+1]+=this.vel[c+1]*e,this.pos[c+2]+=this.vel[c+2]*e}this.points.geometry.attributes.position.needsUpdate=!0;let a=i?.75:1.4;this.mat.opacity=Math.max(0,1-Math.max(0,n-a/2)/(a/2)),n>a&&(this.alive=!1,this.points.visible=!1)}dispose(){this.points.geometry.dispose(),this.mat.dispose(),this.tex.dispose()}};var YM={reveal:1,meld:1,eaten:1},G0={pile:1,old:1},ZM=220;function H0(s,t,e={}){let n=[],i=s;if(e.deal){for(let c of s.keys())n.push({type:"gather",key:c});i=new Map}let r=[];for(let c of t)c.zone==="seat"&&c.seat&&!r.includes(c.seat)&&r.push(c.seat);let o=r.length+1,a=new Set,l=0;for(let c of t){a.add(c.key);let h=i.get(c.key);if(h)h.zone==="hand"&&c.zone!=="hand"?n.push({type:"play",key:c.key,from:null,delay:c.delay||0}):h.zone!==c.zone&&!(G0[h.zone]&&G0[c.zone])?n.push({type:"toss",key:c.key,toHand:c.zone==="hand",delay:(c.order||0)*40}):n.push({type:"move",key:c.key,zoneChanged:h.zone!==c.zone});else if(e.deal&&(c.zone==="hand"||c.zone==="seat")){let u=c.zone==="hand"?0:r.indexOf(c.seat)+1;n.push({type:"deal",key:c.key,delay:Math.min(1500,(c.order*o+u)*62)})}else(c.zone==="pile"||c.zone==="pond")&&c.from?n.push({type:"play",key:c.key,from:c.from,delay:c.delay||0}):c.zone==="hand"?n.push({type:"draw",key:c.key,from:"stock",delay:0}):c.zone==="seat"?n.push({type:"draw",key:c.key,from:"deck",delay:0}):c.zone==="board"?n.push({type:"draw",key:c.key,from:"deck",delay:l++*ZM}):YM[c.zone]?n.push({type:"reveal",key:c.key,from:c.seat||null,delay:(c.order||0)*55}):n.push({type:"appear",key:c.key})}if(!e.deal){let c=0;for(let[h,u]of s)a.has(h)||(e.clearTo&&(u.zone==="pile"||u.zone==="old")?n.push({type:"clear",key:h,to:e.clearTo,delay:c++*35}):n.push({type:"remove",key:h}))}return n}var ld=Us.degToRad,Os=(s,t,e)=>s+(t-s)*e,$M=14,qe={deal:.74,dealScale:.6,play:.44,lift:.13,land:.34,hover:.22,move:.42,handMove:.24,clear:.52,remove:.3,reveal:.5,win:1.7},JM={old:1.5,pile:8,stock:2,pond:3,meld:3,eaten:4,seat:3,reveal:3,board:4},KM=(s,t)=>!s&&!t||s&&t&&s[0]===t[0]&&s[1]===t[1]&&s[2]===t[2],Oc=class{constructor(t,e){this.scene=t,this.gsap=e,this.cards=new Map,this.retired=new Set,this.active=new Set,this.hoverKey=null,this.snap=null,this.uid=0,t.isBusy=()=>this.active.size>0,t.onFrame=n=>this._frame(n)}sync(t,e={}){if(!t)return;let n=this.scene;this.snap=t,n.resize(t.W,t.H),n.setTable(t.table.x,t.table.y,t.table.w,t.table.h,ld(t.table.tiltDeg+(t.table.flat?0:$M))),t.hand&&!t.table.flat?n.setHand(t.hand.x,t.hand.y,t.hand.w,t.hand.h):n.setHand(0,0,0,0);let i=new Map(t.items.map(l=>[l.key,l])),r=new Map([...this.cards].map(([l,c])=>[l,{zone:c.zone}])),o=H0(r,t.items,e);for(let l of o){let c=i.get(l.key);switch(l.type){case"gather":this._gather(this.cards.get(l.key));break;case"deal":this._deal(c,l.delay);break;case"play":this._play(c,l.from,l.delay,e.chop);break;case"reveal":this._reveal(c,l.from,l.delay);break;case"draw":this._draw(c,l.from,l.delay);break;case"toss":this._toss(this.cards.get(l.key),c,l.delay);break;case"appear":this._appear(c);break;case"move":this._move(this.cards.get(l.key),c);break;case"clear":this._clear(this.cards.get(l.key),l.to,l.delay);break;case"remove":this._remove(this.cards.get(l.key));break;default:break}}for(let[l,c]of this.cards){let h=i.get(l);h&&(c.item=h,(!KM(c.tint,h.tint)||!!c.eaten!=!!h.eaten)&&(c.tint=h.tint,c.eaten=h.eaten,n.cards.dirty=!0))}for(let l of e.flights||[])this.flight(l.from,l.to,l.delay||0);e.deal&&this._deckStack();let a=!1;for(let[l,c]of this.cards){let h=i.get(l);if(!h)continue;let u=this._fx(h);(u.pulse||u.bob)&&(a=!0),(c.glow!==u.glow||c.dim!==u.dim||c.bob!==u.bob)&&this._tween(c,"fx",{glow:u.glow,dim:u.dim,bob:u.bob,duration:.22,ease:"power2.out"}),c.pulse=u.pulse}n.ambient=a,n.requestRender()}hover(t){if(t===this.hoverKey)return;let e=this.hoverKey;this.hoverKey=t;for(let n of[e,t]){let i=n&&this.cards.get(n),r=i&&this.snap&&this.snap.items.find(o=>o.key===n);if(i&&r&&r.zone==="hand"&&(!this._busyCard(i)||i.tw.pos.sliding)){let o=this._target(r);this._slide(i,o,qe.hover)}}}win(t){let e=this.scene,n=[...this.cards.values()].filter(c=>c.zone==="pile");n.length||(n=[...this.cards.values()].filter(c=>c.zone==="meld"&&c.item&&c.item.seat===t).slice(0,12)),n.length||(n=[...this.cards.values()].filter(c=>c.item&&c.item.highlight&&c.zone!=="hand")),!n.length&&t==="hand"&&(n=[...this.cards.values()].filter(c=>c.zone==="hand")),n.forEach((c,h)=>{let u=c.item?this._target(c.item):{x:c.x,y:c.y,z:c.z,rx:c.rx,ry:c.ry,s:c.s,rz:c.rz};this._timeline(c,"pos",{delay:h*.05}).to(c,{z:u.z+130,s:u.s*1.3,duration:qe.win*.55,ease:"elastic.out(1, 0.55)"},0).to(c,{x:u.x,y:u.y,rx:u.rx,ry:u.ry,duration:.25,ease:"power2.out"},0).to(c,{rz:u.rz+Math.PI*4,duration:qe.win*.8,ease:"power3.out"},0).to(c,{z:u.z,s:u.s,duration:qe.win*.25,ease:"power3.in"},qe.win*.75).add(()=>{c.rz=u.rz,h===n.length-1&&this._impact(c,.6)})});let i=e.camera,r=this.gsap.timeline({onUpdate:()=>i.updateProjectionMatrix()});r.to(i,{zoom:1.035,duration:.42,ease:"power2.out"}).to(i,{zoom:1,duration:1,ease:"elastic.out(1, 0.5)"}),this._track(r);let o=t&&this.snap&&this.snap.anchors[t]||this.snap&&this.snap.table||{x:e.W/2,y:e.H/2},a=n.length?new L(n[0].x,n[0].y,n[0].z):e.onTable(o.x,o.y,20);e.burst.fire(a,240);let l=this.gsap.ticker.time+.25;n.forEach((c,h)=>{c.shineAt=l+h*.07}),e.cards.dirty=!0,this.lampFlash(2.2,1.5),e.keepAlive(1900+n.length*70),e.requestRender()}lampFlash(t,e,n){let i=this.scene,r=i.lamp;if(!r)return;n&&r.color.set(n);let o=this.gsap.timeline({onComplete:()=>r.color.set(16769452)});o.to(r,{intensity:t,duration:e*.18,ease:"power2.out"}).to(r,{intensity:i.lampBase,duration:e*.82,ease:"power2.inOut"}),this._track(o)}lose(t,e=8){let n=o=>o.item&&(!this._busyCard(o)||o.tw.pos.sliding),i=[...this.cards.values()].filter(o=>o.zone==="hand"&&n(o));if(!i.length&&t&&(i=[...this.cards.values()].filter(o=>o.item&&o.item.seat===t&&o.card&&n(o))),[...this.cards.values()].some(o=>o.item&&o.card&&(o.zone==="hand"||o.item.seat===t)&&!n(o))&&e>0){setTimeout(()=>this.lose(t,e-1),250);return}i.forEach((o,a)=>{let l=this._target(o.item),c=this._fx(o.item).dim,h=Math.max(14,l.s*.4);this._timeline(o,"pos",{delay:a*.04}).to(o,{x:l.x,y:l.y-h,z:l.z,rx:l.rx-.7,rz:l.rz+(a%2?-.16:.16),s:l.s,dim:1,duration:.6,ease:"bounce.out"}).to(o,{...l,dim:c,duration:.6,ease:"power2.inOut"},"+=1.1")}),this.scene.requestRender()}chop(){let t=this.scene,e=[...this.cards.values()].filter(l=>l.zone==="pile");if(e.length){let l=e[Math.floor(e.length/2)];setTimeout(()=>t.burst.fire(new L(l.x,l.y,l.z),220,{ring:!0,red:!0}),60)}this.lampFlash(2.2,.9,16742986),t.keepAlive(1200);let n=this.scene.shake,i=this.scene.camera,r=this.gsap.timeline({onUpdate:()=>{i.position.x=n.x,i.position.y=n.y}}),o=9;for(let l=0;l<o;l++)r.to(n,{x:(l%2?-1:1)*(12+Math.random()*8)*(1-l/o),y:(Math.random()-.5)*26*(1-l/o),duration:.045,ease:"none"});r.to(n,{x:0,y:0,duration:.06}),this._track(r);let a=this.gsap.timeline({onUpdate:()=>i.updateProjectionMatrix()});a.to(i,{zoom:1.05,duration:.09,ease:"power3.out"}).to(i,{zoom:1,duration:.7,ease:"elastic.out(1, 0.45)"}),this._track(a)}_impact(t,e){let n=this.gsap.ticker.time;if(!(n-(this.hitAt||-1)<.18)){this.hitAt=n;for(let i of this.cards.values()){if(i===t||!i.item||i.zone!=="pile"&&i.zone!=="old"&&i.zone!=="pond"||this._busyCard(i))continue;let r=this._target(i.item),o=this._timeline(i,"pos");o.sliding=!0,o.to(i,{z:r.z+16+22*e,rz:r.rz+(Math.random()-.5)*.3*e,duration:.1,ease:"power2.out"}).to(i,{...r,duration:.24,ease:"bounce.out"})}this.onImpact&&t.item&&this.onImpact(t.item,e)}}_deal(t,e){let n=this._target(t),i=this._create(t,this._fromAnchor("deck",n.s*.3,!0,6+Math.random()*3));i.rz+=(Math.random()-.5)*.9,this._fly(i,n,{delay:e/1e3,duration:qe.deal,ease:"power2.out",arc:n.s*1.7,turns:Math.random()<.5?1:-1,scaleEase:"back.out(1.5)",scaleDuration:qe.dealScale})}_play(t,e,n,i){let r=this._target(t),o=this.cards.get(t.key),a=!!o;o||(o=this._create(t,this._fromAnchor(e,r.s*.55,!0,10))),o.zone=t.zone,this._fly(o,r,{delay:(n||0)/1e3+(a?0:.04),lift:a?40:0,duration:qe.play*(i?1.05:1),ease:"power1.in",arc:r.s*(i?3.6:2.6),wobble:.5,turns:this._turn(t),bump:i?1.24:1.13,flash:!0,impact:i?.9:.35})}_turn(t){return(t.order===0||!this.turnDir)&&(this.turnDir=Math.random()<.5?1:-1),this.turnDir}_reveal(t,e,n){let i=this._target(t),r=this._create(t,this._fromAnchor(e,i.s*.6,!0,6));this._fly(r,i,{delay:n/1e3,duration:qe.reveal,ease:"power2.out",arc:i.s*.8})}_draw(t,e,n){let i=this._target(t),r=this._create(t,this._fromAnchor(this.snap&&this.snap.anchors[e]?e:"deck",i.s*.55,!0,8));n&&(r.s=1e-4),this._fly(r,i,{delay:(n||0)/1e3,duration:qe.deal,ease:"power2.out",arc:i.s*1.3,wobble:.3,scaleEase:"back.out(1.4)",scaleDuration:qe.dealScale})}_toss(t,e,n){if(!t){this._appear(e);return}t.zone=e.zone,t.item=e;let i=this._target(e);this._fly(t,i,{delay:(n||0)/1e3,lift:14,duration:qe.play,ease:"power1.inOut",arc:Math.max(i.s,t.s)*2.4,wobble:.4,turns:1,bump:1.15,flash:!0})}flight(t,e,n){let i=this.snap,r=i&&i.anchors[e];if(!r)return;let o=this._fromAnchor(t,this.scene.sizeAt(46,8),!0,8),a=this._create({key:"FLY:"+this.uid++,card:null,zone:"deck"},o);this._retire(a);let l=this.scene.onTable(r.x,r.y,16);this._fly(a,{x:l.x,y:l.y,z:l.z,rx:o.rx,ry:Math.PI,rz:(Math.random()-.5)*.8,s:o.s*.55},{delay:(n||0)/1e3,duration:qe.deal*.8,ease:"power2.inOut",arc:o.s*1.2}).to(a,{s:1e-4,duration:.12,ease:"power2.in"}).add(()=>this._free(a))}_appear(t){let e=this._target(t),n=this._create(t,{...e,s:1e-4});this._tween(n,"pos",{s:e.s,duration:.32,ease:"back.out(1.6)"})}_move(t,e){if(!t)return;t.zone=e.zone,t.item=e;let n=this._target(e);this._busyCard(t)&&!t.tw.pos.sliding||Math.abs(t.x-n.x)+Math.abs(t.y-n.y)+Math.abs(t.z-n.z)+Math.abs(t.s-n.s)*2+(Math.abs(t.rx-n.rx)+Math.abs(t.ry-n.ry)+Math.abs(t.rz-n.rz))*40<.5||this._slide(t,n,e.zone==="hand"?qe.handMove:qe.move)}_slide(t,e,n){this._tween(t,"pos",{...e,duration:n,ease:"power2.out"}).sliding=!0}_settle(t){this.cards.get(t.key)===t&&t.item&&this._move(t,t.item)}_clear(t,e,n){if(!t)return;this._retire(t);let i=this.snap&&this.snap.anchors[e]||null,r=i?this.scene.onTable(i.x,i.y,14):new L(t.x,t.y,t.z);this._timeline(t,"pos",{delay:n/1e3,onComplete:()=>this._free(t)}).to(t,{z:t.z+60,rz:t.rz+(Math.random()-.5)*.8,duration:.16,ease:"power2.out"}).to(t,{x:r.x,y:r.y,z:r.z,s:t.s*.22,rz:t.rz+(Math.random()<.5?-1:1)*Math.PI*1.5,duration:qe.clear,ease:"power2.in"}).to(t,{s:1e-4,duration:.08})}_remove(t){t&&(this._retire(t),this._tween(t,"pos",{s:1e-4,z:t.z+8,duration:qe.remove,ease:"power2.in",onComplete:()=>this._free(t)}))}_gather(t){if(!t)return;this._retire(t);let e=this.snap&&this.snap.anchors.deck,n=e?this.scene.onTable(e.x,e.y,4):new L(t.x,t.y,t.z);this._timeline(t,"pos",{delay:Math.random()*.12,onComplete:()=>this._free(t)}).to(t,{x:n.x,y:n.y,z:n.z,s:t.s*.3,ry:Math.PI,rx:-this.scene.table.tilt,duration:.42,ease:"power2.in"}).to(t,{s:1e-4,duration:.08})}_deckStack(){let t=this.snap&&this.snap.anchors.deck;if(!t)return;let e=Math.min(1.6,Math.max(.6,this.snap.items.length*.05));for(let n=0;n<6;n++){let i=this.scene.onTable(t.x,t.y,2+n*1.6),r=this._create({key:"DECK:"+this.uid++,card:null,zone:"deck"},{x:i.x+n*.6,y:i.y+n*.8,z:i.z,rx:-this.scene.table.tilt,ry:Math.PI,rz:n%2?.03:-.02,s:1e-4});this._retire(r);let o=this.scene.sizeAt(46,i.z);this._timeline(r,"pos",{onComplete:()=>this._free(r)}).to(r,{s:o,duration:.2,ease:"power2.out",delay:n*.02}).to(r,{s:1e-4,z:r.z+12,duration:.16,ease:"power2.in"},.15+e*(5-n)/6)}}_fly(t,e,n){let i=this._timeline(t,"pos",{delay:n.delay||0});n.lift&&i.to(t,{z:t.z+n.lift,duration:qe.lift,ease:"power2.out"});let r={},o={t:0},a=n.wobble?(Math.random()-.5)*n.wobble:0,l=(Math.random()-.5)*.5,c=(n.turns||0)*Math.PI*2;return i.add(()=>{Object.assign(r,{x:t.x,y:t.y,z:t.z,rx:t.rx,ry:t.ry,rz:t.rz,s:t.s}),Math.abs(r.ry-e.ry)>Math.PI&&(r.ry+=r.ry>e.ry?-Math.PI*2:Math.PI*2)}),i.to(o,{t:1,duration:n.duration,ease:n.ease,onUpdate:()=>{let h=o.t,u=Math.sin(h*Math.PI);t.x=Os(r.x,e.x,h),t.y=Os(r.y,e.y,h),t.z=Os(r.z,e.z,h)+u*(n.arc||0),t.rx=Os(r.rx,e.rx,h)+u*-.32*(n.arc?1:0),t.ry=Os(r.ry,e.ry,h)+u*a,t.rz=Os(r.rz,e.rz,h)+u*l-c*(1-h),n.scaleEase||(t.s=Os(r.s,e.s,h))}}),n.scaleEase&&i.fromTo(t,{s:t.s},{s:e.s,duration:n.scaleDuration||n.duration,ease:n.scaleEase,immediateRender:!1},"<"),n.impact&&i.add(()=>this._impact(t,n.impact)),n.bump&&i.to(t,{s:e.s*n.bump,z:e.z+e.s*(n.bump-1)*2,duration:qe.land*.35,ease:"power2.out"}).to(t,{s:e.s,z:e.z,duration:qe.land*.65,ease:"bounce.out"}),n.flash&&i.fromTo(t,{glow:1},{glow:()=>this._fx(t.item||{}).glow,duration:.8,ease:"power2.out"},"<"),i}_target(t){let e=this.scene,n=!!t.card;if(t.zone==="hand"){let o=this.hoverKey===t.key,a=t.order*3+(t.selected?12:0)+(o?22:0),l=e.flat(t.x,t.y-(o?11:0),a);return{x:l.x,y:l.y,z:l.z,rx:o?.16:0,ry:0,rz:-ld(t.rot),s:e.sizeAt(t.w,a)}}let i=(JM[t.zone]||3)+t.order*(t.zone==="stock"?1.6:2.5),r=e.onTable(t.x,t.y,i);return{x:r.x,y:r.y,z:r.z,rx:-e.table.tilt,ry:n?0:Math.PI,rz:(n?-1:1)*ld(t.rot),s:e.sizeAt(t.w,r.z)}}_fx(t){let e=this.snap||{},n=t.zone==="hand"&&e.myTurn&&e.hasPlay&&!t.unplayable&&!t.selected;return{glow:t.selected?1:t.highlight?.9:n?.4:0,pulse:t.highlight||n?1:0,bob:t.highlight?1:n?.5:0,dim:t.unplayable?1:0}}_fromAnchor(t,e,n,i){let r=this.scene,o=t&&this.snap&&this.snap.anchors[t]||this.snap&&this.snap.anchors.deck||{x:r.W/2,y:r.H/3},a=r.onTable(o.x,o.y,i||4);return{x:a.x,y:a.y,z:a.z,rx:-r.table.tilt,ry:n?Math.PI:0,rz:0,s:e}}_create(t,e){let n={key:t.key,card:t.card,zone:t.zone,item:t,atlas:t.card?k0(t.card):52,tint:t.tint||null,eaten:!!t.eaten,x:0,y:0,z:0,rx:0,ry:0,rz:0,s:1,glow:0,bob:0,dim:0,pulse:0,idx:-1,tw:{},...e};return this.scene.cards.alloc(n)&&t.zone!=="deck"&&this.cards.set(t.key,n),n}_retire(t){this.cards.get(t.key)===t&&this.cards.delete(t.key),t.retiredAs=this.uid++,this.retired.add(t)}_free(t){for(let e in t.tw)t.tw[e]&&t.tw[e].kill();this.retired.delete(t),this.cards.get(t.key)===t&&this.cards.delete(t.key),this.scene.cards.free(t),this.scene.requestRender()}_busyCard(t){return!!(t.tw.pos&&this.active.has(t.tw.pos))}_tween(t,e,n){t.tw[e]&&t.tw[e].kill();let i=this.gsap.to(t,n);return t.tw[e]=i,this._track(i,e==="pos"?t:null)}_timeline(t,e,n={}){t.tw[e]&&t.tw[e].kill();let i=this.gsap.timeline(n);return t.tw[e]=i,this._track(i,e==="pos"?t:null)}_track(t,e){this.active.add(t);let n=()=>{this.active.delete(t),this.scene.requestRender()},i=t.eventCallback("onComplete");return t.eventCallback("onComplete",()=>{i&&i(),n(),e&&e.tw.pos===t&&this._settle(e)}),t.eventCallback("onInterrupt",n),this.scene.start(),t}_frame(t){if(!t&&!this.scene.cards.dirty)return;let e=this.scene.cards;for(let n of this.cards.values())e.write(n);for(let n of this.retired)e.write(n)}debug(){return{cards:this.cards.size,retired:this.retired.size,instances:this.scene.cards.count,active:this.active.size,tier:this.scene.tierIdx,list:[...this.cards.values()].map(t=>({key:t.key,zone:t.zone,x:Math.round(t.x),y:Math.round(t.y),z:Math.round(t.z),s:Math.round(t.s),idx:t.idx})),gpu:(()=>{let t=this.scene.cards,e=(n,i,r)=>Array.from(n.array.slice(i*r,i*r+r),o=>Math.round(o*100)/100);return Array.from({length:t.count},(n,i)=>({i,atlas:t.atlasAttr.array[i],fx:e(t.fxAttr,i,4),tint:e(t.tintAttr,i,4),m:e(t.mesh.instanceMatrix,i,16).filter((r,o)=>o>=12&&o<15)}))})()}}clearAll(){for(let t of[...this.cards.values(),...this.retired])this._free(t);this.cards.clear(),this.retired.clear()}};function QM(s,t){if(t.has(s))return t.get(s);let e=0,n=getComputedStyle(s).transform;if(n&&n!=="none"){let i=n.match(/matrix(3d)?\(([^)]+)\)/);if(i){let r=i[2].split(",").map(Number);e=Math.atan2(r[1],r[0])*180/Math.PI}}return t.set(s,e),e}function jM(s,t,e){let n=0;for(let i=s;i&&i!==t;i=i.parentElement)n+=QM(i,e);return n}var Bc=(s,t)=>({x:s.left+s.width/2-t.left,y:s.top+s.height/2-t.top}),tS=[[".my-panel, .xd-me","hand"],[".xd-seat, .xd-dcards","xd"],[".pk-board","board"],[".pile-cur","pile"],[".pile-old","old"],[".seat-cards.reveal","reveal"],[".ph-stock","stock"],[".ph-row.disc","pond"],[".ph-melds","meld"],[".ph-eaten","eaten"],[".seat-cards","seat"]];function eS(s){if(!s)return null;s=s.trim();let t,e,n,i=s.match(/^#([0-9a-f]{6})$/i);if(i){let o=parseInt(i[1],16);t=o>>16,e=o>>8&255,n=o&255}else{let o=s.match(/rgba?\(([^)]+)\)/);if(!o)return null;[t,e,n]=o[1].split(",").map(Number)}let r=o=>(o/=255,o<=.04045?o/12.92:((o+.055)/1.055)**2.4);return[r(t),r(e),r(n)]}function W0(s){let t=s.querySelector(".ct-wrap, .xd-layout"),e=s.querySelector(".ct-felt, .xd-felt");if(!t||!e)return null;let n=e.hasAttribute("data-g3d-flat"),i=s.getBoundingClientRect(),r=new Map,o=new Map,a=e.getBoundingClientRect(),l=parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--table-tilt"))||0,c=document.body.classList.contains("lite"),h={W:i.width,H:i.height,table:{...Bc(a,i),w:a.width,h:a.height,tiltDeg:c||n?0:l,flat:n},hand:null,anchors:{},items:[],myTurn:!!s.querySelector(".my-panel.active"),hasPlay:!!s.querySelector(".pile-cur")},u=s.querySelector(".my-panel .hand-fan, .my-panel .hole, .xd-me .xd-hand");if(u){let x=u.getBoundingClientRect();h.hand={...Bc(x,i),w:x.width,h:x.height}}for(let x of s.querySelectorAll("[data-anchor]")){let m=x.dataset.anchor,g=m.startsWith("seat-")&&x.querySelector(".seat-av")||x;h.anchors[m]=Bc(g.getBoundingClientRect(),i)}let d=!!s.querySelector(".ph-stock.can"),f={},p=s.querySelectorAll(".ct-table .playing-card, .my-panel .hand-fan .playing-card, .my-panel .hole .playing-card, .xd-hand .playing-card");for(let x of p){if(x.closest(".deck"))continue;let m="table",g=null;for(let[N,R]of tS)if(g=x.closest(N),g){m=R;break}let v=x.closest('[data-anchor^="seat-"]'),b=!v&&x.closest('[data-key^="pond-"]'),y=v?v.dataset.anchor:b?"seat-"+b.dataset.key.slice(5):null,M=x.classList.contains("back")?null:x.dataset.card||null;m==="xd"&&(m=M?"reveal":"seat");let S=m+"|"+(y||""),_=(f[S]=(f[S]||0)+1)-1,w=M||`B:${y||m}:${x.dataset.key||_}`,C=x.matches(".g0,.g1,.g2,.g3")?x:x.closest(".ph-row.meld"),A=null;C&&(o.has(C)||o.set(C,eS(getComputedStyle(C).getPropertyValue("--mc"))),A=o.get(C));let I=x.getBoundingClientRect();h.items.push({key:w,card:M,zone:m,seat:y,order:_,...Bc(I,i),w:x.offsetWidth,h:x.offsetHeight,rot:jM(x,t,r),selected:x.classList.contains("selected"),highlight:x.classList.contains("highlight")||m==="stock"&&d&&!x.nextElementSibling?.classList.contains("playing-card"),unplayable:x.classList.contains("unplayable")||!!x.closest(".seat.folded"),eaten:x.classList.contains("ph-ate")||m==="eaten",tint:A,from:x.dataset.flipFrom||null,delay:Number(x.dataset.flipDelay||0)})}return h}var na=new L;function Gn(s,t,e,n,i,r){let o=2*Math.PI*i/4,a=Math.max(r-2*i,0),l=Math.PI/4;na.copy(t),na[n]=0,na.normalize();let c=.5*o/(o+a),h=1-na.angleTo(s)/l;return Math.sign(na[e])===1?h*c:a/(o+a)+c+c*(1-h)}var kc=class s extends pn{constructor(t=1,e=1,n=1,i=2,r=.1){let o=i*2+1;if(r=Math.min(t/2,e/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:i,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let l=new L,c=new L,h=new L(t,e,n).divideScalar(2).subScalar(r),u=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,p=u.length/6,x=new L,m=.5/o;for(let g=0,v=0;g<u.length;g+=3,v+=2)switch(l.fromArray(u,g),c.copy(l),c.x-=Math.sign(c.x)*m,c.y-=Math.sign(c.y)*m,c.z-=Math.sign(c.z)*m,c.normalize(),u[g+0]=h.x*Math.sign(l.x)+c.x*r,u[g+1]=h.y*Math.sign(l.y)+c.y*r,u[g+2]=h.z*Math.sign(l.z)+c.z*r,d[g+0]=c.x,d[g+1]=c.y,d[g+2]=c.z,Math.floor(g/p)){case 0:x.set(1,0,0),f[v+0]=Gn(x,c,"z","y",r,n),f[v+1]=1-Gn(x,c,"y","z",r,e);break;case 1:x.set(-1,0,0),f[v+0]=1-Gn(x,c,"z","y",r,n),f[v+1]=1-Gn(x,c,"y","z",r,e);break;case 2:x.set(0,1,0),f[v+0]=1-Gn(x,c,"x","z",r,t),f[v+1]=Gn(x,c,"z","x",r,n);break;case 3:x.set(0,-1,0),f[v+0]=1-Gn(x,c,"x","z",r,t),f[v+1]=1-Gn(x,c,"z","x",r,n);break;case 4:x.set(0,0,1),f[v+0]=1-Gn(x,c,"x","y",r,t),f[v+1]=1-Gn(x,c,"y","x",r,e);break;case 5:x.set(0,0,-1),f[v+0]=Gn(x,c,"x","y",r,t),f[v+1]=1-Gn(x,c,"y","x",r,e);break}}static fromJSON(t){return new s(t.width,t.height,t.depth,t.segments,t.radius)}};var q0=[1,6,2,5,3,4],nS=[[[1,0,0],[0,1,0],[0,0,1]],[[-1,0,0],[0,1,0],[0,0,-1]],[[0,0,-1],[0,1,0],[1,0,0]],[[0,0,1],[0,1,0],[-1,0,0]],[[1,0,0],[0,0,-1],[0,1,0]],[[1,0,0],[0,0,1],[0,-1,0]]],iS={1:[4],2:[0,8],3:[0,4,8],4:[0,2,6,8],5:[0,2,4,6,8],6:[0,2,3,5,6,8]},X0=30;function sS(s,t=0){let e=Math.max(0,q0.indexOf(s)),[n,i,r]=nS[e],o=new qt().set(n[0],n[1],n[2],0,i[0],i[1],i[2],0,r[0],r[1],r[2],0,0,0,0,1),a=new _e().setFromRotationMatrix(o);return new _e().setFromAxisAngle(new L(0,0,1),t).multiply(a)}function rS(s,t=3.4){let e=[[.4,1],[.68,.34],[.84,.1]];if(s<e[0][0]){let i=s/e[0][0];return t*(1-i*i)}for(let i=1;i<e.length;i++)if(s<e[i][0]){let r=e[i-1][0],o=(s-r)/(e[i][0]-r);return e[i-1][1]*4*o*(1-o)}let n=e[e.length-1][0];if(s<.92){let i=(s-n)/(.92-n);return e[e.length-1][1]*4*i*(1-i)}return 0}function oS(s,t,e,n){let i=s.createRadialGradient(t+n*.3,e+n*.25,0,t+n*.3,e+n*.25,n*.95);i.addColorStop(0,"#ffffff"),i.addColorStop(.6,"#f2ecdf"),i.addColorStop(1,"#d9cfb9"),s.fillStyle=i,s.fillRect(t,e,n,n)}function aS(s,t,e,n,i){let r=n*.15,o=(n-r*2)/3;for(let a of iS[i]){let l=t+r+o*(a%3+.5),c=e+r+o*(Math.floor(a/3)+.5),h=i===1,u=o*(h?.47:.39),d=s.createRadialGradient(l-u*.3,c-u*.4,0,l,c,u);d.addColorStop(0,h?"#ff6b6b":"#555"),d.addColorStop(1,h?"#a51d33":"#111"),s.fillStyle=d,s.beginPath(),s.arc(l,c,u,0,Math.PI*2),s.fill()}}function lS(s,t,e,n=document){let i=n.createElement("canvas");i.width=s*3,i.height=s*2;let r=i.getContext("2d");for(let o=0;o<6;o++){let a=o%3*s,l=Math.floor(o/3)*s,c=q0[o];if(oS(r,a,l,s),!t){aS(r,a,l,s,c);continue}let h=t[c-1]||{};if(h.svg){let u=new Image;u.onload=()=>{r.drawImage(u,a+s*.16,l+s*.16,s*.68,s*.68),e&&e()},u.src="data:image/svg+xml;charset=utf-8,"+encodeURIComponent(h.svg.replace("<svg ",'<svg xmlns="http://www.w3.org/2000/svg" width="128" height="128" '))}else h.text&&(r.textAlign="center",r.textBaseline="middle",r.font=`${Math.round(s*.62)}px "Apple Color Emoji", "Segoe UI Emoji", "Noto Color Emoji", sans-serif`,r.fillText(h.text,a+s/2,l+s*.54))}return i}function cS(s){let t=new De({map:s,roughness:.26,metalness:0});return t.onBeforeCompile=e=>{e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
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
totalEmissiveRadiance += diffuseColor.rgb * 0.14;`)},t.customProgramCacheKey=()=>"vct-dice-v1",t}var cd=(s,t=3)=>1-(1-s)**t;function hS(s,t=!0){return s.length?s.length===1?t&&s[0]===6:s.every(e=>e===s[0]):!1}var hd=class{constructor(t,e=160){this.max=e;let n=()=>({pos:new Float32Array(e*3),col:new Float32Array(e*3),vel:new Float32Array(e*3),age:new Float32Array(e),life:new Float32Array(e),n:0});this.d=n(),this.g=n();let i=l=>{let c=new me;return c.setAttribute("position",new Be(l.pos,3)),c.setAttribute("color",new Be(l.col,3)),c},r=document.createElement("canvas");r.width=r.height=32;let o=r.getContext("2d"),a=o.createRadialGradient(16,16,0,16,16,16);a.addColorStop(0,"rgba(255,255,255,1)"),a.addColorStop(1,"rgba(255,255,255,0)"),o.fillStyle=a,o.fillRect(0,0,32,32),this.tex=new Rn(r),this.dust=new ji(i(this.d),new Oi({size:10,map:this.tex,vertexColors:!0,transparent:!0,opacity:.5,depthWrite:!1,blending:rs})),this.gold=new ji(i(this.g),new Oi({size:12,map:this.tex,vertexColors:!0,transparent:!0,depthWrite:!1,blending:Ps}));for(let l of[this.dust,this.gold])l.frustumCulled=!1,t.add(l);this.clear()}clear(){for(let t of[this.d,this.g])t.pos.fill(-1e5),t.n=0,t.life.fill(0);this.dust.geometry.attributes.position.needsUpdate=!0,this.gold.geometry.attributes.position.needsUpdate=!0}_emit(t,e,n,i,r,o,a,l,c,h,u){let d=t.n++%this.max;t.pos.set([e,n,i],d*3),t.vel.set([r,o,a],d*3),t.col.set([c,h,u],d*3),t.age[d]=0,t.life[d]=l}puff(t,e,n,i,r=9){for(let o=0;o<r;o++){let a=Math.random()*Math.PI*2,l=i*(.9+Math.random()*.9);this._emit(this.d,t+Math.cos(a)*i*.45,e+Math.sin(a)*i*.35,n,Math.cos(a)*l,Math.sin(a)*l*.7,i*.3*Math.random(),.45+Math.random()*.2,.92,.88,.8)}this.dust.material.size=Math.max(6,i*.28),this.dust.geometry.attributes.color.needsUpdate=!0}burst(t,e,n,i,r=70){for(let o=0;o<r;o++){let a=Math.random()*Math.PI*2,l=i*(2+Math.random()*3.2),c=Math.random();this._emit(this.g,t,e,n+i*.3,Math.cos(a)*l,Math.sin(a)*l*.8+i*2.2,i*(1+Math.random()*2),.9+Math.random()*.5,1,.72+c*.25,.25+c*.35)}this.gold.material.size=Math.max(8,i*.32),this.gold.geometry.attributes.color.needsUpdate=!0}get alive(){return this.d.life.some((t,e)=>this.d.age[e]<t)||this.g.life.some((t,e)=>this.g.age[e]<t)}update(t,e){for(let[n,i,r]of[[this.d,0,.9],[this.g,e*9,.985]])for(let o=0;o<this.max;o++){if(n.age[o]>=n.life[o]){n.pos[o*3+2]=-1e5;continue}n.age[o]+=t;let a=o*3;n.vel[a+1]-=i*t,n.vel[a]*=r,n.vel[a+1]*=n===this.d?r:1,n.vel[a+2]*=r,n.pos[a]+=n.vel[a]*t,n.pos[a+1]+=n.vel[a+1]*t,n.pos[a+2]+=n.vel[a+2]*t}this.dust.geometry.attributes.position.needsUpdate=!0,this.gold.geometry.attributes.position.needsUpdate=!0}},zc=class{constructor(t,e={}){this.gsap=t,this.maxDpr=e.dpr||1.75,this.shadows=e.shadows!==!1;let n=document.createElement("div");n.className="g3d-dice-host hidden",document.body.appendChild(n),this.host=n;let i=new Ti({alpha:!0,antialias:!0,powerPreference:"low-power"});i.setClearColor(0,0),i.outputColorSpace=Ce,i.shadowMap.enabled=this.shadows,i.shadowMap.type=zl,i.domElement.className="g3d-canvas",n.appendChild(i.domElement),i.domElement.addEventListener("webglcontextlost",o=>{o.preventDefault(),this.lost=!0,e.onLost&&e.onLost()}),this.renderer=i,this.scene=new Cn,this.camera=new Xe(X0,1,1,1e3),this.scene.add(new ki(16777215,7360560,2.1));let r=new ii(16774370,1.6);r.castShadow=this.shadows,r.shadow.mapSize.set(512,512),r.shadow.radius=4,this.sun=r,this.scene.add(r,r.target),this.floor=new re(new kn(1,1),new As({opacity:.32})),this.floor.receiveShadow=!0,this.scene.add(this.floor),this.geo=new kc(1,1,1,4,.13),this.sparks=new hd(this.scene),this.mats=new Map,this.pool=[],this.active=[],this.W=0,this.H=0,this._tick=()=>this._frame()}_material(t){let e=t?t.map(n=>n.text||"svg").join("|"):"pips";if(!this.mats.has(e)){let n=new Rn(null);n.colorSpace=Ce,n.anisotropy=4,n.image=lS(128,t,()=>{n.needsUpdate=!0}),n.needsUpdate=!0,this.mats.set(e,cS(n))}return this.mats.get(e)}_mesh(t){let e=this.pool.pop()||new re(this.geo,t);return e.material=t,e.castShadow=this.shadows,e.visible=!0,this.scene.add(e),e}_bounds(t){let e=1/0,n=1/0,i=-1/0,r=-1/0,o=0;for(let l of t){let c=l.el.getBoundingClientRect();e=Math.min(e,c.left),n=Math.min(n,c.top),i=Math.max(i,c.right),r=Math.max(r,c.bottom),o=Math.max(o,l.el.offsetWidth||c.width)}let a=o*4;return{x:e-a,y:n-a,w:i-e+a*2,h:r-n+a*2,s:o}}roll(t){if(t=t.filter(c=>c.el&&c.el.isConnected),!t.length||this.lost)return Promise.resolve();this._finish(!0);let e=this._bounds(t);this.box=e,this.list=t;let n=Math.min(window.devicePixelRatio||1,this.maxDpr);this.renderer.setPixelRatio(n),(Math.round(e.w)!==this.W||Math.round(e.h)!==this.H)&&(this.W=Math.round(e.w),this.H=Math.round(e.h),this.renderer.setSize(this.W,this.H,!1));let i=this.H/2/Math.tan(Us.degToRad(X0/2));this.D=i;let r=this.camera;r.aspect=this.W/this.H,r.near=i*.3,r.far=i*1.6,r.position.set(0,0,i),r.updateProjectionMatrix();let o=Math.max(this.W,this.H);this.sun.position.set(-.35*o,.55*o,i*.8);let a=this.sun.shadow.camera;a.left=-o,a.right=o,a.top=o,a.bottom=-o,a.near=1,a.far=i*3,a.updateProjectionMatrix(),this.floor.scale.set(this.W*1.2,this.H*1.2,1),this.floor.position.set(0,0,-e.s);let l=performance.now();return this.prevNow=l,this.sparks.clear(),this.special=hS(t.map(c=>c.value),!t[0].faces),this.dice=t.map((c,h)=>{let u=c.el.offsetWidth||40,d=this._mesh(this._material(c.faces||null)),f=c.mode||"throw",p=c.rz!=null?c.rz:0,x=sS(c.value,p),m=new L(Math.random()-.5,Math.random()-.5,(Math.random()-.5)*.6).normalize(),g=f==="throw"?(3.4+Math.random()*1.4)*Math.PI*2:Math.PI*2+Math.random(),v=f==="throw"?{x:-(2.9+Math.random()*.5)*u+h*.35*u,y:(2+Math.random()*.5)*u-h*.3*u}:{x:0,y:0};return{...c,s:u,mesh:d,mode:f,final:x,axis:m,turns:g,off:v,t0:l+(c.delay||0),dur:Math.max(250,c.duration||(f==="throw"?1050:520)),done:!1,lastT:0}}),this.host.classList.remove("hidden","fade"),this.gsap.ticker.add(this._tick),this._frame(),new Promise(c=>{this._resolve=c})}_frame(){let t=performance.now(),e=this.box,n=this._bounds(this.list);e.x=n.x+(n.w-this.W)/2,e.y=n.y+(n.h-this.H)/2;let i=this.host.style;i.left=`${e.x}px`,i.top=`${e.y}px`,i.width=`${this.W}px`,i.height=`${this.H}px`;let r=!0,o=new _e;for(let l of this.dice){this.settledAt||(l.el.style.opacity="0");let c=l.el.getBoundingClientRect(),h=c.left+c.width/2-e.x-this.W/2,u=this.H/2-(c.top+c.height/2-e.y),d=Math.min(1,Math.max(0,(t-l.t0)/l.dur));d<1&&(r=!1);let f=l.s,p,x;l.mode==="throw"?(p=rS(d)*f,x=cd(d,3)):(p=(d<.6?1.1*4*(d/.6)*(1-d/.6):.2*4*((d-.6)/.4)*(1-(d-.6)/.4))*f,x=cd(d,2));let m=l.mesh;m.scale.setScalar(f),m.position.set(h+l.off.x*(1-x),u+l.off.y*(1-x),-f/2+p);let g=l.turns*(1-cd(d,l.mode==="throw"?2.4:2));o.setFromAxisAngle(l.axis,g),m.quaternion.copy(l.final).multiply(o),m.visible=!this.settledAt&&(t>=l.t0||l.mode==="settle");let v=l.mode==="throw"?[.4,.68,.84]:[.6];for(let b of v)l.lastT<b&&d>=b&&this.sparks.puff(m.position.x,m.position.y,-f,f,b===v[0]?18:9);l.lastT<1&&d>=1&&this.special&&this.sparks.burst(m.position.x,m.position.y,-f/2,f),l.lastT=d}let a=Math.min(.05,(t-this.prevNow)/1e3);if(this.prevNow=t,this.sparks.update(a,this.box.s),this.renderer.render(this.scene,this.camera),r){if(!this.settledAt){this.settledAt=t;for(let c of this.dice)c.el.style.opacity="";for(let c of this.dice)c.mesh.visible=!1;let l=this._resolve;this._resolve=null,l&&l()}(!this.sparks.alive||t-this.settledAt>1600)&&this._finish(!1)}}_finish(t){if(!this.dice)return;this.gsap.ticker.remove(this._tick);for(let n of this.dice)n.el.style.opacity="",n.mesh.visible=!1,this.scene.remove(n.mesh),this.pool.push(n.mesh);this.dice=null,this.settledAt=0,this.sparks.clear(),t?this.host.classList.add("hidden"):(this.host.classList.add("fade"),setTimeout(()=>{this.dice||this.host.classList.add("hidden")},160));let e=this._resolve;this._resolve=null,e&&e()}dispose(){this._finish(!0),this.renderer.dispose(),this.host.remove()}};var Vc=class extends Cn{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let t=new pn;t.deleteAttribute("uv");let e=new De({side:en}),n=new De,i=new Es(16777215,900,28,2);i.position.set(.418,16.199,.3),this.add(i);let r=new re(t,e);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let o=new ws(t,n,6),a=new Qe;a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),a.updateMatrix(),o.setMatrixAt(0,a.matrix),a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),a.updateMatrix(),o.setMatrixAt(1,a.matrix),a.position.set(6.167,.857,7.803),a.rotation.set(0,.561,0),a.scale.set(3.927,6.285,3.687),a.updateMatrix(),o.setMatrixAt(2,a.matrix),a.position.set(-2.017,.018,6.124),a.rotation.set(0,.333,0),a.scale.set(2.002,4.566,2.064),a.updateMatrix(),o.setMatrixAt(3,a.matrix),a.position.set(2.291,-.756,-2.621),a.rotation.set(0,-.286,0),a.scale.set(1.546,1.552,1.496),a.updateMatrix(),o.setMatrixAt(4,a.matrix),a.position.set(-2.193,-.369,-5.547),a.rotation.set(0,.516,0),a.scale.set(3.875,3.487,2.986),a.updateMatrix(),o.setMatrixAt(5,a.matrix),this.add(o);let l=new re(t,Dr(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);let c=new re(t,Dr(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let h=new re(t,Dr(17));h.position.set(14.904,12.198,-1.832),h.scale.set(.15,4.265,6.331),this.add(h);let u=new re(t,Dr(43));u.position.set(-.462,8.89,14.52),u.scale.set(4.38,5.441,.088),this.add(u);let d=new re(t,Dr(20));d.position.set(3.235,11.486,-12.541),d.scale.set(2.5,2,.1),this.add(d);let f=new re(t,Dr(100));f.position.set(0,20,0),f.scale.set(1,.1,1),this.add(f)}dispose(){super.dispose();let t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(let e of t)e.dispose()}};function Dr(s){return new Fo({color:0,emissive:16777215,emissiveIntensity:s})}var ae=Math.PI,Ae=(s,t=16,e=12)=>new ts(s,t,e),Te=(s,t,e,n=18,i=!1)=>new Sr(s,t,e,n,1,i),dd=(s,t,e=12)=>new wo(s,t,e),mn=(s,t,e=ae*2,n=28)=>new Uo(s,t,8,n,e),ud=(s,t,e)=>new pn(s,t,e),fd=(s,t=26)=>new Do(s.map(([e,n])=>new at(e,n)),t),oi={prop:new De({vertexColors:!0,roughness:.45,metalness:.02,side:je}),fx:new De({vertexColors:!0,roughness:.35,metalness:0,emissive:16777215,emissiveIntensity:.22})},hs=class{constructor(){this.list=[]}add(t,e,n=[0,0,0],i=[0,0,0],r=[1,1,1]){let o=new qt().compose(new L(...n),new _e().setFromEuler(new xn(...i)),new L(...typeof r=="number"?[r,r,r]:r));return t.applyMatrix4(o),this.list.push([t,e]),this}mesh(t){let e=[],n=[],i=[],r=[],o=new Ht;for(let[l,c]of this.list){let h=e.length/3,u=l.attributes.position,d=l.attributes.normal;o.set(c);for(let f=0;f<u.count;f++)e.push(u.getX(f),u.getY(f),u.getZ(f)),n.push(d.getX(f),d.getY(f),d.getZ(f)),i.push(o.r,o.g,o.b);if(l.index)for(let f=0;f<l.index.count;f++)r.push(h+l.index.getX(f));else for(let f=0;f<u.count;f++)r.push(h+f);l.dispose()}let a=new me;return a.setAttribute("position",new Ot(e,3)),a.setAttribute("normal",new Ot(n,3)),a.setAttribute("color",new Ot(i,3)),a.setIndex(r),new re(a,t)}};function Z0(s,t){let e="#f0c040";switch(t){case 3:s.add(new ts(1.17,28,12,0,ae*2,0,ae*.42),"#e85d3a",[0,.06,-.02]).add(mn(1.13,.05),"#b8432a",[0,.36,-.02],[ae/2,0,0]).add(Te(.95,.95,.07,28),"#c4472a",[0,.33,.95],[.3,0,0],[.92,1,1.05]).add(Ae(.09),"#9e3520",[0,1.23,-.02]);break;case 4:s.add(fd([[0,1.28],[.7,1.24],[.94,1.08],[1.1,.5],[1.12,.42],[1.62,.12],[1.6,.06],[1.08,.36]]),"#59613c").add(mn(1.11,.06),"#2f3322",[0,.46,0],[ae/2,0,0]);break;case 5:s.add(mn(1.2,.085,ae),"#2a2e37",[0,0,0]),[-1,1].forEach(n=>s.add(Te(.34,.34,.24,22),"#e85d3a",[n*1.12,-.12,0],[0,0,ae/2]).add(Te(.22,.22,.27,18),"#ffb199",[n*1.13,-.12,0],[0,0,ae/2]));break;case 6:s.add(Te(.74,.68,.24,28,!0),e,[0,1,0]).add(Te(.68,.66,.24,28),"#c62f3c",[0,.98,0]).add(mn(.7,.05),"#d49a20",[0,.88,0],[ae/2,0,0]);for(let n=0;n<7;n++){let i=n/7*ae*2,r=Math.sin(i)*.72,o=Math.cos(i)*.72;s.add(dd(.2,.44,4),e,[r,1.28,o],[0,i,0],[1,1,.45]).add(Ae(.075,8,6),n%2?"#3d7be2":"#e2483d",[r,1.52,o])}s.add(Ae(.1,10,8),"#e2483d",[0,1,.75]);break;case 7:s.add(fd([[0,1.62],[.06,1.6],[1.72,.32],[1.7,.27],[0,1.4]],36),"#ead39a"),[.35,.62,.9].forEach(n=>s.add(mn(1.72*n,.018,ae*2,36),"#b8954a",[0,1.62-1.3*n+.02,0],[ae/2,0,0])),s.add(mn(1.7,.035,ae*2,40),"#a8843c",[0,.3,0],[ae/2,0,0]);break;case 8:[-1,1].forEach(n=>s.add(dd(.27,.46,14),"#ff5c8a",[.5+n*.27,1.04-n*.13,.42],[0,0,n*ae/2-.45],[1,1,.6])),s.add(Ae(.14),"#e0436f",[.5,1.04,.46]);break;case 9:s.add(Te(.86,.82,.5,26),"#f7f5ee",[0,.98,-.03]),[[0,1.52,0,.62],[-.5,1.42,.12,.46],[.5,1.42,.12,.46],[.05,1.42,.45,.42],[0,1.42,-.45,.45]].forEach(([n,i,r,o])=>s.add(Ae(o,18,12),"#ffffff",[n,i,r],[0,0,0],[1,.8,1]));break;case 10:[0,1,2,3].forEach(n=>s.add(mn(1.07-n*.05,.13),n%2?"#2b5096":"#1d3a6b",[0,.5+n*.17,-.02],[ae/2-.08,0,0])),s.add(Te(.88,.95,.1,26),"#16305c",[0,.98,-.02]);break;case 11:[[.72,.66,.68,1],[.95,.32,.58,.66]].forEach(([n,i,r,o])=>{for(let a=0;a<5;a++){let l=a/5*ae*2;s.add(Ae(.14*o,10,8),"#ffd23f",[n+Math.sin(l)*.17*o,i+Math.cos(l)*.17*o,r-Math.sin(l)*.09*o],[0,.6,0],[1,1,.5])}s.add(Ae(.085*o,8,6),"#e8742a",[n+.03,i,r+.06])});break;case 12:s.add(mn(1.13,.06,ae),"#f3eee6"),[-1,1].forEach(n=>s.add(Ae(.26,16,14),"#fbf8f2",[n*.46,1.62,0],[0,0,-n*.14],[.9,2.7,.55]).add(Ae(.17,12,12),"#ffb9c9",[n*.46,1.6,.09],[0,0,-n*.14],[.85,2.9,.5]));break;default:}}function pd(s,t,e){let n=new vi;for(let i=0;i<10;i++){let r=i/10*ae*2,o=i%2?t:s;n[i?"lineTo":"moveTo"](Math.sin(r)*o,Math.cos(r)*o)}return new Tr(n,{depth:e,bevelEnabled:!1})}function $0(s,t,e){let n=(r,o,a=0)=>[e[0]+r,e[1]+o,e[2]+a],i=(r,o,a,l)=>{for(let c=0;c<5;c++){let h=c/5*ae*2;s.add(Ae(.07*l,8,6),"#ffd23f",n(r+Math.sin(h)*.09*l,o+Math.cos(h)*.09*l,a),[0,0,0],[1,1,.6])}s.add(Ae(.045*l,6,5),"#e8742a",n(r,o,a+.04))};switch(t){case 1:s.add(Te(.09,.06,.55,14),"#2b2f38",n(0,.12)).add(Ae(.18,16,12),"#c8ccd4",n(0,.48)).add(mn(.14,.03),"#5d6370",n(0,.38),[ae/2,0,0]);break;case 2:s.add(Te(.21,.15,.56,18),"#d9a878",n(0,.2)).add(Te(.215,.205,.14,18),"#f7ead2",n(0,.45)).add(Te(.23,.23,.05,18),"#ffffff",n(0,.54)).add(Te(.03,.03,.42,8),"#e85d3a",n(.05,.72),[0,0,-.15]);for(let r=0;r<7;r++)s.add(Ae(.045,6,5),"#3a2418",n(Math.sin(r*.9)*.16,0+r%2*.07,Math.cos(r*.9)*.16));break;case 3:s.add(ud(.44,.64,.07),"#dc2f3a",n(0,.26)).add(Te(.11,.11,.1,18),"#f2c94c",n(0,.24),[ae/2,0,0]).add(ud(.44,.03,.08),"#f2c94c",n(0,.44));break;case 4:for(let r=0;r<9;r++)s.add(ud(.17,.72,.02),r%2?"#ff8a5a":"#e85d3a",n(Math.sin((r-4)*.2)*.4,Math.cos((r-4)*.2)*.4,r*.006),[0,0,-(r-4)*.2]);s.add(Ae(.06),"#9e3520",n(0,0,.05));break;case 5:s.add(Te(.025,.04,1.1,7),"#6b4423",n(0,.45),[0,0,.1]).add(Te(.02,.025,.45,6),"#6b4423",n(.13,.66),[0,0,-.7]).add(Te(.02,.025,.4,6),"#6b4423",n(-.2,.5),[0,0,.8]),[[-.06,1,.03,1.1],[.28,.82,.03,1],[-.34,.64,.03,1],[.02,.6,.05,.85],[-.14,.8,.05,.8]].forEach(r=>i(...r));break;case 6:s.add(Te(.025,.03,.8,7),"#8a5a2b",n(0,.32)).add(pd(.42,.18,.1),"#ff3c47",n(0,.98,-.05)).add(mn(.43,.025),"#ffd23f",n(0,.98)).add(Ae(.12,10,8),"#ffe27a",n(0,.98,.04));break;case 7:s.add(Te(.025,.03,.7,7),"#8a5a2b",n(0,.28)).add(Ae(.3,18,12),"#ff8a2a",n(0,.86),[0,0,0],[1.35,.85,.7]).add(dd(.26,.36,4),"#ffb347",n(.5,.86),[0,0,ae/2],[1,1,.3]).add(Ae(.05,8,6),"#2b1d14",n(-.28,.92,.16)),[-.08,.1].forEach(r=>s.add(mn(.23,.02),"#ffd23f",n(r,.86),[0,ae/2,0],[.9,1,1]));break;case 8:s.add(Te(.27,.27,.2,20),"#c98a3a",n(0,.18)).add(mn(.25,.04),"#e3a752",n(0,.28),[ae/2,0,0]).add(pd(.14,.07,.03),"#9a5f1f",n(0,.3),[-ae/2,0,0]);break;default:}}var ia=(s,t)=>new hs().add(s,t).mesh(oi.fx),Y0=s=>fd([[0,-s],[s*.7,-s*.7],[s,0],[s*.6,s*.9],[0,s*2]],12),Hn={happy:{make(s){for(let t=0;t<6;t++)s.add(ia(pd(.24,.11,.09),t%2?"#ff8fb0":"#ffd23f"))},at(s,t){s.forEach((e,n)=>{let i=(t+n/6)*ae*2;e.position.set(Math.sin(i)*1.5,.72+Math.sin(i*2+n)*.28,Math.cos(i)*1.4),e.rotation.set(0,i*2,t*ae*4+n),e.scale.setScalar(.8+.3*Math.sin((t*2+n/3)*ae*2))})}},sad:{make(s){let t=new hs;[[0,0,0,.36],[-.4,-.06,0,.27],[.4,-.06,0,.28],[.14,.14,0,.27],[-.18,.1,.1,.26]].forEach(([e,n,i,r])=>t.add(Ae(r,14,10),"#8e9ab0",[e,n,i])),s.add(t.mesh(oi.fx));for(let e=0;e<7;e++)s.add(ia(Y0(e<5?.055:.075),e<5?"#7cc4ff":"#9fdcff"))},at(s,t){s[0].position.set(Math.sin(t*ae*2)*.12,1.5,.35);for(let e=1;e<6;e++){let n=(t*2+e*.23)%1;s[e].position.set((e-3)*.26,1.25-n*.8,.75),s[e].scale.setScalar(n>.85?(1-n)/.15:1)}for(let e=6;e<8;e++){let n=(t+(e-6)*.5)%1;s[e].position.set((e===6?-1:1)*(.5+n*.1),-.55-n*.75,.95),s[e].scale.setScalar(Math.min(1,n*5)*(n>.85?(1-n)/.15:1))}}},smug:{make(s){for(let t=0;t<4;t++){let e=new vi;for(let n=0;n<8;n++){let i=n/8*ae*2,r=n%2?.07:.32;e[n?"lineTo":"moveTo"](Math.sin(i)*r,Math.cos(i)*r)}s.add(ia(new Tr(e,{depth:.05,bevelEnabled:!1}),"#fff0a0"))}},at(s,t){[[1.25,.75],[-1.3,.3],[.95,-.55],[-.9,1.15]].forEach(([e,n],i)=>{let r=(t*2+i*.27)%1;s[i].position.set(e,n,.7),s[i].rotation.z=r*1.5,s[i].scale.setScalar(Math.max(.001,Math.sin(r*ae)))})}},nervous:{make(s){for(let t=0;t<6;t++)s.add(ia(Y0(.085),"#8fd8ff"))},at(s,t){s.forEach((e,n)=>{let i=n%2?1:-1,r=(t+n/6)%1,o=.35+(n>>1)*.4;e.position.set(i*(.9+Math.cos(o)*r*.75),.45+Math.sin(o)*r*.75-r*r*.35,.6),e.rotation.z=-i*(1.1-o*.5),e.scale.setScalar(Math.max(.001,Math.sin(r*ae))*1.1)})}},thinking:{make(s){["#ffd23f","#ffe58a","#ffd23f"].forEach(t=>s.add(ia(Ae(.13,14,10),t)))},at(s,t){s.forEach((e,n)=>{let i=(t*3-n*.14+1)%1;e.position.set(.75+n*.32,1.12+(i<.4?Math.sin(i/.4*ae)*.26:0),.5)})}}};var ze=Math.PI,Nr=(s,t=0,e=1)=>Math.max(t,Math.min(e,s)),Bs=(s,t,e)=>{let n=Nr((e-s)/(t-s));return n*n*(3-2*n)},Gc=1,Ai=()=>(Gc=Gc*16807%2147483647,Gc/2147483647);function J0(s,t,e){let r=new Float32Array(1225),o=new L,a=new L,l=new L,c=new L,h=[];for(let y=0;y<t.length;y+=3){let M=(_,w)=>_.set(s[w*3],s[w*3+1],s[w*3+2]).sub(e);M(o,t[y]),M(a,t[y+1]),M(l,t[y+2]);let S=[o,a,l].map(_=>Math.asin(_.y/_.length()));h.push([o.clone(),a.clone().sub(o),l.clone().sub(o),Math.min(...S)-.12,Math.max(...S)+.12,o.clone().normalize()])}let u=Array.from({length:25},(y,M)=>{let S=(M/24-.5)*ze;return h.filter(_=>S>=_[3]&&S<=_[4])}),d=new L,f=new L,p=new L,x=new L;for(let y=0;y<=24;y++)for(let M=0;M<=48;M++){let S=(y/24-.5)*ze,_=M/48*ze*2;d.set(Math.sin(_)*Math.cos(S),Math.sin(S),Math.cos(_)*Math.cos(S));let w=0;for(let[C,A,I,,,N]of u[y]){if(N.dot(d)<.5)continue;f.crossVectors(d,I);let R=A.dot(f);if(Math.abs(R)<1e-9)continue;x.copy(C).negate();let D=x.dot(f)/R;if(D<-.001||D>1.001)continue;p.crossVectors(x,A);let F=d.dot(p)/R;if(F<-.001||D+F>1.001)continue;let V=I.dot(p)/R;V>w&&(w=V)}r[y*49+M]=w}for(let y=23;y>=0;y--)for(let M=0;M<=48;M++)r[y*49+M]||(r[y*49+M]=r[(y+1)*49+M]);let m=(y,M)=>r[Nr(y,0,24)*49+(M%48+48)%48],g=r.slice();for(let y=0;y<=24;y++)for(let M=0;M<=48;M++){let _=Math.abs(Math.abs(M/48*2-1)-.5)<.17?Math.min(m(y,M),Math.max(m(y+3,M),.9*m(y+4,M))):m(y,M);g[y*49+M]=_||m(y+1,M)}let v=g.slice(),b=(y,M)=>g[Nr(y,0,24)*49+(M%48+48)%48];for(let y=0;y<=24;y++)for(let M=0;M<=48;M++)v[y*49+M]=(b(y,M)*2+b(y-1,M)+b(y+1,M)+b(y,M-1)+b(y,M+1))/6;return y=>{let M=Math.asin(Nr(y.y,-1,1))/ze+.5,S=Math.atan2(y.x,y.z)/(ze*2);S<0&&(S+=1);let _=S*48,w=M*24,C=Math.min(47,Math.floor(_)),A=Math.min(23,Math.floor(w)),I=_-C,N=w-A,R=(D,F)=>v[D*49+F];return(R(A,C)*(1-I)+R(A,C+1)*I)*(1-N)+(R(A+1,C)*(1-I)+R(A+1,C+1)*I)*N}}var uS=new L(0,-1,0),sa=class s{constructor(t,e,n){this.C=t,this.R=e,this.col=new Ht(n),this.pos=[],this.nor=[],this.uv=[],this.c=[],this.td=[],this.ix=[],Gc=7}at(t,e=1){return t.clone().multiplyScalar(this.R(t)*e).add(this.C)}static line(t,e){let n=Math.abs(t),i=e.front??.5,r=e.temple??.3,o=e.burn??-.3,a=e.nape??-.55;return n<.62?i-.05*Bs(0,.62,n):n<1.12?i-.05+(r-i+.05)*Bs(.62,1.12,n):n<1.42?r+(o-r)*Bs(1.12,1.4,n):n<1.85?o+(.02-o)*Bs(1.42,1.5,n):.02+(a-.02)*Bs(1.85,2.3,n)}cap(t={}){let i=this.pos.length/3,r=t.k||1.048,o=this.col.clone().multiplyScalar(t.dark||.8);for(let a=0;a<=16;a++)for(let l=0;l<=60;l++){let c=(l/60*2-1)*ze,h=Math.asin(s.line(c,t)),u=ze/2-(ze/2-h)*a/16,d=new L(Math.sin(c)*Math.cos(u),Math.sin(u),Math.cos(c)*Math.cos(u)),f=this.at(d,a===16?1:r);this.pos.push(f.x,f.y,f.z),this.nor.push(d.x,d.y,d.z),this.td.push(0,-1,0),this.uv.push(l/3,a/16);let p=1-.45*(a/16)**4;this.c.push(o.r*p,o.g*p,o.b*p)}if(!t.noEdge)for(let a=0;a<120;a++){let l=(a/120*2-1)*ze,c=s.line(l,t)+.015+Ai()*.05,h=Math.sqrt(1-c*c),u=Math.abs(l)<1.2;this.grow(new L(Math.sin(l)*h,c,Math.cos(l)*h),u?.34:.2,{w:.06,mess:.4,flat:.3,tone:.7,lift:d=>1.005+.05*Math.sin(d*ze*.7),F:()=>u?new L(Math.sin(l)*.6,.6,-.8):new L(0,-1,-.5)},4)}for(let a=0;a<16;a++)for(let l=0;l<60;l++){let c=i+a*61+l,h=c+60+1;this.ix.push(c,h,c+1,h,h+1,c+1)}}tuft(t,e,n={}){let i=t.length,r=5,o=this.pos.length/3,a=n.flat??.42,l=1+(Ai()-.5)*(n.vary??.17),c=new L,h=new L,u=new L;for(let d=0;d<i;d++){let f=d/(i-1),p=t[d];c.copy(t[Math.min(i-1,d+1)]).sub(t[Math.max(0,d-1)]).normalize(),h.copy(p).sub(this.C),n.hangN&&p.y<this.C.y-.2&&(h.y=0),h.normalize(),u.crossVectors(c,h).normalize(),h.crossVectors(u,c);let x=n.blunt?f>.94?.55:1:Math.pow(1-f,.62)*1.05,m=e*Math.max(.03,Math.min(1,.45+f*4)*x),g=(n.tone||1)*l*(.74+.34*Bs(0,.35,f)-.08*f);for(let v=0;v<=r;v++){let b=-v/r*ze*2,y=Math.cos(b),M=Math.sin(b);this.pos.push(p.x+(u.x*y+h.x*M*a)*m,p.y+(u.y*y+h.y*M*a)*m,p.z+(u.z*y+h.z*M*a)*m);let S=u.x*y*a+h.x*M,_=u.y*y*a+h.y*M,w=u.z*y*a+h.z*M,C=Math.hypot(S,_,w)||1;this.nor.push(S/C,_/C,w/C),this.td.push(c.x,c.y,c.z),this.uv.push(v/r*1.5+l*7,f*.8),this.c.push(this.col.r*g,this.col.g*g,this.col.b*g)}}for(let d=0;d<i-1;d++)for(let f=0;f<r;f++){let p=o+d*(r+1)+f,x=p+r+1;this.ix.push(p,p+1,x,x,p+1,x+1)}}*groom(t){let e=Math.round((t.n||260)*1.7),n=t.seg||9;for(let i=0;i<e;i++){i%140===139&&(yield);let r=1-(i+.5)/e*1.62,o=(i*2.39996+Ai()*.12)%(ze*2)-ze;if(r<s.line(o,t)+(t.inset??.02))continue;let a=Math.sqrt(1-r*r),l=new L(Math.sin(o)*a,r,Math.cos(o)*a);t.skip&&t.skip(l)||this.grow(l,t.len(l)*(.88+Ai()*.24),t,n)}}grow(t,e,n,i=9){let r=t.clone(),o=[],a=e/i,l=(Ai()-.5)*(n.mess??.18),c=new L,h=null,u=new L,d=1+Ai()*.035;for(let f=0;f<=i;f++){let p=f/i,x=(n.lift?n.lift(p,t):1.05+.05*Math.sin(p*ze))*d;if(h){h=h.clone(),u.lerp(uS,.3).normalize(),h.addScaledVector(u,a);let m=n.curl||0;m&&(h.x+=Math.sin(f*1.3+l*30)*m,h.z+=Math.cos(f*1.3+l*30)*m),n.fall&&n.fall(h,p,t),o.push(h);continue}o.push(this.at(r,x)),c.copy(n.F(r,t)),c.addScaledVector(new L().crossVectors(r,c),l),c.addScaledVector(r,-c.dot(r)),c.lengthSq()<1e-6&&c.set(0,-1,.01),r.addScaledVector(c.normalize(),a/this.R(r)).normalize(),n.hang!==void 0&&r.y<n.hang&&(h=o[o.length-1],u.copy(h).sub(o[Math.max(0,o.length-2)]).normalize())}this.tuft(o,(typeof n.w=="function"?n.w(t):n.w||.16)*(.62+Ai()*.3),{...n,hangN:n.hang!==void 0})}geometry(){let t=new me;return t.setAttribute("position",new Ot(this.pos,3)),t.setAttribute("normal",new Ot(this.nor,3)),t.setAttribute("uv",new Ot(this.uv,2)),t.setAttribute("sdir",new Ot(this.td,3)),t.setAttribute("color",new Ot(this.c,3)),t.setIndex(this.ix),t}},Je=(s,t,e)=>new L(s,t,e);function*K0(s,t,e,n){if(t===7)return!1;let i=a=>e&&a.y>.62,r=a=>e?()=>1.045:a,o=n?{burn:-.12,nape:-.5}:{};if(t===0)yield,s.cap(o),yield,yield*s.groom({...o,n:420,skip:i,w:a=>a.y>.45?.17:.115,len:a=>a.y>.5?1.2-.3*Math.max(0,a.z):.42,lift:r((a,l)=>1.05+(l.y>.45?.02+.15*Math.sin(Math.min(1,.12+a*.95)*ze):.015*(1-a))),F:a=>a.y>.45&&a.z>-.35?Je(.75,-.15,.85):Je(0,-1,a.z>0?-.25:0)});else if(t===1)yield,s.cap(o),yield,yield*s.groom({...o,n:420,skip:i,w:a=>a.y>.4?.17:.11,len:a=>a.y>.4?.95:.32,mess:.5,lift:r((a,l)=>1.05+(l.y>.4?a*(.3+.32*Math.max(0,l.z+.25)):.02*a)),F:a=>a.y>.4?Je(a.x*.25,.5,-.75):Je(0,-1,-.35)});else if(t===2)yield,s.cap({burn:-.1,nape:-.6}),yield,yield*s.groom({burn:-.12,nape:-.6,n:400,skip:i,w:.19,seg:16,hang:-.12,mess:.08,curl:.012,len:a=>3.5+(a.z>.2?-.5:.35),lift:r(a=>1.06+.13*Math.min(1,a*5)),F:a=>Je((a.x>=0?1:-1)*.9,-.9,-.42-.3*Math.max(0,a.z)),fall:(a,l,c)=>{c.z<.35?a.z-=.012:a.z+=.03,a.x*=1.006}});else if(t===3){yield,s.cap({burn:-.05,nape:-.55});let a=Je(0,.86,-.5).normalize();yield,yield*s.groom({burn:-.05,nape:-.55,n:380,skip:i,w:.13,flat:.3,mess:.05,len:h=>Math.acos(Nr(h.dot(a),-1,1))*1.12,lift:()=>1.05,F:h=>a.clone().sub(h)});let l=s.at(a,1.24);e||((h,u)=>{for(let d=0;d<h;d++){let f=d/h*ze*2,p=[];for(let m=0;m<=9;m++){let g=m/9,v=f+g*2.6,b=Math.sin(g*ze);p.push(Je(l.x+Math.cos(v)*u*(.35+.65*b),l.y+(g-.45)*u*1.35,l.z+Math.sin(v)*u*(.35+.65*b)))}let x=s.C;s.C=l,s.tuft(p,.17,{flat:.6}),s.C=x}})(20,.42),[-1,1].forEach(h=>s.grow(Je(h*.86,.34,.48).normalize(),1.15,{w:.055,F:()=>Je(h*.15,-1,.05),hang:.1,mess:.1,lift:()=>1.07}))}else if(t===4){yield,s.cap(o);let a=400;for(let l=0;l<a;l++){l%100===99&&(yield);let c=1-(l+.5)/a*1.55,h=l*2.39996%(ze*2)-ze;if(c<sa.line(h,{...o,burn:n?-.25:0})+.02||e&&c>.6)continue;let u=Math.sqrt(1-c*c),d=Je(Math.sin(h)*u,c,Math.cos(h)*u),f=e?1.08:1.1+.16*Bs(-.3,.6,c)+(n?.08:0)+Ai()*.07,p=s.at(d,f),x=new L().crossVectors(d,Je(.3,1,.2)).normalize(),m=new L().crossVectors(d,x),g=Ai()*6,v=.075+Ai()*.05,b=[];for(let y=0;y<=11;y++){let M=g+y*.78;b.push(p.clone().addScaledVector(x,Math.cos(M)*v).addScaledVector(m,Math.sin(M)*v).addScaledVector(d,-.09+y*.02))}s.tuft(b,.082,{flat:.9,vary:.5})}}else if(t===5){if(yield,s.cap({burn:-.1,nape:-.55}),yield,yield*s.groom({burn:-.12,nape:-.55,front:.6,n:420,skip:a=>i(a)||a.z>.5&&a.y<.66&&Math.abs(a.x)<.5,w:.18,seg:13,hang:-.15,mess:.05,blunt:!0,len:a=>1+Math.acos(Nr(-a.y,-1,1))*.66,lift:r(a=>1.06+.15*Math.min(1,a*3)),F:a=>a.z>0?Je((a.x>=0?1:-1)*1.5,-.7,-.75):Je(a.x*1.2,-1,a.z*.5),fall:(a,l)=>{l>.75&&(a.x*=.985)}}),!e)for(let a=-9;a<=9;a++){let l=a/9*.62;s.grow(Je(l*.72,.9,.42).normalize(),1-Math.abs(l)*.08,{w:.115,blunt:!0,mess:.03,F:c=>Je(l*.55,-.75,.5),lift:c=>1.09+.05*Math.sin(c*ze)})}}else if(t===6){yield,s.cap(o);let a=.38;yield,yield*s.groom({...o,n:440,skip:i,w:l=>l.y>.35?.16:.11,mess:.08,len:l=>l.y>.35?1.3-.75*Math.max(0,Math.abs(l.x)-.25):.42,lift:r((l,c)=>1.05+(c.y>.35&&c.x<a?.16*Math.sin(Math.min(1,l*.9+.1)*ze):.03)),F:(l,c)=>c.y<=.35?Je(0,-1,-.3):c.x>a?Je(1,-.8,-.45):Je(-1,.05-Math.max(0,-l.x)*.9,-.3)})}return e&&(t===0||t===1||t===6)&&(yield*s.groom({...o,n:260,skip:a=>a.y>.5,w:.11,len:()=>.34,F:()=>Je(0,-1,-.2),lift:()=>1.04})),!0}var Ne={x:6.2,y0:-8.6,y1:8,w:1152,h:768};function Q0(s,t){let e=s.bone,n=t.joints,i=s.n,r=t.pos,o=new Float32Array(i),a=new Float32Array(i),l=new Uint8Array(s.bones.length);s.bones.forEach(([f],p)=>{l[p]=/^(arm|fore|twist|hand|f\d)/.test(f)?1:0});let c=n[e.armL],h=n[e.handL],u=[h[0]-c[0],h[1]-c[1],h[2]-c[2]],d=u[0]**2+u[1]**2+u[2]**2;for(let f=0;f<i;f++){o[f]=((Math.abs(r[f*3])-c[0])*u[0]+(r[f*3+1]-c[1])*u[1]+(r[f*3+2]-c[2])*u[2])/d;for(let p=0;p<4;p++)l[s.skinI[f*4+p]]&&(a[f]+=s.skinW[f*4+p]/255)}return{armT:o,armW:a,armL:Math.sqrt(d)}}function dS(s,t,e){let n=new Float32Array(e*3);for(let i=0;i<t.length;i+=4){let r=t[i]*3,o=t[i+1]*3,a=t[i+2]*3,l=t[i+3]*3,c=s[a]-s[r],h=s[a+1]-s[r+1],u=s[a+2]-s[r+2],d=s[l]-s[o],f=s[l+1]-s[o+1],p=s[l+2]-s[o+2],x=h*p-u*f,m=u*d-c*p,g=c*f-h*d;for(let v=0;v<4;v++){let b=t[i+v]*3;v===3&&t[i+3]===t[i+2]||(n[b]+=x,n[b+1]+=m,n[b+2]+=g)}}for(let i=0;i<e*3;i+=3){let r=Math.hypot(n[i],n[i+1],n[i+2])||1;n[i]/=r,n[i+1]/=r,n[i+2]/=r}return n}function ra(s,t,e){let n=e.quads,i=s.n,r=t.pos.slice(),o=t.pos;if(e.smooth){let v=new Map,b=(y,M)=>{let S=v.get(y);S||v.set(y,S=new Set),S.add(M)};for(let y=0;y<n.length;y+=4)for(let M=0;M<4;M++){let S=n[y+M],_=n[y+(M+1)%4];S!==_&&(b(S,_),b(_,S))}for(let y=0;y<e.smooth;y++){let M=r.slice();for(let[S,_]of v)if(!(_.size<4))for(let w=0;w<3;w++){let C=0;for(let A of _)C+=M[A*3+w];r[S*3+w]=M[S*3+w]*.5+C/_.size*.5}}}let a=dS(r,n,i),l=new Set(n),c=new Float32Array(i),h=[0,0,0];for(let v of l){let b=v*3,y=e.off(v,o[b],o[b+1],o[b+2]);c[v]=e.f(v,o[b],o[b+1],o[b+2]),h[0]=r[b]+a[b]*y,h[1]=r[b+1]+a[b+1]*y,h[2]=r[b+2]+a[b+2]*y,e.move&&e.move(h,v,o[b+1]),r[b]=h[0],r[b+1]=h[1],r[b+2]=h[2]}let u=[],d=new Map,f=[],p=v=>{let b=d.get(v);if(b===void 0){d.set(v,b=u.length);let y={};for(let M=0;M<4;M++){let S=s.skinW[v*4+M];S&&(y[s.skinI[v*4+M]]=(y[s.skinI[v*4+M]]||0)+S/255)}u.push({p:[r[v*3],r[v*3+1],r[v*3+2]],w:y,r:[o[v*3],o[v*3+1],o[v*3+2]]})}return b},x=(v,b)=>{let y=v<b?v+"_"+b:b+"_"+v,M=d.get(y);if(M===void 0){let S=u[p(v)],_=u[p(b)],w=c[v]/(c[v]-c[b]),C=(I,N)=>I.map((R,D)=>R+(N[D]-R)*w),A={};for(let I in S.w)A[I]=S.w[I]*(1-w);for(let I in _.w)A[I]=(A[I]||0)+_.w[I]*w;d.set(y,M=u.length),u.push({p:C(S.p,_.p),w:A,r:C(S.r,_.r),e:!0})}return M},m=[],g=(v,b,y)=>{let M=[v,b,y],S=[],_=-1,w=-1;for(let C=0;C<3;C++){let A=M[C],I=M[(C+1)%3];if(c[A]>0&&S.push(p(A)),c[A]>0!=c[I]>0){let N=x(A,I);S.push(N),c[A]>0?_=N:w=N}}if(!(S.length<3)){for(let C=1;C<S.length-1;C++)f.push(S[0],S[C],S[C+1]);_>=0&&w>=0&&_!==w&&m.push([_,w])}};for(let v=0;v<n.length;v+=4)g(n[v],n[v+1],n[v+2]),n[v+3]!==n[v+2]&&g(n[v],n[v+2],n[v+3]);return{V:u,tri:f,edges:m}}var j0=(s,t)=>{let e=s.map(()=>[0,0,0]);for(let n=0;n<t.length;n+=3){let[i,r,o]=[s[t[n]].p,s[t[n+1]].p,s[t[n+2]].p],a=[r[0]-i[0],r[1]-i[1],r[2]-i[2]],l=[o[0]-i[0],o[1]-i[1],o[2]-i[2]],c=[a[1]*l[2]-a[2]*l[1],a[2]*l[0]-a[0]*l[2],a[0]*l[1]-a[1]*l[0]];for(let h=0;h<3;h++)for(let u=0;u<3;u++)e[t[n+h]][u]+=c[u]}return e.forEach(n=>{let i=Math.hypot(...n)||1;n[0]/=i,n[1]/=i,n[2]/=i}),e};function Hc(s,t=.07){let e=j0(s.V,s.tri),n=new Map,i=r=>{let o=n.get(r);if(o===void 0){let a=s.V[r];n.set(r,o=s.V.length),s.V.push({p:a.p.map((l,c)=>l-e[r][c]*t),w:a.w,r:a.r,dark:1})}return o};for(let[r,o]of s.edges){let a=i(r),l=i(o),c=s.V.length;s.V.push({...s.V[r]},{...s.V[o]}),s.tri.push(c,l,c+1,c,a,l)}return s}function md(s){let t=new Map(s.edges.map(([n,i])=>[n,i])),e=[];for(;t.size;){let n=t.keys().next().value,i=[],r=n;for(;t.has(r);){i.push(r);let o=t.get(r);t.delete(r),r=o}i.length>5&&e.push(i)}return e}function gd(s,t=5){for(let e of md(s))for(let n=0;n<t;n++){let i=e.map(r=>s.V[r].p.slice());e.forEach((r,o)=>{let a=i[(o+e.length-1)%e.length],l=i[(o+1)%e.length];for(let c=0;c<3;c++)s.V[r].p[c]=i[o][c]*.5+(a[c]+l[c])*.25})}return s}function oa(s,t,e,n={}){let i=s.V,r=[0,0,0];t.forEach(d=>i[d].p.forEach((f,p)=>{r[p]+=f/t.length}));let o=t.map(d=>{let f=i[d].p;return{a:Math.atan2(f[0]-r[0],f[2]-r[2]),r:Math.hypot(f[0]-r[0],f[2]-r[2]),y:f[1],w:i[d].w}}),a=56,l=n.gap||0,c=i.length,h=e.length,u=Math.PI*2;for(let d=0;d<=a;d++){let f=l+(u-l*2)*d/a,p=0,x=0,m=0,g={};for(let _ of o){let w=Math.abs(_.a-f)%u;w>Math.PI&&(w=u-w);let C=Math.exp(-w*w/.05)+1e-9;p+=C,x+=_.r*C,m+=_.y*C;for(let A in _.w)g[A]=(g[A]||0)+_.w[A]*C}x/=p,m/=p;let v=(1+Math.cos(f))/2,b=Math.min(f,u-f),y=Math.sin(f),M=Math.cos(f),S=n.round?1-Math.exp(-(((b-l)/.13)**2)):1;e.forEach(([_,w,C],A)=>{let I=n.point&&A===h-1?n.point*Math.exp(-((b-l-.25)**2)/.06):0,N=_>0?_*(1-(n.dip||0)*v)*(.45+.55*S):_;i.push({p:[r[0]+y*(x+w),m+N-I,r[2]+M*(x+w)+I*.12],w:g,r:[0,-99,0],col:C||n.col})})}for(let d=0;d<a;d++)for(let f=0;f<h-1;f++){let p=c+d*h+f;s.tri.push(p,p+1,p+h,p+h,p+1,p+h+1)}}function Wc(s,t){let e=j0(s.V,s.tri),n=[],i=[],r=[],o=[],a=[],l=[],c=[],h=new Map,u=(f,p)=>{let x=f*2+p,m=h.get(x);if(m!==void 0)return m;h.set(x,m=n.length/3);let g=s.V[f];n.push(...g.p),i.push(...e[f]);let v=g.r[1]<-50,b=(g.r[0]+Ne.x)/(Ne.x*4)+(p?.5:0),y=(g.r[1]-Ne.y0)/(Ne.y1-Ne.y0);r.push(v?.004:b,v?.996:y);let M=g.col||t||[1,1,1],S=g.dark?.55:1;l.push(M[0]*S,M[1]*S,M[2]*S);let _=Object.entries(g.w).sort((C,A)=>A[1]-C[1]).slice(0,4),w=_.reduce((C,A)=>C+A[1],0)||1;for(let C=0;C<4;C++)o.push(_[C]?+_[C][0]:0),a.push(_[C]?_[C][1]/w:0);return m};for(let f=0;f<s.tri.length;f+=3){let p=[s.tri[f],s.tri[f+1],s.tri[f+2]],x=e[p[0]][2]+e[p[1]][2]+e[p[2]][2]<0?1:0;c.push(...p.map(m=>u(m,x)))}let d=new me;return d.setAttribute("position",new Ot(n,3)),d.setAttribute("normal",new Ot(i,3)),d.setAttribute("uv",new Ot(r,2)),d.setAttribute("color",new Ot(l,3)),d.setAttribute("skinIndex",new Fi(o,4)),d.setAttribute("skinWeight",new Ot(a,4)),d.setIndex(c),d}function Xc(s,t=!0,e="#ffffff"){if(typeof document>"u")return null;let n=document.createElement("canvas");n.width=Ne.w,n.height=Ne.h;let i=n.getContext("2d");i.fillStyle=e,i.fillRect(0,0,Ne.w,Ne.h);let r=Ne.w/(Ne.x*4),o=Ne.h/(Ne.y1-Ne.y0);[0,1].forEach(l=>{i.save(),i.beginPath(),i.rect(l*Ne.w/2+0,0,Ne.w/2,Ne.h),i.clip(),i.translate(Ne.w/4+l*Ne.w/2,Ne.h*Ne.y1/(Ne.y1-Ne.y0)),i.scale(r,-o),i.lineCap=i.lineJoin="round",s(i,!!l),i.restore()}),i.fillStyle=e,i.fillRect(0,0,12,10);let a=new Rn(n);return t&&(a.colorSpace=Ce),a.anisotropy=4,a}var ue=Math.PI,tm=-6.6,Ln=(s,t=0,e=1)=>Math.max(t,Math.min(e,s)),hn=(s,t,e)=>new L(s,t,e),xd=()=>typeof document<"u";function Se(s,t){let e=parseInt(s.slice(1),16),n=i=>Math.max(0,Math.min(255,Math.round(i*t)));return"#"+(n(e>>16&255)<<16|n(e>>8&255)<<8|n(e&255)).toString(16).padStart(6,"0")}var Xn=(s,t,e)=>"#"+new Ht(s).lerp(new Ht(t),e).getHexString(),ks=s=>{let t=new Ht(s);return[t.r,t.g,t.b]};function fS(s,t=1){return s.onBeforeCompile=e=>{e.uniforms.uSilk={value:t},e.vertexShader=`attribute vec3 sdir; varying vec3 vSd;
`+e.vertexShader.replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
vSd = normalMatrix * sdir;`),e.fragmentShader=`varying vec3 vSd; uniform float uSilk;
`+e.fragmentShader.replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
    #if NUM_DIR_LIGHTS > 0
    { vec3 kl = directionalLights[0].direction; vec3 kh = normalize(kl + geometryViewDir); float ns = (diffuseColor.g - vColor.g * 0.8) * 0.5;
      vec3 kt = normalize(normalize(vSd) + normal * (0.1 + ns)); float th = dot(kt, kh); float a = sqrt(max(0.0, 1.0 - th * th)); float f = clamp(dot(normal, kl) * 0.8 + 0.25, 0.0, 1.0);
      vec3 k2 = normalize(normalize(vSd) - normal * (0.16 - ns)); float t2 = dot(k2, kh); float b = sqrt(max(0.0, 1.0 - t2 * t2));
      float up = (normal.y - 0.42) / 0.3; f *= 0.22 + 0.95 * exp(-up * up); // v\u1EC7t b\xF3ng l\xE0 m\u1ED9t v\xF2ng quanh \u0111\u1EC9nh \u0111\u1EA7u; m\xE1i v\xE0 t\xF3c bu\xF4ng th\u1EB3ng \u0111\u1EE9ng th\xEC t\u1ED1i h\u01A1n
      reflectedLight.directSpecular += uSilk * f * (vec3(0.13, 0.12, 0.108) * pow(a, 90.0) + (diffuseColor.rgb * 1.3 + 0.03) * pow(b, 22.0) * 0.55); }
    #endif`)},s}function pS(s){return s.onBeforeCompile=t=>{t.fragmentShader=t.fragmentShader.replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
    #if NUM_DIR_LIGHTS > 0
    { float nl = dot(normal, directionalLights[0].direction); float w = clamp((nl + 0.45) / 1.45, 0.0, 1.0) - clamp(nl, 0.0, 1.0);
      reflectedLight.directDiffuse += diffuseColor.rgb * vec3(1.0, 0.42, 0.3) * w * 0.42;
      float fr = pow(1.0 - clamp(dot(normal, geometryViewDir), 0.0, 1.0), 3.0); reflectedLight.directDiffuse += diffuseColor.rgb * vec3(1.0, 0.72, 0.6) * fr * 0.22; }
    #endif`)},s}var qc=s=>{let t=Math.sin(s*127.1+11.7)*43758.5453;return t-Math.floor(t)},_d=[3,4,7,9,10];function mS(s){return s.figure?s.figure===2?"female":"male":s.outfit===5||[2,3,5].includes(s.hair)||[8,11].includes(s.acc)?"female":"male"}function vd(s,t,e){let n=document.createElement("canvas");n.width=s,n.height=t,e(n.getContext("2d"),s,t);let i=new Rn(n);return i.anisotropy=4,i}var us;function gS(){return us||!xd()?us||null:(us=vd(256,64,(s,t,e)=>{s.fillStyle="#e4e4e4",s.fillRect(0,0,t,e);for(let n=0;n<300;n++){let i=n*97.3%t,r=n*53%100/100;s.fillStyle=r>.5?`rgba(255,255,255,${.1+r*.35})`:`rgba(70,60,60,${.1+r*.5})`,s.fillRect(i,0,.8+r*1.6,e)}}),us.colorSpace=Ce,us.wrapS=us.wrapT=dr,us)}var _S=["#5a3a22","#7a4a24","#8a5528","#4f7a4a","#7c5a2a","#6b4fb0","#2f6fb5","#6a5240"];function xS(s){if(!xd())return null;let t=vd(256,256,e=>{e.fillStyle="#f7f3ef",e.fillRect(0,0,256,256);let n=128,i=e.createRadialGradient(n,n,50,n,n,128);i.addColorStop(0,"rgba(255,255,255,0)"),i.addColorStop(1,"rgba(190,150,140,.55)"),e.fillStyle=i,e.fillRect(0,0,256,256);let r=72,o=e.createRadialGradient(n,n+14,8,n,n,r);o.addColorStop(0,Se(s,1.75)),o.addColorStop(.55,Se(s,1.15)),o.addColorStop(.86,Se(s,.7)),o.addColorStop(1,Se(s,.28)),e.fillStyle=o,e.beginPath(),e.arc(n,n,r,0,7),e.fill();for(let l=0;l<90;l++){let c=l*2.4;e.strokeStyle=l%2?"rgba(255,240,210,.16)":"rgba(20,10,5,.2)",e.lineWidth=1.6,e.beginPath(),e.moveTo(n+Math.cos(c)*32,n+Math.sin(c)*32),e.lineTo(n+Math.cos(c)*(52+l%5*4),n+Math.sin(c)*(52+l%5*4)),e.stroke()}e.fillStyle="#0b0706",e.beginPath(),e.arc(n,n,32,0,7),e.fill();let a=e.createLinearGradient(0,n-r,0,n);a.addColorStop(0,"rgba(20,8,4,.6)"),a.addColorStop(1,"rgba(20,8,4,0)"),e.fillStyle=a,e.beginPath(),e.arc(n,n,r,0,7),e.fill(),e.fillStyle="#fff",e.beginPath(),e.arc(n-24,n-26,15,0,7),e.fill(),e.globalAlpha=.65,e.beginPath(),e.arc(n+24,n+24,7,0,7),e.fill()});return t.colorSpace=Ce,t}function vS(s,t,e,n,i,r){if(!xd())return null;let o=768,a=Math.round(o*(s.y1-s.y0)/(2*s.x)),l=vd(o,a,c=>{c.fillStyle=t,c.fillRect(0,0,o,a);let h=o/(2*s.x);c.translate(o/2,s.y1*h),c.scale(h,-h),c.lineCap="round";let u=(I,N,R,D,F,V)=>{c.save(),c.translate(I,N),c.scale(R,D);let z=c.createRadialGradient(0,0,0,0,0,1),Y=yS(F);z.addColorStop(0,`rgba(${Y},${V})`),z.addColorStop(1,`rgba(${Y},0)`),c.fillStyle=z,c.fillRect(-1,-1,2,2),c.restore()},d=s.eye[0],f=s.eye[1],p=s.mouth,x=Xn(t,"#e0405a",.6),m=Se(t,.62);[-1,1].forEach(I=>{u(I*(d+.17),p+(f-p)*.42,.33,.25,x,i?.12:n?.46:.14),u(I*d,f+.13,.3,.17,n?Xn(t,"#a04a50",.55):m,n?.5:.28),u(I*d,f-.16,.24,.08,m,.25)}),u(0,p+(f-p)*.5,.17,.15,x,n?.35:.22),n||(u(0,p-.3,.55,.34,Xn(t,"#4a4a52",.6),.44),u(0,p+.15,.3,.09,Xn(t,"#4a4a52",.6),.4));let g=s.lid,v=Xn(Se(t,.6),"#7a3a34",.35),b=(I,N,R,D,F,V)=>{c.strokeStyle=V,c.lineCap="butt";let z=Y=>[0,1].map(O=>(1-Y)*(1-Y)*I[O]+2*Y*(1-Y)*N[O]+Y*Y*R[O]);[[3.6,.16],[2.2,.24],[1,.6]].forEach(([Y,O])=>{for(let q=0;q<22;q++){let j=q/22;c.globalAlpha=F*O*Math.sin((j+.02)*ue)**.8,c.lineWidth=D*Y*(.55+.45*Math.sin(j*ue)),c.beginPath(),c.moveTo(...z(j)),c.lineTo(...z(j+1/21)),c.stroke()}}),c.globalAlpha=1,c.lineCap="round"};if([-1,1].forEach(I=>{let N=g.x0+.02,R=g.x1-.02,D=(N+R)/2,F=g.y1,V=n?.055:.04;b([I*N,f+.05],[I*(D-.02),F+V*2.2],[I*R,F-.01],.014,.8,v),b([I*(N+.05),g.y0-.01],[I*D,g.y0-.05],[I*(R-.01),f-.03],.012,.4,v),u(I*.1,p+(f-p)*.34,.06,.05,m,.35)}),i){let I=Se(t,.55),N=(R,D,F)=>b(R[0],R[1],R[2],D,F,I);[.2,.31,.42].forEach((R,D)=>N([[-.4+D*.05,s.brow+R],[0,s.brow+R+.06-D*.01],[.4-D*.05,s.brow+R]],.013,.6)),[-1,1].forEach(R=>{[.05,-.02,-.09].forEach(D=>N([[R*(g.x1+.01),f+D*.7],[R*(g.x1+.09),f+D*1.2],[R*(g.x1+.19),f+D*2.2]],.01,.6)),N([[R*g.x0,g.y0-.06],[R*d,g.y0-.17],[R*g.x1,g.y0-.05]],.013,.55),N([[R*.15,p+(f-p)*.45],[R*.3,p+(f-p)*.27],[R*(s.mw+.08),p-.03]],.017,.75),N([[R*(s.mw+.015),p],[R*(s.mw+.06),p-.1],[R*(s.mw+.02),p-.22]],.013,.5),N([[R*.035,s.brow-.04],[R*.055,s.brow+.04],[R*.035,s.brow+.13]],.011,.45)})}let y=n?Xn(t,"#c8283f",.62):Xn(t,"#a8483f",.42),M=s.mw,S=n?.078:.058,_=n?.105:.082;if(c.fillStyle=y,c.beginPath(),c.moveTo(-M,p),c.quadraticCurveTo(-M*.5,p+S*.8,-.06,p+S*1.15),c.quadraticCurveTo(0,p+S*.75,.06,p+S*1.15),c.quadraticCurveTo(M*.5,p+S*.8,M,p),c.quadraticCurveTo(M*.5,p-_*1.25,0,p-_*1.2),c.quadraticCurveTo(-M*.5,p-_*1.25,-M,p),c.fill(),u(0,p-_*.55,M*.5,_*.45,"#ffffff",n?.3:.1),u(0,p-_*1.75,M*.7,.06,m,.4),c.strokeStyle=Se(y,.5),c.lineWidth=.014,c.beginPath(),c.moveTo(-M*.98,p+.004),c.quadraticCurveTo(0,p-.012,M*.98,p+.004),c.stroke(),r){let I=Xn(e,"#1a120e",.35),R=new Ht(e).getHSL({}).l>.6?Xn(e,"#8d857c",.3):I,D=7,F=()=>(D=D*16807%2147483647,D/2147483647),V=(O,q,j,ct)=>{c.lineCap="round";for(let kt=0;kt<O;kt++){let[$,gt,Et,It]=q(F(),F()),lt=j*(.7+F()*.6);c.strokeStyle=Se(R,.75+F()*.6),c.globalAlpha=.75,c.lineWidth=ct,c.beginPath(),c.moveTo($,gt),c.quadraticCurveTo($+Et*lt*.5,gt+It*lt*.6,$+Et*lt+(F()-.5)*.015,gt+It*lt),c.stroke()}c.globalAlpha=1},z=s.mw,Y=O=>p+.075+.075*(1-Math.min(1,Math.abs(O)/(z+.06)));if([-1,1].forEach(O=>{u(O*.13,p+.1,.17,.055,R,.75),V(170,(q,j)=>{let ct=.012+q*(z+.03);return[O*ct,Y(ct)+.015-j*.05,O*(.5+q*.5),-.55-q*.5]},.075,.011)}),r>=2){let O=r===2?.2:.3;u(0,p-.33,O*1.25,.2,R,.85),u(0,p-.19,.07,.06,R,.7),V(r===2?340:460,(q,j)=>{let ct=(q-.5)*2*O*(.35+j*.75);return[ct,p-.17-j*.3,ct*.6,-1]},.085,.012),[-1,1].forEach(q=>V(130,(j,ct)=>[q*(z+.035+(ct-.5)*.05),p+.05-j*.33,-q*.12,-1],.08,.011))}r===3&&[-1,1].forEach(O=>{let q=j=>[O*(.3+.62*j**.75),p-.36+.2*j+.75*j**2.6];for(let j=0;j<=14;j++){let ct=q(j/14);u(ct[0],ct[1],.17-j*.004,.17,R,.34)}V(900,(j,ct)=>{let kt=q(j);return[kt[0]-O*(ct-.35)*.16,kt[1]+(ct-.5)*.26,O*.05,-1]},.085,.012)})}let w=Xn(e,"#2a1a12",.45),C=s.brow,A=n?.05:.094;[-1,1].forEach(I=>{let N=R=>[I*(d-.23+R*.5),C+Math.sin(Math.min(1,R*1.2)*ue*.6)*(n?.07:.045)-(R>.7?(R-.7)*.2:0)];c.strokeStyle=w,c.globalAlpha=.6,c.lineCap="butt";for(let R=0;R<=24;R++){let D=R/24,F=N(D),V=N(Math.min(1,D+.05));c.globalAlpha=.6*Math.min(1,.12+D*6),c.lineWidth=A*(D<.15?.55+D*3.3:1.05-(D-.15)*.95),c.beginPath(),c.moveTo(...F),c.lineTo(...V),c.stroke()}c.lineWidth=.013;for(let R=0;R<46;R++){let D=R/46,F=N(D),V=A*(1.1-D*.75)*.55*Math.min(1,.45+D*3.5);c.globalAlpha=.8*Math.min(1,.2+D*5),c.beginPath(),c.moveTo(F[0],F[1]-V),c.lineTo(F[0]+I*(.03+D*.05),F[1]+V*(1-D*.7)),c.stroke()}c.globalAlpha=1,c.lineCap="round"})});return l.colorSpace=Ce,l}var yS=s=>{let t=parseInt(s.slice(1),16);return`${t>>16},${t>>8&255},${t&255}`};function nm(s,t,e=0){let n=s.prep||(s.prep=new Map),i=t+e;if(n.has(i))return n.get(i);let r=e?nm(s,t):null,o=e?s.figs[t].face(e):s.figs[t],a=o.pos,l=s.bone,c=o.joints,h=r?r.info:Q0(s,o),u=O=>hn(...c[l[O]]),d=s.quads.body,f=[],p=[],x=O=>{let q=0;for(let j=0;j<4;j++)(s.skinI[O*4+j]===l.head||s.skinI[O*4+j]===l.neck)&&(q+=s.skinW[O*4+j]);return q/255};for(let O=0;O<d.length;O+=4)([0,1,2,3].some(q=>x(d[O+q])>.5||x(d[O+q])>.02&&Math.abs(a[d[O+q]*3])<.8)?f:p).push(d[O],d[O+1],d[O+2],d[O+3]);let m=o.eyes[0],g=new Map;o.morphs.open.i.forEach((O,q)=>g.set(O,o.morphs.open.d[q*3+1]));let v=[...new Set(f)].filter(O=>Math.abs(a[O*3])<.04&&a[O*3+1]<m[1]-.35&&a[O*3+1]>c[l.head][1]-.7),b=v.filter(O=>a[O*3+1]<m[1]-.55).reduce((O,q)=>Math.max(O,a[q*3+2]),-9),y=v.filter(O=>a[O*3+2]>b-.2&&a[O*3+1]<m[1]-.5).sort((O,q)=>a[O*3+1]-a[q*3+1]),M=m[1]-.72,S=0,_=null;for(let O=1;O<y.length;O++){let q=(g.get(y[O])||0)-(g.get(y[O-1])||0);q>S&&(S=q,M=(a[y[O]*3+1]+a[y[O-1]*3+1])/2,_=[y[O],y[O-1]])}r&&r.mv&&(_=r.mv,M=(a[_[0]*3+1]+a[_[1]*3+1])/2);let w=f.reduce((O,q)=>Math.max(O,a[q*3+1]),-99),C=M-.38,A=hn(0,m[1]+.14,0),I=-9,N=9;for(let O of f)a[O*3+1]>m[1]+.25&&(I=Math.max(I,a[O*3+2]),N=Math.min(N,a[O*3+2]));A.z=(I+N)/2;let R={x0:9,x1:0,y0:9,y1:-9};{let O=s.quads.lash;for(let q of O){let j=Math.abs(a[q*3]),ct=a[q*3+1];R.x0=Math.min(R.x0,j),R.x1=Math.max(R.x1,j),R.y0=Math.min(R.y0,ct),R.y1=Math.max(R.y1,ct)}}let D={lid:R,x:1.15,y0:C-.35,y1:m[1]+.75,eye:m,mouth:M,mw:.27,brow:m[1]+(t==="female"?.33:.3)},F=[];for(let O=0;O<f.length;O+=4)[0,1,2,3].every(q=>a[f[O+q]*3+1]>C)&&F.push(f[O],f[O+1],f[O+2],f[O],f[O+2],f[O+3]);let V=J0(a,F,A),z={x:V(hn(1,.25,0).normalize()),f:V(hn(0,.45,1).normalize()),b:V(hn(0,.2,-1).normalize()),y:w-A.y},Y={b0:r,mv:_,fig:o,info:h,headQ:f,bodyQ:p,L:D,C:A,skull:V,r:z,J0:u,top:w,chin:C};return n.set(i,Y),Y}var aa=["play","put","roll","pass","fidget","talk","lookL","lookR"],Wn=(s,t,e)=>{let n=Ln((e-s)/(t-s));return n*n*(3-2*n)},Ur=(s,t,e)=>Array.isArray(s)?s.map((n,i)=>n+(t[i]-n)*e):s+(t-s)*e,em=(s,t,e)=>({T:Ur(s.T,t.T,e),P:Ur(s.P,t.P,e),F:Ur(s.F,t.F,e),N:Ur(s.N,t.N,e),c:Ur(s.c,t.c,e),sh:Ur(s.sh||0,t.sh||0,e)}),Yc=class{constructor(t,e,n,i){if(this.c=t,this.H=n,this.own=[],this.low=[],this.root=new ke,this.building=this._build(e),!i)for(;this.step(););}step(){return this.building&&this.building.next().done&&(this.building=null),!!this.building}*_build(t){let{c:e,H:n}=this,i=this.g=mS(e),r=this.female=i==="female",o=this.M=nm(n,i,e.face||0);yield;let a=n.bone,l=o.fig.joints,c=t.SKIN[e.skin],h=t.HAIR_COLORS[e.hairColor];this.skin=c;let u=this.K=-tm/(o.C.y+8.17),d=this.body=new ke;this.root.add(d);let f=this.rig=new ke;f.scale.setScalar(u),f.position.set(0,-o.C.y*u,0),d.add(f),this.bones=n.bones.map(([b,y],M)=>{let S=new yr;S.name=b;let _=y<0?[0,0,0]:l[y];return S.position.set(l[M][0]-_[0],l[M][1]-_[1],l[M][2]-_[2]),S}),n.bones.forEach(([,b],y)=>(b<0?f:this.bones[b]).add(this.bones[y])),this.B=Object.fromEntries(n.bones.map(([b],y)=>[b,this.bones[y]])),this.rest=this.bones.map(b=>b.position.clone()),this.root.updateMatrixWorld(!0),this.skel=new vo(this.bones,l.map(b=>new qt().makeTranslation(-b[0],-b[1],-b[2])));let p=yield*this._dress(t.OUTFIT_COLORS[e.outfitColor]);yield,yield*this._headMesh(h,p),yield,this._limbs(p),this._eyes(_S[e.hairColor]);let x=this.hg=new ke,m=l[a.head];x.position.set(-m[0],-m[1],-m[2]),this.B.head.add(x),yield;let g=new sa(o.C,o.skull,h);if((yield*K0(g,e.hair,_d.includes(e.acc),r))&&(yield,this.hairMat=this._own(new De({map:gS(),vertexColors:!0,roughness:.58,side:je})),fS(this.hairMat),x.add(this._mesh(g.geometry(),this.hairMat))),yield,this._accessory(e.acc),e.prop){let b=new hs;$0(b,e.prop,[0,0,0]);let y=this._mesh(b.mesh(oi.prop).geometry,oi.prop);this.prop=new ke,y.scale.setScalar(1.5),this.prop.add(y),this.propSide=e.pose===2||e.pose===4?"L":"R",this.B["hand"+this.propSide].add(this.prop)}this.shadowMat=this._own(new vr({color:0,transparent:!0,opacity:.3,depthWrite:!1}));let v=this.shadow=new re(new bo(1.25,28),this.shadowMat);v.rotation.x=-ue/2,v.position.y=tm-.02,this.root.add(v),this.free=e.prop&&this.propSide==="R"?"L":"R",this.habit=(e.skin+e.hair*3+e.hairColor+e.outfit*5+(e.face||0))%4,this.fx=new ke,this.fx.scale.setScalar(.62),this.fx.position.y=.05,this.root.add(this.fx),this.chibi=1,this._hands()}_own(t){return this.own.push(t),t}_mesh(t,e){let n=new re(t,e);return n.castShadow=n.receiveShadow=!0,n}_skinned(t,e){let n=new xo(t,e);return n.bind(this.skel,new qt),n.frustumCulled=!1,n.castShadow=n.receiveShadow=!0,this.rig.add(n),n}_sub(t){let e=this.H,n=this.M.fig.pos,i=new Map,r=[],o=[],a=new me;for(let[d,f]of t){let p=o.length;for(let x=0;x<d.length;x+=4){let m=[0,1,2,3].map(g=>{let v=i.get(d[x+g]);return v===void 0&&(i.set(d[x+g],v=r.length),r.push(d[x+g])),v});o.push(m[0],m[1],m[2]),m[3]!==m[2]&&o.push(m[0],m[2],m[3])}a.addGroup(p,o.length-p,f)}let l=r.length,c=new Float32Array(l*3),h=new Uint16Array(l*4),u=new Float32Array(l*4);return r.forEach((d,f)=>{for(let p=0;p<3;p++)c[f*3+p]=n[d*3+p];for(let p=0;p<4;p++)h[f*4+p]=e.skinI[d*4+p],u[f*4+p]=e.skinW[d*4+p]/255}),a.setAttribute("position",new Be(c,3)),a.setAttribute("skinIndex",new Fi(h,4)),a.setAttribute("skinWeight",new Ot(u,4)),a.setIndex(o),a.computeVertexNormals(),{g:a,map:i,src:r}}*_headMesh(t,e){let{M:n,H:i}=this,r=n.fig.pos,o=n.L,a=this.skin,l=n.headQ,c=[],h=[],u=[],d=bS(n,i),f=SS(n.b0||n);for(let _=0;_<l.length;_+=4){let w=!0,C=0;if(![0,1,2,3].every(A=>{let I=l[_+A];return e(I,r[I*3],r[I*3+1],r[I*3+2])>.2})){for(let A=0;A<4;A++){let I=l[_+A],N=r[I*3],R=r[I*3+1],D=r[I*3+2];(Math.abs(N)>o.x-.03||R<o.y0+.02||R>o.y1-.02||d[I*3+2]<-.25)&&(w=!1),f.has(I)&&C++}(C===4?u:w?c:h).push(l[_],l[_+1],l[_+2],l[_+3])}}let p=[];for(let _=0;_<i.quads.lash.length;_+=4)r[i.quads.lash[_]*3+1]+r[i.quads.lash[_+2]*3+1]>2*o.eye[1]+.02&&p.push(...i.quads.lash.slice(_,_+4));let{g:x,map:m,src:g}=this._sub([[h,0],[c,1],[u,2],[p,3],[i.quads.teeth,4],[i.quads.tongue,5]]),v=new Float32Array(g.length*2),b=i.parts.lash[0];g.forEach((_,w)=>{let C=_-b;C>=0&&C<i.parts.lash[1]?(v[w*2]=i.lashUV[C*2],v[w*2+1]=i.lashUV[C*2+1]):(v[w*2]=r[_*3]/(2*o.x)+.5,v[w*2+1]=(r[_*3+1]-o.y0)/(o.y1-o.y0))}),x.setAttribute("uv",new Be(v,2));let y=_=>pS(this._own(new De({roughness:.52,..._})));this.skinMat=y({color:a});let M=y({map:vS(o,a,t,this.female,this.c.face===7,this.female?0:this.c.beard||0)});this.faceMap=M.map;let S=_=>this._own(new De(_));this.headMesh=this._skinned(x,[y({color:a}),M,S({color:"#7a2230",roughness:.5}),S({color:this.female?"#1c110c":"#33241c",roughness:.8,side:je}),S({color:"#fffaf2",roughness:.25}),S({color:"#d85a62",roughness:.4})]),this.base=x.attributes.position.array.slice(),this.morph={};for(let _ in n.fig.morphs){let w=n.fig.morphs[_],C=[],A=[];w.i.forEach((I,N)=>{let R=m.get(I);R!==void 0&&(C.push(R),A.push(w.d[N*3],w.d[N*3+1],w.d[N*3+2]))}),this.morph[_]={i:C,d:A}}{let[_,w]=i.parts.teeth,C=new Map,A=F=>{for(;C.has(F)&&C.get(F)!==F;)F=C.get(F);return F},I=i.quads.teeth;for(let F=0;F<I.length;F+=4)for(let V=1;V<4;V++){let z=A(I[F]),Y=A(I[F+V]);z!==Y&&C.set(z,Y)}let N=new Map;g.forEach((F,V)=>{if(F<_||F>=_+w)return;let z=A(F);N.has(z)||N.set(z,[]),N.get(z).push(V)});let R=[...N.values()].map(F=>[F,F.reduce((V,z)=>V+this.base[z*3+1],0)/F.length]),D=R.reduce((F,V)=>F+V[1],0)/R.length;this.upIx=R.filter(F=>F[1]>=D).flatMap(F=>F[0]),this.lowIx=R.filter(F=>F[1]<D).flatMap(F=>F[0])}this.tongueIx=g.map((_,w)=>[_,w]).filter(([_])=>_>=i.parts.tongue[0]&&_<i.parts.tongue[0]+i.parts.tongue[1]).map(_=>_[1]),yield,yield*this._targets(x,g)}_limbs(t){let{M:e,H:n}=this,i=e.fig.pos,r=[],o=a=>t(a,i[a*3],i[a*3+1],i[a*3+2])>.16;for(let a=0;a<e.bodyQ.length;a+=4)[0,1,2,3].every(l=>o(e.bodyQ[a+l]))||r.push(e.bodyQ[a],e.bodyQ[a+1],e.bodyQ[a+2],e.bodyQ[a+3]);r.length&&this._skinned(this._sub([[r,0]]).g,this.skinMat)}_eyes(t){let{M:e,H:n}=this,i=e.fig.joints[n.bone.head],r=xS(t);this.irisMap=r;let o=this._own(new De({map:r,color:r?16777215:t,roughness:.1})),[a,l]=n.parts.eyeL,c=0;for(let h=a;h<a+l;h++)c=Math.max(c,Math.abs(e.fig.pos[h*3]-e.fig.eyes[0][0]));this.eyes=e.fig.eyes.map(h=>{let u=new ts(c*1,28,20),d=u.attributes.position,f=u.attributes.uv;for(let x=0;x<d.count;x++){let m=d.getZ(x)>0;f.setXY(x,m?d.getX(x)/c*.5+.5:.02,m?d.getY(x)/c*.5+.5:.02)}let p=this._mesh(u,o);return p.castShadow=!1,p.position.set(h[0]-i[0],h[1]-i[1],h[2]-i[2]),this.B.head.add(p),p})}*_dress(t){let{M:e,H:n,c:i,female:r}=this,o=i.outfit,a=e.fig.joints,l=n.bone,{armT:c,armW:h,armL:u}=e.info,d=n.quads.tights,f=o===6,p=o===5,x=o===7,m=o===4||x,g=o===2,v=o===1,b=a[l.neck],y=a[l.armL],M=a[l.thighL][1],S=a[l.footL][1],_=a[l.shinL][1],w=a[l.spine][1],C=f?"#f6f4ee":t,A="#e8c05a",I=o===0||o===3?.36:p?.1:.985,N=M-(v?.15:g||f?.7:m?.55:.25),R=m?r?.1:0:g||f?.1:v?0:p?-.26:-.02,D=y[1]-(r?.95:.9),F=(et,ut,Tt,X)=>{let rt=h[et],ot=rt>.5&&c[et]>.1?(I-c[et])*u:3,ht=rt>.5?3:p?Tt-M+.4:Tt-N;return Math.min(ot,ht,Math.max(b[1]+R+(X-b[2])*(m?-.12:-.42)-Tt,Math.min((Math.abs(ut)-.85)*1.5,b[1]+.45-Tt)))},V=v?.24:g||f?.17:m?.08:p?.07:.1,z=et=>h[et]>.5?Ln(c[et]):0,Y=ra(n,e.fig,{quads:d,smooth:p?6:m?5:9,f:F,off:(et,ut,Tt)=>V+(h[et]>.5?o===0||o===3?.13*Ln(c[et]*3):g?.05:x?.16*z(et):.05:m||p?0:.11*Ln((D-Tt)/2))+(v&&(h[et]>.5&&c[et]>.9||h[et]<.5&&Tt<N+.28)?-.13:0)});yield,gd(Y,6),Hc(Y,.08);let O=md(Y).filter(et=>et.every(ut=>Y.V[ut].p[1]>D&&Math.abs(Y.V[ut].p[0])<1.2))[0],q=ks(Se(C,g?1.6:1));if(O&&m){let et=ks(Se(C,x?.72:.9)),ut=ks(A),Tt=r?0:.1,X=r?0:.045;oa(Y,O,[[-.12,.05+X,et],[.12,.05+X,et],[.34+Tt,.05+X,et],[.345+Tt,.062+X,ut],[.385+Tt,.06+X,ut],[.4+Tt,.02+X,ut],[.36+Tt,X-.01,et],[.1,X-.01,et]],{gap:.07,dip:r?.42:.3,round:1})}O&&g&&oa(Y,O,[[-.1,0],[.13,0],[.17,.06],[-.1,.2]],{gap:.05,point:.2,col:[.95,.95,.96]}),O&&f&&oa(Y,O,[[-.1,.03],[.27,.03],[.3,0],[.27,-.03],[0,-.03]],{gap:.14,dip:.2,round:1,col:ks(t)}),O&&(o===0||o===3)&&oa(Y,O,[[-.09,.035],[.05,.035],[.09,-.02],[.02,-.07]],{col:ks(Se(o===3?"#f7f0df":C,.85))});let j={neck:b,sh:y,hipY:M,hemY:N,waist:w,bust:D,female:r,armL:a[l.handL],elbow:a[l.foreL],col:C,fabric:t,gold:A,o},ct=(et,ut,Tt,X={})=>this._skinned(Wc(et),this._own(new De({map:ut,bumpMap:Tt,bumpScale:1.6,color:ut?16777215:C,vertexColors:!0,roughness:.82,side:je,...X})));yield;let kt=Xc((et,ut)=>sm(et,ut,j),!0,"#ffffff");yield;let $=Xc((et,ut)=>ES(et,ut,j),!1,"#808080");yield,this.top=ct(Y,kt,$,m||p?{roughness:.42}:{}),yield;let gt=["#35507c","#33363f","#23283a","#3f4c66","#f3efe6",null,"#2b3038","#f3efe6"][o],Et=g?Se(t,.42):gt,It=()=>-1;if(!p){let et=m?.5:0;It=(ht,ft,Lt)=>h[ht]>.3?-1:Math.min(N+.7-Lt,Lt-(S-(m?.25:.05)));let ut=Hc(ra(n,e.fig,{quads:d,smooth:5,f:It,off:(ht,ft,Lt)=>.04+.1*Ln((M-.6-Lt)/1.5)+et*Ln((M-1.5-Lt)/4)}),.06);this.low.push(this._skinned(Wc(ut,ks(Et)),this._own(new De({vertexColors:!0,roughness:.85,side:je})))),yield;let Tt=g||f?"#1c1816":m?"#7c2d2a":"#f2efe9",X=(ht,ft,Lt)=>S+.12-Lt,rt=ra(n,e.fig,{quads:d,smooth:4,f:X,off:()=>.12,move:ht=>{ht[1]<-8.02&&(ht[1]=-8.17)}});rt.V.forEach(ht=>{ht.col=ks(ht.p[1]<-7.98?g||f?"#0d0b0a":"#ffffff":Tt)}),this.low.push(this._skinned(Wc(rt),this._own(new De({vertexColors:!0,roughness:.5,side:je}))));let ot=It;It=(ht,ft,Lt)=>Math.max(ot(ht,ft,Lt),X(ht,ft,Lt))}if(yield,p||m){let et=n.parts.skirt[0],ut=-9;for(let X=et;X<et+n.parts.skirt[1];X++)ut=Math.max(ut,e.fig.pos[X*3+1]);let Tt=ra(n,e.fig,{quads:n.quads.skirt,smooth:2,f:(X,rt,ot,ht)=>p?1:Math.min(ot-(_-1.3),.86-Math.abs(Math.sin(Math.atan2(rt,ht-.2)))),off:()=>p?.1:.2,move:(X,rt,ot)=>{let ht=Ln((ut-ot)/(ut+7)),ft=Math.atan2(X[0],X[2]);if(p){let Lt=1-.13*Math.exp(-ht*22)+ht*.62+Math.cos(ft*11)*.075*Math.sqrt(ht);X[0]*=Lt,X[2]*=Lt,X[1]-=ht*.75}else{let Lt=1-.12*Math.exp(-ht*22);X[0]*=Lt,X[2]*=Lt,X[2]+=Math.sin(X[0]*3.2)*.05*ht+Math.sign(X[2])*ht*.12}}});p&&Tt.V.forEach(X=>{let rt=Ln((ut-X.r[1])/(ut+7));X.w={[l.hips]:1}}),gd(Tt,3),Hc(Tt,.05),ct(Tt,Xc((X,rt)=>AS(X,rt,j),!0,"#ffffff"),null,{roughness:.42})}let lt=new hs,Ut=a[l.chest],de=(et,ut)=>wS(Y,et,ut);if(v){let et=Se(C,.86);lt.add(mn(.68,.28,ue*2,34),et,[0,b[1]+.02,b[2]-.12],[ue/2+.36,0,0],[1.05,1,1.15]),lt.add(Ae(.62,22,16),et,[0,b[1]-.32,b[2]-.72],[.2,0,0],[1.05,.9,.55]),[-.2,.2].forEach(ut=>{let Tt=b[1]-.85;lt.add(Te(.025,.025,.75,7),"#f4ecd8",[ut,Tt,de(ut,Tt)+.05],[.12,0,0]).add(Te(.035,.035,.12,8),"#c9a23a",[ut,Tt-.42,de(ut,Tt-.42)+.05])})}if(g&&[.55,1.05].forEach(et=>{let ut=D-et-.35;lt.add(Te(.065,.065,.04,14),"#17130f",[.05,ut,de(.05,ut)+.02],[ue/2,0,0])}),f&&[-.38,.38].forEach(et=>[.1,.65,1.2,1.75].forEach(ut=>{let Tt=D+.35-ut;lt.add(Ae(.065,10,8),"#8f8a7c",[et,Tt,de(et,Tt)+.01])})),m)for(let et=0;et<4;et++){let ut=.12+et*.26,Tt=b[1]+.02-et*.2-et*et*.035;lt.add(Ae(.05,10,8),A,[-ut,Tt,de(-ut,Tt)+.03])}if(p)for(let et=-8;et<=8;et++){let ut=et*.17;lt.add(Ae(.052,10,8),"#fdf6ec",[Math.sin(ut)*.62,b[1]-.12-Math.cos(ut)*.3,b[2]+.02+Math.cos(ut)*.78])}if(lt.list.length){let et=this._mesh(lt.mesh(oi.prop).geometry,oi.prop);et.position.set(-Ut[0],-Ut[1],-Ut[2]),this.B.chest.add(et)}return p?(et,ut,Tt,X)=>Math.max(F(et,ut,Tt,X),h[et]<.3?M-Tt:-1):(et,ut,Tt,X)=>Math.max(F(et,ut,Tt,X),It(et,ut,Tt,X))}_accessory(t){if(!t)return;let{M:e}=this,{C:n,r:i,L:r,skull:o}=e,a=new hs,l=this.c.hair===7?1:1.09;if(t===1||t===2){let[f,p,x]=r.eye,m=x+.3,g=t===2,v=g?"#15161a":"#3a2519";[-1,1].forEach(b=>{a.add(mn(.3,.028,ue*2,36),v,[b*(f+.03),p-.03,m],[0,b*.16,0],[1.08,g?.86:.95,1]),g&&a.add(Ae(.3,22,14),"#1b1d25",[b*(f+.03),p-.03,m],[0,b*.16,0],[1.05,.83,.12]),a.add(Te(.02,.02,1.15,6),v,[b*(f+.42),p+.02,m-.62],[ue/2,0,b*.12])}),a.add(Te(.022,.022,.15,8),v,[0,p+.02,m+.03],[0,0,ue/2]),this.hg.add(this._mesh(a.mesh(oi.prop).geometry,oi.prop));return}Z0(a,t);let c=this._mesh(a.mesh(oi.prop).geometry,oi.prop),h=new ke;if(h.add(c),this.hg.add(h),t===8||t===11){let f=hn(.66,.6,.6).normalize(),p=n.clone().addScaledVector(f,o(f)*1.14),x=t===8?hn(.5,1.04,.46):hn(.8,.52,.64);c.position.copy(x).negate(),h.position.copy(p),h.rotation.set(-.2,.75,0),h.scale.setScalar(t===8?.75:.95);return}let u=_d.includes(t),d=(i.f+i.b)/2;h.position.copy(n),h.position.y+=u?i.y*.1:0,h.scale.set(i.x*l,i.y*l/.98,d*l/.95),t===9&&(h.position.y-=.42),t===10&&(h.position.y-=.12),t===6&&(h.position.y-=.22),t===7&&(h.scale.set(d*1.02,i.y*.86,d*1.02),h.position.y+=.1),t===5&&(h.position.y-=.12),(t===6||t===12)&&(h.position.y+=this.c.hair===7?0:.05,h.rotation.x=-.08),(t===12||t===6)&&h.scale.set(i.x*l*1,i.x*l*1.22,i.x*l),h.rotation.x+=u?-.06:0}_hands(){let{M:t,H:e}=this,n=t.fig.joints,i=e.bone;this.hand={};let r=hn(...n[i.chest]);for(let o of["L","R"]){let a=o==="L"?1:-1,l=m=>hn(...n[i[m+o]]),c=l("f31").sub(l("hand")).normalize(),h=l("f21").sub(l("f51")),u=new L().crossVectors(c,h).normalize();u.x*-a+u.y*-.5<0&&u.negate();let d=new qt().makeBasis(c,u,new L().crossVectors(c,u)),f=new _e().setFromRotationMatrix(d).invert(),p=l("arm").sub(l("clav")),x={s:a,S:o,S0:l("arm"),up:l("fore").sub(l("arm")),fo:l("hand").sub(l("fore")),restInv:f,chest:r,clav:l("clav"),cs:p,fd:c,n:u,len:l("f31").sub(l("hand")).length(),axis:{}};for(let m=1;m<=5;m++){let g=l(`f${m}2`).sub(l(`f${m}1`)).normalize();x.axis[m]=m===1?new L().crossVectors(g,h.clone().negate().add(u).normalize()).normalize():new L().crossVectors(g,u).normalize()}this.hand[o]=x}}_arm(t,e){let n=this.hand[t],i=n.s,r=this.B,o=n.up.length(),a=n.fo.length(),l=o+a,c=D=>hn(D[0]*i,D[1],D[2]),h=Ln((e.T[1]+.1)*.55)+(e.sh||0),u=new _e().setFromAxisAngle(hn(0,0,1),i*h);r["clav"+t].quaternion.copy(u);let d=n.clav.clone().add(n.cs.clone().applyQuaternion(u)),f=n.S0.clone().add(c(e.T).multiplyScalar(l)).sub(d),p=Math.min(f.length(),l*.995);f.normalize();let x=c(e.P);x.addScaledVector(f,-x.dot(f)).normalize();let m=(o*o-a*a+p*p)/(2*p),g=Math.sqrt(Math.max(0,o*o-m*m)),v=f.clone().multiplyScalar(m).addScaledVector(x,g),b=f.clone().multiplyScalar(p).sub(v),y=new _e().setFromUnitVectors(n.up.clone().normalize(),v.clone().normalize()),M=new _e().setFromUnitVectors(n.fo.clone().normalize().applyQuaternion(y),b.clone().normalize()).multiply(y),S=c(e.F).normalize(),_=c(e.N);_.addScaledVector(S,-_.dot(S)).normalize();let w=new _e().setFromRotationMatrix(new qt().makeBasis(S,_,new L().crossVectors(S,_))).multiply(n.restInv),C=M.clone().invert().multiply(w),A=n.fo.clone().normalize(),I=hn(C.x,C.y,C.z).dot(A),N=new _e(A.x*I,A.y*I,A.z*I,C.w).normalize();N.w<0&&N.set(-N.x,-N.y,-N.z,-N.w);let R=new _e().slerp(N,.6);r["arm"+t].quaternion.copy(u.clone().invert().multiply(y)),r["fore"+t].quaternion.copy(y.clone().invert().multiply(M)),r["twist"+t].quaternion.copy(R),r["hand"+t].quaternion.copy(M.clone().multiply(R).invert().multiply(w));for(let D=1;D<=5;D++){let F=(Array.isArray(e.c)?e.c[D-1]:e.c??.25)*(D===1&&!Array.isArray(e.c)?.5:1);[.95,1.25,.8].forEach((V,z)=>r[`f${D}${z+1}${t}`].quaternion.setFromAxisAngle(n.axis[D],F*V*(D===1?.6:1.15)))}this.prop&&this.propSide===t&&(this.prop.position.copy(n.fd).multiplyScalar(n.len*.95).addScaledVector(n.n,.24),this.prop.quaternion.copy(w).invert().multiply(new _e().setFromAxisAngle(hn(1,0,0),.12)))}_stand(t,e){let n=this.c,i=Math.sin(e*ue*2),r=Math.sin(e*ue*4+(t==="L"?0:1));return this.prop&&this.propSide===t?{T:[.1,-.33+i*.012,.5],P:[.55,-1,-.35],F:[-.35,.12,1],N:[-1,0,-.35],c:[.7,.95,.98,1,1]}:n.pose===1?{T:[.1,-.66,.05],P:[1,.1,-.45],F:[-.75,-.42,.55],N:[-.55,-.2,-.8],c:.35}:n.pose===3?t==="R"?{T:[-.42,-.42,.5],P:[.8,-.75,0],F:[-1,.16,0],N:[0,-.1,-1],c:.3}:{T:[-.4,-.5,.44],P:[.8,-.75,0],F:[-1,.05,.1],N:[0,0,-1],c:.3}:n.pose===2&&t==="R"?{T:[.13+Math.sin(e*ue*8)*.06,.16,.42],P:[.6,-1,-.25],F:[.12+Math.sin(e*ue*8)*.42,1,.05],N:[0,-.05,1],c:.1}:n.pose===4&&t==="R"?{T:[-.02,-.26+i*.02,.6],P:[.6,-1,-.1],F:[-.75,0,.75],N:[-.7,0,-.7],c:[-.45,1.05,1.1,1.1,1.1]}:{T:[.13+r*.008,-.93,.13+r*.02],P:[.35,0,-1],F:[-.08,-1,.16],N:[-1,0,-.1],c:.28}}_face(){let t=this.c,e={},n=0;t.eyes===1?Object.assign(e,{blinkL:.8,blinkR:.8,smile:.35}):t.eyes===3?e.wide=.5:t.eyes===4&&Object.assign(e,{blinkL:.38,blinkR:.38}),t.eyes===2&&(this.wink=!0);let i=r=>{for(let o in r)e[o]=(e[o]||0)+r[o]};return t.mouth===0?i({smile:.5,press:.18}):t.mouth===1?i({smile:.95,open:.22,part:.2}):t.mouth===2?i({open:.42,pucker:.25,browUp:.7}):t.mouth===3?(i({smile:.6,open:.3}),n=1):i({press:.25,browDown:.12}),{m:e,tongue:n}}*_targets(t,e){let{base:n,H:i}=this,r=n.length,o=t.attributes.position,[a,l]=i.parts.lash,c=new Set([...this.upIx,...this.lowIx]);if(this.lowIx.length){let m=this.lowIx[0]*3,g=[n[m],n[m+1],n[m+2]-.5];for(let v of this.lowIx)for(let b=0;b<3;b++)n[v*3+b]=g[b]}let h={};for(let m in this.morph){let g=this.morph[m],v=h[m]=new Float32Array(r);g.i.forEach((b,y)=>{if(!c.has(b))for(let M=0;M<3;M++)v[b*3+M]=g.d[y*3+M]})}for(let m of["blinkL","blinkR"])MS(n,h[m],e,a,l);let u=(m,g)=>{let v=new Float32Array(r);for(let b of m){let[y,M]=g(b);v[b*3+1]=y,v[b*3+2]=M}return v};h._shut=u(this.upIx,()=>[0,-.16]),h._open=u(this.upIx,()=>[-.03,-.02]),h._drop=u(this.tongueIx,()=>[-.5,-.25]),h._tongue=u(this.tongueIx,m=>{let g=Ln((n[m*3+2]-this.M.L.eye[2]+.55)/.5);return[-.16*g*g,.42*g]}),o.array.set(n),t.computeVertexNormals();let d=t.attributes.normal.array.slice(),f=[],p=[];this.face={};let x=0;for(let m in h){let g=h[m],v=new Float32Array(r);if(m[0]!=="_"){for(let y=0;y<r;y++)o.array[y]=n[y]+g[y];t.computeVertexNormals();let b=t.attributes.normal.array;for(let y=0;y<r;y++)v[y]=b[y]-d[y];++x%4===0&&(yield)}this.face[m]=f.length,f.push(new Be(g,3)),p.push(new Be(v,3))}o.array.set(n),t.attributes.normal.array.set(d),t.morphAttributes.position=f,t.morphAttributes.normal=p,t.morphTargetsRelative=!0,this.headMesh.updateMorphTargets(),this.morph=null}_applyFace(t,e){let n=this.headMesh.morphTargetInfluences,i=this.face;n.fill(0);for(let o in t)i[o]!==void 0&&Math.abs(t[o])>=.002&&(n[i[o]]=t[o]);let r=!t.open&&!t.part&&!e;n[i._shut]=r?1:0,n[i._open]=r?0:1,n[i._drop]=e?0:t.open||0,n[i._tongue]=e||0}_snap(t,e){return this._grab(this._act(t,e))}_grab(t){return{...t,q:this.bones.map(e=>e.quaternion.clone()),p:this.bones.map(e=>e.position.clone()),y:this.body.position.y,r:this.root.rotation.y,e:this.eyes.map(e=>e.rotation.clone()),sh:this.shadow.scale.x}}_mix(t,e,n){this.bones.forEach((o,a)=>{o.quaternion.copy(t.q[a]).slerp(e.q[a],n),o.position.lerpVectors(t.p[a],e.p[a],n)}),this.body.position.y=t.y+(e.y-t.y)*n,this.root.rotation.y=t.r+(e.r-t.r)*n,this.shadow.scale.setScalar(t.sh+(e.sh-t.sh)*n),this.eyes.forEach((o,a)=>o.rotation.set(t.e[a].x+(e.e[a].x-t.e[a].x)*n,t.e[a].y+(e.e[a].y-t.e[a].y)*n,0));let i={},r=Ln(n);for(let o of new Set([...Object.keys(t.m),...Object.keys(e.m)]))i[o]=(t.m[o]||0)+((e.m[o]||0)-(t.m[o]||0))*r;return{m:i,tongue:t.tongue+(e.tongue-t.tongue)*r}}pose(t,e,n){let{fx:i}=this,r,o=1,a=aa.includes(t);if(a||e<0){let l=1+e,c=a?Wn(0,t==="fidget"?.16:.2,e)*(1-Wn(t==="fidget"?.8:.7,.995,e)):1+2.1*(l-1)**3+1.1*(l-1)**2,h=this.still||(this.still=this._snap("idle",0));r=this._mix(h,this._snap(t,a?e:0),c),a||(o=l)}else r=this._act(t,e);if(this._card(t,e),n)return r.m;this._applyFace(r.m,r.tongue),this.fxKind!==t&&(this._clearFx(),this.fxKind=t,Hn[t]&&Hn[t].make(i)),i.visible=o>.35,i.scale.setScalar(.62*Ln(o*1.5-.5,.01)),Hn[t]&&Hn[t].at(i.children,Math.max(0,e))}live(t,e,n){let i=t.from;t.cut&&(t.cut=!1,this.cardAt=null,i=t.from=this.shown?this._grab(this.shown):null);let{fx:r}=this,o=n[t.emo],a=e-t.t0,l=aa.includes(t.emo),h=l&&a>=o.ms?"idle":t.emo,u=(e/n.idle.ms*t.sp+t.ph)%1,d=0,f;if(h==="idle")f=this._act("idle",u);else if(l){d=a/o.ms;let m=h==="fidget"||h==="talk"||h[0]==="l",g=Wn(0,m?.16:.2,d)*(1-Wn(m?.8:.66,1,d)),v=this._grab(this._act("idle",u));f=this._mix(v,this._grab(this._act(h,d)),g)}else d=a/o.ms%1,f=this._act(h,d);h!=="nervous"&&this._alive(t,e,f.m,h==="idle"?1:.45);let p=1,x=t.k0&&i?(e-t.k0)/(h==="happy"?360:400):1;if(x<1){let m=x*x*(3-2*x);f=this._mix(i,this._grab(f),m),p=x}else t.from=null;this.shown=f,this._card(h,d),this._applyFace(f.m,f.tongue),this.fxKind!==h&&(this._clearFx(),this.fxKind=h,Hn[h]&&Hn[h].make(r)),Hn[h]&&(r.visible=p>.3,r.scale.setScalar(.62*Ln(p*1.5-.5,.01)),Hn[h].at(r.children,d))}_alive(t,e,n,i){let r=e/1e3+t.ph*50,o=this.B,a=(d,f)=>Math.sin(r*d+f);o.chest.rotation.x+=a(1.7,0)*.016*i,o.head.rotation.x+=(a(.83,1)*.02+a(1.31,2)*.012)*i,o.head.rotation.y+=(a(.57,3)*.05+a(1.13,4)*.02)*i,o.head.rotation.z+=a(.71,5)*.022*i,e<t.eyeAt||(t.eyeAt=e+700+Math.random()*2400,t.ex0=t.ex||0,t.ey0=t.ey||0,t.ex=(Math.random()-.5)*.34,t.ey=(Math.random()-.5)*.14,t.eyeT=e);let l=Math.min(1,(e-t.eyeT)/70),c=(t.ex0+(t.ex-t.ex0)*l)*i,h=(t.ey0+(t.ey-t.ey0)*l)*i;this.eyes.forEach(d=>{d.rotation.x+=h,d.rotation.y+=c}),e<t.bl+170||(t.bl=t.bl===void 0?e+900+Math.random()*2500:e+1600+Math.random()*3400);let u=e>t.bl?Math.sin((e-t.bl)/170*ue):0;u>0&&(n.blinkL=Math.max(n.blinkL||0,u),n.blinkR=Math.max(n.blinkR||0,u))}_card(t,e){let n=this.card;if(t!=="play"){n&&(n.visible=!1);return}if(!n){n=this.card=new re(new pn(.4,.56,.016),new De({color:"#fdfaf2",roughness:.5}));let a=new re(new pn(.34,.5,.02),new De({color:"#b5262c",roughness:.6}));n.add(a),this.own.push(n.material,a.material),this.root.add(n)}let i=this.free,r=this.hand[i],o=.47;if(e<o||!this.cardAt){this.root.updateMatrixWorld(!0);let a=this.B["hand"+i],c=this.root.matrixWorld.clone().invert().multiply(a.matrixWorld);n.position.copy(r.fd).multiplyScalar(r.len*1.35).addScaledVector(r.n,.08).applyMatrix4(c),n.quaternion.setFromRotationMatrix(c).multiply(this.cardQ||(this.cardQ=new _e().setFromUnitVectors(hn(0,0,1),r.n))),this.cardAt=n.position.clone(),this.cardR=n.quaternion.clone()}else{let a=(e-o)/.16;n.position.copy(this.cardAt).add(hn(0,-1.5*a*a-.3*a,1.1*a)),n.quaternion.copy(this.cardR)}n.visible=e>.08&&e<o+.16}_act(t,e){let{root:n,body:i,B:r}=this,o=(M=1,S=0)=>Math.sin((e*M+S)*ue*2),a=(M,S)=>e>M&&e<S?Math.sin((e-M)/(S-M)*ue):0;this.bones.forEach((M,S)=>{M.quaternion.identity(),M.position.copy(this.rest[S])}),n.rotation.set(0,0,0),n.position.set(0,0,0),i.position.set(0,0,0);let l=this._stand("L",e),c=this._stand("R",e),{m:h,tongue:u}=this._face(),d=0,f=[0,0],p=[0,0,0],x=[0,0,0],m=[o(2)*.012,0,0],g=[0,0,0],v=[0,0,0],b=0,y=0;switch(t){case"happy":{let M=Math.abs(o(1)),S=M*M*.42;d=S,y=1-M,p[1]=o(1,.25)*.16,x[2]=o(1)*.08,m[0]=-.14,m[1]=-o(1,.25)*.14,v[0]=-.16+o(2)*.06,v[2]=o(1)*.16;let _=A=>({T:[.2+.05*o(1,A),.62+.2*o(2,A),.22],P:[1,-.4,-.1],F:[-.15,1,.1],N:[-.4,0,1],c:[.7,1.1,1.1,1.1,1.1],sh:.12});if(l=_(0),c=_(.5),this.prop){let A=this.propSide==="L"?l:c;A.F=[-.2,.3,1],A.N=[-1,0,0]}let w=this.prop&&this.habit%2?2:this.habit,C=A=>{l=A(0),c=A(.5)};if(w===1){let A=.5+.5*o(4);m[0]=-.02,d=S*.5,C(()=>({T:[-.2+A*.15,.02,.56],P:[.9,-.8,-.1],F:[-.18+A*.12,.9,.35],N:[-1,0,.1],c:.06,sh:.05}))}else if(w===2){let A=this.free,I=.5+.5*o(2),N={T:[.12,.02+.5*I,.4-.08*I],P:[1,-.7,-.1],F:[-.12,1,.12],N:[-.7,0,-.7],c:[.7,1.1,1.1,1.1,1.1],sh:.08*I},R=this._stand(A==="L"?"R":"L",e);A==="L"?(l=N,c=R):(c=N,l=R),m[1]=(A==="L"?1:-1)*(.1-.16*I),v[0]=-.08+.1*(1-I)}else w===3&&C(A=>{let I=o(2,A);return{T:[.24+.07*I,.74,.12],P:[1,-.2,-.2],F:[.1+.32*I,1,.05],N:[-.1,0,1],c:.08,sh:.16}});h={smile:1.05,open:.42+.14*M,blinkL:.62+.25*M,blinkR:.62+.25*M,browUp:.8},u=0;break}case"sad":{let M=o(1);x[0]=.14,m[0]=.13+o(1)*.03,g[0]=.12,v[0]=.2,v[1]=o(2)*.13,v[2]=-.1,p[2]=.03,l={T:[.05,-.9,.24],P:[.4,0,-1],F:[0,-1,.2],N:[-1,0,0],c:.35,sh:-.12};let S={T:[-.2,.17+M*.012,.55],P:[.7,-1,.1],F:[-.62,.78,-.12],N:[-.15,-.1,-1],c:.22};c=S,this.prop&&this.propSide==="R"&&(c=this._stand("R",e),l=S);let _=this.prop&&this.habit===1?2:this.habit;if(_===1){let w=()=>({T:[-.03,.46+M*.012,.16],P:[1,.05,.35],F:[-.7,.68,-.15],N:[-.75,-.6,-.1],c:.35,sh:.1});l=w(),c=w(),v[0]=.16,v[2]=0}else if(_===2){let w=Wn(.1,.4,e)*(1-Wn(.5,.75,e));m[0]=.16-.12*w,v[0]=.24-.16*w,v[1]=o(1)*.08;let C=A=>({T:[.06,-.93,.14+o(1,A)*.02],P:[.4,0,-1],F:[0,-1,.15],N:[-1,0,0],c:.3,sh:-.14+.2*w});(!this.prop||this.propSide==="R")&&(l=C(0)),(!this.prop||this.propSide==="L")&&(c=C(.3)),this.prop&&(this.propSide==="L"?l=this._stand("L",e):c=this._stand("R",e))}else if(_===3){let w=this.free,C=w==="L"?-1:1,A={T:[-.17,.09+M*.01,.4],P:[.7,-1,.2],F:[-.3,.95,.02],N:[-.6,0,-.8],c:[.6,1,1,1,1],sh:.04},I=this._stand(w==="L"?"R":"L",e);w==="L"?(l=A,c=I):(c=A,l=I),v[0]=.12,v[1]=-C*.1+o(1)*.04,v[2]=-C*.16}h={down:.95,browSad:1.1,blinkL:.55+a(.3,.6)*.45,blinkR:.55+a(.3,.6)*.45,press:.15},u=0,f[1]=-.25;break}case"smug":p[1]=-.2,b=-.12,p[2]=.05,m[1]=-.12+o(1)*.05,m[0]-=.07,v[1]=.34+o(1)*.07,v[0]=-.13+a(.45,.75)*.13,v[2]=.12+o(1)*.03,this.crossed=!0;{let M=this.c.pose;this.c={...this.c,pose:3},this.prop?(l={T:[.1,-.66,.05],P:[1,.1,-.45],F:[-.75,-.42,.55],N:[-.55,-.2,-.8],c:.35},this.propSide==="L"&&(c=l,l=this._stand("L",e))):(l=this._stand("L",e),c=this._stand("R",e)),this.c={...this.c,pose:M}}h={smile:.8,browUpL:1.2,browDown:.2,blinkL:.3,blinkR:.36,squint:.2},u=0,f[0]=-.3;break;case"nervous":{b=o(4)*.022,m[0]=.1,v[0]=.06,v[1]=o(1)*.22,v[2]=o(4,.2)*.025;let S=_=>({T:[-.13,.12+o(4,_)*.008,.34],P:[.75,-1,.3],F:[-.1,1,-.05],N:[-1,0,-.35],c:.15,sh:.18});if(l=S(0),c=S(.5),this.prop){let _=this._stand(this.propSide,e);this.propSide==="L"?l=_:c=_}h={stretch:.8,open:.16,wide:.9,browSad:1,browUp:.5},u=0,f[0]=o(1,.1)*.5;break}case"thinking":{p[1]=.12,m[1]=.06,v[0]=-.06+o(1)*.03,v[1]=-.2+o(1,.2)*.08,v[2]=-.13+o(1)*.03;let M=.55+Math.max(0,o(4))*.3,S={T:[-.25,0,.47],P:[.45,-1,.15],F:[-.45,.9,.1],N:[-.5,.1,-.9],c:[.1,M*.6,.95,1,1]},_={T:[-.42,-.46,.4],P:[.8,-.8,0],F:[-1,.12,.1],N:[0,.3,-1],c:.3};this.prop&&this.propSide==="R"?l=S:(c=S,this.prop||(l=_)),h={pucker:.25,press:.2,browUpL:.9,browDown:.35,blinkL:a(.62,.68),blinkR:a(.62,.68)},u=0,f[0]=-.35,f[1]=.35;break}case"play":case"put":{let M=this.free,S=Wn(.3,.46,e),_=a(.46,.62)*.05,w={T:[.1,.16,.38],P:[1,-.5,-.3],F:[-.15,1,.15],N:[-.5,0,.9],c:[.5,.55,.9,1,1],sh:.08},C={T:[-.1,-.34+_,.8],P:[.8,-.7,-.2],F:[-.2,-.25,1],N:[-.1,-1,-.2],c:[.1,.12,.12,.15,.2],sh:0},A=em(t==="put"?{...w,T:[.05,-.22,.45],F:[-.3,.3,1],N:[-.2,-1,.3]}:w,C,S);M==="L"?l=A:c=A;let I=M==="L"?-1:1;m[0]=-.06+S*.22,m[1]=I*(-.16+S*.34),v[0]=-.08+S*.2,v[1]=I*S*.08,v[2]=I*(.08-S*.12),f[1]=-.35*S,h={smile:.25+S*.65,open:S*.16,part:S*.2,browDown:.55-S*.5,browUpL:S*.6,squint:.35-S*.3},u=0;break}case"roll":{let M=this.free,S=Wn(.48,.6,e),_=Math.sin(e*ue*2*9)*(1-S),w=em({T:[.04,-.06+_*.06,.46+_*.03],P:[.9,-.8,-.1],F:[-.5,.75,.4],N:[-.8,0,-.4],c:1.05,sh:.06},{T:[0,-.4,.82],P:[.8,-.7,0],F:[-.1,.1,1],N:[-.2,.9,.2],c:.05,sh:0},S);M==="L"?l=w:c=w;let C=M==="L"?-1:1;m[0]=-.05+S*.2,m[1]=C*(-.12+S*.26),v[0]=S*.12,v[2]=C*(.1-S*.1)+_*.02,f[1]=-.3*S,h={smile:.7,open:.1+S*.25,part:.2,browUp:.3+S*.6,wide:S*.4},u=0;break}case"pass":{let M=this.free,S=Math.sin(e*ue*2*2.5),_={T:[.12+S*.05,-.12,.56],P:[.8,-.9,-.1],F:[.05+S*.42,1,.12],N:[0,-.1,1],c:.12};M==="L"?l=_:c=_,v[1]=Math.sin(e*ue*2*2.5+.6)*.24,v[0]=.07,m[0]=-.07,x[2]=(M==="L"?1:-1)*.04,h={press:.6,down:.25,browSad:.55,blinkL:.45,blinkR:.45},u=0;break}case"talk":{let M=this.free,S=M==="L"?-1:1,_=Math.abs(Math.sin(e*ue*9))*(.55+.45*Math.sin(e*ue*5+1)),w=Math.sin(e*ue*2*2),C={T:[.06+w*.04,-.2+Math.abs(w)*.05,.52],P:[.7,-1,-.2],F:[.15+w*.12,.45,.85],N:[-.45,.75,.15],c:[.15,.3+w*.1,.35,.4,.45]};M==="L"?l=C:c=C,v[0]=Math.sin(e*ue*2*3)*.05,v[1]=S*.1+Math.sin(e*ue*2)*.12,v[2]=S*.05,h={open:.08+_*.4,smile:.55,part:.15,browUp:.35+.35*Math.max(0,w),pucker:Math.max(0,Math.sin(e*ue*7))*.25},u=0;break}case"lookL":case"lookR":{let M=t==="lookL"?-1:1,S=Wn(.08,.42,e),_=Math.max(a(.1,.2),a(.6,.66));v[1]=M*(.2+.32*S),v[2]=-M*.05*S,v[0]=.03*S,m[1]=M*.09*S,f[0]=M*(.95-.45*S),h={...h,browUp:.35*S,blinkL:_,blinkR:_};break}case"fidget":{let M=this.free,S=M==="L"?-1:1,_=this.c.acc===1||this.c.acc===2?2:_d.includes(this.c.acc)?1:this.habit,w,C=null;if(h={...h},_===0){let A=Math.sin(e*ue*2*6);w={T:[-.02,.5+A*.02,.06],P:[1,.1,.1],F:[-.75,.62+A*.12,-.1],N:[-.7,-.6,0],c:.45+A*.12,sh:.14},v[2]=-S*.14,v[0]=.08,f[0]=S*.3,f[1]=.3,h={press:.3,browUpL:.7,smile:.25}}else if(_===1){let A=Wn(.18,.4,e)*(1-Wn(.62,.8,e));w={T:[-.2,.12,.52],P:[.6,-1,.1],F:[-.7,.72,0],N:[-.2,0,-1],c:.2},v[0]=-.12*A,m[0]=-.08*A,h={open:.75*A,blinkL:A,blinkR:A,browUp:A*.8}}else if(_===2){let A=a(.36,.56);w={T:[-.1,.24+A*.03,.5],P:[.8,-.9,0],F:[-.62,.78,-.12],N:[-.3,0,-1],c:[.3,.25,.9,1,1]},v[0]=.08-A*.14,h={smile:.35,blinkL:.3+A*.5,blinkR:.3+A*.5,browUp:A*.6}}else{let A=Wn(.16,.34,e);w={T:[.2,-.16,.48],P:[.5,-1,-.3],F:[.75,.3,.6],N:[-.1,1,.1],c:.2,sh:.16*A},this.prop||(C=w),v[2]=.14,v[1]=Math.sin(e*ue*4)*.18,h={press:.45,browUp:1,smile:.35}}M==="L"?(l=w,C&&(c=C)):(c=w,C&&(l=C)),u=0;break}default:{b=o(1)*.07,p[2]=-o(1)*.03,x[2]=o(1)*.035,m[1]=o(1,.1)*.07,n.rotation.y=o(1)*.1,v[0]=o(2)*.025,v[1]=o(1,-.08)*.2,v[2]=o(1,.2)*.05,f[0]=o(1,-.02)*.32;let M=Math.max(a(.28,.335),a(.78,.835));h.blinkL=Math.max(h.blinkL||0,M),h.blinkR=Math.max(h.blinkR||0,M),this.wink&&(h.blinkL=Math.max(h.blinkL,a(.42,.7)),h.smile=(h.smile||0)+a(.4,.72)*.4),h.smile=(h.smile||0)+a(.5,.95)*.2}}return r.hips.position.x+=b/this.K*.6,r.hips.rotation.set(...p),r.spine.rotation.set(...x),r.chest.rotation.set(...m),r.neck.rotation.set(v[0]*.35+g[0],v[1]*.35,v[2]*.35),r.head.rotation.set(v[0]*.65,v[1]*.65,v[2]*.65),r.head.scale.setScalar(this.chibi),this._arm("L",l),this._arm("R",c),["L","R"].forEach(M=>{let S=M==="L"?1:-1,_=t==="happy"?.3*y:.02;r["thigh"+M].rotation.set(-_,-p[1],-S*.075-p[2]),r["shin"+M].rotation.set(_*2,0,0),r["foot"+M].rotation.set(-_,0,S*.06),t==="happy"&&(d-=0)}),t==="happy"&&(d-=(1-Math.cos(.3*y))*2.6*this.K*2),i.position.y=d,this.shadow.scale.setScalar(1-Math.max(0,d)*.4),this.eyes.forEach(M=>{M.rotation.set(-f[1]*.5,f[0]*.55-0,0)}),{m:h,tongue:u}}times(t,e){this.cardAt=null;let n=120,i=[0],r=null,o=new L,a=["head","handL","handR"];for(let d=0;d<=n;d++){let f=this.pose(t,d/n,!0);this.rig.updateWorldMatrix(!0,!0);let p=[];for(let x of a)o.set(0,x==="head"?.5:0,x==="head"?1:0).applyMatrix4(this.B[x].matrixWorld),p.push(o.x,o.y,o.z);if(p.push(((f.blinkL||0)+(f.blinkR||0))*.07,(f.smile||0)*.08,(f.open||0)*.15),r){let x=0;p.forEach((m,g)=>{x+=(m-r[g])**2}),i.push(i[d-1]+Math.sqrt(x))}r=p}let l=i[n],c=i.map((d,f)=>d+l*.5*f/n),h=[],u=0;for(let d=0;d<e;d++){let f=c[n]*d/e;for(;u<n-1&&c[u+1]<=f;)u++;h.push((u+(f-c[u])/(c[u+1]-c[u]||1))/n)}return h}_clearFx(){for(let t of[...this.fx.children])this.fx.remove(t),t.geometry.dispose()}dispose(){this.root.traverse(t=>{t.geometry&&t.geometry.dispose()}),this.own.forEach(t=>{["map","bumpMap"].forEach(e=>{t[e]&&t[e]!==us&&t[e].dispose()}),t.dispose()}),this.skel&&this.skel.dispose()}};function MS(s,t,e,n,i){let r=[],o=[],a=0,l=h=>Math.hypot(t[h*3],t[h*3+1],t[h*3+2]);e.forEach((h,u)=>{h>=n&&h<n+i?l(u)>1e-4&&r.push(u):a=Math.max(a,l(u))}),e.forEach((h,u)=>{!(h>=n&&h<n+i)&&l(u)>a*.35&&o.push(u)});let c=(h,u)=>s[h*3+u]+t[h*3+u];for(let h of r){let u=1e9,d=-1;for(let f of o){let p=(c(h,0)-c(f,0))**2+(c(h,1)-c(f,1))**2+(c(h,2)-c(f,2))**2;p<u&&(u=p,d=f)}if(d>=0)for(let f=0;f<3;f++)t[h*3+f]=c(d,f)+(c(h,f)-c(d,f))*.3+(f===2?.008:0)-s[h*3+f]}}function SS(s){if(s.bag)return s.bag;let t=s.fig.pos,e=s.L,n=s.headQ,i=u=>Math.abs(t[u*3])<.62&&Math.abs(t[u*3+1]-e.mouth)<.55&&t[u*3+2]>e.eye[2]-1.2,r=[];for(let u=0;u<n.length;u+=4)[0,1,2,3].every(d=>i(n[u+d]))&&r.push([n[u],n[u+1],n[u+2]],[n[u],n[u+2],n[u+3]]);let o=new Set,a=new Set;for(let u of r)for(let d of u){if(a.has(d))continue;a.add(d);let f=t[d*3],p=t[d*3+1],x=t[d*3+2];if(!(Math.abs(p-e.mouth)>.42))for(let[m,g,v]of r){if(m===d||g===d||v===d)continue;let b=t[m*3]-f,y=t[m*3+1]-p,M=t[g*3]-f,S=t[g*3+1]-p,_=t[v*3]-f,w=t[v*3+1]-p,C=M*w-S*_,A=_*y-w*b,I=b*S-y*M,N=C+A+I;if(!(Math.abs(N)<1e-9||C/N<0||A/N<0||I/N<0)&&(C*t[m*3+2]+A*t[g*3+2]+I*t[v*3+2])/N>x+.035){o.add(d);break}}}for(let u of a){let d=Math.abs(t[u*3]);d<.42&&Math.abs(t[u*3+1]-e.mouth)<.26&&t[u*3+2]<e.eye[2]-.08+(d>.25?-.12:0)&&o.add(u)}let l=new Map;for(let u of r)for(let d of u)if(o.has(d)){l.has(d)||l.set(d,new Set);for(let f of u)o.has(f)&&l.get(d).add(f)}let c=new Set([...o].filter(u=>Math.abs(t[u*3])<.2&&Math.abs(t[u*3+1]-e.mouth)<.12)),h=[...c];for(;h.length;)for(let u of l.get(h.pop())||[])!c.has(u)&&t[u*3+1]>e.mouth-.36&&(c.add(u),h.push(u));return s.bag=c}function bS(s,t){if(s.hn)return s.hn;let e=s.fig.pos,n=new Float32Array(t.n*3),i=s.headQ;for(let r=0;r<i.length;r+=4){let[o,a,l,c]=[0,1,2,3].map(f=>i[r+f]*3),h=[e[l]-e[o],e[l+1]-e[o+1],e[l+2]-e[o+2]],u=[e[c]-e[a],e[c+1]-e[a+1],e[c+2]-e[a+2]],d=[h[1]*u[2]-h[2]*u[1],h[2]*u[0]-h[0]*u[2],h[0]*u[1]-h[1]*u[0]];for(let f of[o,a,l,c])for(let p=0;p<3;p++)n[f+p]+=d[p]}for(let r=0;r<n.length;r+=3){let o=Math.hypot(n[r],n[r+1],n[r+2])||1;n[r]/=o,n[r+1]/=o,n[r+2]/=o}return s.hn=n}function wS(s,t,e){let n=9,i=.8;for(let r of s.V){if(r.p[2]<0||r.r[1]<-50)continue;let o=(r.p[0]-t)**2+(r.p[1]-e)**2;o<n&&(n=o,i=r.p[2])}return i}function zs(s,t,e,n,i){[-1,1].forEach(r=>{let[o,a]=[t.sh[0],t.sh[1]],[l,c]=[t.armL[0],t.armL[1]],h=o+(l-o)*e,u=a+(c-a)*e,d=Math.hypot(l-o,c-a),f=-(c-a)/d,p=(l-o)/d;s.strokeStyle=i,s.lineWidth=n,s.beginPath(),s.moveTo(r*(h-f),u-p),s.lineTo(r*(h+f),u+p),s.stroke()})}function TS(s,t,e,n,i,r){s.fillStyle=i;for(let o=0;o<5;o++){let a=o*1.2566;s.beginPath(),s.ellipse(t+Math.cos(a)*n*.6,e+Math.sin(a)*n*.6,n*.48,n*.36,a,0,7),s.fill()}s.fillStyle=r,s.beginPath(),s.arc(t,e,n*.24,0,7),s.fill()}function im(s,t,e,n,i,r,o){s.save(),s.translate(t,e),s.scale(n,n),s.strokeStyle=r,s.lineWidth=.05,s.beginPath(),s.moveTo(-.9,-1.2),s.bezierCurveTo(-.5,-.4,.1,-.5,.5,.5),s.moveTo(-.3,-.5),s.quadraticCurveTo(-.6,0,-.5,.45),s.moveTo(.1,-.2),s.quadraticCurveTo(.5,-.4,.8,-.2),s.stroke(),[[-.5,.5,.28],[.5,.6,.34],[.85,-.15,.24],[-.1,-.3,.26],[-.7,-.8,.22]].forEach(([a,l,c])=>TS(s,a,l,c,i,o)),s.restore()}function sm(s,t,e){let{col:n,o:i,neck:r,sh:o,bust:a,hemY:l,gold:c,fabric:h}=e,u=p=>{s.fillStyle=p,s.fillRect(-7,-9,14,20)};u(n);let d=Se(n,.8),f=Se(n,1.22);if(i===0&&(zs(s,e,.335,.05,d),!t)){let p=a-.12;s.fillStyle="#fff",s.beginPath();for(let x=0;x<10;x++){let m=x/10*ue*2+ue/2,g=x%2?.27:.62;s[x?"lineTo":"moveTo"](Math.cos(m)*g,p+Math.sin(m)*g)}s.closePath(),s.fill()}if(i===3){s.fillStyle="#f7f0df";for(let p=r[1]+1;p>l-1;p-=.62)s.fillRect(-1.55,p,3.1,.27);[.2,.32].forEach(p=>zs(s,e,p,.2,"#f7f0df"))}if(i===1&&(zs(s,e,.95,.42,d),s.fillStyle=d,s.fillRect(-3,l-.3,6,.58),t||(s.fillStyle=Se(n,.9),s.strokeStyle=Se(n,.66),s.lineWidth=.035,s.beginPath(),s.moveTo(-.62,a-1.25),s.lineTo(.62,a-1.25),s.lineTo(1,a-2),s.lineTo(.95,a-2.45),s.lineTo(-.95,a-2.45),s.lineTo(-1,a-2),s.closePath(),s.fill(),s.stroke())),i===2&&(zs(s,e,.975,.16,"#f7f7f9"),!t)){let p=a-.75,x=.74,m=r[1]+.3;s.fillStyle="#f5f6fa",s.beginPath(),s.moveTo(-x,m),s.lineTo(x,m),s.lineTo(.05,p),s.lineTo(-.02,p),s.fill(),s.fillStyle="#c42a38",s.beginPath(),s.moveTo(-.12,m),s.lineTo(.12,m),s.lineTo(.1,r[1]-.52),s.lineTo(.17,p+.3),s.lineTo(0,p),s.lineTo(-.17,p+.3),s.lineTo(-.1,r[1]-.52),s.fill(),s.strokeStyle="#e8a0a4",s.lineWidth=.035;for(let g=r[1]-.7;g>p+.2;g-=.2)s.beginPath(),s.moveTo(-.13,g),s.lineTo(.13,g+.1),s.stroke();[-1,1].forEach(g=>{s.fillStyle=Se(n,.72),s.strokeStyle=Se(n,.42),s.lineWidth=.03,s.beginPath(),s.moveTo(g*.55,m),s.lineTo(g*1.02,r[1]-.62),s.lineTo(g*.8,r[1]-.72),s.lineTo(g*.92,r[1]-.9),s.lineTo(g*.03,p-.05),s.closePath(),s.fill(),s.stroke(),s.strokeRect(g>0?.62:-1.18,l+.75,.56,.14)}),s.strokeStyle=Se(n,.42),s.beginPath(),s.moveTo(.03,p),s.quadraticCurveTo(.1,l+.6,.35,l-.3),s.stroke(),s.fillStyle="#fff",s.beginPath(),s.moveTo(.72,a+.12),s.lineTo(.8,a+.32),s.lineTo(.93,a+.18),s.lineTo(1.02,a+.34),s.lineTo(1.1,a+.14),s.fill()}if(i===4||i===7){let p=i===7?c:Se(n,1.45);if(i===7){zs(s,e,.95,.22,c);for(let x=9;x>-9;x-=1.02)for(let m=-6;m<=6;m+=1.02){let g=m+(Math.round(x/1.02)%2?.51:0);s.strokeStyle=c,s.lineWidth=.045,s.beginPath(),s.arc(g,x,.28,0,7),s.stroke(),s.lineWidth=.035,s.strokeRect(g-.09,x-.09,.18,.18),[0,1,2,3].forEach(v=>{let b=v*ue/2+ue/4;s.beginPath(),s.moveTo(g+Math.cos(b)*.13,x+Math.sin(b)*.13),s.lineTo(g+Math.cos(b)*.27,x+Math.sin(b)*.27),s.stroke()})}}else im(s,t?0:.55,a-.55,.85,Xn(n,"#ffffff",.82),p,"#ffd76a"),zs(s,e,.97,.05,p);t||(s.strokeStyle=Se(n,.62),s.lineWidth=.035,s.beginPath(),s.moveTo(0,r[1]+.3),s.quadraticCurveTo(-.3,r[1]-.15,-1.15,a+.4),s.stroke())}if(i===5){let p=s.createLinearGradient(0,a,0,l);p.addColorStop(0,f),p.addColorStop(1,n),u(p),s.fillStyle="rgba(255,255,255,.75)";for(let x=0;x<260;x++){let m=r[1]-qc(x)**1.5*2.9;s.beginPath(),s.arc((qc(x+.5)-.5)*3,m,.014+x%4*.008,0,7),s.fill()}s.strokeStyle=c,s.lineWidth=.16,s.beginPath(),s.moveTo(-3,e.waist+.15),s.lineTo(3,e.waist+.15),s.stroke()}i===6&&(zs(s,e,.955,.24,h),t||(s.strokeStyle="#b9b4a6",s.lineWidth=.035,s.beginPath(),s.moveTo(.62,r[1]),s.lineTo(.58,e.waist),s.moveTo(-.62,r[1]),s.lineTo(-.58,e.waist),s.stroke()),s.fillStyle=h,s.fillRect(-3,l-.4,6,e.waist-l+.25),s.fillStyle=Se(h,.75),s.fillRect(-3,e.waist-.28,6,.16))}function AS(s,t,e){let{col:n,gold:i,o:r}=e;if(s.fillStyle=n,s.fillRect(-7,-9,14,20),r===5){let o=s.createLinearGradient(0,1,0,-7.5);o.addColorStop(0,n),o.addColorStop(1,Se(n,1.35)),s.fillStyle=o,s.fillRect(-7,-9,14,20),s.fillStyle="rgba(255,255,255,.7)";for(let a=0;a<420;a++)s.beginPath(),s.arc((qc(a+.5)-.5)*6,1-qc(a)*8.5,.015+a%4*.01,0,7),s.fill()}r===4&&im(s,.2,-3.6,1.4,Xn(n,"#ffffff",.82),Se(n,1.45),"#ffd76a"),r===7&&sm(s,!0,e)}function ES(s,t,e){if(s.fillStyle="#808080",s.fillRect(-7,-9,14,20),e.o===5)return;let n=(r,o,a)=>{[["#ffffff",0],["#000000",o*.55]].forEach(([l,c])=>{s.strokeStyle=l,s.globalAlpha=a,s.lineWidth=o,s.beginPath(),s.moveTo(r[0][0],r[0][1]-c),s.quadraticCurveTo(r[1][0],r[1][1]-c,r[2][0],r[2][1]-c),s.stroke()}),s.globalAlpha=1},i=e.o===1?1.3:e.o===4||e.o===7?.5:1;s.filter="blur(2px)",[-1,1].forEach(r=>{let[o,a]=[e.sh[0],e.sh[1]],[l,c]=[e.elbow[0],e.elbow[1]];[[.75,.55,.5],[.95,1,.42],[1.1,1.5,.36]].forEach(([h,u,d],f)=>n([[r*(o-.15),a-.75-f*.14],[r*(o-.4-h*.3),a-.9-u*.4],[r*(o-.3-h),a-.8-u*.75]],.09*i,d*i));for(let h=-2;h<=2;h++)n([[r*(l-.34+h*.12),c+.32-h*.16],[r*(l+.02+h*.1),c-.1-h*.12],[r*(l+.36+h*.08),c-.22-h*.12]],.075*i,.42*i);[0,.4,.85].forEach((h,u)=>n([[r*1.35,e.waist-h+.25],[r*.9,e.waist-h-.02],[r*(.35+u*.1),e.waist-h+.12]],.09*i,.4*i))}),s.filter="none"}var CS={Int8Array,Uint16Array,Int16Array,Uint8Array,Float32Array};function rm(s){let e=new DataView(s).getUint32(0,!0),n=JSON.parse(new TextDecoder().decode(new Uint8Array(s,4,e))),i=4+e,r=c=>{let[h,u,d]=n.buf[c];return new CS[h](s,i+u,d)},o=Object.fromEntries(n.bones.map((c,h)=>[c[0],h])),a={};for(let c in n.parts)a[c]=r("q_"+c);let l={};for(let c in n.figs){let h=n.figs[c],u=Float32Array.from(r(c+"_p"),p=>p/n.scale),d={};for(let p of h.morphs)d[p]={i:r(`${c}_${p}_i`),d:Float32Array.from(r(`${c}_${p}_d`),x=>x/n.mscale)};let f=p=>{let x=(h.faces||[])[p-1];if(!x)return l[c];let m=u.slice(),g=r(c+"_hv"),v=r(`${c}_face${p-1}`);return g.forEach((b,y)=>{for(let M=0;M<3;M++)m[b*3+M]+=v[y*3+M]*x.s}),{...l[c],pos:m,eyes:x.eyes}};l[c]={face:f,nface:(h.faces||[]).length+1,pos:u,joints:h.joints,eyes:h.eyes,morphs:d}}return{n:n.n,bones:n.bones,bone:o,parts:n.parts,quads:a,skinI:r("skinI"),skinW:r("skinW"),lashUV:r("lashUV"),figs:l}}var yd=[{iv:14,part:1,dpr:2},{iv:28,part:.5,dpr:2},{iv:45,part:0,dpr:1.5}],Zc=class{constructor(t=0){this.tier=this.top=t,this.bad=0,this.good=0,this.before=0,this.hold=0,this.raised=0}window(t,e){if(this.before){let n=t<this.before*.88,i=this.before;if(this.before=0,!n&&e<9&&this.tier>this.top)return this.tier--,this.hold=60,this.bad=0,this.tier;i&&(this.bad=0)}return this.hold?(this.hold--,this.tier):(t>24||e>9?(this.good=0,++this.bad>=2&&(this.bad=0,this.before=t,this.tier++)):(this.bad=0,t<18.5&&e<4&&this.tier>this.top&&this.raised<2&&++this.good>=10&&(this.good=0,this.raised++,this.tier--)),this.tier)}},om=7,Md=class{constructor(t,e,n){let i=this.renderer=new Ti({alpha:!0,antialias:!0,powerPreference:"default"});i.setPixelRatio(1),i.setClearColor(0,0),i.autoClear=!1,this.canvas=i.domElement,this.cam=t,this.w=this.h=0,this.st=null,this.id="",this.ok=!1,this.scene=new Cn,e(i,this.scene),this.turn=new ke,this.scene.add(this.turn),this.fade=new re(new kn(2,2),new zn({uniforms:{k:{value:new at}},vertexShader:"varying vec2 u; void main() { u = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:"varying vec2 u; uniform vec2 k; float e(float d, float w) { return w > 0.0 ? clamp(d / w, 0.0, 1.0) : 1.0; } void main() { gl_FragColor = vec4(0.0, 0.0, 0.0, 1.0 - e(u.y, k.x) * e(u.x, k.y) * e(1.0 - u.x, k.y)); }",transparent:!0,depthTest:!1,depthWrite:!1,blending:Vl,blendSrc:Gl,blendDst:Vo})),this.fade.frustumCulled=!1,this.fade.renderOrder=1e4,this.scene.add(this.fade),this.lost=()=>{this.dead||n(this)},this.canvas.addEventListener("webglcontextlost",this.lost)}size(t,e){return t===this.w&&e===this.h?!1:(this.w=t,this.h=e,this.renderer.setSize(t,e,!1),!0)}dispose(){this.dead=!0,this.st=null,this.canvas.remove(),this.renderer.dispose(),this.renderer.forceContextLoss()}},am={_isLive(s){return this.lv&&s.anim&&!s.liveView&&!s.noLive&&(s.kind==="half"||s.kind==="three")},_liveMount(s){let t=s.inf.id,e=null,n=null;for(let i of this.on.values())i===s||!i.L||i.inf.id!==t||(!i.el.isConnected&&!i.taken&&i.kind===s.kind&&(!e||i.el.parentNode===s.el.parentNode)?e=i:!n&&i.emo===s.emo&&(n=i.L));if(e&&(n=e.L,e.taken=!0),n&&n.emo!==s.emo&&n.at===this.scanNo&&(n={...n}),n?n.emo!==s.emo&&this._go(n,s.emo,s.t0):n={emo:s.emo,t0:s.t0,ph:Math.random(),sp:.88+Math.random()*.24,k0:0,fid:s.t0+5e3+Math.random()*12e3,last:0},n.at=this.scanNo,s.L=n,e&&e.slot&&e.cv){let i=s.slot=e.slot;i.st=s,e.slot=null,s.cv=e.cv,s.w=e.w,s.el.replaceChildren(s.cv)}else s.el.replaceChildren(this.A.node(s.el.dataset.av3));this.io.observe(s.el)},_go(s,t,e){s.emo=t,s.t0=e,s.k0=e,s.cut=!0},_slot(s,t){let e=null;for(let n of this.slots)n.st&&(n.st.slot!==n||!this.on.has(n.st.el))&&(n.st=null),!n.st&&(!e||n.id===s.inf.id)&&(e=n);if(!e){if(this.slots.length>=this.maxSlots)return s.noLive=!0,s.L=null,null;if(t<this.nextSlot)return null;this.nextSlot=t+120,this.quiet=t+900;try{e=new Md(this.cam,this.setupLook,n=>this._lostSlot(n))}catch{return this.maxSlots=this.slots.length,null}this.slots.push(e)}return e.st=s,s.slot=e,e},_lostSlot(s){let t=s.st;this.slots=this.slots.filter(e=>e!==s),t&&this._free(t),s.dispose(),this.lost=(this.lost||0)+1,this.maxSlots=Math.max(0,Math.min(this.maxSlots,this.slots.length)),this.lost>2&&this._bakeMode(),this.wake()},_free(s){let t=s.slot;t&&(s.slot=null,t.st===s&&(t.st=null),s.cv=null,t.canvas.parentNode===s.el&&s.el.replaceChildren(this.A.node(s.el.dataset.av3)))},_rehearse(s,t,e){if(s.id===e&&s.ch===t)return s.ok;s.id=e,s.ch=t,s.ok=!1,this.quiet=Math.max(this.quiet,performance.now()+900);let n=new ke;n.scale.setScalar(.001);for(let r in Hn){let o=new ke;Hn[r].make(o),n.add(o)}t.root.add(n),t.pose("play",.3);let i=()=>{if(s.dead||s.ch!==t||t.gone){n.removeFromParent();return}t.root.add(n),t.pose("play",.3),s.size(64,64),this._shoot(t,this.viewOf("half","happy"),64,64,0,0,0,s),n.removeFromParent(),n.traverse(r=>{r.geometry&&r.geometry.dispose()}),s.ok=!0,this.quiet=Math.max(this.quiet,performance.now()+500),this.wake()};return s.renderer.compileAsync(t.root,this.cam,s.scene).then(i,i),n.removeFromParent(),!1},_liveTick(s,t,e){if(!this.H)return;let n=yd[this.gov.tier],i=performance.now(),r=[];for(let o of s){let a=o.L;if(o.w||(o.w=o.el.offsetWidth),!o.w)continue;o.emo==="idle"&&(a.emo!=="idle"?this.clips[a.emo].once&&t-a.t0>this.clips[a.emo].ms&&(this._go(a,"idle",t),a.k0=0,a.cut=!1):a.look&&t>a.look.at?(this._go(a,a.look.emo,t),a.look=null):t>a.fid&&(this._go(a,"fidget",t),a.fid=t+9e3+Math.random()*16e3));let l=o.slot||this._slot(o,t);if(!l)continue;let c=this._char(o.inf,!0);!c.built||!this._rehearse(l,c,o.inf.id)||(!o.cv||t-(o.at||0)>=n.iv-2)&&r.push(o)}r.sort((o,a)=>(o.at||0)-(a.at||0)),n.part<1&&(r=r.slice(0,Math.max(1,Math.ceil(s.length*n.part))));for(let o of r){let a=o.slot,l=this.viewOf(o.kind,"happy"),c=Math.max(24,Math.round(o.w*Math.min(window.devicePixelRatio||1,n.dpr))),h=Math.round(c*(1+l.l+l.r)),u=Math.round(c*l.ar*(1+l.t+l.b));o.at=t,a.ch.chibi=l.chibi||1,a.ch.live(o.L,t,this.clips),a.size(h,u),a.fade.material.uniforms.k.value.set(l.fade||0,o.kind==="half"?.07:0),this._shoot(a.ch,l,h,u,0,0,0,a),this.shots++,o.cv||(o.cv=a.canvas,this._place(o.cv,o.kind,"happy")),o.cv.parentNode!==o.el&&o.el.replaceChildren(o.cv)}if(this.js+=performance.now()-i,t<this.quiet||e>400||document.hidden){this.js=this.wt=this.wn=0;return}if(this.wt+=e,this.wn++,this.wt>900&&this.wn>=4){let o=this.gov.window(this.wt/this.wn,this.js/this.wn);this.js=this.wt=this.wn=0,o>=yd.length&&(window.C3D_LIVE?this.gov.tier=yd.length-1:this._bakeMode())}},_bakeMode(){this.lv=!1;for(let s of this.on.values())s.L&&(this._free(s),s.L=null,s.cur=s.sheet=null,s.shown=s.frame="");for(let s of this.slots)s.dispose();this.slots=[]}};var $c={idle:{n:30,ms:4600},happy:{n:26,ms:1700,in:7},sad:{n:18,ms:3400,in:7},smug:{n:16,ms:3400,in:7},nervous:{n:18,ms:1e3,in:6},thinking:{n:20,ms:3600,in:7},play:{n:20,ms:950,once:!0},put:{n:18,ms:900,once:!0},roll:{n:26,ms:1250,once:!0},pass:{n:20,ms:1500,once:!0},fidget:{n:22,ms:2800,once:!0},talk:{n:24,ms:2200,once:!0},lookL:{n:16,ms:2300,once:!0},lookR:{n:16,ms:2300,once:!0}},Sd=300,bd=260,RS={tienlen:["play","pass"],samloc:["play","pass"],phom:["play","put"],poker:["put","pass"],xidach:["put","pass"],cangua:["roll"],typhu:["roll"],oanquan:["put"]},PS=()=>{let s=RS[document.body.dataset.game]||[];return Vs?["thinking",...s]:["thinking",...s,"happy","sad","lookL","lookR","talk","fidget","smug"]},Vs=typeof navigator<"u"&&navigator.deviceMemory&&navigator.deviceMemory<=4,IS=Vs?8e6:14e6,Jc=Vs?8e7:typeof navigator<"u"&&navigator.deviceMemory>=8?22e7:14e7,cm=20,LS=Math.tan(cm/2*Math.PI/180),ca={bust:{ar:1,unit:1.95,cy:-.2,l:.12,r:.12,t:.42,b:0,disc:!0},half:{ar:1.12,unit:2.08,cy:-.46,l:.24,r:.24,t:.26,b:0,fade:.08,wide:{l:.36,r:.36,t:.38}},three:{ar:198/112,unit:3.05,cy:-1.62,l:.12,r:.12,t:.14,b:0,fade:.07},full:{ar:198/112,unit:4.5,cy:-2.95,l:.1,r:.1,t:.1,b:.03},pawn:{ar:198/112,unit:4.7,cy:-2.75,l:.1,r:.1,t:.1,b:.03,chibi:1.75}},la=(s,t)=>{let e=ca[s];return e.wide&&!["idle","thinking","sad","nervous","lookL","lookR"].includes(t)?{...e,...e.wide}:e},DS=".seat-av, .pill-av, .cn-av, .dock-av, .base-av, .lu-fig, .profile-avatar, .pawn, .bc-dealer, .xd-dfig, .tl-me-av, .pk-me-av",NS=".seat-av, .pill-av, .cn-av, .oq-hud, .tl-me-av, .pk-me-av",US={idle:1,sad:1,smug:1,thinking:1,pass:1,fidget:1,talk:1,lookL:1,lookR:1};function FS(s,t,e=IS){return Math.max(12,Math.min(s,Math.floor(e/t)))}function lm(s,t){s.shadowMap.enabled=!0,s.shadowMap.type=Cs,s.toneMapping=Go,s.toneMappingExposure=1;let e=new Pr(s);t.environment=e.fromScene(new Vc,.04).texture,t.environmentIntensity=.42,e.dispose(),t.add(new ki(16774378,9071218,.62));let n=new ii(16773346,1.6);n.position.set(-3.2,4.6,7.5),n.castShadow=!0,n.shadow.mapSize.set(640,640),n.shadow.bias=-.001,n.shadow.normalBias=.045,n.shadow.radius=5,Object.assign(n.shadow.camera,{left:-4,right:4,top:4,bottom:-7,near:1,far:22}),t.add(n),t.userData.key=n;let i=new ii(16763034,1.9);i.position.set(4,2.8,-4),t.add(i);let r=new ii(11127551,.8);r.position.set(-4,1.5,-3.5),t.add(r)}function OS(s,t){let e=s.length-1;for(;e>0&&s[e]>t;)e--;let n=e+1<s.length?s[e+1]:1;return e+Math.min(.999,(t-s[e])/(n-s[e]||1))}var ha=class{constructor(t){this.o=t,this.A=t.Avatar;let e=this.renderer=new Ti({alpha:!0,antialias:!0,powerPreference:"default"});e.setPixelRatio(1),e.setClearColor(0,0),e.autoClear=!1,e.domElement.addEventListener("webglcontextlost",()=>{this.stop(),t.onLost&&t.onLost()}),this.gw=0,this.gh=0;let n=this.scene=new Cn;lm(e,n),this.turn=new ke,n.add(this.turn),this.cam=new Xe(cm,1,.5,60),this.chars=new Map,this.sheets=new Map,this.jobs=[],this.on=new Map,this.live=document.getElementsByClassName("c3d"),this.raf=0,this.gap=0,this.nextBake=0,this.gone=new Set,this.sumDt=0,this.cntDt=0,this.ema=16,this.last=0,this.calm=!1,this._tick=this._tick.bind(this),this.lv=window.C3D_LIVE!==0&&!/[?&]nv=quay\b/.test(location.search),this.gov=new Zc(Vs||matchMedia("(pointer: coarse)").matches?1:0),this.slots=[],this.maxSlots=om,this.nextSlot=this.shots=0,this.setupLook=lm,this.clips=$c,this.viewOf=la,this.make=[],this.gid=this.scanNo=this.quiet=this.js=this.wt=this.wn=0,this.io=new IntersectionObserver(i=>{for(let r of i){let o=this.on.get(r.target);o&&(o.away=!r.isIntersecting)}this.wake()},{rootMargin:"60px"}),fetch(t.model||"models/human.bin").then(i=>{if(!i.ok)throw new Error("HTTP "+i.status);return i.arrayBuffer()}).then(i=>{this.H=rm(i),this.wake()}).catch(i=>{this.dead||(console.warn("Kh\xF4ng t\u1EA3i \u0111\u01B0\u1EE3c l\u01B0\u1EDBi nh\xE2n v\u1EADt:",i),t.onLost&&t.onLost())}),this.mo=new MutationObserver(i=>{for(let r of i)r.type==="attributes"&&this._swap(r.target);this.scan()}),this.mo.observe(document.body,{childList:!0,subtree:!0,attributes:!0,attributeFilter:["data-av3"]}),this.scan()}stop(){this.mo.disconnect(),this.io.disconnect(),cancelAnimationFrame(this.raf),this.raf=0,this.dead=!0;for(let t of this.sheets.values())t.canvas.width=0;for(let t of this.chars.values())t.dispose();this.on.clear(),this.sheets.clear(),this.chars.clear(),this.jobs=[];for(let t of this.slots)t.dispose();this.slots=[],this.renderer.dispose()}scan(){if(this.dead)return;let t=!1;this.scanNo++;for(let e=0;e<this.live.length;e++){let n=this.live[e];this.on.has(n)||(this._mount(n),t=!0)}t&&this.wake()}wake(){!this.raf&&!this.dead&&(this.raf=requestAnimationFrame(this._tick))}_swap(t){let e=this.on.get(t),n=e&&this.A.info(t.dataset.av3);if(!n||n===e.inf)return;if(!e.inf||n.id!==e.inf.id||!e.L){this.on.delete(t),this._mount(t,e.inf&&n.id===e.inf.id&&e.cv?e:null),this.wake();return}let i=e.emo;e.inf=n,e.emo=n.emotion||"idle",e.t0=performance.now(),e.kind!=="half"&&e.kind!=="three"&&aa.includes(e.emo)&&(e.emo="idle"),e.L.emo!==e.emo&&([...this.on.values()].some(r=>r!==e&&r.L===e.L)&&(e.L={...e.L,gid:0}),this._go(e.L,e.emo,e.t0)),e.kind==="half"&&e.emo==="thinking"&&i!=="thinking"&&(this.upNow={st:e,at:e.t0+350}),n.emotion&&this.o.onEmote&&this.o.onEmote(t,n.emotion),this.wake()}_mount(t,e){let n=this.A.info(t.dataset.av3),i={el:t,inf:n,emo:n&&n.emotion||"idle",t0:performance.now(),frame:"",sheet:null,cv:null},r=e||null;if(e&&!e.liveView&&(i.cv=e.cv,i.g=e.g,i.noLive=e.noLive),n&&!r)for(let o of this.on.values())!o.el.isConnected&&o.cv&&o.inf.id===n.id&&!o.liveView&&!!o.inf.full==!!n.full&&(r=o);this.on.set(t,i),n&&(i.anim=!!t.closest(DS),i.liveView=!!t.closest(".ae-preview"),i.kind=n.full?t.closest(".pawn")?"pawn":i.liveView||t.closest(".bc-dealer, .xd-dfig")?"three":"full":t.closest(NS)?"half":"bust",i.kind!=="half"&&!(this.lv&&i.kind==="three")&&aa.includes(i.emo)&&(i.emo="idle"),i.fid=i.t0+7e3+Math.random()*16e3,r&&(r.kind!==i.kind||!i.anim)&&(r=null),this._isLive(i)?this._liveMount(i):(i.liveView||!this._ready(i,r))&&(i.liveView&&this.lastLive?(t.appendChild(this.lastLive),i.ghost=this.lastLive,this.lastLive=null):i.cv||t.replaceChildren(this.A.node(t.dataset.av3))),i.kind==="half"&&i.emo==="thinking"&&!(r&&r.emo==="thinking")&&(this.upNow={st:i,at:i.t0+350}),n.emotion&&this.o.onEmote&&this.o.onEmote(t,n.emotion))}_beside(t,e){let n=t.el.getBoundingClientRect().left;for(let i of this.on.values())if(i!==t&&i.kind==="half"&&i.vis&&(i.el.getBoundingClientRect().left-n)*e>=40)return!0;return!1}_glance(t){let{st:e}=this.upNow;if(this.upNow=null,this.calm||!e.el.isConnected)return;let n=e.el.getBoundingClientRect().left;for(let i of this.on.values()){if(i===e||i.kind!=="half"||!i.vis||!(i.cur||i.L)||i.emo!=="idle"||(i.L?i.L.emo:i.cur.s.emo)!=="idle"||Math.random()<.3)continue;let r=n-i.el.getBoundingClientRect().left;if(Math.abs(r)<40)continue;if(i.L){i.L.look={emo:r<0?"lookL":"lookR",at:t+Math.random()*500};continue}let o=this._sheet(i,r<0?"lookL":"lookR",!0);o&&o.done>=o.tot&&(i.look={s:o,at:t+Math.random()*500})}}_sheet(t,e,n){t.w||(t.w=t.el.offsetWidth);let i=t.w;if(!i)return null;let r=la(t.kind,e),o=Math.min(window.devicePixelRatio||1,Vs||i>130?2:3),a=Math.max(24,Math.round(i*o)),l=Math.round(a*(1+r.l+r.r)),c=Math.round(a*r.ar*(1+r.t+r.b)),h=t.inf,u=[h.id,t.kind,a,h.ring||"",h.noBg?1:0,t.anim?"a":"s"].join("|"),d=u+"|"+e,f=this.sheets.get(d);if(!f&&!n){let p=$c[e]||$c.idle,x=t.anim&&p.in?Vs?5:p.in:0,m=t.anim?FS(p.n,l*c*4):1,g=m+x,v=Math.min(g,Math.max(1,Math.floor(4096/l)),Math.ceil(Math.sqrt(g*c/l))),b=document.createElement("canvas");b.width=b.height=1,f={id:d,base:u,inf:h,kind:t.kind,emo:e,px:a,fw:l,fh:c,n:m,ni:x,tot:g,cols:v,ms:p.ms,once:!!p.once,canvas:b,g:b.getContext("2d"),done:0,bytes:0,est:v*l*Math.ceil(g/v)*c*4,seen:!0},this.sheets.set(d,f),this.jobs.push(f)}return f}_ready(t,e){let n=t.sheet||(t.sheet=this._sheet(t,t.emo));if(!n)return!1;let i=n.used=performance.now();e&&(t.old=e),e=t.old;let r=n.done>=n.tot;if(e&&e.cur&&e.cur.s===n&&!n.once)return t.cur=e.cur,t.fid=e.fid,t.look=e.look,t.old=null,this._paint(t,i),!0;let o=n.ni&&n.emo!=="thinking"&&n.done;if(e&&!r&&e.cur&&!o){if(!t.cur){let l=this._sheet(t,"idle",!0);t.cur=!e.cur.s.once||!l||l.done<l.tot?e.cur:{s:l,t0:i,seg:"loop"}}if(t.cur.s.emo!==t.emo)return this._paint(t,i),!1}if(!n.done)return!1;if(t.cur&&t.cur.s===n)return!0;let a=t.cur&&t.cv?t:e&&e.cv&&e.cur?e:null;if(t.old=null,a&&(r||o)){let l=a.cur,c=l.s;t.emo==="idle"&&c.ni&&c.done>=c.tot&&l.seg!=="out"?(t.cur={s:c,t0:i,seg:"out",next:n},l.seg!=="in"&&this._ghost(t,a,i,110)):(t.cur={s:n,t0:i,seg:n.ni&&r?"in":"loop"},this._ghost(t,a,i,130))}else t.cur={s:n,t0:n.emo==="idle"?i-this._phase(t)*n.ms:i,seg:"loop"};return this._paint(t,i),!0}_ghost(t,e,n,i){let r=document.createElement("canvas");r.width=e.cv.width,r.height=e.cv.height,r.getContext("2d").drawImage(e.cv,0,0),t.gh={cv:r,V:e.view,t0:n,ms:i}}_frame(t,e){let n=t.cur,i=e-n.t0;if(n.seg==="in"){if(i<Sd)return{s:n.s,a:n.s.n+i/Sd*n.s.ni};n.seg="loop",n.t0+=Sd,i=e-n.t0}if(n.seg==="out"){if(i<bd)return{s:n.s,a:n.s.n+(1-i/bd)*(n.s.ni-.01)};n=t.cur={s:n.next,t0:n.t0+bd,seg:"loop"},i=e-n.t0}let r=n.s;if(r.n===1)return{s:r,a:0};if(r.done<r.tot)return r.emo!=="idle"&&(n.t0=e),{s:r,a:0};if(r.once&&i>=r.ms){let o=this._sheet(t,"idle");return!o||o.done<o.tot?(o&&(o.used=e),{s:r,a:r.n-.01}):(t.cur={s:o,t0:e,seg:"loop"},t.fid=e+9e3+Math.random()*18e3,{s:o,a:0})}if(t.look&&e>t.look.at){let o=t.look.s;if(t.look=null,r.emo==="idle"&&t.emo==="idle"&&t.cv&&this.sheets.has(o.id))return o.used=e,this._ghost(t,t,e,160),t.cur={s:o,t0:e,seg:"loop"},{s:o,a:0}}if(r.emo==="idle"&&t.emo==="idle"&&e>t.fid&&!this.calm){let o=Math.floor(i/r.ms);if(n.lap!==void 0&&o>n.lap){let a=this._sheet(t,"fidget",!0);if(n.lap=o,a&&a.done>=a.tot)return a.used=e,t.cur={s:a,t0:e,seg:"loop"},{s:a,a:0};t.fid=e+5e3}n.lap=o}else r.emo==="idle"&&(n.lap=Math.floor(i/r.ms));return{s:r,a:OS(r.at,r.once?Math.min(.999,i/r.ms):i/r.ms%1)}}_paint(t,e){let{s:n,a:i}=this._frame(t,e);n.used=e,t.cv||(t.cv=document.createElement("canvas"),t.g=t.cv.getContext("2d"),t.el.replaceChildren(t.cv)),t.shown!==n.id&&(t.shown=n.id,t.view=la(n.kind,n.emo),t.px=n.px,(t.cv.width!==n.fw||t.cv.height!==n.fh)&&(t.cv.width=n.fw,t.cv.height=n.fh),this._place(t.cv,n.kind,n.emo),t.frame="");let r=Math.min(n.tot-1,Math.floor(i)),o=(US[n.emo]||r>=n.n)&&n.done>=n.tot&&n.n>1?Math.round((i-Math.floor(i))*4)/4:0,a=t.gh,l=a?1-(e-a.t0)/a.ms:0;a&&l<=0&&(t.gh=null,t.frame="");let c=`${r}:${o}`;if(c===t.frame&&!t.gh)return;t.frame=c;let h=t.g,u=d=>h.drawImage(n.canvas,d%n.cols*n.fw,Math.floor(d/n.cols)*n.fh,n.fw,n.fh,0,0,n.fw,n.fh);if(h.clearRect(0,0,n.fw,n.fh),u(r),o&&(h.globalAlpha=o,u(r>=n.n-1&&(r===n.tot-1||r===n.n-1)?n.once?r:0:r+1),h.globalAlpha=1),t.gh){let d=t.view,f=a.V,p=d.ar;h.globalAlpha=Math.min(1,l),h.drawImage(a.cv,(d.l-f.l)*n.px,(d.t-f.t)*n.px*p),h.globalAlpha=1}}_place(t,e,n){let i=la(e,n);t.className="c3d-cv",t.style.cssText=`left:${-i.l*100}%;top:${-i.t*100}%;width:${(1+i.l+i.r)*100}%;height:${(1+i.t+i.b)*100}%`}_drop(t){t.canvas.width=0,this.sheets.delete(t.id),this.jobs=this.jobs.filter(e=>e!==t);for(let e of this.on.values())(e.sheet===t||e.cur&&(e.cur.s===t||e.cur.next===t))&&(e.sheet=e.cur=e.old=null,e.shown=e.frame="",e.still=!1)}_evict(){let t=0;for(let n of this.sheets.values())t+=n.bytes;if(t<Jc)return;let e=new Set([...this.on.values()].flatMap(n=>[n.sheet,n.cur&&n.cur.s,n.cur&&n.cur.next]));for(let n of[...this.sheets.values()].sort((i,r)=>(i.used||0)-(r.used||0))){if(t<Jc*.7)break;e.has(n)||!n.used||!n.bytes||(this.gone.add(n.id),t-=n.bytes,n.canvas.width=0,this.sheets.delete(n.id),this.jobs=this.jobs.filter(i=>i!==n))}}_tick(t){if(this.raf=0,this.dead)return;let e=Math.min(200,t-(this.last||t));this.last=t,e&&(this.ema+=(e-this.ema)*.02),e&&(this.sumDt+=e,this.cntDt++),this.ema>34&&!this.jobs.length?this.calm=!0:this.ema<22&&(this.calm=!1);let n=!1,i=[],r=t-(this.lookAt||0)>500;if(r){this.lookAt=t;for(let o of this.sheets.values())o.seen=!1;this.bases=new Set}for(let[o,a]of this.on){if(!o.isConnected){this._unmount(a),this.io.unobserve(o),this.on.delete(o);continue}if(a.inf){if(r||a.vis===void 0){let l=o.offsetWidth;a.vis=l>0,a.L&&l&&(a.w=l)}if(r&&a.vis&&a.sheet&&this.bases.add(a.sheet.base),!a.vis){a.wait=!0,a.slot&&this._free(a);continue}if(a.wait=!1,a.liveView){this._liveFrame(a,t),n=!0;continue}if(this._isLive(a)){a.L||this._liveMount(a),a.away||(i.push(a),n=!0);continue}if(!a.cur||a.sheet!==a.cur.s&&a.old){n=!0,!this._ready(a)&&a.cur&&a.cv&&this._paint(a,t);continue}if(!a.anim){a.cur.s.done&&!a.still&&(a.still=!0,this._paint(a,t));continue}n=!0,!(this.calm&&a.cur.s.emo==="idle"&&!a.gh&&t-(a.pt||0)<110)&&(a.pt=t,this._paint(a,t))}}if(this.make.length&&(this._making(),n=!0),i.length&&this._liveTick(i,t,e),this.upNow&&performance.now()>this.upNow.at&&this._glance(performance.now()),r){for(let o of this.sheets.values())o.seen=this.bases.has(o.base);this._warm()}this._bake(),this.jobs.some(o=>o.seen)&&(n=!0),n?this.wake():[...this.on.values()].some(o=>o.wait)&&(clearTimeout(this.tm),this.tm=setTimeout(()=>this.wake(),400))}_warm(){if(this.lv||this.calm||this.gap>400||!this.H||this.jobs.some(e=>e.seen))return;let t=0;for(let e of this.sheets.values())t+=e.bytes;for(let e of PS())for(let n of this.on.values()){if(!n.vis||!n.anim||!n.cur||n.kind!=="half"&&!(n.kind==="full"&&e==="fidget"&&!Vs)||this._sheet(n,e,!0)||e.startsWith("look")&&!this._beside(n,e==="lookL"?-1:1))continue;let i=n.sheet.base+"|"+e;if(this.gone.has(i))continue;let r=this._sheet(n,e);if(r){r.used=performance.now();for(let o of[...this.sheets.values()].sort((a,l)=>(a.used||0)-(l.used||0))){if(t+r.est<=Jc*.8)break;o===r||this.bases.has(o.base)||!o.bytes||(t-=o.bytes,this._drop(o))}t+r.est>Jc*.8&&(this.sheets.delete(r.id),this.jobs.pop(),this.gone.add(i));return}}}_phase(t){if(t.ph===void 0){let e=0;for(let n of t.inf.id)e=(e*31+n.charCodeAt(0))%997;t.ph=t.emo==="idle"?e/997:0}return t.ph}_pick(){let t=new Map;for(let i of this.on.values())i.vis!==!1&&i.sheet&&i.sheet.done<i.sheet.tot&&t.set(i.sheet,Math.max(t.get(i.sheet)||0,!i.cv&&!i.sheet.done?4:!i.sheet.done&&i.sheet.ni&&i.emo!=="thinking"?3.95:2));let e=null,n=-1;for(let i of this.jobs){if(!i.seen)continue;let r=(i.emo==="idle"&&!(t.get(i)>3)?3:t.get(i)||0)+i.done/i.tot*.9;r>n&&(n=r,e=i)}return e}_bake(){let t=performance.now();if(this.H){if(t<this.nextBake){let e=!1;for(let n of this.on.values())n.vis&&n.cur&&n.sheet&&!n.sheet.done&&n.sheet.ni&&n.emo!=="thinking"&&(e=!0);if(!e)return}if(this.cntDt&&this.jobs.length){let e=this.sumDt/this.cntDt;this.gap=window.C3D_RUSH?0:e>26?Math.min(2500,this.gap*1.6+40):this.gap*.75,this.gap<12&&(this.gap=0),this.sumDt=this.cntDt=0}for(;this.jobs.length;){let e=this._pick();if(!e)return;let n=this._char(e.inf);if(!n.ready){this.jobs.length>1&&this.jobs.push(this.jobs.splice(this.jobs.indexOf(e),1)[0]);return}if(e.bytes||(e.canvas.width=e.cols*e.fw,e.canvas.height=Math.ceil(e.tot/e.cols)*e.fh,e.bytes=e.canvas.width*e.canvas.height*4,this._evict()),this._render(n,e.kind,e.emo,e.n===1?.12:e.done>=e.n?(e.done-e.n)/e.ni-1:(e.at||(e.at=n.times(e.emo,e.n)))[e.done],e.fw,e.fh),this._compose(e.g,e.done%e.cols*e.fw,Math.floor(e.done/e.cols)*e.fh,e),++e.done>=e.tot&&this.jobs.splice(this.jobs.indexOf(e),1),performance.now()-t>6||this.gap){this.nextBake=performance.now()+this.gap;return}}}}_char(t,e){let n=this.chars.get(t.id);if(n)this.chars.delete(t.id);else if(n=new Yc(t.c,this.A,this.H,!0),this.make.push(n),this.chars.size>11){let[i,r]=this.chars.entries().next().value;r.gone=!0,r.dispose(),this.chars.delete(i)}if(n.built&&!e&&!n.asked){n.asked=!0;let i=()=>{n.ready=!0,this.wake()};this.renderer.compileAsync(n.root,this.cam,this.scene).then(i,i)}return this.chars.set(t.id,n),n}_making(){let t=performance.now();for(this.quiet=Math.max(this.quiet,t+500);this.make.length&&performance.now()-t<4;){let e=this.make[0];if(e.gone){this.make.shift();continue}if(!e.step()){this.make.shift(),e.built=!0,this.wake();return}}}_render(t,e,n,i,r,o,a=0){let l=this.renderer;(r>this.gw||o>this.gh)&&(this.gw=Math.max(this.gw,r),this.gh=Math.max(this.gh,o),l.setSize(this.gw,this.gh,!1));let c=la(e,n);t.chibi=c.chibi||1,t.pose(n,i),this._shoot(t,c,r,o,0,0,a)}_shoot(t,e,n,i,r,o,a=0,l=this){let c=l.renderer,h=this.cam;t.skel.frame=-1;for(let v of t.low)v.visible=e.unit>2.5;(l.turn.children.length!==1||l.turn.children[0]!==t.root)&&(l.turn.clear(),l.turn.add(t.root)),l.turn.rotation.y=a;let u=e.unit*e.ar,d=u*(1+e.t+e.b)/2,f=e.cy+u*(e.t-e.b)/2,p=e.unit*(e.r-e.l)/2,x=d/LS;h.aspect=n/i,h.position.set(p,f+x*.045,x),h.lookAt(p,f,0),h.updateProjectionMatrix();let m=l.scene.userData.key,g=e.unit<3;m&&l.near!==g&&(l.near=g,Object.assign(m.shadow.camera,g?{left:-2.1,right:2.1,top:2.2,bottom:-3}:{left:-4,right:4,top:4,bottom:-7}),m.shadow.camera.updateProjectionMatrix()),c.setScissorTest(!0),c.setViewport(r,o,n,i),c.setScissor(r,o,n,i),c.clear(),c.render(l.scene,h)}_compose(t,e,n,i){let{fw:r,fh:o,px:a}=i,l=this.renderer.domElement,c=this.gh-o;if(t.save(),t.beginPath(),t.rect(e,n,r,o),t.clip(),ca[i.kind].disc){let h=e+r/2,u=n+o-a/2,d=a/2;if(!i.inf.noBg){let f=this.A.BG[i.inf.c.bg],p=t.createRadialGradient(h-d*.3,u-d*.45,d*.1,h,u,d);p.addColorStop(0,"#ffffff"),p.addColorStop(.35,f),p.addColorStop(.82,f),p.addColorStop(1,"rgba(40,20,20,.55)"),t.beginPath(),t.arc(h,u,d,0,7),t.fillStyle=f,t.fill(),t.fillStyle=p,t.fill()}i.inf.ring&&(t.beginPath(),t.arc(h,u,d*.945,0,7),t.lineWidth=d*.11,t.strokeStyle=i.inf.ring,t.stroke()),t.beginPath(),t.moveTo(e,n),t.lineTo(e+r,n),t.lineTo(e+r,u),t.lineTo(h+d,u),t.arc(h,u,d,0,Math.PI),t.lineTo(e,u),t.closePath(),t.clip()}t.drawImage(l,0,c,r,o,e,n,r,o),this._edges(t,e,n,r,o,i.kind,ca[i.kind].fade),t.restore()}_edges(t,e,n,i,r,o,a){if(this._fade(t,e,n,i,r,a),o==="half")for(let l of[0,1]){let c=i*.07,h=t.createLinearGradient(l?e+i:e,0,l?e+i-c:e+c,0);h.addColorStop(0,"rgba(0,0,0,1)"),h.addColorStop(1,"rgba(0,0,0,0)"),t.globalCompositeOperation="destination-out",t.fillStyle=h,t.fillRect(l?e+i-c:e,n,c,r),t.globalCompositeOperation="source-over"}}_fade(t,e,n,i,r,o){if(!o)return;let a=r*o,l=t.createLinearGradient(0,n+r-a,0,n+r);l.addColorStop(0,"rgba(0,0,0,0)"),l.addColorStop(1,"rgba(0,0,0,1)"),t.globalCompositeOperation="destination-out",t.fillStyle=l,t.fillRect(e,n+r-a,i,a),t.globalCompositeOperation="source-over"}_liveFrame(t,e){if(t.el.offsetWidth===0||!this.H||t.lastT&&e-t.lastT<30)return;if(t.lastT=e,!t.cv){let a=ca[t.kind],l=Math.round(t.el.offsetWidth*Math.min(2,window.devicePixelRatio||1)),c=t.cv=document.createElement("canvas");c.width=Math.round(l*(1+a.l+a.r)),c.height=Math.round(l*a.ar*(1+a.t+a.b)),this._place(c,t.kind),t.g=c.getContext("2d"),t.el.replaceChildren(c),this.spin=this.spin||{yaw:0,v:0},c.style.touchAction="pan-y",c.style.pointerEvents="auto",c.style.cursor="grab",c.onpointerdown=h=>{this.spin.x=h.clientX,c.setPointerCapture(h.pointerId)},c.onpointermove=h=>{if(this.spin.x==null)return;let u=h.clientX-this.spin.x;this.spin.x=h.clientX,this.spin.yaw+=u*.022,this.spin.v=u*.022},c.onpointerup=c.onpointercancel=()=>{this.spin.x=null}}let n=this.spin;if(n.x==null){n.yaw+=n.v,n.v*=.93;let a=Math.round(n.yaw/(Math.PI*2))*Math.PI*2;Math.abs(n.v)<.01&&(n.yaw+=(a-n.yaw)*.05)}let i=t.cv.width,r=t.cv.height,o=this._char(t.inf);o.ready&&(this._render(o,t.kind,"idle",e/$c.idle.ms%1,i,r,n.yaw),t.g.clearRect(0,0,i,r),t.g.drawImage(this.renderer.domElement,0,this.gh-r,i,r,0,0,i,r),this._fade(t.g,0,0,i,r,ca[t.kind].fade))}_unmount(t){t.slot&&this._free(t),t.liveView&&t.cv&&(this.lastLive=t.cv)}debug(){return{slots:this.slots.length,lost:this.lost||0,shots:this.shots,live:this.lv?this.gov.tier:-1,moves:[...this.on.values()].filter(t=>t.L).map(t=>t.kind+" "+t.L.emo),todo:this.jobs.filter(t=>t.seen).map(t=>`${t.kind} ${t.emo} ${t.fw}x${t.fh} ${t.done}/${t.tot}`),gap:Math.round(this.gap),on:this.on.size,shown:[...this.on.values()].filter(t=>t.cv).length,jobs:this.jobs.length,sheets:this.sheets.size,mb:Math.round([...this.sheets.values()].reduce((t,e)=>t+e.bytes,0)/1e5)/10,calm:this.calm,now:[...this.on.values()].filter(t=>t.cur&&t.anim&&t.vis).map(t=>`${t.kind} ${t.emo}>${t.cur.s.emo}:${t.cur.seg}${t.gh?"+":""}`)}}};Object.assign(ha.prototype,am);function BS(s,t={}){let e=new Fc(s,{tier:t.tier||0,onSlow:t.onSlow});e.useTicker(wn);let n=new Oc(e,wn);return n.onImpact=(i,r)=>{if(!window.FX||!window.FX.impact)return;let o=s.getBoundingClientRect();window.FX.impact({left:o.left+i.x-i.w/2,top:o.top+i.y-i.w*.7,width:i.w,height:i.w*1.4},r,{red:r>.7})},wn.globalTimeline.timeScale(t.slow?1/t.slow:1),document.fonts&&document.fonts.load&&Promise.all([document.fonts.load('800 40px "Playfair Display"'),document.fonts.load('40px "Playfair Display"')]).then(()=>e.redrawAtlas()).catch(()=>{}),{sync(i,r){let o=W0(i);if(!o)return!1;let a=document.documentElement.classList.contains("big-mode");return a!==e.big&&(e.big=a,e.redrawAtlas()),n.sync(o,r||{}),!0},hover(i){n.hover(i)},fx(i,r){i==="win"?n.win(r):i==="chop"?n.chop():i==="lose"?n.lose(r):i==="fly"&&r&&n.flight(r.from,r.to,r.delay)},setSlow(i){wn.globalTimeline.timeScale(i?1/i:1)},clear(){n.clearAll(),e.ambient=!1,e.requestRender()},tier(){return cs[e.tierIdx].name},degrade(){let i=e.degrade();return e.requestRender(),i},debug(){return n.debug()},destroy(){n.clearAll(),e.dispose()}}}function kS(s={}){return new zc(wn,{dpr:s.lite?1.25:1.75,shadows:!s.lite,onLost:s.onLost})}function zS(s){return new ha(s)}window.Table3DEngine={create:BS,createDice:kS,createChars:zS,version:3};})();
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
