// Tự động tạo bằng scripts/build-3d.js từ src/table3d/ — đừng sửa tay. Gồm Three.js (MIT) và GSAP (giấy phép "Standard no-charge").
(()=>{function Ti(s){if(s===void 0)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return s}function Bd(s,t){s.prototype=Object.create(t.prototype),s.prototype.constructor=s,s.__proto__=t}var Gs={autoSleep:120,force3D:"auto",nullTargetWarn:1,units:{lineHeight:""}},Gr={duration:.5,overwrite:!1,delay:0},lh,je,Ee,Dn=1e8,ge=1/Dn,th=Math.PI*2,cm=th/4,hm=0,kd=Math.sqrt,um=Math.cos,dm=Math.sin,on=function(t){return typeof t=="string"},Oe=function(t){return typeof t=="function"},Ai=function(t){return typeof t=="number"},zd=function(t){return typeof t>"u"},oi=function(t){return typeof t=="object"},_n=function(t){return t!==!1},ch=function(){return typeof window<"u"},ca=function(t){return Oe(t)||on(t)},Vd=typeof ArrayBuffer=="function"&&ArrayBuffer.isView||function(){},rn=Array.isArray,fm=/random\([^)]+\)/g,pm=/,\s*/g,Pd=/(?:-?\.?\d|\.)+/gi,mm=/[-+=.]*\d+[.e\-+]*\d*[e\-+]*\d*/g,Gd=/[-+=.]*\d+[.e-]*\d*[a-z%]*/g,Yc=/[-+=.]*\d+\.?\d*(?:e-|e\+)?\d*/gi,gm=/[+-]=-?[.\d]+/,_m=/[^,'"\[\]\s]+/gi,xm=/^[+\-=e\s\d]*\d+[.\d]*([a-z]*|%)\s*$/i,Pe,si,eh,hh,Sn={},fa={},Hd,Wd=function(t){return(fa=Hs(t,Sn))&&wn},Xd=function(t,e){return console.warn("Invalid property",t,"set to",e,"Missing plugin? gsap.registerPlugin()")},Hr=function(t,e){return!e&&console.warn(t)},qd=function(t,e){return t&&(Sn[t]=e)&&fa&&(fa[t]=e)||Sn},Wr=function(){return 0},vm={suppressEvents:!0,isStart:!0,kill:!1},ha={suppressEvents:!0,kill:!1},ym={suppressEvents:!0},uh={},Gi=[],nh={},Yd,Ln={},Zc={},Id=30,ua=[],dh="",fh=function(t){var e=t[0],n,i;if(oi(e)||Oe(e)||(t=[t]),!(n=(e._gsap||{}).harness)){for(i=ua.length;i--&&!ua[i].targetTest(e););n=ua[i]}for(i=t.length;i--;)t[i]&&(t[i]._gsap||(t[i]._gsap=new Zm(t[i],n)))||t.splice(i,1);return t},Br=function(t){return t._gsap||fh(Nn(t))[0]._gsap},Mm=function(t,e,n){return(n=t[e])&&Oe(n)?t[e]():zd(n)&&t.getAttribute&&t.getAttribute(e)||n},Ei=function(t,e){return(t=t.split(",")).forEach(e)||t},Sm=function(t){return Math.round(t*1e5)/1e5||0},Re=function(t){return Math.round(t*1e7)/1e7||0},Zd=function(t,e){var n=e.charAt(0),i=parseFloat(e.substr(2));return t=parseFloat(t),n==="+"?t+i:n==="-"?t-i:n==="*"?t*i:t/i},bm=function(t,e){for(var n=e.length,i=0;t.indexOf(e[i])<0&&++i<n;);return i<n},pa=function(){var t=Gi.length,e=Gi.slice(0),n,i;for(nh={},Gi.length=0,n=0;n<t;n++)i=e[n],i&&i._lazy&&(i.render(i._lazy[0],i._lazy[1],!0)._lazy=0)},ph=function(t){return!!(t._initted||t._startAt||t.add)},$d=function(t,e,n,i){Gi.length&&!je&&pa(),t.render(e,n,i||!!(je&&e<0&&ph(t))),Gi.length&&!je&&pa()},Jd=function(t){var e=parseFloat(t);return(e||e===0)&&(t+"").match(_m).length<2?e:on(t)?t.trim():t},Kd=function(t){return t},bn=function(t,e){for(var n in e)n in t||(t[n]=e[n]);return t},wm=function(t){return function(e,n){for(var i in n)i in e||i==="duration"&&t||i==="ease"||(e[i]=n[i])}},Hs=function(t,e){for(var n in e)t[n]=e[n];return t},Ld=function s(t,e){for(var n in e)n!=="__proto__"&&n!=="constructor"&&n!=="prototype"&&(t[n]=oi(e[n])?s(t[n]||(t[n]={}),e[n]):e[n]);return t},ma=function(t,e){var n={},i;for(i in t)i in e||(n[i]=t[i]);return n},kr=function(t){var e=t.parent||Pe,n=t.keyframes?wm(rn(t.keyframes)):bn;if(_n(t.inherit))for(;e;)n(t,e.vars.defaults),e=e.parent||e._dp;return t},Tm=function(t,e){for(var n=t.length,i=n===e.length;i&&n--&&t[n]===e[n];);return n<0},Qd=function(t,e,n,i,r){n===void 0&&(n="_first"),i===void 0&&(i="_last");var o=t[i],a;if(r)for(a=e[r];o&&o[r]>a;)o=o._prev;return o?(e._next=o._next,o._next=e):(e._next=t[n],t[n]=e),e._next?e._next._prev=e:t[i]=e,e._prev=o,e.parent=e._dp=t,e},ya=function(t,e,n,i){n===void 0&&(n="_first"),i===void 0&&(i="_last");var r=e._prev,o=e._next;r?r._next=o:t[n]===e&&(t[n]=o),o?o._prev=r:t[i]===e&&(t[i]=r),e._next=e._prev=e.parent=null},Hi=function(t,e){t.parent&&(!e||t.parent.autoRemoveChildren)&&t.parent.remove&&t.parent.remove(t),t._act=0},ps=function(t,e){if(t&&(!e||e._end>t._dur||e._start<0))for(var n=t;n;)n._dirty=1,n=n.parent;return t},Am=function(t){for(var e=t.parent;e&&e.parent;)e._dirty=1,e.totalDuration(),e=e.parent;return t},ih=function(t,e,n,i){return t._startAt&&(je?t._startAt.revert(ha):t.vars.immediateRender&&!t.vars.autoRevert||t._startAt.render(e,!0,i))},Em=function s(t){return!t||t._ts&&s(t.parent)},Dd=function(t){return t._repeat?Ws(t._tTime,t=t.duration()+t._rDelay)*t:0},Ws=function(t,e){var n=Math.floor(t=Re(t/e));return t&&n===t?n-1:n},ga=function(t,e){return(t-e._start)*e._ts+(e._ts>=0?0:e._dirty?e.totalDuration():e._tDur)},Ma=function(t){return t._end=Re(t._start+(t._tDur/Math.abs(t._ts||t._rts||ge)||0))},Sa=function(t,e){var n=t._dp;return n&&n.smoothChildTiming&&t._ts&&(t._start=Re(n._time-(t._ts>0?e/t._ts:((t._dirty?t.totalDuration():t._tDur)-e)/-t._ts)),Ma(t),n._dirty||ps(n,t)),t},jd=function(t,e){var n;if((e._time||!e._dur&&e._initted||e._start<t._time&&(e._dur||!e.add))&&(n=ga(t.rawTime(),e),(!e._dur||Zr(0,e.totalDuration(),n)-e._tTime>ge)&&e.render(n,!0)),ps(t,e)._dp&&t._initted&&t._time>=t._dur&&t._ts){if(t._dur<t.duration())for(n=t;n._dp;)n.rawTime()>=0&&n.totalTime(n._tTime),n=n._dp;t._zTime=-ge}},ri=function(t,e,n,i){return e.parent&&Hi(e),e._start=Re((Ai(n)?n:!n&&_a(e)&&(!t._last||t._last._start>=t._time)?t._last?t._last._start:t._time:n||t!==Pe?In(t,n,e):t._time)+e._delay),e._end=Re(e._start+(e.totalDuration()/Math.abs(e.timeScale())||0)),Qd(t,e,"_first","_last",t._sort?"_start":0),_a(e)||(t._recent=e),i||jd(t,e),t._ts<0&&Sa(t,t._tTime),t},tf=function(t,e){return(Sn.ScrollTrigger||Xd("scrollTrigger",e))&&Sn.ScrollTrigger.create(e,t)},ef=function(t,e,n,i,r){if(_h(t,e,r),!t._initted)return 1;if(!n&&t._pt&&!je&&(t._dur&&t.vars.lazy!==!1||!t._dur&&t.vars.lazy)&&Yd!==Hn.frame)return Gi.push(t),t._lazy=[r,i],1},Cm=function s(t){var e=t.parent;return e&&e._ts&&e._initted&&!e._lock&&(e.rawTime()<0||s(e))},_a=function(t){var e=t.data;return e==="isFromStart"||e==="isStart"},Rm=function(t,e,n,i){var r=t.ratio,o=e<0||!e&&(!t._start&&Cm(t)&&!(!t._initted&&_a(t))||(t._ts<0||t._dp._ts<0)&&!_a(t))?0:1,a=t._rDelay,c=0,l,h,u;if(a&&t._repeat&&(c=Zr(0,t._tDur,e),h=Ws(c,a),t._yoyo&&h&1&&(o=1-o),h!==Ws(t._tTime,a)&&(r=1-o,t.vars.repeatRefresh&&t._initted&&t.invalidate())),o!==r||je||i||t._zTime===ge||!e&&t._zTime){if(!t._initted&&ef(t,e,i,n,c))return;for(u=t._zTime,t._zTime=e||(n?ge:0),n||(n=e&&!u),t.ratio=o,t._from&&(o=1-o),t._time=0,t._tTime=c,l=t._pt;l;)l.r(o,l.d),l=l._next;e<0&&ih(t,e,n,!0),t._onUpdate&&!n&&Mn(t,"onUpdate"),c&&t._repeat&&!n&&t.parent&&Mn(t,"onRepeat"),(e>=t._tDur||e<0)&&t.ratio===o&&(o&&Hi(t,1),!n&&!je&&(Mn(t,o?"onComplete":"onReverseComplete",!0),t._prom&&t._prom()))}else t._zTime||(t._zTime=e)},Pm=function(t,e,n){var i;if(n>e)for(i=t._first;i&&i._start<=n;){if(i.data==="isPause"&&i._start>e)return i;i=i._next}else for(i=t._last;i&&i._start>=n;){if(i.data==="isPause"&&i._start<e)return i;i=i._prev}},Xs=function(t,e,n,i){var r=t._repeat,o=Re(e)||0,a=t._tTime/t._tDur;return a&&!i&&(t._time*=o/t._dur),t._dur=o,t._tDur=r?r<0?1e10:Re(o*(r+1)+t._rDelay*r):o,a>0&&!i&&Sa(t,t._tTime=t._tDur*a),t.parent&&Ma(t),n||ps(t.parent,t),t},Nd=function(t){return t instanceof gn?ps(t):Xs(t,t._dur)},Im={_start:0,endTime:Wr,totalDuration:Wr},In=function s(t,e,n){var i=t.labels,r=t._recent||Im,o=t.duration()>=Dn?r.endTime(!1):t._dur,a,c,l;return on(e)&&(isNaN(e)||e in i)?(c=e.charAt(0),l=e.substr(-1)==="%",a=e.indexOf("="),c==="<"||c===">"?(a>=0&&(e=e.replace(/=/,"")),(c==="<"?r._start:r.endTime(r._repeat>=0))+(parseFloat(e.substr(1))||0)*(l?(a<0?r:n).totalDuration()/100:1)):a<0?(e in i||(i[e]=o),i[e]):(c=parseFloat(e.charAt(a-1)+e.substr(a+1)),l&&n&&(c=c/100*(rn(n)?n[0]:n).totalDuration()),a>1?s(t,e.substr(0,a-1),n)+c:o+c)):e==null?o:+e},zr=function(t,e,n){var i=Ai(e[1]),r=(i?2:1)+(t<2?0:1),o=e[r],a,c;if(i&&(o.duration=e[1]),o.parent=n,t){for(a=o,c=n;c&&!("immediateRender"in a);)a=c.vars.defaults||{},c=_n(c.vars.inherit)&&c.parent;o.immediateRender=_n(a.immediateRender),t<2?o.runBackwards=1:o.startAt=e[r-1]}return new Ve(e[0],o,e[r+1])},Xi=function(t,e){return t||t===0?e(t):e},Zr=function(t,e,n){return n<t?t:n>e?e:n},Wi=function(t,e){return!on(t)||!(e=xm.exec(t))?"":e[1]},Lm=function(t,e,n){return Xi(n,function(i){return Zr(t,e,i)})},sh=[].slice,nf=function(t,e){return t&&oi(t)&&"length"in t&&(!e&&!t.length||t.length-1 in t&&oi(t[0]))&&!t.nodeType&&t!==si},Dm=function(t,e,n){return n===void 0&&(n=[]),t.forEach(function(i){var r;return on(i)&&!e||nf(i,1)?(r=n).push.apply(r,Nn(i)):n.push(i)})||n},Nn=function(t,e,n){return Ee&&!e&&Ee.selector?Ee.selector(t):on(t)&&!n&&(eh||!qs())?sh.call((e||hh).querySelectorAll(t),0):rn(t)?Dm(t,n):nf(t)?sh.call(t,0):t?[t]:[]},rh=function(t){return t=Nn(t)[0]||Hr("Invalid scope")||{},function(e){var n=t.current||t.nativeElement||t;return Nn(e,n.querySelectorAll?n:n===t?Hr("Invalid scope")||hh.createElement("div"):t)}},sf=function(t){return t.sort(function(){return .5-Math.random()})},rf=function(t){if(Oe(t))return t;var e=oi(t)?t:{each:t},n=ms(e.ease),i=e.from||0,r=parseFloat(e.base)||0,o={},a=i>0&&i<1,c=isNaN(i)||a,l=e.axis,h=i,u=i;return on(i)?h=u={center:.5,edges:.5,end:1}[i]||0:!a&&c&&(h=i[0],u=i[1]),function(d,f,p){var x=(p||e).length,m=o[x],g,v,w,S,M,y,_,b,C;if(!m){if(C=e.grid==="auto"?0:(e.grid||[1,Dn])[1],!C){for(_=-Dn;_<(_=p[C++].getBoundingClientRect().left)&&C<x;);C<x&&C--}for(m=o[x]=[],g=c?Math.min(C,x)*h-.5:i%C,v=C===Dn?0:c?x*u/C-.5:i/C|0,_=0,b=Dn,y=0;y<x;y++)w=y%C-g,S=v-(y/C|0),m[y]=M=l?Math.abs(l==="y"?S:w):kd(w*w+S*S),M>_&&(_=M),M<b&&(b=M);i==="random"&&sf(m),m.max=_-b,m.min=b,m.v=x=(parseFloat(e.amount)||parseFloat(e.each)*(C>x?x-1:l?l==="y"?x/C:C:Math.max(C,x/C))||0)*(i==="edges"?-1:1),m.b=x<0?r-x:r,m.u=Wi(e.amount||e.each)||0,n=n&&x<0?Ym(n):n}return x=(m[d]-m.min)/m.max||0,Re(m.b+(n?n(x):x)*m.v)+m.u}},oh=function(t){var e=Math.pow(10,((t+"").split(".")[1]||"").length);return function(n){var i=Re(Math.round(parseFloat(n)/t)*t*e);return(i-i%1)/e+(Ai(n)?0:Wi(n))}},of=function(t,e){var n=rn(t),i,r;return!n&&oi(t)&&(i=n=t.radius||Dn,t.values?(t=Nn(t.values),(r=!Ai(t[0]))&&(i*=i)):t=oh(t.increment)),Xi(e,n?Oe(t)?function(o){return r=t(o),Math.abs(r-o)<=i?r:o}:function(o){for(var a=parseFloat(r?o.x:o),c=parseFloat(r?o.y:0),l=Dn,h=0,u=t.length,d,f;u--;)r?(d=t[u].x-a,f=t[u].y-c,d=d*d+f*f):d=Math.abs(t[u]-a),d<l&&(l=d,h=u);return h=!i||l<=i?t[h]:o,r||h===o||Ai(o)?h:h+Wi(o)}:oh(t))},af=function(t,e,n,i){return Xi(rn(t)?!e:n===!0?!!(n=0):!i,function(){return rn(t)?t[~~(Math.random()*t.length)]:(n=n||1e-5)&&(i=n<1?Math.pow(10,(n+"").length-2):1)&&Math.floor(Math.round((t-n/2+Math.random()*(e-t+n*.99))/n)*n*i)/i})},Nm=function(){for(var t=arguments.length,e=new Array(t),n=0;n<t;n++)e[n]=arguments[n];return function(i){return e.reduce(function(r,o){return o(r)},i)}},Um=function(t,e){return function(n){return t(parseFloat(n))+(e||Wi(n))}},Fm=function(t,e,n){return cf(t,e,0,1,n)},lf=function(t,e,n){return Xi(n,function(i){return t[~~e(i)]})},Om=function s(t,e,n){var i=e-t;return rn(t)?lf(t,s(0,t.length),e):Xi(n,function(r){return(i+(r-t)%i)%i+t})},Bm=function s(t,e,n){var i=e-t,r=i*2;return rn(t)?lf(t,s(0,t.length-1),e):Xi(n,function(o){return o=(r+(o-t)%r)%r||0,t+(o>i?r-o:o)})},mh=function(t){return t.replace(fm,function(e){var n=e.indexOf("[")+1,i=e.substring(n||7,n?e.indexOf("]"):e.length-1).split(pm);return af(n?i:+i[0],n?0:+i[1],+i[2]||1e-5)})},cf=function(t,e,n,i,r){var o=e-t,a=i-n;return Xi(r,function(c){return n+((c-t)/o*a||0)})},km=function s(t,e,n,i){var r=isNaN(t+e)?0:function(f){return(1-f)*t+f*e};if(!r){var o=on(t),a={},c,l,h,u,d;if(n===!0&&(i=1)&&(n=null),o)t={p:t},e={p:e};else if(rn(t)&&!rn(e)){for(h=[],u=t.length,d=u-2,l=1;l<u;l++)h.push(s(t[l-1],t[l]));u--,r=function(p){p*=u;var x=Math.min(d,~~p);return h[x](p-x)},n=e}else i||(t=Hs(rn(t)?[]:{},t));if(!h){for(c in e)gh.call(a,t,c,"get",e[c]);r=function(p){return vh(p,a)||(o?t.p:t)}}}return Xi(n,r)},Ud=function(t,e,n){var i=t.labels,r=Dn,o,a,c;for(o in i)a=i[o]-e,a<0==!!n&&a&&r>(a=Math.abs(a))&&(c=o,r=a);return c},Mn=function(t,e,n){var i=t.vars,r=i[e],o=Ee,a=t._ctx,c,l,h;if(r)return c=i[e+"Params"],l=i.callbackScope||t,n&&Gi.length&&pa(),a&&(Ee=a),h=c?r.apply(l,c):r.call(l),Ee=o,h},Fr=function(t){return Hi(t),t.scrollTrigger&&t.scrollTrigger.kill(!!je),t.progress()<1&&Mn(t,"onInterrupt"),t},zs,hf=[],uf=function(t){if(t)if(t=!t.name&&t.default||t,ch()||t.headless){var e=t.name,n=Oe(t),i=e&&!n&&t.init?function(){this._props=[]}:t,r={init:Wr,render:vh,add:gh,kill:og,modifier:rg,rawVars:0},o={targetTest:0,get:0,getSetter:_f,aliases:{},register:0};if(qs(),t!==i){if(Ln[e])return;bn(i,bn(ma(t,r),o)),Hs(i.prototype,Hs(r,ma(t,o))),Ln[i.prop=e]=i,t.targetTest&&(ua.push(i),uh[e]=1),e=(e==="css"?"CSS":e.charAt(0).toUpperCase()+e.substr(1))+"Plugin"}qd(e,i),t.register&&t.register(wn,i,Ys)}else hf.push(t)},ye=255,Or={aqua:[0,ye,ye],lime:[0,ye,0],silver:[192,192,192],black:[0,0,0],maroon:[128,0,0],teal:[0,128,128],blue:[0,0,ye],navy:[0,0,128],white:[ye,ye,ye],olive:[128,128,0],yellow:[ye,ye,0],orange:[ye,165,0],gray:[128,128,128],purple:[128,0,128],green:[0,128,0],red:[ye,0,0],pink:[ye,192,203],cyan:[0,ye,ye],transparent:[ye,ye,ye,0]},$c=function(t,e,n){return t+=t<0?1:t>1?-1:0,(t*6<1?e+(n-e)*t*6:t<.5?n:t*3<2?e+(n-e)*(2/3-t)*6:e)*ye+.5|0},df=function(t,e,n){var i=t?Ai(t)?[t>>16,t>>8&ye,t&ye]:0:Or.black,r,o,a,c,l,h,u,d,f,p;if(!i){if(t.substr(-1)===","&&(t=t.substr(0,t.length-1)),Or[t])i=Or[t];else if(t.charAt(0)==="#"){if(t.length<6&&(r=t.charAt(1),o=t.charAt(2),a=t.charAt(3),t="#"+r+r+o+o+a+a+(t.length===5?t.charAt(4)+t.charAt(4):"")),t.length===9)return i=parseInt(t.substr(1,6),16),[i>>16,i>>8&ye,i&ye,parseInt(t.substr(7),16)/255];t=parseInt(t.substr(1),16),i=[t>>16,t>>8&ye,t&ye]}else if(t.substr(0,3)==="hsl"){if(i=p=t.match(Pd),!e)c=+i[0]%360/360,l=+i[1]/100,h=+i[2]/100,o=h<=.5?h*(l+1):h+l-h*l,r=h*2-o,i.length>3&&(i[3]*=1),i[0]=$c(c+1/3,r,o),i[1]=$c(c,r,o),i[2]=$c(c-1/3,r,o);else if(~t.indexOf("="))return i=t.match(mm),n&&i.length<4&&(i[3]=1),i}else i=t.match(Pd)||Or.transparent;i=i.map(Number)}return e&&!p&&(r=i[0]/ye,o=i[1]/ye,a=i[2]/ye,u=Math.max(r,o,a),d=Math.min(r,o,a),h=(u+d)/2,u===d?c=l=0:(f=u-d,l=h>.5?f/(2-u-d):f/(u+d),c=u===r?(o-a)/f+(o<a?6:0):u===o?(a-r)/f+2:(r-o)/f+4,c*=60),i[0]=~~(c+.5),i[1]=~~(l*100+.5),i[2]=~~(h*100+.5)),n&&i.length<4&&(i[3]=1),i},ff=function(t){var e=[],n=[],i=-1;return t.split(Vs).forEach(function(r){var o=r.match(Gd)||[];e.push.apply(e,o),n.push(i+=o.length+1)}),e.c=n,e},Fd=function(t,e,n){var i="",r=(t+i).match(Vs),o=e?"hsla(":"rgba(",a=0,c,l,h,u;if(!r)return t;if(r=r.map(function(d){return(d=df(d,e,1))&&o+(e?d[0]+","+d[1]+"%,"+d[2]+"%,"+d[3]:d.join(","))+")"}),n&&(h=ff(t),c=n.c,c.join(i)!==h.c.join(i)))for(l=t.replace(Vs,"1").split(Gd),u=l.length-1;a<u;a++)i+=l[a]+(~c.indexOf(a)?r.shift()||o+"0,0,0,0)":(h.length?h:r.length?r:n).shift());if(!l)for(l=t.split(Vs),u=l.length-1;a<u;a++)i+=l[a]+r[a];return i+l[u]},Vs=(function(){var s="(?:\\b(?:(?:rgb|rgba|hsl|hsla)\\(.+?\\))|\\B#(?:[0-9a-f]{3,4}){1,2}\\b",t;for(t in Or)s+="|"+t+"\\b";return new RegExp(s+")","gi")})(),zm=/hsl[a]?\(/,Vm=function(t){var e=t.join(" "),n;if(Vs.lastIndex=0,Vs.test(e))return n=zm.test(e),t[1]=Fd(t[1],n),t[0]=Fd(t[0],n,ff(t[1])),!0},Xr,Hn=(function(){var s=Date.now,t=500,e=33,n=s(),i=n,r=1e3/240,o=r,a=[],c,l,h,u,d,f,p=function x(m){var g=s()-i,v=m===!0,w,S,M,y;if((g>t||g<0)&&(n+=g-e),i+=g,M=i-n,w=M-o,(w>0||v)&&(y=++u.frame,d=M-u.time*1e3,u.time=M=M/1e3,o+=w+(w>=r?0:r-w),S=1),v||(c=l(x)),S)for(f=0;f<a.length;f++)a[f](M,d,y,m)};return u={time:0,frame:0,tick:function(){p(!0)},deltaRatio:function(m){return d/(1e3/(m||60))},wake:function(){Hd&&(!eh&&ch()&&(si=eh=window,hh=si.document||{},Sn.gsap=wn,(si.gsapVersions||(si.gsapVersions=[])).push(wn.version),Wd(fa||si.GreenSockGlobals||!si.gsap&&si||{}),hf.forEach(uf)),h=typeof requestAnimationFrame<"u"&&requestAnimationFrame,c&&u.sleep(),l=h||function(m){return setTimeout(m,o-u.time*1e3+1|0)},Xr=1,p(2))},sleep:function(){(h?cancelAnimationFrame:clearTimeout)(c),Xr=0,l=Wr},lagSmoothing:function(m,g){t=m||1/0,e=Math.min(g||33,t)},fps:function(m){r=1e3/(m||240),o=u.time*1e3+r},add:function(m,g,v){var w=g?function(S,M,y,_){m(S,M,y,_),u.remove(w)}:m;return u.remove(m),a[v?"unshift":"push"](w),qs(),w},remove:function(m,g){~(g=a.indexOf(m))&&a.splice(g,1)&&f>=g&&f--},_listeners:a},u})(),qs=function(){return!Xr&&Hn.wake()},oe={},Gm=/^[\d.\-M][\d.\-,\s]/,Hm=/["']/g,Wm=function(t){for(var e={},n=t.substr(1,t.length-3).split(":"),i=n[0],r=1,o=n.length,a,c,l;r<o;r++)c=n[r],a=r!==o-1?c.lastIndexOf(","):c.length,l=c.substr(0,a),e[i]=isNaN(l)?l.replace(Hm,"").trim():+l,i=c.substr(a+1).trim();return e},Xm=function(t){var e=t.indexOf("(")+1,n=t.indexOf(")"),i=t.indexOf("(",e);return t.substring(e,~i&&i<n?t.indexOf(")",n+1):n)},qm=function(t){var e=(t+"").split("("),n=oe[e[0]];return n&&e.length>1&&n.config?n.config.apply(null,~t.indexOf("{")?[Wm(e[1])]:Xm(t).split(",").map(Jd)):oe._CE&&Gm.test(t)?oe._CE("",t):n},Ym=function(t){return function(e){return 1-t(1-e)}},ms=function(t,e){return t&&(Oe(t)?t:oe[t]||qm(t))||e},_s=function(t,e,n,i){n===void 0&&(n=function(c){return 1-e(1-c)}),i===void 0&&(i=function(c){return c<.5?e(c*2)/2:1-e((1-c)*2)/2});var r={easeIn:e,easeOut:n,easeInOut:i},o;return Ei(t,function(a){oe[a]=Sn[a]=r,oe[o=a.toLowerCase()]=n;for(var c in r)oe[o+(c==="easeIn"?".in":c==="easeOut"?".out":".inOut")]=oe[a+"."+c]=r[c]}),r},pf=function(t){return function(e){return e<.5?(1-t(1-e*2))/2:.5+t((e-.5)*2)/2}},Jc=function s(t,e,n){var i=e>=1?e:1,r=(n||(t?.3:.45))/(e<1?e:1),o=r/th*(Math.asin(1/i)||0),a=function(h){return h===1?1:i*Math.pow(2,-10*h)*dm((h-o)*r)+1},c=t==="out"?a:t==="in"?function(l){return 1-a(1-l)}:pf(a);return r=th/r,c.config=function(l,h){return s(t,l,h)},c},Kc=function s(t,e){e===void 0&&(e=1.70158);var n=function(o){return o?--o*o*((e+1)*o+e)+1:0},i=t==="out"?n:t==="in"?function(r){return 1-n(1-r)}:pf(n);return i.config=function(r){return s(t,r)},i};Ei("Linear,Quad,Cubic,Quart,Quint,Strong",function(s,t){var e=t<5?t+1:t;_s(s+",Power"+(e-1),t?function(n){return Math.pow(n,e)}:function(n){return n},function(n){return 1-Math.pow(1-n,e)},function(n){return n<.5?Math.pow(n*2,e)/2:1-Math.pow((1-n)*2,e)/2})});oe.Linear.easeNone=oe.none=oe.Linear.easeIn;_s("Elastic",Jc("in"),Jc("out"),Jc());(function(s,t){var e=1/t,n=2*e,i=2.5*e,r=function(a){return a<e?s*a*a:a<n?s*Math.pow(a-1.5/t,2)+.75:a<i?s*(a-=2.25/t)*a+.9375:s*Math.pow(a-2.625/t,2)+.984375};_s("Bounce",function(o){return 1-r(1-o)},r)})(7.5625,2.75);_s("Expo",function(s){return Math.pow(2,10*(s-1))*s+s*s*s*s*s*s*(1-s)});_s("Circ",function(s){return-(kd(1-s*s)-1)});_s("Sine",function(s){return s===1?1:-um(s*cm)+1});_s("Back",Kc("in"),Kc("out"),Kc());oe.SteppedEase=oe.steps=Sn.SteppedEase={config:function(t,e){t===void 0&&(t=1);var n=1/t,i=t+(e?0:1),r=e?1:0,o=1-ge;return function(a){return((i*Zr(0,o,a)|0)+r)*n}}};Gr.ease=oe["quad.out"];Ei("onComplete,onUpdate,onStart,onRepeat,onReverseComplete,onInterrupt",function(s){return dh+=s+","+s+"Params,"});var Zm=function(t,e){this.id=hm++,t._gsap=this,this.target=t,this.harness=e,this.get=e?e.get:Mm,this.set=e?e.getSetter:_f},qr=(function(){function s(e){this.vars=e,this._delay=+e.delay||0,(this._repeat=e.repeat===1/0?-2:e.repeat||0)&&(this._rDelay=e.repeatDelay||0,this._yoyo=!!e.yoyo||!!e.yoyoEase),this._ts=1,Xs(this,+e.duration,1,1),this.data=e.data,Ee&&(this._ctx=Ee,Ee.data.push(this)),Xr||Hn.wake()}var t=s.prototype;return t.delay=function(n){return n||n===0?(this.parent&&this.parent.smoothChildTiming&&this.startTime(this._start+n-this._delay),this._delay=n,this):this._delay},t.duration=function(n){return arguments.length?this.totalDuration(this._repeat>0?n+(n+this._rDelay)*this._repeat:n):this.totalDuration()&&this._dur},t.totalDuration=function(n){return arguments.length?(this._dirty=0,Xs(this,this._repeat<0?n:(n-this._repeat*this._rDelay)/(this._repeat+1))):this._tDur},t.totalTime=function(n,i){if(qs(),!arguments.length)return this._tTime;var r=this._dp;if(r&&r.smoothChildTiming&&this._ts){for(Sa(this,n),!r._dp||r.parent||jd(r,this);r&&r.parent;)r.parent._time!==r._start+(r._ts>=0?r._tTime/r._ts:(r.totalDuration()-r._tTime)/-r._ts)&&r.totalTime(r._tTime,!0),r=r.parent;!this.parent&&this._dp.autoRemoveChildren&&(this._ts>0&&n<this._tDur||this._ts<0&&n>0||!this._tDur&&!n)&&ri(this._dp,this,this._start-this._delay)}return(this._tTime!==n||!this._dur&&!i||this._initted&&Math.abs(this._zTime)===ge||!this._initted&&this._dur&&n||!n&&!this._initted&&(this.add||this._ptLookup))&&(this._ts||(this._pTime=n),$d(this,n,i)),this},t.time=function(n,i){return arguments.length?this.totalTime(Math.min(this.totalDuration(),n+Dd(this))%(this._dur+this._rDelay)||(n?this._dur:0),i):this._time},t.totalProgress=function(n,i){return arguments.length?this.totalTime(this.totalDuration()*n,i):this.totalDuration()?Math.min(1,this._tTime/this._tDur):this.rawTime()>=0&&this._initted?1:0},t.progress=function(n,i){return arguments.length?this.totalTime(this.duration()*(this._yoyo&&!(this.iteration()&1)?1-n:n)+Dd(this),i):this.duration()?Math.min(1,this._time/this._dur):this.rawTime()>0?1:0},t.iteration=function(n,i){var r=this.duration()+this._rDelay;return arguments.length?this.totalTime(this._time+(n-1)*r,i):this._repeat?Ws(this._tTime,r)+1:1},t.timeScale=function(n,i){if(!arguments.length)return this._rts===-ge?0:this._rts;if(this._rts===n)return this;var r=this.parent&&this._ts?ga(this.parent._time,this):this._tTime,o=this._rts<0;this._rts=+n||0,this._ts=this._ps||n===-ge?0:this._rts;var a=this.totalDuration();return(o!==this._rts<0||r>0&&r<a)&&this.totalTime(Zr(-Math.abs(this._delay),a,r),i!==!1),Ma(this),Am(this)},t.paused=function(n){if(!arguments.length)return this._ps;if(this._ps!==n)if(this._ps=n,n)this._pTime=this._tTime||Math.max(-this._delay,this.rawTime()),this._ts=this._act=0;else{qs(),this._ts=this._rts;var i=this.parent&&!this.parent.smoothChildTiming?this.rawTime():this._tTime||this._pTime,r=this.progress()===1&&Math.abs(this._zTime)!==ge,o;if(r)for(this._tTime-=ge,o=this._first;o;){if(!o._dur&&o._zTime<0&&o._ts&&o._start<=i+ge){r=!1;break}o=o._next}this.totalTime(i,r)}return this},t.startTime=function(n){if(arguments.length){this._start=Re(n);var i=this.parent||this._dp;return i&&(i._sort||!this.parent)&&ri(i,this,this._start-this._delay),this}return this._start},t.endTime=function(n){return this._start+(_n(n)?this.totalDuration():this.duration())/Math.abs(this._ts||1)},t.rawTime=function(n){var i=this.parent||this._dp;return i?n&&(!this._ts||this._repeat&&this._time&&this.totalProgress()<1)?this._tTime%(this._dur+this._rDelay):this._ts?ga(i.rawTime(n),this):this._tTime:this._tTime},t.revert=function(n){n===void 0&&(n=ym);var i=je;return je=n,ph(this)&&(this.timeline&&this.timeline.revert(n),this.totalTime(-.01,n.suppressEvents)),this.data!=="nested"&&n.kill!==!1&&this.kill(),je=i,this},t.globalTime=function(n){for(var i=this,r=arguments.length?n:i.rawTime();i;)r=i._start+r/(Math.abs(i._ts)||1),i=i._dp;return!this.parent&&this._sat?this._sat.globalTime(n):r},t.repeat=function(n){return arguments.length?(this._repeat=n===1/0?-2:n,Nd(this)):this._repeat===-2?1/0:this._repeat},t.repeatDelay=function(n){if(arguments.length){var i=this._time;return this._rDelay=n,Nd(this),i?this.time(i):this}return this._rDelay},t.yoyo=function(n){return arguments.length?(this._yoyo=n,this):this._yoyo},t.seek=function(n,i){return this.totalTime(In(this,n),_n(i))},t.restart=function(n,i){return this.play().totalTime(n?-this._delay:0,_n(i)),this._dur||(this._zTime=-ge),this},t.play=function(n,i){return n!=null&&this.seek(n,i),this.reversed(!1).paused(!1)},t.reverse=function(n,i){return n!=null&&this.seek(n||this.totalDuration(),i),this.reversed(!0).paused(!1)},t.pause=function(n,i){return n!=null&&this.seek(n,i),this.paused(!0)},t.resume=function(){return this.paused(!1)},t.reversed=function(n){return arguments.length?(!!n!==this.reversed()&&this.timeScale(-this._rts||(n?-ge:0)),this):this._rts<0},t.invalidate=function(){return this._initted=this._act=0,this._zTime=-ge,this},t.isActive=function(){var n=this.parent||this._dp,i=this._start,r;return!!(!n||this._ts&&this._initted&&n.isActive()&&(r=n.rawTime(!0))>=i&&r<this.endTime(!0)-ge)},t.eventCallback=function(n,i,r){var o=this.vars;return arguments.length>1?(i?(o[n]=i,r&&(o[n+"Params"]=r),n==="onUpdate"&&(this._onUpdate=i)):delete o[n],this):o[n]},t.then=function(n){var i=this,r=i._prom;return new Promise(function(o){var a=Oe(n)?n:Kd,c=function(){var h=i.then;i.then=null,r&&r(),Oe(a)&&(a=a(i))&&(a.then||a===i)&&(i.then=h),o(a),i.then=h};i._initted&&i.totalProgress()===1&&i._ts>=0||!i._tTime&&i._ts<0?c():i._prom=c})},t.kill=function(){Fr(this)},s})();bn(qr.prototype,{_time:0,_start:0,_end:0,_tTime:0,_tDur:0,_dirty:0,_repeat:0,_yoyo:!1,parent:null,_initted:!1,_rDelay:0,_ts:1,_dp:0,ratio:0,_zTime:-ge,_prom:0,_ps:!1,_rts:1});var gn=(function(s){Bd(t,s);function t(n,i){var r;return n===void 0&&(n={}),r=s.call(this,n)||this,r.labels={},r.smoothChildTiming=!!n.smoothChildTiming,r.autoRemoveChildren=!!n.autoRemoveChildren,r._sort=_n(n.sortChildren),Pe&&ri(n.parent||Pe,Ti(r),i),n.reversed&&r.reverse(),n.paused&&r.paused(!0),n.scrollTrigger&&tf(Ti(r),n.scrollTrigger),r}var e=t.prototype;return e.to=function(i,r,o){return zr(0,arguments,this),this},e.from=function(i,r,o){return zr(1,arguments,this),this},e.fromTo=function(i,r,o,a){return zr(2,arguments,this),this},e.set=function(i,r,o){return r.duration=0,r.parent=this,kr(r).repeatDelay||(r.repeat=0),r.immediateRender=!!r.immediateRender,new Ve(i,r,In(this,o),1),this},e.call=function(i,r,o){return ri(this,Ve.delayedCall(0,i,r),o)},e.staggerTo=function(i,r,o,a,c,l,h){return o.duration=r,o.stagger=o.stagger||a,o.onComplete=l,o.onCompleteParams=h,o.parent=this,new Ve(i,o,In(this,c)),this},e.staggerFrom=function(i,r,o,a,c,l,h){return o.runBackwards=1,kr(o).immediateRender=_n(o.immediateRender),this.staggerTo(i,r,o,a,c,l,h)},e.staggerFromTo=function(i,r,o,a,c,l,h,u){return a.startAt=o,kr(a).immediateRender=_n(a.immediateRender),this.staggerTo(i,r,a,c,l,h,u)},e.render=function(i,r,o){var a=this._time,c=this._dirty?this.totalDuration():this._tDur,l=this._dur,h=i<=0?0:Re(i),u=this._zTime<0!=i<0&&(this._initted||!l),d,f,p,x,m,g,v,w,S,M,y,_;if(this!==Pe&&h>c&&i>=0&&(h=c),h!==this._tTime||o||u){if(a!==this._time&&l&&(h+=this._time-a,i+=this._time-a),d=h,S=this._start,w=this._ts,g=!w,u&&(l||(a=this._zTime),(i||!r)&&(this._zTime=i)),this._repeat){if(y=this._yoyo,m=l+this._rDelay,this._repeat<-1&&i<0)return this.totalTime(m*100+i,r,o);if(d=Re(h%m),h===c?(x=this._repeat,d=l):(M=Re(h/m),x=~~M,x&&x===M&&(d=l,x--),d>l&&(d=l)),M=Ws(this._tTime,m),!a&&this._tTime&&M!==x&&this._tTime-M*m-this._dur<=0&&(M=x),y&&x&1&&(d=l-d,_=1),x!==M&&!this._lock){var b=y&&M&1,C=b===(y&&x&1);if(x<M&&(b=!b),a=b?0:h%l?l:h,this._lock=1,this.render(a||(_?0:Re(x*m)),r,!l)._lock=0,this._tTime=h,!r&&this.parent&&Mn(this,"onRepeat"),this.vars.repeatRefresh&&!_&&(this.invalidate()._lock=1,M=x),a&&a!==this._time||g!==!this._ts||this.vars.onRepeat&&!this.parent&&!this._act)return this;if(l=this._dur,c=this._tDur,C&&(this._lock=2,a=b?l:-1e-4,this.render(a,!0),this.vars.repeatRefresh&&!_&&this.invalidate()),this._lock=0,!this._ts&&!g)return this}}if(this._hasPause&&!this._forcing&&this._lock<2&&(v=Pm(this,Re(a),Re(d)),v&&(h-=d-(d=v._start))),this._tTime=h,this._time=d,this._act=!!w,this._initted||(this._onUpdate=this.vars.onUpdate,this._initted=1,this._zTime=i,a=0),!a&&h&&l&&!r&&!M&&(Mn(this,"onStart"),this._tTime!==h))return this;if(d>=a&&i>=0)for(f=this._first;f;){if(p=f._next,(f._act||d>=f._start)&&f._ts&&v!==f){if(f.parent!==this)return this.render(i,r,o);if(f.render(f._ts>0?(d-f._start)*f._ts:(f._dirty?f.totalDuration():f._tDur)+(d-f._start)*f._ts,r,o),d!==this._time||!this._ts&&!g){v=0,p&&(h+=this._zTime=-ge);break}}f=p}else{f=this._last;for(var A=i<0?i:d;f;){if(p=f._prev,(f._act||A<=f._end)&&f._ts&&v!==f){if(f.parent!==this)return this.render(i,r,o);if(f.render(f._ts>0?(A-f._start)*f._ts:(f._dirty?f.totalDuration():f._tDur)+(A-f._start)*f._ts,r,o||je&&ph(f)),d!==this._time||!this._ts&&!g){v=0,p&&(h+=this._zTime=A?-ge:ge);break}}f=p}}if(v&&!r&&(this.pause(),v.render(d>=a?0:-ge)._zTime=d>=a?1:-1,this._ts))return this._start=S,Ma(this),this.render(i,r,o);this._onUpdate&&!r&&Mn(this,"onUpdate",!0),(h===c&&this._tTime>=this.totalDuration()||!h&&a)&&(S===this._start||Math.abs(w)!==Math.abs(this._ts))&&(this._lock||((i||!l)&&(h===c&&this._ts>0||!h&&this._ts<0)&&Hi(this,1),!r&&!(i<0&&!a)&&(h||a||!c)&&(Mn(this,h===c&&i>=0?"onComplete":"onReverseComplete",!0),this._prom&&!(h<c&&this.timeScale()>0)&&this._prom())))}return this},e.add=function(i,r){var o=this;if(Ai(r)||(r=In(this,r,i)),!(i instanceof qr)){if(rn(i))return i.forEach(function(a){return o.add(a,r)}),this;if(on(i))return this.addLabel(i,r);if(Oe(i))i=Ve.delayedCall(0,i);else return this}return this!==i?ri(this,i,r):this},e.getChildren=function(i,r,o,a){i===void 0&&(i=!0),r===void 0&&(r=!0),o===void 0&&(o=!0),a===void 0&&(a=-Dn);for(var c=[],l=this._first;l;)l._start>=a&&(l instanceof Ve?r&&c.push(l):(o&&c.push(l),i&&c.push.apply(c,l.getChildren(!0,r,o)))),l=l._next;return c},e.getById=function(i){for(var r=this.getChildren(1,1,1),o=r.length;o--;)if(r[o].vars.id===i)return r[o]},e.remove=function(i){return on(i)?this.removeLabel(i):Oe(i)?this.killTweensOf(i):(i.parent===this&&ya(this,i),i===this._recent&&(this._recent=this._last),ps(this))},e.totalTime=function(i,r){return arguments.length?(this._forcing=1,!this._dp&&this._ts&&(this._start=Re(Hn.time-(this._ts>0?i/this._ts:(this.totalDuration()-i)/-this._ts))),s.prototype.totalTime.call(this,i,r),this._forcing=0,this):this._tTime},e.addLabel=function(i,r){return this.labels[i]=In(this,r),this},e.removeLabel=function(i){return delete this.labels[i],this},e.addPause=function(i,r,o){var a=Ve.delayedCall(0,r||Wr,o);return a.data="isPause",this._hasPause=1,ri(this,a,In(this,i))},e.removePause=function(i){var r=this._first;for(i=In(this,i);r;)r._start===i&&r.data==="isPause"&&Hi(r),r=r._next},e.killTweensOf=function(i,r,o){for(var a=this.getTweensOf(i,o),c=a.length;c--;)Vi!==a[c]&&a[c].kill(i,r);return this},e.getTweensOf=function(i,r){for(var o=[],a=Nn(i),c=this._first,l=Ai(r),h;c;)c instanceof Ve?bm(c._targets,a)&&(l?(!Vi||c._initted&&c._ts)&&c.globalTime(0)<=r&&c.globalTime(c.totalDuration())>r:!r||c.isActive())&&o.push(c):(h=c.getTweensOf(a,r)).length&&o.push.apply(o,h),c=c._next;return o},e.tweenTo=function(i,r){r=r||{};var o=this,a=In(o,i),c=r,l=c.startAt,h=c.onStart,u=c.onStartParams,d=c.immediateRender,f,p=Ve.to(o,bn({ease:r.ease||"none",lazy:!1,immediateRender:!1,time:a,overwrite:"auto",duration:r.duration||Math.abs((a-(l&&"time"in l?l.time:o._time))/o.timeScale())||ge,onStart:function(){if(o.pause(),!f){var m=r.duration||Math.abs((a-(l&&"time"in l?l.time:o._time))/o.timeScale());p._dur!==m&&Xs(p,m,0,1).render(p._time,!0,!0),f=1}h&&h.apply(p,u||[])}},r));return d?p.render(0):p},e.tweenFromTo=function(i,r,o){return this.tweenTo(r,bn({startAt:{time:In(this,i)}},o))},e.recent=function(){return this._recent},e.nextLabel=function(i){return i===void 0&&(i=this._time),Ud(this,In(this,i))},e.previousLabel=function(i){return i===void 0&&(i=this._time),Ud(this,In(this,i),1)},e.currentLabel=function(i){return arguments.length?this.seek(i,!0):this.previousLabel(this._time+ge)},e.shiftChildren=function(i,r,o){o===void 0&&(o=0);var a=this._first,c=this.labels,l;for(i=Re(i);a;)a._start>=o&&(a._start+=i,a._end+=i),a=a._next;if(r)for(l in c)c[l]>=o&&(c[l]+=i);return ps(this)},e.invalidate=function(i){var r=this._first;for(this._lock=0;r;)r.invalidate(i),r=r._next;return s.prototype.invalidate.call(this,i)},e.clear=function(i){i===void 0&&(i=!0);for(var r=this._first,o;r;)o=r._next,this.remove(r),r=o;return this._dp&&(this._time=this._tTime=this._pTime=0),i&&(this.labels={}),ps(this)},e.totalDuration=function(i){var r=0,o=this,a=o._last,c=Dn,l,h,u;if(arguments.length)return o.timeScale((o._repeat<0?o.duration():o.totalDuration())/(o.reversed()?-i:i));if(o._dirty){for(u=o.parent;a;)l=a._prev,a._dirty&&a.totalDuration(),h=a._start,h>c&&o._sort&&a._ts&&!o._lock?(o._lock=1,ri(o,a,h-a._delay,1)._lock=0):c=h,h<0&&a._ts&&(r-=h,(!u&&!o._dp||u&&u.smoothChildTiming)&&(o._start+=Re(h/o._ts),o._time-=h,o._tTime-=h),o.shiftChildren(-h,!1,-1/0),c=0),a._end>r&&a._ts&&(r=a._end),a=l;Xs(o,o===Pe&&o._time>r?o._time:r,1,1),o._dirty=0}return o._tDur},t.updateRoot=function(i){if(Pe._ts&&($d(Pe,ga(i,Pe)),Yd=Hn.frame),Hn.frame>=Id){Id+=Gs.autoSleep||120;var r=Pe._first;if((!r||!r._ts)&&Gs.autoSleep&&Hn._listeners.length<2){for(;r&&!r._ts;)r=r._next;r||Hn.sleep()}}},t})(qr);bn(gn.prototype,{_lock:0,_hasPause:0,_forcing:0});var $m=function(t,e,n,i,r,o,a){var c=new Ys(this._pt,t,e,0,1,sg,null,r),l=0,h=0,u,d,f,p,x,m,g,v;for(c.b=n,c.e=i,n+="",i+="",(g=~i.indexOf("random("))&&(i=mh(i)),o&&(v=[n,i],o(v,t,e),n=v[0],i=v[1]),d=n.match(Yc)||[];u=Yc.exec(i);)p=u[0],x=i.substring(l,u.index),f?f=(f+1)%5:x.substr(-5)==="rgba("&&(f=1),p!==d[h++]&&(m=parseFloat(d[h-1])||0,c._pt={_next:c._pt,p:x||h===1?x:",",s:m,c:p.charAt(1)==="="?Zd(m,p)-m:parseFloat(p)-m,m:f&&f<4?Math.round:0},l=Yc.lastIndex);return c.c=l<i.length?i.substring(l,i.length):"",c.fp=a,(gm.test(i)||g)&&(c.e=0),this._pt=c,c},gh=function(t,e,n,i,r,o,a,c,l,h){Oe(i)&&(i=i(r||0,t,o));var u=t[e],d=n!=="get"?n:Oe(u)?l?t[e.indexOf("set")||!Oe(t["get"+e.substr(3)])?e:"get"+e.substr(3)](l):t[e]():u,f=Oe(u)?l?eg:gf:xh,p;if(on(i)&&(~i.indexOf("random(")&&(i=mh(i)),i.charAt(1)==="="&&(p=Zd(d,i)+(Wi(d)||0),(p||p===0)&&(i=p))),!h||d!==i||ah)return!isNaN(d*i)&&i!==""?(p=new Ys(this._pt,t,e,+d||0,i-(d||0),typeof u=="boolean"?ig:xf,0,f),l&&(p.fp=l),a&&p.modifier(a,this,t),this._pt=p):(!u&&!(e in t)&&Xd(e,i),$m.call(this,t,e,d,i,f,c||Gs.stringFilter,l))},Jm=function(t,e,n,i,r){if(Oe(t)&&(t=Vr(t,r,e,n,i)),!oi(t)||t.style&&t.nodeType||rn(t)||Vd(t))return on(t)?Vr(t,r,e,n,i):t;var o={},a;for(a in t)o[a]=Vr(t[a],r,e,n,i);return o},Km=function(t,e,n,i,r,o){var a,c,l,h;if(Ln[t]&&(a=new Ln[t]).init(r,a.rawVars?e[t]:Jm(e[t],i,r,o,n),n,i,o)!==!1&&(n._pt=c=new Ys(n._pt,r,t,0,1,a.render,a,0,a.priority),n!==zs))for(l=n._ptLookup[n._targets.indexOf(r)],h=a._props.length;h--;)l[a._props[h]]=c;return a},Vi,ah,_h=function s(t,e,n){var i=t.vars,r=i.ease,o=i.startAt,a=i.immediateRender,c=i.lazy,l=i.onUpdate,h=i.runBackwards,u=i.yoyoEase,d=i.keyframes,f=i.autoRevert,p=t._dur,x=t._startAt,m=t._targets,g=t.parent,v=g&&g.data==="nested"?g.vars.targets:m,w=t._overwrite==="auto"&&!lh,S=t.timeline,M=i.easeReverse||u,y,_,b,C,A,I,N,R,D,F,V,z,q;if(S&&(!d||!r)&&(r="none"),t._ease=ms(r,Gr.ease),t._rEase=M&&(ms(M)||t._ease),t._from=!S&&!!i.runBackwards,t._from&&(t.ratio=1),!S||d&&!i.stagger){if(R=m[0]?Br(m[0]).harness:0,z=R&&i[R.prop],y=ma(i,uh),x&&(x._zTime<0&&x.progress(1),e<0&&h&&a&&!f?x.render(-1,!0):x.revert(h&&p?ha:vm),x._lazy=0),o){if(Hi(t._startAt=Ve.set(m,bn({data:"isStart",overwrite:!1,parent:g,immediateRender:!0,lazy:!x&&_n(c),startAt:null,delay:0,onUpdate:l&&function(){return Mn(t,"onUpdate")},stagger:0},o))),t._startAt._dp=0,t._startAt._sat=t,e<0&&(je||!a&&!f)&&t._startAt.revert(ha),a&&p&&e<=0&&n<=0){e&&(t._zTime=e);return}}else if(h&&p&&!x){if(e&&(a=!1),b=bn({overwrite:!1,data:"isFromStart",lazy:a&&!x&&_n(c),immediateRender:a,stagger:0,parent:g},y),z&&(b[R.prop]=z),Hi(t._startAt=Ve.set(m,b)),t._startAt._dp=0,t._startAt._sat=t,e<0&&(je?t._startAt.revert(ha):t._startAt.render(-1,!0)),t._zTime=e,!a)s(t._startAt,ge,ge);else if(!e)return}for(t._pt=t._ptCache=0,c=p&&_n(c)||c&&!p,_=0;_<m.length;_++){if(A=m[_],N=A._gsap||fh(m)[_]._gsap,t._ptLookup[_]=F={},nh[N.id]&&Gi.length&&pa(),V=v===m?_:v.indexOf(A),R&&(D=new R).init(A,z||y,t,V,v)!==!1&&(t._pt=C=new Ys(t._pt,A,D.name,0,1,D.render,D,0,D.priority),D._props.forEach(function(O){F[O]=C}),D.priority&&(I=1)),!R||z)for(b in y)Ln[b]&&(D=Km(b,y,t,V,A,v))?D.priority&&(I=1):F[b]=C=gh.call(t,A,b,"get",y[b],V,v,0,i.stringFilter);t._op&&t._op[_]&&t.kill(A,t._op[_]),w&&t._pt&&(Vi=t,Pe.killTweensOf(A,F,t.globalTime(e)),q=!t.parent,Vi=0),t._pt&&c&&(nh[N.id]=1)}I&&lg(t),t._onInit&&t._onInit(t)}t._onUpdate=l,t._initted=(!t._op||t._pt)&&!q,d&&e<=0&&S.render(Dn,!0,!0)},Qm=function(t,e,n,i,r,o,a,c){var l=(t._pt&&t._ptCache||(t._ptCache={}))[e],h,u,d,f;if(!l)for(l=t._ptCache[e]=[],d=t._ptLookup,f=t._targets.length;f--;){if(h=d[f][e],h&&h.d&&h.d._pt)for(h=h.d._pt;h&&h.p!==e&&h.fp!==e;)h=h._next;if(!h)return ah=1,t.vars[e]="+=0",_h(t,a),ah=0,c?Hr(e+" not eligible for reset. Try splitting into individual properties"):1;l.push(h)}for(f=l.length;f--;)u=l[f],h=u._pt||u,h.s=(i||i===0)&&!r?i:h.s+(i||0)+o*h.c,h.c=n-h.s,u.e&&(u.e=Sm(n)+Wi(u.e)),u.b&&(u.b=h.s+Wi(u.b))},jm=function(t,e){var n=t[0]?Br(t[0]).harness:0,i=n&&n.aliases,r,o,a,c;if(!i)return e;r=Hs({},e);for(o in i)if(o in r)for(c=i[o].split(","),a=c.length;a--;)r[c[a]]=r[o];return r},tg=function(t,e,n,i){var r=e.ease||i||"power1.inOut",o,a;if(rn(e))a=n[t]||(n[t]=[]),e.forEach(function(c,l){return a.push({t:l/(e.length-1)*100,v:c,e:r})});else for(o in e)a=n[o]||(n[o]=[]),o==="ease"||a.push({t:parseFloat(t),v:e[o],e:r})},Vr=function(t,e,n,i,r){return Oe(t)?t.call(e,n,i,r):on(t)&&~t.indexOf("random(")?mh(t):t},xa=dh+"repeat,repeatDelay,yoyo,repeatRefresh,yoyoEase,easeReverse,autoRevert",mf={};Ei(xa+",id,stagger,delay,duration,paused,scrollTrigger",function(s){return mf[s]=1});xa=xa.split(",");var Ve=(function(s){Bd(t,s);function t(n,i,r,o){var a;typeof i=="number"&&(r.duration=i,i=r,r=null),a=s.call(this,o?i:kr(i))||this;var c=a.vars,l=c.duration,h=c.delay,u=c.immediateRender,d=c.stagger,f=c.overwrite,p=c.keyframes,x=c.defaults,m=c.scrollTrigger,g=i.parent||Pe,v=(rn(n)||Vd(n)?Ai(n[0]):"length"in i)?[n]:Nn(n),w,S,M,y,_,b,C,A;if(a._targets=v.length?fh(v):Hr("GSAP target "+n+" not found. https://gsap.com",!Gs.nullTargetWarn)||[],a._ptLookup=[],a._overwrite=f,p||d||ca(l)||ca(h)){i=a.vars;var I=i.easeReverse||i.yoyoEase;if(w=a.timeline=new gn({data:"nested",defaults:x||{},targets:g&&g.data==="nested"?g.vars.targets:v}),w.kill(),w.parent=w._dp=Ti(a),w._start=0,d||ca(l)||ca(h)){if(y=v.length,C=d&&rf(d),oi(d))for(_ in d)~xa.indexOf(_)&&(A||(A={}),A[_]=d[_]);for(S=0;S<y;S++)M=ma(i,mf),M.stagger=0,I&&(M.easeReverse=I),A&&Hs(M,A),b=v[S],M.duration=+Vr(l,Ti(a),S,b,v),M.delay=(+Vr(h,Ti(a),S,b,v)||0)-a._delay,!d&&y===1&&M.delay&&(a._delay=h=M.delay,a._start+=h,M.delay=0),w.to(b,M,C?C(S,b,v):0),w._ease=oe.none;w.duration()?l=h=0:a.timeline=0}else if(p){kr(bn(w.vars.defaults,{ease:"none"})),w._ease=ms(p.ease||i.ease||"none");var N=0,R,D,F;if(rn(p))p.forEach(function(V){return w.to(v,V,">")}),w.duration();else{M={};for(_ in p)_==="ease"||_==="easeEach"||tg(_,p[_],M,p.easeEach);for(_ in M)for(R=M[_].sort(function(V,z){return V.t-z.t}),N=0,S=0;S<R.length;S++)D=R[S],F={ease:D.e,duration:(D.t-(S?R[S-1].t:0))/100*l},F[_]=D.v,w.to(v,F,N),N+=F.duration;w.duration()<l&&w.to({},{duration:l-w.duration()})}}l||a.duration(l=w.duration())}else a.timeline=0;return f===!0&&!lh&&(Vi=Ti(a),Pe.killTweensOf(v),Vi=0),ri(g,Ti(a),r),i.reversed&&a.reverse(),i.paused&&a.paused(!0),(u||!l&&!p&&a._start===Re(g._time)&&_n(u)&&Em(Ti(a))&&g.data!=="nested")&&(a._tTime=-ge,a.render(Math.max(0,-h)||0)),m&&tf(Ti(a),m),a}var e=t.prototype;return e.render=function(i,r,o){var a=this._time,c=this._tDur,l=this._dur,h=i<0,u=i>c-ge&&!h?c:i<ge?0:i,d,f,p,x,m,g,v,w;if(!l)Rm(this,i,r,o);else if(u!==this._tTime||!i||o||!this._initted&&this._tTime||this._startAt&&this._zTime<0!==h||this._lazy){if(d=u,w=this.timeline,this._repeat){if(x=l+this._rDelay,this._repeat<-1&&h)return this.totalTime(x*100+i,r,o);if(d=Re(u%x),u===c?(p=this._repeat,d=l):(m=Re(u/x),p=~~m,p&&p===m?(d=l,p--):d>l&&(d=l)),g=this._yoyo&&p&1,g&&(d=l-d),m=Ws(this._tTime,x),d===a&&!o&&this._initted&&p===m)return this._tTime=u,this;p!==m&&this.vars.repeatRefresh&&!g&&!this._lock&&d!==x&&this._initted&&(this._lock=o=1,this.render(Re(x*p),!0).invalidate()._lock=0)}if(!this._initted){if(ef(this,h?i:d,o,r,u))return this._tTime=0,this;if(a!==this._time&&!(o&&this.vars.repeatRefresh&&p!==m))return this;if(l!==this._dur)return this.render(i,r,o)}if(this._rEase){var S=d<a;if(S!==this._inv){var M=S?a:l-a;this._inv=S,this._from&&(this.ratio=1-this.ratio),this._invRatio=this.ratio,this._invTime=a,this._invRecip=M?(S?-1:1)/M:0,this._invScale=S?-this.ratio:1-this.ratio,this._invEase=S?this._rEase:this._ease}this.ratio=v=this._invRatio+this._invScale*this._invEase((d-this._invTime)*this._invRecip)}else this.ratio=v=this._ease(d/l);if(this._from&&(this.ratio=v=1-v),this._tTime=u,this._time=d,!this._act&&this._ts&&(this._act=1,this._lazy=0),!a&&u&&!r&&!m&&(Mn(this,"onStart"),this._tTime!==u))return this;for(f=this._pt;f;)f.r(v,f.d),f=f._next;w&&w.render(i<0?i:w._dur*w._ease(d/this._dur),r,o)||this._startAt&&(this._zTime=i),this._onUpdate&&!r&&(h&&ih(this,i,r,o),Mn(this,"onUpdate")),this._repeat&&p!==m&&this.vars.onRepeat&&!r&&this.parent&&Mn(this,"onRepeat"),(u===this._tDur||!u)&&this._tTime===u&&(h&&!this._onUpdate&&ih(this,i,!0,!0),(i||!l)&&(u===this._tDur&&this._ts>0||!u&&this._ts<0)&&Hi(this,1),!r&&!(h&&!a)&&(u||a||g)&&(Mn(this,u===c?"onComplete":"onReverseComplete",!0),this._prom&&!(u<c&&this.timeScale()>0)&&this._prom()))}return this},e.targets=function(){return this._targets},e.invalidate=function(i){return(!i||!this.vars.runBackwards)&&(this._startAt=0),this._pt=this._op=this._onUpdate=this._lazy=this.ratio=0,this._ptLookup=[],this.timeline&&this.timeline.invalidate(i),s.prototype.invalidate.call(this,i)},e.resetTo=function(i,r,o,a,c){Xr||Hn.wake(),this._ts||this.play();var l=Math.min(this._dur,(this._dp._time-this._start)*this._ts),h;return this._initted||_h(this,l),h=this._ease(l/this._dur),Qm(this,i,r,o,a,h,l,c)?this.resetTo(i,r,o,a,1):(Sa(this,0),this.parent||Qd(this._dp,this,"_first","_last",this._dp._sort?"_start":0),this.render(0))},e.kill=function(i,r){if(r===void 0&&(r="all"),!i&&(!r||r==="all"))return this._lazy=this._pt=0,this.parent?Fr(this):this.scrollTrigger&&this.scrollTrigger.kill(!!je),this;if(this.timeline){var o=this.timeline.totalDuration();return this.timeline.killTweensOf(i,r,Vi&&Vi.vars.overwrite!==!0)._first||Fr(this),this.parent&&o!==this.timeline.totalDuration()&&Xs(this,this._dur*this.timeline._tDur/o,0,1),this}var a=this._targets,c=i?Nn(i):a,l=this._ptLookup,h=this._pt,u,d,f,p,x,m,g;if((!r||r==="all")&&Tm(a,c))return r==="all"&&(this._pt=0),Fr(this);for(u=this._op=this._op||[],r!=="all"&&(on(r)&&(x={},Ei(r,function(v){return x[v]=1}),r=x),r=jm(a,r)),g=a.length;g--;)if(~c.indexOf(a[g])){d=l[g],r==="all"?(u[g]=r,p=d,f={}):(f=u[g]=u[g]||{},p=r);for(x in p)m=d&&d[x],m&&((!("kill"in m.d)||m.d.kill(x)===!0)&&ya(this,m,"_pt"),delete d[x]),f!=="all"&&(f[x]=1)}return this._initted&&!this._pt&&h&&Fr(this),this},t.to=function(i,r){return new t(i,r,arguments[2])},t.from=function(i,r){return zr(1,arguments)},t.delayedCall=function(i,r,o,a){return new t(r,0,{immediateRender:!1,lazy:!1,overwrite:!1,delay:i,onComplete:r,onReverseComplete:r,onCompleteParams:o,onReverseCompleteParams:o,callbackScope:a})},t.fromTo=function(i,r,o){return zr(2,arguments)},t.set=function(i,r){return r.duration=0,r.repeatDelay||(r.repeat=0),new t(i,r)},t.killTweensOf=function(i,r,o){return Pe.killTweensOf(i,r,o)},t})(qr);bn(Ve.prototype,{_targets:[],_lazy:0,_startAt:0,_op:0,_onInit:0});Ei("staggerTo,staggerFrom,staggerFromTo",function(s){Ve[s]=function(){var t=new gn,e=sh.call(arguments,0);return e.splice(s==="staggerFromTo"?5:4,0,0),t[s].apply(t,e)}});var xh=function(t,e,n){return t[e]=n},gf=function(t,e,n){return t[e](n)},eg=function(t,e,n,i){return t[e](i.fp,n)},ng=function(t,e,n){return t.setAttribute(e,n)},_f=function(t,e){return Oe(t[e])?gf:zd(t[e])&&t.setAttribute?ng:xh},xf=function(t,e){return e.set(e.t,e.p,Math.round((e.s+e.c*t)*1e6)/1e6,e)},ig=function(t,e){return e.set(e.t,e.p,!!(e.s+e.c*t),e)},sg=function(t,e){var n=e._pt,i="";if(!t&&e.b)i=e.b;else if(t===1&&e.e)i=e.e;else{for(;n;)i=n.p+(n.m?n.m(n.s+n.c*t):Math.round((n.s+n.c*t)*1e4)/1e4)+i,n=n._next;i+=e.c}e.set(e.t,e.p,i,e)},vh=function(t,e){for(var n=e._pt;n;)n.r(t,n.d),n=n._next},rg=function(t,e,n,i){for(var r=this._pt,o;r;)o=r._next,r.p===i&&r.modifier(t,e,n),r=o},og=function(t){for(var e=this._pt,n,i;e;)i=e._next,e.p===t&&!e.op||e.op===t?ya(this,e,"_pt"):e.dep||(n=1),e=i;return!n},ag=function(t,e,n,i){i.mSet(t,e,i.m.call(i.tween,n,i.mt),i)},lg=function(t){for(var e=t._pt,n,i,r,o;e;){for(n=e._next,i=r;i&&i.pr>e.pr;)i=i._next;(e._prev=i?i._prev:o)?e._prev._next=e:r=e,(e._next=i)?i._prev=e:o=e,e=n}t._pt=r},Ys=(function(){function s(e,n,i,r,o,a,c,l,h){this.t=n,this.s=r,this.c=o,this.p=i,this.r=a||xf,this.d=c||this,this.set=l||xh,this.pr=h||0,this._next=e,e&&(e._prev=this)}var t=s.prototype;return t.modifier=function(n,i,r){this.mSet=this.mSet||this.set,this.set=ag,this.m=n,this.mt=r,this.tween=i},s})();Ei(dh+"parent,duration,ease,delay,overwrite,runBackwards,startAt,yoyo,immediateRender,repeat,repeatDelay,data,paused,reversed,lazy,callbackScope,stringFilter,id,yoyoEase,stagger,inherit,repeatRefresh,keyframes,autoRevert,scrollTrigger,easeReverse",function(s){return uh[s]=1});Sn.TweenMax=Sn.TweenLite=Ve;Sn.TimelineLite=Sn.TimelineMax=gn;Pe=new gn({sortChildren:!1,defaults:Gr,autoRemoveChildren:!0,id:"root",smoothChildTiming:!0});Gs.stringFilter=Vm;var gs=[],da={},cg=[],Od=0,hg=0,Qc=function(t){return(da[t]||cg).map(function(e){return e()})},Yr=function(){var t=Date.now(),e=[];t-Od>2&&(Qc("matchMediaInit"),gs.forEach(function(n){var i=n.queries,r=n.conditions,o,a,c,l;for(a in i)o=si.matchMedia(i[a]).matches,o&&(c=1),o!==r[a]&&(r[a]=o,l=1);l&&(n.revert(),c&&e.push(n))}),Qc("matchMediaRevert"),e.forEach(function(n){return n.onMatch(n,function(i){return n.add(null,i)})}),Od=t,Qc("matchMedia"))},vf=(function(){function s(e,n){this.selector=n&&rh(n),this.data=[],this._r=[],this.isReverted=!1,this.id=hg++,e&&this.add(e)}var t=s.prototype;return t.add=function(n,i,r){Oe(n)&&(r=i,i=n,n=Oe);var o=this,a=function(){var l=Ee,h=o.selector,u;return l&&l!==o&&l.data.push(o),r&&(o.selector=rh(r)),Ee=o,u=i.apply(o,arguments),Oe(u)&&o._r.push(u),Ee=l,o.selector=h,o.isReverted=!1,u};return o.last=a,n===Oe?a(o,function(c){return o.add(null,c)}):n?o[n]=a:a},t.ignore=function(n){var i=Ee;Ee=null,n(this),Ee=i},t.getTweens=function(){var n=[];return this.data.forEach(function(i){return i instanceof s?n.push.apply(n,i.getTweens()):i instanceof Ve&&!(i.parent&&i.parent.data==="nested")&&n.push(i)}),n},t.clear=function(){this._r.length=this.data.length=0},t.kill=function(n,i){var r=this;if(n?(function(){for(var a=r.getTweens(),c=r.data.length,l;c--;)l=r.data[c],l.data==="isFlip"&&(l.revert(),l.getChildren(!0,!0,!1).forEach(function(h){return a.splice(a.indexOf(h),1)}));for(a.map(function(h){return{g:h._dur||h._delay||h._sat&&!h._sat.vars.immediateRender?h.globalTime(0):-1/0,t:h}}).sort(function(h,u){return u.g-h.g||-1/0}).forEach(function(h){return h.t.revert(n)}),c=r.data.length;c--;)l=r.data[c],l instanceof gn?l.data!=="nested"&&(l.scrollTrigger&&l.scrollTrigger.revert(),l.kill()):!(l instanceof Ve)&&l.revert&&l.revert(n);r._r.forEach(function(h){return h(n,r)}),r.isReverted=!0})():this.data.forEach(function(a){return a.kill&&a.kill()}),this.clear(),i){for(var o=gs.length;o--;)gs[o].id===this.id&&gs.splice(o,1);this._mqs&&this._mqs.forEach(function(a){return a.removeListener?a.removeListener(Yr):a.removeEventListener("change",Yr)}),this._mqs=null}},t.revert=function(n){this.kill(n||{})},s})(),ug=(function(){function s(e){this.contexts=[],this.scope=e,Ee&&Ee.data.push(this)}var t=s.prototype;return t.add=function(n,i,r){oi(n)||(n={matches:n});var o=new vf(0,r||this.scope),a=o.conditions={},c,l,h;Ee&&!o.selector&&(o.selector=Ee.selector),this.contexts.push(o),i=o.add("onMatch",i),o.queries=n;for(l in n)l==="all"?h=1:(c=si.matchMedia(n[l]),c&&(gs.indexOf(o)<0&&gs.push(o),(a[l]=c.matches)&&(h=1),c.addListener?c.addListener(Yr):c.addEventListener("change",Yr),(o._mqs||(o._mqs=[])).push(c)));return h&&i(o,function(u){return o.add(null,u)}),this},t.revert=function(n){this.kill(n||{})},t.kill=function(n){this.contexts.forEach(function(i){return i.kill(n,!0)})},s})(),va={registerPlugin:function(){for(var t=arguments.length,e=new Array(t),n=0;n<t;n++)e[n]=arguments[n];e.forEach(function(i){return uf(i)})},timeline:function(t){return new gn(t)},getTweensOf:function(t,e){return Pe.getTweensOf(t,e)},getProperty:function(t,e,n,i){on(t)&&(t=Nn(t)[0]);var r=Br(t||{}).get,o=n?Kd:Jd;return n==="native"&&(n=""),t&&(e?o((Ln[e]&&Ln[e].get||r)(t,e,n,i)):function(a,c,l){return o((Ln[a]&&Ln[a].get||r)(t,a,c,l))})},quickSetter:function(t,e,n){if(t=Nn(t),t.length>1){var i=t.map(function(h){return wn.quickSetter(h,e,n)}),r=i.length;return function(h){for(var u=r;u--;)i[u](h)}}t=t[0]||{};var o=Ln[e],a=Br(t),c=a.harness&&(a.harness.aliases||{})[e]||e,l=o?function(h){var u=new o;zs._pt=0,u.init(t,n?h+n:h,zs,0,[t]),u.render(1,u),zs._pt&&vh(1,zs)}:a.set(t,c);return o?l:function(h){return l(t,c,n?h+n:h,a,1)}},quickTo:function(t,e,n){var i,r=wn.to(t,bn((i={},i[e]="+=0.1",i.paused=!0,i.stagger=0,i),n||{})),o=function(c,l,h){return r.resetTo(e,c,l,h)};return o.tween=r,o},isTweening:function(t){return Pe.getTweensOf(t,!0).length>0},defaults:function(t){return t&&t.ease&&(t.ease=ms(t.ease,Gr.ease)),Ld(Gr,t||{})},config:function(t){return Ld(Gs,t||{})},registerEffect:function(t){var e=t.name,n=t.effect,i=t.plugins,r=t.defaults,o=t.extendTimeline;(i||"").split(",").forEach(function(a){return a&&!Ln[a]&&!Sn[a]&&Hr(e+" effect requires "+a+" plugin.")}),Zc[e]=function(a,c,l){return n(Nn(a),bn(c||{},r),l)},o&&(gn.prototype[e]=function(a,c,l){return this.add(Zc[e](a,oi(c)?c:(l=c)&&{},this),l)})},registerEase:function(t,e){oe[t]=ms(e)},parseEase:function(t,e){return arguments.length?ms(t,e):oe},getById:function(t){return Pe.getById(t)},exportRoot:function(t,e){t===void 0&&(t={});var n=new gn(t),i,r;for(n.smoothChildTiming=_n(t.smoothChildTiming),Pe.remove(n),n._dp=0,n._time=n._tTime=Pe._time,i=Pe._first;i;)r=i._next,(e||!(!i._dur&&i instanceof Ve&&i.vars.onComplete===i._targets[0]))&&ri(n,i,i._start-i._delay),i=r;return ri(Pe,n,0),n},context:function(t,e){return t?new vf(t,e):Ee},matchMedia:function(t){return new ug(t)},matchMediaRefresh:function(){return gs.forEach(function(t){var e=t.conditions,n,i;for(i in e)e[i]&&(e[i]=!1,n=1);n&&t.revert()})||Yr()},addEventListener:function(t,e){var n=da[t]||(da[t]=[]);~n.indexOf(e)||n.push(e)},removeEventListener:function(t,e){var n=da[t],i=n&&n.indexOf(e);i>=0&&n.splice(i,1)},utils:{wrap:Om,wrapYoyo:Bm,distribute:rf,random:af,snap:of,normalize:Fm,getUnit:Wi,clamp:Lm,splitColor:df,toArray:Nn,selector:rh,mapRange:cf,pipe:Nm,unitize:Um,interpolate:km,shuffle:sf},install:Wd,effects:Zc,ticker:Hn,updateRoot:gn.updateRoot,plugins:Ln,globalTimeline:Pe,core:{PropTween:Ys,globals:qd,Tween:Ve,Timeline:gn,Animation:qr,getCache:Br,_removeLinkedListItem:ya,reverting:function(){return je},context:function(t){return t&&Ee&&(Ee.data.push(t),t._ctx=Ee),Ee},suppressOverwrites:function(t){return lh=t}}};Ei("to,from,fromTo,delayedCall,set,killTweensOf",function(s){return va[s]=Ve[s]});Hn.add(gn.updateRoot);zs=va.to({},{duration:0});var dg=function(t,e){for(var n=t._pt;n&&n.p!==e&&n.op!==e&&n.fp!==e;)n=n._next;return n},fg=function(t,e){var n=t._targets,i,r,o;for(i in e)for(r=n.length;r--;)o=t._ptLookup[r][i],o&&(o=o.d)&&(o._pt&&(o=dg(o,i)),o&&o.modifier&&o.modifier(e[i],t,n[r],i))},jc=function(t,e){return{name:t,headless:1,rawVars:1,init:function(i,r,o){o._onInit=function(a){var c,l;if(on(r)&&(c={},Ei(r,function(h){return c[h]=1}),r=c),e){c={};for(l in r)c[l]=e(r[l]);r=c}fg(a,r)}}}},wn=va.registerPlugin({name:"attr",init:function(t,e,n,i,r){var o,a,c;this.tween=n;for(o in e)c=t.getAttribute(o)||"",a=this.add(t,"setAttribute",(c||0)+"",e[o],i,r,0,0,o),a.op=o,a.b=c,this._props.push(o)},render:function(t,e){for(var n=e._pt;n;)je?n.set(n.t,n.p,n.b,n):n.r(t,n.d),n=n._next}},{name:"endArray",headless:1,init:function(t,e){for(var n=e.length;n--;)this.add(t,n,t[n]||0,e[n],0,0,0,0,0,1)}},jc("roundProps",oh),jc("modifiers"),jc("snap",of))||va;Ve.version=gn.version=wn.version="3.15.1";Hd=1;ch()&&qs();var US=oe.Power0,FS=oe.Power1,OS=oe.Power2,BS=oe.Power3,kS=oe.Power4,zS=oe.Linear,VS=oe.Quad,GS=oe.Cubic,HS=oe.Quart,WS=oe.Quint,XS=oe.Strong,qS=oe.Elastic,YS=oe.Back,ZS=oe.SteppedEase,$S=oe.Bounce,JS=oe.Sine,KS=oe.Expo,QS=oe.Circ;var lp=0,au=1,cp=2;var Es=1,Fl=2,ns=3,xi=0,en=1,Qe=2,Cs=0,is=1,Rs=2,lu=3,cu=4,hp=5;var Ps=100,up=101,dp=102,fp=103,pp=104,mp=200,gp=201,_p=202,xp=203,hu=204,uu=205,vp=206,yp=207,Mp=208,Sp=209,bp=210,wp=211,Tp=212,Ap=213,Ep=214,nl=0,il=1,sl=2,cr=3,rl=4,ol=5,al=6,ll=7,Ol=0,Cp=1,Rp=2,vi=0,du=1,fu=2,pu=3,mu=4,gu=5,_u=6,zo=7,Yh="attached",Pp="detached",xu=300,Bi=301,ss=302,Vo=303,Go=304,hr=1e3,ci=1001,cl=1002,Le=1003,Bl=1004;var vu=1005;var dn=1006,Ip=1007;var Is=1008;var vn=1009,yu=1010,Mu=1011,Ar=1012,kl=1013,ti=1014,yn=1015,ei=1016,zl=1017,Vl=1018,Ls=1020,Su=35902,bu=35899,wu=1021,Tu=1022,On=1023,di=1026,yi=1027,Gl=1028,Hl=1029,rs=1030,Wl=1031;var Xl=1033,Ho=33776,Wo=33777,Xo=33778,qo=33779,ql=35840,Yl=35841,Zl=35842,$l=35843,Jl=36196,Kl=37492,Ql=37496,jl=37488,tc=37489,Yo=37490,ec=37491,nc=37808,ic=37809,sc=37810,rc=37811,oc=37812,ac=37813,lc=37814,cc=37815,hc=37816,uc=37817,dc=37818,fc=37819,pc=37820,mc=37821,gc=36492,_c=36494,xc=36495,vc=36283,yc=36284,Zo=36285,Mc=36286;var lo=2300,hl=2301,tl=2302,Zh=2303,$h=2400,Jh=2401,Kh=2402;var Lp=3200;var $o=0,Dp=1,ki="",Ce="srgb",co="srgb-linear",ho="linear",pe="srgb";var el=7680;var Np=519,Up=512,Fp=513,Op=514,Au=515,Bp=516,kp=517,Eu=518,Cu=519,zp=35044,Ds=35048;var Ru="300 es",Fn=2e3,ur=2001;function pg(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}var mg={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(mg.Float16Array=Float16Array);function gg(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function uo(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Vp(){let s=uo("canvas");return s.style.display="block",s}var yf={},dr=null;function Pu(...s){let t="THREE."+s.shift();dr?dr("log",t,...s):console.log(t,...s)}function Gp(s){let t=s[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=s[1];e&&e.isStackTrace?s[0]+=" "+e.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function kt(...s){s=Gp(s);let t="THREE."+s.shift();if(dr)dr("warn",t,...s);else{let e=s[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...s)}}function Vt(...s){s=Gp(s);let t="THREE."+s.shift();if(dr)dr("error",t,...s);else{let e=s[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...s)}}function hi(...s){let t=s.join(" ");t in yf||(yf[t]=!0,kt(...s))}function Hp(s,t,e){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Wp={[nl]:nl,[sl]:al,[rl]:rl,[cr]:ol,[il]:il,[al]:sl,[ll]:ll,[ol]:cr},fi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let i=n[t];if(i!==void 0){let r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,t);t.target=null}}},an=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Mf=1234567,so=Math.PI/180,fr=180/Math.PI;function os(){let s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(an[s&255]+an[s>>8&255]+an[s>>16&255]+an[s>>24&255]+"-"+an[t&255]+an[t>>8&255]+"-"+an[t>>16&15|64]+an[t>>24&255]+"-"+an[e&63|128]+an[e>>8&255]+"-"+an[e>>16&255]+an[e>>24&255]+an[n&255]+an[n>>8&255]+an[n>>16&255]+an[n>>24&255]).toLowerCase()}function Qt(s,t,e){return Math.max(t,Math.min(e,s))}function Iu(s,t){return(s%t+t)%t}function _g(s,t,e,n,i){return n+(s-t)*(i-n)/(e-t)}function xg(s,t,e){return s!==t?(e-s)/(t-s):0}function ro(s,t,e){return(1-e)*s+e*t}function vg(s,t,e,n){return ro(s,t,1-Math.exp(-e*n))}function yg(s,t=1){return t-Math.abs(Iu(s,t*2)-t)}function Mg(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*(3-2*s))}function Sg(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*s*(s*(s*6-15)+10))}function bg(s,t){return s+Math.floor(Math.random()*(t-s+1))}function wg(s,t){return s+Math.random()*(t-s)}function Tg(s){return s*(.5-Math.random())}function Ag(s){s!==void 0&&(Mf=s);let t=Mf+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Eg(s){return s*so}function Cg(s){return s*fr}function Rg(s){return s>0&&Number.isInteger(s)&&2**Math.round(Math.log2(s))===s}function Pg(s){return Math.pow(2,Math.ceil(Math.log2(s)))}function Jo(s){return Math.pow(2,Math.floor(Math.log2(s)))}function Ig(s,t,e,n,i){let r=Math.cos,o=Math.sin,a=r(e/2),c=o(e/2),l=r((t+n)/2),h=o((t+n)/2),u=r((t-n)/2),d=o((t-n)/2),f=r((n-t)/2),p=o((n-t)/2);switch(i){case"XYX":s.set(a*h,c*u,c*d,a*l);break;case"YZY":s.set(c*d,a*h,c*u,a*l);break;case"ZXZ":s.set(c*u,c*d,a*h,a*l);break;case"XZX":s.set(a*h,c*p,c*f,a*l);break;case"YXY":s.set(c*f,a*h,c*p,a*l);break;case"ZYZ":s.set(c*p,c*f,a*h,a*l);break;default:kt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function Lu(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Xp(s,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return s;let e=Lu(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/e,-1)}function qp(s,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return s;let e=Lu(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*e)}var Ns={DEG2RAD:so,RAD2DEG:fr,generateUUID:os,clamp:Qt,euclideanModulo:Iu,mapLinear:_g,inverseLerp:xg,lerp:ro,damp:vg,pingpong:yg,smoothstep:Mg,smootherstep:Sg,randInt:bg,randFloat:wg,randFloatSpread:Tg,seededRandom:Ag,degToRad:Eg,radToDeg:Cg,isPowerOfTwo:Rg,ceilPowerOfTwo:Pg,floorPowerOfTwo:Jo,setQuaternionFromProperEuler:Ig,normalize:qp,denormalize:Xp},Bu=class Bu{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Qt(this.x,t.x,e.x),this.y=Qt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Qt(this.x,t,e),this.y=Qt(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Qt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Qt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*i+t.x,this.y=r*i+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Bu.prototype.isVector2=!0;var ct=Bu,_e=class{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,o,a){let c=n[i+0],l=n[i+1],h=n[i+2],u=n[i+3],d=r[o+0],f=r[o+1],p=r[o+2],x=r[o+3];if(u!==x||c!==d||l!==f||h!==p){let m=c*d+l*f+h*p+u*x;m<0&&(d=-d,f=-f,p=-p,x=-x,m=-m);let g=1-a;if(m<.9995){let v=Math.acos(m),w=Math.sin(v);g=Math.sin(g*v)/w,a=Math.sin(a*v)/w,c=c*g+d*a,l=l*g+f*a,h=h*g+p*a,u=u*g+x*a}else{c=c*g+d*a,l=l*g+f*a,h=h*g+p*a,u=u*g+x*a;let v=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=v,l*=v,h*=v,u*=v}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,i,r,o){let a=n[i],c=n[i+1],l=n[i+2],h=n[i+3],u=r[o],d=r[o+1],f=r[o+2],p=r[o+3];return t[e]=a*p+h*u+c*f-l*d,t[e+1]=c*p+h*d+l*u-a*f,t[e+2]=l*p+h*f+a*d-c*u,t[e+3]=h*p-a*u-c*d-l*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,i=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(i/2),u=a(r/2),d=c(n/2),f=c(i/2),p=c(r/2);switch(o){case"XYZ":this._x=d*h*u+l*f*p,this._y=l*f*u-d*h*p,this._z=l*h*p+d*f*u,this._w=l*h*u-d*f*p;break;case"YXZ":this._x=d*h*u+l*f*p,this._y=l*f*u-d*h*p,this._z=l*h*p-d*f*u,this._w=l*h*u+d*f*p;break;case"ZXY":this._x=d*h*u-l*f*p,this._y=l*f*u+d*h*p,this._z=l*h*p+d*f*u,this._w=l*h*u-d*f*p;break;case"ZYX":this._x=d*h*u-l*f*p,this._y=l*f*u+d*h*p,this._z=l*h*p-d*f*u,this._w=l*h*u+d*f*p;break;case"YZX":this._x=d*h*u+l*f*p,this._y=l*f*u+d*h*p,this._z=l*h*p-d*f*u,this._w=l*h*u-d*f*p;break;case"XZY":this._x=d*h*u-l*f*p,this._y=l*f*u-d*h*p,this._z=l*h*p+d*f*u,this._w=l*h*u+d*f*p;break;default:kt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],u=e[10],d=n+a+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-c)*f,this._y=(r-l)*f,this._z=(o-i)*f}else if(n>a&&n>u){let f=2*Math.sqrt(1+n-a-u);this._w=(h-c)/f,this._x=.25*f,this._y=(i+o)/f,this._z=(r+l)/f}else if(a>u){let f=2*Math.sqrt(1+a-n-u);this._w=(r-l)/f,this._x=(i+o)/f,this._y=.25*f,this._z=(c+h)/f}else{let f=2*Math.sqrt(1+u-n-a);this._w=(o-i)/f,this._x=(r+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Qt(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,i=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+o*a+i*l-r*c,this._y=i*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-i*a,this._w=o*h-n*a-i*c-r*l,this._onChangeCallback(),this}slerp(t,e){let n=t._x,i=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,i=-i,r=-r,o=-o,a=-a);let c=1-e;if(a<.9995){let l=Math.acos(a),h=Math.sin(l);c=Math.sin(c*l)/h,e=Math.sin(e*l)/h,this._x=this._x*c+n*e,this._y=this._y*c+i*e,this._z=this._z*c+r*e,this._w=this._w*c+o*e,this._onChangeCallback()}else this._x=this._x*c+n*e,this._y=this._y*c+i*e,this._z=this._z*c+r*e,this._w=this._w*c+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},ku=class ku{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Sf.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Sf.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*i-a*n),h=2*(a*e-r*i),u=2*(r*n-o*e);return this.x=e+c*l+o*u-a*h,this.y=n+c*h+a*l-r*u,this.z=i+c*u+r*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Qt(this.x,t.x,e.x),this.y=Qt(this.y,t.y,e.y),this.z=Qt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Qt(this.x,t,e),this.y=Qt(this.y,t,e),this.z=Qt(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Qt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,i=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=i*c-r*a,this.y=r*o-n*c,this.z=n*a-i*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return yh.copy(this).projectOnVector(t),this.sub(yh)}reflect(t){return this.sub(yh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Qt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};ku.prototype.isVector3=!0;var L=ku,yh=new L,Sf=new _e,zu=class zu{constructor(t,e,n,i,r,o,a,c,l){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,o,a,c,l)}set(t,e,n,i,r,o,a,c,l){let h=this.elements;return h[0]=t,h[1]=i,h[2]=a,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],u=n[7],d=n[2],f=n[5],p=n[8],x=i[0],m=i[3],g=i[6],v=i[1],w=i[4],S=i[7],M=i[2],y=i[5],_=i[8];return r[0]=o*x+a*v+c*M,r[3]=o*m+a*w+c*y,r[6]=o*g+a*S+c*_,r[1]=l*x+h*v+u*M,r[4]=l*m+h*w+u*y,r[7]=l*g+h*S+u*_,r[2]=d*x+f*v+p*M,r[5]=d*m+f*w+p*y,r[8]=d*g+f*S+p*_,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-n*r*h+n*a*c+i*r*l-i*o*c}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=h*o-a*l,d=a*c-h*r,f=l*r-o*c,p=e*u+n*d+i*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return t[0]=u*x,t[1]=(i*l-h*n)*x,t[2]=(a*n-i*o)*x,t[3]=d*x,t[4]=(h*e-i*c)*x,t[5]=(i*r-a*e)*x,t[6]=f*x,t[7]=(n*c-l*e)*x,t[8]=(o*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-i*l,i*c,-i*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return hi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Mh.makeScale(t,e)),this}rotate(t){return hi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Mh.makeRotation(-t)),this}translate(t,e){return hi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Mh.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};zu.prototype.isMatrix3=!0;var Zt=zu,Mh=new Zt,bf=new Zt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),wf=new Zt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Lg(){let s={enabled:!0,workingColorSpace:co,spaces:{},convert:function(i,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===pe&&(i.r=Di(i.r),i.g=Di(i.g),i.b=Di(i.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===pe&&(i.r=lr(i.r),i.g=lr(i.g),i.b=lr(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===ki?ho:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,o){return i.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[co]:{primaries:t,whitePoint:n,transfer:ho,toXYZ:bf,fromXYZ:wf,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ce},outputColorSpaceConfig:{drawingBufferColorSpace:Ce}},[Ce]:{primaries:t,whitePoint:n,transfer:pe,toXYZ:bf,fromXYZ:wf,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ce}}}),s}var re=Lg();function Di(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function lr(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var Zs,ul=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Zs===void 0&&(Zs=uo("canvas")),Zs.width=t.width,Zs.height=t.height;let i=Zs.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),n=Zs}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=uo("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=Di(r[o]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Di(e[n]/255)*255):e[n]=Di(e[n]);return{data:e,width:t.width,height:t.height}}else return kt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Dg=0,pr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Dg++}),this.uuid=os(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(Sh(i[o].image)):r.push(Sh(i[o]))}else r=Sh(i);n.url=r}return e||(t.images[this.uuid]=n),n}};function Sh(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?ul.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(kt("Texture: Unable to serialize Texture."),{})}var Ng=0,bh=new L,fn=class s extends fi{constructor(t=s.DEFAULT_IMAGE,e=s.DEFAULT_MAPPING,n=ci,i=ci,r=dn,o=Is,a=On,c=vn,l=s.DEFAULT_ANISOTROPY,h=ki){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ng++}),this.uuid=os(),this.name="",this.source=new pr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new ct(0,0),this.repeat=new ct(1,1),this.center=new ct(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Zt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(bh).x}get height(){return this.source.getSize(bh).y}get depth(){return this.source.getSize(bh).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){kt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){kt(`Texture.setValues(): property '${e}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==xu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case hr:t.x=t.x-Math.floor(t.x);break;case ci:t.x=t.x<0?0:1;break;case cl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case hr:t.y=t.y-Math.floor(t.y);break;case ci:t.y=t.y<0?0:1;break;case cl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};fn.DEFAULT_IMAGE=null;fn.DEFAULT_MAPPING=xu;fn.DEFAULT_ANISOTROPY=1;var Vu=class Vu{constructor(t=0,e=0,n=0,i=1){this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*i+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=Qt(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r,c=t.elements,l=c[0],h=c[4],u=c[8],d=c[1],f=c[5],p=c[9],x=c[2],m=c[6],g=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-x)<.01&&Math.abs(p-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+x)<.1&&Math.abs(p+m)<.1&&Math.abs(l+f+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let w=(l+1)/2,S=(f+1)/2,M=(g+1)/2,y=(h+d)/4,_=(u+x)/4,b=(p+m)/4;return w>S&&w>M?w<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(w),i=y/n,r=_/n):S>M?S<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(S),n=y/i,r=b/i):M<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(M),n=_/r,i=b/r),this.set(n,i,r,e),this}let v=Math.sqrt((m-p)*(m-p)+(u-x)*(u-x)+(d-h)*(d-h));return Math.abs(v)<.001&&(v=1),this.x=(m-p)/v,this.y=(u-x)/v,this.z=(d-h)/v,this.w=Math.acos((l+f+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Qt(this.x,t.x,e.x),this.y=Qt(this.y,t.y,e.y),this.z=Qt(this.z,t.z,e.z),this.w=Qt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Qt(this.x,t,e),this.y=Qt(this.y,t,e),this.z=Qt(this.z,t,e),this.w=Qt(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Qt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Vu.prototype.isVector4=!0;var ue=Vu,dl=class extends fi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:dn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new ue(0,0,t,e),this.scissorTest=!1,this.viewport=new ue(0,0,t,e),this.textures=[];let i=n.count;for(let r=0;r<i;r++)this.textures[r]=new fn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:dn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],c=a.images?a.images[0]:a.image;c.width=t,c.height=e,c.depth=n,a.isData3DTexture!==!0&&(a.isArrayTexture=c.depth>1)}let i=this._depthTexture;this.textures.length===0&&i!==null&&i.renderTarget===this&&(i.image.width=t,i.image.height=e,i.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let i=Object.assign({},t.textures[e].image);this.textures[e].source=new pr(i)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},En=class extends dl{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},fo=class extends fn{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Le,this.minFilter=Le,this.wrapR=ci,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var fl=class extends fn{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Le,this.minFilter=Le,this.wrapR=ci,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Ul=class Ul{constructor(t,e,n,i,r,o,a,c,l,h,u,d,f,p,x,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,o,a,c,l,h,u,d,f,p,x,m)}set(t,e,n,i,r,o,a,c,l,h,u,d,f,p,x,m){let g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=i,g[1]=r,g[5]=o,g[9]=a,g[13]=c,g[2]=l,g[6]=h,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=x,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ul().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,i=1/$s.setFromMatrixColumn(t,0).length(),r=1/$s.setFromMatrixColumn(t,1).length(),o=1/$s.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,i=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(i),l=Math.sin(i),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=o*h,f=o*u,p=a*h,x=a*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=f+p*l,e[5]=d-x*l,e[9]=-a*c,e[2]=x-d*l,e[6]=p+f*l,e[10]=o*c}else if(t.order==="YXZ"){let d=c*h,f=c*u,p=l*h,x=l*u;e[0]=d+x*a,e[4]=p*a-f,e[8]=o*l,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=f*a-p,e[6]=x+d*a,e[10]=o*c}else if(t.order==="ZXY"){let d=c*h,f=c*u,p=l*h,x=l*u;e[0]=d-x*a,e[4]=-o*u,e[8]=p+f*a,e[1]=f+p*a,e[5]=o*h,e[9]=x-d*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let d=o*h,f=o*u,p=a*h,x=a*u;e[0]=c*h,e[4]=p*l-f,e[8]=d*l+x,e[1]=c*u,e[5]=x*l+d,e[9]=f*l-p,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let d=o*c,f=o*l,p=a*c,x=a*l;e[0]=c*h,e[4]=x-d*u,e[8]=p*u+f,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=f*u+p,e[10]=d-x*u}else if(t.order==="XZY"){let d=o*c,f=o*l,p=a*c,x=a*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=d*u+x,e[5]=o*h,e[9]=f*u-p,e[2]=p*u-f,e[6]=a*h,e[10]=x*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Ug,t,Fg)}lookAt(t,e,n){let i=this.elements;return Tn.subVectors(t,e),Tn.lengthSq()===0&&(Tn.z=1),Tn.normalize(),qi.crossVectors(n,Tn),qi.lengthSq()===0&&(Math.abs(n.z)===1?Tn.x+=1e-4:Tn.z+=1e-4,Tn.normalize(),qi.crossVectors(n,Tn)),qi.normalize(),ba.crossVectors(Tn,qi),i[0]=qi.x,i[4]=ba.x,i[8]=Tn.x,i[1]=qi.y,i[5]=ba.y,i[9]=Tn.y,i[2]=qi.z,i[6]=ba.z,i[10]=Tn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],u=n[5],d=n[9],f=n[13],p=n[2],x=n[6],m=n[10],g=n[14],v=n[3],w=n[7],S=n[11],M=n[15],y=i[0],_=i[4],b=i[8],C=i[12],A=i[1],I=i[5],N=i[9],R=i[13],D=i[2],F=i[6],V=i[10],z=i[14],q=i[3],O=i[7],X=i[11],j=i[15];return r[0]=o*y+a*A+c*D+l*q,r[4]=o*_+a*I+c*F+l*O,r[8]=o*b+a*N+c*V+l*X,r[12]=o*C+a*R+c*z+l*j,r[1]=h*y+u*A+d*D+f*q,r[5]=h*_+u*I+d*F+f*O,r[9]=h*b+u*N+d*V+f*X,r[13]=h*C+u*R+d*z+f*j,r[2]=p*y+x*A+m*D+g*q,r[6]=p*_+x*I+m*F+g*O,r[10]=p*b+x*N+m*V+g*X,r[14]=p*C+x*R+m*z+g*j,r[3]=v*y+w*A+S*D+M*q,r[7]=v*_+w*I+S*F+M*O,r[11]=v*b+w*N+S*V+M*X,r[15]=v*C+w*R+S*z+M*j,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],u=t[6],d=t[10],f=t[14],p=t[3],x=t[7],m=t[11],g=t[15],v=c*f-l*d,w=a*f-l*u,S=a*d-c*u,M=o*f-l*h,y=o*d-c*h,_=o*u-a*h;return e*(x*v-m*w+g*S)-n*(p*v-m*M+g*y)+i*(p*w-x*M+g*_)-r*(p*S-x*y+m*_)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[1],o=t[5],a=t[9],c=t[2],l=t[6],h=t[10];return e*(o*h-a*l)-n*(r*h-a*c)+i*(r*l-o*c)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=t[9],d=t[10],f=t[11],p=t[12],x=t[13],m=t[14],g=t[15],v=e*a-n*o,w=e*c-i*o,S=e*l-r*o,M=n*c-i*a,y=n*l-r*a,_=i*l-r*c,b=h*x-u*p,C=h*m-d*p,A=h*g-f*p,I=u*m-d*x,N=u*g-f*x,R=d*g-f*m,D=v*R-w*N+S*I+M*A-y*C+_*b;if(D===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let F=1/D;return t[0]=(a*R-c*N+l*I)*F,t[1]=(i*N-n*R-r*I)*F,t[2]=(x*_-m*y+g*M)*F,t[3]=(d*y-u*_-f*M)*F,t[4]=(c*A-o*R-l*C)*F,t[5]=(e*R-i*A+r*C)*F,t[6]=(m*S-p*_-g*w)*F,t[7]=(h*_-d*S+f*w)*F,t[8]=(o*N-a*A+l*b)*F,t[9]=(n*A-e*N-r*b)*F,t[10]=(p*y-x*S+g*v)*F,t[11]=(u*S-h*y-f*v)*F,t[12]=(a*C-o*I-c*b)*F,t[13]=(e*I-n*C+i*b)*F,t[14]=(x*w-p*M-m*v)*F,t[15]=(h*M-u*w+d*v)*F,this}scale(t){let e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-i*c,l*c+i*a,0,l*a+i*c,h*a+n,h*c-i*o,0,l*c-i*a,h*c+i*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,o){return this.set(1,n,r,0,t,1,o,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,h=o+o,u=a+a,d=r*l,f=r*h,p=r*u,x=o*h,m=o*u,g=a*u,v=c*l,w=c*h,S=c*u,M=n.x,y=n.y,_=n.z;return i[0]=(1-(x+g))*M,i[1]=(f+S)*M,i[2]=(p-w)*M,i[3]=0,i[4]=(f-S)*y,i[5]=(1-(d+g))*y,i[6]=(m+v)*y,i[7]=0,i[8]=(p+w)*_,i[9]=(m-v)*_,i[10]=(1-(d+x))*_,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements;t.x=i[12],t.y=i[13],t.z=i[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=$s.set(i[0],i[1],i[2]).length(),a=$s.set(i[4],i[5],i[6]).length(),c=$s.set(i[8],i[9],i[10]).length();r<0&&(o=-o),Wn.copy(this);let l=1/o,h=1/a,u=1/c;return Wn.elements[0]*=l,Wn.elements[1]*=l,Wn.elements[2]*=l,Wn.elements[4]*=h,Wn.elements[5]*=h,Wn.elements[6]*=h,Wn.elements[8]*=u,Wn.elements[9]*=u,Wn.elements[10]*=u,e.setFromRotationMatrix(Wn),n.x=o,n.y=a,n.z=c,this}makePerspective(t,e,n,i,r,o,a=Fn,c=!1){let l=this.elements,h=2*r/(e-t),u=2*r/(n-i),d=(e+t)/(e-t),f=(n+i)/(n-i),p,x;if(c)p=r/(o-r),x=o*r/(o-r);else if(a===Fn)p=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===ur)p=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=u,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,i,r,o,a=Fn,c=!1){let l=this.elements,h=2/(e-t),u=2/(n-i),d=-(e+t)/(e-t),f=-(n+i)/(n-i),p,x;if(c)p=1/(o-r),x=o/(o-r);else if(a===Fn)p=-2/(o-r),x=-(o+r)/(o-r);else if(a===ur)p=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=u,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=p,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};Ul.prototype.isMatrix4=!0;var Xt=Ul,$s=new L,Wn=new Xt,Ug=new L(0,0,0),Fg=new L(1,1,1),qi=new L,ba=new L,Tn=new L,Tf=new Xt,Af=new _e,xn=class s{constructor(t=0,e=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,r=i[0],o=i[4],a=i[8],c=i[1],l=i[5],h=i[9],u=i[2],d=i[6],f=i[10];switch(e){case"XYZ":this._y=Math.asin(Qt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Qt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Qt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Qt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Qt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Qt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:kt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Tf.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Tf,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Af.setFromEuler(this),this.setFromQuaternion(Af,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};xn.DEFAULT_ORDER="XYZ";var po=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Og=0,Ef=new L,Js=new _e,Ci=new Xt,wa=new L,$r=new L,Bg=new L,kg=new _e,Cf=new L(1,0,0),Rf=new L(0,1,0),Pf=new L(0,0,1),If={type:"added"},zg={type:"removed"},Ks={type:"childadded",child:null},wh={type:"childremoved",child:null},Th=!0,Ah=!0,Ke=class s extends fi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Og++}),this.uuid=os(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let t=new L,e=new xn,n=new _e,i=new L(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Xt},normalMatrix:{value:new Zt}}),this.matrix=new Xt,this.matrixWorld=new Xt,this.matrixAutoUpdate=Th,this.matrixWorldAutoUpdate=Ah,this.matrixWorldNeedsUpdate=!1,this.layers=new po,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Js.setFromAxisAngle(t,e),this.quaternion.multiply(Js),this}rotateOnWorldAxis(t,e){return Js.setFromAxisAngle(t,e),this.quaternion.premultiply(Js),this}rotateX(t){return this.rotateOnAxis(Cf,t)}rotateY(t){return this.rotateOnAxis(Rf,t)}rotateZ(t){return this.rotateOnAxis(Pf,t)}translateOnAxis(t,e){return Ef.copy(t).applyQuaternion(this.quaternion),this.position.add(Ef.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Cf,t)}translateY(t){return this.translateOnAxis(Rf,t)}translateZ(t){return this.translateOnAxis(Pf,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ci.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?wa.copy(t):wa.set(t,e,n);let i=this.parent;this.updateWorldMatrix(!0,!1),$r.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ci.lookAt($r,wa,this.up):Ci.lookAt(wa,$r,this.up),this.quaternion.setFromRotationMatrix(Ci),i&&(Ci.extractRotation(i.matrixWorld),Js.setFromRotationMatrix(Ci),this.quaternion.premultiply(Js.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Vt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(If),Ks.child=t,this.dispatchEvent(Ks),Ks.child=null):Vt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(zg),wh.child=t,this.dispatchEvent(wh),wh.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ci.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ci.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ci),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(If),Ks.child=t,this.dispatchEvent(Ks),Ks.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose($r,t,Bg),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose($r,kg,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,i=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*i,r[13]+=n-r[1]*e-r[5]*n-r[9]*i,r[14]+=i-r[2]*e-r[6]*n-r[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,i.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(i.count=this.count),this.isInstancedMesh&&(i.type="InstancedMesh",i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(i.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(a=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(t.shapes,u)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));i.material=a}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];i.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),u=o(t.shapes),d=o(t.skeletons),f=o(t.animations),p=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),p.length>0&&(n.nodes=p)}return n.object=i,n;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return hi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Th}static set DEFAULT_MATRIX_AUTO_UPDATE(t){hi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Th=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return hi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Ah}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){hi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Ah=t}};Ke.DEFAULT_UP=new L(0,1,0);var tn=class extends Ke{constructor(){super(),this.isGroup=!0,this.type="Group"}},Vg={type:"move"},mr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new tn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new tn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new tn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let x of t.hand.values()){let m=e.getJointPose(x,n),g=this._getHandJoint(l,x);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,p=.005;l.inputState.pinching&&d>f+p?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&d<=f-p&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Vg)))}return a!==null&&(a.visible=i!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new tn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Yp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Xn={h:0,s:0,l:0},xs={h:0,s:0,l:0};function Eh(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}var Gt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ce){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,re.colorSpaceToWorking(this,e),this}setRGB(t,e,n,i=re.workingColorSpace){return this.r=t,this.g=e,this.b=n,re.colorSpaceToWorking(this,i),this}setHSL(t,e,n,i=re.workingColorSpace){if(t=Iu(t,1),e=Qt(e,0,1),n=Qt(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Eh(o,r,t+1/3),this.g=Eh(o,r,t),this.b=Eh(o,r,t-1/3)}return re.colorSpaceToWorking(this,i),this}setStyle(t,e=Ce){function n(r){r!==void 0&&parseFloat(r)<1&&kt("Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:kt("Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);kt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ce){let n=Yp[t.toLowerCase()];return n!==void 0?this.setHex(n,e):kt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Di(t.r),this.g=Di(t.g),this.b=Di(t.b),this}copyLinearToSRGB(t){return this.r=lr(t.r),this.g=lr(t.g),this.b=lr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ce){return re.workingToColorSpace(ln.copy(this),t),Math.round(Qt(ln.r*255,0,255))*65536+Math.round(Qt(ln.g*255,0,255))*256+Math.round(Qt(ln.b*255,0,255))}getHexString(t=Ce){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=re.workingColorSpace){re.workingToColorSpace(ln.copy(this),e);let n=ln.r,i=ln.g,r=ln.b,o=Math.max(n,i,r),a=Math.min(n,i,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case n:c=(i-r)/u+(i<r?6:0);break;case i:c=(r-n)/u+2;break;case r:c=(n-i)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=re.workingColorSpace){return re.workingToColorSpace(ln.copy(this),e),t.r=ln.r,t.g=ln.g,t.b=ln.b,t}getStyle(t=Ce){re.workingToColorSpace(ln.copy(this),t);let e=ln.r,n=ln.g,i=ln.b;return t!==Ce?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(Xn),this.setHSL(Xn.h+t,Xn.s+e,Xn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Xn),t.getHSL(xs),Xn.s===0&&(Xn.h=xs.h),xs.s===0&&(xs.h=Xn.h);let n=ro(Xn.h,xs.h,e),i=ro(Xn.s,xs.s,e),r=ro(Xn.l,xs.l,e);return this.setHSL(n,i,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*i,this.g=r[1]*e+r[4]*n+r[7]*i,this.b=r[2]*e+r[5]*n+r[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ln=new Gt;Gt.NAMES=Yp;var $n=class extends Ke{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new xn,this.environmentIntensity=1,this.environmentRotation=new xn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},qn=new L,Ri=new L,Ch=new L,Pi=new L,Qs=new L,js=new L,Lf=new L,Rh=new L,Ph=new L,Ih=new L,Lh=new ue,Dh=new ue,Nh=new ue,mo=class s{constructor(t=new L,e=new L,n=new L){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),qn.subVectors(t,e),i.cross(qn);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(t,e,n,i,r){qn.subVectors(i,e),Ri.subVectors(n,e),Ch.subVectors(t,e);let o=qn.dot(qn),a=qn.dot(Ri),c=qn.dot(Ch),l=Ri.dot(Ri),h=Ri.dot(Ch),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(l*c-a*h)*d,p=(o*h-a*c)*d;return r.set(1-f-p,p,f)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,Pi)===null?!1:Pi.x>=0&&Pi.y>=0&&Pi.x+Pi.y<=1}static getInterpolation(t,e,n,i,r,o,a,c){return this.getBarycoord(t,e,n,i,Pi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Pi.x),c.addScaledVector(o,Pi.y),c.addScaledVector(a,Pi.z),c)}static getInterpolatedAttribute(t,e,n,i,r,o){return Lh.setScalar(0),Dh.setScalar(0),Nh.setScalar(0),Lh.fromBufferAttribute(t,e),Dh.fromBufferAttribute(t,n),Nh.fromBufferAttribute(t,i),o.setScalar(0),o.addScaledVector(Lh,r.x),o.addScaledVector(Dh,r.y),o.addScaledVector(Nh,r.z),o}static isFrontFacing(t,e,n,i){return qn.subVectors(n,e),Ri.subVectors(t,e),qn.cross(Ri).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return qn.subVectors(this.c,this.b),Ri.subVectors(this.a,this.b),qn.cross(Ri).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return s.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return s.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,r){return s.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}containsPoint(t){return s.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return s.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,r=this.c,o,a;Qs.subVectors(i,n),js.subVectors(r,n),Rh.subVectors(t,n);let c=Qs.dot(Rh),l=js.dot(Rh);if(c<=0&&l<=0)return e.copy(n);Ph.subVectors(t,i);let h=Qs.dot(Ph),u=js.dot(Ph);if(h>=0&&u<=h)return e.copy(i);let d=c*u-h*l;if(d<=0&&c>=0&&h<=0&&c-h>0)return o=c/(c-h),e.copy(n).addScaledVector(Qs,o);Ih.subVectors(t,r);let f=Qs.dot(Ih),p=js.dot(Ih);if(p>=0&&f<=p)return e.copy(r);let x=f*l-c*p;if(x<=0&&l>=0&&p<=0)return a=l/(l-p),e.copy(n).addScaledVector(js,a);let m=h*p-f*u;if(m<=0&&u-h>=0&&f-p>=0)return Lf.subVectors(r,i),a=(u-h)/(u-h+(f-p)),e.copy(i).addScaledVector(Lf,a);let g=1/(m+x+d);return o=x*g,a=d*g,e.copy(n).addScaledVector(Qs,o).addScaledVector(js,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Jn=class{constructor(t=new L(1/0,1/0,1/0),e=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Yn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Yn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Yn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Yn):Yn.fromBufferAttribute(r,o),Yn.applyMatrix4(t.matrixWorld),this.expandByPoint(Yn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ta.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ta.copy(n.boundingBox)),Ta.applyMatrix4(t.matrixWorld),this.union(Ta)}let i=t.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Yn),Yn.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Jr),Aa.subVectors(this.max,Jr),tr.subVectors(t.a,Jr),er.subVectors(t.b,Jr),nr.subVectors(t.c,Jr),!Uh(Gg,tr,er,nr,Aa)))return!1;Yi.subVectors(er,tr),Zi.subVectors(nr,er),vs.subVectors(tr,nr);let e=[0,-Yi.z,Yi.y,0,-Zi.z,Zi.y,0,-vs.z,vs.y,Yi.z,0,-Yi.x,Zi.z,0,-Zi.x,vs.z,0,-vs.x,-Yi.y,Yi.x,0,-Zi.y,Zi.x,0,-vs.y,vs.x,0];return Uh(e,tr,er,nr,Aa)?(Ea.crossVectors(Yi,Zi),e=[Ea.x,Ea.y,Ea.z],Uh(e,tr,er,nr,Aa)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Yn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Yn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ii[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ii[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ii[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ii[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ii[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ii[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ii[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ii[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ii),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Ii=[new L,new L,new L,new L,new L,new L,new L,new L],Yn=new L,Ta=new Jn,tr=new L,er=new L,nr=new L,Yi=new L,Zi=new L,vs=new L,Jr=new L,Aa=new L,Ea=new L,ys=new L,Gg=[1,0,0,0,1,0,0,0,1];function Uh(s,t,e,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){ys.fromArray(s,r);let a=i.x*Math.abs(ys.x)+i.y*Math.abs(ys.y)+i.z*Math.abs(ys.z),c=t.dot(ys),l=e.dot(ys),h=n.dot(ys);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var Ge=new L,Ca=new ct,Hg=0,We=class extends fi{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Hg++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=zp,this.updateRanges=[],this.gpuType=yn,this.version=0,this._normalizationScale=t!==void 0?Lu(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Ca.fromBufferAttribute(this,e),Ca.applyMatrix3(t),this.setXY(e,Ca.x,Ca.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ge.fromBufferAttribute(this,e),Ge.applyMatrix3(t),this.setXYZ(e,Ge.x,Ge.y,Ge.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ge.fromBufferAttribute(this,e),Ge.applyMatrix4(t),this.setXYZ(e,Ge.x,Ge.y,Ge.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ge.fromBufferAttribute(this,e),Ge.applyNormalMatrix(t),this.setXYZ(e,Ge.x,Ge.y,Ge.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ge.fromBufferAttribute(this,e),Ge.transformDirection(t),this.setXYZ(e,Ge.x,Ge.y,Ge.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Xp(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):qp(t,this.array)}};var Ni=class extends We{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var go=class extends We{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Ft=class extends We{constructor(t,e,n){super(new Float32Array(t),e,n)}},Wg=new Jn,Kr=new L,Fh=new L,Kn=class{constructor(t=new L,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Wg.setFromPoints(t).getCenter(n);let i=0;for(let r=0,o=t.length;r<o;r++)i=Math.max(i,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Kr.subVectors(t,this.center);let e=Kr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(Kr,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Fh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Kr.copy(t.center).add(Fh)),this.expandByPoint(Kr.copy(t.center).sub(Fh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Xg=0,Un=new Xt,Oh=new Ke,ir=new L,An=new Jn,Qr=new Jn,ai=new L,Ra=new L,Pa=new L,me=class s extends fi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Xg++}),this.uuid=os(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(pg(t)?go:Ni)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Zt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Un.makeRotationFromQuaternion(t),this.applyMatrix4(Un),this}rotateX(t){return Un.makeRotationX(t),this.applyMatrix4(Un),this}rotateY(t){return Un.makeRotationY(t),this.applyMatrix4(Un),this}rotateZ(t){return Un.makeRotationZ(t),this.applyMatrix4(Un),this}translate(t,e,n){return Un.makeTranslation(t,e,n),this.applyMatrix4(Un),this}scale(t,e,n){return Un.makeScale(t,e,n),this.applyMatrix4(Un),this}lookAt(t){return Oh.lookAt(t),Oh.updateMatrix(),this.applyMatrix4(Oh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ir).negate(),this.translate(ir.x,ir.y,ir.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let i=0,r=t.length;i<r;i++){let o=t[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Ft(n,3))}else{let n=Math.min(t.length,e.count);for(let i=0;i<n;i++){let r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&kt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Jn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Vt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let r=e[n];An.setFromBufferAttribute(r),this.morphTargetsRelative?(Ra.addVectors(this.boundingBox.min,An.min),Pa.addVectors(this.boundingBox.max,An.max),this.boundingBox.expandByPoint(Ra),this.boundingBox.expandByPoint(Pa)):(this.boundingBox.expandByPoint(An.min),this.boundingBox.expandByPoint(An.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Vt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Kn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Vt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(t){let n=this.boundingSphere.center;if(An.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Qr.setFromBufferAttribute(a),this.morphTargetsRelative?(Ra.addVectors(An.min,Qr.min),Pa.addVectors(An.max,Qr.max),An.expandByPoint(Ra),An.expandByPoint(Pa)):(An.expandByPoint(Qr.min),An.expandByPoint(Qr.max))}An.getCenter(n);let i=0;for(let r=0,o=t.count;r<o;r++)ai.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(ai));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)ai.fromBufferAttribute(a,l),c&&(ir.fromBufferAttribute(t,l),ai.add(ir)),i=Math.max(i,n.distanceToSquared(ai))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&Vt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Vt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,i=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new We(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],c=[],l=new Uint8Array(n.count);for(let C=0;C<n.count;C++)a[C]=new L,c[C]=new L;let h=new L,u=new L,d=new L,f=new ct,p=new ct,x=new ct,m=new L,g=new L;function v(C,A,I){l[C]=l[A]=l[I]=1,h.fromBufferAttribute(n,C),u.fromBufferAttribute(n,A),d.fromBufferAttribute(n,I),f.fromBufferAttribute(r,C),p.fromBufferAttribute(r,A),x.fromBufferAttribute(r,I),u.sub(h),d.sub(h),p.sub(f),x.sub(f);let N=1/(p.x*x.y-x.x*p.y);isFinite(N)&&(m.copy(u).multiplyScalar(x.y).addScaledVector(d,-p.y).multiplyScalar(N),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-x.x).multiplyScalar(N),a[C].add(m),a[A].add(m),a[I].add(m),c[C].add(g),c[A].add(g),c[I].add(g))}let w=this.groups;w.length===0&&(w=[{start:0,count:t.count}]);for(let C=0,A=w.length;C<A;++C){let I=w[C],N=I.start,R=I.count;for(let D=N,F=Math.min(t.count,N+R);D<F;D+=3)v(t.getX(D+0),t.getX(D+1),t.getX(D+2))}let S=new L,M=new L,y=new L,_=new L;function b(C){y.fromBufferAttribute(i,C),_.copy(y);let A=a[C];S.copy(A),S.sub(y.multiplyScalar(y.dot(A))).normalize(),S.lengthSq()===0&&(Math.abs(_.x)<.9?S.set(1,0,0):S.set(0,1,0),S.crossVectors(_,S).normalize()),M.crossVectors(_,A);let N=M.dot(c[C])<0?-1:1;o.setXYZW(C,S.x,S.y,S.z,N)}for(let C=0,A=n.count;C<A;++C)l[C]&&b(C);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new We(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let i=new L,r=new L,o=new L,a=new L,c=new L,l=new L,h=new L,u=new L;if(t)for(let d=0,f=t.count;d<f;d+=3){let p=t.getX(d+0),x=t.getX(d+1),m=t.getX(d+2);i.fromBufferAttribute(e,p),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,m),h.subVectors(o,r),u.subVectors(i,r),h.cross(u),a.fromBufferAttribute(n,p),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,m),a.add(h),c.add(h),l.add(h),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let d=0,f=e.count;d<f;d+=3)i.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),h.subVectors(o,r),u.subVectors(i,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)ai.fromBufferAttribute(t,e),ai.normalize(),t.setXYZ(e,ai.x,ai.y,ai.z)}toNonIndexed(){function t(a,c){let l=a.array,h=a.itemSize,u=a.normalized,d=new l.constructor(c.length*h),f=0,p=0;for(let x=0,m=c.length;x<m;x++){a.isInterleavedBufferAttribute?f=c[x]*a.data.stride+a.offset:f=c[x]*h;for(let g=0;g<h;g++)d[p++]=l[f++]}return new We(d,h,u)}if(this.index===null)return kt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new s,n=this.index.array,i=this.attributes;for(let a in i){let c=i[a],l=t(c,n);e.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,u=l.length;h<u;h++){let d=l[h],f=t(d,n);c.push(f)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let i={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,d=l.length;u<d;u++){let f=l[u];h.push(f.toJSON(t.data))}h.length>0&&(i[c]=h,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let i=t.attributes;for(let l in i){let h=i[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],u=r[l];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,h=o.length;l<h;l++){let u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Bh=new L,qg=new L,Yg=new Zt,Zn=class{constructor(t=new L(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let i=Bh.subVectors(n,e).cross(qg.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let i=t.delta(Bh),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(i,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Yg.getNormalMatrix(t),i=this.coplanarPoint(Bh).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Zg=0,Qn=class extends fi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Zg++}),this.uuid=os(),this.name="",this.type="Material",this.blending=is,this.side=xi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=hu,this.blendDst=uu,this.blendEquation=Ps,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Gt(0,0,0),this.blendAlpha=0,this.depthFunc=cr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Np,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=el,this.stencilZFail=el,this.stencilZPass=el,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){kt(`Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){kt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector2&&n&&n.isVector2||i&&i.isEuler&&n&&n.isEuler||i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=i(t.textures),o=i(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Gt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Zn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ct().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ct().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Li=new L,kh=new L,Ia=new L,La=new L,gr=class{constructor(t=new L,e=new L(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Li)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Li.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Li.copy(this.origin).addScaledVector(this.direction,e),Li.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){kh.copy(t).add(e).multiplyScalar(.5),Ia.copy(e).sub(t).normalize(),La.copy(this.origin).sub(kh);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Ia),a=La.dot(this.direction),c=-La.dot(Ia),l=La.lengthSq(),h=Math.abs(1-o*o),u,d,f,p;if(h>0)if(u=o*c-a,d=o*a-c,p=r*h,u>=0)if(d>=-p)if(d<=p){let x=1/h;u*=x,d*=x,f=u*(u+o*d+2*a)+d*(o*u+d+2*c)+l}else d=r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;else d=-r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;else d<=-p?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l):d<=p?(u=0,d=Math.min(Math.max(-r,-c),r),f=d*(d+2*c)+l):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(kh).addScaledVector(Ia,d),f}intersectSphere(t,e){if(t.radius<0)return null;Li.subVectors(t.center,this.origin);let n=Li.dot(this.direction),i=Li.dot(Li)-n*n,r=t.radius*t.radius;if(i>r)return null;let o=Math.sqrt(r-i),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(n=(t.min.x-d.x)*l,i=(t.max.x-d.x)*l):(n=(t.max.x-d.x)*l,i=(t.min.x-d.x)*l),h>=0?(r=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),u>=0?(a=(t.min.z-d.z)*u,c=(t.max.z-d.z)*u):(a=(t.max.z-d.z)*u,c=(t.min.z-d.z)*u),n>c||a>i)||((a>n||n!==n)&&(n=a),(c<i||i!==i)&&(i=c),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,Li)!==null}intersectTriangle(t,e,n,i,r){let o=this.origin,a=this.direction,c=a.x,l=a.y,h=a.z,u=t.x-o.x,d=t.y-o.y,f=t.z-o.z,p=e.x-o.x,x=e.y-o.y,m=e.z-o.z,g=n.x-o.x,v=n.y-o.y,w=n.z-o.z,S=Math.abs(c),M=Math.abs(l),y=Math.abs(h),_,b,C,A,I,N,R,D,F,V,z,q;if(S>=M&&S>=y?(C=c,N=u,F=p,q=g,c>=0?(_=l,b=h,A=d,I=f,R=x,D=m,V=v,z=w):(_=h,b=l,A=f,I=d,R=m,D=x,V=w,z=v)):M>=y?(C=l,N=d,F=x,q=v,l>=0?(_=h,b=c,A=f,I=u,R=m,D=p,V=w,z=g):(_=c,b=h,A=u,I=f,R=p,D=m,V=g,z=w)):(C=h,N=f,F=m,q=w,h>=0?(_=c,b=l,A=u,I=d,R=p,D=x,V=g,z=v):(_=l,b=c,A=d,I=u,R=x,D=p,V=v,z=g)),C===0)return null;let O=_/C,X=b/C,j=1/C,at=A-O*N,Bt=I-X*N,Z=R-O*F,dt=D-X*F,bt=V-O*q,Lt=z-X*q,ut=bt*dt-Lt*Z,et=at*Lt-Bt*bt,At=Z*Bt-dt*at;if(i){if(ut<0||et<0||At<0)return null}else if((ut<0||et<0||At<0)&&(ut>0||et>0||At>0))return null;let lt=ut+et+At;if(lt===0)return null;let _t=j*(ut*N+et*F+At*q);return(lt>0?_t<0:_t>0)?null:this.at(_t/lt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},_r=class extends Qn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Gt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xn,this.combine=Ol,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Df=new Xt,Ms=new gr,Da=new Kn,Nf=new L,Na=new L,Ua=new L,Fa=new L,Uf=new L,Ff=new L,Of=new L,Oa=new ct,Ba=new ct,ka=new ct,zh=new ue,za=new ue,Bf=new L,Va=new L,ae=class extends Ke{constructor(t=new me,e=new _r){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let i=this.geometry,r=i.attributes[t],o=i.morphAttributes[t],a=i.morphTargetsRelative;n.fromBufferAttribute(r,e);let c=this.morphTargetInfluences;if(o&&c){za.setScalar(0);for(let l=0,h=o.length;l<h;l++){let u=c[l];u!==0&&(zh.fromBufferAttribute(o[l],e),a?za.addScaledVector(zh,u):za.addScaledVector(zh.sub(n),u))}n.add(za)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Da.copy(n.boundingSphere),Da.applyMatrix4(r),Ms.copy(t.ray).recast(t.near),!(Da.containsPoint(Ms.origin)===!1&&(Ms.intersectSphere(Da,Nf)===null||Ms.origin.distanceToSquared(Nf)>(t.far-t.near)**2))&&(Df.copy(r).invert(),Ms.copy(t.ray).applyMatrix4(Df),!(n.boundingBox!==null&&Ms.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Ms)))}_computeIntersections(t,e,n){let i,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,x=d.length;p<x;p++){let m=d[p],g=o[m.materialIndex],v=Math.max(m.start,f.start),w=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let S=v,M=w;S<M;S+=3){let y=a.getX(S),_=a.getX(S+1),b=a.getX(S+2);i=Ga(this,g,t,n,l,h,u,y,_,b),i&&(i.faceIndex=Math.floor(S/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{let p=Math.max(0,f.start),x=Math.min(a.count,f.start+f.count);for(let m=p,g=x;m<g;m+=3){let v=a.getX(m),w=a.getX(m+1),S=a.getX(m+2);i=Ga(this,o,t,n,l,h,u,v,w,S),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}else if(c!==void 0)if(Array.isArray(o))for(let p=0,x=d.length;p<x;p++){let m=d[p],g=o[m.materialIndex],v=Math.max(m.start,f.start),w=Math.min(c.count,Math.min(m.start+m.count,f.start+f.count));for(let S=v,M=w;S<M;S+=3){let y=S,_=S+1,b=S+2;i=Ga(this,g,t,n,l,h,u,y,_,b),i&&(i.faceIndex=Math.floor(S/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{let p=Math.max(0,f.start),x=Math.min(c.count,f.start+f.count);for(let m=p,g=x;m<g;m+=3){let v=m,w=m+1,S=m+2;i=Ga(this,o,t,n,l,h,u,v,w,S),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}}};function $g(s,t,e,n,i,r,o,a){let c;if(t.side===en?c=n.intersectTriangle(o,r,i,!0,a):c=n.intersectTriangle(i,r,o,t.side===xi,a),c===null)return null;Va.copy(a),Va.applyMatrix4(s.matrixWorld);let l=e.ray.origin.distanceTo(Va);return l<e.near||l>e.far?null:{distance:l,point:Va.clone(),object:s}}function Ga(s,t,e,n,i,r,o,a,c,l){s.getVertexAttribute("position",a,Na),s.getVertexAttribute("position",c,Ua),s.getVertexAttribute("position",l,Fa);let h=$g(s,t,e,n,Na,Ua,Fa,Bf);if(h){let u=new L;mo.getBarycoord(Bf,Na,Ua,Fa,u),i&&(s.getVertexAttribute("uv",a,Oa),s.getVertexAttribute("uv",c,Ba),s.getVertexAttribute("uv",l,ka),h.uv=new ct().addScaledVector(Oa,u.x).addScaledVector(Ba,u.y).addScaledVector(ka,u.z)),r&&(s.getVertexAttribute("uv1",a,Oa),s.getVertexAttribute("uv1",c,Ba),s.getVertexAttribute("uv1",l,ka),h.uv1=new ct().addScaledVector(Oa,u.x).addScaledVector(Ba,u.y).addScaledVector(ka,u.z)),o&&(s.getVertexAttribute("normal",a,Uf),s.getVertexAttribute("normal",c,Ff),s.getVertexAttribute("normal",l,Of),h.normal=new L().addScaledVector(Uf,u.x).addScaledVector(Ff,u.y).addScaledVector(Of,u.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:c,c:l,normal:new L,materialIndex:0};mo.getNormal(Na,Ua,Fa,d.normal),h.face=d,h.barycoord=u}return h}var jr=new ue,kf=new ue,zf=new ue,Vf=new ue,to=new ue,Ha=new L,Vh=new Kn,Gf=new Xt,Gh=new gr,_o=class extends ae{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Yh,this.bindMatrix=new Xt,this.bindMatrixInverse=new Xt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new Jn),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Ha),this.boundingBox.expandByPoint(Ha)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Kn),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Ha),this.boundingSphere.expandByPoint(Ha)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}raycast(t,e){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Vh.copy(this.boundingSphere),Vh.applyMatrix4(i),t.ray.intersectsSphere(Vh)!==!1&&(Gf.copy(i).invert(),Gh.copy(t.ray).applyMatrix4(Gf),!(this.boundingBox!==null&&Gh.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,Gh)))}getVertexAttribute(t,e,n){return super.getVertexAttribute(t,e,n),t==="position"?this.applyBoneTransform(e,n):(t==="normal"||t==="tangent")&&(to.set(n.x,n.y,n.z,0),this.applyBoneTransform(e,to),n.x=to.x,n.y=to.y,n.z=to.z),n}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new ue,e=this.geometry.attributes.skinWeight;for(let n=0,i=e.count;n<i;n++){t.fromBufferAttribute(e,n);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===Yh?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Pp?this.bindMatrixInverse.copy(this.bindMatrix).invert():kt("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let n=this.skeleton,i=this.geometry;kf.fromBufferAttribute(i.attributes.skinIndex,t),zf.fromBufferAttribute(i.attributes.skinWeight,t),e.isVector4?(jr.copy(e),e.set(0,0,0,0)):(jr.set(e.x,e.y,e.z,1),e.set(0,0,0)),jr.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let o=zf.getComponent(r);if(o!==0){let a=kf.getComponent(r);Vf.copy(jr).applyMatrix4(n.boneInverses[a]).applyMatrix4(n.bones[a].matrixWorld),e.addScaledVector(Vf,o)}}return e.isVector4&&(e.w=jr.w),e.applyMatrix4(this.bindMatrixInverse)}},xr=class extends Ke{constructor(){super(),this.isBone=!0,this.type="Bone"}},vr=class extends fn{constructor(t=null,e=1,n=1,i,r,o,a,c,l=Le,h=Le,u,d){super(null,o,a,c,l,h,i,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Hf=new Xt,Jg=new Xt,xo=class s{constructor(t=[],e=[]){this.uuid=os(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){kt("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new Xt)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let n=new Xt;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let t=this.bones,e=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,o=t.length;r<o;r++){let a=t[r]?t[r].matrixWorld:Jg;Hf.multiplyMatrices(a,e[r]),Hf.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new s(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let n=new vr(e,t,t,On,yn);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){let i=this.bones[e];if(i.name===t)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,i=t.bones.length;n<i;n++){let r=t.bones[n],o=e[r];o===void 0&&(kt("Skeleton: No bone found with UUID:",r),o=new xr),this.bones.push(o),this.boneInverses.push(new Xt().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){let t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,n=this.boneInverses;for(let i=0,r=e.length;i<r;i++){let o=e[i];t.bones.push(o.uuid);let a=n[i];t.boneInverses.push(a.toArray())}return t}},pi=class extends We{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},sr=new Xt,Wf=new Xt,Wa=[],Xf=new Jn,Kg=new Xt,eo=new ae,no=new Kn,bs=class extends ae{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new pi(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Kg)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Jn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,sr),Xf.copy(t.boundingBox).applyMatrix4(sr),this.boundingBox.union(Xf)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Kn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,sr),no.copy(t.boundingSphere).applyMatrix4(sr),this.boundingSphere.union(no)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(t,e){let n=this.matrixWorld,i=this.count;if(eo.geometry=this.geometry,eo.material=this.material,eo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),no.copy(this.boundingSphere),no.applyMatrix4(n),t.ray.intersectsSphere(no)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,sr),Wf.multiplyMatrices(n,sr),eo.matrixWorld=Wf,eo.raycast(t,Wa);for(let o=0,a=Wa.length;o<a;o++){let c=Wa[o];c.instanceId=r,c.object=this,e.push(c)}Wa.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new pi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new vr(new Float32Array(i*this.count),i,this.count,Gl,yn));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=i*t;return r[c]=a,r.set(n,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Ss=new Kn,Qg=new ct(.5,.5),Xa=new L,Ji=class{constructor(t=new Zn,e=new Zn,n=new Zn,i=new Zn,r=new Zn,o=new Zn){this.planes=[t,e,n,i,r,o]}set(t,e,n,i,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Fn,n=!1){let i=this.planes,r=t.elements,o=r[0],a=r[1],c=r[2],l=r[3],h=r[4],u=r[5],d=r[6],f=r[7],p=r[8],x=r[9],m=r[10],g=r[11],v=r[12],w=r[13],S=r[14],M=r[15];if(i[0].setComponents(l-o,f-h,g-p,M-v).normalize(),i[1].setComponents(l+o,f+h,g+p,M+v).normalize(),i[2].setComponents(l+a,f+u,g+x,M+w).normalize(),i[3].setComponents(l-a,f-u,g-x,M-w).normalize(),n)i[4].setComponents(c,d,m,S).normalize(),i[5].setComponents(l-c,f-d,g-m,M-S).normalize();else if(i[4].setComponents(l-c,f-d,g-m,M-S).normalize(),e===Fn)i[5].setComponents(l+c,f+d,g+m,M+S).normalize();else if(e===ur)i[5].setComponents(c,d,m,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ss.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ss.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ss)}intersectsSprite(t){Ss.center.set(0,0,0);let e=Qg.distanceTo(t.center);return Ss.radius=.7071067811865476+e,Ss.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ss)}intersectsSphere(t){let e=this.planes,n=t.center,i=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let i=e[n];if(Xa.x=i.normal.x>0?t.max.x:t.min.x,Xa.y=i.normal.y>0?t.max.y:t.min.y,Xa.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(Xa)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},qf=new Xt,pl=class s{constructor(){this.coordinateSystem=Fn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let i=0;i<e.length;i++){let r=e[i];qf.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[i]===void 0&&(n[i]=new Ji),n[i].setFromProjectionMatrix(qf,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let i=0;i<t._count;i++)e[i]===void 0&&(e[i]=new Ji),e[i].copy(n[i]);return this._count=t._count,this}clone(){return new s().copy(this)}};var Ui=class extends Qn{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Gt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Yf=new Xt,Qh=new gr,qa=new Kn,Ya=new L,Ki=class extends Ke{constructor(t=new me,e=new Ui){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),qa.copy(n.boundingSphere),qa.applyMatrix4(i),qa.radius+=r,t.ray.intersectsSphere(qa)===!1)return;Yf.copy(i).invert(),Qh.copy(t.ray).applyMatrix4(Yf);let a=r/i.getMaxScaleOnAxis(),c=a*a,l=n.index,u=n.attributes.position;if(l!==null){let d=Math.max(0,o.start),f=Math.min(l.count,o.start+o.count);for(let p=d,x=f;p<x;p++){let m=l.getX(p);Ya.fromBufferAttribute(u,m),Zf(Ya,m,c,i,t,e,this)}}else{let d=Math.max(0,o.start),f=Math.min(u.count,o.start+o.count);for(let p=d,x=f;p<x;p++)Ya.fromBufferAttribute(u,p),Zf(Ya,p,c,i,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Zf(s,t,e,n,i,r,o){let a=Qh.distanceSqToPoint(s);if(a<e){let c=new L;Qh.closestPointToPoint(s,c),c.applyMatrix4(n);let l=i.ray.origin.distanceTo(c);if(l<i.near||l>i.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var vo=class extends fn{constructor(t=[],e=Bi,n,i,r,o,a,c,l,h){super(t,e,n,i,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Cn=class extends fn{constructor(t,e,n,i,r,o,a,c,l){super(t,e,n,i,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Fi=class extends fn{constructor(t,e,n=ti,i,r,o,a=Le,c=Le,l,h=di,u=1){if(h!==di&&h!==yi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:u};super(d,i,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new pr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},yo=class extends Fi{constructor(t,e=ti,n=Bi,i,r,o=Le,a=Le,c,l=di){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,n,i,r,o,a,c,l),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Mo=class extends fn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},pn=class s extends me{constructor(t=1,e=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};let a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],u=[],d=0,f=0;p("z","y","x",-1,-1,n,e,t,o,r,0),p("z","y","x",1,-1,n,e,-t,o,r,1),p("x","z","y",1,1,t,n,e,i,o,2),p("x","z","y",1,-1,t,n,-e,i,o,3),p("x","y","z",1,-1,t,e,n,i,r,4),p("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(c),this.setAttribute("position",new Ft(l,3)),this.setAttribute("normal",new Ft(h,3)),this.setAttribute("uv",new Ft(u,2));function p(x,m,g,v,w,S,M,y,_,b,C){let A=S/_,I=M/b,N=S/2,R=M/2,D=y/2,F=_+1,V=b+1,z=0,q=0,O=new L;for(let X=0;X<V;X++){let j=X*I-R;for(let at=0;at<F;at++){let Bt=at*A-N;O[x]=Bt*v,O[m]=j*w,O[g]=D,l.push(O.x,O.y,O.z),O[x]=0,O[m]=0,O[g]=y>0?1:-1,h.push(O.x,O.y,O.z),u.push(at/_),u.push(1-X/b),z+=1}}for(let X=0;X<b;X++)for(let j=0;j<_;j++){let at=d+j+F*X,Bt=d+j+F*(X+1),Z=d+(j+1)+F*(X+1),dt=d+(j+1)+F*X;c.push(at,Bt,dt),c.push(Bt,Z,dt),q+=6}a.addGroup(f,q,C),f+=q,d+=z}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var So=class s extends me{constructor(t=1,e=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);let r=[],o=[],a=[],c=[],l=new L,h=new ct;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){let f=n+u/e*i;l.x=t*Math.cos(f),l.y=t*Math.sin(f),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[d]/t+1)/2,h.y=(o[d+1]/t+1)/2,c.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Ft(o,3)),this.setAttribute("normal",new Ft(a,3)),this.setAttribute("uv",new Ft(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.segments,t.thetaStart,t.thetaLength)}},yr=class s extends me{constructor(t=1,e=1,n=1,i=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;i=Math.floor(i),r=Math.floor(r);let h=[],u=[],d=[],f=[],p=0,x=[],m=n/2,g=0;v(),o===!1&&(t>0&&w(!0),e>0&&w(!1)),this.setIndex(h),this.setAttribute("position",new Ft(u,3)),this.setAttribute("normal",new Ft(d,3)),this.setAttribute("uv",new Ft(f,2));function v(){let S=new L,M=new L,y=0,_=(e-t)/n;for(let b=0;b<=r;b++){let C=[],A=b/r,I=A*(e-t)+t;for(let N=0;N<=i;N++){let R=N/i,D=R*c+a,F=Math.sin(D),V=Math.cos(D);M.x=I*F,M.y=-A*n+m,M.z=I*V,u.push(M.x,M.y,M.z),S.set(F,_,V).normalize(),d.push(S.x,S.y,S.z),f.push(R,1-A),C.push(p++)}x.push(C)}for(let b=0;b<i;b++)for(let C=0;C<r;C++){let A=x[C][b],I=x[C+1][b],N=x[C+1][b+1],R=x[C][b+1];(t>0||C!==0)&&(h.push(A,I,R),y+=3),(e>0||C!==r-1)&&(h.push(I,N,R),y+=3)}l.addGroup(g,y,0),g+=y}function w(S){let M=p,y=new ct,_=new L,b=0,C=S===!0?t:e,A=S===!0?1:-1;for(let N=1;N<=i;N++)u.push(0,m*A,0),d.push(0,A,0),f.push(.5,.5),p++;let I=p;for(let N=0;N<=i;N++){let D=N/i*c+a,F=Math.cos(D),V=Math.sin(D);_.x=C*V,_.y=m*A,_.z=C*F,u.push(_.x,_.y,_.z),d.push(0,A,0),y.x=F*.5+.5,y.y=V*.5*A+.5,f.push(y.x,y.y),p++}for(let N=0;N<i;N++){let R=M+N,D=I+N;S===!0?h.push(D,D+1,R):h.push(D+1,D,R),b+=3}l.addGroup(g,b,S===!0?1:2),g+=b}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},bo=class s extends yr{constructor(t=1,e=1,n=32,i=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,i,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new s(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Rn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){kt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,i=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(i),e.push(r),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),i=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(i=Math.floor(a+(c-a)/2),l=n[i]-o,l<0)a=i+1;else if(l>0)c=i-1;else{c=i;break}if(i=c,n[i]===o)return i/(r-1);let h=n[i],d=n[i+1]-h,f=(o-h)/d;return(i+f)/(r-1)}getTangent(t,e){let i=t-1e-4,r=t+1e-4;i<0&&(i=0),r>1&&(r=1);let o=this.getPoint(i),a=this.getPoint(r),c=e||(o.isVector2?new ct:new L);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new L,i=[],r=[],o=[],a=new L,c=new Xt;for(let f=0;f<=t;f++){let p=f/t;i[f]=this.getTangentAt(p,new L)}r[0]=new L,o[0]=new L;let l=Number.MAX_VALUE,h=Math.abs(i[0].x),u=Math.abs(i[0].y),d=Math.abs(i[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),d<=l&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],a),o[0].crossVectors(i[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(i[f-1],i[f]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(Qt(i[f-1].dot(i[f]),-1,1));r[f].applyMatrix4(c.makeRotationAxis(a,p))}o[f].crossVectors(i[f],r[f])}if(e===!0){let f=Math.acos(Qt(r[0].dot(r[t]),-1,1));f/=t,i[0].dot(a.crossVectors(r[0],r[t]))>0&&(f=-f);for(let p=1;p<=t;p++)r[p].applyMatrix4(c.makeRotationAxis(i[p],f*p)),o[p].crossVectors(i[p],r[p])}return{tangents:i,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Mr=class extends Rn{constructor(t=0,e=0,n=1,i=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new ct){let n=e,i=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(o?r=0:r=i),this.aClockwise===!0&&!o&&(r===i?r=-i:r=r-i);let a=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=c-this.aX,f=l-this.aY;c=d*h-f*u+this.aX,l=d*u+f*h+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},ml=class extends Mr{constructor(t,e,n,i,r,o){super(t,e,n,n,i,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Du(){let s=0,t=0,e=0,n=0;function i(r,o,a,c){s=r,t=a,e=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){i(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,u){let d=(o-r)/l-(a-r)/(l+h)+(a-o)/h,f=(a-o)/h-(c-o)/(h+u)+(c-a)/u;d*=h,f*=h,i(o,a,d,f)},calc:function(r){let o=r*r,a=o*r;return s+t*r+e*o+n*a}}}var $f=new L,Jf=new L,Hh=new Du,Wh=new Du,Xh=new Du,gl=class extends Rn{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new L){let n=e,i=this.points,r=i.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=i[(a-1)%r]:(Jf.subVectors(i[0],i[1]).add(i[0]),l=Jf);let u=i[a%r],d=i[(a+1)%r];if(this.closed||a+2<r?h=i[(a+2)%r]:($f.subVectors(i[r-1],i[r-2]).add(i[r-1]),h=$f),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,p=Math.pow(l.distanceToSquared(u),f),x=Math.pow(u.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(h),f);x<1e-4&&(x=1),p<1e-4&&(p=x),m<1e-4&&(m=x),Hh.initNonuniformCatmullRom(l.x,u.x,d.x,h.x,p,x,m),Wh.initNonuniformCatmullRom(l.y,u.y,d.y,h.y,p,x,m),Xh.initNonuniformCatmullRom(l.z,u.z,d.z,h.z,p,x,m)}else this.curveType==="catmullrom"&&(Hh.initCatmullRom(l.x,u.x,d.x,h.x,this.tension),Wh.initCatmullRom(l.y,u.y,d.y,h.y,this.tension),Xh.initCatmullRom(l.z,u.z,d.z,h.z,this.tension));return n.set(Hh.calc(c),Wh.calc(c),Xh.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new L().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Kf(s,t,e,n,i){let r=(n-t)*.5,o=(i-e)*.5,a=s*s,c=s*a;return(2*e-2*n+r+o)*c+(-3*e+3*n-2*r-o)*a+r*s+e}function jg(s,t){let e=1-s;return e*e*t}function t_(s,t){return 2*(1-s)*s*t}function e_(s,t){return s*s*t}function oo(s,t,e,n){return jg(s,t)+t_(s,e)+e_(s,n)}function n_(s,t){let e=1-s;return e*e*e*t}function i_(s,t){let e=1-s;return 3*e*e*s*t}function s_(s,t){return 3*(1-s)*s*s*t}function r_(s,t){return s*s*s*t}function ao(s,t,e,n,i){return n_(s,t)+i_(s,e)+s_(s,n)+r_(s,i)}var wo=class extends Rn{constructor(t=new ct,e=new ct,n=new ct,i=new ct){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new ct){let n=e,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(ao(t,i.x,r.x,o.x,a.x),ao(t,i.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},_l=class extends Rn{constructor(t=new L,e=new L,n=new L,i=new L){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new L){let n=e,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(ao(t,i.x,r.x,o.x,a.x),ao(t,i.y,r.y,o.y,a.y),ao(t,i.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},To=class extends Rn{constructor(t=new ct,e=new ct){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ct){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ct){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},xl=class extends Rn{constructor(t=new L,e=new L){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new L){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new L){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ao=class extends Rn{constructor(t=new ct,e=new ct,n=new ct){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new ct){let n=e,i=this.v0,r=this.v1,o=this.v2;return n.set(oo(t,i.x,r.x,o.x),oo(t,i.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},vl=class extends Rn{constructor(t=new L,e=new L,n=new L){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new L){let n=e,i=this.v0,r=this.v1,o=this.v2;return n.set(oo(t,i.x,r.x,o.x),oo(t,i.y,r.y,o.y),oo(t,i.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Eo=class extends Rn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ct){let n=e,i=this.points,r=(i.length-1)*t,o=Math.floor(r),a=r-o,c=i[o===0?o:o-1],l=i[o],h=i[o>i.length-2?i.length-1:o+1],u=i[o>i.length-3?i.length-1:o+2];return n.set(Kf(a,c.x,l.x,h.x,u.x),Kf(a,c.y,l.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new ct().fromArray(i))}return this}},jh=Object.freeze({__proto__:null,ArcCurve:ml,CatmullRomCurve3:gl,CubicBezierCurve:wo,CubicBezierCurve3:_l,EllipseCurve:Mr,LineCurve:To,LineCurve3:xl,QuadraticBezierCurve:Ao,QuadraticBezierCurve3:vl,SplineCurve:Eo}),yl=class extends Rn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new jh[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),i=this.getCurveLengths(),r=0;for(;r<i.length;){if(i[r]>=n){let o=i[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let i=0,r=this.curves;i<r.length;i++){let o=r[i],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,c=o.getPoints(a);for(let l=0;l<c.length;l++){let h=c[l];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(new jh[i.type]().fromJSON(i))}return this.cacheLengths=null,this}},Co=class extends yl{constructor(t){super(),this.type="Path",this.currentPoint=new ct,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new To(this.currentPoint.clone(),new ct(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){let r=new Ao(this.currentPoint.clone(),new ct(t,e),new ct(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,r,o){let a=new wo(this.currentPoint.clone(),new ct(t,e),new ct(n,i),new ct(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Eo(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,n,i,r,o),this}absarc(t,e,n,i,r,o){return this.absellipse(t,e,n,n,i,r,o),this}ellipse(t,e,n,i,r,o,a,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,n,i,r,o,a,c),this}absellipse(t,e,n,i,r,o,a,c){let l=new Mr(t,e,n,i,r,o,a,c);if(this.curves.length>0){let u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},mi=class extends Co{constructor(t){super(t),this.uuid=os(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,i=this.holes.length;n<i;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let i=this.holes[e];t.holes.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(new Co().fromJSON(i))}return this}};function o_(s,t,e=2){let n=t&&t.length,i=n?t[0]*e:s.length,r=Zp(s,0,i,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l;if(n&&(r=u_(s,t,r,e)),s.length>80*e){a=s[0],c=s[1];let h=a,u=c;for(let d=e;d<i;d+=e){let f=s[d],p=s[d+1];f<a&&(a=f),p<c&&(c=p),f>h&&(h=f),p>u&&(u=p)}l=Math.max(h-a,u-c),l=l!==0?32767/l:0}return Ro(r,o,e,a,c,l,0),o}function Zp(s,t,e,n,i){let r;if(i===S_(s,t,e,n)>0)for(let o=t;o<e;o+=n)r=Qf(o/n|0,s[o],s[o+1],r);else for(let o=e-n;o>=t;o-=n)r=Qf(o/n|0,s[o],s[o+1],r);return r&&Sr(r,r.next)&&(Io(r),r=r.next),r}function ws(s,t){if(!s)return s;t||(t=s);let e=s,n;do if(n=!1,!e.steiner&&(Sr(e,e.next)||Ie(e.prev,e,e.next)===0)){if(Io(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Ro(s,t,e,n,i,r,o){if(!s)return;!o&&r&&g_(s,n,i,r);let a=s;for(;s.prev!==s.next;){let c=s.prev,l=s.next;if(r?l_(s,n,i,r):a_(s)){t.push(c.i,s.i,l.i),Io(s),s=l.next,a=l.next;continue}if(s=l,s===a){o?o===1?(s=c_(ws(s),t),Ro(s,t,e,n,i,r,2)):o===2&&h_(s,t,e,n,i,r):Ro(ws(s),t,e,n,i,r,1);break}}}function a_(s){let t=s.prev,e=s,n=s.next;if(Ie(t,e,n)>=0)return!1;let i=t.x,r=e.x,o=n.x,a=t.y,c=e.y,l=n.y,h=Math.min(i,r,o),u=Math.min(a,c,l),d=Math.max(i,r,o),f=Math.max(a,c,l),p=n.next;for(;p!==t;){if(p.x>=h&&p.x<=d&&p.y>=u&&p.y<=f&&io(i,a,r,c,o,l,p.x,p.y)&&Ie(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function l_(s,t,e,n){let i=s.prev,r=s,o=s.next;if(Ie(i,r,o)>=0)return!1;let a=i.x,c=r.x,l=o.x,h=i.y,u=r.y,d=o.y,f=Math.min(a,c,l),p=Math.min(h,u,d),x=Math.max(a,c,l),m=Math.max(h,u,d),g=tu(f,p,t,e,n),v=tu(x,m,t,e,n),w=s.prevZ,S=s.nextZ;for(;w&&w.z>=g&&S&&S.z<=v;){if(w.x>=f&&w.x<=x&&w.y>=p&&w.y<=m&&w!==i&&w!==o&&io(a,h,c,u,l,d,w.x,w.y)&&Ie(w.prev,w,w.next)>=0||(w=w.prevZ,S.x>=f&&S.x<=x&&S.y>=p&&S.y<=m&&S!==i&&S!==o&&io(a,h,c,u,l,d,S.x,S.y)&&Ie(S.prev,S,S.next)>=0))return!1;S=S.nextZ}for(;w&&w.z>=g;){if(w.x>=f&&w.x<=x&&w.y>=p&&w.y<=m&&w!==i&&w!==o&&io(a,h,c,u,l,d,w.x,w.y)&&Ie(w.prev,w,w.next)>=0)return!1;w=w.prevZ}for(;S&&S.z<=v;){if(S.x>=f&&S.x<=x&&S.y>=p&&S.y<=m&&S!==i&&S!==o&&io(a,h,c,u,l,d,S.x,S.y)&&Ie(S.prev,S,S.next)>=0)return!1;S=S.nextZ}return!0}function c_(s,t){let e=s;do{let n=e.prev,i=e.next.next;!Sr(n,i)&&Jp(n,e,e.next,i)&&Po(n,i)&&Po(i,n)&&(t.push(n.i,e.i,i.i),Io(e),Io(e.next),e=s=i),e=e.next}while(e!==s);return ws(e)}function h_(s,t,e,n,i,r){let o=s;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&v_(o,a)){let c=Kp(o,a);o=ws(o,o.next),c=ws(c,c.next),Ro(o,t,e,n,i,r,0),Ro(c,t,e,n,i,r,0);return}a=a.next}o=o.next}while(o!==s)}function u_(s,t,e,n){let i=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*n,c=r<o-1?t[r+1]*n:s.length,l=Zp(s,a,c,n,!1);l===l.next&&(l.steiner=!0),i.push(x_(l))}i.sort(d_);for(let r=0;r<i.length;r++)e=f_(i[r],e);return e}function d_(s,t){let e=s.x-t.x;if(e===0&&(e=s.y-t.y,e===0)){let n=(s.next.y-s.y)/(s.next.x-s.x),i=(t.next.y-t.y)/(t.next.x-t.x);e=n-i}return e}function f_(s,t){let e=p_(s,t);if(!e)return t;let n=Kp(e,s);return ws(n,n.next),ws(e,e.next)}function p_(s,t){let e=t,n=s.x,i=s.y,r=-1/0,o;if(Sr(s,e))return e;do{if(Sr(s,e.next))return e.next;if(i<=e.y&&i>=e.next.y&&e.next.y!==e.y){let u=e.x+(i-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=n&&u>r&&(r=u,o=e.x<e.next.x?e:e.next,u===n))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,c=o.x,l=o.y,h=1/0;e=o;do{if(n>=e.x&&e.x>=c&&n!==e.x&&$p(i<l?n:r,i,c,l,i<l?r:n,i,e.x,e.y)){let u=Math.abs(i-e.y)/(n-e.x);Po(e,s)&&(u<h||u===h&&(e.x>o.x||e.x===o.x&&m_(o,e)))&&(o=e,h=u)}e=e.next}while(e!==a);return o}function m_(s,t){return Ie(s.prev,s,t.prev)<0&&Ie(t.next,s,s.next)<0}function g_(s,t,e,n){let i=s;do i.z===0&&(i.z=tu(i.x,i.y,t,e,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,__(i)}function __(s){let t,e=1;do{let n=s,i;s=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let l=0;l<e&&(a++,o=o.nextZ,!!o);l++);let c=e;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||n.z<=o.z)?(i=n,n=n.nextZ,a--):(i=o,o=o.nextZ,c--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;n=o}r.nextZ=null,e*=2}while(t>1);return s}function tu(s,t,e,n,i){return s=(s-e)*i|0,t=(t-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,s|t<<1}function x_(s){let t=s,e=s;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==s);return e}function $p(s,t,e,n,i,r,o,a){return(i-o)*(t-a)>=(s-o)*(r-a)&&(s-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(i-o)*(n-a)}function io(s,t,e,n,i,r,o,a){return!(s===o&&t===a)&&$p(s,t,e,n,i,r,o,a)}function v_(s,t){return s.next.i!==t.i&&s.prev.i!==t.i&&!y_(s,t)&&(Po(s,t)&&Po(t,s)&&M_(s,t)&&(Ie(s.prev,s,t.prev)||Ie(s,t.prev,t))||Sr(s,t)&&Ie(s.prev,s,s.next)>0&&Ie(t.prev,t,t.next)>0)}function Ie(s,t,e){return(t.y-s.y)*(e.x-t.x)-(t.x-s.x)*(e.y-t.y)}function Sr(s,t){return s.x===t.x&&s.y===t.y}function Jp(s,t,e,n){let i=$a(Ie(s,t,e)),r=$a(Ie(s,t,n)),o=$a(Ie(e,n,s)),a=$a(Ie(e,n,t));return!!(i!==r&&o!==a||i===0&&Za(s,e,t)||r===0&&Za(s,n,t)||o===0&&Za(e,s,n)||a===0&&Za(e,t,n))}function Za(s,t,e){return t.x<=Math.max(s.x,e.x)&&t.x>=Math.min(s.x,e.x)&&t.y<=Math.max(s.y,e.y)&&t.y>=Math.min(s.y,e.y)}function $a(s){return s>0?1:s<0?-1:0}function y_(s,t){let e=s;do{if(e.i!==s.i&&e.next.i!==s.i&&e.i!==t.i&&e.next.i!==t.i&&Jp(e,e.next,s,t))return!0;e=e.next}while(e!==s);return!1}function Po(s,t){return Ie(s.prev,s,s.next)<0?Ie(s,t,s.next)>=0&&Ie(s,s.prev,t)>=0:Ie(s,t,s.prev)<0||Ie(s,s.next,t)<0}function M_(s,t){let e=s,n=!1,i=(s.x+t.x)/2,r=(s.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&i<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==s);return n}function Kp(s,t){let e=eu(s.i,s.x,s.y),n=eu(t.i,t.x,t.y),i=s.next,r=t.prev;return s.next=t,t.prev=s,e.next=i,i.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Qf(s,t,e,n){let i=eu(s,t,e);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function Io(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function eu(s,t,e){return{i:s,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function S_(s,t,e,n){let i=0;for(let r=t,o=e-n;r<e;r+=n)i+=(s[o]-s[r])*(s[r+1]+s[o+1]),o=r;return i}var nu=class{static triangulate(t,e,n=2){return o_(t,e,n)}},ui=class s{static area(t){let e=t.length,n=0;for(let i=e-1,r=0;r<e;i=r++)n+=t[i].x*t[r].y-t[r].x*t[i].y;return n*.5}static isClockWise(t){return s.area(t)<0}static triangulateShape(t,e){let n=[],i=[],r=[];jf(t),tp(n,t);let o=t.length;e.forEach(jf);for(let c=0;c<e.length;c++)i.push(o),o+=e[c].length,tp(n,e[c]);let a=nu.triangulate(n,i);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function jf(s){let t=s.length;t>2&&s[t-1].equals(s[0])&&s.pop()}function tp(s,t){for(let e=0;e<t.length;e++)s.push(t[e].x),s.push(t[e].y)}var br=class s extends me{constructor(t=new mi([new ct(.5,.5),new ct(-.5,.5),new ct(-.5,-.5),new ct(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,i=[],r=[];for(let a=0,c=t.length;a<c;a++){let l=t[a];o(l)}this.setAttribute("position",new Ft(i,3)),this.setAttribute("uv",new Ft(r,2)),this.computeVertexNormals();function o(a){let c=[],l=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:f-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,g=e.extrudePath,v=e.UVGenerator!==void 0?e.UVGenerator:b_,w,S=!1,M,y,_,b;if(g){w=g.getSpacedPoints(h),S=!0,d=!1;let Q=g.isCatmullRomCurve3?g.closed:!1;M=g.computeFrenetFrames(h,Q),y=new L,_=new L,b=new L}d||(m=0,f=0,p=0,x=0);let C=a.extractPoints(l),A=C.shape,I=C.holes;!ui.isClockWise(A)&&(A=A.reverse());for(let Q=0,nt=I.length;Q<nt;Q++){let ot=I[Q];ui.isClockWise(ot)&&(I[Q]=ot.reverse())}function R(Q){let ot=10000000000000001e-36,mt=Q[0];for(let Mt=1;Mt<=Q.length;Mt++){let $t=Mt%Q.length,Ut=Q[$t],te=Ut.x-mt.x,ie=Ut.y-mt.y,he=te*te+ie*ie,k=Math.max(Math.abs(Ut.x),Math.abs(Ut.y),Math.abs(mt.x),Math.abs(mt.y)),ke=ot*k*k;if(he<=ke){Q.splice($t,1),Mt--;continue}mt=Ut}}R(A),I.forEach(R);let D=I.length,F=A;for(let Q=0;Q<D;Q++){let nt=I[Q];A=A.concat(nt)}function V(Q,nt,ot){return nt||Vt("ExtrudeGeometry: vec does not exist"),Q.clone().addScaledVector(nt,ot)}let z=A.length;function q(Q,nt,ot){let mt,Mt,$t,Ut=Q.x-nt.x,te=Q.y-nt.y,ie=ot.x-Q.x,he=ot.y-Q.y,k=Ut*Ut+te*te,ke=Ut*he-te*ie;if(Math.abs(ke)>Number.EPSILON){let ee=Math.sqrt(k),xe=Math.sqrt(ie*ie+he*he),ft=nt.x-te/ee,Ue=nt.y+Ut/ee,zt=ot.x-he/xe,Yt=ot.y+ie/xe,P=((zt-ft)*he-(Yt-Ue)*ie)/(Ut*he-te*ie);mt=ft+Ut*P-Q.x,Mt=Ue+te*P-Q.y;let T=mt*mt+Mt*Mt;if(T<=2)return new ct(mt,Mt);$t=Math.sqrt(T/2)}else{let ee=!1;Ut>Number.EPSILON?ie>Number.EPSILON&&(ee=!0):Ut<-Number.EPSILON?ie<-Number.EPSILON&&(ee=!0):Math.sign(te)===Math.sign(he)&&(ee=!0),ee?(mt=-te,Mt=Ut,$t=Math.sqrt(k)):(mt=Ut,Mt=te,$t=Math.sqrt(k/2))}return new ct(mt/$t,Mt/$t)}let O=[];for(let Q=0,nt=F.length,ot=nt-1,mt=Q+1;Q<nt;Q++,ot++,mt++)ot===nt&&(ot=0),mt===nt&&(mt=0),O[Q]=q(F[Q],F[ot],F[mt]);let X=[],j,at=O.concat();for(let Q=0,nt=D;Q<nt;Q++){let ot=I[Q];j=[];for(let mt=0,Mt=ot.length,$t=Mt-1,Ut=mt+1;mt<Mt;mt++,$t++,Ut++)$t===Mt&&($t=0),Ut===Mt&&(Ut=0),j[mt]=q(ot[mt],ot[$t],ot[Ut]);X.push(j),at=at.concat(j)}let Bt;if(m===0)Bt=ui.triangulateShape(F,I);else{let Q=[],nt=[];for(let ot=0;ot<m;ot++){let mt=ot/m,Mt=f*Math.cos(mt*Math.PI/2),$t=p*Math.sin(mt*Math.PI/2)+x;for(let Ut=0,te=F.length;Ut<te;Ut++){let ie=V(F[Ut],O[Ut],$t);et(ie.x,ie.y,-Mt),mt===0&&Q.push(ie)}for(let Ut=0,te=D;Ut<te;Ut++){let ie=I[Ut];j=X[Ut];let he=[];for(let k=0,ke=ie.length;k<ke;k++){let ee=V(ie[k],j[k],$t);et(ee.x,ee.y,-Mt),mt===0&&he.push(ee)}mt===0&&nt.push(he)}}Bt=ui.triangulateShape(Q,nt)}let Z=Bt.length,dt=p+x;for(let Q=0;Q<z;Q++){let nt=d?V(A[Q],at[Q],dt):A[Q];S?(_.copy(M.normals[0]).multiplyScalar(nt.x),y.copy(M.binormals[0]).multiplyScalar(nt.y),b.copy(w[0]).add(_).add(y),et(b.x,b.y,b.z)):et(nt.x,nt.y,0)}for(let Q=1;Q<=h;Q++)for(let nt=0;nt<z;nt++){let ot=d?V(A[nt],at[nt],dt):A[nt];S?(_.copy(M.normals[Q]).multiplyScalar(ot.x),y.copy(M.binormals[Q]).multiplyScalar(ot.y),b.copy(w[Q]).add(_).add(y),et(b.x,b.y,b.z)):et(ot.x,ot.y,u/h*Q)}for(let Q=m-1;Q>=0;Q--){let nt=Q/m,ot=f*Math.cos(nt*Math.PI/2),mt=p*Math.sin(nt*Math.PI/2)+x;for(let Mt=0,$t=F.length;Mt<$t;Mt++){let Ut=V(F[Mt],O[Mt],mt);et(Ut.x,Ut.y,u+ot)}for(let Mt=0,$t=I.length;Mt<$t;Mt++){let Ut=I[Mt];j=X[Mt];for(let te=0,ie=Ut.length;te<ie;te++){let he=V(Ut[te],j[te],mt);S?et(he.x,he.y+w[h-1].y,w[h-1].x+ot):et(he.x,he.y,u+ot)}}}bt(),Lt();function bt(){let Q=i.length/3;if(d){let nt=0,ot=z*nt;for(let mt=0;mt<Z;mt++){let Mt=Bt[mt];At(Mt[2]+ot,Mt[1]+ot,Mt[0]+ot)}nt=h+m*2,ot=z*nt;for(let mt=0;mt<Z;mt++){let Mt=Bt[mt];At(Mt[0]+ot,Mt[1]+ot,Mt[2]+ot)}}else{for(let nt=0;nt<Z;nt++){let ot=Bt[nt];At(ot[2],ot[1],ot[0])}for(let nt=0;nt<Z;nt++){let ot=Bt[nt];At(ot[0]+z*h,ot[1]+z*h,ot[2]+z*h)}}n.addGroup(Q,i.length/3-Q,0)}function Lt(){let Q=i.length/3,nt=0;ut(F,nt),nt+=F.length;for(let ot=0,mt=I.length;ot<mt;ot++){let Mt=I[ot];ut(Mt,nt),nt+=Mt.length}n.addGroup(Q,i.length/3-Q,1)}function ut(Q,nt){let ot=Q.length;for(;--ot>=0;){let mt=ot,Mt=ot-1;Mt<0&&(Mt=Q.length-1);for(let $t=0,Ut=h+m*2;$t<Ut;$t++){let te=z*$t,ie=z*($t+1),he=nt+mt+te,k=nt+Mt+te,ke=nt+Mt+ie,ee=nt+mt+ie;lt(he,k,ke,ee)}}}function et(Q,nt,ot){c.push(Q),c.push(nt),c.push(ot)}function At(Q,nt,ot){_t(Q),_t(nt),_t(ot);let mt=i.length/3,Mt=v.generateTopUV(n,i,mt-3,mt-2,mt-1);qt(Mt[0]),qt(Mt[1]),qt(Mt[2])}function lt(Q,nt,ot,mt){_t(Q),_t(nt),_t(mt),_t(nt),_t(ot),_t(mt);let Mt=i.length/3,$t=v.generateSideWallUV(n,i,Mt-6,Mt-3,Mt-2,Mt-1);qt($t[0]),qt($t[1]),qt($t[3]),qt($t[1]),qt($t[2]),qt($t[3])}function _t(Q){i.push(c[Q*3+0]),i.push(c[Q*3+1]),i.push(c[Q*3+2])}function qt(Q){r.push(Q.x),r.push(Q.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return w_(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new jh[i.type]().fromJSON(i)),new s(n,t.options)}},b_={generateTopUV:function(s,t,e,n,i){let r=t[e*3],o=t[e*3+1],a=t[n*3],c=t[n*3+1],l=t[i*3],h=t[i*3+1];return[new ct(r,o),new ct(a,c),new ct(l,h)]},generateSideWallUV:function(s,t,e,n,i,r){let o=t[e*3],a=t[e*3+1],c=t[e*3+2],l=t[n*3],h=t[n*3+1],u=t[n*3+2],d=t[i*3],f=t[i*3+1],p=t[i*3+2],x=t[r*3],m=t[r*3+1],g=t[r*3+2];return Math.abs(a-h)<Math.abs(o-l)?[new ct(o,1-c),new ct(l,1-u),new ct(d,1-p),new ct(x,1-g)]:[new ct(a,1-c),new ct(h,1-u),new ct(f,1-p),new ct(m,1-g)]}};function w_(s,t,e){if(e.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){let r=s[n];e.shapes.push(r.uuid)}else e.shapes.push(s.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Lo=class s extends me{constructor(t=[new ct(0,-.5),new ct(.5,0),new ct(0,.5)],e=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:i},e=Math.floor(e),i=Qt(i,0,Math.PI*2);let r=[],o=[],a=[],c=[],l=[],h=1/e,u=new L,d=new ct,f=new L,p=new L,x=new L,m=0,g=0;for(let v=0;v<=t.length-1;v++)switch(v){case 0:m=t[v+1].x-t[v].x,g=t[v+1].y-t[v].y,f.x=g*1,f.y=-m,f.z=g*0,x.copy(f),f.normalize(),c.push(f.x,f.y,f.z);break;case t.length-1:x.normalize(),c.push(x.x,x.y,x.z);break;default:m=t[v+1].x-t[v].x,g=t[v+1].y-t[v].y,f.x=g*1,f.y=-m,f.z=g*0,p.copy(f),f.x+=x.x,f.y+=x.y,f.z+=x.z,f.normalize(),c.push(f.x,f.y,f.z),x.copy(p)}for(let v=0;v<=e;v++){let w=n+v*h*i,S=Math.sin(w),M=Math.cos(w);for(let y=0;y<=t.length-1;y++){u.x=t[y].x*S,u.y=t[y].y,u.z=t[y].x*M,o.push(u.x,u.y,u.z),d.x=v/e,d.y=y/(t.length-1),a.push(d.x,d.y);let _=c[3*y+0]*S,b=c[3*y+1],C=c[3*y+0]*M;l.push(_,b,C)}}for(let v=0;v<e;v++)for(let w=0;w<t.length-1;w++){let S=w+v*t.length,M=S,y=S+t.length,_=S+t.length+1,b=S+1;r.push(M,y,b),r.push(_,b,y)}this.setIndex(r),this.setAttribute("position",new Ft(o,3)),this.setAttribute("uv",new Ft(a,2)),this.setAttribute("normal",new Ft(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.points,t.segments,t.phiStart,t.phiLength)}};var gi=class s extends me{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};let r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(i),l=a+1,h=c+1,u=t/a,d=e/c,f=[],p=[],x=[],m=[];for(let g=0;g<h;g++){let v=g*d-o;for(let w=0;w<l;w++){let S=w*u-r;p.push(S,-v,0),x.push(0,0,1),m.push(w/a),m.push(1-g/c)}}for(let g=0;g<c;g++)for(let v=0;v<a;v++){let w=v+l*g,S=v+l*(g+1),M=v+1+l*(g+1),y=v+1+l*g;f.push(w,S,y),f.push(S,M,y)}this.setIndex(f),this.setAttribute("position",new Ft(p,3)),this.setAttribute("normal",new Ft(x,3)),this.setAttribute("uv",new Ft(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.widthSegments,t.heightSegments)}};var Do=class s extends me{constructor(t=new mi([new ct(0,.5),new ct(-.5,-.5),new ct(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],i=[],r=[],o=[],a=0,c=0;if(Array.isArray(t)===!1)l(t);else for(let h=0;h<t.length;h++)l(t[h]),this.addGroup(a,c,h),a+=c,c=0;this.setIndex(n),this.setAttribute("position",new Ft(i,3)),this.setAttribute("normal",new Ft(r,3)),this.setAttribute("uv",new Ft(o,2));function l(h){let u=i.length/3,d=h.extractPoints(e),f=d.shape,p=d.holes;ui.isClockWise(f)===!1&&(f=f.reverse());for(let m=0,g=p.length;m<g;m++){let v=p[m];ui.isClockWise(v)===!0&&(p[m]=v.reverse())}let x=ui.triangulateShape(f,p);for(let m=0,g=p.length;m<g;m++){let v=p[m];f=f.concat(v)}for(let m=0,g=f.length;m<g;m++){let v=f[m];i.push(v.x,v.y,0),r.push(0,0,1),o.push(v.x,v.y)}for(let m=0,g=x.length;m<g;m++){let v=x[m],w=v[0]+u,S=v[1]+u,M=v[2]+u;n.push(w,S,M),c+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return T_(e,t)}static fromJSON(t,e){let n=[];for(let i=0,r=t.shapes.length;i<r;i++){let o=e[t.shapes[i]];n.push(o)}return new s(n,t.curveSegments)}};function T_(s,t){if(t.shapes=[],Array.isArray(s))for(let e=0,n=s.length;e<n;e++){let i=s[e];t.shapes.push(i.uuid)}else t.shapes.push(s.uuid);return t}var Qi=class s extends me{constructor(t=1,e=32,n=16,i=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,h=[],u=new L,d=new L,f=[],p=[],x=[],m=[];for(let g=0;g<=n;g++){let v=[],w=g/n,S=o+w*a,M=t*Math.cos(S),y=Math.sqrt(t*t-M*M),_=0;g===0&&o===0?_=.5/e:g===n&&c===Math.PI&&(_=-.5/e);for(let b=0;b<=e;b++){let C=b/e,A=i+C*r;u.x=-y*Math.cos(A),u.y=M,u.z=y*Math.sin(A),p.push(u.x,u.y,u.z),d.copy(u).normalize(),x.push(d.x,d.y,d.z),m.push(C+_,1-w),v.push(l++)}h.push(v)}for(let g=0;g<n;g++)for(let v=0;v<e;v++){let w=h[g][v+1],S=h[g][v],M=h[g+1][v],y=h[g+1][v+1];(g!==0||o>0)&&f.push(w,S,y),(g!==n-1||c<Math.PI)&&f.push(S,M,y)}this.setIndex(f),this.setAttribute("position",new Ft(p,3)),this.setAttribute("normal",new Ft(x,3)),this.setAttribute("uv",new Ft(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var No=class s extends me{constructor(t=1,e=.4,n=12,i=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),i=Math.floor(i);let c=[],l=[],h=[],u=[],d=new L,f=new L,p=new L;for(let x=0;x<=n;x++){let m=o+x/n*a;for(let g=0;g<=i;g++){let v=g/i*r;f.x=(t+e*Math.cos(m))*Math.cos(v),f.y=(t+e*Math.cos(m))*Math.sin(v),f.z=e*Math.sin(m),l.push(f.x,f.y,f.z),d.x=t*Math.cos(v),d.y=t*Math.sin(v),p.subVectors(f,d).normalize(),h.push(p.x,p.y,p.z),u.push(g/i),u.push(x/n)}}for(let x=1;x<=n;x++)for(let m=1;m<=i;m++){let g=(i+1)*x+m-1,v=(i+1)*(x-1)+m-1,w=(i+1)*(x-1)+m,S=(i+1)*x+m;c.push(g,v,S),c.push(v,w,S)}this.setIndex(c),this.setAttribute("position",new Ft(l,3)),this.setAttribute("normal",new Ft(h,3)),this.setAttribute("uv",new Ft(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var Ts=class extends Qn{constructor(t){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new Gt(0),this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.fog=t.fog,this}};function Us(s){let t={};for(let e in s){t[e]={};for(let n in s[e]){let i=s[e][n];if(ep(i))i.isRenderTargetTexture?(kt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone();else if(Array.isArray(i))if(ep(i[0])){let r=[];for(let o=0,a=i.length;o<a;o++)r[o]=i[o].clone();t[e][n]=r}else t[e][n]=i.slice();else t[e][n]=i}}return t}function cn(s){let t={};for(let e=0;e<s.length;e++){let n=Us(s[e]);for(let i in n)t[i]=n[i]}return t}function ep(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function A_(s){let t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function Nu(s){let t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:re.workingColorSpace}var Qp={clone:Us,merge:cn},E_=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,C_=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,_i=class extends Qn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=E_,this.fragmentShader=C_,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Us(t.uniforms),this.uniformsGroups=A_(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let i in this.uniforms){let o=this.uniforms[i].value;o&&o.isTexture?e.uniforms[i]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[i]={type:"m4",value:o.toArray()}:e.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let i=t.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=e[i.value]||null;break;case"c":this.uniforms[n].value=new Gt().setHex(i.value);break;case"v2":this.uniforms[n].value=new ct().fromArray(i.value);break;case"v3":this.uniforms[n].value=new L().fromArray(i.value);break;case"v4":this.uniforms[n].value=new ue().fromArray(i.value);break;case"m3":this.uniforms[n].value=new Zt().fromArray(i.value);break;case"m4":this.uniforms[n].value=new Xt().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Ml=class extends _i{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},De=class extends Qn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Gt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Gt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=$o,this.normalScale=new ct(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Uo=class extends Qn{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Gt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Gt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=$o,this.normalScale=new ct(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xn,this.combine=Ol,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Sl=class extends Qn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Lp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},bl=class extends Qn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function rr(s,t){return!s||s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function Ja(s){return s!==void 0&&s.inTangents!==void 0&&s.outTangents!==void 0}var ji=class{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<i)){for(let a=n+2;;){if(i===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=i,i=e[++n],t<i)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(i=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(i=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=t*i;for(let o=0;o!==i;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},wl=class extends ji{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:$h,endingEnd:$h}}intervalChanged_(t,e,n){let i=this.parameterPositions,r=t-2,o=t+1,a=i[r],c=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case Jh:r=t,a=2*e-n;break;case Kh:r=i.length-2,a=e+i[r]-i[r+1];break;default:r=t,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Jh:o=t,c=2*n-e;break;case Kh:o=1,c=n+i[1]-i[0];break;default:o=t-1,c=e}let l=(n-e)*.5,h=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-e)/(i-e),x=p*p,m=x*p,g=-d*m+2*d*x-d*p,v=(1+d)*m+(-1.5-2*d)*x+(-.5+d)*p+1,w=(-1-f)*m+(1.5+f)*x+.5*p,S=f*m-f*x;for(let M=0;M!==a;++M)r[M]=g*o[h+M]+v*o[l+M]+w*o[c+M]+S*o[u+M];return r}},Tl=class extends ji{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=(n-e)/(i-e),u=1-h;for(let d=0;d!==a;++d)r[d]=o[l+d]*u+o[c+d]*h;return r}},Al=class extends ji{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}},El=class extends ji{interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=this.inTangents,u=this.outTangents;if(!h||!u){let p=(n-e)/(i-e),x=1-p;for(let m=0;m!==a;++m)r[m]=o[l+m]*x+o[c+m]*p;return r}let d=a*2,f=t-1;for(let p=0;p!==a;++p){let x=o[l+p],m=o[c+p],g=f*d+p*2,v=u[g],w=u[g+1],S=t*d+p*2,M=h[S],y=h[S+1],_=P_(n,e,v,M,i);r[p]=jp(_,x,w,y,m)}return r}};function jp(s,t,e,n,i){let r=1-s;return r*r*r*t+3*r*r*s*e+3*r*s*s*n+s*s*s*i}function R_(s,t,e,n,i){let r=1-s;return 3*r*r*(e-t)+6*r*s*(n-e)+3*s*s*(i-n)}function P_(s,t,e,n,i){let r=(s-t)/(i-t);for(let o=0;o<8;o++){let a=jp(r,t,e,n,i)-s;if(Math.abs(a)<1e-10)break;let c=R_(r,t,e,n,i);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-a/c))}return r}var Pn=class{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=rr(e,this.TimeBufferType),this.values=rr(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:rr(t.times,Array),values:rr(t.values,Array)};let i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i),Ja(t.settings)&&(n.settings={inTangents:rr(t.settings.inTangents,Array),outTangents:rr(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Al(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Tl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new wl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new El(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case lo:e=this.InterpolantFactoryMethodDiscrete;break;case hl:e=this.InterpolantFactoryMethodLinear;break;case tl:e=this.InterpolantFactoryMethodSmooth;break;case Zh:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return kt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return lo;case this.InterpolantFactoryMethodLinear:return hl;case this.InterpolantFactoryMethodSmooth:return tl;case this.InterpolantFactoryMethodBezier:return Zh}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t;Ja(this.settings)&&(np(this.settings.inTangents,t),np(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t;Ja(this.settings)&&(ip(this.settings.inTangents,t),ip(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,i=n.length,r=0,o=i-1;for(;r!==i&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==i){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Vt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,i=this.values,r=n.length;r===0&&(Vt("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){Vt("KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){Vt("KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(i!==void 0&&gg(i))for(let a=0,c=i.length;a!==c;++a){let l=i[a];if(isNaN(l)){Vt("KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===tl,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=t[a],h=t[a+1];if(l!==h&&(a!==1||l!==t[0]))if(i)c=!0;else{let u=a*n,d=u-n,f=u+n;for(let p=0;p!==n;++p){let x=e[u+p];if(x!==e[d+p]||x!==e[f+p]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let u=a*n,d=o*n;for(let f=0;f!==n;++f)e[d+f]=e[u+f]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,Ja(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}};function np(s,t){for(let e=0,n=s.length;e!==n;e+=2)s[e]+=t}function ip(s,t){for(let e=0,n=s.length;e!==n;e+=2)s[e]*=t}Pn.prototype.ValueTypeName="";Pn.prototype.TimeBufferType=Float32Array;Pn.prototype.ValueBufferType=Float32Array;Pn.prototype.DefaultInterpolation=hl;var ts=class extends Pn{constructor(t,e,n){super(t,e,n)}};ts.prototype.ValueTypeName="bool";ts.prototype.ValueBufferType=Array;ts.prototype.DefaultInterpolation=lo;ts.prototype.InterpolantFactoryMethodLinear=void 0;ts.prototype.InterpolantFactoryMethodSmooth=void 0;var Cl=class extends Pn{constructor(t,e,n,i){super(t,e,n,i)}};Cl.prototype.ValueTypeName="color";var Rl=class extends Pn{constructor(t,e,n,i){super(t,e,n,i)}};Rl.prototype.ValueTypeName="number";var Pl=class extends ji{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-e)/(i-e),l=t*a;for(let h=l+a;l!==h;l+=4)_e.slerpFlat(r,0,o,l-a,o,l,c);return r}},Fo=class extends Pn{constructor(t,e,n,i){super(t,e,n,i)}InterpolantFactoryMethodLinear(t){return new Pl(this.times,this.values,this.getValueSize(),t)}};Fo.prototype.ValueTypeName="quaternion";Fo.prototype.InterpolantFactoryMethodSmooth=void 0;var es=class extends Pn{constructor(t,e,n){super(t,e,n)}};es.prototype.ValueTypeName="string";es.prototype.ValueBufferType=Array;es.prototype.DefaultInterpolation=lo;es.prototype.InterpolantFactoryMethodLinear=void 0;es.prototype.InterpolantFactoryMethodSmooth=void 0;var Il=class extends Pn{constructor(t,e,n,i){super(t,e,n,i)}};Il.prototype.ValueTypeName="vector";var Ll=class{constructor(t,e,n){let i=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&i.onStart!==void 0&&i.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,i.onProgress!==void 0&&i.onProgress(h,o,a),o===a&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=l.length;u<d;u+=2){let f=l[u],p=l[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},t0=new Ll,Dl=class{constructor(t){this.manager=t!==void 0?t:t0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,r){n.load(t,i,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Dl.DEFAULT_MATERIAL_NAME="__DEFAULT";var wr=class extends Ke{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Gt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Oi=class extends wr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ke.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Gt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},qh=new Xt,sp=new L,rp=new L,Oo=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ct(512,512),this.mapType=vn,this.map=null,this.mapPass=null,this.matrix=new Xt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ji,this._frameExtents=new ct(1,1),this._viewportCount=1,this._viewports=[new ue(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;sp.setFromMatrixPosition(t.matrixWorld),e.position.copy(sp),rp.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(rp),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,i){qh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(qh,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=i?i.z/r.x:1,a=i?i.w/r.y:1,c=i?i.x/r.x:0,l=i?i.y/r.y:0;t.coordinateSystem===ur||t.reversedDepth?e.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,.5,.5,0,0,0,1),e.multiply(qh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Ka=new L,Qa=new _e,li=new L,Bo=class extends Ke{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Xt,this.projectionMatrix=new Xt,this.projectionMatrixInverse=new Xt,this.coordinateSystem=Fn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Ka,Qa,li),li.x===1&&li.y===1&&li.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ka,Qa,li.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let i=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(Ka,Qa,li),li.x===1&&li.y===1&&li.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ka,Qa,li.set(1,1,1)).invert(),i}clone(){return new this.constructor().copy(this)}},$i=new L,op=new ct,ap=new ct,He=class extends Bo{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=fr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(so*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return fr*2*Math.atan(Math.tan(so*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){$i.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set($i.x,$i.y).multiplyScalar(-t/$i.z),$i.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set($i.x,$i.y).multiplyScalar(-t/$i.z)}getViewSize(t,e){return this.getViewBounds(t,op,ap),e.subVectors(ap,op)}setViewOffset(t,e,n,i,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(so*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,r=-.5*i,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*i/c,e-=o.offsetY*n/l,i*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var iu=class extends Oo{constructor(){super(new He(90,1,.5,500)),this.isPointLightShadow=!0}},As=class extends wr{constructor(t,e,n=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new iu}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},ko=class extends Bo{constructor(t=-1,e=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-t,o=n+t,a=i+e,c=i-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},su=class extends Oo{constructor(){super(new ko(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},jn=class extends wr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ke.DEFAULT_UP),this.updateMatrix(),this.target=new Ke,this.shadow=new su}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var or=-90,ar=1,Tr=class extends Ke{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new He(or,ar,t,e);i.layers=this.layers,this.add(i);let r=new He(or,ar,t,e);r.layers=this.layers,this.add(r);let o=new He(or,ar,t,e);o.layers=this.layers,this.add(o);let a=new He(or,ar,t,e);a.layers=this.layers,this.add(a);let c=new He(or,ar,t,e);c.layers=this.layers,this.add(c);let l=new He(or,ar,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,i,r,o,a,c]=e;for(let l of e)this.remove(l);if(t===Fn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===ur)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(n,4,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),n.texture.mipmapsAutoUpdate=x,t.setRenderTarget(n,5,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Nl=class extends He{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Uu="\\[\\]\\.:\\/",I_=new RegExp("["+Uu+"]","g"),Fu="[^"+Uu+"]",L_="[^"+Uu.replace("\\.","")+"]",D_=/((?:WC+[\/:])*)/.source.replace("WC",Fu),N_=/(WCOD+)?/.source.replace("WCOD",L_),U_=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Fu),F_=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Fu),O_=new RegExp("^"+D_+N_+U_+F_+"$"),B_=["material","materials","bones","map"],ja=["__proto__","constructor","prototype"],ru=class{constructor(t,e,n){let i=n||we.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},we=class s{constructor(t,e,n){this.path=e,this.parsedPath=n||s.parseTrackName(e),this.node=s.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new s.Composite(t,e,n):new s(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(I_,"")}static parseTrackName(t){let e=O_.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);B_.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=n(a.children);if(c)return c}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,i=e.propertyName,r=e.propertyIndex;if(t||(t=s.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){kt("PropertyBinding: No target node found for track: "+this.path+".");return}if(ja.includes(n)||ja.includes(e.objectIndex)||ja.includes(i)||ja.includes(r)){Vt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){Vt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Vt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Vt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Vt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Vt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Vt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){Vt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[i];if(o===void 0){let l=e.nodeName;Vt("PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){Vt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Vt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(o[r]===void 0){Vt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};we.Composite=ru;we.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};we.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};we.prototype.GetterByBindingType=[we.prototype._getValue_direct,we.prototype._getValue_array,we.prototype._getValue_arrayElement,we.prototype._getValue_toArray];we.prototype.SetterByBindingTypeAndVersioning=[[we.prototype._setValue_direct,we.prototype._setValue_direct_setNeedsUpdate,we.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[we.prototype._setValue_array,we.prototype._setValue_array_setNeedsUpdate,we.prototype._setValue_array_setMatrixWorldNeedsUpdate],[we.prototype._setValue_arrayElement,we.prototype._setValue_arrayElement_setNeedsUpdate,we.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[we.prototype._setValue_fromArray,we.prototype._setValue_fromArray_setNeedsUpdate,we.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var tb=new Float32Array(1);var Gu=class Gu{constructor(t,e,n,i){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,i){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=i,this}};Gu.prototype.isMatrix2=!0;var ou=Gu;function Ou(s,t,e,n){let i=k_(n);switch(e){case wu:return s*t;case Gl:return s*t/i.components*i.byteLength;case Hl:return s*t/i.components*i.byteLength;case rs:return s*t*2/i.components*i.byteLength;case Wl:return s*t*2/i.components*i.byteLength;case Tu:return s*t*3/i.components*i.byteLength;case On:return s*t*4/i.components*i.byteLength;case Xl:return s*t*4/i.components*i.byteLength;case Ho:case Wo:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Xo:case qo:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Yl:case $l:return Math.max(s,16)*Math.max(t,8)/4;case ql:case Zl:return Math.max(s,8)*Math.max(t,8)/2;case Jl:case Kl:case jl:case tc:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Ql:case Yo:case ec:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case nc:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case ic:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case sc:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case rc:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case oc:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case ac:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case lc:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case cc:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case hc:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case uc:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case dc:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case fc:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case pc:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case mc:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case gc:case _c:case xc:return Math.ceil(s/4)*Math.ceil(t/4)*16;case vc:case yc:return Math.ceil(s/4)*Math.ceil(t/4)*8;case Zo:case Mc:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function k_(s){switch(s){case vn:case yu:return{byteLength:1,components:1};case Ar:case Mu:case ei:return{byteLength:2,components:1};case zl:case Vl:return{byteLength:2,components:4};case ti:case kl:case yn:return{byteLength:4,components:1};case Su:case bu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?kt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function S0(){let s=null,t=!1,e=null,n=null;function i(r,o){n=s.requestAnimationFrame(i),e(r,o)}return{start:function(){t!==!0&&e!==null&&s!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function V_(s){let t=new WeakMap;function e(c,l){let h=c.array,u=c.usage,d=h.byteLength,f=s.createBuffer();s.bindBuffer(l,f),s.bufferData(l,h,u),c.onUploadCallback();let p;if(h instanceof Float32Array)p=s.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)p=s.HALF_FLOAT;else if(h instanceof Uint16Array)p=s.UNSIGNED_SHORT;else if(h instanceof Int16Array)p=s.SHORT;else if(h instanceof Uint32Array)p=s.UNSIGNED_INT;else if(h instanceof Int32Array)p=s.INT;else if(h instanceof Int8Array)p=s.BYTE;else if(h instanceof Uint8Array)p=s.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)p=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:p,bytesPerElement:h.BYTES_PER_ELEMENT,version:c.version,size:d}}function n(c,l,h){let u=l.array,d=l.updateRanges;if(s.bindBuffer(h,c),d.length===0)s.bufferSubData(h,0,u);else{d.sort(i);let f=0;for(let p=1;p<d.length;p++){let x=d[f],m=d[p];m.start<=x.start+x.count+1?x.count=Math.max(x.count,m.start+m.count-x.start):(++f,d[f]=m)}d.length=f+1;for(let p=0,x=d.length;p<x;p++){let m=d[p];s.bufferSubData(h,m.start*u.BYTES_PER_ELEMENT,u,m.start,m.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(c,l){return c.start-l.start}function r(c){return c.isInterleavedBufferAttribute&&(c=c.data),t.get(c)}function o(c){c.isInterleavedBufferAttribute&&(c=c.data);let l=t.get(c);l&&(s.deleteBuffer(l.buffer),t.delete(c))}function a(c,l){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){let u=t.get(c);(!u||u.version<c.version)&&t.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}let h=t.get(c);if(h===void 0)t.set(c,e(c,l));else if(h.version<c.version){if(h.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,c,l),h.version=c.version}}return{get:r,remove:o,update:a}}var G_=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,H_=`#ifdef USE_ALPHAHASH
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
#endif`,W_=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,X_=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,q_=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Y_=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Z_=`#ifdef USE_AOMAP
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
#endif`,$_=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,J_=`#ifdef USE_BATCHING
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
#endif`,K_=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Q_=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,j_=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,tx=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,ex=`#ifdef USE_IRIDESCENCE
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
#endif`,nx=`#ifdef USE_BUMPMAP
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
#endif`,ix=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,sx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,rx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ox=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ax=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,lx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,cx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,hx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,ux=`#define PI 3.141592653589793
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
} // validated`,dx=`vec3 transformedNormal = objectNormal;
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
#endif`,fx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,px=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,mx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,gx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,_x="gl_FragColor = linearToOutputTexel( gl_FragColor );",xx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,vx=`#ifdef USE_ENVMAP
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
#endif`,yx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Mx=`#ifdef USE_ENVMAP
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
#endif`,Sx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,bx=`#ifdef USE_ENVMAP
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
#endif`,wx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Tx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Ax=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Ex=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Cx=`#ifdef USE_GRADIENTMAP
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
}`,Rx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Px=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Ix=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Lx=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Dx=`#ifdef USE_ANISOTROPY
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
#endif`,Nx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Ux=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Fx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Ox=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Bx=`PhysicalMaterial material;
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
#endif`,kx=`uniform sampler2D dfgLUT;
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
}`,zx=`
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
#endif`,Vx=`#if defined( RE_IndirectDiffuse )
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
#endif`,Gx=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Hx=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Wx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Xx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,qx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Yx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Zx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,$x=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Jx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Kx=`#if defined( USE_POINTS_UV )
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
#endif`,Qx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,jx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,tv=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,ev=`#if defined( USE_MORPHCOLORS )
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
#endif`,nv=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,iv=`#ifdef USE_MORPHTARGETS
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
#endif`,sv=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,rv=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,ov=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,av=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,lv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,cv=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,hv=`#ifdef USE_NORMALMAP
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
#endif`,uv=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,dv=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,fv=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,pv=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,mv=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,gv=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,_v=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,xv=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,vv=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,yv=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Mv=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Sv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,bv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,wv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Tv=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Av=`float getShadowMask() {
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
}`,Ev=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Cv=`#ifdef USE_SKINNING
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
#endif`,Rv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Pv=`#ifdef USE_SKINNING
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
#endif`,Iv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Lv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Dv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Nv=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Uv=`#ifdef USE_TRANSMISSION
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
#endif`,Fv=`#ifdef USE_TRANSMISSION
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
#endif`,Ov=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Bv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,kv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,zv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Vv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Gv=`uniform sampler2D t2D;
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
}`,Hv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Wv=`uniform float backgroundBlurriness;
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
}`,Xv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,qv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Yv=`#include <common>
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
}`,Zv=`#if DEPTH_PACKING == 3200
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
}`,$v=`#define DISTANCE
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
}`,Jv=`#define DISTANCE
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
}`,Kv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Qv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,jv=`uniform float scale;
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
}`,ty=`uniform vec3 diffuse;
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
}`,ey=`#include <common>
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
}`,ny=`uniform vec3 diffuse;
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
}`,iy=`#define LAMBERT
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
}`,sy=`#define LAMBERT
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
}`,ry=`#define MATCAP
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
}`,oy=`#define MATCAP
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
}`,ay=`#define NORMAL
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
}`,ly=`#define NORMAL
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
}`,cy=`#define PHONG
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
}`,hy=`#define PHONG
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
}`,uy=`#define STANDARD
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
}`,dy=`#define STANDARD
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
}`,fy=`#define TOON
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
}`,py=`#define TOON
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
}`,my=`uniform float size;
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
}`,gy=`uniform vec3 diffuse;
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
}`,_y=`#include <common>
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
}`,xy=`uniform vec3 color;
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
}`,vy=`uniform float rotation;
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
}`,yy=`uniform vec3 diffuse;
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
}`,jt={alphahash_fragment:G_,alphahash_pars_fragment:H_,alphamap_fragment:W_,alphamap_pars_fragment:X_,alphatest_fragment:q_,alphatest_pars_fragment:Y_,aomap_fragment:Z_,aomap_pars_fragment:$_,batching_pars_vertex:J_,batching_vertex:K_,begin_vertex:Q_,beginnormal_vertex:j_,bsdfs:tx,iridescence_fragment:ex,bumpmap_pars_fragment:nx,clipping_planes_fragment:ix,clipping_planes_pars_fragment:sx,clipping_planes_pars_vertex:rx,clipping_planes_vertex:ox,color_fragment:ax,color_pars_fragment:lx,color_pars_vertex:cx,color_vertex:hx,common:ux,defaultnormal_vertex:dx,displacementmap_pars_vertex:fx,displacementmap_vertex:px,emissivemap_fragment:mx,emissivemap_pars_fragment:gx,colorspace_fragment:_x,colorspace_pars_fragment:xx,envmap_fragment:vx,envmap_common_pars_fragment:yx,envmap_pars_fragment:Mx,envmap_pars_vertex:Sx,envmap_physical_pars_fragment:Dx,envmap_vertex:bx,fog_vertex:wx,fog_pars_vertex:Tx,fog_fragment:Ax,fog_pars_fragment:Ex,gradientmap_pars_fragment:Cx,lightmap_pars_fragment:Rx,lights_lambert_fragment:Px,lights_lambert_pars_fragment:Ix,lights_pars_begin:Lx,lights_toon_fragment:Nx,lights_toon_pars_fragment:Ux,lights_phong_fragment:Fx,lights_phong_pars_fragment:Ox,lights_physical_fragment:Bx,lights_physical_pars_fragment:kx,lights_fragment_begin:zx,lights_fragment_maps:Vx,lights_fragment_end:Gx,lightprobes_pars_fragment:Hx,logdepthbuf_fragment:Wx,logdepthbuf_pars_fragment:Xx,logdepthbuf_pars_vertex:qx,logdepthbuf_vertex:Yx,map_fragment:Zx,map_pars_fragment:$x,map_particle_fragment:Jx,map_particle_pars_fragment:Kx,metalnessmap_fragment:Qx,metalnessmap_pars_fragment:jx,morphinstance_vertex:tv,morphcolor_vertex:ev,morphnormal_vertex:nv,morphtarget_pars_vertex:iv,morphtarget_vertex:sv,normal_fragment_begin:rv,normal_fragment_maps:ov,normal_pars_fragment:av,normal_pars_vertex:lv,normal_vertex:cv,normalmap_pars_fragment:hv,clearcoat_normal_fragment_begin:uv,clearcoat_normal_fragment_maps:dv,clearcoat_pars_fragment:fv,iridescence_pars_fragment:pv,opaque_fragment:mv,packing:gv,premultiplied_alpha_fragment:_v,project_vertex:xv,dithering_fragment:vv,dithering_pars_fragment:yv,roughnessmap_fragment:Mv,roughnessmap_pars_fragment:Sv,shadowmap_pars_fragment:bv,shadowmap_pars_vertex:wv,shadowmap_vertex:Tv,shadowmask_pars_fragment:Av,skinbase_vertex:Ev,skinning_pars_vertex:Cv,skinning_vertex:Rv,skinnormal_vertex:Pv,specularmap_fragment:Iv,specularmap_pars_fragment:Lv,tonemapping_fragment:Dv,tonemapping_pars_fragment:Nv,transmission_fragment:Uv,transmission_pars_fragment:Fv,uv_pars_fragment:Ov,uv_pars_vertex:Bv,uv_vertex:kv,worldpos_vertex:zv,background_vert:Vv,background_frag:Gv,backgroundCube_vert:Hv,backgroundCube_frag:Wv,cube_vert:Xv,cube_frag:qv,depth_vert:Yv,depth_frag:Zv,distance_vert:$v,distance_frag:Jv,equirect_vert:Kv,equirect_frag:Qv,linedashed_vert:jv,linedashed_frag:ty,meshbasic_vert:ey,meshbasic_frag:ny,meshlambert_vert:iy,meshlambert_frag:sy,meshmatcap_vert:ry,meshmatcap_frag:oy,meshnormal_vert:ay,meshnormal_frag:ly,meshphong_vert:cy,meshphong_frag:hy,meshphysical_vert:uy,meshphysical_frag:dy,meshtoon_vert:fy,meshtoon_frag:py,points_vert:my,points_frag:gy,shadow_vert:_y,shadow_frag:xy,sprite_vert:vy,sprite_frag:yy},jo=class extends En{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new vo(i),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new pn(5,5,5),r=new _i({name:"CubemapFromEquirect",uniforms:Us(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:en,blending:Cs});r.uniforms.tEquirect.value=e;let o=new ae(i,r),a=e.minFilter;return e.minFilter===Is&&(e.minFilter=dn),new Tr(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,i=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,i);t.setRenderTarget(r)}},wc=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Tr(1,10,null),this._boxMesh=new ae(new pn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===Bi||t.mapping===ss?(this._cubemapMaterial===null&&(this._cubemapMaterial=n0(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=e0(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let i=this._boxMesh,r=this._cubeCamera;i.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,i),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=n0(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=e0(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Tc(s,t,e){return new jo(s,{minFilter:Is,generateMipmaps:t,type:ei,colorSpace:co,depthBuffer:e})}function Rr(s,t,e){return new _i({name:s,uniforms:t,vertexShader:jt.cube_vert,fragmentShader:e,side:en,blending:Cs,depthTest:!1,depthWrite:!1})}function e0(s){return Rr(s+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function n0(s){return Rr(s+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var My=256,i0=256,Sy=512,Xu=class{constructor(t){this._cubeMapGenerator=new wc(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let i=e*9-1,r=(i<0?Math.max(i+1,0):Math.pow(2,i))/64,o=Math.min(Math.max(Jo(6/r),16),My),a=Math.min(2*o,i0),c=2/a,l=2/o,h=Math.max(Math.sqrt(Math.max(r*r-l*l/3-c*c/6,0)),.25*l);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=Tc(o,!1,!1),n.texture.minFilter=dn);let u=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=by());let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(h*h),d.level.value=Math.log2(u.width/a),d.sourceSize.value=a,d.radius.value=o>16?Math.ceil(4*h/c):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,i=t.mapping===Bi||t.mapping===ss?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Jo(i),i0),Sy);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Tc(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function by(){return Rr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Et={common:{diffuse:{value:new Gt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Zt},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Zt}},envmap:{envMap:{value:null},envMapRotation:{value:new Zt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Zt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Zt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Zt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Zt},normalScale:{value:new ct(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Zt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Zt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Zt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Zt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Gt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Gt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0},uvTransform:{value:new Zt}},sprite:{diffuse:{value:new Gt(16777215)},opacity:{value:1},center:{value:new ct(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Zt},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0}}},Si={basic:{uniforms:cn([Et.common,Et.specularmap,Et.envmap,Et.aomap,Et.lightmap,Et.fog]),vertexShader:jt.meshbasic_vert,fragmentShader:jt.meshbasic_frag},lambert:{uniforms:cn([Et.common,Et.specularmap,Et.envmap,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.fog,Et.lights,{emissive:{value:new Gt(0)},envMapIntensity:{value:1}}]),vertexShader:jt.meshlambert_vert,fragmentShader:jt.meshlambert_frag},phong:{uniforms:cn([Et.common,Et.specularmap,Et.envmap,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.fog,Et.lights,{emissive:{value:new Gt(0)},specular:{value:new Gt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:jt.meshphong_vert,fragmentShader:jt.meshphong_frag},standard:{uniforms:cn([Et.common,Et.envmap,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.roughnessmap,Et.metalnessmap,Et.fog,Et.lights,{emissive:{value:new Gt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:jt.meshphysical_vert,fragmentShader:jt.meshphysical_frag},toon:{uniforms:cn([Et.common,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.gradientmap,Et.fog,Et.lights,{emissive:{value:new Gt(0)}}]),vertexShader:jt.meshtoon_vert,fragmentShader:jt.meshtoon_frag},matcap:{uniforms:cn([Et.common,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.fog,{matcap:{value:null}}]),vertexShader:jt.meshmatcap_vert,fragmentShader:jt.meshmatcap_frag},points:{uniforms:cn([Et.points,Et.fog]),vertexShader:jt.points_vert,fragmentShader:jt.points_frag},dashed:{uniforms:cn([Et.common,Et.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:jt.linedashed_vert,fragmentShader:jt.linedashed_frag},depth:{uniforms:cn([Et.common,Et.displacementmap]),vertexShader:jt.depth_vert,fragmentShader:jt.depth_frag},normal:{uniforms:cn([Et.common,Et.bumpmap,Et.normalmap,Et.displacementmap,{opacity:{value:1}}]),vertexShader:jt.meshnormal_vert,fragmentShader:jt.meshnormal_frag},sprite:{uniforms:cn([Et.sprite,Et.fog]),vertexShader:jt.sprite_vert,fragmentShader:jt.sprite_frag},background:{uniforms:{uvTransform:{value:new Zt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:jt.background_vert,fragmentShader:jt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Zt}},vertexShader:jt.backgroundCube_vert,fragmentShader:jt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:jt.cube_vert,fragmentShader:jt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:jt.equirect_vert,fragmentShader:jt.equirect_frag},distance:{uniforms:cn([Et.common,Et.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:jt.distance_vert,fragmentShader:jt.distance_frag},shadow:{uniforms:cn([Et.lights,Et.fog,{color:{value:new Gt(0)},opacity:{value:1}}]),vertexShader:jt.shadow_vert,fragmentShader:jt.shadow_frag}};Si.physical={uniforms:cn([Si.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Zt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Zt},clearcoatNormalScale:{value:new ct(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Zt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Zt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Zt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Zt},sheen:{value:0},sheenColor:{value:new Gt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Zt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Zt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Zt},transmissionSamplerSize:{value:new ct},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Zt},attenuationDistance:{value:0},attenuationColor:{value:new Gt(0)},specularColor:{value:new Gt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Zt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Zt},anisotropyVector:{value:new ct},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Zt}}]),vertexShader:jt.meshphysical_vert,fragmentShader:jt.meshphysical_frag};var Sc={r:0,b:0,g:0},wy=new Xt,b0=new Zt;b0.set(-1,0,0,0,1,0,0,0,1);function Ty(s,t,e,n,i,r){let o=new Gt(0),a=i===!0?0:1,c,l,h=null,u=0,d=null,f=new WeakMap,p=null;function x(M){let y=M.isScene===!0?M.background:null;if(y&&y.isTexture){let _=y.mapping;(_===Bi||_===ss||_===Vo||_===Go)&&M.backgroundBlurriness>0&&y.isPMREMTexture===!1?y=m(M):y=t.get(y)}return y}function m(M){let y=M.background,_=f.get(M);_===void 0&&(_={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){_.texture.removeEventListener("dispose",_.onTextureDispose),_.texture=null,_.renderTarget.dispose(),_.renderTarget=null}},f.set(M,_));let b=M.backgroundBlurriness;if(_.texture!==y||_.version!==y.pmremVersion||_.blurriness!==b){let C=y.image;if(!(C&&(y.isCubeTexture===!0?C.length===6&&C.includes(void 0)===!1:C.height>0)))return null;p===null&&(p=new Xu(s)),_.renderTarget=p.fromTexture(y,b,_.renderTarget),_.texture!==y&&(_.texture!==null&&_.texture.removeEventListener("dispose",_.onTextureDispose),y.addEventListener("dispose",_.onTextureDispose),_.texture=y),_.version=y.pmremVersion,_.blurriness=b}return _.renderTarget.texture}function g(M){let y=!1,_=x(M);_===null?w(o,a):_&&_.isColor&&(w(_,1),y=!0);let b=s.xr.getEnvironmentBlendMode();b==="additive"?e.buffers.color.setClear(0,0,0,1,r):b==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(s.autoClear||y)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function v(M,y){let _=x(y);_&&_.isCubeTexture?(l===void 0&&(l=new ae(new pn(1,1,1),new _i({name:"BackgroundCubeMaterial",uniforms:Us(Si.backgroundCube.uniforms),vertexShader:Si.backgroundCube.vertexShader,fragmentShader:Si.backgroundCube.fragmentShader,side:en,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(b,C,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=_,l.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(wy.makeRotationFromEuler(y.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(b0),l.material.toneMapped=re.getTransfer(_.colorSpace)!==pe,(h!==_||u!==_.version||d!==s.toneMapping)&&(l.material.needsUpdate=!0,h=_,u=_.version,d=s.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null)):_&&_.isTexture&&(c===void 0&&(c=new ae(new gi(2,2),new _i({name:"BackgroundMaterial",uniforms:Us(Si.background.uniforms),vertexShader:Si.background.vertexShader,fragmentShader:Si.background.fragmentShader,side:xi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=_,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=re.getTransfer(_.colorSpace)!==pe,_.matrixAutoUpdate===!0&&_.updateMatrix(),c.material.uniforms.uvTransform.value.copy(_.matrix),(h!==_||u!==_.version||d!==s.toneMapping)&&(c.material.needsUpdate=!0,h=_,u=_.version,d=s.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null))}function w(M,y){M.getRGB(Sc,Nu(s)),e.buffers.color.setClear(Sc.r,Sc.g,Sc.b,y,r)}function S(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),f=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return o},setClearColor:function(M,y=1){o.set(M),a=y,w(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(M){a=M,w(o,a)},render:g,addToRenderList:v,dispose:S}}function Ay(s,t){let e=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=d(null),r=i,o=!1;function a(I,N,R,D,F){let V=!1,z=u(I,D,R,N);r!==z&&(r=z,l(r.object)),V=f(I,D,R,F),V&&p(I,D,R,F),F!==null&&t.update(F,s.ELEMENT_ARRAY_BUFFER),(V||o)&&(o=!1,S(I,N,R,D),F!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(F).buffer))}function c(){return s.createVertexArray()}function l(I){return s.bindVertexArray(I)}function h(I){return s.deleteVertexArray(I)}function u(I,N,R,D){let F=D.wireframe===!0,V=n[N.id];V===void 0&&(V={},n[N.id]=V);let z=I.isInstancedMesh===!0?I.id:0,q=V[z];q===void 0&&(q={},V[z]=q);let O=q[R.id];O===void 0&&(O={},q[R.id]=O);let X=O[F];return X===void 0&&(X=d(c()),O[F]=X),X}function d(I){let N=[],R=[],D=[];for(let F=0;F<e;F++)N[F]=0,R[F]=0,D[F]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:R,attributeDivisors:D,object:I,attributes:{},index:null}}function f(I,N,R,D){let F=r.attributes,V=N.attributes,z=0,q=R.getAttributes();for(let O in q)if(q[O].location>=0){let j=F[O],at=V[O];if(at===void 0&&(O==="instanceMatrix"&&I.instanceMatrix&&(at=I.instanceMatrix),O==="instanceColor"&&I.instanceColor&&(at=I.instanceColor)),j===void 0||j.attribute!==at||at&&j.data!==at.data)return!0;z++}return r.attributesNum!==z||r.index!==D}function p(I,N,R,D){let F={},V=N.attributes,z=0,q=R.getAttributes();for(let O in q)if(q[O].location>=0){let j=V[O];j===void 0&&(O==="instanceMatrix"&&I.instanceMatrix&&(j=I.instanceMatrix),O==="instanceColor"&&I.instanceColor&&(j=I.instanceColor));let at={};at.attribute=j,j&&j.data&&(at.data=j.data),F[O]=at,z++}r.attributes=F,r.attributesNum=z,r.index=D}function x(){let I=r.newAttributes;for(let N=0,R=I.length;N<R;N++)I[N]=0}function m(I){g(I,0)}function g(I,N){let R=r.newAttributes,D=r.enabledAttributes,F=r.attributeDivisors;R[I]=1,D[I]===0&&(s.enableVertexAttribArray(I),D[I]=1),F[I]!==N&&(s.vertexAttribDivisor(I,N),F[I]=N)}function v(){let I=r.newAttributes,N=r.enabledAttributes;for(let R=0,D=N.length;R<D;R++)N[R]!==I[R]&&(s.disableVertexAttribArray(R),N[R]=0)}function w(I,N,R,D,F,V,z){z===!0?s.vertexAttribIPointer(I,N,R,F,V):s.vertexAttribPointer(I,N,R,D,F,V)}function S(I,N,R,D){x();let F=D.attributes,V=R.getAttributes(),z=N.defaultAttributeValues;for(let q in V){let O=V[q];if(O.location>=0){let X=F[q];if(X===void 0&&(q==="instanceMatrix"&&I.instanceMatrix&&(X=I.instanceMatrix),q==="instanceColor"&&I.instanceColor&&(X=I.instanceColor)),X!==void 0){let j=X.normalized,at=X.itemSize,Bt=t.get(X);if(Bt===void 0)continue;let Z=Bt.buffer,dt=Bt.type,bt=Bt.bytesPerElement,Lt=dt===s.INT||dt===s.UNSIGNED_INT||X.gpuType===kl;if(X.isInterleavedBufferAttribute){let ut=X.data,et=ut.isInterleavedBuffer===!0?ut.stride:ut.itemSize,At=X.offset;if(ut.isInstancedInterleavedBuffer||ut.isInstancedBufferAttribute){for(let lt=0;lt<O.locationSize;lt++)g(O.location+lt,ut.meshPerAttribute);I.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=ut.meshPerAttribute*ut.count)}else for(let lt=0;lt<O.locationSize;lt++)m(O.location+lt);s.bindBuffer(s.ARRAY_BUFFER,Z);for(let lt=0;lt<O.locationSize;lt++)w(O.location+lt,at/O.locationSize,dt,j,et*bt,(At+at/O.locationSize*lt)*bt,Lt)}else{if(X.isInstancedBufferAttribute){for(let ut=0;ut<O.locationSize;ut++)g(O.location+ut,X.meshPerAttribute);I.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=X.meshPerAttribute*X.count)}else for(let ut=0;ut<O.locationSize;ut++)m(O.location+ut);s.bindBuffer(s.ARRAY_BUFFER,Z);for(let ut=0;ut<O.locationSize;ut++)w(O.location+ut,at/O.locationSize,dt,j,at*bt,at/O.locationSize*ut*bt,Lt)}}else if(z!==void 0){let j=z[q];if(j!==void 0)switch(j.length){case 2:s.vertexAttrib2fv(O.location,j);break;case 3:s.vertexAttrib3fv(O.location,j);break;case 4:s.vertexAttrib4fv(O.location,j);break;default:s.vertexAttrib1fv(O.location,j)}}}}v()}function M(){C();for(let I in n){let N=n[I];for(let R in N){let D=N[R];for(let F in D){let V=D[F];for(let z in V)h(V[z].object),delete V[z];delete D[F]}}delete n[I]}}function y(I){if(n[I.id]===void 0)return;let N=n[I.id];for(let R in N){let D=N[R];for(let F in D){let V=D[F];for(let z in V)h(V[z].object),delete V[z];delete D[F]}}delete n[I.id]}function _(I){for(let N in n){let R=n[N];for(let D in R){let F=R[D];if(F[I.id]===void 0)continue;let V=F[I.id];for(let z in V)h(V[z].object),delete V[z];delete F[I.id]}}}function b(I){for(let N in n){let R=n[N],D=I.isInstancedMesh===!0?I.id:0,F=R[D];if(F!==void 0){for(let V in F){let z=F[V];for(let q in z)h(z[q].object),delete z[q];delete F[V]}delete R[D],Object.keys(R).length===0&&delete n[N]}}}function C(){A(),o=!0,r!==i&&(r=i,l(r.object))}function A(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:C,resetDefaultState:A,dispose:M,releaseStatesOfGeometry:y,releaseStatesOfObject:b,releaseStatesOfProgram:_,initAttributes:x,enableAttribute:m,disableUnusedAttributes:v}}function Ey(s,t,e){let n;function i(c){n=c}function r(c,l){s.drawArrays(n,c,l),e.update(l,n,1)}function o(c,l,h){h!==0&&(s.drawArraysInstanced(n,c,l,h),e.update(l,n,h))}function a(c,l,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,h);let d=0;for(let f=0;f<h;f++)d+=l[f];e.update(d,n,1)}this.setMode=i,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function Cy(s,t,e,n){let i;function r(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){let _=t.get("EXT_texture_filter_anisotropic");i=s.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(_){return!(_!==On&&n.convert(_)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(_){let b=_===ei&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(_!==vn&&_!==yn&&!b&&n.convert(_)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function c(_){if(_==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",h=c(l);h!==l&&(kt("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&kt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&kt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),p=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),g=s.getParameter(s.MAX_VERTEX_ATTRIBS),v=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),w=s.getParameter(s.MAX_VARYING_VECTORS),S=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),M=s.getParameter(s.MAX_SAMPLES),y=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:v,maxVaryings:w,maxFragmentUniforms:S,maxSamples:M,samples:y}}function Ry(s){let t=this,e=null,n=0,i=!1,r=!1,o=new Zn,a=new Zt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||i;return i=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){let p=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,g=s.get(u);if(!i||p===null||p.length===0||r&&!m)r?h(null):l();else{let v=r?0:n,w=v*4,S=g.clippingState||null;c.value=S,S=h(p,d,w,f);for(let M=0;M!==w;++M)S[M]=e[M];g.clippingState=S,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,f,p){let x=u!==null?u.length:0,m=null;if(x!==0){if(m=c.value,p!==!0||m===null){let g=f+x*4,v=d.matrixWorldInverse;a.getNormalMatrix(v),(m===null||m.length<g)&&(m=new Float32Array(g));for(let w=0,S=f;w!==x;++w,S+=4)o.copy(u[w]).applyMatrix4(v,a),o.normal.toArray(m,S),m[S+3]=o.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}var s0=256,Py=3,Iy=20,w0=256,T0=16,Ly=3,Dy=new L,Ny=new Gt,Cr=class s{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new wc(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,i=100,r={}){let{size:o=256,position:a=Dy}=r,c=this._renderer;this._setSize(o);let l=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let u=c.autoClear,d=c.autoClearColor,f=c.autoClearDepth,p=c.autoClearStencil,x=t.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,x===null&&(t.background=c.getClearColor(Ny));let m=new Tr(n,i,h);return m.position.copy(a),m.update(c,t),c.autoClear=u,c.autoClearColor=d,c.autoClearDepth=f,c.autoClearStencil=p,t.background=x,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(l,e)),this._applyPMREM(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(s0,Jo(t))}_fromTexture(t,e){t.mapping===Bi||t.mapping===ss?this._setSize(t.image.length===0?s0:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Tc(t,!1,!1),n=Math.log2(t)-Py;for(let i=0;i<=n;i++)e.texture.mipmaps.push({width:t>>i,height:t>>i});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Tc(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Uy(),this._integrationMaterial=Fy());let e=this._cubeSize,n=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/T0);for(let o=0;o<=n;o++){let a=s.lodToRoughness(o,n);if(o>n-Ly)r.roughness.value=a,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let c=a>0?Math.log2(e)+.5*Math.log2(6/(w0*Math.pow(a,4)))+.5:0;i.roughness.value=a,i.lodBias.value=c,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Oy());let n=this._blurMaterial,i=n.uniforms,r=this._sourceTarget;i.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,i.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),i.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function Uy(){return Rr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${w0}u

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
	`)}function Fy(){return Rr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:T0}},`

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
	`)}function Oy(){return Rr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Iy}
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
	`)}function By(s){let t=new WeakMap,e=new WeakMap,n=null;function i(d,f=!1){return d==null?null:f?o(d):r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===Vo||f===Go)if(t.has(d)){let p=t.get(d).texture;return a(p,d.mapping)}else{let p=d.image;if(p&&p.height>0){let x=new jo(p.height);return x.fromEquirectangularTexture(s,d),t.set(d,x),d.addEventListener("dispose",l),a(x.texture,d.mapping)}else return null}}return d}function o(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,p=f===Vo||f===Go,x=f===Bi||f===ss;if(p||x){let m=e.get(d),g=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==g)return n===null&&(n=new Cr(s)),m=p?n.fromEquirectangular(d,m):n.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),m.texture;if(m!==void 0)return m.texture;{let v=d.image;return p&&v&&v.height>0||x&&v&&c(v)?(n===null&&(n=new Cr(s)),m=p?n.fromEquirectangular(d):n.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),d.addEventListener("dispose",h),m.texture):null}}}return d}function a(d,f){return f===Vo?d.mapping=Bi:f===Go&&(d.mapping=ss),d}function c(d){let f=0,p=6;for(let x=0;x<p;x++)d[x]!==void 0&&f++;return f===p}function l(d){let f=d.target;f.removeEventListener("dispose",l);let p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function h(d){let f=d.target;f.removeEventListener("dispose",h);let p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function u(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:u}}function ky(s){let t={};function e(n){if(t[n]!==void 0)return t[n];let i=s.getExtension(n);return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let i=e(n);return i===null&&hi("WebGLRenderer: "+n+" extension not supported."),i}}}function zy(s,t,e,n){let i={},r=new WeakMap,o=new FinalizationRegistry(p=>delete i[p]);function a(p){c(p.target)}function c(p){p.index!==null&&t.remove(p.index);for(let m in p.attributes)t.remove(p.attributes[m]);p.removeEventListener("dispose",a),delete i[p.id],o.unregister(p);let x=r.get(p);x&&(t.remove(x),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function l(p,x){return i[x.id]!==void 0||(x.addEventListener("dispose",a),i[x.id]=new WeakRef(x),o.register(x,x.id,x),e.memory.geometries++),x}function h(p){let x=p.attributes;for(let m in x)t.update(x[m],s.ARRAY_BUFFER)}function u(p){let x=p.index,m=p.attributes.position,g=0;if(m===void 0)return;let v=x!==null?x.count:m.count-1,w=m.count>=65535?go:Ni,S=new w(Math.ceil(v/3)*6,1),M=S.array;if(x!==null){let _=x.array;g=x.version;for(let b=0,C=0;b<v;b+=3){let A=_[b+0],I=_[b+1],N=_[b+2];M[C++]=A,M[C++]=I,M[C++]=I,M[C++]=N,M[C++]=N,M[C++]=A}}else{g=m.version;for(let _=0,b=0;_<v;_+=3){let C=_+0,A=_+1,I=_+2;M[b++]=C,M[b++]=A,M[b++]=A,M[b++]=I,M[b++]=I,M[b++]=C}}S.version=g;let y=r.get(p);y&&t.remove(y),r.set(p,S)}function d(p){let x=r.get(p);if(x){let m=p.index;m!==null&&x.version<m.version&&u(p)}else u(p);return r.get(p)}function f(){for(let p in i){let x=i[p].deref();x!==void 0&&c(x)}}return{get:l,update:h,getWireframeAttribute:d,dispose:f}}function Vy(s,t,e){let n;function i(u){n=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function c(u,d){s.drawElements(n,d,r,u*o),e.update(d,n,1)}function l(u,d,f){f!==0&&(s.drawElementsInstanced(n,d,r,u*o,f),e.update(d,n,f))}function h(u,d,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,u,0,f);let x=0;for(let m=0;m<f;m++)x+=d[m];e.update(x,n,1)}this.setMode=i,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h}function Gy(s){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case s.TRIANGLES:e.triangles+=a*(r/3);break;case s.LINES:e.lines+=a*(r/2);break;case s.LINE_STRIP:e.lines+=a*(r-1);break;case s.LINE_LOOP:e.lines+=a*r;break;case s.POINTS:e.points+=a*r;break;default:Vt("WebGLInfo: Unknown draw mode:",o);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function Hy(s,t,e){let n=new WeakMap,i=new ue;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(a);if(d===void 0||d.count!==u){let C=function(){_.dispose(),n.delete(a),a.removeEventListener("dispose",C)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],w=0;f===!0&&(w=1),p===!0&&(w=2),x===!0&&(w=3);let S=a.attributes.position.count*w,M=1;S>t.maxTextureSize&&(M=Math.ceil(S/t.maxTextureSize),S=t.maxTextureSize);let y=new Float32Array(S*M*4*u),_=new fo(y,S,M,u);_.type=yn,_.needsUpdate=!0;let b=w*4;for(let A=0;A<u;A++){let I=m[A],N=g[A],R=v[A],D=S*M*4*A;for(let F=0;F<I.count;F++){let V=F*b;f===!0&&(i.fromBufferAttribute(I,F),y[D+V+0]=i.x,y[D+V+1]=i.y,y[D+V+2]=i.z,y[D+V+3]=0),p===!0&&(i.fromBufferAttribute(N,F),y[D+V+4]=i.x,y[D+V+5]=i.y,y[D+V+6]=i.z,y[D+V+7]=0),x===!0&&(i.fromBufferAttribute(R,F),y[D+V+8]=i.x,y[D+V+9]=i.y,y[D+V+10]=i.z,y[D+V+11]=R.itemSize===4?i.w:1)}}d={count:u,texture:_,size:new ct(S,M)},n.set(a,d),a.addEventListener("dispose",C)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(s,"morphTexture",o.morphTexture,e);else{let f=0;for(let x=0;x<l.length;x++)f+=l[x];let p=a.morphTargetsRelative?1:1-f;c.getUniforms().setValue(s,"morphTargetBaseInfluence",p),c.getUniforms().setValue(s,"morphTargetInfluences",l)}c.getUniforms().setValue(s,"morphTargetsTexture",d.texture,e),c.getUniforms().setValue(s,"morphTargetsTextureSize",d.size)}return{update:r}}function Wy(s,t,e,n,i){let r=new WeakMap;function o(l){let h=i.render.frame,u=l.geometry,d=t.get(l,u);if(r.get(d)!==h&&(t.update(d),r.set(d,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==h&&(e.update(l.instanceMatrix,s.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,s.ARRAY_BUFFER),r.set(l,h))),l.isSkinnedMesh){let f=l.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return d}function a(){r=new WeakMap}function c(l){let h=l.target;h.removeEventListener("dispose",c),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:a}}var Xy={[du]:"LINEAR_TONE_MAPPING",[fu]:"REINHARD_TONE_MAPPING",[pu]:"CINEON_TONE_MAPPING",[mu]:"ACES_FILMIC_TONE_MAPPING",[_u]:"AGX_TONE_MAPPING",[zo]:"NEUTRAL_TONE_MAPPING",[gu]:"CUSTOM_TONE_MAPPING"};function qy(s,t,e,n,i,r){let o=new En(t,e,{type:s,depthBuffer:i,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,c=null,l=null,h=new me;h.setAttribute("position",new Ft([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Ft([0,2,0,0,2,0],2));let u=new Ml({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new ae(h,u),f=new ko(-1,1,1,-1,0,1),p=null,x=null,m=!1,g,v=null,w=[],S=!1,M=performance.now();this.setSize=function(y,_){o.setSize(y,_),a!==null&&a.setSize(y,_),c!==null&&c.setSize(y,_);for(let b=0;b<w.length;b++){let C=w[b];C.setSize&&C.setSize(y,_)}},this.setEffects=function(y){w=y,S=w.length>0&&w[0].isRenderPass===!0;let _=o.width,b=o.height;w.length>0&&a===null&&(a=new En(_,b,{type:ei,depthBuffer:!1,stencilBuffer:!1}),c=new En(_,b,{type:ei,depthBuffer:!1,stencilBuffer:!1}));let C=i===!0&&w.some(A=>A.needsDepthTexture===!0);C!==(o.depthTexture!==null)&&(C===!0&&l===null&&(l=new Fi(_,b),r===!0&&(l.format=yi,l.type=Ls)),o.dispose(),o.depthTexture=C?l:null,o.resolveDepthBuffer=C,o.storeMultisampledDepthBuffer=C);for(let A=0;A<w.length;A++){let I=w[A];I.setSize&&I.setSize(_,b),C&&I.needsDepthTexture===!0&&I.setDepthTexture&&I.setDepthTexture(l)}},this.begin=function(y,_){if(m||y.toneMapping===vi&&w.length===0)return!1;if(v=_,_!==null){let b=_.width,C=_.height;(o.width!==b||o.height!==C)&&this.setSize(b,C)}return S===!1&&y.setRenderTarget(o),g=y.toneMapping,y.toneMapping=vi,!0},this.hasRenderPass=function(){return S},this.end=function(y){y.toneMapping=g,m=!0;let _=performance.now(),b=(_-M)/1e3;M=_;let C=o,A=a;for(let I=0;I<w.length;I++){let N=w[I];N.enabled!==!1&&(N.render(y,A,C,b),N.needsSwap!==!1&&(C=A,A=A===a?c:a))}if(p!==y.outputColorSpace||x!==y.toneMapping){p=y.outputColorSpace,x=y.toneMapping,u.defines={},re.getTransfer(p)===pe&&(u.defines.SRGB_TRANSFER="");let I=Xy[x];I&&(u.defines[I]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=C.texture,y.setRenderTarget(v),y.render(d,f),v=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),h.dispose(),u.dispose()}}var A0=new fn,E0=new Fi(1,1),C0=new yo(1),R0=new fo,P0=new fl,I0=new vo,r0=[],o0=[],a0=new Float32Array(16),l0=new Float32Array(9),c0=new Float32Array(4);function Pr(s,t,e){let n=s[0];if(n<=0||n>0)return s;let i=t*e,r=r0[i];if(r===void 0&&(r=new Float32Array(i),r0[i]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,s[o].toArray(r,a)}return r}function Ye(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function Ze(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function Ac(s,t){let e=o0[t];e===void 0&&(e=new Int32Array(t),o0[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function Yy(s,t){let e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function Zy(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ye(e,t))return;s.uniform2fv(this.addr,t),Ze(e,t)}}function $y(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ye(e,t))return;s.uniform3fv(this.addr,t),Ze(e,t)}}function Jy(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ye(e,t))return;s.uniform4fv(this.addr,t),Ze(e,t)}}function Ky(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ye(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),Ze(e,t)}else{if(Ye(e,n))return;c0.set(n),s.uniformMatrix2fv(this.addr,!1,c0),Ze(e,n)}}function Qy(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ye(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),Ze(e,t)}else{if(Ye(e,n))return;l0.set(n),s.uniformMatrix3fv(this.addr,!1,l0),Ze(e,n)}}function jy(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ye(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),Ze(e,t)}else{if(Ye(e,n))return;a0.set(n),s.uniformMatrix4fv(this.addr,!1,a0),Ze(e,n)}}function t1(s,t){let e=this.cache;t=Number(t),e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function e1(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ye(e,t))return;s.uniform2iv(this.addr,t),Ze(e,t)}}function n1(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ye(e,t))return;s.uniform3iv(this.addr,t),Ze(e,t)}}function i1(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ye(e,t))return;s.uniform4iv(this.addr,t),Ze(e,t)}}function s1(s,t){let e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function r1(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ye(e,t))return;s.uniform2uiv(this.addr,t),Ze(e,t)}}function o1(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ye(e,t))return;s.uniform3uiv(this.addr,t),Ze(e,t)}}function a1(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ye(e,t))return;s.uniform4uiv(this.addr,t),Ze(e,t)}}function Ec(s){return s.version===0&&(s.compareFunction=Cu,s.needsUpdate=!0),s}function l1(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?r=Ec(E0):r=A0,e.setTexture2D(t||r,i)}function c1(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||P0,i)}function h1(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_CUBE_SHADOW?r=Ec(C0):r=I0,e.setTextureCube(t||r,i)}function u1(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||R0,i)}function d1(s){switch(s){case 5126:return Yy;case 35664:return Zy;case 35665:return $y;case 35666:return Jy;case 35674:return Ky;case 35675:return Qy;case 35676:return jy;case 5124:case 35670:return t1;case 35667:case 35671:return e1;case 35668:case 35672:return n1;case 35669:case 35673:return i1;case 5125:return s1;case 36294:return r1;case 36295:return o1;case 36296:return a1;case 35678:case 36198:case 36298:case 36306:case 35682:return l1;case 35679:case 36299:case 36307:return c1;case 35680:case 36300:case 36308:case 36293:return h1;case 36289:case 36303:case 36311:case 36292:return u1}}function f1(s,t){s.uniform1fv(this.addr,t)}function p1(s,t){let e=Pr(t,this.size,2);s.uniform2fv(this.addr,e)}function m1(s,t){let e=Pr(t,this.size,3);s.uniform3fv(this.addr,e)}function g1(s,t){let e=Pr(t,this.size,4);s.uniform4fv(this.addr,e)}function _1(s,t){let e=Pr(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function x1(s,t){let e=Pr(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function v1(s,t){let e=Pr(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function y1(s,t){s.uniform1iv(this.addr,t)}function M1(s,t){s.uniform2iv(this.addr,t)}function S1(s,t){s.uniform3iv(this.addr,t)}function b1(s,t){s.uniform4iv(this.addr,t)}function w1(s,t){s.uniform1uiv(this.addr,t)}function T1(s,t){s.uniform2uiv(this.addr,t)}function A1(s,t){s.uniform3uiv(this.addr,t)}function E1(s,t){s.uniform4uiv(this.addr,t)}function C1(s,t,e){let n=this.cache,i=t.length,r=Ac(e,i);Ye(n,r)||(s.uniform1iv(this.addr,r),Ze(n,r));let o;this.type===s.SAMPLER_2D_SHADOW?o=Ec(E0):o=A0;for(let a=0;a!==i;++a)e.setTexture2D(t[a]||o,r[a])}function R1(s,t,e){let n=this.cache,i=t.length,r=Ac(e,i);Ye(n,r)||(s.uniform1iv(this.addr,r),Ze(n,r));for(let o=0;o!==i;++o)e.setTexture3D(t[o]||P0,r[o])}function P1(s,t,e){let n=this.cache,i=t.length,r=Ac(e,i);Ye(n,r)||(s.uniform1iv(this.addr,r),Ze(n,r));let o;this.type===s.SAMPLER_CUBE_SHADOW?o=Ec(C0):o=I0;for(let a=0;a!==i;++a)e.setTextureCube(t[a]||o,r[a])}function I1(s,t,e){let n=this.cache,i=t.length,r=Ac(e,i);Ye(n,r)||(s.uniform1iv(this.addr,r),Ze(n,r));for(let o=0;o!==i;++o)e.setTexture2DArray(t[o]||R0,r[o])}function L1(s){switch(s){case 5126:return f1;case 35664:return p1;case 35665:return m1;case 35666:return g1;case 35674:return _1;case 35675:return x1;case 35676:return v1;case 5124:case 35670:return y1;case 35667:case 35671:return M1;case 35668:case 35672:return S1;case 35669:case 35673:return b1;case 5125:return w1;case 36294:return T1;case 36295:return A1;case 36296:return E1;case 35678:case 36198:case 36298:case 36306:case 35682:return C1;case 35679:case 36299:case 36307:return R1;case 35680:case 36300:case 36308:case 36293:return P1;case 36289:case 36303:case 36311:case 36292:return I1}}var qu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=d1(e.type)}},Yu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=L1(e.type)}},Zu=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let i=this.seq;for(let r=0,o=i.length;r!==o;++r){let a=i[r];a.setValue(t,e[a.id],n)}}},Hu=/(\w+)(\])?(\[|\.)?/g;function h0(s,t){s.seq.push(t),s.map[t.id]=t}function D1(s,t,e){let n=s.name,i=n.length;for(Hu.lastIndex=0;;){let r=Hu.exec(n),o=Hu.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===i){h0(e,l===void 0?new qu(a,s,t):new Yu(a,s,t));break}else{let u=e.map[a];u===void 0&&(u=new Zu(a),h0(e,u)),e=u}}}var Er=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=t.getActiveUniform(e,o),c=t.getUniformLocation(e,a.name);D1(a,c,this)}let i=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?i.push(o):r.push(o);i.length>0&&(this.seq=i.concat(r))}setValue(t,e,n,i){let r=this.map[e];r!==void 0&&r.setValue(t,n,i)}setOptional(t,e,n){let i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,i)}}static seqWithValue(t,e){let n=[];for(let i=0,r=t.length;i!==r;++i){let o=t[i];o.id in e&&n.push(o)}return n}};function u0(s,t,e){let n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}var N1=37297,U1=0;function F1(s,t){let e=s.split(`
`),n=[],i=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=i;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var d0=new Zt;function O1(s){re._getMatrix(d0,re.workingColorSpace,s);let t=`mat3( ${d0.elements.map(e=>e.toFixed(4))} )`;switch(re.getTransfer(s)){case ho:return[t,"LinearTransferOETF"];case pe:return[t,"sRGBTransferOETF"];default:return kt("WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function f0(s,t,e){let n=s.getShaderParameter(t,s.COMPILE_STATUS),r=(s.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+F1(s.getShaderSource(t),a)}else return r}function B1(s,t){let e=O1(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var k1={[du]:"Linear",[fu]:"Reinhard",[pu]:"Cineon",[mu]:"ACESFilmic",[_u]:"AgX",[zo]:"Neutral",[gu]:"Custom"};function z1(s,t){let e=k1[t];return e===void 0?(kt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var bc=new L;function V1(){re.getLuminanceCoefficients(bc);let s=bc.x.toFixed(4),t=bc.y.toFixed(4),e=bc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function G1(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Qo).join(`
`)}function H1(s){let t=[];for(let e in s){let n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function W1(s,t){let e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(t,i),o=r.name,a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:s.getAttribLocation(t,o),locationSize:a}}return e}function Qo(s){return s!==""}function p0(s,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function m0(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var X1=/^[ \t]*#include +<([\w\d./]+)>/gm;function $u(s){return s.replace(X1,q1)}function q1(s,t){let e=jt[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return $u(e)}var Y1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function g0(s){return s.replace(Y1,Z1)}function Z1(s,t,e,n){let i="";for(let r=parseInt(t);r<parseInt(e);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function _0(s){let t=`precision ${s.precision} float;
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
#define LOW_PRECISION`),t}var $1={[Es]:"SHADOWMAP_TYPE_PCF",[ns]:"SHADOWMAP_TYPE_VSM"};function J1(s){return $1[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var K1={[ss]:"ENVMAP_MODE_REFRACTION"};function Q1(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":K1[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}var j1={[Ol]:"ENVMAP_BLENDING_MULTIPLY",[Cp]:"ENVMAP_BLENDING_MIX",[Rp]:"ENVMAP_BLENDING_ADD"};function tM(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":j1[s.combine]||"ENVMAP_BLENDING_NONE"}function eM(s,t,e,n){let i=s.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=J1(e),l=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Q1(e),u=tM(e),d=G1(e),f=H1(r),p=i.createProgram(),x,m,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Qo).join(`
`),x.length>0&&(x+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Qo).join(`
`),m.length>0&&(m+=`
`)):(x=[_0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Qo).join(`
`),m=[_0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==vi?"#define TONE_MAPPING":"",e.toneMapping!==vi?jt.tonemapping_pars_fragment:"",e.toneMapping!==vi?z1("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",jt.colorspace_pars_fragment,B1("linearToOutputTexel",e.outputColorSpace),V1(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Qo).join(`
`)),o=$u(o),o=p0(o,e),o=m0(o,e),a=$u(a),a=p0(a,e),a=m0(a,e),o=g0(o),a=g0(a),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,x=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,m=["#define varying in",e.glslVersion===Ru?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Ru?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let v=g+x+o,w=g+m+a,S=u0(i,i.VERTEX_SHADER,v),M=u0(i,i.FRAGMENT_SHADER,w);i.attachShader(p,S),i.attachShader(p,M),e.index0AttributeName!==void 0?i.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&i.bindAttribLocation(p,0,"position"),i.linkProgram(p);function y(A){if(s.debug.checkShaderErrors){let I=i.getProgramInfoLog(p)||"",N=i.getShaderInfoLog(S)||"",R=i.getShaderInfoLog(M)||"",D=I.trim(),F=N.trim(),V=R.trim(),z=!0,q=!0;if(i.getProgramParameter(p,i.LINK_STATUS)===!1)if(z=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,p,S,M);else{let O=f0(i,S,"vertex"),X=f0(i,M,"fragment");Vt("WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(p,i.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+D+`
`+O+`
`+X)}else D!==""?kt("WebGLProgram: Program Info Log:",D):(F===""||V==="")&&(q=!1);q&&(A.diagnostics={runnable:z,programLog:D,vertexShader:{log:F,prefix:x},fragmentShader:{log:V,prefix:m}})}i.deleteShader(S),i.deleteShader(M),_=new Er(i,p),b=W1(i,p)}let _;this.getUniforms=function(){return _===void 0&&y(this),_};let b;this.getAttributes=function(){return b===void 0&&y(this),b};let C=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=i.getProgramParameter(p,N1)),C},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=U1++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=S,this.fragmentShader=M,this}var nM=0,Ju=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let i=this._getShaderCacheForMaterial(t);return i.has(e)===!1&&(i.add(e),e.usedTimes++),i.has(n)===!1&&(i.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Ku(t),e.set(t,n)),n}},Ku=class{constructor(t){this.id=nM++,this.code=t,this.usedTimes=0}};function iM(s){return s===rs||s===Yo||s===Zo}function sM(s,t,e,n,i,r){let o=new po,a=new Ju,c=new Set,l=[],h=new Map,u=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(_){return c.add(_),_===0?"uv":`uv${_}`}function p(_,b,C,A,I,N){let R=A.fog,D=I.geometry,F=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?A.environment:null,V=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,z=t.get(_.envMap||F,V),q=d[_.type],O=n.precision;_.precision!==null&&(O=n.getMaxPrecision(_.precision),O!==_.precision&&kt("WebGLProgram.getParameters:",_.precision,"not supported, using",O,"instead."));let X=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,j=X!==void 0?X.length:0,at=0;D.morphAttributes.position!==void 0&&(at=1),D.morphAttributes.normal!==void 0&&(at=2),D.morphAttributes.color!==void 0&&(at=3);let Bt,Z,dt,bt;if(q){let Tt=Si[q];Bt=Tt.vertexShader,Z=Tt.fragmentShader}else{Bt=_.vertexShader,Z=_.fragmentShader;let Tt=a.getVertexShaderStage(_),Kt=a.getFragmentShaderStage(_);a.update(_,Tt,Kt),dt=Tt.id,bt=Kt.id}let Lt=s.getRenderTarget(),ut=s.state.buffers.depth.getReversed(),et=I.isInstancedMesh===!0,At=I.isBatchedMesh===!0,lt=!!_.map,_t=!!_.matcap,qt=!!z,Q=qt&&z.isPMREMTexture===!0,nt=!!_.aoMap,ot=!!_.lightMap,mt=!!_.bumpMap&&_.wireframe===!1,Mt=!!_.normalMap,$t=!!_.displacementMap,Ut=!!_.emissiveMap,te=!!_.metalnessMap,ie=!!_.roughnessMap,he=_.anisotropy>0,k=_.clearcoat>0,ke=_.diffuseRoughness>0,ee=_.dispersion>0,xe=_.retroreflectivity>0,ft=_.iridescence>0,Ue=_.sheen>0,zt=_.transmission>0,Yt=he&&!!_.anisotropyMap,P=k&&!!_.clearcoatMap,T=k&&!!_.clearcoatNormalMap,G=k&&!!_.clearcoatRoughnessMap,it=ke&&!!_.diffuseRoughnessMap,tt=ft&&!!_.iridescenceMap,pt=ft&&!!_.iridescenceThicknessMap,xt=Ue&&!!_.sheenColorMap,J=Ue&&!!_.sheenRoughnessMap,K=!!_.specularMap,gt=!!_.specularColorMap,Rt=!!_.specularIntensityMap,U=zt&&!!_.transmissionMap,$=zt&&!!_.thicknessMap,st=!!_.gradientMap,ht=!!_.alphaMap,St=_.alphaTest>0,wt=!!_.alphaHash,Ht=!!_.extensions,rt=vi;_.toneMapped&&(Lt===null||Lt.isXRRenderTarget===!0)&&(rt=s.toneMapping);let Jt=Q?z.isCompressedCubeTexture?z.image[0].mipmaps:z.mipmaps:null,Nt={shaderID:q,shaderType:_.type,shaderName:_.name,vertexShader:Bt,fragmentShader:Z,defines:_.defines,customVertexShaderID:dt,customFragmentShaderID:bt,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:O,batching:At,batchingColor:At&&I._colorsTexture!==null,instancing:et,instancingColor:et&&I.instanceColor!==null,instancingMorph:et&&I.morphTexture!==null,outputColorSpace:Lt===null?s.outputColorSpace:Lt.isXRRenderTarget===!0?Lt.texture.colorSpace:re.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:lt,matcap:_t,envMap:qt,envMapMode:qt&&z.mapping,envMapPMREM:Q,envMapMaxLod:Q?Jt.length-1:null,envMapSize:Q?Jt[0].width:null,aoMap:nt,lightMap:ot,bumpMap:mt,normalMap:Mt,displacementMap:$t,emissiveMap:Ut,normalMapObjectSpace:Mt&&_.normalMapType===Dp,normalMapTangentSpace:Mt&&_.normalMapType===$o,packedNormalMap:Mt&&_.normalMapType===$o&&iM(_.normalMap.format),metalnessMap:te,roughnessMap:ie,anisotropy:he,anisotropyMap:Yt,clearcoat:k,clearcoatMap:P,clearcoatNormalMap:T,clearcoatRoughnessMap:G,diffuseRoughness:ke,diffuseRoughnessMap:it,dispersion:ee,retroreflection:xe,iridescence:ft,iridescenceMap:tt,iridescenceThicknessMap:pt,sheen:Ue,sheenColorMap:xt,sheenRoughnessMap:J,specularMap:K,specularColorMap:gt,specularIntensityMap:Rt,transmission:zt,transmissionMap:U,thicknessMap:$,gradientMap:st,opaque:_.transparent===!1&&_.blending===is&&_.alphaToCoverage===!1,alphaMap:ht,alphaTest:St,alphaHash:wt,combine:_.combine,mapUv:lt&&f(_.map.channel),aoMapUv:nt&&f(_.aoMap.channel),lightMapUv:ot&&f(_.lightMap.channel),bumpMapUv:mt&&f(_.bumpMap.channel),normalMapUv:Mt&&f(_.normalMap.channel),displacementMapUv:$t&&f(_.displacementMap.channel),emissiveMapUv:Ut&&f(_.emissiveMap.channel),metalnessMapUv:te&&f(_.metalnessMap.channel),roughnessMapUv:ie&&f(_.roughnessMap.channel),anisotropyMapUv:Yt&&f(_.anisotropyMap.channel),clearcoatMapUv:P&&f(_.clearcoatMap.channel),clearcoatNormalMapUv:T&&f(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:G&&f(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:it&&f(_.diffuseRoughnessMap.channel),iridescenceMapUv:tt&&f(_.iridescenceMap.channel),iridescenceThicknessMapUv:pt&&f(_.iridescenceThicknessMap.channel),sheenColorMapUv:xt&&f(_.sheenColorMap.channel),sheenRoughnessMapUv:J&&f(_.sheenRoughnessMap.channel),specularMapUv:K&&f(_.specularMap.channel),specularColorMapUv:gt&&f(_.specularColorMap.channel),specularIntensityMapUv:Rt&&f(_.specularIntensityMap.channel),transmissionMapUv:U&&f(_.transmissionMap.channel),thicknessMapUv:$&&f(_.thicknessMap.channel),alphaMapUv:ht&&f(_.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(Mt||he),vertexNormals:!!D.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!D.attributes.uv&&(lt||ht),fog:!!R,useFog:_.fog===!0,fogExp2:!!R&&R.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||D.attributes.normal===void 0&&Mt===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:ut,skinning:I.isSkinnedMesh===!0,hasPositionAttribute:D.attributes.position!==void 0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:j,morphTextureStride:at,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbeGrids:N.filter(Tt=>Tt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:s.shadowMap.enabled&&C.length>0,shadowMapType:s.shadowMap.type,toneMapping:rt,decodeVideoTexture:lt&&_.map.isVideoTexture===!0&&re.getTransfer(_.map.colorSpace)===pe,decodeVideoTextureEmissive:Ut&&_.emissiveMap.isVideoTexture===!0&&re.getTransfer(_.emissiveMap.colorSpace)===pe,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===Qe,flipSided:_.side===en,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:Ht&&_.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ht&&_.extensions.multiDraw===!0||At)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Nt.vertexUv1s=c.has(1),Nt.vertexUv2s=c.has(2),Nt.vertexUv3s=c.has(3),c.clear(),Nt}function x(_){let b=[];if(_.shaderID?b.push(_.shaderID):(b.push(_.customVertexShaderID),b.push(_.customFragmentShaderID)),_.defines!==void 0)for(let C in _.defines)b.push(C),b.push(_.defines[C]);return _.isRawShaderMaterial===!1&&(m(b,_),g(b,_)),b.push(_.customProgramCacheKey),b.join()}function m(_,b){_.push(b.precision),_.push(b.outputColorSpace),_.push(b.envMapMode),_.push(b.envMapPMREM),_.push(b.envMapMaxLod),_.push(b.envMapSize),_.push(b.mapUv),_.push(b.alphaMapUv),_.push(b.lightMapUv),_.push(b.aoMapUv),_.push(b.bumpMapUv),_.push(b.normalMapUv),_.push(b.displacementMapUv),_.push(b.emissiveMapUv),_.push(b.metalnessMapUv),_.push(b.roughnessMapUv),_.push(b.anisotropyMapUv),_.push(b.clearcoatMapUv),_.push(b.clearcoatNormalMapUv),_.push(b.clearcoatRoughnessMapUv),_.push(b.diffuseRoughnessMapUv),_.push(b.iridescenceMapUv),_.push(b.iridescenceThicknessMapUv),_.push(b.sheenColorMapUv),_.push(b.sheenRoughnessMapUv),_.push(b.specularMapUv),_.push(b.specularColorMapUv),_.push(b.specularIntensityMapUv),_.push(b.transmissionMapUv),_.push(b.thicknessMapUv),_.push(b.combine),_.push(b.fogExp2),_.push(b.sizeAttenuation),_.push(b.morphTargetsCount),_.push(b.numSunLights),_.push(b.numDirLights),_.push(b.numPointLights),_.push(b.numSpotLights),_.push(b.numSpotLightMaps),_.push(b.numHemiLights),_.push(b.numRectAreaLights),_.push(b.numSunLightShadows),_.push(b.numDirLightShadows),_.push(b.numPointLightShadows),_.push(b.numSpotLightShadows),_.push(b.numSpotLightShadowsWithMaps),_.push(b.numLightProbeGrids),_.push(b.shadowMapType),_.push(b.toneMapping),_.push(b.numClippingPlanes),_.push(b.numClipIntersection),_.push(b.depthPacking)}function g(_,b){o.disableAll(),b.instancing&&o.enable(0),b.instancingColor&&o.enable(1),b.instancingMorph&&o.enable(2),b.matcap&&o.enable(3),b.envMap&&o.enable(4),b.normalMapObjectSpace&&o.enable(5),b.normalMapTangentSpace&&o.enable(6),b.clearcoat&&o.enable(7),b.iridescence&&o.enable(8),b.alphaTest&&o.enable(9),b.vertexColors&&o.enable(10),b.vertexAlphas&&o.enable(11),b.vertexUv1s&&o.enable(12),b.vertexUv2s&&o.enable(13),b.vertexUv3s&&o.enable(14),b.vertexTangents&&o.enable(15),b.anisotropy&&o.enable(16),b.alphaHash&&o.enable(17),b.batching&&o.enable(18),b.dispersion&&o.enable(19),b.retroreflection&&o.enable(24),b.diffuseRoughness&&o.enable(25),b.batchingColor&&o.enable(20),b.gradientMap&&o.enable(21),b.packedNormalMap&&o.enable(22),b.vertexNormals&&o.enable(23),_.push(o.mask),o.disableAll(),b.fog&&o.enable(0),b.useFog&&o.enable(1),b.flatShading&&o.enable(2),b.logarithmicDepthBuffer&&o.enable(3),b.reversedDepthBuffer&&o.enable(4),b.skinning&&o.enable(5),b.morphTargets&&o.enable(6),b.morphNormals&&o.enable(7),b.morphColors&&o.enable(8),b.premultipliedAlpha&&o.enable(9),b.shadowMapEnabled&&o.enable(10),b.doubleSided&&o.enable(11),b.flipSided&&o.enable(12),b.useDepthPacking&&o.enable(13),b.dithering&&o.enable(14),b.transmission&&o.enable(15),b.sheen&&o.enable(16),b.opaque&&o.enable(17),b.pointsUvs&&o.enable(18),b.decodeVideoTexture&&o.enable(19),b.decodeVideoTextureEmissive&&o.enable(20),b.alphaToCoverage&&o.enable(21),b.numLightProbeGrids>0&&o.enable(22),b.hasPositionAttribute&&o.enable(23),_.push(o.mask)}function v(_){let b=d[_.type],C;if(b){let A=Si[b];C=Qp.clone(A.uniforms)}else C=_.uniforms;return C}function w(_,b){let C=h.get(b);return C!==void 0?++C.usedTimes:(C=new eM(s,b,_,i),l.push(C),h.set(b,C)),C}function S(_){if(--_.usedTimes===0){let b=l.indexOf(_);l[b]=l[l.length-1],l.pop(),h.delete(_.cacheKey),_.destroy()}}function M(_){a.remove(_)}function y(){a.dispose()}return{getParameters:p,getProgramCacheKey:x,getUniforms:v,acquireProgram:w,releaseProgram:S,releaseShaderCache:M,programs:l,dispose:y}}function rM(){let s=new WeakMap;function t(o){return s.has(o)}function e(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function n(o){s.delete(o)}function i(o,a,c){s.get(o)[a]=c}function r(){s=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:r}}function oM(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.materialVariant!==t.materialVariant?s.materialVariant-t.materialVariant:s.z!==t.z?s.z-t.z:s.id-t.id}function x0(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function v0(){let s=[],t=0,e=[],n=[],i=[];function r(){t=0,e.length=0,n.length=0,i.length=0}function o(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function a(d,f,p,x,m,g){let v=s[t];return v===void 0?(v={id:d.id,object:d,geometry:f,material:p,materialVariant:o(d),groupOrder:x,renderOrder:d.renderOrder,z:m,group:g},s[t]=v):(v.id=d.id,v.object=d,v.geometry=f,v.material=p,v.materialVariant=o(d),v.groupOrder=x,v.renderOrder=d.renderOrder,v.z=m,v.group=g),t++,v}function c(d,f,p,x,m,g,v){v.reversedDepth===!0&&(m=-m);let w=a(d,f,p,x,m,g);p.transmission>0?n.push(w):p.transparent===!0?i.push(w):e.push(w)}function l(d,f,p,x,m,g){let v=a(d,f,p,x,m,g);p.transmission>0?n.unshift(v):p.transparent===!0?i.unshift(v):e.unshift(v)}function h(d,f){e.length>1&&e.sort(d||oM),n.length>1&&n.sort(f||x0),i.length>1&&i.sort(f||x0)}function u(){for(let d=t,f=s.length;d<f;d++){let p=s[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:i,init:r,push:c,unshift:l,finish:u,sort:h}}function aM(){let s=new WeakMap;function t(n,i){let r=s.get(n),o;return r===void 0?(o=new v0,s.set(n,[o])):i>=r.length?(o=new v0,r.push(o)):o=r[i],o}function e(){s=new WeakMap}return{get:t,dispose:e}}function lM(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new L,color:new Gt};break;case"SpotLight":e={position:new L,direction:new L,color:new Gt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new L,color:new Gt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new L,skyColor:new Gt,groundColor:new Gt};break;case"RectAreaLight":e={color:new Gt,position:new L,halfWidth:new L,halfHeight:new L};break}return s[t.id]=e,e}}}function cM(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ct};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ct};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ct,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}var hM=0;function uM(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function dM(s){let t=new lM,e=cM(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new L,r=new Xt,o=new Xt;function a(l){let h=0,u=0,d=0,f=0,p=0,x=0,m=0,g=0,v=0,w=0,S=0,M=0,y=0,_=0,b=0,C=0;l.sort(uM);for(let I=0,N=l.length;I<N;I++){let R=l[I],D=R.color,F=R.intensity,V=R.distance,z=null;if(R.shadow&&R.shadow.map&&(R.shadow.map.texture.format===rs?z=R.shadow.map.texture:z=R.shadow.map.depthTexture||R.shadow.map.texture),R.isAmbientLight)h+=D.r*F,u+=D.g*F,d+=D.b*F;else if(R.isSunLight){let q=t.get(R);if(q.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let O=R.shadow,X=e.get(R);X.shadowIntensity=O.intensity,X.shadowBias=O.bias,X.shadowNormalBias=O.normalBias,X.shadowRadius=O.radius,X.shadowMapSize.copy(O.mapSize).multiply(O.getFrameExtents()),n.sunShadow[p]=X,n.sunShadowMap[p]=z;let j=O.getViewportCount();for(let at=0;at<j;at++)n.sunShadowMatrix[x+at]=O.getMatrix(at),n.sunShadowCascade[x+at]=O._cascadeData[at];x+=j,p++}n.sun[f]=q,f++}else if(R.isDirectionalLight){let q=t.get(R);if(q.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let O=R.shadow,X=e.get(R);X.shadowIntensity=O.intensity,X.shadowBias=O.bias,X.shadowNormalBias=O.normalBias,X.shadowRadius=O.radius,X.shadowMapSize=O.mapSize,n.directionalShadow[m]=X,n.directionalShadowMap[m]=z,n.directionalShadowMatrix[m]=R.shadow.matrix,M++}n.directional[m]=q,m++}else if(R.isSpotLight){let q=t.get(R);q.position.setFromMatrixPosition(R.matrixWorld),q.color.copy(D).multiplyScalar(F),q.distance=V,q.coneCos=Math.cos(R.angle),q.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),q.decay=R.decay,n.spot[v]=q;let O=R.shadow;if(R.map&&(n.spotLightMap[b]=R.map,b++,O.updateMatrices(R),R.castShadow&&C++),n.spotLightMatrix[v]=O.matrix,R.castShadow){let X=e.get(R);X.shadowIntensity=O.intensity,X.shadowBias=O.bias,X.shadowNormalBias=O.normalBias,X.shadowRadius=O.radius,X.shadowMapSize=O.mapSize,n.spotShadow[v]=X,n.spotShadowMap[v]=z,_++}v++}else if(R.isRectAreaLight){let q=t.get(R);q.color.copy(D).multiplyScalar(F),q.halfWidth.set(R.width*.5,0,0),q.halfHeight.set(0,R.height*.5,0),n.rectArea[w]=q,w++}else if(R.isPointLight){let q=t.get(R);if(q.color.copy(R.color).multiplyScalar(R.intensity),q.distance=R.distance,q.decay=R.decay,R.castShadow){let O=R.shadow,X=e.get(R);X.shadowIntensity=O.intensity,X.shadowBias=O.bias,X.shadowNormalBias=O.normalBias,X.shadowRadius=O.radius,X.shadowMapSize=O.mapSize,X.shadowCameraNear=O.camera.near,X.shadowCameraFar=O.camera.far,n.pointShadow[g]=X,n.pointShadowMap[g]=z,n.pointShadowMatrix[g]=R.shadow.matrix,y++}n.point[g]=q,g++}else if(R.isHemisphereLight){let q=t.get(R);q.skyColor.copy(R.color).multiplyScalar(F),q.groundColor.copy(R.groundColor).multiplyScalar(F),n.hemi[S]=q,S++}}w>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Et.LTC_FLOAT_1,n.rectAreaLTC2=Et.LTC_FLOAT_2):(n.rectAreaLTC1=Et.LTC_HALF_1,n.rectAreaLTC2=Et.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let A=n.hash;(A.sunLength!==f||A.directionalLength!==m||A.pointLength!==g||A.spotLength!==v||A.rectAreaLength!==w||A.hemiLength!==S||A.numSunShadows!==p||A.numDirectionalShadows!==M||A.numPointShadows!==y||A.numSpotShadows!==_||A.numSpotMaps!==b)&&(n.sun.length=f,n.directional.length=m,n.spot.length=v,n.rectArea.length=w,n.point.length=g,n.hemi.length=S,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.directionalShadowMatrix.length=M,n.pointShadow.length=y,n.pointShadowMap.length=y,n.pointShadowMatrix.length=y,n.spotShadow.length=_,n.spotShadowMap.length=_,n.spotLightMatrix.length=_+b-C,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=C,A.sunLength=f,A.directionalLength=m,A.pointLength=g,A.spotLength=v,A.rectAreaLength=w,A.hemiLength=S,A.numSunShadows=p,A.numDirectionalShadows=M,A.numPointShadows=y,A.numSpotShadows=_,A.numSpotMaps=b,n.version=hM++)}function c(l,h){let u=0,d=0,f=0,p=0,x=0,m=0,g=h.matrixWorldInverse;for(let v=0,w=l.length;v<w;v++){let S=l[v];if(S.isSunLight){let M=n.sun[u];M.direction.setFromMatrixPosition(S.matrixWorld),M.direction.transformDirection(g),u++}else if(S.isDirectionalLight){let M=n.directional[d];M.direction.setFromMatrixPosition(S.matrixWorld),i.setFromMatrixPosition(S.target.matrixWorld),M.direction.sub(i),M.direction.transformDirection(g),d++}else if(S.isSpotLight){let M=n.spot[p];M.position.setFromMatrixPosition(S.matrixWorld),M.position.applyMatrix4(g),M.direction.setFromMatrixPosition(S.matrixWorld),i.setFromMatrixPosition(S.target.matrixWorld),M.direction.sub(i),M.direction.transformDirection(g),p++}else if(S.isRectAreaLight){let M=n.rectArea[x];M.position.setFromMatrixPosition(S.matrixWorld),M.position.applyMatrix4(g),o.identity(),r.copy(S.matrixWorld),r.premultiply(g),o.extractRotation(r),M.halfWidth.set(S.width*.5,0,0),M.halfHeight.set(0,S.height*.5,0),M.halfWidth.applyMatrix4(o),M.halfHeight.applyMatrix4(o),x++}else if(S.isPointLight){let M=n.point[f];M.position.setFromMatrixPosition(S.matrixWorld),M.position.applyMatrix4(g),f++}else if(S.isHemisphereLight){let M=n.hemi[m];M.direction.setFromMatrixPosition(S.matrixWorld),M.direction.transformDirection(g),m++}}}return{setup:a,setupView:c,state:n}}function y0(s){let t=new dM(s),e=[],n=[],i=[];function r(u){h.camera=u,e.length=0,n.length=0,i.length=0}function o(u){u.isLightProbeGrid?i.push(u):e.push(u)}function a(u){n.push(u)}function c(){t.setup(e),i.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function l(u){t.setupView(e,u)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:a}}function fM(s){let t=new WeakMap;function e(i,r=0){let o=t.get(i),a;return o===void 0?(a=new y0(s),t.set(i,[a])):r>=o.length?(a=new y0(s),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var pM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,mM=`uniform sampler2D shadow_pass;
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
}`,gM=[new L(1,0,0),new L(-1,0,0),new L(0,1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1)],_M=[new L(0,-1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1),new L(0,-1,0),new L(0,-1,0)],M0=new Xt,Ko=new L,Wu=new L;function xM(s,t,e){let n=new Ji,i=new ct,r=new ct,o=new ue,a=new Sl,c=new bl,l={},h=e.maxTextureSize,u={[xi]:en,[en]:xi,[Qe]:Qe},d=new _i({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ct},radius:{value:4}},vertexShader:pM,fragmentShader:mM}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let p=new me;p.setAttribute("position",new We(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new ae(p,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Es;let g=this.type;this.render=function(y,_,b){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||y.length===0)return;this.type===Fl&&(kt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Es);let C=s.getRenderTarget(),A=s.getActiveCubeFace(),I=s.getActiveMipmapLevel(),N=s.state;N.setBlending(Cs),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let R=g!==this.type;R&&_.traverse(function(D){D.material&&(Array.isArray(D.material)?D.material.forEach(F=>F.needsUpdate=!0):D.material.needsUpdate=!0)});for(let D=0,F=y.length;D<F;D++){let V=y[D],z=V.shadow;if(z===void 0){kt("WebGLShadowMap:",V,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;i.copy(z.mapSize);let q=z.getFrameExtents();i.multiply(q),r.copy(z.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/q.x),i.x=r.x*q.x,z.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/q.y),i.y=r.y*q.y,z.mapSize.y=r.y));let O=s.state.buffers.depth.getReversed();if(z.camera._reversedDepth=O,z.map===null||R===!0){if(z.map!==null&&(z.map.depthTexture!==null&&(z.map.depthTexture.dispose(),z.map.depthTexture=null),z.map.dispose()),this.type===ns){if(V.isPointLight){kt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}z.map=new En(i.x,i.y,{format:rs,type:ei,minFilter:dn,magFilter:dn,generateMipmaps:!1}),z.map.texture.name=V.name+".shadowMap",z.map.depthTexture=new Fi(i.x,i.y,yn),z.map.depthTexture.name=V.name+".shadowMapDepth",z.map.depthTexture.format=di,z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=Le,z.map.depthTexture.magFilter=Le}else V.isPointLight?(z.map=new jo(i.x),z.map.depthTexture=new yo(i.x,ti)):(z.map=new En(i.x,i.y),z.map.depthTexture=new Fi(i.x,i.y,ti)),z.map.depthTexture.name=V.name+".shadowMap",z.map.depthTexture.format=di,this.type===Es?(z.map.depthTexture.compareFunction=O?Eu:Au,z.map.depthTexture.minFilter=dn,z.map.depthTexture.magFilter=dn):(z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=Le,z.map.depthTexture.magFilter=Le);z.camera.updateProjectionMatrix()}z.map.isWebGLCubeRenderTarget!==!0&&(z.map.width!==i.x||z.map.height!==i.y)&&z.map.setSize(i.x,i.y);let X=z.map.isWebGLCubeRenderTarget?6:z.getViewportCount();V.isPointLight!==!0&&z.updateMatrices(V,b);let j=(z.camera.layers.mask&4294967294)!==0?z.camera.layers:b.layers;for(let at=0;at<X;at++){let Bt=z.getCamera(at);if(V.isPointLight){let Z=z.camera,dt=z.matrix,bt=V.distance||Z.far;bt!==Z.far&&(Z.far=bt,Z.updateProjectionMatrix()),Ko.setFromMatrixPosition(V.matrixWorld),Z.position.copy(Ko),Wu.copy(Z.position),Wu.add(gM[at]),Z.up.copy(_M[at]),Z.lookAt(Wu),Z.updateMatrixWorld(),dt.makeTranslation(-Ko.x,-Ko.y,-Ko.z),M0.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),z._frustum.setFromProjectionMatrix(M0,Z.coordinateSystem,Z.reversedDepth)}if(z.map.isWebGLCubeRenderTarget)s.setRenderTarget(z.map,at),s.clear();else{at===0&&(s.setRenderTarget(z.map),s.clear());let Z=z.getViewport(at);o.set(r.x*Z.x,r.y*Z.y,r.x*Z.z,r.y*Z.w),N.viewport(o)}n=z.getFrustum(at),S(_,b,Bt,V,j,this.type)}z.isPointLightShadow!==!0&&this.type===ns&&v(z,b),z.needsUpdate=!1}g=this.type,m.needsUpdate=!1,s.setRenderTarget(C,A,I)};function v(y,_){let b=t.update(x);d.defines.VSM_SAMPLES!==y.blurSamples&&(d.defines.VSM_SAMPLES=y.blurSamples,f.defines.VSM_SAMPLES=y.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),y.mapPass===null?y.mapPass=new En(i.x,i.y,{format:rs,type:ei}):(y.mapPass.width!==y.map.width||y.mapPass.height!==y.map.height)&&y.mapPass.setSize(y.map.width,y.map.height),d.uniforms.shadow_pass.value=y.map.depthTexture,d.uniforms.resolution.value.set(y.map.width,y.map.height),d.uniforms.radius.value=y.radius,s.setRenderTarget(y.mapPass),s.clear(),s.renderBufferDirect(_,null,b,d,x,null),f.uniforms.shadow_pass.value=y.mapPass.texture,f.uniforms.resolution.value.set(y.map.width,y.map.height),f.uniforms.radius.value=y.radius,s.setRenderTarget(y.map),s.clear(),s.renderBufferDirect(_,null,b,f,x,null)}function w(y,_,b,C){let A=null,I=b.isPointLight===!0?y.customDistanceMaterial:y.customDepthMaterial;if(I!==void 0)A=I;else if(A=b.isPointLight===!0?c:a,s.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let N=A.uuid,R=_.uuid,D=l[N];D===void 0&&(D={},l[N]=D);let F=D[R];F===void 0&&(F=A.clone(),D[R]=F,_.addEventListener("dispose",M)),A=F}if(A.visible=_.visible,A.wireframe=_.wireframe,C===ns?A.side=_.shadowSide!==null?_.shadowSide:_.side:A.side=_.shadowSide!==null?_.shadowSide:u[_.side],A.alphaMap=_.alphaMap,A.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,A.map=_.map,A.clipShadows=_.clipShadows,A.clippingPlanes=_.clippingPlanes,A.clipIntersection=_.clipIntersection,A.displacementMap=_.displacementMap,A.displacementScale=_.displacementScale,A.displacementBias=_.displacementBias,A.wireframeLinewidth=_.wireframeLinewidth,A.linewidth=_.linewidth,b.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let N=s.properties.get(A);N.light=b}return A}function S(y,_,b,C,A,I){if(y.visible===!1)return;if(y.layers.test(A)&&(y.isMesh||y.isLine||y.isPoints)&&(y.castShadow||y.receiveShadow&&I===ns)&&(!y.frustumCulled||y.intersectsFrustum(n))){y.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,y.matrixWorld);let D=t.update(y),F=y.material;if(Array.isArray(F)){let V=D.groups;for(let z=0,q=V.length;z<q;z++){let O=V[z],X=F[O.materialIndex];if(X&&X.visible){let j=w(y,X,C,I);y.onBeforeShadow(s,y,_,b,D,j,O),s.renderBufferDirect(b,null,D,j,y,O),y.onAfterShadow(s,y,_,b,D,j,O)}}}else if(F.visible){let V=w(y,F,C,I);y.onBeforeShadow(s,y,_,b,D,V,null),s.renderBufferDirect(b,null,D,V,y,null),y.onAfterShadow(s,y,_,b,D,V,null)}}let R=y.children;for(let D=0,F=R.length;D<F;D++)S(R[D],_,b,C,A,I)}function M(y){y.target.removeEventListener("dispose",M);for(let b in l){let C=l[b],A=y.target.uuid;A in C&&(C[A].dispose(),delete C[A])}}}function vM(s,t){function e(){let U=!1,$=new ue,st=null,ht=new ue(0,0,0,0);return{setMask:function(St){st!==St&&!U&&(s.colorMask(St,St,St,St),st=St)},setLocked:function(St){U=St},setClear:function(St,wt,Ht,rt,Jt){Jt===!0&&(St*=rt,wt*=rt,Ht*=rt),$.set(St,wt,Ht,rt),ht.equals($)===!1&&(s.clearColor(St,wt,Ht,rt),ht.copy($))},reset:function(){U=!1,st=null,ht.set(-1,0,0,0)}}}function n(){let U=!1,$=!1,st=null,ht=null,St=null;return{setReversed:function(wt){if($!==wt){let Ht=t.get("EXT_clip_control");wt?Ht.clipControlEXT(Ht.LOWER_LEFT_EXT,Ht.ZERO_TO_ONE_EXT):Ht.clipControlEXT(Ht.LOWER_LEFT_EXT,Ht.NEGATIVE_ONE_TO_ONE_EXT),$=wt;let rt=St;St=null,this.setClear(rt)}},getReversed:function(){return $},setTest:function(wt){wt?ut(s.DEPTH_TEST):et(s.DEPTH_TEST)},setMask:function(wt){st!==wt&&!U&&(s.depthMask(wt),st=wt)},setFunc:function(wt){if($&&(wt=Wp[wt]),ht!==wt){switch(wt){case nl:s.depthFunc(s.NEVER);break;case il:s.depthFunc(s.ALWAYS);break;case sl:s.depthFunc(s.LESS);break;case cr:s.depthFunc(s.LEQUAL);break;case rl:s.depthFunc(s.EQUAL);break;case ol:s.depthFunc(s.GEQUAL);break;case al:s.depthFunc(s.GREATER);break;case ll:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}ht=wt}},setLocked:function(wt){U=wt},setClear:function(wt){St!==wt&&(St=wt,$&&(wt=1-wt),s.clearDepth(wt))},reset:function(){U=!1,st=null,ht=null,St=null,$=!1}}}function i(){let U=!1,$=null,st=null,ht=null,St=null,wt=null,Ht=null,rt=null,Jt=null;return{setTest:function(Nt){U||(Nt?ut(s.STENCIL_TEST):et(s.STENCIL_TEST))},setMask:function(Nt){$!==Nt&&!U&&(s.stencilMask(Nt),$=Nt)},setFunc:function(Nt,Tt,Kt){(st!==Nt||ht!==Tt||St!==Kt)&&(s.stencilFunc(Nt,Tt,Kt),st=Nt,ht=Tt,St=Kt)},setOp:function(Nt,Tt,Kt){(wt!==Nt||Ht!==Tt||rt!==Kt)&&(s.stencilOp(Nt,Tt,Kt),wt=Nt,Ht=Tt,rt=Kt)},setLocked:function(Nt){U=Nt},setClear:function(Nt){Jt!==Nt&&(s.clearStencil(Nt),Jt=Nt)},reset:function(){U=!1,$=null,st=null,ht=null,St=null,wt=null,Ht=null,rt=null,Jt=null}}}let r=new e,o=new n,a=new i,c={},l=new WeakMap,h={},u={},d={},f=new WeakMap,p=[],x=null,m=!1,g=null,v=null,w=null,S=null,M=null,y=null,_=null,b=new Gt(0,0,0),C=0,A=!1,I=null,N=null,R=null,D=null,F=null,V=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),z=!1,q=0,O=s.getParameter(s.VERSION);O.indexOf("WebGL")!==-1?(q=parseFloat(/^WebGL (\d)/.exec(O)[1]),z=q>=1):O.indexOf("OpenGL ES")!==-1&&(q=parseFloat(/^OpenGL ES (\d)/.exec(O)[1]),z=q>=2);let X=null,j={},at=s.getParameter(s.SCISSOR_BOX),Bt=s.getParameter(s.VIEWPORT),Z=new ue().fromArray(at),dt=new ue().fromArray(Bt);function bt(U,$,st,ht){let St=new Uint8Array(4),wt=s.createTexture();s.bindTexture(U,wt),s.texParameteri(U,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(U,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Ht=0;Ht<st;Ht++)U===s.TEXTURE_3D||U===s.TEXTURE_2D_ARRAY?s.texImage3D($,0,s.RGBA,1,1,ht,0,s.RGBA,s.UNSIGNED_BYTE,St):s.texImage2D($+Ht,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,St);return wt}let Lt={};Lt[s.TEXTURE_2D]=bt(s.TEXTURE_2D,s.TEXTURE_2D,1),Lt[s.TEXTURE_CUBE_MAP]=bt(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),Lt[s.TEXTURE_2D_ARRAY]=bt(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Lt[s.TEXTURE_3D]=bt(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ut(s.DEPTH_TEST),o.setFunc(cr),Mt(!1),$t(au),ut(s.CULL_FACE),ot(Cs);function ut(U){h[U]!==!0&&(s.enable(U),h[U]=!0)}function et(U){h[U]!==!1&&(s.disable(U),h[U]=!1)}function At(U,$){return U===s.FRAMEBUFFER?d[s.DRAW_FRAMEBUFFER]===$&&d[s.READ_FRAMEBUFFER]===$?!1:(s.bindFramebuffer(s.FRAMEBUFFER,$),d[s.DRAW_FRAMEBUFFER]=$,d[s.READ_FRAMEBUFFER]=$,!0):d[U]===$?!1:(s.bindFramebuffer(U,$),d[U]=$,!0)}function lt(U){return U===s.FRAMEBUFFER&&(U=s.DRAW_FRAMEBUFFER),d[U]||null}function _t(U,$){let st=p,ht=!1;if(U){st=f.get($),st===void 0&&(st=[],f.set($,st));let St=U.textures;if(st.length!==St.length||st[0]!==s.COLOR_ATTACHMENT0){for(let wt=0,Ht=St.length;wt<Ht;wt++)st[wt]=s.COLOR_ATTACHMENT0+wt;st.length=St.length,ht=!0}}else st[0]!==s.BACK&&(st[0]=s.BACK,ht=!0);ht&&s.drawBuffers(st)}function qt(U){return x!==U?(s.useProgram(U),x=U,!0):!1}let Q={[Ps]:s.FUNC_ADD,[up]:s.FUNC_SUBTRACT,[dp]:s.FUNC_REVERSE_SUBTRACT};Q[fp]=s.MIN,Q[pp]=s.MAX;let nt={[mp]:s.ZERO,[gp]:s.ONE,[_p]:s.SRC_COLOR,[hu]:s.SRC_ALPHA,[bp]:s.SRC_ALPHA_SATURATE,[Mp]:s.DST_COLOR,[vp]:s.DST_ALPHA,[xp]:s.ONE_MINUS_SRC_COLOR,[uu]:s.ONE_MINUS_SRC_ALPHA,[Sp]:s.ONE_MINUS_DST_COLOR,[yp]:s.ONE_MINUS_DST_ALPHA,[wp]:s.CONSTANT_COLOR,[Tp]:s.ONE_MINUS_CONSTANT_COLOR,[Ap]:s.CONSTANT_ALPHA,[Ep]:s.ONE_MINUS_CONSTANT_ALPHA};function ot(U,$,st,ht,St,wt,Ht,rt,Jt,Nt){if(U===Cs){m===!0&&(et(s.BLEND),m=!1);return}if(m===!1&&(ut(s.BLEND),m=!0),U!==hp){if(U!==g||Nt!==A){if((v!==Ps||M!==Ps)&&(s.blendEquation(s.FUNC_ADD),v=Ps,M=Ps),Nt)switch(U){case is:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Rs:s.blendFunc(s.ONE,s.ONE);break;case lu:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case cu:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:Vt("WebGLState: Invalid blending: ",U);break}else switch(U){case is:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Rs:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case lu:Vt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case cu:Vt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Vt("WebGLState: Invalid blending: ",U);break}w=null,S=null,y=null,_=null,b.set(0,0,0),C=0,g=U,A=Nt}return}St=St||$,wt=wt||st,Ht=Ht||ht,($!==v||St!==M)&&(s.blendEquationSeparate(Q[$],Q[St]),v=$,M=St),(st!==w||ht!==S||wt!==y||Ht!==_)&&(s.blendFuncSeparate(nt[st],nt[ht],nt[wt],nt[Ht]),w=st,S=ht,y=wt,_=Ht),(rt.equals(b)===!1||Jt!==C)&&(s.blendColor(rt.r,rt.g,rt.b,Jt),b.copy(rt),C=Jt),g=U,A=!1}function mt(U,$){U.side===Qe?et(s.CULL_FACE):ut(s.CULL_FACE);let st=U.side===en;$&&(st=!st),Mt(st),U.blending===is&&U.transparent===!1?ot(Cs):ot(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),o.setFunc(U.depthFunc),o.setTest(U.depthTest),o.setMask(U.depthWrite),r.setMask(U.colorWrite);let ht=U.stencilWrite;a.setTest(ht),ht&&(a.setMask(U.stencilWriteMask),a.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),a.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),te(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?ut(s.SAMPLE_ALPHA_TO_COVERAGE):et(s.SAMPLE_ALPHA_TO_COVERAGE)}function Mt(U){I!==U&&(U?s.frontFace(s.CW):s.frontFace(s.CCW),I=U)}function $t(U){U!==lp?(ut(s.CULL_FACE),U!==N&&(U===au?s.cullFace(s.BACK):U===cp?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):et(s.CULL_FACE),N=U}function Ut(U){U!==R&&(z&&s.lineWidth(U),R=U)}function te(U,$,st){U?(ut(s.POLYGON_OFFSET_FILL),(D!==$||F!==st)&&(D=$,F=st,o.getReversed()&&($=-$,st=-st),s.polygonOffset($,st))):et(s.POLYGON_OFFSET_FILL)}function ie(U){U?ut(s.SCISSOR_TEST):et(s.SCISSOR_TEST)}function he(U){U===void 0&&(U=s.TEXTURE0+V-1),X!==U&&(s.activeTexture(U),X=U)}function k(U,$,st){st===void 0&&(X===null?st=s.TEXTURE0+V-1:st=X);let ht=j[st];ht===void 0&&(ht={type:void 0,texture:void 0},j[st]=ht),(ht.type!==U||ht.texture!==$)&&(X!==st&&(s.activeTexture(st),X=st),s.bindTexture(U,$||Lt[U]),ht.type=U,ht.texture=$)}function ke(){let U=j[X];U!==void 0&&U.type!==void 0&&(s.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function ee(){try{s.compressedTexImage2D(...arguments)}catch(U){Vt("WebGLState:",U)}}function xe(){try{s.compressedTexImage3D(...arguments)}catch(U){Vt("WebGLState:",U)}}function ft(){try{s.texSubImage2D(...arguments)}catch(U){Vt("WebGLState:",U)}}function Ue(){try{s.texSubImage3D(...arguments)}catch(U){Vt("WebGLState:",U)}}function zt(){try{s.compressedTexSubImage2D(...arguments)}catch(U){Vt("WebGLState:",U)}}function Yt(){try{s.compressedTexSubImage3D(...arguments)}catch(U){Vt("WebGLState:",U)}}function P(){try{s.texStorage2D(...arguments)}catch(U){Vt("WebGLState:",U)}}function T(){try{s.texStorage3D(...arguments)}catch(U){Vt("WebGLState:",U)}}function G(){try{s.texImage2D(...arguments)}catch(U){Vt("WebGLState:",U)}}function it(){try{s.texImage3D(...arguments)}catch(U){Vt("WebGLState:",U)}}function tt(U){return u[U]!==void 0?u[U]:s.getParameter(U)}function pt(U,$){u[U]!==$&&(s.pixelStorei(U,$),u[U]=$)}function xt(U){Z.equals(U)===!1&&(s.scissor(U.x,U.y,U.z,U.w),Z.copy(U))}function J(U){dt.equals(U)===!1&&(s.viewport(U.x,U.y,U.z,U.w),dt.copy(U))}function K(U,$){let st=l.get($);st===void 0&&(st=new WeakMap,l.set($,st));let ht=st.get(U);ht===void 0&&(ht=s.getUniformBlockIndex($,U.name),s.uniformBlockBinding($,ht,ht),st.set(U,ht))}function gt(U,$,st){let St=l.get($).get(U);c[St]!==st&&(s.bindBufferBase(s.UNIFORM_BUFFER,St,st),c[St]=st)}function Rt(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),h={},u={},X=null,j={},d={},c={},f=new WeakMap,p=[],x=null,m=!1,g=null,v=null,w=null,S=null,M=null,y=null,_=null,b=new Gt(0,0,0),C=0,A=!1,I=null,N=null,R=null,D=null,F=null,Z.set(0,0,s.canvas.width,s.canvas.height),dt.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ut,disable:et,bindFramebuffer:At,getBoundFramebuffer:lt,drawBuffers:_t,useProgram:qt,setBlending:ot,setMaterial:mt,setFlipSided:Mt,setCullFace:$t,setLineWidth:Ut,setPolygonOffset:te,setScissorTest:ie,activeTexture:he,bindTexture:k,unbindTexture:ke,compressedTexImage2D:ee,compressedTexImage3D:xe,texImage2D:G,texImage3D:it,pixelStorei:pt,getParameter:tt,updateUBOMapping:K,uniformBlockBinding:gt,texStorage2D:P,texStorage3D:T,texSubImage2D:ft,texSubImage3D:Ue,compressedTexSubImage2D:zt,compressedTexSubImage3D:Yt,scissor:xt,viewport:J,reset:Rt}}function yM(s,t,e,n,i,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new ct,h=new WeakMap,u=new Set,d,f=new WeakMap,p=new Set,x=new FinalizationRegistry(P=>p.delete(P)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(P,T){return m?new OffscreenCanvas(P,T):uo("canvas")}function v(P,T,G){let it=1,tt=Yt(P);if((tt.width>G||tt.height>G)&&(it=G/Math.max(tt.width,tt.height)),it<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let pt=Math.floor(it*tt.width),xt=Math.floor(it*tt.height);d===void 0&&(d=g(pt,xt));let J=T?g(pt,xt):d;return J.width=pt,J.height=xt,J.getContext("2d").drawImage(P,0,0,pt,xt),kt("WebGLRenderer: Texture has been resized from ("+tt.width+"x"+tt.height+") to ("+pt+"x"+xt+")."),J}else return"data"in P&&kt("WebGLRenderer: Image in DataTexture is too big ("+tt.width+"x"+tt.height+")."),P;return P}function w(P){return P.type===yn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:P.generateMipmaps}function S(P){s.generateMipmap(P)}function M(P){return P.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?s.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function y(P,T,G,it,tt,pt=!1){if(P!==null){if(s[P]!==void 0)return s[P];kt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let xt;it&&(xt=t.get("EXT_texture_norm16"),xt||kt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let J=T;if(T===s.RED&&(G===s.FLOAT&&(J=s.R32F),G===s.HALF_FLOAT&&(J=s.R16F),G===s.UNSIGNED_BYTE&&(J=s.R8),G===s.UNSIGNED_SHORT&&xt&&(J=xt.R16_EXT),G===s.SHORT&&xt&&(J=xt.R16_SNORM_EXT)),T===s.RED_INTEGER&&(G===s.UNSIGNED_BYTE&&(J=s.R8UI),G===s.UNSIGNED_SHORT&&(J=s.R16UI),G===s.UNSIGNED_INT&&(J=s.R32UI),G===s.BYTE&&(J=s.R8I),G===s.SHORT&&(J=s.R16I),G===s.INT&&(J=s.R32I)),T===s.RG&&(G===s.FLOAT&&(J=s.RG32F),G===s.HALF_FLOAT&&(J=s.RG16F),G===s.UNSIGNED_BYTE&&(J=s.RG8),G===s.UNSIGNED_SHORT&&xt&&(J=xt.RG16_EXT),G===s.SHORT&&xt&&(J=xt.RG16_SNORM_EXT)),T===s.RG_INTEGER&&(G===s.UNSIGNED_BYTE&&(J=s.RG8UI),G===s.UNSIGNED_SHORT&&(J=s.RG16UI),G===s.UNSIGNED_INT&&(J=s.RG32UI),G===s.BYTE&&(J=s.RG8I),G===s.SHORT&&(J=s.RG16I),G===s.INT&&(J=s.RG32I)),T===s.RGB_INTEGER&&(G===s.UNSIGNED_BYTE&&(J=s.RGB8UI),G===s.UNSIGNED_SHORT&&(J=s.RGB16UI),G===s.UNSIGNED_INT&&(J=s.RGB32UI),G===s.BYTE&&(J=s.RGB8I),G===s.SHORT&&(J=s.RGB16I),G===s.INT&&(J=s.RGB32I)),T===s.RGBA_INTEGER&&(G===s.UNSIGNED_BYTE&&(J=s.RGBA8UI),G===s.UNSIGNED_SHORT&&(J=s.RGBA16UI),G===s.UNSIGNED_INT&&(J=s.RGBA32UI),G===s.BYTE&&(J=s.RGBA8I),G===s.SHORT&&(J=s.RGBA16I),G===s.INT&&(J=s.RGBA32I)),T===s.RGB&&(G===s.UNSIGNED_SHORT&&xt&&(J=xt.RGB16_EXT),G===s.SHORT&&xt&&(J=xt.RGB16_SNORM_EXT),G===s.UNSIGNED_INT_5_9_9_9_REV&&(J=s.RGB9_E5),G===s.UNSIGNED_INT_10F_11F_11F_REV&&(J=s.R11F_G11F_B10F)),T===s.RGBA){let K=pt?ho:re.getTransfer(tt);G===s.FLOAT&&(J=s.RGBA32F),G===s.HALF_FLOAT&&(J=s.RGBA16F),G===s.UNSIGNED_BYTE&&(J=K===pe?s.SRGB8_ALPHA8:s.RGBA8),G===s.UNSIGNED_SHORT&&xt&&(J=xt.RGBA16_EXT),G===s.SHORT&&xt&&(J=xt.RGBA16_SNORM_EXT),G===s.UNSIGNED_SHORT_4_4_4_4&&(J=s.RGBA4),G===s.UNSIGNED_SHORT_5_5_5_1&&(J=s.RGB5_A1)}return(J===s.R16F||J===s.R32F||J===s.RG16F||J===s.RG32F||J===s.RGBA16F||J===s.RGBA32F)&&t.get("EXT_color_buffer_float"),J}function _(P,T){let G;return P?T===null||T===ti||T===Ls?G=s.DEPTH24_STENCIL8:T===yn?G=s.DEPTH32F_STENCIL8:T===Ar&&(G=s.DEPTH24_STENCIL8,kt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===ti||T===Ls?G=s.DEPTH_COMPONENT24:T===yn?G=s.DEPTH_COMPONENT32F:T===Ar&&(G=s.DEPTH_COMPONENT16),G}function b(P,T){return w(P)===!0||P.isFramebufferTexture&&P.minFilter!==Le&&P.minFilter!==dn?Math.log2(Math.max(T.width,T.height))+1:P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?T.mipmaps.length:1}function C(P){let T=new WeakRef(P);n.get(P).__ref=T,p.add(T),x.register(P,T,T)}function A(P){let T=n.get(P).__ref;T!==void 0&&(p.delete(T),x.unregister(T))}function I(P){R(P.target)}function N(P){D(P.target)}function R(P){P.removeEventListener("dispose",I),A(P),V(P),P.isVideoTexture&&h.delete(P),P.isHTMLTexture&&u.delete(P)}function D(P){P.removeEventListener("dispose",N),A(P),q(P)}function F(){for(let P of p){let T=P.deref();T!==void 0&&(T.isRenderTarget===!0?D(T):R(T))}p.clear(),u.clear()}function V(P){let T=n.get(P);if(T.__webglInit===void 0)return;let G=P.source,it=f.get(G);if(it){let tt=it[T.__cacheKey];tt.usedTimes--,tt.usedTimes===0&&z(P),Object.keys(it).length===0&&f.delete(G)}n.remove(P)}function z(P){let T=n.get(P);s.deleteTexture(T.__webglTexture);let G=P.source,it=f.get(G);delete it[T.__cacheKey],o.memory.textures--}function q(P){let T=n.get(P);T.__depthDisposeCallback&&T.__depthDisposeCallback();let G=P.depthTexture;if(G&&G.renderTarget===P&&R(G),P.isWebGLCubeRenderTarget)for(let tt=0;tt<6;tt++){if(Array.isArray(T.__webglFramebuffer[tt]))for(let pt=0;pt<T.__webglFramebuffer[tt].length;pt++)s.deleteFramebuffer(T.__webglFramebuffer[tt][pt]);else s.deleteFramebuffer(T.__webglFramebuffer[tt]);T.__webglDepthbuffer&&s.deleteRenderbuffer(T.__webglDepthbuffer[tt])}else{if(Array.isArray(T.__webglFramebuffer))for(let tt=0;tt<T.__webglFramebuffer.length;tt++)s.deleteFramebuffer(T.__webglFramebuffer[tt]);else s.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&s.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&s.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let tt=0;tt<T.__webglColorRenderbuffer.length;tt++)T.__webglColorRenderbuffer[tt]&&s.deleteRenderbuffer(T.__webglColorRenderbuffer[tt]);T.__webglDepthRenderbuffer&&s.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let it=P.textures;for(let tt=0,pt=it.length;tt<pt;tt++){let xt=n.get(it[tt]);xt.__webglTexture&&(s.deleteTexture(xt.__webglTexture),o.memory.textures--),n.remove(it[tt])}n.remove(P)}let O=0;function X(){O=0}function j(){return O}function at(P){O=P}function Bt(){let P=O;return P>=i.maxTextures&&kt("WebGLTextures: Trying to use "+(P+1)+" texture units while this GPU supports only "+i.maxTextures),O+=1,P}function Z(P){let T=[];return T.push(P.wrapS),T.push(P.wrapT),T.push(P.wrapR||0),T.push(P.magFilter),T.push(P.minFilter),T.push(P.anisotropy),T.push(P.internalFormat),T.push(P.format),T.push(P.type),T.push(P.generateMipmaps),T.push(P.mipmapsAutoUpdate),T.push(P.premultiplyAlpha),T.push(P.flipY),T.push(P.unpackAlignment),T.push(P.colorSpace),T.join()}function dt(P,T){let G=n.get(P);if(P.isVideoTexture&&Ue(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&G.__version!==P.version){let it=P.image;if(it===null)kt("WebGLRenderer: Texture marked for update but no image data found.");else if(it.complete===!1)kt("WebGLRenderer: Texture marked for update but image is incomplete");else{ot(G,P,T);return}}else P.isExternalTexture&&(G.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(s.TEXTURE_2D,G.__webglTexture,s.TEXTURE0+T)}function bt(P,T){let G=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&G.__version!==P.version){ot(G,P,T);return}else P.isExternalTexture&&(G.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(s.TEXTURE_2D_ARRAY,G.__webglTexture,s.TEXTURE0+T)}function Lt(P,T){let G=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&G.__version!==P.version){ot(G,P,T);return}e.bindTexture(s.TEXTURE_3D,G.__webglTexture,s.TEXTURE0+T)}function ut(P,T){let G=n.get(P);if(P.version>0&&G.__version!==P.version){mt(G,P,T);return}e.bindTexture(s.TEXTURE_CUBE_MAP,G.__webglTexture,s.TEXTURE0+T)}let et={[hr]:s.REPEAT,[ci]:s.CLAMP_TO_EDGE,[cl]:s.MIRRORED_REPEAT},At={[Le]:s.NEAREST,[Bl]:s.NEAREST_MIPMAP_NEAREST,[vu]:s.NEAREST_MIPMAP_LINEAR,[dn]:s.LINEAR,[Ip]:s.LINEAR_MIPMAP_NEAREST,[Is]:s.LINEAR_MIPMAP_LINEAR},lt={[Up]:s.NEVER,[Cu]:s.ALWAYS,[Fp]:s.LESS,[Au]:s.LEQUAL,[Op]:s.EQUAL,[Eu]:s.GEQUAL,[Bp]:s.GREATER,[kp]:s.NOTEQUAL};function _t(P,T){let G=T.magFilter,it=T.minFilter;if(T.type===yn&&T.format!==di&&T.format!==yi&&t.has("OES_texture_float_linear")===!1&&((G!==Le||it!==Le&&it!==Bl)&&hi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),G=Le,it=it!==Le&&it!==dn&&T.mipmaps.length>0?Bl:Le),s.texParameteri(P,s.TEXTURE_WRAP_S,et[T.wrapS]),s.texParameteri(P,s.TEXTURE_WRAP_T,et[T.wrapT]),(P===s.TEXTURE_3D||P===s.TEXTURE_2D_ARRAY)&&s.texParameteri(P,s.TEXTURE_WRAP_R,et[T.wrapR]),s.texParameteri(P,s.TEXTURE_MAG_FILTER,At[G]),s.texParameteri(P,s.TEXTURE_MIN_FILTER,At[it]),T.compareFunction&&(s.texParameteri(P,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(P,s.TEXTURE_COMPARE_FUNC,lt[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===Le||T.minFilter!==vu&&T.minFilter!==Is||T.type===yn&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){let tt=t.get("EXT_texture_filter_anisotropic");s.texParameterf(P,tt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,i.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function qt(P,T){let G=!1;P.__webglInit===void 0&&(P.__webglInit=!0,T.addEventListener("dispose",I),C(T));let it=T.source,tt=f.get(it);tt===void 0&&(tt={},f.set(it,tt));let pt=Z(T);if(pt!==P.__cacheKey){tt[pt]===void 0&&(tt[pt]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,G=!0),tt[pt].usedTimes++;let xt=tt[P.__cacheKey];xt!==void 0&&(tt[P.__cacheKey].usedTimes--,xt.usedTimes===0&&z(T)),P.__cacheKey=pt,P.__webglTexture=tt[pt].texture}return G}function Q(P,T,G){return Math.floor(Math.floor(P/G)/T)}function nt(P,T,G,it){let pt=P.updateRanges;if(pt.length===0)e.texSubImage2D(s.TEXTURE_2D,0,0,0,T.width,T.height,G,it,T.data);else{pt.sort((Rt,U)=>Rt.start-U.start);let xt=0;for(let Rt=1;Rt<pt.length;Rt++){let U=pt[xt],$=pt[Rt],st=U.start+U.count,ht=Q($.start,T.width,4),St=Q(U.start,T.width,4);$.start<=st+1&&ht===St&&Q($.start+$.count-1,T.width,4)===ht?U.count=Math.max(U.count,$.start+$.count-U.start):(++xt,pt[xt]=$)}pt.length=xt+1;let J=e.getParameter(s.UNPACK_ROW_LENGTH),K=e.getParameter(s.UNPACK_SKIP_PIXELS),gt=e.getParameter(s.UNPACK_SKIP_ROWS);e.pixelStorei(s.UNPACK_ROW_LENGTH,T.width);for(let Rt=0,U=pt.length;Rt<U;Rt++){let $=pt[Rt],st=Math.floor($.start/4),ht=Math.ceil($.count/4),St=st%T.width,wt=Math.floor(st/T.width),Ht=ht,rt=1;e.pixelStorei(s.UNPACK_SKIP_PIXELS,St),e.pixelStorei(s.UNPACK_SKIP_ROWS,wt),e.texSubImage2D(s.TEXTURE_2D,0,St,wt,Ht,rt,G,it,T.data)}P.clearUpdateRanges(),e.pixelStorei(s.UNPACK_ROW_LENGTH,J),e.pixelStorei(s.UNPACK_SKIP_PIXELS,K),e.pixelStorei(s.UNPACK_SKIP_ROWS,gt)}}function ot(P,T,G){let it=s.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(it=s.TEXTURE_2D_ARRAY),T.isData3DTexture&&(it=s.TEXTURE_3D);let tt=qt(P,T),pt=T.source;e.bindTexture(it,P.__webglTexture,s.TEXTURE0+G);let xt=n.get(pt);if(pt.version!==xt.__version||tt===!0){if(e.activeTexture(s.TEXTURE0+G),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){let rt=re.getPrimaries(re.workingColorSpace),Jt=T.colorSpace===ki?null:re.getPrimaries(T.colorSpace),Nt=T.colorSpace===ki||rt===Jt?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Nt)}e.pixelStorei(s.UNPACK_ALIGNMENT,T.unpackAlignment);let K=v(T.image,!1,i.maxTextureSize);K=zt(T,K);let gt=r.convert(T.format,T.colorSpace),Rt=r.convert(T.type),U=y(T.internalFormat,gt,Rt,T.normalized,T.colorSpace,T.isVideoTexture);_t(it,T);let $,st=T.mipmaps,ht=T.isVideoTexture!==!0,St=xt.__version===void 0||tt===!0,wt=pt.dataReady,Ht=b(T,K);if(T.isDepthTexture)U=_(T.format===yi,T.type),St&&(ht?e.texStorage2D(s.TEXTURE_2D,1,U,K.width,K.height):e.texImage2D(s.TEXTURE_2D,0,U,K.width,K.height,0,gt,Rt,null));else if(T.isDataTexture)if(st.length>0){ht&&St&&e.texStorage2D(s.TEXTURE_2D,Ht,U,st[0].width,st[0].height);for(let rt=0,Jt=st.length;rt<Jt;rt++)$=st[rt],ht?wt&&e.texSubImage2D(s.TEXTURE_2D,rt,0,0,$.width,$.height,gt,Rt,$.data):e.texImage2D(s.TEXTURE_2D,rt,U,$.width,$.height,0,gt,Rt,$.data);T.generateMipmaps=!1}else ht?(St&&e.texStorage2D(s.TEXTURE_2D,Ht,U,K.width,K.height),wt&&nt(T,K,gt,Rt)):e.texImage2D(s.TEXTURE_2D,0,U,K.width,K.height,0,gt,Rt,K.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){ht&&St&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Ht,U,st[0].width,st[0].height,K.depth);for(let rt=0,Jt=st.length;rt<Jt;rt++)if($=st[rt],T.format!==On)if(gt!==null)if(ht){if(wt)if(T.layerUpdates.size>0){let Nt=Ou($.width,$.height,T.format,T.type);for(let Tt of T.layerUpdates){let Kt=$.data.subarray(Tt*Nt/$.data.BYTES_PER_ELEMENT,(Tt+1)*Nt/$.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,rt,0,0,Tt,$.width,$.height,1,gt,Kt)}}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,rt,0,0,0,$.width,$.height,K.depth,gt,$.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,rt,U,$.width,$.height,K.depth,0,$.data,0,0);else kt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ht?wt&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,rt,0,0,0,$.width,$.height,K.depth,gt,Rt,$.data):e.texImage3D(s.TEXTURE_2D_ARRAY,rt,U,$.width,$.height,K.depth,0,gt,Rt,$.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{ht&&St&&e.texStorage2D(s.TEXTURE_2D,Ht,U,st[0].width,st[0].height);for(let rt=0,Jt=st.length;rt<Jt;rt++)$=st[rt],T.format!==On?gt!==null?ht?wt&&e.compressedTexSubImage2D(s.TEXTURE_2D,rt,0,0,$.width,$.height,gt,$.data):e.compressedTexImage2D(s.TEXTURE_2D,rt,U,$.width,$.height,0,$.data):kt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ht?wt&&e.texSubImage2D(s.TEXTURE_2D,rt,0,0,$.width,$.height,gt,Rt,$.data):e.texImage2D(s.TEXTURE_2D,rt,U,$.width,$.height,0,gt,Rt,$.data)}else if(T.isDataArrayTexture)if(ht){if(St&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Ht,U,K.width,K.height,K.depth),wt)if(T.layerUpdates.size>0){let rt=Ou(K.width,K.height,T.format,T.type);for(let Jt of T.layerUpdates){let Nt=K.data.subarray(Jt*rt/K.data.BYTES_PER_ELEMENT,(Jt+1)*rt/K.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,Jt,K.width,K.height,1,gt,Rt,Nt)}T.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,K.width,K.height,K.depth,gt,Rt,K.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,U,K.width,K.height,K.depth,0,gt,Rt,K.data);else if(T.isData3DTexture)ht?(St&&e.texStorage3D(s.TEXTURE_3D,Ht,U,K.width,K.height,K.depth),wt&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,K.width,K.height,K.depth,gt,Rt,K.data)):e.texImage3D(s.TEXTURE_3D,0,U,K.width,K.height,K.depth,0,gt,Rt,K.data);else if(T.isFramebufferTexture){if(St)if(ht)e.texStorage2D(s.TEXTURE_2D,Ht,U,K.width,K.height);else{let rt=K.width,Jt=K.height;for(let Nt=0;Nt<Ht;Nt++)e.texImage2D(s.TEXTURE_2D,Nt,U,rt,Jt,0,gt,Rt,null),rt>>=1,Jt>>=1}}else if(T.isHTMLTexture){if(typeof s.texElementSubImage2D=="function"){let rt=s.canvas;if(rt.getAttribute("content")!=="drawable"&&rt.setAttribute("content","drawable"),K.hasAttribute("drawable")||K.setAttribute("drawable",""),K.parentNode!==rt){rt.appendChild(K),u.add(T),rt.onpaint=Kt=>{let ze=Kt.changedElements;for(let Vn of u)ze.includes(Vn.image)&&(Vn.needsUpdate=!0)},rt.requestPaint();return}let Jt;try{Jt=rt.getElementImageDefaultSize(K)}catch(Kt){if(Kt.name!=="InvalidStateError")throw Kt;rt.requestPaint();return}let Nt=Math.ceil(Jt.width),Tt=Math.ceil(Jt.height);if(Nt===0||Tt===0)return;(St||P.__width!==Nt||P.__height!==Tt)&&(e.texImage2D(s.TEXTURE_2D,0,s.RGBA8,Nt,Tt,0,s.RGBA,s.UNSIGNED_BYTE,null),P.__width=Nt,P.__height=Tt),s.texElementSubImage2D(s.TEXTURE_2D,0,0,0,K,{width:Nt,height:Tt}),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(st.length>0){if(ht&&St){let rt=Yt(st[0]);e.texStorage2D(s.TEXTURE_2D,Ht,U,rt.width,rt.height)}for(let rt=0,Jt=st.length;rt<Jt;rt++)$=st[rt],ht?wt&&e.texSubImage2D(s.TEXTURE_2D,rt,0,0,gt,Rt,$):e.texImage2D(s.TEXTURE_2D,rt,U,gt,Rt,$);T.generateMipmaps=!1}else if(ht){if(St){let rt=Yt(K);e.texStorage2D(s.TEXTURE_2D,Ht,U,rt.width,rt.height)}wt&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,gt,Rt,K)}else e.texImage2D(s.TEXTURE_2D,0,U,gt,Rt,K);w(T)&&T.mipmapsAutoUpdate===!0&&S(it),xt.__version=pt.version,T.onUpdate&&T.onUpdate(T)}P.__version=T.version}function mt(P,T,G){if(T.image.length!==6)return;let it=qt(P,T),tt=T.source;e.bindTexture(s.TEXTURE_CUBE_MAP,P.__webglTexture,s.TEXTURE0+G);let pt=n.get(tt);if(tt.version!==pt.__version||it===!0){e.activeTexture(s.TEXTURE0+G);let xt=re.getPrimaries(re.workingColorSpace),J=T.colorSpace===ki?null:re.getPrimaries(T.colorSpace),K=T.colorSpace===ki||xt===J?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(s.UNPACK_ALIGNMENT,T.unpackAlignment),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,K);let gt=T.isCompressedTexture||T.image[0].isCompressedTexture,Rt=T.image[0]&&T.image[0].isDataTexture,U=[];for(let Tt=0;Tt<6;Tt++)!gt&&!Rt?U[Tt]=v(T.image[Tt],!0,i.maxCubemapSize):U[Tt]=Rt?T.image[Tt].image:T.image[Tt],U[Tt]=zt(T,U[Tt]);let $=U[0],st=r.convert(T.format,T.colorSpace),ht=r.convert(T.type),St=y(T.internalFormat,st,ht,T.normalized,T.colorSpace),wt=T.isVideoTexture!==!0,Ht=pt.__version===void 0||it===!0,rt=tt.dataReady,Jt=b(T,$);_t(s.TEXTURE_CUBE_MAP,T);let Nt;if(T.isDepthTexture){if(St=_(T.format===yi,T.type),Ht)if(wt)e.texStorage2D(s.TEXTURE_CUBE_MAP,1,St,$.width,$.height);else for(let Tt=0;Tt<6;Tt++)e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,St,$.width,$.height,0,st,ht,null)}else if(gt){wt&&Ht&&e.texStorage2D(s.TEXTURE_CUBE_MAP,Jt,St,$.width,$.height);for(let Tt=0;Tt<6;Tt++){Nt=U[Tt].mipmaps;for(let Kt=0;Kt<Nt.length;Kt++){let ze=Nt[Kt];T.format!==On?st!==null?wt?rt&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,Kt,0,0,ze.width,ze.height,st,ze.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,Kt,St,ze.width,ze.height,0,ze.data):kt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):wt?rt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,Kt,0,0,ze.width,ze.height,st,ht,ze.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,Kt,St,ze.width,ze.height,0,st,ht,ze.data)}}}else{if(Nt=T.mipmaps,wt&&Ht){Nt.length>0&&Jt++;let Tt=Yt(U[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,Jt,St,Tt.width,Tt.height)}for(let Tt=0;Tt<6;Tt++)if(Rt){wt?rt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,0,0,U[Tt].width,U[Tt].height,st,ht,U[Tt].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,St,U[Tt].width,U[Tt].height,0,st,ht,U[Tt].data);for(let Kt=0;Kt<Nt.length;Kt++){let Vn=Nt[Kt].image[Tt].image;wt?rt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,Kt+1,0,0,Vn.width,Vn.height,st,ht,Vn.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,Kt+1,St,Vn.width,Vn.height,0,st,ht,Vn.data)}}else{wt?rt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,0,0,st,ht,U[Tt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,St,st,ht,U[Tt]);for(let Kt=0;Kt<Nt.length;Kt++){let ze=Nt[Kt];wt?rt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,Kt+1,0,0,st,ht,ze.image[Tt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,Kt+1,St,st,ht,ze.image[Tt])}}}w(T)&&T.mipmapsAutoUpdate===!0&&S(s.TEXTURE_CUBE_MAP),pt.__version=tt.version,T.onUpdate&&T.onUpdate(T)}P.__version=T.version}function Mt(P,T,G,it,tt,pt){let xt=r.convert(G.format,G.colorSpace),J=r.convert(G.type),K=y(G.internalFormat,xt,J,G.normalized,G.colorSpace),gt=n.get(T),Rt=n.get(G);if(Rt.__renderTarget=T,!gt.__hasExternalTextures){let U=Math.max(1,T.width>>pt),$=Math.max(1,T.height>>pt);tt===s.TEXTURE_3D||tt===s.TEXTURE_2D_ARRAY?e.texImage3D(tt,pt,K,U,$,T.depth,0,xt,J,null):e.texImage2D(tt,pt,K,U,$,0,xt,J,null)}e.bindFramebuffer(s.FRAMEBUFFER,P),ft(T)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,it,tt,Rt.__webglTexture,0,xe(T)):(tt===s.TEXTURE_2D||tt>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&tt<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,it,tt,Rt.__webglTexture,pt),e.bindFramebuffer(s.FRAMEBUFFER,null)}function $t(P,T,G){if(s.bindRenderbuffer(s.RENDERBUFFER,P),T.depthBuffer){let it=T.depthTexture,tt=it&&it.isDepthTexture?it.type:null,pt=_(T.stencilBuffer,tt),xt=T.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;ft(T)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,xe(T),pt,T.width,T.height):G?s.renderbufferStorageMultisample(s.RENDERBUFFER,xe(T),pt,T.width,T.height):s.renderbufferStorage(s.RENDERBUFFER,pt,T.width,T.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,xt,s.RENDERBUFFER,P)}else{let it=T.textures;for(let tt=0;tt<it.length;tt++){let pt=it[tt],xt=r.convert(pt.format,pt.colorSpace),J=r.convert(pt.type),K=y(pt.internalFormat,xt,J,pt.normalized,pt.colorSpace);ft(T)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,xe(T),K,T.width,T.height):G?s.renderbufferStorageMultisample(s.RENDERBUFFER,xe(T),K,T.width,T.height):s.renderbufferStorage(s.RENDERBUFFER,K,T.width,T.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Ut(P,T,G){let it=T.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(s.FRAMEBUFFER,P),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let tt=n.get(T.depthTexture);tt.__renderTarget=T;let pt=it?T.depthTexture.image[0]:T.depthTexture.image;(!tt.__webglTexture||pt.width!==T.width||pt.height!==T.height)&&(pt.width=T.width,pt.height=T.height,T.depthTexture.needsUpdate=!0),it?ut(T.depthTexture,0):dt(T.depthTexture,0);let xt=tt.__webglTexture,J=xe(T),K=it?s.TEXTURE_CUBE_MAP_POSITIVE_X+G:s.TEXTURE_2D,gt=T.depthTexture.format===yi?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(T.depthTexture.format===di)ft(T)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,gt,K,xt,0,J):s.framebufferTexture2D(s.FRAMEBUFFER,gt,K,xt,0);else if(T.depthTexture.format===yi)ft(T)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,gt,K,xt,0,J):s.framebufferTexture2D(s.FRAMEBUFFER,gt,K,xt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function te(P){let T=n.get(P),G=P.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==P.depthTexture){let it=P.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),it){let tt=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,it.removeEventListener("dispose",tt)};it.addEventListener("dispose",tt),T.__depthDisposeCallback=tt}T.__boundDepthTexture=it}if(P.depthTexture&&!T.__autoAllocateDepthBuffer)if(G)for(let it=0;it<6;it++)Ut(T.__webglFramebuffer[it],P,it);else P.texture.mipmaps.length>0?Ut(T.__webglFramebuffer[0],P,0):Ut(T.__webglFramebuffer,P,0);else if(G){T.__webglDepthbuffer=[];for(let it=0;it<6;it++)if(e.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer[it]),T.__webglDepthbuffer[it]===void 0)T.__webglDepthbuffer[it]=s.createRenderbuffer(),$t(T.__webglDepthbuffer[it],P,!1);else{let tt=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,pt=T.__webglDepthbuffer[it];s.bindRenderbuffer(s.RENDERBUFFER,pt),s.framebufferRenderbuffer(s.FRAMEBUFFER,tt,s.RENDERBUFFER,pt)}}else if(P.texture.mipmaps.length>0?e.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer[0]):e.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=s.createRenderbuffer(),$t(T.__webglDepthbuffer,P,!1);else{let tt=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,pt=T.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,pt),s.framebufferRenderbuffer(s.FRAMEBUFFER,tt,s.RENDERBUFFER,pt)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function ie(P,T,G){let it=n.get(P);T!==void 0&&Mt(it.__webglFramebuffer,P,P.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),G!==void 0&&te(P)}function he(P){let T=P.texture,G=n.get(P),it=n.get(T);P.addEventListener("dispose",N),C(P);let tt=P.textures,pt=P.isWebGLCubeRenderTarget===!0,xt=tt.length>1;if(xt||(it.__webglTexture===void 0&&(it.__webglTexture=s.createTexture()),it.__version=T.version,o.memory.textures++),pt){G.__webglFramebuffer=[];for(let J=0;J<6;J++)if(T.mipmaps.length>0){G.__webglFramebuffer[J]=[];for(let K=0;K<T.mipmaps.length;K++)G.__webglFramebuffer[J][K]=s.createFramebuffer()}else G.__webglFramebuffer[J]=s.createFramebuffer()}else{if(T.mipmaps.length>0){G.__webglFramebuffer=[];for(let J=0;J<T.mipmaps.length;J++)G.__webglFramebuffer[J]=s.createFramebuffer()}else G.__webglFramebuffer=s.createFramebuffer();if(xt)for(let J=0,K=tt.length;J<K;J++){let gt=n.get(tt[J]);gt.__webglTexture===void 0&&(gt.__webglTexture=s.createTexture(),o.memory.textures++)}if(P.samples>0&&ft(P)===!1){G.__webglMultisampledFramebuffer=s.createFramebuffer(),G.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let J=0;J<tt.length;J++){let K=tt[J];G.__webglColorRenderbuffer[J]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,G.__webglColorRenderbuffer[J]);let gt=r.convert(K.format,K.colorSpace),Rt=r.convert(K.type),U=y(K.internalFormat,gt,Rt,K.normalized,K.colorSpace,P.isXRRenderTarget===!0),$=xe(P);s.renderbufferStorageMultisample(s.RENDERBUFFER,$,U,P.width,P.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+J,s.RENDERBUFFER,G.__webglColorRenderbuffer[J])}s.bindRenderbuffer(s.RENDERBUFFER,null),P.depthBuffer&&(G.__webglDepthRenderbuffer=s.createRenderbuffer(),$t(G.__webglDepthRenderbuffer,P,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(pt){e.bindTexture(s.TEXTURE_CUBE_MAP,it.__webglTexture),_t(s.TEXTURE_CUBE_MAP,T);for(let J=0;J<6;J++)if(T.mipmaps.length>0)for(let K=0;K<T.mipmaps.length;K++)Mt(G.__webglFramebuffer[J][K],P,T,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+J,K);else Mt(G.__webglFramebuffer[J],P,T,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+J,0);w(T)?S(s.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}else if(xt){for(let J=0,K=tt.length;J<K;J++){let gt=tt[J],Rt=n.get(gt),U=s.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(U=P.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(U,Rt.__webglTexture),_t(U,gt),Mt(G.__webglFramebuffer,P,gt,s.COLOR_ATTACHMENT0+J,U,0),w(gt)&&S(U)}e.unbindTexture()}else{let J=s.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(J=P.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(J,it.__webglTexture),_t(J,T),T.mipmaps.length>0)for(let K=0;K<T.mipmaps.length;K++)Mt(G.__webglFramebuffer[K],P,T,s.COLOR_ATTACHMENT0,J,K);else Mt(G.__webglFramebuffer,P,T,s.COLOR_ATTACHMENT0,J,0);w(T)?S(J):T.mipmaps.length>0&&s.texParameteri(J,s.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}P.depthBuffer&&te(P)}function k(P){let T=P.textures;for(let G=0,it=T.length;G<it;G++){let tt=T[G];if(w(tt)&&tt.mipmapsAutoUpdate===!0){let pt=M(P),xt=n.get(tt).__webglTexture;e.bindTexture(pt,xt),S(pt),e.unbindTexture()}}}let ke=[];function ee(P){if(P.samples>0){if(ft(P)===!1){let T=P.textures,G=P.width,it=P.height,tt=s.COLOR_BUFFER_BIT,pt=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,xt=n.get(P),J=T.length>1;if(J)for(let gt=0;gt<T.length;gt++)e.bindFramebuffer(s.FRAMEBUFFER,xt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+gt,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,xt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+gt,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,xt.__webglMultisampledFramebuffer),P.texture.mipmaps.length>0?e.bindFramebuffer(s.DRAW_FRAMEBUFFER,xt.__webglFramebuffer[0]):e.bindFramebuffer(s.DRAW_FRAMEBUFFER,xt.__webglFramebuffer);for(let gt=0;gt<T.length;gt++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(tt|=s.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(tt|=s.STENCIL_BUFFER_BIT)),J){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,xt.__webglColorRenderbuffer[gt]);let Rt=n.get(T[gt]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,Rt,0)}s.blitFramebuffer(0,0,G,it,0,0,G,it,tt,s.NEAREST),c===!0&&(ke.length=0,ke.push(s.COLOR_ATTACHMENT0+gt),P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&ke.push(pt),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,ke))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),J)for(let gt=0;gt<T.length;gt++){e.bindFramebuffer(s.FRAMEBUFFER,xt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+gt,s.RENDERBUFFER,xt.__webglColorRenderbuffer[gt]);let Rt=n.get(T[gt]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,xt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+gt,s.TEXTURE_2D,Rt,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,xt.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&c){let T=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[T])}}}function xe(P){return Math.min(i.maxSamples,P.samples)}function ft(P){let T=n.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function Ue(P){let T=o.render.frame;h.get(P)!==T&&(h.set(P,T),P.update())}function zt(P,T){let G=P.colorSpace,it=P.format,tt=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||G!==co&&G!==ki&&(re.getTransfer(G)===pe?(it!==On||tt!==vn)&&kt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Vt("WebGLTextures: Unsupported texture color space:",G)),T}function Yt(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(l.width=P.naturalWidth||P.width,l.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(l.width=P.displayWidth,l.height=P.displayHeight):(l.width=P.width,l.height=P.height),l}this.allocateTextureUnit=Bt,this.resetTextureUnits=X,this.getTextureUnits=j,this.setTextureUnits=at,this.setTexture2D=dt,this.setTexture2DArray=bt,this.setTexture3D=Lt,this.setTextureCube=ut,this.rebindTextures=ie,this.setupRenderTarget=he,this.updateRenderTargetMipmap=k,this.updateMultisampleRenderTarget=ee,this.setupDepthRenderbuffer=te,this.setupFrameBufferTexture=Mt,this.useMultisampledRTT=ft,this.dispose=F}function MM(s,t){function e(n,i=ki){let r,o=re.getTransfer(i);if(n===vn)return s.UNSIGNED_BYTE;if(n===zl)return s.UNSIGNED_SHORT_4_4_4_4;if(n===Vl)return s.UNSIGNED_SHORT_5_5_5_1;if(n===Su)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===bu)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===yu)return s.BYTE;if(n===Mu)return s.SHORT;if(n===Ar)return s.UNSIGNED_SHORT;if(n===kl)return s.INT;if(n===ti)return s.UNSIGNED_INT;if(n===yn)return s.FLOAT;if(n===ei)return s.HALF_FLOAT;if(n===wu)return s.ALPHA;if(n===Tu)return s.RGB;if(n===On)return s.RGBA;if(n===di)return s.DEPTH_COMPONENT;if(n===yi)return s.DEPTH_STENCIL;if(n===Gl)return s.RED;if(n===Hl)return s.RED_INTEGER;if(n===rs)return s.RG;if(n===Wl)return s.RG_INTEGER;if(n===Xl)return s.RGBA_INTEGER;if(n===Ho||n===Wo||n===Xo||n===qo)if(o===pe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ho)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Wo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Xo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===qo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ho)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Wo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Xo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===qo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ql||n===Yl||n===Zl||n===$l)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===ql)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Yl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Zl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===$l)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Jl||n===Kl||n===Ql||n===jl||n===tc||n===Yo||n===ec)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Jl||n===Kl)return o===pe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Ql)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===jl)return r.COMPRESSED_R11_EAC;if(n===tc)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Yo)return r.COMPRESSED_RG11_EAC;if(n===ec)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===nc||n===ic||n===sc||n===rc||n===oc||n===ac||n===lc||n===cc||n===hc||n===uc||n===dc||n===fc||n===pc||n===mc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===nc)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ic)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===sc)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===rc)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===oc)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ac)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===lc)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===cc)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===hc)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===uc)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===dc)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===fc)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===pc)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===mc)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===gc||n===_c||n===xc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===gc)return o===pe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===_c)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===xc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===vc||n===yc||n===Zo||n===Mc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===vc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===yc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Zo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Mc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ls?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:e}}var SM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,bM=`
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

}`,Qu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Mo(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new _i({vertexShader:SM,fragmentShader:bM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ae(new gi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},ju=class extends fi{constructor(t,e){super();let n=this,i=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,d=null,f=null,p=null,x=typeof XRWebGLBinding<"u",m=new Qu,g={},v=e.getContextAttributes(),w=null,S=null,M=[],y=[],_=new ct,b=null,C=null,A=new He;A.viewport=new ue;let I=new He;I.viewport=new ue;let N=[A,I],R=new Nl,D=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let dt=M[Z];return dt===void 0&&(dt=new mr,M[Z]=dt),dt.getTargetRaySpace()},this.getControllerGrip=function(Z){let dt=M[Z];return dt===void 0&&(dt=new mr,M[Z]=dt),dt.getGripSpace()},this.getHand=function(Z){let dt=M[Z];return dt===void 0&&(dt=new mr,M[Z]=dt),dt.getHandSpace()};function V(Z){let dt=y.indexOf(Z.inputSource);if(dt===-1)return;let bt=M[dt];bt!==void 0&&(bt.update(Z.inputSource,Z.frame,l||o),bt.dispatchEvent({type:Z.type,data:Z.inputSource}))}function z(){i.removeEventListener("select",V),i.removeEventListener("selectstart",V),i.removeEventListener("selectend",V),i.removeEventListener("squeeze",V),i.removeEventListener("squeezestart",V),i.removeEventListener("squeezeend",V),i.removeEventListener("end",z),i.removeEventListener("inputsourceschange",q);for(let Z=0;Z<M.length;Z++){let dt=y[Z];dt!==null&&(y[Z]=null,M[Z].disconnect(dt))}D=null,F=null,m.reset();for(let Z in g)delete g[Z];if(t.setRenderTarget(w),f=null,d=null,u=null,i=null,S=null,Bt.stop(),n.isPresenting=!1,t.setPixelRatio(b),t.setSize(_.width,_.height,!1),C!==null){let Z=C.camera;Z.fov=C.fov,Z.zoom=C.zoom,Z.updateProjectionMatrix(),C=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,n.isPresenting===!0&&kt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){a=Z,n.isPresenting===!0&&kt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(Z){l=Z},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(i,e)),u},this.getFrame=function(){return p},this.getSession=function(){return i},this.setSession=async function(Z){if(i=Z,i!==null){if(w=t.getRenderTarget(),i.addEventListener("select",V),i.addEventListener("selectstart",V),i.addEventListener("selectend",V),i.addEventListener("squeeze",V),i.addEventListener("squeezestart",V),i.addEventListener("squeezeend",V),i.addEventListener("end",z),i.addEventListener("inputsourceschange",q),v.xrCompatible!==!0&&await e.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(_),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let bt=null,Lt=null,ut=null;v.depth&&(ut=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,bt=v.stencil?yi:di,Lt=v.stencil?Ls:ti);let et={colorFormat:e.RGBA8,depthFormat:ut,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(et),i.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),S=new En(d.textureWidth,d.textureHeight,{format:On,type:vn,depthTexture:new Fi(d.textureWidth,d.textureHeight,Lt,void 0,void 0,void 0,void 0,void 0,void 0,bt),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let bt={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(i,e,bt),i.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),S=new En(f.framebufferWidth,f.framebufferHeight,{format:On,type:vn,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await i.requestReferenceSpace(a),Bt.setContext(i),Bt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function q(Z){for(let dt=0;dt<Z.removed.length;dt++){let bt=Z.removed[dt],Lt=y.indexOf(bt);Lt>=0&&(y[Lt]=null,M[Lt].disconnect(bt))}for(let dt=0;dt<Z.added.length;dt++){let bt=Z.added[dt],Lt=y.indexOf(bt);if(Lt===-1){for(let et=0;et<M.length;et++)if(et>=y.length){y.push(bt),Lt=et;break}else if(y[et]===null){y[et]=bt,Lt=et;break}if(Lt===-1)break}let ut=M[Lt];ut&&ut.connect(bt)}}function O(Z,dt){dt===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(dt.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(i===null)return;let dt=Z.near,bt=Z.far;m.texture!==null&&(m.depthNear>0&&(dt=m.depthNear),m.depthFar>0&&(bt=m.depthFar)),R.near=I.near=A.near=dt,R.far=I.far=A.far=bt,(D!==R.near||F!==R.far)&&(i.updateRenderState({depthNear:R.near,depthFar:R.far}),D=R.near,F=R.far),R.layers.mask=Z.layers.mask|6,A.layers.mask=R.layers.mask&-5,I.layers.mask=R.layers.mask&-3;let Lt=Z.parent,ut=R.cameras;O(R,Lt);for(let et=0;et<ut.length;et++)O(ut[et],Lt);R.projectionMatrix.copy(A.projectionMatrix),R.projectionMatrixInverse.copy(A.projectionMatrixInverse),C===null&&Z.isPerspectiveCamera&&(C={camera:Z,fov:Z.fov,zoom:Z.zoom}),X(Z,R,Lt)};function X(Z,dt,bt){bt===null?Z.matrix.copy(dt.matrixWorld):(Z.matrix.copy(bt.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(dt.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(dt.projectionMatrix),Z.projectionMatrixInverse.copy(dt.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=fr*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return R},this.getFoveation=function(){if(!(d===null&&f===null))return c},this.setFoveation=function(Z){c=Z,d!==null&&(d.fixedFoveation=Z),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Z)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(R)},this.getCameraTexture=function(Z){return g[Z]};let j=null;function at(Z,dt){if(h=dt.getViewerPose(l||o),p=dt,h!==null){let bt=h.views;f!==null&&(t.setRenderTargetFramebuffer(S,f.framebuffer),t.setRenderTarget(S));let Lt=!1;bt.length!==R.cameras.length&&(R.cameras.length=0,Lt=!0);for(let lt=0;lt<bt.length;lt++){let _t=bt[lt],qt=null;if(f!==null)qt=f.getViewport(_t);else{let nt=u.getViewSubImage(d,_t);qt=nt.viewport,lt===0&&(t.setRenderTargetTextures(S,nt.colorTexture,nt.depthStencilTexture),t.setRenderTarget(S))}let Q=N[lt];Q===void 0&&(Q=new He,Q.layers.enable(lt),Q.viewport=new ue,N[lt]=Q),Q.matrix.fromArray(_t.transform.matrix),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.projectionMatrix.fromArray(_t.projectionMatrix),Q.projectionMatrixInverse.copy(Q.projectionMatrix).invert(),Q.viewport.set(qt.x,qt.y,qt.width,qt.height),lt===0&&(R.matrix.copy(Q.matrix),R.matrix.decompose(R.position,R.quaternion,R.scale)),Lt===!0&&R.cameras.push(Q)}let ut=i.enabledFeatures;if(ut&&ut.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&x){u=n.getBinding();let lt=u.getDepthInformation(bt[0]);lt&&lt.isValid&&lt.texture&&m.init(lt,i.renderState)}if(ut&&ut.includes("camera-access")&&x){t.state.unbindTexture(),u=n.getBinding();for(let lt=0;lt<bt.length;lt++){let _t=bt[lt].camera;if(_t){let qt=g[_t];qt||(qt=new Mo,g[_t]=qt);let Q=u.getCameraImage(_t);qt.sourceTexture=Q}}}}for(let bt=0;bt<M.length;bt++){let Lt=y[bt],ut=M[bt];Lt!==null&&ut!==void 0&&ut.update(Lt,dt,l||o)}j&&j(Z,dt),dt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:dt}),p=null}let Bt=new S0;Bt.setAnimationLoop(at),this.setAnimationLoop=function(Z){j=Z},this.dispose=function(){}}},wM=new Xt,L0=new Zt;L0.set(-1,0,0,0,1,0,0,0,1);function TM(s,t){function e(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,Nu(s)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function i(m,g,v,w,S){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),u(m,g)):g.isMeshPhongMaterial?(r(m,g),h(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),d(m,g),g.isMeshPhysicalMaterial&&f(m,g,S)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),x(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(o(m,g),g.isLineDashedMaterial&&a(m,g)):g.isPointsMaterial?c(m,g,v,w):g.isSpriteMaterial?l(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,e(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===en&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,e(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===en&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,e(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,e(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let v=t.get(g),w=v.envMap,S=v.envMapRotation;w&&(m.envMap.value=w,m.envMapRotation.value.setFromMatrix4(wM.makeRotationFromEuler(S)).transpose(),w.isCubeTexture&&w.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(L0),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,m.aoMapTransform))}function o(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform))}function a(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function c(m,g,v,w){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*v,m.scale.value=w*.5,g.map&&(m.map.value=g.map,e(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function l(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function u(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function d(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function f(m,g,v){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===en&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function x(m,g){let v=t.get(g).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function AM(s,t,e,n){let i={},r={};function o(v,w){let S=w.program;n.uniformBlockBinding(v,S,i[v.id])}function a(v,w){let S=i[v.id];S===void 0&&(p(v),S=c(v),i[v.id]=S,v.addEventListener("dispose",m));let M=w.program;n.updateUBOMapping(v,M);let y=t.render.frame;r[v.id]!==y&&(l(v),r[v.id]=y)}function c(v){let w=s.createBuffer(),S=v.__size,M=v.usage;return s.bindBuffer(s.UNIFORM_BUFFER,w),s.bufferData(s.UNIFORM_BUFFER,S,M),s.bindBuffer(s.UNIFORM_BUFFER,null),w}function l(v){let w=i[v.id],S=v.uniforms,M=v.__cache;s.bindBuffer(s.UNIFORM_BUFFER,w);for(let y=0,_=S.length;y<_;y++){let b=S[y];if(Array.isArray(b))for(let C=0,A=b.length;C<A;C++)h(b[C],y,C,M);else h(b,y,0,M)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function h(v,w,S,M){if(d(v,w,S,M)===!0){let y=v.__offset,_=v.value;if(Array.isArray(_)){let b=0;for(let C=0;C<_.length;C++){let A=_[C],I=x(A,!0);u(A,v.__data,b),b+=I.storage/Float32Array.BYTES_PER_ELEMENT}}else u(_,v.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,y,v.__data)}}function u(v,w,S){typeof v=="number"||typeof v=="boolean"?w[S]=v:v.isMatrix3?(w[S]=v.elements[0],w[S+1]=v.elements[1],w[S+2]=v.elements[2],w[S+3]=0,w[S+4]=v.elements[3],w[S+5]=v.elements[4],w[S+6]=v.elements[5],w[S+7]=0,w[S+8]=v.elements[6],w[S+9]=v.elements[7],w[S+10]=v.elements[8],w[S+11]=0):ArrayBuffer.isView(v)?w.set(v.subarray(0,w.length-S),S):v.toArray(w,S)}function d(v,w,S,M){let y=v.value,_=w+"_"+S;if(Array.isArray(y)){M[_]===void 0&&(M[_]=[]);let b=M[_],C=!1;for(let A=0;A<y.length;A++)f(y[A],b,A)===!0&&(C=!0);return C}return f(y,M,_)}function f(v,w,S){if(w[S]===void 0)return typeof v=="number"||typeof v=="boolean"?w[S]=v:ArrayBuffer.isView(v)?w[S]=v.slice():w[S]=v.clone(),!0;{let M=w[S];if(typeof v=="number"||typeof v=="boolean"){if(M!==v)return w[S]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(M.equals(v)===!1)return M.copy(v),!0}}return!1}function p(v){let w=v.uniforms,S=0,M=16;for(let _=0,b=w.length;_<b;_++){let C=Array.isArray(w[_])?w[_]:[w[_]];for(let A=0,I=C.length;A<I;A++){let N=C[A],R=Array.isArray(N.value)?N.value:[N.value],D=Array.isArray(w[_])||Array.isArray(N.value),F=S;for(let z=0,q=R.length;z<q;z++){let O=R[z],X=x(O,D),j=S%M,at=j%X.boundary,Bt=j+at;S+=at,Bt!==0&&M-Bt<X.storage&&(S+=M-Bt),z===0&&(F=S),S+=X.storage}let V=N.type==="int"?Int32Array:N.type==="uint"?Uint32Array:Float32Array;N.__data=new V((S-F)/Float32Array.BYTES_PER_ELEMENT),N.__offset=F}}let y=S%M;return y>0&&(S+=M-y),v.__size=S,v.__cache={},this}function x(v,w){let S={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(S.boundary=4,S.storage=4):v.isVector2?(S.boundary=8,S.storage=8):v.isVector3||v.isColor?(S.boundary=16,S.storage=12):v.isVector4?(S.boundary=16,S.storage=16):v.isMatrix3?(S.boundary=16,S.storage=48):v.isMatrix4?(S.boundary=16,S.storage=64):v.isTexture?kt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(S.boundary=16,S.storage=v.byteLength):kt("WebGLRenderer: Unsupported uniform value type.",v),w===!0&&(S.boundary=16,S.storage=Math.ceil(S.storage/16)*16),S}function m(v){let w=v.target;w.removeEventListener("dispose",m),s.deleteBuffer(i[w.id]),delete i[w.id],delete r[w.id]}function g(){for(let v in i)s.deleteBuffer(i[v]);i={},r={}}return{bind:o,update:a,dispose:g}}var EM=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Mi=null;function CM(){return Mi===null&&(Mi=new vr(EM,16,16,rs,ei),Mi.name="DFG_LUT",Mi.minFilter=dn,Mi.magFilter=dn,Mi.wrapS=ci,Mi.wrapT=ci,Mi.generateMipmaps=!1,Mi.needsUpdate=!0),Mi}var as=class{constructor(t={}){let{canvas:e=Vp(),context:n=null,depth:i=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=vn}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let x=f,m=new Set([Xl,Wl,Hl]),g=new Set([vn,ti,Ar,Ls,zl,Vl]),v=new Uint32Array(4),w=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[],intensity:[]},M=null,y=null,_=[],b=[],C=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=vi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,I=!1,N=null,R=null,D=null,F=null;this._outputColorSpace=Ce;let V=0,z=0,q=null,O=-1,X=null,j=new ue,at=new ue,Bt=null,Z=new Gt(0),dt=0,bt=e.width,Lt=e.height,ut=1,et=null,At=null,lt=new ue(0,0,bt,Lt),_t=new ue(0,0,bt,Lt),qt=!1,Q=new Ji,nt=new pl,ot=!1,mt=!1,Mt=new Xt,$t=new L,Ut=new ue,te={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ie=!1;function he(){return q===null?ut:1}let k=n;function ke(E,B){return e.getContext(E,B)}let ee,xe,ft,Ue,zt,Yt,P,T,G,it,tt,pt,xt,J,K,gt,Rt,U,$,st,ht,St,wt;try{let E={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",Jt,!1),e.addEventListener("webglcontextrestored",Nt,!1),e.addEventListener("webglcontextcreationerror",Tt,!1),k===null){let B="webgl2";if(k=ke(B,E),k===null)throw ke(B)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ht()}catch(E){throw e.removeEventListener("webglcontextlost",Jt,!1),e.removeEventListener("webglcontextrestored",Nt,!1),e.removeEventListener("webglcontextcreationerror",Tt,!1),Vt("WebGLRenderer: "+E.message),E}function Ht(){ee=new ky(k),ee.init(),ht=new MM(k,ee),xe=new Cy(k,ee,t,ht),ft=new vM(k,ee),xe.reversedDepthBuffer&&d&&ft.buffers.depth.setReversed(!0),R=k.createFramebuffer(),D=k.createFramebuffer(),F=k.createFramebuffer(),Ue=new Gy(k),zt=new rM,Yt=new yM(k,ee,ft,zt,xe,ht,Ue),P=new By(A),T=new V_(k),St=new Ay(k,T),G=new zy(k,T,Ue,St),it=new Wy(k,G,T,St,Ue),U=new Hy(k,xe,Yt),K=new Ry(zt),tt=new sM(A,P,ee,xe,St,K),pt=new TM(A,zt),xt=new aM,J=new fM(ee),Rt=new Ty(A,P,ft,it,p,c),gt=new xM(A,it,xe),wt=new AM(k,Ue,xe,ft),$=new Ey(k,ee,Ue),st=new Vy(k,ee,Ue),Ue.programs=tt.programs,A.capabilities=xe,A.extensions=ee,A.properties=zt,A.renderLists=xt,A.shadowMap=gt,A.state=ft,A.info=Ue}x!==vn&&(C=new qy(x,e.width,e.height,a,i,r));let rt=new ju(A,k);this.xr=rt,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){let E=ee.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=ee.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return ut},this.setPixelRatio=function(E){E===void 0||E===ut||(ut=E,this.setSize(bt,Lt,!1))},this.getSize=function(E){return E.set(bt,Lt)},this.setSize=function(E,B,Y=!0){if(rt.isPresenting){kt("WebGLRenderer: Can't change size while VR device is presenting.");return}bt=E,Lt=B,e.width=Math.floor(E*ut),e.height=Math.floor(B*ut),Y===!0&&(e.style.width=E+"px",e.style.height=B+"px"),C!==null&&C.setSize(e.width,e.height),this.setViewport(0,0,E,B)},this.getDrawingBufferSize=function(E){return E.set(bt*ut,Lt*ut).floor()},this.setDrawingBufferSize=function(E,B,Y){bt=E,Lt=B,ut=Y,e.width=Math.floor(E*Y),e.height=Math.floor(B*Y),C!==null&&C.setSize(e.width,e.height),this.setViewport(0,0,E,B)},this.setEffects=function(E){if(x===vn){Vt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(E){for(let B=0;B<E.length;B++)if(E[B].isOutputPass===!0){kt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}C.setEffects(E||[])},this.getCurrentViewport=function(E){return E.copy(j)},this.getViewport=function(E){return E.copy(lt)},this.setViewport=function(E,B,Y,H){E.isVector4?lt.set(E.x,E.y,E.z,E.w):lt.set(E,B,Y,H),ft.viewport(j.copy(lt).multiplyScalar(he()).round())},this.getScissor=function(E){return E.copy(_t)},this.setScissor=function(E,B,Y,H){E.isVector4?_t.set(E.x,E.y,E.z,E.w):_t.set(E,B,Y,H),ft.scissor(at.copy(_t).multiplyScalar(he()).round())},this.getScissorTest=function(){return qt},this.setScissorTest=function(E){ft.setScissorTest(qt=E)},this.setOpaqueSort=function(E){et=E},this.setTransparentSort=function(E){At=E},this.getClearColor=function(E){return E.copy(Rt.getClearColor())},this.setClearColor=function(){Rt.setClearColor(...arguments)},this.getClearAlpha=function(){return Rt.getClearAlpha()},this.setClearAlpha=function(){Rt.setClearAlpha(...arguments)},this.clear=function(E=!0,B=!0,Y=!0){let H=0;if(E){let W=!1;if(q!==null){let vt=q.texture.format;W=m.has(vt)}if(W){let vt=q.texture.type,Pt=g.has(vt),yt=Rt.getClearColor(),Ct=Rt.getClearAlpha(),Ot=yt.r,Wt=yt.g,se=yt.b;Pt?(v[0]=Ot,v[1]=Wt,v[2]=se,v[3]=Ct,k.clearBufferuiv(k.COLOR,0,v)):(w[0]=Ot,w[1]=Wt,w[2]=se,w[3]=Ct,k.clearBufferiv(k.COLOR,0,w))}else H|=k.COLOR_BUFFER_BIT}B&&(H|=k.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Y&&(H|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),H!==0&&k.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(E){E.setRenderer(this),N=E},this.dispose=function(){e.removeEventListener("webglcontextlost",Jt,!1),e.removeEventListener("webglcontextrestored",Nt,!1),e.removeEventListener("webglcontextcreationerror",Tt,!1),C!==null&&C.dispose(),Rt.dispose(),xt.dispose(),J.dispose(),Yt.dispose(),zt.dispose(),P.dispose(),it.dispose(),G.dispose(),St.dispose(),wt.dispose(),tt.dispose(),rt.dispose(),rt.removeEventListener("sessionstart",yd),rt.removeEventListener("sessionend",Md),us.stop()};function Jt(E){E.preventDefault(),Pu("WebGLRenderer: Context Lost."),I=!0}function Nt(){Pu("WebGLRenderer: Context Restored."),I=!1;let E=Ue.autoReset,B=gt.enabled,Y=gt.autoUpdate,H=gt.needsUpdate,W=gt.type;Ht(),Ue.autoReset=E,gt.enabled=B,gt.autoUpdate=Y,gt.needsUpdate=H,gt.type=W}function Tt(E){Vt("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function Kt(E){let B=E.target;B.removeEventListener("dispose",Kt),ze(B)}function ze(E){Vn(E),zt.remove(E)}function Vn(E){let B=zt.get(E).programs;B!==void 0&&(B.forEach(function(Y){tt.releaseProgram(Y)}),(E.isShaderMaterial||E.isNodeMaterial)&&tt.releaseShaderCache(E))}this.renderBufferDirect=function(E,B,Y,H,W,vt){B===null&&(B=te);let Pt=W.isMesh&&W.matrixWorld.determinantAffine()<0,yt=om(E,B,Y,H,W);ft.setMaterial(H,Pt);let Ct=Y.index,Ot=1;if(H.wireframe===!0){if(Ct=G.getWireframeAttribute(Y),Ct===void 0)return;Ot=2}let Wt=Y.drawRange,se=Y.attributes.position,Dt=Wt.start*Ot,ne=(Wt.start+Wt.count)*Ot;vt!==null&&(Dt=Math.max(Dt,vt.start*Ot),ne=Math.min(ne,(vt.start+vt.count)*Ot)),Ct!==null?(Dt=Math.max(Dt,0),ne=Math.min(ne,Ct.count)):se!=null&&(Dt=Math.max(Dt,0),ne=Math.min(ne,se.count));let Fe=ne-Dt;if(Fe<0||Fe===1/0)return;St.setup(W,H,yt,Y,Ct);let Me,ve=$;if(Ct!==null&&(Me=T.get(Ct),ve=st,ve.setIndex(Me)),W.isMesh)H.wireframe===!0?(ft.setLineWidth(H.wireframeLinewidth*he()),ve.setMode(k.LINES)):ve.setMode(k.TRIANGLES);else if(W.isLine){let nn=H.linewidth;nn===void 0&&(nn=1),ft.setLineWidth(nn*he()),W.isLineSegments?ve.setMode(k.LINES):W.isLineLoop?ve.setMode(k.LINE_LOOP):ve.setMode(k.LINE_STRIP)}else W.isPoints?ve.setMode(k.POINTS):W.isSprite&&ve.setMode(k.TRIANGLES);if(W.isBatchedMesh)if(ee.get("WEBGL_multi_draw"))ve.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{let nn=W._multiDrawStarts,It=W._multiDrawCounts,un=W._multiDrawCount,de=Ct?T.get(Ct).bytesPerElement:1,ds=zt.get(H).currentProgram.getUniforms();for(let sn=0;sn<un;sn++)ds.setValue(k,"_gl_DrawID",sn),ve.render(nn[sn]/de,It[sn])}else if(W.isInstancedMesh)ve.renderInstances(Dt,Fe,W.count);else if(Y.isInstancedBufferGeometry){let nn=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,It=Math.min(Y.instanceCount,nn);ve.renderInstances(Dt,Fe,It)}else ve.render(Dt,Fe)};function vd(E,B,Y,H){N!==null&&E.isNodeMaterial&&N.setObject(H,E),ot===!0&&K.setState(E,Y,!1),E.transparent===!0&&E.side===Qe&&E.forceSinglePass===!1?(E.side=en,E.needsUpdate=!0,Ur(E,B,H),E.side=xi,E.needsUpdate=!0,Ur(E,B,H),E.side=Qe):Ur(E,B,H)}this.compile=function(E,B,Y=null){Y===null&&(Y=E),N!==null&&N.renderStart(E,B,Y),y=J.get(Y),y.init(B),b.push(y),Y.traverseVisible(function(W){W.isLight&&W.layers.test(B.layers)&&(y.pushLight(W),W.castShadow&&y.pushShadow(W))}),E!==Y&&E.traverseVisible(function(W){W.isLight&&W.layers.test(B.layers)&&(y.pushLight(W),W.castShadow&&y.pushShadow(W))}),y.setupLights(),N!==null&&N.updateLights(y.state.lightsArray),mt=this.localClippingEnabled,ot=K.init(this.clippingPlanes,mt),ot===!0&&K.setGlobalState(this.clippingPlanes,B),N!==null&&gt.render(y.state.shadowsArray,Y,B);let H=new Set;return E.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;let vt=W.material;if(vt)if(Array.isArray(vt))for(let Pt=0;Pt<vt.length;Pt++){let yt=vt[Pt];vd(yt,Y,B,W),H.add(yt)}else vd(vt,Y,B,W),H.add(vt)}),y=b.pop(),N!==null&&N.renderEnd(),H},this.compileAsync=function(E,B,Y=null){let H=this.compile(E,B,Y);return new Promise(W=>{function vt(){if(H.forEach(function(Pt){let Ct=zt.get(Pt).currentProgram;(Ct===void 0||Ct.isReady())&&H.delete(Pt)}),H.size===0){W(E);return}setTimeout(vt,10)}ee.get("KHR_parallel_shader_compile")!==null?vt():setTimeout(vt,10)})};let Xc=null;function sm(E){Xc&&Xc(E)}function yd(){us.stop()}function Md(){us.start()}let us=new S0;us.setAnimationLoop(sm),typeof self<"u"&&us.setContext(self),this.setAnimationLoop=function(E){Xc=E,rt.setAnimationLoop(E),E===null?us.stop():us.start()},rt.addEventListener("sessionstart",yd),rt.addEventListener("sessionend",Md),this.render=function(E,B){if(B!==void 0&&B.isCamera!==!0){Vt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;N!==null&&N.renderStart(E,B);let Y=rt.enabled===!0&&rt.isPresenting===!0,H=C!==null&&(q===null||Y)&&C.begin(A,q);if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),rt.enabled===!0&&rt.isPresenting===!0&&(C===null||C.isCompositing()===!1)&&(rt.cameraAutoUpdate===!0&&rt.updateCamera(B),B=rt.getCamera()),E.isScene===!0&&E.onBeforeRender(A,E,B,q),y=J.get(E,b.length),y.init(B),y.state.textureUnits=Yt.getTextureUnits(),b.push(y),Mt.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),B.isArrayCamera?nt.setFromArrayCamera(B):Q.setFromProjectionMatrix(Mt,Fn,B.reversedDepth),mt=this.localClippingEnabled,ot=K.init(this.clippingPlanes,mt),M=xt.get(E,_.length),M.init(),_.push(M),this.info.render.frame++,rt.enabled===!0&&rt.isPresenting===!0){let Pt=A.xr.getDepthSensingMesh();Pt!==null&&qc(Pt,B,-1/0,A.sortObjects)}qc(E,B,0,A.sortObjects),M.finish(),N!==null&&N.updateLights(y.state.lightsArray),A.sortObjects===!0&&M.sort(et,At),ie=rt.enabled===!1||rt.isPresenting===!1||rt.hasDepthSensing()===!1,ie&&Rt.addToRenderList(M,E),this.info.autoReset===!0&&this.info.reset(),ot===!0&&K.beginShadows();let W=y.state.shadowsArray;if(gt.render(W,E,B),ot===!0&&K.endShadows(),(H&&C.hasRenderPass())===!1){let Pt=M.opaque,yt=M.transmissive;if(y.setupLights(),B.isArrayCamera){let Ct=B.cameras;if(yt.length>0)for(let Ot=0,Wt=Ct.length;Ot<Wt;Ot++){let se=Ct[Ot];bd(Pt,yt,E,se)}ie&&Rt.render(E);for(let Ot=0,Wt=Ct.length;Ot<Wt;Ot++){let se=Ct[Ot];Sd(M,E,se,se.viewport)}}else yt.length>0&&bd(Pt,yt,E,B),ie&&Rt.render(E),Sd(M,E,B)}q!==null&&z===0&&(Yt.updateMultisampleRenderTarget(q),Yt.updateRenderTargetMipmap(q)),H&&C.end(A),E.isScene===!0&&E.onAfterRender(A,E,B),St.resetDefaultState(),O=-1,X=null,b.pop(),b.length>0?(y=b[b.length-1],Yt.setTextureUnits(y.state.textureUnits),ot===!0&&K.setGlobalState(A.clippingPlanes,y.state.camera)):y=null,_.pop(),_.length>0?M=_[_.length-1]:M=null,N!==null&&N.renderEnd()};function qc(E,B,Y,H){if(E.visible===!1)return;if(E.layers.test(B.layers)){if(E.isGroup)Y=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(B);else if(E.isLight)y.pushLight(E),E.castShadow&&y.pushShadow(E);else if(E.isSprite){let Pt=B.isArrayCamera?nt:Q;if(!E.frustumCulled||E.intersectsFrustum(Pt)){H&&Ut.setFromMatrixPosition(E.matrixWorld).applyMatrix4(Mt);let yt=it.update(E),Ct=E.material;Ct.visible&&M.push(E,yt,Ct,Y,Ut.z,null,B)}}else if(E.isMesh||E.isLine||E.isPoints){let Pt=B.isArrayCamera?nt:Q;if(!E.frustumCulled||E.intersectsFrustum(Pt)){let yt=it.update(E),Ct=E.material;if(H&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Ut.copy(E.boundingSphere.center)):(yt.boundingSphere===null&&yt.computeBoundingSphere(),Ut.copy(yt.boundingSphere.center)),Ut.applyMatrix4(E.matrixWorld).applyMatrix4(Mt)),Array.isArray(Ct)){let Ot=yt.groups;for(let Wt=0,se=Ot.length;Wt<se;Wt++){let Dt=Ot[Wt],ne=Ct[Dt.materialIndex];ne&&ne.visible&&M.push(E,yt,ne,Y,Ut.z,Dt,B)}}else Ct.visible&&M.push(E,yt,Ct,Y,Ut.z,null,B)}}}let vt=E.children;for(let Pt=0,yt=vt.length;Pt<yt;Pt++)qc(vt[Pt],B,Y,H)}function Sd(E,B,Y,H){let{opaque:W,transmissive:vt,transparent:Pt}=E;y.setupLightsView(Y),ot===!0&&K.setGlobalState(A.clippingPlanes,Y),H&&ft.viewport(j.copy(H)),W.length>0&&aa(W,B,Y),vt.length>0&&aa(vt,B,Y),Pt.length>0&&aa(Pt,B,Y),ft.buffers.depth.setTest(!0),ft.buffers.depth.setMask(!0),ft.buffers.color.setMask(!0),ft.setPolygonOffset(!1)}function bd(E,B,Y,H){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;if(y.state.transmissionRenderTarget[H.id]===void 0){let Dt=ee.has("EXT_color_buffer_half_float")||ee.has("EXT_color_buffer_float");y.state.transmissionRenderTarget[H.id]=new En(1,1,{generateMipmaps:!0,type:Dt?ei:vn,minFilter:Is,samples:Math.max(4,xe.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:re.workingColorSpace})}let vt=y.state.transmissionRenderTarget[H.id],Pt=H.viewport||j;vt.setSize(Pt.z*A.transmissionResolutionScale,Pt.w*A.transmissionResolutionScale);let yt=A.getRenderTarget(),Ct=A.getActiveCubeFace(),Ot=A.getActiveMipmapLevel();A.setRenderTarget(vt),A.getClearColor(Z),dt=A.getClearAlpha(),dt<1&&A.setClearColor(16777215,.5),A.clear(),ie&&Rt.render(Y);let Wt=A.toneMapping;A.toneMapping=vi;let se=H.viewport;if(H.viewport!==void 0&&(H.viewport=void 0),y.setupLightsView(H),ot===!0&&K.setGlobalState(A.clippingPlanes,H),aa(E,Y,H),Yt.updateMultisampleRenderTarget(vt),Yt.updateRenderTargetMipmap(vt),ee.has("WEBGL_multisampled_render_to_texture")===!1){let Dt=!1;for(let ne=0,Fe=B.length;ne<Fe;ne++){let Me=B[ne],{object:ve,geometry:nn,material:It,group:un}=Me;if(It.side===Qe&&ve.layers.test(H.layers)){let de=It.side;It.side=en,It.needsUpdate=!0,wd(ve,Y,H,nn,It,un),It.side=de,It.needsUpdate=!0,Dt=!0}}Dt===!0&&(Yt.updateMultisampleRenderTarget(vt),Yt.updateRenderTargetMipmap(vt))}A.setRenderTarget(yt,Ct,Ot),A.setClearColor(Z,dt),se!==void 0&&(H.viewport=se),A.toneMapping=Wt}function aa(E,B,Y){let H=B.isScene===!0?B.overrideMaterial:null;for(let W=0,vt=E.length;W<vt;W++){let Pt=E[W],{object:yt,geometry:Ct,group:Ot}=Pt,Wt=Pt.material;Wt.allowOverride===!0&&H!==null&&(Wt=H),yt.layers.test(Y.layers)&&wd(yt,B,Y,Ct,Wt,Ot)}}function wd(E,B,Y,H,W,vt){N!==null&&W.isNodeMaterial&&N.setObject(E,W),E.onBeforeRender(A,B,Y,H,W,vt),E.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),W.onBeforeRender(A,B,Y,H,E,vt),W.transparent===!0&&W.side===Qe&&W.forceSinglePass===!1?(W.side=en,W.needsUpdate=!0,A.renderBufferDirect(Y,B,H,W,E,vt),W.side=xi,W.needsUpdate=!0,A.renderBufferDirect(Y,B,H,W,E,vt),W.side=Qe):A.renderBufferDirect(Y,B,H,W,E,vt),E.onAfterRender(A,B,Y,H,W,vt)}function Td(E){let B=0;for(let Y of E)Y.texture!==null&&B++;return B}function Ur(E,B,Y){B.isScene!==!0&&(B=te);let H=zt.get(E),W=y.state.lights,vt=y.state.shadowsArray,Pt=W.state.version,yt=tt.getParameters(E,W.state,vt,B,Y,y.state.lightProbeGridArray),Ct=tt.getProgramCacheKey(yt),Ot=H.programs;H.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?B.environment:null,H.fog=B.fog;let Wt=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;H.envMap=P.get(E.envMap||H.environment,Wt),H.envMapRotation=H.environment!==null&&E.envMap===null?B.environmentRotation:E.envMapRotation,Ot===void 0&&(E.addEventListener("dispose",Kt),Ot=new Map,H.programs=Ot,H.programVariants=new Map);let se=Ot.get(Ct);if(se!==void 0){if(H.currentProgram===se&&H.lightsStateVersion===Pt)return Ed(E,yt),se}else yt.uniforms=tt.getUniforms(E),N!==null&&E.isNodeMaterial&&N.build(E,Y,yt),E.onBeforeCompile(yt,A),se=tt.acquireProgram(yt,Ct),Ot.set(Ct,se),H.uniforms=yt.uniforms;let Dt=H.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Dt.clippingPlanes=K.uniform),Ed(E,yt),H.needsLights=lm(E),H.lightsStateVersion=Pt,H.needsLights&&(Dt.ambientLightColor.value=W.state.ambient,Dt.sunLights.value=W.state.sun,Dt.sunLightShadows.value=W.state.sunShadow,Dt.directionalLights.value=W.state.directional,Dt.directionalLightShadows.value=W.state.directionalShadow,Dt.spotLights.value=W.state.spot,Dt.spotLightShadows.value=W.state.spotShadow,Dt.rectAreaLights.value=W.state.rectArea,Dt.ltc_1.value=W.state.rectAreaLTC1,Dt.ltc_2.value=W.state.rectAreaLTC2,Dt.pointLights.value=W.state.point,Dt.pointLightShadows.value=W.state.pointShadow,Dt.hemisphereLights.value=W.state.hemi,Dt.sunShadowMatrix.value=W.state.sunShadowMatrix,Dt.sunShadowCascade.value=W.state.sunShadowCascade,Dt.directionalShadowMatrix.value=W.state.directionalShadowMatrix,Dt.spotLightMatrix.value=W.state.spotLightMatrix,Dt.spotLightMap.value=W.state.spotLightMap,Dt.pointShadowMatrix.value=W.state.pointShadowMatrix),H.numLightProbeGrids=Td(y.state.lightProbeGridArray),H.currentProgram=se,H.uniformsList=null,se}function rm(E,B,Y,H,W){let vt=zt.get(E),Pt=vt.currentProgram.id+","+H+","+W,yt=vt.programVariants.get(Pt);return yt===void 0?(yt=Ur(E,B,Y),vt.programVariants.set(Pt,yt)):(vt.currentProgram=yt,vt.uniformsList=null,vt.outputColorSpace=H,vt.toneMapping=W),yt}function Ad(E){if(E.uniformsList===null){let B=E.currentProgram.getUniforms();E.uniformsList=Er.seqWithValue(B.seq,E.uniforms)}return E.uniformsList}function Ed(E,B){let Y=zt.get(E);Y.outputColorSpace=B.outputColorSpace,Y.batching=B.batching,Y.batchingColor=B.batchingColor,Y.instancing=B.instancing,Y.instancingColor=B.instancingColor,Y.instancingMorph=B.instancingMorph,Y.skinning=B.skinning,Y.morphTargets=B.morphTargets,Y.morphNormals=B.morphNormals,Y.morphColors=B.morphColors,Y.morphTargetsCount=B.morphTargetsCount,Y.numClippingPlanes=B.numClippingPlanes,Y.numIntersection=B.numClipIntersection,Y.vertexAlphas=B.vertexAlphas,Y.vertexTangents=B.vertexTangents,Y.toneMapping=B.toneMapping}function om(E,B,Y,H,W){B.isScene!==!0&&(B=te),Yt.resetTextureUnits();let vt=B.fog,Pt=H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial?B.environment:null,yt=q===null?A.outputColorSpace:q.isXRRenderTarget===!0?q.texture.colorSpace:re.workingColorSpace,Ct=H.isMeshStandardMaterial||H.isMeshLambertMaterial&&!H.envMap||H.isMeshPhongMaterial&&!H.envMap,Ot=P.get(H.envMap||Pt,Ct),Wt=H.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,se=!!Y.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),Dt=!!Y.morphAttributes.position,ne=!!Y.morphAttributes.normal,Fe=!!Y.morphAttributes.color,Me=vi;H.toneMapped&&(q===null||q.isXRRenderTarget===!0)&&(Me=A.toneMapping);let ve=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,nn=ve!==void 0?ve.length:0,It=zt.get(H),un=y.state.lights;if(ot===!0&&(mt===!0||E!==X)){let be=E===X&&H.id===O;K.setState(H,E,be)}let de=!1,ds=!1;H.version===It.__version?It.needsLights&&It.lightsStateVersion!==un.state.version||W.isBatchedMesh&&It.batching===!1||!W.isBatchedMesh&&It.batching===!0||W.isBatchedMesh&&It.batchingColor===!0&&W._colorsTexture===null||W.isBatchedMesh&&It.batchingColor===!1&&W._colorsTexture!==null||W.isInstancedMesh&&It.instancing===!1||!W.isInstancedMesh&&It.instancing===!0||W.isSkinnedMesh&&It.skinning===!1||!W.isSkinnedMesh&&It.skinning===!0||W.isInstancedMesh&&It.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&It.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&It.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&It.instancingMorph===!1&&W.morphTexture!==null||It.envMap!==Ot||H.fog===!0&&It.fog!==vt||It.numClippingPlanes!==void 0&&(It.numClippingPlanes!==K.numPlanes||It.numIntersection!==K.numIntersection)||It.vertexAlphas!==Wt||It.vertexTangents!==se||It.morphTargets!==Dt||It.morphNormals!==ne||It.morphColors!==Fe||It.morphTargetsCount!==nn||It.numLightProbeGrids!==Td(y.state.lightProbeGridArray)?de=!0:(It.outputColorSpace!==yt||It.toneMapping!==Me)&&(ds=!0):(de=!0,It.__version=H.version);let sn=It.currentProgram;(de===!0||ds===!0)&&(sn=ds===!0?rm(H,B,W,yt,Me):Ur(H,B,W),N&&H.isNodeMaterial&&N.onUpdateProgram(H,sn,It));let la=!1,zi=!1,fs=!1,ce=sn.getUniforms(),Je=It.uniforms;if(ft.useProgram(sn.program)&&(la=!0,zi=!0,fs=!0),H.id!==O&&(O=H.id,zi=!0),la||X!==E){ft.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),ce.setValue(k,"projectionMatrix",E.projectionMatrix),ce.setValue(k,"viewMatrix",E.matrixWorldInverse);let qe=ce.map.cameraPosition;qe!==void 0&&qe.setValue(k,$t.setFromMatrixPosition(E.matrixWorld)),xe.logarithmicDepthBuffer&&ce.setValue(k,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&ce.setValue(k,"isOrthographic",E.isOrthographicCamera===!0),X!==E&&(X=E,zi=!0,fs=!0)}if(It.needsLights&&(un.state.sunShadowMap.length>0&&ce.setValue(k,"sunShadowMap",un.state.sunShadowMap,Yt),un.state.directionalShadowMap.length>0&&ce.setValue(k,"directionalShadowMap",un.state.directionalShadowMap,Yt),un.state.spotShadowMap.length>0&&ce.setValue(k,"spotShadowMap",un.state.spotShadowMap,Yt),un.state.pointShadowMap.length>0&&ce.setValue(k,"pointShadowMap",un.state.pointShadowMap,Yt)),W.isSkinnedMesh){ce.setOptional(k,W,"bindMatrix"),ce.setOptional(k,W,"bindMatrixInverse");let be=W.skeleton;be&&(be.boneTexture===null&&be.computeBoneTexture(),ce.setValue(k,"boneTexture",be.boneTexture,Yt))}W.isBatchedMesh&&(ce.setOptional(k,W,"batchingTexture"),ce.setValue(k,"batchingTexture",W._matricesTexture,Yt),ce.setOptional(k,W,"batchingIdTexture"),ce.setValue(k,"batchingIdTexture",W._indirectTexture,Yt),ce.setOptional(k,W,"batchingColorTexture"),W._colorsTexture!==null&&ce.setValue(k,"batchingColorTexture",W._colorsTexture,Yt));let Gn=Y.morphAttributes;if((Gn.position!==void 0||Gn.normal!==void 0||Gn.color!==void 0)&&U.update(W,Y,sn),(zi||It.receiveShadow!==W.receiveShadow)&&(It.receiveShadow=W.receiveShadow,ce.setValue(k,"receiveShadow",W.receiveShadow)),(H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial)&&H.envMap===null&&B.environment!==null&&(Je.envMapIntensity.value=B.environmentIntensity),Je.dfgLUT!==void 0&&(Je.dfgLUT.value=CM()),zi){if(ce.setValue(k,"toneMappingExposure",A.toneMappingExposure),It.needsLights&&am(Je,fs),vt&&H.fog===!0&&pt.refreshFogUniforms(Je,vt),pt.refreshMaterialUniforms(Je,H,ut,Lt,y.state.transmissionRenderTarget[E.id]),It.needsLights&&It.numLightProbeGrids>0){let be=S,qe=0;for(let ii of y.state.lightProbeGridArray)ii.texture!==null&&(be.textures[qe]=ii.texture,be.min[qe]=ii.boundingBox.min,be.max[qe]=ii.boundingBox.max,be.resolution[qe]=ii.resolution,be.intensity[qe]=ii.intensity,qe++);for(let ii in be)be[ii].length=qe;Je.probesSH.value=be.textures,Je.probesMin.value=be.min,Je.probesMax.value=be.max,Je.probesResolution.value=be.resolution,Je.probesIntensity.value=be.intensity}Er.upload(k,Ad(It),Je,Yt)}if(H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(Er.upload(k,Ad(It),Je,Yt),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&ce.setValue(k,"center",W.center),ce.setValue(k,"modelViewMatrix",W.modelViewMatrix),ce.setValue(k,"normalMatrix",W.normalMatrix),ce.setValue(k,"modelMatrix",W.matrixWorld),H.uniformsGroups!==void 0){let be=H.uniformsGroups;for(let qe=0,ii=be.length;qe<ii;qe++){let Rd=be[qe];wt.update(Rd,sn),wt.bind(Rd,sn)}}return sn}function am(E,B){E.ambientLightColor.needsUpdate=B,E.sunLights.needsUpdate=B,E.sunLightShadows.needsUpdate=B,E.directionalLights.needsUpdate=B,E.directionalLightShadows.needsUpdate=B,E.pointLights.needsUpdate=B,E.pointLightShadows.needsUpdate=B,E.spotLights.needsUpdate=B,E.spotLightShadows.needsUpdate=B,E.rectAreaLights.needsUpdate=B,E.hemisphereLights.needsUpdate=B}function lm(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return V},this.getActiveMipmapLevel=function(){return z},this.getRenderTarget=function(){return q},this.setRenderTargetTextures=function(E,B,Y){let H=zt.get(E);H.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,H.__autoAllocateDepthBuffer===!1&&(H.__useRenderToTexture=!1),zt.get(E.texture).__webglTexture=B,zt.get(E.depthTexture).__webglTexture=H.__autoAllocateDepthBuffer?void 0:Y,H.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,B){let Y=zt.get(E);Y.__webglFramebuffer=B,Y.__useDefaultFramebuffer=B===void 0},this.setRenderTarget=function(E,B=0,Y=0){q=E,V=B,z=Y;let H=null,W=!1,vt=!1;if(E){let yt=zt.get(E);if(yt.__useDefaultFramebuffer!==void 0){ft.bindFramebuffer(k.FRAMEBUFFER,yt.__webglFramebuffer),j.copy(E.viewport),at.copy(E.scissor),Bt=E.scissorTest,ft.viewport(j),ft.scissor(at),ft.setScissorTest(Bt),O=-1;return}else if(yt.__webglFramebuffer===void 0)Yt.setupRenderTarget(E);else if(yt.__hasExternalTextures)Yt.rebindTextures(E,zt.get(E.texture).__webglTexture,zt.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let Wt=E.depthTexture;if(yt.__boundDepthTexture!==Wt){if(Wt!==null&&zt.has(Wt)&&(E.width!==Wt.image.width||E.height!==Wt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Yt.setupDepthRenderbuffer(E)}}let Ct=E.texture;(Ct.isData3DTexture||Ct.isDataArrayTexture||Ct.isCompressedArrayTexture)&&(vt=!0);let Ot=zt.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Ot[B])?H=Ot[B][Y]:H=Ot[B],W=!0):E.samples>0&&Yt.useMultisampledRTT(E)===!1?H=zt.get(E).__webglMultisampledFramebuffer:Array.isArray(Ot)?H=Ot[Y]:H=Ot,j.copy(E.viewport),at.copy(E.scissor),Bt=E.scissorTest}else j.copy(lt).multiplyScalar(ut).round(),at.copy(_t).multiplyScalar(ut).round(),Bt=qt;if(Y!==0&&(H=R),ft.bindFramebuffer(k.FRAMEBUFFER,H)&&ft.drawBuffers(E,H),ft.viewport(j),ft.scissor(at),ft.setScissorTest(Bt),W){let yt=zt.get(E.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+B,yt.__webglTexture,Y)}else if(vt){let yt=B;for(let Ct=0;Ct<E.textures.length;Ct++){let Ot=zt.get(E.textures[Ct]);k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0+Ct,Ot.__webglTexture,Y,yt)}}else if(E!==null&&Y!==0){let yt=zt.get(E.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,yt.__webglTexture,Y)}O=-1};function Cd(E){let B=zt.get(E);return(B.__readFormat!==E.format||B.__readType!==E.type)&&(B.__readFormat=E.format,B.__readType=E.type,B.__formatReadable=xe.textureFormatReadable(E.format),B.__typeReadable=xe.textureTypeReadable(E.type)),B}this.readRenderTargetPixels=function(E,B,Y,H,W,vt,Pt,yt=0){if(!(E&&E.isWebGLRenderTarget)){Vt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ct=zt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Pt!==void 0&&(Ct=Ct[Pt]),Array.isArray(Ct)&&(Ct=Ct[0]),Ct){let Ot=ft.getBoundFramebuffer(k.READ_FRAMEBUFFER);ft.bindFramebuffer(k.READ_FRAMEBUFFER,Ct);try{let Wt=E.textures[yt],se=Wt.format,Dt=Wt.type;E.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+yt);let ne=Cd(Wt);if(ne.__formatReadable===!1){Vt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ne.__typeReadable===!1){Vt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=E.width-H&&Y>=0&&Y<=E.height-W&&k.readPixels(B,Y,H,W,ht.convert(se),ht.convert(Dt),vt)}finally{ft.bindFramebuffer(k.READ_FRAMEBUFFER,Ot)}}},this.readRenderTargetPixelsAsync=async function(E,B,Y,H,W,vt,Pt,yt=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ct=zt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Pt!==void 0&&(Ct=Ct[Pt]),Array.isArray(Ct)&&(Ct=Ct[0]),Ct)if(B>=0&&B<=E.width-H&&Y>=0&&Y<=E.height-W){let Ot=ft.getBoundFramebuffer(k.READ_FRAMEBUFFER);ft.bindFramebuffer(k.READ_FRAMEBUFFER,Ct);let Wt=E.textures[yt],se=Wt.format,Dt=Wt.type;E.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+yt);let ne=Cd(Wt);if(ne.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ne.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Fe=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,Fe),k.bufferData(k.PIXEL_PACK_BUFFER,vt.byteLength,k.STREAM_READ),k.readPixels(B,Y,H,W,ht.convert(se),ht.convert(Dt),0),k.bindBuffer(k.PIXEL_PACK_BUFFER,null),ft.bindFramebuffer(k.READ_FRAMEBUFFER,Ot);let Me=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await Hp(k,Me,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,Fe),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,vt),k.bindBuffer(k.PIXEL_PACK_BUFFER,null),k.deleteBuffer(Fe),k.deleteSync(Me),vt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,B=null,Y=0){let H=Math.pow(2,-Y),W=Math.floor(E.image.width*H),vt=Math.floor(E.image.height*H),Pt=B!==null?B.x:0,yt=B!==null?B.y:0;Yt.setTexture2D(E,0),ft.activeTexture(k.TEXTURE0),k.copyTexSubImage2D(k.TEXTURE_2D,Y,0,0,Pt,yt,W,vt),ft.unbindTexture()},this.copyTextureToTexture=function(E,B,Y=null,H=null,W=0,vt=0){let Pt,yt,Ct,Ot,Wt,se,Dt,ne,Fe,Me=E.isCompressedTexture?E.mipmaps[vt]:E.image;if(Y!==null)Pt=Y.max.x-Y.min.x,yt=Y.max.y-Y.min.y,Ct=Y.isBox3?Y.max.z-Y.min.z:1,Ot=Y.min.x,Wt=Y.min.y,se=Y.isBox3?Y.min.z:0;else{let ce=Math.pow(2,-W);Pt=Math.floor(E.width*ce),yt=Math.floor(E.height*ce),E.isDataArrayTexture?Ct=Me.depth:E.isData3DTexture?Ct=Math.floor(Me.depth*ce):Ct=1,Ot=0,Wt=0,se=0}H!==null?(Dt=H.x,ne=H.y,Fe=H.z):(Dt=0,ne=0,Fe=0);let ve=ht.convert(B.format),nn=ht.convert(B.type),It;B.isData3DTexture?(Yt.setTexture3D(B,0),It=k.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(Yt.setTexture2DArray(B,0),It=k.TEXTURE_2D_ARRAY):(Yt.setTexture2D(B,0),It=k.TEXTURE_2D),ft.activeTexture(k.TEXTURE0),ft.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,B.flipY),ft.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),ft.pixelStorei(k.UNPACK_ALIGNMENT,B.unpackAlignment);let un=ft.getParameter(k.UNPACK_ROW_LENGTH),de=ft.getParameter(k.UNPACK_IMAGE_HEIGHT),ds=ft.getParameter(k.UNPACK_SKIP_PIXELS),sn=ft.getParameter(k.UNPACK_SKIP_ROWS),la=ft.getParameter(k.UNPACK_SKIP_IMAGES);ft.pixelStorei(k.UNPACK_ROW_LENGTH,Me.width),ft.pixelStorei(k.UNPACK_IMAGE_HEIGHT,Me.height),ft.pixelStorei(k.UNPACK_SKIP_PIXELS,Ot),ft.pixelStorei(k.UNPACK_SKIP_ROWS,Wt),ft.pixelStorei(k.UNPACK_SKIP_IMAGES,se);let zi=E.isDataArrayTexture||E.isData3DTexture,fs=B.isDataArrayTexture||B.isData3DTexture;if(E.isDepthTexture){let ce=zt.get(E),Je=zt.get(B),Gn=zt.get(ce.__renderTarget),be=zt.get(Je.__renderTarget);ft.bindFramebuffer(k.READ_FRAMEBUFFER,Gn.__webglFramebuffer),ft.bindFramebuffer(k.DRAW_FRAMEBUFFER,be.__webglFramebuffer);for(let qe=0;qe<Ct;qe++)zi&&(k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,zt.get(E).__webglTexture,W,se+qe),k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,zt.get(B).__webglTexture,vt,Fe+qe)),k.blitFramebuffer(Ot,Wt,Ot+Pt,Wt+yt,Dt,ne,Dt+Pt,ne+yt,k.DEPTH_BUFFER_BIT,k.NEAREST);ft.bindFramebuffer(k.READ_FRAMEBUFFER,null),ft.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else if(W!==0||E.isRenderTargetTexture||zt.has(E)){let ce=zt.get(E),Je=zt.get(B);ft.bindFramebuffer(k.READ_FRAMEBUFFER,D),ft.bindFramebuffer(k.DRAW_FRAMEBUFFER,F);for(let Gn=0;Gn<Ct;Gn++)zi?k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,ce.__webglTexture,W,se+Gn):k.framebufferTexture2D(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,ce.__webglTexture,W),fs?k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Je.__webglTexture,vt,Fe+Gn):k.framebufferTexture2D(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,Je.__webglTexture,vt),W!==0?k.blitFramebuffer(Ot,Wt,Ot+Pt,Wt+yt,Dt,ne,Dt+Pt,ne+yt,k.COLOR_BUFFER_BIT,k.NEAREST):fs?k.copyTexSubImage3D(It,vt,Dt,ne,Fe+Gn,Ot,Wt,Pt,yt):k.copyTexSubImage2D(It,vt,Dt,ne,Ot,Wt,Pt,yt);ft.bindFramebuffer(k.READ_FRAMEBUFFER,null),ft.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else fs?E.isDataTexture||E.isData3DTexture?k.texSubImage3D(It,vt,Dt,ne,Fe,Pt,yt,Ct,ve,nn,Me.data):B.isCompressedArrayTexture?k.compressedTexSubImage3D(It,vt,Dt,ne,Fe,Me.width,Me.height,Ct,ve,Me.data):k.texSubImage3D(It,vt,Dt,ne,Fe,Pt,yt,Ct,ve,nn,Me):E.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,vt,Dt,ne,Pt,yt,ve,nn,Me.data):E.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,vt,Dt,ne,Me.width,Me.height,ve,Me.data):k.texSubImage2D(k.TEXTURE_2D,vt,Dt,ne,Pt,yt,ve,nn,Me);ft.pixelStorei(k.UNPACK_ROW_LENGTH,un),ft.pixelStorei(k.UNPACK_IMAGE_HEIGHT,de),ft.pixelStorei(k.UNPACK_SKIP_PIXELS,ds),ft.pixelStorei(k.UNPACK_SKIP_ROWS,sn),ft.pixelStorei(k.UNPACK_SKIP_IMAGES,la),vt===0&&B.generateMipmaps===!0&&B.mipmapsAutoUpdate===!0&&k.generateMipmap(It),ft.unbindTexture()},this.initRenderTarget=function(E){zt.get(E).__webglFramebuffer===void 0&&Yt.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?Yt.setTextureCube(E,0):E.isData3DTexture?Yt.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?Yt.setTexture2DArray(E,0):Yt.setTexture2D(E,0),ft.unbindTexture()},this.resetState=function(){V=0,z=0,q=null,ft.reset(),St.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Fn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=re._getDrawingBufferColorSpace(t),e.unpackColorSpace=re._getUnpackColorSpace()}};var D0=["A","2","3","4","5","6","7","8","9","10","J","Q","K"],N0=["S","C","D","H"];var RM={S:"\u2660",C:"\u2663",D:"\u2666",H:"\u2665"},U0="\uFE0E";function F0(s){if(!s||typeof s!="string")return 52;let t=D0.indexOf(s.slice(0,-1)),e=N0.indexOf(s.slice(-1));return t<0||e<0?52:e*13+t}function td(s=150,t=!1,e=document){let n=Math.round(s),i=Math.round(s*1.4),r=e.createElement("canvas");r.width=n*13,r.height=i*5;let o=r.getContext("2d"),a='"Playfair Display", Georgia, "Times New Roman", serif';for(let c=0;c<4;c++)for(let l=0;l<13;l++)IM(o,l*n,c*i,n,i,D0[l],N0[c],a,t);return DM(o,0,4*i,n,i,a),NM(o,n,4*i,n,i),r}function PM(s,t,e,n,i){let r=s.createRadialGradient(t+n*.28,e+i*.18,0,t+n*.28,e+i*.18,Math.hypot(n,i)*.85);r.addColorStop(0,"#fffdf7"),r.addColorStop(.55,"#f6eedb"),r.addColorStop(1,"#e9dcbc"),s.fillStyle=r,s.fillRect(t,e,n,i),s.strokeStyle="rgba(60, 40, 10, .32)",s.lineWidth=Math.max(1,n*.012),Cc(s,t+n*.012,e+n*.012,n-n*.024,i-n*.024,n*.09),s.stroke()}function IM(s,t,e,n,i,r,o,a,c){PM(s,t,e,n,i),LM(s,t,e,n,i);let l=o==="H"||o==="D",h=l?"#b3172f":"#0b0c10",u=RM[o]+U0;s.save(),s.fillStyle=h,s.textAlign="center",s.textBaseline="alphabetic",s.textBaseline="middle";let d=typeof window<"u"&&window.ART;d&&["J","Q","K"].includes(r)?d.drawCourt(s,t,e,n,r,l):r==="A"?(s.font=`${Math.round(n*.82)}px ${a}`,s.fillStyle="rgba(0,0,0,.12)",s.fillText(u,t+n/2+n*.008,e+i*.54+n*.016),s.fillStyle=h,s.fillText(u,t+n/2,e+i*.54)):(s.font=`${Math.round(n*.58)}px ${a}`,s.fillText(u,t+n/2,e+i*.54));let f=()=>{let p=c?r==="10"?.34:.38:.3,x=t+n*(c?.2:.17);s.font=`800 ${Math.round(n*p)}px ${a}`,s.fillText(r,x,e+i*.03+n*p),s.font=`${Math.round(n*(c?.28:.22))}px ${a}`,s.fillText(u,x,e+i*.03+n*(p+(c?.27:.23)))};s.fillStyle=h,s.textAlign="center",s.textBaseline="alphabetic",f(),s.save(),s.translate(t+n/2,e+i/2),s.rotate(Math.PI),s.translate(-(t+n/2),-(e+i/2)),f(),s.restore(),s.restore()}function LM(s,t,e,n,i){let r=s.createLinearGradient(t,e,t+n,e+i);r.addColorStop(0,"rgba(255,255,255,.42)"),r.addColorStop(.3,"rgba(255,255,255,0)"),r.addColorStop(.75,"rgba(255,255,255,0)"),r.addColorStop(1,"rgba(255,255,255,.1)"),s.fillStyle=r,s.fillRect(t,e,n,i)}function DM(s,t,e,n,i,r){s.save();let o=s.createRadialGradient(t+n*.4,e+i*.35,0,t+n*.4,e+i*.35,Math.hypot(n,i)*.7);o.addColorStop(0,"#b8243b"),o.addColorStop(1,"#5e0f1b"),s.fillStyle=o,s.fillRect(t,e,n,i),s.beginPath(),s.rect(t,e,n,i),s.clip(),s.strokeStyle="rgba(246, 226, 122, .22)",s.lineWidth=Math.max(1,n*.03);let a=n*.14;for(let l=-i;l<n+i;l+=a)s.beginPath(),s.moveTo(t+l,e),s.lineTo(t+l+i,e+i),s.stroke(),s.beginPath(),s.moveTo(t+l,e+i),s.lineTo(t+l+i,e),s.stroke();let c=n*.05;s.strokeStyle="#f4ecd8",s.lineWidth=c,Cc(s,t+c/2,e+c/2,n-c,i-c,n*.08),s.stroke(),s.strokeStyle="#d4af37",s.lineWidth=Math.max(1,n*.016),Cc(s,t+c*1.05,e+c*1.05,n-c*2.1,i-c*2.1,n*.06),s.stroke(),s.fillStyle="#f6e27a",s.shadowColor="rgba(0,0,0,.6)",s.shadowBlur=n*.05,s.globalAlpha=.88,s.textAlign="center",s.textBaseline="middle",s.font=`${Math.round(n*.38)}px ${r}`,s.fillText("\u2660"+U0,t+n/2,e+i/2),s.restore()}function NM(s,t,e,n,i){let r=n,o=n/1.86;s.save(),s.translate(t,e),s.scale(1,i/o);let a=s.createLinearGradient(0,0,0,o);a.addColorStop(0,"#ffe27a"),a.addColorStop(1,"#d4a017"),s.fillStyle=a,Cc(s,r*.03,o*.06,r*.94,o*.88,o*.4),s.fill(),s.fillStyle="#5a3d00",s.textAlign="center",s.textBaseline="middle",s.font=`900 ${Math.round(o*.66)}px "Be Vietnam Pro", system-ui, sans-serif`,s.fillText("\u0102N",r/2,o*.54),s.restore()}function Cc(s,t,e,n,i,r){s.beginPath(),s.moveTo(t+r,e),s.arcTo(t+n,e,t+n,e+i,r),s.arcTo(t+n,e+i,t,e+i,r),s.arcTo(t,e+i,t,e,r),s.arcTo(t,e,t+n,e,r),s.closePath()}var O0=1.4,BM=.02;function kM(s=4){let e=O0,n=.1,i=new mi;i.moveTo(-1/2+n,-e/2),i.lineTo(1/2-n,-e/2),i.quadraticCurveTo(1/2,-e/2,1/2,-e/2+n),i.lineTo(1/2,e/2-n),i.quadraticCurveTo(1/2,e/2,1/2-n,e/2),i.lineTo(-1/2+n,e/2),i.quadraticCurveTo(-1/2,e/2,-1/2,e/2-n),i.lineTo(-1/2,-e/2+n),i.quadraticCurveTo(-1/2,-e/2,-1/2+n,-e/2);let r=new Do(i,s),o=r.attributes.position,a=new Float32Array(o.count*2);for(let c=0;c<o.count;c++)a[c*2]=o.getX(c)/1+.5,a[c*2+1]=o.getY(c)/e+.5;return r.setAttribute("uv",new Ft(a,2)),r}function zM(s=4,t=BM){let e=kM(s),n=e.attributes.position,i=e.attributes.uv,r=e.index.array,o=[],a=[],c=[],l=[],h=t/2;for(let x=0;x<n.count;x++)o.push(n.getX(x),n.getY(x),h),a.push(0,0,1),c.push(i.getX(x),i.getY(x));for(let x=0;x<r.length;x+=3)l.push(r[x],r[x+1],r[x+2]);let u=n.count;for(let x=0;x<n.count;x++)o.push(n.getX(x),n.getY(x),-h),a.push(0,0,-1),c.push(i.getX(x),i.getY(x)+2);for(let x=0;x<r.length;x+=3)l.push(u+r[x],u+r[x+2],u+r[x+1]);let d=[];for(let x=0;x<n.count;x++){let m=n.getX(x),g=n.getY(x);(Math.abs(m)>.4||Math.abs(g)>O0/2-.1)&&d.push([m,g])}d.sort((x,m)=>Math.atan2(x[1],x[0])-Math.atan2(m[1],m[0]));let f=o.length/3;d.forEach(([x,m],g)=>{let v=Math.hypot(x,m)||1;o.push(x,m,h,x,m,-h),a.push(x/v,m/v,0,x/v,m/v,0),c.push(-1,g/d.length,-1,g/d.length)});for(let x=0;x<d.length;x++){let m=f+x*2,g=f+(x+1)%d.length*2;l.push(m,m+1,g,g,m+1,g+1)}let p=new me;return p.setAttribute("position",new Ft(o,3)),p.setAttribute("normal",new Ft(a,3)),p.setAttribute("uv",new Ft(c,2)),p.setIndex(l),e.dispose(),p}var Rc=class{constructor(t,e=192,n={value:0}){this.max=e,this.uTime=n;let i=zM();this.shineAttr=new pi(new Float32Array(e),1),this.shineAttr.setUsage(Ds),this.atlasAttr=new pi(new Float32Array(e),1),this.fxAttr=new pi(new Float32Array(e*4),4),this.atlasAttr.setUsage(Ds),this.tintAttr=new pi(new Float32Array(e*4),4),this.fxAttr.setUsage(Ds),this.tintAttr.setUsage(Ds),i.setAttribute("atlasIndex",this.atlasAttr),i.setAttribute("cardFx",this.fxAttr),i.setAttribute("cardTint",this.tintAttr),i.setAttribute("cardShine",this.shineAttr);let r=new De({map:t,roughness:.4,metalness:.02,side:xi});r.onBeforeCompile=o=>{o.uniforms.uTime=this.uTime,o.uniforms.uCells={value:[13,5]},o.uniforms.uBack={value:52},o.uniforms.uBadge={value:53},o.vertexShader=`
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
          }`)},r.customProgramCacheKey=()=>"vct-card-v4",this.material=r,this.mesh=new bs(i,r,e),this.mesh.instanceMatrix.setUsage(Ds),this.mesh.castShadow=!0,this.mesh.receiveShadow=!1,this.mesh.frustumCulled=!1,this.mesh.count=0,this.owners=[],this._m=new Xt,this._q=new _e,this._e=new xn(0,0,0,"XYZ"),this._p=new L,this._s=new L}alloc(t){if(this.mesh.count>=this.max)return!1;let e=this.mesh.count++;return this.owners[e]=t,t.idx=e,this.write(t),!0}free(t){let e=t.idx;if(e==null||e<0||this.owners[e]!==t)return;let n=this.mesh.count-1;if(e!==n){let i=this.owners[n];this.owners[e]=i,i.idx=e,this.write(i)}this.owners[n]=null,this.mesh.count=n,t.idx=-1,this.dirty=!0}write(t){let e=t.idx;if(e==null||e<0)return;this._e.set(t.rx,t.ry,t.rz),this._q.setFromEuler(this._e),this._p.set(t.x,t.y,t.z);let n=Math.max(1e-4,t.s);this._s.set(n,n,n),this._m.compose(this._p,this._q,this._s),this.mesh.setMatrixAt(e,this._m),this.atlasAttr.array[e]=t.atlas;let i=this.fxAttr.array;i[e*4]=t.glow||0,i[e*4+1]=t.bob||0,i[e*4+2]=t.dim||0,i[e*4+3]=t.pulse||0;let r=this.tintAttr.array,o=t.tint;r[e*4]=o?o[0]:0,r[e*4+1]=o?o[1]:0,r[e*4+2]=o?o[2]:0,r[e*4+3]=(o?1:0)+(t.eaten?2:0),this.shineAttr.array[e]=t.shineAt||0,this.dirty=!0}writeAll(){for(let t=0;t<this.mesh.count;t++)this.write(this.owners[t])}flush(){this.dirty&&(this.mesh.instanceMatrix.needsUpdate=!0,this.atlasAttr.needsUpdate=!0,this.fxAttr.needsUpdate=!0,this.tintAttr.needsUpdate=!0,this.shineAttr.needsUpdate=!0,this.dirty=!1)}get count(){return this.mesh.count}dispose(){this.mesh.geometry.dispose(),this.material.dispose()}};var B0=30,ls=[{name:"cao",dpr:1.75,shadow:1024,cell:160,aa:!0},{name:"v\u1EEBa",dpr:1.5,shadow:512,cell:128,aa:!0},{name:"th\u1EA5p",dpr:1.15,shadow:0,cell:104,aa:!1}],Pc=class{constructor(t,{tier:e=0,onSlow:n}={}){this.host=t,this.tierIdx=e,this.onSlow=n,this.W=1,this.H=1,this.D=1e3,this.uTime={value:0},this.scene=new $n,this.camera=new He(B0,1,10,5e3),this.shake={x:0,y:0},this._createRenderer(),this.hemi=new Oi(16775920,6965808,2.5),this.scene.add(this.hemi),this.sun=new jn(16774112,1.35),this.scene.add(this.sun,this.sun.target),this.lamp=new As(16769452,.55,0,0),this.lampBase=.55,this.scene.add(this.lamp);let i=r=>{let o=new Ts({opacity:r});return o.depthWrite=!1,o};this.tablePlane=new ae(new gi(1,1),i(.34)),this.handPlane=new ae(new gi(1,1),i(.26));for(let r of[this.tablePlane,this.handPlane])r.receiveShadow=!0,r.renderOrder=-1,this.scene.add(r);this.handPlane.visible=!1,this.table={cx:0,cy:0,tilt:.4,n:new L(0,0,1),p:new L},this.big=document.documentElement.classList.contains("big-mode"),this.atlasCanvas=td(ls[this.tierIdx].cell,this.big),this.atlas=new Cn(this.atlasCanvas),this.atlas.colorSpace=Ce,this.atlas.anisotropy=Math.min(4,this.renderer.capabilities.getMaxAnisotropy()),this.cards=new Rc(this.atlas,192,this.uTime),this.scene.add(this.cards.mesh),this.burst=new nd(this.scene),this._applyTier(),this.busyUntil=0,this.ambient=!1,this.needs=!0,this.running=!1,this._frames=[],this._slowWindows=0,this._tick=this._tick.bind(this)}_createRenderer(){let t=ls[this.tierIdx],e=new as({antialias:t.aa,alpha:!0,powerPreference:"high-performance",premultipliedAlpha:!0});e.setClearColor(0,0),e.shadowMap.type=ns;let n=e.domElement;n.className="g3d-canvas",n.setAttribute("aria-hidden","true"),n.addEventListener("webglcontextlost",i=>{i.preventDefault(),this.lost=!0,this.onSlow&&this.onSlow("lost")}),this.host.appendChild(n),this.renderer=e}_applyTier(){let t=ls[this.tierIdx];this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,t.dpr)),this.renderer.shadowMap.enabled=t.shadow>0,this.sun.castShadow=t.shadow>0,t.shadow&&(this.sun.shadow.mapSize.set(t.shadow,t.shadow),this.sun.shadow.radius=6,this.sun.shadow.blurSamples=10,this.sun.shadow.bias=-5e-4,this.sun.shadow.map&&(this.sun.shadow.map.dispose(),this.sun.shadow.map=null)),this.tablePlane.visible=t.shadow>0,this.cards.material.needsUpdate=!0,this.resize(this.W,this.H,!0)}degrade(){return this.tierIdx>=ls.length-1?!1:(this.tierIdx++,this._applyTier(),this.redrawAtlas(),!0)}resize(t,e,n){if(t=Math.max(1,Math.round(t)),e=Math.max(1,Math.round(e)),!n&&t===this.W&&e===this.H)return;this.W=t,this.H=e,this.renderer.setSize(t,e,!1),this.D=e/2/Math.tan(Ns.degToRad(B0/2));let i=this.camera;i.aspect=t/e,i.near=this.D*.55,i.far=this.D*1.45,i.position.set(this.shake.x,this.shake.y,this.D),i.updateProjectionMatrix();let r=Math.max(t,e);this.sun.position.set(-.22*r,.62*r,this.D*.9),this.sun.target.position.set(0,0,0);let o=this.sun.shadow.camera;o.left=-r*.75,o.right=r*.75,o.top=r*.75,o.bottom=-r*.75,o.near=1,o.far=this.D*3,o.updateProjectionMatrix(),this.burst.setScale(Math.min(t,e)),this.needs=!0}flat(t,e,n=0,i=new L){let r=(this.D-n)/this.D;return i.set((t-this.W/2)*r,(this.H/2-e)*r,n)}onTable(t,e,n=0,i=new L){let r=this.table,o=new L(0,0,this.D),a=new L(t-this.W/2,this.H/2-e,0).sub(o),c=a.dot(r.n),l=Math.abs(c)<1e-6?1:(r.p.clone().sub(o).dot(r.n)+n)/c;return i.copy(o).addScaledVector(a,l)}sizeAt(t,e){return t*(this.D-e)/this.D}setTable(t,e,n,i,r){let o=this.table;o.tilt=r,o.p.set(t-this.W/2,this.H/2-e,0),o.n.set(0,Math.sin(r),Math.cos(r)),this.tablePlane.position.copy(o.p),this.tablePlane.rotation.set(-r,0,0),this.tablePlane.scale.set(n*1.25,i*1.4,1),this.lamp.position.copy(o.p).addScaledVector(o.n,this.D*.45),this.needs=!0}setHand(t,e,n,i){if(!n){this.handPlane.visible=!1;return}this.handPlane.visible=ls[this.tierIdx].shadow>0,this.flat(t,e,-14,this.handPlane.position),this.handPlane.scale.set(n*1.1,i*1.5,1),this.needs=!0}keepAlive(t){this.busyUntil=Math.max(this.busyUntil,performance.now()+t),this.start()}requestRender(){this.needs=!0,this.start()}start(){this.running||this.lost||(this.running=!0,this._last=0,this._gsap.ticker.add(this._tick))}stop(){this.running&&(this.running=!1,this._gsap.ticker.remove(this._tick))}useTicker(t){this._gsap=t}_tick(t){let e=performance.now(),n=this.isBusy&&this.isBusy()||e<this.busyUntil||this.burst.alive,i=this.ambient&&!this.noAmbient&&(!this._lastAmbient||e-this._lastAmbient>31);if(!n&&!i&&!this.needs){(!this.ambient||this.noAmbient)&&this.stop();return}i&&(n||(this._ambSlow=e-this._lastAmbient>60&&e-this._lastAmbient<400?(this._ambSlow||0)+1:0,this._ambSlow>12&&(this.noAmbient=!0)),this._lastAmbient=e),n?this._watch(e):this._prevNow=0,this.uTime.value=t,this.onFrame&&this.onFrame(n),this.burst.update(e),this.cards.flush(),this.renderer.render(this.scene,this.camera),this.needs=!1}_watch(t){let e=this._frames;if(this._prevNow&&t-this._prevNow<400&&e.push(t-this._prevNow),this._prevNow=t,e.length<45)return;e.sort((i,r)=>i-r);let n=e[e.length>>1];e.length=0,n>31?++this._slowWindows>=2&&(this._slowWindows=0,!this.degrade()&&this.onSlow&&this.onSlow("slow")):this._slowWindows=0}redrawAtlas(){let t=td(ls[this.tierIdx].cell,this.big),e=this.atlasCanvas.getContext("2d");(t.width!==this.atlasCanvas.width||t.height!==this.atlasCanvas.height)&&(this.atlasCanvas.width=t.width,this.atlasCanvas.height=t.height,this.atlas.dispose()),e.clearRect(0,0,this.atlasCanvas.width,this.atlasCanvas.height),e.drawImage(t,0,0),this.atlas.needsUpdate=!0,this.requestRender()}dispose(){this.stop(),this.cards.dispose(),this.atlas.dispose(),this.burst.dispose(),this.renderer.dispose(),this.renderer.domElement.remove()}},nd=class{constructor(t,e=260){this.max=e,this.pos=new Float32Array(e*3),this.col=new Float32Array(e*3),this.vel=new Float32Array(e*3);let n=new me;n.setAttribute("position",new We(this.pos,3)),n.setAttribute("color",new We(this.col,3));let i=document.createElement("canvas");i.width=i.height=64;let r=i.getContext("2d"),o=r.createRadialGradient(32,32,0,32,32,32);o.addColorStop(0,"rgba(255,255,240,1)"),o.addColorStop(.25,"rgba(255,220,120,.9)"),o.addColorStop(1,"rgba(255,180,40,0)"),r.fillStyle=o,r.fillRect(0,0,64,64),this.tex=new Cn(i),this.mat=new Ui({size:14,map:this.tex,vertexColors:!0,transparent:!0,depthWrite:!1,blending:Rs,sizeAttenuation:!0}),this.points=new Ki(n,this.mat),this.points.frustumCulled=!1,this.points.visible=!1,this.points.renderOrder=5,t.add(this.points),this.alive=!1,this.scale=600}setScale(t){this.scale=t,this.mat.size=Math.max(9,t*.03)}fire(t,e=140,n={}){e=Math.min(e,this.max);let i=this.scale;this.kind=n.ring?"ring":"burst";for(let r=0;r<this.max;r++){let o=r<e,a=Math.random()*Math.PI*2,c=.35+Math.random()*.9,l=i*(.35+Math.random()*.75);this.pos.set(o?[t.x,t.y,t.z+10]:[0,0,-1e5],r*3),n.ring?this.vel.set([Math.cos(a)*i*1.25,Math.sin(a)*i*.8,(Math.random()-.3)*i*.25],r*3):this.vel.set([Math.cos(a)*l*.9,Math.sin(a)*l*.6+c*i*.7,(Math.random()*.8+.2)*i*.6],r*3);let h=Math.random();n.red?this.col.set([1,.25+h*.35,.12+h*.1],r*3):this.col.set([1,.72+h*.25,.25+h*.35],r*3)}this.n=e,this.t0=performance.now(),this.prev=this.t0,this.alive=!0,this.points.visible=!0,this.mat.opacity=1,this.points.geometry.attributes.color.needsUpdate=!0}update(t){if(!this.alive)return;let e=Math.min(.05,(t-this.prev)/1e3);this.prev=t;let n=(t-this.t0)/1e3,i=this.kind==="ring",r=i?0:this.scale*1.6,o=i?.93:.985;for(let c=0;c<this.n;c++){let l=c*3;this.vel[l+1]-=r*e,this.vel[l]*=o,this.vel[l+2]*=.97,i&&(this.vel[l+1]*=o),this.pos[l]+=this.vel[l]*e,this.pos[l+1]+=this.vel[l+1]*e,this.pos[l+2]+=this.vel[l+2]*e}this.points.geometry.attributes.position.needsUpdate=!0;let a=i?.75:1.4;this.mat.opacity=Math.max(0,1-Math.max(0,n-a/2)/(a/2)),n>a&&(this.alive=!1,this.points.visible=!1)}dispose(){this.points.geometry.dispose(),this.mat.dispose(),this.tex.dispose()}};var VM={reveal:1,meld:1,eaten:1},k0={pile:1,old:1},GM=220;function z0(s,t,e={}){let n=[],i=s;if(e.deal){for(let l of s.keys())n.push({type:"gather",key:l});i=new Map}let r=[];for(let l of t)l.zone==="seat"&&l.seat&&!r.includes(l.seat)&&r.push(l.seat);let o=r.length+1,a=new Set,c=0;for(let l of t){a.add(l.key);let h=i.get(l.key);if(h)h.zone==="hand"&&l.zone!=="hand"?n.push({type:"play",key:l.key,from:null,delay:l.delay||0}):h.zone!==l.zone&&!(k0[h.zone]&&k0[l.zone])?n.push({type:"toss",key:l.key,toHand:l.zone==="hand",delay:(l.order||0)*40}):n.push({type:"move",key:l.key,zoneChanged:h.zone!==l.zone});else if(e.deal&&(l.zone==="hand"||l.zone==="seat")){let u=l.zone==="hand"?0:r.indexOf(l.seat)+1;n.push({type:"deal",key:l.key,delay:Math.min(1500,(l.order*o+u)*62)})}else(l.zone==="pile"||l.zone==="pond")&&l.from?n.push({type:"play",key:l.key,from:l.from,delay:l.delay||0}):l.zone==="hand"?n.push({type:"draw",key:l.key,from:"stock",delay:0}):l.zone==="seat"?n.push({type:"draw",key:l.key,from:"deck",delay:0}):l.zone==="board"?n.push({type:"draw",key:l.key,from:"deck",delay:c++*GM}):VM[l.zone]?n.push({type:"reveal",key:l.key,from:l.seat||null,delay:(l.order||0)*55}):n.push({type:"appear",key:l.key})}if(!e.deal){let l=0;for(let[h,u]of s)a.has(h)||(e.clearTo&&(u.zone==="pile"||u.zone==="old")?n.push({type:"clear",key:h,to:e.clearTo,delay:l++*35}):n.push({type:"remove",key:h}))}return n}var id=Ns.degToRad,Fs=(s,t,e)=>s+(t-s)*e,HM=14,Xe={deal:.74,dealScale:.6,play:.44,lift:.13,land:.34,hover:.22,move:.42,handMove:.24,clear:.52,remove:.3,reveal:.5,win:1.7},WM={old:1.5,pile:8,stock:2,pond:3,meld:3,eaten:4,seat:3,reveal:3,board:4},XM=(s,t)=>!s&&!t||s&&t&&s[0]===t[0]&&s[1]===t[1]&&s[2]===t[2],Ic=class{constructor(t,e){this.scene=t,this.gsap=e,this.cards=new Map,this.retired=new Set,this.active=new Set,this.hoverKey=null,this.snap=null,this.uid=0,t.isBusy=()=>this.active.size>0,t.onFrame=n=>this._frame(n)}sync(t,e={}){if(!t)return;let n=this.scene;this.snap=t,n.resize(t.W,t.H),n.setTable(t.table.x,t.table.y,t.table.w,t.table.h,id(t.table.tiltDeg+(t.table.flat?0:HM))),t.hand&&!t.table.flat?n.setHand(t.hand.x,t.hand.y,t.hand.w,t.hand.h):n.setHand(0,0,0,0);let i=new Map(t.items.map(c=>[c.key,c])),r=new Map([...this.cards].map(([c,l])=>[c,{zone:l.zone}])),o=z0(r,t.items,e);for(let c of o){let l=i.get(c.key);switch(c.type){case"gather":this._gather(this.cards.get(c.key));break;case"deal":this._deal(l,c.delay);break;case"play":this._play(l,c.from,c.delay,e.chop);break;case"reveal":this._reveal(l,c.from,c.delay);break;case"draw":this._draw(l,c.from,c.delay);break;case"toss":this._toss(this.cards.get(c.key),l,c.delay);break;case"appear":this._appear(l);break;case"move":this._move(this.cards.get(c.key),l);break;case"clear":this._clear(this.cards.get(c.key),c.to,c.delay);break;case"remove":this._remove(this.cards.get(c.key));break;default:break}}for(let[c,l]of this.cards){let h=i.get(c);h&&(l.item=h,(!XM(l.tint,h.tint)||!!l.eaten!=!!h.eaten)&&(l.tint=h.tint,l.eaten=h.eaten,n.cards.dirty=!0))}for(let c of e.flights||[])this.flight(c.from,c.to,c.delay||0);e.deal&&this._deckStack();let a=!1;for(let[c,l]of this.cards){let h=i.get(c);if(!h)continue;let u=this._fx(h);(u.pulse||u.bob)&&(a=!0),(l.glow!==u.glow||l.dim!==u.dim||l.bob!==u.bob)&&this._tween(l,"fx",{glow:u.glow,dim:u.dim,bob:u.bob,duration:.22,ease:"power2.out"}),l.pulse=u.pulse}n.ambient=a,n.requestRender()}hover(t){if(t===this.hoverKey)return;let e=this.hoverKey;this.hoverKey=t;for(let n of[e,t]){let i=n&&this.cards.get(n),r=i&&this.snap&&this.snap.items.find(o=>o.key===n);if(i&&r&&r.zone==="hand"&&(!this._busyCard(i)||i.tw.pos.sliding)){let o=this._target(r);this._slide(i,o,Xe.hover)}}}win(t){let e=this.scene,n=[...this.cards.values()].filter(l=>l.zone==="pile");n.length||(n=[...this.cards.values()].filter(l=>l.zone==="meld"&&l.item&&l.item.seat===t).slice(0,12)),n.length||(n=[...this.cards.values()].filter(l=>l.item&&l.item.highlight&&l.zone!=="hand")),!n.length&&t==="hand"&&(n=[...this.cards.values()].filter(l=>l.zone==="hand")),n.forEach((l,h)=>{let u=l.item?this._target(l.item):{x:l.x,y:l.y,z:l.z,rx:l.rx,ry:l.ry,s:l.s,rz:l.rz};this._timeline(l,"pos",{delay:h*.05}).to(l,{z:u.z+130,s:u.s*1.3,duration:Xe.win*.55,ease:"elastic.out(1, 0.55)"},0).to(l,{x:u.x,y:u.y,rx:u.rx,ry:u.ry,duration:.25,ease:"power2.out"},0).to(l,{rz:u.rz+Math.PI*4,duration:Xe.win*.8,ease:"power3.out"},0).to(l,{z:u.z,s:u.s,duration:Xe.win*.25,ease:"power3.in"},Xe.win*.75).add(()=>{l.rz=u.rz,h===n.length-1&&this._impact(l,.6)})});let i=e.camera,r=this.gsap.timeline({onUpdate:()=>i.updateProjectionMatrix()});r.to(i,{zoom:1.035,duration:.42,ease:"power2.out"}).to(i,{zoom:1,duration:1,ease:"elastic.out(1, 0.5)"}),this._track(r);let o=t&&this.snap&&this.snap.anchors[t]||this.snap&&this.snap.table||{x:e.W/2,y:e.H/2},a=n.length?new L(n[0].x,n[0].y,n[0].z):e.onTable(o.x,o.y,20);e.burst.fire(a,240);let c=this.gsap.ticker.time+.25;n.forEach((l,h)=>{l.shineAt=c+h*.07}),e.cards.dirty=!0,this.lampFlash(2.2,1.5),e.keepAlive(1900+n.length*70),e.requestRender()}lampFlash(t,e,n){let i=this.scene,r=i.lamp;if(!r)return;n&&r.color.set(n);let o=this.gsap.timeline({onComplete:()=>r.color.set(16769452)});o.to(r,{intensity:t,duration:e*.18,ease:"power2.out"}).to(r,{intensity:i.lampBase,duration:e*.82,ease:"power2.inOut"}),this._track(o)}lose(t,e=8){let n=o=>o.item&&(!this._busyCard(o)||o.tw.pos.sliding),i=[...this.cards.values()].filter(o=>o.zone==="hand"&&n(o));if(!i.length&&t&&(i=[...this.cards.values()].filter(o=>o.item&&o.item.seat===t&&o.card&&n(o))),[...this.cards.values()].some(o=>o.item&&o.card&&(o.zone==="hand"||o.item.seat===t)&&!n(o))&&e>0){setTimeout(()=>this.lose(t,e-1),250);return}i.forEach((o,a)=>{let c=this._target(o.item),l=this._fx(o.item).dim,h=Math.max(14,c.s*.4);this._timeline(o,"pos",{delay:a*.04}).to(o,{x:c.x,y:c.y-h,z:c.z,rx:c.rx-.7,rz:c.rz+(a%2?-.16:.16),s:c.s,dim:1,duration:.6,ease:"bounce.out"}).to(o,{...c,dim:l,duration:.6,ease:"power2.inOut"},"+=1.1")}),this.scene.requestRender()}chop(){let t=this.scene,e=[...this.cards.values()].filter(c=>c.zone==="pile");if(e.length){let c=e[Math.floor(e.length/2)];setTimeout(()=>t.burst.fire(new L(c.x,c.y,c.z),220,{ring:!0,red:!0}),60)}this.lampFlash(2.2,.9,16742986),t.keepAlive(1200);let n=this.scene.shake,i=this.scene.camera,r=this.gsap.timeline({onUpdate:()=>{i.position.x=n.x,i.position.y=n.y}}),o=9;for(let c=0;c<o;c++)r.to(n,{x:(c%2?-1:1)*(12+Math.random()*8)*(1-c/o),y:(Math.random()-.5)*26*(1-c/o),duration:.045,ease:"none"});r.to(n,{x:0,y:0,duration:.06}),this._track(r);let a=this.gsap.timeline({onUpdate:()=>i.updateProjectionMatrix()});a.to(i,{zoom:1.05,duration:.09,ease:"power3.out"}).to(i,{zoom:1,duration:.7,ease:"elastic.out(1, 0.45)"}),this._track(a)}_impact(t,e){let n=this.gsap.ticker.time;if(!(n-(this.hitAt||-1)<.18)){this.hitAt=n;for(let i of this.cards.values()){if(i===t||!i.item||i.zone!=="pile"&&i.zone!=="old"&&i.zone!=="pond"||this._busyCard(i))continue;let r=this._target(i.item),o=this._timeline(i,"pos");o.sliding=!0,o.to(i,{z:r.z+16+22*e,rz:r.rz+(Math.random()-.5)*.3*e,duration:.1,ease:"power2.out"}).to(i,{...r,duration:.24,ease:"bounce.out"})}this.onImpact&&t.item&&this.onImpact(t.item,e)}}_deal(t,e){let n=this._target(t),i=this._create(t,this._fromAnchor("deck",n.s*.3,!0,6+Math.random()*3));i.rz+=(Math.random()-.5)*.9,this._fly(i,n,{delay:e/1e3,duration:Xe.deal,ease:"power2.out",arc:n.s*1.7,turns:Math.random()<.5?1:-1,scaleEase:"back.out(1.5)",scaleDuration:Xe.dealScale})}_play(t,e,n,i){let r=this._target(t),o=this.cards.get(t.key),a=!!o;o||(o=this._create(t,this._fromAnchor(e,r.s*.55,!0,10))),o.zone=t.zone,this._fly(o,r,{delay:(n||0)/1e3+(a?0:.04),lift:a?40:0,duration:Xe.play*(i?1.05:1),ease:"power1.in",arc:r.s*(i?3.6:2.6),wobble:.5,turns:this._turn(t),bump:i?1.24:1.13,flash:!0,impact:i?.9:.35})}_turn(t){return(t.order===0||!this.turnDir)&&(this.turnDir=Math.random()<.5?1:-1),this.turnDir}_reveal(t,e,n){let i=this._target(t),r=this._create(t,this._fromAnchor(e,i.s*.6,!0,6));this._fly(r,i,{delay:n/1e3,duration:Xe.reveal,ease:"power2.out",arc:i.s*.8})}_draw(t,e,n){let i=this._target(t),r=this._create(t,this._fromAnchor(this.snap&&this.snap.anchors[e]?e:"deck",i.s*.55,!0,8));n&&(r.s=1e-4),this._fly(r,i,{delay:(n||0)/1e3,duration:Xe.deal,ease:"power2.out",arc:i.s*1.3,wobble:.3,scaleEase:"back.out(1.4)",scaleDuration:Xe.dealScale})}_toss(t,e,n){if(!t){this._appear(e);return}t.zone=e.zone,t.item=e;let i=this._target(e);this._fly(t,i,{delay:(n||0)/1e3,lift:14,duration:Xe.play,ease:"power1.inOut",arc:Math.max(i.s,t.s)*2.4,wobble:.4,turns:1,bump:1.15,flash:!0})}flight(t,e,n){let i=this.snap,r=i&&i.anchors[e];if(!r)return;let o=this._fromAnchor(t,this.scene.sizeAt(46,8),!0,8),a=this._create({key:"FLY:"+this.uid++,card:null,zone:"deck"},o);this._retire(a);let c=this.scene.onTable(r.x,r.y,16);this._fly(a,{x:c.x,y:c.y,z:c.z,rx:o.rx,ry:Math.PI,rz:(Math.random()-.5)*.8,s:o.s*.55},{delay:(n||0)/1e3,duration:Xe.deal*.8,ease:"power2.inOut",arc:o.s*1.2}).to(a,{s:1e-4,duration:.12,ease:"power2.in"}).add(()=>this._free(a))}_appear(t){let e=this._target(t),n=this._create(t,{...e,s:1e-4});this._tween(n,"pos",{s:e.s,duration:.32,ease:"back.out(1.6)"})}_move(t,e){if(!t)return;t.zone=e.zone,t.item=e;let n=this._target(e);this._busyCard(t)&&!t.tw.pos.sliding||Math.abs(t.x-n.x)+Math.abs(t.y-n.y)+Math.abs(t.z-n.z)+Math.abs(t.s-n.s)*2+(Math.abs(t.rx-n.rx)+Math.abs(t.ry-n.ry)+Math.abs(t.rz-n.rz))*40<.5||this._slide(t,n,e.zone==="hand"?Xe.handMove:Xe.move)}_slide(t,e,n){this._tween(t,"pos",{...e,duration:n,ease:"power2.out"}).sliding=!0}_settle(t){this.cards.get(t.key)===t&&t.item&&this._move(t,t.item)}_clear(t,e,n){if(!t)return;this._retire(t);let i=this.snap&&this.snap.anchors[e]||null,r=i?this.scene.onTable(i.x,i.y,14):new L(t.x,t.y,t.z);this._timeline(t,"pos",{delay:n/1e3,onComplete:()=>this._free(t)}).to(t,{z:t.z+60,rz:t.rz+(Math.random()-.5)*.8,duration:.16,ease:"power2.out"}).to(t,{x:r.x,y:r.y,z:r.z,s:t.s*.22,rz:t.rz+(Math.random()<.5?-1:1)*Math.PI*1.5,duration:Xe.clear,ease:"power2.in"}).to(t,{s:1e-4,duration:.08})}_remove(t){t&&(this._retire(t),this._tween(t,"pos",{s:1e-4,z:t.z+8,duration:Xe.remove,ease:"power2.in",onComplete:()=>this._free(t)}))}_gather(t){if(!t)return;this._retire(t);let e=this.snap&&this.snap.anchors.deck,n=e?this.scene.onTable(e.x,e.y,4):new L(t.x,t.y,t.z);this._timeline(t,"pos",{delay:Math.random()*.12,onComplete:()=>this._free(t)}).to(t,{x:n.x,y:n.y,z:n.z,s:t.s*.3,ry:Math.PI,rx:-this.scene.table.tilt,duration:.42,ease:"power2.in"}).to(t,{s:1e-4,duration:.08})}_deckStack(){let t=this.snap&&this.snap.anchors.deck;if(!t)return;let e=Math.min(1.6,Math.max(.6,this.snap.items.length*.05));for(let n=0;n<6;n++){let i=this.scene.onTable(t.x,t.y,2+n*1.6),r=this._create({key:"DECK:"+this.uid++,card:null,zone:"deck"},{x:i.x+n*.6,y:i.y+n*.8,z:i.z,rx:-this.scene.table.tilt,ry:Math.PI,rz:n%2?.03:-.02,s:1e-4});this._retire(r);let o=this.scene.sizeAt(46,i.z);this._timeline(r,"pos",{onComplete:()=>this._free(r)}).to(r,{s:o,duration:.2,ease:"power2.out",delay:n*.02}).to(r,{s:1e-4,z:r.z+12,duration:.16,ease:"power2.in"},.15+e*(5-n)/6)}}_fly(t,e,n){let i=this._timeline(t,"pos",{delay:n.delay||0});n.lift&&i.to(t,{z:t.z+n.lift,duration:Xe.lift,ease:"power2.out"});let r={},o={t:0},a=n.wobble?(Math.random()-.5)*n.wobble:0,c=(Math.random()-.5)*.5,l=(n.turns||0)*Math.PI*2;return i.add(()=>{Object.assign(r,{x:t.x,y:t.y,z:t.z,rx:t.rx,ry:t.ry,rz:t.rz,s:t.s}),Math.abs(r.ry-e.ry)>Math.PI&&(r.ry+=r.ry>e.ry?-Math.PI*2:Math.PI*2)}),i.to(o,{t:1,duration:n.duration,ease:n.ease,onUpdate:()=>{let h=o.t,u=Math.sin(h*Math.PI);t.x=Fs(r.x,e.x,h),t.y=Fs(r.y,e.y,h),t.z=Fs(r.z,e.z,h)+u*(n.arc||0),t.rx=Fs(r.rx,e.rx,h)+u*-.32*(n.arc?1:0),t.ry=Fs(r.ry,e.ry,h)+u*a,t.rz=Fs(r.rz,e.rz,h)+u*c-l*(1-h),n.scaleEase||(t.s=Fs(r.s,e.s,h))}}),n.scaleEase&&i.fromTo(t,{s:t.s},{s:e.s,duration:n.scaleDuration||n.duration,ease:n.scaleEase,immediateRender:!1},"<"),n.impact&&i.add(()=>this._impact(t,n.impact)),n.bump&&i.to(t,{s:e.s*n.bump,z:e.z+e.s*(n.bump-1)*2,duration:Xe.land*.35,ease:"power2.out"}).to(t,{s:e.s,z:e.z,duration:Xe.land*.65,ease:"bounce.out"}),n.flash&&i.fromTo(t,{glow:1},{glow:()=>this._fx(t.item||{}).glow,duration:.8,ease:"power2.out"},"<"),i}_target(t){let e=this.scene,n=!!t.card;if(t.zone==="hand"){let o=this.hoverKey===t.key,a=t.order*3+(t.selected?12:0)+(o?22:0),c=e.flat(t.x,t.y-(o?11:0),a);return{x:c.x,y:c.y,z:c.z,rx:o?.16:0,ry:0,rz:-id(t.rot),s:e.sizeAt(t.w,a)}}let i=(WM[t.zone]||3)+t.order*(t.zone==="stock"?1.6:2.5),r=e.onTable(t.x,t.y,i);return{x:r.x,y:r.y,z:r.z,rx:-e.table.tilt,ry:n?0:Math.PI,rz:(n?-1:1)*id(t.rot),s:e.sizeAt(t.w,r.z)}}_fx(t){let e=this.snap||{},n=t.zone==="hand"&&e.myTurn&&e.hasPlay&&!t.unplayable&&!t.selected;return{glow:t.selected?1:t.highlight?.9:n?.4:0,pulse:t.highlight||n?1:0,bob:t.highlight?1:n?.5:0,dim:t.unplayable?1:0}}_fromAnchor(t,e,n,i){let r=this.scene,o=t&&this.snap&&this.snap.anchors[t]||this.snap&&this.snap.anchors.deck||{x:r.W/2,y:r.H/3},a=r.onTable(o.x,o.y,i||4);return{x:a.x,y:a.y,z:a.z,rx:-r.table.tilt,ry:n?Math.PI:0,rz:0,s:e}}_create(t,e){let n={key:t.key,card:t.card,zone:t.zone,item:t,atlas:t.card?F0(t.card):52,tint:t.tint||null,eaten:!!t.eaten,x:0,y:0,z:0,rx:0,ry:0,rz:0,s:1,glow:0,bob:0,dim:0,pulse:0,idx:-1,tw:{},...e};return this.scene.cards.alloc(n)&&t.zone!=="deck"&&this.cards.set(t.key,n),n}_retire(t){this.cards.get(t.key)===t&&this.cards.delete(t.key),t.retiredAs=this.uid++,this.retired.add(t)}_free(t){for(let e in t.tw)t.tw[e]&&t.tw[e].kill();this.retired.delete(t),this.cards.get(t.key)===t&&this.cards.delete(t.key),this.scene.cards.free(t),this.scene.requestRender()}_busyCard(t){return!!(t.tw.pos&&this.active.has(t.tw.pos))}_tween(t,e,n){t.tw[e]&&t.tw[e].kill();let i=this.gsap.to(t,n);return t.tw[e]=i,this._track(i,e==="pos"?t:null)}_timeline(t,e,n={}){t.tw[e]&&t.tw[e].kill();let i=this.gsap.timeline(n);return t.tw[e]=i,this._track(i,e==="pos"?t:null)}_track(t,e){this.active.add(t);let n=()=>{this.active.delete(t),this.scene.requestRender()},i=t.eventCallback("onComplete");return t.eventCallback("onComplete",()=>{i&&i(),n(),e&&e.tw.pos===t&&this._settle(e)}),t.eventCallback("onInterrupt",n),this.scene.start(),t}_frame(t){if(!t&&!this.scene.cards.dirty)return;let e=this.scene.cards;for(let n of this.cards.values())e.write(n);for(let n of this.retired)e.write(n)}debug(){return{cards:this.cards.size,retired:this.retired.size,instances:this.scene.cards.count,active:this.active.size,tier:this.scene.tierIdx,list:[...this.cards.values()].map(t=>({key:t.key,zone:t.zone,x:Math.round(t.x),y:Math.round(t.y),z:Math.round(t.z),s:Math.round(t.s),idx:t.idx})),gpu:(()=>{let t=this.scene.cards,e=(n,i,r)=>Array.from(n.array.slice(i*r,i*r+r),o=>Math.round(o*100)/100);return Array.from({length:t.count},(n,i)=>({i,atlas:t.atlasAttr.array[i],fx:e(t.fxAttr,i,4),tint:e(t.tintAttr,i,4),m:e(t.mesh.instanceMatrix,i,16).filter((r,o)=>o>=12&&o<15)}))})()}}clearAll(){for(let t of[...this.cards.values(),...this.retired])this._free(t);this.cards.clear(),this.retired.clear()}};function qM(s,t){if(t.has(s))return t.get(s);let e=0,n=getComputedStyle(s).transform;if(n&&n!=="none"){let i=n.match(/matrix(3d)?\(([^)]+)\)/);if(i){let r=i[2].split(",").map(Number);e=Math.atan2(r[1],r[0])*180/Math.PI}}return t.set(s,e),e}function YM(s,t,e){let n=0;for(let i=s;i&&i!==t;i=i.parentElement)n+=qM(i,e);return n}var Lc=(s,t)=>({x:s.left+s.width/2-t.left,y:s.top+s.height/2-t.top}),ZM=[[".my-panel, .xd-me","hand"],[".xd-seat, .xd-dcards","xd"],[".pk-board","board"],[".pile-cur","pile"],[".pile-old","old"],[".seat-cards.reveal","reveal"],[".ph-stock","stock"],[".ph-row.disc","pond"],[".ph-melds","meld"],[".ph-eaten","eaten"],[".seat-cards","seat"]];function $M(s){if(!s)return null;s=s.trim();let t,e,n,i=s.match(/^#([0-9a-f]{6})$/i);if(i){let o=parseInt(i[1],16);t=o>>16,e=o>>8&255,n=o&255}else{let o=s.match(/rgba?\(([^)]+)\)/);if(!o)return null;[t,e,n]=o[1].split(",").map(Number)}let r=o=>(o/=255,o<=.04045?o/12.92:((o+.055)/1.055)**2.4);return[r(t),r(e),r(n)]}function V0(s){let t=s.querySelector(".ct-wrap, .xd-layout"),e=s.querySelector(".ct-felt, .xd-felt");if(!t||!e)return null;let n=e.hasAttribute("data-g3d-flat"),i=s.getBoundingClientRect(),r=new Map,o=new Map,a=e.getBoundingClientRect(),c=parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--table-tilt"))||0,l=document.body.classList.contains("lite"),h={W:i.width,H:i.height,table:{...Lc(a,i),w:a.width,h:a.height,tiltDeg:l||n?0:c,flat:n},hand:null,anchors:{},items:[],myTurn:!!s.querySelector(".my-panel.active"),hasPlay:!!s.querySelector(".pile-cur")},u=s.querySelector(".my-panel .hand-fan, .my-panel .hole, .xd-me .xd-hand");if(u){let x=u.getBoundingClientRect();h.hand={...Lc(x,i),w:x.width,h:x.height}}for(let x of s.querySelectorAll("[data-anchor]")){let m=x.dataset.anchor,g=m.startsWith("seat-")&&x.querySelector(".seat-av")||x;h.anchors[m]=Lc(g.getBoundingClientRect(),i)}let d=!!s.querySelector(".ph-stock.can"),f={},p=s.querySelectorAll(".ct-table .playing-card, .my-panel .hand-fan .playing-card, .my-panel .hole .playing-card, .xd-hand .playing-card");for(let x of p){if(x.closest(".deck"))continue;let m="table",g=null;for(let[N,R]of ZM)if(g=x.closest(N),g){m=R;break}let v=x.closest('[data-anchor^="seat-"]'),w=!v&&x.closest('[data-key^="pond-"]'),S=v?v.dataset.anchor:w?"seat-"+w.dataset.key.slice(5):null,M=x.classList.contains("back")?null:x.dataset.card||null;m==="xd"&&(m=M?"reveal":"seat");let y=m+"|"+(S||""),_=(f[y]=(f[y]||0)+1)-1,b=M||`B:${S||m}:${x.dataset.key||_}`,C=x.matches(".g0,.g1,.g2,.g3")?x:x.closest(".ph-row.meld"),A=null;C&&(o.has(C)||o.set(C,$M(getComputedStyle(C).getPropertyValue("--mc"))),A=o.get(C));let I=x.getBoundingClientRect();h.items.push({key:b,card:M,zone:m,seat:S,order:_,...Lc(I,i),w:x.offsetWidth,h:x.offsetHeight,rot:YM(x,t,r),selected:x.classList.contains("selected"),highlight:x.classList.contains("highlight")||m==="stock"&&d&&!x.nextElementSibling?.classList.contains("playing-card"),unplayable:x.classList.contains("unplayable")||!!x.closest(".seat.folded"),eaten:x.classList.contains("ph-ate")||m==="eaten",tint:A,from:x.dataset.flipFrom||null,delay:Number(x.dataset.flipDelay||0)})}return h}var ta=new L;function Bn(s,t,e,n,i,r){let o=2*Math.PI*i/4,a=Math.max(r-2*i,0),c=Math.PI/4;ta.copy(t),ta[n]=0,ta.normalize();let l=.5*o/(o+a),h=1-ta.angleTo(s)/c;return Math.sign(ta[e])===1?h*l:a/(o+a)+l+l*(1-h)}var Dc=class s extends pn{constructor(t=1,e=1,n=1,i=2,r=.1){let o=i*2+1;if(r=Math.min(t/2,e/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:i,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let c=new L,l=new L,h=new L(t,e,n).divideScalar(2).subScalar(r),u=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,p=u.length/6,x=new L,m=.5/o;for(let g=0,v=0;g<u.length;g+=3,v+=2)switch(c.fromArray(u,g),l.copy(c),l.x-=Math.sign(l.x)*m,l.y-=Math.sign(l.y)*m,l.z-=Math.sign(l.z)*m,l.normalize(),u[g+0]=h.x*Math.sign(c.x)+l.x*r,u[g+1]=h.y*Math.sign(c.y)+l.y*r,u[g+2]=h.z*Math.sign(c.z)+l.z*r,d[g+0]=l.x,d[g+1]=l.y,d[g+2]=l.z,Math.floor(g/p)){case 0:x.set(1,0,0),f[v+0]=Bn(x,l,"z","y",r,n),f[v+1]=1-Bn(x,l,"y","z",r,e);break;case 1:x.set(-1,0,0),f[v+0]=1-Bn(x,l,"z","y",r,n),f[v+1]=1-Bn(x,l,"y","z",r,e);break;case 2:x.set(0,1,0),f[v+0]=1-Bn(x,l,"x","z",r,t),f[v+1]=Bn(x,l,"z","x",r,n);break;case 3:x.set(0,-1,0),f[v+0]=1-Bn(x,l,"x","z",r,t),f[v+1]=1-Bn(x,l,"z","x",r,n);break;case 4:x.set(0,0,1),f[v+0]=1-Bn(x,l,"x","y",r,t),f[v+1]=1-Bn(x,l,"y","x",r,e);break;case 5:x.set(0,0,-1),f[v+0]=Bn(x,l,"x","y",r,t),f[v+1]=1-Bn(x,l,"y","x",r,e);break}}static fromJSON(t){return new s(t.width,t.height,t.depth,t.segments,t.radius)}};var H0=[1,6,2,5,3,4],JM=[[[1,0,0],[0,1,0],[0,0,1]],[[-1,0,0],[0,1,0],[0,0,-1]],[[0,0,-1],[0,1,0],[1,0,0]],[[0,0,1],[0,1,0],[-1,0,0]],[[1,0,0],[0,0,-1],[0,1,0]],[[1,0,0],[0,0,1],[0,-1,0]]],KM={1:[4],2:[0,8],3:[0,4,8],4:[0,2,6,8],5:[0,2,4,6,8],6:[0,2,3,5,6,8]},G0=30;function QM(s,t=0){let e=Math.max(0,H0.indexOf(s)),[n,i,r]=JM[e],o=new Xt().set(n[0],n[1],n[2],0,i[0],i[1],i[2],0,r[0],r[1],r[2],0,0,0,0,1),a=new _e().setFromRotationMatrix(o);return new _e().setFromAxisAngle(new L(0,0,1),t).multiply(a)}function jM(s,t=3.4){let e=[[.4,1],[.68,.34],[.84,.1]];if(s<e[0][0]){let i=s/e[0][0];return t*(1-i*i)}for(let i=1;i<e.length;i++)if(s<e[i][0]){let r=e[i-1][0],o=(s-r)/(e[i][0]-r);return e[i-1][1]*4*o*(1-o)}let n=e[e.length-1][0];if(s<.92){let i=(s-n)/(.92-n);return e[e.length-1][1]*4*i*(1-i)}return 0}function tS(s,t,e,n){let i=s.createRadialGradient(t+n*.3,e+n*.25,0,t+n*.3,e+n*.25,n*.95);i.addColorStop(0,"#ffffff"),i.addColorStop(.6,"#f2ecdf"),i.addColorStop(1,"#d9cfb9"),s.fillStyle=i,s.fillRect(t,e,n,n)}function eS(s,t,e,n,i){let r=n*.15,o=(n-r*2)/3;for(let a of KM[i]){let c=t+r+o*(a%3+.5),l=e+r+o*(Math.floor(a/3)+.5),h=i===1,u=o*(h?.47:.39),d=s.createRadialGradient(c-u*.3,l-u*.4,0,c,l,u);d.addColorStop(0,h?"#ff6b6b":"#555"),d.addColorStop(1,h?"#a51d33":"#111"),s.fillStyle=d,s.beginPath(),s.arc(c,l,u,0,Math.PI*2),s.fill()}}function nS(s,t,e,n=document){let i=n.createElement("canvas");i.width=s*3,i.height=s*2;let r=i.getContext("2d");for(let o=0;o<6;o++){let a=o%3*s,c=Math.floor(o/3)*s,l=H0[o];if(tS(r,a,c,s),!t){eS(r,a,c,s,l);continue}let h=t[l-1]||{};if(h.svg){let u=new Image;u.onload=()=>{r.drawImage(u,a+s*.16,c+s*.16,s*.68,s*.68),e&&e()},u.src="data:image/svg+xml;charset=utf-8,"+encodeURIComponent(h.svg.replace("<svg ",'<svg xmlns="http://www.w3.org/2000/svg" width="128" height="128" '))}else h.text&&(r.textAlign="center",r.textBaseline="middle",r.font=`${Math.round(s*.62)}px "Apple Color Emoji", "Segoe UI Emoji", "Noto Color Emoji", sans-serif`,r.fillText(h.text,a+s/2,c+s*.54))}return i}function iS(s){let t=new De({map:s,roughness:.26,metalness:0});return t.onBeforeCompile=e=>{e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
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
totalEmissiveRadiance += diffuseColor.rgb * 0.14;`)},t.customProgramCacheKey=()=>"vct-dice-v1",t}var sd=(s,t=3)=>1-(1-s)**t;function sS(s,t=!0){return s.length?s.length===1?t&&s[0]===6:s.every(e=>e===s[0]):!1}var rd=class{constructor(t,e=160){this.max=e;let n=()=>({pos:new Float32Array(e*3),col:new Float32Array(e*3),vel:new Float32Array(e*3),age:new Float32Array(e),life:new Float32Array(e),n:0});this.d=n(),this.g=n();let i=c=>{let l=new me;return l.setAttribute("position",new We(c.pos,3)),l.setAttribute("color",new We(c.col,3)),l},r=document.createElement("canvas");r.width=r.height=32;let o=r.getContext("2d"),a=o.createRadialGradient(16,16,0,16,16,16);a.addColorStop(0,"rgba(255,255,255,1)"),a.addColorStop(1,"rgba(255,255,255,0)"),o.fillStyle=a,o.fillRect(0,0,32,32),this.tex=new Cn(r),this.dust=new Ki(i(this.d),new Ui({size:10,map:this.tex,vertexColors:!0,transparent:!0,opacity:.5,depthWrite:!1,blending:is})),this.gold=new Ki(i(this.g),new Ui({size:12,map:this.tex,vertexColors:!0,transparent:!0,depthWrite:!1,blending:Rs}));for(let c of[this.dust,this.gold])c.frustumCulled=!1,t.add(c);this.clear()}clear(){for(let t of[this.d,this.g])t.pos.fill(-1e5),t.n=0,t.life.fill(0);this.dust.geometry.attributes.position.needsUpdate=!0,this.gold.geometry.attributes.position.needsUpdate=!0}_emit(t,e,n,i,r,o,a,c,l,h,u){let d=t.n++%this.max;t.pos.set([e,n,i],d*3),t.vel.set([r,o,a],d*3),t.col.set([l,h,u],d*3),t.age[d]=0,t.life[d]=c}puff(t,e,n,i,r=9){for(let o=0;o<r;o++){let a=Math.random()*Math.PI*2,c=i*(.9+Math.random()*.9);this._emit(this.d,t+Math.cos(a)*i*.45,e+Math.sin(a)*i*.35,n,Math.cos(a)*c,Math.sin(a)*c*.7,i*.3*Math.random(),.45+Math.random()*.2,.92,.88,.8)}this.dust.material.size=Math.max(6,i*.28),this.dust.geometry.attributes.color.needsUpdate=!0}burst(t,e,n,i,r=70){for(let o=0;o<r;o++){let a=Math.random()*Math.PI*2,c=i*(2+Math.random()*3.2),l=Math.random();this._emit(this.g,t,e,n+i*.3,Math.cos(a)*c,Math.sin(a)*c*.8+i*2.2,i*(1+Math.random()*2),.9+Math.random()*.5,1,.72+l*.25,.25+l*.35)}this.gold.material.size=Math.max(8,i*.32),this.gold.geometry.attributes.color.needsUpdate=!0}get alive(){return this.d.life.some((t,e)=>this.d.age[e]<t)||this.g.life.some((t,e)=>this.g.age[e]<t)}update(t,e){for(let[n,i,r]of[[this.d,0,.9],[this.g,e*9,.985]])for(let o=0;o<this.max;o++){if(n.age[o]>=n.life[o]){n.pos[o*3+2]=-1e5;continue}n.age[o]+=t;let a=o*3;n.vel[a+1]-=i*t,n.vel[a]*=r,n.vel[a+1]*=n===this.d?r:1,n.vel[a+2]*=r,n.pos[a]+=n.vel[a]*t,n.pos[a+1]+=n.vel[a+1]*t,n.pos[a+2]+=n.vel[a+2]*t}this.dust.geometry.attributes.position.needsUpdate=!0,this.gold.geometry.attributes.position.needsUpdate=!0}},Nc=class{constructor(t,e={}){this.gsap=t,this.maxDpr=e.dpr||1.75,this.shadows=e.shadows!==!1;let n=document.createElement("div");n.className="g3d-dice-host hidden",document.body.appendChild(n),this.host=n;let i=new as({alpha:!0,antialias:!0,powerPreference:"low-power"});i.setClearColor(0,0),i.outputColorSpace=Ce,i.shadowMap.enabled=this.shadows,i.shadowMap.type=Fl,i.domElement.className="g3d-canvas",n.appendChild(i.domElement),i.domElement.addEventListener("webglcontextlost",o=>{o.preventDefault(),this.lost=!0,e.onLost&&e.onLost()}),this.renderer=i,this.scene=new $n,this.camera=new He(G0,1,1,1e3),this.scene.add(new Oi(16777215,7360560,2.1));let r=new jn(16774370,1.6);r.castShadow=this.shadows,r.shadow.mapSize.set(512,512),r.shadow.radius=4,this.sun=r,this.scene.add(r,r.target),this.floor=new ae(new gi(1,1),new Ts({opacity:.32})),this.floor.receiveShadow=!0,this.scene.add(this.floor),this.geo=new Dc(1,1,1,4,.13),this.sparks=new rd(this.scene),this.mats=new Map,this.pool=[],this.active=[],this.W=0,this.H=0,this._tick=()=>this._frame()}_material(t){let e=t?t.map(n=>n.text||"svg").join("|"):"pips";if(!this.mats.has(e)){let n=new Cn(null);n.colorSpace=Ce,n.anisotropy=4,n.image=nS(128,t,()=>{n.needsUpdate=!0}),n.needsUpdate=!0,this.mats.set(e,iS(n))}return this.mats.get(e)}_mesh(t){let e=this.pool.pop()||new ae(this.geo,t);return e.material=t,e.castShadow=this.shadows,e.visible=!0,this.scene.add(e),e}_bounds(t){let e=1/0,n=1/0,i=-1/0,r=-1/0,o=0;for(let c of t){let l=c.el.getBoundingClientRect();e=Math.min(e,l.left),n=Math.min(n,l.top),i=Math.max(i,l.right),r=Math.max(r,l.bottom),o=Math.max(o,c.el.offsetWidth||l.width)}let a=o*4;return{x:e-a,y:n-a,w:i-e+a*2,h:r-n+a*2,s:o}}roll(t){if(t=t.filter(l=>l.el&&l.el.isConnected),!t.length||this.lost)return Promise.resolve();this._finish(!0);let e=this._bounds(t);this.box=e,this.list=t;let n=Math.min(window.devicePixelRatio||1,this.maxDpr);this.renderer.setPixelRatio(n),(Math.round(e.w)!==this.W||Math.round(e.h)!==this.H)&&(this.W=Math.round(e.w),this.H=Math.round(e.h),this.renderer.setSize(this.W,this.H,!1));let i=this.H/2/Math.tan(Ns.degToRad(G0/2));this.D=i;let r=this.camera;r.aspect=this.W/this.H,r.near=i*.3,r.far=i*1.6,r.position.set(0,0,i),r.updateProjectionMatrix();let o=Math.max(this.W,this.H);this.sun.position.set(-.35*o,.55*o,i*.8);let a=this.sun.shadow.camera;a.left=-o,a.right=o,a.top=o,a.bottom=-o,a.near=1,a.far=i*3,a.updateProjectionMatrix(),this.floor.scale.set(this.W*1.2,this.H*1.2,1),this.floor.position.set(0,0,-e.s);let c=performance.now();return this.prevNow=c,this.sparks.clear(),this.special=sS(t.map(l=>l.value),!t[0].faces),this.dice=t.map((l,h)=>{let u=l.el.offsetWidth||40,d=this._mesh(this._material(l.faces||null)),f=l.mode||"throw",p=l.rz!=null?l.rz:0,x=QM(l.value,p),m=new L(Math.random()-.5,Math.random()-.5,(Math.random()-.5)*.6).normalize(),g=f==="throw"?(3.4+Math.random()*1.4)*Math.PI*2:Math.PI*2+Math.random(),v=f==="throw"?{x:-(2.9+Math.random()*.5)*u+h*.35*u,y:(2+Math.random()*.5)*u-h*.3*u}:{x:0,y:0};return{...l,s:u,mesh:d,mode:f,final:x,axis:m,turns:g,off:v,t0:c+(l.delay||0),dur:Math.max(250,l.duration||(f==="throw"?1050:520)),done:!1,lastT:0}}),this.host.classList.remove("hidden","fade"),this.gsap.ticker.add(this._tick),this._frame(),new Promise(l=>{this._resolve=l})}_frame(){let t=performance.now(),e=this.box,n=this._bounds(this.list);e.x=n.x+(n.w-this.W)/2,e.y=n.y+(n.h-this.H)/2;let i=this.host.style;i.left=`${e.x}px`,i.top=`${e.y}px`,i.width=`${this.W}px`,i.height=`${this.H}px`;let r=!0,o=new _e;for(let c of this.dice){this.settledAt||(c.el.style.opacity="0");let l=c.el.getBoundingClientRect(),h=l.left+l.width/2-e.x-this.W/2,u=this.H/2-(l.top+l.height/2-e.y),d=Math.min(1,Math.max(0,(t-c.t0)/c.dur));d<1&&(r=!1);let f=c.s,p,x;c.mode==="throw"?(p=jM(d)*f,x=sd(d,3)):(p=(d<.6?1.1*4*(d/.6)*(1-d/.6):.2*4*((d-.6)/.4)*(1-(d-.6)/.4))*f,x=sd(d,2));let m=c.mesh;m.scale.setScalar(f),m.position.set(h+c.off.x*(1-x),u+c.off.y*(1-x),-f/2+p);let g=c.turns*(1-sd(d,c.mode==="throw"?2.4:2));o.setFromAxisAngle(c.axis,g),m.quaternion.copy(c.final).multiply(o),m.visible=!this.settledAt&&(t>=c.t0||c.mode==="settle");let v=c.mode==="throw"?[.4,.68,.84]:[.6];for(let w of v)c.lastT<w&&d>=w&&this.sparks.puff(m.position.x,m.position.y,-f,f,w===v[0]?18:9);c.lastT<1&&d>=1&&this.special&&this.sparks.burst(m.position.x,m.position.y,-f/2,f),c.lastT=d}let a=Math.min(.05,(t-this.prevNow)/1e3);if(this.prevNow=t,this.sparks.update(a,this.box.s),this.renderer.render(this.scene,this.camera),r){if(!this.settledAt){this.settledAt=t;for(let l of this.dice)l.el.style.opacity="";for(let l of this.dice)l.mesh.visible=!1;let c=this._resolve;this._resolve=null,c&&c()}(!this.sparks.alive||t-this.settledAt>1600)&&this._finish(!1)}}_finish(t){if(!this.dice)return;this.gsap.ticker.remove(this._tick);for(let n of this.dice)n.el.style.opacity="",n.mesh.visible=!1,this.scene.remove(n.mesh),this.pool.push(n.mesh);this.dice=null,this.settledAt=0,this.sparks.clear(),t?this.host.classList.add("hidden"):(this.host.classList.add("fade"),setTimeout(()=>{this.dice||this.host.classList.add("hidden")},160));let e=this._resolve;this._resolve=null,e&&e()}dispose(){this._finish(!0),this.renderer.dispose(),this.host.remove()}};var Uc=class extends $n{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let t=new pn;t.deleteAttribute("uv");let e=new De({side:en}),n=new De,i=new As(16777215,900,28,2);i.position.set(.418,16.199,.3),this.add(i);let r=new ae(t,e);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let o=new bs(t,n,6),a=new Ke;a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),a.updateMatrix(),o.setMatrixAt(0,a.matrix),a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),a.updateMatrix(),o.setMatrixAt(1,a.matrix),a.position.set(6.167,.857,7.803),a.rotation.set(0,.561,0),a.scale.set(3.927,6.285,3.687),a.updateMatrix(),o.setMatrixAt(2,a.matrix),a.position.set(-2.017,.018,6.124),a.rotation.set(0,.333,0),a.scale.set(2.002,4.566,2.064),a.updateMatrix(),o.setMatrixAt(3,a.matrix),a.position.set(2.291,-.756,-2.621),a.rotation.set(0,-.286,0),a.scale.set(1.546,1.552,1.496),a.updateMatrix(),o.setMatrixAt(4,a.matrix),a.position.set(-2.193,-.369,-5.547),a.rotation.set(0,.516,0),a.scale.set(3.875,3.487,2.986),a.updateMatrix(),o.setMatrixAt(5,a.matrix),this.add(o);let c=new ae(t,Ir(50));c.position.set(-16.116,14.37,8.208),c.scale.set(.1,2.428,2.739),this.add(c);let l=new ae(t,Ir(50));l.position.set(-16.109,18.021,-8.207),l.scale.set(.1,2.425,2.751),this.add(l);let h=new ae(t,Ir(17));h.position.set(14.904,12.198,-1.832),h.scale.set(.15,4.265,6.331),this.add(h);let u=new ae(t,Ir(43));u.position.set(-.462,8.89,14.52),u.scale.set(4.38,5.441,.088),this.add(u);let d=new ae(t,Ir(20));d.position.set(3.235,11.486,-12.541),d.scale.set(2.5,2,.1),this.add(d);let f=new ae(t,Ir(100));f.position.set(0,20,0),f.scale.set(1,.1,1),this.add(f)}dispose(){super.dispose();let t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(let e of t)e.dispose()}};function Ir(s){return new Uo({color:0,emissive:16777215,emissiveIntensity:s})}var le=Math.PI,Ae=(s,t=16,e=12)=>new Qi(s,t,e),Te=(s,t,e,n=18,i=!1)=>new yr(s,t,e,n,1,i),ad=(s,t,e=12)=>new bo(s,t,e),mn=(s,t,e=le*2,n=28)=>new No(s,t,8,n,e),od=(s,t,e)=>new pn(s,t,e),ld=(s,t=26)=>new Lo(s.map(([e,n])=>new ct(e,n)),t),ni={prop:new De({vertexColors:!0,roughness:.45,metalness:.02,side:Qe}),fx:new De({vertexColors:!0,roughness:.35,metalness:0,emissive:16777215,emissiveIntensity:.22})},cs=class{constructor(){this.list=[]}add(t,e,n=[0,0,0],i=[0,0,0],r=[1,1,1]){let o=new Xt().compose(new L(...n),new _e().setFromEuler(new xn(...i)),new L(...typeof r=="number"?[r,r,r]:r));return t.applyMatrix4(o),this.list.push([t,e]),this}mesh(t){let e=[],n=[],i=[],r=[],o=new Gt;for(let[c,l]of this.list){let h=e.length/3,u=c.attributes.position,d=c.attributes.normal;o.set(l);for(let f=0;f<u.count;f++)e.push(u.getX(f),u.getY(f),u.getZ(f)),n.push(d.getX(f),d.getY(f),d.getZ(f)),i.push(o.r,o.g,o.b);if(c.index)for(let f=0;f<c.index.count;f++)r.push(h+c.index.getX(f));else for(let f=0;f<u.count;f++)r.push(h+f);c.dispose()}let a=new me;return a.setAttribute("position",new Ft(e,3)),a.setAttribute("normal",new Ft(n,3)),a.setAttribute("color",new Ft(i,3)),a.setIndex(r),new ae(a,t)}};function X0(s,t){let e="#f0c040";switch(t){case 3:s.add(new Qi(1.17,28,12,0,le*2,0,le*.42),"#e85d3a",[0,.06,-.02]).add(mn(1.13,.05),"#b8432a",[0,.36,-.02],[le/2,0,0]).add(Te(.95,.95,.07,28),"#c4472a",[0,.33,.95],[.3,0,0],[.92,1,1.05]).add(Ae(.09),"#9e3520",[0,1.23,-.02]);break;case 4:s.add(ld([[0,1.28],[.7,1.24],[.94,1.08],[1.1,.5],[1.12,.42],[1.62,.12],[1.6,.06],[1.08,.36]]),"#59613c").add(mn(1.11,.06),"#2f3322",[0,.46,0],[le/2,0,0]);break;case 5:s.add(mn(1.2,.085,le),"#2a2e37",[0,0,0]),[-1,1].forEach(n=>s.add(Te(.34,.34,.24,22),"#e85d3a",[n*1.12,-.12,0],[0,0,le/2]).add(Te(.22,.22,.27,18),"#ffb199",[n*1.13,-.12,0],[0,0,le/2]));break;case 6:s.add(Te(.74,.68,.24,28,!0),e,[0,1,0]).add(Te(.68,.66,.24,28),"#c62f3c",[0,.98,0]).add(mn(.7,.05),"#d49a20",[0,.88,0],[le/2,0,0]);for(let n=0;n<7;n++){let i=n/7*le*2,r=Math.sin(i)*.72,o=Math.cos(i)*.72;s.add(ad(.2,.44,4),e,[r,1.28,o],[0,i,0],[1,1,.45]).add(Ae(.075,8,6),n%2?"#3d7be2":"#e2483d",[r,1.52,o])}s.add(Ae(.1,10,8),"#e2483d",[0,1,.75]);break;case 7:s.add(ld([[0,1.62],[.06,1.6],[1.72,.32],[1.7,.27],[0,1.4]],36),"#ead39a"),[.35,.62,.9].forEach(n=>s.add(mn(1.72*n,.018,le*2,36),"#b8954a",[0,1.62-1.3*n+.02,0],[le/2,0,0])),s.add(mn(1.7,.035,le*2,40),"#a8843c",[0,.3,0],[le/2,0,0]);break;case 8:[-1,1].forEach(n=>s.add(ad(.27,.46,14),"#ff5c8a",[.5+n*.27,1.04-n*.13,.42],[0,0,n*le/2-.45],[1,1,.6])),s.add(Ae(.14),"#e0436f",[.5,1.04,.46]);break;case 9:s.add(Te(.86,.82,.5,26),"#f7f5ee",[0,.98,-.03]),[[0,1.52,0,.62],[-.5,1.42,.12,.46],[.5,1.42,.12,.46],[.05,1.42,.45,.42],[0,1.42,-.45,.45]].forEach(([n,i,r,o])=>s.add(Ae(o,18,12),"#ffffff",[n,i,r],[0,0,0],[1,.8,1]));break;case 10:[0,1,2,3].forEach(n=>s.add(mn(1.07-n*.05,.13),n%2?"#2b5096":"#1d3a6b",[0,.5+n*.17,-.02],[le/2-.08,0,0])),s.add(Te(.88,.95,.1,26),"#16305c",[0,.98,-.02]);break;case 11:[[.72,.66,.68,1],[.95,.32,.58,.66]].forEach(([n,i,r,o])=>{for(let a=0;a<5;a++){let c=a/5*le*2;s.add(Ae(.14*o,10,8),"#ffd23f",[n+Math.sin(c)*.17*o,i+Math.cos(c)*.17*o,r-Math.sin(c)*.09*o],[0,.6,0],[1,1,.5])}s.add(Ae(.085*o,8,6),"#e8742a",[n+.03,i,r+.06])});break;case 12:s.add(mn(1.13,.06,le),"#f3eee6"),[-1,1].forEach(n=>s.add(Ae(.26,16,14),"#fbf8f2",[n*.46,1.62,0],[0,0,-n*.14],[.9,2.7,.55]).add(Ae(.17,12,12),"#ffb9c9",[n*.46,1.6,.09],[0,0,-n*.14],[.85,2.9,.5]));break;default:}}function cd(s,t,e){let n=new mi;for(let i=0;i<10;i++){let r=i/10*le*2,o=i%2?t:s;n[i?"lineTo":"moveTo"](Math.sin(r)*o,Math.cos(r)*o)}return new br(n,{depth:e,bevelEnabled:!1})}function q0(s,t,e){let n=(r,o,a=0)=>[e[0]+r,e[1]+o,e[2]+a],i=(r,o,a,c)=>{for(let l=0;l<5;l++){let h=l/5*le*2;s.add(Ae(.07*c,8,6),"#ffd23f",n(r+Math.sin(h)*.09*c,o+Math.cos(h)*.09*c,a),[0,0,0],[1,1,.6])}s.add(Ae(.045*c,6,5),"#e8742a",n(r,o,a+.04))};switch(t){case 1:s.add(Te(.09,.06,.55,14),"#2b2f38",n(0,.12)).add(Ae(.18,16,12),"#c8ccd4",n(0,.48)).add(mn(.14,.03),"#5d6370",n(0,.38),[le/2,0,0]);break;case 2:s.add(Te(.21,.15,.56,18),"#d9a878",n(0,.2)).add(Te(.215,.205,.14,18),"#f7ead2",n(0,.45)).add(Te(.23,.23,.05,18),"#ffffff",n(0,.54)).add(Te(.03,.03,.42,8),"#e85d3a",n(.05,.72),[0,0,-.15]);for(let r=0;r<7;r++)s.add(Ae(.045,6,5),"#3a2418",n(Math.sin(r*.9)*.16,0+r%2*.07,Math.cos(r*.9)*.16));break;case 3:s.add(od(.44,.64,.07),"#dc2f3a",n(0,.26)).add(Te(.11,.11,.1,18),"#f2c94c",n(0,.24),[le/2,0,0]).add(od(.44,.03,.08),"#f2c94c",n(0,.44));break;case 4:for(let r=0;r<9;r++)s.add(od(.17,.72,.02),r%2?"#ff8a5a":"#e85d3a",n(Math.sin((r-4)*.2)*.4,Math.cos((r-4)*.2)*.4,r*.006),[0,0,-(r-4)*.2]);s.add(Ae(.06),"#9e3520",n(0,0,.05));break;case 5:s.add(Te(.025,.04,1.1,7),"#6b4423",n(0,.45),[0,0,.1]).add(Te(.02,.025,.45,6),"#6b4423",n(.13,.66),[0,0,-.7]).add(Te(.02,.025,.4,6),"#6b4423",n(-.2,.5),[0,0,.8]),[[-.06,1,.03,1.1],[.28,.82,.03,1],[-.34,.64,.03,1],[.02,.6,.05,.85],[-.14,.8,.05,.8]].forEach(r=>i(...r));break;case 6:s.add(Te(.025,.03,.8,7),"#8a5a2b",n(0,.32)).add(cd(.42,.18,.1),"#ff3c47",n(0,.98,-.05)).add(mn(.43,.025),"#ffd23f",n(0,.98)).add(Ae(.12,10,8),"#ffe27a",n(0,.98,.04));break;case 7:s.add(Te(.025,.03,.7,7),"#8a5a2b",n(0,.28)).add(Ae(.3,18,12),"#ff8a2a",n(0,.86),[0,0,0],[1.35,.85,.7]).add(ad(.26,.36,4),"#ffb347",n(.5,.86),[0,0,le/2],[1,1,.3]).add(Ae(.05,8,6),"#2b1d14",n(-.28,.92,.16)),[-.08,.1].forEach(r=>s.add(mn(.23,.02),"#ffd23f",n(r,.86),[0,le/2,0],[.9,1,1]));break;case 8:s.add(Te(.27,.27,.2,20),"#c98a3a",n(0,.18)).add(mn(.25,.04),"#e3a752",n(0,.28),[le/2,0,0]).add(cd(.14,.07,.03),"#9a5f1f",n(0,.3),[-le/2,0,0]);break;default:}}var ea=(s,t)=>new cs().add(s,t).mesh(ni.fx),W0=s=>ld([[0,-s],[s*.7,-s*.7],[s,0],[s*.6,s*.9],[0,s*2]],12),na={happy:{make(s){for(let t=0;t<6;t++)s.add(ea(cd(.24,.11,.09),t%2?"#ff8fb0":"#ffd23f"))},at(s,t){s.forEach((e,n)=>{let i=(t+n/6)*le*2;e.position.set(Math.sin(i)*1.5,.72+Math.sin(i*2+n)*.28,Math.cos(i)*1.4),e.rotation.set(0,i*2,t*le*4+n),e.scale.setScalar(.8+.3*Math.sin((t*2+n/3)*le*2))})}},sad:{make(s){let t=new cs;[[0,0,0,.36],[-.4,-.06,0,.27],[.4,-.06,0,.28],[.14,.14,0,.27],[-.18,.1,.1,.26]].forEach(([e,n,i,r])=>t.add(Ae(r,14,10),"#8e9ab0",[e,n,i])),s.add(t.mesh(ni.fx));for(let e=0;e<7;e++)s.add(ea(W0(e<5?.055:.075),e<5?"#7cc4ff":"#9fdcff"))},at(s,t){s[0].position.set(Math.sin(t*le*2)*.12,1.5,.35);for(let e=1;e<6;e++){let n=(t*2+e*.23)%1;s[e].position.set((e-3)*.26,1.25-n*.8,.75),s[e].scale.setScalar(n>.85?(1-n)/.15:1)}for(let e=6;e<8;e++){let n=(t+(e-6)*.5)%1;s[e].position.set((e===6?-1:1)*(.5+n*.1),-.55-n*.75,.95),s[e].scale.setScalar(Math.min(1,n*5)*(n>.85?(1-n)/.15:1))}}},smug:{make(s){for(let t=0;t<4;t++){let e=new mi;for(let n=0;n<8;n++){let i=n/8*le*2,r=n%2?.07:.32;e[n?"lineTo":"moveTo"](Math.sin(i)*r,Math.cos(i)*r)}s.add(ea(new br(e,{depth:.05,bevelEnabled:!1}),"#fff0a0"))}},at(s,t){[[1.25,.75],[-1.3,.3],[.95,-.55],[-.9,1.15]].forEach(([e,n],i)=>{let r=(t*2+i*.27)%1;s[i].position.set(e,n,.7),s[i].rotation.z=r*1.5,s[i].scale.setScalar(Math.max(.001,Math.sin(r*le)))})}},nervous:{make(s){for(let t=0;t<6;t++)s.add(ea(W0(.085),"#8fd8ff"))},at(s,t){s.forEach((e,n)=>{let i=n%2?1:-1,r=(t+n/6)%1,o=.35+(n>>1)*.4;e.position.set(i*(.9+Math.cos(o)*r*.75),.45+Math.sin(o)*r*.75-r*r*.35,.6),e.rotation.z=-i*(1.1-o*.5),e.scale.setScalar(Math.max(.001,Math.sin(r*le))*1.1)})}},thinking:{make(s){["#ffd23f","#ffe58a","#ffd23f"].forEach(t=>s.add(ea(Ae(.13,14,10),t)))},at(s,t){s.forEach((e,n)=>{let i=(t*3-n*.14+1)%1;e.position.set(.75+n*.32,1.12+(i<.4?Math.sin(i/.4*le)*.26:0),.5)})}}};var Be=Math.PI,Lr=(s,t=0,e=1)=>Math.max(t,Math.min(e,s)),Os=(s,t,e)=>{let n=Lr((e-s)/(t-s));return n*n*(3-2*n)},Fc=1,bi=()=>(Fc=Fc*16807%2147483647,Fc/2147483647);function Y0(s,t,e){let r=new Float32Array(1225),o=new L,a=new L,c=new L,l=new L,h=[];for(let S=0;S<t.length;S+=3){let M=(_,b)=>_.set(s[b*3],s[b*3+1],s[b*3+2]).sub(e);M(o,t[S]),M(a,t[S+1]),M(c,t[S+2]);let y=[o,a,c].map(_=>Math.asin(_.y/_.length()));h.push([o.clone(),a.clone().sub(o),c.clone().sub(o),Math.min(...y)-.12,Math.max(...y)+.12,o.clone().normalize()])}let u=Array.from({length:25},(S,M)=>{let y=(M/24-.5)*Be;return h.filter(_=>y>=_[3]&&y<=_[4])}),d=new L,f=new L,p=new L,x=new L;for(let S=0;S<=24;S++)for(let M=0;M<=48;M++){let y=(S/24-.5)*Be,_=M/48*Be*2;d.set(Math.sin(_)*Math.cos(y),Math.sin(y),Math.cos(_)*Math.cos(y));let b=0;for(let[C,A,I,,,N]of u[S]){if(N.dot(d)<.5)continue;f.crossVectors(d,I);let R=A.dot(f);if(Math.abs(R)<1e-9)continue;x.copy(C).negate();let D=x.dot(f)/R;if(D<-.001||D>1.001)continue;p.crossVectors(x,A);let F=d.dot(p)/R;if(F<-.001||D+F>1.001)continue;let V=I.dot(p)/R;V>b&&(b=V)}r[S*49+M]=b}for(let S=23;S>=0;S--)for(let M=0;M<=48;M++)r[S*49+M]||(r[S*49+M]=r[(S+1)*49+M]);let m=(S,M)=>r[Lr(S,0,24)*49+(M%48+48)%48],g=r.slice();for(let S=0;S<=24;S++)for(let M=0;M<=48;M++){let _=Math.abs(Math.abs(M/48*2-1)-.5)<.17?Math.min(m(S,M),Math.max(m(S+3,M),.9*m(S+4,M))):m(S,M);g[S*49+M]=_||m(S+1,M)}let v=g.slice(),w=(S,M)=>g[Lr(S,0,24)*49+(M%48+48)%48];for(let S=0;S<=24;S++)for(let M=0;M<=48;M++)v[S*49+M]=(w(S,M)*2+w(S-1,M)+w(S+1,M)+w(S,M-1)+w(S,M+1))/6;return S=>{let M=Math.asin(Lr(S.y,-1,1))/Be+.5,y=Math.atan2(S.x,S.z)/(Be*2);y<0&&(y+=1);let _=y*48,b=M*24,C=Math.min(47,Math.floor(_)),A=Math.min(23,Math.floor(b)),I=_-C,N=b-A,R=(D,F)=>v[D*49+F];return(R(A,C)*(1-I)+R(A,C+1)*I)*(1-N)+(R(A+1,C)*(1-I)+R(A+1,C+1)*I)*N}}var rS=new L(0,-1,0),ia=class s{constructor(t,e,n){this.C=t,this.R=e,this.col=new Gt(n),this.pos=[],this.nor=[],this.uv=[],this.c=[],this.td=[],this.ix=[],Fc=7}at(t,e=1){return t.clone().multiplyScalar(this.R(t)*e).add(this.C)}static line(t,e){let n=Math.abs(t),i=e.front??.5,r=e.temple??.3,o=e.burn??-.3,a=e.nape??-.55;return n<.62?i-.05*Os(0,.62,n):n<1.12?i-.05+(r-i+.05)*Os(.62,1.12,n):n<1.42?r+(o-r)*Os(1.12,1.4,n):n<1.85?o+(.02-o)*Os(1.42,1.5,n):.02+(a-.02)*Os(1.85,2.3,n)}cap(t={}){let i=this.pos.length/3,r=t.k||1.048,o=this.col.clone().multiplyScalar(t.dark||.8);for(let a=0;a<=16;a++)for(let c=0;c<=60;c++){let l=(c/60*2-1)*Be,h=Math.asin(s.line(l,t)),u=Be/2-(Be/2-h)*a/16,d=new L(Math.sin(l)*Math.cos(u),Math.sin(u),Math.cos(l)*Math.cos(u)),f=this.at(d,a===16?1:r);this.pos.push(f.x,f.y,f.z),this.nor.push(d.x,d.y,d.z),this.td.push(0,-1,0),this.uv.push(c/3,a/16);let p=1-.45*(a/16)**4;this.c.push(o.r*p,o.g*p,o.b*p)}if(!t.noEdge)for(let a=0;a<120;a++){let c=(a/120*2-1)*Be,l=s.line(c,t)+.015+bi()*.05,h=Math.sqrt(1-l*l),u=Math.abs(c)<1.2;this.grow(new L(Math.sin(c)*h,l,Math.cos(c)*h),u?.34:.2,{w:.06,mess:.4,flat:.3,tone:.7,lift:d=>1.005+.05*Math.sin(d*Be*.7),F:()=>u?new L(Math.sin(c)*.6,.6,-.8):new L(0,-1,-.5)},4)}for(let a=0;a<16;a++)for(let c=0;c<60;c++){let l=i+a*61+c,h=l+60+1;this.ix.push(l,h,l+1,h,h+1,l+1)}}tuft(t,e,n={}){let i=t.length,r=5,o=this.pos.length/3,a=n.flat??.42,c=1+(bi()-.5)*(n.vary??.17),l=new L,h=new L,u=new L;for(let d=0;d<i;d++){let f=d/(i-1),p=t[d];l.copy(t[Math.min(i-1,d+1)]).sub(t[Math.max(0,d-1)]).normalize(),h.copy(p).sub(this.C),n.hangN&&p.y<this.C.y-.2&&(h.y=0),h.normalize(),u.crossVectors(l,h).normalize(),h.crossVectors(u,l);let x=n.blunt?f>.94?.55:1:Math.pow(1-f,.62)*1.05,m=e*Math.max(.03,Math.min(1,.45+f*4)*x),g=(n.tone||1)*c*(.74+.34*Os(0,.35,f)-.08*f);for(let v=0;v<=r;v++){let w=-v/r*Be*2,S=Math.cos(w),M=Math.sin(w);this.pos.push(p.x+(u.x*S+h.x*M*a)*m,p.y+(u.y*S+h.y*M*a)*m,p.z+(u.z*S+h.z*M*a)*m);let y=u.x*S*a+h.x*M,_=u.y*S*a+h.y*M,b=u.z*S*a+h.z*M,C=Math.hypot(y,_,b)||1;this.nor.push(y/C,_/C,b/C),this.td.push(l.x,l.y,l.z),this.uv.push(v/r*1.5+c*7,f*.8),this.c.push(this.col.r*g,this.col.g*g,this.col.b*g)}}for(let d=0;d<i-1;d++)for(let f=0;f<r;f++){let p=o+d*(r+1)+f,x=p+r+1;this.ix.push(p,p+1,x,x,p+1,x+1)}}groom(t){let e=Math.round((t.n||260)*1.7),n=t.seg||9;for(let i=0;i<e;i++){let r=1-(i+.5)/e*1.62,o=(i*2.39996+bi()*.12)%(Be*2)-Be;if(r<s.line(o,t)+(t.inset??.02))continue;let a=Math.sqrt(1-r*r),c=new L(Math.sin(o)*a,r,Math.cos(o)*a);t.skip&&t.skip(c)||this.grow(c,t.len(c)*(.88+bi()*.24),t,n)}}grow(t,e,n,i=9){let r=t.clone(),o=[],a=e/i,c=(bi()-.5)*(n.mess??.18),l=new L,h=null,u=new L,d=1+bi()*.035;for(let f=0;f<=i;f++){let p=f/i,x=(n.lift?n.lift(p,t):1.05+.05*Math.sin(p*Be))*d;if(h){h=h.clone(),u.lerp(rS,.3).normalize(),h.addScaledVector(u,a);let m=n.curl||0;m&&(h.x+=Math.sin(f*1.3+c*30)*m,h.z+=Math.cos(f*1.3+c*30)*m),n.fall&&n.fall(h,p,t),o.push(h);continue}o.push(this.at(r,x)),l.copy(n.F(r,t)),l.addScaledVector(new L().crossVectors(r,l),c),l.addScaledVector(r,-l.dot(r)),l.lengthSq()<1e-6&&l.set(0,-1,.01),r.addScaledVector(l.normalize(),a/this.R(r)).normalize(),n.hang!==void 0&&r.y<n.hang&&(h=o[o.length-1],u.copy(h).sub(o[Math.max(0,o.length-2)]).normalize())}this.tuft(o,(typeof n.w=="function"?n.w(t):n.w||.16)*(.62+bi()*.3),{...n,hangN:n.hang!==void 0})}geometry(){let t=new me;return t.setAttribute("position",new Ft(this.pos,3)),t.setAttribute("normal",new Ft(this.nor,3)),t.setAttribute("uv",new Ft(this.uv,2)),t.setAttribute("sdir",new Ft(this.td,3)),t.setAttribute("color",new Ft(this.c,3)),t.setIndex(this.ix),t}},$e=(s,t,e)=>new L(s,t,e);function Z0(s,t,e,n){if(t===7)return!1;let i=a=>e&&a.y>.62,r=a=>e?()=>1.045:a,o=n?{burn:-.12,nape:-.5}:{};if(t===0)s.cap(o),s.groom({...o,n:420,skip:i,w:a=>a.y>.45?.17:.115,len:a=>a.y>.5?1.2-.3*Math.max(0,a.z):.42,lift:r((a,c)=>1.05+(c.y>.45?.02+.15*Math.sin(Math.min(1,.12+a*.95)*Be):.015*(1-a))),F:a=>a.y>.45&&a.z>-.35?$e(.75,-.15,.85):$e(0,-1,a.z>0?-.25:0)});else if(t===1)s.cap(o),s.groom({...o,n:420,skip:i,w:a=>a.y>.4?.17:.11,len:a=>a.y>.4?.95:.32,mess:.5,lift:r((a,c)=>1.05+(c.y>.4?a*(.3+.32*Math.max(0,c.z+.25)):.02*a)),F:a=>a.y>.4?$e(a.x*.25,.5,-.75):$e(0,-1,-.35)});else if(t===2)s.cap({burn:-.1,nape:-.6}),s.groom({burn:-.12,nape:-.6,n:400,skip:i,w:.19,seg:16,hang:-.12,mess:.08,curl:.012,len:a=>3.5+(a.z>.2?-.5:.35),lift:r(a=>1.06+.13*Math.min(1,a*5)),F:a=>$e((a.x>=0?1:-1)*.9,-.9,-.42-.3*Math.max(0,a.z)),fall:(a,c,l)=>{l.z<.35?a.z-=.012:a.z+=.03,a.x*=1.006}});else if(t===3){s.cap({burn:-.05,nape:-.55});let a=$e(0,.86,-.5).normalize();s.groom({burn:-.05,nape:-.55,n:380,skip:i,w:.13,flat:.3,mess:.05,len:h=>Math.acos(Lr(h.dot(a),-1,1))*1.12,lift:()=>1.05,F:h=>a.clone().sub(h)});let c=s.at(a,1.24);e||((h,u)=>{for(let d=0;d<h;d++){let f=d/h*Be*2,p=[];for(let m=0;m<=9;m++){let g=m/9,v=f+g*2.6,w=Math.sin(g*Be);p.push($e(c.x+Math.cos(v)*u*(.35+.65*w),c.y+(g-.45)*u*1.35,c.z+Math.sin(v)*u*(.35+.65*w)))}let x=s.C;s.C=c,s.tuft(p,.17,{flat:.6}),s.C=x}})(20,.42),[-1,1].forEach(h=>s.grow($e(h*.86,.34,.48).normalize(),1.15,{w:.055,F:()=>$e(h*.15,-1,.05),hang:.1,mess:.1,lift:()=>1.07}))}else if(t===4){s.cap(o);let a=400;for(let c=0;c<a;c++){let l=1-(c+.5)/a*1.55,h=c*2.39996%(Be*2)-Be;if(l<ia.line(h,{...o,burn:n?-.25:0})+.02||e&&l>.6)continue;let u=Math.sqrt(1-l*l),d=$e(Math.sin(h)*u,l,Math.cos(h)*u),f=e?1.08:1.1+.16*Os(-.3,.6,l)+(n?.08:0)+bi()*.07,p=s.at(d,f),x=new L().crossVectors(d,$e(.3,1,.2)).normalize(),m=new L().crossVectors(d,x),g=bi()*6,v=.075+bi()*.05,w=[];for(let S=0;S<=11;S++){let M=g+S*.78;w.push(p.clone().addScaledVector(x,Math.cos(M)*v).addScaledVector(m,Math.sin(M)*v).addScaledVector(d,-.09+S*.02))}s.tuft(w,.082,{flat:.9,vary:.5})}}else if(t===5){if(s.cap({burn:-.1,nape:-.55}),s.groom({burn:-.12,nape:-.55,front:.6,n:420,skip:a=>i(a)||a.z>.5&&a.y<.66&&Math.abs(a.x)<.5,w:.18,seg:13,hang:-.15,mess:.05,blunt:!0,len:a=>1+Math.acos(Lr(-a.y,-1,1))*.66,lift:r(a=>1.06+.15*Math.min(1,a*3)),F:a=>a.z>0?$e((a.x>=0?1:-1)*1.5,-.7,-.75):$e(a.x*1.2,-1,a.z*.5),fall:(a,c)=>{c>.75&&(a.x*=.985)}}),!e)for(let a=-9;a<=9;a++){let c=a/9*.62;s.grow($e(c*.72,.9,.42).normalize(),1-Math.abs(c)*.08,{w:.115,blunt:!0,mess:.03,F:l=>$e(c*.55,-.75,.5),lift:l=>1.09+.05*Math.sin(l*Be)})}}else if(t===6){s.cap(o);let a=.38;s.groom({...o,n:440,skip:i,w:c=>c.y>.35?.16:.11,mess:.08,len:c=>c.y>.35?1.3-.75*Math.max(0,Math.abs(c.x)-.25):.42,lift:r((c,l)=>1.05+(l.y>.35&&l.x<a?.16*Math.sin(Math.min(1,c*.9+.1)*Be):.03)),F:(c,l)=>l.y<=.35?$e(0,-1,-.3):l.x>a?$e(1,-.8,-.45):$e(-1,.05-Math.max(0,-c.x)*.9,-.3)})}return e&&(t===0||t===1||t===6)&&s.groom({...o,n:260,skip:a=>a.y>.5,w:.11,len:()=>.34,F:()=>$e(0,-1,-.2),lift:()=>1.04}),!0}var Ne={x:6.2,y0:-8.6,y1:8,w:1152,h:768};function $0(s,t){let e=s.bone,n=t.joints,i=s.n,r=t.pos,o=new Float32Array(i),a=new Float32Array(i),c=new Uint8Array(s.bones.length);s.bones.forEach(([f],p)=>{c[p]=/^(arm|fore|twist|hand|f\d)/.test(f)?1:0});let l=n[e.armL],h=n[e.handL],u=[h[0]-l[0],h[1]-l[1],h[2]-l[2]],d=u[0]**2+u[1]**2+u[2]**2;for(let f=0;f<i;f++){o[f]=((Math.abs(r[f*3])-l[0])*u[0]+(r[f*3+1]-l[1])*u[1]+(r[f*3+2]-l[2])*u[2])/d;for(let p=0;p<4;p++)c[s.skinI[f*4+p]]&&(a[f]+=s.skinW[f*4+p]/255)}return{armT:o,armW:a,armL:Math.sqrt(d)}}function oS(s,t,e){let n=new Float32Array(e*3);for(let i=0;i<t.length;i+=4){let r=t[i]*3,o=t[i+1]*3,a=t[i+2]*3,c=t[i+3]*3,l=s[a]-s[r],h=s[a+1]-s[r+1],u=s[a+2]-s[r+2],d=s[c]-s[o],f=s[c+1]-s[o+1],p=s[c+2]-s[o+2],x=h*p-u*f,m=u*d-l*p,g=l*f-h*d;for(let v=0;v<4;v++){let w=t[i+v]*3;v===3&&t[i+3]===t[i+2]||(n[w]+=x,n[w+1]+=m,n[w+2]+=g)}}for(let i=0;i<e*3;i+=3){let r=Math.hypot(n[i],n[i+1],n[i+2])||1;n[i]/=r,n[i+1]/=r,n[i+2]/=r}return n}function sa(s,t,e){let n=e.quads,i=s.n,r=t.pos.slice(),o=t.pos;if(e.smooth){let v=new Map,w=(S,M)=>{let y=v.get(S);y||v.set(S,y=new Set),y.add(M)};for(let S=0;S<n.length;S+=4)for(let M=0;M<4;M++){let y=n[S+M],_=n[S+(M+1)%4];y!==_&&(w(y,_),w(_,y))}for(let S=0;S<e.smooth;S++){let M=r.slice();for(let[y,_]of v)if(!(_.size<4))for(let b=0;b<3;b++){let C=0;for(let A of _)C+=M[A*3+b];r[y*3+b]=M[y*3+b]*.5+C/_.size*.5}}}let a=oS(r,n,i),c=new Set(n),l=new Float32Array(i),h=[0,0,0];for(let v of c){let w=v*3,S=e.off(v,o[w],o[w+1],o[w+2]);l[v]=e.f(v,o[w],o[w+1],o[w+2]),h[0]=r[w]+a[w]*S,h[1]=r[w+1]+a[w+1]*S,h[2]=r[w+2]+a[w+2]*S,e.move&&e.move(h,v,o[w+1]),r[w]=h[0],r[w+1]=h[1],r[w+2]=h[2]}let u=[],d=new Map,f=[],p=v=>{let w=d.get(v);if(w===void 0){d.set(v,w=u.length);let S={};for(let M=0;M<4;M++){let y=s.skinW[v*4+M];y&&(S[s.skinI[v*4+M]]=(S[s.skinI[v*4+M]]||0)+y/255)}u.push({p:[r[v*3],r[v*3+1],r[v*3+2]],w:S,r:[o[v*3],o[v*3+1],o[v*3+2]]})}return w},x=(v,w)=>{let S=v<w?v+"_"+w:w+"_"+v,M=d.get(S);if(M===void 0){let y=u[p(v)],_=u[p(w)],b=l[v]/(l[v]-l[w]),C=(I,N)=>I.map((R,D)=>R+(N[D]-R)*b),A={};for(let I in y.w)A[I]=y.w[I]*(1-b);for(let I in _.w)A[I]=(A[I]||0)+_.w[I]*b;d.set(S,M=u.length),u.push({p:C(y.p,_.p),w:A,r:C(y.r,_.r),e:!0})}return M},m=[],g=(v,w,S)=>{let M=[v,w,S],y=[],_=-1,b=-1;for(let C=0;C<3;C++){let A=M[C],I=M[(C+1)%3];if(l[A]>0&&y.push(p(A)),l[A]>0!=l[I]>0){let N=x(A,I);y.push(N),l[A]>0?_=N:b=N}}if(!(y.length<3)){for(let C=1;C<y.length-1;C++)f.push(y[0],y[C],y[C+1]);_>=0&&b>=0&&_!==b&&m.push([_,b])}};for(let v=0;v<n.length;v+=4)g(n[v],n[v+1],n[v+2]),n[v+3]!==n[v+2]&&g(n[v],n[v+2],n[v+3]);return{V:u,tri:f,edges:m}}var J0=(s,t)=>{let e=s.map(()=>[0,0,0]);for(let n=0;n<t.length;n+=3){let[i,r,o]=[s[t[n]].p,s[t[n+1]].p,s[t[n+2]].p],a=[r[0]-i[0],r[1]-i[1],r[2]-i[2]],c=[o[0]-i[0],o[1]-i[1],o[2]-i[2]],l=[a[1]*c[2]-a[2]*c[1],a[2]*c[0]-a[0]*c[2],a[0]*c[1]-a[1]*c[0]];for(let h=0;h<3;h++)for(let u=0;u<3;u++)e[t[n+h]][u]+=l[u]}return e.forEach(n=>{let i=Math.hypot(...n)||1;n[0]/=i,n[1]/=i,n[2]/=i}),e};function Oc(s,t=.07){let e=J0(s.V,s.tri),n=new Map,i=r=>{let o=n.get(r);if(o===void 0){let a=s.V[r];n.set(r,o=s.V.length),s.V.push({p:a.p.map((c,l)=>c-e[r][l]*t),w:a.w,r:a.r,dark:1})}return o};for(let[r,o]of s.edges){let a=i(r),c=i(o),l=s.V.length;s.V.push({...s.V[r]},{...s.V[o]}),s.tri.push(l,c,l+1,l,a,c)}return s}function hd(s){let t=new Map(s.edges.map(([n,i])=>[n,i])),e=[];for(;t.size;){let n=t.keys().next().value,i=[],r=n;for(;t.has(r);){i.push(r);let o=t.get(r);t.delete(r),r=o}i.length>5&&e.push(i)}return e}function ud(s,t=5){for(let e of hd(s))for(let n=0;n<t;n++){let i=e.map(r=>s.V[r].p.slice());e.forEach((r,o)=>{let a=i[(o+e.length-1)%e.length],c=i[(o+1)%e.length];for(let l=0;l<3;l++)s.V[r].p[l]=i[o][l]*.5+(a[l]+c[l])*.25})}return s}function ra(s,t,e,n={}){let i=s.V,r=[0,0,0];t.forEach(d=>i[d].p.forEach((f,p)=>{r[p]+=f/t.length}));let o=t.map(d=>{let f=i[d].p;return{a:Math.atan2(f[0]-r[0],f[2]-r[2]),r:Math.hypot(f[0]-r[0],f[2]-r[2]),y:f[1],w:i[d].w}}),a=56,c=n.gap||0,l=i.length,h=e.length,u=Math.PI*2;for(let d=0;d<=a;d++){let f=c+(u-c*2)*d/a,p=0,x=0,m=0,g={};for(let _ of o){let b=Math.abs(_.a-f)%u;b>Math.PI&&(b=u-b);let C=Math.exp(-b*b/.05)+1e-9;p+=C,x+=_.r*C,m+=_.y*C;for(let A in _.w)g[A]=(g[A]||0)+_.w[A]*C}x/=p,m/=p;let v=(1+Math.cos(f))/2,w=Math.min(f,u-f),S=Math.sin(f),M=Math.cos(f),y=n.round?1-Math.exp(-(((w-c)/.13)**2)):1;e.forEach(([_,b,C],A)=>{let I=n.point&&A===h-1?n.point*Math.exp(-((w-c-.25)**2)/.06):0,N=_>0?_*(1-(n.dip||0)*v)*(.45+.55*y):_;i.push({p:[r[0]+S*(x+b),m+N-I,r[2]+M*(x+b)+I*.12],w:g,r:[0,-99,0],col:C||n.col})})}for(let d=0;d<a;d++)for(let f=0;f<h-1;f++){let p=l+d*h+f;s.tri.push(p,p+1,p+h,p+h,p+1,p+h+1)}}function Bc(s,t){let e=J0(s.V,s.tri),n=[],i=[],r=[],o=[],a=[],c=[],l=[],h=new Map,u=(f,p)=>{let x=f*2+p,m=h.get(x);if(m!==void 0)return m;h.set(x,m=n.length/3);let g=s.V[f];n.push(...g.p),i.push(...e[f]);let v=g.r[1]<-50,w=(g.r[0]+Ne.x)/(Ne.x*4)+(p?.5:0),S=(g.r[1]-Ne.y0)/(Ne.y1-Ne.y0);r.push(v?.004:w,v?.996:S);let M=g.col||t||[1,1,1],y=g.dark?.55:1;c.push(M[0]*y,M[1]*y,M[2]*y);let _=Object.entries(g.w).sort((C,A)=>A[1]-C[1]).slice(0,4),b=_.reduce((C,A)=>C+A[1],0)||1;for(let C=0;C<4;C++)o.push(_[C]?+_[C][0]:0),a.push(_[C]?_[C][1]/b:0);return m};for(let f=0;f<s.tri.length;f+=3){let p=[s.tri[f],s.tri[f+1],s.tri[f+2]],x=e[p[0]][2]+e[p[1]][2]+e[p[2]][2]<0?1:0;l.push(...p.map(m=>u(m,x)))}let d=new me;return d.setAttribute("position",new Ft(n,3)),d.setAttribute("normal",new Ft(i,3)),d.setAttribute("uv",new Ft(r,2)),d.setAttribute("color",new Ft(c,3)),d.setAttribute("skinIndex",new Ni(o,4)),d.setAttribute("skinWeight",new Ft(a,4)),d.setIndex(l),d}function kc(s,t=!0,e="#ffffff"){if(typeof document>"u")return null;let n=document.createElement("canvas");n.width=Ne.w,n.height=Ne.h;let i=n.getContext("2d");i.fillStyle=e,i.fillRect(0,0,Ne.w,Ne.h);let r=Ne.w/(Ne.x*4),o=Ne.h/(Ne.y1-Ne.y0);[0,1].forEach(c=>{i.save(),i.beginPath(),i.rect(c*Ne.w/2+0,0,Ne.w/2,Ne.h),i.clip(),i.translate(Ne.w/4+c*Ne.w/2,Ne.h*Ne.y1/(Ne.y1-Ne.y0)),i.scale(r,-o),i.lineCap=i.lineJoin="round",s(i,!!c),i.restore()}),i.fillStyle=e,i.fillRect(0,0,12,10);let a=new Cn(n);return t&&(a.colorSpace=Ce),a.anisotropy=4,a}var fe=Math.PI,K0=-6.6,kn=(s,t=0,e=1)=>Math.max(t,Math.min(e,s)),hn=(s,t,e)=>new L(s,t,e),fd=()=>typeof document<"u";function Se(s,t){let e=parseInt(s.slice(1),16),n=i=>Math.max(0,Math.min(255,Math.round(i*t)));return"#"+(n(e>>16&255)<<16|n(e>>8&255)<<8|n(e&255)).toString(16).padStart(6,"0")}var zn=(s,t,e)=>"#"+new Gt(s).lerp(new Gt(t),e).getHexString(),Bs=s=>{let t=new Gt(s);return[t.r,t.g,t.b]};function aS(s,t=1){return s.onBeforeCompile=e=>{e.uniforms.uSilk={value:t},e.vertexShader=`attribute vec3 sdir; varying vec3 vSd;
`+e.vertexShader.replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
vSd = normalMatrix * sdir;`),e.fragmentShader=`varying vec3 vSd; uniform float uSilk;
`+e.fragmentShader.replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
    #if NUM_DIR_LIGHTS > 0
    { vec3 kl = directionalLights[0].direction; vec3 kh = normalize(kl + geometryViewDir); float ns = (diffuseColor.g - vColor.g * 0.8) * 0.5;
      vec3 kt = normalize(normalize(vSd) + normal * (0.1 + ns)); float th = dot(kt, kh); float a = sqrt(max(0.0, 1.0 - th * th)); float f = clamp(dot(normal, kl) * 0.8 + 0.25, 0.0, 1.0);
      vec3 k2 = normalize(normalize(vSd) - normal * (0.16 - ns)); float t2 = dot(k2, kh); float b = sqrt(max(0.0, 1.0 - t2 * t2));
      float up = (normal.y - 0.42) / 0.3; f *= 0.22 + 0.95 * exp(-up * up); // v\u1EC7t b\xF3ng l\xE0 m\u1ED9t v\xF2ng quanh \u0111\u1EC9nh \u0111\u1EA7u; m\xE1i v\xE0 t\xF3c bu\xF4ng th\u1EB3ng \u0111\u1EE9ng th\xEC t\u1ED1i h\u01A1n
      reflectedLight.directSpecular += uSilk * f * (vec3(0.13, 0.12, 0.108) * pow(a, 90.0) + (diffuseColor.rgb * 1.3 + 0.03) * pow(b, 22.0) * 0.55); }
    #endif`)},s}function lS(s){return s.onBeforeCompile=t=>{t.fragmentShader=t.fragmentShader.replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
    #if NUM_DIR_LIGHTS > 0
    { float nl = dot(normal, directionalLights[0].direction); float w = clamp((nl + 0.45) / 1.45, 0.0, 1.0) - clamp(nl, 0.0, 1.0);
      reflectedLight.directDiffuse += diffuseColor.rgb * vec3(1.0, 0.42, 0.3) * w * 0.42;
      float fr = pow(1.0 - clamp(dot(normal, geometryViewDir), 0.0, 1.0), 3.0); reflectedLight.directDiffuse += diffuseColor.rgb * vec3(1.0, 0.72, 0.6) * fr * 0.22; }
    #endif`)},s}var zc=s=>{let t=Math.sin(s*127.1+11.7)*43758.5453;return t-Math.floor(t)},dd=[3,4,7,9,10];function cS(s){return s.figure?s.figure===2?"female":"male":s.outfit===5||[2,3,5].includes(s.hair)||[8,11].includes(s.acc)?"female":"male"}function pd(s,t,e){let n=document.createElement("canvas");n.width=s,n.height=t,e(n.getContext("2d"),s,t);let i=new Cn(n);return i.anisotropy=4,i}var hs;function hS(){return hs||!fd()?hs||null:(hs=pd(256,64,(s,t,e)=>{s.fillStyle="#e4e4e4",s.fillRect(0,0,t,e);for(let n=0;n<300;n++){let i=n*97.3%t,r=n*53%100/100;s.fillStyle=r>.5?`rgba(255,255,255,${.1+r*.35})`:`rgba(70,60,60,${.1+r*.5})`,s.fillRect(i,0,.8+r*1.6,e)}}),hs.colorSpace=Ce,hs.wrapS=hs.wrapT=hr,hs)}var uS=["#5a3a22","#7a4a24","#8a5528","#4f7a4a","#7c5a2a","#6b4fb0","#2f6fb5","#6a5240"];function dS(s){if(!fd())return null;let t=pd(256,256,e=>{e.fillStyle="#f7f3ef",e.fillRect(0,0,256,256);let n=128,i=e.createRadialGradient(n,n,50,n,n,128);i.addColorStop(0,"rgba(255,255,255,0)"),i.addColorStop(1,"rgba(190,150,140,.55)"),e.fillStyle=i,e.fillRect(0,0,256,256);let r=72,o=e.createRadialGradient(n,n+14,8,n,n,r);o.addColorStop(0,Se(s,1.75)),o.addColorStop(.55,Se(s,1.15)),o.addColorStop(.86,Se(s,.7)),o.addColorStop(1,Se(s,.28)),e.fillStyle=o,e.beginPath(),e.arc(n,n,r,0,7),e.fill();for(let c=0;c<90;c++){let l=c*2.4;e.strokeStyle=c%2?"rgba(255,240,210,.16)":"rgba(20,10,5,.2)",e.lineWidth=1.6,e.beginPath(),e.moveTo(n+Math.cos(l)*32,n+Math.sin(l)*32),e.lineTo(n+Math.cos(l)*(52+c%5*4),n+Math.sin(l)*(52+c%5*4)),e.stroke()}e.fillStyle="#0b0706",e.beginPath(),e.arc(n,n,32,0,7),e.fill();let a=e.createLinearGradient(0,n-r,0,n);a.addColorStop(0,"rgba(20,8,4,.6)"),a.addColorStop(1,"rgba(20,8,4,0)"),e.fillStyle=a,e.beginPath(),e.arc(n,n,r,0,7),e.fill(),e.fillStyle="#fff",e.beginPath(),e.arc(n-24,n-26,15,0,7),e.fill(),e.globalAlpha=.65,e.beginPath(),e.arc(n+24,n+24,7,0,7),e.fill()});return t.colorSpace=Ce,t}function fS(s,t,e,n,i,r){if(!fd())return null;let o=768,a=Math.round(o*(s.y1-s.y0)/(2*s.x)),c=pd(o,a,l=>{l.fillStyle=t,l.fillRect(0,0,o,a);let h=o/(2*s.x);l.translate(o/2,s.y1*h),l.scale(h,-h),l.lineCap="round";let u=(I,N,R,D,F,V)=>{l.save(),l.translate(I,N),l.scale(R,D);let z=l.createRadialGradient(0,0,0,0,0,1),q=pS(F);z.addColorStop(0,`rgba(${q},${V})`),z.addColorStop(1,`rgba(${q},0)`),l.fillStyle=z,l.fillRect(-1,-1,2,2),l.restore()},d=s.eye[0],f=s.eye[1],p=s.mouth,x=zn(t,"#e0405a",.6),m=Se(t,.62);[-1,1].forEach(I=>{u(I*(d+.17),p+(f-p)*.42,.33,.25,x,i?.12:n?.46:.14),u(I*d,f+.13,.3,.17,n?zn(t,"#a04a50",.55):m,n?.5:.28),u(I*d,f-.16,.24,.08,m,.25)}),u(0,p+(f-p)*.5,.17,.15,x,n?.35:.22),n||(u(0,p-.3,.55,.34,zn(t,"#4a4a52",.6),.44),u(0,p+.15,.3,.09,zn(t,"#4a4a52",.6),.4));let g=s.lid,v=zn(Se(t,.6),"#7a3a34",.35),w=(I,N,R,D,F,V)=>{l.strokeStyle=V,l.lineCap="butt";let z=q=>[0,1].map(O=>(1-q)*(1-q)*I[O]+2*q*(1-q)*N[O]+q*q*R[O]);[[3.6,.16],[2.2,.24],[1,.6]].forEach(([q,O])=>{for(let X=0;X<22;X++){let j=X/22;l.globalAlpha=F*O*Math.sin((j+.02)*fe)**.8,l.lineWidth=D*q*(.55+.45*Math.sin(j*fe)),l.beginPath(),l.moveTo(...z(j)),l.lineTo(...z(j+1/21)),l.stroke()}}),l.globalAlpha=1,l.lineCap="round"};if([-1,1].forEach(I=>{let N=g.x0+.02,R=g.x1-.02,D=(N+R)/2,F=g.y1,V=n?.055:.04;w([I*N,f+.05],[I*(D-.02),F+V*2.2],[I*R,F-.01],.014,.8,v),w([I*(N+.05),g.y0-.01],[I*D,g.y0-.05],[I*(R-.01),f-.03],.012,.4,v),u(I*.1,p+(f-p)*.34,.06,.05,m,.35)}),i){let I=Se(t,.55),N=(R,D,F)=>w(R[0],R[1],R[2],D,F,I);[.2,.31,.42].forEach((R,D)=>N([[-.4+D*.05,s.brow+R],[0,s.brow+R+.06-D*.01],[.4-D*.05,s.brow+R]],.013,.6)),[-1,1].forEach(R=>{[.05,-.02,-.09].forEach(D=>N([[R*(g.x1+.01),f+D*.7],[R*(g.x1+.09),f+D*1.2],[R*(g.x1+.19),f+D*2.2]],.01,.6)),N([[R*g.x0,g.y0-.06],[R*d,g.y0-.17],[R*g.x1,g.y0-.05]],.013,.55),N([[R*.15,p+(f-p)*.45],[R*.3,p+(f-p)*.27],[R*(s.mw+.08),p-.03]],.017,.75),N([[R*(s.mw+.015),p],[R*(s.mw+.06),p-.1],[R*(s.mw+.02),p-.22]],.013,.5),N([[R*.035,s.brow-.04],[R*.055,s.brow+.04],[R*.035,s.brow+.13]],.011,.45)})}let S=n?zn(t,"#c8283f",.62):zn(t,"#a8483f",.42),M=s.mw,y=n?.078:.058,_=n?.105:.082;if(l.fillStyle=S,l.beginPath(),l.moveTo(-M,p),l.quadraticCurveTo(-M*.5,p+y*.8,-.06,p+y*1.15),l.quadraticCurveTo(0,p+y*.75,.06,p+y*1.15),l.quadraticCurveTo(M*.5,p+y*.8,M,p),l.quadraticCurveTo(M*.5,p-_*1.25,0,p-_*1.2),l.quadraticCurveTo(-M*.5,p-_*1.25,-M,p),l.fill(),u(0,p-_*.55,M*.5,_*.45,"#ffffff",n?.3:.1),u(0,p-_*1.75,M*.7,.06,m,.4),l.strokeStyle=Se(S,.5),l.lineWidth=.014,l.beginPath(),l.moveTo(-M*.98,p+.004),l.quadraticCurveTo(0,p-.012,M*.98,p+.004),l.stroke(),r){let I=zn(e,"#1a120e",.35),R=new Gt(e).getHSL({}).l>.6?zn(e,"#8d857c",.3):I,D=7,F=()=>(D=D*16807%2147483647,D/2147483647),V=(O,X,j,at)=>{l.lineCap="round";for(let Bt=0;Bt<O;Bt++){let[Z,dt,bt,Lt]=X(F(),F()),ut=j*(.7+F()*.6);l.strokeStyle=Se(R,.75+F()*.6),l.globalAlpha=.75,l.lineWidth=at,l.beginPath(),l.moveTo(Z,dt),l.quadraticCurveTo(Z+bt*ut*.5,dt+Lt*ut*.6,Z+bt*ut+(F()-.5)*.015,dt+Lt*ut),l.stroke()}l.globalAlpha=1},z=s.mw,q=O=>p+.075+.075*(1-Math.min(1,Math.abs(O)/(z+.06)));if([-1,1].forEach(O=>{u(O*.13,p+.1,.17,.055,R,.75),V(170,(X,j)=>{let at=.012+X*(z+.03);return[O*at,q(at)+.015-j*.05,O*(.5+X*.5),-.55-X*.5]},.075,.011)}),r>=2){let O=r===2?.2:.3;u(0,p-.33,O*1.25,.2,R,.85),u(0,p-.19,.07,.06,R,.7),V(r===2?340:460,(X,j)=>{let at=(X-.5)*2*O*(.35+j*.75);return[at,p-.17-j*.3,at*.6,-1]},.085,.012),[-1,1].forEach(X=>V(130,(j,at)=>[X*(z+.035+(at-.5)*.05),p+.05-j*.33,-X*.12,-1],.08,.011))}r===3&&[-1,1].forEach(O=>{let X=j=>[O*(.3+.62*j**.75),p-.36+.2*j+.75*j**2.6];for(let j=0;j<=14;j++){let at=X(j/14);u(at[0],at[1],.17-j*.004,.17,R,.34)}V(900,(j,at)=>{let Bt=X(j);return[Bt[0]-O*(at-.35)*.16,Bt[1]+(at-.5)*.26,O*.05,-1]},.085,.012)})}let b=zn(e,"#2a1a12",.45),C=s.brow,A=n?.05:.094;[-1,1].forEach(I=>{let N=R=>[I*(d-.23+R*.5),C+Math.sin(Math.min(1,R*1.2)*fe*.6)*(n?.07:.045)-(R>.7?(R-.7)*.2:0)];l.strokeStyle=b,l.globalAlpha=.6,l.lineCap="butt";for(let R=0;R<=24;R++){let D=R/24,F=N(D),V=N(Math.min(1,D+.05));l.globalAlpha=.6*Math.min(1,.12+D*6),l.lineWidth=A*(D<.15?.55+D*3.3:1.05-(D-.15)*.95),l.beginPath(),l.moveTo(...F),l.lineTo(...V),l.stroke()}l.lineWidth=.013;for(let R=0;R<46;R++){let D=R/46,F=N(D),V=A*(1.1-D*.75)*.55*Math.min(1,.45+D*3.5);l.globalAlpha=.8*Math.min(1,.2+D*5),l.beginPath(),l.moveTo(F[0],F[1]-V),l.lineTo(F[0]+I*(.03+D*.05),F[1]+V*(1-D*.7)),l.stroke()}l.globalAlpha=1,l.lineCap="round"})});return c.colorSpace=Ce,c}var pS=s=>{let t=parseInt(s.slice(1),16);return`${t>>16},${t>>8&255},${t&255}`};function j0(s,t,e=0){let n=s.prep||(s.prep=new Map),i=t+e;if(n.has(i))return n.get(i);let r=e?j0(s,t):null,o=e?s.figs[t].face(e):s.figs[t],a=o.pos,c=s.bone,l=o.joints,h=r?r.info:$0(s,o),u=O=>hn(...l[c[O]]),d=s.quads.body,f=[],p=[],x=O=>{let X=0;for(let j=0;j<4;j++)(s.skinI[O*4+j]===c.head||s.skinI[O*4+j]===c.neck)&&(X+=s.skinW[O*4+j]);return X/255};for(let O=0;O<d.length;O+=4)([0,1,2,3].some(X=>x(d[O+X])>.5||x(d[O+X])>.02&&Math.abs(a[d[O+X]*3])<.8)?f:p).push(d[O],d[O+1],d[O+2],d[O+3]);let m=o.eyes[0],g=new Map;o.morphs.open.i.forEach((O,X)=>g.set(O,o.morphs.open.d[X*3+1]));let v=[...new Set(f)].filter(O=>Math.abs(a[O*3])<.04&&a[O*3+1]<m[1]-.35&&a[O*3+1]>l[c.head][1]-.7),w=v.filter(O=>a[O*3+1]<m[1]-.55).reduce((O,X)=>Math.max(O,a[X*3+2]),-9),S=v.filter(O=>a[O*3+2]>w-.2&&a[O*3+1]<m[1]-.5).sort((O,X)=>a[O*3+1]-a[X*3+1]),M=m[1]-.72,y=0,_=null;for(let O=1;O<S.length;O++){let X=(g.get(S[O])||0)-(g.get(S[O-1])||0);X>y&&(y=X,M=(a[S[O]*3+1]+a[S[O-1]*3+1])/2,_=[S[O],S[O-1]])}r&&r.mv&&(_=r.mv,M=(a[_[0]*3+1]+a[_[1]*3+1])/2);let b=f.reduce((O,X)=>Math.max(O,a[X*3+1]),-99),C=M-.38,A=hn(0,m[1]+.14,0),I=-9,N=9;for(let O of f)a[O*3+1]>m[1]+.25&&(I=Math.max(I,a[O*3+2]),N=Math.min(N,a[O*3+2]));A.z=(I+N)/2;let R={x0:9,x1:0,y0:9,y1:-9};{let O=s.quads.lash;for(let X of O){let j=Math.abs(a[X*3]),at=a[X*3+1];R.x0=Math.min(R.x0,j),R.x1=Math.max(R.x1,j),R.y0=Math.min(R.y0,at),R.y1=Math.max(R.y1,at)}}let D={lid:R,x:1.15,y0:C-.35,y1:m[1]+.75,eye:m,mouth:M,mw:.27,brow:m[1]+(t==="female"?.33:.3)},F=[];for(let O=0;O<f.length;O+=4)[0,1,2,3].every(X=>a[f[O+X]*3+1]>C)&&F.push(f[O],f[O+1],f[O+2],f[O],f[O+2],f[O+3]);let V=Y0(a,F,A),z={x:V(hn(1,.25,0).normalize()),f:V(hn(0,.45,1).normalize()),b:V(hn(0,.2,-1).normalize()),y:b-A.y},q={b0:r,mv:_,fig:o,info:h,headQ:f,bodyQ:p,L:D,C:A,skull:V,r:z,J0:u,top:b,chin:C};return n.set(i,q),q}var md=["play","put","roll","pass","fidget","talk","lookL","lookR"],wi=(s,t,e)=>{let n=kn((e-s)/(t-s));return n*n*(3-2*n)},Dr=(s,t,e)=>Array.isArray(s)?s.map((n,i)=>n+(t[i]-n)*e):s+(t-s)*e,Q0=(s,t,e)=>({T:Dr(s.T,t.T,e),P:Dr(s.P,t.P,e),F:Dr(s.F,t.F,e),N:Dr(s.N,t.N,e),c:Dr(s.c,t.c,e),sh:Dr(s.sh||0,t.sh||0,e)}),Vc=class{constructor(t,e,n){this.c=t,this.H=n;let i=this.g=cS(t),r=this.female=i==="female",o=this.M=j0(n,i,t.face||0),a=n.bone,c=o.fig.joints;this.own=[];let l=e.SKIN[t.skin],h=e.HAIR_COLORS[t.hairColor];this.skin=l;let u=this.K=-K0/(o.C.y+8.17);this.root=new tn;let d=this.body=new tn;this.root.add(d);let f=this.rig=new tn;f.scale.setScalar(u),f.position.set(0,-o.C.y*u,0),d.add(f),this.bones=n.bones.map(([w,S],M)=>{let y=new xr;y.name=w;let _=S<0?[0,0,0]:c[S];return y.position.set(c[M][0]-_[0],c[M][1]-_[1],c[M][2]-_[2]),y}),n.bones.forEach(([,w],S)=>(w<0?f:this.bones[w]).add(this.bones[S])),this.B=Object.fromEntries(n.bones.map(([w],S)=>[w,this.bones[S]])),this.rest=this.bones.map(w=>w.position.clone()),this.root.updateMatrixWorld(!0),this.skel=new xo(this.bones,c.map(w=>new Xt().makeTranslation(-w[0],-w[1],-w[2])));let p=this._dress(e.OUTFIT_COLORS[t.outfitColor]);this._headMesh(h,p),this._limbs(p),this._eyes(uS[t.hairColor]);let x=this.hg=new tn,m=c[a.head];x.position.set(-m[0],-m[1],-m[2]),this.B.head.add(x);let g=new ia(o.C,o.skull,h);if(Z0(g,t.hair,dd.includes(t.acc),r)&&(this.hairMat=this._own(new De({map:hS(),vertexColors:!0,roughness:.58,side:Qe})),aS(this.hairMat),x.add(this._mesh(g.geometry(),this.hairMat))),this._accessory(t.acc),t.prop){let w=new cs;q0(w,t.prop,[0,0,0]);let S=this._mesh(w.mesh(ni.prop).geometry,ni.prop);this.prop=new tn,S.scale.setScalar(1.5),this.prop.add(S),this.propSide=t.pose===2||t.pose===4?"L":"R",this.B["hand"+this.propSide].add(this.prop)}this.shadowMat=this._own(new _r({color:0,transparent:!0,opacity:.3,depthWrite:!1}));let v=this.shadow=new ae(new So(1.25,28),this.shadowMat);v.rotation.x=-fe/2,v.position.y=K0-.02,this.root.add(v),this.free=t.prop&&this.propSide==="R"?"L":"R",this.habit=(t.skin+t.hair*3+t.hairColor+t.outfit*5+(t.face||0))%4,this.fx=new tn,this.fx.scale.setScalar(.62),this.fx.position.y=.05,this.root.add(this.fx),this.chibi=1,this._hands()}_own(t){return this.own.push(t),t}_mesh(t,e){let n=new ae(t,e);return n.castShadow=n.receiveShadow=!0,n}_skinned(t,e){let n=new _o(t,e);return n.bind(this.skel,new Xt),n.frustumCulled=!1,n.castShadow=n.receiveShadow=!0,this.rig.add(n),n}_sub(t){let e=this.H,n=this.M.fig.pos,i=new Map,r=[],o=[],a=new me;for(let[d,f]of t){let p=o.length;for(let x=0;x<d.length;x+=4){let m=[0,1,2,3].map(g=>{let v=i.get(d[x+g]);return v===void 0&&(i.set(d[x+g],v=r.length),r.push(d[x+g])),v});o.push(m[0],m[1],m[2]),m[3]!==m[2]&&o.push(m[0],m[2],m[3])}a.addGroup(p,o.length-p,f)}let c=r.length,l=new Float32Array(c*3),h=new Uint16Array(c*4),u=new Float32Array(c*4);return r.forEach((d,f)=>{for(let p=0;p<3;p++)l[f*3+p]=n[d*3+p];for(let p=0;p<4;p++)h[f*4+p]=e.skinI[d*4+p],u[f*4+p]=e.skinW[d*4+p]/255}),a.setAttribute("position",new We(l,3)),a.setAttribute("skinIndex",new Ni(h,4)),a.setAttribute("skinWeight",new Ft(u,4)),a.setIndex(o),a.computeVertexNormals(),{g:a,map:i,src:r}}_headMesh(t,e){let{M:n,H:i}=this,r=n.fig.pos,o=n.L,a=this.skin,c=n.headQ,l=[],h=[],u=[],d=gS(n,i),f=mS(n.b0||n);for(let _=0;_<c.length;_+=4){let b=!0,C=0;if(![0,1,2,3].every(A=>{let I=c[_+A];return e(I,r[I*3],r[I*3+1],r[I*3+2])>.2})){for(let A=0;A<4;A++){let I=c[_+A],N=r[I*3],R=r[I*3+1],D=r[I*3+2];(Math.abs(N)>o.x-.03||R<o.y0+.02||R>o.y1-.02||d[I*3+2]<-.25)&&(b=!1),f.has(I)&&C++}(C===4?u:b?l:h).push(c[_],c[_+1],c[_+2],c[_+3])}}let p=[];for(let _=0;_<i.quads.lash.length;_+=4)r[i.quads.lash[_]*3+1]+r[i.quads.lash[_+2]*3+1]>2*o.eye[1]+.02&&p.push(...i.quads.lash.slice(_,_+4));let{g:x,map:m,src:g}=this._sub([[h,0],[l,1],[u,2],[p,3],[i.quads.teeth,4],[i.quads.tongue,5]]),v=new Float32Array(g.length*2),w=i.parts.lash[0];g.forEach((_,b)=>{let C=_-w;C>=0&&C<i.parts.lash[1]?(v[b*2]=i.lashUV[C*2],v[b*2+1]=i.lashUV[C*2+1]):(v[b*2]=r[_*3]/(2*o.x)+.5,v[b*2+1]=(r[_*3+1]-o.y0)/(o.y1-o.y0))}),x.setAttribute("uv",new We(v,2));let S=_=>lS(this._own(new De({roughness:.52,..._})));this.skinMat=S({color:a});let M=S({map:fS(o,a,t,this.female,this.c.face===7,this.female?0:this.c.beard||0)});this.faceMap=M.map;let y=_=>this._own(new De(_));this.headMesh=this._skinned(x,[this.skinMat,M,y({color:"#7a2230",roughness:.5}),y({color:this.female?"#1c110c":"#33241c",roughness:.8,side:Qe}),y({color:"#fffaf2",roughness:.25}),y({color:"#d85a62",roughness:.4})]),this.base=x.attributes.position.array.slice(),this.morph={};for(let _ in n.fig.morphs){let b=n.fig.morphs[_],C=[],A=[];b.i.forEach((I,N)=>{let R=m.get(I);R!==void 0&&(C.push(R),A.push(b.d[N*3],b.d[N*3+1],b.d[N*3+2]))}),this.morph[_]={i:C,d:A}}{let[_,b]=i.parts.teeth,C=new Map,A=F=>{for(;C.has(F)&&C.get(F)!==F;)F=C.get(F);return F},I=i.quads.teeth;for(let F=0;F<I.length;F+=4)for(let V=1;V<4;V++){let z=A(I[F]),q=A(I[F+V]);z!==q&&C.set(z,q)}let N=new Map;g.forEach((F,V)=>{if(F<_||F>=_+b)return;let z=A(F);N.has(z)||N.set(z,[]),N.get(z).push(V)});let R=[...N.values()].map(F=>[F,F.reduce((V,z)=>V+this.base[z*3+1],0)/F.length]),D=R.reduce((F,V)=>F+V[1],0)/R.length;this.upIx=R.filter(F=>F[1]>=D).flatMap(F=>F[0]),this.lowIx=R.filter(F=>F[1]<D).flatMap(F=>F[0])}this.tongueIx=g.map((_,b)=>[_,b]).filter(([_])=>_>=i.parts.tongue[0]&&_<i.parts.tongue[0]+i.parts.tongue[1]).map(_=>_[1])}_limbs(t){let{M:e,H:n}=this,i=e.fig.pos,r=[],o=a=>t(a,i[a*3],i[a*3+1],i[a*3+2])>.16;for(let a=0;a<e.bodyQ.length;a+=4)[0,1,2,3].every(c=>o(e.bodyQ[a+c]))||r.push(e.bodyQ[a],e.bodyQ[a+1],e.bodyQ[a+2],e.bodyQ[a+3]);r.length&&this._skinned(this._sub([[r,0]]).g,this.skinMat)}_eyes(t){let{M:e,H:n}=this,i=e.fig.joints[n.bone.head],r=dS(t);this.irisMap=r;let o=this._own(new De({map:r,color:r?16777215:t,roughness:.1})),[a,c]=n.parts.eyeL,l=0;for(let h=a;h<a+c;h++)l=Math.max(l,Math.abs(e.fig.pos[h*3]-e.fig.eyes[0][0]));this.eyes=e.fig.eyes.map(h=>{let u=new Qi(l*1,28,20),d=u.attributes.position,f=u.attributes.uv;for(let x=0;x<d.count;x++){let m=d.getZ(x)>0;f.setXY(x,m?d.getX(x)/l*.5+.5:.02,m?d.getY(x)/l*.5+.5:.02)}let p=this._mesh(u,o);return p.castShadow=!1,p.position.set(h[0]-i[0],h[1]-i[1],h[2]-i[2]),this.B.head.add(p),p})}_dress(t){let{M:e,H:n,c:i,female:r}=this,o=i.outfit,a=e.fig.joints,c=n.bone,{armT:l,armW:h,armL:u}=e.info,d=n.quads.tights,f=o===6,p=o===5,x=o===7,m=o===4||x,g=o===2,v=o===1,w=a[c.neck],S=a[c.armL],M=a[c.thighL][1],y=a[c.footL][1],_=a[c.shinL][1],b=a[c.spine][1],C=f?"#f6f4ee":t,A="#e8c05a",I=o===0||o===3?.36:p?.1:.985,N=M-(v?.15:g||f?.7:m?.55:.25),R=m?r?.1:0:g||f?.1:v?0:p?-.26:-.02,D=S[1]-(r?.95:.9),F=(et,At,lt,_t)=>{let qt=h[et],Q=qt>.5&&l[et]>.1?(I-l[et])*u:3,nt=qt>.5?3:p?lt-M+.4:lt-N;return Math.min(Q,nt,Math.max(w[1]+R+(_t-w[2])*(m?-.12:-.42)-lt,Math.min((Math.abs(At)-.85)*1.5,w[1]+.45-lt)))},V=v?.24:g||f?.17:m?.08:p?.07:.1,z=et=>h[et]>.5?kn(l[et]):0,q=sa(n,e.fig,{quads:d,smooth:p?6:m?5:9,f:F,off:(et,At,lt)=>V+(h[et]>.5?o===0||o===3?.13*kn(l[et]*3):g?.05:x?.16*z(et):.05:m||p?0:.11*kn((D-lt)/2))+(v&&(h[et]>.5&&l[et]>.9||h[et]<.5&&lt<N+.28)?-.13:0)});ud(q,6),Oc(q,.08);let O=hd(q).filter(et=>et.every(At=>q.V[At].p[1]>D&&Math.abs(q.V[At].p[0])<1.2))[0],X=Bs(Se(C,g?1.6:1));if(O&&m){let et=Bs(Se(C,x?.72:.9)),At=Bs(A),lt=r?0:.1,_t=r?0:.045;ra(q,O,[[-.12,.05+_t,et],[.12,.05+_t,et],[.34+lt,.05+_t,et],[.345+lt,.062+_t,At],[.385+lt,.06+_t,At],[.4+lt,.02+_t,At],[.36+lt,_t-.01,et],[.1,_t-.01,et]],{gap:.07,dip:r?.42:.3,round:1})}O&&g&&ra(q,O,[[-.1,0],[.13,0],[.17,.06],[-.1,.2]],{gap:.05,point:.2,col:[.95,.95,.96]}),O&&f&&ra(q,O,[[-.1,.03],[.27,.03],[.3,0],[.27,-.03],[0,-.03]],{gap:.14,dip:.2,round:1,col:Bs(t)}),O&&(o===0||o===3)&&ra(q,O,[[-.09,.035],[.05,.035],[.09,-.02],[.02,-.07]],{col:Bs(Se(o===3?"#f7f0df":C,.85))});let j={neck:w,sh:S,hipY:M,hemY:N,waist:b,bust:D,female:r,armL:a[c.handL],elbow:a[c.foreL],col:C,fabric:t,gold:A,o},at=(et,At,lt,_t={})=>this._skinned(Bc(et),this._own(new De({map:At,bumpMap:lt,bumpScale:1.6,color:At?16777215:C,vertexColors:!0,roughness:.82,side:Qe,..._t})));this.top=at(q,kc((et,At)=>em(et,At,j),!0,"#ffffff"),kc((et,At)=>yS(et,At,j),!1,"#808080"),m||p?{roughness:.42}:{});let Bt=["#35507c","#33363f","#23283a","#3f4c66","#f3efe6",null,"#2b3038","#f3efe6"][o],Z=g?Se(t,.42):Bt,dt=()=>-1;if(!p){let et=m?.5:0;dt=(nt,ot,mt)=>h[nt]>.3?-1:Math.min(N+.7-mt,mt-(y-(m?.25:.05)));let At=Oc(sa(n,e.fig,{quads:d,smooth:5,f:dt,off:(nt,ot,mt)=>.04+.1*kn((M-.6-mt)/1.5)+et*kn((M-1.5-mt)/4)}),.06);this._skinned(Bc(At,Bs(Z)),this._own(new De({vertexColors:!0,roughness:.85,side:Qe})));let lt=g||f?"#1c1816":m?"#7c2d2a":"#f2efe9",_t=(nt,ot,mt)=>y+.12-mt,qt=sa(n,e.fig,{quads:d,smooth:4,f:_t,off:()=>.12,move:nt=>{nt[1]<-8.02&&(nt[1]=-8.17)}});qt.V.forEach(nt=>{nt.col=Bs(nt.p[1]<-7.98?g||f?"#0d0b0a":"#ffffff":lt)}),this._skinned(Bc(qt),this._own(new De({vertexColors:!0,roughness:.5,side:Qe})));let Q=dt;dt=(nt,ot,mt)=>Math.max(Q(nt,ot,mt),_t(nt,ot,mt))}if(p||m){let et=n.parts.skirt[0],At=-9;for(let _t=et;_t<et+n.parts.skirt[1];_t++)At=Math.max(At,e.fig.pos[_t*3+1]);let lt=sa(n,e.fig,{quads:n.quads.skirt,smooth:2,f:(_t,qt,Q,nt)=>p?1:Math.min(Q-(_-1.3),.86-Math.abs(Math.sin(Math.atan2(qt,nt-.2)))),off:()=>p?.1:.2,move:(_t,qt,Q)=>{let nt=kn((At-Q)/(At+7)),ot=Math.atan2(_t[0],_t[2]);if(p){let mt=1-.13*Math.exp(-nt*22)+nt*.62+Math.cos(ot*11)*.075*Math.sqrt(nt);_t[0]*=mt,_t[2]*=mt,_t[1]-=nt*.75}else{let mt=1-.12*Math.exp(-nt*22);_t[0]*=mt,_t[2]*=mt,_t[2]+=Math.sin(_t[0]*3.2)*.05*nt+Math.sign(_t[2])*nt*.12}}});p&&lt.V.forEach(_t=>{let qt=kn((At-_t.r[1])/(At+7));_t.w={[c.hips]:1}}),ud(lt,3),Oc(lt,.05),at(lt,kc((_t,qt)=>vS(_t,qt,j),!0,"#ffffff"),null,{roughness:.42})}let bt=new cs,Lt=a[c.chest],ut=(et,At)=>_S(q,et,At);if(v){let et=Se(C,.86);bt.add(mn(.68,.28,fe*2,34),et,[0,w[1]+.02,w[2]-.12],[fe/2+.36,0,0],[1.05,1,1.15]),bt.add(Ae(.62,22,16),et,[0,w[1]-.32,w[2]-.72],[.2,0,0],[1.05,.9,.55]),[-.2,.2].forEach(At=>{let lt=w[1]-.85;bt.add(Te(.025,.025,.75,7),"#f4ecd8",[At,lt,ut(At,lt)+.05],[.12,0,0]).add(Te(.035,.035,.12,8),"#c9a23a",[At,lt-.42,ut(At,lt-.42)+.05])})}if(g&&[.55,1.05].forEach(et=>{let At=D-et-.35;bt.add(Te(.065,.065,.04,14),"#17130f",[.05,At,ut(.05,At)+.02],[fe/2,0,0])}),f&&[-.38,.38].forEach(et=>[.1,.65,1.2,1.75].forEach(At=>{let lt=D+.35-At;bt.add(Ae(.065,10,8),"#8f8a7c",[et,lt,ut(et,lt)+.01])})),m)for(let et=0;et<4;et++){let At=.12+et*.26,lt=w[1]+.02-et*.2-et*et*.035;bt.add(Ae(.05,10,8),A,[-At,lt,ut(-At,lt)+.03])}if(p)for(let et=-8;et<=8;et++){let At=et*.17;bt.add(Ae(.052,10,8),"#fdf6ec",[Math.sin(At)*.62,w[1]-.12-Math.cos(At)*.3,w[2]+.02+Math.cos(At)*.78])}if(bt.list.length){let et=this._mesh(bt.mesh(ni.prop).geometry,ni.prop);et.position.set(-Lt[0],-Lt[1],-Lt[2]),this.B.chest.add(et)}return p?(et,At,lt,_t)=>Math.max(F(et,At,lt,_t),h[et]<.3?M-lt:-1):(et,At,lt,_t)=>Math.max(F(et,At,lt,_t),dt(et,At,lt,_t))}_accessory(t){if(!t)return;let{M:e}=this,{C:n,r:i,L:r,skull:o}=e,a=new cs,c=this.c.hair===7?1:1.09;if(t===1||t===2){let[f,p,x]=r.eye,m=x+.3,g=t===2,v=g?"#15161a":"#3a2519";[-1,1].forEach(w=>{a.add(mn(.3,.028,fe*2,36),v,[w*(f+.03),p-.03,m],[0,w*.16,0],[1.08,g?.86:.95,1]),g&&a.add(Ae(.3,22,14),"#1b1d25",[w*(f+.03),p-.03,m],[0,w*.16,0],[1.05,.83,.12]),a.add(Te(.02,.02,1.15,6),v,[w*(f+.42),p+.02,m-.62],[fe/2,0,w*.12])}),a.add(Te(.022,.022,.15,8),v,[0,p+.02,m+.03],[0,0,fe/2]),this.hg.add(this._mesh(a.mesh(ni.prop).geometry,ni.prop));return}X0(a,t);let l=this._mesh(a.mesh(ni.prop).geometry,ni.prop),h=new tn;if(h.add(l),this.hg.add(h),t===8||t===11){let f=hn(.66,.6,.6).normalize(),p=n.clone().addScaledVector(f,o(f)*1.14),x=t===8?hn(.5,1.04,.46):hn(.8,.52,.64);l.position.copy(x).negate(),h.position.copy(p),h.rotation.set(-.2,.75,0),h.scale.setScalar(t===8?.75:.95);return}let u=dd.includes(t),d=(i.f+i.b)/2;h.position.copy(n),h.position.y+=u?i.y*.1:0,h.scale.set(i.x*c,i.y*c/.98,d*c/.95),t===9&&(h.position.y-=.42),t===10&&(h.position.y-=.12),t===6&&(h.position.y-=.22),t===7&&(h.scale.set(d*1.02,i.y*.86,d*1.02),h.position.y+=.1),t===5&&(h.position.y-=.12),(t===6||t===12)&&(h.position.y+=this.c.hair===7?0:.05,h.rotation.x=-.08),(t===12||t===6)&&h.scale.set(i.x*c*1,i.x*c*1.22,i.x*c),h.rotation.x+=u?-.06:0}_hands(){let{M:t,H:e}=this,n=t.fig.joints,i=e.bone;this.hand={};let r=hn(...n[i.chest]);for(let o of["L","R"]){let a=o==="L"?1:-1,c=m=>hn(...n[i[m+o]]),l=c("f31").sub(c("hand")).normalize(),h=c("f21").sub(c("f51")),u=new L().crossVectors(l,h).normalize();u.x*-a+u.y*-.5<0&&u.negate();let d=new Xt().makeBasis(l,u,new L().crossVectors(l,u)),f=new _e().setFromRotationMatrix(d).invert(),p=c("arm").sub(c("clav")),x={s:a,S:o,S0:c("arm"),up:c("fore").sub(c("arm")),fo:c("hand").sub(c("fore")),restInv:f,chest:r,clav:c("clav"),cs:p,fd:l,n:u,len:c("f31").sub(c("hand")).length(),axis:{}};for(let m=1;m<=5;m++){let g=c(`f${m}2`).sub(c(`f${m}1`)).normalize();x.axis[m]=m===1?new L().crossVectors(g,h.clone().negate().add(u).normalize()).normalize():new L().crossVectors(g,u).normalize()}this.hand[o]=x}}_arm(t,e){let n=this.hand[t],i=n.s,r=this.B,o=n.up.length(),a=n.fo.length(),c=o+a,l=D=>hn(D[0]*i,D[1],D[2]),h=kn((e.T[1]+.1)*.55)+(e.sh||0),u=new _e().setFromAxisAngle(hn(0,0,1),i*h);r["clav"+t].quaternion.copy(u);let d=n.clav.clone().add(n.cs.clone().applyQuaternion(u)),f=n.S0.clone().add(l(e.T).multiplyScalar(c)).sub(d),p=Math.min(f.length(),c*.995);f.normalize();let x=l(e.P);x.addScaledVector(f,-x.dot(f)).normalize();let m=(o*o-a*a+p*p)/(2*p),g=Math.sqrt(Math.max(0,o*o-m*m)),v=f.clone().multiplyScalar(m).addScaledVector(x,g),w=f.clone().multiplyScalar(p).sub(v),S=new _e().setFromUnitVectors(n.up.clone().normalize(),v.clone().normalize()),M=new _e().setFromUnitVectors(n.fo.clone().normalize().applyQuaternion(S),w.clone().normalize()).multiply(S),y=l(e.F).normalize(),_=l(e.N);_.addScaledVector(y,-_.dot(y)).normalize();let b=new _e().setFromRotationMatrix(new Xt().makeBasis(y,_,new L().crossVectors(y,_))).multiply(n.restInv),C=M.clone().invert().multiply(b),A=n.fo.clone().normalize(),I=hn(C.x,C.y,C.z).dot(A),N=new _e(A.x*I,A.y*I,A.z*I,C.w).normalize();N.w<0&&N.set(-N.x,-N.y,-N.z,-N.w);let R=new _e().slerp(N,.6);r["arm"+t].quaternion.copy(u.clone().invert().multiply(S)),r["fore"+t].quaternion.copy(S.clone().invert().multiply(M)),r["twist"+t].quaternion.copy(R),r["hand"+t].quaternion.copy(M.clone().multiply(R).invert().multiply(b));for(let D=1;D<=5;D++){let F=(Array.isArray(e.c)?e.c[D-1]:e.c??.25)*(D===1&&!Array.isArray(e.c)?.5:1);[.95,1.25,.8].forEach((V,z)=>r[`f${D}${z+1}${t}`].quaternion.setFromAxisAngle(n.axis[D],F*V*(D===1?.6:1.15)))}this.prop&&this.propSide===t&&(this.prop.position.copy(n.fd).multiplyScalar(n.len*.95).addScaledVector(n.n,.24),this.prop.quaternion.copy(b).invert().multiply(new _e().setFromAxisAngle(hn(1,0,0),.12)))}_stand(t,e){let n=this.c,i=Math.sin(e*fe*2),r=Math.sin(e*fe*4+(t==="L"?0:1));return this.prop&&this.propSide===t?{T:[.1,-.33+i*.012,.5],P:[.55,-1,-.35],F:[-.35,.12,1],N:[-1,0,-.35],c:[.7,.95,.98,1,1]}:n.pose===1?{T:[.1,-.66,.05],P:[1,.1,-.45],F:[-.75,-.42,.55],N:[-.55,-.2,-.8],c:.35}:n.pose===3?t==="R"?{T:[-.42,-.42,.5],P:[.8,-.75,0],F:[-1,.16,0],N:[0,-.1,-1],c:.3}:{T:[-.4,-.5,.44],P:[.8,-.75,0],F:[-1,.05,.1],N:[0,0,-1],c:.3}:n.pose===2&&t==="R"?{T:[.13+Math.sin(e*fe*8)*.06,.16,.42],P:[.6,-1,-.25],F:[.12+Math.sin(e*fe*8)*.42,1,.05],N:[0,-.05,1],c:.1}:n.pose===4&&t==="R"?{T:[-.02,-.26+i*.02,.6],P:[.6,-1,-.1],F:[-.75,0,.75],N:[-.7,0,-.7],c:[-.45,1.05,1.1,1.1,1.1]}:{T:[.13+r*.008,-.93,.13+r*.02],P:[.35,0,-1],F:[-.08,-1,.16],N:[-1,0,-.1],c:.28}}_face(){let t=this.c,e={},n=0;t.eyes===1?Object.assign(e,{blinkL:.8,blinkR:.8,smile:.35}):t.eyes===3?e.wide=.5:t.eyes===4&&Object.assign(e,{blinkL:.38,blinkR:.38}),t.eyes===2&&(this.wink=!0);let i=r=>{for(let o in r)e[o]=(e[o]||0)+r[o]};return t.mouth===0?i({smile:.5,press:.18}):t.mouth===1?i({smile:.95,open:.22,part:.2}):t.mouth===2?i({open:.42,pucker:.25,browUp:.7}):t.mouth===3?(i({smile:.6,open:.3}),n=1):i({press:.25,browDown:.12}),{m:e,tongue:n}}_applyFace(t,e){let n=this.headMesh.geometry,i=n.attributes.position;i.array.set(this.base);for(let a in t){let c=t[a],l=this.morph[a];if(!(!l||Math.abs(c)<.002))for(let h=0;h<l.i.length;h++){let u=l.i[h]*3;i.array[u]+=l.d[h*3]*c,i.array[u+1]+=l.d[h*3+1]*c,i.array[u+2]+=l.d[h*3+2]*c}}let r=!t.open&&!t.part&&!e;if(((a,c,l)=>{for(let h of a)i.array[h*3]=this.base[h*3],i.array[h*3+1]=this.base[h*3+1]+c,i.array[h*3+2]=this.base[h*3+2]+l})(this.upIx,r?0:-.03,r?-.16:-.02),this.lowIx.length){let a=this.lowIx[0]*3;for(let c of this.lowIx)for(let l=0;l<3;l++)i.array[c*3+l]=this.base[a+l]-(l===2?.5:0)}if(t.open&&!e)for(let a of this.tongueIx)i.array[a*3+1]-=.5*t.open,i.array[a*3+2]-=.25*t.open;if(e)for(let a of this.tongueIx){let c=this.base[a*3+2],l=kn((c-this.M.L.eye[2]+.55)/.5);i.array[a*3+2]+=.42*l*e,i.array[a*3+1]-=.16*l*l*e}i.needsUpdate=!0,n.computeVertexNormals()}_snap(t,e){return{...this._act(t,e),q:this.bones.map(i=>i.quaternion.clone()),p:this.bones.map(i=>i.position.clone()),y:this.body.position.y,r:this.root.rotation.y,e:this.eyes.map(i=>i.rotation.clone()),sh:this.shadow.scale.x}}_mix(t,e,n){this.bones.forEach((o,a)=>{o.quaternion.copy(t.q[a]).slerp(e.q[a],n),o.position.lerpVectors(t.p[a],e.p[a],n)}),this.body.position.y=t.y+(e.y-t.y)*n,this.root.rotation.y=t.r+(e.r-t.r)*n,this.shadow.scale.setScalar(t.sh+(e.sh-t.sh)*n),this.eyes.forEach((o,a)=>o.rotation.set(t.e[a].x+(e.e[a].x-t.e[a].x)*n,t.e[a].y+(e.e[a].y-t.e[a].y)*n,0));let i={},r=kn(n);for(let o of new Set([...Object.keys(t.m),...Object.keys(e.m)]))i[o]=(t.m[o]||0)+((e.m[o]||0)-(t.m[o]||0))*r;return{m:i,tongue:t.tongue+(e.tongue-t.tongue)*r}}pose(t,e,n){let{fx:i}=this,r,o=1,a=md.includes(t);if(a||e<0){let c=1+e,l=a?wi(0,t==="fidget"?.16:.2,e)*(1-wi(t==="fidget"?.8:.7,.995,e)):1+2.1*(c-1)**3+1.1*(c-1)**2,h=this.still||(this.still=this._snap("idle",0));r=this._mix(h,this._snap(t,a?e:0),l),a||(o=c)}else r=this._act(t,e);if(this._card(t,e),n)return r.m;this._applyFace(r.m,r.tongue),this.fxKind!==t&&(this._clearFx(),this.fxKind=t,na[t]&&na[t].make(i)),i.visible=o>.35,i.scale.setScalar(.62*kn(o*1.5-.5,.01)),na[t]&&na[t].at(i.children,Math.max(0,e))}_card(t,e){let n=this.card;if(t!=="play"){n&&(n.visible=!1);return}if(!n){n=this.card=new ae(new pn(.4,.56,.016),new De({color:"#fdfaf2",roughness:.5}));let a=new ae(new pn(.34,.5,.02),new De({color:"#b5262c",roughness:.6}));n.add(a),this.own.push(n.material,a.material),this.root.add(n)}let i=this.free,r=this.hand[i],o=.47;if(e<o||!this.cardAt){this.root.updateMatrixWorld(!0);let a=this.B["hand"+i],l=this.root.matrixWorld.clone().invert().multiply(a.matrixWorld);n.position.copy(r.fd).multiplyScalar(r.len*1.35).addScaledVector(r.n,.08).applyMatrix4(l),n.quaternion.setFromRotationMatrix(l).multiply(this.cardQ||(this.cardQ=new _e().setFromUnitVectors(hn(0,0,1),r.n))),this.cardAt=n.position.clone(),this.cardR=n.quaternion.clone()}else{let a=(e-o)/.16;n.position.copy(this.cardAt).add(hn(0,-1.5*a*a-.3*a,1.1*a)),n.quaternion.copy(this.cardR)}n.visible=e>.08&&e<o+.16}_act(t,e){let{root:n,body:i,B:r}=this,o=(M=1,y=0)=>Math.sin((e*M+y)*fe*2),a=(M,y)=>e>M&&e<y?Math.sin((e-M)/(y-M)*fe):0;this.bones.forEach((M,y)=>{M.quaternion.identity(),M.position.copy(this.rest[y])}),n.rotation.set(0,0,0),n.position.set(0,0,0),i.position.set(0,0,0);let c=this._stand("L",e),l=this._stand("R",e),{m:h,tongue:u}=this._face(),d=0,f=[0,0],p=[0,0,0],x=[0,0,0],m=[o(2)*.012,0,0],g=[0,0,0],v=[0,0,0],w=0,S=0;switch(t){case"happy":{let M=Math.abs(o(1)),y=M*M*.42;d=y,S=1-M,p[1]=o(1,.25)*.16,x[2]=o(1)*.08,m[0]=-.14,m[1]=-o(1,.25)*.14,v[0]=-.16+o(2)*.06,v[2]=o(1)*.16;let _=A=>({T:[.2+.05*o(1,A),.62+.2*o(2,A),.22],P:[1,-.4,-.1],F:[-.15,1,.1],N:[-.4,0,1],c:[.7,1.1,1.1,1.1,1.1],sh:.12});if(c=_(0),l=_(.5),this.prop){let A=this.propSide==="L"?c:l;A.F=[-.2,.3,1],A.N=[-1,0,0]}let b=this.prop&&this.habit%2?2:this.habit,C=A=>{c=A(0),l=A(.5)};if(b===1){let A=.5+.5*o(4);m[0]=-.02,d=y*.5,C(()=>({T:[-.2+A*.15,.02,.56],P:[.9,-.8,-.1],F:[-.18+A*.12,.9,.35],N:[-1,0,.1],c:.06,sh:.05}))}else if(b===2){let A=this.free,I=.5+.5*o(2),N={T:[.12,.02+.5*I,.4-.08*I],P:[1,-.7,-.1],F:[-.12,1,.12],N:[-.7,0,-.7],c:[.7,1.1,1.1,1.1,1.1],sh:.08*I},R=this._stand(A==="L"?"R":"L",e);A==="L"?(c=N,l=R):(l=N,c=R),m[1]=(A==="L"?1:-1)*(.1-.16*I),v[0]=-.08+.1*(1-I)}else b===3&&C(A=>{let I=o(2,A);return{T:[.24+.07*I,.74,.12],P:[1,-.2,-.2],F:[.1+.32*I,1,.05],N:[-.1,0,1],c:.08,sh:.16}});h={smile:1.05,open:.42+.14*M,blinkL:.62+.25*M,blinkR:.62+.25*M,browUp:.8},u=0;break}case"sad":{let M=o(1);x[0]=.14,m[0]=.13+o(1)*.03,g[0]=.12,v[0]=.2,v[1]=o(2)*.13,v[2]=-.1,p[2]=.03,c={T:[.05,-.9,.24],P:[.4,0,-1],F:[0,-1,.2],N:[-1,0,0],c:.35,sh:-.12};let y={T:[-.2,.17+M*.012,.55],P:[.7,-1,.1],F:[-.62,.78,-.12],N:[-.15,-.1,-1],c:.22};l=y,this.prop&&this.propSide==="R"&&(l=this._stand("R",e),c=y);let _=this.prop&&this.habit===1?2:this.habit;if(_===1){let b=()=>({T:[-.03,.46+M*.012,.16],P:[1,.05,.35],F:[-.7,.68,-.15],N:[-.75,-.6,-.1],c:.35,sh:.1});c=b(),l=b(),v[0]=.16,v[2]=0}else if(_===2){let b=wi(.1,.4,e)*(1-wi(.5,.75,e));m[0]=.16-.12*b,v[0]=.24-.16*b,v[1]=o(1)*.08;let C=A=>({T:[.06,-.93,.14+o(1,A)*.02],P:[.4,0,-1],F:[0,-1,.15],N:[-1,0,0],c:.3,sh:-.14+.2*b});(!this.prop||this.propSide==="R")&&(c=C(0)),(!this.prop||this.propSide==="L")&&(l=C(.3)),this.prop&&(this.propSide==="L"?c=this._stand("L",e):l=this._stand("R",e))}else if(_===3){let b=this.free,C=b==="L"?-1:1,A={T:[-.17,.09+M*.01,.4],P:[.7,-1,.2],F:[-.3,.95,.02],N:[-.6,0,-.8],c:[.6,1,1,1,1],sh:.04},I=this._stand(b==="L"?"R":"L",e);b==="L"?(c=A,l=I):(l=A,c=I),v[0]=.12,v[1]=-C*.1+o(1)*.04,v[2]=-C*.16}h={down:.95,browSad:1.1,blinkL:.55+a(.3,.6)*.45,blinkR:.55+a(.3,.6)*.45,press:.15},u=0,f[1]=-.25;break}case"smug":p[1]=-.2,w=-.12,p[2]=.05,m[1]=-.12+o(1)*.05,m[0]-=.07,v[1]=.34+o(1)*.07,v[0]=-.13+a(.45,.75)*.13,v[2]=.12+o(1)*.03,this.crossed=!0;{let M=this.c.pose;this.c={...this.c,pose:3},this.prop?(c={T:[.1,-.66,.05],P:[1,.1,-.45],F:[-.75,-.42,.55],N:[-.55,-.2,-.8],c:.35},this.propSide==="L"&&(l=c,c=this._stand("L",e))):(c=this._stand("L",e),l=this._stand("R",e)),this.c={...this.c,pose:M}}h={smile:.8,browUpL:1.2,browDown:.2,blinkL:.3,blinkR:.36,squint:.2},u=0,f[0]=-.3;break;case"nervous":{w=o(4)*.022,m[0]=.1,v[0]=.06,v[1]=o(1)*.22,v[2]=o(4,.2)*.025;let y=_=>({T:[-.13,.12+o(4,_)*.008,.34],P:[.75,-1,.3],F:[-.1,1,-.05],N:[-1,0,-.35],c:.15,sh:.18});if(c=y(0),l=y(.5),this.prop){let _=this._stand(this.propSide,e);this.propSide==="L"?c=_:l=_}h={stretch:.8,open:.16,wide:.9,browSad:1,browUp:.5},u=0,f[0]=o(1,.1)*.5;break}case"thinking":{p[1]=.12,m[1]=.06,v[0]=-.06+o(1)*.03,v[1]=-.2+o(1,.2)*.08,v[2]=-.13+o(1)*.03;let M=.55+Math.max(0,o(4))*.3,y={T:[-.25,0,.47],P:[.45,-1,.15],F:[-.45,.9,.1],N:[-.5,.1,-.9],c:[.1,M*.6,.95,1,1]},_={T:[-.42,-.46,.4],P:[.8,-.8,0],F:[-1,.12,.1],N:[0,.3,-1],c:.3};this.prop&&this.propSide==="R"?c=y:(l=y,this.prop||(c=_)),h={pucker:.25,press:.2,browUpL:.9,browDown:.35,blinkL:a(.62,.68),blinkR:a(.62,.68)},u=0,f[0]=-.35,f[1]=.35;break}case"play":case"put":{let M=this.free,y=wi(.3,.46,e),_=a(.46,.62)*.05,b={T:[.1,.16,.38],P:[1,-.5,-.3],F:[-.15,1,.15],N:[-.5,0,.9],c:[.5,.55,.9,1,1],sh:.08},C={T:[-.1,-.34+_,.8],P:[.8,-.7,-.2],F:[-.2,-.25,1],N:[-.1,-1,-.2],c:[.1,.12,.12,.15,.2],sh:0},A=Q0(t==="put"?{...b,T:[.05,-.22,.45],F:[-.3,.3,1],N:[-.2,-1,.3]}:b,C,y);M==="L"?c=A:l=A;let I=M==="L"?-1:1;m[0]=-.06+y*.22,m[1]=I*(-.16+y*.34),v[0]=-.08+y*.2,v[1]=I*y*.08,v[2]=I*(.08-y*.12),f[1]=-.35*y,h={smile:.25+y*.65,open:y*.16,part:y*.2,browDown:.55-y*.5,browUpL:y*.6,squint:.35-y*.3},u=0;break}case"roll":{let M=this.free,y=wi(.48,.6,e),_=Math.sin(e*fe*2*9)*(1-y),b=Q0({T:[.04,-.06+_*.06,.46+_*.03],P:[.9,-.8,-.1],F:[-.5,.75,.4],N:[-.8,0,-.4],c:1.05,sh:.06},{T:[0,-.4,.82],P:[.8,-.7,0],F:[-.1,.1,1],N:[-.2,.9,.2],c:.05,sh:0},y);M==="L"?c=b:l=b;let C=M==="L"?-1:1;m[0]=-.05+y*.2,m[1]=C*(-.12+y*.26),v[0]=y*.12,v[2]=C*(.1-y*.1)+_*.02,f[1]=-.3*y,h={smile:.7,open:.1+y*.25,part:.2,browUp:.3+y*.6,wide:y*.4},u=0;break}case"pass":{let M=this.free,y=Math.sin(e*fe*2*2.5),_={T:[.12+y*.05,-.12,.56],P:[.8,-.9,-.1],F:[.05+y*.42,1,.12],N:[0,-.1,1],c:.12};M==="L"?c=_:l=_,v[1]=Math.sin(e*fe*2*2.5+.6)*.24,v[0]=.07,m[0]=-.07,x[2]=(M==="L"?1:-1)*.04,h={press:.6,down:.25,browSad:.55,blinkL:.45,blinkR:.45},u=0;break}case"talk":{let M=this.free,y=M==="L"?-1:1,_=Math.abs(Math.sin(e*fe*9))*(.55+.45*Math.sin(e*fe*5+1)),b=Math.sin(e*fe*2*2),C={T:[.06+b*.04,-.2+Math.abs(b)*.05,.52],P:[.7,-1,-.2],F:[.15+b*.12,.45,.85],N:[-.45,.75,.15],c:[.15,.3+b*.1,.35,.4,.45]};M==="L"?c=C:l=C,v[0]=Math.sin(e*fe*2*3)*.05,v[1]=y*.1+Math.sin(e*fe*2)*.12,v[2]=y*.05,h={open:.08+_*.4,smile:.55,part:.15,browUp:.35+.35*Math.max(0,b),pucker:Math.max(0,Math.sin(e*fe*7))*.25},u=0;break}case"lookL":case"lookR":{let M=t==="lookL"?-1:1,y=wi(.08,.42,e),_=Math.max(a(.1,.2),a(.6,.66));v[1]=M*(.2+.32*y),v[2]=-M*.05*y,v[0]=.03*y,m[1]=M*.09*y,f[0]=M*(.95-.45*y),h={...h,browUp:.35*y,blinkL:_,blinkR:_};break}case"fidget":{let M=this.free,y=M==="L"?-1:1,_=this.c.acc===1||this.c.acc===2?2:dd.includes(this.c.acc)?1:this.habit,b,C=null;if(h={...h},_===0){let A=Math.sin(e*fe*2*6);b={T:[-.02,.5+A*.02,.06],P:[1,.1,.1],F:[-.75,.62+A*.12,-.1],N:[-.7,-.6,0],c:.45+A*.12,sh:.14},v[2]=-y*.14,v[0]=.08,f[0]=y*.3,f[1]=.3,h={press:.3,browUpL:.7,smile:.25}}else if(_===1){let A=wi(.18,.4,e)*(1-wi(.62,.8,e));b={T:[-.2,.12,.52],P:[.6,-1,.1],F:[-.7,.72,0],N:[-.2,0,-1],c:.2},v[0]=-.12*A,m[0]=-.08*A,h={open:.75*A,blinkL:A,blinkR:A,browUp:A*.8}}else if(_===2){let A=a(.36,.56);b={T:[-.1,.24+A*.03,.5],P:[.8,-.9,0],F:[-.62,.78,-.12],N:[-.3,0,-1],c:[.3,.25,.9,1,1]},v[0]=.08-A*.14,h={smile:.35,blinkL:.3+A*.5,blinkR:.3+A*.5,browUp:A*.6}}else{let A=wi(.16,.34,e);b={T:[.2,-.16,.48],P:[.5,-1,-.3],F:[.75,.3,.6],N:[-.1,1,.1],c:.2,sh:.16*A},this.prop||(C=b),v[2]=.14,v[1]=Math.sin(e*fe*4)*.18,h={press:.45,browUp:1,smile:.35}}M==="L"?(c=b,C&&(l=C)):(l=b,C&&(c=C)),u=0;break}default:{w=o(1)*.07,p[2]=-o(1)*.03,x[2]=o(1)*.035,m[1]=o(1,.1)*.07,n.rotation.y=o(1)*.1,v[0]=o(2)*.025,v[1]=o(1,-.08)*.2,v[2]=o(1,.2)*.05,f[0]=o(1,-.02)*.32;let M=Math.max(a(.28,.335),a(.78,.835));h.blinkL=Math.max(h.blinkL||0,M),h.blinkR=Math.max(h.blinkR||0,M),this.wink&&(h.blinkL=Math.max(h.blinkL,a(.42,.7)),h.smile=(h.smile||0)+a(.4,.72)*.4),h.smile=(h.smile||0)+a(.5,.95)*.2}}return r.hips.position.x+=w/this.K*.6,r.hips.rotation.set(...p),r.spine.rotation.set(...x),r.chest.rotation.set(...m),r.neck.rotation.set(v[0]*.35+g[0],v[1]*.35,v[2]*.35),r.head.rotation.set(v[0]*.65,v[1]*.65,v[2]*.65),r.head.scale.setScalar(this.chibi),this._arm("L",c),this._arm("R",l),["L","R"].forEach(M=>{let y=M==="L"?1:-1,_=t==="happy"?.3*S:.02;r["thigh"+M].rotation.set(-_,-p[1],-y*.075-p[2]),r["shin"+M].rotation.set(_*2,0,0),r["foot"+M].rotation.set(-_,0,y*.06),t==="happy"&&(d-=0)}),t==="happy"&&(d-=(1-Math.cos(.3*S))*2.6*this.K*2),i.position.y=d,this.shadow.scale.setScalar(1-Math.max(0,d)*.4),this.eyes.forEach(M=>{M.rotation.set(-f[1]*.5,f[0]*.55-0,0)}),{m:h,tongue:u}}times(t,e){this.cardAt=null;let n=120,i=[0],r=null,o=new L,a=["head","handL","handR"];for(let d=0;d<=n;d++){let f=this.pose(t,d/n,!0);this.rig.updateWorldMatrix(!0,!0);let p=[];for(let x of a)o.set(0,x==="head"?.5:0,x==="head"?1:0).applyMatrix4(this.B[x].matrixWorld),p.push(o.x,o.y,o.z);if(p.push(((f.blinkL||0)+(f.blinkR||0))*.07,(f.smile||0)*.08,(f.open||0)*.15),r){let x=0;p.forEach((m,g)=>{x+=(m-r[g])**2}),i.push(i[d-1]+Math.sqrt(x))}r=p}let c=i[n],l=i.map((d,f)=>d+c*.5*f/n),h=[],u=0;for(let d=0;d<e;d++){let f=l[n]*d/e;for(;u<n-1&&l[u+1]<=f;)u++;h.push((u+(f-l[u])/(l[u+1]-l[u]||1))/n)}return h}_clearFx(){for(let t of[...this.fx.children])this.fx.remove(t),t.geometry.dispose()}dispose(){this.root.traverse(t=>{t.geometry&&t.geometry.dispose()}),this.own.forEach(t=>{["map","bumpMap"].forEach(e=>{t[e]&&t[e]!==hs&&t[e].dispose()}),t.dispose()}),this.skel.dispose()}};function mS(s){if(s.bag)return s.bag;let t=s.fig.pos,e=s.L,n=s.headQ,i=u=>Math.abs(t[u*3])<.62&&Math.abs(t[u*3+1]-e.mouth)<.55&&t[u*3+2]>e.eye[2]-1.2,r=[];for(let u=0;u<n.length;u+=4)[0,1,2,3].every(d=>i(n[u+d]))&&r.push([n[u],n[u+1],n[u+2]],[n[u],n[u+2],n[u+3]]);let o=new Set,a=new Set;for(let u of r)for(let d of u){if(a.has(d))continue;a.add(d);let f=t[d*3],p=t[d*3+1],x=t[d*3+2];if(!(Math.abs(p-e.mouth)>.42))for(let[m,g,v]of r){if(m===d||g===d||v===d)continue;let w=t[m*3]-f,S=t[m*3+1]-p,M=t[g*3]-f,y=t[g*3+1]-p,_=t[v*3]-f,b=t[v*3+1]-p,C=M*b-y*_,A=_*S-b*w,I=w*y-S*M,N=C+A+I;if(!(Math.abs(N)<1e-9||C/N<0||A/N<0||I/N<0)&&(C*t[m*3+2]+A*t[g*3+2]+I*t[v*3+2])/N>x+.035){o.add(d);break}}}for(let u of a){let d=Math.abs(t[u*3]);d<.42&&Math.abs(t[u*3+1]-e.mouth)<.26&&t[u*3+2]<e.eye[2]-.08+(d>.25?-.12:0)&&o.add(u)}let c=new Map;for(let u of r)for(let d of u)if(o.has(d)){c.has(d)||c.set(d,new Set);for(let f of u)o.has(f)&&c.get(d).add(f)}let l=new Set([...o].filter(u=>Math.abs(t[u*3])<.2&&Math.abs(t[u*3+1]-e.mouth)<.12)),h=[...l];for(;h.length;)for(let u of c.get(h.pop())||[])!l.has(u)&&t[u*3+1]>e.mouth-.36&&(l.add(u),h.push(u));return s.bag=l}function gS(s,t){if(s.hn)return s.hn;let e=s.fig.pos,n=new Float32Array(t.n*3),i=s.headQ;for(let r=0;r<i.length;r+=4){let[o,a,c,l]=[0,1,2,3].map(f=>i[r+f]*3),h=[e[c]-e[o],e[c+1]-e[o+1],e[c+2]-e[o+2]],u=[e[l]-e[a],e[l+1]-e[a+1],e[l+2]-e[a+2]],d=[h[1]*u[2]-h[2]*u[1],h[2]*u[0]-h[0]*u[2],h[0]*u[1]-h[1]*u[0]];for(let f of[o,a,c,l])for(let p=0;p<3;p++)n[f+p]+=d[p]}for(let r=0;r<n.length;r+=3){let o=Math.hypot(n[r],n[r+1],n[r+2])||1;n[r]/=o,n[r+1]/=o,n[r+2]/=o}return s.hn=n}function _S(s,t,e){let n=9,i=.8;for(let r of s.V){if(r.p[2]<0||r.r[1]<-50)continue;let o=(r.p[0]-t)**2+(r.p[1]-e)**2;o<n&&(n=o,i=r.p[2])}return i}function ks(s,t,e,n,i){[-1,1].forEach(r=>{let[o,a]=[t.sh[0],t.sh[1]],[c,l]=[t.armL[0],t.armL[1]],h=o+(c-o)*e,u=a+(l-a)*e,d=Math.hypot(c-o,l-a),f=-(l-a)/d,p=(c-o)/d;s.strokeStyle=i,s.lineWidth=n,s.beginPath(),s.moveTo(r*(h-f),u-p),s.lineTo(r*(h+f),u+p),s.stroke()})}function xS(s,t,e,n,i,r){s.fillStyle=i;for(let o=0;o<5;o++){let a=o*1.2566;s.beginPath(),s.ellipse(t+Math.cos(a)*n*.6,e+Math.sin(a)*n*.6,n*.48,n*.36,a,0,7),s.fill()}s.fillStyle=r,s.beginPath(),s.arc(t,e,n*.24,0,7),s.fill()}function tm(s,t,e,n,i,r,o){s.save(),s.translate(t,e),s.scale(n,n),s.strokeStyle=r,s.lineWidth=.05,s.beginPath(),s.moveTo(-.9,-1.2),s.bezierCurveTo(-.5,-.4,.1,-.5,.5,.5),s.moveTo(-.3,-.5),s.quadraticCurveTo(-.6,0,-.5,.45),s.moveTo(.1,-.2),s.quadraticCurveTo(.5,-.4,.8,-.2),s.stroke(),[[-.5,.5,.28],[.5,.6,.34],[.85,-.15,.24],[-.1,-.3,.26],[-.7,-.8,.22]].forEach(([a,c,l])=>xS(s,a,c,l,i,o)),s.restore()}function em(s,t,e){let{col:n,o:i,neck:r,sh:o,bust:a,hemY:c,gold:l,fabric:h}=e,u=p=>{s.fillStyle=p,s.fillRect(-7,-9,14,20)};u(n);let d=Se(n,.8),f=Se(n,1.22);if(i===0&&(ks(s,e,.335,.05,d),!t)){let p=a-.12;s.fillStyle="#fff",s.beginPath();for(let x=0;x<10;x++){let m=x/10*fe*2+fe/2,g=x%2?.27:.62;s[x?"lineTo":"moveTo"](Math.cos(m)*g,p+Math.sin(m)*g)}s.closePath(),s.fill()}if(i===3){s.fillStyle="#f7f0df";for(let p=r[1]+1;p>c-1;p-=.62)s.fillRect(-1.55,p,3.1,.27);[.2,.32].forEach(p=>ks(s,e,p,.2,"#f7f0df"))}if(i===1&&(ks(s,e,.95,.42,d),s.fillStyle=d,s.fillRect(-3,c-.3,6,.58),t||(s.fillStyle=Se(n,.9),s.strokeStyle=Se(n,.66),s.lineWidth=.035,s.beginPath(),s.moveTo(-.62,a-1.25),s.lineTo(.62,a-1.25),s.lineTo(1,a-2),s.lineTo(.95,a-2.45),s.lineTo(-.95,a-2.45),s.lineTo(-1,a-2),s.closePath(),s.fill(),s.stroke())),i===2&&(ks(s,e,.975,.16,"#f7f7f9"),!t)){let p=a-.75,x=.74,m=r[1]+.3;s.fillStyle="#f5f6fa",s.beginPath(),s.moveTo(-x,m),s.lineTo(x,m),s.lineTo(.05,p),s.lineTo(-.02,p),s.fill(),s.fillStyle="#c42a38",s.beginPath(),s.moveTo(-.12,m),s.lineTo(.12,m),s.lineTo(.1,r[1]-.52),s.lineTo(.17,p+.3),s.lineTo(0,p),s.lineTo(-.17,p+.3),s.lineTo(-.1,r[1]-.52),s.fill(),s.strokeStyle="#e8a0a4",s.lineWidth=.035;for(let g=r[1]-.7;g>p+.2;g-=.2)s.beginPath(),s.moveTo(-.13,g),s.lineTo(.13,g+.1),s.stroke();[-1,1].forEach(g=>{s.fillStyle=Se(n,.72),s.strokeStyle=Se(n,.42),s.lineWidth=.03,s.beginPath(),s.moveTo(g*.55,m),s.lineTo(g*1.02,r[1]-.62),s.lineTo(g*.8,r[1]-.72),s.lineTo(g*.92,r[1]-.9),s.lineTo(g*.03,p-.05),s.closePath(),s.fill(),s.stroke(),s.strokeRect(g>0?.62:-1.18,c+.75,.56,.14)}),s.strokeStyle=Se(n,.42),s.beginPath(),s.moveTo(.03,p),s.quadraticCurveTo(.1,c+.6,.35,c-.3),s.stroke(),s.fillStyle="#fff",s.beginPath(),s.moveTo(.72,a+.12),s.lineTo(.8,a+.32),s.lineTo(.93,a+.18),s.lineTo(1.02,a+.34),s.lineTo(1.1,a+.14),s.fill()}if(i===4||i===7){let p=i===7?l:Se(n,1.45);if(i===7){ks(s,e,.95,.22,l);for(let x=9;x>-9;x-=1.02)for(let m=-6;m<=6;m+=1.02){let g=m+(Math.round(x/1.02)%2?.51:0);s.strokeStyle=l,s.lineWidth=.045,s.beginPath(),s.arc(g,x,.28,0,7),s.stroke(),s.lineWidth=.035,s.strokeRect(g-.09,x-.09,.18,.18),[0,1,2,3].forEach(v=>{let w=v*fe/2+fe/4;s.beginPath(),s.moveTo(g+Math.cos(w)*.13,x+Math.sin(w)*.13),s.lineTo(g+Math.cos(w)*.27,x+Math.sin(w)*.27),s.stroke()})}}else tm(s,t?0:.55,a-.55,.85,zn(n,"#ffffff",.82),p,"#ffd76a"),ks(s,e,.97,.05,p);t||(s.strokeStyle=Se(n,.62),s.lineWidth=.035,s.beginPath(),s.moveTo(0,r[1]+.3),s.quadraticCurveTo(-.3,r[1]-.15,-1.15,a+.4),s.stroke())}if(i===5){let p=s.createLinearGradient(0,a,0,c);p.addColorStop(0,f),p.addColorStop(1,n),u(p),s.fillStyle="rgba(255,255,255,.75)";for(let x=0;x<260;x++){let m=r[1]-zc(x)**1.5*2.9;s.beginPath(),s.arc((zc(x+.5)-.5)*3,m,.014+x%4*.008,0,7),s.fill()}s.strokeStyle=l,s.lineWidth=.16,s.beginPath(),s.moveTo(-3,e.waist+.15),s.lineTo(3,e.waist+.15),s.stroke()}i===6&&(ks(s,e,.955,.24,h),t||(s.strokeStyle="#b9b4a6",s.lineWidth=.035,s.beginPath(),s.moveTo(.62,r[1]),s.lineTo(.58,e.waist),s.moveTo(-.62,r[1]),s.lineTo(-.58,e.waist),s.stroke()),s.fillStyle=h,s.fillRect(-3,c-.4,6,e.waist-c+.25),s.fillStyle=Se(h,.75),s.fillRect(-3,e.waist-.28,6,.16))}function vS(s,t,e){let{col:n,gold:i,o:r}=e;if(s.fillStyle=n,s.fillRect(-7,-9,14,20),r===5){let o=s.createLinearGradient(0,1,0,-7.5);o.addColorStop(0,n),o.addColorStop(1,Se(n,1.35)),s.fillStyle=o,s.fillRect(-7,-9,14,20),s.fillStyle="rgba(255,255,255,.7)";for(let a=0;a<420;a++)s.beginPath(),s.arc((zc(a+.5)-.5)*6,1-zc(a)*8.5,.015+a%4*.01,0,7),s.fill()}r===4&&tm(s,.2,-3.6,1.4,zn(n,"#ffffff",.82),Se(n,1.45),"#ffd76a"),r===7&&em(s,!0,e)}function yS(s,t,e){if(s.fillStyle="#808080",s.fillRect(-7,-9,14,20),e.o===5)return;let n=(r,o,a)=>{[["#ffffff",0],["#000000",o*.55]].forEach(([c,l])=>{s.strokeStyle=c,s.globalAlpha=a,s.lineWidth=o,s.beginPath(),s.moveTo(r[0][0],r[0][1]-l),s.quadraticCurveTo(r[1][0],r[1][1]-l,r[2][0],r[2][1]-l),s.stroke()}),s.globalAlpha=1},i=e.o===1?1.3:e.o===4||e.o===7?.5:1;s.filter="blur(2px)",[-1,1].forEach(r=>{let[o,a]=[e.sh[0],e.sh[1]],[c,l]=[e.elbow[0],e.elbow[1]];[[.75,.55,.5],[.95,1,.42],[1.1,1.5,.36]].forEach(([h,u,d],f)=>n([[r*(o-.15),a-.75-f*.14],[r*(o-.4-h*.3),a-.9-u*.4],[r*(o-.3-h),a-.8-u*.75]],.09*i,d*i));for(let h=-2;h<=2;h++)n([[r*(c-.34+h*.12),l+.32-h*.16],[r*(c+.02+h*.1),l-.1-h*.12],[r*(c+.36+h*.08),l-.22-h*.12]],.075*i,.42*i);[0,.4,.85].forEach((h,u)=>n([[r*1.35,e.waist-h+.25],[r*.9,e.waist-h-.02],[r*(.35+u*.1),e.waist-h+.12]],.09*i,.4*i))}),s.filter="none"}var MS={Int8Array,Uint16Array,Int16Array,Uint8Array,Float32Array};function nm(s){let e=new DataView(s).getUint32(0,!0),n=JSON.parse(new TextDecoder().decode(new Uint8Array(s,4,e))),i=4+e,r=l=>{let[h,u,d]=n.buf[l];return new MS[h](s,i+u,d)},o=Object.fromEntries(n.bones.map((l,h)=>[l[0],h])),a={};for(let l in n.parts)a[l]=r("q_"+l);let c={};for(let l in n.figs){let h=n.figs[l],u=Float32Array.from(r(l+"_p"),p=>p/n.scale),d={};for(let p of h.morphs)d[p]={i:r(`${l}_${p}_i`),d:Float32Array.from(r(`${l}_${p}_d`),x=>x/n.mscale)};let f=p=>{let x=(h.faces||[])[p-1];if(!x)return c[l];let m=u.slice(),g=r(l+"_hv"),v=r(`${l}_face${p-1}`);return g.forEach((w,S)=>{for(let M=0;M<3;M++)m[w*3+M]+=v[S*3+M]*x.s}),{...c[l],pos:m,eyes:x.eyes}};c[l]={face:f,nface:(h.faces||[]).length+1,pos:u,joints:h.joints,eyes:h.eyes,morphs:d}}return{n:n.n,bones:n.bones,bone:o,parts:n.parts,quads:a,skinI:r("skinI"),skinW:r("skinW"),lashUV:r("lashUV"),figs:c}}var gd={idle:{n:30,ms:4600},happy:{n:26,ms:1700,in:7},sad:{n:18,ms:3400,in:7},smug:{n:16,ms:3400,in:7},nervous:{n:18,ms:1e3,in:6},thinking:{n:20,ms:3600,in:7},play:{n:20,ms:950,once:!0},put:{n:18,ms:900,once:!0},roll:{n:26,ms:1250,once:!0},pass:{n:20,ms:1500,once:!0},fidget:{n:22,ms:2800,once:!0},talk:{n:24,ms:2200,once:!0},lookL:{n:16,ms:2300,once:!0},lookR:{n:16,ms:2300,once:!0}},_d=300,xd=260,SS={tienlen:["play","pass"],samloc:["play","pass"],phom:["play","put"],poker:["put","pass"],xidach:["put","pass"],cangua:["roll"],typhu:["roll"],oanquan:["put"]},bS=()=>{let s=SS[document.body.dataset.game]||[];return Nr?["thinking",...s]:["thinking",...s,"happy","sad","lookL","lookR","talk","fidget","smug"]},Nr=typeof navigator<"u"&&navigator.deviceMemory&&navigator.deviceMemory<=4,wS=Nr?8e6:14e6,Gc=Nr?8e7:typeof navigator<"u"&&navigator.deviceMemory>=8?22e7:14e7,im=20,TS=Math.tan(im/2*Math.PI/180),oa={bust:{ar:1,unit:1.95,cy:-.2,l:.12,r:.12,t:.42,b:0,disc:!0},half:{ar:1.12,unit:2.08,cy:-.46,l:.24,r:.24,t:.26,b:0,fade:.08,wide:{l:.36,r:.36,t:.38}},three:{ar:198/112,unit:3.05,cy:-1.62,l:.12,r:.12,t:.14,b:0,fade:.07},full:{ar:198/112,unit:4.5,cy:-2.95,l:.1,r:.1,t:.1,b:.03},pawn:{ar:198/112,unit:4.7,cy:-2.75,l:.1,r:.1,t:.1,b:.03,chibi:1.75}},Hc=(s,t)=>{let e=oa[s];return e.wide&&!["idle","thinking","sad","nervous","lookL","lookR"].includes(t)?{...e,...e.wide}:e},AS=".seat-av, .pill-av, .cn-av, .dock-av, .base-av, .lu-fig, .profile-avatar, .pawn, .bc-dealer, .xd-dfig, .tl-me-av, .pk-me-av",ES=".seat-av, .pill-av, .cn-av, .oq-hud, .tl-me-av, .pk-me-av",CS={idle:1,sad:1,smug:1,thinking:1,pass:1,fidget:1,talk:1,lookL:1,lookR:1};function RS(s,t,e=wS){return Math.max(12,Math.min(s,Math.floor(e/t)))}function PS(s,t){s.shadowMap.enabled=!0,s.shadowMap.type=Es,s.toneMapping=zo,s.toneMappingExposure=1;let e=new Cr(s);t.environment=e.fromScene(new Uc,.04).texture,t.environmentIntensity=.42,e.dispose(),t.add(new Oi(16774378,9071218,.62));let n=new jn(16773346,1.6);n.position.set(-3.2,4.6,7.5),n.castShadow=!0,n.shadow.mapSize.set(640,640),n.shadow.bias=-.001,n.shadow.normalBias=.045,n.shadow.radius=5,Object.assign(n.shadow.camera,{left:-4,right:4,top:4,bottom:-7,near:1,far:22}),t.add(n),t.userData.key=n;let i=new jn(16763034,1.9);i.position.set(4,2.8,-4),t.add(i);let r=new jn(11127551,.8);r.position.set(-4,1.5,-3.5),t.add(r)}function IS(s,t){let e=s.length-1;for(;e>0&&s[e]>t;)e--;let n=e+1<s.length?s[e+1]:1;return e+Math.min(.999,(t-s[e])/(n-s[e]||1))}var Wc=class{constructor(t){this.o=t,this.A=t.Avatar;let e=this.renderer=new as({alpha:!0,antialias:!0,powerPreference:"low-power"});e.setPixelRatio(1),e.setClearColor(0,0),e.autoClear=!1,e.domElement.addEventListener("webglcontextlost",()=>{this.stop(),t.onLost&&t.onLost()}),this.gw=0,this.gh=0;let n=this.scene=new $n;PS(e,n),this.turn=new tn,n.add(this.turn),this.cam=new He(im,1,.5,60),this.chars=new Map,this.sheets=new Map,this.jobs=[],this.on=new Map,this.live=document.getElementsByClassName("c3d"),this.raf=0,this.gap=0,this.nextBake=0,this.gone=new Set,this.sumDt=0,this.cntDt=0,this.ema=16,this.last=0,this.calm=!1,this._tick=this._tick.bind(this),fetch(t.model||"models/human.bin").then(i=>{if(!i.ok)throw new Error("HTTP "+i.status);return i.arrayBuffer()}).then(i=>{this.H=nm(i),this.wake()}).catch(i=>{this.dead||(console.warn("Kh\xF4ng t\u1EA3i \u0111\u01B0\u1EE3c l\u01B0\u1EDBi nh\xE2n v\u1EADt:",i),t.onLost&&t.onLost())}),this.mo=new MutationObserver(()=>this.scan()),this.mo.observe(document.body,{childList:!0,subtree:!0}),this.scan()}stop(){this.mo.disconnect(),cancelAnimationFrame(this.raf),this.raf=0,this.dead=!0;for(let t of this.sheets.values())t.canvas.width=0;for(let t of this.chars.values())t.dispose();this.on.clear(),this.sheets.clear(),this.chars.clear(),this.jobs=[],this.renderer.dispose()}scan(){if(this.dead)return;let t=!1;for(let e=0;e<this.live.length;e++){let n=this.live[e];this.on.has(n)||(this._mount(n),t=!0)}t&&this.wake()}wake(){!this.raf&&!this.dead&&(this.raf=requestAnimationFrame(this._tick))}_mount(t){let e=this.A.info(t.dataset.av3),n={el:t,inf:e,emo:e&&e.emotion||"idle",t0:performance.now(),frame:"",sheet:null,cv:null},i=null;if(e)for(let r of this.on.values())!r.el.isConnected&&r.cv&&r.inf.id===e.id&&!r.liveView&&!!r.inf.full==!!e.full&&(i=r);this.on.set(t,n),e&&(n.anim=!!t.closest(AS),n.liveView=!!t.closest(".ae-preview"),n.kind=e.full?t.closest(".pawn")?"pawn":n.liveView||t.closest(".bc-dealer, .xd-dfig")?"three":"full":t.closest(ES)?"half":"bust",n.kind!=="half"&&md.includes(n.emo)&&(n.emo="idle"),n.fid=n.t0+7e3+Math.random()*16e3,i&&(i.kind!==n.kind||!n.anim)&&(i=null),(n.liveView||!this._ready(n,i))&&(n.liveView&&this.lastLive?(t.appendChild(this.lastLive),n.ghost=this.lastLive,this.lastLive=null):n.cv||t.appendChild(this.A.node(t.dataset.av3))),n.kind==="half"&&n.emo==="thinking"&&!(i&&i.emo==="thinking")&&(this.upNow={st:n,at:n.t0+350}),e.emotion&&this.o.onEmote&&this.o.onEmote(t,e.emotion))}_beside(t,e){let n=t.el.getBoundingClientRect().left;for(let i of this.on.values())if(i!==t&&i.kind==="half"&&i.vis&&(i.el.getBoundingClientRect().left-n)*e>=40)return!0;return!1}_glance(t){let{st:e}=this.upNow;if(this.upNow=null,this.calm||!e.el.isConnected)return;let n=e.el.getBoundingClientRect().left;for(let i of this.on.values()){if(i===e||i.kind!=="half"||!i.vis||!i.cur||i.emo!=="idle"||i.cur.s.emo!=="idle"||Math.random()<.3)continue;let r=n-i.el.getBoundingClientRect().left;if(Math.abs(r)<40)continue;let o=this._sheet(i,r<0?"lookL":"lookR",!0);o&&o.done>=o.tot&&(i.look={s:o,at:t+Math.random()*500})}}_sheet(t,e,n){t.w||(t.w=t.el.offsetWidth);let i=t.w;if(!i)return null;let r=Hc(t.kind,e),o=Math.min(window.devicePixelRatio||1,Nr||i>130?2:3),a=Math.max(24,Math.round(i*o)),c=Math.round(a*(1+r.l+r.r)),l=Math.round(a*r.ar*(1+r.t+r.b)),h=t.inf,u=[h.id,t.kind,a,h.ring||"",h.noBg?1:0,t.anim?"a":"s"].join("|"),d=u+"|"+e,f=this.sheets.get(d);if(!f&&!n){let p=gd[e]||gd.idle,x=t.anim&&p.in?Nr?5:p.in:0,m=t.anim?RS(p.n,c*l*4):1,g=m+x,v=Math.min(g,Math.max(1,Math.floor(4096/c)),Math.ceil(Math.sqrt(g*l/c))),w=document.createElement("canvas");w.width=w.height=1,f={id:d,base:u,inf:h,kind:t.kind,emo:e,px:a,fw:c,fh:l,n:m,ni:x,tot:g,cols:v,ms:p.ms,once:!!p.once,canvas:w,g:w.getContext("2d"),done:0,bytes:0,est:v*c*Math.ceil(g/v)*l*4,seen:!0},this.sheets.set(d,f),this.jobs.push(f)}return f}_ready(t,e){let n=t.sheet||(t.sheet=this._sheet(t,t.emo));if(!n)return!1;let i=n.used=performance.now();e&&(t.old=e),e=t.old;let r=n.done>=n.tot;if(e&&e.cur&&e.cur.s===n&&!n.once)return t.cur=e.cur,t.fid=e.fid,t.look=e.look,t.old=null,this._paint(t,i),!0;let o=n.ni&&n.emo!=="thinking"&&n.done;if(e&&!r&&e.cur&&!o){if(!t.cur){let c=this._sheet(t,"idle",!0);t.cur=!e.cur.s.once||!c||c.done<c.tot?e.cur:{s:c,t0:i,seg:"loop"}}if(t.cur.s.emo!==t.emo)return this._paint(t,i),!1}if(!n.done)return!1;if(t.cur&&t.cur.s===n)return!0;let a=t.cur&&t.cv?t:e&&e.cv?e:null;if(t.old=null,a&&(r||o)){let c=a.cur,l=c.s;t.emo==="idle"&&l.ni&&l.done>=l.tot&&c.seg!=="out"?(t.cur={s:l,t0:i,seg:"out",next:n},c.seg!=="in"&&this._ghost(t,a,i,110)):(t.cur={s:n,t0:i,seg:n.ni&&r?"in":"loop"},this._ghost(t,a,i,130))}else t.cur={s:n,t0:n.emo==="idle"?i-this._phase(t)*n.ms:i,seg:"loop"};return this._paint(t,i),!0}_ghost(t,e,n,i){let r=document.createElement("canvas");r.width=e.cv.width,r.height=e.cv.height,r.getContext("2d").drawImage(e.cv,0,0),t.gh={cv:r,V:e.view,t0:n,ms:i}}_frame(t,e){let n=t.cur,i=e-n.t0;if(n.seg==="in"){if(i<_d)return{s:n.s,a:n.s.n+i/_d*n.s.ni};n.seg="loop",n.t0+=_d,i=e-n.t0}if(n.seg==="out"){if(i<xd)return{s:n.s,a:n.s.n+(1-i/xd)*(n.s.ni-.01)};n=t.cur={s:n.next,t0:n.t0+xd,seg:"loop"},i=e-n.t0}let r=n.s;if(r.n===1)return{s:r,a:0};if(r.done<r.tot)return r.emo!=="idle"&&(n.t0=e),{s:r,a:0};if(r.once&&i>=r.ms){let o=this._sheet(t,"idle");return!o||o.done<o.tot?(o&&(o.used=e),{s:r,a:r.n-.01}):(t.cur={s:o,t0:e,seg:"loop"},t.fid=e+9e3+Math.random()*18e3,{s:o,a:0})}if(t.look&&e>t.look.at){let o=t.look.s;if(t.look=null,r.emo==="idle"&&t.emo==="idle"&&t.cv&&this.sheets.has(o.id))return o.used=e,this._ghost(t,t,e,160),t.cur={s:o,t0:e,seg:"loop"},{s:o,a:0}}if(r.emo==="idle"&&t.emo==="idle"&&e>t.fid&&!this.calm){let o=Math.floor(i/r.ms);if(n.lap!==void 0&&o>n.lap){let a=this._sheet(t,"fidget",!0);if(n.lap=o,a&&a.done>=a.tot)return a.used=e,t.cur={s:a,t0:e,seg:"loop"},{s:a,a:0};t.fid=e+5e3}n.lap=o}else r.emo==="idle"&&(n.lap=Math.floor(i/r.ms));return{s:r,a:IS(r.at,r.once?Math.min(.999,i/r.ms):i/r.ms%1)}}_paint(t,e){let{s:n,a:i}=this._frame(t,e);n.used=e,t.cv||(t.cv=document.createElement("canvas"),t.g=t.cv.getContext("2d"),t.el.replaceChildren(t.cv)),t.shown!==n.id&&(t.shown=n.id,t.view=Hc(n.kind,n.emo),t.px=n.px,(t.cv.width!==n.fw||t.cv.height!==n.fh)&&(t.cv.width=n.fw,t.cv.height=n.fh),this._place(t.cv,n.kind,n.emo),t.frame="");let r=Math.min(n.tot-1,Math.floor(i)),o=(CS[n.emo]||r>=n.n)&&n.done>=n.tot&&n.n>1?Math.round((i-Math.floor(i))*4)/4:0,a=t.gh,c=a?1-(e-a.t0)/a.ms:0;a&&c<=0&&(t.gh=null,t.frame="");let l=`${r}:${o}`;if(l===t.frame&&!t.gh)return;t.frame=l;let h=t.g,u=d=>h.drawImage(n.canvas,d%n.cols*n.fw,Math.floor(d/n.cols)*n.fh,n.fw,n.fh,0,0,n.fw,n.fh);if(h.clearRect(0,0,n.fw,n.fh),u(r),o&&(h.globalAlpha=o,u(r>=n.n-1&&(r===n.tot-1||r===n.n-1)?n.once?r:0:r+1),h.globalAlpha=1),t.gh){let d=t.view,f=a.V,p=d.ar;h.globalAlpha=Math.min(1,c),h.drawImage(a.cv,(d.l-f.l)*n.px,(d.t-f.t)*n.px*p),h.globalAlpha=1}}_place(t,e,n){let i=Hc(e,n);t.className="c3d-cv",t.style.cssText=`left:${-i.l*100}%;top:${-i.t*100}%;width:${(1+i.l+i.r)*100}%;height:${(1+i.t+i.b)*100}%`}_drop(t){t.canvas.width=0,this.sheets.delete(t.id),this.jobs=this.jobs.filter(e=>e!==t);for(let e of this.on.values())(e.sheet===t||e.cur&&(e.cur.s===t||e.cur.next===t))&&(e.sheet=e.cur=e.old=null,e.shown=e.frame="",e.still=!1)}_evict(){let t=0;for(let n of this.sheets.values())t+=n.bytes;if(t<Gc)return;let e=new Set([...this.on.values()].flatMap(n=>[n.sheet,n.cur&&n.cur.s,n.cur&&n.cur.next]));for(let n of[...this.sheets.values()].sort((i,r)=>(i.used||0)-(r.used||0))){if(t<Gc*.7)break;e.has(n)||!n.used||!n.bytes||(this.gone.add(n.id),t-=n.bytes,n.canvas.width=0,this.sheets.delete(n.id),this.jobs=this.jobs.filter(i=>i!==n))}}_tick(t){if(this.raf=0,this.dead)return;let e=Math.min(200,t-(this.last||t));this.last=t,e&&(this.ema+=(e-this.ema)*.02),e&&(this.sumDt+=e,this.cntDt++),this.ema>34&&!this.jobs.length?this.calm=!0:this.ema<22&&(this.calm=!1);let n=!1,i=t-(this.lookAt||0)>500;if(i){this.lookAt=t;for(let r of this.sheets.values())r.seen=!1;this.bases=new Set}for(let[r,o]of this.on){if(!r.isConnected){this._unmount(o),this.on.delete(r);continue}if(o.inf){if((i||o.vis===void 0)&&(o.vis=r.offsetWidth>0),i&&o.vis&&o.sheet&&this.bases.add(o.sheet.base),!o.vis){o.wait=!0;continue}if(o.wait=!1,o.liveView){this._liveFrame(o,t),n=!0;continue}if(!o.cur||o.sheet!==o.cur.s&&o.old){n=!0,!this._ready(o)&&o.cur&&o.cv&&this._paint(o,t);continue}if(!o.anim){o.cur.s.done&&!o.still&&(o.still=!0,this._paint(o,t));continue}n=!0,!(this.calm&&o.cur.s.emo==="idle"&&!o.gh&&!r.closest(".turn"))&&this._paint(o,t)}}if(this.upNow&&performance.now()>this.upNow.at&&this._glance(performance.now()),i){for(let r of this.sheets.values())r.seen=this.bases.has(r.base);this._warm()}this._bake(),this.jobs.some(r=>r.seen)&&(n=!0),n?this.wake():[...this.on.values()].some(r=>r.wait)&&(clearTimeout(this.tm),this.tm=setTimeout(()=>this.wake(),400))}_warm(){if(this.calm||this.gap>400||!this.H||this.jobs.some(e=>e.seen))return;let t=0;for(let e of this.sheets.values())t+=e.bytes;for(let e of bS())for(let n of this.on.values()){if(!n.vis||!n.anim||!n.cur||n.kind!=="half"&&!(n.kind==="full"&&e==="fidget"&&!Nr)||this._sheet(n,e,!0)||e.startsWith("look")&&!this._beside(n,e==="lookL"?-1:1))continue;let i=n.sheet.base+"|"+e;if(this.gone.has(i))continue;let r=this._sheet(n,e);if(r){r.used=performance.now();for(let o of[...this.sheets.values()].sort((a,c)=>(a.used||0)-(c.used||0))){if(t+r.est<=Gc*.8)break;o===r||this.bases.has(o.base)||!o.bytes||(t-=o.bytes,this._drop(o))}t+r.est>Gc*.8&&(this.sheets.delete(r.id),this.jobs.pop(),this.gone.add(i));return}}}_phase(t){if(t.ph===void 0){let e=0;for(let n of t.inf.id)e=(e*31+n.charCodeAt(0))%997;t.ph=t.emo==="idle"?e/997:0}return t.ph}_pick(){let t=new Map;for(let i of this.on.values())i.vis!==!1&&i.sheet&&i.sheet.done<i.sheet.tot&&t.set(i.sheet,Math.max(t.get(i.sheet)||0,!i.cv&&!i.sheet.done?4:!i.sheet.done&&i.sheet.ni&&i.emo!=="thinking"?3.95:2));let e=null,n=-1;for(let i of this.jobs){if(!i.seen)continue;let r=(i.emo==="idle"&&!(t.get(i)>3)?3:t.get(i)||0)+i.done/i.tot*.9;r>n&&(n=r,e=i)}return e}_bake(){let t=performance.now();if(this.H){if(t<this.nextBake){let e=!1;for(let n of this.on.values())n.vis&&n.cur&&n.sheet&&!n.sheet.done&&n.sheet.ni&&n.emo!=="thinking"&&(e=!0);if(!e)return}if(this.cntDt&&this.jobs.length){let e=this.sumDt/this.cntDt;this.gap=window.C3D_RUSH?0:e>26?Math.min(2500,this.gap*1.6+40):this.gap*.75,this.gap<12&&(this.gap=0),this.sumDt=this.cntDt=0}for(;this.jobs.length;){let e=this._pick();if(!e)return;let n=this._char(e.inf);if(!n.ready){this.jobs.length>1&&this.jobs.push(this.jobs.splice(this.jobs.indexOf(e),1)[0]);return}if(e.bytes||(e.canvas.width=e.cols*e.fw,e.canvas.height=Math.ceil(e.tot/e.cols)*e.fh,e.bytes=e.canvas.width*e.canvas.height*4,this._evict()),this._render(n,e.kind,e.emo,e.n===1?.12:e.done>=e.n?(e.done-e.n)/e.ni-1:(e.at||(e.at=n.times(e.emo,e.n)))[e.done],e.fw,e.fh),this._compose(e.g,e.done%e.cols*e.fw,Math.floor(e.done/e.cols)*e.fh,e),++e.done>=e.tot&&this.jobs.splice(this.jobs.indexOf(e),1),performance.now()-t>6||this.gap){this.nextBake=performance.now()+this.gap;return}}}}_char(t){let e=this.chars.get(t.id);if(e)this.chars.delete(t.id);else{e=new Vc(t.c,this.A,this.H);let n=()=>{e.ready=!0,this.wake()};if(this.renderer.compileAsync(e.root,this.cam,this.scene).then(n,n),this.chars.size>7){let[i,r]=this.chars.entries().next().value;r.dispose(),this.chars.delete(i)}}return this.chars.set(t.id,e),e}_render(t,e,n,i,r,o,a=0){let c=this.renderer;(r>this.gw||o>this.gh)&&(this.gw=Math.max(this.gw,r),this.gh=Math.max(this.gh,o),c.setSize(this.gw,this.gh,!1));let l=Hc(e,n),h=this.cam;t.chibi=l.chibi||1,t.pose(n,i),this.turn.clear(),this.turn.add(t.root),this.turn.rotation.y=a;let u=l.unit*l.ar,d=u*(1+l.t+l.b)/2,f=l.cy+u*(l.t-l.b)/2,p=l.unit*(l.r-l.l)/2,x=d/TS;h.aspect=r/o,h.position.set(p,f+x*.045,x),h.lookAt(p,f,0),h.updateProjectionMatrix();let m=this.scene.userData.key,g=l.unit<3;m&&this.near!==g&&(this.near=g,Object.assign(m.shadow.camera,g?{left:-2.1,right:2.1,top:2.2,bottom:-3}:{left:-4,right:4,top:4,bottom:-7}),m.shadow.camera.updateProjectionMatrix()),c.setScissorTest(!0),c.setViewport(0,0,r,o),c.setScissor(0,0,r,o),c.clear(),c.render(this.scene,h)}_compose(t,e,n,i){let{fw:r,fh:o,px:a}=i,c=this.renderer.domElement,l=this.gh-o;if(t.save(),t.beginPath(),t.rect(e,n,r,o),t.clip(),oa[i.kind].disc){let h=e+r/2,u=n+o-a/2,d=a/2;if(!i.inf.noBg){let f=this.A.BG[i.inf.c.bg],p=t.createRadialGradient(h-d*.3,u-d*.45,d*.1,h,u,d);p.addColorStop(0,"#ffffff"),p.addColorStop(.35,f),p.addColorStop(.82,f),p.addColorStop(1,"rgba(40,20,20,.55)"),t.beginPath(),t.arc(h,u,d,0,7),t.fillStyle=f,t.fill(),t.fillStyle=p,t.fill()}i.inf.ring&&(t.beginPath(),t.arc(h,u,d*.945,0,7),t.lineWidth=d*.11,t.strokeStyle=i.inf.ring,t.stroke()),t.beginPath(),t.moveTo(e,n),t.lineTo(e+r,n),t.lineTo(e+r,u),t.lineTo(h+d,u),t.arc(h,u,d,0,Math.PI),t.lineTo(e,u),t.closePath(),t.clip()}if(t.drawImage(c,0,l,r,o,e,n,r,o),this._fade(t,e,n,r,o,oa[i.kind].fade),i.kind==="half")for(let h of[0,1]){let u=r*.07,d=t.createLinearGradient(h?e+r:e,0,h?e+r-u:e+u,0);d.addColorStop(0,"rgba(0,0,0,1)"),d.addColorStop(1,"rgba(0,0,0,0)"),t.globalCompositeOperation="destination-out",t.fillStyle=d,t.fillRect(h?e+r-u:e,n,u,o),t.globalCompositeOperation="source-over"}t.restore()}_fade(t,e,n,i,r,o){if(!o)return;let a=r*o,c=t.createLinearGradient(0,n+r-a,0,n+r);c.addColorStop(0,"rgba(0,0,0,0)"),c.addColorStop(1,"rgba(0,0,0,1)"),t.globalCompositeOperation="destination-out",t.fillStyle=c,t.fillRect(e,n+r-a,i,a),t.globalCompositeOperation="source-over"}_liveFrame(t,e){if(t.el.offsetWidth===0||!this.H||t.lastT&&e-t.lastT<30)return;if(t.lastT=e,!t.cv){let a=oa[t.kind],c=Math.round(t.el.offsetWidth*Math.min(2,window.devicePixelRatio||1)),l=t.cv=document.createElement("canvas");l.width=Math.round(c*(1+a.l+a.r)),l.height=Math.round(c*a.ar*(1+a.t+a.b)),this._place(l,t.kind),t.g=l.getContext("2d"),t.el.replaceChildren(l),this.spin=this.spin||{yaw:0,v:0},l.style.touchAction="pan-y",l.style.pointerEvents="auto",l.style.cursor="grab",l.onpointerdown=h=>{this.spin.x=h.clientX,l.setPointerCapture(h.pointerId)},l.onpointermove=h=>{if(this.spin.x==null)return;let u=h.clientX-this.spin.x;this.spin.x=h.clientX,this.spin.yaw+=u*.022,this.spin.v=u*.022},l.onpointerup=l.onpointercancel=()=>{this.spin.x=null}}let n=this.spin;if(n.x==null){n.yaw+=n.v,n.v*=.93;let a=Math.round(n.yaw/(Math.PI*2))*Math.PI*2;Math.abs(n.v)<.01&&(n.yaw+=(a-n.yaw)*.05)}let i=t.cv.width,r=t.cv.height,o=this._char(t.inf);o.ready&&(this._render(o,t.kind,"idle",e/gd.idle.ms%1,i,r,n.yaw),t.g.clearRect(0,0,i,r),t.g.drawImage(this.renderer.domElement,0,this.gh-r,i,r,0,0,i,r),this._fade(t.g,0,0,i,r,oa[t.kind].fade))}_unmount(t){t.liveView&&t.cv&&(this.lastLive=t.cv)}debug(){return{todo:this.jobs.filter(t=>t.seen).map(t=>`${t.kind} ${t.emo} ${t.fw}x${t.fh} ${t.done}/${t.tot}`),gap:Math.round(this.gap),on:this.on.size,shown:[...this.on.values()].filter(t=>t.cv).length,jobs:this.jobs.length,sheets:this.sheets.size,mb:Math.round([...this.sheets.values()].reduce((t,e)=>t+e.bytes,0)/1e5)/10,calm:this.calm,now:[...this.on.values()].filter(t=>t.cur&&t.anim&&t.vis).map(t=>`${t.kind} ${t.emo}>${t.cur.s.emo}:${t.cur.seg}${t.gh?"+":""}`)}}};function LS(s,t={}){let e=new Pc(s,{tier:t.tier||0,onSlow:t.onSlow});e.useTicker(wn);let n=new Ic(e,wn);return n.onImpact=(i,r)=>{if(!window.FX||!window.FX.impact)return;let o=s.getBoundingClientRect();window.FX.impact({left:o.left+i.x-i.w/2,top:o.top+i.y-i.w*.7,width:i.w,height:i.w*1.4},r,{red:r>.7})},wn.globalTimeline.timeScale(t.slow?1/t.slow:1),document.fonts&&document.fonts.load&&Promise.all([document.fonts.load('800 40px "Playfair Display"'),document.fonts.load('40px "Playfair Display"')]).then(()=>e.redrawAtlas()).catch(()=>{}),{sync(i,r){let o=V0(i);if(!o)return!1;let a=document.documentElement.classList.contains("big-mode");return a!==e.big&&(e.big=a,e.redrawAtlas()),n.sync(o,r||{}),!0},hover(i){n.hover(i)},fx(i,r){i==="win"?n.win(r):i==="chop"?n.chop():i==="lose"?n.lose(r):i==="fly"&&r&&n.flight(r.from,r.to,r.delay)},setSlow(i){wn.globalTimeline.timeScale(i?1/i:1)},clear(){n.clearAll(),e.ambient=!1,e.requestRender()},tier(){return ls[e.tierIdx].name},degrade(){let i=e.degrade();return e.requestRender(),i},debug(){return n.debug()},destroy(){n.clearAll(),e.dispose()}}}function DS(s={}){return new Nc(wn,{dpr:s.lite?1.25:1.75,shadows:!s.lite,onLost:s.onLost})}function NS(s){return new Wc(s)}window.Table3DEngine={create:LS,createDice:DS,createChars:NS,version:3};})();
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
