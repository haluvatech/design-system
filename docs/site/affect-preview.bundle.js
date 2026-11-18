(()=>{var M1=Object.create;var jf=Object.defineProperty;var C1=Object.getOwnPropertyDescriptor;var R1=Object.getOwnPropertyNames;var A1=Object.getPrototypeOf,D1=Object.prototype.hasOwnProperty;var pi=(e,t)=>()=>{try{return t||e((t={exports:{}}).exports,t),t.exports}catch(a){throw t=0,a}};var L1=(e,t,a,i)=>{if(t&&typeof t=="object"||typeof t=="function")for(let n of R1(t))!D1.call(e,n)&&n!==a&&jf(e,n,{get:()=>t[n],enumerable:!(i=C1(t,n))||i.enumerable});return e};var N=(e,t,a)=>(a=e!=null?M1(A1(e)):{},L1(t||!e||!e.__esModule?jf(a,"default",{value:e,enumerable:!0}):a,e));var Wf=pi(xe=>{"use strict";var Ms=Symbol.for("react.transitional.element"),H1=Symbol.for("react.portal"),O1=Symbol.for("react.fragment"),B1=Symbol.for("react.strict_mode"),U1=Symbol.for("react.profiler"),q1=Symbol.for("react.consumer"),j1=Symbol.for("react.context"),Y1=Symbol.for("react.forward_ref"),K1=Symbol.for("react.suspense"),V1=Symbol.for("react.memo"),Xf=Symbol.for("react.lazy"),G1=Symbol.for("react.activity"),Yf=Symbol.iterator;function X1(e){return e===null||typeof e!="object"?null:(e=Yf&&e[Yf]||e["@@iterator"],typeof e=="function"?e:null)}var $f={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},Zf=Object.assign,Pf={};function ur(e,t,a){this.props=e,this.context=t,this.refs=Pf,this.updater=a||$f}ur.prototype.isReactComponent={};ur.prototype.setState=function(e,t){if(typeof e!="object"&&typeof e!="function"&&e!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,e,t,"setState")};ur.prototype.forceUpdate=function(e){this.updater.enqueueForceUpdate(this,e,"forceUpdate")};function Qf(){}Qf.prototype=ur.prototype;function Cs(e,t,a){this.props=e,this.context=t,this.refs=Pf,this.updater=a||$f}var Rs=Cs.prototype=new Qf;Rs.constructor=Cs;Zf(Rs,ur.prototype);Rs.isPureReactComponent=!0;var Kf=Array.isArray;function zs(){}var nt={H:null,A:null,T:null,S:null},If=Object.prototype.hasOwnProperty;function As(e,t,a){var i=a.ref;return{$$typeof:Ms,type:e,key:t,ref:i!==void 0?i:null,props:a}}function $1(e,t){return As(e.type,t,e.props)}function Ds(e){return typeof e=="object"&&e!==null&&e.$$typeof===Ms}function Z1(e){var t={"=":"=0",":":"=2"};return"$"+e.replace(/[=:]/g,function(a){return t[a]})}var Vf=/\/+/g;function Ns(e,t){return typeof e=="object"&&e!==null&&e.key!=null?Z1(""+e.key):t.toString(36)}function P1(e){switch(e.status){case"fulfilled":return e.value;case"rejected":throw e.reason;default:switch(typeof e.status=="string"?e.then(zs,zs):(e.status="pending",e.then(function(t){e.status==="pending"&&(e.status="fulfilled",e.value=t)},function(t){e.status==="pending"&&(e.status="rejected",e.reason=t)})),e.status){case"fulfilled":return e.value;case"rejected":throw e.reason}}throw e}function sr(e,t,a,i,n){var r=typeof e;(r==="undefined"||r==="boolean")&&(e=null);var o=!1;if(e===null)o=!0;else switch(r){case"bigint":case"string":case"number":o=!0;break;case"object":switch(e.$$typeof){case Ms:case H1:o=!0;break;case Xf:return o=e._init,sr(o(e._payload),t,a,i,n)}}if(o)return n=n(e),o=i===""?"."+Ns(e,0):i,Kf(n)?(a="",o!=null&&(a=o.replace(Vf,"$&/")+"/"),sr(n,t,a,"",function(u){return u})):n!=null&&(Ds(n)&&(n=$1(n,a+(n.key==null||e&&e.key===n.key?"":(""+n.key).replace(Vf,"$&/")+"/")+o)),t.push(n)),1;o=0;var c=i===""?".":i+":";if(Kf(e))for(var l=0;l<e.length;l++)i=e[l],r=c+Ns(i,l),o+=sr(i,t,a,r,n);else if(l=X1(e),typeof l=="function")for(e=l.call(e),l=0;!(i=e.next()).done;)i=i.value,r=c+Ns(i,l++),o+=sr(i,t,a,r,n);else if(r==="object"){if(typeof e.then=="function")return sr(P1(e),t,a,i,n);throw t=String(e),Error("Objects are not valid as a React child (found: "+(t==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":t)+"). If you meant to render a collection of children, use an array instead.")}return o}function zc(e,t,a){if(e==null)return e;var i=[],n=0;return sr(e,i,"","",function(r){return t.call(a,r,n++)}),i}function Q1(e){if(e._status===-1){var t=e._result;t=t(),t.then(function(a){(e._status===0||e._status===-1)&&(e._status=1,e._result=a)},function(a){(e._status===0||e._status===-1)&&(e._status=2,e._result=a)}),e._status===-1&&(e._status=0,e._result=t)}if(e._status===1)return e._result.default;throw e._result}var Gf=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var t=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)},I1={map:zc,forEach:function(e,t,a){zc(e,function(){t.apply(this,arguments)},a)},count:function(e){var t=0;return zc(e,function(){t++}),t},toArray:function(e){return zc(e,function(t){return t})||[]},only:function(e){if(!Ds(e))throw Error("React.Children.only expected to receive a single React element child.");return e}};xe.Activity=G1;xe.Children=I1;xe.Component=ur;xe.Fragment=O1;xe.Profiler=U1;xe.PureComponent=Cs;xe.StrictMode=B1;xe.Suspense=K1;xe.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=nt;xe.__COMPILER_RUNTIME={__proto__:null,c:function(e){return nt.H.useMemoCache(e)}};xe.cache=function(e){return function(){return e.apply(null,arguments)}};xe.cacheSignal=function(){return null};xe.cloneElement=function(e,t,a){if(e==null)throw Error("The argument must be a React element, but you passed "+e+".");var i=Zf({},e.props),n=e.key;if(t!=null)for(r in t.key!==void 0&&(n=""+t.key),t)!If.call(t,r)||r==="key"||r==="__self"||r==="__source"||r==="ref"&&t.ref===void 0||(i[r]=t[r]);var r=arguments.length-2;if(r===1)i.children=a;else if(1<r){for(var o=Array(r),c=0;c<r;c++)o[c]=arguments[c+2];i.children=o}return As(e.type,n,i)};xe.createContext=function(e){return e={$$typeof:j1,_currentValue:e,_currentValue2:e,_threadCount:0,Provider:null,Consumer:null},e.Provider=e,e.Consumer={$$typeof:q1,_context:e},e};xe.createElement=function(e,t,a){var i,n={},r=null;if(t!=null)for(i in t.key!==void 0&&(r=""+t.key),t)If.call(t,i)&&i!=="key"&&i!=="__self"&&i!=="__source"&&(n[i]=t[i]);var o=arguments.length-2;if(o===1)n.children=a;else if(1<o){for(var c=Array(o),l=0;l<o;l++)c[l]=arguments[l+2];n.children=c}if(e&&e.defaultProps)for(i in o=e.defaultProps,o)n[i]===void 0&&(n[i]=o[i]);return As(e,r,n)};xe.createRef=function(){return{current:null}};xe.forwardRef=function(e){return{$$typeof:Y1,render:e}};xe.isValidElement=Ds;xe.lazy=function(e){return{$$typeof:Xf,_payload:{_status:-1,_result:e},_init:Q1}};xe.memo=function(e,t){return{$$typeof:V1,type:e,compare:t===void 0?null:t}};xe.startTransition=function(e){var t=nt.T,a={};nt.T=a;try{var i=e(),n=nt.S;n!==null&&n(a,i),typeof i=="object"&&i!==null&&typeof i.then=="function"&&i.then(zs,Gf)}catch(r){Gf(r)}finally{t!==null&&a.types!==null&&(t.types=a.types),nt.T=t}};xe.unstable_useCacheRefresh=function(){return nt.H.useCacheRefresh()};xe.use=function(e){return nt.H.use(e)};xe.useActionState=function(e,t,a){return nt.H.useActionState(e,t,a)};xe.useCallback=function(e,t){return nt.H.useCallback(e,t)};xe.useContext=function(e){return nt.H.useContext(e)};xe.useDebugValue=function(){};xe.useDeferredValue=function(e,t){return nt.H.useDeferredValue(e,t)};xe.useEffect=function(e,t){return nt.H.useEffect(e,t)};xe.useEffectEvent=function(e){return nt.H.useEffectEvent(e)};xe.useId=function(){return nt.H.useId()};xe.useImperativeHandle=function(e,t,a){return nt.H.useImperativeHandle(e,t,a)};xe.useInsertionEffect=function(e,t){return nt.H.useInsertionEffect(e,t)};xe.useLayoutEffect=function(e,t){return nt.H.useLayoutEffect(e,t)};xe.useMemo=function(e,t){return nt.H.useMemo(e,t)};xe.useOptimistic=function(e,t){return nt.H.useOptimistic(e,t)};xe.useReducer=function(e,t,a){return nt.H.useReducer(e,t,a)};xe.useRef=function(e){return nt.H.useRef(e)};xe.useState=function(e){return nt.H.useState(e)};xe.useSyncExternalStore=function(e,t,a){return nt.H.useSyncExternalStore(e,t,a)};xe.useTransition=function(){return nt.H.useTransition()};xe.version="19.2.7"});var de=pi((i4,Jf)=>{"use strict";Jf.exports=Wf()});var e0=pi(Mc=>{"use strict";var W1=Symbol.for("react.transitional.element"),J1=Symbol.for("react.fragment");function Ff(e,t,a){var i=null;if(a!==void 0&&(i=""+a),t.key!==void 0&&(i=""+t.key),"key"in t){a={};for(var n in t)n!=="key"&&(a[n]=t[n])}else a=t;return t=a.ref,{$$typeof:W1,type:e,key:i,ref:t!==void 0?t:null,props:a}}Mc.Fragment=J1;Mc.jsx=Ff;Mc.jsxs=Ff});var D=pi((r4,t0)=>{"use strict";t0.exports=e0()});var eh=pi(lt=>{"use strict";function sd(e,t){var a=e.length;e.push(t);e:for(;0<a;){var i=a-1>>>1,n=e[i];if(0<Jc(n,t))e[i]=t,e[a]=n,a=i;else break e}}function gi(e){return e.length===0?null:e[0]}function el(e){if(e.length===0)return null;var t=e[0],a=e.pop();if(a!==t){e[0]=a;e:for(var i=0,n=e.length,r=n>>>1;i<r;){var o=2*(i+1)-1,c=e[o],l=o+1,u=e[l];if(0>Jc(c,a))l<n&&0>Jc(u,c)?(e[i]=u,e[l]=a,i=l):(e[i]=c,e[o]=a,i=o);else if(l<n&&0>Jc(u,a))e[i]=u,e[l]=a,i=l;else break e}}return t}function Jc(e,t){var a=e.sortIndex-t.sortIndex;return a!==0?a:e.id-t.id}lt.unstable_now=void 0;typeof performance=="object"&&typeof performance.now=="function"?(Xg=performance,lt.unstable_now=function(){return Xg.now()}):(od=Date,$g=od.now(),lt.unstable_now=function(){return od.now()-$g});var Xg,od,$g,Ci=[],on=[],Tw=1,Qa=null,ia=3,ud=!1,No=!1,zo=!1,dd=!1,Qg=typeof setTimeout=="function"?setTimeout:null,Ig=typeof clearTimeout=="function"?clearTimeout:null,Zg=typeof setImmediate<"u"?setImmediate:null;function Fc(e){for(var t=gi(on);t!==null;){if(t.callback===null)el(on);else if(t.startTime<=e)el(on),t.sortIndex=t.expirationTime,sd(Ci,t);else break;t=gi(on)}}function pd(e){if(zo=!1,Fc(e),!No)if(gi(Ci)!==null)No=!0,Tr||(Tr=!0,Sr());else{var t=gi(on);t!==null&&fd(pd,t.startTime-e)}}var Tr=!1,Mo=-1,Wg=5,Jg=-1;function Fg(){return dd?!0:!(lt.unstable_now()-Jg<Wg)}function cd(){if(dd=!1,Tr){var e=lt.unstable_now();Jg=e;var t=!0;try{e:{No=!1,zo&&(zo=!1,Ig(Mo),Mo=-1),ud=!0;var a=ia;try{t:{for(Fc(e),Qa=gi(Ci);Qa!==null&&!(Qa.expirationTime>e&&Fg());){var i=Qa.callback;if(typeof i=="function"){Qa.callback=null,ia=Qa.priorityLevel;var n=i(Qa.expirationTime<=e);if(e=lt.unstable_now(),typeof n=="function"){Qa.callback=n,Fc(e),t=!0;break t}Qa===gi(Ci)&&el(Ci),Fc(e)}else el(Ci);Qa=gi(Ci)}if(Qa!==null)t=!0;else{var r=gi(on);r!==null&&fd(pd,r.startTime-e),t=!1}}break e}finally{Qa=null,ia=a,ud=!1}t=void 0}}finally{t?Sr():Tr=!1}}}var Sr;typeof Zg=="function"?Sr=function(){Zg(cd)}:typeof MessageChannel<"u"?(ld=new MessageChannel,Pg=ld.port2,ld.port1.onmessage=cd,Sr=function(){Pg.postMessage(null)}):Sr=function(){Qg(cd,0)};var ld,Pg;function fd(e,t){Mo=Qg(function(){e(lt.unstable_now())},t)}lt.unstable_IdlePriority=5;lt.unstable_ImmediatePriority=1;lt.unstable_LowPriority=4;lt.unstable_NormalPriority=3;lt.unstable_Profiling=null;lt.unstable_UserBlockingPriority=2;lt.unstable_cancelCallback=function(e){e.callback=null};lt.unstable_forceFrameRate=function(e){0>e||125<e?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):Wg=0<e?Math.floor(1e3/e):5};lt.unstable_getCurrentPriorityLevel=function(){return ia};lt.unstable_next=function(e){switch(ia){case 1:case 2:case 3:var t=3;break;default:t=ia}var a=ia;ia=t;try{return e()}finally{ia=a}};lt.unstable_requestPaint=function(){dd=!0};lt.unstable_runWithPriority=function(e,t){switch(e){case 1:case 2:case 3:case 4:case 5:break;default:e=3}var a=ia;ia=e;try{return t()}finally{ia=a}};lt.unstable_scheduleCallback=function(e,t,a){var i=lt.unstable_now();switch(typeof a=="object"&&a!==null?(a=a.delay,a=typeof a=="number"&&0<a?i+a:i):a=i,e){case 1:var n=-1;break;case 2:n=250;break;case 5:n=1073741823;break;case 4:n=1e4;break;default:n=5e3}return n=a+n,e={id:Tw++,callback:t,priorityLevel:e,startTime:a,expirationTime:n,sortIndex:-1},a>i?(e.sortIndex=a,sd(on,e),gi(Ci)===null&&e===gi(on)&&(zo?(Ig(Mo),Mo=-1):zo=!0,fd(pd,a-i))):(e.sortIndex=n,sd(Ci,e),No||ud||(No=!0,Tr||(Tr=!0,Sr()))),e};lt.unstable_shouldYield=Fg;lt.unstable_wrapCallback=function(e){var t=ia;return function(){var a=ia;ia=t;try{return e.apply(this,arguments)}finally{ia=a}}}});var ah=pi((cE,th)=>{"use strict";th.exports=eh()});var nh=pi(ua=>{"use strict";var Nw=de();function ih(e){var t="https://react.dev/errors/"+e;if(1<arguments.length){t+="?args[]="+encodeURIComponent(arguments[1]);for(var a=2;a<arguments.length;a++)t+="&args[]="+encodeURIComponent(arguments[a])}return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function cn(){}var sa={d:{f:cn,r:function(){throw Error(ih(522))},D:cn,C:cn,L:cn,m:cn,X:cn,S:cn,M:cn},p:0,findDOMNode:null},zw=Symbol.for("react.portal");function Mw(e,t,a){var i=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:zw,key:i==null?null:""+i,children:e,containerInfo:t,implementation:a}}var Co=Nw.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function tl(e,t){if(e==="font")return"";if(typeof t=="string")return t==="use-credentials"?t:""}ua.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=sa;ua.createPortal=function(e,t){var a=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)throw Error(ih(299));return Mw(e,t,null,a)};ua.flushSync=function(e){var t=Co.T,a=sa.p;try{if(Co.T=null,sa.p=2,e)return e()}finally{Co.T=t,sa.p=a,sa.d.f()}};ua.preconnect=function(e,t){typeof e=="string"&&(t?(t=t.crossOrigin,t=typeof t=="string"?t==="use-credentials"?t:"":void 0):t=null,sa.d.C(e,t))};ua.prefetchDNS=function(e){typeof e=="string"&&sa.d.D(e)};ua.preinit=function(e,t){if(typeof e=="string"&&t&&typeof t.as=="string"){var a=t.as,i=tl(a,t.crossOrigin),n=typeof t.integrity=="string"?t.integrity:void 0,r=typeof t.fetchPriority=="string"?t.fetchPriority:void 0;a==="style"?sa.d.S(e,typeof t.precedence=="string"?t.precedence:void 0,{crossOrigin:i,integrity:n,fetchPriority:r}):a==="script"&&sa.d.X(e,{crossOrigin:i,integrity:n,fetchPriority:r,nonce:typeof t.nonce=="string"?t.nonce:void 0})}};ua.preinitModule=function(e,t){if(typeof e=="string")if(typeof t=="object"&&t!==null){if(t.as==null||t.as==="script"){var a=tl(t.as,t.crossOrigin);sa.d.M(e,{crossOrigin:a,integrity:typeof t.integrity=="string"?t.integrity:void 0,nonce:typeof t.nonce=="string"?t.nonce:void 0})}}else t==null&&sa.d.M(e)};ua.preload=function(e,t){if(typeof e=="string"&&typeof t=="object"&&t!==null&&typeof t.as=="string"){var a=t.as,i=tl(a,t.crossOrigin);sa.d.L(e,a,{crossOrigin:i,integrity:typeof t.integrity=="string"?t.integrity:void 0,nonce:typeof t.nonce=="string"?t.nonce:void 0,type:typeof t.type=="string"?t.type:void 0,fetchPriority:typeof t.fetchPriority=="string"?t.fetchPriority:void 0,referrerPolicy:typeof t.referrerPolicy=="string"?t.referrerPolicy:void 0,imageSrcSet:typeof t.imageSrcSet=="string"?t.imageSrcSet:void 0,imageSizes:typeof t.imageSizes=="string"?t.imageSizes:void 0,media:typeof t.media=="string"?t.media:void 0})}};ua.preloadModule=function(e,t){if(typeof e=="string")if(t){var a=tl(t.as,t.crossOrigin);sa.d.m(e,{as:typeof t.as=="string"&&t.as!=="script"?t.as:void 0,crossOrigin:a,integrity:typeof t.integrity=="string"?t.integrity:void 0})}else sa.d.m(e)};ua.requestFormReset=function(e){sa.d.r(e)};ua.unstable_batchedUpdates=function(e,t){return e(t)};ua.useFormState=function(e,t,a){return Co.H.useFormState(e,t,a)};ua.useFormStatus=function(){return Co.H.useHostTransitionStatus()};ua.version="19.2.7"});var ch=pi((sE,oh)=>{"use strict";function rh(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(rh)}catch(e){console.error(e)}}rh(),oh.exports=nh()});var x1=pi(Ts=>{"use strict";var Ut=ah(),Db=de(),Cw=ch();function Q(e){var t="https://react.dev/errors/"+e;if(1<arguments.length){t+="?args[]="+encodeURIComponent(arguments[1]);for(var a=2;a<arguments.length;a++)t+="&args[]="+encodeURIComponent(arguments[a])}return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function Lb(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function hc(e){var t=e,a=e;if(e.alternate)for(;t.return;)t=t.return;else{e=t;do t=e,(t.flags&4098)!==0&&(a=t.return),e=t.return;while(e)}return t.tag===3?a:null}function Hb(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function Ob(e){if(e.tag===31){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function lh(e){if(hc(e)!==e)throw Error(Q(188))}function Rw(e){var t=e.alternate;if(!t){if(t=hc(e),t===null)throw Error(Q(188));return t!==e?null:e}for(var a=e,i=t;;){var n=a.return;if(n===null)break;var r=n.alternate;if(r===null){if(i=n.return,i!==null){a=i;continue}break}if(n.child===r.child){for(r=n.child;r;){if(r===a)return lh(n),e;if(r===i)return lh(n),t;r=r.sibling}throw Error(Q(188))}if(a.return!==i.return)a=n,i=r;else{for(var o=!1,c=n.child;c;){if(c===a){o=!0,a=n,i=r;break}if(c===i){o=!0,i=n,a=r;break}c=c.sibling}if(!o){for(c=r.child;c;){if(c===a){o=!0,a=r,i=n;break}if(c===i){o=!0,i=r,a=n;break}c=c.sibling}if(!o)throw Error(Q(189))}}if(a.alternate!==i)throw Error(Q(190))}if(a.tag!==3)throw Error(Q(188));return a.stateNode.current===a?e:t}function Bb(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e;for(e=e.child;e!==null;){if(t=Bb(e),t!==null)return t;e=e.sibling}return null}var ct=Object.assign,Aw=Symbol.for("react.element"),al=Symbol.for("react.transitional.element"),Uo=Symbol.for("react.portal"),Ar=Symbol.for("react.fragment"),Ub=Symbol.for("react.strict_mode"),Zd=Symbol.for("react.profiler"),qb=Symbol.for("react.consumer"),Ui=Symbol.for("react.context"),Kp=Symbol.for("react.forward_ref"),Pd=Symbol.for("react.suspense"),Qd=Symbol.for("react.suspense_list"),Vp=Symbol.for("react.memo"),ln=Symbol.for("react.lazy"),Id=Symbol.for("react.activity"),Dw=Symbol.for("react.memo_cache_sentinel"),sh=Symbol.iterator;function Ro(e){return e===null||typeof e!="object"?null:(e=sh&&e[sh]||e["@@iterator"],typeof e=="function"?e:null)}var Lw=Symbol.for("react.client.reference");function Wd(e){if(e==null)return null;if(typeof e=="function")return e.$$typeof===Lw?null:e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case Ar:return"Fragment";case Zd:return"Profiler";case Ub:return"StrictMode";case Pd:return"Suspense";case Qd:return"SuspenseList";case Id:return"Activity"}if(typeof e=="object")switch(e.$$typeof){case Uo:return"Portal";case Ui:return e.displayName||"Context";case qb:return(e._context.displayName||"Context")+".Consumer";case Kp:var t=e.render;return e=e.displayName,e||(e=t.displayName||t.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case Vp:return t=e.displayName||null,t!==null?t:Wd(e.type)||"Memo";case ln:t=e._payload,e=e._init;try{return Wd(e(t))}catch{}}return null}var qo=Array.isArray,me=Db.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Ye=Cw.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Pn={pending:!1,data:null,method:null,action:null},Jd=[],Dr=-1;function _i(e){return{current:e}}function Gt(e){0>Dr||(e.current=Jd[Dr],Jd[Dr]=null,Dr--)}function at(e,t){Dr++,Jd[Dr]=e.current,e.current=t}var xi=_i(null),ac=_i(null),xn=_i(null),Hl=_i(null);function Ol(e,t){switch(at(xn,t),at(ac,e),at(xi,null),t.nodeType){case 9:case 11:e=(e=t.documentElement)&&(e=e.namespaceURI)?hb(e):0;break;default:if(e=t.tagName,t=t.namespaceURI)t=hb(t),e=r1(t,e);else switch(e){case"svg":e=1;break;case"math":e=2;break;default:e=0}}Gt(xi),at(xi,e)}function Wr(){Gt(xi),Gt(ac),Gt(xn)}function Fd(e){e.memoizedState!==null&&at(Hl,e);var t=xi.current,a=r1(t,e.type);t!==a&&(at(ac,e),at(xi,a))}function Bl(e){ac.current===e&&(Gt(xi),Gt(ac)),Hl.current===e&&(Gt(Hl),fc._currentValue=Pn)}var md,uh;function Gn(e){if(md===void 0)try{throw Error()}catch(a){var t=a.stack.trim().match(/\n( *(at )?)/);md=t&&t[1]||"",uh=-1<a.stack.indexOf(`
    at`)?" (<anonymous>)":-1<a.stack.indexOf("@")?"@unknown:0:0":""}return`
`+md+e+uh}var gd=!1;function hd(e,t){if(!e||gd)return"";gd=!0;var a=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var i={DetermineComponentFrameRoot:function(){try{if(t){var g=function(){throw Error()};if(Object.defineProperty(g.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(g,[])}catch(p){var s=p}Reflect.construct(e,[],g)}else{try{g.call()}catch(p){s=p}e.call(g.prototype)}}else{try{throw Error()}catch(p){s=p}(g=e())&&typeof g.catch=="function"&&g.catch(function(){})}}catch(p){if(p&&s&&typeof p.stack=="string")return[p.stack,s.stack]}return[null,null]}};i.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var n=Object.getOwnPropertyDescriptor(i.DetermineComponentFrameRoot,"name");n&&n.configurable&&Object.defineProperty(i.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var r=i.DetermineComponentFrameRoot(),o=r[0],c=r[1];if(o&&c){var l=o.split(`
`),u=c.split(`
`);for(n=i=0;i<l.length&&!l[i].includes("DetermineComponentFrameRoot");)i++;for(;n<u.length&&!u[n].includes("DetermineComponentFrameRoot");)n++;if(i===l.length||n===u.length)for(i=l.length-1,n=u.length-1;1<=i&&0<=n&&l[i]!==u[n];)n--;for(;1<=i&&0<=n;i--,n--)if(l[i]!==u[n]){if(i!==1||n!==1)do if(i--,n--,0>n||l[i]!==u[n]){var d=`
`+l[i].replace(" at new "," at ");return e.displayName&&d.includes("<anonymous>")&&(d=d.replace("<anonymous>",e.displayName)),d}while(1<=i&&0<=n);break}}}finally{gd=!1,Error.prepareStackTrace=a}return(a=e?e.displayName||e.name:"")?Gn(a):""}function Hw(e,t){switch(e.tag){case 26:case 27:case 5:return Gn(e.type);case 16:return Gn("Lazy");case 13:return e.child!==t&&t!==null?Gn("Suspense Fallback"):Gn("Suspense");case 19:return Gn("SuspenseList");case 0:case 15:return hd(e.type,!1);case 11:return hd(e.type.render,!1);case 1:return hd(e.type,!0);case 31:return Gn("Activity");default:return""}}function dh(e){try{var t="",a=null;do t+=Hw(e,a),a=e,e=e.return;while(e);return t}catch(i){return`
Error generating stack: `+i.message+`
`+i.stack}}var ep=Object.prototype.hasOwnProperty,Gp=Ut.unstable_scheduleCallback,bd=Ut.unstable_cancelCallback,Ow=Ut.unstable_shouldYield,Bw=Ut.unstable_requestPaint,Ma=Ut.unstable_now,Uw=Ut.unstable_getCurrentPriorityLevel,jb=Ut.unstable_ImmediatePriority,Yb=Ut.unstable_UserBlockingPriority,Ul=Ut.unstable_NormalPriority,qw=Ut.unstable_LowPriority,Kb=Ut.unstable_IdlePriority,jw=Ut.log,Yw=Ut.unstable_setDisableYieldValue,bc=null,Ca=null;function mn(e){if(typeof jw=="function"&&Yw(e),Ca&&typeof Ca.setStrictMode=="function")try{Ca.setStrictMode(bc,e)}catch{}}var Ra=Math.clz32?Math.clz32:Gw,Kw=Math.log,Vw=Math.LN2;function Gw(e){return e>>>=0,e===0?32:31-(Kw(e)/Vw|0)|0}var il=256,nl=262144,rl=4194304;function Xn(e){var t=e&42;if(t!==0)return t;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return e&261888;case 262144:case 524288:case 1048576:case 2097152:return e&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return e}}function us(e,t,a){var i=e.pendingLanes;if(i===0)return 0;var n=0,r=e.suspendedLanes,o=e.pingedLanes;e=e.warmLanes;var c=i&134217727;return c!==0?(i=c&~r,i!==0?n=Xn(i):(o&=c,o!==0?n=Xn(o):a||(a=c&~e,a!==0&&(n=Xn(a))))):(c=i&~r,c!==0?n=Xn(c):o!==0?n=Xn(o):a||(a=i&~e,a!==0&&(n=Xn(a)))),n===0?0:t!==0&&t!==n&&(t&r)===0&&(r=n&-n,a=t&-t,r>=a||r===32&&(a&4194048)!==0)?t:n}function vc(e,t){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&t)===0}function Xw(e,t){switch(e){case 1:case 2:case 4:case 8:case 64:return t+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Vb(){var e=rl;return rl<<=1,(rl&62914560)===0&&(rl=4194304),e}function vd(e){for(var t=[],a=0;31>a;a++)t.push(e);return t}function xc(e,t){e.pendingLanes|=t,t!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function $w(e,t,a,i,n,r){var o=e.pendingLanes;e.pendingLanes=a,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=a,e.entangledLanes&=a,e.errorRecoveryDisabledLanes&=a,e.shellSuspendCounter=0;var c=e.entanglements,l=e.expirationTimes,u=e.hiddenUpdates;for(a=o&~a;0<a;){var d=31-Ra(a),g=1<<d;c[d]=0,l[d]=-1;var s=u[d];if(s!==null)for(u[d]=null,d=0;d<s.length;d++){var p=s[d];p!==null&&(p.lane&=-536870913)}a&=~g}i!==0&&Gb(e,i,0),r!==0&&n===0&&e.tag!==0&&(e.suspendedLanes|=r&~(o&~t))}function Gb(e,t,a){e.pendingLanes|=t,e.suspendedLanes&=~t;var i=31-Ra(t);e.entangledLanes|=t,e.entanglements[i]=e.entanglements[i]|1073741824|a&261930}function Xb(e,t){var a=e.entangledLanes|=t;for(e=e.entanglements;a;){var i=31-Ra(a),n=1<<i;n&t|e[i]&t&&(e[i]|=t),a&=~n}}function $b(e,t){var a=t&-t;return a=(a&42)!==0?1:Xp(a),(a&(e.suspendedLanes|t))!==0?0:a}function Xp(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=134217728;break;default:e=0}return e}function $p(e){return e&=-e,2<e?8<e?(e&134217727)!==0?32:268435456:8:2}function Zb(){var e=Ye.p;return e!==0?e:(e=window.event,e===void 0?32:h1(e.type))}function ph(e,t){var a=Ye.p;try{return Ye.p=e,t()}finally{Ye.p=a}}var An=Math.random().toString(36).slice(2),Wt="__reactFiber$"+An,wa="__reactProps$"+An,lo="__reactContainer$"+An,tp="__reactEvents$"+An,Zw="__reactListeners$"+An,Pw="__reactHandles$"+An,fh="__reactResources$"+An,_c="__reactMarker$"+An;function Zp(e){delete e[Wt],delete e[wa],delete e[tp],delete e[Zw],delete e[Pw]}function Lr(e){var t=e[Wt];if(t)return t;for(var a=e.parentNode;a;){if(t=a[lo]||a[Wt]){if(a=t.alternate,t.child!==null||a!==null&&a.child!==null)for(e=yb(e);e!==null;){if(a=e[Wt])return a;e=yb(e)}return t}e=a,a=e.parentNode}return null}function so(e){if(e=e[Wt]||e[lo]){var t=e.tag;if(t===5||t===6||t===13||t===31||t===26||t===27||t===3)return e}return null}function jo(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e.stateNode;throw Error(Q(33))}function Gr(e){var t=e[fh];return t||(t=e[fh]={hoistableStyles:new Map,hoistableScripts:new Map}),t}function Vt(e){e[_c]=!0}var Pb=new Set,Qb={};function nr(e,t){Jr(e,t),Jr(e+"Capture",t)}function Jr(e,t){for(Qb[e]=t,e=0;e<t.length;e++)Pb.add(t[e])}var Qw=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),mh={},gh={};function Iw(e){return ep.call(gh,e)?!0:ep.call(mh,e)?!1:Qw.test(e)?gh[e]=!0:(mh[e]=!0,!1)}function _l(e,t,a){if(Iw(t))if(a===null)e.removeAttribute(t);else{switch(typeof a){case"undefined":case"function":case"symbol":e.removeAttribute(t);return;case"boolean":var i=t.toLowerCase().slice(0,5);if(i!=="data-"&&i!=="aria-"){e.removeAttribute(t);return}}e.setAttribute(t,""+a)}}function ol(e,t,a){if(a===null)e.removeAttribute(t);else{switch(typeof a){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(t);return}e.setAttribute(t,""+a)}}function Ri(e,t,a,i){if(i===null)e.removeAttribute(a);else{switch(typeof i){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(a);return}e.setAttributeNS(t,a,""+i)}}function Wa(e){switch(typeof e){case"bigint":case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function Ib(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(t==="checkbox"||t==="radio")}function Ww(e,t,a){var i=Object.getOwnPropertyDescriptor(e.constructor.prototype,t);if(!e.hasOwnProperty(t)&&typeof i<"u"&&typeof i.get=="function"&&typeof i.set=="function"){var n=i.get,r=i.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return n.call(this)},set:function(o){a=""+o,r.call(this,o)}}),Object.defineProperty(e,t,{enumerable:i.enumerable}),{getValue:function(){return a},setValue:function(o){a=""+o},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function ap(e){if(!e._valueTracker){var t=Ib(e)?"checked":"value";e._valueTracker=Ww(e,t,""+e[t])}}function Wb(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var a=t.getValue(),i="";return e&&(i=Ib(e)?e.checked?"true":"false":e.value),e=i,e!==a?(t.setValue(e),!0):!1}function ql(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}var Jw=/[\n"\\]/g;function ei(e){return e.replace(Jw,function(t){return"\\"+t.charCodeAt(0).toString(16)+" "})}function ip(e,t,a,i,n,r,o,c){e.name="",o!=null&&typeof o!="function"&&typeof o!="symbol"&&typeof o!="boolean"?e.type=o:e.removeAttribute("type"),t!=null?o==="number"?(t===0&&e.value===""||e.value!=t)&&(e.value=""+Wa(t)):e.value!==""+Wa(t)&&(e.value=""+Wa(t)):o!=="submit"&&o!=="reset"||e.removeAttribute("value"),t!=null?np(e,o,Wa(t)):a!=null?np(e,o,Wa(a)):i!=null&&e.removeAttribute("value"),n==null&&r!=null&&(e.defaultChecked=!!r),n!=null&&(e.checked=n&&typeof n!="function"&&typeof n!="symbol"),c!=null&&typeof c!="function"&&typeof c!="symbol"&&typeof c!="boolean"?e.name=""+Wa(c):e.removeAttribute("name")}function Jb(e,t,a,i,n,r,o,c){if(r!=null&&typeof r!="function"&&typeof r!="symbol"&&typeof r!="boolean"&&(e.type=r),t!=null||a!=null){if(!(r!=="submit"&&r!=="reset"||t!=null)){ap(e);return}a=a!=null?""+Wa(a):"",t=t!=null?""+Wa(t):a,c||t===e.value||(e.value=t),e.defaultValue=t}i=i??n,i=typeof i!="function"&&typeof i!="symbol"&&!!i,e.checked=c?e.checked:!!i,e.defaultChecked=!!i,o!=null&&typeof o!="function"&&typeof o!="symbol"&&typeof o!="boolean"&&(e.name=o),ap(e)}function np(e,t,a){t==="number"&&ql(e.ownerDocument)===e||e.defaultValue===""+a||(e.defaultValue=""+a)}function Xr(e,t,a,i){if(e=e.options,t){t={};for(var n=0;n<a.length;n++)t["$"+a[n]]=!0;for(a=0;a<e.length;a++)n=t.hasOwnProperty("$"+e[a].value),e[a].selected!==n&&(e[a].selected=n),n&&i&&(e[a].defaultSelected=!0)}else{for(a=""+Wa(a),t=null,n=0;n<e.length;n++){if(e[n].value===a){e[n].selected=!0,i&&(e[n].defaultSelected=!0);return}t!==null||e[n].disabled||(t=e[n])}t!==null&&(t.selected=!0)}}function Fb(e,t,a){if(t!=null&&(t=""+Wa(t),t!==e.value&&(e.value=t),a==null)){e.defaultValue!==t&&(e.defaultValue=t);return}e.defaultValue=a!=null?""+Wa(a):""}function ev(e,t,a,i){if(t==null){if(i!=null){if(a!=null)throw Error(Q(92));if(qo(i)){if(1<i.length)throw Error(Q(93));i=i[0]}a=i}a==null&&(a=""),t=a}a=Wa(t),e.defaultValue=a,i=e.textContent,i===a&&i!==""&&i!==null&&(e.value=i),ap(e)}function Fr(e,t){if(t){var a=e.firstChild;if(a&&a===e.lastChild&&a.nodeType===3){a.nodeValue=t;return}}e.textContent=t}var Fw=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function hh(e,t,a){var i=t.indexOf("--")===0;a==null||typeof a=="boolean"||a===""?i?e.setProperty(t,""):t==="float"?e.cssFloat="":e[t]="":i?e.setProperty(t,a):typeof a!="number"||a===0||Fw.has(t)?t==="float"?e.cssFloat=a:e[t]=(""+a).trim():e[t]=a+"px"}function tv(e,t,a){if(t!=null&&typeof t!="object")throw Error(Q(62));if(e=e.style,a!=null){for(var i in a)!a.hasOwnProperty(i)||t!=null&&t.hasOwnProperty(i)||(i.indexOf("--")===0?e.setProperty(i,""):i==="float"?e.cssFloat="":e[i]="");for(var n in t)i=t[n],t.hasOwnProperty(n)&&a[n]!==i&&hh(e,n,i)}else for(var r in t)t.hasOwnProperty(r)&&hh(e,r,t[r])}function Pp(e){if(e.indexOf("-")===-1)return!1;switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var ek=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),tk=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function yl(e){return tk.test(""+e)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":e}function qi(){}var rp=null;function Qp(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var Hr=null,$r=null;function bh(e){var t=so(e);if(t&&(e=t.stateNode)){var a=e[wa]||null;e:switch(e=t.stateNode,t.type){case"input":if(ip(e,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name),t=a.name,a.type==="radio"&&t!=null){for(a=e;a.parentNode;)a=a.parentNode;for(a=a.querySelectorAll('input[name="'+ei(""+t)+'"][type="radio"]'),t=0;t<a.length;t++){var i=a[t];if(i!==e&&i.form===e.form){var n=i[wa]||null;if(!n)throw Error(Q(90));ip(i,n.value,n.defaultValue,n.defaultValue,n.checked,n.defaultChecked,n.type,n.name)}}for(t=0;t<a.length;t++)i=a[t],i.form===e.form&&Wb(i)}break e;case"textarea":Fb(e,a.value,a.defaultValue);break e;case"select":t=a.value,t!=null&&Xr(e,!!a.multiple,t,!1)}}}var xd=!1;function av(e,t,a){if(xd)return e(t,a);xd=!0;try{var i=e(t);return i}finally{if(xd=!1,(Hr!==null||$r!==null)&&(ws(),Hr&&(t=Hr,e=$r,$r=Hr=null,bh(t),e)))for(t=0;t<e.length;t++)bh(e[t])}}function ic(e,t){var a=e.stateNode;if(a===null)return null;var i=a[wa]||null;if(i===null)return null;a=i[t];e:switch(t){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(i=!i.disabled)||(e=e.type,i=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!i;break e;default:e=!1}if(e)return null;if(a&&typeof a!="function")throw Error(Q(231,t,typeof a));return a}var Gi=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),op=!1;if(Gi)try{Nr={},Object.defineProperty(Nr,"passive",{get:function(){op=!0}}),window.addEventListener("test",Nr,Nr),window.removeEventListener("test",Nr,Nr)}catch{op=!1}var Nr,gn=null,Ip=null,wl=null;function iv(){if(wl)return wl;var e,t=Ip,a=t.length,i,n="value"in gn?gn.value:gn.textContent,r=n.length;for(e=0;e<a&&t[e]===n[e];e++);var o=a-e;for(i=1;i<=o&&t[a-i]===n[r-i];i++);return wl=n.slice(e,1<i?1-i:void 0)}function kl(e){var t=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&t===13&&(e=13)):e=t,e===10&&(e=13),32<=e||e===13?e:0}function cl(){return!0}function vh(){return!1}function ka(e){function t(a,i,n,r,o){this._reactName=a,this._targetInst=n,this.type=i,this.nativeEvent=r,this.target=o,this.currentTarget=null;for(var c in e)e.hasOwnProperty(c)&&(a=e[c],this[c]=a?a(r):r[c]);return this.isDefaultPrevented=(r.defaultPrevented!=null?r.defaultPrevented:r.returnValue===!1)?cl:vh,this.isPropagationStopped=vh,this}return ct(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var a=this.nativeEvent;a&&(a.preventDefault?a.preventDefault():typeof a.returnValue!="unknown"&&(a.returnValue=!1),this.isDefaultPrevented=cl)},stopPropagation:function(){var a=this.nativeEvent;a&&(a.stopPropagation?a.stopPropagation():typeof a.cancelBubble!="unknown"&&(a.cancelBubble=!0),this.isPropagationStopped=cl)},persist:function(){},isPersistent:cl}),t}var rr={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},ds=ka(rr),yc=ct({},rr,{view:0,detail:0}),ak=ka(yc),_d,yd,Ao,ps=ct({},yc,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Wp,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==Ao&&(Ao&&e.type==="mousemove"?(_d=e.screenX-Ao.screenX,yd=e.screenY-Ao.screenY):yd=_d=0,Ao=e),_d)},movementY:function(e){return"movementY"in e?e.movementY:yd}}),xh=ka(ps),ik=ct({},ps,{dataTransfer:0}),nk=ka(ik),rk=ct({},yc,{relatedTarget:0}),wd=ka(rk),ok=ct({},rr,{animationName:0,elapsedTime:0,pseudoElement:0}),ck=ka(ok),lk=ct({},rr,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),sk=ka(lk),uk=ct({},rr,{data:0}),_h=ka(uk),dk={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},pk={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},fk={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function mk(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=fk[e])?!!t[e]:!1}function Wp(){return mk}var gk=ct({},yc,{key:function(e){if(e.key){var t=dk[e.key]||e.key;if(t!=="Unidentified")return t}return e.type==="keypress"?(e=kl(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?pk[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Wp,charCode:function(e){return e.type==="keypress"?kl(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?kl(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),hk=ka(gk),bk=ct({},ps,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),yh=ka(bk),vk=ct({},yc,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Wp}),xk=ka(vk),_k=ct({},rr,{propertyName:0,elapsedTime:0,pseudoElement:0}),yk=ka(_k),wk=ct({},ps,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),kk=ka(wk),Ek=ct({},rr,{newState:0,oldState:0}),Sk=ka(Ek),Tk=[9,13,27,32],Jp=Gi&&"CompositionEvent"in window,Vo=null;Gi&&"documentMode"in document&&(Vo=document.documentMode);var Nk=Gi&&"TextEvent"in window&&!Vo,nv=Gi&&(!Jp||Vo&&8<Vo&&11>=Vo),wh=" ",kh=!1;function rv(e,t){switch(e){case"keyup":return Tk.indexOf(t.keyCode)!==-1;case"keydown":return t.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function ov(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var Or=!1;function zk(e,t){switch(e){case"compositionend":return ov(t);case"keypress":return t.which!==32?null:(kh=!0,wh);case"textInput":return e=t.data,e===wh&&kh?null:e;default:return null}}function Mk(e,t){if(Or)return e==="compositionend"||!Jp&&rv(e,t)?(e=iv(),wl=Ip=gn=null,Or=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case"compositionend":return nv&&t.locale!=="ko"?null:t.data;default:return null}}var Ck={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Eh(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t==="input"?!!Ck[e.type]:t==="textarea"}function cv(e,t,a,i){Hr?$r?$r.push(i):$r=[i]:Hr=i,t=is(t,"onChange"),0<t.length&&(a=new ds("onChange","change",null,a,i),e.push({event:a,listeners:t}))}var Go=null,nc=null;function Rk(e){a1(e,0)}function fs(e){var t=jo(e);if(Wb(t))return e}function Sh(e,t){if(e==="change")return t}var lv=!1;Gi&&(Gi?(sl="oninput"in document,sl||(kd=document.createElement("div"),kd.setAttribute("oninput","return;"),sl=typeof kd.oninput=="function"),ll=sl):ll=!1,lv=ll&&(!document.documentMode||9<document.documentMode));var ll,sl,kd;function Th(){Go&&(Go.detachEvent("onpropertychange",sv),nc=Go=null)}function sv(e){if(e.propertyName==="value"&&fs(nc)){var t=[];cv(t,nc,e,Qp(e)),av(Rk,t)}}function Ak(e,t,a){e==="focusin"?(Th(),Go=t,nc=a,Go.attachEvent("onpropertychange",sv)):e==="focusout"&&Th()}function Dk(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return fs(nc)}function Lk(e,t){if(e==="click")return fs(t)}function Hk(e,t){if(e==="input"||e==="change")return fs(t)}function Ok(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var Da=typeof Object.is=="function"?Object.is:Ok;function rc(e,t){if(Da(e,t))return!0;if(typeof e!="object"||e===null||typeof t!="object"||t===null)return!1;var a=Object.keys(e),i=Object.keys(t);if(a.length!==i.length)return!1;for(i=0;i<a.length;i++){var n=a[i];if(!ep.call(t,n)||!Da(e[n],t[n]))return!1}return!0}function Nh(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function zh(e,t){var a=Nh(e);e=0;for(var i;a;){if(a.nodeType===3){if(i=e+a.textContent.length,e<=t&&i>=t)return{node:a,offset:t-e};e=i}e:{for(;a;){if(a.nextSibling){a=a.nextSibling;break e}a=a.parentNode}a=void 0}a=Nh(a)}}function uv(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?uv(e,t.parentNode):"contains"in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function dv(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var t=ql(e.document);t instanceof e.HTMLIFrameElement;){try{var a=typeof t.contentWindow.location.href=="string"}catch{a=!1}if(a)e=t.contentWindow;else break;t=ql(e.document)}return t}function Fp(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||t==="textarea"||e.contentEditable==="true")}var Bk=Gi&&"documentMode"in document&&11>=document.documentMode,Br=null,cp=null,Xo=null,lp=!1;function Mh(e,t,a){var i=a.window===a?a.document:a.nodeType===9?a:a.ownerDocument;lp||Br==null||Br!==ql(i)||(i=Br,"selectionStart"in i&&Fp(i)?i={start:i.selectionStart,end:i.selectionEnd}:(i=(i.ownerDocument&&i.ownerDocument.defaultView||window).getSelection(),i={anchorNode:i.anchorNode,anchorOffset:i.anchorOffset,focusNode:i.focusNode,focusOffset:i.focusOffset}),Xo&&rc(Xo,i)||(Xo=i,i=is(cp,"onSelect"),0<i.length&&(t=new ds("onSelect","select",null,t,a),e.push({event:t,listeners:i}),t.target=Br)))}function Vn(e,t){var a={};return a[e.toLowerCase()]=t.toLowerCase(),a["Webkit"+e]="webkit"+t,a["Moz"+e]="moz"+t,a}var Ur={animationend:Vn("Animation","AnimationEnd"),animationiteration:Vn("Animation","AnimationIteration"),animationstart:Vn("Animation","AnimationStart"),transitionrun:Vn("Transition","TransitionRun"),transitionstart:Vn("Transition","TransitionStart"),transitioncancel:Vn("Transition","TransitionCancel"),transitionend:Vn("Transition","TransitionEnd")},Ed={},pv={};Gi&&(pv=document.createElement("div").style,"AnimationEvent"in window||(delete Ur.animationend.animation,delete Ur.animationiteration.animation,delete Ur.animationstart.animation),"TransitionEvent"in window||delete Ur.transitionend.transition);function or(e){if(Ed[e])return Ed[e];if(!Ur[e])return e;var t=Ur[e],a;for(a in t)if(t.hasOwnProperty(a)&&a in pv)return Ed[e]=t[a];return e}var fv=or("animationend"),mv=or("animationiteration"),gv=or("animationstart"),Uk=or("transitionrun"),qk=or("transitionstart"),jk=or("transitioncancel"),hv=or("transitionend"),bv=new Map,sp="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");sp.push("scrollEnd");function di(e,t){bv.set(e,t),nr(t,[e])}var jl=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var t=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)},Ia=[],qr=0,ef=0;function ms(){for(var e=qr,t=ef=qr=0;t<e;){var a=Ia[t];Ia[t++]=null;var i=Ia[t];Ia[t++]=null;var n=Ia[t];Ia[t++]=null;var r=Ia[t];if(Ia[t++]=null,i!==null&&n!==null){var o=i.pending;o===null?n.next=n:(n.next=o.next,o.next=n),i.pending=n}r!==0&&vv(a,n,r)}}function gs(e,t,a,i){Ia[qr++]=e,Ia[qr++]=t,Ia[qr++]=a,Ia[qr++]=i,ef|=i,e.lanes|=i,e=e.alternate,e!==null&&(e.lanes|=i)}function tf(e,t,a,i){return gs(e,t,a,i),Yl(e)}function cr(e,t){return gs(e,null,null,t),Yl(e)}function vv(e,t,a){e.lanes|=a;var i=e.alternate;i!==null&&(i.lanes|=a);for(var n=!1,r=e.return;r!==null;)r.childLanes|=a,i=r.alternate,i!==null&&(i.childLanes|=a),r.tag===22&&(e=r.stateNode,e===null||e._visibility&1||(n=!0)),e=r,r=r.return;return e.tag===3?(r=e.stateNode,n&&t!==null&&(n=31-Ra(a),e=r.hiddenUpdates,i=e[n],i===null?e[n]=[t]:i.push(t),t.lane=a|536870912),r):null}function Yl(e){if(50<ec)throw ec=0,Cp=null,Error(Q(185));for(var t=e.return;t!==null;)e=t,t=e.return;return e.tag===3?e.stateNode:null}var jr={};function Yk(e,t,a,i){this.tag=e,this.key=a,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=i,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Na(e,t,a,i){return new Yk(e,t,a,i)}function af(e){return e=e.prototype,!(!e||!e.isReactComponent)}function Yi(e,t){var a=e.alternate;return a===null?(a=Na(e.tag,t,e.key,e.mode),a.elementType=e.elementType,a.type=e.type,a.stateNode=e.stateNode,a.alternate=e,e.alternate=a):(a.pendingProps=t,a.type=e.type,a.flags=0,a.subtreeFlags=0,a.deletions=null),a.flags=e.flags&65011712,a.childLanes=e.childLanes,a.lanes=e.lanes,a.child=e.child,a.memoizedProps=e.memoizedProps,a.memoizedState=e.memoizedState,a.updateQueue=e.updateQueue,t=e.dependencies,a.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},a.sibling=e.sibling,a.index=e.index,a.ref=e.ref,a.refCleanup=e.refCleanup,a}function xv(e,t){e.flags&=65011714;var a=e.alternate;return a===null?(e.childLanes=0,e.lanes=t,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=a.childLanes,e.lanes=a.lanes,e.child=a.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=a.memoizedProps,e.memoizedState=a.memoizedState,e.updateQueue=a.updateQueue,e.type=a.type,t=a.dependencies,e.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),e}function El(e,t,a,i,n,r){var o=0;if(i=e,typeof e=="function")af(e)&&(o=1);else if(typeof e=="string")o=G6(e,a,xi.current)?26:e==="html"||e==="head"||e==="body"?27:5;else e:switch(e){case Id:return e=Na(31,a,t,n),e.elementType=Id,e.lanes=r,e;case Ar:return Qn(a.children,n,r,t);case Ub:o=8,n|=24;break;case Zd:return e=Na(12,a,t,n|2),e.elementType=Zd,e.lanes=r,e;case Pd:return e=Na(13,a,t,n),e.elementType=Pd,e.lanes=r,e;case Qd:return e=Na(19,a,t,n),e.elementType=Qd,e.lanes=r,e;default:if(typeof e=="object"&&e!==null)switch(e.$$typeof){case Ui:o=10;break e;case qb:o=9;break e;case Kp:o=11;break e;case Vp:o=14;break e;case ln:o=16,i=null;break e}o=29,a=Error(Q(130,e===null?"null":typeof e,"")),i=null}return t=Na(o,a,t,n),t.elementType=e,t.type=i,t.lanes=r,t}function Qn(e,t,a,i){return e=Na(7,e,i,t),e.lanes=a,e}function Sd(e,t,a){return e=Na(6,e,null,t),e.lanes=a,e}function _v(e){var t=Na(18,null,null,0);return t.stateNode=e,t}function Td(e,t,a){return t=Na(4,e.children!==null?e.children:[],e.key,t),t.lanes=a,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}var Ch=new WeakMap;function ti(e,t){if(typeof e=="object"&&e!==null){var a=Ch.get(e);return a!==void 0?a:(t={value:e,source:t,stack:dh(t)},Ch.set(e,t),t)}return{value:e,source:t,stack:dh(t)}}var Yr=[],Kr=0,Kl=null,oc=0,Ja=[],Fa=0,zn=null,hi=1,bi="";function Oi(e,t){Yr[Kr++]=oc,Yr[Kr++]=Kl,Kl=e,oc=t}function yv(e,t,a){Ja[Fa++]=hi,Ja[Fa++]=bi,Ja[Fa++]=zn,zn=e;var i=hi;e=bi;var n=32-Ra(i)-1;i&=~(1<<n),a+=1;var r=32-Ra(t)+n;if(30<r){var o=n-n%5;r=(i&(1<<o)-1).toString(32),i>>=o,n-=o,hi=1<<32-Ra(t)+n|a<<n|i,bi=r+e}else hi=1<<r|a<<n|i,bi=e}function nf(e){e.return!==null&&(Oi(e,1),yv(e,1,0))}function rf(e){for(;e===Kl;)Kl=Yr[--Kr],Yr[Kr]=null,oc=Yr[--Kr],Yr[Kr]=null;for(;e===zn;)zn=Ja[--Fa],Ja[Fa]=null,bi=Ja[--Fa],Ja[Fa]=null,hi=Ja[--Fa],Ja[Fa]=null}function wv(e,t){Ja[Fa++]=hi,Ja[Fa++]=bi,Ja[Fa++]=zn,hi=t.id,bi=t.overflow,zn=e}var Jt=null,ot=null,He=!1,_n=null,ai=!1,up=Error(Q(519));function Mn(e){var t=Error(Q(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw cc(ti(t,e)),up}function Rh(e){var t=e.stateNode,a=e.type,i=e.memoizedProps;switch(t[Wt]=e,t[wa]=i,a){case"dialog":Me("cancel",t),Me("close",t);break;case"iframe":case"object":case"embed":Me("load",t);break;case"video":case"audio":for(a=0;a<dc.length;a++)Me(dc[a],t);break;case"source":Me("error",t);break;case"img":case"image":case"link":Me("error",t),Me("load",t);break;case"details":Me("toggle",t);break;case"input":Me("invalid",t),Jb(t,i.value,i.defaultValue,i.checked,i.defaultChecked,i.type,i.name,!0);break;case"select":Me("invalid",t);break;case"textarea":Me("invalid",t),ev(t,i.value,i.defaultValue,i.children)}a=i.children,typeof a!="string"&&typeof a!="number"&&typeof a!="bigint"||t.textContent===""+a||i.suppressHydrationWarning===!0||n1(t.textContent,a)?(i.popover!=null&&(Me("beforetoggle",t),Me("toggle",t)),i.onScroll!=null&&Me("scroll",t),i.onScrollEnd!=null&&Me("scrollend",t),i.onClick!=null&&(t.onclick=qi),t=!0):t=!1,t||Mn(e,!0)}function Ah(e){for(Jt=e.return;Jt;)switch(Jt.tag){case 5:case 31:case 13:ai=!1;return;case 27:case 3:ai=!0;return;default:Jt=Jt.return}}function zr(e){if(e!==Jt)return!1;if(!He)return Ah(e),He=!0,!1;var t=e.tag,a;if((a=t!==3&&t!==27)&&((a=t===5)&&(a=e.type,a=!(a!=="form"&&a!=="button")||Hp(e.type,e.memoizedProps)),a=!a),a&&ot&&Mn(e),Ah(e),t===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(Q(317));ot=_b(e)}else if(t===31){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(Q(317));ot=_b(e)}else t===27?(t=ot,Dn(e.type)?(e=qp,qp=null,ot=e):ot=t):ot=Jt?ni(e.stateNode.nextSibling):null;return!0}function Fn(){ot=Jt=null,He=!1}function Nd(){var e=_n;return e!==null&&(_a===null?_a=e:_a.push.apply(_a,e),_n=null),e}function cc(e){_n===null?_n=[e]:_n.push(e)}var dp=_i(null),lr=null,ji=null;function un(e,t,a){at(dp,t._currentValue),t._currentValue=a}function Ki(e){e._currentValue=dp.current,Gt(dp)}function pp(e,t,a){for(;e!==null;){var i=e.alternate;if((e.childLanes&t)!==t?(e.childLanes|=t,i!==null&&(i.childLanes|=t)):i!==null&&(i.childLanes&t)!==t&&(i.childLanes|=t),e===a)break;e=e.return}}function fp(e,t,a,i){var n=e.child;for(n!==null&&(n.return=e);n!==null;){var r=n.dependencies;if(r!==null){var o=n.child;r=r.firstContext;e:for(;r!==null;){var c=r;r=n;for(var l=0;l<t.length;l++)if(c.context===t[l]){r.lanes|=a,c=r.alternate,c!==null&&(c.lanes|=a),pp(r.return,a,e),i||(o=null);break e}r=c.next}}else if(n.tag===18){if(o=n.return,o===null)throw Error(Q(341));o.lanes|=a,r=o.alternate,r!==null&&(r.lanes|=a),pp(o,a,e),o=null}else o=n.child;if(o!==null)o.return=n;else for(o=n;o!==null;){if(o===e){o=null;break}if(n=o.sibling,n!==null){n.return=o.return,o=n;break}o=o.return}n=o}}function uo(e,t,a,i){e=null;for(var n=t,r=!1;n!==null;){if(!r){if((n.flags&524288)!==0)r=!0;else if((n.flags&262144)!==0)break}if(n.tag===10){var o=n.alternate;if(o===null)throw Error(Q(387));if(o=o.memoizedProps,o!==null){var c=n.type;Da(n.pendingProps.value,o.value)||(e!==null?e.push(c):e=[c])}}else if(n===Hl.current){if(o=n.alternate,o===null)throw Error(Q(387));o.memoizedState.memoizedState!==n.memoizedState.memoizedState&&(e!==null?e.push(fc):e=[fc])}n=n.return}e!==null&&fp(t,e,a,i),t.flags|=262144}function Vl(e){for(e=e.firstContext;e!==null;){if(!Da(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function er(e){lr=e,ji=null,e=e.dependencies,e!==null&&(e.firstContext=null)}function Ft(e){return kv(lr,e)}function ul(e,t){return lr===null&&er(e),kv(e,t)}function kv(e,t){var a=t._currentValue;if(t={context:t,memoizedValue:a,next:null},ji===null){if(e===null)throw Error(Q(308));ji=t,e.dependencies={lanes:0,firstContext:t},e.flags|=524288}else ji=ji.next=t;return a}var Kk=typeof AbortController<"u"?AbortController:function(){var e=[],t=this.signal={aborted:!1,addEventListener:function(a,i){e.push(i)}};this.abort=function(){t.aborted=!0,e.forEach(function(a){return a()})}},Vk=Ut.unstable_scheduleCallback,Gk=Ut.unstable_NormalPriority,Dt={$$typeof:Ui,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function of(){return{controller:new Kk,data:new Map,refCount:0}}function wc(e){e.refCount--,e.refCount===0&&Vk(Gk,function(){e.controller.abort()})}var $o=null,mp=0,eo=0,Zr=null;function Xk(e,t){if($o===null){var a=$o=[];mp=0,eo=Rf(),Zr={status:"pending",value:void 0,then:function(i){a.push(i)}}}return mp++,t.then(Dh,Dh),t}function Dh(){if(--mp===0&&$o!==null){Zr!==null&&(Zr.status="fulfilled");var e=$o;$o=null,eo=0,Zr=null;for(var t=0;t<e.length;t++)(0,e[t])()}}function $k(e,t){var a=[],i={status:"pending",value:null,reason:null,then:function(n){a.push(n)}};return e.then(function(){i.status="fulfilled",i.value=t;for(var n=0;n<a.length;n++)(0,a[n])(t)},function(n){for(i.status="rejected",i.reason=n,n=0;n<a.length;n++)(0,a[n])(void 0)}),i}var Lh=me.S;me.S=function(e,t){Bx=Ma(),typeof t=="object"&&t!==null&&typeof t.then=="function"&&Xk(e,t),Lh!==null&&Lh(e,t)};var In=_i(null);function cf(){var e=In.current;return e!==null?e:Fe.pooledCache}function Sl(e,t){t===null?at(In,In.current):at(In,t.pool)}function Ev(){var e=cf();return e===null?null:{parent:Dt._currentValue,pool:e}}var po=Error(Q(460)),lf=Error(Q(474)),hs=Error(Q(542)),Gl={then:function(){}};function Hh(e){return e=e.status,e==="fulfilled"||e==="rejected"}function Sv(e,t,a){switch(a=e[a],a===void 0?e.push(t):a!==t&&(t.then(qi,qi),t=a),t.status){case"fulfilled":return t.value;case"rejected":throw e=t.reason,Bh(e),e;default:if(typeof t.status=="string")t.then(qi,qi);else{if(e=Fe,e!==null&&100<e.shellSuspendCounter)throw Error(Q(482));e=t,e.status="pending",e.then(function(i){if(t.status==="pending"){var n=t;n.status="fulfilled",n.value=i}},function(i){if(t.status==="pending"){var n=t;n.status="rejected",n.reason=i}})}switch(t.status){case"fulfilled":return t.value;case"rejected":throw e=t.reason,Bh(e),e}throw Wn=t,po}}function $n(e){try{var t=e._init;return t(e._payload)}catch(a){throw a!==null&&typeof a=="object"&&typeof a.then=="function"?(Wn=a,po):a}}var Wn=null;function Oh(){if(Wn===null)throw Error(Q(459));var e=Wn;return Wn=null,e}function Bh(e){if(e===po||e===hs)throw Error(Q(483))}var Pr=null,lc=0;function dl(e){var t=lc;return lc+=1,Pr===null&&(Pr=[]),Sv(Pr,e,t)}function Do(e,t){t=t.props.ref,e.ref=t!==void 0?t:null}function pl(e,t){throw t.$$typeof===Aw?Error(Q(525)):(e=Object.prototype.toString.call(t),Error(Q(31,e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e)))}function Tv(e){function t(f,m){if(e){var h=f.deletions;h===null?(f.deletions=[m],f.flags|=16):h.push(m)}}function a(f,m){if(!e)return null;for(;m!==null;)t(f,m),m=m.sibling;return null}function i(f){for(var m=new Map;f!==null;)f.key!==null?m.set(f.key,f):m.set(f.index,f),f=f.sibling;return m}function n(f,m){return f=Yi(f,m),f.index=0,f.sibling=null,f}function r(f,m,h){return f.index=h,e?(h=f.alternate,h!==null?(h=h.index,h<m?(f.flags|=67108866,m):h):(f.flags|=67108866,m)):(f.flags|=1048576,m)}function o(f){return e&&f.alternate===null&&(f.flags|=67108866),f}function c(f,m,h,v){return m===null||m.tag!==6?(m=Sd(h,f.mode,v),m.return=f,m):(m=n(m,h),m.return=f,m)}function l(f,m,h,v){var S=h.type;return S===Ar?d(f,m,h.props.children,v,h.key):m!==null&&(m.elementType===S||typeof S=="object"&&S!==null&&S.$$typeof===ln&&$n(S)===m.type)?(m=n(m,h.props),Do(m,h),m.return=f,m):(m=El(h.type,h.key,h.props,null,f.mode,v),Do(m,h),m.return=f,m)}function u(f,m,h,v){return m===null||m.tag!==4||m.stateNode.containerInfo!==h.containerInfo||m.stateNode.implementation!==h.implementation?(m=Td(h,f.mode,v),m.return=f,m):(m=n(m,h.children||[]),m.return=f,m)}function d(f,m,h,v,S){return m===null||m.tag!==7?(m=Qn(h,f.mode,v,S),m.return=f,m):(m=n(m,h),m.return=f,m)}function g(f,m,h){if(typeof m=="string"&&m!==""||typeof m=="number"||typeof m=="bigint")return m=Sd(""+m,f.mode,h),m.return=f,m;if(typeof m=="object"&&m!==null){switch(m.$$typeof){case al:return h=El(m.type,m.key,m.props,null,f.mode,h),Do(h,m),h.return=f,h;case Uo:return m=Td(m,f.mode,h),m.return=f,m;case ln:return m=$n(m),g(f,m,h)}if(qo(m)||Ro(m))return m=Qn(m,f.mode,h,null),m.return=f,m;if(typeof m.then=="function")return g(f,dl(m),h);if(m.$$typeof===Ui)return g(f,ul(f,m),h);pl(f,m)}return null}function s(f,m,h,v){var S=m!==null?m.key:null;if(typeof h=="string"&&h!==""||typeof h=="number"||typeof h=="bigint")return S!==null?null:c(f,m,""+h,v);if(typeof h=="object"&&h!==null){switch(h.$$typeof){case al:return h.key===S?l(f,m,h,v):null;case Uo:return h.key===S?u(f,m,h,v):null;case ln:return h=$n(h),s(f,m,h,v)}if(qo(h)||Ro(h))return S!==null?null:d(f,m,h,v,null);if(typeof h.then=="function")return s(f,m,dl(h),v);if(h.$$typeof===Ui)return s(f,m,ul(f,h),v);pl(f,h)}return null}function p(f,m,h,v,S){if(typeof v=="string"&&v!==""||typeof v=="number"||typeof v=="bigint")return f=f.get(h)||null,c(m,f,""+v,S);if(typeof v=="object"&&v!==null){switch(v.$$typeof){case al:return f=f.get(v.key===null?h:v.key)||null,l(m,f,v,S);case Uo:return f=f.get(v.key===null?h:v.key)||null,u(m,f,v,S);case ln:return v=$n(v),p(f,m,h,v,S)}if(qo(v)||Ro(v))return f=f.get(h)||null,d(m,f,v,S,null);if(typeof v.then=="function")return p(f,m,h,dl(v),S);if(v.$$typeof===Ui)return p(f,m,h,ul(m,v),S);pl(m,v)}return null}function _(f,m,h,v){for(var S=null,R=null,b=m,M=m=0,w=null;b!==null&&M<h.length;M++){b.index>M?(w=b,b=null):w=b.sibling;var k=s(f,b,h[M],v);if(k===null){b===null&&(b=w);break}e&&b&&k.alternate===null&&t(f,b),m=r(k,m,M),R===null?S=k:R.sibling=k,R=k,b=w}if(M===h.length)return a(f,b),He&&Oi(f,M),S;if(b===null){for(;M<h.length;M++)b=g(f,h[M],v),b!==null&&(m=r(b,m,M),R===null?S=b:R.sibling=b,R=b);return He&&Oi(f,M),S}for(b=i(b);M<h.length;M++)w=p(b,f,M,h[M],v),w!==null&&(e&&w.alternate!==null&&b.delete(w.key===null?M:w.key),m=r(w,m,M),R===null?S=w:R.sibling=w,R=w);return e&&b.forEach(function(z){return t(f,z)}),He&&Oi(f,M),S}function x(f,m,h,v){if(h==null)throw Error(Q(151));for(var S=null,R=null,b=m,M=m=0,w=null,k=h.next();b!==null&&!k.done;M++,k=h.next()){b.index>M?(w=b,b=null):w=b.sibling;var z=s(f,b,k.value,v);if(z===null){b===null&&(b=w);break}e&&b&&z.alternate===null&&t(f,b),m=r(z,m,M),R===null?S=z:R.sibling=z,R=z,b=w}if(k.done)return a(f,b),He&&Oi(f,M),S;if(b===null){for(;!k.done;M++,k=h.next())k=g(f,k.value,v),k!==null&&(m=r(k,m,M),R===null?S=k:R.sibling=k,R=k);return He&&Oi(f,M),S}for(b=i(b);!k.done;M++,k=h.next())k=p(b,f,M,k.value,v),k!==null&&(e&&k.alternate!==null&&b.delete(k.key===null?M:k.key),m=r(k,m,M),R===null?S=k:R.sibling=k,R=k);return e&&b.forEach(function(y){return t(f,y)}),He&&Oi(f,M),S}function E(f,m,h,v){if(typeof h=="object"&&h!==null&&h.type===Ar&&h.key===null&&(h=h.props.children),typeof h=="object"&&h!==null){switch(h.$$typeof){case al:e:{for(var S=h.key;m!==null;){if(m.key===S){if(S=h.type,S===Ar){if(m.tag===7){a(f,m.sibling),v=n(m,h.props.children),v.return=f,f=v;break e}}else if(m.elementType===S||typeof S=="object"&&S!==null&&S.$$typeof===ln&&$n(S)===m.type){a(f,m.sibling),v=n(m,h.props),Do(v,h),v.return=f,f=v;break e}a(f,m);break}else t(f,m);m=m.sibling}h.type===Ar?(v=Qn(h.props.children,f.mode,v,h.key),v.return=f,f=v):(v=El(h.type,h.key,h.props,null,f.mode,v),Do(v,h),v.return=f,f=v)}return o(f);case Uo:e:{for(S=h.key;m!==null;){if(m.key===S)if(m.tag===4&&m.stateNode.containerInfo===h.containerInfo&&m.stateNode.implementation===h.implementation){a(f,m.sibling),v=n(m,h.children||[]),v.return=f,f=v;break e}else{a(f,m);break}else t(f,m);m=m.sibling}v=Td(h,f.mode,v),v.return=f,f=v}return o(f);case ln:return h=$n(h),E(f,m,h,v)}if(qo(h))return _(f,m,h,v);if(Ro(h)){if(S=Ro(h),typeof S!="function")throw Error(Q(150));return h=S.call(h),x(f,m,h,v)}if(typeof h.then=="function")return E(f,m,dl(h),v);if(h.$$typeof===Ui)return E(f,m,ul(f,h),v);pl(f,h)}return typeof h=="string"&&h!==""||typeof h=="number"||typeof h=="bigint"?(h=""+h,m!==null&&m.tag===6?(a(f,m.sibling),v=n(m,h),v.return=f,f=v):(a(f,m),v=Sd(h,f.mode,v),v.return=f,f=v),o(f)):a(f,m)}return function(f,m,h,v){try{lc=0;var S=E(f,m,h,v);return Pr=null,S}catch(b){if(b===po||b===hs)throw b;var R=Na(29,b,null,f.mode);return R.lanes=v,R.return=f,R}}}var tr=Tv(!0),Nv=Tv(!1),sn=!1;function sf(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function gp(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function yn(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function wn(e,t,a){var i=e.updateQueue;if(i===null)return null;if(i=i.shared,(je&2)!==0){var n=i.pending;return n===null?t.next=t:(t.next=n.next,n.next=t),i.pending=t,t=Yl(e),vv(e,null,a),t}return gs(e,i,t,a),Yl(e)}function Zo(e,t,a){if(t=t.updateQueue,t!==null&&(t=t.shared,(a&4194048)!==0)){var i=t.lanes;i&=e.pendingLanes,a|=i,t.lanes=a,Xb(e,a)}}function zd(e,t){var a=e.updateQueue,i=e.alternate;if(i!==null&&(i=i.updateQueue,a===i)){var n=null,r=null;if(a=a.firstBaseUpdate,a!==null){do{var o={lane:a.lane,tag:a.tag,payload:a.payload,callback:null,next:null};r===null?n=r=o:r=r.next=o,a=a.next}while(a!==null);r===null?n=r=t:r=r.next=t}else n=r=t;a={baseState:i.baseState,firstBaseUpdate:n,lastBaseUpdate:r,shared:i.shared,callbacks:i.callbacks},e.updateQueue=a;return}e=a.lastBaseUpdate,e===null?a.firstBaseUpdate=t:e.next=t,a.lastBaseUpdate=t}var hp=!1;function Po(){if(hp){var e=Zr;if(e!==null)throw e}}function Qo(e,t,a,i){hp=!1;var n=e.updateQueue;sn=!1;var r=n.firstBaseUpdate,o=n.lastBaseUpdate,c=n.shared.pending;if(c!==null){n.shared.pending=null;var l=c,u=l.next;l.next=null,o===null?r=u:o.next=u,o=l;var d=e.alternate;d!==null&&(d=d.updateQueue,c=d.lastBaseUpdate,c!==o&&(c===null?d.firstBaseUpdate=u:c.next=u,d.lastBaseUpdate=l))}if(r!==null){var g=n.baseState;o=0,d=u=l=null,c=r;do{var s=c.lane&-536870913,p=s!==c.lane;if(p?(Ae&s)===s:(i&s)===s){s!==0&&s===eo&&(hp=!0),d!==null&&(d=d.next={lane:0,tag:c.tag,payload:c.payload,callback:null,next:null});e:{var _=e,x=c;s=t;var E=a;switch(x.tag){case 1:if(_=x.payload,typeof _=="function"){g=_.call(E,g,s);break e}g=_;break e;case 3:_.flags=_.flags&-65537|128;case 0:if(_=x.payload,s=typeof _=="function"?_.call(E,g,s):_,s==null)break e;g=ct({},g,s);break e;case 2:sn=!0}}s=c.callback,s!==null&&(e.flags|=64,p&&(e.flags|=8192),p=n.callbacks,p===null?n.callbacks=[s]:p.push(s))}else p={lane:s,tag:c.tag,payload:c.payload,callback:c.callback,next:null},d===null?(u=d=p,l=g):d=d.next=p,o|=s;if(c=c.next,c===null){if(c=n.shared.pending,c===null)break;p=c,c=p.next,p.next=null,n.lastBaseUpdate=p,n.shared.pending=null}}while(!0);d===null&&(l=g),n.baseState=l,n.firstBaseUpdate=u,n.lastBaseUpdate=d,r===null&&(n.shared.lanes=0),Rn|=o,e.lanes=o,e.memoizedState=g}}function zv(e,t){if(typeof e!="function")throw Error(Q(191,e));e.call(t)}function Mv(e,t){var a=e.callbacks;if(a!==null)for(e.callbacks=null,e=0;e<a.length;e++)zv(a[e],t)}var to=_i(null),Xl=_i(0);function Uh(e,t){e=Pi,at(Xl,e),at(to,t),Pi=e|t.baseLanes}function bp(){at(Xl,Pi),at(to,to.current)}function uf(){Pi=Xl.current,Gt(to),Gt(Xl)}var La=_i(null),ii=null;function dn(e){var t=e.alternate;at(wt,wt.current&1),at(La,e),ii===null&&(t===null||to.current!==null||t.memoizedState!==null)&&(ii=e)}function vp(e){at(wt,wt.current),at(La,e),ii===null&&(ii=e)}function Cv(e){e.tag===22?(at(wt,wt.current),at(La,e),ii===null&&(ii=e)):pn(e)}function pn(){at(wt,wt.current),at(La,La.current)}function Ta(e){Gt(La),ii===e&&(ii=null),Gt(wt)}var wt=_i(0);function $l(e){for(var t=e;t!==null;){if(t.tag===13){var a=t.memoizedState;if(a!==null&&(a=a.dehydrated,a===null||Bp(a)||Up(a)))return t}else if(t.tag===19&&(t.memoizedProps.revealOrder==="forwards"||t.memoizedProps.revealOrder==="backwards"||t.memoizedProps.revealOrder==="unstable_legacy-backwards"||t.memoizedProps.revealOrder==="together")){if((t.flags&128)!==0)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var Xi=0,we=null,Ie=null,Rt=null,Zl=!1,Qr=!1,ar=!1,Pl=0,sc=0,Ir=null,Zk=0;function gt(){throw Error(Q(321))}function df(e,t){if(t===null)return!1;for(var a=0;a<t.length&&a<e.length;a++)if(!Da(e[a],t[a]))return!1;return!0}function pf(e,t,a,i,n,r){return Xi=r,we=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,me.H=e===null||e.memoizedState===null?cx:kf,ar=!1,r=a(i,n),ar=!1,Qr&&(r=Av(t,a,i,n)),Rv(e),r}function Rv(e){me.H=uc;var t=Ie!==null&&Ie.next!==null;if(Xi=0,Rt=Ie=we=null,Zl=!1,sc=0,Ir=null,t)throw Error(Q(300));e===null||Lt||(e=e.dependencies,e!==null&&Vl(e)&&(Lt=!0))}function Av(e,t,a,i){we=e;var n=0;do{if(Qr&&(Ir=null),sc=0,Qr=!1,25<=n)throw Error(Q(301));if(n+=1,Rt=Ie=null,e.updateQueue!=null){var r=e.updateQueue;r.lastEffect=null,r.events=null,r.stores=null,r.memoCache!=null&&(r.memoCache.index=0)}me.H=lx,r=t(a,i)}while(Qr);return r}function Pk(){var e=me.H,t=e.useState()[0];return t=typeof t.then=="function"?kc(t):t,e=e.useState()[0],(Ie!==null?Ie.memoizedState:null)!==e&&(we.flags|=1024),t}function ff(){var e=Pl!==0;return Pl=0,e}function mf(e,t,a){t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~a}function gf(e){if(Zl){for(e=e.memoizedState;e!==null;){var t=e.queue;t!==null&&(t.pending=null),e=e.next}Zl=!1}Xi=0,Rt=Ie=we=null,Qr=!1,sc=Pl=0,Ir=null}function da(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Rt===null?we.memoizedState=Rt=e:Rt=Rt.next=e,Rt}function kt(){if(Ie===null){var e=we.alternate;e=e!==null?e.memoizedState:null}else e=Ie.next;var t=Rt===null?we.memoizedState:Rt.next;if(t!==null)Rt=t,Ie=e;else{if(e===null)throw we.alternate===null?Error(Q(467)):Error(Q(310));Ie=e,e={memoizedState:Ie.memoizedState,baseState:Ie.baseState,baseQueue:Ie.baseQueue,queue:Ie.queue,next:null},Rt===null?we.memoizedState=Rt=e:Rt=Rt.next=e}return Rt}function bs(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function kc(e){var t=sc;return sc+=1,Ir===null&&(Ir=[]),e=Sv(Ir,e,t),t=we,(Rt===null?t.memoizedState:Rt.next)===null&&(t=t.alternate,me.H=t===null||t.memoizedState===null?cx:kf),e}function vs(e){if(e!==null&&typeof e=="object"){if(typeof e.then=="function")return kc(e);if(e.$$typeof===Ui)return Ft(e)}throw Error(Q(438,String(e)))}function hf(e){var t=null,a=we.updateQueue;if(a!==null&&(t=a.memoCache),t==null){var i=we.alternate;i!==null&&(i=i.updateQueue,i!==null&&(i=i.memoCache,i!=null&&(t={data:i.data.map(function(n){return n.slice()}),index:0})))}if(t==null&&(t={data:[],index:0}),a===null&&(a=bs(),we.updateQueue=a),a.memoCache=t,a=t.data[t.index],a===void 0)for(a=t.data[t.index]=Array(e),i=0;i<e;i++)a[i]=Dw;return t.index++,a}function $i(e,t){return typeof t=="function"?t(e):t}function Tl(e){var t=kt();return bf(t,Ie,e)}function bf(e,t,a){var i=e.queue;if(i===null)throw Error(Q(311));i.lastRenderedReducer=a;var n=e.baseQueue,r=i.pending;if(r!==null){if(n!==null){var o=n.next;n.next=r.next,r.next=o}t.baseQueue=n=r,i.pending=null}if(r=e.baseState,n===null)e.memoizedState=r;else{t=n.next;var c=o=null,l=null,u=t,d=!1;do{var g=u.lane&-536870913;if(g!==u.lane?(Ae&g)===g:(Xi&g)===g){var s=u.revertLane;if(s===0)l!==null&&(l=l.next={lane:0,revertLane:0,gesture:null,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null}),g===eo&&(d=!0);else if((Xi&s)===s){u=u.next,s===eo&&(d=!0);continue}else g={lane:0,revertLane:u.revertLane,gesture:null,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null},l===null?(c=l=g,o=r):l=l.next=g,we.lanes|=s,Rn|=s;g=u.action,ar&&a(r,g),r=u.hasEagerState?u.eagerState:a(r,g)}else s={lane:g,revertLane:u.revertLane,gesture:u.gesture,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null},l===null?(c=l=s,o=r):l=l.next=s,we.lanes|=g,Rn|=g;u=u.next}while(u!==null&&u!==t);if(l===null?o=r:l.next=c,!Da(r,e.memoizedState)&&(Lt=!0,d&&(a=Zr,a!==null)))throw a;e.memoizedState=r,e.baseState=o,e.baseQueue=l,i.lastRenderedState=r}return n===null&&(i.lanes=0),[e.memoizedState,i.dispatch]}function Md(e){var t=kt(),a=t.queue;if(a===null)throw Error(Q(311));a.lastRenderedReducer=e;var i=a.dispatch,n=a.pending,r=t.memoizedState;if(n!==null){a.pending=null;var o=n=n.next;do r=e(r,o.action),o=o.next;while(o!==n);Da(r,t.memoizedState)||(Lt=!0),t.memoizedState=r,t.baseQueue===null&&(t.baseState=r),a.lastRenderedState=r}return[r,i]}function Dv(e,t,a){var i=we,n=kt(),r=He;if(r){if(a===void 0)throw Error(Q(407));a=a()}else a=t();var o=!Da((Ie||n).memoizedState,a);if(o&&(n.memoizedState=a,Lt=!0),n=n.queue,vf(Ov.bind(null,i,n,e),[e]),n.getSnapshot!==t||o||Rt!==null&&Rt.memoizedState.tag&1){if(i.flags|=2048,ao(9,{destroy:void 0},Hv.bind(null,i,n,a,t),null),Fe===null)throw Error(Q(349));r||(Xi&127)!==0||Lv(i,t,a)}return a}function Lv(e,t,a){e.flags|=16384,e={getSnapshot:t,value:a},t=we.updateQueue,t===null?(t=bs(),we.updateQueue=t,t.stores=[e]):(a=t.stores,a===null?t.stores=[e]:a.push(e))}function Hv(e,t,a,i){t.value=a,t.getSnapshot=i,Bv(t)&&Uv(e)}function Ov(e,t,a){return a(function(){Bv(t)&&Uv(e)})}function Bv(e){var t=e.getSnapshot;e=e.value;try{var a=t();return!Da(e,a)}catch{return!0}}function Uv(e){var t=cr(e,2);t!==null&&ya(t,e,2)}function xp(e){var t=da();if(typeof e=="function"){var a=e;if(e=a(),ar){mn(!0);try{a()}finally{mn(!1)}}}return t.memoizedState=t.baseState=e,t.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:$i,lastRenderedState:e},t}function qv(e,t,a,i){return e.baseState=a,bf(e,Ie,typeof i=="function"?i:$i)}function Qk(e,t,a,i,n){if(_s(e))throw Error(Q(485));if(e=t.action,e!==null){var r={payload:n,action:e,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(o){r.listeners.push(o)}};me.T!==null?a(!0):r.isTransition=!1,i(r),a=t.pending,a===null?(r.next=t.pending=r,jv(t,r)):(r.next=a.next,t.pending=a.next=r)}}function jv(e,t){var a=t.action,i=t.payload,n=e.state;if(t.isTransition){var r=me.T,o={};me.T=o;try{var c=a(n,i),l=me.S;l!==null&&l(o,c),qh(e,t,c)}catch(u){_p(e,t,u)}finally{r!==null&&o.types!==null&&(r.types=o.types),me.T=r}}else try{r=a(n,i),qh(e,t,r)}catch(u){_p(e,t,u)}}function qh(e,t,a){a!==null&&typeof a=="object"&&typeof a.then=="function"?a.then(function(i){jh(e,t,i)},function(i){return _p(e,t,i)}):jh(e,t,a)}function jh(e,t,a){t.status="fulfilled",t.value=a,Yv(t),e.state=a,t=e.pending,t!==null&&(a=t.next,a===t?e.pending=null:(a=a.next,t.next=a,jv(e,a)))}function _p(e,t,a){var i=e.pending;if(e.pending=null,i!==null){i=i.next;do t.status="rejected",t.reason=a,Yv(t),t=t.next;while(t!==i)}e.action=null}function Yv(e){e=e.listeners;for(var t=0;t<e.length;t++)(0,e[t])()}function Kv(e,t){return t}function Yh(e,t){if(He){var a=Fe.formState;if(a!==null){e:{var i=we;if(He){if(ot){t:{for(var n=ot,r=ai;n.nodeType!==8;){if(!r){n=null;break t}if(n=ni(n.nextSibling),n===null){n=null;break t}}r=n.data,n=r==="F!"||r==="F"?n:null}if(n){ot=ni(n.nextSibling),i=n.data==="F!";break e}}Mn(i)}i=!1}i&&(t=a[0])}}return a=da(),a.memoizedState=a.baseState=t,i={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Kv,lastRenderedState:t},a.queue=i,a=nx.bind(null,we,i),i.dispatch=a,i=xp(!1),r=wf.bind(null,we,!1,i.queue),i=da(),n={state:t,dispatch:null,action:e,pending:null},i.queue=n,a=Qk.bind(null,we,n,r,a),n.dispatch=a,i.memoizedState=e,[t,a,!1]}function Kh(e){var t=kt();return Vv(t,Ie,e)}function Vv(e,t,a){if(t=bf(e,t,Kv)[0],e=Tl($i)[0],typeof t=="object"&&t!==null&&typeof t.then=="function")try{var i=kc(t)}catch(o){throw o===po?hs:o}else i=t;t=kt();var n=t.queue,r=n.dispatch;return a!==t.memoizedState&&(we.flags|=2048,ao(9,{destroy:void 0},Ik.bind(null,n,a),null)),[i,r,e]}function Ik(e,t){e.action=t}function Vh(e){var t=kt(),a=Ie;if(a!==null)return Vv(t,a,e);kt(),t=t.memoizedState,a=kt();var i=a.queue.dispatch;return a.memoizedState=e,[t,i,!1]}function ao(e,t,a,i){return e={tag:e,create:a,deps:i,inst:t,next:null},t=we.updateQueue,t===null&&(t=bs(),we.updateQueue=t),a=t.lastEffect,a===null?t.lastEffect=e.next=e:(i=a.next,a.next=e,e.next=i,t.lastEffect=e),e}function Gv(){return kt().memoizedState}function Nl(e,t,a,i){var n=da();we.flags|=e,n.memoizedState=ao(1|t,{destroy:void 0},a,i===void 0?null:i)}function xs(e,t,a,i){var n=kt();i=i===void 0?null:i;var r=n.memoizedState.inst;Ie!==null&&i!==null&&df(i,Ie.memoizedState.deps)?n.memoizedState=ao(t,r,a,i):(we.flags|=e,n.memoizedState=ao(1|t,r,a,i))}function Gh(e,t){Nl(8390656,8,e,t)}function vf(e,t){xs(2048,8,e,t)}function Wk(e){we.flags|=4;var t=we.updateQueue;if(t===null)t=bs(),we.updateQueue=t,t.events=[e];else{var a=t.events;a===null?t.events=[e]:a.push(e)}}function Xv(e){var t=kt().memoizedState;return Wk({ref:t,nextImpl:e}),function(){if((je&2)!==0)throw Error(Q(440));return t.impl.apply(void 0,arguments)}}function $v(e,t){return xs(4,2,e,t)}function Zv(e,t){return xs(4,4,e,t)}function Pv(e,t){if(typeof t=="function"){e=e();var a=t(e);return function(){typeof a=="function"?a():t(null)}}if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function Qv(e,t,a){a=a!=null?a.concat([e]):null,xs(4,4,Pv.bind(null,t,e),a)}function xf(){}function Iv(e,t){var a=kt();t=t===void 0?null:t;var i=a.memoizedState;return t!==null&&df(t,i[1])?i[0]:(a.memoizedState=[e,t],e)}function Wv(e,t){var a=kt();t=t===void 0?null:t;var i=a.memoizedState;if(t!==null&&df(t,i[1]))return i[0];if(i=e(),ar){mn(!0);try{e()}finally{mn(!1)}}return a.memoizedState=[i,t],i}function _f(e,t,a){return a===void 0||(Xi&1073741824)!==0&&(Ae&261930)===0?e.memoizedState=t:(e.memoizedState=a,e=qx(),we.lanes|=e,Rn|=e,a)}function Jv(e,t,a,i){return Da(a,t)?a:to.current!==null?(e=_f(e,a,i),Da(e,t)||(Lt=!0),e):(Xi&42)===0||(Xi&1073741824)!==0&&(Ae&261930)===0?(Lt=!0,e.memoizedState=a):(e=qx(),we.lanes|=e,Rn|=e,t)}function Fv(e,t,a,i,n){var r=Ye.p;Ye.p=r!==0&&8>r?r:8;var o=me.T,c={};me.T=c,wf(e,!1,t,a);try{var l=n(),u=me.S;if(u!==null&&u(c,l),l!==null&&typeof l=="object"&&typeof l.then=="function"){var d=$k(l,i);Io(e,t,d,Aa(e))}else Io(e,t,i,Aa(e))}catch(g){Io(e,t,{then:function(){},status:"rejected",reason:g},Aa())}finally{Ye.p=r,o!==null&&c.types!==null&&(o.types=c.types),me.T=o}}function Jk(){}function yp(e,t,a,i){if(e.tag!==5)throw Error(Q(476));var n=ex(e).queue;Fv(e,n,t,Pn,a===null?Jk:function(){return tx(e),a(i)})}function ex(e){var t=e.memoizedState;if(t!==null)return t;t={memoizedState:Pn,baseState:Pn,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:$i,lastRenderedState:Pn},next:null};var a={};return t.next={memoizedState:a,baseState:a,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:$i,lastRenderedState:a},next:null},e.memoizedState=t,e=e.alternate,e!==null&&(e.memoizedState=t),t}function tx(e){var t=ex(e);t.next===null&&(t=e.alternate.memoizedState),Io(e,t.next.queue,{},Aa())}function yf(){return Ft(fc)}function ax(){return kt().memoizedState}function ix(){return kt().memoizedState}function Fk(e){for(var t=e.return;t!==null;){switch(t.tag){case 24:case 3:var a=Aa();e=yn(a);var i=wn(t,e,a);i!==null&&(ya(i,t,a),Zo(i,t,a)),t={cache:of()},e.payload=t;return}t=t.return}}function e6(e,t,a){var i=Aa();a={lane:i,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null},_s(e)?rx(t,a):(a=tf(e,t,a,i),a!==null&&(ya(a,e,i),ox(a,t,i)))}function nx(e,t,a){var i=Aa();Io(e,t,a,i)}function Io(e,t,a,i){var n={lane:i,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null};if(_s(e))rx(t,n);else{var r=e.alternate;if(e.lanes===0&&(r===null||r.lanes===0)&&(r=t.lastRenderedReducer,r!==null))try{var o=t.lastRenderedState,c=r(o,a);if(n.hasEagerState=!0,n.eagerState=c,Da(c,o))return gs(e,t,n,0),Fe===null&&ms(),!1}catch{}if(a=tf(e,t,n,i),a!==null)return ya(a,e,i),ox(a,t,i),!0}return!1}function wf(e,t,a,i){if(i={lane:2,revertLane:Rf(),gesture:null,action:i,hasEagerState:!1,eagerState:null,next:null},_s(e)){if(t)throw Error(Q(479))}else t=tf(e,a,i,2),t!==null&&ya(t,e,2)}function _s(e){var t=e.alternate;return e===we||t!==null&&t===we}function rx(e,t){Qr=Zl=!0;var a=e.pending;a===null?t.next=t:(t.next=a.next,a.next=t),e.pending=t}function ox(e,t,a){if((a&4194048)!==0){var i=t.lanes;i&=e.pendingLanes,a|=i,t.lanes=a,Xb(e,a)}}var uc={readContext:Ft,use:vs,useCallback:gt,useContext:gt,useEffect:gt,useImperativeHandle:gt,useLayoutEffect:gt,useInsertionEffect:gt,useMemo:gt,useReducer:gt,useRef:gt,useState:gt,useDebugValue:gt,useDeferredValue:gt,useTransition:gt,useSyncExternalStore:gt,useId:gt,useHostTransitionStatus:gt,useFormState:gt,useActionState:gt,useOptimistic:gt,useMemoCache:gt,useCacheRefresh:gt};uc.useEffectEvent=gt;var cx={readContext:Ft,use:vs,useCallback:function(e,t){return da().memoizedState=[e,t===void 0?null:t],e},useContext:Ft,useEffect:Gh,useImperativeHandle:function(e,t,a){a=a!=null?a.concat([e]):null,Nl(4194308,4,Pv.bind(null,t,e),a)},useLayoutEffect:function(e,t){return Nl(4194308,4,e,t)},useInsertionEffect:function(e,t){Nl(4,2,e,t)},useMemo:function(e,t){var a=da();t=t===void 0?null:t;var i=e();if(ar){mn(!0);try{e()}finally{mn(!1)}}return a.memoizedState=[i,t],i},useReducer:function(e,t,a){var i=da();if(a!==void 0){var n=a(t);if(ar){mn(!0);try{a(t)}finally{mn(!1)}}}else n=t;return i.memoizedState=i.baseState=n,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:n},i.queue=e,e=e.dispatch=e6.bind(null,we,e),[i.memoizedState,e]},useRef:function(e){var t=da();return e={current:e},t.memoizedState=e},useState:function(e){e=xp(e);var t=e.queue,a=nx.bind(null,we,t);return t.dispatch=a,[e.memoizedState,a]},useDebugValue:xf,useDeferredValue:function(e,t){var a=da();return _f(a,e,t)},useTransition:function(){var e=xp(!1);return e=Fv.bind(null,we,e.queue,!0,!1),da().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,t,a){var i=we,n=da();if(He){if(a===void 0)throw Error(Q(407));a=a()}else{if(a=t(),Fe===null)throw Error(Q(349));(Ae&127)!==0||Lv(i,t,a)}n.memoizedState=a;var r={value:a,getSnapshot:t};return n.queue=r,Gh(Ov.bind(null,i,r,e),[e]),i.flags|=2048,ao(9,{destroy:void 0},Hv.bind(null,i,r,a,t),null),a},useId:function(){var e=da(),t=Fe.identifierPrefix;if(He){var a=bi,i=hi;a=(i&~(1<<32-Ra(i)-1)).toString(32)+a,t="_"+t+"R_"+a,a=Pl++,0<a&&(t+="H"+a.toString(32)),t+="_"}else a=Zk++,t="_"+t+"r_"+a.toString(32)+"_";return e.memoizedState=t},useHostTransitionStatus:yf,useFormState:Yh,useActionState:Yh,useOptimistic:function(e){var t=da();t.memoizedState=t.baseState=e;var a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return t.queue=a,t=wf.bind(null,we,!0,a),a.dispatch=t,[e,t]},useMemoCache:hf,useCacheRefresh:function(){return da().memoizedState=Fk.bind(null,we)},useEffectEvent:function(e){var t=da(),a={impl:e};return t.memoizedState=a,function(){if((je&2)!==0)throw Error(Q(440));return a.impl.apply(void 0,arguments)}}},kf={readContext:Ft,use:vs,useCallback:Iv,useContext:Ft,useEffect:vf,useImperativeHandle:Qv,useInsertionEffect:$v,useLayoutEffect:Zv,useMemo:Wv,useReducer:Tl,useRef:Gv,useState:function(){return Tl($i)},useDebugValue:xf,useDeferredValue:function(e,t){var a=kt();return Jv(a,Ie.memoizedState,e,t)},useTransition:function(){var e=Tl($i)[0],t=kt().memoizedState;return[typeof e=="boolean"?e:kc(e),t]},useSyncExternalStore:Dv,useId:ax,useHostTransitionStatus:yf,useFormState:Kh,useActionState:Kh,useOptimistic:function(e,t){var a=kt();return qv(a,Ie,e,t)},useMemoCache:hf,useCacheRefresh:ix};kf.useEffectEvent=Xv;var lx={readContext:Ft,use:vs,useCallback:Iv,useContext:Ft,useEffect:vf,useImperativeHandle:Qv,useInsertionEffect:$v,useLayoutEffect:Zv,useMemo:Wv,useReducer:Md,useRef:Gv,useState:function(){return Md($i)},useDebugValue:xf,useDeferredValue:function(e,t){var a=kt();return Ie===null?_f(a,e,t):Jv(a,Ie.memoizedState,e,t)},useTransition:function(){var e=Md($i)[0],t=kt().memoizedState;return[typeof e=="boolean"?e:kc(e),t]},useSyncExternalStore:Dv,useId:ax,useHostTransitionStatus:yf,useFormState:Vh,useActionState:Vh,useOptimistic:function(e,t){var a=kt();return Ie!==null?qv(a,Ie,e,t):(a.baseState=e,[e,a.queue.dispatch])},useMemoCache:hf,useCacheRefresh:ix};lx.useEffectEvent=Xv;function Cd(e,t,a,i){t=e.memoizedState,a=a(i,t),a=a==null?t:ct({},t,a),e.memoizedState=a,e.lanes===0&&(e.updateQueue.baseState=a)}var wp={enqueueSetState:function(e,t,a){e=e._reactInternals;var i=Aa(),n=yn(i);n.payload=t,a!=null&&(n.callback=a),t=wn(e,n,i),t!==null&&(ya(t,e,i),Zo(t,e,i))},enqueueReplaceState:function(e,t,a){e=e._reactInternals;var i=Aa(),n=yn(i);n.tag=1,n.payload=t,a!=null&&(n.callback=a),t=wn(e,n,i),t!==null&&(ya(t,e,i),Zo(t,e,i))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var a=Aa(),i=yn(a);i.tag=2,t!=null&&(i.callback=t),t=wn(e,i,a),t!==null&&(ya(t,e,a),Zo(t,e,a))}};function Xh(e,t,a,i,n,r,o){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(i,r,o):t.prototype&&t.prototype.isPureReactComponent?!rc(a,i)||!rc(n,r):!0}function $h(e,t,a,i){e=t.state,typeof t.componentWillReceiveProps=="function"&&t.componentWillReceiveProps(a,i),typeof t.UNSAFE_componentWillReceiveProps=="function"&&t.UNSAFE_componentWillReceiveProps(a,i),t.state!==e&&wp.enqueueReplaceState(t,t.state,null)}function ir(e,t){var a=t;if("ref"in t){a={};for(var i in t)i!=="ref"&&(a[i]=t[i])}if(e=e.defaultProps){a===t&&(a=ct({},a));for(var n in e)a[n]===void 0&&(a[n]=e[n])}return a}function sx(e){jl(e)}function ux(e){console.error(e)}function dx(e){jl(e)}function Ql(e,t){try{var a=e.onUncaughtError;a(t.value,{componentStack:t.stack})}catch(i){setTimeout(function(){throw i})}}function Zh(e,t,a){try{var i=e.onCaughtError;i(a.value,{componentStack:a.stack,errorBoundary:t.tag===1?t.stateNode:null})}catch(n){setTimeout(function(){throw n})}}function kp(e,t,a){return a=yn(a),a.tag=3,a.payload={element:null},a.callback=function(){Ql(e,t)},a}function px(e){return e=yn(e),e.tag=3,e}function fx(e,t,a,i){var n=a.type.getDerivedStateFromError;if(typeof n=="function"){var r=i.value;e.payload=function(){return n(r)},e.callback=function(){Zh(t,a,i)}}var o=a.stateNode;o!==null&&typeof o.componentDidCatch=="function"&&(e.callback=function(){Zh(t,a,i),typeof n!="function"&&(kn===null?kn=new Set([this]):kn.add(this));var c=i.stack;this.componentDidCatch(i.value,{componentStack:c!==null?c:""})})}function t6(e,t,a,i,n){if(a.flags|=32768,i!==null&&typeof i=="object"&&typeof i.then=="function"){if(t=a.alternate,t!==null&&uo(t,a,n,!0),a=La.current,a!==null){switch(a.tag){case 31:case 13:return ii===null?es():a.alternate===null&&ht===0&&(ht=3),a.flags&=-257,a.flags|=65536,a.lanes=n,i===Gl?a.flags|=16384:(t=a.updateQueue,t===null?a.updateQueue=new Set([i]):t.add(i),Yd(e,i,n)),!1;case 22:return a.flags|=65536,i===Gl?a.flags|=16384:(t=a.updateQueue,t===null?(t={transitions:null,markerInstances:null,retryQueue:new Set([i])},a.updateQueue=t):(a=t.retryQueue,a===null?t.retryQueue=new Set([i]):a.add(i)),Yd(e,i,n)),!1}throw Error(Q(435,a.tag))}return Yd(e,i,n),es(),!1}if(He)return t=La.current,t!==null?((t.flags&65536)===0&&(t.flags|=256),t.flags|=65536,t.lanes=n,i!==up&&(e=Error(Q(422),{cause:i}),cc(ti(e,a)))):(i!==up&&(t=Error(Q(423),{cause:i}),cc(ti(t,a))),e=e.current.alternate,e.flags|=65536,n&=-n,e.lanes|=n,i=ti(i,a),n=kp(e.stateNode,i,n),zd(e,n),ht!==4&&(ht=2)),!1;var r=Error(Q(520),{cause:i});if(r=ti(r,a),Fo===null?Fo=[r]:Fo.push(r),ht!==4&&(ht=2),t===null)return!0;i=ti(i,a),a=t;do{switch(a.tag){case 3:return a.flags|=65536,e=n&-n,a.lanes|=e,e=kp(a.stateNode,i,e),zd(a,e),!1;case 1:if(t=a.type,r=a.stateNode,(a.flags&128)===0&&(typeof t.getDerivedStateFromError=="function"||r!==null&&typeof r.componentDidCatch=="function"&&(kn===null||!kn.has(r))))return a.flags|=65536,n&=-n,a.lanes|=n,n=px(n),fx(n,e,a,i),zd(a,n),!1}a=a.return}while(a!==null);return!1}var Ef=Error(Q(461)),Lt=!1;function It(e,t,a,i){t.child=e===null?Nv(t,null,a,i):tr(t,e.child,a,i)}function Ph(e,t,a,i,n){a=a.render;var r=t.ref;if("ref"in i){var o={};for(var c in i)c!=="ref"&&(o[c]=i[c])}else o=i;return er(t),i=pf(e,t,a,o,r,n),c=ff(),e!==null&&!Lt?(mf(e,t,n),Zi(e,t,n)):(He&&c&&nf(t),t.flags|=1,It(e,t,i,n),t.child)}function Qh(e,t,a,i,n){if(e===null){var r=a.type;return typeof r=="function"&&!af(r)&&r.defaultProps===void 0&&a.compare===null?(t.tag=15,t.type=r,mx(e,t,r,i,n)):(e=El(a.type,null,i,t,t.mode,n),e.ref=t.ref,e.return=t,t.child=e)}if(r=e.child,!Sf(e,n)){var o=r.memoizedProps;if(a=a.compare,a=a!==null?a:rc,a(o,i)&&e.ref===t.ref)return Zi(e,t,n)}return t.flags|=1,e=Yi(r,i),e.ref=t.ref,e.return=t,t.child=e}function mx(e,t,a,i,n){if(e!==null){var r=e.memoizedProps;if(rc(r,i)&&e.ref===t.ref)if(Lt=!1,t.pendingProps=i=r,Sf(e,n))(e.flags&131072)!==0&&(Lt=!0);else return t.lanes=e.lanes,Zi(e,t,n)}return Ep(e,t,a,i,n)}function gx(e,t,a,i){var n=i.children,r=e!==null?e.memoizedState:null;if(e===null&&t.stateNode===null&&(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),i.mode==="hidden"){if((t.flags&128)!==0){if(r=r!==null?r.baseLanes|a:a,e!==null){for(i=t.child=e.child,n=0;i!==null;)n=n|i.lanes|i.childLanes,i=i.sibling;i=n&~r}else i=0,t.child=null;return Ih(e,t,r,a,i)}if((a&536870912)!==0)t.memoizedState={baseLanes:0,cachePool:null},e!==null&&Sl(t,r!==null?r.cachePool:null),r!==null?Uh(t,r):bp(),Cv(t);else return i=t.lanes=536870912,Ih(e,t,r!==null?r.baseLanes|a:a,a,i)}else r!==null?(Sl(t,r.cachePool),Uh(t,r),pn(t),t.memoizedState=null):(e!==null&&Sl(t,null),bp(),pn(t));return It(e,t,n,a),t.child}function Yo(e,t){return e!==null&&e.tag===22||t.stateNode!==null||(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),t.sibling}function Ih(e,t,a,i,n){var r=cf();return r=r===null?null:{parent:Dt._currentValue,pool:r},t.memoizedState={baseLanes:a,cachePool:r},e!==null&&Sl(t,null),bp(),Cv(t),e!==null&&uo(e,t,i,!0),t.childLanes=n,null}function zl(e,t){return t=Il({mode:t.mode,children:t.children},e.mode),t.ref=e.ref,e.child=t,t.return=e,t}function Wh(e,t,a){return tr(t,e.child,null,a),e=zl(t,t.pendingProps),e.flags|=2,Ta(t),t.memoizedState=null,e}function a6(e,t,a){var i=t.pendingProps,n=(t.flags&128)!==0;if(t.flags&=-129,e===null){if(He){if(i.mode==="hidden")return e=zl(t,i),t.lanes=536870912,Yo(null,e);if(vp(t),(e=ot)?(e=c1(e,ai),e=e!==null&&e.data==="&"?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:zn!==null?{id:hi,overflow:bi}:null,retryLane:536870912,hydrationErrors:null},a=_v(e),a.return=t,t.child=a,Jt=t,ot=null)):e=null,e===null)throw Mn(t);return t.lanes=536870912,null}return zl(t,i)}var r=e.memoizedState;if(r!==null){var o=r.dehydrated;if(vp(t),n)if(t.flags&256)t.flags&=-257,t=Wh(e,t,a);else if(t.memoizedState!==null)t.child=e.child,t.flags|=128,t=null;else throw Error(Q(558));else if(Lt||uo(e,t,a,!1),n=(a&e.childLanes)!==0,Lt||n){if(i=Fe,i!==null&&(o=$b(i,a),o!==0&&o!==r.retryLane))throw r.retryLane=o,cr(e,o),ya(i,e,o),Ef;es(),t=Wh(e,t,a)}else e=r.treeContext,ot=ni(o.nextSibling),Jt=t,He=!0,_n=null,ai=!1,e!==null&&wv(t,e),t=zl(t,i),t.flags|=4096;return t}return e=Yi(e.child,{mode:i.mode,children:i.children}),e.ref=t.ref,t.child=e,e.return=t,e}function Ml(e,t){var a=t.ref;if(a===null)e!==null&&e.ref!==null&&(t.flags|=4194816);else{if(typeof a!="function"&&typeof a!="object")throw Error(Q(284));(e===null||e.ref!==a)&&(t.flags|=4194816)}}function Ep(e,t,a,i,n){return er(t),a=pf(e,t,a,i,void 0,n),i=ff(),e!==null&&!Lt?(mf(e,t,n),Zi(e,t,n)):(He&&i&&nf(t),t.flags|=1,It(e,t,a,n),t.child)}function Jh(e,t,a,i,n,r){return er(t),t.updateQueue=null,a=Av(t,i,a,n),Rv(e),i=ff(),e!==null&&!Lt?(mf(e,t,r),Zi(e,t,r)):(He&&i&&nf(t),t.flags|=1,It(e,t,a,r),t.child)}function Fh(e,t,a,i,n){if(er(t),t.stateNode===null){var r=jr,o=a.contextType;typeof o=="object"&&o!==null&&(r=Ft(o)),r=new a(i,r),t.memoizedState=r.state!==null&&r.state!==void 0?r.state:null,r.updater=wp,t.stateNode=r,r._reactInternals=t,r=t.stateNode,r.props=i,r.state=t.memoizedState,r.refs={},sf(t),o=a.contextType,r.context=typeof o=="object"&&o!==null?Ft(o):jr,r.state=t.memoizedState,o=a.getDerivedStateFromProps,typeof o=="function"&&(Cd(t,a,o,i),r.state=t.memoizedState),typeof a.getDerivedStateFromProps=="function"||typeof r.getSnapshotBeforeUpdate=="function"||typeof r.UNSAFE_componentWillMount!="function"&&typeof r.componentWillMount!="function"||(o=r.state,typeof r.componentWillMount=="function"&&r.componentWillMount(),typeof r.UNSAFE_componentWillMount=="function"&&r.UNSAFE_componentWillMount(),o!==r.state&&wp.enqueueReplaceState(r,r.state,null),Qo(t,i,r,n),Po(),r.state=t.memoizedState),typeof r.componentDidMount=="function"&&(t.flags|=4194308),i=!0}else if(e===null){r=t.stateNode;var c=t.memoizedProps,l=ir(a,c);r.props=l;var u=r.context,d=a.contextType;o=jr,typeof d=="object"&&d!==null&&(o=Ft(d));var g=a.getDerivedStateFromProps;d=typeof g=="function"||typeof r.getSnapshotBeforeUpdate=="function",c=t.pendingProps!==c,d||typeof r.UNSAFE_componentWillReceiveProps!="function"&&typeof r.componentWillReceiveProps!="function"||(c||u!==o)&&$h(t,r,i,o),sn=!1;var s=t.memoizedState;r.state=s,Qo(t,i,r,n),Po(),u=t.memoizedState,c||s!==u||sn?(typeof g=="function"&&(Cd(t,a,g,i),u=t.memoizedState),(l=sn||Xh(t,a,l,i,s,u,o))?(d||typeof r.UNSAFE_componentWillMount!="function"&&typeof r.componentWillMount!="function"||(typeof r.componentWillMount=="function"&&r.componentWillMount(),typeof r.UNSAFE_componentWillMount=="function"&&r.UNSAFE_componentWillMount()),typeof r.componentDidMount=="function"&&(t.flags|=4194308)):(typeof r.componentDidMount=="function"&&(t.flags|=4194308),t.memoizedProps=i,t.memoizedState=u),r.props=i,r.state=u,r.context=o,i=l):(typeof r.componentDidMount=="function"&&(t.flags|=4194308),i=!1)}else{r=t.stateNode,gp(e,t),o=t.memoizedProps,d=ir(a,o),r.props=d,g=t.pendingProps,s=r.context,u=a.contextType,l=jr,typeof u=="object"&&u!==null&&(l=Ft(u)),c=a.getDerivedStateFromProps,(u=typeof c=="function"||typeof r.getSnapshotBeforeUpdate=="function")||typeof r.UNSAFE_componentWillReceiveProps!="function"&&typeof r.componentWillReceiveProps!="function"||(o!==g||s!==l)&&$h(t,r,i,l),sn=!1,s=t.memoizedState,r.state=s,Qo(t,i,r,n),Po();var p=t.memoizedState;o!==g||s!==p||sn||e!==null&&e.dependencies!==null&&Vl(e.dependencies)?(typeof c=="function"&&(Cd(t,a,c,i),p=t.memoizedState),(d=sn||Xh(t,a,d,i,s,p,l)||e!==null&&e.dependencies!==null&&Vl(e.dependencies))?(u||typeof r.UNSAFE_componentWillUpdate!="function"&&typeof r.componentWillUpdate!="function"||(typeof r.componentWillUpdate=="function"&&r.componentWillUpdate(i,p,l),typeof r.UNSAFE_componentWillUpdate=="function"&&r.UNSAFE_componentWillUpdate(i,p,l)),typeof r.componentDidUpdate=="function"&&(t.flags|=4),typeof r.getSnapshotBeforeUpdate=="function"&&(t.flags|=1024)):(typeof r.componentDidUpdate!="function"||o===e.memoizedProps&&s===e.memoizedState||(t.flags|=4),typeof r.getSnapshotBeforeUpdate!="function"||o===e.memoizedProps&&s===e.memoizedState||(t.flags|=1024),t.memoizedProps=i,t.memoizedState=p),r.props=i,r.state=p,r.context=l,i=d):(typeof r.componentDidUpdate!="function"||o===e.memoizedProps&&s===e.memoizedState||(t.flags|=4),typeof r.getSnapshotBeforeUpdate!="function"||o===e.memoizedProps&&s===e.memoizedState||(t.flags|=1024),i=!1)}return r=i,Ml(e,t),i=(t.flags&128)!==0,r||i?(r=t.stateNode,a=i&&typeof a.getDerivedStateFromError!="function"?null:r.render(),t.flags|=1,e!==null&&i?(t.child=tr(t,e.child,null,n),t.child=tr(t,null,a,n)):It(e,t,a,n),t.memoizedState=r.state,e=t.child):e=Zi(e,t,n),e}function eb(e,t,a,i){return Fn(),t.flags|=256,It(e,t,a,i),t.child}var Rd={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function Ad(e){return{baseLanes:e,cachePool:Ev()}}function Dd(e,t,a){return e=e!==null?e.childLanes&~a:0,t&&(e|=za),e}function hx(e,t,a){var i=t.pendingProps,n=!1,r=(t.flags&128)!==0,o;if((o=r)||(o=e!==null&&e.memoizedState===null?!1:(wt.current&2)!==0),o&&(n=!0,t.flags&=-129),o=(t.flags&32)!==0,t.flags&=-33,e===null){if(He){if(n?dn(t):pn(t),(e=ot)?(e=c1(e,ai),e=e!==null&&e.data!=="&"?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:zn!==null?{id:hi,overflow:bi}:null,retryLane:536870912,hydrationErrors:null},a=_v(e),a.return=t,t.child=a,Jt=t,ot=null)):e=null,e===null)throw Mn(t);return Up(e)?t.lanes=32:t.lanes=536870912,null}var c=i.children;return i=i.fallback,n?(pn(t),n=t.mode,c=Il({mode:"hidden",children:c},n),i=Qn(i,n,a,null),c.return=t,i.return=t,c.sibling=i,t.child=c,i=t.child,i.memoizedState=Ad(a),i.childLanes=Dd(e,o,a),t.memoizedState=Rd,Yo(null,i)):(dn(t),Sp(t,c))}var l=e.memoizedState;if(l!==null&&(c=l.dehydrated,c!==null)){if(r)t.flags&256?(dn(t),t.flags&=-257,t=Ld(e,t,a)):t.memoizedState!==null?(pn(t),t.child=e.child,t.flags|=128,t=null):(pn(t),c=i.fallback,n=t.mode,i=Il({mode:"visible",children:i.children},n),c=Qn(c,n,a,null),c.flags|=2,i.return=t,c.return=t,i.sibling=c,t.child=i,tr(t,e.child,null,a),i=t.child,i.memoizedState=Ad(a),i.childLanes=Dd(e,o,a),t.memoizedState=Rd,t=Yo(null,i));else if(dn(t),Up(c)){if(o=c.nextSibling&&c.nextSibling.dataset,o)var u=o.dgst;o=u,i=Error(Q(419)),i.stack="",i.digest=o,cc({value:i,source:null,stack:null}),t=Ld(e,t,a)}else if(Lt||uo(e,t,a,!1),o=(a&e.childLanes)!==0,Lt||o){if(o=Fe,o!==null&&(i=$b(o,a),i!==0&&i!==l.retryLane))throw l.retryLane=i,cr(e,i),ya(o,e,i),Ef;Bp(c)||es(),t=Ld(e,t,a)}else Bp(c)?(t.flags|=192,t.child=e.child,t=null):(e=l.treeContext,ot=ni(c.nextSibling),Jt=t,He=!0,_n=null,ai=!1,e!==null&&wv(t,e),t=Sp(t,i.children),t.flags|=4096);return t}return n?(pn(t),c=i.fallback,n=t.mode,l=e.child,u=l.sibling,i=Yi(l,{mode:"hidden",children:i.children}),i.subtreeFlags=l.subtreeFlags&65011712,u!==null?c=Yi(u,c):(c=Qn(c,n,a,null),c.flags|=2),c.return=t,i.return=t,i.sibling=c,t.child=i,Yo(null,i),i=t.child,c=e.child.memoizedState,c===null?c=Ad(a):(n=c.cachePool,n!==null?(l=Dt._currentValue,n=n.parent!==l?{parent:l,pool:l}:n):n=Ev(),c={baseLanes:c.baseLanes|a,cachePool:n}),i.memoizedState=c,i.childLanes=Dd(e,o,a),t.memoizedState=Rd,Yo(e.child,i)):(dn(t),a=e.child,e=a.sibling,a=Yi(a,{mode:"visible",children:i.children}),a.return=t,a.sibling=null,e!==null&&(o=t.deletions,o===null?(t.deletions=[e],t.flags|=16):o.push(e)),t.child=a,t.memoizedState=null,a)}function Sp(e,t){return t=Il({mode:"visible",children:t},e.mode),t.return=e,e.child=t}function Il(e,t){return e=Na(22,e,null,t),e.lanes=0,e}function Ld(e,t,a){return tr(t,e.child,null,a),e=Sp(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function tb(e,t,a){e.lanes|=t;var i=e.alternate;i!==null&&(i.lanes|=t),pp(e.return,t,a)}function Hd(e,t,a,i,n,r){var o=e.memoizedState;o===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:i,tail:a,tailMode:n,treeForkCount:r}:(o.isBackwards=t,o.rendering=null,o.renderingStartTime=0,o.last=i,o.tail=a,o.tailMode=n,o.treeForkCount=r)}function bx(e,t,a){var i=t.pendingProps,n=i.revealOrder,r=i.tail;i=i.children;var o=wt.current,c=(o&2)!==0;if(c?(o=o&1|2,t.flags|=128):o&=1,at(wt,o),It(e,t,i,a),i=He?oc:0,!c&&e!==null&&(e.flags&128)!==0)e:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&tb(e,a,t);else if(e.tag===19)tb(e,a,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break e;for(;e.sibling===null;){if(e.return===null||e.return===t)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}switch(n){case"forwards":for(a=t.child,n=null;a!==null;)e=a.alternate,e!==null&&$l(e)===null&&(n=a),a=a.sibling;a=n,a===null?(n=t.child,t.child=null):(n=a.sibling,a.sibling=null),Hd(t,!1,n,a,r,i);break;case"backwards":case"unstable_legacy-backwards":for(a=null,n=t.child,t.child=null;n!==null;){if(e=n.alternate,e!==null&&$l(e)===null){t.child=n;break}e=n.sibling,n.sibling=a,a=n,n=e}Hd(t,!0,a,null,r,i);break;case"together":Hd(t,!1,null,null,void 0,i);break;default:t.memoizedState=null}return t.child}function Zi(e,t,a){if(e!==null&&(t.dependencies=e.dependencies),Rn|=t.lanes,(a&t.childLanes)===0)if(e!==null){if(uo(e,t,a,!1),(a&t.childLanes)===0)return null}else return null;if(e!==null&&t.child!==e.child)throw Error(Q(153));if(t.child!==null){for(e=t.child,a=Yi(e,e.pendingProps),t.child=a,a.return=t;e.sibling!==null;)e=e.sibling,a=a.sibling=Yi(e,e.pendingProps),a.return=t;a.sibling=null}return t.child}function Sf(e,t){return(e.lanes&t)!==0?!0:(e=e.dependencies,!!(e!==null&&Vl(e)))}function i6(e,t,a){switch(t.tag){case 3:Ol(t,t.stateNode.containerInfo),un(t,Dt,e.memoizedState.cache),Fn();break;case 27:case 5:Fd(t);break;case 4:Ol(t,t.stateNode.containerInfo);break;case 10:un(t,t.type,t.memoizedProps.value);break;case 31:if(t.memoizedState!==null)return t.flags|=128,vp(t),null;break;case 13:var i=t.memoizedState;if(i!==null)return i.dehydrated!==null?(dn(t),t.flags|=128,null):(a&t.child.childLanes)!==0?hx(e,t,a):(dn(t),e=Zi(e,t,a),e!==null?e.sibling:null);dn(t);break;case 19:var n=(e.flags&128)!==0;if(i=(a&t.childLanes)!==0,i||(uo(e,t,a,!1),i=(a&t.childLanes)!==0),n){if(i)return bx(e,t,a);t.flags|=128}if(n=t.memoizedState,n!==null&&(n.rendering=null,n.tail=null,n.lastEffect=null),at(wt,wt.current),i)break;return null;case 22:return t.lanes=0,gx(e,t,a,t.pendingProps);case 24:un(t,Dt,e.memoizedState.cache)}return Zi(e,t,a)}function vx(e,t,a){if(e!==null)if(e.memoizedProps!==t.pendingProps)Lt=!0;else{if(!Sf(e,a)&&(t.flags&128)===0)return Lt=!1,i6(e,t,a);Lt=(e.flags&131072)!==0}else Lt=!1,He&&(t.flags&1048576)!==0&&yv(t,oc,t.index);switch(t.lanes=0,t.tag){case 16:e:{var i=t.pendingProps;if(e=$n(t.elementType),t.type=e,typeof e=="function")af(e)?(i=ir(e,i),t.tag=1,t=Fh(null,t,e,i,a)):(t.tag=0,t=Ep(null,t,e,i,a));else{if(e!=null){var n=e.$$typeof;if(n===Kp){t.tag=11,t=Ph(null,t,e,i,a);break e}else if(n===Vp){t.tag=14,t=Qh(null,t,e,i,a);break e}}throw t=Wd(e)||e,Error(Q(306,t,""))}}return t;case 0:return Ep(e,t,t.type,t.pendingProps,a);case 1:return i=t.type,n=ir(i,t.pendingProps),Fh(e,t,i,n,a);case 3:e:{if(Ol(t,t.stateNode.containerInfo),e===null)throw Error(Q(387));i=t.pendingProps;var r=t.memoizedState;n=r.element,gp(e,t),Qo(t,i,null,a);var o=t.memoizedState;if(i=o.cache,un(t,Dt,i),i!==r.cache&&fp(t,[Dt],a,!0),Po(),i=o.element,r.isDehydrated)if(r={element:i,isDehydrated:!1,cache:o.cache},t.updateQueue.baseState=r,t.memoizedState=r,t.flags&256){t=eb(e,t,i,a);break e}else if(i!==n){n=ti(Error(Q(424)),t),cc(n),t=eb(e,t,i,a);break e}else for(e=t.stateNode.containerInfo,e.nodeType===9?e=e.body:e=e.nodeName==="HTML"?e.ownerDocument.body:e,ot=ni(e.firstChild),Jt=t,He=!0,_n=null,ai=!0,a=Nv(t,null,i,a),t.child=a;a;)a.flags=a.flags&-3|4096,a=a.sibling;else{if(Fn(),i===n){t=Zi(e,t,a);break e}It(e,t,i,a)}t=t.child}return t;case 26:return Ml(e,t),e===null?(a=kb(t.type,null,t.pendingProps,null))?t.memoizedState=a:He||(a=t.type,e=t.pendingProps,i=ns(xn.current).createElement(a),i[Wt]=t,i[wa]=e,ea(i,a,e),Vt(i),t.stateNode=i):t.memoizedState=kb(t.type,e.memoizedProps,t.pendingProps,e.memoizedState),null;case 27:return Fd(t),e===null&&He&&(i=t.stateNode=l1(t.type,t.pendingProps,xn.current),Jt=t,ai=!0,n=ot,Dn(t.type)?(qp=n,ot=ni(i.firstChild)):ot=n),It(e,t,t.pendingProps.children,a),Ml(e,t),e===null&&(t.flags|=4194304),t.child;case 5:return e===null&&He&&((n=i=ot)&&(i=R6(i,t.type,t.pendingProps,ai),i!==null?(t.stateNode=i,Jt=t,ot=ni(i.firstChild),ai=!1,n=!0):n=!1),n||Mn(t)),Fd(t),n=t.type,r=t.pendingProps,o=e!==null?e.memoizedProps:null,i=r.children,Hp(n,r)?i=null:o!==null&&Hp(n,o)&&(t.flags|=32),t.memoizedState!==null&&(n=pf(e,t,Pk,null,null,a),fc._currentValue=n),Ml(e,t),It(e,t,i,a),t.child;case 6:return e===null&&He&&((e=a=ot)&&(a=A6(a,t.pendingProps,ai),a!==null?(t.stateNode=a,Jt=t,ot=null,e=!0):e=!1),e||Mn(t)),null;case 13:return hx(e,t,a);case 4:return Ol(t,t.stateNode.containerInfo),i=t.pendingProps,e===null?t.child=tr(t,null,i,a):It(e,t,i,a),t.child;case 11:return Ph(e,t,t.type,t.pendingProps,a);case 7:return It(e,t,t.pendingProps,a),t.child;case 8:return It(e,t,t.pendingProps.children,a),t.child;case 12:return It(e,t,t.pendingProps.children,a),t.child;case 10:return i=t.pendingProps,un(t,t.type,i.value),It(e,t,i.children,a),t.child;case 9:return n=t.type._context,i=t.pendingProps.children,er(t),n=Ft(n),i=i(n),t.flags|=1,It(e,t,i,a),t.child;case 14:return Qh(e,t,t.type,t.pendingProps,a);case 15:return mx(e,t,t.type,t.pendingProps,a);case 19:return bx(e,t,a);case 31:return a6(e,t,a);case 22:return gx(e,t,a,t.pendingProps);case 24:return er(t),i=Ft(Dt),e===null?(n=cf(),n===null&&(n=Fe,r=of(),n.pooledCache=r,r.refCount++,r!==null&&(n.pooledCacheLanes|=a),n=r),t.memoizedState={parent:i,cache:n},sf(t),un(t,Dt,n)):((e.lanes&a)!==0&&(gp(e,t),Qo(t,null,null,a),Po()),n=e.memoizedState,r=t.memoizedState,n.parent!==i?(n={parent:i,cache:i},t.memoizedState=n,t.lanes===0&&(t.memoizedState=t.updateQueue.baseState=n),un(t,Dt,i)):(i=r.cache,un(t,Dt,i),i!==n.cache&&fp(t,[Dt],a,!0))),It(e,t,t.pendingProps.children,a),t.child;case 29:throw t.pendingProps}throw Error(Q(156,t.tag))}function Ai(e){e.flags|=4}function Od(e,t,a,i,n){if((t=(e.mode&32)!==0)&&(t=!1),t){if(e.flags|=16777216,(n&335544128)===n)if(e.stateNode.complete)e.flags|=8192;else if(Kx())e.flags|=8192;else throw Wn=Gl,lf}else e.flags&=-16777217}function ab(e,t){if(t.type!=="stylesheet"||(t.state.loading&4)!==0)e.flags&=-16777217;else if(e.flags|=16777216,!d1(t))if(Kx())e.flags|=8192;else throw Wn=Gl,lf}function fl(e,t){t!==null&&(e.flags|=4),e.flags&16384&&(t=e.tag!==22?Vb():536870912,e.lanes|=t,io|=t)}function Lo(e,t){if(!He)switch(e.tailMode){case"hidden":t=e.tail;for(var a=null;t!==null;)t.alternate!==null&&(a=t),t=t.sibling;a===null?e.tail=null:a.sibling=null;break;case"collapsed":a=e.tail;for(var i=null;a!==null;)a.alternate!==null&&(i=a),a=a.sibling;i===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:i.sibling=null}}function rt(e){var t=e.alternate!==null&&e.alternate.child===e.child,a=0,i=0;if(t)for(var n=e.child;n!==null;)a|=n.lanes|n.childLanes,i|=n.subtreeFlags&65011712,i|=n.flags&65011712,n.return=e,n=n.sibling;else for(n=e.child;n!==null;)a|=n.lanes|n.childLanes,i|=n.subtreeFlags,i|=n.flags,n.return=e,n=n.sibling;return e.subtreeFlags|=i,e.childLanes=a,t}function n6(e,t,a){var i=t.pendingProps;switch(rf(t),t.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return rt(t),null;case 1:return rt(t),null;case 3:return a=t.stateNode,i=null,e!==null&&(i=e.memoizedState.cache),t.memoizedState.cache!==i&&(t.flags|=2048),Ki(Dt),Wr(),a.pendingContext&&(a.context=a.pendingContext,a.pendingContext=null),(e===null||e.child===null)&&(zr(t)?Ai(t):e===null||e.memoizedState.isDehydrated&&(t.flags&256)===0||(t.flags|=1024,Nd())),rt(t),null;case 26:var n=t.type,r=t.memoizedState;return e===null?(Ai(t),r!==null?(rt(t),ab(t,r)):(rt(t),Od(t,n,null,i,a))):r?r!==e.memoizedState?(Ai(t),rt(t),ab(t,r)):(rt(t),t.flags&=-16777217):(e=e.memoizedProps,e!==i&&Ai(t),rt(t),Od(t,n,e,i,a)),null;case 27:if(Bl(t),a=xn.current,n=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==i&&Ai(t);else{if(!i){if(t.stateNode===null)throw Error(Q(166));return rt(t),null}e=xi.current,zr(t)?Rh(t,e):(e=l1(n,i,a),t.stateNode=e,Ai(t))}return rt(t),null;case 5:if(Bl(t),n=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==i&&Ai(t);else{if(!i){if(t.stateNode===null)throw Error(Q(166));return rt(t),null}if(r=xi.current,zr(t))Rh(t,r);else{var o=ns(xn.current);switch(r){case 1:r=o.createElementNS("http://www.w3.org/2000/svg",n);break;case 2:r=o.createElementNS("http://www.w3.org/1998/Math/MathML",n);break;default:switch(n){case"svg":r=o.createElementNS("http://www.w3.org/2000/svg",n);break;case"math":r=o.createElementNS("http://www.w3.org/1998/Math/MathML",n);break;case"script":r=o.createElement("div"),r.innerHTML="<script><\/script>",r=r.removeChild(r.firstChild);break;case"select":r=typeof i.is=="string"?o.createElement("select",{is:i.is}):o.createElement("select"),i.multiple?r.multiple=!0:i.size&&(r.size=i.size);break;default:r=typeof i.is=="string"?o.createElement(n,{is:i.is}):o.createElement(n)}}r[Wt]=t,r[wa]=i;e:for(o=t.child;o!==null;){if(o.tag===5||o.tag===6)r.appendChild(o.stateNode);else if(o.tag!==4&&o.tag!==27&&o.child!==null){o.child.return=o,o=o.child;continue}if(o===t)break e;for(;o.sibling===null;){if(o.return===null||o.return===t)break e;o=o.return}o.sibling.return=o.return,o=o.sibling}t.stateNode=r;e:switch(ea(r,n,i),n){case"button":case"input":case"select":case"textarea":i=!!i.autoFocus;break e;case"img":i=!0;break e;default:i=!1}i&&Ai(t)}}return rt(t),Od(t,t.type,e===null?null:e.memoizedProps,t.pendingProps,a),null;case 6:if(e&&t.stateNode!=null)e.memoizedProps!==i&&Ai(t);else{if(typeof i!="string"&&t.stateNode===null)throw Error(Q(166));if(e=xn.current,zr(t)){if(e=t.stateNode,a=t.memoizedProps,i=null,n=Jt,n!==null)switch(n.tag){case 27:case 5:i=n.memoizedProps}e[Wt]=t,e=!!(e.nodeValue===a||i!==null&&i.suppressHydrationWarning===!0||n1(e.nodeValue,a)),e||Mn(t,!0)}else e=ns(e).createTextNode(i),e[Wt]=t,t.stateNode=e}return rt(t),null;case 31:if(a=t.memoizedState,e===null||e.memoizedState!==null){if(i=zr(t),a!==null){if(e===null){if(!i)throw Error(Q(318));if(e=t.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(Q(557));e[Wt]=t}else Fn(),(t.flags&128)===0&&(t.memoizedState=null),t.flags|=4;rt(t),e=!1}else a=Nd(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=a),e=!0;if(!e)return t.flags&256?(Ta(t),t):(Ta(t),null);if((t.flags&128)!==0)throw Error(Q(558))}return rt(t),null;case 13:if(i=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(n=zr(t),i!==null&&i.dehydrated!==null){if(e===null){if(!n)throw Error(Q(318));if(n=t.memoizedState,n=n!==null?n.dehydrated:null,!n)throw Error(Q(317));n[Wt]=t}else Fn(),(t.flags&128)===0&&(t.memoizedState=null),t.flags|=4;rt(t),n=!1}else n=Nd(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=n),n=!0;if(!n)return t.flags&256?(Ta(t),t):(Ta(t),null)}return Ta(t),(t.flags&128)!==0?(t.lanes=a,t):(a=i!==null,e=e!==null&&e.memoizedState!==null,a&&(i=t.child,n=null,i.alternate!==null&&i.alternate.memoizedState!==null&&i.alternate.memoizedState.cachePool!==null&&(n=i.alternate.memoizedState.cachePool.pool),r=null,i.memoizedState!==null&&i.memoizedState.cachePool!==null&&(r=i.memoizedState.cachePool.pool),r!==n&&(i.flags|=2048)),a!==e&&a&&(t.child.flags|=8192),fl(t,t.updateQueue),rt(t),null);case 4:return Wr(),e===null&&Af(t.stateNode.containerInfo),rt(t),null;case 10:return Ki(t.type),rt(t),null;case 19:if(Gt(wt),i=t.memoizedState,i===null)return rt(t),null;if(n=(t.flags&128)!==0,r=i.rendering,r===null)if(n)Lo(i,!1);else{if(ht!==0||e!==null&&(e.flags&128)!==0)for(e=t.child;e!==null;){if(r=$l(e),r!==null){for(t.flags|=128,Lo(i,!1),e=r.updateQueue,t.updateQueue=e,fl(t,e),t.subtreeFlags=0,e=a,a=t.child;a!==null;)xv(a,e),a=a.sibling;return at(wt,wt.current&1|2),He&&Oi(t,i.treeForkCount),t.child}e=e.sibling}i.tail!==null&&Ma()>Jl&&(t.flags|=128,n=!0,Lo(i,!1),t.lanes=4194304)}else{if(!n)if(e=$l(r),e!==null){if(t.flags|=128,n=!0,e=e.updateQueue,t.updateQueue=e,fl(t,e),Lo(i,!0),i.tail===null&&i.tailMode==="hidden"&&!r.alternate&&!He)return rt(t),null}else 2*Ma()-i.renderingStartTime>Jl&&a!==536870912&&(t.flags|=128,n=!0,Lo(i,!1),t.lanes=4194304);i.isBackwards?(r.sibling=t.child,t.child=r):(e=i.last,e!==null?e.sibling=r:t.child=r,i.last=r)}return i.tail!==null?(e=i.tail,i.rendering=e,i.tail=e.sibling,i.renderingStartTime=Ma(),e.sibling=null,a=wt.current,at(wt,n?a&1|2:a&1),He&&Oi(t,i.treeForkCount),e):(rt(t),null);case 22:case 23:return Ta(t),uf(),i=t.memoizedState!==null,e!==null?e.memoizedState!==null!==i&&(t.flags|=8192):i&&(t.flags|=8192),i?(a&536870912)!==0&&(t.flags&128)===0&&(rt(t),t.subtreeFlags&6&&(t.flags|=8192)):rt(t),a=t.updateQueue,a!==null&&fl(t,a.retryQueue),a=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(a=e.memoizedState.cachePool.pool),i=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(i=t.memoizedState.cachePool.pool),i!==a&&(t.flags|=2048),e!==null&&Gt(In),null;case 24:return a=null,e!==null&&(a=e.memoizedState.cache),t.memoizedState.cache!==a&&(t.flags|=2048),Ki(Dt),rt(t),null;case 25:return null;case 30:return null}throw Error(Q(156,t.tag))}function r6(e,t){switch(rf(t),t.tag){case 1:return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 3:return Ki(Dt),Wr(),e=t.flags,(e&65536)!==0&&(e&128)===0?(t.flags=e&-65537|128,t):null;case 26:case 27:case 5:return Bl(t),null;case 31:if(t.memoizedState!==null){if(Ta(t),t.alternate===null)throw Error(Q(340));Fn()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 13:if(Ta(t),e=t.memoizedState,e!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(Q(340));Fn()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 19:return Gt(wt),null;case 4:return Wr(),null;case 10:return Ki(t.type),null;case 22:case 23:return Ta(t),uf(),e!==null&&Gt(In),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 24:return Ki(Dt),null;case 25:return null;default:return null}}function xx(e,t){switch(rf(t),t.tag){case 3:Ki(Dt),Wr();break;case 26:case 27:case 5:Bl(t);break;case 4:Wr();break;case 31:t.memoizedState!==null&&Ta(t);break;case 13:Ta(t);break;case 19:Gt(wt);break;case 10:Ki(t.type);break;case 22:case 23:Ta(t),uf(),e!==null&&Gt(In);break;case 24:Ki(Dt)}}function Ec(e,t){try{var a=t.updateQueue,i=a!==null?a.lastEffect:null;if(i!==null){var n=i.next;a=n;do{if((a.tag&e)===e){i=void 0;var r=a.create,o=a.inst;i=r(),o.destroy=i}a=a.next}while(a!==n)}}catch(c){Xe(t,t.return,c)}}function Cn(e,t,a){try{var i=t.updateQueue,n=i!==null?i.lastEffect:null;if(n!==null){var r=n.next;i=r;do{if((i.tag&e)===e){var o=i.inst,c=o.destroy;if(c!==void 0){o.destroy=void 0,n=t;var l=a,u=c;try{u()}catch(d){Xe(n,l,d)}}}i=i.next}while(i!==r)}}catch(d){Xe(t,t.return,d)}}function _x(e){var t=e.updateQueue;if(t!==null){var a=e.stateNode;try{Mv(t,a)}catch(i){Xe(e,e.return,i)}}}function yx(e,t,a){a.props=ir(e.type,e.memoizedProps),a.state=e.memoizedState;try{a.componentWillUnmount()}catch(i){Xe(e,t,i)}}function Wo(e,t){try{var a=e.ref;if(a!==null){switch(e.tag){case 26:case 27:case 5:var i=e.stateNode;break;case 30:i=e.stateNode;break;default:i=e.stateNode}typeof a=="function"?e.refCleanup=a(i):a.current=i}}catch(n){Xe(e,t,n)}}function vi(e,t){var a=e.ref,i=e.refCleanup;if(a!==null)if(typeof i=="function")try{i()}catch(n){Xe(e,t,n)}finally{e.refCleanup=null,e=e.alternate,e!=null&&(e.refCleanup=null)}else if(typeof a=="function")try{a(null)}catch(n){Xe(e,t,n)}else a.current=null}function wx(e){var t=e.type,a=e.memoizedProps,i=e.stateNode;try{e:switch(t){case"button":case"input":case"select":case"textarea":a.autoFocus&&i.focus();break e;case"img":a.src?i.src=a.src:a.srcSet&&(i.srcset=a.srcSet)}}catch(n){Xe(e,e.return,n)}}function Bd(e,t,a){try{var i=e.stateNode;S6(i,e.type,a,t),i[wa]=t}catch(n){Xe(e,e.return,n)}}function kx(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&Dn(e.type)||e.tag===4}function Ud(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||kx(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&Dn(e.type)||e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function Tp(e,t,a){var i=e.tag;if(i===5||i===6)e=e.stateNode,t?(a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a).insertBefore(e,t):(t=a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a,t.appendChild(e),a=a._reactRootContainer,a!=null||t.onclick!==null||(t.onclick=qi));else if(i!==4&&(i===27&&Dn(e.type)&&(a=e.stateNode,t=null),e=e.child,e!==null))for(Tp(e,t,a),e=e.sibling;e!==null;)Tp(e,t,a),e=e.sibling}function Wl(e,t,a){var i=e.tag;if(i===5||i===6)e=e.stateNode,t?a.insertBefore(e,t):a.appendChild(e);else if(i!==4&&(i===27&&Dn(e.type)&&(a=e.stateNode),e=e.child,e!==null))for(Wl(e,t,a),e=e.sibling;e!==null;)Wl(e,t,a),e=e.sibling}function Ex(e){var t=e.stateNode,a=e.memoizedProps;try{for(var i=e.type,n=t.attributes;n.length;)t.removeAttributeNode(n[0]);ea(t,i,a),t[Wt]=e,t[wa]=a}catch(r){Xe(e,e.return,r)}}var Bi=!1,At=!1,qd=!1,ib=typeof WeakSet=="function"?WeakSet:Set,Kt=null;function o6(e,t){if(e=e.containerInfo,Dp=ls,e=dv(e),Fp(e)){if("selectionStart"in e)var a={start:e.selectionStart,end:e.selectionEnd};else e:{a=(a=e.ownerDocument)&&a.defaultView||window;var i=a.getSelection&&a.getSelection();if(i&&i.rangeCount!==0){a=i.anchorNode;var n=i.anchorOffset,r=i.focusNode;i=i.focusOffset;try{a.nodeType,r.nodeType}catch{a=null;break e}var o=0,c=-1,l=-1,u=0,d=0,g=e,s=null;t:for(;;){for(var p;g!==a||n!==0&&g.nodeType!==3||(c=o+n),g!==r||i!==0&&g.nodeType!==3||(l=o+i),g.nodeType===3&&(o+=g.nodeValue.length),(p=g.firstChild)!==null;)s=g,g=p;for(;;){if(g===e)break t;if(s===a&&++u===n&&(c=o),s===r&&++d===i&&(l=o),(p=g.nextSibling)!==null)break;g=s,s=g.parentNode}g=p}a=c===-1||l===-1?null:{start:c,end:l}}else a=null}a=a||{start:0,end:0}}else a=null;for(Lp={focusedElem:e,selectionRange:a},ls=!1,Kt=t;Kt!==null;)if(t=Kt,e=t.child,(t.subtreeFlags&1028)!==0&&e!==null)e.return=t,Kt=e;else for(;Kt!==null;){switch(t=Kt,r=t.alternate,e=t.flags,t.tag){case 0:if((e&4)!==0&&(e=t.updateQueue,e=e!==null?e.events:null,e!==null))for(a=0;a<e.length;a++)n=e[a],n.ref.impl=n.nextImpl;break;case 11:case 15:break;case 1:if((e&1024)!==0&&r!==null){e=void 0,a=t,n=r.memoizedProps,r=r.memoizedState,i=a.stateNode;try{var _=ir(a.type,n);e=i.getSnapshotBeforeUpdate(_,r),i.__reactInternalSnapshotBeforeUpdate=e}catch(x){Xe(a,a.return,x)}}break;case 3:if((e&1024)!==0){if(e=t.stateNode.containerInfo,a=e.nodeType,a===9)Op(e);else if(a===1)switch(e.nodeName){case"HEAD":case"HTML":case"BODY":Op(e);break;default:e.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;default:if((e&1024)!==0)throw Error(Q(163))}if(e=t.sibling,e!==null){e.return=t.return,Kt=e;break}Kt=t.return}}function Sx(e,t,a){var i=a.flags;switch(a.tag){case 0:case 11:case 15:Li(e,a),i&4&&Ec(5,a);break;case 1:if(Li(e,a),i&4)if(e=a.stateNode,t===null)try{e.componentDidMount()}catch(o){Xe(a,a.return,o)}else{var n=ir(a.type,t.memoizedProps);t=t.memoizedState;try{e.componentDidUpdate(n,t,e.__reactInternalSnapshotBeforeUpdate)}catch(o){Xe(a,a.return,o)}}i&64&&_x(a),i&512&&Wo(a,a.return);break;case 3:if(Li(e,a),i&64&&(e=a.updateQueue,e!==null)){if(t=null,a.child!==null)switch(a.child.tag){case 27:case 5:t=a.child.stateNode;break;case 1:t=a.child.stateNode}try{Mv(e,t)}catch(o){Xe(a,a.return,o)}}break;case 27:t===null&&i&4&&Ex(a);case 26:case 5:Li(e,a),t===null&&i&4&&wx(a),i&512&&Wo(a,a.return);break;case 12:Li(e,a);break;case 31:Li(e,a),i&4&&zx(e,a);break;case 13:Li(e,a),i&4&&Mx(e,a),i&64&&(e=a.memoizedState,e!==null&&(e=e.dehydrated,e!==null&&(a=g6.bind(null,a),D6(e,a))));break;case 22:if(i=a.memoizedState!==null||Bi,!i){t=t!==null&&t.memoizedState!==null||At,n=Bi;var r=At;Bi=i,(At=t)&&!r?Hi(e,a,(a.subtreeFlags&8772)!==0):Li(e,a),Bi=n,At=r}break;case 30:break;default:Li(e,a)}}function Tx(e){var t=e.alternate;t!==null&&(e.alternate=null,Tx(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&Zp(t)),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var st=null,xa=!1;function Di(e,t,a){for(a=a.child;a!==null;)Nx(e,t,a),a=a.sibling}function Nx(e,t,a){if(Ca&&typeof Ca.onCommitFiberUnmount=="function")try{Ca.onCommitFiberUnmount(bc,a)}catch{}switch(a.tag){case 26:At||vi(a,t),Di(e,t,a),a.memoizedState?a.memoizedState.count--:a.stateNode&&(a=a.stateNode,a.parentNode.removeChild(a));break;case 27:At||vi(a,t);var i=st,n=xa;Dn(a.type)&&(st=a.stateNode,xa=!1),Di(e,t,a),tc(a.stateNode),st=i,xa=n;break;case 5:At||vi(a,t);case 6:if(i=st,n=xa,st=null,Di(e,t,a),st=i,xa=n,st!==null)if(xa)try{(st.nodeType===9?st.body:st.nodeName==="HTML"?st.ownerDocument.body:st).removeChild(a.stateNode)}catch(r){Xe(a,t,r)}else try{st.removeChild(a.stateNode)}catch(r){Xe(a,t,r)}break;case 18:st!==null&&(xa?(e=st,vb(e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,a.stateNode),co(e)):vb(st,a.stateNode));break;case 4:i=st,n=xa,st=a.stateNode.containerInfo,xa=!0,Di(e,t,a),st=i,xa=n;break;case 0:case 11:case 14:case 15:Cn(2,a,t),At||Cn(4,a,t),Di(e,t,a);break;case 1:At||(vi(a,t),i=a.stateNode,typeof i.componentWillUnmount=="function"&&yx(a,t,i)),Di(e,t,a);break;case 21:Di(e,t,a);break;case 22:At=(i=At)||a.memoizedState!==null,Di(e,t,a),At=i;break;default:Di(e,t,a)}}function zx(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null))){e=e.dehydrated;try{co(e)}catch(a){Xe(t,t.return,a)}}}function Mx(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null&&(e=e.dehydrated,e!==null))))try{co(e)}catch(a){Xe(t,t.return,a)}}function c6(e){switch(e.tag){case 31:case 13:case 19:var t=e.stateNode;return t===null&&(t=e.stateNode=new ib),t;case 22:return e=e.stateNode,t=e._retryCache,t===null&&(t=e._retryCache=new ib),t;default:throw Error(Q(435,e.tag))}}function ml(e,t){var a=c6(e);t.forEach(function(i){if(!a.has(i)){a.add(i);var n=h6.bind(null,e,i);i.then(n,n)}})}function ba(e,t){var a=t.deletions;if(a!==null)for(var i=0;i<a.length;i++){var n=a[i],r=e,o=t,c=o;e:for(;c!==null;){switch(c.tag){case 27:if(Dn(c.type)){st=c.stateNode,xa=!1;break e}break;case 5:st=c.stateNode,xa=!1;break e;case 3:case 4:st=c.stateNode.containerInfo,xa=!0;break e}c=c.return}if(st===null)throw Error(Q(160));Nx(r,o,n),st=null,xa=!1,r=n.alternate,r!==null&&(r.return=null),n.return=null}if(t.subtreeFlags&13886)for(t=t.child;t!==null;)Cx(t,e),t=t.sibling}var ui=null;function Cx(e,t){var a=e.alternate,i=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:ba(t,e),va(e),i&4&&(Cn(3,e,e.return),Ec(3,e),Cn(5,e,e.return));break;case 1:ba(t,e),va(e),i&512&&(At||a===null||vi(a,a.return)),i&64&&Bi&&(e=e.updateQueue,e!==null&&(i=e.callbacks,i!==null&&(a=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=a===null?i:a.concat(i))));break;case 26:var n=ui;if(ba(t,e),va(e),i&512&&(At||a===null||vi(a,a.return)),i&4){var r=a!==null?a.memoizedState:null;if(i=e.memoizedState,a===null)if(i===null)if(e.stateNode===null){e:{i=e.type,a=e.memoizedProps,n=n.ownerDocument||n;t:switch(i){case"title":r=n.getElementsByTagName("title")[0],(!r||r[_c]||r[Wt]||r.namespaceURI==="http://www.w3.org/2000/svg"||r.hasAttribute("itemprop"))&&(r=n.createElement(i),n.head.insertBefore(r,n.querySelector("head > title"))),ea(r,i,a),r[Wt]=e,Vt(r),i=r;break e;case"link":var o=Sb("link","href",n).get(i+(a.href||""));if(o){for(var c=0;c<o.length;c++)if(r=o[c],r.getAttribute("href")===(a.href==null||a.href===""?null:a.href)&&r.getAttribute("rel")===(a.rel==null?null:a.rel)&&r.getAttribute("title")===(a.title==null?null:a.title)&&r.getAttribute("crossorigin")===(a.crossOrigin==null?null:a.crossOrigin)){o.splice(c,1);break t}}r=n.createElement(i),ea(r,i,a),n.head.appendChild(r);break;case"meta":if(o=Sb("meta","content",n).get(i+(a.content||""))){for(c=0;c<o.length;c++)if(r=o[c],r.getAttribute("content")===(a.content==null?null:""+a.content)&&r.getAttribute("name")===(a.name==null?null:a.name)&&r.getAttribute("property")===(a.property==null?null:a.property)&&r.getAttribute("http-equiv")===(a.httpEquiv==null?null:a.httpEquiv)&&r.getAttribute("charset")===(a.charSet==null?null:a.charSet)){o.splice(c,1);break t}}r=n.createElement(i),ea(r,i,a),n.head.appendChild(r);break;default:throw Error(Q(468,i))}r[Wt]=e,Vt(r),i=r}e.stateNode=i}else Tb(n,e.type,e.stateNode);else e.stateNode=Eb(n,i,e.memoizedProps);else r!==i?(r===null?a.stateNode!==null&&(a=a.stateNode,a.parentNode.removeChild(a)):r.count--,i===null?Tb(n,e.type,e.stateNode):Eb(n,i,e.memoizedProps)):i===null&&e.stateNode!==null&&Bd(e,e.memoizedProps,a.memoizedProps)}break;case 27:ba(t,e),va(e),i&512&&(At||a===null||vi(a,a.return)),a!==null&&i&4&&Bd(e,e.memoizedProps,a.memoizedProps);break;case 5:if(ba(t,e),va(e),i&512&&(At||a===null||vi(a,a.return)),e.flags&32){n=e.stateNode;try{Fr(n,"")}catch(_){Xe(e,e.return,_)}}i&4&&e.stateNode!=null&&(n=e.memoizedProps,Bd(e,n,a!==null?a.memoizedProps:n)),i&1024&&(qd=!0);break;case 6:if(ba(t,e),va(e),i&4){if(e.stateNode===null)throw Error(Q(162));i=e.memoizedProps,a=e.stateNode;try{a.nodeValue=i}catch(_){Xe(e,e.return,_)}}break;case 3:if(Al=null,n=ui,ui=rs(t.containerInfo),ba(t,e),ui=n,va(e),i&4&&a!==null&&a.memoizedState.isDehydrated)try{co(t.containerInfo)}catch(_){Xe(e,e.return,_)}qd&&(qd=!1,Rx(e));break;case 4:i=ui,ui=rs(e.stateNode.containerInfo),ba(t,e),va(e),ui=i;break;case 12:ba(t,e),va(e);break;case 31:ba(t,e),va(e),i&4&&(i=e.updateQueue,i!==null&&(e.updateQueue=null,ml(e,i)));break;case 13:ba(t,e),va(e),e.child.flags&8192&&e.memoizedState!==null!=(a!==null&&a.memoizedState!==null)&&(ys=Ma()),i&4&&(i=e.updateQueue,i!==null&&(e.updateQueue=null,ml(e,i)));break;case 22:n=e.memoizedState!==null;var l=a!==null&&a.memoizedState!==null,u=Bi,d=At;if(Bi=u||n,At=d||l,ba(t,e),At=d,Bi=u,va(e),i&8192)e:for(t=e.stateNode,t._visibility=n?t._visibility&-2:t._visibility|1,n&&(a===null||l||Bi||At||Zn(e)),a=null,t=e;;){if(t.tag===5||t.tag===26){if(a===null){l=a=t;try{if(r=l.stateNode,n)o=r.style,typeof o.setProperty=="function"?o.setProperty("display","none","important"):o.display="none";else{c=l.stateNode;var g=l.memoizedProps.style,s=g!=null&&g.hasOwnProperty("display")?g.display:null;c.style.display=s==null||typeof s=="boolean"?"":(""+s).trim()}}catch(_){Xe(l,l.return,_)}}}else if(t.tag===6){if(a===null){l=t;try{l.stateNode.nodeValue=n?"":l.memoizedProps}catch(_){Xe(l,l.return,_)}}}else if(t.tag===18){if(a===null){l=t;try{var p=l.stateNode;n?xb(p,!0):xb(l.stateNode,!1)}catch(_){Xe(l,l.return,_)}}}else if((t.tag!==22&&t.tag!==23||t.memoizedState===null||t===e)&&t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break e;for(;t.sibling===null;){if(t.return===null||t.return===e)break e;a===t&&(a=null),t=t.return}a===t&&(a=null),t.sibling.return=t.return,t=t.sibling}i&4&&(i=e.updateQueue,i!==null&&(a=i.retryQueue,a!==null&&(i.retryQueue=null,ml(e,a))));break;case 19:ba(t,e),va(e),i&4&&(i=e.updateQueue,i!==null&&(e.updateQueue=null,ml(e,i)));break;case 30:break;case 21:break;default:ba(t,e),va(e)}}function va(e){var t=e.flags;if(t&2){try{for(var a,i=e.return;i!==null;){if(kx(i)){a=i;break}i=i.return}if(a==null)throw Error(Q(160));switch(a.tag){case 27:var n=a.stateNode,r=Ud(e);Wl(e,r,n);break;case 5:var o=a.stateNode;a.flags&32&&(Fr(o,""),a.flags&=-33);var c=Ud(e);Wl(e,c,o);break;case 3:case 4:var l=a.stateNode.containerInfo,u=Ud(e);Tp(e,u,l);break;default:throw Error(Q(161))}}catch(d){Xe(e,e.return,d)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function Rx(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var t=e;Rx(t),t.tag===5&&t.flags&1024&&t.stateNode.reset(),e=e.sibling}}function Li(e,t){if(t.subtreeFlags&8772)for(t=t.child;t!==null;)Sx(e,t.alternate,t),t=t.sibling}function Zn(e){for(e=e.child;e!==null;){var t=e;switch(t.tag){case 0:case 11:case 14:case 15:Cn(4,t,t.return),Zn(t);break;case 1:vi(t,t.return);var a=t.stateNode;typeof a.componentWillUnmount=="function"&&yx(t,t.return,a),Zn(t);break;case 27:tc(t.stateNode);case 26:case 5:vi(t,t.return),Zn(t);break;case 22:t.memoizedState===null&&Zn(t);break;case 30:Zn(t);break;default:Zn(t)}e=e.sibling}}function Hi(e,t,a){for(a=a&&(t.subtreeFlags&8772)!==0,t=t.child;t!==null;){var i=t.alternate,n=e,r=t,o=r.flags;switch(r.tag){case 0:case 11:case 15:Hi(n,r,a),Ec(4,r);break;case 1:if(Hi(n,r,a),i=r,n=i.stateNode,typeof n.componentDidMount=="function")try{n.componentDidMount()}catch(u){Xe(i,i.return,u)}if(i=r,n=i.updateQueue,n!==null){var c=i.stateNode;try{var l=n.shared.hiddenCallbacks;if(l!==null)for(n.shared.hiddenCallbacks=null,n=0;n<l.length;n++)zv(l[n],c)}catch(u){Xe(i,i.return,u)}}a&&o&64&&_x(r),Wo(r,r.return);break;case 27:Ex(r);case 26:case 5:Hi(n,r,a),a&&i===null&&o&4&&wx(r),Wo(r,r.return);break;case 12:Hi(n,r,a);break;case 31:Hi(n,r,a),a&&o&4&&zx(n,r);break;case 13:Hi(n,r,a),a&&o&4&&Mx(n,r);break;case 22:r.memoizedState===null&&Hi(n,r,a),Wo(r,r.return);break;case 30:break;default:Hi(n,r,a)}t=t.sibling}}function Tf(e,t){var a=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(a=e.memoizedState.cachePool.pool),e=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(e=t.memoizedState.cachePool.pool),e!==a&&(e!=null&&e.refCount++,a!=null&&wc(a))}function Nf(e,t){e=null,t.alternate!==null&&(e=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==e&&(t.refCount++,e!=null&&wc(e))}function si(e,t,a,i){if(t.subtreeFlags&10256)for(t=t.child;t!==null;)Ax(e,t,a,i),t=t.sibling}function Ax(e,t,a,i){var n=t.flags;switch(t.tag){case 0:case 11:case 15:si(e,t,a,i),n&2048&&Ec(9,t);break;case 1:si(e,t,a,i);break;case 3:si(e,t,a,i),n&2048&&(e=null,t.alternate!==null&&(e=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==e&&(t.refCount++,e!=null&&wc(e)));break;case 12:if(n&2048){si(e,t,a,i),e=t.stateNode;try{var r=t.memoizedProps,o=r.id,c=r.onPostCommit;typeof c=="function"&&c(o,t.alternate===null?"mount":"update",e.passiveEffectDuration,-0)}catch(l){Xe(t,t.return,l)}}else si(e,t,a,i);break;case 31:si(e,t,a,i);break;case 13:si(e,t,a,i);break;case 23:break;case 22:r=t.stateNode,o=t.alternate,t.memoizedState!==null?r._visibility&2?si(e,t,a,i):Jo(e,t):r._visibility&2?si(e,t,a,i):(r._visibility|=2,Cr(e,t,a,i,(t.subtreeFlags&10256)!==0||!1)),n&2048&&Tf(o,t);break;case 24:si(e,t,a,i),n&2048&&Nf(t.alternate,t);break;default:si(e,t,a,i)}}function Cr(e,t,a,i,n){for(n=n&&((t.subtreeFlags&10256)!==0||!1),t=t.child;t!==null;){var r=e,o=t,c=a,l=i,u=o.flags;switch(o.tag){case 0:case 11:case 15:Cr(r,o,c,l,n),Ec(8,o);break;case 23:break;case 22:var d=o.stateNode;o.memoizedState!==null?d._visibility&2?Cr(r,o,c,l,n):Jo(r,o):(d._visibility|=2,Cr(r,o,c,l,n)),n&&u&2048&&Tf(o.alternate,o);break;case 24:Cr(r,o,c,l,n),n&&u&2048&&Nf(o.alternate,o);break;default:Cr(r,o,c,l,n)}t=t.sibling}}function Jo(e,t){if(t.subtreeFlags&10256)for(t=t.child;t!==null;){var a=e,i=t,n=i.flags;switch(i.tag){case 22:Jo(a,i),n&2048&&Tf(i.alternate,i);break;case 24:Jo(a,i),n&2048&&Nf(i.alternate,i);break;default:Jo(a,i)}t=t.sibling}}var Ko=8192;function Mr(e,t,a){if(e.subtreeFlags&Ko)for(e=e.child;e!==null;)Dx(e,t,a),e=e.sibling}function Dx(e,t,a){switch(e.tag){case 26:Mr(e,t,a),e.flags&Ko&&e.memoizedState!==null&&X6(a,ui,e.memoizedState,e.memoizedProps);break;case 5:Mr(e,t,a);break;case 3:case 4:var i=ui;ui=rs(e.stateNode.containerInfo),Mr(e,t,a),ui=i;break;case 22:e.memoizedState===null&&(i=e.alternate,i!==null&&i.memoizedState!==null?(i=Ko,Ko=16777216,Mr(e,t,a),Ko=i):Mr(e,t,a));break;default:Mr(e,t,a)}}function Lx(e){var t=e.alternate;if(t!==null&&(e=t.child,e!==null)){t.child=null;do t=e.sibling,e.sibling=null,e=t;while(e!==null)}}function Ho(e){var t=e.deletions;if((e.flags&16)!==0){if(t!==null)for(var a=0;a<t.length;a++){var i=t[a];Kt=i,Ox(i,e)}Lx(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)Hx(e),e=e.sibling}function Hx(e){switch(e.tag){case 0:case 11:case 15:Ho(e),e.flags&2048&&Cn(9,e,e.return);break;case 3:Ho(e);break;case 12:Ho(e);break;case 22:var t=e.stateNode;e.memoizedState!==null&&t._visibility&2&&(e.return===null||e.return.tag!==13)?(t._visibility&=-3,Cl(e)):Ho(e);break;default:Ho(e)}}function Cl(e){var t=e.deletions;if((e.flags&16)!==0){if(t!==null)for(var a=0;a<t.length;a++){var i=t[a];Kt=i,Ox(i,e)}Lx(e)}for(e=e.child;e!==null;){switch(t=e,t.tag){case 0:case 11:case 15:Cn(8,t,t.return),Cl(t);break;case 22:a=t.stateNode,a._visibility&2&&(a._visibility&=-3,Cl(t));break;default:Cl(t)}e=e.sibling}}function Ox(e,t){for(;Kt!==null;){var a=Kt;switch(a.tag){case 0:case 11:case 15:Cn(8,a,t);break;case 23:case 22:if(a.memoizedState!==null&&a.memoizedState.cachePool!==null){var i=a.memoizedState.cachePool.pool;i!=null&&i.refCount++}break;case 24:wc(a.memoizedState.cache)}if(i=a.child,i!==null)i.return=a,Kt=i;else e:for(a=e;Kt!==null;){i=Kt;var n=i.sibling,r=i.return;if(Tx(i),i===a){Kt=null;break e}if(n!==null){n.return=r,Kt=n;break e}Kt=r}}}var l6={getCacheForType:function(e){var t=Ft(Dt),a=t.data.get(e);return a===void 0&&(a=e(),t.data.set(e,a)),a},cacheSignal:function(){return Ft(Dt).controller.signal}},s6=typeof WeakMap=="function"?WeakMap:Map,je=0,Fe=null,Ce=null,Ae=0,Ge=0,Sa=null,hn=!1,fo=!1,zf=!1,Pi=0,ht=0,Rn=0,Jn=0,Mf=0,za=0,io=0,Fo=null,_a=null,Np=!1,ys=0,Bx=0,Jl=1/0,Fl=null,kn=null,Bt=0,En=null,no=null,Vi=0,zp=0,Mp=null,Ux=null,ec=0,Cp=null;function Aa(){return(je&2)!==0&&Ae!==0?Ae&-Ae:me.T!==null?Rf():Zb()}function qx(){if(za===0)if((Ae&536870912)===0||He){var e=nl;nl<<=1,(nl&3932160)===0&&(nl=262144),za=e}else za=536870912;return e=La.current,e!==null&&(e.flags|=32),za}function ya(e,t,a){(e===Fe&&(Ge===2||Ge===9)||e.cancelPendingCommit!==null)&&(ro(e,0),bn(e,Ae,za,!1)),xc(e,a),((je&2)===0||e!==Fe)&&(e===Fe&&((je&2)===0&&(Jn|=a),ht===4&&bn(e,Ae,za,!1)),yi(e))}function jx(e,t,a){if((je&6)!==0)throw Error(Q(327));var i=!a&&(t&127)===0&&(t&e.expiredLanes)===0||vc(e,t),n=i?p6(e,t):jd(e,t,!0),r=i;do{if(n===0){fo&&!i&&bn(e,t,0,!1);break}else{if(a=e.current.alternate,r&&!u6(a)){n=jd(e,t,!1),r=!1;continue}if(n===2){if(r=t,e.errorRecoveryDisabledLanes&r)var o=0;else o=e.pendingLanes&-536870913,o=o!==0?o:o&536870912?536870912:0;if(o!==0){t=o;e:{var c=e;n=Fo;var l=c.current.memoizedState.isDehydrated;if(l&&(ro(c,o).flags|=256),o=jd(c,o,!1),o!==2){if(zf&&!l){c.errorRecoveryDisabledLanes|=r,Jn|=r,n=4;break e}r=_a,_a=n,r!==null&&(_a===null?_a=r:_a.push.apply(_a,r))}n=o}if(r=!1,n!==2)continue}}if(n===1){ro(e,0),bn(e,t,0,!0);break}e:{switch(i=e,r=n,r){case 0:case 1:throw Error(Q(345));case 4:if((t&4194048)!==t)break;case 6:bn(i,t,za,!hn);break e;case 2:_a=null;break;case 3:case 5:break;default:throw Error(Q(329))}if((t&62914560)===t&&(n=ys+300-Ma(),10<n)){if(bn(i,t,za,!hn),us(i,0,!0)!==0)break e;Vi=t,i.timeoutHandle=o1(nb.bind(null,i,a,_a,Fl,Np,t,za,Jn,io,hn,r,"Throttled",-0,0),n);break e}nb(i,a,_a,Fl,Np,t,za,Jn,io,hn,r,null,-0,0)}}break}while(!0);yi(e)}function nb(e,t,a,i,n,r,o,c,l,u,d,g,s,p){if(e.timeoutHandle=-1,g=t.subtreeFlags,g&8192||(g&16785408)===16785408){g={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:qi},Dx(t,r,g);var _=(r&62914560)===r?ys-Ma():(r&4194048)===r?Bx-Ma():0;if(_=$6(g,_),_!==null){Vi=r,e.cancelPendingCommit=_(ob.bind(null,e,t,r,a,i,n,o,c,l,d,g,null,s,p)),bn(e,r,o,!u);return}}ob(e,t,r,a,i,n,o,c,l)}function u6(e){for(var t=e;;){var a=t.tag;if((a===0||a===11||a===15)&&t.flags&16384&&(a=t.updateQueue,a!==null&&(a=a.stores,a!==null)))for(var i=0;i<a.length;i++){var n=a[i],r=n.getSnapshot;n=n.value;try{if(!Da(r(),n))return!1}catch{return!1}}if(a=t.child,t.subtreeFlags&16384&&a!==null)a.return=t,t=a;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function bn(e,t,a,i){t&=~Mf,t&=~Jn,e.suspendedLanes|=t,e.pingedLanes&=~t,i&&(e.warmLanes|=t),i=e.expirationTimes;for(var n=t;0<n;){var r=31-Ra(n),o=1<<r;i[r]=-1,n&=~o}a!==0&&Gb(e,a,t)}function ws(){return(je&6)===0?(Sc(0,!1),!1):!0}function Cf(){if(Ce!==null){if(Ge===0)var e=Ce.return;else e=Ce,ji=lr=null,gf(e),Pr=null,lc=0,e=Ce;for(;e!==null;)xx(e.alternate,e),e=e.return;Ce=null}}function ro(e,t){var a=e.timeoutHandle;a!==-1&&(e.timeoutHandle=-1,z6(a)),a=e.cancelPendingCommit,a!==null&&(e.cancelPendingCommit=null,a()),Vi=0,Cf(),Fe=e,Ce=a=Yi(e.current,null),Ae=t,Ge=0,Sa=null,hn=!1,fo=vc(e,t),zf=!1,io=za=Mf=Jn=Rn=ht=0,_a=Fo=null,Np=!1,(t&8)!==0&&(t|=t&32);var i=e.entangledLanes;if(i!==0)for(e=e.entanglements,i&=t;0<i;){var n=31-Ra(i),r=1<<n;t|=e[n],i&=~r}return Pi=t,ms(),a}function Yx(e,t){we=null,me.H=uc,t===po||t===hs?(t=Oh(),Ge=3):t===lf?(t=Oh(),Ge=4):Ge=t===Ef?8:t!==null&&typeof t=="object"&&typeof t.then=="function"?6:1,Sa=t,Ce===null&&(ht=1,Ql(e,ti(t,e.current)))}function Kx(){var e=La.current;return e===null?!0:(Ae&4194048)===Ae?ii===null:(Ae&62914560)===Ae||(Ae&536870912)!==0?e===ii:!1}function Vx(){var e=me.H;return me.H=uc,e===null?uc:e}function Gx(){var e=me.A;return me.A=l6,e}function es(){ht=4,hn||(Ae&4194048)!==Ae&&La.current!==null||(fo=!0),(Rn&134217727)===0&&(Jn&134217727)===0||Fe===null||bn(Fe,Ae,za,!1)}function jd(e,t,a){var i=je;je|=2;var n=Vx(),r=Gx();(Fe!==e||Ae!==t)&&(Fl=null,ro(e,t)),t=!1;var o=ht;e:do try{if(Ge!==0&&Ce!==null){var c=Ce,l=Sa;switch(Ge){case 8:Cf(),o=6;break e;case 3:case 2:case 9:case 6:La.current===null&&(t=!0);var u=Ge;if(Ge=0,Sa=null,Vr(e,c,l,u),a&&fo){o=0;break e}break;default:u=Ge,Ge=0,Sa=null,Vr(e,c,l,u)}}d6(),o=ht;break}catch(d){Yx(e,d)}while(!0);return t&&e.shellSuspendCounter++,ji=lr=null,je=i,me.H=n,me.A=r,Ce===null&&(Fe=null,Ae=0,ms()),o}function d6(){for(;Ce!==null;)Xx(Ce)}function p6(e,t){var a=je;je|=2;var i=Vx(),n=Gx();Fe!==e||Ae!==t?(Fl=null,Jl=Ma()+500,ro(e,t)):fo=vc(e,t);e:do try{if(Ge!==0&&Ce!==null){t=Ce;var r=Sa;t:switch(Ge){case 1:Ge=0,Sa=null,Vr(e,t,r,1);break;case 2:case 9:if(Hh(r)){Ge=0,Sa=null,rb(t);break}t=function(){Ge!==2&&Ge!==9||Fe!==e||(Ge=7),yi(e)},r.then(t,t);break e;case 3:Ge=7;break e;case 4:Ge=5;break e;case 7:Hh(r)?(Ge=0,Sa=null,rb(t)):(Ge=0,Sa=null,Vr(e,t,r,7));break;case 5:var o=null;switch(Ce.tag){case 26:o=Ce.memoizedState;case 5:case 27:var c=Ce;if(o?d1(o):c.stateNode.complete){Ge=0,Sa=null;var l=c.sibling;if(l!==null)Ce=l;else{var u=c.return;u!==null?(Ce=u,ks(u)):Ce=null}break t}}Ge=0,Sa=null,Vr(e,t,r,5);break;case 6:Ge=0,Sa=null,Vr(e,t,r,6);break;case 8:Cf(),ht=6;break e;default:throw Error(Q(462))}}f6();break}catch(d){Yx(e,d)}while(!0);return ji=lr=null,me.H=i,me.A=n,je=a,Ce!==null?0:(Fe=null,Ae=0,ms(),ht)}function f6(){for(;Ce!==null&&!Ow();)Xx(Ce)}function Xx(e){var t=vx(e.alternate,e,Pi);e.memoizedProps=e.pendingProps,t===null?ks(e):Ce=t}function rb(e){var t=e,a=t.alternate;switch(t.tag){case 15:case 0:t=Jh(a,t,t.pendingProps,t.type,void 0,Ae);break;case 11:t=Jh(a,t,t.pendingProps,t.type.render,t.ref,Ae);break;case 5:gf(t);default:xx(a,t),t=Ce=xv(t,Pi),t=vx(a,t,Pi)}e.memoizedProps=e.pendingProps,t===null?ks(e):Ce=t}function Vr(e,t,a,i){ji=lr=null,gf(t),Pr=null,lc=0;var n=t.return;try{if(t6(e,n,t,a,Ae)){ht=1,Ql(e,ti(a,e.current)),Ce=null;return}}catch(r){if(n!==null)throw Ce=n,r;ht=1,Ql(e,ti(a,e.current)),Ce=null;return}t.flags&32768?(He||i===1?e=!0:fo||(Ae&536870912)!==0?e=!1:(hn=e=!0,(i===2||i===9||i===3||i===6)&&(i=La.current,i!==null&&i.tag===13&&(i.flags|=16384))),$x(t,e)):ks(t)}function ks(e){var t=e;do{if((t.flags&32768)!==0){$x(t,hn);return}e=t.return;var a=n6(t.alternate,t,Pi);if(a!==null){Ce=a;return}if(t=t.sibling,t!==null){Ce=t;return}Ce=t=e}while(t!==null);ht===0&&(ht=5)}function $x(e,t){do{var a=r6(e.alternate,e);if(a!==null){a.flags&=32767,Ce=a;return}if(a=e.return,a!==null&&(a.flags|=32768,a.subtreeFlags=0,a.deletions=null),!t&&(e=e.sibling,e!==null)){Ce=e;return}Ce=e=a}while(e!==null);ht=6,Ce=null}function ob(e,t,a,i,n,r,o,c,l){e.cancelPendingCommit=null;do Es();while(Bt!==0);if((je&6)!==0)throw Error(Q(327));if(t!==null){if(t===e.current)throw Error(Q(177));if(r=t.lanes|t.childLanes,r|=ef,$w(e,a,r,o,c,l),e===Fe&&(Ce=Fe=null,Ae=0),no=t,En=e,Vi=a,zp=r,Mp=n,Ux=i,(t.subtreeFlags&10256)!==0||(t.flags&10256)!==0?(e.callbackNode=null,e.callbackPriority=0,b6(Ul,function(){return Wx(),null})):(e.callbackNode=null,e.callbackPriority=0),i=(t.flags&13878)!==0,(t.subtreeFlags&13878)!==0||i){i=me.T,me.T=null,n=Ye.p,Ye.p=2,o=je,je|=4;try{o6(e,t,a)}finally{je=o,Ye.p=n,me.T=i}}Bt=1,Zx(),Px(),Qx()}}function Zx(){if(Bt===1){Bt=0;var e=En,t=no,a=(t.flags&13878)!==0;if((t.subtreeFlags&13878)!==0||a){a=me.T,me.T=null;var i=Ye.p;Ye.p=2;var n=je;je|=4;try{Cx(t,e);var r=Lp,o=dv(e.containerInfo),c=r.focusedElem,l=r.selectionRange;if(o!==c&&c&&c.ownerDocument&&uv(c.ownerDocument.documentElement,c)){if(l!==null&&Fp(c)){var u=l.start,d=l.end;if(d===void 0&&(d=u),"selectionStart"in c)c.selectionStart=u,c.selectionEnd=Math.min(d,c.value.length);else{var g=c.ownerDocument||document,s=g&&g.defaultView||window;if(s.getSelection){var p=s.getSelection(),_=c.textContent.length,x=Math.min(l.start,_),E=l.end===void 0?x:Math.min(l.end,_);!p.extend&&x>E&&(o=E,E=x,x=o);var f=zh(c,x),m=zh(c,E);if(f&&m&&(p.rangeCount!==1||p.anchorNode!==f.node||p.anchorOffset!==f.offset||p.focusNode!==m.node||p.focusOffset!==m.offset)){var h=g.createRange();h.setStart(f.node,f.offset),p.removeAllRanges(),x>E?(p.addRange(h),p.extend(m.node,m.offset)):(h.setEnd(m.node,m.offset),p.addRange(h))}}}}for(g=[],p=c;p=p.parentNode;)p.nodeType===1&&g.push({element:p,left:p.scrollLeft,top:p.scrollTop});for(typeof c.focus=="function"&&c.focus(),c=0;c<g.length;c++){var v=g[c];v.element.scrollLeft=v.left,v.element.scrollTop=v.top}}ls=!!Dp,Lp=Dp=null}finally{je=n,Ye.p=i,me.T=a}}e.current=t,Bt=2}}function Px(){if(Bt===2){Bt=0;var e=En,t=no,a=(t.flags&8772)!==0;if((t.subtreeFlags&8772)!==0||a){a=me.T,me.T=null;var i=Ye.p;Ye.p=2;var n=je;je|=4;try{Sx(e,t.alternate,t)}finally{je=n,Ye.p=i,me.T=a}}Bt=3}}function Qx(){if(Bt===4||Bt===3){Bt=0,Bw();var e=En,t=no,a=Vi,i=Ux;(t.subtreeFlags&10256)!==0||(t.flags&10256)!==0?Bt=5:(Bt=0,no=En=null,Ix(e,e.pendingLanes));var n=e.pendingLanes;if(n===0&&(kn=null),$p(a),t=t.stateNode,Ca&&typeof Ca.onCommitFiberRoot=="function")try{Ca.onCommitFiberRoot(bc,t,void 0,(t.current.flags&128)===128)}catch{}if(i!==null){t=me.T,n=Ye.p,Ye.p=2,me.T=null;try{for(var r=e.onRecoverableError,o=0;o<i.length;o++){var c=i[o];r(c.value,{componentStack:c.stack})}}finally{me.T=t,Ye.p=n}}(Vi&3)!==0&&Es(),yi(e),n=e.pendingLanes,(a&261930)!==0&&(n&42)!==0?e===Cp?ec++:(ec=0,Cp=e):ec=0,Sc(0,!1)}}function Ix(e,t){(e.pooledCacheLanes&=t)===0&&(t=e.pooledCache,t!=null&&(e.pooledCache=null,wc(t)))}function Es(){return Zx(),Px(),Qx(),Wx()}function Wx(){if(Bt!==5)return!1;var e=En,t=zp;zp=0;var a=$p(Vi),i=me.T,n=Ye.p;try{Ye.p=32>a?32:a,me.T=null,a=Mp,Mp=null;var r=En,o=Vi;if(Bt=0,no=En=null,Vi=0,(je&6)!==0)throw Error(Q(331));var c=je;if(je|=4,Hx(r.current),Ax(r,r.current,o,a),je=c,Sc(0,!1),Ca&&typeof Ca.onPostCommitFiberRoot=="function")try{Ca.onPostCommitFiberRoot(bc,r)}catch{}return!0}finally{Ye.p=n,me.T=i,Ix(e,t)}}function cb(e,t,a){t=ti(a,t),t=kp(e.stateNode,t,2),e=wn(e,t,2),e!==null&&(xc(e,2),yi(e))}function Xe(e,t,a){if(e.tag===3)cb(e,e,a);else for(;t!==null;){if(t.tag===3){cb(t,e,a);break}else if(t.tag===1){var i=t.stateNode;if(typeof t.type.getDerivedStateFromError=="function"||typeof i.componentDidCatch=="function"&&(kn===null||!kn.has(i))){e=ti(a,e),a=px(2),i=wn(t,a,2),i!==null&&(fx(a,i,t,e),xc(i,2),yi(i));break}}t=t.return}}function Yd(e,t,a){var i=e.pingCache;if(i===null){i=e.pingCache=new s6;var n=new Set;i.set(t,n)}else n=i.get(t),n===void 0&&(n=new Set,i.set(t,n));n.has(a)||(zf=!0,n.add(a),e=m6.bind(null,e,t,a),t.then(e,e))}function m6(e,t,a){var i=e.pingCache;i!==null&&i.delete(t),e.pingedLanes|=e.suspendedLanes&a,e.warmLanes&=~a,Fe===e&&(Ae&a)===a&&(ht===4||ht===3&&(Ae&62914560)===Ae&&300>Ma()-ys?(je&2)===0&&ro(e,0):Mf|=a,io===Ae&&(io=0)),yi(e)}function Jx(e,t){t===0&&(t=Vb()),e=cr(e,t),e!==null&&(xc(e,t),yi(e))}function g6(e){var t=e.memoizedState,a=0;t!==null&&(a=t.retryLane),Jx(e,a)}function h6(e,t){var a=0;switch(e.tag){case 31:case 13:var i=e.stateNode,n=e.memoizedState;n!==null&&(a=n.retryLane);break;case 19:i=e.stateNode;break;case 22:i=e.stateNode._retryCache;break;default:throw Error(Q(314))}i!==null&&i.delete(t),Jx(e,a)}function b6(e,t){return Gp(e,t)}var ts=null,Rr=null,Rp=!1,as=!1,Kd=!1,vn=0;function yi(e){e!==Rr&&e.next===null&&(Rr===null?ts=Rr=e:Rr=Rr.next=e),as=!0,Rp||(Rp=!0,x6())}function Sc(e,t){if(!Kd&&as){Kd=!0;do for(var a=!1,i=ts;i!==null;){if(!t)if(e!==0){var n=i.pendingLanes;if(n===0)var r=0;else{var o=i.suspendedLanes,c=i.pingedLanes;r=(1<<31-Ra(42|e)+1)-1,r&=n&~(o&~c),r=r&201326741?r&201326741|1:r?r|2:0}r!==0&&(a=!0,lb(i,r))}else r=Ae,r=us(i,i===Fe?r:0,i.cancelPendingCommit!==null||i.timeoutHandle!==-1),(r&3)===0||vc(i,r)||(a=!0,lb(i,r));i=i.next}while(a);Kd=!1}}function v6(){Fx()}function Fx(){as=Rp=!1;var e=0;vn!==0&&N6()&&(e=vn);for(var t=Ma(),a=null,i=ts;i!==null;){var n=i.next,r=e1(i,t);r===0?(i.next=null,a===null?ts=n:a.next=n,n===null&&(Rr=a)):(a=i,(e!==0||(r&3)!==0)&&(as=!0)),i=n}Bt!==0&&Bt!==5||Sc(e,!1),vn!==0&&(vn=0)}function e1(e,t){for(var a=e.suspendedLanes,i=e.pingedLanes,n=e.expirationTimes,r=e.pendingLanes&-62914561;0<r;){var o=31-Ra(r),c=1<<o,l=n[o];l===-1?((c&a)===0||(c&i)!==0)&&(n[o]=Xw(c,t)):l<=t&&(e.expiredLanes|=c),r&=~c}if(t=Fe,a=Ae,a=us(e,e===t?a:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),i=e.callbackNode,a===0||e===t&&(Ge===2||Ge===9)||e.cancelPendingCommit!==null)return i!==null&&i!==null&&bd(i),e.callbackNode=null,e.callbackPriority=0;if((a&3)===0||vc(e,a)){if(t=a&-a,t===e.callbackPriority)return t;switch(i!==null&&bd(i),$p(a)){case 2:case 8:a=Yb;break;case 32:a=Ul;break;case 268435456:a=Kb;break;default:a=Ul}return i=t1.bind(null,e),a=Gp(a,i),e.callbackPriority=t,e.callbackNode=a,t}return i!==null&&i!==null&&bd(i),e.callbackPriority=2,e.callbackNode=null,2}function t1(e,t){if(Bt!==0&&Bt!==5)return e.callbackNode=null,e.callbackPriority=0,null;var a=e.callbackNode;if(Es()&&e.callbackNode!==a)return null;var i=Ae;return i=us(e,e===Fe?i:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),i===0?null:(jx(e,i,t),e1(e,Ma()),e.callbackNode!=null&&e.callbackNode===a?t1.bind(null,e):null)}function lb(e,t){if(Es())return null;jx(e,t,!0)}function x6(){M6(function(){(je&6)!==0?Gp(jb,v6):Fx()})}function Rf(){if(vn===0){var e=eo;e===0&&(e=il,il<<=1,(il&261888)===0&&(il=256)),vn=e}return vn}function sb(e){return e==null||typeof e=="symbol"||typeof e=="boolean"?null:typeof e=="function"?e:yl(""+e)}function ub(e,t){var a=t.ownerDocument.createElement("input");return a.name=t.name,a.value=t.value,e.id&&a.setAttribute("form",e.id),t.parentNode.insertBefore(a,t),e=new FormData(e),a.parentNode.removeChild(a),e}function _6(e,t,a,i,n){if(t==="submit"&&a&&a.stateNode===n){var r=sb((n[wa]||null).action),o=i.submitter;o&&(t=(t=o[wa]||null)?sb(t.formAction):o.getAttribute("formAction"),t!==null&&(r=t,o=null));var c=new ds("action","action",null,i,n);e.push({event:c,listeners:[{instance:null,listener:function(){if(i.defaultPrevented){if(vn!==0){var l=o?ub(n,o):new FormData(n);yp(a,{pending:!0,data:l,method:n.method,action:r},null,l)}}else typeof r=="function"&&(c.preventDefault(),l=o?ub(n,o):new FormData(n),yp(a,{pending:!0,data:l,method:n.method,action:r},r,l))},currentTarget:n}]})}}for(gl=0;gl<sp.length;gl++)hl=sp[gl],db=hl.toLowerCase(),pb=hl[0].toUpperCase()+hl.slice(1),di(db,"on"+pb);var hl,db,pb,gl;di(fv,"onAnimationEnd");di(mv,"onAnimationIteration");di(gv,"onAnimationStart");di("dblclick","onDoubleClick");di("focusin","onFocus");di("focusout","onBlur");di(Uk,"onTransitionRun");di(qk,"onTransitionStart");di(jk,"onTransitionCancel");di(hv,"onTransitionEnd");Jr("onMouseEnter",["mouseout","mouseover"]);Jr("onMouseLeave",["mouseout","mouseover"]);Jr("onPointerEnter",["pointerout","pointerover"]);Jr("onPointerLeave",["pointerout","pointerover"]);nr("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));nr("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));nr("onBeforeInput",["compositionend","keypress","textInput","paste"]);nr("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));nr("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));nr("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var dc="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),y6=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(dc));function a1(e,t){t=(t&4)!==0;for(var a=0;a<e.length;a++){var i=e[a],n=i.event;i=i.listeners;e:{var r=void 0;if(t)for(var o=i.length-1;0<=o;o--){var c=i[o],l=c.instance,u=c.currentTarget;if(c=c.listener,l!==r&&n.isPropagationStopped())break e;r=c,n.currentTarget=u;try{r(n)}catch(d){jl(d)}n.currentTarget=null,r=l}else for(o=0;o<i.length;o++){if(c=i[o],l=c.instance,u=c.currentTarget,c=c.listener,l!==r&&n.isPropagationStopped())break e;r=c,n.currentTarget=u;try{r(n)}catch(d){jl(d)}n.currentTarget=null,r=l}}}}function Me(e,t){var a=t[tp];a===void 0&&(a=t[tp]=new Set);var i=e+"__bubble";a.has(i)||(i1(t,e,2,!1),a.add(i))}function Vd(e,t,a){var i=0;t&&(i|=4),i1(a,e,i,t)}var bl="_reactListening"+Math.random().toString(36).slice(2);function Af(e){if(!e[bl]){e[bl]=!0,Pb.forEach(function(a){a!=="selectionchange"&&(y6.has(a)||Vd(a,!1,e),Vd(a,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[bl]||(t[bl]=!0,Vd("selectionchange",!1,t))}}function i1(e,t,a,i){switch(h1(t)){case 2:var n=Q6;break;case 8:n=I6;break;default:n=Of}a=n.bind(null,t,a,e),n=void 0,!op||t!=="touchstart"&&t!=="touchmove"&&t!=="wheel"||(n=!0),i?n!==void 0?e.addEventListener(t,a,{capture:!0,passive:n}):e.addEventListener(t,a,!0):n!==void 0?e.addEventListener(t,a,{passive:n}):e.addEventListener(t,a,!1)}function Gd(e,t,a,i,n){var r=i;if((t&1)===0&&(t&2)===0&&i!==null)e:for(;;){if(i===null)return;var o=i.tag;if(o===3||o===4){var c=i.stateNode.containerInfo;if(c===n)break;if(o===4)for(o=i.return;o!==null;){var l=o.tag;if((l===3||l===4)&&o.stateNode.containerInfo===n)return;o=o.return}for(;c!==null;){if(o=Lr(c),o===null)return;if(l=o.tag,l===5||l===6||l===26||l===27){i=r=o;continue e}c=c.parentNode}}i=i.return}av(function(){var u=r,d=Qp(a),g=[];e:{var s=bv.get(e);if(s!==void 0){var p=ds,_=e;switch(e){case"keypress":if(kl(a)===0)break e;case"keydown":case"keyup":p=hk;break;case"focusin":_="focus",p=wd;break;case"focusout":_="blur",p=wd;break;case"beforeblur":case"afterblur":p=wd;break;case"click":if(a.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":p=xh;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":p=nk;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":p=xk;break;case fv:case mv:case gv:p=ck;break;case hv:p=yk;break;case"scroll":case"scrollend":p=ak;break;case"wheel":p=kk;break;case"copy":case"cut":case"paste":p=sk;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":p=yh;break;case"toggle":case"beforetoggle":p=Sk}var x=(t&4)!==0,E=!x&&(e==="scroll"||e==="scrollend"),f=x?s!==null?s+"Capture":null:s;x=[];for(var m=u,h;m!==null;){var v=m;if(h=v.stateNode,v=v.tag,v!==5&&v!==26&&v!==27||h===null||f===null||(v=ic(m,f),v!=null&&x.push(pc(m,v,h))),E)break;m=m.return}0<x.length&&(s=new p(s,_,null,a,d),g.push({event:s,listeners:x}))}}if((t&7)===0){e:{if(s=e==="mouseover"||e==="pointerover",p=e==="mouseout"||e==="pointerout",s&&a!==rp&&(_=a.relatedTarget||a.fromElement)&&(Lr(_)||_[lo]))break e;if((p||s)&&(s=d.window===d?d:(s=d.ownerDocument)?s.defaultView||s.parentWindow:window,p?(_=a.relatedTarget||a.toElement,p=u,_=_?Lr(_):null,_!==null&&(E=hc(_),x=_.tag,_!==E||x!==5&&x!==27&&x!==6)&&(_=null)):(p=null,_=u),p!==_)){if(x=xh,v="onMouseLeave",f="onMouseEnter",m="mouse",(e==="pointerout"||e==="pointerover")&&(x=yh,v="onPointerLeave",f="onPointerEnter",m="pointer"),E=p==null?s:jo(p),h=_==null?s:jo(_),s=new x(v,m+"leave",p,a,d),s.target=E,s.relatedTarget=h,v=null,Lr(d)===u&&(x=new x(f,m+"enter",_,a,d),x.target=h,x.relatedTarget=E,v=x),E=v,p&&_)t:{for(x=w6,f=p,m=_,h=0,v=f;v;v=x(v))h++;v=0;for(var S=m;S;S=x(S))v++;for(;0<h-v;)f=x(f),h--;for(;0<v-h;)m=x(m),v--;for(;h--;){if(f===m||m!==null&&f===m.alternate){x=f;break t}f=x(f),m=x(m)}x=null}else x=null;p!==null&&fb(g,s,p,x,!1),_!==null&&E!==null&&fb(g,E,_,x,!0)}}e:{if(s=u?jo(u):window,p=s.nodeName&&s.nodeName.toLowerCase(),p==="select"||p==="input"&&s.type==="file")var R=Sh;else if(Eh(s))if(lv)R=Hk;else{R=Dk;var b=Ak}else p=s.nodeName,!p||p.toLowerCase()!=="input"||s.type!=="checkbox"&&s.type!=="radio"?u&&Pp(u.elementType)&&(R=Sh):R=Lk;if(R&&(R=R(e,u))){cv(g,R,a,d);break e}b&&b(e,s,u),e==="focusout"&&u&&s.type==="number"&&u.memoizedProps.value!=null&&np(s,"number",s.value)}switch(b=u?jo(u):window,e){case"focusin":(Eh(b)||b.contentEditable==="true")&&(Br=b,cp=u,Xo=null);break;case"focusout":Xo=cp=Br=null;break;case"mousedown":lp=!0;break;case"contextmenu":case"mouseup":case"dragend":lp=!1,Mh(g,a,d);break;case"selectionchange":if(Bk)break;case"keydown":case"keyup":Mh(g,a,d)}var M;if(Jp)e:{switch(e){case"compositionstart":var w="onCompositionStart";break e;case"compositionend":w="onCompositionEnd";break e;case"compositionupdate":w="onCompositionUpdate";break e}w=void 0}else Or?rv(e,a)&&(w="onCompositionEnd"):e==="keydown"&&a.keyCode===229&&(w="onCompositionStart");w&&(nv&&a.locale!=="ko"&&(Or||w!=="onCompositionStart"?w==="onCompositionEnd"&&Or&&(M=iv()):(gn=d,Ip="value"in gn?gn.value:gn.textContent,Or=!0)),b=is(u,w),0<b.length&&(w=new _h(w,e,null,a,d),g.push({event:w,listeners:b}),M?w.data=M:(M=ov(a),M!==null&&(w.data=M)))),(M=Nk?zk(e,a):Mk(e,a))&&(w=is(u,"onBeforeInput"),0<w.length&&(b=new _h("onBeforeInput","beforeinput",null,a,d),g.push({event:b,listeners:w}),b.data=M)),_6(g,e,u,a,d)}a1(g,t)})}function pc(e,t,a){return{instance:e,listener:t,currentTarget:a}}function is(e,t){for(var a=t+"Capture",i=[];e!==null;){var n=e,r=n.stateNode;if(n=n.tag,n!==5&&n!==26&&n!==27||r===null||(n=ic(e,a),n!=null&&i.unshift(pc(e,n,r)),n=ic(e,t),n!=null&&i.push(pc(e,n,r))),e.tag===3)return i;e=e.return}return[]}function w6(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function fb(e,t,a,i,n){for(var r=t._reactName,o=[];a!==null&&a!==i;){var c=a,l=c.alternate,u=c.stateNode;if(c=c.tag,l!==null&&l===i)break;c!==5&&c!==26&&c!==27||u===null||(l=u,n?(u=ic(a,r),u!=null&&o.unshift(pc(a,u,l))):n||(u=ic(a,r),u!=null&&o.push(pc(a,u,l)))),a=a.return}o.length!==0&&e.push({event:t,listeners:o})}var k6=/\r\n?/g,E6=/\u0000|\uFFFD/g;function mb(e){return(typeof e=="string"?e:""+e).replace(k6,`
`).replace(E6,"")}function n1(e,t){return t=mb(t),mb(e)===t}function Qe(e,t,a,i,n,r){switch(a){case"children":typeof i=="string"?t==="body"||t==="textarea"&&i===""||Fr(e,i):(typeof i=="number"||typeof i=="bigint")&&t!=="body"&&Fr(e,""+i);break;case"className":ol(e,"class",i);break;case"tabIndex":ol(e,"tabindex",i);break;case"dir":case"role":case"viewBox":case"width":case"height":ol(e,a,i);break;case"style":tv(e,i,r);break;case"data":if(t!=="object"){ol(e,"data",i);break}case"src":case"href":if(i===""&&(t!=="a"||a!=="href")){e.removeAttribute(a);break}if(i==null||typeof i=="function"||typeof i=="symbol"||typeof i=="boolean"){e.removeAttribute(a);break}i=yl(""+i),e.setAttribute(a,i);break;case"action":case"formAction":if(typeof i=="function"){e.setAttribute(a,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof r=="function"&&(a==="formAction"?(t!=="input"&&Qe(e,t,"name",n.name,n,null),Qe(e,t,"formEncType",n.formEncType,n,null),Qe(e,t,"formMethod",n.formMethod,n,null),Qe(e,t,"formTarget",n.formTarget,n,null)):(Qe(e,t,"encType",n.encType,n,null),Qe(e,t,"method",n.method,n,null),Qe(e,t,"target",n.target,n,null)));if(i==null||typeof i=="symbol"||typeof i=="boolean"){e.removeAttribute(a);break}i=yl(""+i),e.setAttribute(a,i);break;case"onClick":i!=null&&(e.onclick=qi);break;case"onScroll":i!=null&&Me("scroll",e);break;case"onScrollEnd":i!=null&&Me("scrollend",e);break;case"dangerouslySetInnerHTML":if(i!=null){if(typeof i!="object"||!("__html"in i))throw Error(Q(61));if(a=i.__html,a!=null){if(n.children!=null)throw Error(Q(60));e.innerHTML=a}}break;case"multiple":e.multiple=i&&typeof i!="function"&&typeof i!="symbol";break;case"muted":e.muted=i&&typeof i!="function"&&typeof i!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(i==null||typeof i=="function"||typeof i=="boolean"||typeof i=="symbol"){e.removeAttribute("xlink:href");break}a=yl(""+i),e.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",a);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":i!=null&&typeof i!="function"&&typeof i!="symbol"?e.setAttribute(a,""+i):e.removeAttribute(a);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":i&&typeof i!="function"&&typeof i!="symbol"?e.setAttribute(a,""):e.removeAttribute(a);break;case"capture":case"download":i===!0?e.setAttribute(a,""):i!==!1&&i!=null&&typeof i!="function"&&typeof i!="symbol"?e.setAttribute(a,i):e.removeAttribute(a);break;case"cols":case"rows":case"size":case"span":i!=null&&typeof i!="function"&&typeof i!="symbol"&&!isNaN(i)&&1<=i?e.setAttribute(a,i):e.removeAttribute(a);break;case"rowSpan":case"start":i==null||typeof i=="function"||typeof i=="symbol"||isNaN(i)?e.removeAttribute(a):e.setAttribute(a,i);break;case"popover":Me("beforetoggle",e),Me("toggle",e),_l(e,"popover",i);break;case"xlinkActuate":Ri(e,"http://www.w3.org/1999/xlink","xlink:actuate",i);break;case"xlinkArcrole":Ri(e,"http://www.w3.org/1999/xlink","xlink:arcrole",i);break;case"xlinkRole":Ri(e,"http://www.w3.org/1999/xlink","xlink:role",i);break;case"xlinkShow":Ri(e,"http://www.w3.org/1999/xlink","xlink:show",i);break;case"xlinkTitle":Ri(e,"http://www.w3.org/1999/xlink","xlink:title",i);break;case"xlinkType":Ri(e,"http://www.w3.org/1999/xlink","xlink:type",i);break;case"xmlBase":Ri(e,"http://www.w3.org/XML/1998/namespace","xml:base",i);break;case"xmlLang":Ri(e,"http://www.w3.org/XML/1998/namespace","xml:lang",i);break;case"xmlSpace":Ri(e,"http://www.w3.org/XML/1998/namespace","xml:space",i);break;case"is":_l(e,"is",i);break;case"innerText":case"textContent":break;default:(!(2<a.length)||a[0]!=="o"&&a[0]!=="O"||a[1]!=="n"&&a[1]!=="N")&&(a=ek.get(a)||a,_l(e,a,i))}}function Ap(e,t,a,i,n,r){switch(a){case"style":tv(e,i,r);break;case"dangerouslySetInnerHTML":if(i!=null){if(typeof i!="object"||!("__html"in i))throw Error(Q(61));if(a=i.__html,a!=null){if(n.children!=null)throw Error(Q(60));e.innerHTML=a}}break;case"children":typeof i=="string"?Fr(e,i):(typeof i=="number"||typeof i=="bigint")&&Fr(e,""+i);break;case"onScroll":i!=null&&Me("scroll",e);break;case"onScrollEnd":i!=null&&Me("scrollend",e);break;case"onClick":i!=null&&(e.onclick=qi);break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":break;case"innerText":case"textContent":break;default:if(!Qb.hasOwnProperty(a))e:{if(a[0]==="o"&&a[1]==="n"&&(n=a.endsWith("Capture"),t=a.slice(2,n?a.length-7:void 0),r=e[wa]||null,r=r!=null?r[a]:null,typeof r=="function"&&e.removeEventListener(t,r,n),typeof i=="function")){typeof r!="function"&&r!==null&&(a in e?e[a]=null:e.hasAttribute(a)&&e.removeAttribute(a)),e.addEventListener(t,i,n);break e}a in e?e[a]=i:i===!0?e.setAttribute(a,""):_l(e,a,i)}}}function ea(e,t,a){switch(t){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":Me("error",e),Me("load",e);var i=!1,n=!1,r;for(r in a)if(a.hasOwnProperty(r)){var o=a[r];if(o!=null)switch(r){case"src":i=!0;break;case"srcSet":n=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(Q(137,t));default:Qe(e,t,r,o,a,null)}}n&&Qe(e,t,"srcSet",a.srcSet,a,null),i&&Qe(e,t,"src",a.src,a,null);return;case"input":Me("invalid",e);var c=r=o=n=null,l=null,u=null;for(i in a)if(a.hasOwnProperty(i)){var d=a[i];if(d!=null)switch(i){case"name":n=d;break;case"type":o=d;break;case"checked":l=d;break;case"defaultChecked":u=d;break;case"value":r=d;break;case"defaultValue":c=d;break;case"children":case"dangerouslySetInnerHTML":if(d!=null)throw Error(Q(137,t));break;default:Qe(e,t,i,d,a,null)}}Jb(e,r,c,l,u,o,n,!1);return;case"select":Me("invalid",e),i=o=r=null;for(n in a)if(a.hasOwnProperty(n)&&(c=a[n],c!=null))switch(n){case"value":r=c;break;case"defaultValue":o=c;break;case"multiple":i=c;default:Qe(e,t,n,c,a,null)}t=r,a=o,e.multiple=!!i,t!=null?Xr(e,!!i,t,!1):a!=null&&Xr(e,!!i,a,!0);return;case"textarea":Me("invalid",e),r=n=i=null;for(o in a)if(a.hasOwnProperty(o)&&(c=a[o],c!=null))switch(o){case"value":i=c;break;case"defaultValue":n=c;break;case"children":r=c;break;case"dangerouslySetInnerHTML":if(c!=null)throw Error(Q(91));break;default:Qe(e,t,o,c,a,null)}ev(e,i,n,r);return;case"option":for(l in a)a.hasOwnProperty(l)&&(i=a[l],i!=null)&&(l==="selected"?e.selected=i&&typeof i!="function"&&typeof i!="symbol":Qe(e,t,l,i,a,null));return;case"dialog":Me("beforetoggle",e),Me("toggle",e),Me("cancel",e),Me("close",e);break;case"iframe":case"object":Me("load",e);break;case"video":case"audio":for(i=0;i<dc.length;i++)Me(dc[i],e);break;case"image":Me("error",e),Me("load",e);break;case"details":Me("toggle",e);break;case"embed":case"source":case"link":Me("error",e),Me("load",e);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(u in a)if(a.hasOwnProperty(u)&&(i=a[u],i!=null))switch(u){case"children":case"dangerouslySetInnerHTML":throw Error(Q(137,t));default:Qe(e,t,u,i,a,null)}return;default:if(Pp(t)){for(d in a)a.hasOwnProperty(d)&&(i=a[d],i!==void 0&&Ap(e,t,d,i,a,void 0));return}}for(c in a)a.hasOwnProperty(c)&&(i=a[c],i!=null&&Qe(e,t,c,i,a,null))}function S6(e,t,a,i){switch(t){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var n=null,r=null,o=null,c=null,l=null,u=null,d=null;for(p in a){var g=a[p];if(a.hasOwnProperty(p)&&g!=null)switch(p){case"checked":break;case"value":break;case"defaultValue":l=g;default:i.hasOwnProperty(p)||Qe(e,t,p,null,i,g)}}for(var s in i){var p=i[s];if(g=a[s],i.hasOwnProperty(s)&&(p!=null||g!=null))switch(s){case"type":r=p;break;case"name":n=p;break;case"checked":u=p;break;case"defaultChecked":d=p;break;case"value":o=p;break;case"defaultValue":c=p;break;case"children":case"dangerouslySetInnerHTML":if(p!=null)throw Error(Q(137,t));break;default:p!==g&&Qe(e,t,s,p,i,g)}}ip(e,o,c,l,u,d,r,n);return;case"select":p=o=c=s=null;for(r in a)if(l=a[r],a.hasOwnProperty(r)&&l!=null)switch(r){case"value":break;case"multiple":p=l;default:i.hasOwnProperty(r)||Qe(e,t,r,null,i,l)}for(n in i)if(r=i[n],l=a[n],i.hasOwnProperty(n)&&(r!=null||l!=null))switch(n){case"value":s=r;break;case"defaultValue":c=r;break;case"multiple":o=r;default:r!==l&&Qe(e,t,n,r,i,l)}t=c,a=o,i=p,s!=null?Xr(e,!!a,s,!1):!!i!=!!a&&(t!=null?Xr(e,!!a,t,!0):Xr(e,!!a,a?[]:"",!1));return;case"textarea":p=s=null;for(c in a)if(n=a[c],a.hasOwnProperty(c)&&n!=null&&!i.hasOwnProperty(c))switch(c){case"value":break;case"children":break;default:Qe(e,t,c,null,i,n)}for(o in i)if(n=i[o],r=a[o],i.hasOwnProperty(o)&&(n!=null||r!=null))switch(o){case"value":s=n;break;case"defaultValue":p=n;break;case"children":break;case"dangerouslySetInnerHTML":if(n!=null)throw Error(Q(91));break;default:n!==r&&Qe(e,t,o,n,i,r)}Fb(e,s,p);return;case"option":for(var _ in a)s=a[_],a.hasOwnProperty(_)&&s!=null&&!i.hasOwnProperty(_)&&(_==="selected"?e.selected=!1:Qe(e,t,_,null,i,s));for(l in i)s=i[l],p=a[l],i.hasOwnProperty(l)&&s!==p&&(s!=null||p!=null)&&(l==="selected"?e.selected=s&&typeof s!="function"&&typeof s!="symbol":Qe(e,t,l,s,i,p));return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var x in a)s=a[x],a.hasOwnProperty(x)&&s!=null&&!i.hasOwnProperty(x)&&Qe(e,t,x,null,i,s);for(u in i)if(s=i[u],p=a[u],i.hasOwnProperty(u)&&s!==p&&(s!=null||p!=null))switch(u){case"children":case"dangerouslySetInnerHTML":if(s!=null)throw Error(Q(137,t));break;default:Qe(e,t,u,s,i,p)}return;default:if(Pp(t)){for(var E in a)s=a[E],a.hasOwnProperty(E)&&s!==void 0&&!i.hasOwnProperty(E)&&Ap(e,t,E,void 0,i,s);for(d in i)s=i[d],p=a[d],!i.hasOwnProperty(d)||s===p||s===void 0&&p===void 0||Ap(e,t,d,s,i,p);return}}for(var f in a)s=a[f],a.hasOwnProperty(f)&&s!=null&&!i.hasOwnProperty(f)&&Qe(e,t,f,null,i,s);for(g in i)s=i[g],p=a[g],!i.hasOwnProperty(g)||s===p||s==null&&p==null||Qe(e,t,g,s,i,p)}function gb(e){switch(e){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function T6(){if(typeof performance.getEntriesByType=="function"){for(var e=0,t=0,a=performance.getEntriesByType("resource"),i=0;i<a.length;i++){var n=a[i],r=n.transferSize,o=n.initiatorType,c=n.duration;if(r&&c&&gb(o)){for(o=0,c=n.responseEnd,i+=1;i<a.length;i++){var l=a[i],u=l.startTime;if(u>c)break;var d=l.transferSize,g=l.initiatorType;d&&gb(g)&&(l=l.responseEnd,o+=d*(l<c?1:(c-u)/(l-u)))}if(--i,t+=8*(r+o)/(n.duration/1e3),e++,10<e)break}}if(0<e)return t/e/1e6}return navigator.connection&&(e=navigator.connection.downlink,typeof e=="number")?e:5}var Dp=null,Lp=null;function ns(e){return e.nodeType===9?e:e.ownerDocument}function hb(e){switch(e){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function r1(e,t){if(e===0)switch(t){case"svg":return 1;case"math":return 2;default:return 0}return e===1&&t==="foreignObject"?0:e}function Hp(e,t){return e==="textarea"||e==="noscript"||typeof t.children=="string"||typeof t.children=="number"||typeof t.children=="bigint"||typeof t.dangerouslySetInnerHTML=="object"&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var Xd=null;function N6(){var e=window.event;return e&&e.type==="popstate"?e===Xd?!1:(Xd=e,!0):(Xd=null,!1)}var o1=typeof setTimeout=="function"?setTimeout:void 0,z6=typeof clearTimeout=="function"?clearTimeout:void 0,bb=typeof Promise=="function"?Promise:void 0,M6=typeof queueMicrotask=="function"?queueMicrotask:typeof bb<"u"?function(e){return bb.resolve(null).then(e).catch(C6)}:o1;function C6(e){setTimeout(function(){throw e})}function Dn(e){return e==="head"}function vb(e,t){var a=t,i=0;do{var n=a.nextSibling;if(e.removeChild(a),n&&n.nodeType===8)if(a=n.data,a==="/$"||a==="/&"){if(i===0){e.removeChild(n),co(t);return}i--}else if(a==="$"||a==="$?"||a==="$~"||a==="$!"||a==="&")i++;else if(a==="html")tc(e.ownerDocument.documentElement);else if(a==="head"){a=e.ownerDocument.head,tc(a);for(var r=a.firstChild;r;){var o=r.nextSibling,c=r.nodeName;r[_c]||c==="SCRIPT"||c==="STYLE"||c==="LINK"&&r.rel.toLowerCase()==="stylesheet"||a.removeChild(r),r=o}}else a==="body"&&tc(e.ownerDocument.body);a=n}while(a);co(t)}function xb(e,t){var a=e;e=0;do{var i=a.nextSibling;if(a.nodeType===1?t?(a._stashedDisplay=a.style.display,a.style.display="none"):(a.style.display=a._stashedDisplay||"",a.getAttribute("style")===""&&a.removeAttribute("style")):a.nodeType===3&&(t?(a._stashedText=a.nodeValue,a.nodeValue=""):a.nodeValue=a._stashedText||""),i&&i.nodeType===8)if(a=i.data,a==="/$"){if(e===0)break;e--}else a!=="$"&&a!=="$?"&&a!=="$~"&&a!=="$!"||e++;a=i}while(a)}function Op(e){var t=e.firstChild;for(t&&t.nodeType===10&&(t=t.nextSibling);t;){var a=t;switch(t=t.nextSibling,a.nodeName){case"HTML":case"HEAD":case"BODY":Op(a),Zp(a);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(a.rel.toLowerCase()==="stylesheet")continue}e.removeChild(a)}}function R6(e,t,a,i){for(;e.nodeType===1;){var n=a;if(e.nodeName.toLowerCase()!==t.toLowerCase()){if(!i&&(e.nodeName!=="INPUT"||e.type!=="hidden"))break}else if(i){if(!e[_c])switch(t){case"meta":if(!e.hasAttribute("itemprop"))break;return e;case"link":if(r=e.getAttribute("rel"),r==="stylesheet"&&e.hasAttribute("data-precedence"))break;if(r!==n.rel||e.getAttribute("href")!==(n.href==null||n.href===""?null:n.href)||e.getAttribute("crossorigin")!==(n.crossOrigin==null?null:n.crossOrigin)||e.getAttribute("title")!==(n.title==null?null:n.title))break;return e;case"style":if(e.hasAttribute("data-precedence"))break;return e;case"script":if(r=e.getAttribute("src"),(r!==(n.src==null?null:n.src)||e.getAttribute("type")!==(n.type==null?null:n.type)||e.getAttribute("crossorigin")!==(n.crossOrigin==null?null:n.crossOrigin))&&r&&e.hasAttribute("async")&&!e.hasAttribute("itemprop"))break;return e;default:return e}}else if(t==="input"&&e.type==="hidden"){var r=n.name==null?null:""+n.name;if(n.type==="hidden"&&e.getAttribute("name")===r)return e}else return e;if(e=ni(e.nextSibling),e===null)break}return null}function A6(e,t,a){if(t==="")return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!a||(e=ni(e.nextSibling),e===null))return null;return e}function c1(e,t){for(;e.nodeType!==8;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!t||(e=ni(e.nextSibling),e===null))return null;return e}function Bp(e){return e.data==="$?"||e.data==="$~"}function Up(e){return e.data==="$!"||e.data==="$?"&&e.ownerDocument.readyState!=="loading"}function D6(e,t){var a=e.ownerDocument;if(e.data==="$~")e._reactRetry=t;else if(e.data!=="$?"||a.readyState!=="loading")t();else{var i=function(){t(),a.removeEventListener("DOMContentLoaded",i)};a.addEventListener("DOMContentLoaded",i),e._reactRetry=i}}function ni(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if(t=e.data,t==="$"||t==="$!"||t==="$?"||t==="$~"||t==="&"||t==="F!"||t==="F")break;if(t==="/$"||t==="/&")return null}}return e}var qp=null;function _b(e){e=e.nextSibling;for(var t=0;e;){if(e.nodeType===8){var a=e.data;if(a==="/$"||a==="/&"){if(t===0)return ni(e.nextSibling);t--}else a!=="$"&&a!=="$!"&&a!=="$?"&&a!=="$~"&&a!=="&"||t++}e=e.nextSibling}return null}function yb(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var a=e.data;if(a==="$"||a==="$!"||a==="$?"||a==="$~"||a==="&"){if(t===0)return e;t--}else a!=="/$"&&a!=="/&"||t++}e=e.previousSibling}return null}function l1(e,t,a){switch(t=ns(a),e){case"html":if(e=t.documentElement,!e)throw Error(Q(452));return e;case"head":if(e=t.head,!e)throw Error(Q(453));return e;case"body":if(e=t.body,!e)throw Error(Q(454));return e;default:throw Error(Q(451))}}function tc(e){for(var t=e.attributes;t.length;)e.removeAttributeNode(t[0]);Zp(e)}var ri=new Map,wb=new Set;function rs(e){return typeof e.getRootNode=="function"?e.getRootNode():e.nodeType===9?e:e.ownerDocument}var Qi=Ye.d;Ye.d={f:L6,r:H6,D:O6,C:B6,L:U6,m:q6,X:Y6,S:j6,M:K6};function L6(){var e=Qi.f(),t=ws();return e||t}function H6(e){var t=so(e);t!==null&&t.tag===5&&t.type==="form"?tx(t):Qi.r(e)}var mo=typeof document>"u"?null:document;function s1(e,t,a){var i=mo;if(i&&typeof t=="string"&&t){var n=ei(t);n='link[rel="'+e+'"][href="'+n+'"]',typeof a=="string"&&(n+='[crossorigin="'+a+'"]'),wb.has(n)||(wb.add(n),e={rel:e,crossOrigin:a,href:t},i.querySelector(n)===null&&(t=i.createElement("link"),ea(t,"link",e),Vt(t),i.head.appendChild(t)))}}function O6(e){Qi.D(e),s1("dns-prefetch",e,null)}function B6(e,t){Qi.C(e,t),s1("preconnect",e,t)}function U6(e,t,a){Qi.L(e,t,a);var i=mo;if(i&&e&&t){var n='link[rel="preload"][as="'+ei(t)+'"]';t==="image"&&a&&a.imageSrcSet?(n+='[imagesrcset="'+ei(a.imageSrcSet)+'"]',typeof a.imageSizes=="string"&&(n+='[imagesizes="'+ei(a.imageSizes)+'"]')):n+='[href="'+ei(e)+'"]';var r=n;switch(t){case"style":r=oo(e);break;case"script":r=go(e)}ri.has(r)||(e=ct({rel:"preload",href:t==="image"&&a&&a.imageSrcSet?void 0:e,as:t},a),ri.set(r,e),i.querySelector(n)!==null||t==="style"&&i.querySelector(Tc(r))||t==="script"&&i.querySelector(Nc(r))||(t=i.createElement("link"),ea(t,"link",e),Vt(t),i.head.appendChild(t)))}}function q6(e,t){Qi.m(e,t);var a=mo;if(a&&e){var i=t&&typeof t.as=="string"?t.as:"script",n='link[rel="modulepreload"][as="'+ei(i)+'"][href="'+ei(e)+'"]',r=n;switch(i){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":r=go(e)}if(!ri.has(r)&&(e=ct({rel:"modulepreload",href:e},t),ri.set(r,e),a.querySelector(n)===null)){switch(i){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(a.querySelector(Nc(r)))return}i=a.createElement("link"),ea(i,"link",e),Vt(i),a.head.appendChild(i)}}}function j6(e,t,a){Qi.S(e,t,a);var i=mo;if(i&&e){var n=Gr(i).hoistableStyles,r=oo(e);t=t||"default";var o=n.get(r);if(!o){var c={loading:0,preload:null};if(o=i.querySelector(Tc(r)))c.loading=5;else{e=ct({rel:"stylesheet",href:e,"data-precedence":t},a),(a=ri.get(r))&&Df(e,a);var l=o=i.createElement("link");Vt(l),ea(l,"link",e),l._p=new Promise(function(u,d){l.onload=u,l.onerror=d}),l.addEventListener("load",function(){c.loading|=1}),l.addEventListener("error",function(){c.loading|=2}),c.loading|=4,Rl(o,t,i)}o={type:"stylesheet",instance:o,count:1,state:c},n.set(r,o)}}}function Y6(e,t){Qi.X(e,t);var a=mo;if(a&&e){var i=Gr(a).hoistableScripts,n=go(e),r=i.get(n);r||(r=a.querySelector(Nc(n)),r||(e=ct({src:e,async:!0},t),(t=ri.get(n))&&Lf(e,t),r=a.createElement("script"),Vt(r),ea(r,"link",e),a.head.appendChild(r)),r={type:"script",instance:r,count:1,state:null},i.set(n,r))}}function K6(e,t){Qi.M(e,t);var a=mo;if(a&&e){var i=Gr(a).hoistableScripts,n=go(e),r=i.get(n);r||(r=a.querySelector(Nc(n)),r||(e=ct({src:e,async:!0,type:"module"},t),(t=ri.get(n))&&Lf(e,t),r=a.createElement("script"),Vt(r),ea(r,"link",e),a.head.appendChild(r)),r={type:"script",instance:r,count:1,state:null},i.set(n,r))}}function kb(e,t,a,i){var n=(n=xn.current)?rs(n):null;if(!n)throw Error(Q(446));switch(e){case"meta":case"title":return null;case"style":return typeof a.precedence=="string"&&typeof a.href=="string"?(t=oo(a.href),a=Gr(n).hoistableStyles,i=a.get(t),i||(i={type:"style",instance:null,count:0,state:null},a.set(t,i)),i):{type:"void",instance:null,count:0,state:null};case"link":if(a.rel==="stylesheet"&&typeof a.href=="string"&&typeof a.precedence=="string"){e=oo(a.href);var r=Gr(n).hoistableStyles,o=r.get(e);if(o||(n=n.ownerDocument||n,o={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},r.set(e,o),(r=n.querySelector(Tc(e)))&&!r._p&&(o.instance=r,o.state.loading=5),ri.has(e)||(a={rel:"preload",as:"style",href:a.href,crossOrigin:a.crossOrigin,integrity:a.integrity,media:a.media,hrefLang:a.hrefLang,referrerPolicy:a.referrerPolicy},ri.set(e,a),r||V6(n,e,a,o.state))),t&&i===null)throw Error(Q(528,""));return o}if(t&&i!==null)throw Error(Q(529,""));return null;case"script":return t=a.async,a=a.src,typeof a=="string"&&t&&typeof t!="function"&&typeof t!="symbol"?(t=go(a),a=Gr(n).hoistableScripts,i=a.get(t),i||(i={type:"script",instance:null,count:0,state:null},a.set(t,i)),i):{type:"void",instance:null,count:0,state:null};default:throw Error(Q(444,e))}}function oo(e){return'href="'+ei(e)+'"'}function Tc(e){return'link[rel="stylesheet"]['+e+"]"}function u1(e){return ct({},e,{"data-precedence":e.precedence,precedence:null})}function V6(e,t,a,i){e.querySelector('link[rel="preload"][as="style"]['+t+"]")?i.loading=1:(t=e.createElement("link"),i.preload=t,t.addEventListener("load",function(){return i.loading|=1}),t.addEventListener("error",function(){return i.loading|=2}),ea(t,"link",a),Vt(t),e.head.appendChild(t))}function go(e){return'[src="'+ei(e)+'"]'}function Nc(e){return"script[async]"+e}function Eb(e,t,a){if(t.count++,t.instance===null)switch(t.type){case"style":var i=e.querySelector('style[data-href~="'+ei(a.href)+'"]');if(i)return t.instance=i,Vt(i),i;var n=ct({},a,{"data-href":a.href,"data-precedence":a.precedence,href:null,precedence:null});return i=(e.ownerDocument||e).createElement("style"),Vt(i),ea(i,"style",n),Rl(i,a.precedence,e),t.instance=i;case"stylesheet":n=oo(a.href);var r=e.querySelector(Tc(n));if(r)return t.state.loading|=4,t.instance=r,Vt(r),r;i=u1(a),(n=ri.get(n))&&Df(i,n),r=(e.ownerDocument||e).createElement("link"),Vt(r);var o=r;return o._p=new Promise(function(c,l){o.onload=c,o.onerror=l}),ea(r,"link",i),t.state.loading|=4,Rl(r,a.precedence,e),t.instance=r;case"script":return r=go(a.src),(n=e.querySelector(Nc(r)))?(t.instance=n,Vt(n),n):(i=a,(n=ri.get(r))&&(i=ct({},a),Lf(i,n)),e=e.ownerDocument||e,n=e.createElement("script"),Vt(n),ea(n,"link",i),e.head.appendChild(n),t.instance=n);case"void":return null;default:throw Error(Q(443,t.type))}else t.type==="stylesheet"&&(t.state.loading&4)===0&&(i=t.instance,t.state.loading|=4,Rl(i,a.precedence,e));return t.instance}function Rl(e,t,a){for(var i=a.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),n=i.length?i[i.length-1]:null,r=n,o=0;o<i.length;o++){var c=i[o];if(c.dataset.precedence===t)r=c;else if(r!==n)break}r?r.parentNode.insertBefore(e,r.nextSibling):(t=a.nodeType===9?a.head:a,t.insertBefore(e,t.firstChild))}function Df(e,t){e.crossOrigin==null&&(e.crossOrigin=t.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=t.referrerPolicy),e.title==null&&(e.title=t.title)}function Lf(e,t){e.crossOrigin==null&&(e.crossOrigin=t.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=t.referrerPolicy),e.integrity==null&&(e.integrity=t.integrity)}var Al=null;function Sb(e,t,a){if(Al===null){var i=new Map,n=Al=new Map;n.set(a,i)}else n=Al,i=n.get(a),i||(i=new Map,n.set(a,i));if(i.has(e))return i;for(i.set(e,null),a=a.getElementsByTagName(e),n=0;n<a.length;n++){var r=a[n];if(!(r[_c]||r[Wt]||e==="link"&&r.getAttribute("rel")==="stylesheet")&&r.namespaceURI!=="http://www.w3.org/2000/svg"){var o=r.getAttribute(t)||"";o=e+o;var c=i.get(o);c?c.push(r):i.set(o,[r])}}return i}function Tb(e,t,a){e=e.ownerDocument||e,e.head.insertBefore(a,t==="title"?e.querySelector("head > title"):null)}function G6(e,t,a){if(a===1||t.itemProp!=null)return!1;switch(e){case"meta":case"title":return!0;case"style":if(typeof t.precedence!="string"||typeof t.href!="string"||t.href==="")break;return!0;case"link":if(typeof t.rel!="string"||typeof t.href!="string"||t.href===""||t.onLoad||t.onError)break;return t.rel==="stylesheet"?(e=t.disabled,typeof t.precedence=="string"&&e==null):!0;case"script":if(t.async&&typeof t.async!="function"&&typeof t.async!="symbol"&&!t.onLoad&&!t.onError&&t.src&&typeof t.src=="string")return!0}return!1}function d1(e){return!(e.type==="stylesheet"&&(e.state.loading&3)===0)}function X6(e,t,a,i){if(a.type==="stylesheet"&&(typeof i.media!="string"||matchMedia(i.media).matches!==!1)&&(a.state.loading&4)===0){if(a.instance===null){var n=oo(i.href),r=t.querySelector(Tc(n));if(r){t=r._p,t!==null&&typeof t=="object"&&typeof t.then=="function"&&(e.count++,e=os.bind(e),t.then(e,e)),a.state.loading|=4,a.instance=r,Vt(r);return}r=t.ownerDocument||t,i=u1(i),(n=ri.get(n))&&Df(i,n),r=r.createElement("link"),Vt(r);var o=r;o._p=new Promise(function(c,l){o.onload=c,o.onerror=l}),ea(r,"link",i),a.instance=r}e.stylesheets===null&&(e.stylesheets=new Map),e.stylesheets.set(a,t),(t=a.state.preload)&&(a.state.loading&3)===0&&(e.count++,a=os.bind(e),t.addEventListener("load",a),t.addEventListener("error",a))}}var $d=0;function $6(e,t){return e.stylesheets&&e.count===0&&Dl(e,e.stylesheets),0<e.count||0<e.imgCount?function(a){var i=setTimeout(function(){if(e.stylesheets&&Dl(e,e.stylesheets),e.unsuspend){var r=e.unsuspend;e.unsuspend=null,r()}},6e4+t);0<e.imgBytes&&$d===0&&($d=62500*T6());var n=setTimeout(function(){if(e.waitingForImages=!1,e.count===0&&(e.stylesheets&&Dl(e,e.stylesheets),e.unsuspend)){var r=e.unsuspend;e.unsuspend=null,r()}},(e.imgBytes>$d?50:800)+t);return e.unsuspend=a,function(){e.unsuspend=null,clearTimeout(i),clearTimeout(n)}}:null}function os(){if(this.count--,this.count===0&&(this.imgCount===0||!this.waitingForImages)){if(this.stylesheets)Dl(this,this.stylesheets);else if(this.unsuspend){var e=this.unsuspend;this.unsuspend=null,e()}}}var cs=null;function Dl(e,t){e.stylesheets=null,e.unsuspend!==null&&(e.count++,cs=new Map,t.forEach(Z6,e),cs=null,os.call(e))}function Z6(e,t){if(!(t.state.loading&4)){var a=cs.get(e);if(a)var i=a.get(null);else{a=new Map,cs.set(e,a);for(var n=e.querySelectorAll("link[data-precedence],style[data-precedence]"),r=0;r<n.length;r++){var o=n[r];(o.nodeName==="LINK"||o.getAttribute("media")!=="not all")&&(a.set(o.dataset.precedence,o),i=o)}i&&a.set(null,i)}n=t.instance,o=n.getAttribute("data-precedence"),r=a.get(o)||i,r===i&&a.set(null,n),a.set(o,n),this.count++,i=os.bind(this),n.addEventListener("load",i),n.addEventListener("error",i),r?r.parentNode.insertBefore(n,r.nextSibling):(e=e.nodeType===9?e.head:e,e.insertBefore(n,e.firstChild)),t.state.loading|=4}}var fc={$$typeof:Ui,Provider:null,Consumer:null,_currentValue:Pn,_currentValue2:Pn,_threadCount:0};function P6(e,t,a,i,n,r,o,c,l){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=vd(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=vd(0),this.hiddenUpdates=vd(null),this.identifierPrefix=i,this.onUncaughtError=n,this.onCaughtError=r,this.onRecoverableError=o,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=l,this.incompleteTransitions=new Map}function p1(e,t,a,i,n,r,o,c,l,u,d,g){return e=new P6(e,t,a,o,l,u,d,g,c),t=1,r===!0&&(t|=24),r=Na(3,null,null,t),e.current=r,r.stateNode=e,t=of(),t.refCount++,e.pooledCache=t,t.refCount++,r.memoizedState={element:i,isDehydrated:a,cache:t},sf(r),e}function f1(e){return e?(e=jr,e):jr}function m1(e,t,a,i,n,r){n=f1(n),i.context===null?i.context=n:i.pendingContext=n,i=yn(t),i.payload={element:a},r=r===void 0?null:r,r!==null&&(i.callback=r),a=wn(e,i,t),a!==null&&(ya(a,e,t),Zo(a,e,t))}function Nb(e,t){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var a=e.retryLane;e.retryLane=a!==0&&a<t?a:t}}function Hf(e,t){Nb(e,t),(e=e.alternate)&&Nb(e,t)}function g1(e){if(e.tag===13||e.tag===31){var t=cr(e,67108864);t!==null&&ya(t,e,67108864),Hf(e,67108864)}}function zb(e){if(e.tag===13||e.tag===31){var t=Aa();t=Xp(t);var a=cr(e,t);a!==null&&ya(a,e,t),Hf(e,t)}}var ls=!0;function Q6(e,t,a,i){var n=me.T;me.T=null;var r=Ye.p;try{Ye.p=2,Of(e,t,a,i)}finally{Ye.p=r,me.T=n}}function I6(e,t,a,i){var n=me.T;me.T=null;var r=Ye.p;try{Ye.p=8,Of(e,t,a,i)}finally{Ye.p=r,me.T=n}}function Of(e,t,a,i){if(ls){var n=jp(i);if(n===null)Gd(e,t,i,ss,a),Mb(e,i);else if(J6(n,e,t,a,i))i.stopPropagation();else if(Mb(e,i),t&4&&-1<W6.indexOf(e)){for(;n!==null;){var r=so(n);if(r!==null)switch(r.tag){case 3:if(r=r.stateNode,r.current.memoizedState.isDehydrated){var o=Xn(r.pendingLanes);if(o!==0){var c=r;for(c.pendingLanes|=2,c.entangledLanes|=2;o;){var l=1<<31-Ra(o);c.entanglements[1]|=l,o&=~l}yi(r),(je&6)===0&&(Jl=Ma()+500,Sc(0,!1))}}break;case 31:case 13:c=cr(r,2),c!==null&&ya(c,r,2),ws(),Hf(r,2)}if(r=jp(i),r===null&&Gd(e,t,i,ss,a),r===n)break;n=r}n!==null&&i.stopPropagation()}else Gd(e,t,i,null,a)}}function jp(e){return e=Qp(e),Bf(e)}var ss=null;function Bf(e){if(ss=null,e=Lr(e),e!==null){var t=hc(e);if(t===null)e=null;else{var a=t.tag;if(a===13){if(e=Hb(t),e!==null)return e;e=null}else if(a===31){if(e=Ob(t),e!==null)return e;e=null}else if(a===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null)}}return ss=e,null}function h1(e){switch(e){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(Uw()){case jb:return 2;case Yb:return 8;case Ul:case qw:return 32;case Kb:return 268435456;default:return 32}default:return 32}}var Yp=!1,Sn=null,Tn=null,Nn=null,mc=new Map,gc=new Map,fn=[],W6="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function Mb(e,t){switch(e){case"focusin":case"focusout":Sn=null;break;case"dragenter":case"dragleave":Tn=null;break;case"mouseover":case"mouseout":Nn=null;break;case"pointerover":case"pointerout":mc.delete(t.pointerId);break;case"gotpointercapture":case"lostpointercapture":gc.delete(t.pointerId)}}function Oo(e,t,a,i,n,r){return e===null||e.nativeEvent!==r?(e={blockedOn:t,domEventName:a,eventSystemFlags:i,nativeEvent:r,targetContainers:[n]},t!==null&&(t=so(t),t!==null&&g1(t)),e):(e.eventSystemFlags|=i,t=e.targetContainers,n!==null&&t.indexOf(n)===-1&&t.push(n),e)}function J6(e,t,a,i,n){switch(t){case"focusin":return Sn=Oo(Sn,e,t,a,i,n),!0;case"dragenter":return Tn=Oo(Tn,e,t,a,i,n),!0;case"mouseover":return Nn=Oo(Nn,e,t,a,i,n),!0;case"pointerover":var r=n.pointerId;return mc.set(r,Oo(mc.get(r)||null,e,t,a,i,n)),!0;case"gotpointercapture":return r=n.pointerId,gc.set(r,Oo(gc.get(r)||null,e,t,a,i,n)),!0}return!1}function b1(e){var t=Lr(e.target);if(t!==null){var a=hc(t);if(a!==null){if(t=a.tag,t===13){if(t=Hb(a),t!==null){e.blockedOn=t,ph(e.priority,function(){zb(a)});return}}else if(t===31){if(t=Ob(a),t!==null){e.blockedOn=t,ph(e.priority,function(){zb(a)});return}}else if(t===3&&a.stateNode.current.memoizedState.isDehydrated){e.blockedOn=a.tag===3?a.stateNode.containerInfo:null;return}}}e.blockedOn=null}function Ll(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var a=jp(e.nativeEvent);if(a===null){a=e.nativeEvent;var i=new a.constructor(a.type,a);rp=i,a.target.dispatchEvent(i),rp=null}else return t=so(a),t!==null&&g1(t),e.blockedOn=a,!1;t.shift()}return!0}function Cb(e,t,a){Ll(e)&&a.delete(t)}function F6(){Yp=!1,Sn!==null&&Ll(Sn)&&(Sn=null),Tn!==null&&Ll(Tn)&&(Tn=null),Nn!==null&&Ll(Nn)&&(Nn=null),mc.forEach(Cb),gc.forEach(Cb)}function vl(e,t){e.blockedOn===t&&(e.blockedOn=null,Yp||(Yp=!0,Ut.unstable_scheduleCallback(Ut.unstable_NormalPriority,F6)))}var xl=null;function Rb(e){xl!==e&&(xl=e,Ut.unstable_scheduleCallback(Ut.unstable_NormalPriority,function(){xl===e&&(xl=null);for(var t=0;t<e.length;t+=3){var a=e[t],i=e[t+1],n=e[t+2];if(typeof i!="function"){if(Bf(i||a)===null)continue;break}var r=so(a);r!==null&&(e.splice(t,3),t-=3,yp(r,{pending:!0,data:n,method:a.method,action:i},i,n))}}))}function co(e){function t(l){return vl(l,e)}Sn!==null&&vl(Sn,e),Tn!==null&&vl(Tn,e),Nn!==null&&vl(Nn,e),mc.forEach(t),gc.forEach(t);for(var a=0;a<fn.length;a++){var i=fn[a];i.blockedOn===e&&(i.blockedOn=null)}for(;0<fn.length&&(a=fn[0],a.blockedOn===null);)b1(a),a.blockedOn===null&&fn.shift();if(a=(e.ownerDocument||e).$$reactFormReplay,a!=null)for(i=0;i<a.length;i+=3){var n=a[i],r=a[i+1],o=n[wa]||null;if(typeof r=="function")o||Rb(a);else if(o){var c=null;if(r&&r.hasAttribute("formAction")){if(n=r,o=r[wa]||null)c=o.formAction;else if(Bf(n)!==null)continue}else c=o.action;typeof c=="function"?a[i+1]=c:(a.splice(i,3),i-=3),Rb(a)}}}function v1(){function e(r){r.canIntercept&&r.info==="react-transition"&&r.intercept({handler:function(){return new Promise(function(o){return n=o})},focusReset:"manual",scroll:"manual"})}function t(){n!==null&&(n(),n=null),i||setTimeout(a,20)}function a(){if(!i&&!navigation.transition){var r=navigation.currentEntry;r&&r.url!=null&&navigation.navigate(r.url,{state:r.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var i=!1,n=null;return navigation.addEventListener("navigate",e),navigation.addEventListener("navigatesuccess",t),navigation.addEventListener("navigateerror",t),setTimeout(a,100),function(){i=!0,navigation.removeEventListener("navigate",e),navigation.removeEventListener("navigatesuccess",t),navigation.removeEventListener("navigateerror",t),n!==null&&(n(),n=null)}}}function Uf(e){this._internalRoot=e}Ss.prototype.render=Uf.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(Q(409));var a=t.current,i=Aa();m1(a,i,e,t,null,null)};Ss.prototype.unmount=Uf.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;m1(e.current,2,null,e,null,null),ws(),t[lo]=null}};function Ss(e){this._internalRoot=e}Ss.prototype.unstable_scheduleHydration=function(e){if(e){var t=Zb();e={blockedOn:null,target:e,priority:t};for(var a=0;a<fn.length&&t!==0&&t<fn[a].priority;a++);fn.splice(a,0,e),a===0&&b1(e)}};var Ab=Db.version;if(Ab!=="19.2.7")throw Error(Q(527,Ab,"19.2.7"));Ye.findDOMNode=function(e){var t=e._reactInternals;if(t===void 0)throw typeof e.render=="function"?Error(Q(188)):(e=Object.keys(e).join(","),Error(Q(268,e)));return e=Rw(t),e=e!==null?Bb(e):null,e=e===null?null:e.stateNode,e};var e4={bundleType:0,version:"19.2.7",rendererPackageName:"react-dom",currentDispatcherRef:me,reconcilerVersion:"19.2.7"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"&&(Bo=__REACT_DEVTOOLS_GLOBAL_HOOK__,!Bo.isDisabled&&Bo.supportsFiber))try{bc=Bo.inject(e4),Ca=Bo}catch{}var Bo;Ts.createRoot=function(e,t){if(!Lb(e))throw Error(Q(299));var a=!1,i="",n=sx,r=ux,o=dx;return t!=null&&(t.unstable_strictMode===!0&&(a=!0),t.identifierPrefix!==void 0&&(i=t.identifierPrefix),t.onUncaughtError!==void 0&&(n=t.onUncaughtError),t.onCaughtError!==void 0&&(r=t.onCaughtError),t.onRecoverableError!==void 0&&(o=t.onRecoverableError)),t=p1(e,1,!1,null,null,a,i,null,n,r,o,v1),e[lo]=t.current,Af(e),new Uf(t)};Ts.hydrateRoot=function(e,t,a){if(!Lb(e))throw Error(Q(299));var i=!1,n="",r=sx,o=ux,c=dx,l=null;return a!=null&&(a.unstable_strictMode===!0&&(i=!0),a.identifierPrefix!==void 0&&(n=a.identifierPrefix),a.onUncaughtError!==void 0&&(r=a.onUncaughtError),a.onCaughtError!==void 0&&(o=a.onCaughtError),a.onRecoverableError!==void 0&&(c=a.onRecoverableError),a.formState!==void 0&&(l=a.formState)),t=p1(e,1,!0,t,a??null,i,n,l,r,o,c,v1),t.context=f1(null),a=t.current,i=Aa(),i=Xp(i),n=yn(i),n.callback=null,wn(a,n,i),a=i,t.current.lanes=a,xc(t,a),yi(t),e[lo]=t.current,Af(e),new Ss(t)};Ts.version="19.2.7"});var w1=pi((dE,y1)=>{"use strict";function _1(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(_1)}catch(e){console.error(e)}}_1(),y1.exports=x1()});var dr=N(de(),1),jt=N(D(),1);function n0({name:e,src:t,size:a=32,shape:i,status:n,kind:r="person",seed:o,color:c,working:l,className:u,style:d,...g}){let[s,p]=(0,dr.useState)(null),[_,x]=(0,dr.useState)(null),E=r==="agent",f=F1.includes(a)?a:32,m=i==="circle"||i==="square"?i:E?"square":"circle",h=(o??e??"").trim(),v=!!t&&s!==t,S=v&&_===t,R=e?.trim(),b=g["aria-label"]??(R?n&&Ls[n]?`${R}, ${Ls[n]}`:R:void 0);return(0,jt.jsxs)(jt.Fragment,{children:[(0,jt.jsx)("style",{href:"ui-avatar-clean",precedence:"default",children:l_}),(0,jt.jsxs)("span",{className:["ui-avtc",u].filter(Boolean).join(" "),"data-size":f,"data-shape":m,"data-kind":E?"agent":"person","data-hue":E||!h?void 0:e_(h),"data-ready":S?"":void 0,"data-working":E&&l?"":void 0,role:b?"img":void 0,"aria-label":b,"aria-hidden":b?void 0:!0,style:E&&c?{"--ui-avtc-mark":c,...d}:d,...g,children:[(0,jt.jsxs)("span",{className:"ui-avtc__face",children:[E?(0,jt.jsx)(c_,{cells:o_(h||"agent")}):(0,jt.jsx)(n_,{name:e??""}),v&&(0,jt.jsx)("img",{className:"ui-avtc__img",src:t,alt:"",loading:"lazy",decoding:"async",draggable:!1,onLoad:()=>x(t),onError:()=>p(t),ref:M=>{M?.complete&&M.naturalWidth>0&&x(t)}})]}),n&&Ls[n]&&(0,jt.jsx)("span",{className:"ui-avtc__status","data-status":n,"aria-hidden":"true"})]})]})}var F1=[20,24,32,40],Ls={online:"online",away:"away",busy:"busy"},e_=e=>{let t=7;for(let a of e)t=t*31+a.codePointAt(0)>>>0;return String(t%8)},Cc,a0=e=>{if(Cc===void 0){let t=Intl.Segmenter;Cc=t?new t(void 0,{granularity:"grapheme"}):null}return Cc?Array.from(Cc.segment(e),t=>t.segment):Array.from(e)},i0=/[\p{L}\p{N}]/u,t_=/\p{Extended_Pictographic}|\p{Regional_Indicator}/u,a_=/^(jr|sr|ii|iii|iv|vi|phd|md|esq)\.?$/i;function i_(e){let t=e.trim().split(/\s+/).filter(Boolean);if(!t.length)return"";let a=a0(t[0])[0];if(a&&t_.test(a)&&!i0.test(a))return a;let i=t.filter((r,o,c)=>!(o>0&&o===c.length-1&&a_.test(r))).map(r=>a0(r).find(o=>i0.test(o))).filter(r=>!!r);return i.length?(i.length>1?i[0]+i[i.length-1]:i[0]).toLocaleUpperCase():a??""}function n_({name:e}){let t=i_(e);return(0,jt.jsx)("span",{className:"ui-avtc__initials",dir:"auto","aria-hidden":"true",children:t||(0,jt.jsxs)("svg",{className:"ui-avtc__anon",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:1.8,strokeLinecap:"round",strokeLinejoin:"round",children:[(0,jt.jsx)("path",{d:"M20 21C19.713 17.269 16.729 14.315 12.995 14.066L12 14C11.645 14.01 11.313 14.023 11.001 14.038C7.3 14.219 4.284 17.306 4 21"}),(0,jt.jsx)("circle",{cx:"12",cy:"7",r:"4"})]})})}var r_=[0,120,240,120,240,360,240,360,480],o_=e=>{let t=0;for(let a of e)t=t*31+a.charCodeAt(0)>>>0;for(let a=0;a<64;a++){let i=t>>a%26&63,n=[0,1,2].flatMap(r=>{let o=i>>r*2&1,c=i>>r*2+1&1;return[o,c,o]});if(n.filter(Boolean).length>=5)return n;t=t*1103515245+12345>>>0}return[1,0,1,0,1,0,1,0,1]};function c_({cells:e}){return(0,jt.jsx)("span",{className:"ui-avtc__mark","aria-hidden":"true",children:e.map((t,a)=>(0,jt.jsx)("i",{"data-on":t?"":void 0,style:{animationDelay:`${r_[a]}ms`}},a))})}var l_=`
/* Colors as variables \u2013 override them on .ui-avtc or .ui-avtc__group (see Theming in the docs) */
.ui-avtc,
.ui-avtc__group {
  --ui-avtc-ink: var(--aui-ink, rgba(0, 0, 0, 0.88));
  --ui-avtc-text: rgba(0, 0, 0, 0.61);
  --ui-avtc-fill: var(--aui-subtle, rgba(0, 0, 0, 0.06));
  --ui-avtc-tile: var(--aui-surface, #ffffff);
  --ui-avtc-edge: rgba(0, 0, 0, 0.08);
  /* The ring that cuts each avatar out of the one before \u2013 set it to the background the group sits on */
  --ui-avtc-ring: var(--aui-surface, #ffffff);
  --ui-avtc-mark: rgba(0, 96, 226, 0.78);
  --ui-avtc-online: var(--aui-green, #5fc88a);
  --ui-avtc-away: var(--aui-amber, #e8b000);
  --ui-avtc-busy: var(--aui-red, #f04438);
  /* The soft colors behind initials: lightness and saturation of the tint and of the letters */
  --ui-avtc-bg-l: 93%;
  --ui-avtc-bg-s: 70%;
  --ui-avtc-fg-l: 36%;
  --ui-avtc-fg-s: 48%;

  --s: 32px;
  --fs: 12px;
  --dot: 9px;
  --sq: 4px;
  --gap: 2px;
}
.ui-avtc[data-size="20"], .ui-avtc__group[data-size="20"] { --s: 20px; --fs: 8.5px; --dot: 6px; --sq: 3px; --gap: 1px; }
.ui-avtc[data-size="24"], .ui-avtc__group[data-size="24"] { --s: 24px; --fs: 10px; --dot: 7px; --sq: 3px; --gap: 1.5px; }
.ui-avtc[data-size="40"], .ui-avtc__group[data-size="40"] { --s: 40px; --fs: 14px; --dot: 10px; --sq: 5px; --gap: 2.5px; }

.ui-avtc {
  position: relative;
  display: inline-grid;
  flex: none;
  box-sizing: border-box;
  width: var(--s);
  height: var(--s);
  vertical-align: middle;
  font-family: var(--aui-font, "Inter", "InterVariable", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif);
  -webkit-font-smoothing: antialiased;
  user-select: none;
}
.ui-avtc__face {
  position: relative;
  display: grid;
  place-items: center;
  overflow: hidden;
  width: 100%;
  height: 100%;
  border-radius: 50%;
  background: var(--ui-avtc-fill);
  color: var(--ui-avtc-text);
}
/* Rounded squares keep the same curve at every size: a quarter of the side */
.ui-avtc[data-shape="square"] .ui-avtc__face { border-radius: calc(var(--s) / 4); }

/* Initials sit on a soft color of their own, picked from the name */
.ui-avtc[data-hue] .ui-avtc__face {
  background: hsl(var(--h) var(--ui-avtc-bg-s) var(--ui-avtc-bg-l));
  color: hsl(var(--h) var(--ui-avtc-fg-s) var(--ui-avtc-fg-l));
}
.ui-avtc[data-hue="0"] { --h: 214; }
.ui-avtc[data-hue="1"] { --h: 152; }
.ui-avtc[data-hue="2"] { --h: 40; }
.ui-avtc[data-hue="3"] { --h: 22; }
.ui-avtc[data-hue="4"] { --h: 330; }
.ui-avtc[data-hue="5"] { --h: 268; }
.ui-avtc[data-hue="6"] { --h: 174; }
.ui-avtc[data-hue="7"] { --h: 196; }

.ui-avtc__initials {
  grid-area: 1 / 1;
  font-size: var(--fs);
  font-weight: 500;
  line-height: 1;
  letter-spacing: 0;
  white-space: nowrap;
}
.ui-avtc__anon {
  display: block;
  width: calc(var(--s) * 0.55);
  height: calc(var(--s) * 0.55);
}

/* The picture covers the initials once it has loaded \u2013 they show while it loads and when it fails */
.ui-avtc__img {
  grid-area: 1 / 1;
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
  opacity: 0;
  transition: opacity 180ms ease;
}
.ui-avtc[data-ready] .ui-avtc__img { opacity: 1; }
.ui-avtc[data-ready] .ui-avtc__initials { visibility: hidden; }

/* A hairline on top of pictures and agent tiles, so white edges don't melt into a white page */
.ui-avtc[data-ready] .ui-avtc__face::after,
.ui-avtc[data-kind="agent"] .ui-avtc__face::after {
  content: "";
  position: absolute;
  inset: 0;
  border-radius: inherit;
  box-shadow: inset 0 0 0 0.5px var(--ui-avtc-edge);
  pointer-events: none;
}

/* Agent: its own pixel mark on a white tile */
.ui-avtc[data-kind="agent"] .ui-avtc__face { background: var(--ui-avtc-tile); }
.ui-avtc__mark {
  grid-area: 1 / 1;
  display: grid;
  grid-template-columns: repeat(3, var(--sq));
  grid-auto-rows: var(--sq);
  gap: var(--gap);
}
.ui-avtc__mark i {
  border-radius: calc(var(--sq) / 4);
  background: var(--ui-avtc-mark);
  opacity: 0;
  transition: opacity 240ms ease;
}
.ui-avtc__mark i[data-on] { opacity: 1; }
/* Working: every square twinkles, in a diagonal wave */
.ui-avtc[data-working] .ui-avtc__mark i { animation: ui-avtc-pixel 1.2s ease-in-out infinite both; }
.ui-avtc[data-working] .ui-avtc__mark i:not([data-on]) { opacity: 0.16; }
@keyframes ui-avtc-pixel {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.2; }
}

/* Status: a dot on the corner, cut out of the avatar by a ring in the background color */
.ui-avtc__status {
  position: absolute;
  inset-inline-end: 0;
  bottom: 0;
  width: var(--dot);
  height: var(--dot);
  border-radius: 50%;
  background: var(--ui-avtc-online);
  box-shadow: 0 0 0 1.5px var(--ui-avtc-ring);
}
.ui-avtc[data-shape="square"] .ui-avtc__status { inset-inline-end: -2px; bottom: -2px; }
.ui-avtc__status[data-status="away"] { background: var(--ui-avtc-away); }
.ui-avtc__status[data-status="busy"] { background: var(--ui-avtc-busy); }

/* Group: each one overlaps the one before by a quarter, a ring in the background color between them */
.ui-avtc__group {
  display: inline-flex;
  align-items: center;
  vertical-align: middle;
  isolation: isolate;
}
.ui-avtc__group > .ui-avtc .ui-avtc__face { box-shadow: 0 0 0 2px var(--ui-avtc-ring); }
.ui-avtc__group > :is(.ui-avtc, .ui-avtc__more) + :is(.ui-avtc, .ui-avtc__more) { margin-inline-start: calc(var(--s) / -4); }
.ui-avtc__more {
  display: inline-grid;
  place-items: center;
  box-sizing: border-box;
  min-width: var(--s);
  height: var(--s);
  padding: 0 4px;
  border-radius: 999px;
  /* The gray tint laid over the ring color, so the face behind it doesn't show through */
  background: linear-gradient(var(--ui-avtc-fill), var(--ui-avtc-fill)), var(--ui-avtc-ring);
  box-shadow: 0 0 0 2px var(--ui-avtc-ring);
  font-family: var(--aui-font, "Inter", "InterVariable", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif);
  font-size: var(--fs);
  font-weight: 500;
  line-height: 1;
  color: var(--ui-avtc-text);
  white-space: nowrap;
  font-variant-numeric: tabular-nums;
  -webkit-font-smoothing: antialiased;
}
.ui-avtc__more[data-shape="square"] { border-radius: calc(var(--s) / 4); }

@media (prefers-reduced-motion: reduce) {
  .ui-avtc__img { transition: none; }
  .ui-avtc__mark i { transition: none; }
  .ui-avtc[data-working] .ui-avtc__mark i { animation: none; }
  .ui-avtc[data-working] .ui-avtc__mark i:not([data-on]) { opacity: 0; }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) :is(.ui-avtc, .ui-avtc__group) {
  --ui-avtc-ink: var(--aui-ink, rgba(255, 255, 255, 0.9));
  --ui-avtc-text: rgba(255, 255, 255, 0.62);
  --ui-avtc-fill: var(--aui-subtle, rgba(255, 255, 255, 0.08));
  --ui-avtc-tile: var(--aui-surface, #1c1c1e);
  --ui-avtc-edge: rgba(255, 255, 255, 0.1);
  --ui-avtc-ring: var(--aui-surface, #1c1c1e);
  --ui-avtc-mark: rgba(77, 141, 255, 0.85);
  --ui-avtc-online: var(--aui-green, #7dcf9f);
  --ui-avtc-away: var(--aui-amber, #e6c24d);
  --ui-avtc-busy: var(--aui-red, #ff6b5f);
  --ui-avtc-bg-l: 24%;
  --ui-avtc-bg-s: 28%;
  --ui-avtc-fg-l: 80%;
  --ui-avtc-fg-s: 60%;
}
`;var r0=N(D(),1);function Hs(){return(0,r0.jsx)(n0,{name:"Ayu Rahma",status:"online",size:40})}var o0=N(de(),1),fa=N(D(),1);function c0({tone:e="neutral",size:t="sm",dot:a,live:i,icon:n,count:r,max:o=99,className:c,children:l,...u}){let d=s_.includes(e)?e:"neutral",g=t==="md"?"md":"sm",s=typeof r=="number"&&Number.isFinite(r),p=s?null:i||a?"dot":n!=null&&n!==!1?"icon":null;return!s&&!p&&(l==null||l===!1||l==="")?null:(0,fa.jsxs)(fa.Fragment,{children:[(0,fa.jsx)("style",{href:"ui-badge-clean",precedence:"default",children:m_}),(0,fa.jsxs)("span",{className:["ui-bdgc",c].filter(Boolean).join(" "),"data-tone":d,"data-size":g,"data-count":s?"":void 0,"data-lead":p??void 0,...u,children:[p==="dot"&&(0,fa.jsx)("span",{className:"ui-bdgc__dot","data-live":i?"":void 0,"aria-hidden":"true"}),p==="icon"&&(0,fa.jsx)("span",{className:"ui-bdgc__icon","aria-hidden":"true",children:(0,fa.jsx)(p_,{icon:n})}),s?u_(r,o):(0,fa.jsx)("span",{className:"ui-bdgc__label",children:l})]})]})}var s_=["neutral","info","success","warning","danger","purple"],u_=(e,t)=>{let a=Math.max(0,Math.floor(e)),i=Math.max(0,Math.floor(Number.isFinite(t)?t:99)),n=r=>new Intl.NumberFormat().format(r);return a>i?`${n(i)}+`:n(a)},d_=e=>Array.isArray(e)&&e.length>0&&e.every(t=>Array.isArray(t)&&typeof t[0]=="string");function p_({icon:e}){return d_(e)?(0,fa.jsx)("svg",{viewBox:"0 0 24 24",fill:"none",focusable:"false",children:e.map(([t,{key:a,...i}],n)=>(0,o0.createElement)(t,{...i,key:String(a??n),..."strokeWidth"in i?{strokeWidth:f_}:null}))}):(0,fa.jsx)(fa.Fragment,{children:e})}var f_=2,m_=`
/* Colors as variables \u2013 override them on .ui-bdgc (see Theming in the docs) */
.ui-bdgc {
  --ui-bdgc-neutral-bg: var(--aui-subtle, rgba(0, 0, 0, 0.06));
  --ui-bdgc-neutral-fg: rgba(0, 0, 0, 0.61);
  --ui-bdgc-neutral-dot: rgba(0, 0, 0, 0.3);
  --ui-bdgc-info-bg: var(--aui-info-soft, #008ff519);
  --ui-bdgc-info-fg: var(--aui-info, #006dcbf2);
  --ui-bdgc-success-bg: var(--aui-success-soft, #00a43319);
  --ui-bdgc-success-fg: var(--aui-success, #007d2ee0);
  --ui-bdgc-warning-bg: var(--aui-warning-soft, #ff9c0029);
  --ui-bdgc-warning-fg: var(--aui-warning, #b25e00);
  --ui-bdgc-danger-bg: var(--aui-danger-soft, #f52b0018);
  --ui-bdgc-danger-fg: var(--aui-danger, #d72400da);
  --ui-bdgc-purple-bg: color-mix(in srgb, var(--aui-purple, #a651f0) 11%, transparent);
  --ui-bdgc-purple-fg: #8a35d6;

  --bg: var(--ui-bdgc-neutral-bg);
  --fg: var(--ui-bdgc-neutral-fg);
  --dot: currentColor;
  --h: 18px;
  --pad: 6px;
  --lead: 4px;
  --mark: 12px;

  display: inline-flex;
  flex: none;
  align-items: center;
  gap: 4px;
  box-sizing: border-box;
  max-width: 100%;
  height: var(--h);
  padding: 0 var(--pad);
  border-radius: calc(var(--aui-radius-sm, 5px) - 1px);
  background: var(--bg);
  color: var(--fg);
  font-family: var(--aui-font, "Inter", "InterVariable", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif);
  font-size: 11px;
  font-weight: 500;
  line-height: 16px;
  letter-spacing: 0;
  white-space: nowrap;
  vertical-align: middle;
  font-variant-numeric: tabular-nums;
  -webkit-font-smoothing: antialiased;
}
.ui-bdgc[data-size="md"] {
  --h: 20px;
  --pad: 7px;
  --lead: 5px;
  --mark: 13px;
  gap: 5px;
  border-radius: var(--aui-radius-sm, 5px);
  font-size: 12px;
}
/* A dot or icon in front sits a little closer to the edge, so it looks as far in as the text on the other side */
.ui-bdgc[data-lead] {
  padding-inline-start: var(--lead);
}

.ui-bdgc[data-tone="neutral"] { --dot: var(--ui-bdgc-neutral-dot); }
.ui-bdgc[data-tone="info"] { --bg: var(--ui-bdgc-info-bg); --fg: var(--ui-bdgc-info-fg); }
.ui-bdgc[data-tone="success"] { --bg: var(--ui-bdgc-success-bg); --fg: var(--ui-bdgc-success-fg); }
.ui-bdgc[data-tone="warning"] { --bg: var(--ui-bdgc-warning-bg); --fg: var(--ui-bdgc-warning-fg); }
.ui-bdgc[data-tone="danger"] { --bg: var(--ui-bdgc-danger-bg); --fg: var(--ui-bdgc-danger-fg); }
.ui-bdgc[data-tone="purple"] { --bg: var(--ui-bdgc-purple-bg); --fg: var(--ui-bdgc-purple-fg); }

/* Long text ends in \u2026 instead of pushing the row wider */
.ui-bdgc__label {
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
}

.ui-bdgc__dot {
  position: relative;
  flex: none;
  width: 6px;
  height: 6px;
  margin: 0 1px;
  border-radius: 50%;
  background: var(--dot);
}
/* Live: a soft halo grows out of the dot and fades, over and over */
.ui-bdgc__dot[data-live]::after {
  content: "";
  position: absolute;
  inset: 0;
  border-radius: inherit;
  background: var(--dot);
  animation: ui-bdgc-live 1.8s cubic-bezier(0.22, 1, 0.36, 1) infinite;
}
@keyframes ui-bdgc-live {
  0% { transform: scale(1); opacity: 0.5; }
  70%, 100% { transform: scale(2.6); opacity: 0; }
}

.ui-bdgc__icon {
  display: grid;
  flex: none;
  place-items: center;
  width: var(--mark);
  height: var(--mark);
}
.ui-bdgc__icon > svg,
.ui-bdgc__icon > img {
  display: block;
  width: 100%;
  height: 100%;
}

/* Count: round, at least as wide as it is high, the number centred */
.ui-bdgc[data-count] {
  justify-content: center;
  min-width: var(--h);
  padding: 0 5px;
  border-radius: 999px;
}

@media (prefers-reduced-motion: reduce) {
  .ui-bdgc__dot[data-live]::after {
    animation: none;
    opacity: 0;
  }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-bdgc {
  --ui-bdgc-neutral-bg: var(--aui-subtle, rgba(255, 255, 255, 0.08));
  --ui-bdgc-neutral-fg: rgba(255, 255, 255, 0.62);
  --ui-bdgc-neutral-dot: rgba(255, 255, 255, 0.34);
  --ui-bdgc-info-bg: var(--aui-info-soft, #0077ff3a);
  --ui-bdgc-info-fg: var(--aui-info, #70b8ff);
  --ui-bdgc-success-bg: var(--aui-success-soft, #00f04a1f);
  --ui-bdgc-success-fg: var(--aui-success, #5fc88a);
  --ui-bdgc-warning-bg: var(--aui-warning-soft, #fb6a0025);
  --ui-bdgc-warning-fg: var(--aui-warning, #ffb35c);
  --ui-bdgc-danger-bg: var(--aui-danger-soft, #ff35232b);
  --ui-bdgc-danger-fg: var(--aui-danger, #ff8a7a);
  --ui-bdgc-purple-bg: color-mix(in srgb, var(--aui-purple, #b98af0) 16%, transparent);
  --ui-bdgc-purple-fg: #c9a2f5;
}
`;var l0=N(D(),1);function Os(){return(0,l0.jsx)(c0,{children:"Sedang ditinjau"})}var Ht=N(de(),1),ve=N(D(),1);function s0({items:e,separator:t="slash",maxItems:a=4,className:i,"aria-label":n="Breadcrumb",ref:r,...o}){let c=(0,Ht.useRef)(null),l=e.length,u=l>Math.max(2,a)?l-Math.max(2,a):0,[d,g]=(0,Ht.useState)(0),[,s]=(0,Ht.useState)(0),p=e.map(v=>v.label).join("\0")+`|${a}`,[_,x]=(0,Ht.useState)(p);_!==p&&(x(p),g(0));let E=Math.min(Math.max(0,l-2),u+d),f=e.slice(1,1+E);if((0,Ht.useLayoutEffect)(()=>{let v=c.current;!v||E>=l-2||h_(v)>v.clientWidth+1&&g(S=>S+1)}),(0,Ht.useEffect)(()=>{let v=c.current;if(!v||typeof ResizeObserver>"u")return;let S=v.clientWidth,R=new ResizeObserver(()=>{Math.abs(v.clientWidth-S)<1||(S=v.clientWidth,g(0),s(S))});return R.observe(v),()=>R.disconnect()},[l===0]),l===0)return null;let m=v=>(0,ve.jsx)("li",{className:"ui-bcrc__sep",role:"presentation","aria-hidden":"true",children:t==="slash"?"/":t==="chevron"?(0,ve.jsx)(y_,{}):t},v),h=[];return e.forEach((v,S)=>{if(S>0&&S<=E){S===1&&(h.push(m("s-more")),h.push((0,ve.jsx)("li",{className:"ui-bcrc__item",children:(0,ve.jsx)(v_,{items:f})},"more")));return}S>0&&h.push(m(`s-${S}`));let R=S===l-1;h.push((0,ve.jsx)("li",{className:"ui-bcrc__item","data-current":R||void 0,children:(0,ve.jsx)(g_,{item:v,current:R})},`${S}-${v.label}`))}),(0,ve.jsxs)("nav",{...o,ref:r,"aria-label":n,className:["ui-bcrc",i].filter(Boolean).join(" "),"data-tight":E>=l-2&&l>2?"":void 0,children:[(0,ve.jsx)("style",{href:"ui-breadcrumb-clean",precedence:"default",children:E_}),(0,ve.jsx)("ol",{ref:c,className:"ui-bcrc__list",children:h})]})}function g_({item:e,current:t}){let a=(0,ve.jsxs)(ve.Fragment,{children:[e.icon!=null&&(0,ve.jsx)("span",{className:"ui-bcrc__icon","aria-hidden":"true",children:(0,ve.jsx)(u0,{icon:e.icon})}),(0,ve.jsx)("span",{className:"ui-bcrc__label","data-label":"",dir:"auto",children:e.label})]});return t?(0,ve.jsx)("span",{className:"ui-bcrc__current","aria-current":"page",onPointerEnter:Rc(e.label),children:a}):e.href?(0,ve.jsx)("a",{className:"ui-bcrc__link",href:e.href,onClick:e.onClick,onPointerEnter:Rc(e.label),children:a}):e.onClick?(0,ve.jsx)("button",{type:"button",className:"ui-bcrc__link",onClick:e.onClick,onPointerEnter:Rc(e.label),children:a}):(0,ve.jsx)("span",{className:"ui-bcrc__link","data-static":"",onPointerEnter:Rc(e.label),children:a})}var Rc=e=>t=>{let a=t.currentTarget.querySelector("[data-label]");a&&(a.scrollWidth>a.clientWidth+1?t.currentTarget.title=e:t.currentTarget.removeAttribute("title"))};function h_(e){let t=0;for(let a of Array.from(e.children)){let i=a.querySelector("[data-label]"),n=a.getBoundingClientRect().width;t+=i?n-i.getBoundingClientRect().width+Math.min(i.scrollWidth,b_):n}return t}var b_=200;function v_({items:e}){let t=(0,Ht.useId)(),[a,i]=(0,Ht.useState)(!1),n=(0,Ht.useRef)(null),r=(0,Ht.useRef)(null),o=()=>Array.from(r.current?.querySelectorAll("[role='menuitem']")??[]),c=d=>{i(!1),d&&n.current?.focus({preventScroll:!0})};(0,Ht.useLayoutEffect)(()=>{let d=r.current,g=n.current;if(!a||!d||!g)return;"showPopover"in d&&!d.matches(":popover-open")&&d.showPopover();let s=()=>x_(d,g.getBoundingClientRect());return s(),o()[0]?.focus({preventScroll:!0}),window.addEventListener("resize",s),window.addEventListener("scroll",s,!0),()=>{window.removeEventListener("resize",s),window.removeEventListener("scroll",s,!0),"hidePopover"in d&&d.isConnected&&d.matches(":popover-open")&&d.hidePopover()}},[a]),(0,Ht.useEffect)(()=>{if(!a)return;let d=g=>{let s=g.target;!r.current?.contains(s)&&!n.current?.contains(s)&&i(!1)};return document.addEventListener("pointerdown",d,!0),()=>document.removeEventListener("pointerdown",d,!0)},[a]);let l=d=>{let g=o(),s=g.indexOf(document.activeElement),p=_=>g[(_+g.length)%g.length]?.focus();if(d.key==="ArrowDown")p(s+1);else if(d.key==="ArrowUp")p(s-1);else if(d.key==="Home")p(0);else if(d.key==="End")p(g.length-1);else if(d.key==="Escape")c(!0);else return d.key==="Tab"?i(!1):void 0;d.preventDefault(),d.stopPropagation()},u=d=>g=>{d.onClick?.(g),c(!d.href)};return(0,ve.jsxs)(ve.Fragment,{children:[(0,ve.jsx)("button",{ref:n,type:"button",className:"ui-bcrc__more","aria-label":e.length===1?"Show 1 more crumb":`Show ${e.length} more crumbs`,"aria-haspopup":"menu","aria-expanded":a,"aria-controls":a?`${t}-menu`:void 0,title:e.map(d=>d.label).join(" / "),onClick:()=>i(d=>!d),onKeyDown:d=>{d.key==="ArrowDown"&&!a&&(d.preventDefault(),i(!0))},children:(0,ve.jsx)(w_,{})}),a&&(0,ve.jsx)("div",{ref:r,id:`${t}-menu`,className:"ui-bcrc__menu",role:"menu","aria-label":"More crumbs",popover:"manual",onKeyDown:l,children:e.map((d,g)=>{let s=(0,ve.jsxs)(ve.Fragment,{children:[(0,ve.jsx)("span",{className:"ui-bcrc__menu-icon","aria-hidden":"true",children:d.icon!=null?(0,ve.jsx)(u0,{icon:d.icon}):(0,ve.jsx)(k_,{})}),(0,ve.jsx)("span",{className:"ui-bcrc__menu-label",dir:"auto",children:d.label})]}),p={"--depth":Math.min(g,3)};return d.href?(0,ve.jsx)("a",{role:"menuitem",tabIndex:-1,className:"ui-bcrc__menu-item",style:p,href:d.href,title:d.label,onClick:u(d),children:s},g):(0,ve.jsx)("button",{type:"button",role:"menuitem",tabIndex:-1,className:"ui-bcrc__menu-item",style:p,title:d.label,"aria-disabled":d.onClick?void 0:!0,onClick:d.onClick?u(d):void 0,children:s},g)})})]})}function x_(e,t){let n=document.documentElement.clientWidth||window.innerWidth,r=window.innerHeight;e.style.maxHeight="";let o=e.offsetWidth,c=e.offsetHeight,l=r-t.bottom-6-8,u=t.top-6-8,d=l>=c||l>=u,g=Math.max(120,Math.min(c,d?l:u)),p=getComputedStyle(e).direction==="rtl"?t.right-o:t.left-4;p=Math.min(Math.max(8,p),n-8-o),e.style.top=`${Math.round(d?t.bottom+6:t.top-6-g)}px`,e.style.left=`${Math.round(p)}px`,c>g&&(e.style.maxHeight=`${g}px`),e.dataset.side=d?"bottom":"top"}var __=e=>Array.isArray(e)&&e.length>0&&e.every(t=>Array.isArray(t)&&typeof t[0]=="string");function u0({icon:e}){return __(e)?(0,ve.jsx)("svg",{viewBox:"0 0 24 24",fill:"none",focusable:"false",children:e.map(([t,{key:a,...i}],n)=>(0,Ht.createElement)(t,{...i,key:String(a??n)}))}):(0,ve.jsx)(ve.Fragment,{children:e})}function y_(){return(0,ve.jsx)("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round",strokeLinejoin:"round",focusable:"false",children:(0,ve.jsx)("path",{d:"M9 6s6 4.42 6 6-6 6-6 6"})})}function w_(){return(0,ve.jsx)("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round",strokeLinejoin:"round",focusable:"false","aria-hidden":"true",children:(0,ve.jsx)("path",{d:"M6 12.5V12m12 .5V12m-6 .5V12m-5 .5a1 1 0 1 0-2 0 1 1 0 0 0 2 0Zm12 0a1 1 0 1 0-2 0 1 1 0 0 0 2 0Zm-6 0a1 1 0 1 0-2 0 1 1 0 0 0 2 0Z"})})}function k_(){return(0,ve.jsxs)("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round",strokeLinejoin:"round",focusable:"false",children:[(0,ve.jsx)("path",{d:"M19 15h-7c-3.77 0-5.66 0-6.83-1.17C4 12.66 4 10.77 4 7V4"}),(0,ve.jsx)("path",{d:"M15 20s5-3.68 5-5-5-5-5-5"})]})}var E_=`
/* Colors as variables \u2013 override them on .ui-bcrc (see Theming in the docs) */
.ui-bcrc {
  --ui-bcrc-ink: var(--aui-ink, rgba(0, 0, 0, 0.88));
  --ui-bcrc-muted: var(--aui-muted, rgba(0, 0, 0, 0.45));
  --ui-bcrc-faint: var(--aui-placeholder, rgba(0, 0, 0, 0.27));
  --ui-bcrc-wash: rgba(0, 0, 0, 0.04);
  --ui-bcrc-surface: var(--aui-overlay, var(--aui-surface, #ffffff));
  --ui-bcrc-text: rgba(0, 0, 0, 0.61);
  --ui-bcrc-glow: rgba(0, 0, 0, 0.035);
  --ui-bcrc-shadow: var(--aui-shadow-popover, 0 0 0 0.5px var(--aui-border-strong, rgba(0, 0, 0, 0.1)), 0 12px 32px -8px rgba(0, 0, 0, 0.16));
  --ui-bcrc-focus: var(--aui-focus, rgba(0, 96, 226, 0.7));
  --ui-bcrc-ease: var(--aui-ease, cubic-bezier(0.22, 1, 0.36, 1));
  --ui-bcrc-radius: calc(var(--aui-radius-sm, 5px) - 1px);

  display: block;
  min-width: 0;
  font-family: var(--aui-font, "Inter", "InterVariable", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif);
  font-size: 13px;
  line-height: 20px;
  font-weight: 400;
  color: var(--ui-bcrc-muted);
  -webkit-font-smoothing: antialiased;
}
.ui-bcrc *, .ui-bcrc *::before, .ui-bcrc *::after { box-sizing: border-box; }

/* One line; the crumbs shorten before anything wraps */
.ui-bcrc__list {
  display: flex;
  align-items: center;
  min-width: 0;
  margin: 0;
  padding: 0;
  list-style: none;
  white-space: nowrap;
}
/* The other crumbs keep their names (each capped at 200px, and folded into \u2026 when the row is short); only the
   current page shortens to fit */
.ui-bcrc__item { display: flex; flex: none; align-items: center; min-width: 0; }
.ui-bcrc__item[data-current] { flex: 0 1 auto; }

.ui-bcrc__sep {
  display: grid;
  flex: none;
  place-items: center;
  min-width: 20px;
  padding: 0 2px;
  color: var(--ui-bcrc-faint);
  user-select: none;
}
.ui-bcrc__sep > svg { display: block; width: 12px; height: 12px; }
.ui-bcrc__sep > svg:dir(rtl) { transform: scaleX(-1); }

/* The links: quiet text that turns to ink on hover */
.ui-bcrc__link,
.ui-bcrc__current {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  max-width: 100%;
  min-width: 0;
  margin: 0;
  padding: 0;
  border: 0;
  border-radius: var(--ui-bcrc-radius);
  background: none;
  font: inherit;
  color: inherit;
  text-decoration: none;
  -webkit-tap-highlight-color: transparent;
}
.ui-bcrc__link { cursor: pointer; transition: color 120ms ease; }
.ui-bcrc__link[data-static] { cursor: default; }
.ui-bcrc__link:not([data-static]):hover { color: var(--ui-bcrc-ink); }
.ui-bcrc__link:focus-visible,
.ui-bcrc__more:focus-visible { outline: 2px solid var(--ui-bcrc-focus); outline-offset: 2px; }
.ui-bcrc__current { font-weight: 500; color: var(--ui-bcrc-ink); cursor: default; animation: ui-bcrc-in 260ms var(--ui-bcrc-ease) both; }

/* Long names shorten with \u2026 \u2013 the full one on hover */
.ui-bcrc__label { min-width: 0; max-width: 200px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.ui-bcrc__current .ui-bcrc__label { max-width: none; }
.ui-bcrc__icon { display: grid; flex: none; place-items: center; width: 14px; height: 14px; }
.ui-bcrc__icon > svg, .ui-bcrc__icon > img { display: block; width: 14px; height: 14px; }

/* The \u2026 for the folded crumbs */
.ui-bcrc__more {
  position: relative;
  display: grid;
  flex: none;
  place-items: center;
  width: 24px;
  height: 20px;
  margin: 0;
  padding: 0;
  border: 0;
  border-radius: var(--ui-bcrc-radius);
  background: none;
  color: var(--ui-bcrc-muted);
  font: inherit;
  cursor: pointer;
  -webkit-tap-highlight-color: transparent;
  transition: background-color 120ms ease, color 120ms ease;
}
.ui-bcrc__more:hover, .ui-bcrc__more[aria-expanded="true"] { background: var(--ui-bcrc-wash); color: var(--ui-bcrc-ink); }
.ui-bcrc__more > svg { display: block; width: 16px; height: 16px; }

/* The menu with the folded crumbs: the Dropdown Menu's card in the top layer */
.ui-bcrc__menu {
  position: fixed;
  inset: auto;
  z-index: 1000;
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  align-content: start;
  gap: 1px;
  box-sizing: border-box;
  min-width: 168px;
  max-width: min(320px, calc(100vw - 16px));
  max-height: calc(100vh - 16px);
  margin: 0;
  padding: 4px;
  border: 0;
  border-radius: calc(var(--aui-radius-lg, 10px) + 2px);
  background: var(--ui-bcrc-surface);
  box-shadow: var(--ui-bcrc-shadow);
  color: var(--ui-bcrc-text);
  font-family: var(--aui-font, "Inter", "InterVariable", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif);
  font-size: 13px;
  line-height: 20px;
  overflow-y: auto;
  overscroll-behavior: contain;
  -webkit-font-smoothing: antialiased;
  transform-origin: top left;
  animation: ui-bcrc-menu 220ms var(--ui-bcrc-ease) both;
}
.ui-bcrc__menu::backdrop { display: none; }
.ui-bcrc__menu[data-side="top"] { transform-origin: bottom left; animation-name: ui-bcrc-menu-up; }
.ui-bcrc__menu-item {
  display: flex;
  align-items: center;
  gap: 9px;
  box-sizing: border-box;
  min-width: 0;
  min-height: 32px;
  margin: 0;
  padding: 0 10px 0 calc(10px + var(--depth, 0) * 12px);
  border: 0;
  border-radius: calc(var(--aui-radius-sm, 5px) + 3px);
  background: none;
  font: inherit;
  color: inherit;
  text-align: start;
  text-decoration: none;
  white-space: nowrap;
  cursor: pointer;
  user-select: none;
  -webkit-tap-highlight-color: transparent;
  transition: background-color 120ms ease, color 120ms ease;
}
.ui-bcrc__menu-item:hover:not([aria-disabled]), .ui-bcrc__menu-item:focus { background: var(--ui-bcrc-glow); color: var(--ui-bcrc-ink); outline: none; }
.ui-bcrc__menu-item:focus-visible { outline: 2px solid var(--ui-bcrc-focus); outline-offset: -2px; }
.ui-bcrc__menu-item[aria-disabled] { cursor: default; }
.ui-bcrc__menu-icon { display: grid; flex: none; place-items: center; width: 16px; height: 16px; color: var(--ui-bcrc-muted); }
.ui-bcrc__menu-icon > svg, .ui-bcrc__menu-icon > img { display: block; width: 15px; height: 15px; }
.ui-bcrc__menu-icon > svg:dir(rtl) { transform: scaleX(-1); }
.ui-bcrc__menu-label { min-width: 0; overflow: hidden; text-overflow: ellipsis; }

@keyframes ui-bcrc-in { from { opacity: 0; transform: translateX(-4px); } }
@keyframes ui-bcrc-menu { from { opacity: 0; transform: scale(0.96) translateY(-4px); } }
@keyframes ui-bcrc-menu-up { from { opacity: 0; transform: scale(0.96) translateY(4px); } }

/* Touch screens: crumbs and rows a finger can hit, without moving the text */
@media (pointer: coarse) {
  .ui-bcrc__link:not([data-static]) { position: relative; }
  .ui-bcrc__link:not([data-static])::after { content: ""; position: absolute; inset: -10px -4px; }
  .ui-bcrc__more::after { content: ""; position: absolute; inset: -8px -6px; }
  .ui-bcrc__menu-item { min-height: 40px; }
}

@media (prefers-reduced-motion: reduce) {
  .ui-bcrc__current, .ui-bcrc__menu { animation: none; }
  .ui-bcrc__link, .ui-bcrc__more, .ui-bcrc__menu-item { transition-duration: 1ms; }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-bcrc {
  --ui-bcrc-ink: var(--aui-ink, rgba(255, 255, 255, 0.9));
  --ui-bcrc-muted: var(--aui-muted, rgba(255, 255, 255, 0.45));
  --ui-bcrc-faint: var(--aui-placeholder, rgba(255, 255, 255, 0.28));
  --ui-bcrc-wash: rgba(255, 255, 255, 0.06);
  --ui-bcrc-surface: var(--aui-overlay, var(--aui-surface, #1b1b1e));
  --ui-bcrc-text: rgba(255, 255, 255, 0.62);
  --ui-bcrc-glow: rgba(255, 255, 255, 0.06);
  --ui-bcrc-shadow: var(--aui-shadow-popover, 0 0 0 0.5px var(--aui-border-strong, rgba(255, 255, 255, 0.14)), 0 12px 32px -8px rgba(0, 0, 0, 0.6));
  --ui-bcrc-focus: var(--aui-focus, rgba(77, 141, 255, 0.8));
}
`;var d0=N(D(),1);function Bs(){return(0,d0.jsx)(s0,{items:[{label:"Workspace",href:"#"},{label:"Pengaturan",href:"#"},{label:"Anggota"}]})}var Ua=N(de(),1),ma=N(D(),1);function ga({variant:e="primary",size:t="md",loading:a=!1,icon:i,iconRight:n,children:r,className:o,disabled:c,onClick:l,onPointerEnter:u,type:d="button",ref:g,...s}){let p=typeof r=="string"?r:void 0,_=r!=null&&r!==!1&&r!=="",x=!_&&!!(i||n),E=S_.includes(e)?e:"primary",f=T_.includes(t)?t:"md",m=(0,Ua.useRef)(null),h=(0,Ua.useRef)(0),[v,S]=(0,Ua.useState)(!1);(0,Ua.useEffect)(()=>S(!0),[]);let R=p??"label",b=a&&i?"spinner":f0(i),M=f0(n),w=`${R}|${b}|${M}`,k=(0,Ua.useRef)(w);return(0,Ua.useLayoutEffect)(()=>{let z=m.current;if(!z)return;let y=z.getBoundingClientRect().width,T=h.current,K=k.current!==w;h.current=y,k.current=w,!(!K||!T||Math.abs(T-y)<.5)&&(window.matchMedia("(prefers-reduced-motion: reduce)").matches||z.animate([{width:`${T}px`},{width:`${y}px`}],{duration:480,easing:"cubic-bezier(0.25, 1, 0.5, 1)"}))}),(0,ma.jsxs)(ma.Fragment,{children:[(0,ma.jsx)("style",{href:"ui-button-clean",precedence:"default",children:M_}),(0,ma.jsxs)("button",{type:d,className:["ui-buttonc",o].filter(Boolean).join(" "),"data-variant":E,"data-size":f,"data-loading":a||void 0,"data-icon-only":x||void 0,"data-icon-left":!x&&!!i||void 0,"data-icon-right":!x&&!!n||void 0,"data-ready":v||void 0,ref:z=>{m.current=z,typeof g=="function"?g(z):g&&(g.current=z)},disabled:c,"aria-busy":a||void 0,"aria-disabled":a||void 0,onClick:z=>{if(a){z.preventDefault();return}l?.(z)},onPointerEnter:z=>{let y=z.currentTarget.querySelector(".ui-buttonc__label");y&&p&&!s.title&&(y.title=y.scrollWidth>y.clientWidth+1?p:""),u?.(z)},...s,children:[i&&(0,ma.jsx)("span",{className:"ui-buttonc__icon","aria-hidden":"true",onErrorCapture:p0,children:a?(0,ma.jsx)(N_,{}):i},`icon-${b}`),_&&(0,ma.jsx)("span",{className:"ui-buttonc__label","data-text":p,dir:"auto",children:r},`label-${R}`),n&&(0,ma.jsx)("span",{className:"ui-buttonc__icon","aria-hidden":"true",onErrorCapture:p0,children:n},`icon-right-${M}`)]})]})}var S_=["primary","secondary","ghost","destructive"],T_=["sm","md","lg"],p0=e=>{e.target instanceof HTMLImageElement&&(e.target.style.visibility="hidden")},N_=()=>(0,ma.jsxs)("svg",{className:"ui-buttonc__spinner",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",children:[(0,ma.jsx)("circle",{cx:"12",cy:"12",r:"8.5",opacity:.2}),(0,ma.jsx)("path",{d:"M12 3.5a8.5 8.5 0 0 1 8.5 8.5"})]}),Us=new WeakMap,z_=1;function f0(e){if(!(0,Ua.isValidElement)(e)||typeof e.type=="string")return 0;let t=e.type;return Us.has(t)||Us.set(t,z_++),Us.get(t)}var M_=`
/* Colors and motion as variables \u2013 override them on .ui-buttonc (see Theming in the docs) */
.ui-buttonc {
  --ui-btnc-title: var(--aui-ink, #000);
  --ui-btnc-ink: var(--aui-ink, rgba(0, 0, 0, 0.88));
  --ui-btnc-muted: var(--aui-muted, rgba(0, 0, 0, 0.61));
  --ui-btnc-icon: var(--aui-muted, rgba(0, 0, 0, 0.447));
  --ui-btnc-solid: var(--aui-primary, rgba(0, 0, 0, 0.88));
  --ui-btnc-solid-hover: rgba(0, 0, 0, 0.8);
  --ui-btnc-on-solid: var(--aui-on-primary, #fcfcfc);
  --ui-btnc-surface: var(--aui-surface, #ffffff);
  --ui-btnc-shadow: 0 0 0 0.5px var(--aui-border, rgba(0, 0, 0, 0.06)), 0 1px 1px -1px rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.05);
  --ui-btnc-shadow-hover: 0 0 0 0.5px var(--aui-border-strong, rgba(0, 0, 0, 0.1)), 0 1px 1px -1px rgba(0, 0, 0, 0.12), 0 1px 3px 0 rgba(0, 0, 0, 0.07);
  --ui-btnc-wash: rgba(0, 0, 0, 0.03);
  --ui-btnc-danger: var(--aui-danger, #c4320a);
  --ui-btnc-danger-bg: color-mix(in srgb, var(--aui-red, #f04438) 8%, transparent);
  --ui-btnc-danger-bg-hover: color-mix(in srgb, var(--aui-red, #f04438) 12%, transparent);
  --ui-btnc-shine: rgba(255, 255, 255, 0.82);
  --ui-btnc-shine-on-solid: #ffffff;
  --ui-btnc-focus: var(--aui-focus, rgba(0, 96, 226, 0.7));
  --ui-btnc-ease: cubic-bezier(0.22, 1, 0.36, 1);
  --ui-btnc-load: 650ms;

  --h: 28px;
  --px: 10px;
  --gap: 6px;
  --fs: 13px;
  --lh: 20px;
  --icon: 16px;
  --radius: var(--aui-radius, 6px);

  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: var(--gap);
  box-sizing: border-box;
  height: var(--h);
  padding: 0 var(--px);
  margin: 0;
  border: 0;
  border-radius: var(--radius);
  font-family: var(--aui-font, "Inter", "InterVariable", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif);
  font-size: var(--fs);
  font-weight: 500;
  line-height: var(--lh);
  letter-spacing: 0;
  max-width: 100%;
  min-width: 0;
  white-space: nowrap;
  text-decoration: none;
  cursor: pointer;
  user-select: none;
  -webkit-tap-highlight-color: transparent;
  -webkit-font-smoothing: antialiased;
  transition:
    background-color 140ms ease,
    color 140ms ease,
    box-shadow 140ms ease,
    transform 160ms var(--ui-btnc-ease),
    opacity 140ms ease;
}

/* Sizes: 24 \xB7 28 \xB7 32 high (taller on touch screens, see below) */
.ui-buttonc[data-size="sm"] {
  --h: 24px;
  --px: 8px;
  --gap: 4px;
  --fs: 12px;
  --lh: 16px;
  --icon: 14px;
  --radius: var(--aui-radius, 6px);
}
.ui-buttonc[data-size="lg"] {
  --h: 32px;
  --px: 12px;
  --gap: 6px;
  --fs: 13px;
  --icon: 16px;
  --radius: var(--aui-radius, 6px);
}
/* Touch screens: every size grows to a comfortable tap height \u2013 32 \xB7 34 \xB7 36 \u2013 the look stays the same */
@media (pointer: coarse) {
  .ui-buttonc[data-size="sm"] { --h: 32px; }
  .ui-buttonc[data-size="md"] { --h: 34px; }
  .ui-buttonc[data-size="lg"] { --h: 36px; }
}
/* An icon sits closer to the edge than the text, so both look evenly spaced */
.ui-buttonc[data-icon-left] {
  padding-left: calc(var(--px) - 2px);
}
.ui-buttonc[data-icon-right] {
  padding-right: calc(var(--px) - 2px);
}
.ui-buttonc[data-icon-only] {
  width: var(--h);
  padding: 0;
}

/* primary: a dark chip */
.ui-buttonc[data-variant="primary"] {
  background: var(--ui-btnc-solid);
  color: var(--ui-btnc-on-solid);
}
.ui-buttonc[data-variant="primary"]:hover:not(:disabled) {
  background: var(--ui-btnc-solid-hover);
}

/* secondary: white with the card's hairline shadow */
.ui-buttonc[data-variant="secondary"] {
  background: var(--ui-btnc-surface);
  color: var(--ui-btnc-title);
  box-shadow: var(--ui-btnc-shadow);
}
.ui-buttonc[data-variant="secondary"] .ui-buttonc__icon {
  color: var(--ui-btnc-icon);
}
.ui-buttonc[data-variant="secondary"]:hover:not(:disabled) {
  box-shadow: var(--ui-btnc-shadow-hover);
}

/* ghost: a muted label, a soft wash appears on hover */
.ui-buttonc[data-variant="ghost"] {
  background: transparent;
  color: var(--ui-btnc-muted);
}
.ui-buttonc[data-variant="ghost"] .ui-buttonc__icon {
  color: var(--ui-btnc-icon);
}
.ui-buttonc[data-variant="ghost"]:hover:not(:disabled) {
  background: var(--ui-btnc-wash);
  color: var(--ui-btnc-ink);
}
.ui-buttonc[data-variant="ghost"]:hover:not(:disabled) .ui-buttonc__icon {
  color: var(--ui-btnc-ink);
}

/* destructive: red label on a minimal red fill, no stroke */
.ui-buttonc[data-variant="destructive"] {
  background: var(--ui-btnc-danger-bg);
  color: var(--ui-btnc-danger);
}
.ui-buttonc[data-variant="destructive"]:hover:not(:disabled) {
  background: var(--ui-btnc-danger-bg-hover);
}

.ui-buttonc .ui-buttonc__icon {
  transition: color 140ms ease;
}
.ui-buttonc:active:not(:disabled):not([data-loading]) {
  transform: scale(0.97);
}
.ui-buttonc:focus-visible {
  outline: 2px solid var(--ui-btnc-focus);
  outline-offset: 2px;
}
.ui-buttonc:disabled {
  opacity: 0.4;
  cursor: default;
}
.ui-buttonc[data-loading] {
  cursor: default;
}

.ui-buttonc__icon {
  display: grid;
  place-items: center;
  flex: none;
  width: var(--icon);
  height: var(--icon);
}
.ui-buttonc__icon {
  overflow: hidden;
}
.ui-buttonc__icon > svg,
.ui-buttonc__icon > img {
  display: block;
  width: 100%;
  height: 100%;
}
.ui-buttonc__icon > img {
  object-fit: contain;
}

/* Morph: the button clips while its width glides; changed parts blur in */
.ui-buttonc {
  overflow: clip;
}
.ui-buttonc[data-ready] .ui-buttonc__label {
  animation: ui-buttonc-label-in 480ms cubic-bezier(0.25, 1, 0.5, 1) both;
}
.ui-buttonc[data-ready] .ui-buttonc__icon {
  animation: ui-buttonc-icon-in 520ms cubic-bezier(0.25, 1, 0.5, 1) both;
}

/* Loading: a light band sweeps across a copy of the dimmed label */
/* A label too long for its parent ends in "\u2026" \u2013 the full text shows on hover */
.ui-buttonc__label {
  position: relative;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
}
.ui-buttonc__label::after {
  content: attr(data-text);
  content: attr(data-text) / "";
  position: absolute;
  inset: 0;
  white-space: nowrap;
  color: transparent;
  background: linear-gradient(90deg, transparent 38%, var(--ui-btnc-shine) 50%, transparent 62%) 100% 0 / 300% 100%
    no-repeat;
  -webkit-background-clip: text;
  background-clip: text;
  opacity: 0;
  pointer-events: none;
}
.ui-buttonc[data-variant="primary"] .ui-buttonc__label::after {
  --ui-btnc-shine: var(--ui-btnc-shine-on-solid);
}
.ui-buttonc[data-loading] .ui-buttonc__label {
  color: color-mix(in srgb, currentColor 50%, transparent);
}
.ui-buttonc[data-loading] .ui-buttonc__label::after {
  opacity: 1;
  animation: ui-buttonc-sweep calc(var(--ui-btnc-load) * 1.6) linear infinite;
}
.ui-buttonc__spinner {
  animation: ui-buttonc-spin 900ms linear infinite;
}

@keyframes ui-buttonc-label-in {
  from {
    opacity: 0;
    filter: blur(3px);
    transform: translateY(25%);
  }
}
@keyframes ui-buttonc-icon-in {
  from {
    opacity: 0;
    filter: blur(2px);
    transform: scale(0.7);
  }
}

@keyframes ui-buttonc-spin {
  to {
    transform: rotate(1turn);
  }
}

@keyframes ui-buttonc-sweep {
  from {
    background-position: 100% 0;
  }
  to {
    background-position: 0% 0;
  }
}

@media (prefers-reduced-motion: reduce) {
  .ui-buttonc[data-ready] .ui-buttonc__label,
  .ui-buttonc[data-ready] .ui-buttonc__icon {
    animation: none;
  }
  .ui-buttonc {
    transition-duration: 1ms;
  }
  .ui-buttonc[data-loading] .ui-buttonc__label::after {
    animation: none;
    opacity: 0;
  }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-buttonc {
  /* primary inverts: a light chip with dark text */
  --ui-btnc-solid: var(--aui-primary, rgba(255, 255, 255, 0.9));
  --ui-btnc-solid-hover: rgba(255, 255, 255, 0.82);
  --ui-btnc-on-solid: var(--aui-on-primary, #161618);
  --ui-btnc-shine-on-solid: #ffffff;

  --ui-btnc-title: var(--aui-ink, rgba(255, 255, 255, 0.9));
  --ui-btnc-ink: var(--aui-ink, rgba(255, 255, 255, 0.9));
  --ui-btnc-muted: var(--aui-muted, rgba(255, 255, 255, 0.62));
  --ui-btnc-icon: var(--aui-muted, rgba(255, 255, 255, 0.5));
  --ui-btnc-surface: var(--aui-surface, #1c1c1e);
  --ui-btnc-shadow: 0 0 0 0.5px var(--aui-border, rgba(255, 255, 255, 0.1)), 0 1px 2px 0 rgba(0, 0, 0, 0.4);
  --ui-btnc-shadow-hover: 0 0 0 0.5px var(--aui-border-strong, rgba(255, 255, 255, 0.16)), 0 1px 2px 0 rgba(0, 0, 0, 0.4);
  --ui-btnc-wash: rgba(255, 255, 255, 0.06);
  --ui-btnc-danger: var(--aui-danger, #ff8a7a);
  --ui-btnc-danger-bg: color-mix(in srgb, var(--aui-red, #ff6b5f) 14%, transparent);
  --ui-btnc-danger-bg-hover: color-mix(in srgb, var(--aui-red, #ff6b5f) 20%, transparent);
  --ui-btnc-shine: #ffffff;
  --ui-btnc-focus: var(--aui-focus, rgba(77, 141, 255, 0.8));
}

/* Hover of the primary button follows its fill \u2013 also a brand color from --aui-primary. Browsers without
   color-mix() (Safari before 16.2) keep the fixed hover above */
@supports (color: color-mix(in srgb, red 50%, transparent)) {
  .ui-buttonc {
    --ui-btnc-solid-hover: color-mix(in srgb, var(--ui-btnc-solid) 91%, transparent);
  }
}
`;var m0=N(D(),1);function qs(){return(0,m0.jsx)(ga,{children:"Simpan perubahan"})}var Hn=N(D(),1);function g0({as:e="div",interactive:t,selected:a,className:i,children:n,...r}){let o=["div","section","article","li"].includes(e)?e:"div";return(0,Hn.jsxs)(Hn.Fragment,{children:[(0,Hn.jsx)("style",{href:"ui-card-clean",precedence:"default",children:C_}),(0,Hn.jsx)(o,{className:["ui-crdc",i].filter(Boolean).join(" "),"data-interactive":t?"":void 0,"data-selected":a?"":void 0,...r,children:n})]})}var C_=`
/* Colors as variables \u2013 override them on .ui-crdc (see Theming in the docs) */
.ui-crdc {
  --ui-crdc-surface: var(--aui-surface, #ffffff);
  --ui-crdc-strong: var(--aui-ink, #000000);
  --ui-crdc-ink: var(--aui-ink, rgba(0, 0, 0, 0.88));
  --ui-crdc-muted: var(--aui-muted, rgba(0, 0, 0, 0.61));
  --ui-crdc-shadow: var(--aui-shadow-card, 0 0 0 0.5px var(--aui-border, rgba(0, 0, 0, 0.06)), 0 1px 1px -1px rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.05));
  --ui-crdc-shadow-hover: 0 0 0 0.5px var(--aui-border-strong, rgba(0, 0, 0, 0.1)), 0 2px 6px -1px rgba(0, 0, 0, 0.08), 0 1px 2px 0 rgba(0, 0, 0, 0.05);
  --ui-crdc-selected: color-mix(in srgb, var(--ui-crdc-ink) 3.5%, var(--ui-crdc-surface));
  --ui-crdc-shadow-selected: 0 0 0 0.5px var(--aui-border-strong, rgba(0, 0, 0, 0.14)), 0 1px 2px 0 rgba(0, 0, 0, 0.05);
  --ui-crdc-focus: var(--aui-focus, rgba(0, 96, 226, 0.7));
  --ui-crdc-radius: var(--aui-radius-lg, 10px);
  --ui-crdc-pad: 16px;

  position: relative;
  display: flex;
  flex-direction: column;
  gap: 12px;
  box-sizing: border-box;
  min-width: 0;
  margin: 0;
  padding: var(--ui-crdc-pad);
  border-radius: var(--ui-crdc-radius);
  background: var(--ui-crdc-surface);
  box-shadow: var(--ui-crdc-shadow);
  color: var(--ui-crdc-ink);
  font-family: var(--aui-font, "Inter", "InterVariable", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif);
  font-size: 13px;
  line-height: 20px;
  text-align: start;
  list-style: none;
  -webkit-font-smoothing: antialiased;
  transition: box-shadow 160ms ease, background-color 160ms ease;
}
.ui-crdc *, .ui-crdc *::before, .ui-crdc *::after { box-sizing: border-box; }

/* ----- Header: icon \xB7 title and quiet line \xB7 action ----- */
.ui-crdc__head { display: flex; align-items: flex-start; gap: 12px; min-width: 0; }
.ui-crdc__icon { display: flex; flex: none; align-items: center; justify-content: center; min-width: 20px; min-height: 20px; color: var(--ui-crdc-muted); }
/* A larger icon tile sits beside both lines; a 16px icon on the title's line */
.ui-crdc__icon > svg { display: block; width: 16px; height: 16px; }
.ui-crdc__titles { display: grid; flex: 1; gap: 2px; min-width: 0; }
.ui-crdc__title { margin: 0; font-size: 13px; line-height: 20px; font-weight: 500; letter-spacing: 0; color: var(--ui-crdc-strong); overflow-wrap: anywhere; }
.ui-crdc__desc { margin: 0; font-size: 13px; line-height: 20px; color: var(--ui-crdc-muted); overflow-wrap: anywhere; }
/* The action sits on the title's line, centred on it \u2013 a 28px button reaches 4px above and below */
.ui-crdc__action { display: flex; flex: none; align-items: center; gap: 4px; height: 20px; }

/* ----- Content and footer ----- */
.ui-crdc__body { min-width: 0; overflow-wrap: anywhere; }
.ui-crdc__foot { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; min-width: 0; min-height: 28px; font-size: 12px; line-height: 16px; color: var(--ui-crdc-muted); }

/* ----- Interactive: the whole card is a click target ----- */
.ui-crdc[data-interactive] { cursor: pointer; }
.ui-crdc[data-interactive]:hover { box-shadow: var(--ui-crdc-shadow-hover); }
/* The title's link or button reads like the title and stretches over the whole card */
.ui-crdc[data-interactive] .ui-crdc__title :is(a, button) {
  margin: 0;
  padding: 0;
  border: 0;
  background: none;
  font: inherit;
  color: inherit;
  text-align: inherit;
  text-decoration: none;
  cursor: pointer;
  -webkit-tap-highlight-color: transparent;
}
.ui-crdc[data-interactive] .ui-crdc__title :is(a, button)::after {
  content: "";
  position: absolute;
  inset: 0;
  z-index: 0;
  border-radius: var(--ui-crdc-radius);
}
/* Other controls in the card stay clickable above the stretched title */
.ui-crdc[data-interactive] :is(a, button, input, select, textarea, label, summary, [tabindex]):not(.ui-crdc__title *) {
  position: relative;
  z-index: 1;
}
/* The ring goes around the whole card, not the title text */
.ui-crdc[data-interactive] .ui-crdc__title :is(a, button):focus-visible { outline: none; }
.ui-crdc[data-interactive] .ui-crdc__title :is(a, button):focus-visible::after {
  outline: 2px solid var(--ui-crdc-focus);
  outline-offset: 2px;
}

/* ----- Selected: a gray fill and a firmer edge, no colored ring ----- */
.ui-crdc[data-selected] { background: var(--ui-crdc-selected); box-shadow: var(--ui-crdc-shadow-selected); }
.ui-crdc[data-selected][data-interactive]:hover { box-shadow: var(--ui-crdc-shadow-selected); }

/* Touch screens: no hover lift that sticks after a tap */
@media (hover: none) {
  .ui-crdc[data-interactive]:hover:not([data-selected]) { box-shadow: var(--ui-crdc-shadow); }
}
@media (prefers-reduced-motion: reduce) {
  .ui-crdc { transition: none; }
}
/* Windows high contrast: shadows are dropped \u2013 a border keeps the card's edge */
@media (forced-colors: active) {
  .ui-crdc { border: 1px solid CanvasText; }
  .ui-crdc[data-selected] { border: 2px solid Highlight; }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-crdc {
  --ui-crdc-surface: var(--aui-surface, #1b1b1e);
  --ui-crdc-strong: var(--aui-ink, #ffffff);
  --ui-crdc-ink: var(--aui-ink, rgba(255, 255, 255, 0.9));
  --ui-crdc-muted: var(--aui-muted, rgba(255, 255, 255, 0.62));
  --ui-crdc-shadow: var(--aui-shadow-card, 0 0 0 0.5px var(--aui-border, rgba(255, 255, 255, 0.1)), 0 1px 2px rgba(0, 0, 0, 0.4));
  --ui-crdc-shadow-hover: 0 0 0 0.5px var(--aui-border-strong, rgba(255, 255, 255, 0.16)), 0 2px 6px rgba(0, 0, 0, 0.4);
  --ui-crdc-selected: color-mix(in srgb, var(--ui-crdc-ink) 6%, var(--ui-crdc-surface));
  --ui-crdc-shadow-selected: 0 0 0 0.5px var(--aui-border-strong, rgba(255, 255, 255, 0.2)), 0 1px 2px rgba(0, 0, 0, 0.4);
  --ui-crdc-focus: var(--aui-focus, rgba(77, 141, 255, 0.8));
}
`;var ho=N(D(),1);function js(){return(0,ho.jsxs)(g0,{style:{padding:20},children:[(0,ho.jsx)("strong",{children:"Ringkasan tim"}),(0,ho.jsx)("p",{children:"3 tiket baru menunggu."})]})}var Ze=N(D(),1);function h0({title:e="What's changed",period:t,icon:a,changes:i,className:n}){return(0,Ze.jsxs)(Ze.Fragment,{children:[(0,Ze.jsx)("style",{href:"ui-change-summary-clean",precedence:"default",children:L_}),(0,Ze.jsxs)("section",{className:["ui-csc",n].filter(Boolean).join(" "),"aria-label":e,children:[(0,Ze.jsxs)("header",{className:"ui-csc__head",children:[(0,Ze.jsxs)("span",{className:"ui-csc__title",children:[(0,Ze.jsx)("span",{className:"ui-csc__icon",children:a??(0,Ze.jsx)(R_,{})}),(0,Ze.jsx)("span",{className:"ui-csc__title-text",dir:"auto",title:e,children:e})]}),t&&(0,Ze.jsx)("span",{className:"ui-csc__period",dir:"auto",title:t,children:t})]}),i.length>0&&(0,Ze.jsx)("dl",{className:"ui-csc__list",children:i.map((r,o)=>{let c=r.tone==="good"||r.tone==="bad"?r.tone:"neutral",l=r.direction??(c==="bad"?"down":"up");return(0,Ze.jsxs)("div",{className:"ui-csc__row",style:{animationDelay:`${120+Math.min(o,12)*70}ms`},children:[(0,Ze.jsx)("dt",{className:"ui-csc__label",dir:"auto",title:r.label,children:r.label}),(0,Ze.jsxs)("dd",{className:"ui-csc__change",children:[(0,Ze.jsx)("span",{className:"ui-csc__trend","data-tone":c,"aria-hidden":"true",children:c==="neutral"?(0,Ze.jsx)(D_,{}):(0,Ze.jsx)(A_,{down:l==="down"})}),(0,Ze.jsx)("span",{className:"ui-csc__text",dir:"auto",title:r.change,children:r.change})]})]},`${o}-${r.label}`)})})]})]})}var R_=()=>(0,Ze.jsx)("svg",{viewBox:"0 0 16 16",width:"16",height:"16",fill:"none",stroke:"currentColor",strokeWidth:"1.1",strokeLinecap:"round","aria-hidden":"true",children:(0,Ze.jsx)("path",{d:"M2.5 4h4M2.5 8h8M6.5 12h7M9.5 4h1"})}),A_=({down:e})=>(0,Ze.jsx)("svg",{viewBox:"0 0 12 12",width:"12",height:"12",fill:"none",stroke:"currentColor",strokeWidth:"1.25",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:e?(0,Ze.jsx)("path",{d:"M6 2.5v7M3 6.5l3 3 3-3"}):(0,Ze.jsx)("path",{d:"M6 9.5v-7M3 5.5l3-3 3 3"})}),D_=()=>(0,Ze.jsx)("svg",{viewBox:"0 0 12 12",width:"12",height:"12",fill:"none",stroke:"currentColor",strokeWidth:"1.25",strokeLinecap:"round","aria-hidden":"true",children:(0,Ze.jsx)("path",{d:"M3 6h6"})}),L_=`
/* Colors and motion as variables \u2013 override them on .ui-csc */
.ui-csc {
  --ui-csc-card: var(--aui-surface, #ffffff);
  --ui-csc-ink: var(--aui-ink, rgba(0, 0, 0, 0.88));
  --ui-csc-strong: var(--aui-ink, #000000);
  --ui-csc-text: var(--aui-muted, rgba(0, 0, 0, 0.61));
  --ui-csc-muted: var(--aui-muted, rgba(0, 0, 0, 0.45));
  --ui-csc-icon: var(--aui-muted, rgba(0, 0, 0, 0.447));
  --ui-csc-line: var(--aui-border, rgba(0, 0, 0, 0.06));
  --ui-csc-wash: var(--aui-subtle, rgba(0, 0, 0, 0.015));
  --ui-csc-good: var(--aui-success, #1e8a4f);
  --ui-csc-good-fill: color-mix(in srgb, var(--aui-green, #5fc88a) 8%, transparent);
  --ui-csc-bad: var(--aui-red, #f04438);
  --ui-csc-bad-fill: color-mix(in srgb, var(--aui-red, #f04438) 8%, transparent);
  --ui-csc-neutral-fill: var(--aui-subtle, rgba(0, 0, 0, 0.04));
  /* Strokes are shadows: a 0.5px hairline plus a soft lift */
  --ui-csc-shadow: var(--aui-shadow-card, 0 0 0 0.5px rgba(0, 0, 0, 0.06), 0 1px 1px -1px rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.05));
  --ui-csc-ease: var(--aui-ease, cubic-bezier(0.22, 1, 0.36, 1));
  box-sizing: border-box;
  width: 100%;
  max-width: 480px;
  container-type: inline-size;
  overflow: hidden;
  border-radius: var(--aui-radius-lg, 10px);
  background: var(--ui-csc-card);
  box-shadow: var(--ui-csc-shadow);
  font-family: var(--aui-font, "Inter", "InterVariable", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif);
  font-size: 13px;
  line-height: 20px;
  font-weight: 400;
  color: var(--ui-csc-ink);
  -webkit-font-smoothing: antialiased;
}
.ui-csc *, .ui-csc *::before, .ui-csc *::after { box-sizing: border-box; }
:where(.ui-csc) svg { display: block; flex: none; }

/* Heading row: icon + title, the period on the right */
.ui-csc__head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  height: 44px;
  padding: 0 16px;
}
.ui-csc__title {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  min-width: 0;
  font-weight: 500;
  white-space: nowrap;
  color: var(--ui-csc-strong);
}
.ui-csc__icon { display: grid; place-items: center; flex: none; width: 16px; height: 16px; overflow: hidden; color: var(--ui-csc-icon); }
/* A custom icon \u2013 an image too \u2013 fits the 16px tile */
.ui-csc__icon > :is(img, svg) { width: 16px; height: 16px; object-fit: contain; }
.ui-csc__title-text { min-width: 0; overflow: hidden; text-overflow: ellipsis; }
/* The period shortens before it pushes the title out */
.ui-csc__period { flex: 0 1 auto; min-width: 0; max-width: 50%; overflow: hidden; font-size: 12px; line-height: 16px; white-space: nowrap; text-overflow: ellipsis; color: var(--ui-csc-muted); }

/* One row per metric, each under a hairline */
.ui-csc__list { margin: 0; }
.ui-csc__row {
  display: grid;
  grid-template-columns: minmax(0, 0.8fr) minmax(0, 1.2fr);
  align-items: center;
  gap: 16px;
  min-height: 48px;
  padding: 0 16px;
  border-top: 0.5px solid var(--ui-csc-line);
  animation: ui-csc-in 520ms var(--ui-csc-ease) both;
  transition: background-color 140ms ease;
}
.ui-csc__row:hover { background: var(--ui-csc-wash); }
.ui-csc__label {
  overflow: hidden;
  font-weight: 500;
  white-space: nowrap;
  text-overflow: ellipsis;
  overflow-wrap: anywhere;
  text-align: start;
  color: var(--ui-csc-ink);
}
.ui-csc__change {
  display: flex;
  align-items: center;
  gap: 8px;
  min-width: 0;
  margin: 0;
  color: var(--ui-csc-text);
}
/* The change keeps its numbers: it wraps up to three lines instead of being cut off */
.ui-csc__text { display: -webkit-box; overflow: hidden; white-space: pre-line; overflow-wrap: anywhere; text-align: start; -webkit-line-clamp: 3; -webkit-box-orient: vertical; }

/* Trend mark: a small tinted square, no strokes */
.ui-csc__trend {
  display: grid;
  place-items: center;
  flex: none;
  width: 20px;
  height: 20px;
  border-radius: 5px;
}
.ui-csc__trend[data-tone="good"] { background: var(--ui-csc-good-fill); color: var(--ui-csc-good); }
.ui-csc__trend[data-tone="bad"] { background: var(--ui-csc-bad-fill); color: var(--ui-csc-bad); }
.ui-csc__trend[data-tone="neutral"] { background: var(--ui-csc-neutral-fill); color: var(--ui-csc-icon); }

/* Narrow: each metric stacks above its change, so the text wraps instead of being cut off */
@container (max-width: 400px) {
  .ui-csc__head { padding: 0 14px; }
  .ui-csc__row { grid-template-columns: minmax(0, 1fr); gap: 4px; padding: 10px 14px; }
  .ui-csc__label { white-space: normal; }
  .ui-csc__change { align-items: flex-start; }
}
/* Touch screens: a little more room per row */
@media (pointer: coarse) {
  .ui-csc__row { min-height: 52px; }
}

@keyframes ui-csc-in {
  from { opacity: 0; transform: translateY(4px); }
}
@media (prefers-reduced-motion: reduce) {
  .ui-csc__row { animation: none; transition: none; }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-csc {
  --ui-csc-card: var(--aui-surface, #1c1c1e);
  --ui-csc-ink: var(--aui-ink, rgba(255, 255, 255, 0.9));
  --ui-csc-strong: var(--aui-ink, #ffffff);
  --ui-csc-text: var(--aui-muted, rgba(255, 255, 255, 0.62));
  --ui-csc-muted: var(--aui-muted, rgba(255, 255, 255, 0.46));
  --ui-csc-icon: var(--aui-muted, rgba(255, 255, 255, 0.5));
  --ui-csc-line: var(--aui-border, rgba(255, 255, 255, 0.08));
  --ui-csc-wash: var(--aui-subtle, rgba(255, 255, 255, 0.025));
  --ui-csc-good: var(--aui-green, #5fc88a);
  --ui-csc-good-fill: color-mix(in srgb, var(--aui-green, #7dcf9f) 14%, transparent);
  --ui-csc-bad: var(--aui-red, #ff6b5f);
  --ui-csc-bad-fill: color-mix(in srgb, var(--aui-red, #ff6b5f) 14%, transparent);
  --ui-csc-neutral-fill: var(--aui-subtle, rgba(255, 255, 255, 0.08));
  --ui-csc-shadow: var(--aui-shadow-card, 0 0 0 0.5px rgba(255, 255, 255, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.4));
}
`;var b0=N(D(),1);function Ys(){return(0,b0.jsx)(h0,{title:"Minggu ini",changes:[{label:"Tiket selesai",change:"+12 tiket",tone:"good"},{label:"Waktu respons",change:"4 menit",tone:"neutral"}]})}var pr=N(de(),1),na=N(D(),1);function Ac({label:e,description:t,indeterminate:a=!1,error:i,variant:n="plain",className:r,id:o,disabled:c,ref:l,"aria-describedby":u,...d}){let g=(0,pr.useId)(),s=o??`${g}-input`,p=`${g}-desc`,_=`${g}-error`,x=(0,pr.useRef)(null),E=i!=null&&typeof i!="boolean"&&i!=="";return(0,pr.useEffect)(()=>{x.current&&(x.current.indeterminate=a)},[a]),(0,na.jsxs)("div",{className:["ui-chkc",r].filter(Boolean).join(" "),"data-variant":n==="card"?"card":"plain","data-invalid":i?!0:void 0,"data-disabled":c||void 0,children:[(0,na.jsx)("style",{href:"ui-checkbox-clean",precedence:"default",children:H_}),(0,na.jsxs)("label",{className:"ui-chkc__row",htmlFor:s,children:[(0,na.jsxs)("span",{className:"ui-chkc__control",children:[(0,na.jsx)("input",{...d,ref:f=>{x.current=f,f&&(f.indeterminate=a),typeof l=="function"?l(f):l&&(l.current=f)},id:s,type:"checkbox",className:"ui-chkc__input",disabled:c,"aria-invalid":i?!0:void 0,"aria-describedby":[u,t?p:null,E?_:null].filter(Boolean).join(" ")||void 0,"data-indeterminate":a||void 0}),(0,na.jsx)("span",{className:"ui-chkc__box","aria-hidden":"true",children:(0,na.jsxs)("svg",{className:"ui-chkc__mark",viewBox:"0 0 16 16",width:"16",height:"16",children:[(0,na.jsx)("path",{className:"ui-chkc__tick",d:"M4 8.5 6.75 11.25 12 5",pathLength:1}),(0,na.jsx)("path",{className:"ui-chkc__dash",d:"M4.5 8h7",pathLength:1})]})})]}),(e!=null||t!=null)&&(0,na.jsxs)("span",{className:"ui-chkc__text",children:[e!=null&&(0,na.jsx)("span",{className:"ui-chkc__label",children:e}),t!=null&&(0,na.jsx)("span",{className:"ui-chkc__desc",id:p,children:t})]})]}),E&&(0,na.jsx)("p",{className:"ui-chkc__error",id:_,"aria-live":"polite",children:i})]})}var H_=`
/* Colors and motion as variables \u2013 override them on .ui-chkc (see Theming in the docs) */
.ui-chkc {
  --ui-chkc-ink: var(--aui-ink, rgba(0, 0, 0, 0.88));
  --ui-chkc-subtle: var(--aui-muted, rgba(0, 0, 0, 0.45));
  --ui-chkc-surface: var(--aui-surface, #ffffff);
  --ui-chkc-edge: var(--aui-border-strong, rgba(0, 0, 0, 0.18));
  --ui-chkc-edge-hover: rgba(0, 0, 0, 0.32);
  --ui-chkc-fill: var(--aui-primary, rgba(0, 0, 0, 0.88));
  --ui-chkc-on-fill: var(--aui-on-primary, #ffffff);
  --ui-chkc-card-shadow: 0 0 0 0.5px var(--aui-border, rgba(0, 0, 0, 0.08)), 0 1px 1px -1px rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.05);
  --ui-chkc-card-shadow-hover: 0 0 0 0.5px rgba(0, 0, 0, 0.08), 0 4px 12px -6px rgba(0, 0, 0, 0.09), 0 1px 2px 0 rgba(0, 0, 0, 0.05);
  --ui-chkc-card-shadow-on: 0 0 0 0.5px rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.05);
  --ui-chkc-card-wash: rgba(0, 0, 0, 0.025);
  --ui-chkc-danger: var(--aui-danger, #c4320a);
  --ui-chkc-focus: var(--aui-focus, rgba(0, 96, 226, 0.7));
  --ui-chkc-ease: cubic-bezier(0.22, 1, 0.36, 1);

  display: flex;
  flex-direction: column;
  gap: 4px;
  min-width: 0;
  font-family: var(--aui-font, "Inter", "InterVariable", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif);
  font-size: 13px;
  line-height: 20px;
  color: var(--ui-chkc-ink);
  -webkit-font-smoothing: antialiased;
}

.ui-chkc__row { display: flex; align-items: flex-start; gap: 10px; min-width: 0; cursor: pointer; -webkit-tap-highlight-color: transparent; }
.ui-chkc[data-disabled] .ui-chkc__row { cursor: not-allowed; opacity: 0.5; }

/* The box sits on the first line of the label, centered on it */
.ui-chkc__control { position: relative; display: grid; flex: none; place-items: center; width: 16px; height: 20px; }
/* The real input covers the box (and a bit more, for touch) \u2013 invisible, but it takes the clicks and the focus */
.ui-chkc__input { position: absolute; inset: -6px; width: calc(100% + 12px); height: calc(100% + 12px); margin: 0; opacity: 0; cursor: inherit; }
.ui-chkc__box {
  display: grid;
  place-items: center;
  width: 16px;
  height: 16px;
  box-sizing: border-box;
  border-radius: 4.5px;
  background: var(--ui-chkc-surface);
  box-shadow: inset 0 0 0 1px var(--ui-chkc-edge), 0 1px 1px rgba(0, 0, 0, 0.04);
  color: var(--ui-chkc-on-fill);
  pointer-events: none;
  transition: background-color 160ms ease, box-shadow 160ms ease, transform 160ms var(--ui-chkc-ease);
}
.ui-chkc__row:hover .ui-chkc__input:not(:checked):not(:indeterminate):not(:disabled) + .ui-chkc__box { box-shadow: inset 0 0 0 1px var(--ui-chkc-edge-hover), 0 1px 1px rgba(0, 0, 0, 0.04); }
.ui-chkc__input:active:not(:disabled) + .ui-chkc__box { transform: scale(0.9); }
.ui-chkc__input:is(:checked, :indeterminate) + .ui-chkc__box { background: var(--ui-chkc-fill); box-shadow: none; }
.ui-chkc__input:focus-visible + .ui-chkc__box { outline: 2px solid var(--ui-chkc-focus); outline-offset: 2px; }
.ui-chkc[data-invalid] .ui-chkc__input:not(:checked) + .ui-chkc__box { box-shadow: inset 0 0 0 1px var(--ui-chkc-danger); }

/* The check draws itself; the dash grows from the middle */
.ui-chkc__mark { display: block; width: 16px; height: 16px; fill: none; stroke: currentColor; stroke-width: 1.8; stroke-linecap: round; stroke-linejoin: round; }
.ui-chkc__tick, .ui-chkc__dash { stroke-dasharray: 1; stroke-dashoffset: 1; }
.ui-chkc__input:checked:not(:indeterminate) + .ui-chkc__box .ui-chkc__tick { stroke-dashoffset: 0; transition: stroke-dashoffset 260ms 40ms var(--ui-chkc-ease); }
.ui-chkc__input:indeterminate + .ui-chkc__box .ui-chkc__dash { stroke-dashoffset: 0; transition: stroke-dashoffset 200ms var(--ui-chkc-ease); }

.ui-chkc__text { display: grid; min-width: 0; }
.ui-chkc__label { color: var(--ui-chkc-ink); overflow-wrap: anywhere; }
.ui-chkc__desc { font-size: 12px; line-height: 16px; color: var(--ui-chkc-subtle); overflow-wrap: anywhere; }
.ui-chkc__error { margin: 0 0 0 26px; font-size: 12px; line-height: 16px; color: var(--ui-chkc-danger); overflow-wrap: anywhere; animation: ui-chkc-message 260ms var(--ui-chkc-ease); }

/* Card: a bordered row, clickable as a whole \u2013 a soft shadow on hover; checked, it takes a faint gray fill (no dark edge) */
.ui-chkc[data-variant="card"] .ui-chkc__row {
  padding: 10px 12px;
  border-radius: 8px;
  background: var(--ui-chkc-surface);
  box-shadow: var(--ui-chkc-card-shadow);
  transition: box-shadow 200ms ease, background-color 200ms ease;
}
.ui-chkc[data-variant="card"]:not([data-disabled]) .ui-chkc__row:hover { box-shadow: var(--ui-chkc-card-shadow-hover); }
.ui-chkc[data-variant="card"] .ui-chkc__row:has(.ui-chkc__input:checked) { background: var(--ui-chkc-card-wash); box-shadow: var(--ui-chkc-card-shadow-on); }
.ui-chkc[data-variant="card"]:not([data-disabled]) .ui-chkc__row:has(.ui-chkc__input:checked):hover { box-shadow: var(--ui-chkc-card-shadow-hover); }
.ui-chkc[data-variant="card"] .ui-chkc__label { font-weight: 500; }
.ui-chkc[data-variant="card"] .ui-chkc__error { margin-left: 2px; }

/* Touch screens: 16px text and a bigger box */
@media (pointer: coarse) {
  .ui-chkc { font-size: 15px; line-height: 22px; }
  .ui-chkc__control { width: 20px; height: 22px; }
  .ui-chkc__box { width: 20px; height: 20px; border-radius: 5.5px; }
  .ui-chkc__mark { width: 18px; height: 18px; }
}

@keyframes ui-chkc-message {
  from { opacity: 0; transform: translateY(-3px); filter: blur(2px); }
}

@media (prefers-reduced-motion: reduce) {
  .ui-chkc *, .ui-chkc__row { transition-duration: 1ms !important; animation-duration: 1ms !important; }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-chkc {
  --ui-chkc-ink: var(--aui-ink, rgba(255, 255, 255, 0.9));
  --ui-chkc-subtle: var(--aui-muted, rgba(255, 255, 255, 0.46));
  --ui-chkc-surface: var(--aui-surface, #1c1c1e);
  --ui-chkc-edge: var(--aui-border-strong, rgba(255, 255, 255, 0.22));
  --ui-chkc-edge-hover: rgba(255, 255, 255, 0.36);
  --ui-chkc-fill: var(--aui-primary, rgba(255, 255, 255, 0.9));
  --ui-chkc-on-fill: var(--aui-on-primary, #161618);
  --ui-chkc-card-shadow: 0 0 0 0.5px var(--aui-border, rgba(255, 255, 255, 0.14)), 0 1px 2px 0 rgba(0, 0, 0, 0.4);
  --ui-chkc-card-shadow-hover: 0 0 0 0.5px rgba(255, 255, 255, 0.16), 0 6px 14px -6px rgba(0, 0, 0, 0.45);
  --ui-chkc-card-shadow-on: 0 0 0 0.5px rgba(255, 255, 255, 0.18), 0 1px 2px 0 rgba(0, 0, 0, 0.4);
  --ui-chkc-card-wash: rgba(255, 255, 255, 0.045);
  --ui-chkc-danger: var(--aui-danger, #ff8a7a);
  --ui-chkc-focus: var(--aui-focus, rgba(77, 141, 255, 0.8));
}
`;var v0=N(D(),1);function Ks(){return(0,v0.jsx)(Ac,{label:"Notifikasi email",description:"Saat ada balasan baru.",defaultChecked:!0})}var qa=N(de(),1),Tt=N(D(),1);function y0({code:e,language:t,filename:a,showLineNumbers:i=!1,highlightLines:n,wrap:r=!1,maxHeight:o,copyable:c=!0,onCopy:l,className:u,style:d}){let g=typeof e=="string"?e:e==null?"":String(e),s=g.replace(/\r\n?/g,`
`).replace(/\n$/,""),p=U_(t),_=(0,qa.useMemo)(()=>V_(K_(s,p)),[s,p]),x=(0,qa.useMemo)(()=>new Set(Array.isArray(n)?n:[]),[n]),E=a||q_(t),f=(0,qa.useRef)(null),[m,h]=(0,qa.useState)(!1),[v,S]=(0,qa.useState)(!1);(0,qa.useLayoutEffect)(()=>{let w=f.current;if(!w)return;let k=()=>h(w.scrollWidth>w.clientWidth+1||w.scrollHeight>w.clientHeight+1);k();let z=new ResizeObserver(k);return z.observe(w),w.firstElementChild&&z.observe(w.firstElementChild),()=>z.disconnect()},[s,r,o,i]),(0,qa.useEffect)(()=>{if(!v)return;let w=window.setTimeout(()=>S(!1),1400);return()=>window.clearTimeout(w)},[v]);let R=()=>G_(g).then(w=>{w&&(S(!0),l?.(g))}),b=!!E||c,M=String(_.length).length;return(0,Tt.jsxs)("figure",{className:["ui-codec",u].filter(Boolean).join(" "),"data-wrap":r||void 0,"data-numbers":i||void 0,style:{...d,"--ui-codec-digits":M},children:[(0,Tt.jsx)("style",{href:"ui-code-block-clean",precedence:"default",children:X_}),b&&(0,Tt.jsxs)("figcaption",{className:"ui-codec__head",children:[(0,Tt.jsx)("span",{className:"ui-codec__label",dir:"auto",title:E||void 0,children:E}),c&&(0,Tt.jsxs)("button",{type:"button",className:"ui-codec__copy","data-copied":v||void 0,"aria-label":v?"Copied":"Copy code",title:v?"Copied":"Copy code",onClick:R,children:[(0,Tt.jsxs)("svg",{className:"ui-codec__copy-icon",viewBox:"0 0 16 16","aria-hidden":"true",children:[(0,Tt.jsx)("rect",{x:"5.5",y:"5.5",width:"8.5",height:"8.5",rx:"2"}),(0,Tt.jsx)("path",{d:"M10.5 3.75v-.25A1.5 1.5 0 0 0 9 2H3.5A1.5 1.5 0 0 0 2 3.5V9a1.5 1.5 0 0 0 1.5 1.5h.25"})]}),(0,Tt.jsx)("svg",{className:"ui-codec__copy-done",viewBox:"0 0 16 16","aria-hidden":"true",children:(0,Tt.jsx)("path",{d:"M3.5 8.4 6.6 11.3 12.5 4.9"})})]})]}),c&&(0,Tt.jsx)("span",{className:"ui-codec__sr",role:"status",children:v?"Copied":""}),(0,Tt.jsx)("div",{ref:f,className:"ui-codec__scroll",style:o!=null?{maxHeight:o}:void 0,tabIndex:m?0:void 0,role:m?"region":void 0,"aria-label":m?`${E||"Code"}, code`:void 0,children:(0,Tt.jsx)("pre",{className:"ui-codec__pre",dir:"ltr",children:(0,Tt.jsx)("code",{className:"ui-codec__code",children:_.map((w,k)=>(0,Tt.jsxs)("span",{className:"ui-codec__line","data-marked":x.has(k+1)||void 0,children:[i&&(0,Tt.jsx)("span",{className:"ui-codec__ln","aria-hidden":"true",children:k+1}),(0,Tt.jsx)("span",{className:"ui-codec__text",children:w.map(([z,y],T)=>z?(0,Tt.jsx)("span",{className:`ui-codec__t-${z}`,children:y},T):y)})]},k))})})})]})}var O_={ts:"js",tsx:"js",typescript:"js",js:"js",jsx:"js",javascript:"js",mjs:"js",cjs:"js",json:"json",jsonc:"json",bash:"bash",sh:"bash",shell:"bash",zsh:"bash",console:"bash",python:"python",py:"python"},B_={ts:"TypeScript",typescript:"TypeScript",tsx:"TSX",js:"JavaScript",javascript:"JavaScript",jsx:"JSX",mjs:"JavaScript",cjs:"JavaScript",json:"JSON",jsonc:"JSON",bash:"Bash",sh:"Shell",shell:"Shell",zsh:"Zsh",console:"Terminal",python:"Python",py:"Python"},U_=e=>e?O_[e.toLowerCase()]??null:null,q_=e=>e?B_[e.toLowerCase()]??e:"",Vs="(?![\\s\\S])",x0=`\\/\\*[\\s\\S]*?(?:\\*\\/|${Vs})`,j_={js:[["com",`\\/\\/[^\\n]*|${x0}`],["str","\"(?:[^\"\\\\\\n]|\\\\.)*\"?|'(?:[^'\\\\\\n]|\\\\.)*'?|`(?:[^`\\\\]|\\\\[\\s\\S])*`?"],["num","\\b0[xXbBoO][\\da-fA-F_]+n?\\b|\\b\\d[\\d_]*(?:\\.\\d+)?(?:[eE][+-]?\\d+)?n?\\b"],["lit","\\b(?:true|false|null|undefined|NaN|Infinity)\\b"],["kw","\\b(?:abstract|as|async|await|break|case|catch|class|const|continue|debugger|declare|default|delete|do|else|enum|export|extends|finally|for|from|function|if|implements|import|in|instanceof|interface|keyof|let|new|of|private|protected|public|readonly|return|satisfies|static|super|switch|this|throw|try|type|typeof|var|void|while|with|yield)\\b"],["fn","(?<![\\w$])[A-Za-z_$][\\w$]*(?=\\s*\\()"]],json:[["com",`\\/\\/[^\\n]*|${x0}`],["key",'"(?:[^"\\\\\\n]|\\\\.)*"(?=\\s*:)'],["str",'"(?:[^"\\\\\\n]|\\\\.)*"?'],["num","-?\\b\\d+(?:\\.\\d+)?(?:[eE][+-]?\\d+)?\\b"],["lit","\\b(?:true|false|null)\\b"]],bash:[["com","(?<![^\\s;|&(])#[^\\n]*"],["str",`"(?:[^"\\\\]|\\\\[\\s\\S])*"?|'[^']*'?`],["var","\\$\\{[^}\\n]*\\}?|\\$[A-Za-z_]\\w*|\\$[0-9@#?*$!-]"],["kw","\\b(?:if|then|else|elif|fi|for|in|do|done|while|until|case|esac|function|return|export|local|readonly|unset|exit)\\b"],["fn","(?<=^[ \\t]*|[|;&(][ \\t]*)[A-Za-z_.\\/~][\\w.\\/~+-]*(?![\\w=])"]],python:[["com","#[^\\n]*"],["str",`(?:\\b[rRbBuUfF]{1,2})?(?:"""[\\s\\S]*?(?:"""|${Vs})|'''[\\s\\S]*?(?:'''|${Vs})|"(?:[^"\\\\\\n]|\\\\.)*"?|'(?:[^'\\\\\\n]|\\\\.)*'?)`],["fn","@[A-Za-z_][\\w.]*"],["num","\\b0[xXoObB][\\da-fA-F_]+\\b|\\b\\d[\\d_]*(?:\\.\\d+)?(?:[eE][+-]?\\d+)?j?\\b"],["lit","\\b(?:True|False|None|self|cls)\\b"],["kw","\\b(?:and|as|assert|async|await|break|case|class|continue|def|del|elif|else|except|finally|for|from|global|if|import|in|is|lambda|match|nonlocal|not|or|pass|raise|return|try|while|with|yield)\\b"],["fn","\\b[A-Za-z_]\\w*(?=\\s*\\()"]]},_0=new Map;function Y_(e){let t=_0.get(e);if(!t){let a=j_[e];t={re:new RegExp(a.map(([,i])=>`(${i})`).join("|"),"gm"),kinds:a.map(([i])=>i)},_0.set(e,t)}return t}function K_(e,t){if(!t||!e)return[[null,e]];let{re:a,kinds:i}=Y_(t);a.lastIndex=0;let n=[],r=0,o;for(;o=a.exec(e);){if(!o[0]){a.lastIndex++;continue}o.index>r&&n.push([null,e.slice(r,o.index)]);let c=o.findIndex((l,u)=>u>0&&l!==void 0);n.push([i[c-1]??null,o[0]]),r=o.index+o[0].length}return r<e.length&&n.push([null,e.slice(r)]),n}function V_(e){let t=[[]];for(let[a,i]of e)i.split(`
`).forEach((n,r)=>{r&&t.push([]),n&&t[t.length-1].push([a,n])});return t}async function G_(e){try{return await navigator.clipboard.writeText(e),!0}catch{let t=document.createElement("textarea");t.value=e,t.setAttribute("readonly",""),t.style.cssText="position:fixed;opacity:0;pointer-events:none",document.body.appendChild(t),t.select();let a=!1;try{a=document.execCommand("copy")}catch{a=!1}return t.remove(),a}}var X_=`
/* Colors as variables \u2013 override them on .ui-codec (see Theming in the docs) */
.ui-codec {
  --ui-codec-bg: #fafafa;
  --ui-codec-line: var(--aui-border, rgba(0, 0, 0, 0.06));
  --ui-codec-ink: var(--aui-ink, rgba(0, 0, 0, 0.88));
  --ui-codec-muted: var(--aui-muted, rgba(0, 0, 0, 0.45));
  --ui-codec-faint: var(--aui-placeholder, rgba(0, 0, 0, 0.27));
  --ui-codec-icon: var(--aui-muted, rgba(0, 0, 0, 0.447));
  --ui-codec-wash: rgba(0, 0, 0, 0.04);
  --ui-codec-mark: rgba(0, 96, 226, 0.06);
  --ui-codec-mark-edge: rgba(0, 96, 226, 0.5);
  --ui-codec-focus: var(--aui-focus, rgba(0, 96, 226, 0.7));
  --ui-codec-ease: var(--aui-ease, cubic-bezier(0.22, 1, 0.36, 1));
  --ui-codec-mono: var(--aui-font-mono, ui-monospace, "SF Mono", SFMono-Regular, Menlo, Consolas, monospace);
  /* Tokens */
  --ui-codec-com: rgba(0, 0, 0, 0.42);
  --ui-codec-str: #0b8576;
  --ui-codec-kw: #8a35d6;
  --ui-codec-num: #b25e00;
  --ui-codec-lit: #b25e00;
  --ui-codec-fn: #1f63c9;
  --ui-codec-key: rgba(0, 0, 0, 0.88);
  --ui-codec-var: #1f63c9;

  box-sizing: border-box;
  position: relative;
  display: flex;
  flex-direction: column;
  min-width: 0;
  margin: 0;
  overflow: hidden;
  border-radius: var(--aui-radius-lg, 10px);
  background: var(--ui-codec-bg);
  box-shadow: 0 0 0 0.5px var(--ui-codec-line);
  color: var(--ui-codec-ink);
  font-family: var(--aui-font, "Inter", "InterVariable", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif);
  font-size: 13px;
  line-height: 20px;
  -webkit-font-smoothing: antialiased;
}
.ui-codec *, .ui-codec *::before, .ui-codec *::after { box-sizing: border-box; }

/* Header: the name on the left, copy on the right \u2013 36px, the button as far from the right edge as from the top */
.ui-codec__head {
  position: relative;
  display: flex;
  flex: none;
  align-items: center;
  gap: 8px;
  height: 36px;
  padding: 0 6px 0 14px;
  box-shadow: inset 0 -0.5px 0 var(--ui-codec-line);
}
.ui-codec__label {
  flex: 1;
  min-width: 0;
  overflow: hidden;
  font-size: 12px;
  line-height: 16px;
  font-weight: 500;
  color: var(--ui-codec-muted);
  white-space: nowrap;
  text-overflow: ellipsis;
}
.ui-codec__sr { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }

/* Copy: a quiet ghost button; the copy glyph blurs into a check */
.ui-codec__copy {
  all: unset;
  position: relative;
  display: grid;
  flex: none;
  place-items: center;
  width: 24px;
  height: 24px;
  border-radius: calc(var(--aui-radius-sm, 5px) + 1px);
  color: var(--ui-codec-icon);
  cursor: pointer;
  -webkit-tap-highlight-color: transparent;
  transition: background-color 140ms ease, color 140ms ease;
}
.ui-codec__copy svg {
  position: absolute;
  width: 15px;
  height: 15px;
  fill: none;
  stroke: currentColor;
  stroke-width: 1.4;
  stroke-linecap: round;
  stroke-linejoin: round;
  transition: opacity 200ms ease, transform 320ms var(--ui-codec-ease), filter 200ms ease;
}
.ui-codec__copy-icon rect { fill: currentColor; stroke: none; }
.ui-codec__copy .ui-codec__copy-done { opacity: 0; transform: scale(0.6); filter: blur(2px); stroke-width: 1.7; }
.ui-codec__copy[data-copied] { color: var(--ui-codec-ink); }
.ui-codec__copy[data-copied] .ui-codec__copy-icon { opacity: 0; transform: scale(0.6); filter: blur(2px); }
.ui-codec__copy[data-copied] .ui-codec__copy-done { opacity: 1; transform: none; filter: none; }
.ui-codec__copy:focus-visible { outline: 2px solid var(--ui-codec-focus); outline-offset: 2px; }
@media (hover: hover) {
  .ui-codec__copy:hover { background: var(--ui-codec-wash); color: var(--ui-codec-ink); }
}

/* The code: scrolls sideways (or wraps) and, past maxHeight, down \u2013 never wider than its container */
.ui-codec__scroll {
  position: relative;
  flex: 1 1 auto;
  min-width: 0;
  min-height: 0;
  overflow: auto;
  overscroll-behavior-x: contain;
  scrollbar-width: thin;
  scrollbar-color: rgba(0, 0, 0, 0.16) transparent;
}
.ui-codec__scroll:focus-visible { outline: 2px solid var(--ui-codec-focus); outline-offset: -2px; }
.ui-codec__pre {
  margin: 0;
  padding: 10px 0;
  font-family: var(--ui-codec-mono);
  font-size: 12px;
  line-height: 20px;
  color: var(--ui-codec-ink);
  tab-size: 2;
  text-align: left;
}
.ui-codec__code { display: block; width: max-content; min-width: 100%; font: inherit; }
.ui-codec[data-wrap] .ui-codec__code { width: auto; }

.ui-codec__line { display: flex; min-height: 20px; padding: 0 14px; }
.ui-codec__text { flex: 1 0 auto; white-space: pre; }
.ui-codec[data-wrap] .ui-codec__text { flex: 1 1 auto; min-width: 0; white-space: pre-wrap; overflow-wrap: anywhere; }
.ui-codec__line[data-marked] { background: var(--ui-codec-mark); box-shadow: inset 2px 0 0 var(--ui-codec-mark-edge); }

/* Line numbers stay in place while long lines scroll sideways */
.ui-codec[data-numbers] .ui-codec__line { padding-left: 0; }
.ui-codec__ln {
  position: sticky;
  left: 0;
  z-index: 1;
  flex: none;
  min-width: calc(var(--ui-codec-digits, 2) * 1ch + 30px);
  padding: 0 14px 0 16px;
  background: var(--ui-codec-bg);
  color: var(--ui-codec-faint);
  text-align: right;
  font-variant-numeric: tabular-nums;
  -webkit-user-select: none;
  user-select: none;
}
.ui-codec__line[data-marked] .ui-codec__ln {
  background: linear-gradient(var(--ui-codec-mark), var(--ui-codec-mark)), var(--ui-codec-bg);
  box-shadow: inset 2px 0 0 var(--ui-codec-mark-edge);
  color: var(--ui-codec-muted);
}

.ui-codec__t-com { color: var(--ui-codec-com); }
.ui-codec__t-str { color: var(--ui-codec-str); }
.ui-codec__t-kw { color: var(--ui-codec-kw); }
.ui-codec__t-num { color: var(--ui-codec-num); }
.ui-codec__t-lit { color: var(--ui-codec-lit); }
.ui-codec__t-fn { color: var(--ui-codec-fn); }
.ui-codec__t-key { color: var(--ui-codec-key); }
.ui-codec__t-var { color: var(--ui-codec-var); }

/* Touch screens: a bigger hit area around the copy button, the look stays */
@media (pointer: coarse) {
  .ui-codec__copy::after { content: ""; position: absolute; inset: -6px; }
}

@media (prefers-reduced-motion: reduce) {
  .ui-codec__copy, .ui-codec__copy svg { transition: none; }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-codec {
  --ui-codec-bg: #1c1c1e;
  --ui-codec-line: var(--aui-border, rgba(255, 255, 255, 0.08));
  --ui-codec-ink: var(--aui-ink, rgba(255, 255, 255, 0.9));
  --ui-codec-muted: var(--aui-muted, rgba(255, 255, 255, 0.46));
  --ui-codec-faint: var(--aui-placeholder, rgba(255, 255, 255, 0.28));
  --ui-codec-icon: var(--aui-muted, rgba(255, 255, 255, 0.5));
  --ui-codec-wash: rgba(255, 255, 255, 0.06);
  --ui-codec-mark: rgba(77, 141, 255, 0.1);
  --ui-codec-mark-edge: rgba(77, 141, 255, 0.6);
  --ui-codec-focus: var(--aui-focus, rgba(77, 141, 255, 0.8));
  --ui-codec-com: rgba(255, 255, 255, 0.38);
  --ui-codec-str: #4fc3b4;
  --ui-codec-kw: #cfaef5;
  --ui-codec-num: #f2a15c;
  --ui-codec-lit: #f2a15c;
  --ui-codec-fn: #7cb4ff;
  --ui-codec-key: rgba(255, 255, 255, 0.9);
  --ui-codec-var: #7cb4ff;
}
:where(.dark, [data-theme="dark"]) .ui-codec__scroll { scrollbar-color: rgba(255, 255, 255, 0.18) transparent; }
`;var w0=N(D(),1);function Gs(){return(0,w0.jsx)(y0,{filename:"settings.json",language:"json",code:JSON.stringify({workspace:"haluvatech",notifications:!0},null,2),showLineNumbers:!0})}var bt=N(de(),1),We=N(D(),1),S0="#0190fe";function T0({value:e,defaultValue:t,onValueChange:a,alpha:i,presets:n,open:r,defaultOpen:o=!1,onOpenChange:c,label:l="Color",showValue:u=!0,size:d="md",side:g="bottom",align:s="start",name:p,className:_,disabled:x,ref:E,onClick:f,...m}){let[h,v]=E0(e,t??S0,a),[S,R]=E0(r,o,c),b=(0,bt.useId)(),M=(0,bt.useRef)(null),w=(0,bt.useRef)(null),k=(0,bt.useRef)(null),z=(0,bt.useRef)(R);z.current=R;let y=(0,bt.useRef)(!S);S||(y.current=!0);let T=On(h),K=T?Bn(T,!1).toUpperCase():h,G=T&&i&&T.a<1?`${Math.round(T.a*100)}%`:null,C=A=>!!A&&(!!k.current?.contains(A)||!!M.current?.contains(A));return(0,bt.useLayoutEffect)(()=>{let A=k.current;if(!S||!A)return;"showPopover"in A&&!A.matches(":popover-open")&&A.showPopover();let H=()=>{w.current&&Z_(A,w.current.getBoundingClientRect(),g,s)};H(),window.addEventListener("resize",H),window.addEventListener("scroll",H,!0);let L=typeof ResizeObserver>"u"?null:new ResizeObserver(H);return L?.observe(A),()=>{window.removeEventListener("resize",H),window.removeEventListener("scroll",H,!0),L?.disconnect(),"hidePopover"in A&&A.isConnected&&A.matches(":popover-open")&&A.hidePopover()}},[S,g,s]),(0,bt.useEffect)(()=>{let A=k.current;if(!S||!A)return;y.current&&!A.contains(document.activeElement)&&A.querySelector("[role=slider]")?.focus({preventScroll:!0}),y.current=!1;let H=()=>z.current(!1),L=A.contains(document.activeElement),I=()=>L=!0,O=X=>L=!!X.relatedTarget&&A.contains(X.relatedTarget);A.addEventListener("focusin",I),A.addEventListener("focusout",O);let q=X=>{C(X.target)||H()},Y=X=>{if(X.key!=="Escape"||X.defaultPrevented)return;X.preventDefault(),X.stopPropagation();let j=C(document.activeElement);H(),j&&w.current?.focus({preventScroll:!0})},Z=X=>{let j=X.relatedTarget;C(X.target)&&j&&!C(j)&&H()};return document.addEventListener("pointerdown",q,!0),window.addEventListener("keydown",Y,!0),document.addEventListener("focusout",Z),()=>{document.removeEventListener("pointerdown",q,!0),window.removeEventListener("keydown",Y,!0),document.removeEventListener("focusout",Z),A.removeEventListener("focusin",I),A.removeEventListener("focusout",O);let X=w.current;L&&window.setTimeout(()=>{let j=document.activeElement;X?.isConnected&&(!j||j===document.body)&&X.focus({preventScroll:!0})})}},[S]),(0,We.jsxs)("span",{ref:M,className:["ui-clpc",_].filter(Boolean).join(" "),"data-size":d==="sm"?"sm":"md",children:[(0,We.jsx)("style",{href:"ui-color-picker-clean",precedence:"default",children:W_}),(0,We.jsxs)("button",{...m,ref:A=>{w.current=A,typeof E=="function"?E(A):E&&(E.current=A)},type:"button",className:"ui-clpc__trigger","data-bare":!u||void 0,disabled:x,"aria-haspopup":"dialog","aria-expanded":S,"aria-controls":S?`${b}-card`:void 0,onClick:A=>{f?.(A),A.defaultPrevented||R(!S)},children:[(0,We.jsx)("span",{className:"ui-clpc__swatch",style:{"--ui-clpc-c":T?Zs(T):h},"aria-hidden":"true"}),(0,We.jsxs)("span",{className:u?"ui-clpc__value":"ui-clpc__sr",children:[(0,We.jsxs)("span",{className:"ui-clpc__sr",children:[l,": "]}),K,G&&(0,We.jsxs)("span",{className:"ui-clpc__alpha",children:[" ",G]})]})]}),p&&(0,We.jsx)("input",{type:"hidden",name:p,value:T?Bn(T,!!i):h}),S&&(0,We.jsx)("div",{ref:k,id:`${b}-card`,className:"ui-clpc__pop",role:"dialog","aria-label":l,popover:"manual","data-side":g,"data-align":s,children:(0,We.jsx)($_,{value:h,onChange:v,alpha:i,presets:n})})]})}function $_({value:e,onChange:t,alpha:a,presets:i}){let[n,r]=(0,bt.useState)(()=>Lc(On(e)??On(S0),0,a)),[o,c]=(0,bt.useState)(e),[l,u]=(0,bt.useState)(null),d=(0,bt.useRef)(null),g=(0,bt.useRef)(null),s=(0,bt.useRef)(null);if(e!==o){c(e);let w=On(e);w&&Bn(w,!!a)!==Bn($s(n),!!a)&&r(Lc(w,n.h,a,n.s))}let p=$s(n),_=Bn(p,!!a),x=w=>{r(w);let k=Bn($s(w),!!a);k!==e&&t(k)},E=Math.round(n.s*100),f=Math.round(n.v*100),m=Math.round(n.h),h=Math.round(n.a*100),v=(i??[]).map(w=>typeof w=="string"?{value:w,label:w.toUpperCase()}:w),S=v.findIndex(w=>{let k=On(w.value);return!!k&&Bn(k,!!a)===_}),[R,b]=(0,bt.useState)(!1),M=w=>{let k=On(w);return k&&x(Lc(a?k:{...k,a:1},n.h,a,n.s)),!!k};return(0,We.jsxs)("div",{className:"ui-clpc__panel",style:{"--ui-clpc-c":Zs(p),"--ui-clpc-solid":Zs({...p,a:1}),"--ui-clpc-hue":`hsl(${m} 100% 50%)`},children:[(0,We.jsx)("div",{ref:d,className:"ui-clpc__area",role:"slider",tabIndex:0,dir:"ltr","aria-label":"Saturation and brightness","aria-valuemin":0,"aria-valuemax":100,"aria-valuenow":E,"aria-valuetext":`Saturation ${E}%, brightness ${f}%`,...Xs(d,(w,k)=>x({...n,s:w,v:1-k}),!0),onKeyDown:w=>{let k=w.shiftKey?10:1,y={ArrowRight:[k,0],ArrowLeft:[-k,0],ArrowUp:[0,k],ArrowDown:[0,-k],PageUp:[0,10],PageDown:[0,-10],Home:[-100,0],End:[100,0]}[w.key];y&&(w.preventDefault(),x({...n,s:Ii(E+y[0],0,100)/100,v:Ii(f+y[1],0,100)/100}))},children:(0,We.jsx)("span",{className:"ui-clpc__thumb",style:{left:`${n.s*100}%`,top:`${(1-n.v)*100}%`}})}),(0,We.jsx)("div",{ref:g,className:"ui-clpc__slider ui-clpc__slider--hue",role:"slider",tabIndex:0,dir:"ltr","aria-label":"Hue","aria-orientation":"horizontal","aria-valuemin":0,"aria-valuemax":360,"aria-valuenow":m,"aria-valuetext":`${m}\xB0, ${I_(m)}`,...Xs(g,w=>x({...n,h:w*360})),onKeyDown:w=>{let k=k0(w,m,360);k!=null&&x({...n,h:k})},children:(0,We.jsx)("span",{className:"ui-clpc__knob",style:{"--p":n.h/360,background:`hsl(${m} 100% 50%)`}})}),a&&(0,We.jsx)("div",{ref:s,className:"ui-clpc__slider ui-clpc__slider--alpha",role:"slider",tabIndex:0,dir:"ltr","aria-label":"Opacity","aria-orientation":"horizontal","aria-valuemin":0,"aria-valuemax":100,"aria-valuenow":h,"aria-valuetext":`${h}%`,...Xs(s,w=>x({...n,a:Math.round(w*100)/100})),onKeyDown:w=>{let k=k0(w,h,100);k!=null&&x({...n,a:k/100})},children:(0,We.jsx)("span",{className:"ui-clpc__knob",style:{"--p":n.a}})}),(0,We.jsxs)("div",{className:"ui-clpc__fields",children:[(0,We.jsx)("span",{className:"ui-clpc__preview","aria-hidden":"true"}),(0,We.jsxs)("label",{className:"ui-clpc__hex","data-invalid":R||void 0,children:[(0,We.jsx)("span",{className:"ui-clpc__hash","aria-hidden":"true",children:"#"}),(0,We.jsx)("input",{className:"ui-clpc__input",value:l??_.slice(1).toUpperCase(),"aria-label":"Hex color","aria-invalid":R||void 0,spellCheck:!1,autoComplete:"off",autoCapitalize:"off",onChange:w=>{let k=w.target.value;u(k),b(!1),P_.test(k.trim())&&M(k)},onBlur:()=>{l!=null&&M(l),u(null),b(!1)},onKeyDown:w=>{w.key!=="Enter"||l==null||(w.preventDefault(),M(l)?u(null):b(!0))}})]}),a&&(0,We.jsxs)("span",{className:"ui-clpc__pct",children:[h,"%"]})]}),v.length>0&&(0,We.jsx)("div",{className:"ui-clpc__presets",role:"radiogroup","aria-label":"Presets",children:v.map((w,k)=>(0,We.jsx)("button",{type:"button",role:"radio",className:"ui-clpc__preset","aria-checked":k===S,"aria-label":w.label,title:w.label,tabIndex:k===(S>=0?S:0)?0:-1,style:{"--ui-clpc-p":w.value},onClick:()=>{let z=On(w.value);z&&x(Lc(a?z:{...z,a:1},n.h,a,n.s))},onKeyDown:z=>{let y=getComputedStyle(z.currentTarget).direction==="rtl",T={ArrowRight:y?-1:1,ArrowDown:1,ArrowLeft:y?1:-1,ArrowUp:-1}[z.key],K=z.key==="Home"?0:z.key==="End"?v.length-1:T!=null?(k+T+v.length)%v.length:null;if(K==null)return;z.preventDefault();let G=z.currentTarget.parentElement?.children[K];G?.focus(),G?.click()}},`${w.value}-${k}`))})]})}function Xs(e,t,a=!1){let i=n=>{let r=e.current;if(!r)return;let o=r.getBoundingClientRect(),c=a?0:o.height/2,l=Ii((n.clientX-o.left-c)/Math.max(1,o.width-c*2),0,1),u=Ii((n.clientY-o.top)/Math.max(1,o.height),0,1);t(l,u)};return{onPointerDown:n=>{n.button===0&&(e.current?.setPointerCapture(n.pointerId),e.current?.focus({preventScroll:!0}),n.preventDefault(),i(n))},onPointerMove:n=>{e.current?.hasPointerCapture(n.pointerId)&&i(n)},onPointerUp:n=>{e.current?.hasPointerCapture(n.pointerId)&&e.current.releasePointerCapture(n.pointerId)}}}function k0(e,t,a){let i=e.shiftKey?10:1,n={ArrowRight:t+i,ArrowUp:t+i,ArrowLeft:t-i,ArrowDown:t-i,PageUp:t+10,PageDown:t-10,Home:0,End:a};return e.key in n?(e.preventDefault(),Ii(n[e.key],0,a)):null}function E0(e,t,a){let[i,n]=(0,bt.useState)(t),r=e!==void 0;return[r?e:i,c=>{r||n(c),a?.(c)}]}function Z_(e,t,a,i){let o=document.documentElement.clientWidth||window.innerWidth,c=window.innerHeight;e.style.maxHeight="";let l=e.offsetWidth,u=e.offsetHeight,d={bottom:c-t.bottom-6-8,top:t.top-6-8},g=a;d[g]<u&&d[g==="top"?"bottom":"top"]>d[g]&&(g=g==="top"?"bottom":"top");let s=Math.min(u,Math.max(160,d[g])),p=g==="bottom"?t.bottom+6:t.top-6-s,_=i,x=_==="start"?t.left:t.right-l;_==="start"&&x+l>o-8&&t.right-l>=8?(_="end",x=t.right-l):_==="end"&&x<8&&t.left+l<=o-8&&(_="start",x=t.left),x=Math.min(Math.max(8,x),o-8-l),u>s&&(e.style.maxHeight=`${s}px`),e.style.top=`${Math.round(p)}px`,e.style.left=`${Math.round(x)}px`,e.dataset.side=g,e.dataset.align=_}var Ii=(e,t,a)=>Math.min(a,Math.max(t,e)),Dc=e=>Math.round(Ii(e,0,255)).toString(16).padStart(2,"0"),P_=/^(#?([0-9a-f]{6}|[0-9a-f]{8})|rgba?\(.*\))$/i,Q_=/^-?(\d+\.?\d*|\.\d+)%?$/;function On(e){let t=String(e??"").trim().toLowerCase(),a=/^#?([0-9a-f]{3,4}|[0-9a-f]{6}|[0-9a-f]{8})$/.exec(t)?.[1];if(a){let c=a.length<=4?[...a].map(u=>u+u).join(""):a,l=u=>parseInt(c.slice(u,u+2),16);return{r:l(0),g:l(2),b:l(4),a:c.length===8?l(6)/255:1}}let i=/^rgba?\(([^)]*)\)$/.exec(t)?.[1];if(i==null)return null;let n=i.trim().split(/\s*[,/]\s*|\s+/).filter(Boolean);if(n.length!==3&&n.length!==4||!n.every(c=>Q_.test(c)))return null;let r=c=>Ii(Math.round(c.endsWith("%")?parseFloat(c)*2.55:parseFloat(c)),0,255),o=n[3]==null?1:Ii(n[3].endsWith("%")?parseFloat(n[3])/100:parseFloat(n[3]),0,1);return{r:r(n[0]),g:r(n[1]),b:r(n[2]),a:o}}var Bn=(e,t)=>`#${Dc(e.r)}${Dc(e.g)}${Dc(e.b)}${t&&e.a<1?Dc(e.a*255):""}`,Zs=e=>`rgb(${Math.round(e.r)} ${Math.round(e.g)} ${Math.round(e.b)} / ${e.a})`;function $s({h:e,s:t,v:a,a:i}){let n=r=>{let o=(r+e/60)%6;return Math.round((a-a*t*Math.max(0,Math.min(o,4-o,1)))*255)};return{r:n(5),g:n(3),b:n(1),a:i}}function Lc({r:e,g:t,b:a,a:i},n,r,o=0){let c=e/255,l=t/255,u=a/255,d=Math.max(c,l,u),g=d-Math.min(c,l,u),s=n;return g>0&&(s=d===c?(l-u)/g%6:d===l?(u-c)/g+2:(c-l)/g+4,s=(s*60+360)%360),{h:s,s:d===0?o:g/d,v:d,a:r?i:1}}var I_=e=>e<15?"red":e<45?"orange":e<70?"yellow":e<165?"green":e<195?"cyan":e<255?"blue":e<290?"purple":e<335?"pink":"red",W_=`
/* Colors and motion as variables \u2013 override them on .ui-clpc (see Theming in the docs) */
.ui-clpc {
  --ui-clpc-ink: var(--aui-ink, rgba(0, 0, 0, 0.88));
  --ui-clpc-strong: var(--aui-ink, #000000);
  --ui-clpc-muted: var(--aui-muted, rgba(0, 0, 0, 0.45));
  --ui-clpc-surface: var(--aui-surface, #ffffff);
  --ui-clpc-overlay: var(--aui-overlay, var(--aui-surface, #ffffff));
  --ui-clpc-hover: rgba(0, 0, 0, 0.04);
  --ui-clpc-hairline: rgba(0, 0, 0, 0.1);
  --ui-clpc-check: #e6e6e6;
  --ui-clpc-shadow: 0 0 0 0.5px var(--aui-border, rgba(0, 0, 0, 0.08)), 0 1px 1px -1px rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.05);
  --ui-clpc-shadow-hover: 0 0 0 0.5px var(--aui-border-strong, rgba(0, 0, 0, 0.14)), 0 1px 1px -1px rgba(0, 0, 0, 0.12), 0 1px 2px 0 rgba(0, 0, 0, 0.06);
  --ui-clpc-edge-focus: 0 0 0 1px var(--aui-border-strong, rgba(0, 0, 0, 0.28)), 0 1px 2px 0 rgba(0, 0, 0, 0.06);
  --ui-clpc-danger-edge: rgba(229, 72, 77, 0.8);
  --ui-clpc-pop-shadow: var(--aui-shadow-popover, 0 0 0 0.5px var(--aui-border-strong, rgba(0, 0, 0, 0.1)), 0 12px 32px -8px rgba(0, 0, 0, 0.16));
  --ui-clpc-focus: var(--aui-focus, rgba(0, 96, 226, 0.7));
  --ui-clpc-ease: var(--aui-ease, cubic-bezier(0.22, 1, 0.36, 1));
  --ui-clpc-mono: ui-monospace, "SF Mono", SFMono-Regular, Menlo, Consolas, monospace;

  --h: 28px;
  --radius: var(--aui-radius, 6px);

  position: relative;
  display: inline-flex;
  min-width: 0;
  vertical-align: middle;
  font-family: var(--aui-font, "Inter", "InterVariable", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif);
  font-size: 13px;
  line-height: 20px;
  color: var(--ui-clpc-ink);
  -webkit-font-smoothing: antialiased;
}
.ui-clpc[data-size="sm"] { --h: 24px; }
.ui-clpc--inline { display: block; }
.ui-clpc *, .ui-clpc *::before, .ui-clpc *::after { box-sizing: border-box; }
.ui-clpc__sr { position: absolute; width: 1px; height: 1px; margin: -1px; padding: 0; overflow: hidden; clip: rect(0 0 0 0); white-space: nowrap; border: 0; }

/* The button: a white tool with a hairline shadow, the swatch and the hex in a fixed-width face, so it never jumps */
.ui-clpc__trigger {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  min-width: 0;
  height: var(--h);
  margin: 0;
  padding: 0 10px 0 6px;
  border: 0;
  border-radius: var(--radius);
  background: var(--ui-clpc-surface);
  box-shadow: var(--ui-clpc-shadow);
  font: inherit;
  color: var(--ui-clpc-strong);
  cursor: pointer;
  -webkit-tap-highlight-color: transparent;
  transition: box-shadow 140ms ease;
}
.ui-clpc[data-size="sm"] .ui-clpc__trigger { padding: 0 8px 0 4px; }
.ui-clpc__trigger[data-bare] { justify-content: center; width: var(--h); padding: 0; }
.ui-clpc__trigger:hover:not(:disabled), .ui-clpc__trigger[aria-expanded="true"] { box-shadow: var(--ui-clpc-shadow-hover); }
.ui-clpc__trigger:disabled { opacity: 0.5; cursor: not-allowed; }
.ui-clpc__trigger:focus-visible { outline: 2px solid var(--ui-clpc-focus); outline-offset: 2px; }

/* A swatch over a checkerboard, so a see-through color reads as see-through */
.ui-clpc__swatch, .ui-clpc__preview {
  flex: none;
  background: linear-gradient(var(--ui-clpc-c), var(--ui-clpc-c)), repeating-conic-gradient(var(--ui-clpc-check) 0 25%, #fff 0 50%) 0 0 / 8px 8px;
  box-shadow: inset 0 0 0 0.5px var(--ui-clpc-hairline);
}
.ui-clpc__swatch { width: 16px; height: 16px; border-radius: 4px; }
.ui-clpc[data-size="sm"] .ui-clpc__swatch { width: 14px; height: 14px; border-radius: 3px; }
.ui-clpc__value { min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-family: var(--ui-clpc-mono); font-size: 12px; font-weight: 500; letter-spacing: 0; }
.ui-clpc__alpha { color: var(--ui-clpc-muted); }

/* The card in the top layer: a 0.5px edge and a soft drop */
.ui-clpc__pop {
  position: fixed;
  inset: auto;
  z-index: 1000;
  box-sizing: border-box;
  max-width: calc(100vw - 16px);
  max-height: calc(100vh - 16px);
  margin: 0;
  padding: 12px;
  border: 0;
  border-radius: calc(var(--aui-radius-lg, 10px) + 2px);
  background: var(--ui-clpc-overlay);
  box-shadow: var(--ui-clpc-pop-shadow);
  color: var(--ui-clpc-ink);
  font: inherit;
  overflow: auto;
  overscroll-behavior: contain;
  transform-origin: top left;
  animation: ui-clpc-in 220ms var(--ui-clpc-ease) both;
}
.ui-clpc__pop::backdrop { display: none; }
.ui-clpc__pop[data-align="end"] { transform-origin: top right; }
.ui-clpc__pop[data-side="top"] { transform-origin: bottom left; animation-name: ui-clpc-in-up; }
.ui-clpc__pop[data-side="top"][data-align="end"] { transform-origin: bottom right; }

.ui-clpc__panel { display: grid; gap: 12px; width: 232px; max-width: 100%; }
.ui-clpc--inline .ui-clpc__panel { width: 100%; }

/* Saturation left to right, brightness bottom to top, over the hue */
.ui-clpc__area {
  position: relative;
  height: 148px;
  border-radius: var(--radius);
  background: linear-gradient(to top, #000, rgba(0, 0, 0, 0)), linear-gradient(to right, #fff, rgba(255, 255, 255, 0)), var(--ui-clpc-hue);
  box-shadow: inset 0 0 0 0.5px var(--ui-clpc-hairline);
  cursor: crosshair;
  touch-action: none;
  user-select: none;
  -webkit-user-select: none;
}
.ui-clpc__thumb, .ui-clpc__knob {
  position: absolute;
  border-radius: 50%;
  pointer-events: none;
  box-shadow: 0 0 0 2px #fff, 0 0 0 2.5px rgba(0, 0, 0, 0.18), 0 1px 4px 1px rgba(0, 0, 0, 0.24);
}
.ui-clpc__thumb { width: 12px; height: 12px; margin: -6px 0 0 -6px; background: var(--ui-clpc-solid); }

/* The sliders: a 10px rail, the knob stops half its height from each end */
.ui-clpc__slider { position: relative; height: 10px; border-radius: 999px; cursor: pointer; touch-action: none; user-select: none; -webkit-user-select: none; box-shadow: inset 0 0 0 0.5px var(--ui-clpc-hairline); }
.ui-clpc__slider--hue { background: linear-gradient(to right, #f00 0%, #ff0 16.67%, #0f0 33.33%, #0ff 50%, #00f 66.67%, #f0f 83.33%, #f00 100%); }
.ui-clpc__slider--alpha { background: linear-gradient(to right, transparent, var(--ui-clpc-solid)), repeating-conic-gradient(var(--ui-clpc-check) 0 25%, #fff 0 50%) 0 0 / 8px 8px; }
.ui-clpc__knob { top: 50%; left: calc(5px + (100% - 10px) * var(--p)); width: 14px; height: 14px; margin: -7px 0 0 -7px; background: transparent; }
.ui-clpc__slider--alpha .ui-clpc__knob { background: linear-gradient(var(--ui-clpc-c), var(--ui-clpc-c)), repeating-conic-gradient(var(--ui-clpc-check) 0 25%, #fff 0 50%) 0 0 / 6px 6px; }
.ui-clpc__area:focus-visible, .ui-clpc__slider:focus-visible { outline: 2px solid var(--ui-clpc-focus); outline-offset: 2px; }

/* The hex field: no ring, only its edge firms up */
.ui-clpc__fields { display: flex; align-items: center; gap: 8px; min-width: 0; }
.ui-clpc__preview { width: 28px; height: 28px; border-radius: var(--radius); }
.ui-clpc__hex {
  display: flex;
  flex: 1 1 auto;
  align-items: center;
  gap: 2px;
  min-width: 0;
  height: 28px;
  padding: 0 8px;
  border-radius: var(--radius);
  background: var(--ui-clpc-surface);
  box-shadow: var(--ui-clpc-shadow);
  cursor: text;
  transition: box-shadow 140ms ease;
}
.ui-clpc__hex:hover { box-shadow: var(--ui-clpc-shadow-hover); }
.ui-clpc__hex:focus-within { box-shadow: var(--ui-clpc-edge-focus); }
.ui-clpc__hex[data-invalid] { box-shadow: 0 0 0 1px var(--ui-clpc-danger-edge); }
.ui-clpc__hash { flex: none; font-family: var(--ui-clpc-mono); font-size: 12px; color: var(--ui-clpc-muted); }
.ui-clpc__input {
  flex: 1 1 auto;
  width: 0;
  min-width: 0;
  height: 100%;
  margin: 0;
  padding: 0;
  border: 0;
  outline: 0;
  background: transparent;
  font-family: var(--ui-clpc-mono);
  font-size: 12px;
  font-weight: 500;
  color: var(--ui-clpc-strong);
}
.ui-clpc__pct { flex: none; width: 36px; font-size: 12px; line-height: 16px; text-align: end; font-variant-numeric: tabular-nums; color: var(--ui-clpc-muted); }

/* Presets: round swatches; the chosen one gets a ring in its own color */
.ui-clpc__presets { display: flex; flex-wrap: wrap; gap: 8px; padding: 2px; }
.ui-clpc__preset {
  flex: none;
  width: 20px;
  height: 20px;
  margin: 0;
  padding: 0;
  border: 0;
  border-radius: 50%;
  background: linear-gradient(var(--ui-clpc-p), var(--ui-clpc-p)), repeating-conic-gradient(var(--ui-clpc-check) 0 25%, #fff 0 50%) 0 0 / 8px 8px;
  box-shadow: inset 0 0 0 0.5px var(--ui-clpc-hairline);
  cursor: pointer;
  -webkit-tap-highlight-color: transparent;
  transition: transform 140ms var(--ui-clpc-ease), box-shadow 140ms ease;
}
.ui-clpc__preset:hover { transform: scale(1.1); }
.ui-clpc__preset[aria-checked="true"] { box-shadow: inset 0 0 0 0.5px var(--ui-clpc-hairline), 0 0 0 2px var(--ui-clpc-overlay), 0 0 0 3.5px var(--ui-clpc-p); }
.ui-clpc__preset:focus-visible { outline: 2px solid var(--ui-clpc-focus); outline-offset: 2px; }

@keyframes ui-clpc-in { from { opacity: 0; transform: scale(0.96) translateY(-4px); } }
@keyframes ui-clpc-in-up { from { opacity: 0; transform: scale(0.96) translateY(4px); } }

/* Touch screens: a bigger button, thumbs and swatches, and 16px in the field so iOS doesn't zoom in */
@media (pointer: coarse) {
  .ui-clpc { --h: 36px; }
  .ui-clpc[data-size="sm"] { --h: 32px; }
  .ui-clpc__area { height: 168px; }
  .ui-clpc__slider { height: 14px; }
  .ui-clpc__knob { left: calc(7px + (100% - 14px) * var(--p)); width: 20px; height: 20px; margin: -10px 0 0 -10px; }
  .ui-clpc__thumb { width: 16px; height: 16px; margin: -8px 0 0 -8px; }
  .ui-clpc__panel { gap: 14px; }
  .ui-clpc__hex, .ui-clpc__preview { height: 36px; }
  .ui-clpc__preview { width: 36px; }
  .ui-clpc__input { font-size: 16px; }
  .ui-clpc__presets { gap: 10px; }
  .ui-clpc__preset { width: 28px; height: 28px; }
}

@media (prefers-reduced-motion: reduce) {
  .ui-clpc__pop { animation-duration: 1ms; }
  .ui-clpc__preset { transition: none; }
  .ui-clpc__preset:hover { transform: none; }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-clpc {
  --ui-clpc-ink: var(--aui-ink, rgba(255, 255, 255, 0.9));
  --ui-clpc-strong: var(--aui-ink, #ffffff);
  --ui-clpc-muted: var(--aui-muted, rgba(255, 255, 255, 0.46));
  --ui-clpc-surface: var(--aui-surface, #1f1f22);
  --ui-clpc-overlay: var(--aui-overlay, var(--aui-surface, #1b1b1e));
  --ui-clpc-hover: rgba(255, 255, 255, 0.06);
  --ui-clpc-hairline: rgba(255, 255, 255, 0.14);
  --ui-clpc-shadow: 0 0 0 0.5px var(--aui-border, rgba(255, 255, 255, 0.14)), 0 1px 2px rgba(0, 0, 0, 0.4);
  --ui-clpc-shadow-hover: 0 0 0 0.5px var(--aui-border-strong, rgba(255, 255, 255, 0.24)), 0 1px 2px rgba(0, 0, 0, 0.4);
  --ui-clpc-edge-focus: 0 0 0 1px var(--aui-border-strong, rgba(255, 255, 255, 0.34));
  --ui-clpc-danger-edge: rgba(255, 99, 105, 0.8);
  --ui-clpc-pop-shadow: var(--aui-shadow-popover, 0 0 0 0.5px var(--aui-border-strong, rgba(255, 255, 255, 0.14)), 0 12px 32px -8px rgba(0, 0, 0, 0.6));
  --ui-clpc-focus: var(--aui-focus, rgba(77, 141, 255, 0.8));
  color-scheme: dark;
}
`;var N0=N(D(),1);function Ps(){return(0,N0.jsx)(T0,{label:"Warna aksen",defaultValue:"#b78b2e"})}var Xt=N(de(),1),fe=N(D(),1);function J_(e,t){let a=Math.max(0,Math.round((t-e)/1e3));if(a<45)return"just now";let i=Math.round(a/60);if(i<60)return`${i}min ago`;let n=Math.round(i/60);if(n<24)return`${n}h ago`;let r=Math.round(n/24);return r<30?`${r}d ago`:r<365?`${Math.round(r/30)}mo ago`:`${Math.round(r/365)}y ago`}var F_=new Intl.NumberFormat("en"),e2=e=>e.split(/\s+/).map(t=>Array.from(t).find(a=>/[\p{L}\p{N}]/u.test(a))).filter(Boolean).slice(0,2).join("").toUpperCase();function C0({title:e="Comment",messages:t,currentUser:a,assistant:i,onReply:n,onClose:r,className:o}){let[c,l]=(0,Xt.useState)(t),[u]=(0,Xt.useState)(()=>new Set(t.filter(b=>b.author.assistant).map(b=>b.id))),[d,g]=(0,Xt.useState)(new Set),[s,p]=(0,Xt.useState)(""),[_,x]=(0,Xt.useState)(!1),[E,f]=(0,Xt.useState)(()=>Date.now()),m=(0,Xt.useRef)(null),h=t2(m);(0,Xt.useEffect)(()=>{let b=window.setInterval(()=>f(Date.now()),3e4);return()=>window.clearInterval(b)},[]),(0,Xt.useEffect)(()=>{m.current?.scrollTo({top:m.current.scrollHeight,behavior:"smooth"})},[c.length,_]);let v=async()=>{let b=s.trim();if(!b||_)return;p(""),f(Date.now()),S(!0),l(w=>[...w,{id:`m-${Date.now()}`,author:a,createdAt:Date.now(),text:b}]);let M=n?.(b);if(M){x(!0);try{let w=await M;w&&l(k=>[...k,{...w,createdAt:Date.now()}])}finally{x(!1),f(Date.now())}}},S=b=>{let M=m.current;M&&(M.style.maxHeight=b?`${M.offsetHeight}px`:"")},R=b=>{S(!1),g(M=>{let w=new Set(M);return w.has(b)?w.delete(b):w.add(b),w})};return(0,fe.jsxs)(fe.Fragment,{children:[(0,fe.jsx)("style",{href:"ui-comment-thread-clean",precedence:"default",children:a2}),(0,fe.jsxs)("section",{className:["ui-ctc",o].filter(Boolean).join(" "),"aria-label":e,children:[(0,fe.jsxs)("header",{className:"ui-ctc__head",children:[(0,fe.jsx)("h3",{className:"ui-ctc__title",title:e,dir:"auto",children:e}),(0,fe.jsxs)("span",{className:"ui-ctc__count",children:[F_.format(c.length)," ",c.length===1?"message":"messages"]}),r&&(0,fe.jsx)("button",{type:"button",className:"ui-ctc__icon-btn","aria-label":"Close comment",onClick:r,children:(0,fe.jsx)(M0,{d:"m4.5 4.5 7 7M11.5 4.5l-7 7"})})]}),(0,fe.jsx)("div",{className:"ui-ctc__morph",ref:h,children:(0,fe.jsxs)("div",{className:"ui-ctc__scroll",ref:m,"aria-live":"polite",children:[c.map(b=>{let M=d.has(b.id),w=/^\/edit\b/i.test(b.text.trim());return(0,fe.jsxs)("article",{className:"ui-ctc__msg","data-delayed":u.has(b.id)||void 0,children:[(0,fe.jsxs)("div",{className:"ui-ctc__meta",children:[(0,fe.jsx)(z0,{author:b.author}),(0,fe.jsx)("span",{className:"ui-ctc__name",title:b.author.name,dir:"auto",children:b.author.name}),(0,fe.jsx)("time",{className:"ui-ctc__time",dateTime:new Date(b.createdAt).toISOString(),children:J_(+b.createdAt,E)})]}),b.text&&(0,fe.jsx)("p",{className:"ui-ctc__text",dir:"auto",children:w?(0,fe.jsxs)(fe.Fragment,{children:[(0,fe.jsx)("span",{className:"ui-ctc__command",children:"/edit"})," ",b.text.trim().replace(/^\/edit\s*/i,"")]}):b.text}),b.status&&(0,fe.jsxs)("div",{className:"ui-ctc__status",children:[(0,fe.jsxs)("button",{type:"button",className:"ui-ctc__status-btn","aria-expanded":M,disabled:!b.details?.length,onClick:()=>R(b.id),children:[(0,fe.jsx)("svg",{viewBox:"0 0 16 16",className:"ui-ctc__check","aria-hidden":"true",children:(0,fe.jsx)("path",{d:"M1.5 8a6.5 6.5 0 1 1 13 0 6.5 6.5 0 0 1-13 0Zm8.9-1.2a.5.5 0 0 0-.8-.6L7.44 9.23 6.35 8.15a.5.5 0 1 0-.7.7l1.5 1.5a.5.5 0 0 0 .76-.06l2.5-3.5Z"})}),(0,fe.jsx)("span",{className:"ui-ctc__status-text",title:b.status,dir:"auto",children:b.status}),!!b.details?.length&&(0,fe.jsx)("span",{className:"ui-ctc__chevron",children:(0,fe.jsx)(M0,{d:"m5 6.5 3 3 3-3"})})]}),!!b.details?.length&&(0,fe.jsx)("div",{className:"ui-ctc__details","data-open":M||void 0,inert:!M,children:(0,fe.jsx)("ul",{children:b.details.map((k,z)=>(0,fe.jsx)("li",{dir:"auto",style:{"--i":z},children:k},z))})})]})]},b.id)}),_&&i&&(0,fe.jsxs)("article",{className:"ui-ctc__msg","aria-label":`${i.name} is thinking`,children:[(0,fe.jsxs)("div",{className:"ui-ctc__meta",children:[(0,fe.jsx)(z0,{author:i}),(0,fe.jsx)("span",{className:"ui-ctc__name",children:i.name})]}),(0,fe.jsx)("p",{className:"ui-ctc__text",children:(0,fe.jsx)("span",{className:"ui-ctc__thinking","data-text":"Thinking\u2026",children:"Thinking\u2026"})})]})]})}),(0,fe.jsxs)("form",{className:"ui-ctc__composer",onSubmit:b=>{b.preventDefault(),v()},children:[(0,fe.jsx)("input",{className:"ui-ctc__input",value:s,onChange:b=>p(b.target.value),placeholder:i?`Reply, or ask @${i.name}\u2026`:"Add comment\u2026","aria-label":"Reply"}),(0,fe.jsx)("button",{type:"submit",className:"ui-ctc__send","aria-label":"Send reply",disabled:!s.trim()||_,children:(0,fe.jsx)("svg",{viewBox:"0 0 16 16","aria-hidden":"true",children:(0,fe.jsx)("path",{d:"M8 12.5v-9M4.25 7.25 8 3.5l3.75 3.75"})})})]})]})]})}function z0({author:e}){let[t,a]=(0,Xt.useState)(!1);return e.avatar&&typeof e.avatar!="string"?(0,fe.jsx)("span",{className:"ui-ctc__avatar",children:e.avatar}):typeof e.avatar=="string"&&!t?(0,fe.jsx)("img",{className:"ui-ctc__avatar",src:e.avatar,alt:"",width:20,height:20,loading:"lazy",onError:()=>a(!0)}):(0,fe.jsx)("span",{className:"ui-ctc__avatar ui-ctc__avatar--initials","aria-hidden":"true",children:e2(e.name)})}var M0=({d:e})=>(0,fe.jsx)("svg",{viewBox:"0 0 16 16",className:"ui-ctc__glyph","aria-hidden":"true",children:(0,fe.jsx)("path",{d:e})});function t2(e){let t=(0,Xt.useRef)(null);return(0,Xt.useLayoutEffect)(()=>{let a=t.current,i=e.current;if(!a||!i)return;let n=()=>{a.style.height=`${i.offsetHeight}px`};n();let r=new ResizeObserver(n);r.observe(i);let o=requestAnimationFrame(()=>a.setAttribute("data-smooth",""));return()=>{r.disconnect(),cancelAnimationFrame(o)}},[e]),t}var a2=`
/* Colors and motion as variables \u2013 override them on .ui-ctc */
.ui-ctc {
  --ui-ctc-card: var(--aui-surface, #ffffff);
  --ui-ctc-strong: var(--aui-ink, #000000);
  --ui-ctc-ink: var(--aui-ink, rgba(0, 0, 0, 0.88));
  --ui-ctc-text: var(--aui-muted, rgba(0, 0, 0, 0.61));
  --ui-ctc-muted: var(--aui-muted, rgba(0, 0, 0, 0.45));
  --ui-ctc-faint: var(--aui-placeholder, rgba(0, 0, 0, 0.27));
  --ui-ctc-icon: var(--aui-muted, rgba(0, 0, 0, 0.447));
  --ui-ctc-line: var(--aui-border, rgba(0, 0, 0, 0.06));
  --ui-ctc-tree: rgba(0, 0, 0, 0.1);
  --ui-ctc-fill: rgba(0, 0, 0, 0.06);
  --ui-ctc-wash: var(--aui-subtle, rgba(0, 0, 0, 0.03));
  --ui-ctc-solid: var(--aui-primary, rgba(0, 0, 0, 0.88));
  --ui-ctc-on-solid: var(--aui-on-primary, #fcfcfc);
  --ui-ctc-accent: rgba(0, 96, 226, 0.765);
  --ui-ctc-ok: var(--aui-success, #1e8a4f);
  --ui-ctc-shine: rgba(255, 255, 255, 0.82);
  --ui-ctc-avatar-ring: rgba(0, 0, 0, 0.08);
  /* Strokes are shadows: a 0.5px hairline plus a soft lift */
  --ui-ctc-shadow: var(--aui-shadow-card, 0 0 0 0.5px var(--aui-border, rgba(0, 0, 0, 0.06)), 0 1px 1px -1px rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.05));
  --ui-ctc-focus: var(--aui-focus, rgba(0, 96, 226, 0.7));
  --ui-ctc-ease: var(--aui-ease, cubic-bezier(0.22, 1, 0.36, 1));
  box-sizing: border-box;
  container-type: inline-size;
  display: flex;
  flex-direction: column;
  width: 100%;
  max-width: 420px;
  overflow: hidden;
  border-radius: var(--aui-radius-lg, 10px);
  background: var(--ui-ctc-card);
  box-shadow: var(--ui-ctc-shadow);
  font-family: var(--aui-font, "Inter", "InterVariable", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif);
  font-size: 13px;
  line-height: 20px;
  font-weight: 400;
  color: var(--ui-ctc-ink);
  -webkit-font-smoothing: antialiased;
  -webkit-tap-highlight-color: transparent;
}
.ui-ctc *, .ui-ctc *::before, .ui-ctc *::after { box-sizing: border-box; }
:where(.ui-ctc) button {
  appearance: none;
  margin: 0;
  padding: 0;
  border: 0;
  background: none;
  font: inherit;
  color: inherit;
  cursor: pointer;
  -webkit-tap-highlight-color: transparent;
}
:where(.ui-ctc) svg { display: block; flex: none; }
.ui-ctc button:focus-visible { outline: 2px solid var(--ui-ctc-focus); outline-offset: 2px; }
.ui-ctc__glyph { width: 16px; height: 16px; fill: none; stroke: currentColor; stroke-width: 1.1; stroke-linecap: round; stroke-linejoin: round; }

/* ---------- Header ---------- */
.ui-ctc__head {
  display: flex;
  align-items: center;
  gap: 8px;
  min-height: 48px;
  padding: 10px 10px 10px 16px;
  border-bottom: 0.5px solid var(--ui-ctc-line);
}
/* A long title takes two lines at most \u2013 the count and close stay in place */
.ui-ctc__title { display: -webkit-box; min-width: 0; overflow: hidden; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow-wrap: anywhere; margin: 0; font-size: 13px; font-weight: 500; line-height: 20px; color: var(--ui-ctc-strong); }
.ui-ctc__count { flex: none; margin-right: auto; white-space: nowrap; font-size: 12px; line-height: 16px; color: var(--ui-ctc-muted); font-variant-numeric: tabular-nums; }
/* Close: a ghost icon button */
.ui-ctc__icon-btn {
  display: grid;
  place-items: center;
  flex: none;
  width: 28px;
  height: 28px;
  border-radius: calc(var(--aui-radius-sm, 5px) + 1px);
  color: var(--ui-ctc-icon);
  transition: background-color 160ms ease, color 160ms ease;
}
.ui-ctc__icon-btn:hover { background: var(--ui-ctc-wash); color: var(--ui-ctc-ink); }

/* ---------- The conversation ---------- */
.ui-ctc__scroll {
  display: grid;
  gap: 16px;
  align-content: start;
  min-height: var(--ui-ctc-min-height, 0px);
  max-height: var(--ui-ctc-max-height, 340px);
  padding: 16px 16px 12px;
  overflow-y: auto;
  scrollbar-width: none;
  /* Soft edges at the top and towards the reply row, so nothing ends in a hard cut */
  -webkit-mask-image: linear-gradient(transparent, #000 12px, #000 calc(100% - 10px), transparent);
  mask-image: linear-gradient(transparent, #000 12px, #000 calc(100% - 10px), transparent);
}
.ui-ctc__scroll::-webkit-scrollbar { display: none; }
/* Each message builds up piece by piece: name row, text, status \u2013 the assistant's first reply a beat later */
.ui-ctc__msg { --ui-ctc-d: 0ms; min-width: 0; }
.ui-ctc__msg[data-delayed] { --ui-ctc-d: 700ms; }
.ui-ctc__msg > * { animation: ui-ctc-in 420ms var(--ui-ctc-ease) both; animation-delay: var(--ui-ctc-d); }
.ui-ctc__msg > :nth-child(2) { animation-delay: calc(var(--ui-ctc-d) + 80ms); }
.ui-ctc__msg > :nth-child(3) { animation-delay: calc(var(--ui-ctc-d) + 160ms); }
.ui-ctc__meta { display: flex; align-items: center; gap: 8px; min-width: 0; }
.ui-ctc__avatar {
  display: grid;
  place-items: center;
  flex: none;
  width: 20px;
  height: 20px;
  border-radius: 50%;
  object-fit: cover;
  overflow: hidden;
}
img.ui-ctc__avatar { box-shadow: 0 0 0 0.5px var(--ui-ctc-avatar-ring); }
.ui-ctc__avatar svg { width: 100%; height: 100%; }
.ui-ctc__avatar--initials { background: var(--ui-ctc-fill); font-size: 9px; font-weight: 500; line-height: 1; color: var(--ui-ctc-text); }
.ui-ctc__name { min-width: 0; overflow: hidden; font-size: 13px; font-weight: 500; line-height: 20px; white-space: nowrap; text-overflow: ellipsis; color: var(--ui-ctc-strong); }
.ui-ctc__time { flex: none; margin-left: auto; font-size: 12px; line-height: 16px; white-space: nowrap; color: var(--ui-ctc-faint); font-variant-numeric: tabular-nums; }
/* Text and status line up with the name, not the avatar */
.ui-ctc__text { margin: 4px 0 0 28px; font-size: 13px; line-height: 20px; overflow-wrap: anywhere; white-space: pre-line; text-align: start; color: var(--ui-ctc-ink); }
/* "/edit": a small gray tag */
.ui-ctc__command {
  display: inline-block;
  margin-right: 1px;
  padding: 0 5px;
  border-radius: var(--aui-radius-sm, 5px);
  background: var(--aui-subtle, var(--ui-ctc-fill));
  font-size: 12px;
  font-weight: 500;
  line-height: 18px;
  color: var(--ui-ctc-text);
}

/* Status: a ghost row \u2013 a green check, the line, and a chevron to fold the details open */
.ui-ctc__status { margin: 4px 0 0 22px; }
.ui-ctc__status-btn {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  max-width: 100%;
  height: 28px;
  padding: 0 4px 0 6px;
  border-radius: calc(var(--aui-radius-sm, 5px) + 1px);
  font-size: 13px;
  font-weight: 500;
  line-height: 20px;
  color: var(--ui-ctc-ink);
  transition: background-color 160ms ease;
}
.ui-ctc__status-btn:hover:not(:disabled) { background: var(--ui-ctc-wash); }
.ui-ctc__status-btn:disabled { cursor: default; }
.ui-ctc__status-text { min-width: 0; overflow: hidden; white-space: nowrap; text-overflow: ellipsis; }
.ui-ctc__check { width: 16px; height: 16px; fill: var(--ui-ctc-ok); }
.ui-ctc__chevron { display: grid; flex: none; color: var(--ui-ctc-icon); transition: transform 260ms var(--ui-ctc-ease), color 160ms ease; }
.ui-ctc__status-btn:hover .ui-ctc__chevron { color: var(--ui-ctc-ink); }
.ui-ctc__status-btn[aria-expanded="true"] .ui-ctc__chevron { transform: rotate(180deg); }
.ui-ctc__details {
  display: grid;
  grid-template-rows: 0fr;
  transition: grid-template-rows 320ms var(--ui-ctc-ease);
}
.ui-ctc__details[data-open] { grid-template-rows: 1fr; }
.ui-ctc__details ul {
  min-height: 0;
  overflow: hidden;
  margin: 0;
  padding: 0 0 0 28px;
  list-style: none;
}
.ui-ctc__details li {
  position: relative;
  margin-top: 4px;
  font-size: 13px;
  line-height: 20px;
  overflow-wrap: anywhere;
  text-align: start;
  color: var(--ui-ctc-text);
  /* Closing: lines fade out quickly while the box folds */
  opacity: 0;
  transform: translateY(-4px);
  transition: opacity 160ms ease, transform 220ms var(--ui-ctc-ease);
}
/* Opening: lines come in one after another */
.ui-ctc__details[data-open] li {
  opacity: 1;
  transform: none;
  transition-duration: 320ms, 420ms;
  transition-delay: calc(60ms + var(--i, 0) * 60ms);
}
/* Thin tree lines: each line gets its own corner \u2013 down on the axis of the check icon, then a rounded turn right */
.ui-ctc__details li:first-child { margin-top: 2px; }
.ui-ctc__details li::before {
  content: "";
  position: absolute;
  left: -14.5px;
  top: -3px;
  width: 9px;
  height: 13.5px;
  border-left: 1px solid var(--ui-ctc-tree);
  border-bottom: 1px solid var(--ui-ctc-tree);
  border-bottom-left-radius: 5px;
}
/* The first branch starts with a small gap under the check icon */
.ui-ctc__details li:first-child::before { top: -6px; height: 16.5px; }

/* "Thinking\u2026": a lighter band sweeps across the gray text */
.ui-ctc__thinking { position: relative; display: inline-block; color: var(--ui-ctc-muted); }
.ui-ctc__thinking::after {
  content: attr(data-text);
  content: attr(data-text) / "";
  position: absolute;
  inset: 0;
  white-space: nowrap;
  color: transparent;
  background: linear-gradient(90deg, transparent 38%, var(--ui-ctc-shine) 50%, transparent 62%) 100% 0 / 300% 100% no-repeat;
  -webkit-background-clip: text;
  background-clip: text;
  animation: ui-ctc-sweep 1.4s linear infinite;
  pointer-events: none;
}

/* ---------- Reply row: lies right in the card ---------- */
.ui-ctc__composer {
  flex: none;
  display: flex;
  align-items: center;
  gap: 8px;
  margin: 0;
  padding: 4px 10px 10px 16px;
}
.ui-ctc__input {
  flex: 1;
  min-width: 0;
  height: 28px;
  margin: 0;
  padding: 0;
  border: 0;
  outline: none;
  background: transparent;
  font: inherit;
  font-size: 13px;
  line-height: 20px;
  color: var(--ui-ctc-strong);
  caret-color: var(--ui-ctc-accent);
}
.ui-ctc__input::placeholder { color: var(--ui-ctc-faint); opacity: 1; }
/* Send: the dark chip \u2013 a quiet gray tile until there is something to send */
.ui-ctc__send {
  display: grid;
  place-items: center;
  flex: none;
  width: 28px;
  height: 28px;
  border-radius: calc(var(--aui-radius-sm, 5px) + 1px);
  background: var(--ui-ctc-solid);
  color: var(--ui-ctc-on-solid);
  transition: background-color 180ms ease, color 180ms ease, transform 160ms var(--ui-ctc-ease);
}
.ui-ctc__send:disabled { background: var(--ui-ctc-fill); color: var(--ui-ctc-faint); cursor: default; }
.ui-ctc__send:not(:disabled):active { transform: scale(0.94); }
.ui-ctc__send svg { width: 16px; height: 16px; fill: none; stroke: currentColor; stroke-width: 1.6; stroke-linecap: round; stroke-linejoin: round; }

@keyframes ui-ctc-in { from { opacity: 0; transform: translateY(4px); } }
@keyframes ui-ctc-sweep { from { background-position: 100% 0; } to { background-position: 0% 0; } }

/* Height changes glide instead of jumping */
.ui-ctc__morph { flex: none; overflow: hidden; }
.ui-ctc__morph[data-smooth] { transition: height 380ms var(--ui-ctc-ease); }

/* Narrow containers: a little less padding */
@container (max-width: 340px) {
  .ui-ctc__head { padding-left: 12px; }
  .ui-ctc__scroll { padding-left: 12px; padding-right: 12px; }
  .ui-ctc__composer { padding-left: 12px; }
}
/* Touch screens: taller hit targets */
@media (pointer: coarse) {
  .ui-ctc__icon-btn, .ui-ctc__send { width: 34px; height: 34px; }
  .ui-ctc__status-btn { height: 34px; }
  .ui-ctc__input { height: 34px; }
  .ui-ctc__details li:first-child::before { top: -9px; height: 19.5px; }
}
@media (prefers-reduced-motion: reduce) {
  .ui-ctc__msg > *, .ui-ctc__thinking::after { animation: none; }
  .ui-ctc__details, .ui-ctc__details li, .ui-ctc__chevron, .ui-ctc__morph[data-smooth] { transition: none; }
}

/* Text fields: no focus box while typing \u2013 also against global :focus-visible rules of the host page */
.ui-ctc input:not([type="checkbox"]):not([type="radio"]):focus-visible,
.ui-ctc textarea:focus-visible,
.ui-ctc [contenteditable]:focus-visible { outline: none; }

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-ctc {
  --ui-ctc-card: var(--aui-surface, #1c1c1e);
  --ui-ctc-strong: var(--aui-ink, #ffffff);
  --ui-ctc-ink: var(--aui-ink, rgba(255, 255, 255, 0.9));
  --ui-ctc-text: var(--aui-muted, rgba(255, 255, 255, 0.62));
  --ui-ctc-muted: var(--aui-muted, rgba(255, 255, 255, 0.46));
  --ui-ctc-faint: var(--aui-placeholder, rgba(255, 255, 255, 0.3));
  --ui-ctc-icon: var(--aui-muted, rgba(255, 255, 255, 0.5));
  --ui-ctc-line: var(--aui-border, rgba(255, 255, 255, 0.08));
  --ui-ctc-tree: rgba(255, 255, 255, 0.14);
  --ui-ctc-fill: rgba(255, 255, 255, 0.08);
  --ui-ctc-wash: var(--aui-subtle, rgba(255, 255, 255, 0.04));
  --ui-ctc-solid: var(--aui-primary, rgba(255, 255, 255, 0.92));
  --ui-ctc-on-solid: var(--aui-on-primary, #161618);
  --ui-ctc-accent: var(--aui-blue, #4fb0fe);
  --ui-ctc-ok: var(--aui-green, #5fc88a);
  --ui-ctc-shine: #ffffff;
  --ui-ctc-avatar-ring: rgba(255, 255, 255, 0.1);
  --ui-ctc-shadow: var(--aui-shadow-card, 0 0 0 0.5px var(--aui-border, rgba(255, 255, 255, 0.1)), 0 1px 2px 0 rgba(0, 0, 0, 0.4));
  --ui-ctc-focus: var(--aui-focus, rgba(77, 141, 255, 0.8));
}
`;var R0=N(D(),1);function Qs(){return(0,R0.jsx)(C0,{title:"Diskusi tiket",currentUser:{name:"Dina"},messages:[{id:"1",author:{name:"Ayu"},createdAt:Date.now(),text:"Catatan pelanggan sudah diperbarui."}]})}var B0=N(de(),1);var ze=N(de(),1),Ee=N(D(),1),i2=500,n2=10,r2=e=>e.key==="ContextMenu"||e.shiftKey&&e.key==="F10",o2='button, [href], input, select, textarea, summary, [tabindex]:not([tabindex="-1"])',Is=e=>!!e?.closest('input, textarea, select, [contenteditable=""], [contenteditable="true"]');function A0({children:e,items:t,title:a,"aria-label":i="Actions",disabled:n,onOpenChange:r,width:o,menuClassName:c}){let l=(0,ze.useId)(),u=(0,ze.useRef)(null),[d,g]=(0,ze.useState)(null),s=(0,ze.useRef)(0),p=(0,ze.useRef)(0),_=(0,ze.useRef)(null),x=(0,ze.useRef)(r);x.current=r;let E=w=>{let k=typeof t=="function"?t(w):t;return Array.isArray(k)?k.filter(Boolean):[]},f=(w,k,z,y)=>{if(n||!E(z).length)return!1;let T=document.activeElement,K=u.current,G=z.closest(o2),C=T&&K?.contains(T)?T:G&&K?.contains(G)?G:K&&K.tabIndex>=0?K:null;return g({x:w,y:k,target:z,back:C,keyboard:y,n:++s.current}),x.current?.(!0,z),!0},m=w=>{let k=d?.back??null;w==="now"&&k?.focus({preventScroll:!0}),g(null),x.current?.(!1,null),w===!0&&s2(k)};(0,ze.useEffect)(()=>()=>window.clearTimeout(_.current?.timer),[]);let h=()=>{window.clearTimeout(_.current?.timer),_.current=null};if(!(0,ze.isValidElement)(e))return(0,Ee.jsx)(Ee.Fragment,{children:e});let v=e.props,S=(w,k)=>v[w]?.(k),R=(w,k)=>z=>{S(w,z),z.defaultPrevented||k(z)},b=(0,ze.cloneElement)(e,{ref:w=>{u.current=w;let k=v.ref;typeof k=="function"?k(w):k&&(k.current=w)},style:n?v.style:{WebkitTouchCallout:"none",...v.style},onContextMenu:R("onContextMenu",w=>{if(Date.now()-p.current<600)return w.preventDefault();let k=w.target;if(n||Is(k))return;let z=!!_.current;h(),f(w.clientX,w.clientY,k,!1)&&(w.preventDefault(),z&&(p.current=Date.now()))}),onKeyDown:R("onKeyDown",w=>{if(!r2(w)||n)return;let k=w.target;if(Is(k))return;let z=k.getBoundingClientRect(),T=getComputedStyle(k).direction==="rtl"?z.right-Math.min(12,z.width/2):z.left+Math.min(12,z.width/2);f(T,z.top+Math.min(z.height,26),k,!0)&&(w.preventDefault(),p.current=Date.now())}),onPointerDown:R("onPointerDown",w=>{if(h(),w.pointerType!=="touch"||n||Is(w.target))return;let k=w.target,{clientX:z,clientY:y}=w;_.current={x:z,y,timer:window.setTimeout(()=>{_.current=null,f(z,y,k,!1)&&(p.current=Date.now())},i2)}}),onPointerMove:R("onPointerMove",w=>{let k=_.current;k&&Math.hypot(w.clientX-k.x,w.clientY-k.y)>n2&&h()}),onPointerUp:R("onPointerUp",h),onPointerCancel:R("onPointerCancel",h),onClickCapture:w=>{Date.now()-p.current<600&&(w.preventDefault(),w.stopPropagation()),S("onClickCapture",w)}}),M=d?E(d.target):[];return(0,Ee.jsxs)(Ee.Fragment,{children:[(0,Ee.jsx)("style",{href:"ui-context-menu-clean",precedence:"default",children:m2}),b,d&&M.length>0&&(0,Ee.jsx)(c2,{id:`${l}-menu`,at:d,items:M,title:a,label:i,width:o,className:c,onClose:m},d.n)]})}function c2({id:e,at:t,items:a,title:i,label:n,width:r,className:o,onClose:c}){let l=(0,ze.useRef)(null),u=(0,ze.useRef)(c);u.current=c;let d=`${e}-title`;(0,ze.useLayoutEffect)(()=>{let s=l.current;if(!s)return;L0(s);let p=getComputedStyle(t.target).direction==="rtl",_=()=>O0(s,new DOMRect(t.x,t.y,0,0),"bottom",p?"end":"start",0);_();let x=typeof ResizeObserver>"u"?null:new ResizeObserver(_);return x?.observe(s),()=>{x?.disconnect(),H0(s)}},[]),(0,ze.useEffect)(()=>{let s=l.current?.querySelector(":scope > .ui-ctxc__list");if(s){if(!t.keyboard)return s.focus({preventScroll:!0});fr(bo(s)[0]??s)}},[]),(0,ze.useEffect)(()=>{let s=E=>E instanceof Node&&!!l.current?.contains(E),p=E=>!s(E.target)&&u.current(!1),_=E=>{let f=E.target;s(f)||(f===document||f instanceof Node&&f.contains(t.target))&&u.current(!1)},x=()=>u.current(!1);return document.addEventListener("pointerdown",p,!0),window.addEventListener("scroll",_,!0),window.addEventListener("resize",x),window.addEventListener("blur",x),()=>{document.removeEventListener("pointerdown",p,!0),window.removeEventListener("scroll",_,!0),window.removeEventListener("resize",x),window.removeEventListener("blur",x)}},[]);let g=s=>s.stopPropagation();return(0,Ee.jsxs)("div",{ref:l,className:["ui-ctxc","ui-ctxc__panel",o].filter(Boolean).join(" "),popover:"manual",style:r!=null?{width:r,maxWidth:"calc(100vw - 16px)"}:void 0,onClick:g,onDoubleClick:g,onPointerDown:g,onMouseDown:g,onContextMenu:s=>{s.preventDefault(),s.stopPropagation()},children:[i&&(0,Ee.jsx)("span",{className:"ui-ctxc__title",id:d,children:i}),(0,Ee.jsx)(D0,{id:e,items:a,labelledBy:i?d:void 0,label:i?void 0:n,onPick:()=>c(!0),onClose:c})]})}function D0({id:e,items:t,empty:a,labelledBy:i,label:n,onPick:r,onClose:o,onBack:c}){let l=(0,ze.useId)(),u=(0,ze.useRef)(null),[d,g]=(0,ze.useState)(null),[s,p]=(0,ze.useState)(null),_=(0,ze.useRef)(0),x=(0,ze.useRef)(null),E=(0,ze.useRef)({text:"",at:0});(0,ze.useEffect)(()=>()=>window.clearTimeout(_.current),[]);let f=()=>{window.clearTimeout(_.current),x.current=null},m=(y,T,K)=>{window.clearTimeout(_.current),x.current=K,_.current=window.setTimeout(()=>{x.current=null,y()},T)},h=y=>u.current?.querySelector(`:scope > [data-index="${y}"]`)??null,v=(y,T)=>{f(),p(K=>K?.index===y?T?{index:y,focus:T}:K:{index:y,focus:T}),T&&s?.index===y&&fr(bo(document.getElementById(`${l}-sub`)?.querySelector(".ui-ctxc__list")??null)[0])},S=()=>{let y=s?.index;p(null),y!=null&&fr(h(y))},R=(y,T)=>{let K=t[y];if(!(!K||K.disabled)){if(K.submenu){!T&&s?.index===y&&!s.focus?p(null):v(y,T);return}K.onSelect?.(),K.keepOpen||r()}},b=y=>{let T=Date.now();E.current.text=T-E.current.at>700?y:E.current.text+y,E.current.at=T;let K=E.current.text.toLowerCase(),G=bo(u.current),C=G.indexOf(document.activeElement),A=K.length===1?C+1:Math.max(C,0);for(let H=0;H<G.length;H++){let L=G[(A+H)%G.length];if((t[Number(L.dataset.index)]?.label??"").toLowerCase().startsWith(K))return fr(L)}},M=y=>{let T=bo(u.current),K=T.indexOf(document.activeElement),G=K>=0?Number(T[K].dataset.index):-1,C=G>=0?t[G]:void 0,A=()=>{y.preventDefault(),y.stopPropagation()},H=L=>{A(),s&&p(null),T.length&&fr(T[(L+T.length)%T.length])};switch(y.key){case"ArrowDown":return H(K+1);case"ArrowUp":return H(K<0?-1:K-1);case"Home":case"PageUp":return H(0);case"End":case"PageDown":return H(-1);case"ArrowRight":C?.submenu&&(A(),v(G,!0));return;case"ArrowLeft":c&&(A(),c());return;case"Escape":return A(),c?c():o("now");case"Enter":case" ":return A(),y.key===" "&&Date.now()-E.current.at<700?b(" "):R(G,!0);case"Tab":return o("now");default:y.key.length===1&&!y.metaKey&&!y.ctrlKey&&!y.altKey&&(A(),b(y.key))}},w=y=>{let T=y.target;if(T===u.current||T.parentElement!==u.current)return g(null);g({top:T.offsetTop,height:T.offsetHeight,danger:T.hasAttribute("data-danger")})},k=y=>{let T=y.relatedTarget;(!T||T.parentElement!==u.current)&&g(null)},z=s?t[s.index]?.submenu:void 0;return(0,Ee.jsxs)(Ee.Fragment,{children:[(0,Ee.jsxs)("div",{ref:u,id:e,className:"ui-ctxc__list",role:"menu","aria-orientation":"vertical","aria-labelledby":i,"aria-label":n,tabIndex:-1,onKeyDown:M,onFocus:w,onBlur:k,onPointerLeave:()=>{f(),u.current?.contains(document.activeElement)&&document.activeElement!==u.current&&u.current?.focus({preventScroll:!0})},children:[d&&(0,Ee.jsx)("span",{className:"ui-ctxc__glow","aria-hidden":"true","data-danger":d.danger||void 0,style:{transform:`translateY(${d.top}px)`,height:d.height}}),t.length===0&&(0,Ee.jsx)("span",{className:"ui-ctxc__empty",children:a}),t.map((y,T)=>{let K=y.checked!==void 0&&!y.submenu,G=K?y.type==="checkbox"?"menuitemcheckbox":"menuitemradio":"menuitem",C=s?.index===T;return(0,Ee.jsxs)(ze.Fragment,{children:[y.divider&&T>0&&(0,Ee.jsx)("span",{className:"ui-ctxc__sep",role:"separator"}),(0,Ee.jsxs)("div",{className:"ui-ctxc__item",role:G,tabIndex:-1,"data-index":T,"aria-checked":K?!!y.checked:void 0,"aria-disabled":y.disabled||void 0,"aria-haspopup":y.submenu?"menu":void 0,"aria-expanded":y.submenu?C:void 0,"aria-controls":y.submenu&&C?`${l}-sub-list`:void 0,"data-danger":y.danger||void 0,"data-rich":y.description?"":void 0,"data-open":C||void 0,onPointerDown:A=>A.preventDefault(),onPointerMove:A=>{let H=A.currentTarget;if(y.disabled){document.activeElement!==u.current&&u.current?.focus({preventScroll:!0});return}document.activeElement!==H&&H.focus({preventScroll:!0}),y.submenu?C?f():x.current!==T&&m(()=>v(T,!1),90,T):s?x.current!==-1&&m(()=>p(null),220,-1):f()},onClick:A=>R(T,A.detail===0),children:[(y.logo||y.icon)&&(0,Ee.jsx)("span",{className:"ui-ctxc__icon","data-logo":y.logo?"":void 0,"aria-hidden":"true",children:y.logo??(0,Ee.jsx)(d2,{icon:y.icon})}),(0,Ee.jsxs)("span",{className:"ui-ctxc__label",children:[(0,Ee.jsx)("span",{className:"ui-ctxc__text",title:y.label,children:y.label}),y.description&&(0,Ee.jsx)("span",{className:"ui-ctxc__desc",title:y.description,children:y.description})]}),y.shortcut&&(0,Ee.jsx)("kbd",{className:"ui-ctxc__kbd",children:y.shortcut}),y.submenu&&(0,Ee.jsx)("span",{className:"ui-ctxc__more","aria-hidden":"true",children:(0,Ee.jsx)(p2,{})}),K&&(0,Ee.jsx)("span",{className:"ui-ctxc__check","aria-hidden":"true",children:y.checked&&(0,Ee.jsx)(f2,{})})]})]},`${T}-${y.label}`)})]}),s&&z&&(0,Ee.jsx)(l2,{id:`${l}-sub`,listId:`${l}-sub-list`,row:()=>h(s.index),items:z,focus:s.focus,label:t[s.index]?.label,onEnter:()=>f(),onBack:S,onPick:r,onClose:o})]})}function l2({id:e,listId:t,row:a,items:i,focus:n,label:r,onEnter:o,onBack:c,onPick:l,onClose:u}){let d=(0,ze.useRef)(null);return(0,ze.useLayoutEffect)(()=>{let g=d.current;if(!g)return;L0(g);let s=()=>{let p=a()?.getBoundingClientRect();p&&O0(g,new DOMRect(p.left-4,p.top-4,p.width+8,p.height+8),"right","start",4)};return s(),window.addEventListener("resize",s),window.addEventListener("scroll",s,!0),()=>{window.removeEventListener("resize",s),window.removeEventListener("scroll",s,!0),H0(g)}},[]),(0,ze.useEffect)(()=>{n&&fr(bo(d.current?.querySelector(".ui-ctxc__list")??null)[0])},[n]),(0,Ee.jsx)("div",{ref:d,id:e,className:"ui-ctxc__panel","data-sub":"",popover:"manual",onPointerEnter:o,children:(0,Ee.jsx)(D0,{id:t,items:i,label:r,onPick:l,onClose:u,onBack:c})})}var bo=e=>e?[...e.querySelectorAll(':scope > [role^="menuitem"]:not([aria-disabled="true"])')]:[];function fr(e){e&&(e.focus({preventScroll:!0}),e.scrollIntoView?.({block:"nearest"}))}var s2=e=>window.setTimeout(()=>{let t=document.activeElement;e?.isConnected&&(!t||t===document.body)&&e.focus({preventScroll:!0})});function L0(e){"showPopover"in e&&!e.matches(":popover-open")&&e.showPopover()}function H0(e){"hidePopover"in e&&e.isConnected&&e.matches(":popover-open")&&e.hidePopover()}function O0(e,t,a,i,n){let o=document.documentElement.clientWidth||window.innerWidth,c=window.innerHeight;e.style.maxHeight="";let l=e.offsetWidth,u=e.offsetHeight,d={bottom:c-t.bottom-n-8,top:t.top-n-8,right:o-t.right-n-8,left:t.left-n-8},g={top:"bottom",bottom:"top",left:"right",right:"left"},s=a,p=i,_,x,E=s==="top"||s==="bottom";if(d[s]<(E?u:l)&&d[g[s]]>d[s]&&(s=g[s]),!E&&d[s]<l)s="bottom",_=t.bottom-2,x=Math.min(Math.max(8,t.left+16),o-8-l),e.style.maxHeight=`${Math.max(120,c-_-8)}px`;else if(s==="top"||s==="bottom"){let f=Math.min(u,Math.max(120,d[s]));_=s==="bottom"?t.bottom+n:t.top-n-f,x=p==="start"?t.left:t.right-l,p==="start"&&x+l>o-8&&t.right-l>=8?(p="end",x=t.right-l):p==="end"&&x<8&&t.left+l<=o-8&&(p="start",x=t.left),x=Math.min(Math.max(8,x),o-8-l),u>f&&(e.style.maxHeight=`${f}px`)}else x=s==="right"?t.right+n:t.left-n-l,_=p==="start"?t.top:t.bottom-u,_+u>c-8&&(_=Math.max(8,c-8-u)),_<8&&(_=8),u>c-16&&(e.style.maxHeight=`${c-16}px`);e.style.top=`${Math.round(_)}px`,e.style.left=`${Math.round(x)}px`,e.dataset.side=s,e.dataset.align=p}var u2=e=>Array.isArray(e)&&e.length>0&&e.every(t=>Array.isArray(t)&&typeof t[0]=="string");function d2({icon:e}){return u2(e)?(0,Ee.jsx)("svg",{viewBox:"0 0 24 24",fill:"none",focusable:"false",children:e.map(([t,{key:a,...i}],n)=>(0,ze.createElement)(t,{...i,key:String(a??n)}))}):(0,Ee.jsx)(Ee.Fragment,{children:e})}function p2(){return(0,Ee.jsx)("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:(0,Ee.jsx)("path",{d:"M9 6s6 4.42 6 6-6 6-6 6"})})}function f2(){return(0,Ee.jsx)("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.8",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:(0,Ee.jsx)("path",{className:"ui-ctxc__tick",d:"M5 14 8.5 17.5 19 6.5",pathLength:1})})}var m2=`
/* Colors and motion as variables \u2013 override them on .ui-ctxc (see Theming in the docs) */
.ui-ctxc {
  --ui-ctxc-surface: var(--aui-overlay, var(--aui-surface, #ffffff));
  --ui-ctxc-ink: var(--aui-ink, rgba(0, 0, 0, 0.88));
  --ui-ctxc-text: var(--aui-muted, rgba(0, 0, 0, 0.61));
  --ui-ctxc-icon: var(--aui-muted, rgba(0, 0, 0, 0.45));
  --ui-ctxc-faint: var(--aui-placeholder, rgba(0, 0, 0, 0.27));
  --ui-ctxc-line: var(--aui-border, rgba(0, 0, 0, 0.06));
  --ui-ctxc-glow: rgba(0, 0, 0, 0.035);
  --ui-ctxc-danger: var(--aui-red, #f04438);
  --ui-ctxc-danger-glow: color-mix(in srgb, var(--aui-red, #f04438) 8%, transparent);
  --ui-ctxc-shadow: var(--aui-shadow-popover, 0 0 0 0.5px var(--aui-border-strong, rgba(0, 0, 0, 0.1)), 0 12px 32px -8px rgba(0, 0, 0, 0.16));
  --ui-ctxc-focus: var(--aui-focus, rgba(0, 96, 226, 0.7));
  --ui-ctxc-ease: var(--aui-ease, cubic-bezier(0.22, 1, 0.36, 1));
  --ui-ctxc-radius: calc(var(--aui-radius-lg, 10px) + 2px);
  --ui-ctxc-row-radius: calc(var(--aui-radius-sm, 5px) + 3px);
}

/* The menu: a white card in the top layer, a 0.5px edge and a soft drop */
.ui-ctxc__panel {
  position: fixed;
  inset: auto;
  z-index: 1000;
  display: flex;
  flex-direction: column;
  box-sizing: border-box;
  min-width: 168px;
  /* Fits its content up to 320px \u2013 long items shorten with \u2026 (full text on hover) instead of stretching it; the width prop lifts the cap */
  max-width: min(320px, calc(100vw - 16px));
  max-height: calc(100vh - 16px);
  margin: 0;
  padding: 4px;
  border: 0;
  border-radius: var(--ui-ctxc-radius);
  background: var(--ui-ctxc-surface);
  box-shadow: var(--ui-ctxc-shadow);
  color: var(--ui-ctxc-ink);
  font-family: var(--aui-font, "Inter", "InterVariable", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif);
  font-size: 13px;
  line-height: 20px;
  font-weight: 400;
  text-align: start;
  overflow: visible;
  -webkit-font-smoothing: antialiased;
  transform-origin: top left;
  animation: ui-ctxc-in 220ms var(--ui-ctxc-ease) both;
}
.ui-ctxc__panel::backdrop { display: none; }
.ui-ctxc__panel[data-align="end"] { transform-origin: top right; }
.ui-ctxc__panel[data-side="top"] { transform-origin: bottom left; animation-name: ui-ctxc-in-up; }
.ui-ctxc__panel[data-side="top"][data-align="end"] { transform-origin: bottom right; }
.ui-ctxc__panel[data-side="right"] { transform-origin: top left; animation-name: ui-ctxc-in-side; animation-duration: 160ms; }
.ui-ctxc__panel[data-side="left"] { transform-origin: top right; animation-name: ui-ctxc-in-side; animation-duration: 160ms; }

.ui-ctxc__title { display: block; flex: none; padding: 6px 10px 4px; font-size: 12px; line-height: 16px; font-weight: 500; color: var(--ui-ctxc-faint); }

/* The rows; a long menu scrolls inside the card */
.ui-ctxc__list {
  position: relative;
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  align-content: start;
  gap: 1px;
  flex: 1 1 auto;
  min-height: 0;
  overflow-y: auto;
  overscroll-behavior: contain;
  scrollbar-width: thin;
}
.ui-ctxc__list:focus { outline: none; }

/* One soft highlight that glides between the rows */
.ui-ctxc__glow {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  border-radius: var(--ui-ctxc-row-radius);
  background: var(--ui-ctxc-glow);
  pointer-events: none;
  transition: transform 180ms var(--ui-ctxc-ease), height 180ms var(--ui-ctxc-ease), background-color 120ms ease;
}
.ui-ctxc__glow[data-danger] { background: var(--ui-ctxc-danger-glow); }

.ui-ctxc__item {
  position: relative;
  display: flex;
  align-items: center;
  gap: 9px;
  box-sizing: border-box;
  min-width: 0;
  min-height: 32px;
  padding: 0 10px;
  border-radius: var(--ui-ctxc-row-radius);
  color: var(--ui-ctxc-text);
  white-space: nowrap;
  cursor: pointer;
  user-select: none;
  -webkit-tap-highlight-color: transparent;
  transition: color 120ms ease;
}
.ui-ctxc__item[data-rich] { min-height: 44px; padding: 6px 10px; }
.ui-ctxc__item:focus { outline: none; color: var(--ui-ctxc-ink); }
.ui-ctxc__item:focus-visible { outline: 2px solid var(--ui-ctxc-focus); outline-offset: -2px; }
/* The item whose submenu is open keeps a highlight while the focus is in the submenu */
.ui-ctxc__item[data-open] { color: var(--ui-ctxc-ink); }
.ui-ctxc__item[data-open]:not(:focus) { background: var(--ui-ctxc-glow); }
.ui-ctxc__item[aria-checked="true"] { color: var(--ui-ctxc-ink); font-weight: 500; }
.ui-ctxc__item[data-danger], .ui-ctxc__item[data-danger]:focus { color: var(--ui-ctxc-danger); }
.ui-ctxc__item[aria-disabled="true"] { color: var(--ui-ctxc-faint); cursor: default; }

.ui-ctxc__icon { display: grid; flex: none; place-items: center; width: 16px; height: 16px; color: var(--ui-ctxc-icon); transition: color 120ms ease; }
.ui-ctxc__icon > svg { display: block; width: 15px; height: 15px; }
.ui-ctxc__icon[data-logo] > svg, .ui-ctxc__icon[data-logo] > img { width: 14px; height: 14px; }
.ui-ctxc__item:focus .ui-ctxc__icon:not([data-logo]), .ui-ctxc__item[data-open] .ui-ctxc__icon:not([data-logo]) { color: var(--ui-ctxc-ink); }
.ui-ctxc__item[data-danger] .ui-ctxc__icon { color: var(--ui-ctxc-danger); }
.ui-ctxc__item[aria-disabled="true"] .ui-ctxc__icon { opacity: 0.5; color: var(--ui-ctxc-icon); }

/* Long names stay on one line \u2013 the full name on hover */
.ui-ctxc__label { display: grid; flex: 1; gap: 1px; min-width: 0; }
.ui-ctxc__text, .ui-ctxc__desc { overflow: hidden; white-space: nowrap; text-overflow: ellipsis; }
.ui-ctxc__desc { font-size: 12px; line-height: 16px; font-weight: 400; color: var(--ui-ctxc-faint); }

.ui-ctxc__kbd { flex: none; padding-left: 16px; font: inherit; font-size: 12px; font-weight: 400; letter-spacing: 0.04em; color: var(--ui-ctxc-faint); }
.ui-ctxc__more, .ui-ctxc__check { display: grid; flex: none; place-items: center; width: 14px; height: 14px; }
.ui-ctxc__more { color: var(--ui-ctxc-faint); }
.ui-ctxc__check { color: var(--ui-ctxc-ink); }
.ui-ctxc__more > svg, .ui-ctxc__check > svg { display: block; width: 14px; height: 14px; }
.ui-ctxc__tick { stroke-dasharray: 1; animation: ui-ctxc-draw 280ms 40ms var(--ui-ctxc-ease) both; }

.ui-ctxc__sep { display: block; height: 1px; margin: 4px 6px; background: var(--ui-ctxc-line); }
.ui-ctxc__empty { display: block; padding: 6px 8px; color: var(--ui-ctxc-faint); }

@keyframes ui-ctxc-in { from { opacity: 0; transform: scale(0.96) translateY(-4px); } }
@keyframes ui-ctxc-in-up { from { opacity: 0; transform: scale(0.96) translateY(4px); } }
@keyframes ui-ctxc-in-side { from { opacity: 0; transform: scale(0.98); } }
@keyframes ui-ctxc-draw { from { stroke-dashoffset: 1; } to { stroke-dashoffset: 0; } }

/* Touch screens: rows a finger can hit */
@media (pointer: coarse) {
  .ui-ctxc__item { min-height: 40px; }
  .ui-ctxc__item[data-rich] { min-height: 48px; }
}

@media (prefers-reduced-motion: reduce) {
  .ui-ctxc__panel, .ui-ctxc__tick { animation-duration: 1ms; }
  .ui-ctxc__glow, .ui-ctxc__item, .ui-ctxc__icon { transition-duration: 1ms; }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-ctxc {
  --ui-ctxc-surface: var(--aui-overlay, var(--aui-surface, #1b1b1e));
  --ui-ctxc-ink: var(--aui-ink, rgba(255, 255, 255, 0.9));
  --ui-ctxc-text: var(--aui-muted, rgba(255, 255, 255, 0.62));
  --ui-ctxc-icon: var(--aui-muted, rgba(255, 255, 255, 0.45));
  --ui-ctxc-faint: var(--aui-placeholder, rgba(255, 255, 255, 0.28));
  --ui-ctxc-line: var(--aui-border, rgba(255, 255, 255, 0.08));
  --ui-ctxc-glow: rgba(255, 255, 255, 0.06);
  --ui-ctxc-danger: var(--aui-red, #ff6b5f);
  --ui-ctxc-danger-glow: color-mix(in srgb, var(--aui-red, #ff6b5f) 14%, transparent);
  --ui-ctxc-shadow: var(--aui-shadow-popover, 0 0 0 0.5px var(--aui-border-strong, rgba(255, 255, 255, 0.14)), 0 12px 32px -8px rgba(0, 0, 0, 0.6));
  --ui-ctxc-focus: var(--aui-focus, rgba(77, 141, 255, 0.8));
  color-scheme: dark;
}
`;var Un=N(D(),1);function Ws(){let[e,t]=(0,B0.useState)("");return(0,Un.jsxs)("div",{style:{textAlign:"center"},children:[(0,Un.jsx)(A0,{items:[{label:"Tandai sebagai favorit",onSelect:()=>t("Folder ditandai sebagai favorit.")},{label:"Arsipkan",onSelect:()=>t("Folder diarsipkan.")}],children:(0,Un.jsx)(ga,{variant:"secondary","aria-describedby":"context-menu-hint",children:"Folder Operasional"})}),(0,Un.jsx)("p",{id:"context-menu-hint",style:{margin:"10px 0 0",fontSize:12},children:"Klik kanan atau tekan Shift + F10."}),(0,Un.jsx)("p",{role:"status",style:{minHeight:"1.5em",margin:"8px 0 0",fontSize:12},children:e})]})}var Nt=N(de(),1),Se=N(D(),1),vo=e=>e instanceof Date&&!Number.isNaN(e.getTime()),qn=e=>new Date(e.getFullYear(),e.getMonth(),e.getDate()),Wi=(e,t)=>new Date(e.getFullYear(),e.getMonth(),e.getDate()+t),gr=e=>new Date(e.getFullYear(),e.getMonth(),1),g2=(e,t)=>new Date(e,t+1,0).getDate(),Js=(e,t)=>new Date(e.getFullYear(),e.getMonth()+t,Math.min(e.getDate(),g2(e.getFullYear(),e.getMonth()+t))),mr=(e,t)=>!!e&&!!t&&e.getTime()===t.getTime(),Fs=(e,t)=>e.getFullYear()===t.getFullYear()&&e.getMonth()===t.getMonth(),eu=(e,t,a)=>t&&e<t?t:a&&e>a?a:e,U0=e=>String(e).padStart(2,"0"),h2=e=>`${String(e.getFullYear()).padStart(4,"0")}-${U0(e.getMonth()+1)}-${U0(e.getDate())}`;function b2(e,t){let a=gr(e),i=Wi(a,-((a.getDay()-t+7)%7));return Array.from({length:6},(n,r)=>Array.from({length:7},(o,c)=>Wi(i,r*7+c)))}function v2(e){if(e)try{return Intl.getCanonicalLocales(e)[0]}catch{return}}var x2=new Set(["US","CA","MX","BR","JP","KR","TW","HK","IL","PH","IN","ZA","SA","PE","CO","VE","GT","PR"]);function _2(e){try{let t=new Intl.Locale(e??new Intl.DateTimeFormat().resolvedOptions().locale),a=t.getWeekInfo?.()??t.weekInfo;if(a&&a.firstDay>=1&&a.firstDay<=7)return a.firstDay%7;let i=t.maximize().region;return i&&x2.has(i)?0:1}catch{return 1}}function j0({value:e,defaultValue:t=null,onChange:a,min:i,max:n,isDateDisabled:r,locale:o,weekStartsOn:c,placeholder:l="Pick a date",label:u,hint:d,error:g,optional:s=!1,size:p="md",disabled:_=!1,name:x,required:E,today:f,defaultOpen:m=!1,id:h,className:v,"aria-label":S,ref:R}){let b=(0,Nt.useId)(),M=h??`${b}-trigger`,w=`${b}-panel`,k=`${b}-label`,z=`${b}-title`,y=`${b}-message`,T=v2(o),K=(0,Nt.useMemo)(()=>{let V=ne=>new Intl.DateTimeFormat(T,{...ne,calendar:"gregory"});return{value:V({weekday:"short",month:"short",day:"numeric",year:"numeric"}),month:V({month:"long",year:"numeric"}),long:V({weekday:"long",month:"long",day:"numeric",year:"numeric"}),day:ne=>V({day:"numeric"}).formatToParts(ne).find(pe=>pe.type==="day")?.value??String(ne.getDate()),wdShort:V({weekday:"short"}),wdNarrow:V({weekday:"narrow"}),wdLong:V({weekday:"long"})}},[T]),G=c!=null&&c>=0&&c<=6?Math.floor(c):_2(T),C=vo(f)?qn(f).getTime():void 0,A=(0,Nt.useMemo)(()=>C!=null?new Date(C):qn(new Date),[C]),H=vo(i)?qn(i):void 0,L=vo(n)&&(!H||qn(n)>=H)?qn(n):void 0,I=V=>!!H&&V<H||!!L&&V>L||!!r?.(V),[O,q]=(0,Nt.useState)(()=>vo(t)?qn(t):null),Y=e!==void 0?vo(e)?qn(e):null:O,Z=()=>eu(Y??A,H,L),[X,j]=(0,Nt.useState)(m&&!_),[B,P]=(0,Nt.useState)(Z),[$,J]=(0,Nt.useState)(()=>gr(Z())),[ee,ge]=(0,Nt.useState)(1),$e=(0,Nt.useRef)(null),ye=(0,Nt.useRef)(null),U=(0,Nt.useRef)(!1),te=!!g,oe=Hc(g)?g:Hc(d)?d:null,Ne=y2.includes(p)?p:"md",Et=()=>{if(_)return;let V=Z();P(V),J(gr(V)),U.current=!0,j(!0)},De=(V=!0)=>{j(!1),U.current=!1,V&&$e.current?.focus({preventScroll:!0})},Le=V=>{I(V)||(e===void 0&&q(V),mr(V,Y)||a?.(V),De())},qt=V=>{let ne=gr(V);ne.getTime()!==$.getTime()&&(ge(ne>$?1:-1),J(ne))},St=V=>{U.current=!1;let ne=new Date($.getFullYear(),$.getMonth()+V,1);P(eu(Js(B,V),H,L)),ge(V>0?1:-1),J(ne)},ce=!H||gr(H)<$,it=!L||gr(L)>$;(0,Nt.useLayoutEffect)(()=>{let V=ye.current;if(!X||!V)return;"showPopover"in V&&!V.matches(":popover-open")&&V.showPopover();let ne=()=>{let pe=$e.current;pe&&w2(V,pe)};return ne(),window.addEventListener("resize",ne),window.addEventListener("scroll",ne,!0),()=>{window.removeEventListener("resize",ne),window.removeEventListener("scroll",ne,!0),"hidePopover"in V&&V.isConnected&&V.matches(":popover-open")&&V.hidePopover()}},[X]),(0,Nt.useLayoutEffect)(()=>{!X||!U.current||ye.current?.querySelector(`[data-day="${B.getTime()}"]`)?.focus({preventScroll:!0})},[X,B,$]),(0,Nt.useEffect)(()=>{if(!X)return;let V=ne=>{let pe=ne.target;$e.current?.contains(pe)||ye.current?.contains(pe)||De(!1)};return document.addEventListener("pointerdown",V,!0),()=>document.removeEventListener("pointerdown",V,!0)},[X]);let pa=V=>{let pe=getComputedStyle(V.currentTarget).direction==="rtl"?-1:1,W=null;switch(V.key){case"ArrowLeft":W=Wi(B,-pe);break;case"ArrowRight":W=Wi(B,pe);break;case"ArrowUp":W=Wi(B,-7);break;case"ArrowDown":W=Wi(B,7);break;case"PageUp":W=Js(B,V.shiftKey?-12:-1);break;case"PageDown":W=Js(B,V.shiftKey?12:1);break;case"Home":W=Wi(B,-((B.getDay()-G+7)%7));break;case"End":W=Wi(B,6-(B.getDay()-G+7)%7);break;case"Enter":case" ":V.preventDefault(),Le(B);return;default:return}V.preventDefault(),W=eu(W,H,L),U.current=!0,P(W),qt(W)},Ha=b2($,G),Oa=Ha.flat(),ae=Oa.some(V=>mr(V,B))?B:Oa.find(V=>Fs(V,$)&&!I(V))??Oa.find(V=>Fs(V,$)),F=Ha[0].map(V=>{let ne=K.wdShort.format(V).replace(/\.$/,""),pe=/^\p{Script=Latin}/u.test(ne)?ne.slice(0,2):ne.length>3?K.wdNarrow.format(V):ne;return{key:V.getDay(),text:pe,long:K.wdLong.format(V)}});return(0,Se.jsxs)("div",{className:["ui-dpkc",v].filter(Boolean).join(" "),"data-size":Ne,"data-open":X||void 0,"data-invalid":te||void 0,"data-disabled":_||void 0,children:[(0,Se.jsx)("style",{href:"ui-date-picker-clean",precedence:"default",children:S2}),u!=null&&(0,Se.jsxs)("div",{className:"ui-dpkc__head",children:[(0,Se.jsx)("label",{className:"ui-dpkc__label",id:k,htmlFor:M,children:u}),s&&(0,Se.jsx)("span",{className:"ui-dpkc__optional",children:"Optional"})]}),(0,Se.jsxs)("button",{ref:V=>{$e.current=V,typeof R=="function"?R(V):R&&(R.current=V)},id:M,type:"button",className:"ui-dpkc__trigger","aria-haspopup":"dialog","aria-expanded":X,"aria-controls":X?w:void 0,"aria-label":S?`${S}, ${Y?K.long.format(Y):l}`:void 0,"aria-labelledby":S?void 0:u!=null?`${k} ${M}`:void 0,"aria-describedby":oe?y:void 0,"aria-invalid":te||void 0,"aria-required":E||void 0,disabled:_,onClick:()=>X?De():Et(),onKeyDown:V=>{!X&&(V.key==="ArrowDown"||V.key==="ArrowUp")?(V.preventDefault(),Et()):X&&V.key==="Escape"&&(V.preventDefault(),De())},children:[(0,Se.jsx)("span",{className:"ui-dpkc__icon","aria-hidden":"true",children:(0,Se.jsx)(k2,{})}),(0,Se.jsx)("span",{className:"ui-dpkc__value","data-empty":Y?void 0:"",children:Y?K.value.format(Y):l},Y?Y.getTime():"empty"),(0,Se.jsx)("span",{className:"ui-dpkc__chevron","aria-hidden":"true",children:(0,Se.jsx)(E2,{})})]}),x&&(0,Se.jsx)("input",{type:"hidden",name:x,value:Y?h2(Y):""}),X&&(0,Se.jsxs)("div",{ref:ye,id:w,className:"ui-dpkc__panel",role:"dialog","aria-modal":"false","aria-labelledby":z,popover:"manual",onKeyDown:V=>{V.key==="Escape"&&(V.preventDefault(),V.stopPropagation(),De())},onBlur:V=>{let ne=V.relatedTarget;ne&&!ye.current?.contains(ne)&&!$e.current?.contains(ne)&&De(!1)},children:[(0,Se.jsxs)("div",{className:"ui-dpkc__nav",children:[(0,Se.jsx)("button",{type:"button",className:"ui-dpkc__arrow","aria-label":"Previous month",disabled:!ce,onClick:()=>St(-1),children:(0,Se.jsx)(q0,{d:"M15 6C15 6 9 10.42 9 12C9 13.58 15 18 15 18"})}),(0,Se.jsx)("div",{className:"ui-dpkc__title",id:z,"aria-live":"polite",children:(0,Se.jsx)("span",{"data-dir":ee,children:K.month.format($)},$.getTime())}),(0,Se.jsx)("button",{type:"button",className:"ui-dpkc__arrow","aria-label":"Next month",disabled:!it,onClick:()=>St(1),children:(0,Se.jsx)(q0,{d:"M9 6C9 6 15 10.42 15 12C15 13.58 9 18 9 18"})})]}),(0,Se.jsxs)("div",{role:"grid","aria-labelledby":z,className:"ui-dpkc__grid",onKeyDown:pa,onPointerDown:()=>U.current=!1,children:[(0,Se.jsx)("div",{role:"row",className:"ui-dpkc__weekdays",children:F.map(V=>(0,Se.jsx)("span",{role:"columnheader","aria-label":V.long,className:"ui-dpkc__weekday",children:(0,Se.jsx)("abbr",{title:V.long,children:V.text})},V.key))}),(0,Se.jsx)("div",{className:"ui-dpkc__weeks","data-dir":ee,children:Ha.map((V,ne)=>(0,Se.jsx)("div",{role:"row",className:"ui-dpkc__week",children:V.map(pe=>{let W=mr(pe,Y),ue=I(pe);return(0,Se.jsx)("span",{role:"gridcell","aria-selected":W,className:"ui-dpkc__cell",children:(0,Se.jsx)("button",{type:"button",className:"ui-dpkc__day","data-day":pe.getTime(),"data-outside":!Fs(pe,$)||void 0,"data-chosen":W||void 0,tabIndex:mr(pe,ae)?0:-1,"aria-label":K.long.format(pe),"aria-current":mr(pe,A)?"date":void 0,"aria-disabled":ue||void 0,onClick:()=>Le(pe),onFocus:()=>mr(pe,B)||P(pe),children:K.day(pe)})},pe.getTime())})},ne))},$.getTime())]})]}),oe&&(0,Se.jsx)("p",{className:"ui-dpkc__message",id:y,"aria-live":Hc(g)?"polite":void 0,children:oe},Hc(g)?"error":"hint")]})}var y2=["sm","md","lg"],Hc=e=>e!=null&&typeof e!="boolean"&&e!=="";function w2(e,t){let a=t.getBoundingClientRect(),i=6,n=8,r=document.documentElement.clientWidth||window.innerWidth,o=window.innerHeight,c=e.offsetWidth,l=e.offsetHeight,u=o-a.bottom-i-n,d=a.top-i-n,g=u<l&&d>u,s=getComputedStyle(t).direction==="rtl",p=Math.min(Math.max(n,s?a.right-c:a.left),Math.max(n,r-n-c)),_=g?Math.max(n,a.top-i-l):a.bottom+i;e.style.left=`${Math.round(p)}px`,e.style.top=`${Math.round(_)}px`,e.toggleAttribute("data-up",g)}function k2(){return(0,Se.jsxs)("svg",{viewBox:"0 0 24 24",width:"16",height:"16",fill:"none",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:[(0,Se.jsx)("path",{d:"M16 2V6M8 2V6"}),(0,Se.jsx)("path",{d:"M13 4H11C7.23 4 5.34 4 4.17 5.17C3 6.34 3 8.23 3 12V14C3 17.77 3 19.66 4.17 20.83C5.34 22 7.23 22 11 22H13C16.77 22 18.66 22 19.83 20.83C21 19.66 21 17.77 21 14V12C21 8.23 21 6.34 19.83 5.17C18.66 4 16.77 4 13 4Z"}),(0,Se.jsx)("path",{d:"M3 10H21"}),(0,Se.jsx)("path",{d:"M12 14H12.01M12 18H12.01M7.5 14H7.51M7.5 18H7.51M16.5 14H16.51",strokeWidth:"2"})]})}function q0({d:e}){return(0,Se.jsx)("svg",{viewBox:"0 0 24 24",width:"16",height:"16",fill:"none",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:(0,Se.jsx)("path",{d:e})})}function E2(){return(0,Se.jsx)("svg",{viewBox:"0 0 24 24",width:"14",height:"14",fill:"none",stroke:"currentColor",strokeWidth:"1.8",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:(0,Se.jsx)("path",{d:"M18 9C18 9 13.58 15 12 15C10.42 15 6 9 6 9"})})}var S2=`
/* Colors and motion as variables \u2013 override them on .ui-dpkc (see Theming in the docs) */
.ui-dpkc {
  --ui-dpkc-title: var(--aui-ink, rgba(0, 0, 0, 0.88));
  --ui-dpkc-strong: var(--aui-ink, #000000);
  --ui-dpkc-ink: var(--aui-ink, rgba(0, 0, 0, 0.88));
  --ui-dpkc-subtle: var(--aui-muted, rgba(0, 0, 0, 0.45));
  --ui-dpkc-faint: var(--aui-placeholder, rgba(0, 0, 0, 0.27));
  --ui-dpkc-icon: var(--aui-muted, rgba(0, 0, 0, 0.447));
  --ui-dpkc-surface: var(--aui-surface, #ffffff);
  --ui-dpkc-card: var(--aui-overlay, var(--aui-surface, #ffffff));
  --ui-dpkc-wash: rgba(0, 0, 0, 0.045);
  --ui-dpkc-readonly: rgba(0, 0, 0, 0.02);
  /* The chosen day: a dark chip; today: blue text and a dot */
  --ui-dpkc-chip: var(--aui-primary, rgba(0, 0, 0, 0.88));
  --ui-dpkc-on-chip: var(--aui-on-primary, #fcfcfc);
  --ui-dpkc-accent: rgba(0, 96, 226, 0.765);
  --ui-dpkc-today-on-chip: var(--aui-blue, #4fb0fe);
  --ui-dpkc-shadow: 0 0 0 0.5px var(--aui-border, rgba(0, 0, 0, 0.08)), 0 1px 1px -1px rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.05);
  --ui-dpkc-shadow-hover: 0 0 0 0.5px var(--aui-border-strong, rgba(0, 0, 0, 0.13)), 0 1px 1px -1px rgba(0, 0, 0, 0.12), 0 1px 2px 0 rgba(0, 0, 0, 0.06);
  --ui-dpkc-shadow-open: 0 0 0 1px var(--aui-border-strong, rgba(0, 0, 0, 0.28)), 0 1px 2px 0 rgba(0, 0, 0, 0.06);
  --ui-dpkc-shadow-pop: var(--aui-shadow-popover, 0 0 0 0.5px rgba(0, 0, 0, 0.08), 0 8px 24px -6px rgba(0, 0, 0, 0.14), 0 2px 6px -2px rgba(0, 0, 0, 0.06));
  --ui-dpkc-danger: var(--aui-danger, #c4320a);
  --ui-dpkc-danger-edge: color-mix(in srgb, var(--aui-red, #f04438) 55%, transparent);
  --ui-dpkc-focus: var(--aui-focus, rgba(0, 96, 226, 0.7));
  --ui-dpkc-ease: var(--aui-ease, cubic-bezier(0.22, 1, 0.36, 1));
  --ui-dpkc-spring: cubic-bezier(0.34, 1.56, 0.64, 1);

  --h: 32px;
  --px: 10px;
  --fs: 13px;
  --radius: var(--aui-radius, 7px);
  --cell: 32px;

  display: flex;
  flex-direction: column;
  gap: 6px;
  min-width: 0;
  font-family: var(--aui-font, "Inter", "InterVariable", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif);
  font-size: 13px;
  line-height: 20px;
  color: var(--ui-dpkc-ink);
  -webkit-font-smoothing: antialiased;
}
.ui-dpkc[data-size="sm"] { --h: 28px; --px: 8px; --radius: calc(var(--aui-radius, 7px) - 1px); }
.ui-dpkc[data-size="lg"] { --h: 36px; --px: 12px; --fs: 14px; --radius: calc(var(--aui-radius, 7px) + 1px); }
/* Touch screens: a comfortable tap height, 16px text and bigger days */
@media (pointer: coarse) {
  .ui-dpkc { --fs: 16px; --cell: 40px; }
  .ui-dpkc[data-size="sm"] { --h: 34px; }
  .ui-dpkc[data-size="md"] { --h: 38px; }
  .ui-dpkc[data-size="lg"] { --h: 40px; }
}
.ui-dpkc *, .ui-dpkc *::before, .ui-dpkc *::after { box-sizing: border-box; }
:where(.ui-dpkc) button { margin: 0; padding: 0; border: 0; background: none; font: inherit; color: inherit; cursor: pointer; -webkit-tap-highlight-color: transparent; }
:where(.ui-dpkc) svg { display: block; flex: none; }
.ui-dpkc button:focus-visible { outline: 2px solid var(--ui-dpkc-focus); outline-offset: 2px; }

.ui-dpkc__head { display: flex; align-items: baseline; gap: 6px; min-width: 0; }
.ui-dpkc__label { min-width: 0; font-weight: 500; color: var(--ui-dpkc-title); overflow-wrap: anywhere; cursor: default; }
.ui-dpkc__optional { flex: none; font-size: 12px; line-height: 16px; color: var(--ui-dpkc-subtle); }

/* The field: the Text Field's look \u2013 white, a hairline edge that firms up on hover and while open */
.ui-dpkc__trigger {
  display: flex;
  align-items: center;
  gap: 8px;
  width: 100%;
  height: var(--h);
  min-width: 0;
  padding: 0 calc(var(--px) - 2px) 0 var(--px);
  border-radius: var(--radius);
  background: var(--ui-dpkc-surface);
  box-shadow: var(--ui-dpkc-shadow);
  font-size: var(--fs);
  color: var(--ui-dpkc-ink);
  text-align: start;
  transition: box-shadow 140ms ease, background-color 140ms ease;
}
.ui-dpkc__trigger:hover { box-shadow: var(--ui-dpkc-shadow-hover); }
.ui-dpkc[data-open] .ui-dpkc__trigger { box-shadow: var(--ui-dpkc-shadow-open); }
.ui-dpkc[data-invalid] .ui-dpkc__trigger { box-shadow: 0 0 0 1px var(--ui-dpkc-danger-edge), 0 1px 2px 0 rgba(0, 0, 0, 0.05); }
.ui-dpkc__trigger:disabled { background: var(--ui-dpkc-readonly); box-shadow: 0 0 0 0.5px rgba(0, 0, 0, 0.06); cursor: not-allowed; }
.ui-dpkc[data-disabled] { opacity: 0.55; }
.ui-dpkc__icon, .ui-dpkc__chevron { display: grid; flex: none; place-items: center; width: 16px; height: 16px; color: var(--ui-dpkc-icon); }
.ui-dpkc__chevron { transition: transform 240ms var(--ui-dpkc-ease); }
.ui-dpkc[data-open] .ui-dpkc__chevron { transform: rotate(180deg); }
.ui-dpkc__value { flex: 1; min-width: 0; overflow: hidden; white-space: nowrap; text-overflow: ellipsis; font-variant-numeric: tabular-nums; animation: ui-dpkc-value 240ms var(--ui-dpkc-ease) both; }
.ui-dpkc__value[data-empty] { color: var(--ui-dpkc-faint); animation: none; }

/* The card: white in the top layer, a 0.5px edge and a soft drop */
.ui-dpkc__panel {
  position: fixed;
  inset: auto;
  z-index: 1000;
  width: calc(var(--cell) * 7 + 16px);
  max-width: calc(100vw - 16px);
  margin: 0;
  padding: 8px;
  border: 0;
  border-radius: 10px;
  background: var(--ui-dpkc-card);
  box-shadow: var(--ui-dpkc-shadow-pop);
  color: var(--ui-dpkc-ink);
  font: inherit;
  font-size: 13px;
  overflow: hidden;
  transform-origin: top left;
  animation: ui-dpkc-open 200ms var(--ui-dpkc-ease) both;
}
.ui-dpkc__panel:dir(rtl) { transform-origin: top right; }
.ui-dpkc__panel[data-up] { transform-origin: bottom left; animation-name: ui-dpkc-open-up; }
.ui-dpkc__panel::backdrop { display: none; }

/* Month name between the two arrows */
.ui-dpkc__nav { display: flex; align-items: center; gap: 4px; height: 28px; margin-bottom: 4px; }
.ui-dpkc__title { flex: 1; min-width: 0; overflow: hidden; text-align: center; font-weight: 500; white-space: nowrap; color: var(--ui-dpkc-strong); }
.ui-dpkc__title > span { display: block; overflow: hidden; text-overflow: ellipsis; animation: ui-dpkc-fade 220ms var(--ui-dpkc-ease) both; }
.ui-dpkc__arrow { display: grid; flex: none; place-items: center; width: 28px; height: 28px; border-radius: 6px; color: var(--ui-dpkc-icon); transition: background-color 120ms ease, color 120ms ease; }
.ui-dpkc__arrow:hover:not(:disabled) { background: var(--ui-dpkc-wash); color: var(--ui-dpkc-ink); }
.ui-dpkc__arrow:disabled { opacity: 0.35; cursor: default; }
.ui-dpkc__arrow:dir(rtl) svg { transform: scaleX(-1); }

/* The month: weekday heads and six weeks of days that touch */
.ui-dpkc__grid { display: grid; }
.ui-dpkc__weekdays, .ui-dpkc__week { display: grid; grid-template-columns: repeat(7, minmax(0, var(--cell))); justify-content: center; }
.ui-dpkc__weekday { height: 24px; overflow: hidden; font-size: 10px; font-weight: 500; line-height: 24px; letter-spacing: 0.5px; text-transform: uppercase; text-align: center; white-space: nowrap; color: var(--ui-dpkc-subtle); }
.ui-dpkc__weekday abbr { text-decoration: none; cursor: default; }
.ui-dpkc__weeks { animation: ui-dpkc-slide 260ms var(--ui-dpkc-ease) both; }
.ui-dpkc__weeks[data-dir="-1"] { animation-name: ui-dpkc-slide-back; }
.ui-dpkc__cell { display: grid; height: var(--cell); }
.ui-dpkc__day {
  position: relative;
  margin: 2px;
  border-radius: 6px;
  font-size: 13px;
  line-height: 20px;
  font-variant-numeric: tabular-nums;
  color: var(--ui-dpkc-ink);
  transition: background-color 120ms ease, color 120ms ease, transform 160ms var(--ui-dpkc-ease);
}
.ui-dpkc__day:hover:not([aria-disabled]):not([data-chosen]) { background: var(--ui-dpkc-wash); }
.ui-dpkc__day:active:not([aria-disabled]) { transform: scale(0.94); }
/* Days of the months around: quieter, still a press away */
.ui-dpkc__day[data-outside] { color: var(--ui-dpkc-subtle); }
.ui-dpkc__day[aria-disabled] { color: var(--ui-dpkc-faint); cursor: default; }
/* The days touch each other: their ring sits inside */
.ui-dpkc .ui-dpkc__day:focus-visible { outline-offset: -2px; }
/* Today: blue, with a small dot under the number */
.ui-dpkc__day[aria-current="date"] { color: var(--ui-dpkc-accent); font-weight: 500; }
.ui-dpkc__day[aria-current="date"]::after { content: ""; position: absolute; left: 50%; bottom: 3px; width: 4px; height: 4px; margin-left: -2px; border-radius: 50%; background: currentColor; }
/* The chosen day: a dark chip that pops in */
.ui-dpkc__day[data-chosen] { background: var(--ui-dpkc-chip); color: var(--ui-dpkc-on-chip); font-weight: 500; animation: ui-dpkc-pick 380ms var(--ui-dpkc-spring); }
.ui-dpkc__day[data-chosen][aria-current="date"]::after { background: var(--ui-dpkc-today-on-chip); }

.ui-dpkc__message { margin: 0; font-size: 12px; line-height: 16px; color: var(--ui-dpkc-subtle); overflow-wrap: anywhere; animation: ui-dpkc-message 260ms var(--ui-dpkc-ease); }
.ui-dpkc[data-invalid] .ui-dpkc__message { color: var(--ui-dpkc-danger); }

@keyframes ui-dpkc-open { from { opacity: 0; transform: translateY(-4px) scale(0.98); } }
@keyframes ui-dpkc-open-up { from { opacity: 0; transform: translateY(4px) scale(0.98); } }
@keyframes ui-dpkc-slide { from { opacity: 0; transform: translateX(12px); } }
@keyframes ui-dpkc-slide-back { from { opacity: 0; transform: translateX(-12px); } }
@keyframes ui-dpkc-fade { from { opacity: 0; } }
@keyframes ui-dpkc-value { from { opacity: 0; transform: translateY(3px); } }
@keyframes ui-dpkc-pick { 0% { transform: scale(0.82); } 60% { transform: scale(1.06); } 100% { transform: scale(1); } }
@keyframes ui-dpkc-message { from { opacity: 0; transform: translateY(-3px); filter: blur(2px); } }

@media (prefers-reduced-motion: reduce) {
  .ui-dpkc *, .ui-dpkc *::before, .ui-dpkc *::after { animation-duration: 1ms !important; transition-duration: 1ms !important; }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-dpkc {
  --ui-dpkc-title: var(--aui-ink, rgba(255, 255, 255, 0.92));
  --ui-dpkc-strong: var(--aui-ink, #ffffff);
  --ui-dpkc-ink: var(--aui-ink, rgba(255, 255, 255, 0.9));
  --ui-dpkc-subtle: var(--aui-muted, rgba(255, 255, 255, 0.46));
  --ui-dpkc-faint: var(--aui-placeholder, rgba(255, 255, 255, 0.28));
  --ui-dpkc-icon: var(--aui-muted, rgba(255, 255, 255, 0.5));
  --ui-dpkc-surface: var(--aui-surface, #1c1c1e);
  --ui-dpkc-card: var(--aui-overlay, var(--aui-surface, #1f1f22));
  --ui-dpkc-wash: rgba(255, 255, 255, 0.07);
  --ui-dpkc-readonly: rgba(255, 255, 255, 0.03);
  --ui-dpkc-chip: var(--aui-primary, rgba(255, 255, 255, 0.9));
  --ui-dpkc-on-chip: var(--aui-on-primary, #111113);
  --ui-dpkc-accent: var(--aui-blue, #4fb0fe);
  --ui-dpkc-today-on-chip: #0070d6;
  --ui-dpkc-shadow: 0 0 0 0.5px var(--aui-border, rgba(255, 255, 255, 0.14)), 0 1px 2px 0 rgba(0, 0, 0, 0.4);
  --ui-dpkc-shadow-hover: 0 0 0 0.5px var(--aui-border-strong, rgba(255, 255, 255, 0.2)), 0 1px 2px 0 rgba(0, 0, 0, 0.4);
  --ui-dpkc-shadow-open: 0 0 0 1px var(--aui-border-strong, rgba(255, 255, 255, 0.3)), 0 1px 2px 0 rgba(0, 0, 0, 0.4);
  --ui-dpkc-shadow-pop: var(--aui-shadow-popover, 0 0 0 0.5px rgba(255, 255, 255, 0.12), 0 12px 32px -8px rgba(0, 0, 0, 0.6));
  --ui-dpkc-danger: var(--aui-danger, #ff8a7a);
  --ui-dpkc-danger-edge: color-mix(in srgb, var(--aui-red, #ff6b5f) 50%, transparent);
  --ui-dpkc-focus: var(--aui-focus, rgba(77, 141, 255, 0.8));
  color-scheme: dark;
}
`;var Y0=N(D(),1);function tu(){return(0,Y0.jsx)(j0,{label:"Tanggal mulai",locale:"id-ID",placeholder:"Pilih tanggal"})}var V0=N(de(),1),ke=N(D(),1);function G0({decisions:e,onDecide:t,className:a}){let[i,n]=(0,V0.useState)(()=>Object.fromEntries(e.map(u=>[u.id,{open:!u.collapsed}]))),r=(u,d)=>n(g=>({...g,[u]:{...g[u],...d}})),o=e.filter(u=>!i[u.id]?.answered).length,c=new Intl.NumberFormat("en").format(o),l=(u,d)=>{r(u.id,{answered:d==="primary"?u.primary:u.secondary}),t?.(u,d),window.setTimeout(()=>{n(g=>{let s={...g,[u.id]:{...g[u.id],gone:!0}},p=e.find(_=>_.id!==u.id&&!s[_.id]?.open&&!s[_.id]?.answered);return p&&(s[p.id]={...s[p.id],open:!0}),s})},1100)};return(0,ke.jsxs)(ke.Fragment,{children:[(0,ke.jsx)("style",{href:"ui-decision-inbox-clean",precedence:"default",children:N2}),(0,ke.jsxs)("section",{className:["ui-dic",a].filter(Boolean).join(" "),"data-clear":o===0||void 0,children:[(0,ke.jsx)("header",{className:"ui-dic__head","aria-live":"polite",children:o>0?(0,ke.jsxs)(ke.Fragment,{children:[(0,ke.jsx)(T2,{}),(0,ke.jsxs)("span",{children:[c," ",o===1?"needs":"need"," your input"]})]}):(0,ke.jsxs)(ke.Fragment,{children:[(0,ke.jsx)(K0,{}),(0,ke.jsx)("span",{children:"All caught up"})]})}),(0,ke.jsxs)("div",{className:"ui-dic__card",children:[e.map(u=>{let d=i[u.id]??{open:!0};return(0,ke.jsx)("div",{className:"ui-dic__row","data-gone":d.gone||void 0,inert:d.gone,children:(0,ke.jsx)("div",{className:"ui-dic__row-inner",children:(0,ke.jsxs)("div",{className:"ui-dic__item","data-open":d.open||void 0,"data-answered":d.answered?!0:void 0,children:[d.open?(0,ke.jsx)("p",{className:"ui-dic__title",dir:"auto",children:u.title}):(0,ke.jsx)("button",{type:"button",className:"ui-dic__title ui-dic__title--folded",dir:"auto",title:u.title,onClick:()=>r(u.id,{open:!0}),children:u.title}),(0,ke.jsx)("div",{className:"ui-dic__body","data-open":d.open||void 0,children:(0,ke.jsxs)("div",{className:"ui-dic__body-inner",children:[u.detail&&(0,ke.jsx)("p",{className:"ui-dic__detail",dir:"auto",children:u.detail}),(0,ke.jsx)("div",{className:"ui-dic__actions",children:d.answered?(0,ke.jsxs)("span",{className:"ui-dic__done",role:"status",children:[(0,ke.jsx)(K0,{}),(0,ke.jsx)("span",{dir:"auto",children:d.answered})]}):(0,ke.jsxs)(ke.Fragment,{children:[(0,ke.jsx)("button",{type:"button",className:"ui-dic__btn ui-dic__btn--primary",dir:"auto",onClick:()=>l(u,"primary"),children:u.primary}),(0,ke.jsx)("button",{type:"button",className:"ui-dic__btn",dir:"auto",onClick:()=>l(u,"secondary"),children:u.secondary})]})})]})})]})})},u.id)}),(0,ke.jsx)("p",{className:"ui-dic__empty",children:"Nothing waiting on you \u2013 new decisions show up here."})]})]})]})}var T2=()=>(0,ke.jsxs)("svg",{className:"ui-dic__glyph",viewBox:"0 0 16 16",width:"16",height:"16","aria-hidden":"true",children:[(0,ke.jsx)("path",{d:"M6.7 2.3a1.5 1.5 0 0 1 2.6 0l5.4 9.4A1.5 1.5 0 0 1 13.4 14H2.6a1.5 1.5 0 0 1-1.3-2.3Z",fill:"currentColor"}),(0,ke.jsx)("path",{className:"ui-dic__cut",d:"M8 5.8v3.2",strokeWidth:"1.4",strokeLinecap:"round",fill:"none"}),(0,ke.jsx)("circle",{className:"ui-dic__cut-dot",cx:"8",cy:"11.3",r:"0.8"})]}),K0=()=>(0,ke.jsxs)("svg",{className:"ui-dic__glyph",viewBox:"0 0 16 16",width:"16",height:"16","aria-hidden":"true",children:[(0,ke.jsx)("circle",{cx:"8",cy:"8",r:"6.5",fill:"currentColor"}),(0,ke.jsx)("path",{className:"ui-dic__cut",d:"m5.3 8.2 1.8 1.8 3.6-3.8",fill:"none",strokeWidth:"1.4",strokeLinecap:"round",strokeLinejoin:"round"})]}),N2=`
/* Colors and motion as variables \u2013 override them on .ui-dic */
.ui-dic {
  --ui-dic-card: var(--aui-surface, #ffffff);
  --ui-dic-strong: var(--aui-ink, #000000);
  --ui-dic-ink: var(--aui-ink, rgba(0, 0, 0, 0.88));
  --ui-dic-text: var(--aui-muted, rgba(0, 0, 0, 0.61));
  --ui-dic-muted: var(--aui-muted, rgba(0, 0, 0, 0.45));
  --ui-dic-faint: var(--aui-placeholder, rgba(0, 0, 0, 0.27));
  --ui-dic-line: var(--aui-border, rgba(0, 0, 0, 0.06));
  --ui-dic-wash: var(--aui-subtle, rgba(0, 0, 0, 0.03));
  --ui-dic-alert: var(--aui-amber, #e8b000);
  --ui-dic-ok: var(--aui-success, #1e8a4f);
  --ui-dic-ok-bg: color-mix(in srgb, var(--aui-green, #5fc88a) 8%, transparent);
  --ui-dic-solid: var(--aui-primary, rgba(0, 0, 0, 0.88));
  --ui-dic-solid-hover: rgba(0, 0, 0, 0.8);
  --ui-dic-on-solid: var(--aui-on-primary, #fcfcfc);
  /* Strokes are shadows: a 0.5px hairline plus a soft lift */
  --ui-dic-shadow: 0 0 0 0.5px rgba(0, 0, 0, 0.06), 0 1px 1px -1px rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.05);
  --ui-dic-shadow-hover: 0 0 0 0.5px rgba(0, 0, 0, 0.1), 0 1px 1px -1px rgba(0, 0, 0, 0.12), 0 1px 3px 0 rgba(0, 0, 0, 0.07);
  --ui-dic-focus: var(--aui-focus, rgba(0, 96, 226, 0.7));
  --ui-dic-ease: var(--aui-ease, cubic-bezier(0.22, 1, 0.36, 1));
  box-sizing: border-box;
  container-type: inline-size;
  width: 100%;
  max-width: 440px;
  overflow: hidden;
  /* One white card \u2013 the edge is a shadow, not a border */
  border-radius: var(--aui-radius-lg, 10px);
  background: var(--ui-dic-card);
  box-shadow: var(--aui-shadow-card, var(--ui-dic-shadow));
  font-family: var(--aui-font, "Inter", "InterVariable", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif);
  font-size: 13px;
  font-weight: 400;
  line-height: 20px;
  color: var(--ui-dic-ink);
  text-align: left;
  -webkit-font-smoothing: antialiased;
}
.ui-dic *, .ui-dic *::before, .ui-dic *::after { box-sizing: border-box; }
:where(.ui-dic) button { margin: 0; padding: 0; border: 0; background: none; font: inherit; color: inherit; cursor: pointer; -webkit-tap-highlight-color: transparent; }
:where(.ui-dic) svg { display: block; flex: none; }
.ui-dic button:focus-visible { outline: 2px solid var(--ui-dic-focus); outline-offset: 2px; }

.ui-dic__glyph { width: 16px; height: 16px; }
.ui-dic__cut { stroke: var(--ui-dic-card); }
.ui-dic__cut-dot { fill: var(--ui-dic-card); }

/* The heading row at the top of the card: an amber mark while something waits, a green one when all is done */
.ui-dic__head {
  display: flex;
  align-items: center;
  gap: 8px;
  height: 44px;
  padding: 0 16px;
  border-bottom: 0.5px solid var(--ui-dic-line);
  font-size: 13px;
  font-weight: 500;
  line-height: 20px;
  color: var(--ui-dic-ink);
}
.ui-dic__head .ui-dic__glyph { color: var(--ui-dic-alert); animation: ui-dic-pop 360ms var(--ui-dic-ease) both; }
.ui-dic[data-clear] .ui-dic__head .ui-dic__glyph { color: var(--ui-dic-ok); }
.ui-dic__head span { animation: ui-dic-in 320ms var(--ui-dic-ease) both; }

/* Rows fold away with a height transition once answered */
.ui-dic__row {
  display: grid;
  grid-template-rows: 1fr;
  transition: grid-template-rows 460ms var(--ui-dic-ease), opacity 300ms ease;
}
.ui-dic__row[data-gone] { grid-template-rows: 0fr; opacity: 0; }
.ui-dic__row-inner { min-height: 0; overflow: hidden; }
.ui-dic__row + .ui-dic__row .ui-dic__item { border-top: 0.5px solid var(--ui-dic-line); }
.ui-dic__row[data-gone] + .ui-dic__row .ui-dic__item { border-top-color: transparent; }

.ui-dic__item { padding: 14px 16px 16px; }
.ui-dic__item:not([data-open]) { padding: 0; }
.ui-dic__title {
  display: block;
  width: 100%;
  margin: 0;
  font-size: 13px;
  font-weight: 500;
  line-height: 20px;
  text-align: start;
  color: var(--ui-dic-strong);
  overflow-wrap: anywhere;
}
/* A folded decision: one muted line that opens on click */
:where(.ui-dic) .ui-dic__title--folded {
  /* Still one line however long the title \u2013 it opens in full on click */
  overflow: hidden;
  white-space: nowrap;
  text-overflow: ellipsis;
  padding: 14px 16px;
  font-weight: 400;
  color: var(--ui-dic-muted);
  transition: color 140ms ease, background-color 140ms ease;
}
.ui-dic__title--folded:hover { background: var(--ui-dic-wash); color: var(--ui-dic-ink); }
.ui-dic button.ui-dic__title--folded:focus-visible { outline-offset: -2px; }

.ui-dic__body {
  display: grid;
  grid-template-rows: 0fr;
  transition: grid-template-rows 420ms var(--ui-dic-ease);
}
.ui-dic__body[data-open] { grid-template-rows: 1fr; }
/* Room around the buttons so the clipping for the fold never cuts their focus ring and shadow */
.ui-dic__body-inner {
  min-height: 0;
  overflow: hidden;
  margin: 0 -4px -4px;
  padding: 0 4px 4px;
}
.ui-dic__detail {
  margin: 2px 0 0;
  font-size: 13px;
  line-height: 20px;
  color: var(--ui-dic-text);
  white-space: pre-line;
  overflow-wrap: anywhere;
}
.ui-dic__actions {
  display: flex;
  align-items: center;
  /* Long or translated answers go on a second line instead of out of the card */
  flex-wrap: wrap;
  gap: 8px;
  min-height: 28px;
  margin-top: 12px;
}

/* Secondary: white with the card's hairline shadow */
.ui-dic__btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  max-width: 100%;
  min-height: 28px;
  padding: 4px 10px;
  border-radius: calc(var(--aui-radius, 7px) - 1px);
  text-align: center;
  overflow-wrap: anywhere;
  font-size: 13px;
  font-weight: 500;
  line-height: 20px;
  transition: background-color 140ms ease, box-shadow 140ms ease, transform 160ms var(--ui-dic-ease);
}
:where(.ui-dic) .ui-dic__btn { background: var(--ui-dic-card); box-shadow: var(--ui-dic-shadow); color: var(--ui-dic-strong); }
.ui-dic__btn:hover { box-shadow: var(--ui-dic-shadow-hover); }
.ui-dic__btn:active { transform: scale(0.97); }
/* Primary: a dark chip */
:where(.ui-dic) .ui-dic__btn--primary { background: var(--ui-dic-solid); box-shadow: none; color: var(--ui-dic-on-solid); }
.ui-dic__btn--primary:hover { background: var(--ui-dic-solid-hover); box-shadow: none; }

/* The answer: a minimal green fill in the place of the buttons */
.ui-dic__done {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  max-width: 100%;
  min-height: 28px;
  padding: 4px 10px 4px 8px;
  border-radius: calc(var(--aui-radius-sm, 5px) + 1px);
  background: var(--ui-dic-ok-bg);
  font-size: 13px;
  font-weight: 500;
  line-height: 20px;
  color: var(--ui-dic-ok);
  overflow-wrap: anywhere;
  animation: ui-dic-in 360ms var(--ui-dic-ease);
}
.ui-dic__done > span { min-width: 0; }

.ui-dic__empty {
  display: none;
  margin: 0;
  padding: 14px 16px;
  font-size: 13px;
  line-height: 20px;
  color: var(--ui-dic-muted);
}
.ui-dic[data-clear] .ui-dic__empty { display: block; animation: ui-dic-in 420ms var(--ui-dic-ease) 300ms both; }

@keyframes ui-dic-in {
  from { opacity: 0; transform: translateY(3px); }
}
@keyframes ui-dic-pop {
  from { opacity: 0; transform: scale(0.6); }
}

/* Narrow cards (phones) */
@container (max-width: 340px) {
  .ui-dic__head { padding: 0 14px; }
  .ui-dic__item { padding: 12px 14px 14px; }
  :where(.ui-dic) .ui-dic__title--folded { padding: 14px 14px; }
  .ui-dic__empty { padding: 14px; }
}
/* Touch screens: bigger tap targets */
@media (pointer: coarse) {
  .ui-dic__btn, .ui-dic__done { min-height: 36px; padding: 8px 14px; }
  .ui-dic__done { padding: 8px 14px 8px 12px; }
  .ui-dic__actions { min-height: 36px; }
  :where(.ui-dic) .ui-dic__title--folded { padding-top: 14px; padding-bottom: 14px; }
}

@media (prefers-reduced-motion: reduce) {
  .ui-dic__row, .ui-dic__body { transition: none; }
  .ui-dic__done, .ui-dic__empty, .ui-dic__head .ui-dic__glyph, .ui-dic__head span { animation: none !important; }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-dic {
  --ui-dic-card: var(--aui-surface, #1c1c1e);
  --ui-dic-strong: var(--aui-ink, #ffffff);
  --ui-dic-ink: var(--aui-ink, rgba(255, 255, 255, 0.9));
  --ui-dic-text: var(--aui-muted, rgba(255, 255, 255, 0.62));
  --ui-dic-muted: var(--aui-muted, rgba(255, 255, 255, 0.46));
  --ui-dic-faint: var(--aui-placeholder, rgba(255, 255, 255, 0.3));
  --ui-dic-line: var(--aui-border, rgba(255, 255, 255, 0.08));
  --ui-dic-wash: var(--aui-subtle, rgba(255, 255, 255, 0.04));
  --ui-dic-alert: var(--aui-amber, #e6c24d);
  --ui-dic-ok: var(--aui-green, #5fc88a);
  --ui-dic-ok-bg: color-mix(in srgb, var(--aui-green, #7dcf9f) 14%, transparent);
  /* The primary inverts: a light chip with dark text */
  --ui-dic-solid: var(--aui-primary, rgba(255, 255, 255, 0.9));
  --ui-dic-solid-hover: rgba(255, 255, 255, 0.82);
  --ui-dic-on-solid: var(--aui-on-primary, #161618);
  --ui-dic-shadow: 0 0 0 0.5px rgba(255, 255, 255, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.4);
  --ui-dic-shadow-hover: 0 0 0 0.5px rgba(255, 255, 255, 0.16), 0 1px 2px 0 rgba(0, 0, 0, 0.4);
  --ui-dic-focus: var(--aui-focus, rgba(77, 141, 255, 0.8));
}
`;var X0=N(D(),1);function au(){return(0,X0.jsx)(G0,{decisions:[{id:"1",title:"Tinjau nama folder",detail:"Ubah nama folder tim menjadi Operasional.",primary:"Setujui",secondary:"Tolak"}]})}var ut=N(de(),1),Yt=N(D(),1);function Z0({open:e,defaultOpen:t,onOpenChange:a,trigger:i,title:n,description:r,size:o="md",width:c,initialFocus:l,contained:u,children:d,footer:g,closeOnBackdrop:s=!0,closeButton:p=!0,closeLabel:_="Close",...x}){let[E,f,m]=M2(e,t,a);return(0,Yt.jsxs)(Yt.Fragment,{children:[C2(i,E,f,m),(0,Yt.jsx)(z2,{...x,open:E,onDismiss:()=>f(!1),title:n,description:r,size:o,width:c,initialFocus:l,contained:u,closeOnBackdrop:s,opener:m,close:p?{label:_,onClick:()=>f(!1)}:void 0,footer:g,children:d})]})}var nu=200;function z2({open:e,onDismiss:t,title:a,description:i,size:n="md",width:r,initialFocus:o,contained:c,closeOnBackdrop:l,opener:u,alert:d,busy:g,close:s,footer:p,children:_,className:x,style:E,...f}){let m=(0,ut.useId)(),h=`${m}-title`,v=`${m}-desc`,S=(0,ut.useRef)(null),R=(0,ut.useRef)(null),b=(0,ut.useRef)(t);b.current=t;let M=(0,ut.useRef)(g);M.current=g;let w=(0,ut.useRef)(e),[k,z]=(0,ut.useState)(e),[y,T]=(0,ut.useState)(!1),[K,G]=(0,ut.useState)(e);e!==K&&(G(e),e?(z(!0),T(!1)):k&&T(!0)),(0,ut.useEffect)(()=>{if(!y)return;let L=window.setTimeout(()=>{z(!1),T(!1)},$0()?0:nu);return()=>window.clearTimeout(L)},[y]),(0,ut.useLayoutEffect)(()=>{let L=S.current;if(!k||!L)return;let I=u.current??document.activeElement;u.current=null;let O=!c;L.open||(O?L.showModal():L.show()),O&&D2(),(O||!w.current)&&(o?.current??L.querySelector("[data-autofocus]")??iu(L.querySelector(".ui-dlgc__body"))??iu(L.querySelector(".ui-dlgc__foot"))??iu(L)??R.current)?.focus({preventScroll:!0}),w.current=!1;let q=X=>{X.preventDefault(),M.current||b.current()},Y=()=>{if(!L.open){if(!M.current)return b.current();O?L.showModal():L.show()}},Z=X=>{X.key==="Escape"&&(X.stopPropagation(),!O&&!X.defaultPrevented&&q(X)),X.key==="Tab"&&!O&&A2(X,L)};return L.addEventListener("cancel",q),L.addEventListener("close",Y),L.addEventListener("keydown",Z),()=>{L.removeEventListener("cancel",q),L.removeEventListener("close",Y),L.removeEventListener("keydown",Z);let X=L.contains(document.activeElement);L.open&&L.close(),O&&L2();let j=document.activeElement;I?.isConnected&&(X||!j||j===document.body)&&I.focus({preventScroll:!0})}},[k]);let C=(0,ut.useRef)(!1),A=L=>{let I=C.current&&L.target===L.currentTarget;if(C.current=!1,!(!I||y)){if(l&&!g)return b.current();$0()||R.current?.animate([{transform:"scale(1)"},{transform:"scale(1.012)"},{transform:"scale(1)"}],{duration:240,easing:"ease-out"})}};if(!k)return null;let H=r!=null?{"--ui-dlgc-w":typeof r=="number"?`${r}px`:r}:void 0;return(0,Yt.jsxs)("dialog",{...f,ref:S,className:["ui-dlgc",x].filter(Boolean).join(" "),style:E,role:d?"alertdialog":f.role,"aria-modal":c?!0:void 0,"aria-labelledby":h,"aria-describedby":Oc(i)?v:f["aria-describedby"],"aria-busy":g||void 0,"data-contained":c||void 0,"data-leaving":y||void 0,onPointerDown:L=>C.current=L.target===L.currentTarget,onClick:A,children:[(0,Yt.jsx)("style",{href:"ui-dialog-clean",precedence:"default",children:H2}),(0,Yt.jsxs)("div",{ref:R,className:"ui-dlgc__panel","data-size":n,"data-alert":d||void 0,tabIndex:-1,style:H,children:[(0,Yt.jsxs)("div",{className:"ui-dlgc__head",children:[(0,Yt.jsxs)("div",{className:"ui-dlgc__heading",children:[(0,Yt.jsx)("h2",{className:"ui-dlgc__title",id:h,children:a}),Oc(i)&&(0,Yt.jsx)("p",{className:"ui-dlgc__desc",id:v,children:i})]}),s&&(0,Yt.jsx)("button",{type:"button",className:"ui-dlgc__close","aria-label":s.label,title:s.label,onClick:s.onClick,children:(0,Yt.jsx)("svg",{viewBox:"0 0 24 24",fill:"none","aria-hidden":"true",focusable:"false",children:(0,Yt.jsx)("path",{d:"M18 6L6.00081 17.9992M17.9992 18L6 6.00085",stroke:"currentColor",strokeWidth:"1.9",strokeLinecap:"round",strokeLinejoin:"round"})})})]}),Oc(_)&&(0,Yt.jsx)("div",{className:"ui-dlgc__body",children:_}),Oc(p)&&(0,Yt.jsx)("div",{className:"ui-dlgc__foot",children:p})]})]})}function M2(e,t,a){let[i,n]=(0,ut.useState)(t??!1),r=(0,ut.useRef)(null),o=e!==void 0,c=o?e:i;return[c,u=>{u!==c&&(o||n(u),a?.(u))},r]}function C2(e,t,a,i){return(0,ut.isValidElement)(e)?(0,ut.cloneElement)(e,{"aria-haspopup":"dialog","aria-expanded":t,onClick:n=>{e.props.onClick?.(n),!n.defaultPrevented&&(i.current=n.currentTarget,a(!0))}}):null}var Oc=e=>e!=null&&typeof e!="boolean"&&e!=="",$0=()=>typeof window<"u"&&window.matchMedia?.("(prefers-reduced-motion: reduce)").matches,R2="input, textarea, select, button, [href], [tabindex], [contenteditable='true']",P0=e=>e?[...e.querySelectorAll(R2)].filter(t=>t.tabIndex>=0&&!t.disabled&&t.getClientRects().length>0):[],iu=e=>P0(e)[0]??null;function A2(e,t){let a=P0(t);if(!a.length)return e.preventDefault();let i=a[0],n=a[a.length-1],r=document.activeElement,o=!r||!a.includes(r);e.shiftKey&&(r===i||o)?(e.preventDefault(),n.focus()):!e.shiftKey&&(r===n||o)&&(e.preventDefault(),i.focus())}var ru=0,xo=null;function D2(){if(ru++>0)return;let e=document.documentElement,t=window.innerWidth-e.clientWidth;xo={overflow:e.style.overflow,gutter:e.style.scrollbarGutter},e.style.overflow="hidden",t>0&&(e.style.scrollbarGutter="stable")}function L2(){if(--ru>0||!xo)return;ru=0;let e=document.documentElement;e.style.overflow=xo.overflow,e.style.scrollbarGutter=xo.gutter,xo=null}var H2=`
/* Colors and motion as variables \u2013 override them on .ui-dlgc (see Theming in the docs) */
.ui-dlgc {
  --ui-dlgc-scrim: rgba(0, 0, 0, 0.16);
  --ui-dlgc-surface: var(--aui-overlay, var(--aui-surface, #ffffff));
  --ui-dlgc-strong: var(--aui-ink, #000000);
  --ui-dlgc-ink: var(--aui-ink, rgba(0, 0, 0, 0.88));
  --ui-dlgc-text: rgba(0, 0, 0, 0.61);
  --ui-dlgc-icon: var(--aui-muted, rgba(0, 0, 0, 0.45));
  --ui-dlgc-line: var(--aui-border, rgba(0, 0, 0, 0.07));
  --ui-dlgc-wash: rgba(0, 0, 0, 0.04);
  --ui-dlgc-shadow: var(--aui-shadow-popover, 0 0 0 0.5px var(--aui-border-strong, rgba(0, 0, 0, 0.1)), 0 24px 48px -12px rgba(0, 0, 0, 0.22), 0 4px 12px -4px rgba(0, 0, 0, 0.06));
  --ui-dlgc-btn: var(--aui-surface, #ffffff);
  --ui-dlgc-btn-shadow: 0 0 0 0.5px var(--aui-border, rgba(0, 0, 0, 0.06)), 0 1px 1px -1px rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.05);
  --ui-dlgc-btn-shadow-hover: 0 0 0 0.5px var(--aui-border-strong, rgba(0, 0, 0, 0.1)), 0 1px 1px -1px rgba(0, 0, 0, 0.12), 0 1px 3px 0 rgba(0, 0, 0, 0.07);
  --ui-dlgc-solid: var(--aui-primary, rgba(0, 0, 0, 0.88));
  --ui-dlgc-solid-hover: rgba(0, 0, 0, 0.8);
  --ui-dlgc-on-solid: var(--aui-on-primary, #fcfcfc);
  --ui-dlgc-danger: var(--aui-danger, #c4320a);
  --ui-dlgc-danger-bg: rgba(240, 68, 56, 0.08);
  --ui-dlgc-danger-bg-hover: rgba(240, 68, 56, 0.13);
  --ui-dlgc-focus: var(--aui-focus, rgba(0, 96, 226, 0.7));
  --ui-dlgc-ease: var(--aui-ease, cubic-bezier(0.22, 1, 0.36, 1));

  /* The layer: the whole window (or its frame when contained), dimmed, the card in the middle */
  position: fixed;
  inset: 0;
  z-index: 1000;
  display: flex;
  align-items: center;
  justify-content: center;
  box-sizing: border-box;
  width: 100%;
  height: 100%;
  max-width: none;
  max-height: none;
  margin: 0;
  padding: 24px 16px;
  border: 0;
  background: var(--ui-dlgc-scrim);
  color: var(--ui-dlgc-ink);
  overflow: hidden;
  overscroll-behavior: contain;
  container: ui-dlgc / size;
  font-family: var(--aui-font, "Inter", "InterVariable", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif);
  font-size: 13px;
  line-height: 20px;
  font-weight: 400;
  text-align: start;
  -webkit-font-smoothing: antialiased;
  animation: ui-dlgc-scrim 180ms ease both;
}
.ui-dlgc:not([open]) { display: none; }
.ui-dlgc::backdrop { background: transparent; }
.ui-dlgc[data-contained] { position: absolute; z-index: 70; }
.ui-dlgc *, .ui-dlgc *::before, .ui-dlgc *::after { box-sizing: border-box; }

/* The card: white with a 0.5px edge and a soft drop; the header and the actions stay, the content scrolls */
.ui-dlgc__panel {
  --ui-dlgc-w: 480px;
  position: relative;
  display: flex;
  flex-direction: column;
  width: var(--ui-dlgc-w);
  max-width: 100%;
  max-height: 100%;
  min-height: 0;
  border-radius: calc(var(--aui-radius-lg, 10px) + 4px);
  background: var(--ui-dlgc-surface);
  box-shadow: var(--ui-dlgc-shadow);
  /* Normally only the content scrolls; when even the title and the actions don't fit (a short frame, a phone on its
     side) the whole card scrolls, so the actions stay reachable */
  overflow: hidden auto;
  animation: ui-dlgc-in 240ms var(--ui-dlgc-ease) both;
}
.ui-dlgc__panel[data-size="sm"] { --ui-dlgc-w: 400px; }
.ui-dlgc__panel[data-size="lg"] { --ui-dlgc-w: 720px; }
.ui-dlgc__panel:focus { outline: none; }

/* Title and quiet line; the \xD7 sits on the title's first line */
.ui-dlgc__head {
  display: flex;
  flex: none;
  align-items: flex-start;
  gap: 12px;
  padding-block: 16px 0;
  padding-inline: 20px 12px;
}
.ui-dlgc__head:not(:has(.ui-dlgc__close)) { padding-inline-end: 20px; }
.ui-dlgc__head:last-child { padding-bottom: 20px; }
.ui-dlgc__panel[data-alert] .ui-dlgc__head { padding-top: 20px; }
.ui-dlgc__heading { display: grid; flex: 1; gap: 4px; min-width: 0; }
.ui-dlgc__title { margin: 0; font-size: 15px; line-height: 22px; font-weight: 500; letter-spacing: -0.005em; color: var(--ui-dlgc-strong); overflow-wrap: anywhere; }
.ui-dlgc__desc { margin: 0; color: var(--ui-dlgc-text); overflow-wrap: anywhere; }

.ui-dlgc__close {
  position: relative;
  display: grid;
  flex: none;
  place-items: center;
  width: 28px;
  height: 28px;
  margin: -3px 0 0;
  padding: 0;
  border: 0;
  border-radius: var(--aui-radius, 6px);
  background: transparent;
  color: var(--ui-dlgc-icon);
  cursor: pointer;
  -webkit-tap-highlight-color: transparent;
  transition: background-color 140ms ease, color 140ms ease, transform 160ms var(--ui-dlgc-ease);
}
.ui-dlgc__close svg { display: block; width: 15px; height: 15px; }
.ui-dlgc__close:hover { background: var(--ui-dlgc-wash); color: var(--ui-dlgc-ink); }
.ui-dlgc__close:active { transform: scale(0.94); }

/*
 * The content scrolls between the fixed header and footer. A hairline shows at the top once it is scrolled and at
 * the bottom while there is more \u2013 drawn by covers that scroll along with the content, so no script is needed
 */
.ui-dlgc__body {
  flex: 1 1 auto;
  min-height: 0;
  padding: 12px 20px 20px;
  overflow: auto;
  overscroll-behavior: contain;
  overflow-wrap: anywhere;
  background:
    linear-gradient(var(--ui-dlgc-surface) 0 0) top / 100% 2px no-repeat local,
    linear-gradient(var(--ui-dlgc-surface) 0 0) bottom / 100% 2px no-repeat local,
    linear-gradient(var(--ui-dlgc-line) 0 0) top / 100% 1px no-repeat scroll,
    linear-gradient(var(--ui-dlgc-line) 0 0) bottom / 100% 1px no-repeat scroll,
    var(--ui-dlgc-surface);
}

/* The actions, aligned to the end; they wrap onto a second line rather than squeezing */
.ui-dlgc__foot {
  display: flex;
  flex: none;
  flex-wrap: wrap;
  align-items: center;
  justify-content: flex-end;
  gap: 8px;
  padding: 0 16px 16px;
}
.ui-dlgc__body + .ui-dlgc__foot { padding-top: 0; }
.ui-dlgc__head + .ui-dlgc__foot { padding-top: 20px; }

/* AlertDialog's own two buttons \u2013 the clean Button's secondary, dark chip and red fill */
.ui-dlgc__btn {
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  height: 28px;
  min-width: 0;
  max-width: 100%;
  margin: 0;
  padding: 0 10px;
  border: 0;
  border-radius: var(--aui-radius, 6px);
  background: var(--ui-dlgc-btn);
  box-shadow: var(--ui-dlgc-btn-shadow);
  color: var(--ui-dlgc-strong);
  font: inherit;
  font-weight: 500;
  white-space: nowrap;
  cursor: pointer;
  -webkit-tap-highlight-color: transparent;
  transition: background-color 140ms ease, box-shadow 140ms ease, color 140ms ease, transform 160ms var(--ui-dlgc-ease), opacity 140ms ease;
}
.ui-dlgc__btn:hover:not(:disabled) { box-shadow: var(--ui-dlgc-btn-shadow-hover); }
.ui-dlgc__btn[data-tone="primary"] { background: var(--ui-dlgc-solid); box-shadow: none; color: var(--ui-dlgc-on-solid); }
.ui-dlgc__btn[data-tone="primary"]:hover { background: var(--ui-dlgc-solid-hover); box-shadow: none; }
.ui-dlgc__btn[data-tone="danger"] { background: var(--ui-dlgc-danger-bg); box-shadow: none; color: var(--ui-dlgc-danger); }
.ui-dlgc__btn[data-tone="danger"]:hover { background: var(--ui-dlgc-danger-bg-hover); box-shadow: none; }
.ui-dlgc__btn:active:not(:disabled):not([data-busy]) { transform: scale(0.97); }
.ui-dlgc__btn:disabled { opacity: 0.4; cursor: default; }
.ui-dlgc__btn-label { overflow: hidden; text-overflow: ellipsis; }
/* Busy: the label keeps the width, a small arc turns in its place */
.ui-dlgc__btn[data-busy] { cursor: progress; }
.ui-dlgc__btn[data-busy] .ui-dlgc__btn-label { visibility: hidden; }
.ui-dlgc__spin {
  position: absolute;
  inset: 0;
  width: 14px;
  height: 14px;
  margin: auto;
  border: 1.5px solid currentColor;
  border-inline-end-color: transparent;
  border-radius: 50%;
  animation: ui-dlgc-turn 700ms linear infinite;
}

.ui-dlgc :is(.ui-dlgc__close, .ui-dlgc__btn):focus-visible {
  outline: 2px solid var(--ui-dlgc-focus);
  outline-offset: 2px;
}

/* The way out: the backdrop fades, the card shrinks a little as it goes */
.ui-dlgc[data-leaving] { pointer-events: none; animation: ui-dlgc-scrim-out ${nu}ms ease both; }
.ui-dlgc[data-leaving] .ui-dlgc__panel { animation: ui-dlgc-out 150ms ease-in both; }

@keyframes ui-dlgc-scrim { from { background-color: transparent; } }
@keyframes ui-dlgc-scrim-out { to { background-color: transparent; } }
@keyframes ui-dlgc-in { from { opacity: 0; transform: translateY(6px) scale(0.97); } }
@keyframes ui-dlgc-out { to { opacity: 0; transform: scale(0.98); } }
@keyframes ui-dlgc-sheet-in { from { transform: translateY(100%); } }
@keyframes ui-dlgc-sheet-out { to { transform: translateY(100%); } }
@keyframes ui-dlgc-turn { to { transform: rotate(1turn); } }

/*
 * Phones (or a narrow frame): a sheet from the bottom \u2013 full width, the actions within the thumb's reach and above
 * the home bar, the content scrolling under the title
 */
@container ui-dlgc (max-width: 520px) {
  .ui-dlgc__panel {
    /* Out over the layer's padding to the edges and the bottom; at least 40px of backdrop stay above it */
    width: calc(100% + 32px);
    max-width: none;
    max-height: calc(100% + 8px);
    margin: auto -16px -24px;
    border-end-start-radius: 0;
    border-end-end-radius: 0;
    animation: ui-dlgc-sheet-in 320ms var(--ui-dlgc-ease) both;
  }
  .ui-dlgc__foot, .ui-dlgc__head:last-child { padding-bottom: max(16px, env(safe-area-inset-bottom)); }
  .ui-dlgc__panel[data-alert] .ui-dlgc__btn { flex: 1 1 0; }
  .ui-dlgc[data-leaving] .ui-dlgc__panel { animation: ui-dlgc-sheet-out ${nu}ms cubic-bezier(0.4, 0, 1, 1) both; }
}

/* Touch screens: bigger targets \u2013 the look stays */
@media (pointer: coarse) {
  .ui-dlgc__btn { height: 36px; padding: 0 14px; }
  .ui-dlgc__close { width: 32px; height: 32px; margin: -5px -2px 0 0; }
}

@media (prefers-reduced-motion: reduce) {
  .ui-dlgc, .ui-dlgc__panel, .ui-dlgc[data-leaving], .ui-dlgc[data-leaving] .ui-dlgc__panel { animation-duration: 1ms; }
  .ui-dlgc__spin { animation-duration: 1.6s; }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-dlgc {
  --ui-dlgc-scrim: rgba(0, 0, 0, 0.5);
  --ui-dlgc-surface: var(--aui-overlay, var(--aui-surface, #1b1b1e));
  --ui-dlgc-strong: var(--aui-ink, #ffffff);
  --ui-dlgc-ink: var(--aui-ink, rgba(255, 255, 255, 0.9));
  --ui-dlgc-text: rgba(255, 255, 255, 0.62);
  --ui-dlgc-icon: var(--aui-muted, rgba(255, 255, 255, 0.46));
  --ui-dlgc-line: var(--aui-border, rgba(255, 255, 255, 0.08));
  --ui-dlgc-wash: rgba(255, 255, 255, 0.06);
  --ui-dlgc-shadow: var(--aui-shadow-popover, 0 0 0 0.5px var(--aui-border-strong, rgba(255, 255, 255, 0.14)), 0 24px 48px -12px rgba(0, 0, 0, 0.6));
  --ui-dlgc-btn: #232326;
  --ui-dlgc-btn-shadow: 0 0 0 0.5px var(--aui-border, rgba(255, 255, 255, 0.12)), 0 1px 2px rgba(0, 0, 0, 0.4);
  --ui-dlgc-btn-shadow-hover: 0 0 0 0.5px var(--aui-border-strong, rgba(255, 255, 255, 0.18)), 0 1px 3px rgba(0, 0, 0, 0.45);
  --ui-dlgc-solid: var(--aui-primary, rgba(255, 255, 255, 0.9));
  --ui-dlgc-solid-hover: rgba(255, 255, 255, 0.82);
  --ui-dlgc-on-solid: var(--aui-on-primary, #161618);
  --ui-dlgc-danger: var(--aui-danger, #ff8a7a);
  --ui-dlgc-danger-bg: rgba(255, 107, 95, 0.14);
  --ui-dlgc-danger-bg-hover: rgba(255, 107, 95, 0.2);
  --ui-dlgc-focus: var(--aui-focus, rgba(77, 141, 255, 0.8));
  color-scheme: dark;
}

/* Hover of the dark chip follows its fill \u2013 also a brand color from --aui-primary */
@supports (color: color-mix(in srgb, red 50%, transparent)) {
  .ui-dlgc { --ui-dlgc-solid-hover: color-mix(in srgb, var(--ui-dlgc-solid) 91%, transparent); }
}
`;var ja=N(de(),1),Te=N(D(),1);function hr({label:e,hint:t,error:a,prefix:i,suffix:n,size:r="md",optional:o=!1,clearable:c=!1,copyable:l=!1,counter:u=!1,onClear:d,onKeyDown:g,className:s,inputClassName:p,id:_,type:x="text",value:E,defaultValue:f,onChange:m,disabled:h,readOnly:v,maxLength:S,ref:R,"aria-describedby":b,...M}){let w=(0,ja.useId)(),k=_??`${w}-input`,z=`${w}-message`,y=`${w}-count`,T=(0,ja.useRef)(null),[K,G]=(0,ja.useState)(String(f??"")),C=E!=null?String(E):K,A=x==="password",[H,L]=(0,ja.useState)(!1),[I,O]=(0,ja.useState)(!1),q=(0,ja.useRef)(0);(0,ja.useEffect)(()=>()=>window.clearTimeout(q.current),[]);let Y=!!a||M["aria-invalid"]===!0||M["aria-invalid"]==="true",Z=Bc(a)?a:Bc(t)?t:null,X=u&&typeof S=="number",j=e==null&&!M["aria-label"]&&!M["aria-labelledby"]&&typeof M.placeholder=="string"?M.placeholder:void 0;(0,ja.useEffect)(()=>{let ee=T.current?.form;if(!ee||E!==void 0)return;let ge=()=>window.setTimeout(()=>G(T.current?.value??""));return ee.addEventListener("reset",ge),()=>ee.removeEventListener("reset",ge)},[E]);let B=c&&!h&&!v&&C.length>0,P=O2.includes(r)?r:"md",$=()=>{let ee=T.current;ee&&(Object.getOwnPropertyDescriptor(HTMLInputElement.prototype,"value")?.set?.call(ee,""),ee.dispatchEvent(new Event("input",{bubbles:!0})),ee.focus(),d?.())},J=async()=>{try{await navigator.clipboard.writeText(C)}catch{T.current?.select();return}O(!0),window.clearTimeout(q.current),q.current=window.setTimeout(()=>O(!1),1600)};return(0,Te.jsxs)("div",{className:["ui-tfc",s].filter(Boolean).join(" "),"data-size":P,"data-invalid":Y||void 0,"data-disabled":h||void 0,"data-readonly":v||void 0,children:[(0,Te.jsx)("style",{href:"ui-text-field-clean",precedence:"default",children:K2}),e!=null&&(0,Te.jsxs)("div",{className:"ui-tfc__head",children:[(0,Te.jsx)("label",{className:"ui-tfc__label",htmlFor:k,children:e}),o&&(0,Te.jsx)("span",{className:"ui-tfc__optional",children:"Optional"})]}),(0,Te.jsxs)("div",{className:"ui-tfc__box",onPointerDown:ee=>{ee.target===T.current||ee.target.closest("button")||(ee.preventDefault(),T.current?.focus())},children:[i!=null&&(0,Te.jsx)("span",{className:"ui-tfc__affix","data-side":"start",children:typeof i=="string"?(0,Te.jsx)("span",{className:"ui-tfc__affix-text",children:i}):i}),(0,Te.jsx)("input",{...M,ref:ee=>{T.current=ee,typeof R=="function"?R(ee):R&&(R.current=ee)},id:k,className:["ui-tfc__input",p].filter(Boolean).join(" "),type:A&&H?"text":x,value:E,defaultValue:f,disabled:h,readOnly:v,maxLength:S,"aria-label":M["aria-label"]??j,"aria-invalid":Y||void 0,"aria-describedby":[b,Z?z:null,X?y:null].filter(Boolean).join(" ")||void 0,dir:M.dir??"auto","data-revealed":A?H?"true":"false":void 0,onKeyDown:ee=>{ee.key==="Escape"&&B&&(ee.preventDefault(),$()),g?.(ee)},onChange:ee=>{E===void 0&&G(ee.target.value),m?.(ee)}}),n!=null&&(0,Te.jsx)("span",{className:"ui-tfc__affix","data-side":"end",children:n}),B&&(0,Te.jsx)("button",{type:"button",className:"ui-tfc__action","aria-label":"Clear",tabIndex:-1,onClick:$,children:(0,Te.jsx)(B2,{})}),A&&!h&&(0,Te.jsx)("button",{type:"button",className:"ui-tfc__action","aria-label":H?"Hide password":"Show password","aria-pressed":H,onClick:()=>L(ee=>!ee),children:(0,Te.jsx)("span",{className:"ui-tfc__swap",children:H?(0,Te.jsx)(q2,{}):(0,Te.jsx)(U2,{})},H?"hide":"show")}),l&&(0,Te.jsx)("button",{type:"button",className:"ui-tfc__action","data-copied":I||void 0,"aria-label":I?"Copied":"Copy",onClick:J,disabled:h||!C,children:(0,Te.jsx)("span",{className:"ui-tfc__swap",children:I?(0,Te.jsx)(Y2,{}):(0,Te.jsx)(j2,{})},I?"done":"copy")}),l&&(0,Te.jsx)("span",{className:"ui-tfc__sr",role:"status",children:I?"Copied":""})]}),(Z||X)&&(0,Te.jsxs)("div",{className:"ui-tfc__foot",children:[(0,Te.jsx)("p",{className:"ui-tfc__message",id:z,dir:"auto","aria-live":Bc(a)?"polite":void 0,children:Z},Bc(a)?"error":"hint"),X&&(0,Te.jsxs)("span",{className:"ui-tfc__count",id:y,"data-full":C.length===S||void 0,"data-over":C.length>S||void 0,children:[C.length,"/",S]})]})]})}var O2=["sm","md","lg"],Bc=e=>e!=null&&typeof e!="boolean"&&e!=="";function B2(){return(0,Te.jsx)("svg",{viewBox:"0 0 24 24",width:"16",height:"16",fill:"currentColor","aria-hidden":"true",children:(0,Te.jsx)("path",{d:"M12 2.25c-5.385 0-9.75 4.365-9.75 9.75s4.365 9.75 9.75 9.75 9.75-4.365 9.75-9.75S17.385 2.25 12 2.25Zm3.53 12.22a.75.75 0 1 1-1.06 1.06L12 13.06l-2.47 2.47a.75.75 0 0 1-1.06-1.06L10.94 12 8.47 9.53a.75.75 0 0 1 1.06-1.06L12 10.94l2.47-2.47a.75.75 0 1 1 1.06 1.06L13.06 12l2.47 2.47Z"})})}function U2(){return(0,Te.jsxs)("svg",{viewBox:"0 0 24 24",width:"16",height:"16",fill:"none",stroke:"currentColor",strokeWidth:"1.6",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:[(0,Te.jsx)("path",{d:"M21.544 11.045C21.848 11.471 22 11.685 22 12c0 .316-.152.529-.456.955C20.178 14.871 16.689 19 12 19c-4.69 0-8.178-4.13-9.544-6.045C2.152 12.529 2 12.315 2 12c0-.316.152-.529.456-.955C3.822 9.129 7.311 5 12 5c4.69 0 8.178 4.13 9.544 6.045Z"}),(0,Te.jsx)("path",{d:"M15 12a3 3 0 1 0-6 0 3 3 0 0 0 6 0Z"})]})}function q2(){return(0,Te.jsxs)("svg",{viewBox:"0 0 24 24",width:"16",height:"16",fill:"none",stroke:"currentColor",strokeWidth:"1.6",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:[(0,Te.jsx)("path",{d:"M19.439 15.439c.996-.91 1.719-1.82 2.105-2.36.304-.426.456-.64.456-.955 0-.316-.152-.529-.456-.955C20.178 9.253 16.689 5.124 12 5.124c-.908 0-1.77.155-2.582.418M6.74 6.869c-2.09 1.267-3.6 3.083-4.284 4.04-.304.426-.456.64-.456.955 0 .316.152.529.456.955C3.822 14.735 7.311 18.864 12 18.864c2.008 0 3.786-.757 5.26-1.746"}),(0,Te.jsx)("path",{d:"M9.858 10a2.98 2.98 0 0 0-.858 2.124 3 3 0 0 0 5.124 2.12M3 3l18 18"})]})}function j2(){return(0,Te.jsxs)("svg",{viewBox:"0 0 24 24",width:"16",height:"16",fill:"none",stroke:"currentColor",strokeWidth:"1.6",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:[(0,Te.jsx)("path",{d:"M9 15c0-2.828 0-4.243.879-5.121C10.757 9 12.172 9 15 9h1c2.828 0 4.243 0 5.121.879C22 10.757 22 12.172 22 15v1c0 2.828 0 4.243-.879 5.121C20.243 22 18.828 22 16 22h-1c-2.828 0-4.243 0-5.121-.879C9 20.243 9 18.828 9 16v-1Z"}),(0,Te.jsx)("path",{d:"M17 9c-.003-2.957-.047-4.489-.908-5.538a4 4 0 0 0-.554-.554C14.43 2 12.788 2 9.5 2c-3.287 0-4.931 0-6.038.908a4 4 0 0 0-.554.554C2 4.57 2 6.212 2 9.5c0 3.287 0 4.931.908 6.038a4 4 0 0 0 .554.554c1.05.86 2.58.906 5.538.908"})]})}function Y2(){return(0,Te.jsx)("svg",{viewBox:"0 0 24 24",width:"16",height:"16",fill:"none",stroke:"currentColor",strokeWidth:"1.8",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:(0,Te.jsx)("path",{className:"ui-tfc__check",d:"M5 12.5 9.5 17 19 7",pathLength:1})})}var K2=`
/* Colors and motion as variables \u2013 override them on .ui-tfc (see Theming in the docs) */
.ui-tfc {
  --ui-tfc-title: var(--aui-ink, rgba(0, 0, 0, 0.88));
  --ui-tfc-ink: var(--aui-ink, rgba(0, 0, 0, 0.88));
  --ui-tfc-muted: var(--aui-muted, rgba(0, 0, 0, 0.61));
  --ui-tfc-subtle: var(--aui-muted, rgba(0, 0, 0, 0.45));
  --ui-tfc-faint: var(--aui-placeholder, rgba(0, 0, 0, 0.3));
  --ui-tfc-icon: var(--aui-muted, rgba(0, 0, 0, 0.447));
  --ui-tfc-surface: var(--aui-surface, #ffffff);
  --ui-tfc-wash: rgba(0, 0, 0, 0.04);
  --ui-tfc-readonly: rgba(0, 0, 0, 0.02);
  --ui-tfc-shadow: 0 0 0 0.5px var(--aui-border, rgba(0, 0, 0, 0.08)), 0 1px 1px -1px rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.05);
  --ui-tfc-shadow-hover: 0 0 0 0.5px var(--aui-border-strong, rgba(0, 0, 0, 0.13)), 0 1px 1px -1px rgba(0, 0, 0, 0.12), 0 1px 2px 0 rgba(0, 0, 0, 0.06);
  --ui-tfc-shadow-focus: 0 0 0 1px var(--aui-border-strong, rgba(0, 0, 0, 0.28)), 0 1px 2px 0 rgba(0, 0, 0, 0.06);
  --ui-tfc-danger: var(--aui-danger, #c4320a);
  --ui-tfc-danger-edge: color-mix(in srgb, var(--aui-red, #f04438) 55%, transparent);
  --ui-tfc-danger-edge-focus: rgba(229, 72, 77, 0.8);
  --ui-tfc-success: var(--aui-success, #1e8a4f);
  --ui-tfc-focus: var(--aui-focus, rgba(0, 96, 226, 0.7));
  --ui-tfc-ease: cubic-bezier(0.22, 1, 0.36, 1);

  --h: 32px;
  --px: 10px;
  --fs: 13px;
  --radius: var(--aui-radius, 7px);

  display: flex;
  flex-direction: column;
  gap: 6px;
  min-width: 0;
  font-family: var(--aui-font, "Inter", "InterVariable", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif);
  font-size: 13px;
  line-height: 20px;
  color: var(--ui-tfc-ink);
  -webkit-font-smoothing: antialiased;
}
.ui-tfc[data-size="sm"] { --h: 28px; --px: 8px; --fs: 13px; --radius: calc(var(--aui-radius, 7px) - 1px); }
.ui-tfc[data-size="lg"] { --h: 36px; --px: 12px; --fs: 14px; --radius: calc(var(--aui-radius, 7px) + 1px); }
/* Touch screens: a comfortable tap height, and 16px text so iOS doesn't zoom in on focus */
@media (pointer: coarse) {
  .ui-tfc { --fs: 16px; }
  .ui-tfc[data-size="sm"] { --h: 34px; }
  .ui-tfc[data-size="md"] { --h: 38px; }
  .ui-tfc[data-size="lg"] { --h: 40px; }
}

.ui-tfc__head { display: flex; align-items: baseline; gap: 6px; min-width: 0; }
.ui-tfc__label { min-width: 0; font-weight: 500; color: var(--ui-tfc-title); overflow-wrap: anywhere; cursor: default; }
.ui-tfc__optional { flex: none; font-size: 12px; line-height: 16px; color: var(--ui-tfc-subtle); }

/* The box: white, a hairline shadow as its edge; hover and focus only make that edge firmer */
.ui-tfc__box {
  display: flex;
  align-items: center;
  gap: 6px;
  box-sizing: border-box;
  height: var(--h);
  min-width: 0;
  padding-block: 0;
  padding-inline: var(--px) calc(var(--px) - 4px);
  border-radius: var(--radius);
  background: var(--ui-tfc-surface);
  box-shadow: var(--ui-tfc-shadow);
  cursor: text;
  transition: box-shadow 140ms ease, background-color 140ms ease;
}
/* Without a button at the end, both sides sit at the same distance */
.ui-tfc__box:not(:has(.ui-tfc__action)) { padding-inline-end: var(--px); }
.ui-tfc__box:hover { box-shadow: var(--ui-tfc-shadow-hover); }
.ui-tfc__box:focus-within { box-shadow: var(--ui-tfc-shadow-focus); }
.ui-tfc[data-invalid] .ui-tfc__box { box-shadow: 0 0 0 1px var(--ui-tfc-danger-edge), 0 1px 2px 0 rgba(0, 0, 0, 0.05); }
.ui-tfc[data-invalid] .ui-tfc__box:focus-within { box-shadow: 0 0 0 1px var(--ui-tfc-danger-edge-focus), 0 1px 2px 0 rgba(0, 0, 0, 0.05); }
.ui-tfc[data-readonly] .ui-tfc__box { background: var(--ui-tfc-readonly); box-shadow: 0 0 0 0.5px rgba(0, 0, 0, 0.08); cursor: default; }
.ui-tfc[data-disabled] .ui-tfc__box { background: var(--ui-tfc-readonly); box-shadow: 0 0 0 0.5px rgba(0, 0, 0, 0.06); cursor: not-allowed; }
.ui-tfc[data-disabled] { opacity: 0.55; }
.ui-tfc[data-invalid] .ui-tfc__box { animation: ui-tfc-nudge 320ms var(--ui-tfc-ease); }

.ui-tfc__input {
  flex: 1;
  min-width: 0;
  height: 100%;
  margin: 0;
  padding: 0;
  border: 0;
  outline: 0;
  background: transparent;
  font: inherit;
  font-size: var(--fs);
  color: var(--ui-tfc-ink);
  text-overflow: ellipsis;
  -webkit-appearance: none;
  appearance: none;
}
/* Next to a prefix or suffix the value keeps at least 6em \u2013 they shrink first */
.ui-tfc__box:has(> .ui-tfc__affix) .ui-tfc__input { flex: 1 0 6em; min-width: 6em; }
.ui-tfc__input::placeholder { color: var(--ui-tfc-faint); opacity: 1; }
.ui-tfc__input:disabled { cursor: not-allowed; }
.ui-tfc__input[type="search"]::-webkit-search-cancel-button { display: none; }
.ui-tfc__input[type="number"] { -moz-appearance: textfield; font-variant-numeric: tabular-nums; }
.ui-tfc__input[type="number"]::-webkit-inner-spin-button,
.ui-tfc__input[type="number"]::-webkit-outer-spin-button { -webkit-appearance: none; margin: 0; }
/* Revealing a password: the characters come out of a short blur */
.ui-tfc__input[data-revealed] { animation: ui-tfc-reveal 260ms var(--ui-tfc-ease); }
.ui-tfc__input[data-revealed="false"] { animation-name: ui-tfc-reveal-hide; }

/* Prefix and suffix: quiet text or an icon inside the box */
.ui-tfc__affix {
  display: inline-flex;
  flex: 0 1 auto;
  align-items: center;
  min-width: 0;
  max-width: 70%;
  font-size: var(--fs);
  color: var(--ui-tfc-subtle);
  white-space: nowrap;
  user-select: none;
  overflow: hidden;
  text-overflow: ellipsis;
}
/* Text right against the value, as if it were part of it ("https://" + "acme") */
.ui-tfc__affix[data-side="start"] { margin-inline-end: -6px; }
.ui-tfc__affix[data-side="end"] { max-width: 40%; margin-inline-start: -6px; }
/* A long prefix loses its start: "\u2026/workspaces/" stays next to the value */
.ui-tfc__affix-text { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.ui-tfc__affix[data-side="start"]:dir(ltr) .ui-tfc__affix-text { direction: rtl; text-align: left; }
.ui-tfc__affix[data-side="start"]:dir(ltr) .ui-tfc__affix-text::after { content: "\\200E"; }
/* An icon keeps its distance */
.ui-tfc__affix[data-side]:has(> svg) { margin: 0; color: var(--ui-tfc-icon); }
.ui-tfc__affix > svg { display: block; width: 16px; height: 16px; flex: none; }

/* Clear, reveal and copy: small ghost buttons at the end */
.ui-tfc__action {
  display: grid;
  place-items: center;
  flex: none;
  width: calc(var(--h) - 8px);
  height: calc(var(--h) - 8px);
  position: relative;
  max-width: 26px;
  max-height: 26px;
  margin: 0;
  padding: 0;
  border: 0;
  border-radius: 5px;
  background: transparent;
  color: var(--ui-tfc-icon);
  cursor: pointer;
  -webkit-tap-highlight-color: transparent;
  transition: background-color 140ms ease, color 140ms ease;
}
.ui-tfc__action + .ui-tfc__action { margin-left: -4px; }
/* Touch screens: bigger buttons and a hit area that reaches past them */
@media (pointer: coarse) {
  .ui-tfc__action { width: 32px; height: 32px; max-width: none; max-height: none; }
  .ui-tfc__action::before { content: ""; position: absolute; inset: -4px; }
}
.ui-tfc__action:hover:not(:disabled) { background: var(--ui-tfc-wash); color: var(--ui-tfc-ink); }
.ui-tfc__action:focus-visible { outline: 2px solid var(--ui-tfc-focus); outline-offset: -2px; }
.ui-tfc__action:disabled { opacity: 0.4; cursor: default; }
.ui-tfc__action[data-copied] { color: var(--ui-tfc-success); }
.ui-tfc__action svg { display: block; }
.ui-tfc__swap { display: grid; animation: ui-tfc-swap 280ms var(--ui-tfc-ease); }
.ui-tfc__check { stroke-dasharray: 1; animation: ui-tfc-draw 320ms 60ms var(--ui-tfc-ease) both; }

/* Under the field: the hint, or the error in its place, and the count */
.ui-tfc__foot { display: flex; align-items: flex-start; gap: 12px; min-width: 0; }
.ui-tfc__message {
  flex: 1;
  min-width: 0;
  margin: 0;
  font-size: 12px;
  line-height: 16px;
  color: var(--ui-tfc-subtle);
  overflow-wrap: anywhere;
  animation: ui-tfc-message 260ms var(--ui-tfc-ease);
}
.ui-tfc[data-invalid] .ui-tfc__message { color: var(--ui-tfc-danger); }
.ui-tfc__count { flex: none; margin-left: auto; font-size: 12px; line-height: 16px; font-variant-numeric: tabular-nums; color: var(--ui-tfc-faint); transition: color 140ms ease; }
.ui-tfc__count[data-over] { color: var(--ui-tfc-danger); }
.ui-tfc__sr { position: absolute; width: 1px; height: 1px; margin: -1px; padding: 0; overflow: hidden; clip: rect(0 0 0 0); white-space: nowrap; border: 0; }
.ui-tfc__count[data-full] { color: var(--ui-tfc-muted); }

@keyframes ui-tfc-nudge {
  30% { transform: translateX(-3px); }
  65% { transform: translateX(2px); }
}
@keyframes ui-tfc-message {
  from { opacity: 0; transform: translateY(-3px); filter: blur(2px); }
}
@keyframes ui-tfc-reveal {
  from { filter: blur(4px); opacity: 0.4; }
}
@keyframes ui-tfc-reveal-hide {
  from { filter: blur(3px); opacity: 0.5; }
}
@keyframes ui-tfc-swap {
  from { opacity: 0; transform: scale(0.6); filter: blur(2px); }
}
@keyframes ui-tfc-draw {
  from { stroke-dashoffset: 1; }
  to { stroke-dashoffset: 0; }
}

@media (prefers-reduced-motion: reduce) {
  .ui-tfc *, .ui-tfc[data-invalid] .ui-tfc__box { animation-duration: 1ms !important; }
  .ui-tfc__box { transition-duration: 1ms; }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-tfc {
  --ui-tfc-title: var(--aui-ink, rgba(255, 255, 255, 0.92));
  --ui-tfc-ink: var(--aui-ink, rgba(255, 255, 255, 0.9));
  --ui-tfc-muted: var(--aui-muted, rgba(255, 255, 255, 0.62));
  --ui-tfc-subtle: var(--aui-muted, rgba(255, 255, 255, 0.46));
  --ui-tfc-faint: var(--aui-placeholder, rgba(255, 255, 255, 0.3));
  --ui-tfc-icon: var(--aui-muted, rgba(255, 255, 255, 0.5));
  --ui-tfc-surface: var(--aui-surface, #1c1c1e);
  --ui-tfc-wash: rgba(255, 255, 255, 0.07);
  --ui-tfc-readonly: rgba(255, 255, 255, 0.03);
  --ui-tfc-shadow: 0 0 0 0.5px var(--aui-border, rgba(255, 255, 255, 0.14)), 0 1px 2px 0 rgba(0, 0, 0, 0.4);
  --ui-tfc-shadow-hover: 0 0 0 0.5px var(--aui-border-strong, rgba(255, 255, 255, 0.2)), 0 1px 2px 0 rgba(0, 0, 0, 0.4);
  --ui-tfc-shadow-focus: 0 0 0 1px var(--aui-border-strong, rgba(255, 255, 255, 0.3)), 0 1px 2px 0 rgba(0, 0, 0, 0.4);
  --ui-tfc-danger: var(--aui-danger, #ff8a7a);
  --ui-tfc-danger-edge: color-mix(in srgb, var(--aui-red, #ff6b5f) 50%, transparent);
  --ui-tfc-danger-edge-focus: rgba(255, 99, 105, 0.75);
  --ui-tfc-success: var(--aui-success, #7dcf9f);
  --ui-tfc-focus: var(--aui-focus, rgba(77, 141, 255, 0.8));
}
:where(.dark, [data-theme="dark"]) .ui-tfc[data-readonly] .ui-tfc__box,
:where(.dark, [data-theme="dark"]) .ui-tfc[data-disabled] .ui-tfc__box { box-shadow: 0 0 0 0.5px rgba(255, 255, 255, 0.12); }
`;var Uc=N(D(),1);function ou(){return(0,Uc.jsx)(Z0,{title:"Undang anggota",description:"Tambahkan satu anggota ke workspace.",trigger:(0,Uc.jsx)(ga,{children:"Buka dialog"}),children:(0,Uc.jsx)(hr,{label:"Email",type:"email",placeholder:"nama@contoh.test"})})}var em=N(de(),1);var Ue=N(de(),1),Re=N(D(),1);function Q0({trigger:e,items:t,align:a="start",side:i="bottom",title:n,header:r,open:o,defaultOpen:c=!1,onOpenChange:l,menuClassName:u,width:d,empty:g="Nothing here yet",className:s,"aria-label":p}){let _=(0,Ue.useId)(),x=`${_}-trigger`,E=`${_}-menu`,f=`${_}-title`,[m,h]=(0,Ue.useState)(c),v=o??m,S=(0,Ue.useRef)(null),R=(0,Ue.useRef)(null),b=(0,Ue.useRef)("first"),M=(0,Ue.useRef)(!v);v||(M.current=!0);let w=(0,Ue.useRef)(x),k=Array.isArray(t)?t.filter(Boolean):[],z=H=>{H!==v&&(o===void 0&&h(H),l?.(H))},y=()=>G2(S.current,R.current),T=H=>{H==="now"&&y()?.focus({preventScroll:!0}),z(!1),H===!0&&X2(y())},K=H=>{b.current=H?.detail?"menu":"first",z(!v)};(0,Ue.useEffect)(()=>{let H=y();H&&(H.id||(H.id=x),H.hasAttribute("aria-haspopup")||H.setAttribute("aria-haspopup","menu"),w.current=H.id)},[]),(0,Ue.useLayoutEffect)(()=>{let H=R.current;if(!v||!H)return;W0(H);let L=()=>S.current&&F0(H,S.current.getBoundingClientRect(),i,a,6);L(),window.addEventListener("resize",L),window.addEventListener("scroll",L,!0);let I=typeof ResizeObserver>"u"?null:new ResizeObserver(L);return I?.observe(H),()=>{window.removeEventListener("resize",L),window.removeEventListener("scroll",L,!0),I?.disconnect(),J0(H)}},[v,i,a]),(0,Ue.useEffect)(()=>{if(!v)return;let H=R.current?.querySelector(":scope > .ui-dmc__list"),L=b.current;if(!H||!M.current)return;if(L==="menu")return H.focus({preventScroll:!0});let I=_o(H),O=I.find(q=>q.getAttribute("aria-checked")==="true");br((L==="last"?I[I.length-1]:O??I[0])??H)},[v]),(0,Ue.useEffect)(()=>{if(!v)return;let H=L=>{S.current?.contains(L.target)||T(!1)};return document.addEventListener("pointerdown",H,!0),()=>document.removeEventListener("pointerdown",H,!0)});let G=H=>{v||H.key!=="ArrowDown"&&H.key!=="ArrowUp"||R.current?.contains(H.target)||(H.preventDefault(),b.current=H.key==="ArrowUp"?"last":"first",z(!0))},C=H=>{let L=H.relatedTarget;v&&L&&!S.current?.contains(L)&&T(!1)},A={id:x,"aria-haspopup":"menu","aria-expanded":v,"aria-controls":v?E:void 0,onClick:K};return(0,Re.jsxs)("span",{ref:S,className:["ui-dmc",s].filter(Boolean).join(" "),onKeyDown:G,onBlur:C,children:[(0,Re.jsx)("style",{href:"ui-dropdown-menu-clean",precedence:"default",children:I2}),e({open:v,toggle:K,triggerProps:A}),v&&(0,Re.jsxs)("div",{ref:R,className:["ui-dmc__panel",u].filter(Boolean).join(" "),popover:"manual","data-side":i,"data-align":a,style:d!=null?{width:d,maxWidth:"calc(100vw - 16px)"}:void 0,children:[r,n&&(0,Re.jsx)("span",{className:"ui-dmc__title",id:f,children:n}),(0,Re.jsx)(I0,{id:E,items:k,empty:g,labelledBy:n?f:p?void 0:w.current,label:n?void 0:p,onPick:()=>T(!0),onClose:T})]})]})}function I0({id:e,items:t,empty:a,labelledBy:i,label:n,onPick:r,onClose:o,onBack:c}){let l=(0,Ue.useId)(),u=(0,Ue.useRef)(null),[d,g]=(0,Ue.useState)(null),[s,p]=(0,Ue.useState)(null),_=(0,Ue.useRef)(0),x=(0,Ue.useRef)(null),E=(0,Ue.useRef)({text:"",at:0});(0,Ue.useEffect)(()=>()=>window.clearTimeout(_.current),[]);let f=()=>{window.clearTimeout(_.current),x.current=null},m=(y,T,K)=>{window.clearTimeout(_.current),x.current=K,_.current=window.setTimeout(()=>{x.current=null,y()},T)},h=y=>u.current?.querySelector(`:scope > [data-index="${y}"]`)??null,v=(y,T)=>{f(),p(K=>K?.index===y?T?{index:y,focus:T}:K:{index:y,focus:T}),T&&s?.index===y&&br(_o(document.getElementById(`${l}-sub`)?.querySelector(".ui-dmc__list")??null)[0])},S=()=>{let y=s?.index;p(null),y!=null&&br(h(y))},R=(y,T)=>{let K=t[y];if(!(!K||K.disabled)){if(K.submenu){!T&&s?.index===y&&!s.focus?p(null):v(y,T);return}K.onSelect?.(),K.keepOpen||r()}},b=y=>{let T=Date.now();E.current.text=T-E.current.at>700?y:E.current.text+y,E.current.at=T;let K=E.current.text.toLowerCase(),G=_o(u.current),C=G.indexOf(document.activeElement),A=K.length===1?C+1:Math.max(C,0);for(let H=0;H<G.length;H++){let L=G[(A+H)%G.length];if((t[Number(L.dataset.index)]?.label??"").toLowerCase().startsWith(K))return br(L)}},M=y=>{let T=_o(u.current),K=T.indexOf(document.activeElement),G=K>=0?Number(T[K].dataset.index):-1,C=G>=0?t[G]:void 0,A=()=>{y.preventDefault(),y.stopPropagation()},H=L=>{A(),s&&p(null),T.length&&br(T[(L+T.length)%T.length])};switch(y.key){case"ArrowDown":return H(K+1);case"ArrowUp":return H(K<0?-1:K-1);case"Home":case"PageUp":return H(0);case"End":case"PageDown":return H(-1);case"ArrowRight":C?.submenu&&(A(),v(G,!0));return;case"ArrowLeft":c&&(A(),c());return;case"Escape":return A(),c?c():o("now");case"Enter":case" ":return A(),y.key===" "&&Date.now()-E.current.at<700?b(" "):R(G,!0);case"Tab":return o("now");default:y.key.length===1&&!y.metaKey&&!y.ctrlKey&&!y.altKey&&(A(),b(y.key))}},w=y=>{let T=y.target;if(T===u.current||T.parentElement!==u.current)return g(null);g({top:T.offsetTop,height:T.offsetHeight,danger:T.hasAttribute("data-danger")})},k=y=>{let T=y.relatedTarget;(!T||T.parentElement!==u.current)&&g(null)},z=s?t[s.index]?.submenu:void 0;return(0,Re.jsxs)(Re.Fragment,{children:[(0,Re.jsxs)("div",{ref:u,id:e,className:"ui-dmc__list",role:"menu","aria-orientation":"vertical","aria-labelledby":i,"aria-label":n,tabIndex:-1,onKeyDown:M,onFocus:w,onBlur:k,onPointerLeave:()=>{f(),u.current?.contains(document.activeElement)&&document.activeElement!==u.current&&u.current?.focus({preventScroll:!0})},children:[d&&(0,Re.jsx)("span",{className:"ui-dmc__glow","aria-hidden":"true","data-danger":d.danger||void 0,style:{transform:`translateY(${d.top}px)`,height:d.height}}),t.length===0&&(0,Re.jsx)("span",{className:"ui-dmc__empty",children:a}),t.map((y,T)=>{let K=y.checked!==void 0&&!y.submenu,G=K?y.type==="checkbox"?"menuitemcheckbox":"menuitemradio":"menuitem",C=s?.index===T;return(0,Re.jsxs)(Ue.Fragment,{children:[y.divider&&T>0&&(0,Re.jsx)("span",{className:"ui-dmc__sep",role:"separator"}),(0,Re.jsxs)("div",{className:"ui-dmc__item",role:G,tabIndex:-1,"data-index":T,"aria-checked":K?!!y.checked:void 0,"aria-disabled":y.disabled||void 0,"aria-haspopup":y.submenu?"menu":void 0,"aria-expanded":y.submenu?C:void 0,"aria-controls":y.submenu&&C?`${l}-sub-list`:void 0,"data-danger":y.danger||void 0,"data-rich":y.description?"":void 0,"data-open":C||void 0,onPointerDown:A=>A.preventDefault(),onPointerMove:A=>{let H=A.currentTarget;if(y.disabled){document.activeElement!==u.current&&u.current?.focus({preventScroll:!0});return}document.activeElement!==H&&H.focus({preventScroll:!0}),y.submenu?C?f():x.current!==T&&m(()=>v(T,!1),90,T):s?x.current!==-1&&m(()=>p(null),220,-1):f()},onClick:A=>R(T,A.detail===0),children:[(y.logo||y.icon)&&(0,Re.jsx)("span",{className:"ui-dmc__icon","data-logo":y.logo?"":void 0,"aria-hidden":"true",children:y.logo??(0,Re.jsx)(Z2,{icon:y.icon})}),(0,Re.jsxs)("span",{className:"ui-dmc__label",children:[(0,Re.jsx)("span",{className:"ui-dmc__text",title:y.label,children:y.label}),y.description&&(0,Re.jsx)("span",{className:"ui-dmc__desc",title:y.description,children:y.description})]}),y.shortcut&&(0,Re.jsx)("kbd",{className:"ui-dmc__kbd",children:y.shortcut}),y.submenu&&(0,Re.jsx)("span",{className:"ui-dmc__more","aria-hidden":"true",children:(0,Re.jsx)(P2,{})}),K&&(0,Re.jsx)("span",{className:"ui-dmc__check","aria-hidden":"true",children:y.checked&&(0,Re.jsx)(Q2,{})})]})]},`${T}-${y.label}`)})]}),s&&z&&(0,Re.jsx)(V2,{id:`${l}-sub`,listId:`${l}-sub-list`,row:()=>h(s.index),items:z,focus:s.focus,label:t[s.index]?.label,onEnter:()=>f(),onBack:S,onPick:r,onClose:o})]})}function V2({id:e,listId:t,row:a,items:i,focus:n,label:r,onEnter:o,onBack:c,onPick:l,onClose:u}){let d=(0,Ue.useRef)(null);return(0,Ue.useLayoutEffect)(()=>{let g=d.current;if(!g)return;W0(g);let s=()=>{let p=a()?.getBoundingClientRect();p&&F0(g,new DOMRect(p.left-4,p.top-4,p.width+8,p.height+8),"right","start",4)};return s(),window.addEventListener("resize",s),window.addEventListener("scroll",s,!0),()=>{window.removeEventListener("resize",s),window.removeEventListener("scroll",s,!0),J0(g)}},[]),(0,Ue.useEffect)(()=>{n&&br(_o(d.current?.querySelector(".ui-dmc__list")??null)[0])},[n]),(0,Re.jsx)("div",{ref:d,id:e,className:"ui-dmc__panel","data-sub":"",popover:"manual",onPointerEnter:o,children:(0,Re.jsx)(I0,{id:t,items:i,label:r,onPick:l,onClose:u,onBack:c})})}var _o=e=>e?[...e.querySelectorAll(':scope > [role^="menuitem"]:not([aria-disabled="true"])')]:[];function br(e){e&&(e.focus({preventScroll:!0}),e.scrollIntoView?.({block:"nearest"}))}function G2(e,t){if(!e)return null;let a=e.querySelectorAll("button, [href], input, [tabindex]");for(let i of a)if(!t?.contains(i))return i;return null}var X2=e=>window.setTimeout(()=>{let t=document.activeElement;e?.isConnected&&(!t||t===document.body)&&e.focus({preventScroll:!0})});function W0(e){"showPopover"in e&&!e.matches(":popover-open")&&e.showPopover()}function J0(e){"hidePopover"in e&&e.isConnected&&e.matches(":popover-open")&&e.hidePopover()}function F0(e,t,a,i,n){e.style.setProperty("--ui-dmc-trigger-w",`${Math.round(t.width)}px`);let o=document.documentElement.clientWidth||window.innerWidth,c=window.innerHeight;e.style.maxHeight="";let l=e.offsetWidth,u=e.offsetHeight,d={bottom:c-t.bottom-n-8,top:t.top-n-8,right:o-t.right-n-8,left:t.left-n-8},g={top:"bottom",bottom:"top",left:"right",right:"left"},s=a,p=i,_,x,E=s==="top"||s==="bottom";if(d[s]<(E?u:l)&&d[g[s]]>d[s]&&(s=g[s]),!E&&d[s]<l)s="bottom",_=t.bottom-2,x=Math.min(Math.max(8,t.left+16),o-8-l),e.style.maxHeight=`${Math.max(120,c-_-8)}px`;else if(s==="top"||s==="bottom"){let f=Math.min(u,Math.max(120,d[s]));_=s==="bottom"?t.bottom+n:t.top-n-f,x=p==="start"?t.left:t.right-l,p==="start"&&x+l>o-8&&t.right-l>=8?(p="end",x=t.right-l):p==="end"&&x<8&&t.left+l<=o-8&&(p="start",x=t.left),x=Math.min(Math.max(8,x),o-8-l),u>f&&(e.style.maxHeight=`${f}px`)}else x=s==="right"?t.right+n:t.left-n-l,_=p==="start"?t.top:t.bottom-u,_+u>c-8&&(_=Math.max(8,c-8-u)),_<8&&(_=8),u>c-16&&(e.style.maxHeight=`${c-16}px`);e.style.top=`${Math.round(_)}px`,e.style.left=`${Math.round(x)}px`,e.dataset.side=s,e.dataset.align=p}var $2=e=>Array.isArray(e)&&e.length>0&&e.every(t=>Array.isArray(t)&&typeof t[0]=="string");function Z2({icon:e}){return $2(e)?(0,Re.jsx)("svg",{viewBox:"0 0 24 24",fill:"none",focusable:"false",children:e.map(([t,{key:a,...i}],n)=>(0,Ue.createElement)(t,{...i,key:String(a??n)}))}):(0,Re.jsx)(Re.Fragment,{children:e})}function P2(){return(0,Re.jsx)("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:(0,Re.jsx)("path",{d:"M9 6s6 4.42 6 6-6 6-6 6"})})}function Q2(){return(0,Re.jsx)("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.8",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:(0,Re.jsx)("path",{className:"ui-dmc__tick",d:"M5 14 8.5 17.5 19 6.5",pathLength:1})})}var I2=`
/* Colors and motion as variables \u2013 override them on .ui-dmc (see Theming in the docs) */
.ui-dmc {
  --ui-dmc-surface: var(--aui-overlay, var(--aui-surface, #ffffff));
  --ui-dmc-ink: var(--aui-ink, rgba(0, 0, 0, 0.88));
  --ui-dmc-text: var(--aui-muted, rgba(0, 0, 0, 0.61));
  --ui-dmc-icon: var(--aui-muted, rgba(0, 0, 0, 0.45));
  --ui-dmc-faint: var(--aui-placeholder, rgba(0, 0, 0, 0.27));
  --ui-dmc-line: var(--aui-border, rgba(0, 0, 0, 0.06));
  --ui-dmc-glow: rgba(0, 0, 0, 0.035);
  --ui-dmc-danger: var(--aui-red, #f04438);
  --ui-dmc-danger-glow: color-mix(in srgb, var(--aui-red, #f04438) 8%, transparent);
  --ui-dmc-shadow: var(--aui-shadow-popover, 0 0 0 0.5px var(--aui-border-strong, rgba(0, 0, 0, 0.1)), 0 12px 32px -8px rgba(0, 0, 0, 0.16));
  --ui-dmc-focus: var(--aui-focus, rgba(0, 96, 226, 0.7));
  --ui-dmc-ease: var(--aui-ease, cubic-bezier(0.22, 1, 0.36, 1));
  --ui-dmc-radius: calc(var(--aui-radius-lg, 10px) + 2px);
  --ui-dmc-row-radius: calc(var(--aui-radius-sm, 5px) + 3px);

  position: relative;
  display: inline-flex;
  min-width: 0;
}

/* The menu: a white card in the top layer, a 0.5px edge and a soft drop */
.ui-dmc__panel {
  position: fixed;
  inset: auto;
  z-index: 1000;
  display: flex;
  flex-direction: column;
  box-sizing: border-box;
  min-width: 168px;
  /* Fits its content up to 320px \u2013 long items shorten with \u2026 (full text on hover) instead of stretching it; the width prop lifts the cap */
  max-width: min(320px, calc(100vw - 16px));
  max-height: calc(100vh - 16px);
  margin: 0;
  padding: 4px;
  border: 0;
  border-radius: var(--ui-dmc-radius);
  background: var(--ui-dmc-surface);
  box-shadow: var(--ui-dmc-shadow);
  color: var(--ui-dmc-ink);
  font-family: var(--aui-font, "Inter", "InterVariable", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif);
  font-size: 13px;
  line-height: 20px;
  font-weight: 400;
  text-align: start;
  overflow: visible;
  -webkit-font-smoothing: antialiased;
  transform-origin: top left;
  animation: ui-dmc-in 220ms var(--ui-dmc-ease) both;
}
.ui-dmc__panel::backdrop { display: none; }
.ui-dmc__panel[data-align="end"] { transform-origin: top right; }
.ui-dmc__panel[data-side="top"] { transform-origin: bottom left; animation-name: ui-dmc-in-up; }
.ui-dmc__panel[data-side="top"][data-align="end"] { transform-origin: bottom right; }
.ui-dmc__panel[data-side="right"] { transform-origin: top left; animation-name: ui-dmc-in-side; animation-duration: 160ms; }
.ui-dmc__panel[data-side="left"] { transform-origin: top right; animation-name: ui-dmc-in-side; animation-duration: 160ms; }

.ui-dmc__title { display: block; flex: none; padding: 6px 10px 4px; font-size: 12px; line-height: 16px; font-weight: 500; color: var(--ui-dmc-faint); }

/* The rows; a long menu scrolls inside the card */
.ui-dmc__list {
  position: relative;
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  align-content: start;
  gap: 1px;
  flex: 1 1 auto;
  min-height: 0;
  overflow-y: auto;
  overscroll-behavior: contain;
  scrollbar-width: thin;
}
.ui-dmc__list:focus { outline: none; }

/* One soft highlight that glides between the rows */
.ui-dmc__glow {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  border-radius: var(--ui-dmc-row-radius);
  background: var(--ui-dmc-glow);
  pointer-events: none;
  transition: transform 180ms var(--ui-dmc-ease), height 180ms var(--ui-dmc-ease), background-color 120ms ease;
}
.ui-dmc__glow[data-danger] { background: var(--ui-dmc-danger-glow); }

.ui-dmc__item {
  position: relative;
  display: flex;
  align-items: center;
  gap: 9px;
  box-sizing: border-box;
  min-width: 0;
  min-height: 32px;
  padding: 0 10px;
  border-radius: var(--ui-dmc-row-radius);
  color: var(--ui-dmc-text);
  white-space: nowrap;
  cursor: pointer;
  user-select: none;
  -webkit-tap-highlight-color: transparent;
  transition: color 120ms ease;
}
.ui-dmc__item[data-rich] { min-height: 44px; padding: 6px 10px; }
.ui-dmc__item:focus { outline: none; color: var(--ui-dmc-ink); }
.ui-dmc__item:focus-visible { outline: 2px solid var(--ui-dmc-focus); outline-offset: -2px; }
/* The item whose submenu is open keeps a highlight while the focus is in the submenu */
.ui-dmc__item[data-open] { color: var(--ui-dmc-ink); }
.ui-dmc__item[data-open]:not(:focus) { background: var(--ui-dmc-glow); }
.ui-dmc__item[aria-checked="true"] { color: var(--ui-dmc-ink); font-weight: 500; }
.ui-dmc__item[data-danger], .ui-dmc__item[data-danger]:focus { color: var(--ui-dmc-danger); }
.ui-dmc__item[aria-disabled="true"] { color: var(--ui-dmc-faint); cursor: default; }

.ui-dmc__icon { display: grid; flex: none; place-items: center; width: 16px; height: 16px; color: var(--ui-dmc-icon); transition: color 120ms ease; }
.ui-dmc__icon > svg { display: block; width: 15px; height: 15px; }
.ui-dmc__icon[data-logo] > svg, .ui-dmc__icon[data-logo] > img { width: 14px; height: 14px; }
.ui-dmc__item:focus .ui-dmc__icon:not([data-logo]), .ui-dmc__item[data-open] .ui-dmc__icon:not([data-logo]) { color: var(--ui-dmc-ink); }
.ui-dmc__item[data-danger] .ui-dmc__icon { color: var(--ui-dmc-danger); }
.ui-dmc__item[aria-disabled="true"] .ui-dmc__icon { opacity: 0.5; color: var(--ui-dmc-icon); }

/* Long names stay on one line \u2013 the full name on hover */
.ui-dmc__label { display: grid; flex: 1; gap: 1px; min-width: 0; }
.ui-dmc__text, .ui-dmc__desc { overflow: hidden; white-space: nowrap; text-overflow: ellipsis; }
.ui-dmc__desc { font-size: 12px; line-height: 16px; font-weight: 400; color: var(--ui-dmc-faint); }

.ui-dmc__kbd { flex: none; padding-left: 16px; font: inherit; font-size: 12px; font-weight: 400; letter-spacing: 0.04em; color: var(--ui-dmc-faint); }
.ui-dmc__more, .ui-dmc__check { display: grid; flex: none; place-items: center; width: 14px; height: 14px; }
.ui-dmc__more { color: var(--ui-dmc-faint); }
.ui-dmc__check { color: var(--ui-dmc-ink); }
.ui-dmc__more > svg, .ui-dmc__check > svg { display: block; width: 14px; height: 14px; }
.ui-dmc__tick { stroke-dasharray: 1; animation: ui-dmc-draw 280ms 40ms var(--ui-dmc-ease) both; }

.ui-dmc__sep { display: block; height: 1px; margin: 4px 6px; background: var(--ui-dmc-line); }
.ui-dmc__empty { display: block; padding: 6px 8px; color: var(--ui-dmc-faint); }

@keyframes ui-dmc-in { from { opacity: 0; transform: scale(0.96) translateY(-4px); } }
@keyframes ui-dmc-in-up { from { opacity: 0; transform: scale(0.96) translateY(4px); } }
@keyframes ui-dmc-in-side { from { opacity: 0; transform: scale(0.98); } }
@keyframes ui-dmc-draw { from { stroke-dashoffset: 1; } to { stroke-dashoffset: 0; } }

/* Touch screens: rows a finger can hit */
@media (pointer: coarse) {
  .ui-dmc__item { min-height: 40px; }
  .ui-dmc__item[data-rich] { min-height: 48px; }
}

@media (prefers-reduced-motion: reduce) {
  .ui-dmc__panel, .ui-dmc__tick { animation-duration: 1ms; }
  .ui-dmc__glow, .ui-dmc__item, .ui-dmc__icon { transition-duration: 1ms; }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-dmc {
  --ui-dmc-surface: var(--aui-overlay, var(--aui-surface, #1b1b1e));
  --ui-dmc-ink: var(--aui-ink, rgba(255, 255, 255, 0.9));
  --ui-dmc-text: var(--aui-muted, rgba(255, 255, 255, 0.62));
  --ui-dmc-icon: var(--aui-muted, rgba(255, 255, 255, 0.45));
  --ui-dmc-faint: var(--aui-placeholder, rgba(255, 255, 255, 0.28));
  --ui-dmc-line: var(--aui-border, rgba(255, 255, 255, 0.08));
  --ui-dmc-glow: rgba(255, 255, 255, 0.06);
  --ui-dmc-danger: var(--aui-red, #ff6b5f);
  --ui-dmc-danger-glow: color-mix(in srgb, var(--aui-red, #ff6b5f) 14%, transparent);
  --ui-dmc-shadow: var(--aui-shadow-popover, 0 0 0 0.5px var(--aui-border-strong, rgba(255, 255, 255, 0.14)), 0 12px 32px -8px rgba(0, 0, 0, 0.6));
  --ui-dmc-focus: var(--aui-focus, rgba(77, 141, 255, 0.8));
  color-scheme: dark;
}
`;var Ji=N(D(),1);function cu(){let[e,t]=(0,em.useState)("");return(0,Ji.jsxs)("div",{style:{textAlign:"center"},children:[(0,Ji.jsx)(Q0,{trigger:({triggerProps:a})=>(0,Ji.jsx)(ga,{variant:"secondary",...a,iconRight:(0,Ji.jsx)("svg",{"aria-hidden":"true",width:"14",height:"14",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",children:(0,Ji.jsx)("path",{d:"m6 9 6 6 6-6"})}),children:"Tindakan"}),items:[{label:"Tandai untuk ditinjau",onSelect:()=>t("Item ditandai untuk ditinjau.")},{label:"Duplikat",onSelect:()=>t("Salinan item dibuat.")},{label:"Hapus",danger:!0,onSelect:()=>t("Item contoh dihapus.")}]}),(0,Ji.jsx)("p",{role:"status",style:{minHeight:"1.5em",margin:"8px 0 0",fontSize:12},children:e})]})}var vt=N(de(),1),ie=N(D(),1),W2=[{name:"Jonas Weber",email:"jonas@northwind.io"},{name:"Lena Hart",email:"lena@northwind.io"},{name:"Finance team",email:"billing@northwind.io"}],wo=e=>e.name.trim().split(/\s+/)[0]??"",J2=e=>e.trim().split(/\s+/).map(t=>t.match(/[\p{L}\p{N}]/u)?.[0]??"").join("").slice(0,2).toUpperCase(),tm=e=>e.replace(/[.*+?^${}()|[\]\\]/g,"\\$&"),F2={name:"",email:""},ey=[{id:"friendly",label:"Friendly",body:e=>`Hi ${wo(e)}, a heads-up that your Growth plan renews on October 9 for $8,900 a year. If you'd like to add seats or switch to monthly billing, you can review the quote here:`},{id:"short",label:"Short",body:e=>`Hi ${wo(e)}, your Growth plan renews on October 9 ($8,900/year). Quote for changes:`},{id:"formal",label:"Formal",body:e=>`Dear ${e.name}, this is a reminder that your Growth subscription is scheduled to renew on October 9 at $8,900 per year. Should you wish to adjust seats or billing, please review the attached quote:`}];function am({reference:e="SUB-1182",account:t="Northwind Logistics",amount:a="$8,900",status:i="Renews in 5 days",agent:n="Renewal agent",contacts:r=W2,attachment:o="Renewal-quote.pdf",tones:c=ey,link:l={label:"Review quote",href:"#"},onSend:u,onDiscard:d,className:g}){let[s,p]=(0,vt.useState)(r[0]??F2),[_,x]=(0,vt.useState)(o),[E,f]=(0,vt.useState)(c[0]?.id??""),[m,h]=(0,vt.useState)(null),[v,S]=(0,vt.useState)(!1),[R,b]=(0,vt.useState)(!1),[M,w]=(0,vt.useState)("draft"),[k,z]=(0,vt.useState)(0),y=(0,vt.useRef)(null),T=ty(y),K=(0,vt.useRef)(null),G=(0,vt.useRef)(null),C=(0,vt.useRef)([]),A=c.find(B=>B.id===E)?.body(s)??"",H=m??A;(0,vt.useEffect)(()=>()=>C.current.forEach(B=>window.clearTimeout(B)),[]),(0,vt.useEffect)(()=>{if(!R)return;let B=$=>{G.current?.contains($.target)||b(!1)},P=$=>$.key==="Escape"&&b(!1);return document.addEventListener("pointerdown",B),document.addEventListener("keydown",P),()=>{document.removeEventListener("pointerdown",B),document.removeEventListener("keydown",P)}},[R]),(0,vt.useLayoutEffect)(()=>{let B=K.current;B&&(B.style.height="auto",B.style.height=`${B.scrollHeight}px`)},[v,H]);let L=()=>{h(H),S(!0),requestAnimationFrame(()=>{let B=K.current;B&&(B.focus(),B.setSelectionRange(B.value.length,B.value.length))})},I=B=>{B===E&&m===null||(f(B),h(null),S(!1),z(P=>P+1))},O=B=>{p(B),b(!1);let P=s.name.trim(),$=[P&&tm(P),wo(s)&&`\\b${tm(wo(s))}\\b`].filter(Boolean);m!==null&&$.length&&h(m.replace(new RegExp($.join("|"),"g"),J=>J===P?B.name.trim():wo(B)))},q=()=>{M!=="draft"||!s.email||(S(!1),w("sending"),C.current.push(window.setTimeout(()=>{w("sent"),u?.({to:s,body:`${H} ${l.label}: ${l.href}`,attachment:_})},900)))},Y=()=>{S(!1),w("discarded"),d?.()},Z=()=>w("draft"),X=M==="draft"||M==="sending",j=M==="sent"?{text:"Sent",tone:"ok"}:M==="discarded"?{text:"Discarded",tone:"muted"}:{text:"Ready for review",tone:"ok"};return(0,ie.jsxs)("div",{className:["ui-edc",g].filter(Boolean).join(" "),"data-phase":M,children:[(0,ie.jsx)("style",{href:"ui-email-draft-clean",precedence:"default",children:ay}),(0,ie.jsxs)("div",{className:"ui-edc__record",children:[(0,ie.jsxs)("div",{className:"ui-edc__ref",children:[(0,ie.jsx)("span",{className:"ui-edc__id",title:e,children:e}),i&&(0,ie.jsx)("span",{className:"ui-edc__status",dir:"auto",title:i,children:i}),(0,ie.jsx)("span",{className:"ui-edc__amount",children:a})]}),(0,ie.jsx)("span",{className:"ui-edc__account",dir:"auto",children:t})]}),(0,ie.jsx)("div",{className:"ui-edc__outer",ref:T,"data-menu":R?"":void 0,children:(0,ie.jsx)("div",{ref:y,children:X?(0,ie.jsxs)("div",{className:"ui-edc__draft","data-sending":M==="sending"?"":void 0,children:[(0,ie.jsxs)("div",{className:"ui-edc__meta",children:[(0,ie.jsxs)("div",{className:"ui-edc__to",ref:G,children:[(0,ie.jsx)("span",{className:"ui-edc__label",children:"To"}),s.email?(0,ie.jsxs)("button",{type:"button",className:"ui-edc__recipient","aria-haspopup":"listbox","aria-expanded":R,title:`${s.name} <${s.email}>`,onClick:()=>b(B=>!B),children:[(0,ie.jsx)("span",{className:"ui-edc__name",dir:"auto",children:s.name}),(0,ie.jsx)("span",{className:"ui-edc__email",children:s.email}),(0,ie.jsx)("svg",{viewBox:"0 0 24 24","aria-hidden":"true",children:(0,ie.jsx)("path",{d:"m8 10 4 4 4-4"})})]}):(0,ie.jsx)("span",{className:"ui-edc__email",children:"No recipient"}),R&&(0,ie.jsx)("ul",{className:"ui-edc__menu",role:"listbox","aria-label":"Recipient",children:r.map((B,P)=>(0,ie.jsx)("li",{children:(0,ie.jsxs)("button",{type:"button",role:"option","aria-selected":B.email===s.email,onClick:()=>O(B),children:[(0,ie.jsx)("span",{className:"ui-edc__avatar","aria-hidden":"true",children:J2(B.name)}),(0,ie.jsxs)("span",{className:"ui-edc__menu-text",dir:"auto",children:[B.name,(0,ie.jsx)("small",{children:B.email})]}),B.email===s.email&&(0,ie.jsx)("svg",{className:"ui-edc__tick",viewBox:"0 0 24 24","aria-hidden":"true",children:(0,ie.jsx)("path",{d:"m6 12.5 4 4 8-9"})})]})},`${B.email}-${P}`))})]}),_?(0,ie.jsxs)("span",{className:"ui-edc__file",children:[(0,ie.jsx)(yo,{children:(0,ie.jsx)("path",{d:"m15.5 7.5-6.4 6.4a1.8 1.8 0 0 0 2.5 2.5l6.7-6.7a3.5 3.5 0 0 0-5-5l-6.9 6.9a5.2 5.2 0 0 0 7.4 7.4l6-6"})}),(0,ie.jsx)("span",{className:"ui-edc__file-name",title:_,children:_}),(0,ie.jsx)("button",{type:"button","aria-label":`Remove ${_}`,onClick:()=>x(null),children:(0,ie.jsx)(yo,{children:(0,ie.jsx)("path",{d:"M7 7l10 10M17 7 7 17"})})})]}):o&&(0,ie.jsxs)("button",{type:"button",className:"ui-edc__attach",onClick:()=>x(o),children:[(0,ie.jsx)(yo,{children:(0,ie.jsx)("path",{d:"M12 6v12M6 12h12"})}),(0,ie.jsxs)("span",{className:"ui-edc__file-name",title:o,children:["Attach ",o]})]})]}),(0,ie.jsx)("div",{className:"ui-edc__body",children:v?(0,ie.jsx)("textarea",{ref:K,className:"ui-edc__edit",dir:"auto",value:m??"",onChange:B=>h(B.target.value),onKeyDown:B=>{B.key==="Enter"&&(B.metaKey||B.ctrlKey)&&(B.preventDefault(),q()),B.key==="Escape"&&S(!1)},onBlur:()=>S(!1),"aria-label":"Email text"}):(0,ie.jsxs)("p",{className:"ui-edc__text",dir:"auto",onClick:L,title:"Click to edit",children:[H," ",(0,ie.jsx)("a",{href:l.href,onClick:B=>B.stopPropagation(),children:l.label})]},k)}),(0,ie.jsxs)("div",{className:"ui-edc__tune",children:[(0,ie.jsxs)("div",{className:"ui-edc__tones",role:"group","aria-label":"Tone",children:[c.map(B=>(0,ie.jsx)("button",{type:"button","aria-pressed":E===B.id&&m===null,onClick:()=>I(B.id),children:B.label},B.id)),(0,ie.jsx)("button",{type:"button",className:"ui-edc__edit-btn","aria-pressed":v,"aria-label":"Edit text",onClick:L,children:(0,ie.jsx)(yo,{children:(0,ie.jsx)("path",{d:"M14.5 5.5 18.5 9.5M5 19l1-4L15.5 5.5l4 4L10 19l-5 0Z"})})})]}),(0,ie.jsx)("span",{className:"ui-edc__hint",children:"\u2318 Enter to send"})]})]}):(0,ie.jsxs)("div",{className:"ui-edc__receipt",role:"status",children:[(0,ie.jsx)("span",{className:"ui-edc__receipt-icon","data-tone":M==="sent"?"ok":"muted","aria-hidden":"true",children:(0,ie.jsx)(yo,{children:M==="sent"?(0,ie.jsx)("path",{d:"m6 12.5 4 4 8-9"}):(0,ie.jsx)("path",{d:"M7 7l10 10M17 7 7 17"})})}),(0,ie.jsx)("span",{className:"ui-edc__receipt-text",children:M==="sent"?(0,ie.jsxs)(ie.Fragment,{children:["Sent to ",(0,ie.jsx)("b",{dir:"auto",children:s.name}),_?` with ${_}`:""]}):"Draft discarded"}),(0,ie.jsx)("button",{type:"button",className:"ui-edc__undo",onClick:Z,children:"Undo"})]})})}),(0,ie.jsxs)("div",{className:"ui-edc__foot",children:[(0,ie.jsx)("span",{className:"ui-edc__agent",title:n,children:n}),(0,ie.jsx)("span",{className:"ui-edc__badge","data-tone":j.tone,children:j.text},j.text),X&&(0,ie.jsxs)("div",{className:"ui-edc__buttons",children:[(0,ie.jsx)("button",{type:"button",className:"ui-edc__secondary",onClick:Y,disabled:M==="sending",children:"Discard"}),(0,ie.jsx)("button",{type:"button",className:"ui-edc__primary",onClick:q,disabled:M==="sending"||!s.email,children:M==="sending"?(0,ie.jsxs)(ie.Fragment,{children:[(0,ie.jsx)("span",{className:"ui-edc__spinner","aria-hidden":"true"}),"Sending"]}):"Send email"})]})]})]})}var yo=({children:e})=>(0,ie.jsx)("svg",{viewBox:"0 0 24 24","aria-hidden":"true",children:e});function ty(e){let t=(0,vt.useRef)(null);return(0,vt.useLayoutEffect)(()=>{let a=t.current,i=e.current;if(!a||!i)return;let n=()=>{a.style.height=`${i.offsetHeight}px`};n();let r=new ResizeObserver(n);r.observe(i);let o=requestAnimationFrame(()=>a.setAttribute("data-smooth",""));return()=>{r.disconnect(),cancelAnimationFrame(o)}},[e]),t}var ay=`
/* Colors and motion as variables \u2013 override them on .ui-edc */
.ui-edc {
  --ui-edc-card: #ffffff;
  --ui-edc-strong: #000000;
  --ui-edc-ink: var(--aui-ink, rgba(0, 0, 0, 0.88));
  --ui-edc-text: var(--aui-muted, rgba(0, 0, 0, 0.61));
  --ui-edc-muted: var(--aui-muted, rgba(0, 0, 0, 0.45));
  --ui-edc-faint: var(--aui-placeholder, rgba(0, 0, 0, 0.27));
  --ui-edc-icon: var(--aui-muted, rgba(0, 0, 0, 0.447));
  --ui-edc-line: var(--aui-border, rgba(0, 0, 0, 0.06));
  --ui-edc-fill: rgba(0, 0, 0, 0.06);
  --ui-edc-wash: var(--aui-subtle, rgba(0, 0, 0, 0.03));
  --ui-edc-solid: var(--aui-primary, rgba(0, 0, 0, 0.88));
  --ui-edc-on-solid: var(--aui-on-primary, #fcfcfc);
  --ui-edc-accent: rgba(0, 96, 226, 0.765);
  --ui-edc-ok: var(--aui-success, #1e8a4f);
  --ui-edc-ok-bg: color-mix(in srgb, var(--aui-green, #5fc88a) 8%, transparent);
  --ui-edc-warn: #b48906;
  --ui-edc-warn-bg: color-mix(in srgb, var(--aui-amber, #e8b000) 12%, transparent);
  /* Strokes are shadows: a 0.5px hairline plus a soft lift */
  --ui-edc-shadow: 0 0 0 0.5px rgba(0, 0, 0, 0.06), 0 1px 1px -1px rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.05);
  --ui-edc-shadow-pop: var(--aui-shadow-popover, 0 0 0 0.5px rgba(0, 0, 0, 0.08), 0 12px 28px -10px rgba(0, 0, 0, 0.16), 0 1px 2px 0 rgba(0, 0, 0, 0.05));
  --ui-edc-focus: var(--aui-focus, rgba(0, 96, 226, 0.7));
  --ui-edc-ease: var(--aui-ease, cubic-bezier(0.22, 1, 0.36, 1));
  position: relative;
  box-sizing: border-box;
  container-type: inline-size;
  display: flex;
  flex-direction: column;
  width: 100%;
  max-width: 480px;
  border-radius: var(--aui-radius-lg, 10px);
  background: var(--aui-surface, var(--ui-edc-card));
  box-shadow: var(--aui-shadow-card, var(--ui-edc-shadow));
  font-family: var(--aui-font, "Inter", "InterVariable", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif);
  font-size: 13px;
  line-height: 20px;
  font-weight: 400;
  color: var(--ui-edc-ink);
  -webkit-font-smoothing: antialiased;
}
.ui-edc *, .ui-edc *::before, .ui-edc *::after { box-sizing: border-box; }
:where(.ui-edc) button {
  appearance: none;
  margin: 0;
  padding: 0;
  border: 0;
  background: none;
  font: inherit;
  color: inherit;
  cursor: pointer;
  -webkit-tap-highlight-color: transparent;
}
.ui-edc button:focus-visible, .ui-edc a:focus-visible { outline: 2px solid var(--ui-edc-focus); outline-offset: 2px; }
:where(.ui-edc) svg {
  display: block;
  width: 16px;
  height: 16px;
  flex: none;
  fill: none;
  stroke: currentColor;
  stroke-width: 1.6;
  stroke-linecap: round;
  stroke-linejoin: round;
}

/* ---------- The record, heading the card ---------- */

.ui-edc__record { display: grid; padding: 12px 16px; border-bottom: 0.5px solid var(--ui-edc-line); }
.ui-edc__ref { display: flex; align-items: center; gap: 8px; min-width: 0; }
/* The status gives way first, then the reference \u2013 the amount never does */
.ui-edc__id { flex: 0 1 auto; min-width: 0; overflow: hidden; white-space: nowrap; text-overflow: ellipsis; font-size: 15px; font-weight: 500; line-height: 24px; color: var(--ui-edc-strong); }
.ui-edc__status {
  flex: 0 100 auto;
  min-width: 0;
  overflow: hidden;
  padding: 2px 6px;
  border-radius: var(--aui-radius-sm, 5px);
  background: var(--ui-edc-warn-bg);
  font-size: 12px;
  font-weight: 500;
  line-height: 16px;
  color: var(--ui-edc-warn);
  white-space: nowrap;
  text-overflow: ellipsis;
}
.ui-edc__amount {
  flex: none;
  margin-left: auto;
  font-size: 15px;
  font-weight: 500;
  line-height: 24px;
  font-variant-numeric: tabular-nums;
  color: var(--ui-edc-strong);
}
.ui-edc__account { overflow-wrap: anywhere; font-size: 12px; line-height: 16px; color: var(--ui-edc-text); }

/* ---------- The email: only this part changes height ---------- */

.ui-edc__outer { position: relative; overflow: hidden; overflow: clip; }
/* The recipient menu may reach out of the card while it's open \u2013 the height doesn't move then */
.ui-edc__outer[data-menu] { overflow: visible; z-index: 2; }
.ui-edc__outer[data-smooth] { transition: height 360ms var(--ui-edc-ease); }

.ui-edc__draft { animation: ui-edc-in 320ms var(--ui-edc-ease) both; transition: opacity 220ms ease; }
.ui-edc__draft[data-sending] { opacity: 0.6; pointer-events: none; }

.ui-edc__meta {
  display: flex;
  min-width: 0;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 10px 12px 10px 16px;
  border-bottom: 0.5px solid var(--ui-edc-line);
}
.ui-edc__to { position: relative; display: flex; align-items: center; gap: 8px; min-width: 0; }
.ui-edc__label { flex: none; font-size: 13px; color: var(--ui-edc-muted); }
/* Recipient: the button-switch look \u2013 a hairline, the address in gray */
.ui-edc__recipient {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  min-width: 0;
  height: 28px;
  padding: 0 6px 0 10px;
  border-radius: calc(var(--aui-radius-sm, 5px) + 1px);
  box-shadow: inset 0 0 0 0.5px var(--ui-edc-line);
  font-size: 13px;
  font-weight: 500;
  white-space: nowrap;
  color: var(--ui-edc-ink);
  transition: background-color 160ms ease;
}
.ui-edc__recipient:hover,
.ui-edc__recipient[aria-expanded="true"] { background: var(--ui-edc-wash); }
/* A long name shortens; the address gives way before it */
.ui-edc__name { flex: 0 1 auto; min-width: 0; overflow: hidden; text-overflow: ellipsis; }
.ui-edc__email { flex: 0 100 auto; min-width: 0; overflow: hidden; text-overflow: ellipsis; font-weight: 400; color: var(--ui-edc-muted); }
.ui-edc__recipient svg { color: var(--ui-edc-icon); transition: transform 220ms var(--ui-edc-ease); }
.ui-edc__recipient[aria-expanded="true"] svg { transform: rotate(180deg); }

/* Recipient menu: a white popover */
.ui-edc__menu {
  position: absolute;
  top: calc(100% + 6px);
  left: 26px;
  z-index: 5;
  display: grid;
  gap: 2px;
  width: 260px;
  max-width: calc(100cqw - 40px);
  max-height: 288px;
  overflow-y: auto;
  overscroll-behavior: contain;
  margin: 0;
  padding: 4px;
  list-style: none;
  border-radius: var(--aui-radius-lg, 10px);
  background: var(--aui-overlay, var(--ui-edc-card));
  box-shadow: var(--ui-edc-shadow-pop);
  animation: ui-edc-menu 200ms var(--ui-edc-ease) both;
  transform-origin: top left;
}
.ui-edc__menu button {
  display: flex;
  align-items: center;
  gap: 10px;
  width: 100%;
  padding: 6px 8px;
  border-radius: calc(var(--aui-radius-sm, 5px) + 1px);
  text-align: left;
  font-size: 13px;
  line-height: 20px;
  color: var(--ui-edc-ink);
}
.ui-edc__menu button:hover { background: var(--ui-edc-fill); }
.ui-edc__avatar {
  display: grid;
  place-items: center;
  width: 28px;
  height: 28px;
  flex: none;
  border-radius: 6px;
  background: var(--ui-edc-fill);
  font-size: 10px;
  font-weight: 500;
  letter-spacing: 0.5px;
  color: var(--ui-edc-text);
}
.ui-edc__menu-text { display: grid; flex: 1; min-width: 0; overflow-wrap: anywhere; }
.ui-edc__menu-text small { overflow: hidden; font-size: 12px; line-height: 16px; white-space: nowrap; text-overflow: ellipsis; color: var(--ui-edc-muted); }
.ui-edc__tick { color: var(--ui-edc-accent); stroke-width: 1.8; }

/* Attachment */
.ui-edc__file {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  min-width: 0;
  font-size: 13px;
  white-space: nowrap;
  color: var(--ui-edc-text);
}
.ui-edc__file > svg { color: var(--ui-edc-icon); }
.ui-edc__file-name { min-width: 0; overflow: hidden; text-overflow: ellipsis; }
.ui-edc__file button {
  display: grid;
  place-items: center;
  flex: none;
  width: 24px;
  height: 24px;
  margin-left: -2px;
  border-radius: calc(var(--aui-radius-sm, 5px) + 1px);
  color: var(--ui-edc-icon);
  transition: background-color 160ms ease, color 160ms ease;
}
.ui-edc__file button svg { width: 14px; height: 14px; }
.ui-edc__file button:hover { background: var(--ui-edc-wash); color: var(--ui-edc-ink); }
.ui-edc__attach {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  min-width: 0;
  height: 28px;
  padding: 0 8px 0 6px;
  border-radius: calc(var(--aui-radius-sm, 5px) + 1px);
  font-size: 13px;
  white-space: nowrap;
  color: var(--ui-edc-text);
  transition: background-color 160ms ease, color 160ms ease;
  animation: ui-edc-fade 220ms ease both;
}
.ui-edc__attach svg { color: var(--ui-edc-icon); }
.ui-edc__attach:hover { background: var(--ui-edc-wash); color: var(--ui-edc-ink); }

/* Body */
.ui-edc__body { padding: 14px 16px 2px; }
.ui-edc__text {
  margin: -4px -6px;
  padding: 4px 6px;
  border-radius: calc(var(--aui-radius, 7px) - 1px);
  font-size: 13px;
  line-height: 20px;
  color: var(--ui-edc-ink);
  white-space: pre-line;
  overflow-wrap: anywhere;
  cursor: text;
  transition: background-color 160ms ease;
  animation: ui-edc-fade 280ms ease both;
}
.ui-edc__text:hover { background: var(--ui-edc-wash); }
.ui-edc__text a {
  color: var(--ui-edc-strong);
  font-weight: 500;
  text-decoration: underline;
  text-decoration-color: var(--ui-edc-faint);
  text-decoration-thickness: 1px;
  text-underline-offset: 3px;
  transition: text-decoration-color 160ms ease;
}
.ui-edc__text a:hover { text-decoration-color: currentColor; }
.ui-edc__edit {
  display: block;
  width: calc(100% + 12px);
  margin: -4px -6px;
  padding: 4px 6px;
  border: 0;
  border-radius: calc(var(--aui-radius, 7px) - 1px);
  background: var(--ui-edc-wash);
  box-shadow: inset 0 0 0 0.5px var(--ui-edc-line);
  outline: none;
  resize: none;
  overflow: hidden;
  font: inherit;
  font-size: 13px;
  line-height: 20px;
  color: var(--ui-edc-strong);
  caret-color: var(--ui-edc-accent);
}

/* Tones and the pencil */
.ui-edc__tune {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 14px 12px 14px 16px;
}
.ui-edc__tones { display: flex; flex-wrap: wrap; align-items: center; gap: 4px; min-width: 0; }
.ui-edc__tones button {
  display: inline-flex;
  align-items: center;
  height: 28px;
  padding: 4px 10px;
  border-radius: calc(var(--aui-radius-sm, 5px) + 1px);
  box-shadow: inset 0 0 0 0.5px var(--ui-edc-line);
  font-size: 13px;
  font-weight: 500;
  line-height: 20px;
  white-space: nowrap;
  color: var(--ui-edc-text);
  transition: background-color 160ms ease, color 160ms ease;
}
.ui-edc__tones button:hover { background: var(--ui-edc-wash); color: var(--ui-edc-ink); }
.ui-edc__tones button[aria-pressed="true"] { background: var(--ui-edc-fill); color: var(--ui-edc-ink); }
/* Edit: a ghost icon button */
.ui-edc__tones .ui-edc__edit-btn {
  justify-content: center;
  width: 28px;
  margin-left: 4px;
  padding: 0;
  box-shadow: none;
  color: var(--ui-edc-icon);
}
.ui-edc__tones .ui-edc__edit-btn:hover { color: var(--ui-edc-ink); }
.ui-edc__tones .ui-edc__edit-btn[aria-pressed="true"] { background: var(--ui-edc-fill); color: var(--ui-edc-ink); }
.ui-edc__hint { flex: none; font-size: 12px; line-height: 16px; white-space: nowrap; color: var(--ui-edc-faint); }

/* ---------- Receipt after send / discard ---------- */

.ui-edc__receipt {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 12px 12px 12px 16px;
  font-size: 13px;
  color: var(--ui-edc-text);
  animation: ui-edc-in 320ms var(--ui-edc-ease) both;
}
.ui-edc__receipt b { font-weight: 500; color: var(--ui-edc-strong); }
.ui-edc__receipt-icon {
  display: grid;
  place-items: center;
  width: 24px;
  height: 24px;
  flex: none;
  border-radius: 6px;
  background: var(--ui-edc-fill);
  color: var(--ui-edc-icon);
}
.ui-edc__receipt-icon[data-tone="ok"] { background: var(--ui-edc-ok-bg); color: var(--ui-edc-ok); }
.ui-edc__receipt-icon svg { width: 14px; height: 14px; stroke-width: 2; }
.ui-edc__receipt-text { flex: 1; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.ui-edc__undo {
  flex: none;
  height: 28px;
  padding: 0 10px;
  border-radius: calc(var(--aui-radius-sm, 5px) + 1px);
  font-size: 13px;
  font-weight: 500;
  color: var(--ui-edc-ink);
  transition: background-color 160ms ease;
}
.ui-edc__undo:hover { background: var(--ui-edc-wash); }

/* ---------- The last row ---------- */

/* Discard and Send drop to their own row when the row runs out of room */
.ui-edc__foot {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
  min-height: 48px;
  padding: 10px 10px 10px 16px;
  border-top: 0.5px solid var(--ui-edc-line);
}
.ui-edc__agent { min-width: 0; overflow: hidden; font-size: 13px; white-space: nowrap; text-overflow: ellipsis; color: var(--ui-edc-ink); }
.ui-edc__badge {
  flex: none;
  padding: 2px 6px;
  border-radius: var(--aui-radius-sm, 5px);
  font-size: 12px;
  font-weight: 500;
  line-height: 16px;
  white-space: nowrap;
  animation: ui-edc-fade 260ms ease both;
}
.ui-edc__badge[data-tone="ok"] { background: var(--ui-edc-ok-bg); color: var(--ui-edc-ok); }
.ui-edc__badge[data-tone="muted"] { background: var(--ui-edc-fill); color: var(--ui-edc-text); }
.ui-edc__buttons { display: flex; flex: none; gap: 8px; margin-left: auto; }
.ui-edc__secondary,
.ui-edc__primary {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  height: 28px;
  padding: 0 10px;
  border-radius: calc(var(--aui-radius, 7px) - 1px);
  font-size: 13px;
  font-weight: 500;
  line-height: 20px;
  white-space: nowrap;
  transition: background-color 160ms ease, box-shadow 160ms ease, transform 160ms var(--ui-edc-ease);
}
/* Discard: white with the card's hairline shadow */
.ui-edc__secondary { background: var(--ui-edc-card); box-shadow: var(--ui-edc-shadow); color: var(--ui-edc-strong); }
.ui-edc__secondary:hover:not(:disabled) { background: linear-gradient(var(--ui-edc-wash), var(--ui-edc-wash)), var(--ui-edc-card); }
/* Send: the dark chip */
.ui-edc__primary { background: var(--ui-edc-solid); color: var(--ui-edc-on-solid); }
.ui-edc__primary:hover:not(:disabled) { background: var(--ui-edc-strong); }
.ui-edc__secondary:disabled, .ui-edc__primary:disabled { cursor: default; }
.ui-edc__secondary:not(:disabled):active, .ui-edc__primary:not(:disabled):active { transform: scale(0.97); }
.ui-edc__spinner {
  width: 12px;
  height: 12px;
  border: 1.5px solid color-mix(in srgb, var(--ui-edc-on-solid) 30%, transparent);
  border-top-color: var(--ui-edc-on-solid);
  border-radius: 50%;
  animation: ui-edc-spin 700ms linear infinite;
}

@keyframes ui-edc-in { from { opacity: 0; transform: translateY(4px); } }
@keyframes ui-edc-fade { from { opacity: 0; } }
@keyframes ui-edc-menu { from { opacity: 0; transform: scale(0.97) translateY(-4px); } }
@keyframes ui-edc-spin { to { transform: rotate(360deg); } }

/* Narrow containers (phones): the address, hint and author step back */
@container (max-width: 440px) {
  .ui-edc__email, .ui-edc__hint { display: none; }
}
@container (max-width: 380px) {
  .ui-edc__record { padding: 12px 14px; }
  .ui-edc__meta, .ui-edc__tune, .ui-edc__receipt, .ui-edc__foot { padding-left: 14px; }
  .ui-edc__body { padding-left: 14px; padding-right: 14px; }
  .ui-edc[data-phase="draft"] .ui-edc__agent,
  .ui-edc[data-phase="sending"] .ui-edc__agent { display: none; }
  .ui-edc__tones { gap: 2px; }
  .ui-edc__tones button { padding: 4px 8px; }
  .ui-edc__tones .ui-edc__edit-btn { margin-left: 2px; }
}
/* Touch screens: taller hit targets */
@media (pointer: coarse) {
  .ui-edc__recipient, .ui-edc__tones button, .ui-edc__secondary, .ui-edc__primary, .ui-edc__undo, .ui-edc__attach { height: 34px; }
  .ui-edc__tones .ui-edc__edit-btn { width: 34px; }
  .ui-edc__file button { width: 30px; height: 30px; }
  .ui-edc__menu button { padding: 9px 8px; }
}
@media (prefers-reduced-motion: reduce) {
  .ui-edc__outer[data-smooth] { transition: none; }
  .ui-edc__draft, .ui-edc__receipt, .ui-edc__text, .ui-edc__badge, .ui-edc__menu, .ui-edc__attach { animation: none; }
}

/* Text fields: no focus box while typing \u2013 also against global :focus-visible rules of the host page */
.ui-edc input:not([type="checkbox"]):not([type="radio"]):focus-visible,
.ui-edc textarea:focus-visible,
.ui-edc [contenteditable]:focus-visible { outline: none; }

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-edc {
  --ui-edc-card: #1c1c1e;
  --ui-edc-strong: #ffffff;
  --ui-edc-ink: var(--aui-ink, rgba(255, 255, 255, 0.9));
  --ui-edc-text: var(--aui-muted, rgba(255, 255, 255, 0.62));
  --ui-edc-muted: var(--aui-muted, rgba(255, 255, 255, 0.46));
  --ui-edc-faint: var(--aui-placeholder, rgba(255, 255, 255, 0.3));
  --ui-edc-icon: var(--aui-muted, rgba(255, 255, 255, 0.5));
  --ui-edc-line: var(--aui-border, rgba(255, 255, 255, 0.08));
  --ui-edc-fill: rgba(255, 255, 255, 0.08);
  --ui-edc-wash: var(--aui-subtle, rgba(255, 255, 255, 0.04));
  --ui-edc-solid: var(--aui-primary, rgba(255, 255, 255, 0.92));
  --ui-edc-on-solid: var(--aui-on-primary, #161618);
  --ui-edc-accent: var(--aui-blue, #4fb0fe);
  --ui-edc-ok: var(--aui-green, #5fc88a);
  --ui-edc-ok-bg: color-mix(in srgb, var(--aui-green, #7dcf9f) 14%, transparent);
  --ui-edc-warn: var(--aui-amber, #e6c24d);
  --ui-edc-warn-bg: color-mix(in srgb, var(--aui-amber, #e6c24d) 14%, transparent);
  --ui-edc-shadow: 0 0 0 0.5px rgba(255, 255, 255, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.4);
  --ui-edc-shadow-pop: var(--aui-shadow-popover, 0 0 0 0.5px rgba(255, 255, 255, 0.12), 0 12px 28px -10px rgba(0, 0, 0, 0.6));
  --ui-edc-focus: var(--aui-focus, rgba(77, 141, 255, 0.8));
}
:where(.dark, [data-theme="dark"]) .ui-edc__primary:hover:not(:disabled) { background: #ffffff; }
`;var im=N(D(),1);function lu(){return(0,im.jsx)(am,{})}var nm=N(de(),1),ra=N(D(),1);function rm({title:e,text:t,action:a,icon:i=oy,bare:n,tall:r,className:o,...c}){return(0,ra.jsxs)(ra.Fragment,{children:[(0,ra.jsx)("style",{href:"ui-empty-state-clean",precedence:"default",children:cy}),(0,ra.jsxs)("div",{className:["ui-estc",o].filter(Boolean).join(" "),"data-bare":n||void 0,"data-tall":r||void 0,...c,children:[i!=null&&i!==!1&&(0,ra.jsx)("span",{className:"ui-estc__icon","aria-hidden":"true",children:(0,ra.jsx)(ny,{icon:i})}),(0,ra.jsx)("p",{className:"ui-estc__title",children:e}),t!=null&&t!==!1&&(0,ra.jsx)("p",{className:"ui-estc__text",children:t}),a!=null&&a!==!1&&(0,ra.jsx)("div",{className:"ui-estc__action",children:a})]})]})}var iy=e=>Array.isArray(e)&&e.length>0&&e.every(t=>Array.isArray(t)&&typeof t[0]=="string");function ny({icon:e}){return iy(e)?(0,ra.jsx)("svg",{viewBox:"0 0 24 24",fill:"none",focusable:"false",children:e.map(([t,{key:a,...i}],n)=>(0,nm.createElement)(t,{...i,key:String(a??n),..."strokeWidth"in i?{strokeWidth:ry}:null}))}):(0,ra.jsx)(ra.Fragment,{children:e})}var ry=1.9,su={stroke:"currentColor",strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:"1.5"},oy=[["path",{d:"M8 17H16",...su}],["path",{d:"M8 13H12",...su}],["path",{d:"M13 2.5V3C13 5.82843 13 7.24264 13.8787 8.12132C14.7574 9 16.1716 9 19 9H19.5M20 10.6569V14C20 17.7712 20 19.6569 18.8284 20.8284C17.6569 22 15.7712 22 12 22C8.22876 22 6.34315 22 5.17157 20.8284C4 19.6569 4 17.7712 4 14V9.45584C4 6.21082 4 4.58831 4.88607 3.48933C5.06508 3.26731 5.26731 3.06508 5.48933 2.88607C6.58831 2 8.21082 2 11.4558 2C12.1614 2 12.5141 2 12.8372 2.11401C12.9044 2.13772 12.9702 2.165 13.0345 2.19575C13.3436 2.34355 13.593 2.593 14.0919 3.09188L18.8284 7.82843C19.4065 8.40649 19.6955 8.69552 19.8478 9.06306C20 9.4306 20 9.83935 20 10.6569Z",...su}]],cy=`
/* Colors as variables \u2013 override them on .ui-estc (see Theming in the docs) */
.ui-estc {
  --ui-estc-title: var(--aui-ink, #000000);
  --ui-estc-text: var(--aui-muted, rgba(0, 0, 0, 0.45));
  --ui-estc-icon: var(--aui-muted, rgba(0, 0, 0, 0.45));
  --ui-estc-tile: var(--aui-subtle, rgba(0, 0, 0, 0.04));
  --ui-estc-frame: rgba(0, 0, 0, 0.02);
  --ui-estc-line: var(--aui-border, rgba(0, 0, 0, 0.06));

  display: flex;
  flex-direction: column;
  align-items: center;
  box-sizing: border-box;
  min-width: 0;
  padding: 48px 24px 52px;
  border-radius: calc(var(--aui-radius-lg, 10px) + 2px);
  background: var(--ui-estc-frame);
  box-shadow: inset 0 0 0 0.5px var(--ui-estc-line);
  font-family: var(--aui-font, "Inter", "InterVariable", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif);
  font-size: 13px;
  line-height: 20px;
  text-align: center;
  -webkit-font-smoothing: antialiased;
}
/* bare: no frame \u2013 the panel or page around it is the frame */
.ui-estc[data-bare] {
  padding: 0;
  background: none;
  box-shadow: none;
}
/* tall: fills its parent's height, the content in the middle */
.ui-estc[data-tall] {
  justify-content: center;
  min-height: 100%;
}

.ui-estc__icon {
  display: grid;
  place-items: center;
  flex: none;
  width: 42px;
  height: 42px;
  border-radius: 11px;
  background: var(--ui-estc-tile);
  color: var(--ui-estc-icon);
}
.ui-estc__icon > svg,
.ui-estc__icon > img {
  display: block;
  width: 18px;
  height: 18px;
}
.ui-estc__title {
  max-width: 100%;
  margin: 0;
  font-weight: 500;
  color: var(--ui-estc-title);
  overflow-wrap: anywhere;
}
.ui-estc__icon + .ui-estc__title { margin-top: 16px; }
.ui-estc__text {
  max-width: 430px;
  margin: 4px 0 0;
  color: var(--ui-estc-text);
  text-wrap: balance;
  overflow-wrap: anywhere;
}
.ui-estc__action {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 8px;
  margin-top: 18px;
}

/* Small screens: a tighter frame */
@media (max-width: 560px) {
  .ui-estc:not([data-bare]) {
    padding: 36px 18px 40px;
  }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-estc {
  --ui-estc-title: var(--aui-ink, #ffffff);
  --ui-estc-text: var(--aui-muted, rgba(255, 255, 255, 0.45));
  --ui-estc-icon: var(--aui-muted, rgba(255, 255, 255, 0.45));
  --ui-estc-tile: var(--aui-subtle, rgba(255, 255, 255, 0.06));
  --ui-estc-frame: rgba(255, 255, 255, 0.03);
  --ui-estc-line: var(--aui-border, rgba(255, 255, 255, 0.08));
}
`;var om=N(D(),1);function uu(){return(0,om.jsx)(rm,{title:"Belum ada tiket",text:"Tiket baru akan muncul di sini."})}var oa=N(de(),1),he=N(D(),1),cm=4;function lm({groups:e,value:t,defaultValue:a={},onChange:i,defaultOpen:n,title:r="Filters",hints:o=!0,className:c}){let l=(Array.isArray(e)?e:[]).filter(O=>!!O&&typeof O=="object").map(O=>({...O,label:String(O.label??""),options:(Array.isArray(O.options)?O.options:[]).filter(q=>!!q&&typeof q=="object").map(q=>({...q,label:String(q.label??"")}))})),u=(0,oa.useId)(),[d,g]=(0,oa.useState)(a),s=t??d,[p,_]=(0,oa.useState)(()=>new Set(n??l.slice(0,1).map(O=>O.id))),[x,E]=(0,oa.useState)(null),f=(0,oa.useRef)(null),m=(0,oa.useRef)(null),h=ly(m),v=(0,oa.useRef)(null),[S,R]=(0,oa.useState)(1/0),b=O=>{t===void 0&&g(O),i?.(O)},M=O=>Array.isArray(s[O])?s[O]:[],w=(O,q)=>M(O).includes(q),k=(O,q)=>{let Y=M(O);b({...s,[O]:Y.includes(q)?Y.filter(Z=>Z!==q):[...Y,q]})},z=O=>_(q=>{let Y=new Set(q);return Y.has(O)?Y.delete(O):Y.add(O),Y}),y=new Set,T=l.flatMap(O=>O.options.filter(q=>w(O.id,q.id)&&!y.has(`${O.id}\0${q.id}`)&&!!y.add(`${O.id}\0${q.id}`)).map(q=>({group:O,option:q,label:`${O.chipPrefix??""}${q.label}`}))),K=T.map(O=>`${O.group.id}:${O.option.id}:${O.label}`).join("|");(0,oa.useLayoutEffect)(()=>{let O=m.current,q=v.current;if(!O||!q)return;let Y=()=>{let X=[...q.children].map(ee=>ee.offsetWidth+cm),j=X.pop()??0,B=getComputedStyle(O),P=O.clientWidth-parseFloat(B.paddingLeft)-parseFloat(B.paddingRight)+cm,$=0,J=0;for(;J<X.length;J++){let ee=J+1<X.length?j:0;if($+X[J]+ee>P)break;$+=X[J]}R(J)};Y();let Z=new ResizeObserver(Y);return Z.observe(O),()=>Z.disconnect()},[K]);let G=T.slice(0,S),C=T.slice(S),A=l.flatMap((O,q)=>[{kind:"group",group:O,gi:q},...p.has(O.id)?O.options.map((Y,Z)=>({kind:"option",group:O,option:Y,gi:q,oi:Z})):[]]),H=O=>O.kind==="group"?`g:${O.gi}`:`o:${O.gi}:${O.oi}`,L=O=>{E(O),f.current?.querySelector(`[data-key="${CSS.escape(O)}"]`)?.focus()},I=O=>{let q=A.findIndex(Z=>H(Z)===x),Y=A[q];if(O.key==="ArrowDown"||O.key==="ArrowUp"){O.preventDefault();let Z=A[Math.max(0,Math.min(A.length-1,q+(O.key==="ArrowDown"?1:-1)))]??A[0];L(H(Z))}else if(O.key==="Home"||O.key==="End")O.preventDefault(),L(H(A[O.key==="Home"?0:A.length-1]));else if(Y&&(O.key==="ArrowRight"||O.key==="ArrowLeft")){O.preventDefault();let Z=Y.group.id;O.key==="ArrowRight"&&!p.has(Z)&&z(Z),O.key==="ArrowLeft"&&(p.has(Z)&&z(Z),L(`g:${Y.gi}`))}else Y&&(O.key==="Enter"||O.key===" ")&&(O.preventDefault(),Y.kind==="group"?z(Y.group.id):k(Y.group.id,Y.option.id))};return(0,he.jsxs)("div",{className:["ui-fmc",c].filter(Boolean).join(" "),children:[(0,he.jsx)("style",{href:"ui-filter-menu-clean",precedence:"default",children:sy}),(0,he.jsxs)("div",{className:"ui-fmc__head",children:[(0,he.jsx)("span",{className:"ui-fmc__title",dir:"auto",title:r,children:r}),(0,he.jsx)("button",{type:"button",className:"ui-fmc__clear",disabled:T.length===0,onClick:()=>b({}),children:"Clear all"})]}),(0,he.jsx)("div",{className:"ui-fmc__chips-outer",ref:h,children:(0,he.jsxs)("div",{className:"ui-fmc__chips",ref:m,"data-empty":T.length===0||void 0,"aria-live":"polite",children:[(0,he.jsxs)("div",{className:"ui-fmc__measure",ref:v,"aria-hidden":"true",children:[T.map((O,q)=>(0,he.jsxs)("span",{className:"ui-fmc__chip",children:[(0,he.jsx)("span",{className:"ui-fmc__chip-label",children:O.label}),(0,he.jsx)("span",{className:"ui-fmc__chip-x"})]},q)),(0,he.jsx)("span",{className:"ui-fmc__chip ui-fmc__more",children:"+99"})]}),G.map((O,q)=>(0,he.jsxs)("span",{className:"ui-fmc__chip",children:[(0,he.jsx)("span",{className:"ui-fmc__chip-label",dir:"auto",title:O.label,children:O.label}),(0,he.jsx)("button",{type:"button",className:"ui-fmc__chip-x","aria-label":`Remove ${O.label}`,onClick:()=>k(O.group.id,O.option.id),children:(0,he.jsx)("svg",{viewBox:"0 0 16 16","aria-hidden":"true",children:(0,he.jsx)("path",{d:"M4.5 4.5l7 7M11.5 4.5l-7 7"})})})]},q)),C.length>0&&(0,he.jsx)("span",{className:"ui-fmc__chip ui-fmc__more",title:C.map(O=>O.label).join(", "),"aria-label":`${C.length} more: ${C.map(O=>O.label).join(", ")}`,children:(0,he.jsxs)("span",{className:"ui-fmc__roll",children:["+",C.length]},C.length)})]})}),(0,he.jsx)("div",{className:"ui-fmc__groups",ref:f,onKeyDown:I,children:l.map((O,q)=>{let Y=p.has(O.id),Z=new Set(M(O.id).filter(j=>O.options.some(B=>B.id===j))).size,X=`g:${q}`;return(0,he.jsxs)("section",{className:"ui-fmc__group","data-open":Y?"":void 0,children:[(0,he.jsxs)("button",{type:"button",className:"ui-fmc__group-head","data-key":X,tabIndex:x===X||x===null&&q===0?0:-1,"aria-expanded":Y,"aria-controls":`${u}-${q}`,onFocus:()=>E(X),onClick:()=>z(O.id),children:[(0,he.jsx)("svg",{className:"ui-fmc__chevron",viewBox:"0 0 16 16","aria-hidden":"true",children:(0,he.jsx)("path",{d:"M4.5 6.25 8 9.75l3.5-3.5"})}),(0,he.jsx)("span",{className:"ui-fmc__group-label",dir:"auto",title:O.label,children:O.label}),(0,he.jsx)("span",{className:"ui-fmc__group-count",children:O.options.length.toLocaleString("en-US")}),(0,he.jsx)("span",{className:"ui-fmc__group-picked","aria-live":"polite",children:Z>0&&(0,he.jsx)("span",{className:"ui-fmc__roll",children:`${Z} filter${Z===1?"":"s"}`},Z)})]}),(0,he.jsx)("div",{className:"ui-fmc__panel",id:`${u}-${q}`,role:"group","aria-label":O.label,children:(0,he.jsx)("div",{className:"ui-fmc__panel-inner",children:O.options.map((j,B)=>{let P=`o:${q}:${B}`,$=w(O.id,j.id);return(0,he.jsxs)("button",{type:"button",role:"checkbox","aria-checked":$,className:"ui-fmc__option","data-key":P,tabIndex:Y&&x===P?0:-1,onFocus:()=>E(P),onClick:()=>k(O.id,j.id),children:[(0,he.jsx)("span",{className:"ui-fmc__box","aria-hidden":"true",children:(0,he.jsx)("svg",{viewBox:"0 0 16 16",children:(0,he.jsx)("path",{d:"m4.25 8.25 2.5 2.5 5-5.5"})})}),(0,he.jsx)("span",{className:"ui-fmc__option-label",dir:"auto",title:j.label,children:j.label})]},`${j.id}#${B}`)})})})]},`${O.id}#${q}`)})}),o&&(0,he.jsxs)("div",{className:"ui-fmc__hints","aria-hidden":"true",children:[(0,he.jsxs)("span",{className:"ui-fmc__hint",children:[(0,he.jsx)("kbd",{children:"\u2191"}),(0,he.jsx)("kbd",{children:"\u2193"}),(0,he.jsx)("span",{children:"to navigate"})]}),(0,he.jsxs)("span",{className:"ui-fmc__hint",children:[(0,he.jsx)("kbd",{children:"\u21B5"}),(0,he.jsx)("span",{children:"to select"})]})]})]})}function ly(e){let t=(0,oa.useRef)(null);return(0,oa.useLayoutEffect)(()=>{let a=t.current,i=e.current;if(!a||!i)return;let n=()=>{a.style.height=`${i.offsetHeight}px`};n();let r=new ResizeObserver(n);r.observe(i);let o=requestAnimationFrame(()=>a.setAttribute("data-smooth",""));return()=>{r.disconnect(),cancelAnimationFrame(o)}},[e]),t}var sy=`
/* Colors and motion as variables \u2013 override them on .ui-fmc */
.ui-fmc {
  --ui-fmc-card: #ffffff;
  --ui-fmc-ink: var(--aui-ink, rgba(0, 0, 0, 0.88));
  --ui-fmc-strong: var(--aui-ink, #000000);
  --ui-fmc-text: var(--aui-muted, rgba(0, 0, 0, 0.61));
  --ui-fmc-muted: var(--aui-muted, rgba(0, 0, 0, 0.45));
  --ui-fmc-faint: var(--aui-placeholder, rgba(0, 0, 0, 0.27));
  --ui-fmc-icon: var(--aui-muted, rgba(0, 0, 0, 0.447));
  --ui-fmc-line: var(--aui-border, rgba(0, 0, 0, 0.06));
  --ui-fmc-fill: rgba(0, 0, 0, 0.06);
  --ui-fmc-fill-strong: rgba(0, 0, 0, 0.1);
  --ui-fmc-wash: var(--aui-subtle, rgba(0, 0, 0, 0.03));
  --ui-fmc-box-ring: var(--aui-border-strong, rgba(0, 0, 0, 0.22));
  --ui-fmc-accent: rgba(0, 96, 226, 0.765);
  --ui-fmc-check: #ffffff;
  --ui-fmc-focus: var(--aui-focus, rgba(0, 96, 226, 0.7));
  /* Strokes are shadows: a 0.5px hairline plus a soft lift */
  --ui-fmc-shadow: 0 0 0 0.5px rgba(0, 0, 0, 0.06), 0 1px 1px -1px rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.05);
  --ui-fmc-ease: var(--aui-ease, cubic-bezier(0.22, 1, 0.36, 1));
  --ui-fmc-spring: cubic-bezier(0.34, 1.56, 0.64, 1);
  box-sizing: border-box;
  width: 100%;
  max-width: 400px;
  container-type: inline-size;
  overflow: hidden;
  border-radius: var(--aui-radius-lg, 10px);
  background: var(--aui-surface, var(--ui-fmc-card));
  box-shadow: var(--aui-shadow-card, var(--ui-fmc-shadow));
  font-family: var(--aui-font, "Inter", "InterVariable", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif);
  font-size: 13px;
  line-height: 20px;
  font-weight: 400;
  color: var(--ui-fmc-ink);
  -webkit-font-smoothing: antialiased;
}
.ui-fmc *, .ui-fmc *::before, .ui-fmc *::after { box-sizing: border-box; }
:where(.ui-fmc) button { margin: 0; padding: 0; border: 0; background: none; font: inherit; color: inherit; text-align: left; cursor: pointer; -webkit-tap-highlight-color: transparent; }
:where(.ui-fmc) svg { display: block; flex: none; }
.ui-fmc button:focus-visible { outline: 2px solid var(--ui-fmc-focus); outline-offset: 2px; }

/* ---------- Header ---------- */

.ui-fmc__head { display: flex; align-items: center; justify-content: space-between; gap: 12px; padding: 12px 10px 8px 16px; }
.ui-fmc__title { min-width: 0; overflow: hidden; white-space: nowrap; text-overflow: ellipsis; text-align: start; font-size: 15px; line-height: 24px; font-weight: 500; color: var(--ui-fmc-strong); }
/* Clear all: a quiet ghost button */
.ui-fmc__clear {
  flex: none;
  height: 28px;
  padding: 0 8px !important;
  border-radius: calc(var(--aui-radius-sm, 5px) + 1px);
  font-size: 13px;
  font-weight: 500;
  color: var(--ui-fmc-text);
  transition: color 160ms ease, background-color 160ms ease;
}
.ui-fmc__clear:hover:not(:disabled) { background: var(--ui-fmc-wash); color: var(--ui-fmc-ink); }
.ui-fmc__clear:disabled { color: var(--ui-fmc-faint); cursor: default; }

/* ---------- Chips: one line, the rest go into "+N" ---------- */

.ui-fmc__chips-outer { overflow: hidden; }
.ui-fmc__chips-outer[data-smooth] { transition: height 320ms var(--ui-fmc-ease); }
.ui-fmc__chips { position: relative; display: flex; flex-wrap: nowrap; gap: 4px; padding: 0 16px 12px; overflow: hidden; }
.ui-fmc__chips[data-empty] { padding-bottom: 0; }
.ui-fmc__measure { position: absolute; top: 0; left: 0; display: flex; gap: 4px; width: max-content; visibility: hidden; pointer-events: none; }
.ui-fmc__chip {
  display: inline-flex;
  flex: none;
  align-items: center;
  gap: 2px;
  height: 24px;
  padding: 0 3px 0 8px;
  border-radius: calc(var(--aui-radius-sm, 5px) + 1px);
  background: var(--aui-subtle, var(--ui-fmc-fill));
  font-size: 12px;
  line-height: 16px;
  font-weight: 500;
  color: var(--ui-fmc-ink);
  white-space: nowrap;
  animation: ui-fmc-chip-in 260ms var(--ui-fmc-ease) both;
}
.ui-fmc__chip-label { min-width: 0; max-width: 180px; overflow: hidden; text-overflow: ellipsis; }
.ui-fmc__chip-x {
  display: grid;
  place-items: center;
  flex: none;
  width: 18px;
  height: 18px;
  border-radius: calc(var(--aui-radius-sm, 5px) - 1px);
  color: var(--ui-fmc-icon);
  transition: background-color 140ms ease, color 140ms ease;
}
.ui-fmc__chip-x:hover { background: var(--ui-fmc-fill); color: var(--ui-fmc-ink); }
.ui-fmc__chip-x svg { width: 12px; height: 12px; fill: none; stroke: currentColor; stroke-width: 1.4; stroke-linecap: round; }
.ui-fmc__more { padding: 0 8px; color: var(--ui-fmc-text); font-variant-numeric: tabular-nums; cursor: default; }
.ui-fmc__roll { display: inline-block; animation: ui-fmc-roll 300ms var(--ui-fmc-ease) both; }

/* ---------- Groups ---------- */

.ui-fmc__groups { display: grid; grid-template-columns: minmax(0, 1fr); padding: 4px; border-top: 0.5px solid var(--ui-fmc-line); }
.ui-fmc__group-head {
  display: flex;
  align-items: center;
  gap: 8px;
  width: 100%;
  height: 32px;
  padding: 0 8px !important;
  border-radius: calc(var(--aui-radius-sm, 5px) + 1px);
  /* Hover comes in crisp and fades out when the pointer moves on */
  transition: background-color 140ms ease;
}
.ui-fmc__group-head:hover { background: var(--ui-fmc-wash); transition-duration: 90ms; }
.ui-fmc__group-head:focus-visible, .ui-fmc__option:focus-visible { outline-offset: -2px; }
.ui-fmc__chevron {
  width: 16px;
  height: 16px;
  fill: none;
  stroke: var(--ui-fmc-icon);
  stroke-width: 1.1;
  stroke-linecap: round;
  stroke-linejoin: round;
  transform: rotate(-90deg);
  transition: transform 260ms var(--ui-fmc-ease);
}
.ui-fmc__group[data-open] .ui-fmc__chevron { transform: none; }
.ui-fmc__group-label { min-width: 0; overflow: hidden; text-overflow: ellipsis; text-align: start; font-weight: 500; color: var(--ui-fmc-ink); white-space: nowrap; }
.ui-fmc__group-count { flex: none; font-size: 12px; line-height: 16px; color: var(--ui-fmc-faint); font-variant-numeric: tabular-nums; }
.ui-fmc__group-picked { display: inline-flex; flex: none; margin-left: auto; overflow: hidden; font-size: 12px; line-height: 16px; color: var(--ui-fmc-muted); font-variant-numeric: tabular-nums; white-space: nowrap; }

.ui-fmc__panel {
  display: grid;
  grid-template-rows: 0fr;
  transition: grid-template-rows 320ms var(--ui-fmc-ease);
}
.ui-fmc__group[data-open] .ui-fmc__panel { grid-template-rows: 1fr; }
.ui-fmc__panel-inner {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  min-height: 0;
  overflow: hidden;
  padding: 0;
  opacity: 0;
  transition: opacity 220ms ease, padding 320ms var(--ui-fmc-ease);
}
.ui-fmc__group[data-open] .ui-fmc__panel-inner { opacity: 1; padding: 0 0 4px; }
/* A long list scrolls inside the open group, so the card keeps a sane height */
.ui-fmc__group[data-open] .ui-fmc__panel-inner { max-height: 320px; overflow-x: hidden; overflow-y: auto; overscroll-behavior: contain; }

/* Options sit under the group's label, the checkbox lined up with its text */
.ui-fmc__option {
  display: flex;
  align-items: center;
  gap: 8px;
  width: 100%;
  height: 32px;
  padding: 0 8px 0 32px !important;
  border-radius: calc(var(--aui-radius-sm, 5px) + 1px);
  color: var(--ui-fmc-ink);
  transition: background-color 140ms ease;
}
.ui-fmc__option:hover { background: var(--ui-fmc-wash); transition-duration: 90ms; }
.ui-fmc__option-label { min-width: 0; text-align: start; overflow: hidden; white-space: nowrap; text-overflow: ellipsis; }
/* Checkbox: 14px with a hairline, blue when picked; the check draws itself in */
.ui-fmc__box {
  display: grid;
  place-items: center;
  flex: none;
  width: 14px;
  height: 14px;
  border-radius: 4px;
  background: var(--ui-fmc-card);
  box-shadow: inset 0 0 0 0.5px var(--ui-fmc-box-ring), 0 1px 1px 0 rgba(0, 0, 0, 0.04);
  transition: background-color 160ms ease, box-shadow 160ms ease;
}
.ui-fmc__box svg {
  width: 12px;
  height: 12px;
  fill: none;
  stroke: var(--ui-fmc-check);
  stroke-width: 1.6;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-dasharray: 12;
  stroke-dashoffset: 12;
  transition: stroke-dashoffset 240ms var(--ui-fmc-ease);
}
.ui-fmc__option[aria-checked="true"] .ui-fmc__box { background: var(--ui-fmc-accent); box-shadow: none; }
.ui-fmc__option[aria-checked="true"] .ui-fmc__box svg { stroke-dashoffset: 0; transition-delay: 40ms; }

/* ---------- Keyboard hints: the last row of the card ---------- */

.ui-fmc__hints {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  height: 32px;
  padding: 0 12px;
  border-top: 0.5px solid var(--ui-fmc-line);
  font-size: 12px;
  line-height: 16px;
  color: var(--ui-fmc-muted);
}
.ui-fmc__hint { display: inline-flex; align-items: center; gap: 2px; white-space: nowrap; }
.ui-fmc__hint > span { margin-left: 4px; }
.ui-fmc kbd {
  display: inline-grid;
  place-items: center;
  min-width: 16px;
  height: 16px;
  padding: 0 4px;
  border-radius: calc(var(--aui-radius-sm, 5px) - 1px);
  background: var(--ui-fmc-card);
  box-shadow: var(--ui-fmc-shadow);
  font-family: inherit;
  font-size: 10px;
  line-height: 16px;
  font-weight: 500;
  color: var(--ui-fmc-text);
}

@keyframes ui-fmc-chip-in { from { opacity: 0; transform: scale(0.9); } }
@keyframes ui-fmc-roll { from { opacity: 0; transform: translateY(60%); } to { opacity: 1; transform: none; } }

/* Narrow: a bit less side padding, shorter chips */
@container (max-width: 320px) {
  .ui-fmc__head { padding-left: 14px; }
  .ui-fmc__chips { padding-left: 14px; padding-right: 14px; }
  .ui-fmc__chip-label { max-width: 132px; }
}
/* Touch screens: taller rows and buttons */
@media (hover: none) and (pointer: coarse) {
  .ui-fmc__clear { height: 36px; }
  .ui-fmc__chip { height: 32px; }
  .ui-fmc__chip-x { width: 26px; height: 26px; }
  .ui-fmc__group-head { height: 44px; }
  .ui-fmc__option { height: 44px; }
  .ui-fmc__box { width: 18px; height: 18px; border-radius: 5px; }
  .ui-fmc__box svg { width: 14px; height: 14px; }
  .ui-fmc__hints { display: none; }
}
@media (prefers-reduced-motion: reduce) {
  .ui-fmc *, .ui-fmc *::before, .ui-fmc *::after { animation: none !important; transition: none !important; }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-fmc {
  --ui-fmc-card: #1c1c1e;
  --ui-fmc-ink: var(--aui-ink, rgba(255, 255, 255, 0.9));
  --ui-fmc-strong: var(--aui-ink, #ffffff);
  --ui-fmc-text: var(--aui-muted, rgba(255, 255, 255, 0.62));
  --ui-fmc-muted: var(--aui-muted, rgba(255, 255, 255, 0.46));
  --ui-fmc-faint: var(--aui-placeholder, rgba(255, 255, 255, 0.3));
  --ui-fmc-icon: var(--aui-muted, rgba(255, 255, 255, 0.5));
  --ui-fmc-line: var(--aui-border, rgba(255, 255, 255, 0.08));
  --ui-fmc-fill: rgba(255, 255, 255, 0.08);
  --ui-fmc-fill-strong: rgba(255, 255, 255, 0.13);
  --ui-fmc-wash: var(--aui-subtle, rgba(255, 255, 255, 0.04));
  --ui-fmc-box-ring: var(--aui-border-strong, rgba(255, 255, 255, 0.28));
  --ui-fmc-accent: var(--aui-blue, #4fb0fe);
  --ui-fmc-check: #ffffff;
  --ui-fmc-focus: var(--aui-focus, rgba(77, 141, 255, 0.8));
  --ui-fmc-shadow: 0 0 0 0.5px rgba(255, 255, 255, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.4);
}
`;var sm=N(D(),1);function du(){return(0,sm.jsx)(lm,{title:"Filter tiket",groups:[{id:"status",label:"Status",options:[{id:"open",label:"Terbuka"},{id:"done",label:"Selesai"}]}]})}var vr=N(de(),1),oi=N(D(),1);function um({label:e,hint:t,error:a,required:i=!1,optional:n=!1,counter:r,disabled:o=!1,htmlFor:c,className:l,children:u,...d}){let g=(0,vr.useId)(),s=typeof u=="function"?null:(0,vr.isValidElement)(u)?u:null,p=s?.props??{},_=typeof p.id=="string"&&p.id||c||`${g}-control`,x=`${g}-label`,E=`${g}-message`,f=`${g}-count`,m=!!a,h=ko(a)?a:ko(t)?t:null,v=ko(r),S=[typeof p["aria-describedby"]=="string"?p["aria-describedby"]:null,h?E:null,v?f:null].filter(Boolean).join(" ")||void 0,R={id:_,"aria-describedby":S,"aria-invalid":m||void 0,"aria-required":i||void 0,labelId:x,disabled:o||void 0},b=null;if(typeof u=="function")b=u(R);else if(s){let M=typeof s.type=="string"?s.type:null,w=M!==null&&uy.includes(M),k=p["aria-label"]!=null||p["aria-labelledby"]!=null;b=(0,vr.cloneElement)(s,{id:_,"aria-describedby":S,"aria-invalid":m||p["aria-invalid"]||void 0,"aria-required":i||p["aria-required"]||void 0,...w&&i?{required:!0}:null,...M!==null&&!w&&!k&&e!=null?{"aria-labelledby":x}:null,...o?{disabled:!0}:null})}return(0,oi.jsxs)("div",{...d,className:["ui-fldc",l].filter(Boolean).join(" "),"data-invalid":m||void 0,"data-disabled":o||void 0,children:[(0,oi.jsx)("style",{href:"ui-form-field-clean",precedence:"default",children:dy}),e!=null&&(0,oi.jsxs)("div",{className:"ui-fldc__head",children:[(0,oi.jsxs)("label",{className:"ui-fldc__label",id:x,htmlFor:_,children:[e,i&&(0,oi.jsx)("span",{className:"ui-fldc__required","aria-hidden":"true",children:"*"})]}),n&&!i&&(0,oi.jsx)("span",{className:"ui-fldc__optional",children:"Optional"})]}),b,(h||v)&&(0,oi.jsxs)("div",{className:"ui-fldc__foot",children:[(0,oi.jsx)("p",{className:"ui-fldc__message",id:E,dir:"auto","aria-live":ko(a)?"polite":void 0,children:h},ko(a)?"error":"hint"),v&&(0,oi.jsx)("span",{className:"ui-fldc__count",id:f,children:r})]})]})}var uy=["input","select","textarea"],ko=e=>e!=null&&typeof e!="boolean"&&e!=="",dy=`
/* Colors and motion as variables \u2013 override them on .ui-fldc (see Theming in the docs) */
.ui-fldc {
  --ui-fldc-title: var(--aui-ink, rgba(0, 0, 0, 0.88));
  --ui-fldc-ink: var(--aui-ink, rgba(0, 0, 0, 0.88));
  --ui-fldc-muted: var(--aui-muted, rgba(0, 0, 0, 0.61));
  --ui-fldc-subtle: var(--aui-muted, rgba(0, 0, 0, 0.45));
  --ui-fldc-faint: var(--aui-placeholder, rgba(0, 0, 0, 0.3));
  --ui-fldc-danger: var(--aui-danger, #c4320a);
  --ui-fldc-ease: cubic-bezier(0.22, 1, 0.36, 1);

  display: flex;
  flex-direction: column;
  gap: 6px;
  min-width: 0;
  font-family: var(--aui-font, "Inter", "InterVariable", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif);
  font-size: 13px;
  line-height: 20px;
  color: var(--ui-fldc-ink);
  -webkit-font-smoothing: antialiased;
}
.ui-fldc[data-disabled] { opacity: 0.55; }

.ui-fldc__head { display: flex; align-items: baseline; gap: 6px; min-width: 0; }
.ui-fldc__label { min-width: 0; font-weight: 500; color: var(--ui-fldc-title); overflow-wrap: anywhere; cursor: default; }
/* The required mark: quiet, right after the last word, never alone on a line */
.ui-fldc__required { margin-inline-start: 2px; color: var(--ui-fldc-subtle); font-weight: 400; white-space: nowrap; }
.ui-fldc__optional { flex: none; font-size: 12px; line-height: 16px; color: var(--ui-fldc-subtle); }

/* Under the control: the hint, or the error in its place, and the count */
.ui-fldc__foot { display: flex; align-items: flex-start; gap: 12px; min-width: 0; }
.ui-fldc__message {
  flex: 1;
  min-width: 0;
  margin: 0;
  font-size: 12px;
  line-height: 16px;
  color: var(--ui-fldc-subtle);
  overflow-wrap: anywhere;
  animation: ui-fldc-message 260ms var(--ui-fldc-ease);
}
.ui-fldc[data-invalid] .ui-fldc__message { color: var(--ui-fldc-danger); }
.ui-fldc__count { flex: none; margin-inline-start: auto; font-size: 12px; line-height: 16px; font-variant-numeric: tabular-nums; color: var(--ui-fldc-faint); white-space: nowrap; }

@keyframes ui-fldc-message {
  from { opacity: 0; transform: translateY(-3px); filter: blur(2px); }
}
@media (prefers-reduced-motion: reduce) {
  .ui-fldc__message { animation-duration: 1ms; }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-fldc {
  --ui-fldc-title: var(--aui-ink, rgba(255, 255, 255, 0.92));
  --ui-fldc-ink: var(--aui-ink, rgba(255, 255, 255, 0.9));
  --ui-fldc-muted: var(--aui-muted, rgba(255, 255, 255, 0.62));
  --ui-fldc-subtle: var(--aui-muted, rgba(255, 255, 255, 0.46));
  --ui-fldc-faint: var(--aui-placeholder, rgba(255, 255, 255, 0.3));
  --ui-fldc-danger: var(--aui-danger, #ff8a7a);
}
`;var pu=N(D(),1);function fu(){return(0,pu.jsx)(um,{label:"Nama workspace",hint:"Nama ini ditampilkan ke anggota tim.",required:!0,children:(0,pu.jsx)(hr,{placeholder:"Operasional"})})}var xt=N(de(),1),wi=N(D(),1),xr={current:null};function pm({content:e,children:t,side:a="bottom",align:i="start",offset:n=8,openDelay:r=600,closeDelay:o=300,width:c,disabled:l,open:u,onOpenChange:d,className:g}){let s=(0,xt.useRef)(null),p=(0,xt.useRef)(null),_=(0,xt.useRef)(0),x=(0,xt.useRef)(null),E=(0,xt.useRef)(!1),[f,m]=(0,xt.useState)(!1),h=e==null||typeof e=="boolean"||e==="",v=!l&&!h&&(u??f),S=(0,xt.useRef)(v);S.current=v;let R=(0,xt.useRef)(()=>{});R.current=C=>{window.clearTimeout(_.current),x.current=null,u===void 0&&m(C),C!==S.current&&d?.(C)};let b=(0,xt.useRef)({close:()=>R.current(!1)}),M=()=>{window.clearTimeout(_.current),!(l||h||E.current||S.current)&&(_.current=window.setTimeout(()=>R.current(!0),Math.max(0,r)))},w=()=>{window.clearTimeout(_.current),S.current&&(_.current=window.setTimeout(()=>R.current(!1),Math.max(0,o)))},k=()=>{window.clearTimeout(_.current),x.current=null};if((0,xt.useEffect)(()=>{if(!v)return;let C=b.current;return xr.current&&xr.current!==C&&xr.current.close(),xr.current=C,()=>{xr.current===C&&(xr.current=null)}},[v]),(0,xt.useEffect)(()=>()=>window.clearTimeout(_.current),[]),(0,xt.useLayoutEffect)(()=>{let C=p.current;if(!v||!C)return;fy(C);let A=()=>s.current&&gy(C,s.current,a,i,n);A(),window.addEventListener("resize",A),window.addEventListener("scroll",A,!0);let H=typeof ResizeObserver>"u"?null:new ResizeObserver(A);return H?.observe(C),()=>{window.removeEventListener("resize",A),window.removeEventListener("scroll",A,!0),H?.disconnect(),my(C)}},[v,a,i,n]),(0,xt.useEffect)(()=>{if(!v)return;let C=L=>{if(L.key!=="Escape"||L.defaultPrevented)return;L.preventDefault(),L.stopPropagation(),E.current=!0;let I=p.current?.contains(document.activeElement);R.current(!1),I&&s.current?.focus({preventScroll:!0})},A=L=>{let I=x.current;!I||L.pointerType==="touch"||dm(I,L.clientX,L.clientY)||(x.current=null,w())},H=L=>{let I=L.target;!p.current?.contains(I)&&!s.current?.contains(I)&&R.current(!1)};return window.addEventListener("keydown",C,!0),document.addEventListener("pointermove",A),document.addEventListener("pointerdown",H,!0),()=>{window.removeEventListener("keydown",C,!0),document.removeEventListener("pointermove",A),document.removeEventListener("pointerdown",H,!0)}},[v]),!(0,xt.isValidElement)(t))return(0,wi.jsx)(wi.Fragment,{children:t});let z=t.props,y=(C,A)=>z[C]?.(A),T=(C,A)=>H=>{y(C,H),H.defaultPrevented||A(H)},K=(C,A)=>{if(E.current=!1,C.pointerType==="touch")return;let H=p.current?.getBoundingClientRect(),L=C.relatedTarget;if(L instanceof Node&&(p.current?.contains(L)||s.current?.contains(L)))return k();if(A&&S.current&&H&&(x.current=py([{x:C.clientX,y:C.clientY},{x:H.left,y:H.top},{x:H.right,y:H.top},{x:H.right,y:H.bottom},{x:H.left,y:H.bottom}]),dm(x.current,C.clientX,C.clientY)))return window.clearTimeout(_.current);x.current=null,S.current?w():window.clearTimeout(_.current)},G=(0,xt.cloneElement)(t,{ref:C=>{s.current=C;let A=z.ref;typeof A=="function"?A(C):A&&(A.current=C)},onPointerEnter:T("onPointerEnter",C=>{C.pointerType!=="touch"&&(S.current?k():M())}),onPointerLeave:T("onPointerLeave",C=>K(C,!0)),onPointerDown:T("onPointerDown",()=>{E.current=!0,R.current(!1)}),onFocus:T("onFocus",C=>{let A=!0;try{A=C.currentTarget.matches(":focus-visible")}catch{}A&&M()}),onBlur:T("onBlur",C=>{E.current=!1,!(C.relatedTarget instanceof Node&&p.current?.contains(C.relatedTarget))&&(S.current?R.current(!1):window.clearTimeout(_.current))})});return(0,wi.jsxs)(wi.Fragment,{children:[(0,wi.jsx)("style",{href:"ui-hover-card-clean",precedence:"default",children:hy}),G,v&&(0,wi.jsx)("div",{ref:p,className:["ui-hvcc",g].filter(Boolean).join(" "),popover:"manual","data-side":a,"data-align":i,style:c!=null?{width:c,maxWidth:"calc(100vw - 16px)"}:void 0,onPointerEnter:C=>C.pointerType!=="touch"&&k(),onPointerLeave:C=>K(C,!1),onBlur:C=>{let A=C.relatedTarget;A instanceof Node&&(p.current?.contains(A)||s.current?.contains(A))||R.current(!1)},children:e})]})}function py(e){let t=[...e].sort((r,o)=>r.x-o.x||r.y-o.y),a=(r,o,c)=>(o.x-r.x)*(c.y-r.y)-(o.y-r.y)*(c.x-r.x),i=[];for(let r of t){for(;i.length>=2&&a(i[i.length-2],i[i.length-1],r)<=0;)i.pop();i.push(r)}let n=[];for(let r of[...t].reverse()){for(;n.length>=2&&a(n[n.length-2],n[n.length-1],r)<=0;)n.pop();n.push(r)}return i.slice(0,-1).concat(n.slice(0,-1))}function dm(e,t,a){if(e.length<3)return!1;for(let i=0;i<e.length;i++){let n=e[i],r=e[(i+1)%e.length],o=Math.hypot(r.x-n.x,r.y-n.y)||1;if(((r.x-n.x)*(a-n.y)-(r.y-n.y)*(t-n.x))/o<-4)return!1}return!0}function fy(e){"showPopover"in e&&!e.matches(":popover-open")&&e.showPopover()}function my(e){"hidePopover"in e&&e.isConnected&&e.matches(":popover-open")&&e.hidePopover()}function gy(e,t,a,i,n){let o=t.getBoundingClientRect(),c=document.documentElement.clientWidth||window.innerWidth,l=window.innerHeight;e.style.maxHeight="";let u=e.offsetWidth,d=e.offsetHeight,g={bottom:l-o.bottom-n-8,top:o.top-n-8,right:c-o.right-n-8,left:o.left-n-8},s={top:"bottom",bottom:"top",left:"right",right:"left"},p=a;g[p]<(p==="top"||p==="bottom"?d:u)&&g[s[p]]>g[p]&&(p=s[p]),(p==="left"||p==="right")&&g[p]<u&&(p=g.bottom>=g.top?"bottom":"top");let _=getComputedStyle(t).direction==="rtl",x=(p==="top"||p==="bottom")&&_&&i!=="center"?i==="start"?"end":"start":i,E,f;if(p==="top"||p==="bottom"){let m=Math.min(d,Math.max(120,g[p]));E=p==="bottom"?o.bottom+n:o.top-n-m,f=x==="start"?o.left:x==="end"?o.right-u:o.left+o.width/2-u/2,x==="start"&&f+u>c-8&&o.right-u>=8?(x="end",f=o.right-u):x==="end"&&f<8&&o.left+u<=c-8&&(x="start",f=o.left),f=Math.min(Math.max(8,f),c-8-u),d>m&&(e.style.maxHeight=`${m}px`)}else f=p==="right"?o.right+n:o.left-n-u,E=x==="start"?o.top:x==="end"?o.bottom-d:o.top+o.height/2-d/2,E=Math.min(Math.max(8,E),Math.max(8,l-8-d)),d>l-16&&(e.style.maxHeight=`${l-16}px`);e.style.top=`${Math.round(E)}px`,e.style.left=`${Math.round(f)}px`,e.dataset.side=p,e.dataset.align=x}var hy=`
/* Colors and motion as variables \u2013 override them on .ui-hvcc (see Theming in the docs) */
.ui-hvcc {
  --ui-hvcc-surface: var(--aui-overlay, var(--aui-surface, #ffffff));
  --ui-hvcc-ink: var(--aui-ink, rgba(0, 0, 0, 0.88));
  --ui-hvcc-shadow: var(--aui-shadow-popover, 0 0 0 0.5px var(--aui-border-strong, rgba(0, 0, 0, 0.1)), 0 12px 32px -8px rgba(0, 0, 0, 0.16));
  --ui-hvcc-focus: var(--aui-focus, rgba(0, 96, 226, 0.7));
  --ui-hvcc-ease: var(--aui-ease, cubic-bezier(0.22, 1, 0.36, 1));

  /* A white card in the top layer: a 0.5px edge and a soft drop. It fits its content up to 320px; width lifts the cap */
  position: fixed;
  inset: auto;
  z-index: 1000;
  display: block;
  box-sizing: border-box;
  width: max-content;
  max-width: min(320px, calc(100vw - 16px));
  max-height: calc(100vh - 16px);
  margin: 0;
  padding: 14px;
  border: 0;
  border-radius: calc(var(--aui-radius-lg, 10px) + 2px);
  background: var(--ui-hvcc-surface);
  box-shadow: var(--ui-hvcc-shadow);
  color: var(--ui-hvcc-ink);
  font-family: var(--aui-font, "Inter", "InterVariable", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif);
  font-size: 13px;
  line-height: 20px;
  font-weight: 400;
  text-align: start;
  overflow: auto;
  overflow-wrap: anywhere;
  overscroll-behavior: contain;
  -webkit-font-smoothing: antialiased;
  transform-origin: top left;
  animation: ui-hvcc-in 200ms var(--ui-hvcc-ease) both;
}
.ui-hvcc::backdrop { display: none; }
.ui-hvcc *, .ui-hvcc *::before, .ui-hvcc *::after { box-sizing: border-box; }
/* Links and buttons you put inside get the library's ring */
.ui-hvcc :is(a, button, [tabindex]):focus-visible { outline: 2px solid var(--ui-hvcc-focus); outline-offset: 2px; }

/* It grows out of the side and edge it is attached to */
.ui-hvcc[data-align="end"] { transform-origin: top right; }
.ui-hvcc[data-align="center"] { transform-origin: top center; }
.ui-hvcc[data-side="top"] { transform-origin: bottom left; animation-name: ui-hvcc-in-up; }
.ui-hvcc[data-side="top"][data-align="end"] { transform-origin: bottom right; }
.ui-hvcc[data-side="top"][data-align="center"] { transform-origin: bottom center; }
.ui-hvcc[data-side="right"] { transform-origin: top left; animation-name: ui-hvcc-in-right; }
.ui-hvcc[data-side="right"][data-align="end"] { transform-origin: bottom left; }
.ui-hvcc[data-side="right"][data-align="center"] { transform-origin: center left; }
.ui-hvcc[data-side="left"] { transform-origin: top right; animation-name: ui-hvcc-in-left; }
.ui-hvcc[data-side="left"][data-align="end"] { transform-origin: bottom right; }
.ui-hvcc[data-side="left"][data-align="center"] { transform-origin: center right; }

@keyframes ui-hvcc-in { from { opacity: 0; transform: scale(0.97) translateY(-4px); } }
@keyframes ui-hvcc-in-up { from { opacity: 0; transform: scale(0.97) translateY(4px); } }
@keyframes ui-hvcc-in-right { from { opacity: 0; transform: scale(0.97) translateX(-4px); } }
@keyframes ui-hvcc-in-left { from { opacity: 0; transform: scale(0.97) translateX(4px); } }

/* Touch screens with a mouse or pen (a tablet): 15px text, so it reads like the rest of the UI there */
@media (pointer: coarse) {
  .ui-hvcc { padding: 16px; font-size: 15px; line-height: 22px; }
}

@media (prefers-reduced-motion: reduce) {
  .ui-hvcc { animation: none; }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-hvcc {
  --ui-hvcc-surface: var(--aui-overlay, var(--aui-surface, #1b1b1e));
  --ui-hvcc-ink: var(--aui-ink, rgba(255, 255, 255, 0.9));
  --ui-hvcc-shadow: var(--aui-shadow-popover, 0 0 0 0.5px var(--aui-border-strong, rgba(255, 255, 255, 0.14)), 0 12px 32px -8px rgba(0, 0, 0, 0.6));
  --ui-hvcc-focus: var(--aui-focus, rgba(77, 141, 255, 0.8));
  color-scheme: dark;
}
`;var ki=N(D(),1);function mu(){return(0,ki.jsx)(pm,{content:(0,ki.jsxs)(ki.Fragment,{children:[(0,ki.jsx)("strong",{children:"Ayu Rahma"}),(0,ki.jsx)("p",{children:"Tim Operasional"})]}),children:(0,ki.jsx)(ga,{variant:"secondary",children:"Ayu Rahma"})})}var fm=N(de(),1),Ya=N(D(),1);function mm({icon:e,label:t,variant:a="ghost",size:i="md",pressed:n,title:r,className:o,type:c="button",...l}){let u=by.includes(a)?a:"ghost",d=i==="sm"?"sm":"md";return(0,Ya.jsxs)(Ya.Fragment,{children:[(0,Ya.jsx)("style",{href:"ui-icon-button-clean",precedence:"default",children:yy}),(0,Ya.jsx)("button",{type:c,className:["ui-icbc",o].filter(Boolean).join(" "),"data-variant":u,"data-size":d,"aria-label":t,title:r??t,"aria-pressed":n,...l,children:(0,Ya.jsx)("span",{className:"ui-icbc__icon","aria-hidden":"true",children:(0,Ya.jsx)(xy,{icon:e})})})]})}var by=["ghost","secondary","primary"],vy=e=>Array.isArray(e)&&e.length>0&&e.every(t=>Array.isArray(t)&&typeof t[0]=="string");function xy({icon:e}){return vy(e)?(0,Ya.jsx)("svg",{viewBox:"0 0 24 24",fill:"none",focusable:"false",children:e.map(([t,{key:a,...i}],n)=>(0,fm.createElement)(t,{...i,key:String(a??n),..."strokeWidth"in i?{strokeWidth:_y}:null}))}):(0,Ya.jsx)(Ya.Fragment,{children:e})}var _y=1.9,yy=`
/* Colors as variables \u2013 override them on .ui-icbc (see Theming in the docs) */
.ui-icbc {
  --ui-icbc-icon: var(--aui-muted, rgba(0, 0, 0, 0.45));
  --ui-icbc-ink: var(--aui-ink, rgba(0, 0, 0, 0.88));
  --ui-icbc-wash: rgba(0, 0, 0, 0.04);
  --ui-icbc-pressed: var(--aui-subtle, rgba(0, 0, 0, 0.06));
  --ui-icbc-surface: var(--aui-surface, #ffffff);
  --ui-icbc-shadow: 0 0 0 0.5px var(--aui-border, rgba(0, 0, 0, 0.06)), 0 1px 1px -1px rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.05);
  --ui-icbc-shadow-hover: 0 0 0 0.5px var(--aui-border-strong, rgba(0, 0, 0, 0.1)), 0 2px 6px -1px rgba(0, 0, 0, 0.08), 0 1px 2px 0 rgba(0, 0, 0, 0.05);
  --ui-icbc-line: var(--aui-border, rgba(0, 0, 0, 0.06));
  --ui-icbc-solid: var(--aui-primary, rgba(0, 0, 0, 0.88));
  --ui-icbc-solid-hover: rgba(0, 0, 0, 0.8);
  --ui-icbc-on-solid: var(--aui-on-primary, #fcfcfc);
  --ui-icbc-focus: var(--aui-focus, rgba(0, 96, 226, 0.7));
  --ui-icbc-ease: cubic-bezier(0.22, 1, 0.36, 1);

  --size: 28px;
  --icon: 15px;
  --radius: var(--aui-radius, 6px);

  position: relative;
  display: inline-grid;
  place-items: center;
  flex: none;
  box-sizing: border-box;
  width: var(--size);
  height: var(--size);
  padding: 0;
  margin: 0;
  border: 0;
  border-radius: var(--radius);
  background: transparent;
  color: var(--ui-icbc-icon);
  font: inherit;
  cursor: pointer;
  user-select: none;
  -webkit-tap-highlight-color: transparent;
  transition:
    background-color 140ms ease,
    color 140ms ease,
    box-shadow 140ms ease,
    transform 160ms var(--ui-icbc-ease),
    opacity 140ms ease;
}
.ui-icbc[data-size="sm"] {
  --size: 24px;
  --icon: 14px;
}

.ui-icbc__icon {
  display: grid;
  place-items: center;
  width: var(--icon);
  height: var(--icon);
  pointer-events: none;
}
.ui-icbc__icon > svg,
.ui-icbc__icon > img {
  display: block;
  width: 100%;
  height: 100%;
}

/* ghost: just the icon, a soft wash on hover */
.ui-icbc[data-variant="ghost"]:hover:not(:disabled) {
  background: var(--ui-icbc-wash);
  color: var(--ui-icbc-ink);
}
.ui-icbc[data-variant="ghost"][aria-pressed="true"] {
  background: var(--ui-icbc-pressed);
  color: var(--ui-icbc-ink);
}

/* secondary: the white tool with the card's hairline shadow */
.ui-icbc[data-variant="secondary"] {
  background: var(--ui-icbc-surface);
  box-shadow: var(--ui-icbc-shadow);
}
.ui-icbc[data-variant="secondary"]:hover:not(:disabled) {
  box-shadow: var(--ui-icbc-shadow-hover);
  color: var(--ui-icbc-ink);
}
/* Pressed sinks into a gray fill with only the hairline left */
.ui-icbc[data-variant="secondary"][aria-pressed="true"] {
  background: var(--ui-icbc-pressed);
  box-shadow: inset 0 0 0 0.5px var(--ui-icbc-line);
  color: var(--ui-icbc-ink);
}

/* primary: a dark chip */
.ui-icbc[data-variant="primary"] {
  background: var(--ui-icbc-solid);
  color: var(--ui-icbc-on-solid);
}
.ui-icbc[data-variant="primary"]:hover:not(:disabled) {
  background: var(--ui-icbc-solid-hover);
}

.ui-icbc:active:not(:disabled) {
  transform: scale(0.94);
}
.ui-icbc:focus-visible {
  outline: 2px solid var(--ui-icbc-focus);
  outline-offset: 2px;
}
.ui-icbc:disabled {
  opacity: 0.4;
  cursor: default;
}

/* Touch screens: the look stays, an invisible ring around it takes the tap (36 \xD7 36 at least) */
@media (pointer: coarse) {
  .ui-icbc::after {
    content: "";
    position: absolute;
    inset: -4px;
  }
  .ui-icbc[data-size="sm"]::after {
    inset: -6px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .ui-icbc {
    transition-duration: 1ms;
  }
  .ui-icbc:active:not(:disabled) {
    transform: none;
  }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-icbc {
  --ui-icbc-icon: var(--aui-muted, rgba(255, 255, 255, 0.45));
  --ui-icbc-ink: var(--aui-ink, rgba(255, 255, 255, 0.9));
  --ui-icbc-wash: rgba(255, 255, 255, 0.06);
  --ui-icbc-pressed: var(--aui-subtle, rgba(255, 255, 255, 0.09));
  --ui-icbc-surface: var(--aui-surface, #1b1b1e);
  --ui-icbc-shadow: 0 0 0 0.5px var(--aui-border, rgba(255, 255, 255, 0.1)), 0 1px 2px rgba(0, 0, 0, 0.4);
  --ui-icbc-shadow-hover: 0 0 0 0.5px var(--aui-border-strong, rgba(255, 255, 255, 0.16)), 0 2px 6px rgba(0, 0, 0, 0.4);
  --ui-icbc-line: var(--aui-border, rgba(255, 255, 255, 0.08));
  --ui-icbc-solid: var(--aui-primary, rgba(255, 255, 255, 0.9));
  --ui-icbc-solid-hover: rgba(255, 255, 255, 0.82);
  --ui-icbc-on-solid: var(--aui-on-primary, #161618);
  --ui-icbc-focus: var(--aui-focus, rgba(77, 141, 255, 0.8));
}

/* Hover of the dark chip follows its fill \u2013 also a brand color from --aui-primary */
@supports (color: color-mix(in srgb, red 50%, transparent)) {
  .ui-icbc {
    --ui-icbc-solid-hover: color-mix(in srgb, var(--ui-icbc-solid) 91%, transparent);
  }
}
`;var gu=N(D(),1);function hu(){return(0,gu.jsx)(mm,{label:"Tambah",icon:(0,gu.jsx)("span",{"aria-hidden":"true",children:"\uFF0B"})})}var gm=N(de(),1),Ka=N(D(),1);function hm({keys:e,size:t="sm",platform:a,className:i,children:n,...r}){let o=zy(),c=a==="mac"||a==="other"?a:o,u=(e==null?[]:(typeof e=="string"?[e]:[...e]).filter(d=>typeof d=="string"&&d.trim()!=="")).map(d=>Sy(d,c));return!u.length&&(n==null||n===!1||n==="")?null:(0,Ka.jsxs)(Ka.Fragment,{children:[(0,Ka.jsx)("style",{href:"ui-kbd-clean",precedence:"default",children:My}),(0,Ka.jsx)("kbd",{className:["ui-kbdc",i].filter(Boolean).join(" "),"data-size":t==="md"?"md":"sm","data-os":c,...r,children:u.length?(0,Ka.jsxs)(Ka.Fragment,{children:[(0,Ka.jsx)("span",{className:"ui-kbdc__keys","aria-hidden":"true",children:u.map((d,g)=>(0,Ka.jsx)("span",{className:"ui-kbdc__key","data-glyph":d.glyph?"":void 0,children:d.label},g))}),(0,Ka.jsx)("span",{className:"ui-kbdc__sr",children:u.map(d=>d.spoken).join(" ")})]}):n})]})}var wy={mod:{mac:"\u2318",other:"Ctrl",spoken:["Command","Control"],glyph:!0},cmd:{mac:"\u2318",other:"\u2318",spoken:["Command","Command"],glyph:!0},ctrl:{mac:"\u2303",other:"Ctrl",spoken:["Control","Control"],glyph:!0},alt:{mac:"\u2325",other:"Alt",spoken:["Option","Alt"],glyph:!0},shift:{mac:"\u21E7",other:"Shift",spoken:["Shift","Shift"],glyph:!0},enter:{mac:"\u21B5",other:"Enter",spoken:["Return","Enter"],glyph:!0},esc:{mac:"Esc",other:"Esc",spoken:["Escape","Escape"]},tab:{mac:"Tab",other:"Tab",spoken:["Tab","Tab"]},space:{mac:"Space",other:"Space",spoken:["Space","Space"]},backspace:{mac:"\u232B",other:"Backspace",spoken:["Delete","Backspace"],glyph:!0},delete:{mac:"\u2326",other:"Del",spoken:["Forward delete","Delete"],glyph:!0},up:{mac:"\u2191",other:"\u2191",spoken:["Up arrow","Up arrow"],glyph:!0},down:{mac:"\u2193",other:"\u2193",spoken:["Down arrow","Down arrow"],glyph:!0},left:{mac:"\u2190",other:"\u2190",spoken:["Left arrow","Left arrow"],glyph:!0},right:{mac:"\u2192",other:"\u2192",spoken:["Right arrow","Right arrow"],glyph:!0},pageup:{mac:"PgUp",other:"PgUp",spoken:["Page up","Page up"]},pagedown:{mac:"PgDn",other:"PgDn",spoken:["Page down","Page down"]},home:{mac:"Home",other:"Home",spoken:["Home","Home"]},end:{mac:"End",other:"End",spoken:["End","End"]}},ky={command:"cmd",meta:"cmd","\u2318":"cmd",control:"ctrl",option:"alt",opt:"alt",return:"enter",escape:"esc",del:"delete",arrowup:"up",arrowdown:"down",arrowleft:"left",arrowright:"right",pgup:"pageup",pgdn:"pagedown"},Ey={".":"Period",",":"Comma","/":"Slash","\\":"Backslash","?":"Question mark","[":"Left bracket","]":"Right bracket","-":"Minus","+":"Plus","=":"Equals",";":"Semicolon","'":"Quote","`":"Backtick"},Sy=(e,t)=>{let a=e.trim(),i=ky[a.toLowerCase()]??a.toLowerCase(),n=wy[i];if(n){let o=t==="mac",c=o?n.mac:n.other;return{label:c,spoken:n.spoken[o?0:1],glyph:!!n.glyph&&c.length===1}}let r=a.length===1?a.toUpperCase():a;return{label:r,spoken:Ey[a]??r,glyph:!1}},Ty=()=>()=>{},Ny=()=>{if(typeof navigator>"u")return!1;let e=navigator;return/mac|iphone|ipad|ipod/i.test(e.userAgentData?.platform||e.platform||e.userAgent||"")},zy=()=>(0,gm.useSyncExternalStore)(Ty,Ny,()=>!1)?"mac":"other",My=`
/* Colors as variables \u2013 override them on .ui-kbdc (see Theming in the docs). The chip takes its tint from the text
   around it, so it reads on white, in dark mode and on a dark button alike */
.ui-kbdc {
  --ui-kbdc-bg: color-mix(in srgb, currentColor 7%, transparent);
  --ui-kbdc-edge: color-mix(in srgb, currentColor 6%, transparent);
  --h: 16px;
  --pad: 4px;

  display: inline-flex;
  flex: none;
  align-items: center;
  justify-content: center;
  box-sizing: border-box;
  min-width: var(--h);
  height: var(--h);
  margin: 0;
  padding: 0 var(--pad);
  border-radius: calc(var(--aui-radius-sm, 5px) - 1px);
  background: var(--ui-kbdc-bg);
  box-shadow: inset 0 0 0 0.5px var(--ui-kbdc-edge);
  font-family: var(--aui-font, "Inter", "InterVariable", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif);
  font-size: 10.5px;
  font-weight: 500;
  font-style: normal;
  line-height: 1;
  letter-spacing: 0.02em;
  white-space: nowrap;
  vertical-align: middle;
  font-variant-numeric: tabular-nums;
  -webkit-font-smoothing: antialiased;
  user-select: none;
}
.ui-kbdc[data-size="md"] {
  --h: 20px;
  --pad: 5px;
  border-radius: var(--aui-radius-sm, 5px);
  font-size: 12px;
}

/* A combo sits in one chip: \u2318K close together, "Ctrl K" with a small space \u2013 left to right even in RTL text, like
   the keys are pressed */
.ui-kbdc__keys {
  display: inline-flex;
  align-items: center;
  gap: 1px;
  direction: ltr;
  unicode-bidi: isolate;
}
.ui-kbdc[data-os="other"] .ui-kbdc__keys { gap: 3px; }
/* \u2318 \u21E7 \u2325 and arrows look small next to letters in most fonts \u2013 a touch larger */
.ui-kbdc__key[data-glyph] { font-size: 1.1em; }

/* Read by screen readers, not drawn */
.ui-kbdc__sr {
  position: absolute;
  width: 1px;
  height: 1px;
  margin: -1px;
  padding: 0;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
  border: 0;
}
.ui-kbdc:has(.ui-kbdc__sr) { position: relative; }

/* Windows high contrast: the tint is dropped, an edge keeps the chip visible */
@media (forced-colors: active) {
  .ui-kbdc { border: 1px solid CanvasText; }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> \u2013 the tint follows the light text */
:where(.dark, [data-theme="dark"]) .ui-kbdc {
  --ui-kbdc-bg: color-mix(in srgb, currentColor 10%, transparent);
  --ui-kbdc-edge: color-mix(in srgb, currentColor 8%, transparent);
}
`;var bm=N(D(),1);function bu(){return(0,bm.jsx)(hm,{keys:["Ctrl","K"]})}var et=N(de(),1),re=N(D(),1),Cy=()=>typeof window<"u"&&window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;function qc({id:e,children:t,className:a}){let i=(0,et.useRef)({id:e,node:t}),[n,r]=(0,et.useState)(e),[o,c]=(0,et.useState)(null);return n!==e&&(r(e),c(i.current)),i.current={id:e,node:t},(0,et.useEffect)(()=>{if(!o)return;let l=window.setTimeout(()=>c(null),300);return()=>window.clearTimeout(l)},[o]),(0,re.jsxs)("span",{className:["ui-mac__swap",a].filter(Boolean).join(" "),children:[o&&(0,re.jsx)("span",{className:"ui-mac__swap-item","data-out":"","aria-hidden":"true",children:o.node},`out-${o.id}`),(0,re.jsx)("span",{className:"ui-mac__swap-item",children:t},e)]})}var Ei=({d:e,solid:t})=>(0,re.jsx)("svg",{viewBox:"0 0 16 16",className:"ui-mac__glyph","data-solid":t||void 0,"aria-hidden":"true",children:(0,re.jsx)("path",{d:e})}),Ry=()=>(0,re.jsxs)("svg",{viewBox:"0 0 16 16",className:"ui-mac__glyph","aria-hidden":"true",children:[(0,re.jsx)("path",{className:"ui-mac__fill",d:"M7.4 3.2a.6.6 0 0 1 1 .46v8.68a.6.6 0 0 1-1 .46L4.6 10.5H3A1.5 1.5 0 0 1 1.5 9V7A1.5 1.5 0 0 1 3 5.5h1.6l2.8-2.3Z"}),(0,re.jsx)("path",{d:"M10.6 6.2a2.6 2.6 0 0 1 0 3.6M12.4 4.4a5.2 5.2 0 0 1 0 7.2"})]}),Si={copy:"M5.5 2A1.5 1.5 0 0 0 4 3.5V4h5A3 3 0 0 1 12 7v5h.5a1.5 1.5 0 0 0 1.5-1.5v-7A1.5 1.5 0 0 0 12.5 2h-7ZM3.5 5A1.5 1.5 0 0 0 2 6.5v6A1.5 1.5 0 0 0 3.5 14H9a1.5 1.5 0 0 0 1.5-1.5v-6A1.5 1.5 0 0 0 9 5H3.5Z",check:"M1.5 8a6.5 6.5 0 1 1 13 0 6.5 6.5 0 0 1-13 0Zm8.9-1.2a.5.5 0 0 0-.8-.6L7.44 9.23 6.35 8.15a.5.5 0 1 0-.7.7l1.5 1.5a.5.5 0 0 0 .76-.06l2.5-3.5Z",tick:"M3.5 8.5 6.5 11.5 12.5 4.5",redo:"M13 8a5 5 0 1 1-1.46-3.54M13 2.5v2.5h-2.5",thumb:"M4.5 7v6.5H3a1 1 0 0 1-1-1V8a1 1 0 0 1 1-1h1.5Zm1 6.5h5.95a1.5 1.5 0 0 0 1.47-1.2l.86-4.3A1.5 1.5 0 0 0 12.31 6.2H9.5l.42-2.08A1.4 1.4 0 0 0 7.3 3.1L5.5 6.8v6.7Z",next:"M10.85 7.65a.5.5 0 0 1 0 .7L7.2 12a.5.5 0 0 1-.7-.7L9.79 8 6.5 4.7a.5.5 0 1 1 .7-.7l3.65 3.65Z",close:"m4.5 4.5 7 7m0-7-7 7"},xu=["copy","regenerate","feedback","speak"],Ay=e=>Array.isArray(e)?[...new Set(e)].filter(t=>xu.includes(t)):xu,vu=(e,t)=>typeof e=="number"&&Number.isFinite(e)?Math.floor(e):t,_r=e=>e.toLocaleString("en-US"),Dy=["Not accurate","Too long","Didn't follow instructions","Other"];function vm({text:e,actions:t=xu,versions:a,version:i,defaultVersion:n,onVersionChange:r,onCopy:o,onRegenerate:c,regenerating:l=!1,onFeedback:u,reasons:d=Dy,onSpeak:g,speaking:s,speakDuration:p,quiet:_=!0,label:x="Message actions",className:E}){let f=(0,et.useId)(),m=Ay(t),h=Math.max(1,vu(typeof a=="number"?a:Array.isArray(a)?a.length:1,1)),[v,S]=(0,et.useState)(()=>Math.min(h-1,Math.max(0,vu(n,h-1)))),[R,b]=(0,et.useState)(h),[M,w]=(0,et.useState)(null),[k,z]=(0,et.useState)(!1),[y,T]=(0,et.useState)(null),[K,G]=(0,et.useState)(""),[C,A]=(0,et.useState)(!1);R!==h&&(h>R&&(S(h-1),w(null),z(!1)),b(h));let H=Math.min(h-1,Math.max(0,vu(i,v))),L=ce=>{let it=Math.min(h-1,Math.max(0,ce));it!==H&&(i===void 0&&S(it),r?.(it),q(`Version ${_r(it+1)} of ${_r(h)}`))},[I,O]=(0,et.useState)(""),q=ce=>O(it=>it===ce?`${ce}\xA0`:ce),[Y,Z]=(0,et.useState)(0);(0,et.useEffect)(()=>{if(!Y)return;let ce=window.setTimeout(()=>Z(0),1600);return()=>window.clearTimeout(ce)},[Y]);let X=()=>{try{e!==void 0&&navigator.clipboard?.writeText(e).catch(()=>{})}catch{}o?.(e),Z(Date.now()),q("Copied")},[j,B]=(0,et.useState)(0),P=()=>{B(ce=>ce+1),c?.(),q("Regenerating")},$=()=>{if(M==="up"){w(null),u?.(null);return}w("up"),z(!1),u?.("up"),q("Marked as good response")},J=()=>{if(M==="down"){w(null),z(!1),u?.(null);return}w("down"),z(!0),A(!1),T(null),G(""),u?.("down"),q("Marked as bad response. Tell us what went wrong below")},ee=()=>{!y||C||(u?.("down",y==="Other"?K.trim()||"Other":y),A(!0),q("Thanks for the feedback"))};(0,et.useEffect)(()=>{if(!C)return;let ce=window.setTimeout(()=>z(!1),Cy()?1200:1500);return()=>window.clearTimeout(ce)},[C]);let ge=(0,et.useRef)(null),$e=()=>{z(!1),ge.current?.focus()},[ye,U]=(0,et.useState)(!1),te=s??ye,oe=e?e.trim().split(/\s+/).length:0,Ne=typeof p=="number"&&p>0?p:Math.max(2600,oe*380);(0,et.useEffect)(()=>{if(s!==void 0||!ye)return;let ce=window.setTimeout(()=>{U(!1),g?.(!1),q("Finished reading")},Ne);return()=>window.clearTimeout(ce)},[ye,s,Ne]);let Et=()=>{let ce=!te;s===void 0&&U(ce),g?.(ce),q(ce?"Reading aloud":"Stopped reading")},De=!!Y||k||te||l,Le=ce=>(0,re.jsxs)("span",{className:"ui-mac__item","data-flash":ce.flash?"":void 0,children:[(0,re.jsx)("button",{ref:ce.refEl,type:"button",className:`ui-mac__btn ui-mac__btn--${ce.key}`,"aria-label":ce.labelText,"aria-pressed":ce.pressed,"aria-expanded":ce.expanded,"aria-controls":ce.controls,onClick:ce.onClick,...ce.extra,children:ce.children}),(0,re.jsx)("span",{className:"ui-mac__tip","aria-hidden":"true",children:(0,re.jsx)(qc,{id:ce.tip,children:ce.tip})})]},ce.key),qt=m.map(ce=>ce==="copy"?Le({key:"copy",tip:Y?"Copied":"Copy",labelText:Y?"Copied":"Copy message",onClick:X,flash:!!Y,extra:{"data-done":Y?"":void 0},children:(0,re.jsxs)("span",{className:"ui-mac__icon ui-mac__morph",children:[(0,re.jsx)("span",{className:"ui-mac__layer","data-on":Y?void 0:"",children:(0,re.jsx)(Ei,{d:Si.copy,solid:!0})}),(0,re.jsx)("span",{className:"ui-mac__layer ui-mac__layer--check","data-on":Y?"":void 0,children:(0,re.jsx)(Ei,{d:Si.check,solid:!0})})]})}):ce==="regenerate"?(0,re.jsxs)("span",{className:"ui-mac__regen",children:[Le({key:"regenerate",tip:l?"Writing\u2026":"Regenerate",labelText:"Regenerate response",onClick:P,extra:{"data-busy":l?"":void 0},children:(0,re.jsx)("span",{className:"ui-mac__icon",children:(0,re.jsx)("span",{className:"ui-mac__spin","data-spin":j?"":void 0,children:(0,re.jsx)(Ei,{d:Si.redo})},j)})}),(0,re.jsx)("span",{className:"ui-mac__versions","data-open":h>1?"":void 0,inert:h<2,children:(0,re.jsxs)("span",{className:"ui-mac__versions-clip",role:"group","aria-label":"Versions",children:[(0,re.jsx)("button",{type:"button",className:"ui-mac__step","data-dir":"prev","aria-label":"Previous version",disabled:H===0,onClick:()=>L(H-1),children:(0,re.jsx)(Ei,{d:Si.next,solid:!0})}),(0,re.jsxs)("span",{className:"ui-mac__count","aria-label":`Version ${_r(H+1)} of ${_r(h)}`,children:[(0,re.jsx)(qc,{id:String(H),className:"ui-mac__count-now",children:_r(H+1)}),(0,re.jsx)("span",{"aria-hidden":"true",children:"/"}),(0,re.jsx)(qc,{id:String(h),children:_r(h)})]}),(0,re.jsx)("button",{type:"button",className:"ui-mac__step","data-dir":"next","aria-label":"Next version",disabled:H>=h-1,onClick:()=>L(H+1),children:(0,re.jsx)(Ei,{d:Si.next,solid:!0})})]})})]},"regenerate"):ce==="feedback"?(0,re.jsxs)(et.Fragment,{children:[Le({key:"up",tip:M==="up"?"Thanks!":"Good response",labelText:"Good response",pressed:M==="up",onClick:$,children:(0,re.jsx)("span",{className:"ui-mac__icon ui-mac__thumb",children:(0,re.jsx)(Ei,{d:Si.thumb,solid:!0})})}),Le({key:"down",tip:"Bad response",labelText:"Bad response",pressed:M==="down",expanded:k,controls:`${f}-feedback`,onClick:J,refEl:ge,children:(0,re.jsx)("span",{className:"ui-mac__icon ui-mac__thumb",children:(0,re.jsx)(Ei,{d:Si.thumb,solid:!0})})})]},"feedback"):Le({key:"speak",tip:te?"Stop":"Read aloud",labelText:te?"Stop reading":"Read aloud",pressed:te,onClick:Et,children:(0,re.jsxs)("span",{className:"ui-mac__icon ui-mac__morph",children:[(0,re.jsx)("span",{className:"ui-mac__layer","data-on":te?void 0:"",children:(0,re.jsx)(Ry,{})}),(0,re.jsxs)("span",{className:"ui-mac__layer ui-mac__eq","data-on":te?"":void 0,children:[(0,re.jsx)("i",{}),(0,re.jsx)("i",{}),(0,re.jsx)("i",{}),(0,re.jsx)("i",{})]})]})})),St=ce=>{ce.key==="Escape"&&(ce.stopPropagation(),$e())};return(0,re.jsxs)("div",{className:["ui-mac",E].filter(Boolean).join(" "),"data-quiet":_?"":void 0,"data-active":De?"":void 0,children:[(0,re.jsx)("style",{href:"ui-message-actions-clean",precedence:"default",children:Ly}),(0,re.jsx)("div",{className:"ui-mac__bar",role:"group","aria-label":x,children:qt}),m.includes("feedback")&&(0,re.jsx)("div",{id:`${f}-feedback`,className:"ui-mac__fold","data-open":k?"":void 0,inert:!k,children:(0,re.jsx)("div",{className:"ui-mac__clip",children:(0,re.jsxs)("div",{className:"ui-mac__panel",role:"group","aria-labelledby":`${f}-ask`,onKeyDown:St,children:[(0,re.jsxs)("div",{className:"ui-mac__panel-head",children:[(0,re.jsx)("span",{id:`${f}-ask`,className:"ui-mac__ask",children:"What went wrong?"}),(0,re.jsx)("button",{type:"button",className:"ui-mac__close","aria-label":"Close feedback",onClick:$e,children:(0,re.jsx)(Ei,{d:Si.close})})]}),(0,re.jsxs)("div",{className:"ui-mac__chips",children:[(Array.isArray(d)?d:[]).map((ce,it)=>(0,re.jsx)("button",{type:"button",className:"ui-mac__chip","aria-pressed":y===ce,disabled:C,onClick:()=>T(y===ce?null:ce),title:ce,dir:"auto",children:ce},`${ce}-${it}`)),(0,re.jsx)("button",{type:"button",className:"ui-mac__send","data-sent":C?"":void 0,disabled:!y,"aria-disabled":C||void 0,onClick:ee,children:(0,re.jsx)(qc,{id:C?"sent":"send",children:C?(0,re.jsxs)(re.Fragment,{children:[(0,re.jsx)(Ei,{d:Si.tick}),"Thanks!"]}):"Send"})})]}),Array.isArray(d)&&d.includes("Other")&&(0,re.jsx)("div",{className:"ui-mac__fold","data-open":y==="Other"&&!C?"":void 0,inert:y!=="Other"||C,children:(0,re.jsx)("div",{className:"ui-mac__clip",children:(0,re.jsx)("input",{className:"ui-mac__input",value:K,placeholder:"Tell us more (optional)",dir:"auto","aria-label":"What went wrong, in your words",onChange:ce=>G(ce.target.value),onKeyDown:ce=>{ce.key==="Enter"&&ee()}})})})]})})}),(0,re.jsx)("span",{className:"ui-mac__sr","aria-live":"polite",children:I})]})}var Ly=`
/* Colors and motion as variables \u2013 override them on .ui-mac */
.ui-mac {
  --ui-mac-card: var(--aui-surface, #ffffff);
  --ui-mac-strong: var(--aui-ink, #000000);
  --ui-mac-ink: var(--aui-ink, rgba(0, 0, 0, 0.88));
  --ui-mac-text: var(--aui-muted, rgba(0, 0, 0, 0.61));
  --ui-mac-muted: var(--aui-muted, rgba(0, 0, 0, 0.45));
  --ui-mac-faint: rgba(0, 0, 0, 0.27);
  --ui-mac-icon: var(--aui-muted, rgba(0, 0, 0, 0.447));
  --ui-mac-line: var(--aui-border, rgba(0, 0, 0, 0.06));
  --ui-mac-fill: rgba(0, 0, 0, 0.06);
  --ui-mac-wash: var(--aui-subtle, rgba(0, 0, 0, 0.03));
  --ui-mac-solid: var(--aui-primary, rgba(0, 0, 0, 0.88));
  --ui-mac-solid-hover: rgba(0, 0, 0, 0.8);
  --ui-mac-on-solid: var(--aui-on-primary, #fcfcfc);
  --ui-mac-accent: rgba(0, 96, 226, 0.765);
  --ui-mac-ok: var(--aui-success, #1e8a4f);
  --ui-mac-ok-bg: color-mix(in srgb, var(--aui-green, #5fc88a) 8%, transparent);
  /* Strokes are shadows: a 0.5px hairline plus a soft lift */
  --ui-mac-shadow: var(--aui-shadow-card, 0 0 0 0.5px rgba(0, 0, 0, 0.06), 0 1px 1px -1px rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.05));
  --ui-mac-shadow-pop: var(--aui-shadow-popover, 0 0 0 0.5px rgba(0, 0, 0, 0.08), 0 12px 28px -10px rgba(0, 0, 0, 0.16), 0 1px 2px 0 rgba(0, 0, 0, 0.05));
  --ui-mac-focus: var(--aui-focus, rgba(0, 96, 226, 0.7));
  --ui-mac-ease: var(--aui-ease, cubic-bezier(0.22, 1, 0.36, 1));
  box-sizing: border-box;
  display: block;
  width: 100%;
  min-width: 0;
  container-type: inline-size;
  font-family: var(--aui-font, "Inter", "InterVariable", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif);
  font-size: 13px;
  font-weight: 400;
  line-height: 20px;
  color: var(--ui-mac-ink);
  text-align: left;
  -webkit-font-smoothing: antialiased;
}
.ui-mac *, .ui-mac *::before, .ui-mac *::after { box-sizing: border-box; }
:where(.ui-mac) button { margin: 0; padding: 0; border: 0; background: none; font: inherit; color: inherit; text-align: inherit; cursor: pointer; -webkit-tap-highlight-color: transparent; }
.ui-mac button:focus-visible { outline: 2px solid var(--ui-mac-focus); outline-offset: 2px; }
/* Typing in a field: no ring \u2013 the caret shows where you are, the edge only firms up a little */
.ui-mac .ui-mac__input:is(:focus, :focus-visible) { outline: none; box-shadow: var(--ui-mac-shadow), inset 0 0 0 0.5px var(--aui-border-strong, var(--ui-mac-faint)); }
.ui-mac svg { display: block; flex: none; }
.ui-mac__sr { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }

/* ----- The bar: quiet until the message is hovered, something inside is focused or busy ----- */
/* Wraps to a second row in a very narrow message instead of running out of it */
.ui-mac__bar { display: flex; flex-wrap: wrap; align-items: center; gap: 2px; min-height: 28px; transition: opacity 240ms ease; }
.ui-mac[data-quiet] .ui-mac__bar { opacity: 0.6; }
.ui-mac[data-quiet]:hover .ui-mac__bar,
.ui-mac[data-quiet]:focus-within .ui-mac__bar,
.ui-mac[data-quiet][data-active] .ui-mac__bar,
:where([data-ui-message]:hover, [data-ui-message]:focus-within) .ui-mac[data-quiet] .ui-mac__bar { opacity: 1; }

/* Ghost icon buttons; pressed takes the selected-tab look */
.ui-mac__item { position: relative; display: inline-flex; flex: none; }
.ui-mac__btn { display: grid; place-items: center; width: 28px; height: 28px; border-radius: calc(var(--aui-radius-sm, 5px) + 1px); color: var(--ui-mac-icon); transition: background-color 160ms ease, color 160ms ease, box-shadow 160ms ease; }
.ui-mac__btn:hover { background: var(--ui-mac-wash); color: var(--ui-mac-ink); }
.ui-mac__btn:active .ui-mac__icon { transform: scale(0.9); }
.ui-mac__btn[aria-pressed="true"],
.ui-mac__btn[aria-pressed="true"]:hover { background: var(--ui-mac-fill); box-shadow: inset 0 0 0 0.5px var(--ui-mac-line); color: var(--ui-mac-ink); }
.ui-mac__btn--copy[data-done] { color: var(--ui-mac-ok); }

.ui-mac__icon { position: relative; display: grid; place-items: center; width: 16px; height: 16px; transition: transform 160ms var(--ui-mac-ease); }
.ui-mac__glyph { width: 16px; height: 16px; fill: none; stroke: currentColor; stroke-width: 1.1; stroke-linecap: round; stroke-linejoin: round; }
.ui-mac__glyph[data-solid] { fill: currentColor; stroke: none; }
.ui-mac__fill { fill: currentColor; stroke: none; }

/* Two icons on top of each other \u2013 one blurs away while the other comes in */
.ui-mac__morph { display: grid; }
.ui-mac__layer { grid-area: 1 / 1; display: grid; place-items: center; opacity: 0; transform: scale(0.6); filter: blur(2px); transition: opacity 200ms ease, transform 300ms var(--ui-mac-ease), filter 200ms ease; }
.ui-mac__layer[data-on] { opacity: 1; transform: none; filter: none; }

/* Regenerate spins once per press, and keeps going while busy */
.ui-mac__spin { display: grid; place-items: center; }
.ui-mac__spin[data-spin] { animation: ui-mac-spin 640ms var(--ui-mac-ease); }
.ui-mac__btn[data-busy] { color: var(--ui-mac-ink); }
.ui-mac__btn[data-busy] .ui-mac__spin { animation: ui-mac-spin 900ms linear infinite; }

/* Thumbs: down is the same glyph turned upside down; a vote gives it a little pop */
.ui-mac__btn--down .ui-mac__glyph { transform: scaleY(-1); }
.ui-mac__btn[aria-pressed="true"] .ui-mac__thumb { animation: ui-mac-pop 420ms var(--ui-mac-ease); }

/* Read aloud: four bars in the accent blue that bounce while it plays */
.ui-mac__eq { display: flex; align-items: center; justify-content: center; gap: 2px; width: 16px; height: 16px; color: var(--ui-mac-accent); }
.ui-mac__eq i { display: block; width: 2px; height: 11px; border-radius: 1px; background: currentColor; transform: scaleY(0.3); }
.ui-mac__eq[data-on] i { animation: ui-mac-eq 900ms ease-in-out infinite; }
.ui-mac__eq[data-on] i:nth-child(2) { animation-delay: -300ms; animation-duration: 760ms; }
.ui-mac__eq[data-on] i:nth-child(3) { animation-delay: -520ms; animation-duration: 1000ms; }
.ui-mac__eq[data-on] i:nth-child(4) { animation-delay: -140ms; animation-duration: 820ms; }

/* ----- Tooltips: a small white popover above the button \u2013 on hover after a beat, on keyboard focus, and briefly after Copy ----- */
.ui-mac__tip { position: absolute; bottom: calc(100% + 6px); left: 50%; z-index: 3; display: block; width: max-content; padding: 2px 8px; border-radius: 6px; background: var(--aui-overlay, var(--ui-mac-card)); box-shadow: var(--ui-mac-shadow-pop); font-size: 12px; font-weight: 500; line-height: 20px; color: var(--ui-mac-ink); white-space: nowrap; pointer-events: none; opacity: 0; transform: translate(-50%, 3px); transition: opacity 140ms ease, transform 200ms var(--ui-mac-ease); }
.ui-mac__btn:focus-visible + .ui-mac__tip,
.ui-mac__item[data-flash] .ui-mac__tip { opacity: 1; transform: translate(-50%, 0); transition-delay: 0ms; }
@media (hover: hover) {
  .ui-mac__item:hover .ui-mac__tip { opacity: 1; transform: translate(-50%, 0); transition-delay: 380ms; }
}

/* ----- Version switcher: unfolds next to Regenerate once there are two versions ----- */
.ui-mac__regen { display: inline-flex; align-items: center; flex: none; }
.ui-mac__versions { display: grid; grid-template-columns: 0fr; opacity: 0; transition: grid-template-columns 420ms var(--ui-mac-ease), opacity 220ms ease; }
.ui-mac__versions[data-open] { grid-template-columns: 1fr; opacity: 1; transition: grid-template-columns 420ms var(--ui-mac-ease), opacity 320ms ease 100ms; }
.ui-mac__versions-clip { display: flex; align-items: center; min-width: 0; overflow: hidden; padding-right: 2px; }
.ui-mac__step { display: grid; flex: none; place-items: center; width: 20px; height: 28px; border-radius: calc(var(--aui-radius-sm, 5px) + 1px); color: var(--ui-mac-icon); transition: background-color 160ms ease, color 160ms ease, opacity 160ms ease; }
.ui-mac__step[data-dir="prev"] .ui-mac__glyph { transform: scaleX(-1); }
.ui-mac__step:hover:not(:disabled) { background: var(--ui-mac-wash); color: var(--ui-mac-ink); }
.ui-mac__step:disabled { cursor: default; opacity: 0.45; }
.ui-mac__count { display: inline-flex; align-items: center; gap: 2px; padding: 0 2px; font-size: 12px; line-height: 16px; color: var(--aui-placeholder, var(--ui-mac-faint)); white-space: nowrap; font-variant-numeric: tabular-nums; }
.ui-mac__count-now { color: var(--ui-mac-ink); font-weight: 500; }
.ui-mac__count > .ui-mac__swap:last-child { color: var(--ui-mac-muted); }

/* ----- Swapping text ----- */
.ui-mac__swap { display: inline-grid; min-width: 0; }
.ui-mac__swap-item { grid-area: 1 / 1; display: inline-flex; align-items: center; justify-content: center; gap: 4px; min-width: 0; animation: ui-mac-in 300ms ease both; }
.ui-mac__swap-item[data-out] { animation: ui-mac-out 220ms ease both; }

/* ----- Feedback row: unfolds below the bar, no card of its own \u2013 it sits in the card the bar sits in ----- */
.ui-mac__fold { display: grid; grid-template-rows: 0fr; opacity: 0; transition: grid-template-rows 420ms var(--ui-mac-ease), opacity 220ms ease; }
.ui-mac__fold[data-open] { grid-template-rows: 1fr; opacity: 1; transition: grid-template-rows 420ms var(--ui-mac-ease), opacity 320ms ease 80ms; }
.ui-mac__clip { min-height: 0; overflow: hidden; margin: -3px; padding: 3px; }  /* the 3px keep hairlines and focus rings from being clipped */
.ui-mac__panel { padding: 10px 8px 8px; }
.ui-mac__panel-head { display: flex; align-items: center; justify-content: space-between; gap: 8px; min-height: 24px; }
.ui-mac__ask { font-size: 13px; font-weight: 500; line-height: 20px; color: var(--ui-mac-strong); }
.ui-mac__close { display: grid; flex: none; place-items: center; width: 24px; height: 24px; margin-right: -4px; border-radius: calc(var(--aui-radius-sm, 5px) + 1px); color: var(--ui-mac-icon); transition: background-color 160ms ease, color 160ms ease; }
.ui-mac__close:hover { background: var(--ui-mac-wash); color: var(--ui-mac-ink); }
.ui-mac__chips { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; margin-top: 8px; }
/* Reasons: the tab-button look \u2013 a hairline, gray text; the picked one gets the gray fill */
.ui-mac__chip { max-width: 100%; overflow: hidden; text-overflow: ellipsis; height: 28px; padding: 4px 10px; border-radius: calc(var(--aui-radius-sm, 5px) + 1px); box-shadow: inset 0 0 0 0.5px var(--ui-mac-line); font-size: 13px; font-weight: 500; line-height: 20px; color: var(--ui-mac-text); white-space: nowrap; transition: background-color 140ms ease, color 140ms ease, opacity 200ms ease; }
.ui-mac__chip:hover:not(:disabled) { background: var(--ui-mac-wash); color: var(--ui-mac-ink); }
.ui-mac__chip[aria-pressed="true"], .ui-mac__chip[aria-pressed="true"]:hover:not(:disabled) { background: var(--ui-mac-fill); color: var(--ui-mac-ink); }
.ui-mac__chip:disabled { cursor: default; }
.ui-mac__chip:disabled:not([aria-pressed="true"]) { opacity: 0.45; }
/* Send: the dark chip; once sent a soft green fill */
.ui-mac__send { display: inline-flex; align-items: center; justify-content: center; min-width: 60px; height: 28px; margin-left: auto; padding: 0 10px; border-radius: calc(var(--aui-radius-sm, 5px) + 1px); background: var(--ui-mac-solid); font-size: 13px; font-weight: 500; line-height: 20px; color: var(--ui-mac-on-solid); white-space: nowrap; transition: background-color 220ms ease, color 220ms ease, opacity 200ms ease; }
.ui-mac__send:hover:not(:disabled):not([data-sent]) { background: var(--ui-mac-solid-hover); }
.ui-mac__send:disabled { cursor: default; opacity: 0.3; }
.ui-mac__send[data-sent] { cursor: default; background: var(--ui-mac-ok-bg); color: var(--ui-mac-ok); }
.ui-mac__send .ui-mac__glyph { width: 14px; height: 14px; stroke-width: 1.5; }
.ui-mac__input { display: block; width: 100%; height: 32px; margin-top: 8px; padding: 0 10px; border: 0; border-radius: calc(var(--aui-radius, 7px) - 1px); background: var(--ui-mac-card); box-shadow: var(--ui-mac-shadow); font: inherit; font-size: 13px; line-height: 20px; color: var(--ui-mac-ink); outline: none; }
.ui-mac__input::placeholder { color: var(--aui-placeholder, var(--ui-mac-faint)); }

/* ----- Message text that crossfades between versions (MessageText) ----- */
.ui-mac-text { overflow: hidden; transition: height 360ms var(--ui-mac-ease, var(--aui-ease, cubic-bezier(0.22, 1, 0.36, 1))); }
.ui-mac-text__swap { display: grid; }
.ui-mac-text__inner { min-width: 0; overflow-wrap: anywhere; }
.ui-mac-text__swap > .ui-mac__swap-item { display: block; animation: ui-mac-text-in 420ms ease both; }
.ui-mac-text__swap > .ui-mac__swap-item[data-out] { animation: ui-mac-out 260ms ease both; }

@keyframes ui-mac-in { from { opacity: 0; filter: blur(2px); } }
@keyframes ui-mac-text-in { from { opacity: 0; filter: blur(3px); } }
@keyframes ui-mac-out { from { opacity: 1; } to { opacity: 0; filter: blur(2px); } }
@keyframes ui-mac-spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
@keyframes ui-mac-pop { 0% { transform: scale(1); } 40% { transform: scale(1.22) rotate(-8deg); } 100% { transform: scale(1); } }
@keyframes ui-mac-eq { 0%, 100% { transform: scaleY(0.3); } 50% { transform: scaleY(1); } }

/* Narrow: the feedback row stacks its send button under the reasons */
@container (max-width: 320px) {
  .ui-mac__send { flex-basis: 100%; }
}

@media (pointer: coarse) {
  .ui-mac[data-quiet] .ui-mac__bar { opacity: 1; }
  .ui-mac__btn { width: 36px; height: 36px; }
  .ui-mac__step { width: 28px; height: 36px; }
  .ui-mac__chip, .ui-mac__send { height: 34px; padding-top: 7px; padding-bottom: 7px; }
  .ui-mac__close { width: 32px; height: 32px; }
  .ui-mac__input { height: 38px; }
}

@media (prefers-reduced-motion: reduce) {
  .ui-mac *, .ui-mac *::before, .ui-mac *::after, .ui-mac-text, .ui-mac-text * { animation: none !important; transition: none !important; }
  .ui-mac__eq[data-on] i:nth-child(odd) { transform: scaleY(0.8); }
  .ui-mac__eq[data-on] i:nth-child(even) { transform: scaleY(0.5); }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-mac {
  --ui-mac-card: var(--aui-surface, #1c1c1e);
  --ui-mac-strong: var(--aui-ink, #ffffff);
  --ui-mac-ink: var(--aui-ink, rgba(255, 255, 255, 0.9));
  --ui-mac-text: var(--aui-muted, rgba(255, 255, 255, 0.62));
  --ui-mac-muted: var(--aui-muted, rgba(255, 255, 255, 0.46));
  --ui-mac-faint: rgba(255, 255, 255, 0.3);
  --ui-mac-icon: var(--aui-muted, rgba(255, 255, 255, 0.5));
  --ui-mac-line: var(--aui-border, rgba(255, 255, 255, 0.08));
  --ui-mac-fill: rgba(255, 255, 255, 0.08);
  --ui-mac-wash: var(--aui-subtle, rgba(255, 255, 255, 0.04));
  --ui-mac-solid: var(--aui-primary, rgba(255, 255, 255, 0.9));
  --ui-mac-solid-hover: rgba(255, 255, 255, 0.8);
  --ui-mac-on-solid: var(--aui-on-primary, #1c1c1e);
  --ui-mac-accent: var(--aui-blue, #4fb0fe);
  --ui-mac-ok: var(--aui-green, #5fc88a);
  --ui-mac-ok-bg: color-mix(in srgb, var(--aui-green, #7dcf9f) 14%, transparent);
  --ui-mac-shadow: var(--aui-shadow-card, 0 0 0 0.5px rgba(255, 255, 255, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.4));
  --ui-mac-shadow-pop: var(--aui-shadow-popover, 0 0 0 0.5px rgba(255, 255, 255, 0.12), 0 12px 28px -10px rgba(0, 0, 0, 0.6));
  --ui-mac-focus: var(--aui-focus, rgba(77, 141, 255, 0.8));
}
`;var xm=N(D(),1);function _u(){return(0,xm.jsx)(vm,{text:"Ringkasan harian sudah tersedia.",versions:2})}var fi=N(de(),1),_e=N(D(),1),_m=12;function ym({notices:e,onDismiss:t,className:a}){let[i,n]=(0,fi.useState)(e),[r,o]=(0,fi.useState)(new Set),c=(0,fi.useRef)(new Set),[l,u]=(0,fi.useState)(e);e!==l&&(u(e),n(e.filter(f=>!c.current.has(f.id))));let[d,g]=(0,fi.useState)({}),s=(0,fi.useRef)(new Map),p=i.filter(f=>!r.has(f.id)),_=Math.min(p.length-1,2);(0,fi.useLayoutEffect)(()=>{let f=()=>{let h={};s.current.forEach((v,S)=>h[S]=v.scrollHeight+v.offsetHeight-v.clientHeight),g(h)};f();let m=new ResizeObserver(f);return s.current.forEach(h=>m.observe(h)),()=>m.disconnect()},[i]);let x=f=>{o(m=>new Set(m).add(f.id)),t?.(f),window.setTimeout(()=>{c.current.add(f.id),n(m=>m.filter(h=>h.id!==f.id)),o(m=>{let h=new Set(m);return h.delete(f.id),h})},320)},E=p[0]?d[p[0].id]??0:0;return(0,_e.jsxs)(_e.Fragment,{children:[(0,_e.jsx)("style",{href:"ui-notification-stack-clean",precedence:"default",children:Uy}),(0,_e.jsx)("section",{className:["ui-nsc",a].filter(Boolean).join(" "),"aria-label":"Notifications",style:{height:p.length?E+_*_m:0},children:i.map(f=>{let m=p.findIndex(M=>M.id===f.id),h=m===-1,v=Math.max(0,m);if(!h&&v>3)return null;let S=!h&&v>0,R=h||v===0?0:E-Math.min(d[f.id]??E,E)+Math.min(v,2)*_m,b=h?1:1-Math.min(v,2)*.05;return(0,_e.jsxs)("article",{ref:M=>{M?s.current.set(f.id,M):s.current.delete(f.id)},className:"ui-nsc__card","data-depth":h?void 0:v,"data-leaving":h||void 0,"aria-labelledby":`${f.id}-title`,"aria-hidden":S||void 0,inert:S||h,style:{zIndex:h?10:10-v,transform:h?void 0:`translateY(${R}px) scale(${b})`,opacity:v>2?0:void 0,maxHeight:S&&E?E:void 0},children:[(0,_e.jsx)(Hy,{kind:f.pattern??"orbit"}),(0,_e.jsxs)("div",{className:"ui-nsc__body",children:[(0,_e.jsxs)("div",{className:"ui-nsc__top",children:[f.badge?(0,_e.jsx)("span",{className:"ui-nsc__badge",dir:"auto",title:f.badge,children:f.badge}):(0,_e.jsx)("span",{}),(0,_e.jsx)("button",{type:"button",className:"ui-nsc__close","aria-label":`Dismiss ${f.title}`,onClick:M=>{M.stopPropagation(),x(f)},children:(0,_e.jsx)(Oy,{})})]}),(0,_e.jsx)("h3",{id:`${f.id}-title`,className:"ui-nsc__title",dir:"auto",children:f.title}),(0,_e.jsx)("p",{className:"ui-nsc__text",dir:"auto",children:f.text}),f.action&&(f.action.href?(0,_e.jsxs)("a",{className:"ui-nsc__btn",dir:"auto",href:f.action.href,onClick:f.action.onClick,...f.action.external?{target:"_blank",rel:"noreferrer"}:{},children:[f.action.label,f.action.external&&(0,_e.jsx)(By,{})]}):(0,_e.jsx)("button",{type:"button",className:"ui-nsc__btn",dir:"auto",onClick:f.action.onClick,children:f.action.label}))]})]},f.id)})})]})}function Hy({kind:e}){return(0,_e.jsxs)("svg",{className:"ui-nsc__pattern",viewBox:"0 0 220 160",fill:"none","aria-hidden":"true",children:[e==="orbit"&&(0,_e.jsxs)(_e.Fragment,{children:[(0,_e.jsx)("circle",{cx:"190",cy:"10",r:"46"}),(0,_e.jsx)("circle",{cx:"190",cy:"10",r:"86"}),(0,_e.jsx)("circle",{cx:"190",cy:"10",r:"128"}),(0,_e.jsx)("path",{d:"M60 160 220 0M0 58h220M150 0v160"}),(0,_e.jsx)("circle",{cx:"150",cy:"58",r:"3.5",className:"ui-nsc__dot"})]}),e==="grid"&&(0,_e.jsxs)(_e.Fragment,{children:[[30,60,90,120,150,180,210].map(t=>(0,_e.jsx)("path",{d:`M${t} 0v160`},`x${t}`)),[20,50,80,110,140].map(t=>(0,_e.jsx)("path",{d:`M0 ${t}h220`},`y${t}`)),(0,_e.jsx)("rect",{x:"150",y:"50",width:"30",height:"30",className:"ui-nsc__fill"}),(0,_e.jsx)("circle",{cx:"180",cy:"50",r:"3.5",className:"ui-nsc__dot"})]}),e==="rays"&&(0,_e.jsxs)(_e.Fragment,{children:[[0,1,2,3,4,5,6,7].map(t=>(0,_e.jsx)("path",{d:`M210 6 L${210-Math.cos(t*Math.PI/16)*230} ${6+Math.sin(t*Math.PI/16)*230}`},t)),(0,_e.jsx)("path",{d:"M120 6a90 90 0 0 0 90 90"}),(0,_e.jsx)("circle",{cx:"146",cy:"70",r:"3.5",className:"ui-nsc__dot"})]})]})}var Oy=()=>(0,_e.jsx)("svg",{viewBox:"0 0 16 16",width:"16",height:"16",fill:"none",stroke:"currentColor",strokeWidth:"1.1",strokeLinecap:"round","aria-hidden":"true",children:(0,_e.jsx)("path",{d:"m4 4 8 8M12 4l-8 8"})}),By=()=>(0,_e.jsx)("svg",{viewBox:"0 0 16 16",width:"16",height:"16",fill:"none",stroke:"currentColor",strokeWidth:"1.1",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:(0,_e.jsx)("path",{d:"M5 11 11 5M6 5h5v5"})}),Uy=`
/* Colors and motion as variables \u2013 override them on .ui-nsc */
.ui-nsc {
  --ui-nsc-card: var(--aui-surface, #ffffff);
  --ui-nsc-strong: var(--aui-ink, #000000);
  --ui-nsc-ink: var(--aui-ink, rgba(0, 0, 0, 0.88));
  --ui-nsc-text: var(--aui-muted, rgba(0, 0, 0, 0.61));
  --ui-nsc-icon: var(--aui-muted, rgba(0, 0, 0, 0.447));
  --ui-nsc-line: var(--aui-border, rgba(0, 0, 0, 0.06));
  --ui-nsc-wash: var(--aui-subtle, rgba(0, 0, 0, 0.03));
  --ui-nsc-fill: var(--aui-subtle, rgba(0, 0, 0, 0.06));
  --ui-nsc-art: rgba(0, 0, 0, 0.07);
  --ui-nsc-accent: rgba(0, 96, 226, 0.765);
  --ui-nsc-accent-bg: rgba(0, 96, 226, 0.05);
  --ui-nsc-focus: var(--aui-focus, rgba(0, 96, 226, 0.7));
  /* Strokes are shadows: a 0.5px hairline plus a soft lift */
  --ui-nsc-shadow: 0 0 0 0.5px var(--aui-border, rgba(0, 0, 0, 0.06)), 0 1px 1px -1px rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.05);
  --ui-nsc-shadow-hover: 0 0 0 0.5px var(--aui-border-strong, rgba(0, 0, 0, 0.1)), 0 1px 1px -1px rgba(0, 0, 0, 0.12), 0 1px 3px 0 rgba(0, 0, 0, 0.07);
  --ui-nsc-ease: var(--aui-ease, cubic-bezier(0.22, 1, 0.36, 1));
  position: relative;
  box-sizing: border-box;
  container-type: inline-size;
  width: 100%;
  max-width: 380px;
  font-family: var(--aui-font, "Inter", "InterVariable", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif);
  font-size: 13px;
  font-weight: 400;
  line-height: 20px;
  color: var(--ui-nsc-ink);
  text-align: left;
  -webkit-font-smoothing: antialiased;
  transition: height 460ms var(--ui-nsc-ease);
}
.ui-nsc *, .ui-nsc *::before, .ui-nsc *::after { box-sizing: border-box; }
:where(.ui-nsc) button { margin: 0; padding: 0; border: 0; background: none; font: inherit; color: inherit; cursor: pointer; -webkit-tap-highlight-color: transparent; }
:where(.ui-nsc) svg { flex: none; }
.ui-nsc button:focus-visible,
.ui-nsc a:focus-visible { outline: 2px solid var(--ui-nsc-focus); outline-offset: 2px; }

/* One white card per notice \u2013 the edge is a shadow, not a border */
.ui-nsc__card {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  overflow: hidden;
  border-radius: var(--aui-radius-lg, 10px);
  background: var(--ui-nsc-card);
  box-shadow: var(--aui-shadow-card, var(--ui-nsc-shadow));
  transform-origin: 50% 100%;
  transition:
    transform 460ms var(--ui-nsc-ease),
    opacity 300ms ease,
    box-shadow 300ms ease;
}
/* Cards behind show only their edge */
.ui-nsc__card > * { transition: opacity 260ms ease; }
.ui-nsc__card:not([data-depth="0"]) > * { opacity: 0; }
.ui-nsc__card[data-leaving] {
  opacity: 0;
  transform: translateX(40px) scale(0.98) !important;
  transition: transform 320ms var(--ui-nsc-ease), opacity 240ms ease;
}

/* Quiet hairline art in the top-right corner, with one blue mark */
.ui-nsc__pattern {
  position: absolute;
  top: 0;
  right: 0;
  width: 220px;
  height: 160px;
  stroke: var(--ui-nsc-art);
  stroke-width: 0.75;
  pointer-events: none;
  -webkit-mask-image: radial-gradient(120% 110% at 100% 0%, #000 20%, transparent 70%);
  mask-image: radial-gradient(120% 110% at 100% 0%, #000 20%, transparent 70%);
}
.ui-nsc__dot { fill: var(--ui-nsc-accent); stroke: none; }
.ui-nsc__fill { fill: var(--ui-nsc-accent-bg); }

.ui-nsc__body {
  position: relative;
  padding: 12px 12px 16px 16px;
}
.ui-nsc__top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  min-height: 28px;
  margin-bottom: 8px;
}
/* Tiny label: tinted fill, 10px uppercase */
.ui-nsc__badge {
  padding: 2px 6px;
  border-radius: var(--aui-radius-sm, 5px);
  background: var(--ui-nsc-fill);
  font-size: 10px;
  font-weight: 500;
  line-height: 16px;
  letter-spacing: 0.5px;
  text-transform: uppercase;
  color: var(--ui-nsc-text);
  min-width: 0;
  overflow: hidden;
  white-space: nowrap;
  text-overflow: ellipsis;
}
/* Ghost icon button */
.ui-nsc__close {
  display: grid;
  flex: none;
  place-items: center;
  width: 28px;
  height: 28px;
  border-radius: calc(var(--aui-radius-sm, 5px) + 1px);
  transition: background-color 140ms ease, color 140ms ease;
}
:where(.ui-nsc) .ui-nsc__close { color: var(--ui-nsc-icon); }
.ui-nsc__close:hover { background: var(--ui-nsc-wash); color: var(--ui-nsc-ink); }
.ui-nsc__title {
  margin: 0;
  padding-right: 4px;
  font-size: 15px;
  font-weight: 500;
  line-height: 24px;
  color: var(--ui-nsc-strong);
  text-align: start;
  overflow-wrap: anywhere;
}
.ui-nsc__text {
  margin: 2px 0 0;
  padding-right: 4px;
  max-width: 38ch;
  font-size: 13px;
  line-height: 20px;
  color: var(--ui-nsc-text);
  text-align: start;
  overflow-wrap: anywhere;
  white-space: pre-line;
}
/* Secondary button: white with the card's hairline shadow */
.ui-nsc__btn {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  /* Grows with a long label instead of leaving the card */
  min-height: 28px;
  max-width: 100%;
  margin-top: 12px;
  padding: 4px 10px;
  border-radius: calc(var(--aui-radius, 7px) - 1px);
  text-align: start;
  overflow-wrap: anywhere;
  font-size: 13px;
  font-weight: 500;
  line-height: 20px;
  text-decoration: none;
  transition: background-color 140ms ease, box-shadow 140ms ease, transform 160ms var(--ui-nsc-ease);
}
:where(.ui-nsc) .ui-nsc__btn { background: var(--ui-nsc-card); box-shadow: var(--ui-nsc-shadow); color: var(--ui-nsc-strong); }
.ui-nsc__btn:has(svg) { padding: 4px 8px 4px 10px; }
.ui-nsc__btn:hover { box-shadow: var(--ui-nsc-shadow-hover); }
.ui-nsc__btn:active { transform: scale(0.97); }
.ui-nsc__btn svg { color: var(--ui-nsc-icon); }

/* Narrow stacks (phones) */
@container (max-width: 340px) {
  .ui-nsc__body { padding: 10px 10px 14px 14px; }
  .ui-nsc__text { max-width: none; }
}
/* Touch screens: bigger tap targets */
@media (pointer: coarse) {
  .ui-nsc__close { width: 36px; height: 36px; margin: -4px -4px -4px 0; }
  .ui-nsc__btn { min-height: 36px; padding: 8px 14px; }
  .ui-nsc__btn:has(svg) { padding: 8px 12px 8px 14px; }
}

@media (prefers-reduced-motion: reduce) {
  .ui-nsc, .ui-nsc__card, .ui-nsc__card > * { transition: none; }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-nsc {
  --ui-nsc-card: var(--aui-surface, #1c1c1e);
  --ui-nsc-strong: var(--aui-ink, #ffffff);
  --ui-nsc-ink: var(--aui-ink, rgba(255, 255, 255, 0.9));
  --ui-nsc-text: var(--aui-muted, rgba(255, 255, 255, 0.62));
  --ui-nsc-icon: var(--aui-muted, rgba(255, 255, 255, 0.46));
  --ui-nsc-line: var(--aui-border, rgba(255, 255, 255, 0.08));
  --ui-nsc-wash: var(--aui-subtle, rgba(255, 255, 255, 0.04));
  --ui-nsc-fill: var(--aui-subtle, rgba(255, 255, 255, 0.08));
  --ui-nsc-art: rgba(255, 255, 255, 0.07);
  --ui-nsc-accent: var(--aui-blue, #4fb0fe);
  --ui-nsc-accent-bg: rgba(77, 141, 255, 0.1);
  --ui-nsc-focus: var(--aui-focus, rgba(77, 141, 255, 0.8));
  --ui-nsc-shadow: 0 0 0 0.5px var(--aui-border, rgba(255, 255, 255, 0.1)), 0 1px 2px 0 rgba(0, 0, 0, 0.4);
  --ui-nsc-shadow-hover: 0 0 0 0.5px var(--aui-border-strong, rgba(255, 255, 255, 0.16)), 0 1px 2px 0 rgba(0, 0, 0, 0.4);
}
:where(.dark, [data-theme="dark"]) .ui-nsc .ui-nsc__btn { background: rgba(255, 255, 255, 0.04); }
`;var wm=N(D(),1);function yu(){return(0,wm.jsx)(ym,{notices:[{id:"1",title:"Tiket ditugaskan",text:"Tiket #HT-1042 masuk ke antreanmu."},{id:"2",title:"Ringkasan siap",text:"Ringkasan harian tersedia."}]})}var ca=N(de(),1),_t=N(D(),1);function km({value:e,defaultValue:t=null,onValueChange:a,min:i,max:n,step:r=1,largeStep:o,unit:c,prefix:l,locale:u,formatOptions:d,label:g,hint:s,error:p,optional:_=!1,size:x="md",className:E,inputClassName:f,id:m,name:h,form:v,disabled:S,readOnly:R,placeholder:b,onKeyDown:M,onBlur:w,ref:k,"aria-describedby":z,...y}){let T=(0,ca.useId)(),K=m??`${T}-input`,G=`${T}-message`,C=(0,ca.useRef)(null),[A,H]=(0,ca.useState)(t),L=e!==void 0,I=L?e:A,O=I!=null&&Number.isFinite(I)?I:null,[q,Y]=(0,ca.useState)(null),Z=r>0&&Number.isFinite(r)?r:1,X=o&&o>0?o:Z*10,j=i??-1/0,B=n??1/0,P=(0,ca.useMemo)(()=>{try{return new Intl.NumberFormat(u,d)}catch{return new Intl.NumberFormat(void 0,d)}},[u,d]),$=d?.style==="percent",J=(0,ca.useMemo)(()=>Yy(P),[P]),ee=q??(O===null?"":P.format(O)),ge=!!p||y["aria-invalid"]===!0||y["aria-invalid"]==="true",$e=jc(p)?p:jc(s)?s:null,ye=qy.includes(x)?x:"md",U=g==null&&!y["aria-label"]&&!y["aria-labelledby"]&&typeof b=="string"?b:void 0,te=F=>Math.min(B,Math.max(j,F)),oe=F=>{L||H(F),F!==O&&a?.(F)},Ne=F=>{let V=F.replace(/[\s  ]/g,"");if(V==="")return null;J.group&&(V=V.split(J.group).join("")),J.decimal!=="."&&(V=V.split(J.decimal).join("."));let ne=/^[-−]|[-−]$|^\(.*\)$/.test(V);if(V=V.replace(/[^\d.]/g,""),V===""||V==="."||(V.match(/\./g)?.length??0)>1)return NaN;let pe=Number(V)*(ne?-1:1);return $?pe/100:pe},Et=()=>{if(q===null)return;let F=Ne(q);if(Y(null),F===null)return oe(null);Number.isFinite(F)&&oe(te(wu(F,Z)))},De=(F,V=Z)=>{if(S||R)return;let ne=q!==null?Ne(q):O,pe=ne!==null&&Number.isFinite(ne)?ne:null,W=Number.isFinite(j)?j:0,ue;if(pe===null)ue=te(Number.isFinite(j)?j:0);else if(V!==Z)ue=te(wu(W+Math.round((pe+F*V-W)/Z)*Z,Z));else{let mt=(pe-W)/V,Ba=F>0?Math.floor(mt+1e-9)+1:Math.ceil(mt-1e-9)-1;ue=te(wu(W+Ba*V,V))}if(Y(null),ue===pe){q!==null&&oe(ue);return}oe(ue),ku(C.current,F)},Le=O!==null&&O<=j,qt=O!==null&&O>=B,St=(0,ca.useRef)(null),ce=()=>{St.current&&window.clearTimeout(St.current.timer),St.current=null},it=(0,ca.useRef)(De);it.current=De;let pa=F=>{ce(),it.current(F);let V=ne=>{St.current={dir:F,timer:window.setTimeout(()=>{it.current(F),V(ne>=400?120:Math.max(40,ne*.9))},ne)}};V(400)};(0,ca.useEffect)(()=>ce,[]),(0,ca.useEffect)(()=>{St.current&&(St.current.dir>0&&qt||St.current.dir<0&&Le)&&ce()},[qt,Le]);let Ha=typeof c=="string"?c:"",Oa=O===null?void 0:`${typeof l=="string"?l:""}${P.format(O)}${Ha?` ${Ha}`:""}`,ae=F=>{let V=S||R||(F>0?qt:Le);return(0,_t.jsx)("button",{type:"button",className:"ui-nmic__step",tabIndex:-1,"aria-label":F>0?"Increase":"Decrease","aria-controls":K,"aria-disabled":V||void 0,disabled:S,onPointerDown:ne=>{ne.button===0&&(ne.preventDefault(),V||pa(F))},onPointerUp:ce,onPointerLeave:ce,onPointerCancel:ce,onContextMenu:ne=>ne.preventDefault(),onClick:ne=>{ne.detail===0&&!V&&De(F)},children:F>0?(0,_t.jsx)(Vy,{}):(0,_t.jsx)(Ky,{})})};return(0,_t.jsxs)("div",{className:["ui-nmic",E].filter(Boolean).join(" "),"data-size":ye,"data-invalid":ge||void 0,"data-disabled":S||void 0,"data-readonly":R||void 0,children:[(0,_t.jsx)("style",{href:"ui-number-input-clean",precedence:"default",children:Gy}),g!=null&&(0,_t.jsxs)("div",{className:"ui-nmic__head",children:[(0,_t.jsx)("label",{className:"ui-nmic__label",htmlFor:K,children:g}),_&&(0,_t.jsx)("span",{className:"ui-nmic__optional",children:"Optional"})]}),(0,_t.jsxs)("div",{className:"ui-nmic__box",onPointerDown:F=>{F.target===C.current||F.target.closest("button")||(F.preventDefault(),C.current?.focus())},children:[l!=null&&(0,_t.jsx)("span",{className:"ui-nmic__affix","data-side":"start",children:l}),(0,_t.jsx)("input",{...y,ref:F=>{C.current=F,typeof k=="function"?k(F):k&&(k.current=F)},id:K,className:["ui-nmic__input",f].filter(Boolean).join(" "),type:"text",inputMode:j<0?"text":!Number.isInteger(Z)||J.decimals||$?"decimal":"numeric",role:"spinbutton",autoComplete:"off",autoCorrect:"off",spellCheck:!1,value:ee,placeholder:b,disabled:S,readOnly:R,form:v,"aria-label":y["aria-label"]??U,"aria-valuenow":O??void 0,"aria-valuemin":Number.isFinite(j)?j:void 0,"aria-valuemax":Number.isFinite(B)?B:void 0,"aria-valuetext":Oa,"aria-invalid":ge||void 0,"aria-describedby":[z,$e?G:null].filter(Boolean).join(" ")||void 0,style:{width:`calc(${Math.max(2,(ee||b||"").length)}ch + 2px)`,...y.style},onChange:F=>Y(F.target.value.replace(jy,"")),onBlur:F=>{Et(),w?.(F)},onKeyDown:F=>{if(M?.(F),F.defaultPrevented||F.nativeEvent.isComposing)return;let V={ArrowUp:()=>De(1),ArrowDown:()=>De(-1),PageUp:()=>De(1,X),PageDown:()=>De(-1,X),Enter:()=>Et(),Escape:()=>Y(null)};Number.isFinite(j)&&(V.Home=()=>(Y(null),oe(j),ku(C.current,-1))),Number.isFinite(B)&&(V.End=()=>(Y(null),oe(B),ku(C.current,1)));let ne=V[F.key];!ne||R||F.key==="Escape"&&q===null||(F.key!=="Enter"&&F.preventDefault(),ne())}}),c!=null&&(0,_t.jsx)("span",{className:"ui-nmic__affix","data-side":"end",children:c}),(0,_t.jsxs)("span",{className:"ui-nmic__steps",children:[ae(-1),ae(1)]})]}),h&&(0,_t.jsx)("input",{type:"hidden",name:h,form:v,value:O??"",disabled:S}),$e&&(0,_t.jsx)("p",{className:"ui-nmic__message",id:G,dir:"auto","aria-live":jc(p)?"polite":void 0,children:$e},jc(p)?"error":"hint")]})}var qy=["sm","md","lg"],jy=/[^\d.,'’\s  \-−%]/g,jc=e=>e!=null&&typeof e!="boolean"&&e!=="";function Yy(e){let t=e.formatToParts(-12345.6789);return{group:t.find(a=>a.type==="group")?.value??"",decimal:t.find(a=>a.type==="decimal")?.value??".",decimals:(e.resolvedOptions().minimumFractionDigits??0)>0}}function wu(e,t){let a=Math.max(10,(String(t).split(".")[1]??"").length);return Number(e.toFixed(Math.min(a,15)))}function ku(e,t){!e||typeof e.animate!="function"||window.matchMedia?.("(prefers-reduced-motion: reduce)").matches||e.animate([{transform:`translateY(${t*5}px)`,opacity:.35,filter:"blur(1.5px)"},{transform:"none",opacity:1,filter:"none"}],{duration:220,easing:"cubic-bezier(0.22, 1, 0.36, 1)"})}function Ky(){return(0,_t.jsx)("svg",{viewBox:"0 0 24 24",width:"16",height:"16",fill:"none",stroke:"currentColor",strokeWidth:"1.8",strokeLinecap:"round","aria-hidden":"true",children:(0,_t.jsx)("path",{d:"M20 12H4"})})}function Vy(){return(0,_t.jsx)("svg",{viewBox:"0 0 24 24",width:"16",height:"16",fill:"none",stroke:"currentColor",strokeWidth:"1.8",strokeLinecap:"round","aria-hidden":"true",children:(0,_t.jsx)("path",{d:"M12 4v16M20 12H4"})})}var Gy=`
/* Colors and motion as variables \u2013 override them on .ui-nmic (see Theming in the docs) */
.ui-nmic {
  --ui-nmic-title: var(--aui-ink, rgba(0, 0, 0, 0.88));
  --ui-nmic-ink: var(--aui-ink, rgba(0, 0, 0, 0.88));
  --ui-nmic-subtle: var(--aui-muted, rgba(0, 0, 0, 0.45));
  --ui-nmic-faint: var(--aui-placeholder, rgba(0, 0, 0, 0.3));
  --ui-nmic-icon: var(--aui-muted, rgba(0, 0, 0, 0.447));
  --ui-nmic-surface: var(--aui-surface, #ffffff);
  --ui-nmic-wash: rgba(0, 0, 0, 0.04);
  --ui-nmic-press: rgba(0, 0, 0, 0.07);
  --ui-nmic-readonly: rgba(0, 0, 0, 0.02);
  --ui-nmic-shadow: 0 0 0 0.5px var(--aui-border, rgba(0, 0, 0, 0.08)), 0 1px 1px -1px rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.05);
  --ui-nmic-shadow-hover: 0 0 0 0.5px var(--aui-border-strong, rgba(0, 0, 0, 0.13)), 0 1px 1px -1px rgba(0, 0, 0, 0.12), 0 1px 2px 0 rgba(0, 0, 0, 0.06);
  --ui-nmic-shadow-focus: 0 0 0 1px var(--aui-border-strong, rgba(0, 0, 0, 0.28)), 0 1px 2px 0 rgba(0, 0, 0, 0.06);
  --ui-nmic-danger: var(--aui-danger, #c4320a);
  --ui-nmic-danger-edge: color-mix(in srgb, var(--aui-red, #f04438) 55%, transparent);
  --ui-nmic-danger-edge-focus: rgba(229, 72, 77, 0.8);
  --ui-nmic-focus: var(--aui-focus, rgba(0, 96, 226, 0.7));
  --ui-nmic-ease: cubic-bezier(0.22, 1, 0.36, 1);

  --h: 32px;
  --px: 10px;
  --fs: 13px;
  --radius: var(--aui-radius, 7px);

  display: flex;
  flex-direction: column;
  gap: 6px;
  min-width: 0;
  font-family: var(--aui-font, "Inter", "InterVariable", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif);
  font-size: 13px;
  line-height: 20px;
  color: var(--ui-nmic-ink);
  -webkit-font-smoothing: antialiased;
}
.ui-nmic[data-size="sm"] { --h: 28px; --px: 8px; --radius: calc(var(--aui-radius, 7px) - 1px); }
.ui-nmic[data-size="lg"] { --h: 36px; --px: 12px; --fs: 14px; --radius: calc(var(--aui-radius, 7px) + 1px); }
/* Touch screens: a comfortable tap height, and 16px text so iOS doesn't zoom in on focus */
@media (pointer: coarse) {
  .ui-nmic { --fs: 16px; }
  .ui-nmic[data-size="sm"] { --h: 36px; }
  .ui-nmic[data-size="md"] { --h: 40px; }
  .ui-nmic[data-size="lg"] { --h: 44px; }
}

.ui-nmic__head { display: flex; align-items: baseline; gap: 6px; min-width: 0; }
.ui-nmic__label { min-width: 0; font-weight: 500; color: var(--ui-nmic-title); overflow-wrap: anywhere; cursor: default; }
.ui-nmic__optional { flex: none; font-size: 12px; line-height: 16px; color: var(--ui-nmic-subtle); }

/* The box: white, a hairline shadow as its edge; hover and focus only make that edge firmer \u2013 no ring */
.ui-nmic__box {
  display: flex;
  align-items: center;
  gap: 4px;
  box-sizing: border-box;
  height: var(--h);
  min-width: 0;
  padding-inline: var(--px) 4px;
  border-radius: var(--radius);
  background: var(--ui-nmic-surface);
  box-shadow: var(--ui-nmic-shadow);
  cursor: text;
  transition: box-shadow 140ms ease, background-color 140ms ease;
}
.ui-nmic__box:hover { box-shadow: var(--ui-nmic-shadow-hover); }
.ui-nmic__box:has(.ui-nmic__input:focus) { box-shadow: var(--ui-nmic-shadow-focus); }
.ui-nmic[data-invalid] .ui-nmic__box { box-shadow: 0 0 0 1px var(--ui-nmic-danger-edge), 0 1px 2px 0 rgba(0, 0, 0, 0.05); }
.ui-nmic[data-invalid] .ui-nmic__box:has(.ui-nmic__input:focus) { box-shadow: 0 0 0 1px var(--ui-nmic-danger-edge-focus), 0 1px 2px 0 rgba(0, 0, 0, 0.05); }
.ui-nmic[data-readonly] .ui-nmic__box { background: var(--ui-nmic-readonly); box-shadow: 0 0 0 0.5px rgba(0, 0, 0, 0.08); cursor: default; }
.ui-nmic[data-disabled] .ui-nmic__box { background: var(--ui-nmic-readonly); box-shadow: 0 0 0 0.5px rgba(0, 0, 0, 0.06); cursor: not-allowed; }
.ui-nmic[data-disabled] { opacity: 0.55; }

/* The value: as wide as its text (set inline), so the unit follows it; it shrinks before the buttons do */
.ui-nmic__input {
  flex: 0 1 auto;
  min-width: 2ch;
  max-width: 100%;
  height: 100%;
  margin: 0;
  padding: 0;
  border: 0;
  outline: 0;
  background: transparent;
  font: inherit;
  font-size: var(--fs);
  font-variant-numeric: tabular-nums;
  color: var(--ui-nmic-ink);
  text-overflow: ellipsis;
  -webkit-appearance: none;
  appearance: none;
}
.ui-nmic__input::placeholder { color: var(--ui-nmic-faint); opacity: 1; }
.ui-nmic__input:disabled { cursor: not-allowed; }

/* Prefix and unit: quiet text right against the value */
.ui-nmic__affix {
  display: inline-flex;
  flex: 0 1 auto;
  align-items: center;
  min-width: 0;
  max-width: 40%;
  font-size: var(--fs);
  color: var(--ui-nmic-subtle);
  white-space: nowrap;
  user-select: none;
  overflow: hidden;
  text-overflow: ellipsis;
}
.ui-nmic__affix[data-side="start"] { margin-inline-end: -2px; }
.ui-nmic__affix > svg { display: block; width: 16px; height: 16px; flex: none; color: var(--ui-nmic-icon); }

/* \u2212 and +: two small ghost buttons at the end */
.ui-nmic__steps { display: flex; flex: none; gap: 2px; margin-inline-start: auto; padding-inline-start: 4px; }
.ui-nmic__step {
  display: grid;
  place-items: center;
  position: relative;
  width: calc(var(--h) - 8px);
  height: calc(var(--h) - 8px);
  max-width: 26px;
  max-height: 26px;
  margin: 0;
  padding: 0;
  border: 0;
  border-radius: calc(var(--radius) - 3px);
  background: transparent;
  color: var(--ui-nmic-icon);
  cursor: pointer;
  touch-action: manipulation;
  user-select: none;
  -webkit-user-select: none;
  -webkit-tap-highlight-color: transparent;
  transition: background-color 140ms ease, color 140ms ease;
}
.ui-nmic__step:hover:not([aria-disabled]):not(:disabled) { background: var(--ui-nmic-wash); color: var(--ui-nmic-ink); }
.ui-nmic__step:active:not([aria-disabled]):not(:disabled) { background: var(--ui-nmic-press); }
.ui-nmic__step:focus-visible { outline: 2px solid var(--ui-nmic-focus); outline-offset: -2px; }
.ui-nmic__step[aria-disabled], .ui-nmic__step:disabled { opacity: 0.35; cursor: default; }
.ui-nmic__step svg { display: block; transition: transform 120ms var(--ui-nmic-ease); }
.ui-nmic__step:active:not([aria-disabled]):not(:disabled) svg { transform: scale(0.86); }
.ui-nmic[data-readonly] .ui-nmic__steps { display: none; }
/* Touch screens: bigger buttons and a hit area that reaches past them */
@media (pointer: coarse) {
  .ui-nmic__step { width: 32px; height: 32px; max-width: none; max-height: none; }
  .ui-nmic__step::before { content: ""; position: absolute; inset: -4px 0; }
}

/* Under the field: the hint, or the error in its place */
.ui-nmic__message {
  margin: 0;
  font-size: 12px;
  line-height: 16px;
  color: var(--ui-nmic-subtle);
  overflow-wrap: anywhere;
  animation: ui-nmic-message 260ms var(--ui-nmic-ease);
}
.ui-nmic[data-invalid] .ui-nmic__message { color: var(--ui-nmic-danger); }

@keyframes ui-nmic-message {
  from { opacity: 0; transform: translateY(-3px); filter: blur(2px); }
}

@media (prefers-reduced-motion: reduce) {
  .ui-nmic * { animation-duration: 1ms !important; transition-duration: 1ms !important; }
  .ui-nmic__box { transition-duration: 1ms; }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-nmic {
  --ui-nmic-title: var(--aui-ink, rgba(255, 255, 255, 0.92));
  --ui-nmic-ink: var(--aui-ink, rgba(255, 255, 255, 0.9));
  --ui-nmic-subtle: var(--aui-muted, rgba(255, 255, 255, 0.46));
  --ui-nmic-faint: var(--aui-placeholder, rgba(255, 255, 255, 0.3));
  --ui-nmic-icon: var(--aui-muted, rgba(255, 255, 255, 0.5));
  --ui-nmic-surface: var(--aui-surface, #1c1c1e);
  --ui-nmic-wash: rgba(255, 255, 255, 0.07);
  --ui-nmic-press: rgba(255, 255, 255, 0.11);
  --ui-nmic-readonly: rgba(255, 255, 255, 0.03);
  --ui-nmic-shadow: 0 0 0 0.5px var(--aui-border, rgba(255, 255, 255, 0.14)), 0 1px 2px 0 rgba(0, 0, 0, 0.4);
  --ui-nmic-shadow-hover: 0 0 0 0.5px var(--aui-border-strong, rgba(255, 255, 255, 0.2)), 0 1px 2px 0 rgba(0, 0, 0, 0.4);
  --ui-nmic-shadow-focus: 0 0 0 1px var(--aui-border-strong, rgba(255, 255, 255, 0.3)), 0 1px 2px 0 rgba(0, 0, 0, 0.4);
  --ui-nmic-danger: var(--aui-danger, #ff8a7a);
  --ui-nmic-danger-edge: color-mix(in srgb, var(--aui-red, #ff6b5f) 50%, transparent);
  --ui-nmic-danger-edge-focus: rgba(255, 99, 105, 0.75);
  --ui-nmic-focus: var(--aui-focus, rgba(77, 141, 255, 0.8));
}
:where(.dark, [data-theme="dark"]) .ui-nmic[data-readonly] .ui-nmic__box,
:where(.dark, [data-theme="dark"]) .ui-nmic[data-disabled] .ui-nmic__box { box-shadow: 0 0 0 0.5px rgba(255, 255, 255, 0.12); }
`;var Em=N(D(),1);function Eu(){return(0,Em.jsx)(km,{label:"Kapasitas tim",defaultValue:12,min:1,max:50,unit:"anggota"})}var Oe=N(de(),1),Ke=N(D(),1),Su=e=>String(e).padStart(2,"0"),Xy=e=>e>=86400?`${Math.floor(e/86400)}d ${Math.floor(e%86400/3600)}h`:e>=3600?`${Math.floor(e/3600)}:${Su(Math.floor(e%3600/60))}:${Su(e%60)}`:`${Math.floor(e/60)}:${Su(e%60)}`,$y=24,Zy=e=>e.normalize("NFKC").replace(/[\u0660-\u0669]/g,t=>String(t.charCodeAt(0)-1632)).replace(/[\u06f0-\u06f9]/g,t=>String(t.charCodeAt(0)-1776)),Py=()=>typeof window<"u"&&window.matchMedia("(prefers-reduced-motion: reduce)").matches,Sm={check:"M5.5 12.5l4 4L18.5 8",alert:"M12 8v4.5M12 16h.01M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0z"};function Tm({length:e=6,separator:t=!1,numeric:a=!0,value:i,defaultValue:n="",onChange:r,onComplete:o,status:c="idle",errorMessage:l="That code didn't work. Try again.",clearOnError:u=!0,successLabel:d="Verified",onResend:g,resendIn:s=30,align:p="start",disabled:_=!1,autoFocus:x=!1,label:E="Verification code",className:f}){let m=Number.isFinite(e)?Math.min($y,Math.max(1,Math.floor(e))):6,h=Number.isFinite(s)&&s>0?Math.floor(s):0,v=ae=>{let F="";for(let V of Zy(String(ae??""))){let ne=a?/[0-9]/.test(V)?V:"":/[a-z0-9]/i.test(V)?V.toUpperCase():"";ne&&F.length<m&&(F+=ne)}return F},[S,R]=(0,Oe.useState)(()=>v(n)),b=v(i??S),[M,w]=(0,Oe.useState)(Math.min(b.length,m-1)),[k,z]=(0,Oe.useState)(!1),[y,T]=(0,Oe.useState)(!1),[K,G]=(0,Oe.useState)(!1),[C,A]=(0,Oe.useState)(!1),[H,L]=(0,Oe.useState)(h),[I,O]=(0,Oe.useState)(""),q=(0,Oe.useRef)(null),Y=(0,Oe.useRef)(null),Z=(0,Oe.useRef)(null),X=(0,Oe.useRef)(null),j=(0,Oe.useRef)(null),B=(0,Oe.useRef)([]),P=(0,Oe.useRef)([]),$=(0,Oe.useId)(),J=(0,Oe.useRef)(b),ee=(0,Oe.useRef)([]),ge=(0,Oe.useRef)([]),$e=(0,Oe.useRef)(0);if(J.current!==b){let ae=J.current,F=[...b].map((pe,W)=>pe!==ae[W]),V=F.indexOf(!0),ne=F.filter(Boolean).length>1;F.forEach((pe,W)=>{pe&&(ee.current[W]=++$e.current,ge.current[W]=ne?(W-V)*45:0)}),J.current=b}let ye=Math.min(M,b.length,m-1),U=t===!0?Math.floor(m/2):typeof t=="number"?t:0,te=c==="verifying"||c==="success",oe=te||C||_,Ne=c==="error"&&y,Et=!te&&!_&&(k||b.length>0&&b.length<m),De=(ae,F,V=!0)=>{i===void 0&&R(ae),ae!==b&&r?.(ae),w(Math.max(0,Math.min(F,ae.length,m-1))),V&&(y&&ae.length&&T(!1),ae.length===m&&ae!==b&&o?.(ae))},Le=ae=>{if(oe)return;let F=ae.value,V=ae.selectionStart??F.length,ne=v(F),pe=v(F.slice(0,V)).length;if(ne===b){ae.value=b,it();return}De(ne,pe)},qt=ae=>{if(ae.preventDefault(),oe)return;let F=v(ae.clipboardData.getData("text"));if(!F)return;if(F.length>=m)return De(F.slice(0,m),m-1);let V=(b.slice(0,ye)+F+b.slice(ye+F.length)).slice(0,m);De(V,ye+F.length)},St=ae=>{let F=Math.min(b.length,m-1),V={ArrowLeft:ye-1,ArrowRight:ye+1,Home:0,End:F,ArrowUp:0,ArrowDown:F};ae.key in V&&!ae.shiftKey&&!ae.metaKey&&(ae.preventDefault(),w(Math.max(0,Math.min(V[ae.key],F))))},ce=ae=>{let F=B.current.findIndex(V=>V&&ae<V.getBoundingClientRect().right+4);F<0&&(F=m-1),w(Math.min(F,b.length,m-1)),requestAnimationFrame(it)},it=()=>{let ae=q.current;if(!ae||document.activeElement!==ae)return;let F=Math.min(M,b.length,m-1);F<b.length?ae.setSelectionRange(F,F+1):ae.setSelectionRange(F,F)};(0,Oe.useLayoutEffect)(it),(0,Oe.useEffect)(()=>{x&&q.current?.focus({preventScroll:!0})},[x]),(0,Oe.useLayoutEffect)(()=>{let ae=Z.current,F=B.current[ye];if(ae&&F){let pe=!ae.dataset.ready;pe&&(ae.style.transition="none"),ae.style.width=`${F.offsetWidth}px`,ae.style.height=`${F.offsetHeight}px`,ae.style.transform=`translate(${F.offsetLeft}px, ${F.offsetTop}px)`,pe&&(ae.dataset.ready="1",ae.offsetWidth,ae.style.transition="")}let V=X.current,ne=Y.current;if(V&&ne&&j.current){let pe=c==="success"?j.current.offsetWidth:ne.offsetWidth;V.style.width=`${pe}px`;let W=ne.parentElement?.parentElement,ue=0;if(W&&pe>ne.offsetWidth){let mt=W.getBoundingClientRect(),Ba=ne.getBoundingClientRect(),Ln=Ba.left+Ba.width/2-pe/2;ue=Math.min(Math.max(Ln,mt.left),mt.right-pe)-Ln}V.style.marginLeft=ue?`${ue}px`:""}}),(0,Oe.useEffect)(()=>{let ae=Y.current;if(!ae)return;let F=new ResizeObserver(()=>{let V=Z.current,ne=B.current[ye];V&&ne&&(V.style.width=`${ne.offsetWidth}px`,V.style.height=`${ne.offsetHeight}px`,V.style.transform=`translate(${ne.offsetLeft}px, ${ne.offsetTop}px)`),X.current&&c!=="success"&&(X.current.style.width=`${ae.offsetWidth}px`)});return F.observe(ae),()=>F.disconnect()},[ye,c]);let pa=(0,Oe.useRef)(c);(0,Oe.useEffect)(()=>{let ae=pa.current;if(pa.current=c,c!==ae){if(c==="verifying"&&O("Verifying code"),c==="success"&&O(d),c!=="error"){T(!1);return}T(!0),O(typeof l=="string"?l:"That code didn't work"),Py()||Y.current?.animate([{transform:"none"},{transform:"translateX(-6px)"},{transform:"translateX(5px)"},{transform:"translateX(-3px)"},{transform:"translateX(2px)"},{transform:"none"}],{duration:420,easing:"ease-out"}),u&&(A(!0),P.current.push(window.setTimeout(()=>G(!0),700),window.setTimeout(()=>{G(!1),A(!1),De("",0,!1)},980)))}},[c]),(0,Oe.useEffect)(()=>()=>P.current.forEach(clearTimeout),[]),(0,Oe.useEffect)(()=>{if(H<=0){g&&h>0&&O("You can resend the code now");return}let ae=window.setTimeout(()=>L(F=>F-1),1e3);return()=>clearTimeout(ae)},[H]);let Ha=()=>{g?.(),L(h),O("A new code is on its way")},Oa=[];for(let ae=0;ae<m;ae++){U>0&&U<m&&ae===U&&Oa.push((0,Ke.jsx)("span",{className:"ui-otpc__sep"},"sep"));let F=b[ae];Oa.push((0,Ke.jsx)("span",{ref:V=>{B.current[ae]=V},className:"ui-otpc__box","data-filled":F?"":void 0,style:{"--i":ae},children:F&&(0,Ke.jsx)("span",{className:"ui-otpc__char",style:{animationDelay:`${ge.current[ae]??0}ms`},children:F},ee.current[ae])},ae))}return(0,Ke.jsxs)("div",{className:["ui-otpc",f].filter(Boolean).join(" "),"data-status":c,"data-error":Ne||void 0,"data-align":p,"data-disabled":_||void 0,children:[(0,Ke.jsx)("style",{href:"ui-otp-input-clean",precedence:"default",children:Qy}),(0,Ke.jsx)("div",{className:"ui-otpc__field",children:(0,Ke.jsxs)("div",{ref:Y,className:"ui-otpc__slots",dir:"ltr","data-clearing":K||void 0,style:{"--n":m,"--sep-w":U>0&&U<m?"calc(var(--ui-otpc-gap) + 8px)":"0px"},children:[Oa,(0,Ke.jsx)("span",{ref:Z,className:"ui-otpc__ring","data-show":Et||void 0,"aria-hidden":"true",children:(0,Ke.jsx)("span",{className:"ui-otpc__caret","data-show":k&&!b[ye]&&!oe||void 0})}),(0,Ke.jsx)("span",{ref:X,className:"ui-otpc__pill","aria-hidden":"true",children:(0,Ke.jsxs)("span",{ref:j,className:"ui-otpc__pill-inner",children:[(0,Ke.jsx)("svg",{viewBox:"0 0 24 24",className:"ui-otpc__check","aria-hidden":"true",children:(0,Ke.jsx)("path",{d:Sm.check,pathLength:1})}),(0,Ke.jsx)("span",{className:"ui-otpc__pill-text",title:d,children:d})]})}),(0,Ke.jsx)("input",{ref:q,className:"ui-otpc__input",type:"text",value:b,inputMode:a?"numeric":"text",pattern:a?"[0-9]*":void 0,autoComplete:"one-time-code",autoCapitalize:a?"off":"characters",autoCorrect:"off",spellCheck:!1,enterKeyHint:"done","aria-label":`${E}, ${m} ${a?m===1?"digit":"digits":m===1?"character":"characters"}`,"aria-invalid":Ne||void 0,"aria-describedby":Ne?`${$}-msg`:void 0,disabled:_,readOnly:te||C,onChange:ae=>Le(ae.currentTarget),onPaste:qt,onKeyDown:St,onFocus:()=>{z(!0),requestAnimationFrame(it)},onBlur:()=>z(!1),onPointerUp:ae=>ce(ae.clientX),onSelect:ae=>{let F=ae.currentTarget,V=ye<b.length?[ye,ye+1]:[ye,ye];(F.selectionStart!==V[0]||F.selectionEnd!==V[1])&&it()}})]})}),(0,Ke.jsx)("div",{className:"ui-otpc__msg","data-show":Ne||void 0,children:(0,Ke.jsx)("div",{className:"ui-otpc__msg-inner",children:(0,Ke.jsxs)("p",{id:`${$}-msg`,className:"ui-otpc__msg-text",children:[(0,Ke.jsx)("svg",{viewBox:"0 0 24 24",className:"ui-otpc__alert","aria-hidden":"true",children:(0,Ke.jsx)("path",{d:Sm.alert})}),(0,Ke.jsx)("span",{children:l})]})})}),g&&(0,Ke.jsxs)("div",{className:"ui-otpc__resend","data-hidden":c==="success"||void 0,children:[(0,Ke.jsx)("span",{className:"ui-otpc__resend-q",children:"Didn't get a code?"})," ",H>0?(0,Ke.jsxs)("span",{className:"ui-otpc__swap ui-otpc__wait",children:["Resend in","\xA0",(0,Ke.jsx)("span",{className:"ui-otpc__time",children:Xy(H)})]},"wait"):(0,Ke.jsx)("button",{type:"button",className:"ui-otpc__swap ui-otpc__resend-btn",onClick:Ha,disabled:_||te,children:"Resend code"},"go")]}),(0,Ke.jsx)("span",{className:"ui-otpc__live","aria-live":"polite",children:I})]})}var Qy=`
/* Colors, size and motion as variables \u2013 override them on .ui-otpc */
.ui-otpc {
  --ui-otpc-box: 40px;
  --ui-otpc-gap: 8px;
  --ui-otpc-card: var(--aui-surface, #ffffff);
  --ui-otpc-ink: var(--aui-ink, rgba(0, 0, 0, 0.88));
  --ui-otpc-strong: #000000;
  --ui-otpc-text: var(--aui-muted, rgba(0, 0, 0, 0.61));
  --ui-otpc-muted: var(--aui-muted, rgba(0, 0, 0, 0.45));
  --ui-otpc-faint: rgba(0, 0, 0, 0.27);
  --ui-otpc-icon: rgba(0, 0, 0, 0.447);
  --ui-otpc-line: var(--aui-border, rgba(0, 0, 0, 0.06));
  --ui-otpc-fill: rgba(0, 0, 0, 0.06);
  --ui-otpc-wash: var(--aui-subtle, rgba(0, 0, 0, 0.03));
  --ui-otpc-shine: rgba(255, 255, 255, 0.82);
  --ui-otpc-accent: rgba(0, 96, 226, 0.765);
  --ui-otpc-focus: var(--aui-focus, rgba(0, 96, 226, 0.7));
  --ui-otpc-halo: rgba(0, 96, 226, 0.35);
  --ui-otpc-danger: var(--aui-red, #f04438);
  --ui-otpc-success: var(--aui-success, #1e8a4f);
  --ui-otpc-danger-tint: color-mix(in srgb, var(--aui-red, #f04438) 8%, transparent);
  --ui-otpc-success-tint: color-mix(in srgb, var(--aui-green, #5fc88a) 8%, transparent);
  /* Strokes are shadows: a 0.5px hairline plus a soft lift */
  --ui-otpc-lift: 0 1px 1px -1px rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.05);
  --ui-otpc-shadow: var(--aui-shadow-card, 0 0 0 0.5px var(--ui-otpc-line), var(--ui-otpc-lift));
  --ui-otpc-ease: var(--aui-ease, cubic-bezier(0.22, 1, 0.36, 1));
  box-sizing: border-box;
  container-type: inline-size;
  display: grid;
  justify-self: stretch; /* it sizes the boxes from its own width, so it must never shrink to fit them */
  width: 100%;
  font-family: var(--aui-font, "Inter", "InterVariable", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif);
  font-size: 13px;
  line-height: 20px;
  font-weight: 400;
  color: var(--ui-otpc-ink);
  -webkit-font-smoothing: antialiased;
}
.ui-otpc *, .ui-otpc *::before, .ui-otpc *::after { box-sizing: border-box; }
:where(.ui-otpc) button { margin: 0; padding: 0; border: 0; background: none; font: inherit; color: inherit; cursor: pointer; }
.ui-otpc[data-align="center"] { justify-items: center; text-align: center; }
.ui-otpc[data-disabled] { opacity: 0.55; }

.ui-otpc__field { display: flex; min-width: 0; padding: 3px 0; }
.ui-otpc[data-align="center"] .ui-otpc__field { justify-content: center; }

/* The cells scale down to fit their container (phones at 320px), up to --ui-otpc-box */
.ui-otpc__slots {
  --size: min(var(--ui-otpc-box), calc((100cqi - 6px - (var(--n) - 1) * var(--ui-otpc-gap) - var(--sep-w)) / var(--n)));
  position: relative;
  display: flex;
  align-items: center;
  gap: var(--ui-otpc-gap);
}
/* White cells with the card's hairline shadow */
.ui-otpc__box {
  position: relative;
  display: grid;
  place-items: center;
  flex: none;
  width: var(--size);
  height: calc(var(--size) * 1.1);
  overflow: hidden;
  border-radius: calc(var(--size) * 0.2);
  background: var(--ui-otpc-card);
  box-shadow: var(--ui-otpc-shadow);
  font-size: min(15px, calc(var(--size) * 0.375));
  line-height: 24px;
  font-weight: 500;
  font-variant-numeric: tabular-nums;
  color: var(--ui-otpc-ink);
  transition: box-shadow 220ms ease, background-color 220ms ease, color 220ms ease, transform 380ms var(--ui-otpc-ease), opacity 260ms ease;
}
.ui-otpc__sep { flex: none; width: 8px; height: 1px; border-radius: 1px; background: var(--ui-otpc-faint); transition: opacity 200ms ease; }

/* Digits pop in \u2013 a small lift out of a blur, no bounce */
.ui-otpc__char { display: block; animation: ui-otpc-pop 280ms var(--ui-otpc-ease) both; }
.ui-otpc__slots[data-clearing] .ui-otpc__char { animation: ui-otpc-out 240ms ease both; animation-delay: calc((var(--n) - var(--i)) * 22ms) !important; }

/* One blue outline glides from cell to cell; its thin caret blinks softly in an empty cell */
.ui-otpc__ring {
  position: absolute;
  top: 0;
  left: 0;
  z-index: 1;
  display: grid;
  place-items: center;
  border-radius: calc(var(--size) * 0.2);
  box-shadow: 0 0 0 0.5px var(--ui-otpc-accent), 0 0 0 2px var(--ui-otpc-halo);
  opacity: 0;
  pointer-events: none;
  transition: transform 260ms var(--ui-otpc-ease), width 260ms var(--ui-otpc-ease), opacity 180ms ease, box-shadow 220ms ease;
}
.ui-otpc__ring[data-show] { opacity: 1; }
.ui-otpc__caret { width: 1px; height: 18px; max-height: 42%; border-radius: 1px; background: var(--ui-otpc-accent); opacity: 0; }
.ui-otpc__caret[data-show] { animation: ui-otpc-blink 1.1s ease-in-out infinite; }

/* The real input lies over the cells, invisible \u2013 it takes taps, keys, paste and SMS autofill */
.ui-otpc__input {
  position: absolute;
  inset: 0;
  z-index: 2;
  width: 100%;
  height: 100%;
  margin: 0;
  padding: 0;
  border: 0;
  outline: none;
  background: transparent;
  color: transparent;
  -webkit-text-fill-color: transparent;
  caret-color: transparent;
  font-size: 16px; /* iOS doesn't zoom into inputs of 16px and up */
  letter-spacing: -1em;
  cursor: text;
  appearance: none;
}
.ui-otpc__input::selection { background: transparent; }
.ui-otpc__input:-webkit-autofill { -webkit-box-shadow: 0 0 0 100px transparent inset; transition: background-color 9999s; }
.ui-otpc__input[readonly], .ui-otpc__input:disabled { cursor: default; }

/* Verifying: the digits turn gray and a lighter band passes over the cells, one after another */
.ui-otpc__box::after {
  content: "";
  position: absolute;
  inset: 0;
  background: linear-gradient(100deg, transparent 20%, var(--ui-otpc-shine) 50%, transparent 80%);
  transform: translateX(-120%);
  opacity: 0;
  pointer-events: none;
}
.ui-otpc[data-status="verifying"] .ui-otpc__box::after { opacity: 1; animation: ui-otpc-shimmer 1.3s ease-in-out infinite; animation-delay: calc(var(--i) * 70ms); }
.ui-otpc[data-status="verifying"] .ui-otpc__box { background: var(--ui-otpc-wash); box-shadow: 0 0 0 0.5px var(--ui-otpc-line); color: var(--ui-otpc-text); }

/* Error: no red strokes \u2013 the cells get a faint red fill and the digits turn red */
.ui-otpc[data-error] .ui-otpc__box { background: var(--ui-otpc-danger-tint); color: var(--ui-otpc-danger); }

/* Success: the cells slide together and fade while one frame morphs into the "Verified" chip */
.ui-otpc__pill {
  position: absolute;
  top: 50%;
  left: 50%;
  z-index: 1;
  display: grid;
  place-items: center;
  height: calc(var(--size) * 1.1);
  overflow: hidden;
  border-radius: calc(var(--size) * 0.2);
  background: var(--ui-otpc-card);
  box-shadow: var(--ui-otpc-shadow);
  opacity: 0;
  transform: translate(-50%, -50%);
  pointer-events: none;
  transition: width 300ms var(--ui-otpc-ease), background-color 300ms ease, opacity 160ms ease 140ms;
}
.ui-otpc__pill-inner {
  display: inline-flex;
  max-width: 100cqi; /* a long label shortens instead of leaving the field */
  align-items: center;
  gap: 6px;
  padding: 0 14px 0 12px;
  font-size: 13px;
  line-height: 20px;
  font-weight: 500;
  white-space: nowrap;
  color: var(--ui-otpc-ink);
  opacity: 0;
  transition: opacity 160ms ease;
}
.ui-otpc__pill-text { min-width: 0; overflow: hidden; text-overflow: ellipsis; }
.ui-otpc__check { width: 16px; height: 16px; flex: none; fill: none; stroke: var(--ui-otpc-success); stroke-width: 2; stroke-linecap: round; stroke-linejoin: round; }
.ui-otpc__check path { stroke-dasharray: 1; stroke-dashoffset: 1; transition: stroke-dashoffset 120ms ease; }
.ui-otpc[data-status="success"] .ui-otpc__box {
  transform: translateX(calc(((var(--n) - 1) / 2 - var(--i)) * (var(--size) + var(--ui-otpc-gap)))) scale(0.7);
  opacity: 0;
  transition: transform 340ms var(--ui-otpc-ease), opacity 220ms ease 120ms;
}
.ui-otpc[data-status="success"] .ui-otpc__sep { opacity: 0; }
.ui-otpc[data-status="success"] .ui-otpc__pill {
  background: var(--ui-otpc-success-tint);
  opacity: 1;
  transition: width 460ms var(--ui-otpc-ease) 220ms, background-color 300ms ease 300ms, opacity 160ms ease 120ms;
}
.ui-otpc[data-status="success"] .ui-otpc__pill-inner { opacity: 1; transition: opacity 240ms ease 460ms; }
.ui-otpc[data-status="success"] .ui-otpc__check path { stroke-dashoffset: 0; transition: stroke-dashoffset 380ms var(--ui-otpc-ease) 560ms; }

/* The error message grows in below, then folds away */
.ui-otpc__msg { display: grid; grid-template-rows: 0fr; width: 100%; transition: grid-template-rows 300ms var(--ui-otpc-ease); }
.ui-otpc__msg[data-show] { grid-template-rows: 1fr; }
.ui-otpc__msg-inner { min-height: 0; overflow: hidden; }
.ui-otpc__msg-text {
  margin: 0;
  overflow-wrap: anywhere;
  padding-top: 8px;
  font-size: 12px;
  line-height: 16px;
  text-wrap: balance;
  color: var(--ui-otpc-text);
  opacity: 0;
  transform: translateY(-4px);
  transition: opacity 200ms ease, transform 300ms var(--ui-otpc-ease);
}
.ui-otpc__msg[data-show] .ui-otpc__msg-text { opacity: 1; transform: none; transition-delay: 60ms; }
/* The icon sits inline, so a wrapped message stays centered with it */
.ui-otpc__alert { display: inline-block; width: 14px; height: 14px; margin-right: 6px; vertical-align: -3px; fill: none; stroke: var(--ui-otpc-danger); stroke-width: 1.7; stroke-linecap: round; }

/* Resend: a countdown that turns into a tab-style button */
.ui-otpc__resend {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 4px 8px;
  min-height: 28px;
  margin-top: 12px;
  font-size: 12px;
  line-height: 16px;
  font-variant-numeric: tabular-nums;
  color: var(--ui-otpc-muted);
  transition: opacity 220ms ease;
}
.ui-otpc[data-align="center"] .ui-otpc__resend { justify-content: center; }
.ui-otpc__resend[data-hidden] { opacity: 0; visibility: hidden; transition: opacity 220ms ease, visibility 0s 220ms; }
.ui-otpc__swap { display: inline-block; animation: ui-otpc-in 260ms var(--ui-otpc-ease) both; }
.ui-otpc__wait { color: var(--ui-otpc-text); }
.ui-otpc__time { display: inline-block; min-width: 3.4ch; text-align: left; color: var(--ui-otpc-ink); }
.ui-otpc__resend-btn {
  position: relative;
  padding: 4px 10px;
  border-radius: calc(var(--aui-radius-sm, 5px) + 1px);
  box-shadow: inset 0 0 0 0.5px var(--ui-otpc-line);
  font-size: 13px;
  line-height: 20px;
  font-weight: 500;
  color: var(--ui-otpc-text);
  transition: background-color 160ms ease, color 160ms ease;
}
.ui-otpc__resend-btn:hover { background: var(--ui-otpc-wash); color: var(--ui-otpc-ink); }
.ui-otpc__resend-btn:active { background: var(--ui-otpc-fill); }
.ui-otpc__resend-btn:focus-visible { outline: 2px solid var(--ui-otpc-focus); outline-offset: 2px; }
.ui-otpc__resend-btn:disabled { color: var(--aui-placeholder, var(--ui-otpc-faint)); background: none; cursor: default; }
.ui-otpc__live { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }

@keyframes ui-otpc-pop { from { opacity: 0; transform: translateY(4px) scale(0.7); filter: blur(3px); } to { opacity: 1; transform: none; filter: none; } }
@keyframes ui-otpc-out { to { opacity: 0; transform: translateY(-4px) scale(0.8); filter: blur(2px); } }
@keyframes ui-otpc-blink { 0%, 100% { opacity: 1; } 50% { opacity: 0; } }
@keyframes ui-otpc-shimmer { 0% { transform: translateX(-120%); } 55%, 100% { transform: translateX(120%); } }
@keyframes ui-otpc-in { from { opacity: 0; transform: translateY(3px); filter: blur(2px); } to { opacity: 1; transform: none; filter: none; } }

/* Narrow containers (phones): tighter gaps, the question before "Resend" drops first */
@container (max-width: 340px) {
  .ui-otpc__slots { --ui-otpc-gap: 6px; }
  .ui-otpc__sep { width: 6px; }
}
@container (max-width: 250px) {
  .ui-otpc__resend-q { display: none; }
}
/* Touch screens: a taller Resend button */
@media (hover: none) and (pointer: coarse) {
  .ui-otpc__resend-btn { padding: 7px 12px; }
}
@media (prefers-reduced-motion: reduce) {
  .ui-otpc *, .ui-otpc *::before, .ui-otpc *::after { animation: none !important; transition: none !important; }
  .ui-otpc__caret[data-show] { opacity: 1; }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-otpc {
  --ui-otpc-card: var(--aui-surface, #1c1c1e);
  --ui-otpc-ink: var(--aui-ink, rgba(255, 255, 255, 0.9));
  --ui-otpc-strong: #ffffff;
  --ui-otpc-text: var(--aui-muted, rgba(255, 255, 255, 0.62));
  --ui-otpc-muted: var(--aui-muted, rgba(255, 255, 255, 0.46));
  --ui-otpc-faint: rgba(255, 255, 255, 0.3);
  --ui-otpc-icon: rgba(255, 255, 255, 0.5);
  --ui-otpc-line: var(--aui-border, rgba(255, 255, 255, 0.1));
  --ui-otpc-fill: rgba(255, 255, 255, 0.08);
  --ui-otpc-wash: var(--aui-subtle, rgba(255, 255, 255, 0.03));
  --ui-otpc-shine: rgba(255, 255, 255, 0.1);
  --ui-otpc-accent: var(--aui-blue, #4fb0fe);
  --ui-otpc-focus: var(--aui-focus, rgba(77, 141, 255, 0.8));
  --ui-otpc-halo: rgba(77, 141, 255, 0.5);
  --ui-otpc-danger: var(--aui-red, #ff6b5f);
  --ui-otpc-success: var(--aui-green, #5fc88a);
  --ui-otpc-danger-tint: color-mix(in srgb, var(--aui-red, #ff6b5f) 14%, transparent);
  --ui-otpc-success-tint: color-mix(in srgb, var(--aui-green, #7dcf9f) 14%, transparent);
  --ui-otpc-lift: 0 1px 2px 0 rgba(0, 0, 0, 0.4);
}
`;var Nm=N(D(),1);function Tu(){return(0,Nm.jsx)(Tm,{length:6,separator:!0})}var Cm=N(de(),1);var ha=N(de(),1),Be=N(D(),1),Ti=new Intl.NumberFormat("en-US");function Mm({page:e,onPageChange:t,total:a,pageSize:i=20,pageCount:n,pageSizes:r,onPageSizeChange:o,siblings:c=1,compact:l=!1,disabled:u=!1,className:d,"aria-label":g="Pagination",ref:s,...p}){let _=(0,ha.useId)(),x=Math.max(1,Math.floor(i)||1),E=a!=null&&Number.isFinite(a)?Math.max(0,Math.floor(a)):null,f=Math.max(1,E!=null?Math.ceil(E/x):Math.floor(n??1)||1),m=Math.min(f,Math.max(1,Math.floor(e)||1)),h=Math.max(0,Math.floor(c)||0),v=(0,ha.useRef)(null),[S,R]=(0,ha.useState)(!1),b=(0,ha.useRef)(0),M=`${f}|${h}|${l}`,[w,k]=(0,ha.useState)(M);w!==M&&(k(M),R(!1)),(0,ha.useLayoutEffect)(()=>{let A=v.current;!A||S||l||A.scrollWidth>A.clientWidth+1&&(b.current=A.clientWidth,R(!0))}),(0,ha.useEffect)(()=>{let A=v.current;if(!A||typeof ResizeObserver>"u")return;let H=new ResizeObserver(()=>{A.clientWidth>b.current+1&&R(!1)});return H.observe(A),()=>H.disconnect()},[]);let z=(0,ha.useRef)(!1);(0,ha.useLayoutEffect)(()=>{z.current&&(z.current=!1,v.current?.querySelector(`[data-page="${m}"]`)?.focus({preventScroll:!0}))},[m]);let y=(A,H=!1)=>{if(u)return;let L=Math.min(f,Math.max(1,A));L!==m&&(z.current=H&&!!v.current?.contains(document.activeElement),t(L))},T=E===0?0:(m-1)*x+1,K=E==null?0:Math.min(m*x,E),G=!l&&!S,C=r?.length?[...new Set([...r,x])].filter(A=>A>0).sort((A,H)=>A-H):null;return(0,Be.jsxs)("nav",{...p,ref:A=>{v.current=A,typeof s=="function"?s(A):s&&(s.current=A)},"aria-label":g,className:["ui-pgnc",d].filter(Boolean).join(" "),"data-disabled":u||void 0,style:{...p.style,"--ui-pgnc-digits":Ti.format(f).length},children:[(0,Be.jsx)("style",{href:"ui-pagination-clean",precedence:"default",children:Jy}),(0,Be.jsxs)("div",{className:"ui-pgnc__info",children:[C&&(0,Be.jsxs)("label",{className:"ui-pgnc__size",children:[(0,Be.jsx)("span",{className:"ui-pgnc__size-label",children:"Rows per page"}),(0,Be.jsxs)("span",{className:"ui-pgnc__select",children:[(0,Be.jsx)("select",{id:`${_}-size`,value:x,disabled:u,onChange:A=>{let H=Number(A.target.value);o?.(H);let L=Math.floor((m-1)*x/H)+1;L!==m&&t(L)},children:C.map(A=>(0,Be.jsx)("option",{value:A,children:Ti.format(A)},A))}),(0,Be.jsx)(Wy,{})]})]}),(0,Be.jsx)("span",{className:"ui-pgnc__range","aria-live":"polite","aria-atomic":"true",children:E!=null?E===0?"0 of 0":(0,Be.jsxs)(Be.Fragment,{children:[Ti.format(T),"\u2013",Ti.format(K)," ",(0,Be.jsx)("span",{className:"ui-pgnc__of",children:"of"})," ",Ti.format(E)]}):(0,Be.jsxs)(Be.Fragment,{children:["Page ",Ti.format(m)," ",(0,Be.jsx)("span",{className:"ui-pgnc__of",children:"of"})," ",Ti.format(f)]})})]}),(0,Be.jsxs)("ul",{className:"ui-pgnc__pages",children:[(0,Be.jsx)("li",{children:(0,Be.jsx)("button",{type:"button",className:"ui-pgnc__step","aria-label":"Previous page","aria-disabled":u||m<=1||void 0,onClick:()=>y(m-1),children:(0,Be.jsx)(zm,{dir:"left"})})}),G&&Iy(m,f,h).map((A,H)=>A===0?(0,Be.jsx)("li",{className:"ui-pgnc__gap","aria-hidden":"true",children:"\u2026"},H):(0,Be.jsx)("li",{children:(0,Be.jsx)("button",{type:"button",className:"ui-pgnc__num","data-page":A,"aria-label":`Page ${Ti.format(A)}`,"aria-current":A===m?"page":void 0,"aria-disabled":u||void 0,onClick:()=>y(A,!0),children:Ti.format(A)})},H)),(0,Be.jsx)("li",{children:(0,Be.jsx)("button",{type:"button",className:"ui-pgnc__step","aria-label":"Next page","aria-disabled":u||m>=f||void 0,onClick:()=>y(m+1),children:(0,Be.jsx)(zm,{dir:"right"})})})]})]})}function Iy(e,t,a){let i=2*a+5,n=(r,o)=>Array.from({length:o-r+1},(c,l)=>r+l);return t<=i?n(1,t):e-a<=3?[...n(1,i-2),0,t]:e+a>=t-2?[1,0,...n(t-(i-3),t)]:[1,0,...n(e-a,e+a),0,t]}function zm({dir:e}){return(0,Be.jsx)("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round",strokeLinejoin:"round",focusable:"false","aria-hidden":"true",children:(0,Be.jsx)("path",{d:e==="left"?"M15 6s-6 4.42-6 6 6 6 6 6":"M9 6s6 4.42 6 6-6 6-6 6"})})}function Wy(){return(0,Be.jsx)("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round",strokeLinejoin:"round",focusable:"false","aria-hidden":"true",children:(0,Be.jsx)("path",{d:"M18 9s-4.42 6-6 6-6-6-6-6"})})}var Jy=`
/* Colors as variables \u2013 override them on .ui-pgnc (see Theming in the docs) */
.ui-pgnc {
  --ui-pgnc-ink: var(--aui-ink, rgba(0, 0, 0, 0.88));
  --ui-pgnc-text: rgba(0, 0, 0, 0.61);
  --ui-pgnc-muted: var(--aui-muted, rgba(0, 0, 0, 0.45));
  --ui-pgnc-faint: var(--aui-placeholder, rgba(0, 0, 0, 0.27));
  --ui-pgnc-wash: rgba(0, 0, 0, 0.04);
  --ui-pgnc-active: var(--aui-subtle, rgba(0, 0, 0, 0.06));
  --ui-pgnc-surface: var(--aui-surface, #ffffff);
  --ui-pgnc-shadow: 0 0 0 0.5px var(--aui-border, rgba(0, 0, 0, 0.06)), 0 1px 1px -1px rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.05);
  --ui-pgnc-shadow-hover: 0 0 0 0.5px var(--aui-border-strong, rgba(0, 0, 0, 0.1)), 0 2px 6px -1px rgba(0, 0, 0, 0.08), 0 1px 2px 0 rgba(0, 0, 0, 0.05);
  --ui-pgnc-focus: var(--aui-focus, rgba(0, 96, 226, 0.7));
  --ui-pgnc-radius: var(--aui-radius, 6px);
  --ui-pgnc-h: 28px;

  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 8px 16px;
  min-width: 0;
  font-family: var(--aui-font, "Inter", "InterVariable", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif);
  font-size: 13px;
  line-height: 20px;
  font-weight: 400;
  font-variant-numeric: tabular-nums;
  color: var(--ui-pgnc-muted);
  white-space: nowrap;
  -webkit-font-smoothing: antialiased;
}
.ui-pgnc *, .ui-pgnc *::before, .ui-pgnc *::after { box-sizing: border-box; }
.ui-pgnc svg { display: block; flex: none; }

.ui-pgnc__info { display: flex; align-items: center; gap: 16px; min-width: 0; }
.ui-pgnc__range { color: var(--ui-pgnc-text); }
.ui-pgnc__of { color: var(--ui-pgnc-muted); }

/* Rows per page: a quiet label and a small white field \u2013 the browser's own list opens from it */
.ui-pgnc__size { display: inline-flex; align-items: center; gap: 8px; cursor: default; }
.ui-pgnc__select { position: relative; display: inline-flex; align-items: center; }
.ui-pgnc__select > select {
  appearance: none;
  height: var(--ui-pgnc-h);
  margin: 0;
  padding: 0 26px 0 10px;
  border: 0;
  border-radius: var(--ui-pgnc-radius);
  background: var(--ui-pgnc-surface);
  box-shadow: var(--ui-pgnc-shadow);
  font: inherit;
  font-weight: 500;
  color: var(--ui-pgnc-ink);
  cursor: pointer;
  transition: box-shadow 140ms ease;
}
.ui-pgnc__select > select:hover:not(:disabled) { box-shadow: var(--ui-pgnc-shadow-hover); }
.ui-pgnc__select > svg { position: absolute; right: 8px; width: 12px; height: 12px; color: var(--ui-pgnc-muted); pointer-events: none; }
.ui-pgnc__select > select:dir(rtl) { padding: 0 10px 0 26px; }
.ui-pgnc__select > select:dir(rtl) + svg { right: auto; left: 8px; }

/* The arrows and the numbers: one row, every number as wide as the longest */
.ui-pgnc__pages { display: flex; align-items: center; gap: 2px; margin: 0 0 0 auto; padding: 0; list-style: none; }
.ui-pgnc__pages > li { display: flex; }
.ui-pgnc__num,
.ui-pgnc__step {
  position: relative;
  display: inline-grid;
  place-items: center;
  height: var(--ui-pgnc-h);
  margin: 0;
  padding: 0;
  border: 0;
  border-radius: var(--ui-pgnc-radius);
  background: none;
  font: inherit;
  color: var(--ui-pgnc-text);
  cursor: pointer;
  user-select: none;
  -webkit-tap-highlight-color: transparent;
  transition: background-color 120ms ease, color 120ms ease;
}
.ui-pgnc__num { min-width: max(var(--ui-pgnc-h), calc(var(--ui-pgnc-digits, 1) * 1ch + 14px)); padding: 0 7px; }
.ui-pgnc__step { width: var(--ui-pgnc-h); color: var(--ui-pgnc-muted); }
.ui-pgnc__step > svg { width: 14px; height: 14px; }
.ui-pgnc__step > svg:dir(rtl) { transform: scaleX(-1); }
.ui-pgnc__num:hover:not([aria-disabled]),
.ui-pgnc__step:hover:not([aria-disabled]) { background: var(--ui-pgnc-wash); color: var(--ui-pgnc-ink); }
/* The page you're on: a gray fill, like an active tab */
.ui-pgnc__num[aria-current="page"],
.ui-pgnc__num[aria-current="page"]:hover { background: var(--ui-pgnc-active); color: var(--ui-pgnc-ink); font-weight: 500; cursor: default; }
.ui-pgnc__step[aria-disabled] { opacity: 0.4; cursor: default; }
.ui-pgnc__num:focus-visible,
.ui-pgnc__step:focus-visible,
.ui-pgnc__select > select:focus-visible { outline: 2px solid var(--ui-pgnc-focus); outline-offset: 2px; }
.ui-pgnc__select > select:focus:not(:focus-visible) { outline: none; }
.ui-pgnc__gap { display: grid; place-items: center; min-width: 20px; height: var(--ui-pgnc-h); color: var(--ui-pgnc-faint); user-select: none; }

/* While rows load: everything stays, nothing can be pressed */
.ui-pgnc[data-disabled] .ui-pgnc__pages,
.ui-pgnc[data-disabled] .ui-pgnc__size { opacity: 0.5; }
.ui-pgnc[data-disabled] button { cursor: default; }
.ui-pgnc[data-disabled] .ui-pgnc__num[aria-current="page"] { background: var(--ui-pgnc-active); }

/* Touch screens: every number and arrow a finger can hit */
@media (pointer: coarse) {
  .ui-pgnc { --ui-pgnc-h: 36px; font-size: 15px; }
}

@media (prefers-reduced-motion: reduce) {
  .ui-pgnc__num, .ui-pgnc__step, .ui-pgnc__select > select { transition-duration: 1ms; }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-pgnc {
  --ui-pgnc-ink: var(--aui-ink, rgba(255, 255, 255, 0.9));
  --ui-pgnc-text: rgba(255, 255, 255, 0.62);
  --ui-pgnc-muted: var(--aui-muted, rgba(255, 255, 255, 0.45));
  --ui-pgnc-faint: var(--aui-placeholder, rgba(255, 255, 255, 0.28));
  --ui-pgnc-wash: rgba(255, 255, 255, 0.06);
  --ui-pgnc-active: var(--aui-subtle, rgba(255, 255, 255, 0.09));
  --ui-pgnc-surface: var(--aui-surface, #1b1b1e);
  --ui-pgnc-shadow: 0 0 0 0.5px var(--aui-border, rgba(255, 255, 255, 0.1)), 0 1px 2px rgba(0, 0, 0, 0.4);
  --ui-pgnc-shadow-hover: 0 0 0 0.5px var(--aui-border-strong, rgba(255, 255, 255, 0.16)), 0 2px 6px rgba(0, 0, 0, 0.4);
  --ui-pgnc-focus: var(--aui-focus, rgba(77, 141, 255, 0.8));
  color-scheme: dark;
}
`;var Rm=N(D(),1);function Nu(){let[e,t]=(0,Cm.useState)(1);return(0,Rm.jsx)(Mm,{page:e,onPageChange:t,total:120,pageSize:20})}var Lm=N(de(),1);var ci=N(de(),1),jn=N(D(),1);function Dm({open:e,onClose:t,children:a,side:i="bottom",align:n="start",offset:r=6,anchor:o,title:c,description:l,width:u,focusOnOpen:d=!0,unstyled:g,className:s,style:p,role:_="dialog",ref:x,...E}){let f=(0,ci.useId)(),m=`${f}-title`,h=`${f}-desc`,v=(0,ci.useRef)(null),S=(0,ci.useRef)(t);S.current=t;let R=(0,ci.useRef)(!e);e||(R.current=!0);let b=()=>o?.current??v.current?.parentElement??null,M=k=>!!k&&(!!v.current?.contains(k)||!!b()?.contains(k));if((0,ci.useLayoutEffect)(()=>{let k=v.current;if(!e||!k)return;t5(k);let z=()=>{let T=b();T&&i5(k,T.getBoundingClientRect(),i,n,r)};z(),window.addEventListener("resize",z),window.addEventListener("scroll",z,!0);let y=typeof ResizeObserver>"u"?null:new ResizeObserver(z);return y?.observe(k),()=>{window.removeEventListener("resize",z),window.removeEventListener("scroll",z,!0),y?.disconnect(),a5(k)}},[e,i,n,r]),(0,ci.useEffect)(()=>{let k=v.current;if(!e||!k)return;d&&R.current&&!k.contains(document.activeElement)&&(Fy(k)??k).focus({preventScroll:!0});let z=Am(b(),k),y=k.contains(document.activeElement),T=()=>y=!0,K=G=>y=!!G.relatedTarget&&k.contains(G.relatedTarget);return k.addEventListener("focusin",T),k.addEventListener("focusout",K),()=>{k.removeEventListener("focusin",T),k.removeEventListener("focusout",K),y&&e5(z)}},[e]),(0,ci.useEffect)(()=>{if(!e)return;let k=T=>{M(T.target)||S.current()},z=T=>{if(T.key!=="Escape"||T.defaultPrevented)return;let K=T.target?.closest?.("[popover]");if(K&&K!==v.current&&v.current?.contains(K))return;T.preventDefault(),T.stopPropagation();let G=M(document.activeElement),C=Am(b(),v.current);S.current(),G&&C?.focus({preventScroll:!0})},y=T=>{let K=T.relatedTarget;M(T.target)&&K&&!M(K)&&S.current()};return document.addEventListener("pointerdown",k,!0),window.addEventListener("keydown",z,!0),document.addEventListener("focusout",y),()=>{document.removeEventListener("pointerdown",k,!0),window.removeEventListener("keydown",z,!0),document.removeEventListener("focusout",y)}},[e]),!e)return null;let w=yr(c)||yr(l);return(0,jn.jsxs)("div",{...E,ref:k=>{v.current=k,typeof x=="function"?x(k):x&&(x.current=k)},className:["ui-popc",s].filter(Boolean).join(" "),"data-unstyled":g||void 0,role:_,"aria-labelledby":yr(c)?m:E["aria-labelledby"],"aria-describedby":yr(l)?h:E["aria-describedby"],tabIndex:-1,popover:"manual","data-side":i,"data-align":n,style:u!=null?{...p,width:u,maxWidth:"calc(100vw - 16px)"}:p,children:[(0,jn.jsx)("style",{href:"ui-popover-clean",precedence:"default",children:n5}),w&&(0,jn.jsxs)("div",{className:"ui-popc__head",children:[yr(c)&&(0,jn.jsx)("p",{className:"ui-popc__title",id:m,children:c}),yr(l)&&(0,jn.jsx)("p",{className:"ui-popc__desc",id:h,children:l})]}),a]})}var yr=e=>e!=null&&typeof e!="boolean"&&e!=="",Fy=e=>[...e.querySelectorAll("input, textarea, select, button, [href], [tabindex]")].find(t=>t.tabIndex>=0&&!t.disabled&&t.getClientRects().length>0);function Am(e,t){if(!e)return null;if(e.matches("button, [href], input, [tabindex]"))return e;for(let a of e.querySelectorAll("button, [href], input, [tabindex]"))if(!t?.contains(a))return a;return null}var e5=e=>window.setTimeout(()=>{let t=document.activeElement;e?.isConnected&&(!t||t===document.body)&&e.focus({preventScroll:!0})});function t5(e){"showPopover"in e&&!e.matches(":popover-open")&&e.showPopover()}function a5(e){"hidePopover"in e&&e.isConnected&&e.matches(":popover-open")&&e.hidePopover()}function i5(e,t,a,i,n){let o=document.documentElement.clientWidth||window.innerWidth,c=window.innerHeight;e.style.maxHeight="";let l=e.offsetWidth,u=e.offsetHeight,d={bottom:c-t.bottom-n-8,top:t.top-n-8,right:o-t.right-n-8,left:t.left-n-8},g={top:"bottom",bottom:"top",left:"right",right:"left"},s=a,p=i;d[s]<(s==="top"||s==="bottom"?u:l)&&d[g[s]]>d[s]&&(s=g[s]),(s==="left"||s==="right")&&d[s]<l&&(s=d.bottom>=d.top?"bottom":"top");let _,x;if(s==="top"||s==="bottom"){let E=Math.min(u,Math.max(120,d[s]));_=s==="bottom"?t.bottom+n:t.top-n-E,x=p==="start"?t.left:p==="end"?t.right-l:t.left+t.width/2-l/2,p==="start"&&x+l>o-8&&t.right-l>=8?(p="end",x=t.right-l):p==="end"&&x<8&&t.left+l<=o-8&&(p="start",x=t.left),x=Math.min(Math.max(8,x),o-8-l),u>E&&(e.style.maxHeight=`${E}px`)}else x=s==="right"?t.right+n:t.left-n-l,_=p==="start"?t.top:p==="end"?t.bottom-u:t.top+t.height/2-u/2,p==="start"&&_+u>c-8&&t.bottom-u>=8?(p="end",_=t.bottom-u):p==="end"&&_<8&&t.top+u<=c-8&&(p="start",_=t.top),_=Math.min(Math.max(8,_),Math.max(8,c-8-u)),u>c-16&&(e.style.maxHeight=`${c-16}px`);e.style.top=`${Math.round(_)}px`,e.style.left=`${Math.round(x)}px`,e.dataset.side=s,e.dataset.align=p}var n5=`
/* Colors and motion as variables \u2013 override them on .ui-popc (see Theming in the docs) */
.ui-popc {
  --ui-popc-surface: var(--aui-overlay, var(--aui-surface, #ffffff));
  --ui-popc-strong: var(--aui-ink, #000000);
  --ui-popc-ink: var(--aui-ink, rgba(0, 0, 0, 0.88));
  --ui-popc-muted: var(--aui-muted, rgba(0, 0, 0, 0.45));
  --ui-popc-shadow: var(--aui-shadow-popover, 0 0 0 0.5px var(--aui-border-strong, rgba(0, 0, 0, 0.1)), 0 12px 32px -8px rgba(0, 0, 0, 0.16));
  --ui-popc-ease: var(--aui-ease, cubic-bezier(0.22, 1, 0.36, 1));

  /* A white card in the top layer: a 0.5px edge and a soft drop */
  position: fixed;
  inset: auto;
  z-index: 1000;
  display: block;
  box-sizing: border-box;
  max-height: calc(100vh - 16px);
  margin: 0;
  border: 0;
  transform-origin: top left;
  animation: ui-popc-in 220ms var(--ui-popc-ease) both;
  max-width: calc(100vw - 16px);
}
/* Unstyled: the browser's popover look switched off at no weight, so any class of yours wins */
:where(.ui-popc) { padding: 0; background: none; color: inherit; overflow: visible; }
/* The card itself \u2013 left out with unstyled, so your own classes draw it */
.ui-popc:not([data-unstyled]) {
  /* Fits its content up to 360px \u2013 a long URL or name wraps instead of stretching it; the width prop lifts the cap */
  max-width: min(360px, calc(100vw - 16px));
  padding: 14px;
  border-radius: calc(var(--aui-radius-lg, 10px) + 2px);
  background: var(--ui-popc-surface);
  box-shadow: var(--ui-popc-shadow);
  color: var(--ui-popc-ink);
  font-family: var(--aui-font, "Inter", "InterVariable", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif);
  font-size: 13px;
  line-height: 20px;
  font-weight: 400;
  text-align: start;
  overflow: auto;
  overscroll-behavior: contain;
  -webkit-font-smoothing: antialiased;
}
.ui-popc::backdrop { display: none; }
.ui-popc:focus { outline: none; }
.ui-popc *, .ui-popc *::before, .ui-popc *::after { box-sizing: border-box; }

/* It grows out of the side and edge it is attached to */
.ui-popc[data-align="end"] { transform-origin: top right; }
.ui-popc[data-align="center"] { transform-origin: top center; }
.ui-popc[data-side="top"] { transform-origin: bottom left; animation-name: ui-popc-in-up; }
.ui-popc[data-side="top"][data-align="end"] { transform-origin: bottom right; }
.ui-popc[data-side="top"][data-align="center"] { transform-origin: bottom center; }
.ui-popc[data-side="right"] { transform-origin: top left; animation-name: ui-popc-in-right; }
.ui-popc[data-side="right"][data-align="end"] { transform-origin: bottom left; }
.ui-popc[data-side="right"][data-align="center"] { transform-origin: center left; }
.ui-popc[data-side="left"] { transform-origin: top right; animation-name: ui-popc-in-left; }
.ui-popc[data-side="left"][data-align="end"] { transform-origin: bottom right; }
.ui-popc[data-side="left"][data-align="center"] { transform-origin: center right; }

.ui-popc__head { display: grid; gap: 2px; min-width: 0; }
.ui-popc__head:not(:last-child) { margin-bottom: 12px; }
.ui-popc__title { margin: 0; font-weight: 500; color: var(--ui-popc-strong); overflow-wrap: anywhere; }
.ui-popc__desc { margin: 0; font-size: 12px; line-height: 16px; color: var(--ui-popc-muted); overflow-wrap: anywhere; }

@keyframes ui-popc-in { from { opacity: 0; transform: scale(0.96) translateY(-4px); } }
@keyframes ui-popc-in-up { from { opacity: 0; transform: scale(0.96) translateY(4px); } }
@keyframes ui-popc-in-right { from { opacity: 0; transform: scale(0.96) translateX(-4px); } }
@keyframes ui-popc-in-left { from { opacity: 0; transform: scale(0.96) translateX(4px); } }

/* Touch screens: 15px text, so it reads like the rest of a phone UI */
@media (pointer: coarse) {
  .ui-popc { padding: 16px; font-size: 15px; line-height: 22px; }
  .ui-popc__desc { font-size: 13px; line-height: 18px; }
}

@media (prefers-reduced-motion: reduce) {
  .ui-popc { animation-duration: 1ms; }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-popc {
  --ui-popc-surface: var(--aui-overlay, var(--aui-surface, #1b1b1e));
  --ui-popc-strong: var(--aui-ink, #ffffff);
  --ui-popc-ink: var(--aui-ink, rgba(255, 255, 255, 0.9));
  --ui-popc-muted: var(--aui-muted, rgba(255, 255, 255, 0.46));
  --ui-popc-shadow: var(--aui-shadow-popover, 0 0 0 0.5px var(--aui-border-strong, rgba(255, 255, 255, 0.14)), 0 12px 32px -8px rgba(0, 0, 0, 0.6));
  color-scheme: dark;
}
`;var wr=N(D(),1);function zu(){let[e,t]=(0,Lm.useState)(!1);return(0,wr.jsxs)("div",{children:[(0,wr.jsx)(ga,{variant:"secondary","aria-expanded":e,onClick:()=>t(!e),children:"Buka pengaturan"}),(0,wr.jsx)(Dm,{open:e,onClose:()=>t(!1),title:"Pengaturan tampilan",children:(0,wr.jsx)(Ac,{label:"Tampilkan status",defaultChecked:!0})})]})}var qm=N(de(),1);var Fi=N(de(),1),se=N(D(),1),Hm=new Intl.NumberFormat("en"),Om=e=>typeof e=="number"&&Number.isFinite(e)?e:0;function Bm({name:e,email:t,avatar:a,items:i=u5,setup:n,className:r}){let o=(0,Fi.useRef)(null),c=(Array.isArray(i)?i:[]).filter(x=>!!x&&typeof x=="object"),[l,u]=(0,Fi.useState)(!1),d=typeof e=="string"?e.trim():"",[g,s]=(0,Fi.useState)(!1),p=(0,Fi.useRef)(null);(0,Fi.useEffect)(()=>{let x=p.current;if(!x)return;let E=new IntersectionObserver(([f])=>f.isIntersecting&&(s(!0),E.disconnect()),{threshold:.3});return E.observe(x),()=>E.disconnect()},[]);let _=x=>{let E=[...o.current?.querySelectorAll("button")??[]],f=E.indexOf(document.activeElement),m=x.key==="ArrowDown"?(f+1)%E.length:x.key==="ArrowUp"?(f-1+E.length)%E.length:x.key==="Home"?0:x.key==="End"?E.length-1:null;m!==null&&(x.preventDefault(),E[m]?.focus())};return(0,se.jsxs)(se.Fragment,{children:[(0,se.jsx)("style",{href:"ui-profile-menu-clean",precedence:"default",children:d5}),(0,se.jsx)("section",{ref:p,className:["ui-pmc",r].filter(Boolean).join(" "),"data-filled":g||void 0,children:(0,se.jsxs)("div",{className:"ui-pmc__card",children:[(0,se.jsxs)("header",{className:"ui-pmc__user",children:[(0,se.jsx)("span",{className:"ui-pmc__avatar",onErrorCapture:()=>u(!0),children:a&&!l?a:(0,se.jsx)(l5,{})}),(0,se.jsxs)("span",{className:"ui-pmc__who",children:[d&&(0,se.jsx)("span",{className:"ui-pmc__name",dir:"auto",title:d,children:d}),(0,se.jsx)("span",{className:"ui-pmc__email",dir:"auto",title:t,children:t})]})]}),(0,se.jsx)("div",{ref:o,className:"ui-pmc__items",role:"menu","aria-label":"Account",onKeyDown:_,children:c.map((x,E)=>(0,se.jsxs)("button",{type:"button",role:"menuitem",className:"ui-pmc__item",onClick:x.onSelect,children:[(0,se.jsx)("span",{className:"ui-pmc__icon",children:x.icon}),(0,se.jsx)("span",{className:"ui-pmc__label",dir:"auto",title:x.label,children:x.label}),x.badge&&(0,se.jsx)("span",{className:"ui-pmc__badge",dir:"auto",title:x.badge,children:x.badge})]},`${x.id}-${E}`))}),n&&(0,se.jsx)(r5,{...n})]})})]})}function r5({done:e,total:t,next:a,onContinue:i}){let n=Math.max(0,Om(t)),r=Math.min(n,Math.max(0,Om(e))),o=n>0?r/n:0,c=Math.round(o*100),l=a&&r<n;return(0,se.jsxs)("div",{className:"ui-pmc__setup",children:[(0,se.jsxs)("div",{className:"ui-pmc__setup-head",children:[(0,se.jsx)("span",{className:"ui-pmc__setup-title",children:"Profile setup"}),(0,se.jsxs)("span",{className:"ui-pmc__setup-count",children:[Hm.format(r),"/",Hm.format(n)]})]}),(0,se.jsx)("span",{className:"ui-pmc__track",role:"progressbar","aria-label":"Profile setup","aria-valuemin":0,"aria-valuemax":100,"aria-valuenow":c,children:(0,se.jsx)("span",{className:"ui-pmc__fill",style:{transform:`scaleX(${o})`}})}),l&&(0,se.jsxs)("button",{type:"button",className:"ui-pmc__next",onClick:i,children:[(0,se.jsxs)("span",{className:"ui-pmc__next-label",dir:"auto",title:a,children:[(0,se.jsx)("span",{className:"ui-pmc__next-hint",children:"Next:"})," ",a]}),(0,se.jsx)(s5,{})]})]})}var Eo=({children:e})=>(0,se.jsx)("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.1",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:e}),Mu=()=>(0,se.jsxs)(Eo,{children:[(0,se.jsx)("path",{d:"M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"}),(0,se.jsx)("circle",{cx:"12",cy:"12",r:"3"})]}),Um=()=>(0,se.jsx)(Eo,{children:(0,se.jsx)("path",{d:"m5 8 6 6M4 14l6-6 2-3M2 5h12M7 2h1M22 22l-5-10-5 10M14 18h6"})}),o5=()=>(0,se.jsxs)(Eo,{children:[(0,se.jsx)("path",{d:"M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"}),(0,se.jsx)("path",{d:"M14 2v4a2 2 0 0 0 2 2h4M16 13H8M16 17H8M10 9H8"})]}),c5=()=>(0,se.jsxs)(Eo,{children:[(0,se.jsx)("rect",{x:"3",y:"3",width:"7",height:"7",rx:"1.5"}),(0,se.jsx)("rect",{x:"3",y:"14",width:"7",height:"7",rx:"1.5"}),(0,se.jsx)("rect",{x:"14",y:"14",width:"7",height:"7",rx:"1.5"}),(0,se.jsx)("path",{d:"M17.5 3v7M14 6.5h7"})]}),Cu=()=>(0,se.jsx)(Eo,{children:(0,se.jsx)("path",{d:"M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9"})}),l5=()=>(0,se.jsxs)("svg",{viewBox:"0 0 40 40","aria-hidden":"true",children:[(0,se.jsx)("circle",{cx:"20",cy:"20",r:"20",fill:"currentColor",opacity:"0.1"}),(0,se.jsx)("circle",{cx:"20",cy:"16",r:"4.75",fill:"currentColor"}),(0,se.jsx)("path",{d:"M11.5 28.25c.9-4 4.3-6.75 8.5-6.75s7.6 2.75 8.5 6.75c.15.7-.4 1.25-1.1 1.25H12.6c-.7 0-1.25-.55-1.1-1.25Z",fill:"currentColor"})]}),s5=()=>(0,se.jsx)("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.1",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:(0,se.jsx)("path",{d:"M5 12h14M13 6l6 6-6 6"})}),u5=[{id:"settings",label:"Settings",icon:(0,se.jsx)(Mu,{})},{id:"docs",label:"Docs",icon:(0,se.jsx)(o5,{})},{id:"apps",label:"Apps",icon:(0,se.jsx)(c5,{}),badge:"New"},{id:"logout",label:"Logout",icon:(0,se.jsx)(Cu,{})}],d5=`
/* Colors and motion as variables \u2013 override them on .ui-pmc */
.ui-pmc {
  --ui-pmc-card: var(--aui-overlay, #ffffff);
  --ui-pmc-strong: var(--aui-ink, #000000);
  --ui-pmc-ink: var(--aui-ink, rgba(0, 0, 0, 0.88));
  --ui-pmc-text: var(--aui-muted, rgba(0, 0, 0, 0.61));
  --ui-pmc-muted: var(--aui-muted, rgba(0, 0, 0, 0.45));
  --ui-pmc-faint: var(--aui-placeholder, rgba(0, 0, 0, 0.27));
  --ui-pmc-icon: var(--aui-muted, rgba(0, 0, 0, 0.447));
  --ui-pmc-line: var(--aui-border, rgba(0, 0, 0, 0.06));
  --ui-pmc-wash: var(--aui-subtle, rgba(0, 0, 0, 0.03));
  --ui-pmc-hover: var(--aui-subtle, rgba(0, 0, 0, 0.06));
  --ui-pmc-track: rgba(0, 0, 0, 0.06);
  --ui-pmc-accent: rgba(0, 96, 226, 0.765);
  --ui-pmc-focus: var(--aui-focus, rgba(0, 96, 226, 0.7));
  --ui-pmc-badge: #e12a1d;
  --ui-pmc-badge-wash: color-mix(in srgb, var(--aui-red, #f04438) 8%, transparent);
  /* Strokes are shadows: a 0.5px hairline plus a soft lift, like a popover */
  --ui-pmc-shadow: var(--aui-shadow-popover, 0 0 0 0.5px rgba(0, 0, 0, 0.08), 0 12px 28px -10px rgba(0, 0, 0, 0.16), 0 1px 2px 0 rgba(0, 0, 0, 0.05));
  --ui-pmc-ease: var(--aui-ease, cubic-bezier(0.22, 1, 0.36, 1));
  box-sizing: border-box;
  container-type: inline-size;
  width: 100%;
  max-width: 260px;
  font-family: var(--aui-font, "Inter", "InterVariable", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif);
  font-size: 13px;
  line-height: 20px;
  font-weight: 400;
  color: var(--ui-pmc-ink);
  -webkit-font-smoothing: antialiased;
}
.ui-pmc *, .ui-pmc *::before, .ui-pmc *::after { box-sizing: border-box; }
:where(.ui-pmc) button { margin: 0; padding: 0; border: 0; background: none; font: inherit; color: inherit; text-align: left; cursor: pointer; }
:where(.ui-pmc) svg { display: block; flex: none; }

/* One white menu card \u2013 the edge is a shadow, not a border */
.ui-pmc__card {
  padding: 4px;
  border-radius: var(--aui-radius-lg, 10px);
  background: var(--ui-pmc-card);
  box-shadow: var(--ui-pmc-shadow);
}

/* The signed-in user, separated from the actions by a hairline */
.ui-pmc__user {
  display: flex;
  align-items: center;
  gap: 10px;
  margin: 0 -4px 4px;
  padding: 8px 12px 10px;
  border-bottom: 0.5px solid var(--ui-pmc-line);
}
.ui-pmc__avatar {
  flex: none;
  width: 32px;
  height: 32px;
  overflow: hidden;
  border-radius: 50%;
  color: var(--ui-pmc-accent);
}
.ui-pmc__avatar > * { display: block; width: 100%; height: 100%; object-fit: cover; }
.ui-pmc__who { display: grid; min-width: 0; }
.ui-pmc__name {
  overflow: hidden;
  font-weight: 500;
  color: var(--ui-pmc-strong);
  white-space: nowrap;
  text-overflow: ellipsis;
}
.ui-pmc__email {
  overflow: hidden;
  font-size: 12px;
  line-height: 16px;
  color: var(--ui-pmc-muted);
  white-space: nowrap;
  text-overflow: ellipsis;
}

/* Actions: quiet rows, a subtle fill on hover that fades out again */
/* The column may shrink, so long labels shorten instead of widening the card; a long list scrolls */
.ui-pmc__items { display: grid; grid-template-columns: minmax(0, 1fr); gap: 0; max-height: 320px; overflow-y: auto; overscroll-behavior: contain; }
.ui-pmc__item {
  display: flex;
  align-items: center;
  gap: 10px;
  width: 100%;
  height: 32px;
  padding: 0 8px;
  border-radius: calc(var(--aui-radius-sm, 5px) + 1px);
  color: var(--ui-pmc-ink);
  transition: background-color 140ms ease;
}
.ui-pmc__item:hover { background: var(--ui-pmc-hover); transition-duration: 60ms; }
.ui-pmc__item:focus-visible { background: var(--ui-pmc-hover); outline: none; }
.ui-pmc__item:active { background: rgba(0, 0, 0, 0.08); }

.ui-pmc__icon {
  display: grid;
  place-items: center;
  flex: none;
  width: 16px;
  height: 16px;
  color: var(--ui-pmc-icon);
  transition: color 140ms ease;
}
.ui-pmc__icon svg { width: 16px; height: 16px; }
.ui-pmc__icon svg * { vector-effect: non-scaling-stroke; }
.ui-pmc__item:hover .ui-pmc__icon,
.ui-pmc__item:focus-visible .ui-pmc__icon { color: var(--ui-pmc-ink); }

.ui-pmc__label {
  flex: 1;
  min-width: 0;
  overflow: hidden;
  white-space: nowrap;
  text-overflow: ellipsis;
}
.ui-pmc__badge {
  flex: none;
  max-width: 50%;
  overflow: hidden;
  white-space: nowrap;
  text-overflow: ellipsis;
  padding: 0 6px;
  border-radius: var(--aui-radius-sm, 5px);
  background: var(--ui-pmc-badge-wash);
  font-size: 11px;
  font-weight: 500;
  line-height: 18px;
  color: var(--ui-pmc-badge);
}

/* Profile setup: the last row of the card, under a hairline */
.ui-pmc__setup {
  margin: 4px -4px -4px;
  padding: 10px 12px 12px;
  border-top: 0.5px solid var(--ui-pmc-line);
}
.ui-pmc__setup:has(.ui-pmc__next) { padding-bottom: 6px; }
.ui-pmc__setup-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  font-size: 12px;
  line-height: 16px;
}
.ui-pmc__setup-title { color: var(--ui-pmc-text); font-weight: 500; }
.ui-pmc__setup-count { font-variant-numeric: tabular-nums; color: var(--ui-pmc-muted); }
.ui-pmc__track {
  display: block;
  height: 4px;
  margin-top: 8px;
  overflow: hidden;
  border-radius: 2px;
  background: var(--ui-pmc-track);
}
.ui-pmc__fill {
  display: block;
  height: 100%;
  border-radius: inherit;
  background: var(--ui-pmc-accent);
  transform-origin: left center;
  scale: 0 1;
  transition: scale 900ms var(--ui-pmc-ease) 150ms;
}
.ui-pmc[data-filled] .ui-pmc__fill { scale: 1 1; }
.ui-pmc__next {
  display: flex;
  align-items: center;
  gap: 8px;
  width: calc(100% + 16px);
  height: 28px;
  margin: 6px -8px 0;
  padding: 0 8px;
  border-radius: calc(var(--aui-radius-sm, 5px) + 1px);
  color: var(--ui-pmc-ink);
  transition: background-color 140ms ease;
}
.ui-pmc__next:hover { background: var(--ui-pmc-wash); }
.ui-pmc__next:focus-visible { outline: 2px solid var(--ui-pmc-focus); outline-offset: 2px; }
.ui-pmc__next-label {
  flex: 1;
  min-width: 0;
  overflow: hidden;
  white-space: nowrap;
  text-overflow: ellipsis;
}
.ui-pmc__next-hint { color: var(--ui-pmc-muted); }
.ui-pmc__next svg {
  width: 16px;
  height: 16px;
  color: var(--ui-pmc-icon);
  transition: transform 200ms var(--ui-pmc-ease), color 140ms ease;
}
.ui-pmc__next svg * { vector-effect: non-scaling-stroke; }
.ui-pmc__next:hover svg { transform: translateX(2px); color: var(--ui-pmc-ink); }

/* Touch screens: taller rows */
@media (hover: none) and (pointer: coarse) {
  .ui-pmc__item { height: 40px; }
  .ui-pmc__next { height: 36px; }
}
@media (prefers-reduced-motion: reduce) {
  .ui-pmc__item, .ui-pmc__icon, .ui-pmc__fill, .ui-pmc__next, .ui-pmc__next svg { transition: none; }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-pmc {
  --ui-pmc-card: var(--aui-overlay, #1c1c1e);
  --ui-pmc-strong: var(--aui-ink, #ffffff);
  --ui-pmc-ink: var(--aui-ink, rgba(255, 255, 255, 0.9));
  --ui-pmc-text: var(--aui-muted, rgba(255, 255, 255, 0.62));
  --ui-pmc-muted: var(--aui-muted, rgba(255, 255, 255, 0.46));
  --ui-pmc-faint: var(--aui-placeholder, rgba(255, 255, 255, 0.3));
  --ui-pmc-icon: var(--aui-muted, rgba(255, 255, 255, 0.46));
  --ui-pmc-line: var(--aui-border, rgba(255, 255, 255, 0.08));
  --ui-pmc-wash: var(--aui-subtle, rgba(255, 255, 255, 0.04));
  --ui-pmc-hover: var(--aui-subtle, rgba(255, 255, 255, 0.08));
  --ui-pmc-track: rgba(255, 255, 255, 0.1);
  --ui-pmc-accent: var(--aui-blue, #4fb0fe);
  --ui-pmc-focus: var(--aui-focus, rgba(77, 141, 255, 0.8));
  --ui-pmc-badge: var(--aui-danger, #ff8a7a);
  --ui-pmc-badge-wash: color-mix(in srgb, var(--aui-red, #ff6b5f) 14%, transparent);
  --ui-pmc-shadow: var(--aui-shadow-popover, 0 0 0 0.5px rgba(255, 255, 255, 0.1), 0 1px 2px rgba(0, 0, 0, 0.4));
}
:where(.dark, [data-theme="dark"]) .ui-pmc__item:active { background: rgba(255, 255, 255, 0.1); }
`;var Ni=N(D(),1);function Ru(){let[e,t]=(0,qm.useState)("");return(0,Ni.jsxs)("div",{style:{textAlign:"start"},children:[(0,Ni.jsx)("div",{style:{width:260,maxWidth:"100%"},children:(0,Ni.jsx)(Bm,{name:"Ayu Rahma",email:"ayu@contoh.test",items:[{id:"profile",label:"Pengaturan profil",icon:(0,Ni.jsx)(Mu,{}),onSelect:()=>t("Pengaturan profil dipilih.")},{id:"language",label:"Bahasa",icon:(0,Ni.jsx)(Um,{}),onSelect:()=>t("Pengaturan bahasa dipilih.")},{id:"logout",label:"Keluar",icon:(0,Ni.jsx)(Cu,{}),onSelect:()=>t("Aksi keluar dipilih.")}]})}),(0,Ni.jsx)("p",{role:"status",style:{minHeight:"1.5em",margin:"8px 0 0",fontSize:12},children:e})]})}var en=N(de(),1),zt=N(D(),1);function jm({title:e="Getting started",steps:t,autoPlay:a=!1,interval:i=2200,onChange:n,className:r}){let[o,c]=(0,en.useState)(()=>new Set(t.filter(E=>E.done).map(E=>E.id))),[l,u]=(0,en.useState)(a),d=(0,en.useRef)(new Set(t.map(E=>E.id))),g=t.map(E=>E.id).join("|");(0,en.useEffect)(()=>{let E=t.filter(f=>!d.current.has(f.id));E.forEach(f=>d.current.add(f.id)),E.some(f=>f.done)&&c(f=>new Set([...f,...E.filter(m=>m.done).map(m=>m.id)]))},[g]);let s=t.length,p=t.filter(E=>o.has(E.id)).length,_=s?p/s:0,x=E=>{let f=new Set(o);f.has(E)?f.delete(E):f.add(E),c(f),n?.(t.map(m=>({...m,done:f.has(m.id)})))};return(0,en.useEffect)(()=>{if(!l)return;let E=t.find(m=>!o.has(m.id)),f=window.setTimeout(()=>{E?x(E.id):c(new Set(t.filter(m=>m.done).map(m=>m.id)))},E?i:i*2);return()=>clearTimeout(f)},[l,o]),(0,zt.jsxs)("div",{className:["ui-progressc",r].filter(Boolean).join(" "),"data-complete":p===s||void 0,onPointerDown:()=>u(!1),onKeyDown:()=>u(!1),children:[(0,zt.jsx)("style",{href:"ui-progress-tracker-clean",precedence:"default",children:p5}),(0,zt.jsxs)("div",{className:"ui-progressc__head",children:[(0,zt.jsx)("h3",{className:"ui-progressc__title",dir:"auto",title:e,children:e}),(0,zt.jsxs)("span",{className:"ui-progressc__count","aria-hidden":"true",children:[(0,zt.jsx)("span",{className:"ui-progressc__digit",children:Yc.format(p)},p),"/",Yc.format(s)]})]}),(0,zt.jsx)("div",{className:"ui-progressc__bar",role:"progressbar","aria-label":e,"aria-valuemin":0,"aria-valuemax":s,"aria-valuenow":p,"aria-valuetext":`${Yc.format(p)} of ${Yc.format(s)} done`,children:(0,zt.jsx)("span",{className:"ui-progressc__fill",style:{transform:`scaleX(${_})`},children:(0,zt.jsx)("span",{className:"ui-progressc__shine"},p)})}),(0,zt.jsx)("ul",{className:"ui-progressc__list",children:t.map((E,f)=>{let m=o.has(E.id);return(0,zt.jsx)("li",{style:{animationDelay:`${180+Math.min(f,12)*90}ms`},children:(0,zt.jsxs)("button",{type:"button",role:"checkbox","aria-checked":m,className:"ui-progressc__step",onClick:()=>x(E.id),children:[(0,zt.jsx)("span",{className:"ui-progressc__check","aria-hidden":"true",children:(0,zt.jsx)("svg",{viewBox:"0 0 24 24",children:(0,zt.jsx)("path",{d:"M6.5 12.5l3.5 3.5 7.5-8",pathLength:1})})}),(0,zt.jsx)("span",{className:"ui-progressc__label",title:E.label||void 0,children:(0,zt.jsx)("span",{dir:"auto",children:E.label||"\xA0"})}),E.icon&&(0,zt.jsx)("span",{className:"ui-progressc__icon","aria-hidden":"true",children:E.icon})]})},E.id)})})]})}var Yc=new Intl.NumberFormat("en"),p5=`
/* Colors and motion as variables \u2013 override them on .ui-progressc (see Theming in the docs) */
.ui-progressc {
  --ui-pgc-card: var(--aui-surface, #ffffff);
  --ui-pgc-strong: var(--aui-ink, #000000);
  --ui-pgc-ink: var(--aui-ink, rgba(0, 0, 0, 0.88));
  --ui-pgc-muted: var(--aui-muted, rgba(0, 0, 0, 0.45));
  --ui-pgc-faint: var(--aui-placeholder, rgba(0, 0, 0, 0.27));
  --ui-pgc-icon: var(--aui-muted, rgba(0, 0, 0, 0.447));
  --ui-pgc-ring: var(--aui-border-strong, rgba(0, 0, 0, 0.2));
  --ui-pgc-track: rgba(0, 0, 0, 0.06);
  --ui-pgc-hover: var(--aui-subtle, rgba(0, 0, 0, 0.03));
  --ui-pgc-accent: rgba(0, 96, 226, 0.765);
  --ui-pgc-on-accent: #ffffff;
  --ui-pgc-shine: rgba(255, 255, 255, 0.82);
  --ui-pgc-focus: var(--aui-focus, rgba(0, 96, 226, 0.7));
  /* Strokes are shadows: a 0.5px hairline plus a soft lift */
  --ui-pgc-shadow: var(--aui-shadow-card, 0 0 0 0.5px rgba(0, 0, 0, 0.06), 0 1px 1px -1px rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.05));
  --ui-pgc-ease: var(--aui-ease, cubic-bezier(0.22, 1, 0.36, 1));

  container-type: inline-size;
  box-sizing: border-box;
  width: 100%;
  max-width: 340px;
  padding: 14px 6px 6px;
  background: var(--ui-pgc-card);
  border-radius: var(--aui-radius-lg, 10px);
  box-shadow: var(--ui-pgc-shadow);
  font-family: var(--aui-font, "Inter", "InterVariable", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif);
  font-size: 13px;
  font-weight: 400;
  line-height: 20px;
  color: var(--ui-pgc-ink);
  text-align: left;
  -webkit-font-smoothing: antialiased;
}
.ui-progressc *,
.ui-progressc *::before,
.ui-progressc *::after {
  box-sizing: border-box;
}
:where(.ui-progressc) button {
  margin: 0;
  padding: 0;
  border: 0;
  background: none;
  font: inherit;
  letter-spacing: inherit;
  color: inherit;
  cursor: pointer;
}

/* Header: the title and a quiet counter */
.ui-progressc__head {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 12px;
  padding: 0 10px;
}
.ui-progressc__title {
  margin: 0;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  color: var(--ui-pgc-strong);
  font-size: 15px;
  font-weight: 500;
  line-height: 24px;
}
.ui-progressc__count {
  font-size: 12px;
  line-height: 16px;
  color: var(--ui-pgc-muted);
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
}
/* The number rolls in from below whenever it changes */
.ui-progressc__digit {
  display: inline-block;
  color: var(--ui-pgc-ink);
  animation: ui-progressc-roll 560ms var(--ui-pgc-ease);
}

/* A thin blue bar on a gray track */
.ui-progressc__bar {
  position: relative;
  height: 4px;
  margin: 10px 10px 8px;
  border-radius: 2px;
  background: var(--ui-pgc-track);
  overflow: hidden;
}
.ui-progressc__fill {
  position: absolute;
  inset: 0;
  border-radius: inherit;
  background: var(--ui-pgc-accent);
  transform-origin: 0 50%;
  overflow: hidden;
  transition: transform 1100ms var(--ui-pgc-ease);
}
/* A light band \u2013 always lighter than the bar \u2013 sweeps across */
.ui-progressc__shine {
  position: absolute;
  inset: 0;
  background: linear-gradient(90deg, transparent 30%, var(--ui-pgc-shine) 50%, transparent 70%) 0 0 / 220% 100%
    no-repeat;
  animation: ui-progressc-shine 1400ms ease-out both;
}

.ui-progressc__list {
  display: grid;
  /* One column that never grows past the card, so long labels shorten instead of pushing rows out */
  grid-template-columns: minmax(0, 1fr);
  gap: 0;
  margin: 0;
  padding: 0;
  list-style: none;
}
/* On mount the card settles in, then the rows fade up one after another */
.ui-progressc {
  animation: ui-progressc-in 520ms var(--ui-pgc-ease) both;
}
.ui-progressc__list > li {
  position: relative;
  animation: ui-progressc-row-in 640ms var(--ui-pgc-ease) both;
}

.ui-progressc__step {
  display: flex;
  align-items: center;
  gap: 10px;
  width: 100%;
  padding: 6px 10px;
  border-radius: calc(var(--aui-radius-sm, 5px) + 1px);
  background: transparent;
  font-size: 13px;
  line-height: 20px;
  text-align: left;
  transition: background-color 90ms ease-out;
}
.ui-progressc__step:hover {
  background: var(--ui-pgc-hover);
}
.ui-progressc__step:focus-visible {
  outline: 2px solid var(--ui-pgc-focus);
  outline-offset: -2px;
}

/* Checkbox: a hairline ring that fills blue and pops, then the tick draws itself */
.ui-progressc__check {
  position: relative;
  flex: none;
  display: grid;
  place-items: center;
  width: 16px;
  height: 16px;
  border-radius: 50%;
  background: transparent;
  box-shadow: inset 0 0 0 1px var(--ui-pgc-ring);
  transition:
    background-color 220ms var(--ui-pgc-ease),
    box-shadow 220ms var(--ui-pgc-ease);
}
.ui-progressc__check svg {
  width: 12px;
  height: 12px;
  fill: none;
  stroke: var(--ui-pgc-on-accent);
  stroke-width: 2.2;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-dasharray: 1;
  stroke-dashoffset: 1;
  transition: stroke-dashoffset 120ms ease-in;
}
.ui-progressc__step[aria-checked="true"] .ui-progressc__check {
  background: var(--ui-pgc-accent);
  box-shadow: inset 0 0 0 1px transparent;
  animation: ui-progressc-pop 560ms var(--ui-pgc-ease);
}
.ui-progressc__step[aria-checked="true"] .ui-progressc__check svg {
  stroke-dashoffset: 0;
  transition: stroke-dashoffset 420ms var(--ui-pgc-ease) 160ms;
}

/* Label: grays out while a thin line strikes through it */
.ui-progressc__label {
  flex: 1;
  min-width: 0;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  transition: color 300ms ease;
}
.ui-progressc__label > span {
  background: linear-gradient(var(--ui-pgc-faint), var(--ui-pgc-faint)) 0 60% / 0% 1px no-repeat;
  transition: background-size 380ms var(--ui-pgc-ease);
}
.ui-progressc__step[aria-checked="true"] .ui-progressc__label {
  color: var(--ui-pgc-muted);
}
.ui-progressc__step[aria-checked="true"] .ui-progressc__label > span {
  background-size: 100% 1px;
  transition: background-size 620ms var(--ui-pgc-ease) 220ms;
}

.ui-progressc__icon {
  flex: none;
  display: grid;
  place-items: center;
  width: 16px;
  height: 16px;
  color: var(--ui-pgc-icon);
  transition: opacity 300ms ease;
}
/* Any icon \u2013 an svg or an image of any shape \u2013 fits its 16px tile */
.ui-progressc__icon {
  overflow: hidden;
}
.ui-progressc__icon > :is(svg, img) {
  width: 100%;
  height: 100%;
  object-fit: contain;
}
.ui-progressc__step[aria-checked="true"] .ui-progressc__icon {
  opacity: 0.45;
}

/* Touch screens: taller rows */
@media (pointer: coarse) {
  .ui-progressc__step {
    padding-top: 10px;
    padding-bottom: 10px;
  }
}
/* Narrow cards: a little less inset */
@container (max-width: 300px) {
  .ui-progressc__head { padding: 0 8px; }
  .ui-progressc__bar { margin-left: 8px; margin-right: 8px; }
  .ui-progressc__step { padding-left: 8px; padding-right: 8px; }
}

@keyframes ui-progressc-pop {
  0% { transform: scale(0.9); }
  60% { transform: scale(1.08); }
  100% { transform: scale(1); }
}
@keyframes ui-progressc-in {
  from {
    opacity: 0;
    transform: translateY(8px);
  }
}
@keyframes ui-progressc-row-in {
  from {
    opacity: 0;
    filter: blur(3px);
    transform: translateY(8px);
  }
}
@keyframes ui-progressc-roll {
  from { opacity: 0; transform: translateY(60%); }
  to { opacity: 1; transform: none; }
}
@keyframes ui-progressc-shine {
  from { background-position: 120% 0; opacity: 1; }
  to { background-position: -20% 0; opacity: 0; }
}

@media (prefers-reduced-motion: reduce) {
  .ui-progressc,
  .ui-progressc *,
  .ui-progressc *::before,
  .ui-progressc *::after {
    animation: none !important;
    transition-duration: 1ms !important;
    transition-delay: 0ms !important;
  }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-progressc {
  --ui-pgc-card: var(--aui-surface, #1c1c1e);
  --ui-pgc-strong: var(--aui-ink, #ffffff);
  --ui-pgc-ink: var(--aui-ink, rgba(255, 255, 255, 0.9));
  --ui-pgc-muted: var(--aui-muted, rgba(255, 255, 255, 0.46));
  --ui-pgc-faint: var(--aui-placeholder, rgba(255, 255, 255, 0.3));
  --ui-pgc-icon: var(--aui-muted, rgba(255, 255, 255, 0.5));
  --ui-pgc-ring: var(--aui-border-strong, rgba(255, 255, 255, 0.24));
  --ui-pgc-track: rgba(255, 255, 255, 0.08);
  --ui-pgc-hover: var(--aui-subtle, rgba(255, 255, 255, 0.04));
  --ui-pgc-accent: var(--aui-blue, #4fb0fe);
  --ui-pgc-on-accent: #ffffff;
  --ui-pgc-shine: #ffffff;
  --ui-pgc-focus: var(--aui-focus, rgba(77, 141, 255, 0.8));
  --ui-pgc-shadow: var(--aui-shadow-card, 0 0 0 0.5px rgba(255, 255, 255, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.4));
}
`;var Ym=N(D(),1);function Au(){return(0,Ym.jsx)(jm,{title:"Siapkan workspace",steps:[{id:"1",label:"Buat workspace",done:!0},{id:"2",label:"Undang anggota"},{id:"3",label:"Hubungkan kanal"}]})}var So=N(de(),1),Ve=N(D(),1);function Xm(e){return(0,Ve.jsxs)(Ve.Fragment,{children:[(0,Ve.jsx)("style",{href:"ui-rating-clean",precedence:"default",children:x5}),e.variant==="thumbs"?(0,Ve.jsx)(h5,{...e}):(0,Ve.jsx)(g5,{...e})]})}var f5=new Intl.NumberFormat("en",{maximumFractionDigits:1}),m5=(e,t)=>`${f5.format(e)} out of ${t}`;function g5({variant:e,value:t,defaultValue:a=null,onValueChange:i,max:n=5,readOnly:r,disabled:o,size:c="md",allowClear:l=!0,getValueLabel:u=m5,name:d,className:g,...s}){let[p,_]=$m(t,a,i),[x,E]=(0,So.useState)(null),[f,m]=(0,So.useState)({upTo:0,n:0}),h=Math.min(50,Math.max(1,Math.floor(Number(n)||5))),v=Array.from({length:h},(z,y)=>y+1),S=["ui-rtgc",g].filter(Boolean).join(" "),R=c==="sm"||c==="lg"?c:"md";if(r){let z=typeof p=="number"&&Number.isFinite(p)?Math.min(h,Math.max(0,p)):null,y=z==null?0:Math.round(z*2)/2;return(0,Ve.jsx)("div",{...s,role:"img","aria-label":s["aria-label"]??(z==null?"No rating":u(z,h)),className:S,"data-size":R,"data-readonly":"",children:v.map(T=>(0,Ve.jsx)("span",{className:"ui-rtgc__star",children:(0,Ve.jsx)(Vm,{fill:Math.min(1,Math.max(0,y-(T-1)))})},T))})}let b=typeof p=="number"?Math.min(h,Math.max(1,Math.round(p))):null,M=x??b??0,w=z=>{_(z),z!=null&&m(y=>({upTo:z,n:y.n+1}))},k=z=>{if((z.key==="Delete"||z.key==="Backspace")&&l){z.preventDefault(),w(null);return}let y=getComputedStyle(z.currentTarget).direction==="rtl",T=b??0,K=z.key==="Home"?1:z.key==="End"?h:z.key==="ArrowUp"||z.key===(y?"ArrowLeft":"ArrowRight")?T+1:z.key==="ArrowDown"||z.key===(y?"ArrowRight":"ArrowLeft")?T-1:null;if(K==null)return;z.preventDefault();let G=Math.min(h,Math.max(1,K));E(null),w(G),z.currentTarget.parentElement?.children[G-1]?.focus()};return(0,Ve.jsxs)("div",{...s,role:"radiogroup","aria-label":s["aria-label"]??(s["aria-labelledby"]?void 0:"Rating"),"aria-disabled":o||void 0,className:S,"data-size":R,"data-disabled":o||void 0,onPointerLeave:z=>{E(null),s.onPointerLeave?.(z)},children:[v.map(z=>{let y=f.n>0&&z<=f.upTo&&z<=(b??0);return(0,Ve.jsx)("button",{type:"button",role:"radio",className:"ui-rtgc__star","aria-checked":b===z,"aria-label":u(z,h),tabIndex:z===(b??1)?0:-1,disabled:o,"data-hover":x===z||void 0,onPointerEnter:T=>{T.pointerType==="mouse"&&E(z)},onClick:()=>w(b===z&&l?null:z),onKeyDown:k,children:(0,Ve.jsx)(Vm,{fill:z<=M?1:0,pop:y,delay:(z-1)*40,preview:x!=null},y?`pop-${f.n}`:"rest")},z)}),d&&(0,Ve.jsx)("input",{type:"hidden",name:d,value:b??""})]})}var Km="M13.7276 3.44418L15.4874 6.99288C15.7274 7.48687 16.3673 7.9607 16.9073 8.05143L20.0969 8.58575C22.1367 8.92853 22.6167 10.4206 21.1468 11.8925L18.6671 14.3927C18.2471 14.8161 18.0172 15.6327 18.1471 16.2175L18.8571 19.3125C19.417 21.7623 18.1271 22.71 15.9774 21.4296L12.9877 19.6452C12.4478 19.3226 11.5579 19.3226 11.0079 19.6452L8.01827 21.4296C5.8785 22.71 4.57865 21.7522 5.13859 19.3125L5.84851 16.2175C5.97849 15.6327 5.74852 14.8161 5.32856 14.3927L2.84884 11.8925C1.389 10.4206 1.85895 8.92853 3.89872 8.58575L7.08837 8.05143C7.61831 7.9607 8.25824 7.48687 8.49821 6.99288L10.258 3.44418C11.2179 1.51861 12.7777 1.51861 13.7276 3.44418Z";function Vm({fill:e,pop:t,delay:a=0,preview:i}){return(0,Ve.jsxs)("span",{className:"ui-rtgc__glyph","data-pop":t||void 0,"data-preview":i||void 0,style:{"--ui-rtgc-f":e,animationDelay:`${a}ms`},"aria-hidden":"true",children:[(0,Ve.jsx)("svg",{viewBox:"0 0 24 24",className:"ui-rtgc__empty",focusable:"false",children:(0,Ve.jsx)("path",{d:Km,fill:"currentColor",stroke:"currentColor",strokeWidth:"1.5",strokeLinejoin:"round"})}),e>0&&(0,Ve.jsx)("svg",{viewBox:"0 0 24 24",className:"ui-rtgc__fill",focusable:"false",children:(0,Ve.jsx)("path",{d:Km,fill:"currentColor",stroke:"currentColor",strokeWidth:"1.5",strokeLinejoin:"round"})})]})}function h5({variant:e,value:t,defaultValue:a=null,onValueChange:i,labels:n,readOnly:r,disabled:o,size:c="md",allowClear:l=!0,name:u,className:d,...g}){let[s,p]=$m(t,a,i),[_,x]=(0,So.useState)(0),E=["ui-rtgc","ui-rtgc--thumbs",d].filter(Boolean).join(" "),f=c==="sm"||c==="lg"?c:"md",m={up:n?.up??"Good response",down:n?.down??"Bad response"},h=s==="up"||s==="down"?s:null,v=S=>{p(S),S&&x(R=>R+1)};return r?(0,Ve.jsx)("div",{...g,role:"img","aria-label":g["aria-label"]??(h?`Rated: ${m[h]}`:"Not rated"),className:E,"data-size":f,"data-readonly":"",children:["up","down"].map(S=>(0,Ve.jsx)("span",{className:"ui-rtgc__thumb","data-on":h===S||void 0,children:(0,Ve.jsx)(Gm,{down:S==="down",solid:h===S})},S))}):(0,Ve.jsxs)("div",{...g,role:"radiogroup","aria-label":g["aria-label"]??(g["aria-labelledby"]?void 0:"Rate this response"),"aria-disabled":o||void 0,className:E,"data-size":f,"data-disabled":o||void 0,children:[["up","down"].map(S=>(0,Ve.jsx)("button",{type:"button",role:"radio",className:"ui-rtgc__thumb","aria-checked":h===S,"aria-label":m[S],title:m[S],tabIndex:S===(h??"up")?0:-1,disabled:o,"data-on":h===S||void 0,onClick:()=>v(h===S&&l?null:S),onKeyDown:R=>{if((R.key==="Delete"||R.key==="Backspace")&&l){R.preventDefault(),v(null);return}if(!["ArrowLeft","ArrowRight","ArrowUp","ArrowDown","Home","End"].includes(R.key))return;R.preventDefault();let b=R.key==="Home"?"up":R.key==="End"||S==="up"?"down":"up";v(b),R.currentTarget.parentElement?.children[b==="up"?0:1]?.focus()},children:(0,Ve.jsx)(Gm,{down:S==="down",solid:h===S,pop:h===S&&_>0},h===S?`pop-${_}`:"rest")},S)),u&&(0,Ve.jsx)("input",{type:"hidden",name:u,value:h??""})]})}var b5=["M2 12.5C2 11.3954 2.89543 10.5 4 10.5C5.65685 10.5 7 11.8431 7 13.5V17.5C7 19.1569 5.65685 20.5 4 20.5C2.89543 20.5 2 19.6046 2 18.5V12.5Z","M15.4787 7.80626L15.2124 8.66634C14.9942 9.37111 14.8851 9.72349 14.969 10.0018C15.0369 10.2269 15.1859 10.421 15.389 10.5487C15.64 10.7065 16.0197 10.7065 16.7791 10.7065H17.1831C19.7532 10.7065 21.0382 10.7065 21.6452 11.4673C21.7145 11.5542 21.7762 11.6467 21.8296 11.7437C22.2965 12.5921 21.7657 13.7351 20.704 16.0211C19.7297 18.1189 19.2425 19.1678 18.338 19.7852C18.2505 19.8449 18.1605 19.9013 18.0683 19.9541C17.116 20.5 15.9362 20.5 13.5764 20.5H13.0646C10.2057 20.5 8.77628 20.5 7.88814 19.6395C7 18.7789 7 17.3939 7 14.6239V13.6503C7 12.1946 7 11.4668 7.25834 10.8006C7.51668 10.1344 8.01135 9.58664 9.00069 8.49112L13.0921 3.96056C13.1947 3.84694 13.246 3.79012 13.2913 3.75075C13.7135 3.38328 14.3652 3.42464 14.7344 3.84235C14.774 3.8871 14.8172 3.94991 14.9036 4.07554C15.0388 4.27205 15.1064 4.37031 15.1654 4.46765C15.6928 5.33913 15.8524 6.37436 15.6108 7.35715C15.5838 7.46692 15.5488 7.5801 15.4787 7.80626Z"],v5=["M2 11.5C2 12.6046 2.89543 13.5 4 13.5C5.65685 13.5 7 12.1569 7 10.5V6.5C7 4.84315 5.65685 3.5 4 3.5C2.89543 3.5 2 4.39543 2 5.5V11.5Z","M15.4787 16.1937L15.2124 15.3337C14.9942 14.6289 14.8851 14.2765 14.969 13.9982C15.0369 13.7731 15.1859 13.579 15.389 13.4513C15.64 13.2935 16.0197 13.2935 16.7791 13.2935H17.1831C19.7532 13.2935 21.0382 13.2935 21.6452 12.5327C21.7145 12.4458 21.7762 12.3533 21.8296 12.2563C22.2965 11.4079 21.7657 10.2649 20.704 7.9789C19.7297 5.88111 19.2425 4.83222 18.338 4.21485C18.2505 4.15508 18.1605 4.0987 18.0683 4.04586C17.116 3.5 15.9362 3.5 13.5764 3.5H13.0646C10.2057 3.5 8.77628 3.5 7.88814 4.36053C7 5.22106 7 6.60607 7 9.37607V10.3497C7 11.8054 7 12.5332 7.25834 13.1994C7.51668 13.8656 8.01135 14.4134 9.00069 15.5089L13.0921 20.0394C13.1947 20.1531 13.246 20.2099 13.2913 20.2493C13.7135 20.6167 14.3652 20.5754 14.7344 20.1577C14.774 20.1129 14.8172 20.0501 14.9036 19.9245C15.0388 19.728 15.1064 19.6297 15.1654 19.5323C15.6928 18.6609 15.8524 17.6256 15.6108 16.6429C15.5838 16.5331 15.5488 16.4199 15.4787 16.1937Z"];function Gm({down:e,solid:t,pop:a}){return(0,Ve.jsx)("svg",{viewBox:"0 0 24 24",className:"ui-rtgc__icon","data-down":e||void 0,"data-pop":a||void 0,focusable:"false","aria-hidden":"true",children:(e?v5:b5).map((i,n)=>(0,Ve.jsx)("path",{d:i,fill:t?"currentColor":"none",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round",strokeLinejoin:"round"},n))})}function $m(e,t,a){let[i,n]=(0,So.useState)(t),r=e!==void 0;return[r?e:i,c=>{r||n(c),a?.(c)}]}var x5=`
/* Colors and motion as variables \u2013 override them on .ui-rtgc (see Theming in the docs) */
.ui-rtgc {
  --ui-rtgc-star: #e8b000;
  --ui-rtgc-empty: rgba(0, 0, 0, 0.1);
  --ui-rtgc-empty-hover: rgba(0, 0, 0, 0.16);
  --ui-rtgc-icon: var(--aui-muted, rgba(0, 0, 0, 0.447));
  --ui-rtgc-ink: var(--aui-ink, rgba(0, 0, 0, 0.88));
  --ui-rtgc-wash: rgba(0, 0, 0, 0.04);
  --ui-rtgc-wash-on: rgba(0, 0, 0, 0.06);
  --ui-rtgc-focus: var(--aui-focus, rgba(0, 96, 226, 0.7));
  --ui-rtgc-ease: var(--aui-ease, cubic-bezier(0.22, 1, 0.36, 1));

  /* A star's size, the space around it (its hit area) and a thumb button's size */
  --s: 18px;
  --pad: 3px;
  --b: 28px;
  --i: 16px;

  display: inline-flex;
  align-items: center;
  gap: 2px;
  min-width: 0;
  max-width: 100%;
  flex-wrap: wrap;
  vertical-align: middle;
  -webkit-tap-highlight-color: transparent;
}
.ui-rtgc[data-size="sm"] { --s: 14px; --pad: 2px; --b: 24px; --i: 14px; gap: 1px; }
.ui-rtgc[data-size="lg"] { --s: 24px; --pad: 3px; --b: 32px; --i: 18px; }
.ui-rtgc[data-readonly] { gap: 2px; }
.ui-rtgc[data-readonly][data-size="sm"] { gap: 1px; }
.ui-rtgc[data-disabled] { opacity: 0.5; }

/* A star: its button is the glyph plus a little room, so the hit area is bigger than the star */
.ui-rtgc__star {
  display: grid;
  flex: none;
  place-items: center;
  margin: 0;
  padding: var(--pad);
  border: 0;
  border-radius: 6px;
  background: none;
  color: inherit;
  font: inherit;
  cursor: pointer;
}
.ui-rtgc[data-readonly] .ui-rtgc__star { padding: 0; cursor: default; }
.ui-rtgc__star:disabled { cursor: not-allowed; }
.ui-rtgc__star:focus-visible { outline: 2px solid var(--ui-rtgc-focus); outline-offset: 2px; }

.ui-rtgc__glyph { position: relative; display: block; width: var(--s); height: var(--s); transition: transform 160ms var(--ui-rtgc-ease); }
.ui-rtgc__glyph svg { position: absolute; inset: 0; display: block; width: 100%; height: 100%; overflow: visible; }
.ui-rtgc__empty { color: var(--ui-rtgc-empty); transition: color 140ms ease; }
/* The fill is a second star on top, clipped from the start side \u2013 whole, or half for a read-only 4.5 */
.ui-rtgc__fill { color: var(--ui-rtgc-star); clip-path: inset(0 calc((1 - var(--ui-rtgc-f)) * 100%) 0 0); }
.ui-rtgc:dir(rtl) .ui-rtgc__fill { clip-path: inset(0 0 0 calc((1 - var(--ui-rtgc-f)) * 100%)); }
.ui-rtgc__star:not(:disabled):hover .ui-rtgc__empty { color: var(--ui-rtgc-empty-hover); }
.ui-rtgc__star[data-hover] .ui-rtgc__glyph { transform: scale(1.12); }
.ui-rtgc__star:not(:disabled):active .ui-rtgc__glyph { transform: scale(0.9); }
/* A choice: the stars up to it pop one after the other */
.ui-rtgc__glyph[data-pop] { animation: ui-rtgc-pop 420ms var(--ui-rtgc-ease) both; }

/* Thumbs: two quiet icon buttons; the chosen one fills in ink and sits on a soft wash */
.ui-rtgc__thumb {
  display: grid;
  flex: none;
  place-items: center;
  width: var(--b);
  height: var(--b);
  margin: 0;
  padding: 0;
  border: 0;
  border-radius: 6px;
  background: none;
  color: var(--ui-rtgc-icon);
  font: inherit;
  cursor: pointer;
  transition: background-color 140ms ease, color 140ms ease;
}
.ui-rtgc[data-readonly] .ui-rtgc__thumb { width: auto; height: auto; cursor: default; }
.ui-rtgc[data-readonly] .ui-rtgc__thumb:not([data-on]) { opacity: 0.45; }
.ui-rtgc__thumb:not(:disabled):hover { background: var(--ui-rtgc-wash); color: var(--ui-rtgc-ink); }
.ui-rtgc__thumb[data-on] { color: var(--ui-rtgc-ink); }
.ui-rtgc:not([data-readonly]) .ui-rtgc__thumb[data-on] { background: var(--ui-rtgc-wash-on); }
.ui-rtgc__thumb:disabled { cursor: not-allowed; }
.ui-rtgc__thumb:focus-visible { outline: 2px solid var(--ui-rtgc-focus); outline-offset: 2px; }
.ui-rtgc__icon { display: block; width: var(--i); height: var(--i); }
.ui-rtgc__icon[data-pop] { animation: ui-rtgc-thumb 460ms var(--ui-rtgc-ease); transform-origin: 30% 70%; }
.ui-rtgc__icon[data-pop][data-down] { animation-name: ui-rtgc-thumb-down; transform-origin: 30% 30%; }

@keyframes ui-rtgc-pop { 0% { transform: scale(0.6); } 55% { transform: scale(1.22); } 100% { transform: scale(1); } }
@keyframes ui-rtgc-thumb { 0% { transform: scale(0.8) rotate(0); } 45% { transform: scale(1.18) rotate(-12deg); } 100% { transform: scale(1) rotate(0); } }
@keyframes ui-rtgc-thumb-down { 0% { transform: scale(0.8) rotate(0); } 45% { transform: scale(1.18) rotate(12deg); } 100% { transform: scale(1) rotate(0); } }

/* Touch screens: a hit area of at least 32px per star and 36px per thumb */
@media (pointer: coarse) {
  .ui-rtgc { --pad: 7px; --b: 36px; }
  .ui-rtgc[data-size="sm"] { --pad: 9px; --b: 32px; }
  .ui-rtgc[data-size="lg"] { --pad: 6px; --b: 40px; }
  .ui-rtgc:not([data-readonly]) { gap: 0; }
  .ui-rtgc__star[data-hover] .ui-rtgc__glyph { transform: none; }
}

@media (prefers-reduced-motion: reduce) {
  .ui-rtgc__glyph, .ui-rtgc__empty, .ui-rtgc__thumb { transition: none; }
  .ui-rtgc__glyph[data-pop], .ui-rtgc__icon[data-pop] { animation: none; }
  .ui-rtgc__star[data-hover] .ui-rtgc__glyph, .ui-rtgc__star:active .ui-rtgc__glyph { transform: none; }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-rtgc {
  --ui-rtgc-star: #f0bd1a;
  --ui-rtgc-empty: rgba(255, 255, 255, 0.14);
  --ui-rtgc-empty-hover: rgba(255, 255, 255, 0.22);
  --ui-rtgc-icon: var(--aui-muted, rgba(255, 255, 255, 0.46));
  --ui-rtgc-ink: var(--aui-ink, rgba(255, 255, 255, 0.9));
  --ui-rtgc-wash: rgba(255, 255, 255, 0.06);
  --ui-rtgc-wash-on: rgba(255, 255, 255, 0.09);
  --ui-rtgc-focus: var(--aui-focus, rgba(77, 141, 255, 0.8));
}
`;var Zm=N(D(),1);function Du(){return(0,Zm.jsx)(Xm,{defaultValue:4})}var zi=N(de(),1),tt=N(D(),1),Lu={like:["Like","likes"],comment:["Comment","comments"],repost:["Repost","reposts"],share:["Share","shares"]},Pm=new Intl.NumberFormat("en",{notation:"compact",maximumFractionDigits:1}),Qm=new Intl.NumberFormat("en"),_5=e=>e>=1e4&&e<1e6?Pm.format(Math.round(e/1e3)*1e3):Pm.format(e),y5=e=>typeof e=="number"&&Number.isFinite(e)&&e>0?Math.floor(e):0;function Im({reactions:e={},onReact:t,actions:a=["like","comment","repost","share"],className:i}){let n=(Array.isArray(a)?a:[]).filter((d,g,s)=>d in Lu&&s.indexOf(d)===g),[r,o]=(0,zi.useState)(()=>Object.fromEntries(Object.keys(Lu).map(d=>[d,{count:y5(e?.[d]?.count),active:e?.[d]?.active===!0}]))),[c,l]=(0,zi.useState)({}),u=d=>{let g=r[d],s={active:!g.active,count:Math.max(0,g.count+(g.active?-1:1))};o(p=>({...p,[d]:s})),l(p=>({...p,[d]:(p[d]??0)+1})),t?.(d,s)};return n.length?(0,tt.jsxs)(tt.Fragment,{children:[(0,tt.jsx)("style",{href:"ui-reaction-bar-clean",precedence:"default",children:E5}),(0,tt.jsx)("div",{className:["ui-rbc",i].filter(Boolean).join(" "),role:"group","aria-label":"Reactions",children:n.map(d=>{let{count:g,active:s}=r[d],[p,_]=Lu[d];return(0,tt.jsxs)("button",{type:"button",className:"ui-rbc__btn","data-kind":d,"aria-pressed":s,"aria-label":`${p}${g?`, ${Qm.format(g)} ${g===1?_.slice(0,-1):_}`:""}`,title:g>=1e3?`${Qm.format(g)} ${_}`:void 0,onClick:()=>u(d),children:[(0,tt.jsx)("span",{className:"ui-rbc__icon","data-pop":c[d]?!0:void 0,children:k5[d]},c[d]??0),(0,tt.jsx)(w5,{value:g})]},d)})})]}):null}function w5({value:e}){let t=e>0?_5(e):"",a=(0,zi.useRef)(null),i=(0,zi.useRef)(null),n=(0,zi.useRef)(!0);return(0,zi.useLayoutEffect)(()=>{let r=a.current,o=i.current;!r||!o||(r.style.width=`${o.offsetWidth}px`,n.current&&(n.current=!1,requestAnimationFrame(()=>r.setAttribute("data-smooth",""))))},[t]),(0,tt.jsx)("span",{className:"ui-rbc__count",ref:a,"aria-hidden":"true",children:(0,tt.jsx)("span",{className:"ui-rbc__digits",ref:i,children:t.split("").map((r,o)=>(0,tt.jsx)("span",{className:"ui-rbc__digit",children:r},`${t.length-o}-${r}`))})})}var Kc=({children:e})=>(0,tt.jsx)("svg",{viewBox:"0 0 24 24",width:"16",height:"16",fill:"none",stroke:"currentColor",strokeWidth:"1.65",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:e}),k5={like:(0,tt.jsx)(Kc,{children:(0,tt.jsx)("path",{className:"ui-rbc__fill",d:"M19.46 4c-2.68-1.65-5.02-.99-6.43.07-.57.43-.86.65-1.03.65s-.46-.22-1.03-.65C9.56 3.01 7.22 2.35 4.54 4 1.02 6.15.22 13.27 8.34 19.28 9.89 20.43 10.66 21 12 21s2.11-.57 3.66-1.72C23.78 13.27 22.98 6.15 19.46 4Z"})}),comment:(0,tt.jsx)(Kc,{children:(0,tt.jsx)("path",{className:"ui-rbc__fill",d:"M12 21.5c5.52 0 10-4.25 10-9.5S17.52 2.5 12 2.5 2 6.75 2 12c0 1.36.3 2.65.84 3.82.15.31.2.66.1 1l-.6 2.23a1.08 1.08 0 0 0 1.6 1.59l2.22-.6c.34-.09.69-.04 1 .1 1.17.55 2.46.86 4.84.86Z"})}),repost:(0,tt.jsxs)(Kc,{children:[(0,tt.jsx)("path",{d:"M16.5 3.5 19 6l-2.5 2.5"}),(0,tt.jsx)("path",{d:"M19 6H8a4 4 0 0 0-4 4v1"}),(0,tt.jsx)("path",{d:"M7.5 20.5 5 18l2.5-2.5"}),(0,tt.jsx)("path",{d:"M5 18h11a4 4 0 0 0 4-4v-1"})]}),share:(0,tt.jsxs)(Kc,{children:[(0,tt.jsx)("path",{d:"M21 3 10.5 13.5"}),(0,tt.jsx)("path",{d:"M21 3 14.6 20.6a.5.5 0 0 1-.93.05L10.5 13.5 3.35 10.33a.5.5 0 0 1 .05-.93Z"})]})},E5=`
.ui-rbc {
  --ui-rbc-ink: var(--aui-ink, rgba(0, 0, 0, 0.88));
  --ui-rbc-text: var(--aui-muted, rgba(0, 0, 0, 0.61));
  --ui-rbc-icon: var(--aui-muted, rgba(0, 0, 0, 0.447));
  --ui-rbc-line: var(--aui-border, rgba(0, 0, 0, 0.06));
  --ui-rbc-wash: var(--aui-subtle, rgba(0, 0, 0, 0.03));
  --ui-rbc-accent: rgba(0, 96, 226, 0.765);
  --ui-rbc-mine: rgba(0, 96, 226, 0.05);
  --ui-rbc-mine-line: rgba(0, 96, 226, 0.35);
  --ui-rbc-focus: var(--aui-focus, rgba(0, 96, 226, 0.7));
  --ui-rbc-ease: cubic-bezier(0.85, 0, 0.15, 1);
  --ui-rbc-h: 28px;
  display: inline-flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 4px;
  max-width: 100%;
  font-family: var(--aui-font, "Inter", "InterVariable", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif);
  font-size: 13px;
  font-weight: 500;
  line-height: 20px;
  color: var(--ui-rbc-text);
  -webkit-font-smoothing: antialiased;
}
.ui-rbc *, .ui-rbc *::before, .ui-rbc *::after { box-sizing: border-box; }
:where(.ui-rbc) button { margin: 0; padding: 0; border: 0; background: none; font: inherit; color: inherit; cursor: pointer; }
:where(.ui-rbc) svg { display: block; flex: none; }

/* A chip: the tab-chip look \u2013 inset hairline, radius 6. Without a count it is a square-ish icon chip */
.ui-rbc__btn {
  position: relative;
  display: inline-flex;
  flex: none;
  align-items: center;
  height: var(--ui-rbc-h);
  padding: 0 8px;
  border-radius: calc(var(--aui-radius-sm, 5px) + 1px);
  box-shadow: inset 0 0 0 0.5px var(--ui-rbc-line);
  color: var(--ui-rbc-text);
  transition: background-color 90ms ease, box-shadow 160ms ease, color 160ms ease;
  -webkit-tap-highlight-color: transparent;
}
.ui-rbc__btn:focus-visible { outline: 2px solid var(--ui-rbc-focus); outline-offset: 2px; }
@media (hover: hover) {
  .ui-rbc__btn:hover { background-color: var(--ui-rbc-wash); color: var(--ui-rbc-ink); }
  .ui-rbc__btn:hover .ui-rbc__icon { color: var(--ui-rbc-ink); }
}
/* Your own reaction: a minimal blue tint with a light blue hairline */
.ui-rbc__btn[aria-pressed="true"],
.ui-rbc__btn[aria-pressed="true"]:hover {
  background-color: var(--ui-rbc-mine);
  box-shadow: inset 0 0 0 0.5px var(--ui-rbc-mine-line);
  color: var(--ui-rbc-accent);
}

.ui-rbc__icon { display: grid; place-items: center; flex: none; width: 16px; height: 16px; color: var(--ui-rbc-icon); transition: color 160ms ease; }
.ui-rbc__fill { fill: transparent; transition: fill 160ms ease; }
.ui-rbc__btn[aria-pressed="true"] .ui-rbc__icon { color: var(--ui-rbc-accent); }
.ui-rbc__btn[aria-pressed="true"] .ui-rbc__fill { fill: currentColor; }
/* Press pop: shrinks, springs past full size, settles */
.ui-rbc__icon[data-pop] { animation: ui-rbc-pop 320ms cubic-bezier(0.65, 0, 0.35, 1); }

/* Count: the width glides, digits roll */
.ui-rbc__count {
  display: inline-block;
  overflow: hidden;
  width: 0;
  height: 20px;
}
.ui-rbc__count[data-smooth] { transition: width 400ms var(--ui-rbc-ease); }
.ui-rbc__digits {
  display: inline-flex;
  padding: 0 2px 0 6px;
  line-height: 20px;
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
}
.ui-rbc__digits:empty { padding: 0; }
.ui-rbc__digit { display: inline-block; animation: ui-rbc-roll 400ms var(--ui-rbc-ease) both; }

@keyframes ui-rbc-pop {
  0% { transform: scale(1); }
  35% { transform: scale(0.75); }
  70% { transform: scale(1.12); }
  100% { transform: scale(1); }
}
@keyframes ui-rbc-roll {
  from { opacity: 0; transform: translateY(70%); }
}

/* Touch screens: taller chips */
@media (hover: none) and (pointer: coarse) {
  .ui-rbc { --ui-rbc-h: 36px; gap: 6px; }
  .ui-rbc__btn { padding: 0 10px; }
}
@media (prefers-reduced-motion: reduce) {
  .ui-rbc__icon[data-pop], .ui-rbc__digit { animation: none; }
  .ui-rbc__count[data-smooth] { transition: none; }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-rbc {
  --ui-rbc-ink: var(--aui-ink, rgba(255, 255, 255, 0.9));
  --ui-rbc-text: var(--aui-muted, rgba(255, 255, 255, 0.62));
  --ui-rbc-icon: var(--aui-muted, rgba(255, 255, 255, 0.46));
  --ui-rbc-line: var(--aui-border, rgba(255, 255, 255, 0.08));
  --ui-rbc-wash: var(--aui-subtle, rgba(255, 255, 255, 0.04));
  --ui-rbc-accent: var(--aui-blue, #4fb0fe);
  --ui-rbc-mine: rgba(77, 141, 255, 0.14);
  --ui-rbc-mine-line: rgba(77, 141, 255, 0.4);
  --ui-rbc-focus: var(--aui-focus, rgba(77, 141, 255, 0.8));
}
`;var Wm=N(D(),1);function Hu(){return(0,Wm.jsx)(Im,{reactions:{like:{count:8},comment:{count:3}}})}var qe=N(de(),1),an=N(D(),1),Ou=(0,qe.createContext)(null),Va=.01,tn="data-rszc-panel";function Jm({direction:e="horizontal",onLayout:t,keyboardStep:a=5,className:i,style:n,children:r,ref:o,...c}){let l=(0,qe.useRef)(null),u=(0,qe.useRef)(new Map).current,[d,g]=(0,qe.useState)({}),s=(0,qe.useRef)(d);s.current=d;let[p,_]=(0,qe.useState)(0),x=(0,qe.useRef)(t);x.current=t;let E=(0,qe.useRef)(0),f=(0,qe.useCallback)(()=>l.current?[...l.current.children].filter(S=>S.hasAttribute(tn)).map(S=>S.getAttribute(tn)):[],[]);(0,qe.useLayoutEffect)(()=>{let S=f(),R=s.current;if(!S.length)return;for(let T of[...u.keys()])S.includes(T)||u.delete(T);let b=S.filter(T=>R[T]!=null||u.get(T)?.initial!=null),M=b.reduce((T,K)=>T+(R[K]??u.get(K).initial),0),w=S.length>b.length?Math.max(0,100-M)/(S.length-b.length):0,k=S.map(T=>R[T]??u.get(T)?.initial??w),z=k.reduce((T,K)=>T+K,0)||1;k=k.map(T=>T*100/z),S.length===Object.keys(R).length&&S.every((T,K)=>Math.abs((R[T]??-1)-k[K])<Va)||g(Object.fromEntries(S.map((T,K)=>[T,k[K]])))},[p,f,u]);let m=(0,qe.useCallback)(()=>(_(S=>S+1),()=>_(S=>S+1)),[]),h=(0,qe.useMemo)(()=>({direction:e,sizes:d,configs:u,step:a,register:m,read:()=>f().map(S=>s.current[S]??0),dragging:S=>l.current?.toggleAttribute("data-resizing",S),resize:(S,R,b)=>{let M=f(),w=eg(S),k=w?M.indexOf(w):-1;if(k<0||k>=M.length-1)return;let z=M.map(G=>s.current[G]??0),y=R(z,M.map(G=>u.get(G)??{min:0,max:100,collapsible:!1,collapsed:0}),k);if(!y||y.every((G,C)=>Math.abs(G-z[C])<Va))return;let T=l.current;T&&b&&(T.setAttribute("data-snap",""),window.clearTimeout(E.current),E.current=window.setTimeout(()=>T.removeAttribute("data-snap"),240));let K=Object.fromEntries(M.map((G,C)=>[G,y[C]]));s.current=K,g(K),x.current?.(y.map(G=>Math.round(G*100)/100))}}),[e,d,u,a,m,f]),v=(0,qe.useCallback)(S=>{l.current=S,T5(o,S)},[o]);return(0,an.jsxs)(Ou.Provider,{value:h,children:[(0,an.jsx)("style",{href:"ui-resizable-clean",precedence:"default",children:N5}),(0,an.jsx)("div",{ref:v,className:["ui-rszc",i].filter(Boolean).join(" "),"data-direction":e,style:n,...c,children:r})]})}function Bu({defaultSize:e,minSize:t=0,maxSize:a=100,collapsible:i=!1,collapsedSize:n=0,id:r,className:o,style:c,children:l,...u}){let d=(0,qe.useContext)(Ou),g=(0,qe.useId)(),s=r??g,p=Vc(t,0,100);d?.configs.set(s,{min:p,max:Vc(a,p,100),collapsible:i,collapsed:Vc(n,0,p),initial:e}),(0,qe.useLayoutEffect)(()=>{if(d)return d.register()},[s]);let _=d?.sizes[s]??e,x=d?.configs.get(s),E=!!x?.collapsible&&_!=null&&_<=x.collapsed+Va,f=E&&_<=Va;return(0,an.jsx)("div",{id:s,className:["ui-rszc__panel",o].filter(Boolean).join(" "),[tn]:s,"data-collapsed":E?"":void 0,inert:f||void 0,style:{flex:`${_??1} 1 0px`,...c},...u,children:l})}function Fm({withHandle:e=!1,className:t,"aria-label":a,...i}){let n=(0,qe.useContext)(Ou),r=(0,qe.useRef)(null),o=(0,qe.useRef)(null),c=(0,qe.useRef)({}),[l,u]=(0,qe.useState)({}),[d,g]=(0,qe.useState)(!1),s=(n?.direction??"horizontal")==="horizontal";if((0,qe.useLayoutEffect)(()=>{let R=r.current;if(!R)return;let b=eg(R)??void 0,M=S5(R)??void 0;(b!==l.before||M!==l.after)&&u({before:b,after:M})}),!n)return null;let p=l.before?n.configs.get(l.before):void 0,_=l.before?n.sizes[l.before]:void 0,x=()=>s&&!!r.current&&getComputedStyle(r.current).direction==="rtl",E=R=>{let b=r.current,M=b?.parentElement;if(R.button!==0||!b||!M)return;R.preventDefault(),b.focus({preventScroll:!0});let w=M.getBoundingClientRect(),k=s?w.width/(M.offsetWidth||1):w.height/(M.offsetHeight||1),z=[...M.children].filter(y=>y.hasAttribute(tn)).reduce((y,T)=>y+(s?T.offsetWidth:T.offsetHeight),0)*(k||1);o.current={pos:s?R.clientX:R.clientY,px:Math.max(1,z),sizes:n.read(),sign:x()?-1:1},b.setPointerCapture(R.pointerId),g(!0),n.dragging(!0)},f=R=>{let b=o.current;if(!b||!r.current||!b.sizes.length)return;let M=((s?R.clientX:R.clientY)-b.pos)/b.px*100*b.sign;n.resize(r.current,(w,k,z)=>kr(b.sizes,k,z,M))},m=()=>{o.current&&(o.current=null,g(!1),n.dragging(!1))},h=()=>{let R=r.current;R&&n.resize(R,(b,M,w)=>{let k=M[w].collapsible?w:M[w+1].collapsible?w+1:-1;if(k<0)return null;let z=M[k],y=k===w?l.before:l.after,T=k===w?1:-1;if(b[k]<=z.collapsed+Va){let K=Vc(c.current[y??""]??z.initial??z.min,z.min,z.max);return kr(b,M,w,(K-b[k])*T,!0)}return y&&(c.current[y]=b[k]),kr(b,M,w,(z.collapsed-b[k])*T)},!0)},v=R=>{let b=r.current;if(!b)return;let M=n.step*(R.shiftKey?2:1),w=s?x()?"ArrowRight":"ArrowLeft":"ArrowUp",k=s?x()?"ArrowLeft":"ArrowRight":"ArrowDown";R.key===w||R.key===k?(R.preventDefault(),n.resize(b,(z,y,T)=>kr(z,y,T,R.key===k?M:-M,!0),!0)):R.key==="Home"||R.key==="End"?(R.preventDefault(),n.resize(b,(z,y,T)=>kr(z,y,T,(R.key==="Home"?y[T].min:y[T].max)-z[T],!0),!0)):R.key==="Enter"&&(R.preventDefault(),h())},S=()=>{let R=r.current;R&&n.resize(R,(b,M,w)=>M[w].initial==null?null:kr(b,M,w,M[w].initial-b[w],!0),!0)};return(0,an.jsx)("div",{ref:r,className:["ui-rszc__handle",t].filter(Boolean).join(" "),role:"separator",tabIndex:0,"aria-orientation":s?"vertical":"horizontal","aria-label":a??"Resize","aria-controls":l.before,"aria-valuenow":_!=null?Math.round(_):void 0,"aria-valuemin":p?Math.round(p.collapsible?p.collapsed:p.min):0,"aria-valuemax":p?Math.round(p.max):100,"data-dragging":d||void 0,onPointerDown:E,onPointerMove:f,onPointerUp:m,onPointerCancel:m,onLostPointerCapture:m,onDoubleClick:S,onKeyDown:v,...i,children:e&&(0,an.jsx)("span",{className:"ui-rszc__grip","aria-hidden":"true"})})}var Vc=(e,t,a)=>Math.min(a,Math.max(t,e));function eg(e){let t=e.previousElementSibling;for(;t&&!t.hasAttribute(tn);)t=t.previousElementSibling;return t?.getAttribute(tn)??null}function S5(e){let t=e.nextElementSibling;for(;t&&!t.hasAttribute(tn);)t=t.nextElementSibling;return t?.getAttribute(tn)??null}function kr(e,t,a,i,n=!1){let r=e.slice();if(Math.abs(i)<Va)return r;let o=i>0?a:a+1,c=[];if(i>0)for(let s=a+1;s<e.length;s++)c.push(s);else for(let s=a;s>=0;s--)c.push(s);let l=t[o],u=Math.abs(i),d=l.collapsible&&e[o]<=l.collapsed+Va&&l.min>l.collapsed;if(d){if(!n&&u<(l.min-l.collapsed)/2)return r;u=Math.max(u,l.min-l.collapsed)}if(u=Math.min(u,l.max-e[o]),u<=Va)return r;let g=0;for(let s of c){let p=t[s],_=u-g;if(_<=Va)break;let x=Math.max(0,e[s]-p.min),E=!(p.collapsible&&e[s]<=p.collapsed+Va);if(s===c[0]&&p.collapsible&&E&&_>x+(p.min-p.collapsed)/2&&e[o]+(e[s]-p.collapsed)<=l.max+Va){g+=e[s]-p.collapsed,r[s]=p.collapsed;break}if(!E)continue;let f=Math.min(x,_);r[s]=e[s]-f,g+=f}return d&&g<l.min-l.collapsed-Va?e.slice():(r[o]=e[o]+g,r)}function T5(e,t){typeof e=="function"?e(t):e&&(e.current=t)}var N5=`
/* Colors as variables \u2013 override them on .ui-rszc (see Theming in the docs) */
.ui-rszc {
  --ui-rszc-line: var(--aui-border, rgba(0, 0, 0, 0.06));
  --ui-rszc-line-active: rgba(0, 0, 0, 0.22);
  --ui-rszc-grip: var(--aui-surface, #ffffff);
  --ui-rszc-grip-edge: rgba(0, 0, 0, 0.1);
  --ui-rszc-focus: var(--aui-focus, rgba(0, 96, 226, 0.7));
  --ui-rszc-ease: var(--aui-ease, cubic-bezier(0.22, 1, 0.36, 1));

  /* Fills what it is put in; the panes share it by their sizes */
  display: flex;
  box-sizing: border-box;
  width: 100%;
  height: 100%;
  min-width: 0;
  min-height: 0;
  overflow: hidden;
}
.ui-rszc[data-direction="vertical"] { flex-direction: column; }
.ui-rszc *, .ui-rszc *::before, .ui-rszc *::after { box-sizing: border-box; }
.ui-rszc[data-resizing] { user-select: none; -webkit-user-select: none; }
.ui-rszc[data-direction="horizontal"][data-resizing] { cursor: col-resize; }
.ui-rszc[data-direction="vertical"][data-resizing] { cursor: row-resize; }
/* While dragging, iframes and text under the pointer don't catch it */
.ui-rszc[data-resizing] > .ui-rszc__panel { pointer-events: none; }

/* A pane: its share of the room, never pushed wider by its content; it scrolls when the content doesn't fit */
.ui-rszc__panel { position: relative; min-width: 0; min-height: 0; overflow: auto; }
.ui-rszc[data-snap] > .ui-rszc__panel { transition: flex-grow 220ms var(--ui-rszc-ease); }

/* The handle: a 0.5px hairline in the layout, a 12px grab strip over it */
.ui-rszc__handle {
  position: relative;
  z-index: 1;
  flex: none;
  outline: none;
  touch-action: none;
  user-select: none;
  border: 0 solid var(--ui-rszc-line);
  transition: border-color 150ms ease;
}
/* A border, so it stays one crisp device pixel on any screen */
.ui-rszc[data-direction="horizontal"] > .ui-rszc__handle { width: 0; border-inline-start-width: 0.5px; cursor: col-resize; }
.ui-rszc[data-direction="vertical"] > .ui-rszc__handle { height: 0; border-top-width: 0.5px; cursor: row-resize; }
.ui-rszc__handle::after { content: ""; position: absolute; border-radius: 4px; }
.ui-rszc[data-direction="horizontal"] > .ui-rszc__handle::after { top: 0; bottom: 0; left: -6px; right: -6px; }
.ui-rszc[data-direction="vertical"] > .ui-rszc__handle::after { left: 0; right: 0; top: -6px; bottom: -6px; }
/* The line firms up under the pointer (after a short rest, so passing over it stays calm) and while dragging */
.ui-rszc__handle:hover { border-color: var(--ui-rszc-line-active); transition-delay: 120ms; }
.ui-rszc__handle[data-dragging], .ui-rszc__handle:focus-visible { border-color: var(--ui-rszc-line-active); transition-delay: 0ms; }
/* Keyboard focus: the ring around the grab strip, inside it, so the panes' edges never cut it */
.ui-rszc__handle:focus-visible::after { outline: 2px solid var(--ui-rszc-focus); outline-offset: -2px; }

/* The grip: a small white pill on the line */
.ui-rszc__grip {
  position: absolute;
  z-index: 1;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  border-radius: 999px;
  background: var(--ui-rszc-grip);
  box-shadow: 0 0 0 0.5px var(--ui-rszc-grip-edge), 0 1px 2px rgba(0, 0, 0, 0.06);
  pointer-events: none;
}
.ui-rszc[data-direction="horizontal"] .ui-rszc__grip { width: 6px; height: 24px; }
.ui-rszc[data-direction="vertical"] .ui-rszc__grip { width: 24px; height: 6px; }

/* Touch screens: a wider strip for the finger and a bigger grip */
@media (pointer: coarse) {
  .ui-rszc[data-direction="horizontal"] > .ui-rszc__handle::after { left: -12px; right: -12px; }
  .ui-rszc[data-direction="vertical"] > .ui-rszc__handle::after { top: -12px; bottom: -12px; }
  .ui-rszc[data-direction="horizontal"] .ui-rszc__grip { width: 8px; height: 32px; }
  .ui-rszc[data-direction="vertical"] .ui-rszc__grip { width: 32px; height: 8px; }
}

@media (prefers-reduced-motion: reduce) {
  .ui-rszc[data-snap] > .ui-rszc__panel { transition: none; }
  .ui-rszc__handle { transition: none; }
}

/* Windows high contrast: the line keeps a system color */
@media (forced-colors: active) {
  .ui-rszc__handle { border-color: CanvasText; }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-rszc {
  --ui-rszc-line: var(--aui-border, rgba(255, 255, 255, 0.08));
  --ui-rszc-line-active: rgba(255, 255, 255, 0.3);
  --ui-rszc-grip: var(--aui-surface, #1f1f22);
  --ui-rszc-grip-edge: rgba(255, 255, 255, 0.16);
  --ui-rszc-focus: var(--aui-focus, rgba(77, 141, 255, 0.8));
}
`;var ta=N(D(),1);function Uu(){return(0,ta.jsxs)("div",{style:{width:"100%"},children:[(0,ta.jsx)("p",{style:{margin:"0 0 12px",textAlign:"center",fontSize:12},children:"Geser pemisah atau gunakan tombol panah."}),(0,ta.jsxs)(Jm,{style:{height:210,border:"1px solid color-mix(in srgb, currentColor 18%, transparent)",borderRadius:10},children:[(0,ta.jsxs)(Bu,{defaultSize:35,minSize:22,style:{padding:16,background:"color-mix(in srgb, currentColor 5%, transparent)"},children:[(0,ta.jsx)("strong",{children:"Workspace"}),(0,ta.jsxs)("ul",{style:{listStyle:"none",padding:0,lineHeight:2},children:[(0,ta.jsx)("li",{children:"Ringkasan"}),(0,ta.jsx)("li",{children:"Tiket"}),(0,ta.jsx)("li",{children:"Anggota"})]})]}),(0,ta.jsx)(Fm,{withHandle:!0,"aria-label":"Ubah lebar panel navigasi",style:{borderColor:"color-mix(in srgb, currentColor 34%, transparent)"}}),(0,ta.jsxs)(Bu,{minSize:35,style:{padding:16},children:[(0,ta.jsx)("strong",{children:"Ringkasan tiket"}),(0,ta.jsx)("p",{children:"3 tiket menunggu balasan."}),(0,ta.jsx)("p",{style:{borderTop:"1px solid color-mix(in srgb, currentColor 14%, transparent)",paddingTop:10},children:"#HT-1042 \xB7 Penagihan"})]})]})]})}var $t=N(de(),1),nn=N(D(),1);function ag({orientation:e="vertical",type:t="hover",fade:a=!1,maxHeight:i,viewportRef:n,onScroll:r,className:o,style:c,children:l,"aria-label":u,"aria-labelledby":d,ref:g,...s}){let p=(0,$t.useRef)(null),_=(0,$t.useRef)(null),x=(0,$t.useRef)(null),E=(0,$t.useRef)({y:null,x:null}),f=(0,$t.useRef)(0),m=(0,$t.useRef)(null),[h,v]=(0,$t.useState)(!1),S=e!=="horizontal",R=e!=="vertical",b=(0,$t.useCallback)(()=>{let C=_.current,A=p.current;if(!C||!A)return;let H=getComputedStyle(A),L=H.direction==="rtl",I=parseFloat(H.getPropertyValue("--ui-sac-fade"))||24,O={y:S&&C.scrollHeight-C.clientHeight>1,x:R&&C.scrollWidth-C.clientWidth>1};for(let q of["y","x"]){A.toggleAttribute(`data-scroll-${q}`,O[q]);let Y=E.current[q],Z=Y?.parentElement;if(!O[q]||!Y||!Z)continue;let X=q==="y"?C.clientHeight:C.clientWidth,j=q==="y"?C.scrollHeight:C.scrollWidth,B=Math.abs(q==="y"?C.scrollTop:C.scrollLeft),P=q==="y"?Z.clientHeight:Z.clientWidth,$=Math.max(Math.min(24,P),Math.round(P*X/j)),J=j-X>0?(P-$)*Math.min(B,j-X)/(j-X):0;q==="y"?(Y.style.height=`${$}px`,Y.style.transform=`translate3d(0, ${J}px, 0)`):(Y.style.width=`${$}px`,Y.style.transform=`translate3d(${L?-J:J}px, 0, 0)`);let ee=j-X-B;A.style.setProperty(`--ui-sac-${q}-start`,`${Math.min(B,I)}px`),A.style.setProperty(`--ui-sac-${q}-end`,`${Math.min(Math.max(ee,0),I)}px`)}O.y||(A.style.setProperty("--ui-sac-y-start","0px"),A.style.setProperty("--ui-sac-y-end","0px")),O.x||(A.style.setProperty("--ui-sac-x-start","0px"),A.style.setProperty("--ui-sac-x-end","0px")),v(O.x||O.y)},[R,S]);(0,$t.useLayoutEffect)(()=>{if(b(),typeof ResizeObserver>"u")return;let C=new ResizeObserver(()=>b());return _.current&&C.observe(_.current),x.current&&C.observe(x.current),()=>C.disconnect()},[b]),(0,$t.useEffect)(()=>()=>window.clearTimeout(f.current),[]);let M=C=>{b();let A=p.current;A&&(A.setAttribute("data-scrolling",""),window.clearTimeout(f.current),f.current=window.setTimeout(()=>A.removeAttribute("data-scrolling"),800)),r?.(C)},w=C=>A=>{let H=_.current,L=E.current[C],I=L?.parentElement;if(A.button!==0||!H||!L||!I)return;A.preventDefault(),A.stopPropagation();let O=I.getBoundingClientRect(),q=C==="y"?O.height/(I.offsetHeight||1):O.width/(I.offsetWidth||1),Y=C==="y"?I.clientHeight:I.clientWidth,Z=C==="y"?L.offsetHeight:L.offsetWidth,X=C==="y"?H.scrollHeight-H.clientHeight:H.scrollWidth-H.clientWidth;m.current={axis:C,from:C==="y"?A.clientY:A.clientX,start:C==="y"?H.scrollTop:H.scrollLeft,per:X/Math.max(1,Y-Z)/(q||1)},L.setPointerCapture(A.pointerId),p.current?.setAttribute("data-dragging","")},k=C=>{let A=m.current,H=_.current;if(!A||!H)return;let L=((A.axis==="y"?C.clientY:C.clientX)-A.from)*A.per;A.axis==="y"?H.scrollTop=A.start+L:H.scrollLeft=A.start+L},z=()=>{m.current=null,p.current?.removeAttribute("data-dragging")},y=C=>A=>{let H=_.current,L=E.current[C];if(A.button!==0||!H||!L||A.target===L)return;A.preventDefault();let I=L.getBoundingClientRect(),O=C==="y"?A.clientY<I.top:getComputedStyle(H).direction==="rtl"?A.clientX>I.right:A.clientX<I.left,q=(C==="y"?H.clientHeight:H.clientWidth)*.9*(O?-1:1),Y=C==="x"&&getComputedStyle(H).direction==="rtl"?-1:1,Z=!window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;H.scrollBy({[C==="y"?"top":"left"]:q*Y,behavior:Z?"smooth":"auto"})},T=(0,$t.useCallback)(C=>{_.current=C,tg(n,C)},[n]),K=(0,$t.useCallback)(C=>{p.current=C,tg(g,C)},[g]),G=C=>(0,nn.jsx)("div",{className:"ui-sac__bar","data-axis":C,"aria-hidden":"true",onPointerDown:y(C),children:(0,nn.jsx)("div",{className:"ui-sac__thumb",ref:A=>{E.current[C]=A},onPointerDown:w(C),onPointerMove:k,onPointerUp:z,onPointerCancel:z,onLostPointerCapture:z})});return(0,nn.jsxs)("div",{ref:K,className:["ui-sac",o].filter(Boolean).join(" "),"data-orientation":e,"data-type":t,"data-fade":a?"":void 0,style:i!=null?{maxHeight:i,...c}:c,...s,children:[(0,nn.jsx)("style",{href:"ui-scroll-area-clean",precedence:"default",children:z5}),(0,nn.jsx)("div",{ref:T,className:"ui-sac__viewport",tabIndex:h?0:void 0,role:u||d?"region":void 0,"aria-label":u,"aria-labelledby":d,onScroll:M,children:(0,nn.jsx)("div",{ref:x,className:"ui-sac__content",children:l})}),S&&G("y"),R&&G("x")]})}function tg(e,t){typeof e=="function"?e(t):e&&(e.current=t)}var z5=`
/* The fades' lengths animate as you near an end */
@property --ui-sac-y-start { syntax: "<length>"; inherits: true; initial-value: 0px; }
@property --ui-sac-y-end { syntax: "<length>"; inherits: true; initial-value: 0px; }
@property --ui-sac-x-start { syntax: "<length>"; inherits: true; initial-value: 0px; }
@property --ui-sac-x-end { syntax: "<length>"; inherits: true; initial-value: 0px; }

/* Colors and sizes as variables \u2013 override them on .ui-sac (see Theming in the docs) */
.ui-sac {
  --ui-sac-thumb: rgba(0, 0, 0, 0.2);
  --ui-sac-thumb-hover: rgba(0, 0, 0, 0.34);
  --ui-sac-thumb-active: rgba(0, 0, 0, 0.45);
  --ui-sac-size: 5px;
  --ui-sac-size-hover: 7px;
  --ui-sac-inset: 2px;
  --ui-sac-fade: 24px;
  --ui-sac-focus: var(--aui-focus, rgba(0, 96, 226, 0.7));
  --ui-sac-ease: var(--aui-ease, cubic-bezier(0.22, 1, 0.36, 1));

  /* A column, so a height or max-height on the box is what the viewport fills */
  position: relative;
  display: flex;
  flex-direction: column;
  box-sizing: border-box;
  min-width: 0;
  min-height: 0;
  overflow: hidden;
}
.ui-sac *, .ui-sac *::before, .ui-sac *::after { box-sizing: border-box; }

/* The element that scrolls: the browser's own scrolling, its bar hidden \u2013 ours is drawn on top */
.ui-sac__viewport {
  flex: 1 1 auto;
  min-width: 0;
  min-height: 0;
  border-radius: inherit;
  overflow: hidden;
  overscroll-behavior: contain;
  scrollbar-width: none;
  -webkit-overflow-scrolling: touch;
}
.ui-sac__viewport::-webkit-scrollbar { display: none; }
.ui-sac[data-orientation="vertical"] > .ui-sac__viewport { overflow-y: auto; }
.ui-sac[data-orientation="horizontal"] > .ui-sac__viewport { overflow-x: auto; }
.ui-sac[data-orientation="both"] > .ui-sac__viewport { overflow: auto; }
.ui-sac__viewport:focus { outline: none; }
/* Inside the box, so no card edge or overflow cuts it */
.ui-sac__viewport:focus-visible { outline: 2px solid var(--ui-sac-focus); outline-offset: -2px; }

/* Sideways the content keeps its natural width, so a wide row really overflows; text still wraps at the box */
.ui-sac:not([data-orientation="vertical"]) .ui-sac__content { min-width: fit-content; }

/* Soft fades where there is more \u2013 a mask, so it works on any background */
.ui-sac[data-fade][data-scroll-y] > .ui-sac__viewport {
  -webkit-mask-image: linear-gradient(to bottom, transparent, #000 var(--ui-sac-y-start), #000 calc(100% - var(--ui-sac-y-end)), transparent);
  mask-image: linear-gradient(to bottom, transparent, #000 var(--ui-sac-y-start), #000 calc(100% - var(--ui-sac-y-end)), transparent);
}
.ui-sac[data-fade][data-scroll-x]:not([data-scroll-y]) > .ui-sac__viewport {
  -webkit-mask-image: linear-gradient(to right, transparent, #000 var(--ui-sac-x-start), #000 calc(100% - var(--ui-sac-x-end)), transparent);
  mask-image: linear-gradient(to right, transparent, #000 var(--ui-sac-x-start), #000 calc(100% - var(--ui-sac-x-end)), transparent);
}
.ui-sac[data-fade][dir="rtl"][data-scroll-x]:not([data-scroll-y]) > .ui-sac__viewport,
[dir="rtl"] .ui-sac[data-fade][data-scroll-x]:not([data-scroll-y]) > .ui-sac__viewport {
  -webkit-mask-image: linear-gradient(to left, transparent, #000 var(--ui-sac-x-start), #000 calc(100% - var(--ui-sac-x-end)), transparent);
  mask-image: linear-gradient(to left, transparent, #000 var(--ui-sac-x-start), #000 calc(100% - var(--ui-sac-x-end)), transparent);
}
.ui-sac[data-fade] {
  transition: --ui-sac-y-start 160ms ease, --ui-sac-y-end 160ms ease, --ui-sac-x-start 160ms ease, --ui-sac-x-end 160ms ease;
}

/* The bar: a 10px strip over the content's edge, the thumb in it \u2013 hidden until there is something to scroll */
.ui-sac__bar {
  position: absolute;
  z-index: 1;
  display: none;
  opacity: 0;
  touch-action: none;
  user-select: none;
  transition: opacity 280ms var(--ui-sac-ease);
}
.ui-sac__bar[data-axis="y"] { top: var(--ui-sac-inset); bottom: var(--ui-sac-inset); inset-inline-end: 0; width: 10px; }
.ui-sac__bar[data-axis="x"] { left: var(--ui-sac-inset); right: var(--ui-sac-inset); bottom: 0; height: 10px; }
/* Both bars: each stops short of the corner the other one runs into */
.ui-sac[data-scroll-y][data-scroll-x] > .ui-sac__bar[data-axis="y"] { bottom: 10px; }
.ui-sac[data-scroll-y][data-scroll-x] > .ui-sac__bar[data-axis="x"] { inset-inline-end: 10px; }
.ui-sac[data-scroll-y] > .ui-sac__bar[data-axis="y"], .ui-sac[data-scroll-x] > .ui-sac__bar[data-axis="x"] { display: block; }

.ui-sac__thumb {
  position: absolute;
  border-radius: 999px;
  background: var(--ui-sac-thumb);
  cursor: default;
  transition: background-color 150ms ease, width 150ms var(--ui-sac-ease), height 150ms var(--ui-sac-ease);
  will-change: transform;
}
/* A wider, invisible grab area around the thin thumb */
.ui-sac__thumb::before { content: ""; position: absolute; inset: -4px; }
.ui-sac__bar[data-axis="y"] > .ui-sac__thumb { top: 0; inset-inline-end: var(--ui-sac-inset); width: var(--ui-sac-size); }
.ui-sac__bar[data-axis="x"] > .ui-sac__thumb { inset-inline-start: 0; bottom: var(--ui-sac-inset); height: var(--ui-sac-size); }
.ui-sac__bar[data-axis="y"]:hover > .ui-sac__thumb, .ui-sac[data-dragging] > .ui-sac__bar[data-axis="y"] > .ui-sac__thumb { width: var(--ui-sac-size-hover); }
.ui-sac__bar[data-axis="x"]:hover > .ui-sac__thumb, .ui-sac[data-dragging] > .ui-sac__bar[data-axis="x"] > .ui-sac__thumb { height: var(--ui-sac-size-hover); }
.ui-sac__bar:hover > .ui-sac__thumb { background: var(--ui-sac-thumb-hover); }
.ui-sac[data-dragging] .ui-sac__thumb { background: var(--ui-sac-thumb-active); }
.ui-sac[data-dragging] { user-select: none; }

/* When it shows: hover \u2013 while the pointer is over the box or it scrolls \xB7 scroll \u2013 only while it scrolls \xB7 always */
.ui-sac[data-type="always"] > .ui-sac__bar,
.ui-sac[data-scrolling] > .ui-sac__bar,
.ui-sac[data-dragging] > .ui-sac__bar { opacity: 1; transition-duration: 120ms; }
@media (hover: hover) {
  .ui-sac[data-type="hover"]:hover > .ui-sac__bar { opacity: 1; transition-duration: 120ms; }
}
/* Faded out it lets the pointer through to the content under it */
.ui-sac > .ui-sac__bar { pointer-events: none; }
.ui-sac:is([data-type="always"], [data-scrolling], [data-dragging]) > .ui-sac__bar { pointer-events: auto; }
@media (hover: hover) {
  .ui-sac[data-type="hover"]:hover > .ui-sac__bar { pointer-events: auto; }
}

/* Touch screens: the finger scrolls the content \u2013 the bar only shows where you are, a little thicker */
@media (pointer: coarse) {
  .ui-sac { --ui-sac-size: 4px; --ui-sac-size-hover: 4px; }
  .ui-sac > .ui-sac__bar { pointer-events: none; }
}

@media (prefers-reduced-motion: reduce) {
  .ui-sac__bar, .ui-sac__thumb, .ui-sac[data-fade] { transition-duration: 1ms !important; }
}

/* Windows high contrast: the thumb keeps a system color */
@media (forced-colors: active) {
  .ui-sac__thumb { background: CanvasText; }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-sac {
  --ui-sac-thumb: rgba(255, 255, 255, 0.2);
  --ui-sac-thumb-hover: rgba(255, 255, 255, 0.34);
  --ui-sac-thumb-active: rgba(255, 255, 255, 0.46);
  --ui-sac-focus: var(--aui-focus, rgba(77, 141, 255, 0.8));
}
`;var Gc=N(D(),1);function qu(){return(0,Gc.jsx)(ag,{maxHeight:120,type:"always","aria-label":"Aktivitas",children:Array.from({length:8},(e,t)=>(0,Gc.jsxs)("p",{children:["Aktivitas #",t+1]},t))})}var Ot=N(de(),1),Ea=N(D(),1);function ig({options:e,value:t,defaultValue:a,onChange:i,size:n="md",variant:r="buttons",fullWidth:o=!1,kind:c="radio",disabled:l=!1,"aria-label":u,"aria-labelledby":d,className:g}){let s=(0,Ot.useMemo)(()=>{let j=new Set;return(Array.isArray(e)?e:[]).filter(B=>!B||B.value==null||j.has(String(B.value))?!1:(j.add(String(B.value)),!0))},[e]),p=n==="sm"||n==="lg"?n:"md",_=r==="tray"||r==="underline"?r:"buttons",[x,E]=(0,Ot.useState)(()=>a??s.find(j=>!j.disabled)?.value),f=t!==void 0?t:x,m=(0,Ot.useRef)(null),h=(0,Ot.useRef)(null),v=(0,Ot.useRef)(null),S=(0,Ot.useRef)(null),R=(0,Ot.useRef)(f);R.current=f;let b=(0,Ot.useRef)(!1),M=(0,Ot.useRef)(0),w=(0,Ot.useRef)(void 0),k=(0,Ot.useRef)(null),z=()=>Array.from(v.current?.querySelectorAll(":scope > .ui-segc__opt")??[]),y=s.findIndex(j=>j.value===f),T=y>=0?y:s.findIndex(j=>!j.disabled),K=j=>{let B=s.find(P=>P.value===j);!B||B.disabled||l||j===R.current||(R.current=j,t===void 0&&E(j),i?.(j))},G=()=>{let j=z();if(!j.length||!v.current)return;let B=getComputedStyle(j[0]),P=parseFloat(B.paddingLeft)+parseFloat(B.paddingRight),$=j.map(J=>J.firstElementChild.offsetWidth+P);o?(v.current.style.setProperty("--ui-segc-min",`${Math.max(...$)}px`),j.forEach(J=>J.style.width="")):j.forEach((J,ee)=>J.style.width=`${$[ee]}px`)},C=j=>{let B=v.current,P=S.current;if(!B||!P)return;let $=B.querySelector(":scope > .ui-segc__opt[data-active]");if(!$||!$.offsetWidth){P.style.opacity="0";return}let J=$.offsetLeft,ee=$.offsetWidth;if(_==="underline"){let ye=$.firstElementChild;J+=ye.offsetLeft,ee=ye.offsetWidth}let ge=!P.dataset.ready||!j&&!b.current,$e=parseFloat(P.style.left)||0;!ge&&J!==$e&&(P.dataset.dir=J>$e?"right":"left"),ge&&(P.style.transition="none"),P.style.opacity="1",P.style.left=`${J}px`,P.style.right=`${B.clientWidth-J-ee}px`,ge&&(P.dataset.ready="1",P.offsetWidth,P.style.transition="")},A=()=>{let j=h.current;if(!j)return;let B=j.scrollWidth-j.clientWidth;m.current?.toggleAttribute("data-overflow",B>1),j.style.setProperty("--ui-segc-fade-l",j.scrollLeft>1?"24px":"0px"),j.style.setProperty("--ui-segc-fade-r",j.scrollLeft<B-1?"24px":"0px")},H=j=>{let B=h.current,P=v.current,$=P?.querySelector(":scope > .ui-segc__opt[data-active]");if(!B||!P||!$||B.scrollWidth<=B.clientWidth+1)return;let J=P.offsetLeft+$.offsetLeft-(B.clientWidth-$.offsetWidth)/2;B.scrollTo({left:Math.max(0,J),behavior:j?"smooth":"auto"})};(0,Ot.useLayoutEffect)(()=>{let j=v.current,B=h.current;if(!j||!B)return;let P=()=>{G(),C(!1),A()};P();let $=requestAnimationFrame(()=>m.current?.setAttribute("data-ready","")),J=0,ee=new ResizeObserver(()=>{cancelAnimationFrame(J),J=requestAnimationFrame(P)});return ee.observe(B),ee.observe(j),j.querySelectorAll(".ui-segc__opt, .ui-segc__content").forEach(ge=>ee.observe(ge)),()=>{ee.disconnect(),cancelAnimationFrame(J),cancelAnimationFrame($)}},[s.length,o,_,p]),(0,Ot.useLayoutEffect)(()=>{if(w.current===f)return;let j=w.current===void 0;w.current=f,j||(b.current=!0,clearTimeout(M.current),M.current=window.setTimeout(()=>b.current=!1,240)),C(!j),H(!j);let B=v.current;!j&&B&&B.contains(document.activeElement)&&z()[y]?.focus({preventScroll:!0})},[f]),(0,Ot.useEffect)(()=>()=>clearTimeout(M.current),[]);let L=j=>{let B=s.filter(ge=>!ge.disabled);if(!B.length||l)return;let P=c==="radio"?["ArrowLeft","ArrowUp"]:["ArrowLeft"],$=c==="radio"?["ArrowRight","ArrowDown"]:["ArrowRight"],J=B.findIndex(ge=>ge.value===R.current),ee;P.includes(j.key)?ee=B[(J-1+B.length)%B.length]:$.includes(j.key)?ee=B[(J+1)%B.length]:j.key==="Home"?ee=B[0]:j.key==="End"&&(ee=B[B.length-1]),ee&&(j.preventDefault(),K(ee.value),z()[s.indexOf(ee)]?.focus())},I=j=>{let B=-1,P=1/0;return z().forEach(($,J)=>{let ee=$.getBoundingClientRect(),ge=j<ee.left?ee.left-j:j>ee.right?j-ee.right:0;ge<P&&(P=ge,B=J)}),s[B]},O=()=>{k.current=null,m.current?.removeAttribute("data-pressed")},q=j=>{if(l||j.button!==0)return;let B=I(j.clientX);if(!B||B.disabled)return;let P=j.pointerType==="touch",$=!P||B.value===R.current;if(k.current={id:j.pointerId,touch:P,drag:$,x:j.clientX,moved:!1},$&&m.current?.setAttribute("data-pressed",""),!P){K(B.value);try{j.currentTarget.setPointerCapture(j.pointerId)}catch{}}},Y=j=>{let B=k.current;if(!B||B.id!==j.pointerId||!B.moved&&Math.abs(j.clientX-B.x)<(B.touch?8:3)||(B.moved=!0,!B.drag))return;let P=I(j.clientX);P&&!P.disabled&&K(P.value)},Z=j=>{let B=k.current;if(!(!B||B.id!==j.pointerId)){if(B.touch&&!B.moved){let P=I(j.clientX);P&&K(P.value)}O()}},X=c==="tabs";return(0,Ea.jsxs)("div",{ref:m,className:["ui-segc",g].filter(Boolean).join(" "),"data-size":p,"data-variant":_,"data-full":o||void 0,"data-disabled":l||void 0,children:[(0,Ea.jsx)("style",{href:"ui-segmented-control-clean",precedence:"default",children:C5}),(0,Ea.jsx)("div",{ref:h,className:"ui-segc__scroller",onScroll:A,children:(0,Ea.jsxs)("div",{ref:v,className:"ui-segc__track",role:X?"tablist":"radiogroup","aria-label":u,"aria-labelledby":d,"aria-disabled":l||void 0,"aria-orientation":X?"horizontal":void 0,onKeyDown:L,onPointerDown:q,onPointerMove:Y,onPointerUp:Z,onPointerCancel:O,onLostPointerCapture:O,children:[(0,Ea.jsx)("span",{ref:S,className:"ui-segc__pill","aria-hidden":"true"}),s.map((j,B)=>{let P=B===y,$=j.label??(j.icon?null:String(j.value)),J=M5(j.count);return(0,Ea.jsx)("button",{type:"button",className:"ui-segc__opt",role:X?"tab":"radio","aria-checked":X?void 0:P,"aria-selected":X?P:void 0,"aria-controls":X?j.controls:void 0,"aria-label":j.ariaLabel,"data-active":P||void 0,disabled:j.disabled||l,tabIndex:B===T?0:-1,onClick:()=>K(j.value),children:(0,Ea.jsxs)("span",{className:"ui-segc__content",children:[j.icon&&(0,Ea.jsx)("span",{className:"ui-segc__icon",onErrorCapture:ee=>ee.target.style.visibility="hidden",children:j.icon}),$!=null&&(0,Ea.jsx)("span",{className:"ui-segc__label",dir:"auto",children:$}),J!=null&&J!==""&&(0,Ea.jsx)("span",{className:"ui-segc__count",children:J},String(J)),j.badge!=null&&(0,Ea.jsx)("span",{className:"ui-segc__badge",children:j.badge})]})},String(j.value))})]})})]})}var M5=e=>typeof e=="number"?Number.isFinite(e)?e.toLocaleString("en-US"):null:e,C5=`
/* Animatable custom properties: the equal segment width and the soft edges glide too */
@property --ui-segc-min { syntax: "<length>"; inherits: true; initial-value: 0px; }
@property --ui-segc-fade-l { syntax: "<length>"; inherits: false; initial-value: 0px; }
@property --ui-segc-fade-r { syntax: "<length>"; inherits: false; initial-value: 0px; }

.ui-segc {
  --ui-segc-ink: var(--aui-ink, rgba(0, 0, 0, 0.88));
  --ui-segc-text: var(--aui-muted, rgba(0, 0, 0, 0.61));
  --ui-segc-hover-text: rgba(0, 0, 0, 0.75);
  --ui-segc-line: var(--aui-border, rgba(0, 0, 0, 0.06));
  --ui-segc-wash: var(--aui-subtle, rgba(0, 0, 0, 0.03));
  --ui-segc-fill: rgba(0, 0, 0, 0.06);
  --ui-segc-track: var(--aui-subtle, rgba(0, 0, 0, 0.04));
  --ui-segc-card: var(--aui-surface, #ffffff);
  --ui-segc-card-shadow: 0 0 0 0.5px rgba(0, 0, 0, 0.06), 0 1px 1px -1px rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.05);
  --ui-segc-accent: rgba(0, 96, 226, 0.765);
  --ui-segc-accent-soft: rgba(0, 96, 226, 0.08);
  --ui-segc-focus: var(--aui-focus, rgba(0, 96, 226, 0.7));
  --ui-segc-ease: cubic-bezier(0.25, 0.9, 0.3, 1);
  /* Size: md \u2013 28px chips, 4px 10px */
  --ui-segc-h: 28px;
  --ui-segc-px: 10px;
  --ui-segc-fs: 13px;
  --ui-segc-lh: 20px;
  --ui-segc-icon: 16px;
  --ui-segc-gap: 8px;
  --ui-segc-pad: 2px;
  --ui-segc-ring: 4px;
  box-sizing: border-box;
  display: inline-flex;
  max-width: 100%;
  min-width: 0;
  vertical-align: middle;
  border-radius: calc(var(--aui-radius, 7px) + 1px);
  font-family: var(--aui-font, "Inter", "InterVariable", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif);
  font-size: var(--ui-segc-fs);
  font-weight: 500;
  line-height: var(--ui-segc-lh);
  color: var(--ui-segc-text);
  -webkit-font-smoothing: antialiased;
}
.ui-segc[data-size="sm"] { --ui-segc-h: 24px; --ui-segc-px: 8px; --ui-segc-fs: 12px; --ui-segc-lh: 16px; --ui-segc-icon: 14px; --ui-segc-gap: 6px; }
.ui-segc[data-size="lg"] { --ui-segc-h: 32px; --ui-segc-px: 12px; --ui-segc-icon: 16px; --ui-segc-gap: 8px; }
.ui-segc[data-full] { display: flex; width: 100%; }
.ui-segc[data-disabled] { opacity: 0.5; pointer-events: none; }
.ui-segc *, .ui-segc *::before, .ui-segc *::after { box-sizing: border-box; }
:where(.ui-segc) button { margin: 0; padding: 0; border: 0; background: none; font: inherit; color: inherit; cursor: pointer; }
:where(.ui-segc) svg { display: block; flex: none; }

/* Scrolls sideways only when it doesn't fit; the padding keeps focus rings from being cut off */
.ui-segc__scroller {
  position: relative;
  flex: 1;
  min-width: 0;
  overflow-x: auto;
  overflow-y: hidden;
  padding: var(--ui-segc-pad);
  border-radius: inherit;
  overscroll-behavior-x: contain;
  scrollbar-width: none;
  -webkit-mask-image: linear-gradient(to right, transparent, #000 var(--ui-segc-fade-l), #000 calc(100% - var(--ui-segc-fade-r)), transparent);
  mask-image: linear-gradient(to right, transparent, #000 var(--ui-segc-fade-l), #000 calc(100% - var(--ui-segc-fade-r)), transparent);
  transition: --ui-segc-fade-l 160ms ease, --ui-segc-fade-r 160ms ease;
}
.ui-segc__scroller::-webkit-scrollbar { display: none; }

.ui-segc__track {
  position: relative;
  display: flex;
  width: max-content;
  min-width: 100%;
  /* Horizontal drags move the indicator; vertical ones still scroll the page */
  touch-action: pan-y;
  -webkit-user-select: none;
  user-select: none;
  -webkit-tap-highlight-color: transparent;
}
/* When it scrolls, swipes scroll it instead of dragging the indicator */
.ui-segc[data-overflow] .ui-segc__track { touch-action: pan-x pan-y; }
/* Equal segments, each as wide as the widest one needs */
.ui-segc[data-full] .ui-segc__track { display: grid; grid-auto-flow: column; grid-auto-columns: minmax(var(--ui-segc-min), 1fr); }
.ui-segc[data-ready] .ui-segc__track { transition: --ui-segc-min 200ms var(--ui-segc-ease); }

/* An option */
.ui-segc__opt {
  position: relative;
  z-index: 1;
  display: flex;
  flex: none;
  align-items: center;
  justify-content: center;
  height: var(--ui-segc-h);
  padding: 0 var(--ui-segc-px);
  overflow: clip;
  border-radius: calc(var(--aui-radius, 7px) - 1px);
  white-space: nowrap;
  /* Hover washes are short and crisp, in and out */
  transition: color 90ms ease, background-color 90ms ease;
}
.ui-segc[data-ready]:not([data-full]) .ui-segc__opt { transition: color 90ms ease, background-color 90ms ease, width 200ms var(--ui-segc-ease); }
.ui-segc__opt[data-active] { color: var(--ui-segc-ink); }
.ui-segc__opt:disabled { opacity: 0.4; cursor: not-allowed; }
.ui-segc__opt:focus-visible { outline: 2px solid var(--ui-segc-focus); outline-offset: -2px; }
@media (hover: hover) {
  .ui-segc__opt:not([data-active]):not(:disabled):hover { background-color: var(--ui-segc-wash); }
}

.ui-segc__content { display: inline-flex; flex: none; align-items: center; gap: 6px; }
.ui-segc[data-size="sm"] .ui-segc__content { gap: 5px; }
.ui-segc__icon { display: grid; place-items: center; width: var(--ui-segc-icon); height: var(--ui-segc-icon); color: var(--aui-muted, rgba(0, 0, 0, 0.447)); transition: color 90ms ease; }
.ui-segc__opt[data-active] .ui-segc__icon { color: var(--ui-segc-ink); }
.ui-segc__icon svg, .ui-segc__icon img { width: 100%; height: 100%; }
/* Images fill the tile without leaving it, whatever their shape */
.ui-segc__icon { overflow: hidden; }
.ui-segc__icon img { display: block; object-fit: contain; }
.ui-segc__label { display: block; }

.ui-segc__count {
  display: inline-grid;
  place-items: center;
  min-width: 16px;
  height: 16px;
  padding: 0 4px;
  border-radius: var(--aui-radius-sm, 5px);
  background: var(--ui-segc-fill);
  font-size: 11px;
  line-height: 16px;
  font-weight: 500;
  font-variant-numeric: tabular-nums;
  color: var(--ui-segc-text);
  animation: ui-segc-in 200ms var(--ui-segc-ease) both;
}
.ui-segc__opt[data-active] .ui-segc__count { background: var(--ui-segc-card); box-shadow: 0 0 0 0.5px var(--ui-segc-line); color: var(--ui-segc-ink); }
.ui-segc[data-size="sm"] .ui-segc__count { min-width: 14px; height: 14px; padding: 0 3px; border-radius: calc(var(--aui-radius-sm, 5px) - 1px); font-size: 10px; line-height: 14px; }
.ui-segc__badge {
  display: inline-flex;
  align-items: center;
  height: 18px;
  padding: 0 6px;
  border-radius: var(--aui-radius-sm, 5px);
  background: var(--ui-segc-accent-soft);
  font-size: 11px;
  line-height: 16px;
  font-weight: 500;
  color: var(--ui-segc-accent);
}
.ui-segc[data-size="sm"] .ui-segc__badge { height: 16px; padding: 0 5px; font-size: 10px; }

/* The indicator: left and right edges slide separately \u2013 the one facing the target leads a touch. Short and crisp */
.ui-segc__pill {
  position: absolute;
  top: 0;
  bottom: 0;
  left: 0;
  right: 100%;
  z-index: 0;
  border-radius: calc(var(--aui-radius, 7px) - 1px);
  background: var(--ui-segc-fill);
  opacity: 0;
  pointer-events: none;
  transition: left 200ms var(--ui-segc-ease), right 200ms var(--ui-segc-ease), scale 120ms var(--ui-segc-ease), opacity 120ms ease;
}
.ui-segc__pill[data-dir="right"] { transition-duration: 220ms, 160ms, 120ms, 120ms; }
.ui-segc__pill[data-dir="left"] { transition-duration: 160ms, 220ms, 120ms, 120ms; }
/* Press feedback: the indicator gives a little while held or dragged */
.ui-segc[data-pressed]:not([data-variant="underline"]) .ui-segc__pill { scale: 0.97; }

/* Buttons (default): separate chips with a hairline; the light-gray fill slides to the active one.
   The control reaches a few px past its box so focus rings are never clipped, and still lines up with its neighbours */
.ui-segc[data-variant="buttons"] { --ui-segc-pad: var(--ui-segc-ring); margin: calc(var(--ui-segc-ring) * -1); max-width: calc(100% + var(--ui-segc-ring) * 2); }
.ui-segc[data-variant="buttons"][data-full] { width: calc(100% + var(--ui-segc-ring) * 2); }
.ui-segc[data-variant="buttons"] .ui-segc__track { gap: var(--ui-segc-gap); }
.ui-segc[data-variant="buttons"] .ui-segc__opt { box-shadow: inset 0 0 0 0.5px var(--ui-segc-line); }
.ui-segc[data-variant="buttons"] .ui-segc__opt:focus-visible { outline-offset: 2px; }

/* Tray: a compact light-gray track with a white raised pill */
.ui-segc[data-variant="tray"] { background: var(--ui-segc-track); }
.ui-segc[data-variant="tray"] .ui-segc__opt { height: calc(var(--ui-segc-h) - var(--ui-segc-pad) * 2); }
.ui-segc[data-variant="tray"] .ui-segc__pill { background: var(--ui-segc-card); box-shadow: var(--ui-segc-card-shadow); }

/* Underline: text tabs on a hairline */
.ui-segc[data-variant="underline"] { --ui-segc-px: 2px; --ui-segc-gap: 20px; border-radius: 0; box-shadow: inset 0 -0.5px 0 var(--ui-segc-line); }
.ui-segc[data-variant="underline"] .ui-segc__scroller { padding: 0; }
.ui-segc[data-variant="underline"]:not([data-full]) .ui-segc__track { gap: var(--ui-segc-gap); }
.ui-segc[data-variant="underline"][data-full] { --ui-segc-px: 10px; }
.ui-segc[data-variant="underline"] .ui-segc__opt { height: calc(var(--ui-segc-h) + 6px); }
.ui-segc[data-variant="underline"] .ui-segc__opt:focus-visible { outline-offset: -2px; }
.ui-segc[data-variant="underline"] .ui-segc__pill { top: auto; height: 1.5px; border-radius: 1.5px 1.5px 0 0; background: var(--ui-segc-ink); }
@media (hover: hover) {
  .ui-segc[data-variant="underline"] .ui-segc__opt:not([data-active]):not(:disabled):hover { background-color: transparent; color: var(--ui-segc-hover-text); }
}

@keyframes ui-segc-in { from { opacity: 0; transform: translateY(2px); filter: blur(2px); } to { opacity: 1; transform: none; filter: none; } }

/* Touch screens: every option at least 40px tall */
@media (hover: none) and (pointer: coarse) {
  .ui-segc[data-size] { --ui-segc-h: 40px; }
  .ui-segc[data-size="lg"] { --ui-segc-h: 44px; }
  .ui-segc[data-variant="tray"][data-size] { --ui-segc-h: 44px; }
  .ui-segc[data-variant="underline"] .ui-segc__opt { height: var(--ui-segc-h); }
}
@media (prefers-reduced-motion: reduce) {
  .ui-segc *, .ui-segc *::before, .ui-segc *::after { animation: none !important; transition: none !important; }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-segc {
  --ui-segc-ink: var(--aui-ink, rgba(255, 255, 255, 0.9));
  --ui-segc-text: var(--aui-muted, rgba(255, 255, 255, 0.62));
  --ui-segc-hover-text: rgba(255, 255, 255, 0.78);
  --ui-segc-line: var(--aui-border, rgba(255, 255, 255, 0.08));
  --ui-segc-wash: var(--aui-subtle, rgba(255, 255, 255, 0.04));
  --ui-segc-fill: rgba(255, 255, 255, 0.08);
  --ui-segc-track: var(--aui-subtle, rgba(255, 255, 255, 0.05));
  --ui-segc-card: var(--aui-surface, #2c2c2f);
  --ui-segc-card-shadow: 0 0 0 0.5px rgba(255, 255, 255, 0.1), 0 1px 2px rgba(0, 0, 0, 0.4);
  --ui-segc-accent: var(--aui-blue, #4fb0fe);
  --ui-segc-accent-soft: rgba(77, 141, 255, 0.14);
  --ui-segc-focus: var(--aui-focus, rgba(77, 141, 255, 0.8));
}
:where(.dark, [data-theme="dark"]) .ui-segc__icon { color: var(--aui-muted, rgba(255, 255, 255, 0.46)); }
:where(.dark, [data-theme="dark"]) .ui-segc__opt[data-active] .ui-segc__icon { color: var(--ui-segc-ink); }
`;var ng=N(D(),1);function ju(){return(0,ng.jsx)(ig,{"aria-label":"Tampilan tiket",options:[{value:"all",label:"Semua"},{value:"open",label:"Terbuka"},{value:"done",label:"Selesai"}]})}var Zt=N(de(),1),Je=N(D(),1);function rg({options:e,value:t,defaultValue:a=null,onChange:i,placeholder:n="Choose\u2026",label:r,hint:o,error:c,optional:l=!1,size:u="md",disabled:d=!1,name:g,required:s,id:p,className:_,"aria-label":x,ref:E}){let f=(0,Zt.useId)(),m=p??`${f}-trigger`,h=`${f}-list`,v=`${f}-label`,S=`${f}-message`,R=U=>`${f}-option-${U}`,[b,M]=(0,Zt.useState)(a),w=t!==void 0?t:b,k=e.find(U=>U.value===w)??null,[z,y]=(0,Zt.useState)(!1),[T,K]=(0,Zt.useState)(-1),[G,C]=(0,Zt.useState)(null),[A,H]=(0,Zt.useState)(null),L=(0,Zt.useRef)(null),I=(0,Zt.useRef)(null),O=(0,Zt.useRef)({text:"",at:0}),q=!!c,Y=Xc(c)?c:Xc(o)?o:null,Z=R5.includes(u)?u:"md",X=U=>U>=0&&U<e.length&&!e[U].disabled,j=()=>e.findIndex(U=>!U.disabled),B=()=>{for(let U=e.length-1;U>=0;U--)if(!e[U].disabled)return U;return-1},P=(U,te)=>{for(let oe=U+te;oe>=0&&oe<e.length;oe+=te)if(!e[oe].disabled)return oe;return U},$=U=>{if(d||!e.length)return;let te=e.findIndex(oe=>oe.value===w);K(U??(X(te)?te:j())),y(!0)},J=(U=!0)=>{y(!1),H(null),C(null),U&&L.current?.focus({preventScroll:!0})},ee=U=>{if(!X(U))return;let te=e[U];t===void 0&&M(te.value),te.value!==w&&i?.(te.value,te),J()},ge=()=>{let U=L.current;if(!U)return;let te=U.getBoundingClientRect(),oe=4,Ne=8,Et=window.innerHeight-te.bottom-oe-Ne,De=te.top-oe-Ne,Le=Math.min(I.current?.scrollHeight??280,288),qt=Et<Math.min(Le,160)&&De>Et,St=Math.max(te.width,180),ce=Math.min(Math.max(Ne,te.left),window.innerWidth-St-Ne);C({top:qt?te.top-oe:te.bottom+oe,left:ce,width:St,maxHeight:Math.max(120,Math.min(288,qt?De:Et)),up:qt})};(0,Zt.useLayoutEffect)(()=>{if(!z)return;let U=I.current;U&&"showPopover"in U&&!U.matches(":popover-open")&&U.showPopover(),ge();let te=()=>ge();return window.addEventListener("resize",te),window.addEventListener("scroll",te,!0),()=>{window.removeEventListener("resize",te),window.removeEventListener("scroll",te,!0),U&&"hidePopover"in U&&U.matches(":popover-open")&&U.hidePopover()}},[z]),(0,Zt.useEffect)(()=>{if(!z)return;let U=te=>{let oe=te.target;L.current?.contains(oe)||I.current?.contains(oe)||J(!1)};return document.addEventListener("pointerdown",U,!0),()=>document.removeEventListener("pointerdown",U,!0)},[z]),(0,Zt.useLayoutEffect)(()=>{if(!z||T<0)return;let U=I.current?.querySelector(`[data-index="${T}"]`);U&&(H({top:U.offsetTop,height:U.offsetHeight}),U.scrollIntoView({block:"nearest"}))},[T,z,G]);let $e=U=>{let te=Date.now();O.current.text=te-O.current.at>700?U:O.current.text+U,O.current.at=te;let oe=O.current.text.toLowerCase(),Ne=z?T:e.findIndex(Le=>Le.value===w),De=[...e.keys()].map(Le=>(Le+Ne+(oe.length===1?1:0)+e.length)%e.length).find(Le=>X(Le)&&e[Le].label.toLowerCase().startsWith(oe));De!==void 0&&(z?K(De):ee(De))},ye=U=>{if(!d){if(!z){U.key==="ArrowDown"||U.key==="ArrowUp"||U.key==="Enter"||U.key===" "?(U.preventDefault(),$()):U.key.length===1&&!U.metaKey&&!U.ctrlKey&&!U.altKey&&$e(U.key);return}switch(U.key){case"ArrowDown":U.preventDefault(),K(te=>P(te,1));break;case"ArrowUp":U.preventDefault(),K(te=>P(te,-1));break;case"Home":case"PageUp":U.preventDefault(),K(j());break;case"End":case"PageDown":U.preventDefault(),K(B());break;case"Enter":case" ":U.preventDefault(),U.key===" "&&Date.now()-O.current.at<700?$e(" "):ee(T);break;case"Escape":U.preventDefault(),J();break;case"Tab":J(!1);break;default:U.key.length===1&&!U.metaKey&&!U.ctrlKey&&!U.altKey&&$e(U.key)}}};return(0,Je.jsxs)("div",{className:["ui-selc",_].filter(Boolean).join(" "),"data-size":Z,"data-open":z||void 0,"data-invalid":q||void 0,"data-disabled":d||void 0,children:[(0,Je.jsx)("style",{href:"ui-select-clean",precedence:"default",children:L5}),r!=null&&(0,Je.jsxs)("div",{className:"ui-selc__head",children:[(0,Je.jsx)("label",{className:"ui-selc__label",id:v,htmlFor:m,children:r}),l&&(0,Je.jsx)("span",{className:"ui-selc__optional",children:"Optional"})]}),(0,Je.jsxs)("button",{ref:U=>{L.current=U,typeof E=="function"?E(U):E&&(E.current=U)},id:m,type:"button",className:"ui-selc__trigger",role:"combobox","aria-haspopup":"listbox","aria-expanded":z,"aria-controls":h,"aria-activedescendant":z&&T>=0?R(T):void 0,"aria-label":x,"aria-labelledby":x?void 0:r!=null?`${v} ${m}`:void 0,"aria-describedby":Y?S:void 0,"aria-invalid":q||void 0,"aria-required":s||void 0,disabled:d,onClick:()=>z?J():$(),onKeyDown:ye,children:[k?.icon&&(0,Je.jsx)("span",{className:"ui-selc__icon","aria-hidden":"true",children:k.icon}),(0,Je.jsx)("span",{className:"ui-selc__value","data-empty":k?void 0:"",title:k?.label,children:k?k.label:n}),(0,Je.jsx)("span",{className:"ui-selc__chevron","aria-hidden":"true",children:(0,Je.jsx)(A5,{})})]}),g&&(0,Je.jsx)("input",{type:"hidden",name:g,value:w??""}),z&&(0,Je.jsxs)("div",{ref:I,id:h,className:"ui-selc__list",role:"listbox","aria-labelledby":r!=null?v:void 0,"aria-label":r==null?x??n:void 0,popover:"manual","data-up":G?.up||void 0,style:G?{top:G.up?void 0:G.top,bottom:G.up?window.innerHeight-G.top:void 0,left:G.left,width:G.width,maxHeight:G.maxHeight}:void 0,onPointerLeave:()=>K(-1),children:[A&&(0,Je.jsx)("span",{className:"ui-selc__glow","aria-hidden":"true",style:{transform:`translateY(${A.top}px)`,height:A.height}}),e.map((U,te)=>(0,Je.jsxs)("div",{id:R(te),className:"ui-selc__option",role:"option","data-index":te,"aria-selected":U.value===w,"aria-disabled":U.disabled||void 0,"data-active":te===T||void 0,onPointerMove:()=>U.disabled||te===T||K(te),onPointerDown:oe=>oe.preventDefault(),onClick:()=>ee(te),children:[U.icon&&(0,Je.jsx)("span",{className:"ui-selc__icon","aria-hidden":"true",children:U.icon}),(0,Je.jsxs)("span",{className:"ui-selc__text",children:[(0,Je.jsx)("span",{className:"ui-selc__option-label",children:U.label}),U.description&&(0,Je.jsx)("span",{className:"ui-selc__option-hint",children:U.description})]}),(0,Je.jsx)("span",{className:"ui-selc__check","aria-hidden":"true",children:U.value===w&&(0,Je.jsx)(D5,{})})]},U.value))]}),Y&&(0,Je.jsx)("p",{className:"ui-selc__message",id:S,"aria-live":Xc(c)?"polite":void 0,children:Y},Xc(c)?"error":"hint")]})}var R5=["sm","md","lg"],Xc=e=>e!=null&&typeof e!="boolean"&&e!=="";function A5(){return(0,Je.jsx)("svg",{viewBox:"0 0 24 24",width:"14",height:"14",fill:"none",stroke:"currentColor",strokeWidth:"1.8",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:(0,Je.jsx)("path",{d:"m7 10 5 5 5-5"})})}function D5(){return(0,Je.jsx)("svg",{viewBox:"0 0 24 24",width:"14",height:"14",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:(0,Je.jsx)("path",{className:"ui-selc__tick",d:"M5 12.5 9.5 17 19 7",pathLength:1})})}var L5=`
/* Colors and motion as variables \u2013 override them on .ui-selc (see Theming in the docs) */
.ui-selc {
  --ui-selc-title: var(--aui-ink, rgba(0, 0, 0, 0.88));
  --ui-selc-ink: var(--aui-ink, rgba(0, 0, 0, 0.88));
  --ui-selc-subtle: var(--aui-muted, rgba(0, 0, 0, 0.45));
  --ui-selc-faint: var(--aui-placeholder, rgba(0, 0, 0, 0.3));
  --ui-selc-icon: var(--aui-muted, rgba(0, 0, 0, 0.447));
  --ui-selc-surface: var(--aui-surface, #ffffff);
  --ui-selc-menu: var(--aui-surface, #ffffff);
  --ui-selc-glow: rgba(0, 0, 0, 0.045);
  --ui-selc-readonly: rgba(0, 0, 0, 0.02);
  --ui-selc-shadow: 0 0 0 0.5px var(--aui-border, rgba(0, 0, 0, 0.08)), 0 1px 1px -1px rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.05);
  --ui-selc-shadow-hover: 0 0 0 0.5px var(--aui-border-strong, rgba(0, 0, 0, 0.13)), 0 1px 1px -1px rgba(0, 0, 0, 0.12), 0 1px 2px 0 rgba(0, 0, 0, 0.06);
  --ui-selc-shadow-open: 0 0 0 1px var(--aui-border-strong, rgba(0, 0, 0, 0.28)), 0 1px 2px 0 rgba(0, 0, 0, 0.06);
  --ui-selc-shadow-menu: 0 0 0 0.5px rgba(0, 0, 0, 0.08), 0 8px 24px -6px rgba(0, 0, 0, 0.14), 0 2px 6px -2px rgba(0, 0, 0, 0.06);
  --ui-selc-danger: var(--aui-danger, #c4320a);
  --ui-selc-danger-edge: color-mix(in srgb, var(--aui-red, #f04438) 55%, transparent);
  --ui-selc-focus: var(--aui-focus, rgba(0, 96, 226, 0.7));
  --ui-selc-ease: cubic-bezier(0.22, 1, 0.36, 1);

  --h: 32px;
  --px: 10px;
  --fs: 13px;
  --radius: var(--aui-radius, 7px);

  display: flex;
  flex-direction: column;
  gap: 6px;
  min-width: 0;
  font-family: var(--aui-font, "Inter", "InterVariable", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif);
  font-size: 13px;
  line-height: 20px;
  color: var(--ui-selc-ink);
  -webkit-font-smoothing: antialiased;
}
.ui-selc[data-size="sm"] { --h: 28px; --px: 8px; --radius: calc(var(--aui-radius, 7px) - 1px); }
.ui-selc[data-size="lg"] { --h: 36px; --px: 12px; --fs: 14px; --radius: calc(var(--aui-radius, 7px) + 1px); }
/* Touch screens: a comfortable tap height and 16px text */
@media (pointer: coarse) {
  .ui-selc { --fs: 16px; }
  .ui-selc[data-size="sm"] { --h: 34px; }
  .ui-selc[data-size="md"] { --h: 38px; }
  .ui-selc[data-size="lg"] { --h: 40px; }
}

.ui-selc__head { display: flex; align-items: baseline; gap: 6px; min-width: 0; }
.ui-selc__label { min-width: 0; font-weight: 500; color: var(--ui-selc-title); overflow-wrap: anywhere; cursor: default; }
.ui-selc__optional { flex: none; font-size: 12px; line-height: 16px; color: var(--ui-selc-subtle); }

/* The field: the Text Field's look \u2013 white, a hairline edge that firms up on hover and while open */
.ui-selc__trigger {
  display: flex;
  align-items: center;
  gap: 8px;
  box-sizing: border-box;
  width: 100%;
  height: var(--h);
  min-width: 0;
  margin: 0;
  padding: 0 calc(var(--px) - 2px) 0 var(--px);
  border: 0;
  border-radius: var(--radius);
  background: var(--ui-selc-surface);
  box-shadow: var(--ui-selc-shadow);
  font: inherit;
  font-size: var(--fs);
  color: var(--ui-selc-ink);
  text-align: start;
  cursor: pointer;
  -webkit-tap-highlight-color: transparent;
  transition: box-shadow 140ms ease, background-color 140ms ease;
}
.ui-selc__trigger:hover { box-shadow: var(--ui-selc-shadow-hover); }
.ui-selc[data-open] .ui-selc__trigger { box-shadow: var(--ui-selc-shadow-open); }
.ui-selc__trigger:focus-visible { outline: 2px solid var(--ui-selc-focus); outline-offset: 2px; }
.ui-selc[data-invalid] .ui-selc__trigger { box-shadow: 0 0 0 1px var(--ui-selc-danger-edge), 0 1px 2px 0 rgba(0, 0, 0, 0.05); }
.ui-selc__trigger:disabled { background: var(--ui-selc-readonly); box-shadow: 0 0 0 0.5px rgba(0, 0, 0, 0.06); cursor: not-allowed; }
.ui-selc[data-disabled] { opacity: 0.55; }

.ui-selc__value { flex: 1; min-width: 0; overflow: hidden; white-space: nowrap; text-overflow: ellipsis; }
.ui-selc__value[data-empty] { color: var(--ui-selc-faint); }
.ui-selc__icon { display: grid; flex: none; place-items: center; width: 16px; height: 16px; color: var(--ui-selc-icon); }
.ui-selc__icon > svg, .ui-selc__icon > img { display: block; width: 16px; height: 16px; }
.ui-selc__chevron { display: grid; flex: none; place-items: center; width: 16px; height: 16px; color: var(--ui-selc-icon); transition: transform 240ms var(--ui-selc-ease); }
.ui-selc[data-open] .ui-selc__chevron { transform: rotate(180deg); }

/* The list: a white card in the top layer, at the field's edge */
.ui-selc__list {
  position: fixed;
  inset: auto;
  z-index: 1000;
  box-sizing: border-box;
  margin: 0;
  padding: 4px;
  border: 0;
  border-radius: 10px;
  background: var(--ui-selc-menu);
  box-shadow: var(--ui-selc-shadow-menu);
  color: var(--ui-selc-ink);
  font: inherit;
  overflow-y: auto;
  overscroll-behavior: contain;
  scrollbar-width: thin;
  transform-origin: top center;
  animation: ui-selc-in 200ms var(--ui-selc-ease) both;
}
.ui-selc__list[data-up] { transform-origin: bottom center; }
.ui-selc__list::backdrop { display: none; }

/* One soft highlight that glides between the rows */
.ui-selc__glow {
  position: absolute;
  top: 0;
  left: 4px;
  right: 4px;
  border-radius: 6px;
  background: var(--ui-selc-glow);
  pointer-events: none;
  transition: transform 180ms var(--ui-selc-ease), height 180ms var(--ui-selc-ease);
}

.ui-selc__option {
  position: relative;
  display: flex;
  align-items: center;
  gap: 8px;
  min-height: 32px;
  padding: 6px 8px;
  box-sizing: border-box;
  border-radius: 6px;
  font-size: 13px;
  line-height: 20px;
  cursor: pointer;
  user-select: none;
}
.ui-selc__option[aria-disabled] { color: var(--ui-selc-faint); cursor: default; }
.ui-selc__option[aria-disabled] .ui-selc__icon { opacity: 0.5; }
.ui-selc__text { display: grid; flex: 1; min-width: 0; }
.ui-selc__option-label { overflow: hidden; white-space: nowrap; text-overflow: ellipsis; }
.ui-selc__option[aria-selected="true"] .ui-selc__option-label { font-weight: 500; }
.ui-selc__option-hint { overflow: hidden; font-size: 12px; line-height: 16px; white-space: nowrap; text-overflow: ellipsis; color: var(--ui-selc-subtle); }
.ui-selc__check { display: grid; flex: none; place-items: center; width: 16px; height: 16px; color: var(--ui-selc-ink); }
.ui-selc__tick { stroke-dasharray: 1; animation: ui-selc-draw 280ms 40ms var(--ui-selc-ease) both; }
@media (pointer: coarse) {
  .ui-selc__option { min-height: 40px; font-size: 15px; }
}

.ui-selc__message { margin: 0; font-size: 12px; line-height: 16px; color: var(--ui-selc-subtle); overflow-wrap: anywhere; animation: ui-selc-message 260ms var(--ui-selc-ease); }
.ui-selc[data-invalid] .ui-selc__message { color: var(--ui-selc-danger); }

@keyframes ui-selc-in {
  from { opacity: 0; transform: translateY(-4px) scale(0.98); }
}
.ui-selc__list[data-up] { animation-name: ui-selc-in-up; }
@keyframes ui-selc-in-up {
  from { opacity: 0; transform: translateY(4px) scale(0.98); }
}
@keyframes ui-selc-draw {
  from { stroke-dashoffset: 1; }
  to { stroke-dashoffset: 0; }
}
@keyframes ui-selc-message {
  from { opacity: 0; transform: translateY(-3px); filter: blur(2px); }
}

@media (prefers-reduced-motion: reduce) {
  .ui-selc *, .ui-selc__list { animation-duration: 1ms !important; }
  .ui-selc__glow, .ui-selc__chevron, .ui-selc__trigger { transition-duration: 1ms; }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-selc {
  --ui-selc-title: var(--aui-ink, rgba(255, 255, 255, 0.92));
  --ui-selc-ink: var(--aui-ink, rgba(255, 255, 255, 0.9));
  --ui-selc-subtle: var(--aui-muted, rgba(255, 255, 255, 0.46));
  --ui-selc-faint: var(--aui-placeholder, rgba(255, 255, 255, 0.3));
  --ui-selc-icon: var(--aui-muted, rgba(255, 255, 255, 0.5));
  --ui-selc-surface: var(--aui-surface, #1c1c1e);
  --ui-selc-menu: var(--aui-surface, #1f1f22);
  --ui-selc-glow: rgba(255, 255, 255, 0.07);
  --ui-selc-readonly: rgba(255, 255, 255, 0.03);
  --ui-selc-shadow: 0 0 0 0.5px var(--aui-border, rgba(255, 255, 255, 0.14)), 0 1px 2px 0 rgba(0, 0, 0, 0.4);
  --ui-selc-shadow-hover: 0 0 0 0.5px var(--aui-border-strong, rgba(255, 255, 255, 0.2)), 0 1px 2px 0 rgba(0, 0, 0, 0.4);
  --ui-selc-shadow-open: 0 0 0 1px var(--aui-border-strong, rgba(255, 255, 255, 0.3)), 0 1px 2px 0 rgba(0, 0, 0, 0.4);
  --ui-selc-shadow-menu: 0 0 0 0.5px rgba(255, 255, 255, 0.12), 0 12px 32px -8px rgba(0, 0, 0, 0.6);
  --ui-selc-danger: var(--aui-danger, #ff8a7a);
  --ui-selc-danger-edge: color-mix(in srgb, var(--aui-red, #ff6b5f) 50%, transparent);
  --ui-selc-focus: var(--aui-focus, rgba(77, 141, 255, 0.8));
}
`;var og=N(D(),1);function Yu(){return(0,og.jsx)(rg,{label:"Kanal",placeholder:"Pilih kanal",options:[{value:"wa",label:"WhatsApp"},{value:"email",label:"Email"}]})}var Ga=N(D(),1);function cg({orientation:e="horizontal",decorative:t=!0,label:a,className:i,...n}){let r=e==="vertical",o=!r&&a!=null&&a!==!1&&a!=="",c=o&&(typeof a=="string"||typeof a=="number")?String(a):void 0,l=t?o?{}:{role:"none"}:{role:"separator","aria-orientation":r?"vertical":void 0,"aria-label":c};return(0,Ga.jsxs)(Ga.Fragment,{children:[(0,Ga.jsx)("style",{href:"ui-separator-clean",precedence:"default",children:H5}),(0,Ga.jsx)("div",{className:["ui-sepc",i].filter(Boolean).join(" "),"data-orientation":r?"vertical":"horizontal","data-label":o?"":void 0,...l,...n,children:o&&(0,Ga.jsxs)(Ga.Fragment,{children:[(0,Ga.jsx)("span",{className:"ui-sepc__line","aria-hidden":"true"}),(0,Ga.jsx)("span",{className:"ui-sepc__label",children:a}),(0,Ga.jsx)("span",{className:"ui-sepc__line","aria-hidden":"true"})]})})]})}var H5=`
/* Colors as variables \u2013 override them on .ui-sepc (see Theming in the docs) */
.ui-sepc {
  --ui-sepc-line: var(--aui-border, rgba(0, 0, 0, 0.06));
  --ui-sepc-text: var(--aui-muted, rgba(0, 0, 0, 0.45));
  --ui-sepc-weight: 0.5px;
  flex: none;
  box-sizing: border-box;
}

/* A line across: a border, so it stays one crisp device pixel on any screen */
.ui-sepc[data-orientation="horizontal"]:not([data-label]) {
  width: 100%;
  height: 0;
  border-top: var(--ui-sepc-weight) solid var(--ui-sepc-line);
}

/* Upright between tools: 16px high, centred in its row \u2013 set height to change it */
.ui-sepc[data-orientation="vertical"] {
  display: inline-block;
  align-self: center;
  width: 0;
  vertical-align: middle;
  height: 16px;
  border-inline-start: var(--ui-sepc-weight) solid var(--ui-sepc-line);
}

/* With a label: line \xB7 word \xB7 line, the word in the middle */
.ui-sepc[data-label] {
  display: flex;
  align-items: center;
  gap: 10px;
  width: 100%;
  min-width: 0;
  font-family: var(--aui-font, "Inter", "InterVariable", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif);
  font-size: 12px;
  line-height: 16px;
  color: var(--ui-sepc-text);
  -webkit-font-smoothing: antialiased;
}
.ui-sepc__line {
  flex: 1 1 0;
  min-width: 12px;
  height: 0;
  border-top: var(--ui-sepc-weight) solid var(--ui-sepc-line);
}
/* A long label wraps inside the middle rather than pushing the lines out */
.ui-sepc__label {
  flex: 0 1 auto;
  min-width: 0;
  max-width: 80%;
  text-align: center;
  overflow-wrap: anywhere;
}

/* Windows high contrast: the line keeps a system color */
@media (forced-colors: active) {
  .ui-sepc { --ui-sepc-line: CanvasText; }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-sepc {
  --ui-sepc-line: var(--aui-border, rgba(255, 255, 255, 0.08));
  --ui-sepc-text: var(--aui-muted, rgba(255, 255, 255, 0.45));
}
`;var lg=N(D(),1);function Ku(){return(0,lg.jsx)(cg,{label:"atau"})}var rn=N(D(),1);function $c({width:e="100%",height:t=12,radius:a,line:i,className:n,style:r,...o}){let c=(0,rn.jsx)("span",{...i?{}:o,className:["ui-sklc",i?null:n].filter(Boolean).join(" "),style:{width:e,height:t,borderRadius:a,...i?null:r},"aria-hidden":"true"});return(0,rn.jsxs)(rn.Fragment,{children:[(0,rn.jsx)("style",{href:"ui-skeleton-clean",precedence:"default",children:O5}),i?(0,rn.jsx)("span",{...o,className:["ui-sklc__line",n].filter(Boolean).join(" "),style:{height:i===!0?"1lh":i,...r},"aria-hidden":"true",children:c}):c]})}var O5=`
/* Colors and motion as variables \u2013 override them on .ui-sklc (see Theming in the docs) */
.ui-sklc {
  --ui-sklc-fill: rgba(0, 0, 0, 0.06);
  --ui-sklc-sheen: rgba(255, 255, 255, 0.7);
  --ui-sklc-speed: 1.6s;
  --ui-sklc-ease: var(--aui-ease, cubic-bezier(0.22, 1, 0.36, 1));

  position: relative;
  display: block;
  flex: none;
  box-sizing: border-box;
  max-width: 100%;
  overflow: hidden;
  border-radius: var(--aui-radius-sm, 6px);
  background: var(--ui-sklc-fill);
}
/* The sheen: every skeleton sweeps at the same time, so a whole list breathes as one */
.ui-sklc::after {
  content: "";
  position: absolute;
  inset: 0;
  background: linear-gradient(90deg, transparent, var(--ui-sklc-sheen), transparent);
  translate: -100% 0;
  animation: ui-sklc-sweep var(--ui-sklc-speed) var(--ui-sklc-ease) infinite;
}
@keyframes ui-sklc-sweep { 60%, 100% { translate: 100% 0; } }

/* line: a box one text line tall, the shape centered in it */
.ui-sklc__line { display: flex; align-items: center; min-width: 0; max-width: 100%; }

/* The wrapper fades in a beat late \u2013 a load under 150ms never shows the skeletons at all */
.ui-sklc-loading { --ui-sklc-delay: 150ms; animation: ui-sklc-in 300ms ease var(--ui-sklc-delay) both; }
@keyframes ui-sklc-in { from { opacity: 0; } }

@media (prefers-reduced-motion: reduce) {
  .ui-sklc::after { display: none; }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-sklc {
  --ui-sklc-fill: rgba(255, 255, 255, 0.09);
  --ui-sklc-sheen: rgba(255, 255, 255, 0.06);
}
`;var Er=N(D(),1);function Vu(){return(0,Er.jsxs)("div",{style:{display:"grid",gap:10},children:[(0,Er.jsx)($c,{width:38,height:38,radius:19}),(0,Er.jsx)($c,{width:"70%"}),(0,Er.jsx)($c,{width:"45%"})]})}var Xa=N(de(),1),be=N(D(),1),Gu=["No signal","Weak signal","Good signal","Strong signal"],Zc=e=>{let t=Math.round(Number(e));return Number.isFinite(t)?Math.min(3,Math.max(0,t)):0},B5=e=>/^\p{Lu}\p{Ll}/u.test(e)?e.charAt(0).toLowerCase()+e.slice(1):e;function sg({title:e="Smart recommendation",options:t,onAccept:a,onUndo:i,defaultOpen:n=!0,className:r}){let[o,c]=(0,Xa.useState)(0),[l,u]=(0,Xa.useState)(null),[d,g]=(0,Xa.useState)(n),[s,p]=(0,Xa.useState)(!1),_=(0,Xa.useRef)(null),[x,E]=(0,Xa.useState)(!1);(0,Xa.useLayoutEffect)(()=>{let b=_.current,M=b?.querySelector(".ui-src__menu"),w=b?.closest(".ui-src");if(!s||!b||!M||!w||getComputedStyle(b).position==="static")return E(!1);E(b.getBoundingClientRect().right-M.offsetWidth<w.getBoundingClientRect().left-24)},[s]),(0,Xa.useEffect)(()=>{if(!s)return;let b=w=>!_.current?.contains(w.target)&&p(!1),M=w=>w.key==="Escape"&&p(!1);return window.addEventListener("pointerdown",b),window.addEventListener("keydown",M),()=>{window.removeEventListener("pointerdown",b),window.removeEventListener("keydown",M)}},[s]);let f=o<t.length?o:0,m=t[f];if(!m)return null;let h=f===0,v=l===f,S=Zc(m.signal),R=`Accept ${B5(String(m.label))}`;return(0,be.jsxs)(be.Fragment,{children:[(0,be.jsx)("style",{href:"ui-smart-recommendation-clean",precedence:"default",children:q5}),(0,be.jsxs)("section",{className:["ui-src",r].filter(Boolean).join(" "),"aria-label":e,"data-accepted":v||void 0,children:[(0,be.jsxs)("button",{type:"button",className:"ui-src__head","aria-expanded":d,onClick:()=>g(b=>!b),children:[(0,be.jsx)(U5,{}),(0,be.jsx)("span",{className:"ui-src__title",dir:"auto",title:e,children:e}),!h&&(0,be.jsx)("span",{className:"ui-src__pill",children:"Alternative"}),(0,be.jsx)("span",{className:"ui-src__chevron",children:(0,be.jsx)(Pc,{d:"m4.5 6.25 3.5 3.5 3.5-3.5"})})]}),(0,be.jsx)("div",{className:"ui-src__body","data-open":d||void 0,inert:!d,children:(0,be.jsx)("p",{className:"ui-src__reason",dir:"auto",children:m.reason},f)}),(0,be.jsxs)("footer",{className:"ui-src__foot",children:[(0,be.jsxs)("span",{className:"ui-src__signal","data-level":S,title:Gu[S],children:[(0,be.jsx)("span",{className:"ui-src__bars","aria-hidden":"true",children:[1,2,3].map(b=>(0,be.jsx)("span",{"data-on":S>=b||void 0},b))}),Gu[S]]}),(0,be.jsxs)("div",{className:"ui-src__actions",children:[t.length>1&&!v&&(0,be.jsxs)("div",{className:"ui-src__alt",ref:_,children:[(0,be.jsxs)("button",{type:"button",className:"ui-src__btn ui-src__btn--icon","aria-haspopup":"menu","aria-expanded":s,onClick:()=>p(b=>!b),children:[(0,be.jsx)(Pc,{d:"M5 12.5v-9M2.75 5.75 5 3.5l2.25 2.25M11 3.5v9M8.75 10.25 11 12.5l2.25-2.25"}),"Alternatives"]}),s&&(0,be.jsx)("div",{className:"ui-src__menu",role:"menu","data-flip":x||void 0,children:t.map((b,M)=>(0,be.jsxs)("button",{type:"button",role:"menuitemradio","aria-checked":M===f,className:"ui-src__option",onClick:()=>{c(M),p(!1),g(!0)},children:[(0,be.jsxs)("span",{className:"ui-src__option-label",children:[(0,be.jsx)("span",{className:"ui-src__option-name",dir:"auto",title:b.label,children:b.label}),M===0&&(0,be.jsx)("span",{className:"ui-src__tag",children:"Recommended"})]}),(0,be.jsx)("span",{className:"ui-src__mini","data-level":Zc(b.signal),"aria-label":Gu[Zc(b.signal)],children:[1,2,3].map(w=>(0,be.jsx)("span",{"data-on":Zc(b.signal)>=w||void 0},w))})]},`${b.id}-${M}`))})]}),v?(0,be.jsxs)(be.Fragment,{children:[(0,be.jsxs)("span",{className:"ui-src__done",role:"status",children:[(0,be.jsx)(Pc,{d:"m3.5 8.5 3 3 6-7"}),(0,be.jsxs)("span",{className:"ui-src__done-text",title:`${m.label} accepted`,children:[(0,be.jsx)("bdi",{children:m.label})," accepted"]})]}),(0,be.jsxs)("button",{type:"button",className:"ui-src__btn ui-src__btn--icon",onClick:()=>{u(null),i?.(m)},children:[(0,be.jsx)(Pc,{d:"M3.5 6.5h6.25a2.75 2.75 0 0 1 0 5.5H8M5.75 4.25 3.5 6.5l2.25 2.25"}),"Undo"]})]}):(0,be.jsx)("button",{type:"button",className:"ui-src__btn ui-src__btn--primary",title:R,onClick:()=>{u(f),p(!1),a?.(m)},children:(0,be.jsx)("span",{className:"ui-src__btn-text",children:R})})]})]})]})]})}var U5=()=>(0,be.jsxs)("svg",{viewBox:"0 0 16 16",className:"ui-src__mark","aria-hidden":"true",children:[(0,be.jsx)("path",{d:"M6.5 2.2c.2 0 .36.14.4.33.53 2.6 1.4 3.48 4 4.02a.4.4 0 0 1 0 .79c-2.6.53-3.47 1.4-4 4a.4.4 0 0 1-.8 0c-.53-2.6-1.4-3.47-4-4a.4.4 0 0 1 0-.79c2.6-.54 3.47-1.42 4-4.02a.4.4 0 0 1 .4-.33Z"}),(0,be.jsx)("path",{d:"M12 9.6c.12 0 .22.08.25.2.28 1.3.72 1.75 2.03 2.03a.25.25 0 0 1 0 .49c-1.31.28-1.75.72-2.03 2.03a.25.25 0 0 1-.5 0c-.28-1.31-.72-1.75-2.03-2.03a.25.25 0 0 1 0-.49c1.31-.28 1.75-.73 2.03-2.03a.25.25 0 0 1 .25-.2Z"})]}),Pc=({d:e})=>(0,be.jsx)("svg",{viewBox:"0 0 16 16",width:"16",height:"16",fill:"none",stroke:"currentColor",strokeWidth:"1.1",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:(0,be.jsx)("path",{d:e})}),q5=`
/* Colors and motion as variables \u2013 override them on .ui-src */
.ui-src {
  --ui-src-card: var(--aui-surface, #ffffff);
  --ui-src-strong: var(--aui-ink, #000000);
  --ui-src-ink: var(--aui-ink, rgba(0, 0, 0, 0.88));
  --ui-src-text: var(--aui-muted, rgba(0, 0, 0, 0.61));
  --ui-src-muted: var(--aui-muted, rgba(0, 0, 0, 0.45));
  --ui-src-faint: rgba(0, 0, 0, 0.27);
  --ui-src-icon: var(--aui-muted, rgba(0, 0, 0, 0.447));
  --ui-src-line: var(--aui-border, rgba(0, 0, 0, 0.06));
  --ui-src-wash: var(--aui-subtle, rgba(0, 0, 0, 0.03));
  --ui-src-fill: rgba(0, 0, 0, 0.06);
  --ui-src-bar: rgba(0, 0, 0, 0.1);
  --ui-src-accent: rgba(0, 96, 226, 0.765);
  --ui-src-accent-bg: rgba(0, 96, 226, 0.05);
  --ui-src-accent-line: rgba(0, 96, 226, 0.35);
  --ui-src-tag: rgba(0, 96, 226, 0.08);
  --ui-src-alt: var(--aui-purple, #a651f0);
  --ui-src-alt-bg: color-mix(in srgb, var(--aui-purple, #a651f0) 10%, transparent);
  --ui-src-ok: var(--aui-success, #1e8a4f);
  --ui-src-ok-bg: color-mix(in srgb, var(--aui-green, #5fc88a) 8%, transparent);
  --ui-src-warn: var(--aui-amber, #e8b000);
  --ui-src-solid: var(--aui-primary, rgba(0, 0, 0, 0.88));
  --ui-src-solid-hover: rgba(0, 0, 0, 0.8);
  --ui-src-on-solid: var(--aui-on-primary, #fcfcfc);
  /* Strokes are shadows: a 0.5px hairline plus a soft lift */
  --ui-src-shadow: 0 0 0 0.5px rgba(0, 0, 0, 0.06), 0 1px 1px -1px rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.05);
  --ui-src-shadow-hover: 0 0 0 0.5px rgba(0, 0, 0, 0.1), 0 1px 1px -1px rgba(0, 0, 0, 0.12), 0 1px 3px 0 rgba(0, 0, 0, 0.07);
  --ui-src-shadow-pop: var(--aui-shadow-popover, 0 0 0 0.5px rgba(0, 0, 0, 0.08), 0 12px 28px -10px rgba(0, 0, 0, 0.16), 0 1px 2px 0 rgba(0, 0, 0, 0.05));
  --ui-src-focus: var(--aui-focus, rgba(0, 96, 226, 0.7));
  --ui-src-ease: var(--aui-ease, cubic-bezier(0.22, 1, 0.36, 1));
  box-sizing: border-box;
  container-type: inline-size;
  width: 100%;
  max-width: 440px;
  /* One white card \u2013 the edge is a shadow, not a border */
  border-radius: var(--aui-radius-lg, 10px);
  background: var(--ui-src-card);
  box-shadow: var(--aui-shadow-card, var(--ui-src-shadow));
  font-family: var(--aui-font, "Inter", "InterVariable", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif);
  font-size: 13px;
  font-weight: 400;
  line-height: 20px;
  color: var(--ui-src-ink);
  text-align: left;
  -webkit-font-smoothing: antialiased;
}
.ui-src *, .ui-src *::before, .ui-src *::after { box-sizing: border-box; }
:where(.ui-src) button { margin: 0; padding: 0; border: 0; background: none; font: inherit; color: inherit; cursor: pointer; -webkit-tap-highlight-color: transparent; }
:where(.ui-src) svg { display: block; flex: none; }
.ui-src button:focus-visible { outline: 2px solid var(--ui-src-focus); outline-offset: 2px; }

/* The heading row folds the reason in and out */
.ui-src__head {
  display: flex;
  align-items: center;
  gap: 8px;
  width: 100%;
  height: 44px;
  padding: 0 12px 0 16px;
  border-radius: var(--aui-radius-lg, 10px) var(--aui-radius-lg, 10px) 0 0;
  text-align: left;
  transition: background-color 140ms ease;
}
.ui-src__head:hover { background: var(--ui-src-wash); }
.ui-src button.ui-src__head:focus-visible { outline-offset: -2px; }
.ui-src__mark { width: 16px; height: 16px; fill: var(--ui-src-accent); }
.ui-src__title { min-width: 0; overflow: hidden; white-space: nowrap; text-overflow: ellipsis; font-weight: 500; color: var(--ui-src-strong); }
.ui-src__pill {
  flex: none;
  padding: 0 6px;
  border-radius: var(--aui-radius-sm, 5px);
  background: var(--ui-src-alt-bg);
  font-size: 12px;
  font-weight: 500;
  line-height: 20px;
  color: var(--ui-src-alt);
  animation: ui-src-swap 300ms var(--ui-src-ease);
}
.ui-src__chevron {
  display: grid;
  place-items: center;
  flex: none;
  width: 20px;
  height: 20px;
  margin-left: auto;
  color: var(--ui-src-icon);
  transition: transform 280ms var(--ui-src-ease), color 140ms ease;
}
.ui-src__head:hover .ui-src__chevron { color: var(--ui-src-ink); }
.ui-src__head[aria-expanded="false"] .ui-src__chevron { transform: rotate(-90deg); }

/* Only the reason folds \u2013 the last row never gets clipped */
.ui-src__body {
  display: grid;
  grid-template-rows: 0fr;
  transition: grid-template-rows 340ms var(--ui-src-ease);
}
.ui-src__body[data-open] { grid-template-rows: 1fr; }
.ui-src__reason {
  min-height: 0;
  overflow: hidden;
  margin: 0;
  padding: 0 16px;
  font-size: 13px;
  line-height: 20px;
  color: var(--ui-src-text);
  text-align: start;
  white-space: pre-line;
  overflow-wrap: anywhere;
  animation: ui-src-swap 360ms var(--ui-src-ease);
}
.ui-src__body[data-open] .ui-src__reason { padding-bottom: 14px; }
.ui-src__reason strong { font-weight: 500; color: var(--ui-src-ink); }

/* The last row: the signal on the left, the actions on the right */
.ui-src__foot {
  display: flex;
  align-items: center;
  /* Narrow cards: the actions move below the signal instead of running out of the card */
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 8px 10px;
  min-height: 48px;
  padding: 10px 10px 10px 16px;
  border-top: 0.5px solid var(--ui-src-line);
}
.ui-src__signal {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-size: 12px;
  line-height: 16px;
  white-space: nowrap;
  color: var(--ui-src-text);
}
.ui-src__bars, .ui-src__mini { display: inline-flex; align-items: flex-end; gap: 2px; }
.ui-src__bars span, .ui-src__mini span {
  width: 3px;
  border-radius: 1px;
  background: var(--ui-src-bar);
  transition: background-color 260ms ease;
}
.ui-src__bars span:nth-child(1), .ui-src__mini span:nth-child(1) { height: 5px; }
.ui-src__bars span:nth-child(2), .ui-src__mini span:nth-child(2) { height: 8px; }
.ui-src__bars span:nth-child(3), .ui-src__mini span:nth-child(3) { height: 11px; }
.ui-src [data-level="1"] > span[data-on] { background: var(--ui-src-warn); }
.ui-src [data-level="2"] > span[data-on] { background: var(--ui-src-accent); }
.ui-src [data-level="3"] > span[data-on] { background: var(--ui-src-ok); }
.ui-src [data-level="0"] > span:first-child { background: var(--ui-src-faint); }

/* Never wider than the row \u2013 a long label shortens in its button instead of running out of the card */
.ui-src__actions { display: flex; align-items: center; gap: 8px; min-width: 0; max-width: 100%; margin-left: auto; }
.ui-src__alt, .ui-src__btn--icon { flex: none; }

/* Secondary: white with the card's hairline shadow */
.ui-src__btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  height: 28px;
  padding: 0 10px;
  border-radius: calc(var(--aui-radius, 7px) - 1px);
  font-size: 13px;
  font-weight: 500;
  line-height: 20px;
  min-width: 0;
  max-width: 100%;
  white-space: nowrap;
  transition: background-color 140ms ease, box-shadow 140ms ease, transform 160ms var(--ui-src-ease);
}
.ui-src__btn-text { min-width: 0; overflow: hidden; text-overflow: ellipsis; }
:where(.ui-src) .ui-src__btn { background: var(--ui-src-card); box-shadow: var(--ui-src-shadow); color: var(--ui-src-strong); }
.ui-src__btn--icon { padding: 0 10px 0 8px; }
.ui-src__btn--icon svg { color: var(--ui-src-icon); }
.ui-src__btn:hover { box-shadow: var(--ui-src-shadow-hover); }
.ui-src__btn[aria-expanded="true"] { background: var(--ui-src-wash); }
.ui-src__btn:active { transform: scale(0.97); }
/* Primary: a dark chip */
:where(.ui-src) .ui-src__btn--primary { background: var(--ui-src-solid); box-shadow: none; color: var(--ui-src-on-solid); }
.ui-src__btn--primary:hover { background: var(--ui-src-solid-hover); box-shadow: none; }

/* Accepted: a minimal green fill in the place of the button */
.ui-src__done {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  min-width: 0;
  height: 28px;
  padding: 0 10px 0 8px;
  border-radius: calc(var(--aui-radius, 7px) - 1px);
  background: var(--ui-src-ok-bg);
  font-size: 13px;
  font-weight: 500;
  line-height: 20px;
  color: var(--ui-src-ok);
  animation: ui-src-swap 300ms var(--ui-src-ease);
}
.ui-src__done-text { min-width: 0; overflow: hidden; white-space: nowrap; text-overflow: ellipsis; }

/* Alternatives: a white popover above the button */
.ui-src__alt { position: relative; }
.ui-src__menu {
  position: absolute;
  bottom: calc(100% + 6px);
  right: 0;
  z-index: 5;
  display: grid;
  gap: 2px;
  /* The column never grows with a long name; a long list scrolls */
  grid-template-columns: minmax(0, 1fr);
  width: 248px;
  max-height: min(320px, 60vh);
  overflow-y: auto;
  overscroll-behavior: contain;
  padding: 4px;
  border-radius: var(--aui-radius-lg, 10px);
  background: var(--aui-overlay, var(--ui-src-card));
  box-shadow: var(--ui-src-shadow-pop);
  animation: ui-src-drop 180ms var(--ui-src-ease);
}
.ui-src__menu[data-flip] { right: auto; left: 0; }
/* Narrow: the actions sit on their own row \u2013 the menu lines up with its right edge so it stays inside */
@container (max-width: 420px) {
  .ui-src__actions { position: relative; }
  .ui-src__alt { position: static; }
  .ui-src__menu { width: min(248px, 100cqw - 20px); }
}
.ui-src__option {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  height: 32px;
  padding: 0 10px 0 8px;
  border-radius: calc(var(--aui-radius-sm, 5px) + 1px);
  font-size: 13px;
  line-height: 20px;
  text-align: left;
  color: var(--ui-src-ink);
  transition: background-color 90ms ease-out;
}
.ui-src__option:hover { background: var(--ui-src-wash); }
/* The chosen one: a light blue fill with a hairline */
.ui-src__option[aria-checked="true"] { background: var(--ui-src-accent-bg); box-shadow: inset 0 0 0 0.5px var(--ui-src-accent-line); }
.ui-src button.ui-src__option:focus-visible { outline-offset: -2px; }
.ui-src__option-label { display: inline-flex; flex: 0 1 auto; align-items: center; gap: 6px; min-width: 0; }
.ui-src__mini { flex: none; }
.ui-src__option-name { min-width: 0; overflow: hidden; white-space: nowrap; text-overflow: ellipsis; }
.ui-src__tag {
  flex: none;
  padding: 0 5px;
  border-radius: var(--aui-radius-sm, 5px);
  background: var(--ui-src-tag);
  font-size: 11px;
  font-weight: 500;
  line-height: 18px;
  color: var(--ui-src-accent);
}

@keyframes ui-src-swap { from { opacity: 0; transform: translateY(2px); } }
@keyframes ui-src-drop { from { opacity: 0; transform: translateY(4px) scale(0.98); } }

/* Narrow cards (phones) */
@container (max-width: 340px) {
  .ui-src__head { padding: 0 10px 0 14px; }
  .ui-src__reason { padding: 0 14px; }
  .ui-src__foot { padding: 10px 10px 10px 14px; }
}
/* Touch screens: bigger tap targets */
@media (pointer: coarse) {
  .ui-src__head { height: 48px; }
  .ui-src__btn, .ui-src__done { height: 36px; }
  .ui-src__btn { padding: 0 14px; }
  .ui-src__btn--icon, .ui-src__done { padding: 0 14px 0 12px; }
  .ui-src__option { height: 40px; }
}

@media (prefers-reduced-motion: reduce) {
  .ui-src__reason, .ui-src__done, .ui-src__menu, .ui-src__pill { animation: none; }
  .ui-src__body, .ui-src__chevron { transition: none; }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-src {
  --ui-src-card: var(--aui-surface, #1c1c1e);
  --ui-src-strong: var(--aui-ink, #ffffff);
  --ui-src-ink: var(--aui-ink, rgba(255, 255, 255, 0.9));
  --ui-src-text: var(--aui-muted, rgba(255, 255, 255, 0.62));
  --ui-src-muted: var(--aui-muted, rgba(255, 255, 255, 0.46));
  --ui-src-faint: rgba(255, 255, 255, 0.3);
  --ui-src-icon: var(--aui-muted, rgba(255, 255, 255, 0.46));
  --ui-src-line: var(--aui-border, rgba(255, 255, 255, 0.08));
  --ui-src-wash: var(--aui-subtle, rgba(255, 255, 255, 0.04));
  --ui-src-fill: rgba(255, 255, 255, 0.08);
  --ui-src-bar: rgba(255, 255, 255, 0.14);
  --ui-src-accent: var(--aui-blue, #4fb0fe);
  --ui-src-accent-bg: rgba(77, 141, 255, 0.14);
  --ui-src-accent-line: rgba(77, 141, 255, 0.4);
  --ui-src-tag: rgba(77, 141, 255, 0.16);
  --ui-src-alt: var(--aui-purple, #b98af0);
  --ui-src-alt-bg: color-mix(in srgb, var(--aui-purple, #b98af0) 22%, transparent);
  --ui-src-ok: var(--aui-green, #5fc88a);
  --ui-src-ok-bg: color-mix(in srgb, var(--aui-green, #7dcf9f) 14%, transparent);
  --ui-src-warn: var(--aui-amber, #e6c24d);
  /* The primary inverts: a light chip with dark text */
  --ui-src-solid: var(--aui-primary, rgba(255, 255, 255, 0.9));
  --ui-src-solid-hover: rgba(255, 255, 255, 0.82);
  --ui-src-on-solid: var(--aui-on-primary, #161618);
  --ui-src-shadow: 0 0 0 0.5px rgba(255, 255, 255, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.4);
  --ui-src-shadow-hover: 0 0 0 0.5px rgba(255, 255, 255, 0.16), 0 1px 2px 0 rgba(0, 0, 0, 0.4);
  --ui-src-shadow-pop: var(--aui-shadow-popover, 0 0 0 0.5px rgba(255, 255, 255, 0.1), 0 12px 28px -10px rgba(0, 0, 0, 0.6), 0 1px 2px 0 rgba(0, 0, 0, 0.4));
  --ui-src-focus: var(--aui-focus, rgba(77, 141, 255, 0.8));
}
:where(.dark, [data-theme="dark"]) .ui-src__menu { background: var(--aui-overlay, #232326); }
`;var ug=N(D(),1);function Xu(){return(0,ug.jsx)(sg,{title:"Pengaturan antrean",options:[{id:"1",label:"Otomatis",reason:"Tiket dibagikan ke agen yang tersedia.",signal:3},{id:"2",label:"Manual",reason:"Admin memilih agen.",signal:1}]})}var Mi=N(D(),1);function dg({size:e=14,label:t,className:a,...i}){return(0,Mi.jsxs)(Mi.Fragment,{children:[(0,Mi.jsx)("style",{href:"ui-spinner-clean",precedence:"default",children:j5}),(0,Mi.jsxs)("svg",{...i,className:["ui-spnc",a].filter(Boolean).join(" "),viewBox:"0 0 16 16",width:e,height:e,...t?{role:"status","aria-label":t}:{"aria-hidden":!0},children:[(0,Mi.jsx)("circle",{cx:"8",cy:"8",r:"6",fill:"none",stroke:"currentColor",strokeOpacity:"0.18",strokeWidth:"1.8"}),(0,Mi.jsx)("path",{d:"M8 2a6 6 0 0 1 6 6",fill:"none",stroke:"currentColor",strokeWidth:"1.8",strokeLinecap:"round"})]})]})}var j5=`
/* One turn every --ui-spnc-speed \u2013 override it on .ui-spnc (see Theming in the docs) */
.ui-spnc {
  --ui-spnc-speed: 800ms;
  display: inline-block;
  flex: none;
  vertical-align: middle;
  animation: ui-spnc-turn var(--ui-spnc-speed) linear infinite;
}
@keyframes ui-spnc-turn { to { rotate: 360deg; } }

/* Reduced motion: it still turns \u2013 it is the only sign that work goes on \u2013 but slowly */
@media (prefers-reduced-motion: reduce) {
  .ui-spnc { --ui-spnc-speed: 2400ms; }
}
`;var pg=N(D(),1);function $u(){return(0,pg.jsx)(dg,{label:"Memuat data",size:24})}var fg=N(de(),1),$a=N(D(),1);function mg({label:e,description:t,placement:a="start",size:i="md",className:n,id:r,disabled:o,ref:c,"aria-describedby":l,...u}){let d=(0,fg.useId)(),g=r??`${d}-input`,s=`${d}-desc`;return(0,$a.jsxs)("div",{className:["ui-swc",n].filter(Boolean).join(" "),"data-placement":a==="end"?"end":"start","data-size":i==="sm"?"sm":"md","data-disabled":o||void 0,children:[(0,$a.jsx)("style",{href:"ui-switch-clean",precedence:"default",children:Y5}),(0,$a.jsxs)("label",{className:"ui-swc__row",htmlFor:g,children:[(0,$a.jsxs)("span",{className:"ui-swc__control",children:[(0,$a.jsx)("input",{...u,ref:c,id:g,type:"checkbox",role:"switch",className:"ui-swc__input",disabled:o,"aria-describedby":[l,t?s:null].filter(Boolean).join(" ")||void 0}),(0,$a.jsx)("span",{className:"ui-swc__track","aria-hidden":"true",children:(0,$a.jsx)("span",{className:"ui-swc__thumb"})})]}),(e!=null||t!=null)&&(0,$a.jsxs)("span",{className:"ui-swc__text",children:[e!=null&&(0,$a.jsx)("span",{className:"ui-swc__label",children:e}),t!=null&&(0,$a.jsx)("span",{className:"ui-swc__desc",id:s,children:t})]})]})]})}var Y5=`
/* Colors and motion as variables \u2013 override them on .ui-swc (see Theming in the docs) */
.ui-swc {
  --ui-swc-ink: var(--aui-ink, rgba(0, 0, 0, 0.88));
  --ui-swc-subtle: var(--aui-muted, rgba(0, 0, 0, 0.45));
  --ui-swc-off: rgba(0, 0, 0, 0.12);
  --ui-swc-off-hover: rgba(0, 0, 0, 0.18);
  --ui-swc-on: var(--aui-primary, rgba(0, 0, 0, 0.88));
  --ui-swc-on-hover: rgba(0, 0, 0, 0.78);
  --ui-swc-thumb: #ffffff;
  --ui-swc-thumb-shadow: 0 1px 2px rgba(0, 0, 0, 0.18), 0 0 0 0.5px rgba(0, 0, 0, 0.04);
  --ui-swc-focus: var(--aui-focus, rgba(0, 96, 226, 0.7));
  --ui-swc-ease: cubic-bezier(0.22, 1, 0.36, 1);

  /* The track: --w \xD7 --h, the thumb --h minus 4px */
  --w: 32px;
  --h: 20px;

  min-width: 0;
  font-family: var(--aui-font, "Inter", "InterVariable", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif);
  font-size: 13px;
  line-height: 20px;
  color: var(--ui-swc-ink);
  -webkit-font-smoothing: antialiased;
}
.ui-swc[data-size="sm"] { --w: 26px; --h: 16px; }

.ui-swc__row { display: flex; align-items: flex-start; gap: 10px; min-width: 0; cursor: pointer; -webkit-tap-highlight-color: transparent; }
/* At the end: the text first, the switch on the far right */
.ui-swc[data-placement="end"] .ui-swc__row { flex-direction: row-reverse; justify-content: space-between; gap: 16px; }
.ui-swc[data-disabled] .ui-swc__row { cursor: not-allowed; opacity: 0.5; }

/* The switch sits on the first line of the label, centered on it */
.ui-swc__control { position: relative; display: grid; flex: none; place-items: center; height: max(var(--h), 20px); }
.ui-swc__input { position: absolute; inset: -6px; width: calc(100% + 12px); height: calc(100% + 12px); margin: 0; opacity: 0; cursor: inherit; }
.ui-swc__track {
  position: relative;
  display: block;
  width: var(--w);
  height: var(--h);
  border-radius: 999px;
  background: var(--ui-swc-off);
  pointer-events: none;
  transition: background-color 200ms ease;
}
.ui-swc__thumb {
  position: absolute;
  top: 2px;
  left: 2px;
  width: calc(var(--h) - 4px);
  height: calc(var(--h) - 4px);
  border-radius: 999px;
  background: var(--ui-swc-thumb);
  box-shadow: var(--ui-swc-thumb-shadow);
  transition: transform 260ms var(--ui-swc-ease), width 160ms var(--ui-swc-ease);
}
.ui-swc__row:hover .ui-swc__input:not(:disabled):not(:checked) + .ui-swc__track { background: var(--ui-swc-off-hover); }
.ui-swc__input:checked + .ui-swc__track { background: var(--ui-swc-on); }
.ui-swc__row:hover .ui-swc__input:not(:disabled):checked + .ui-swc__track { background: var(--ui-swc-on-hover); }
.ui-swc__input:checked + .ui-swc__track .ui-swc__thumb { transform: translateX(calc(var(--w) - var(--h))); }
/* Pressed: the thumb stretches toward where it's going */
.ui-swc__input:active:not(:disabled) + .ui-swc__track .ui-swc__thumb { width: calc(var(--h) + 1px); }
.ui-swc__input:active:not(:disabled):checked + .ui-swc__track .ui-swc__thumb { transform: translateX(calc(var(--w) - var(--h) - 5px)); }
.ui-swc__input:focus-visible + .ui-swc__track { outline: 2px solid var(--ui-swc-focus); outline-offset: 2px; }

.ui-swc__text { display: grid; flex: 1; min-width: 0; }
.ui-swc__label { color: var(--ui-swc-ink); overflow-wrap: anywhere; }
.ui-swc__desc { font-size: 12px; line-height: 16px; color: var(--ui-swc-subtle); overflow-wrap: anywhere; }

/* Touch screens: a bigger switch and 15px text */
@media (pointer: coarse) {
  .ui-swc { --w: 40px; --h: 24px; font-size: 15px; line-height: 22px; }
  .ui-swc[data-size="sm"] { --w: 34px; --h: 20px; }
  .ui-swc__control { height: max(var(--h), 22px); }
}

@media (prefers-reduced-motion: reduce) {
  .ui-swc__track, .ui-swc__thumb { transition-duration: 1ms; }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-swc {
  --ui-swc-ink: var(--aui-ink, rgba(255, 255, 255, 0.9));
  --ui-swc-subtle: var(--aui-muted, rgba(255, 255, 255, 0.46));
  --ui-swc-off: rgba(255, 255, 255, 0.16);
  --ui-swc-off-hover: rgba(255, 255, 255, 0.22);
  --ui-swc-on: var(--aui-primary, rgba(255, 255, 255, 0.9));
  --ui-swc-on-hover: rgba(255, 255, 255, 0.8);
  --ui-swc-thumb: #ffffff;
  --ui-swc-focus: var(--aui-focus, rgba(77, 141, 255, 0.8));
}
:where(.dark, [data-theme="dark"]) .ui-swc__input:checked + .ui-swc__track .ui-swc__thumb { background: #161618; box-shadow: none; }
`;var gg=N(D(),1);function Zu(){return(0,gg.jsx)(mg,{label:"Ringkasan mingguan",description:"Kirim setiap Senin.",defaultChecked:!0})}var Za=N(de(),1),Mt=N(D(),1);function hg({value:e,defaultValue:t=[],onChange:a,label:i,hint:n,error:r,optional:o=!1,placeholder:c="Add\u2026",validate:l,normalize:u=h=>h.trim(),splitOnSpace:d=!1,max:g,avatar:s=!1,disabled:p=!1,name:_,id:x,className:E,"aria-label":f,ref:m}){let h=(0,Za.useId)(),v=x??`${h}-input`,S=`${h}-label`,R=`${h}-message`,b=`${h}-live`,[M,w]=(0,Za.useState)(t),k=e??M,[z,y]=(0,Za.useState)(""),[T,K]=(0,Za.useState)(""),[G,C]=(0,Za.useState)(!1),[A,H]=(0,Za.useState)(null),[L,I]=(0,Za.useState)(""),O=(0,Za.useRef)(null),q=(0,Za.useRef)(null),Y=g!=null&&k.length>=g,Z=r!=null&&typeof r!="boolean"&&r!==""?r:T||null,X=!!r||!!T,j=Z??(n!=null&&typeof n!="boolean"&&n!==""?n:null),B=d?/[\s,;]+/:/[,;\n]+/,P=U=>{e===void 0&&w(U),a?.(U)},$=(U,te="")=>{let oe=U.split(B).map(u).filter(Boolean);if(!oe.length){y(te);return}let Ne=[],Et=[],De="";for(let Le of oe){let qt=l?l(Le):!0;qt!==!0?(Et.push(Le),De||=qt):k.includes(Le)||Ne.includes(Le)?H({tag:Le,n:Date.now()}):g!=null&&k.length+Ne.length>=g?(Et.push(Le),De||=`Up to ${g} at a time.`):Ne.push(Le)}Ne.length&&(P([...k,...Ne]),I(Ne.length===1?`${Ne[0]} added`:`${Ne.length} added`)),y([Et.join(d?" ":", "),te].filter(Boolean).join(d?" ":", ")),K(De)},J=(U,te=!0)=>{P(k.filter(oe=>oe!==U)),I(`${U} removed`),te&&O.current?.focus()},ee=()=>[...q.current?.querySelectorAll(".ui-tagc__chip")??[]],ge=U=>{if(U.nativeEvent.isComposing)return;let te=U.key===","||U.key===";"||d&&U.key===" ";if((U.key==="Enter"||U.key==="Tab"||te)&&z.trim()){U.preventDefault(),$(z);return}if(te){U.preventDefault();return}if(U.key==="Backspace"&&!z&&k.length){U.preventDefault(),G?(J(k[k.length-1]),C(!1)):C(!0);return}if(U.key==="ArrowLeft"&&U.currentTarget.selectionStart===0&&k.length){U.preventDefault(),ee().at(-1)?.focus();return}U.key==="Escape"&&z&&(U.preventDefault(),y(""),K("")),C(!1)},$e=(U,te)=>{let oe=ee();if(U.key==="ArrowLeft")U.preventDefault(),oe[Math.max(0,te-1)]?.focus();else if(U.key==="ArrowRight")U.preventDefault(),te+1<oe.length?oe[te+1].focus():O.current?.focus();else if(U.key==="Backspace"||U.key==="Delete"){U.preventDefault();let Ne=oe[te+1]??null;J(k[te],!1),window.setTimeout(()=>Ne&&Ne.isConnected?Ne.focus():O.current?.focus())}},ye=U=>{let te=U.clipboardData.getData("text");B.test(te.trim())&&(U.preventDefault(),$(z+(z?d?" ":",":"")+te))};return(0,Mt.jsxs)("div",{className:["ui-tagc",E].filter(Boolean).join(" "),"data-invalid":X||void 0,"data-disabled":p||void 0,children:[(0,Mt.jsx)("style",{href:"ui-tag-input-clean",precedence:"default",children:K5}),i!=null&&(0,Mt.jsxs)("div",{className:"ui-tagc__head",children:[(0,Mt.jsx)("label",{className:"ui-tagc__label",id:S,htmlFor:v,children:i}),o&&(0,Mt.jsx)("span",{className:"ui-tagc__optional",children:"Optional"})]}),(0,Mt.jsxs)("div",{ref:q,className:"ui-tagc__box",onPointerDown:U=>{U.target===U.currentTarget&&(U.preventDefault(),O.current?.focus())},children:[k.map((U,te)=>(0,Mt.jsxs)("span",{className:"ui-tagc__chip",tabIndex:-1,title:U,"data-armed":G&&te===k.length-1||void 0,"data-flash":A?.tag===U?A.n:void 0,onKeyDown:oe=>$e(oe,te),onAnimationEnd:oe=>oe.animationName==="ui-tagc-flash"&&H(null),children:[s&&(0,Mt.jsx)("span",{className:"ui-tagc__avatar","aria-hidden":"true",children:(Array.from(U)[0]??"").toUpperCase()}),(0,Mt.jsx)("span",{className:"ui-tagc__text",children:U}),!p&&(0,Mt.jsx)("button",{type:"button",className:"ui-tagc__remove",tabIndex:-1,"aria-label":`Remove ${U}`,onPointerDown:oe=>oe.preventDefault(),onClick:()=>J(U),children:(0,Mt.jsx)("svg",{viewBox:"0 0 12 12",width:"10",height:"10","aria-hidden":"true",children:(0,Mt.jsx)("path",{d:"M3 3l6 6M9 3l-6 6"})})})]},U)),(0,Mt.jsx)("input",{ref:U=>{O.current=U,typeof m=="function"?m(U):m&&(m.current=U)},id:v,className:"ui-tagc__input",value:z,placeholder:Y?"":k.length?"Add more\u2026":c,disabled:p||Y,dir:"auto",autoComplete:"off",spellCheck:!1,"aria-label":f,"aria-invalid":X||void 0,"aria-describedby":[j?R:null,b].filter(Boolean).join(" "),onChange:U=>{let te=U.target.value;C(!1),T&&K("");let oe=te.split(B);oe.length>1?$(oe.slice(0,-1).join(","),oe[oe.length-1]):y(te)},onKeyDown:ge,onPaste:ye,onBlur:()=>{C(!1),z.trim()&&$(z)}})]}),_&&k.map(U=>(0,Mt.jsx)("input",{type:"hidden",name:_,value:U},U)),(j||g!=null)&&(0,Mt.jsxs)("div",{className:"ui-tagc__foot",children:[j&&(0,Mt.jsx)("p",{className:"ui-tagc__message",id:R,"aria-live":Z?"polite":void 0,children:j},Z?"error":"hint"),g!=null&&(0,Mt.jsxs)("span",{className:"ui-tagc__count","data-full":Y||void 0,children:[k.length,"/",g]})]}),(0,Mt.jsx)("span",{className:"ui-tagc__sr",id:b,role:"status",children:L})]})}var K5=`
/* Colors and motion as variables \u2013 override them on .ui-tagc (see Theming in the docs) */
.ui-tagc {
  --ui-tagc-title: var(--aui-ink, rgba(0, 0, 0, 0.88));
  --ui-tagc-ink: var(--aui-ink, rgba(0, 0, 0, 0.88));
  --ui-tagc-muted: var(--aui-muted, rgba(0, 0, 0, 0.61));
  --ui-tagc-subtle: var(--aui-muted, rgba(0, 0, 0, 0.45));
  --ui-tagc-faint: var(--aui-placeholder, rgba(0, 0, 0, 0.3));
  --ui-tagc-surface: var(--aui-surface, #ffffff);
  --ui-tagc-chip: rgba(0, 0, 0, 0.045);
  --ui-tagc-chip-edge: rgba(0, 0, 0, 0.06);
  --ui-tagc-chip-armed: rgba(0, 0, 0, 0.1);
  --ui-tagc-avatar: rgba(0, 0, 0, 0.08);
  --ui-tagc-flash: rgba(0, 96, 226, 0.14);
  --ui-tagc-shadow: 0 0 0 0.5px var(--aui-border, rgba(0, 0, 0, 0.08)), 0 1px 1px -1px rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.05);
  --ui-tagc-shadow-hover: 0 0 0 0.5px var(--aui-border-strong, rgba(0, 0, 0, 0.13)), 0 1px 1px -1px rgba(0, 0, 0, 0.12), 0 1px 2px 0 rgba(0, 0, 0, 0.06);
  --ui-tagc-shadow-focus: 0 0 0 1px var(--aui-border-strong, rgba(0, 0, 0, 0.28)), 0 1px 2px 0 rgba(0, 0, 0, 0.06);
  --ui-tagc-danger: var(--aui-danger, #c4320a);
  --ui-tagc-danger-edge: color-mix(in srgb, var(--aui-red, #f04438) 55%, transparent);
  --ui-tagc-focus: var(--aui-focus, rgba(0, 96, 226, 0.7));
  --ui-tagc-ease: cubic-bezier(0.22, 1, 0.36, 1);

  --fs: 13px;

  display: flex;
  flex-direction: column;
  gap: 6px;
  min-width: 0;
  font-family: var(--aui-font, "Inter", "InterVariable", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif);
  font-size: 13px;
  line-height: 20px;
  color: var(--ui-tagc-ink);
  -webkit-font-smoothing: antialiased;
}
@media (pointer: coarse) {
  .ui-tagc { --fs: 16px; }
}

.ui-tagc__head { display: flex; align-items: baseline; gap: 6px; min-width: 0; }
.ui-tagc__label { min-width: 0; font-weight: 500; color: var(--ui-tagc-title); overflow-wrap: anywhere; cursor: default; }
.ui-tagc__optional { flex: none; font-size: 12px; line-height: 16px; color: var(--ui-tagc-subtle); }

/* The box: the Text Field's look; chips wrap onto new lines and it grows with them */
.ui-tagc__box {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 4px;
  box-sizing: border-box;
  min-height: 32px;
  min-width: 0;
  max-height: 156px;
  padding: 3px 4px;
  border-radius: var(--aui-radius, 7px);
  background: var(--ui-tagc-surface);
  box-shadow: var(--ui-tagc-shadow);
  overflow-y: auto;
  overscroll-behavior: contain;
  scrollbar-width: thin;
  cursor: text;
  transition: box-shadow 140ms ease;
}
.ui-tagc__box:hover { box-shadow: var(--ui-tagc-shadow-hover); }
.ui-tagc__box:focus-within { box-shadow: var(--ui-tagc-shadow-focus); }
.ui-tagc[data-invalid] .ui-tagc__box { box-shadow: 0 0 0 1px var(--ui-tagc-danger-edge), 0 1px 2px 0 rgba(0, 0, 0, 0.05); }
.ui-tagc[data-disabled] { opacity: 0.55; }
.ui-tagc[data-disabled] .ui-tagc__box { cursor: not-allowed; }

/* A chip: a soft gray pill with the text and a small \xD7 */
.ui-tagc__chip {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  max-width: 100%;
  height: 24px;
  box-sizing: border-box;
  padding: 0 3px 0 8px;
  border-radius: 5px;
  background: var(--ui-tagc-chip);
  box-shadow: inset 0 0 0 0.5px var(--ui-tagc-chip-edge);
  font-size: 12.5px;
  color: var(--ui-tagc-ink);
  outline: none;
  animation: ui-tagc-in 220ms var(--ui-tagc-ease) both;
  transition: background-color 140ms ease;
}
.ui-tagc__chip:has(.ui-tagc__avatar) { padding-left: 3px; }
.ui-tagc__chip:focus-visible { outline: 2px solid var(--ui-tagc-focus); outline-offset: 2px; }
.ui-tagc__chip[data-armed] { background: var(--ui-tagc-chip-armed); }
.ui-tagc__chip[data-flash] { animation: ui-tagc-flash 700ms ease; }
.ui-tagc__avatar { display: grid; flex: none; place-items: center; width: 18px; height: 18px; border-radius: 50%; background: var(--ui-tagc-avatar); font-size: 10px; font-weight: 500; color: var(--ui-tagc-muted); }
.ui-tagc__text { min-width: 0; overflow: hidden; white-space: nowrap; text-overflow: ellipsis; }
.ui-tagc__remove {
  position: relative;
  display: grid;
  flex: none;
  place-items: center;
  width: 18px;
  height: 18px;
  margin: 0;
  padding: 0;
  border: 0;
  border-radius: 4px;
  background: transparent;
  color: var(--ui-tagc-subtle);
  cursor: pointer;
  transition: background-color 140ms ease, color 140ms ease;
}
.ui-tagc__remove::before { content: ""; position: absolute; inset: -4px; }
.ui-tagc__remove:hover { background: var(--ui-tagc-chip-armed); color: var(--ui-tagc-ink); }
.ui-tagc__remove svg { display: block; fill: none; stroke: currentColor; stroke-width: 1.5; stroke-linecap: round; }

.ui-tagc__input {
  flex: 1 0 80px;
  min-width: 80px;
  height: 24px;
  margin: 0;
  padding: 0 6px;
  border: 0;
  outline: 0;
  background: transparent;
  font: inherit;
  font-size: var(--fs);
  color: var(--ui-tagc-ink);
}
.ui-tagc__input::placeholder { color: var(--ui-tagc-faint); opacity: 1; }
.ui-tagc__input:disabled { cursor: not-allowed; }

.ui-tagc__foot { display: flex; align-items: flex-start; gap: 12px; min-width: 0; }
.ui-tagc__message { flex: 1; min-width: 0; margin: 0; font-size: 12px; line-height: 16px; color: var(--ui-tagc-subtle); overflow-wrap: anywhere; animation: ui-tagc-message 260ms var(--ui-tagc-ease); }
.ui-tagc[data-invalid] .ui-tagc__message { color: var(--ui-tagc-danger); }
.ui-tagc__count { flex: none; margin-left: auto; font-size: 12px; line-height: 16px; font-variant-numeric: tabular-nums; color: var(--ui-tagc-faint); }
.ui-tagc__count[data-full] { color: var(--ui-tagc-muted); }
.ui-tagc__sr { position: absolute; width: 1px; height: 1px; margin: -1px; padding: 0; overflow: hidden; clip: rect(0 0 0 0); white-space: nowrap; border: 0; }

/* Touch screens: taller chips and a bigger \xD7 */
@media (pointer: coarse) {
  .ui-tagc__box { min-height: 40px; }
  .ui-tagc__chip { height: 30px; font-size: 14px; }
  .ui-tagc__remove { width: 24px; height: 24px; }
  .ui-tagc__input { height: 30px; }
}

@keyframes ui-tagc-in {
  from { opacity: 0; transform: scale(0.85); filter: blur(2px); }
}
@keyframes ui-tagc-flash {
  20%, 60% { background: var(--ui-tagc-flash); }
}
@keyframes ui-tagc-message {
  from { opacity: 0; transform: translateY(-3px); filter: blur(2px); }
}

@media (prefers-reduced-motion: reduce) {
  .ui-tagc * { animation-duration: 1ms !important; transition-duration: 1ms !important; }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-tagc {
  --ui-tagc-title: var(--aui-ink, rgba(255, 255, 255, 0.92));
  --ui-tagc-ink: var(--aui-ink, rgba(255, 255, 255, 0.9));
  --ui-tagc-muted: var(--aui-muted, rgba(255, 255, 255, 0.62));
  --ui-tagc-subtle: var(--aui-muted, rgba(255, 255, 255, 0.46));
  --ui-tagc-faint: var(--aui-placeholder, rgba(255, 255, 255, 0.3));
  --ui-tagc-surface: var(--aui-surface, #1c1c1e);
  --ui-tagc-chip: rgba(255, 255, 255, 0.07);
  --ui-tagc-chip-edge: rgba(255, 255, 255, 0.08);
  --ui-tagc-chip-armed: rgba(255, 255, 255, 0.14);
  --ui-tagc-avatar: rgba(255, 255, 255, 0.12);
  --ui-tagc-flash: rgba(77, 141, 255, 0.28);
  --ui-tagc-shadow: 0 0 0 0.5px var(--aui-border, rgba(255, 255, 255, 0.14)), 0 1px 2px 0 rgba(0, 0, 0, 0.4);
  --ui-tagc-shadow-hover: 0 0 0 0.5px var(--aui-border-strong, rgba(255, 255, 255, 0.2)), 0 1px 2px 0 rgba(0, 0, 0, 0.4);
  --ui-tagc-shadow-focus: 0 0 0 1px var(--aui-border-strong, rgba(255, 255, 255, 0.3)), 0 1px 2px 0 rgba(0, 0, 0, 0.4);
  --ui-tagc-danger: var(--aui-danger, #ff8a7a);
  --ui-tagc-danger-edge: color-mix(in srgb, var(--aui-red, #ff6b5f) 50%, transparent);
  --ui-tagc-focus: var(--aui-focus, rgba(77, 141, 255, 0.8));
}
`;var bg=N(D(),1);function Pu(){return(0,bg.jsx)(hg,{label:"Label tiket",defaultValue:["Penagihan","Prioritas"],placeholder:"Tambah label\u2026"})}var la=N(de(),1),Ct=N(D(),1);function vg({label:e,hint:t,error:a,optional:i=!1,counter:n=!1,minRows:r=3,maxRows:o=10,expandable:c=!1,expandedRows:l=16,expanded:u,onExpandedChange:d,onSubmitShortcut:g,className:s,inputClassName:p,id:_,value:x,defaultValue:E,onChange:f,onKeyDown:m,disabled:h,readOnly:v,maxLength:S,ref:R,"aria-describedby":b,...M}){let w=(0,la.useId)(),k=_??`${w}-input`,z=`${w}-message`,y=`${w}-count`,T=(0,la.useRef)(null),[K,G]=(0,la.useState)(String(E??"")),C=x!=null?String(x):K,[A,H]=(0,la.useState)(!1),L=c&&(u??A),[I,O]=(0,la.useState)(!1),q=(0,la.useRef)(0);(0,la.useEffect)(()=>()=>window.clearTimeout(q.current),[]);let Y=!!a||M["aria-invalid"]===!0||M["aria-invalid"]==="true",Z=Qc(a)?a:Qc(t)?t:null,X=n&&typeof S=="number",j=e==null&&!M["aria-label"]&&!M["aria-labelledby"]&&typeof M.placeholder=="string"?M.placeholder:void 0,B=()=>{let $=T.current;if(!$)return;let J=getComputedStyle($),ee=parseFloat(J.lineHeight)||20,ge=parseFloat(J.paddingTop)+parseFloat(J.paddingBottom),$e=(L?Math.max(l,r):r)*ee+ge,ye=(L?Math.max(l,o):Math.max(o,r))*ee+ge,U=$.style.height;$.style.height="auto";let te=$.scrollHeight,oe=Math.min(Math.max(te,$e),ye);$.style.height=U,$.offsetHeight,$.style.height=`${oe}px`,$.style.overflowY=te>ye+1?"auto":"hidden"};(0,la.useLayoutEffect)(B,[C,L,r,o,l]),(0,la.useEffect)(()=>{let $=T.current;if(!$||typeof ResizeObserver>"u")return;let J=$.clientWidth,ee=new ResizeObserver(()=>{$.clientWidth!==J&&(J=$.clientWidth,B())}),ge=window.matchMedia("(pointer: coarse)");return ge.addEventListener("change",B),ee.observe($),()=>{ee.disconnect(),ge.removeEventListener("change",B)}}),(0,la.useEffect)(()=>{let $=T.current?.form;if(!$||x!==void 0)return;let J=()=>window.setTimeout(()=>G(T.current?.value??""));return $.addEventListener("reset",J),()=>$.removeEventListener("reset",J)},[x]);let P=()=>{let $=!L;O(!0),window.clearTimeout(q.current),q.current=window.setTimeout(()=>O(!1),320),u===void 0&&H($),d?.($)};return(0,Ct.jsxs)("div",{className:["ui-tac",s].filter(Boolean).join(" "),"data-invalid":Y||void 0,"data-disabled":h||void 0,"data-readonly":v||void 0,"data-expandable":c||void 0,children:[(0,Ct.jsx)("style",{href:"ui-text-area-clean",precedence:"default",children:X5}),e!=null&&(0,Ct.jsxs)("div",{className:"ui-tac__head",children:[(0,Ct.jsx)("label",{className:"ui-tac__label",htmlFor:k,children:e}),i&&(0,Ct.jsx)("span",{className:"ui-tac__optional",children:"Optional"})]}),(0,Ct.jsxs)("div",{className:"ui-tac__box",children:[(0,Ct.jsx)("textarea",{...M,ref:$=>{T.current=$,typeof R=="function"?R($):R&&(R.current=$)},id:k,className:["ui-tac__input",p].filter(Boolean).join(" "),rows:r,value:x,defaultValue:E,disabled:h,readOnly:v,maxLength:S,dir:M.dir??"auto","aria-label":M["aria-label"]??j,"aria-invalid":Y||void 0,"aria-describedby":[b,Z?z:null,X?y:null].filter(Boolean).join(" ")||void 0,"aria-keyshortcuts":g?"Meta+Enter Control+Enter":M["aria-keyshortcuts"],"data-gliding":I||void 0,onChange:$=>{x===void 0&&G($.target.value),f?.($)},onKeyDown:$=>{g&&$.key==="Enter"&&($.metaKey||$.ctrlKey)&&!$.nativeEvent.isComposing&&($.preventDefault(),g($.currentTarget.value)),m?.($)}}),c&&!h&&(0,Ct.jsx)("button",{type:"button",className:"ui-tac__expand","aria-label":L?"Less room":"More room","aria-pressed":L,"aria-controls":k,onClick:P,children:(0,Ct.jsx)("span",{className:"ui-tac__swap",children:L?(0,Ct.jsx)(G5,{}):(0,Ct.jsx)(V5,{})},L?"less":"more")})]}),(Z||X)&&(0,Ct.jsxs)("div",{className:"ui-tac__foot",children:[(0,Ct.jsx)("p",{className:"ui-tac__message",id:z,dir:"auto","aria-live":Qc(a)?"polite":void 0,children:Z},Qc(a)?"error":"hint"),X&&(0,Ct.jsxs)("span",{className:"ui-tac__count",id:y,"data-full":C.length===S||void 0,"data-over":C.length>S||void 0,children:[C.length.toLocaleString(),"/",S.toLocaleString()]})]})]})}var Qc=e=>e!=null&&typeof e!="boolean"&&e!=="";function V5(){return(0,Ct.jsx)("svg",{viewBox:"0 0 24 24",width:"16",height:"16",fill:"none",stroke:"currentColor",strokeWidth:"1.6",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:(0,Ct.jsx)("path",{d:"M16.5 3h4.5v4.5M21 3l-6 6M7.5 21H3v-4.5M3 21l6-6"})})}function G5(){return(0,Ct.jsx)("svg",{viewBox:"0 0 24 24",width:"16",height:"16",fill:"none",stroke:"currentColor",strokeWidth:"1.6",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:(0,Ct.jsx)("path",{d:"M14.5 5v4.5H19M14.5 9.5 20 4M9.5 19v-4.5H5M9.5 14.5 4 20"})})}var X5=`
/* Colors and motion as variables \u2013 override them on .ui-tac (see Theming in the docs) */
.ui-tac {
  --ui-tac-title: var(--aui-ink, rgba(0, 0, 0, 0.88));
  --ui-tac-ink: var(--aui-ink, rgba(0, 0, 0, 0.88));
  --ui-tac-muted: var(--aui-muted, rgba(0, 0, 0, 0.61));
  --ui-tac-subtle: var(--aui-muted, rgba(0, 0, 0, 0.45));
  --ui-tac-faint: var(--aui-placeholder, rgba(0, 0, 0, 0.3));
  --ui-tac-icon: var(--aui-muted, rgba(0, 0, 0, 0.447));
  --ui-tac-surface: var(--aui-surface, #ffffff);
  --ui-tac-wash: rgba(0, 0, 0, 0.04);
  --ui-tac-readonly: rgba(0, 0, 0, 0.02);
  --ui-tac-shadow: 0 0 0 0.5px var(--aui-border, rgba(0, 0, 0, 0.08)), 0 1px 1px -1px rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.05);
  --ui-tac-shadow-hover: 0 0 0 0.5px var(--aui-border-strong, rgba(0, 0, 0, 0.13)), 0 1px 1px -1px rgba(0, 0, 0, 0.12), 0 1px 2px 0 rgba(0, 0, 0, 0.06);
  --ui-tac-shadow-focus: 0 0 0 1px var(--aui-border-strong, rgba(0, 0, 0, 0.28)), 0 1px 2px 0 rgba(0, 0, 0, 0.06);
  --ui-tac-danger: var(--aui-danger, #c4320a);
  --ui-tac-danger-edge: color-mix(in srgb, var(--aui-red, #f04438) 55%, transparent);
  --ui-tac-danger-edge-focus: rgba(229, 72, 77, 0.8);
  --ui-tac-focus: var(--aui-focus, rgba(0, 96, 226, 0.7));
  --ui-tac-ease: cubic-bezier(0.22, 1, 0.36, 1);

  --fs: 13px;
  --lh: 20px;

  display: flex;
  flex-direction: column;
  gap: 6px;
  min-width: 0;
  font-family: var(--aui-font, "Inter", "InterVariable", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif);
  font-size: 13px;
  line-height: 20px;
  color: var(--ui-tac-ink);
  -webkit-font-smoothing: antialiased;
}
/* Touch screens: 16px text, so iOS doesn't zoom in on focus */
@media (pointer: coarse) {
  .ui-tac { --fs: 16px; --lh: 24px; }
}

.ui-tac__head { display: flex; align-items: baseline; gap: 6px; min-width: 0; }
.ui-tac__label { min-width: 0; font-weight: 500; color: var(--ui-tac-title); overflow-wrap: anywhere; cursor: default; }
.ui-tac__optional { flex: none; font-size: 12px; line-height: 16px; color: var(--ui-tac-subtle); }

/* The box: white, a hairline shadow as its edge; hover and focus only make that edge firmer */
.ui-tac__box {
  position: relative;
  display: flex;
  min-width: 0;
  border-radius: var(--aui-radius, 8px);
  background: var(--ui-tac-surface);
  box-shadow: var(--ui-tac-shadow);
  cursor: text;
  transition: box-shadow 140ms ease, background-color 140ms ease;
}
.ui-tac__box:hover { box-shadow: var(--ui-tac-shadow-hover); }
.ui-tac__box:focus-within { box-shadow: var(--ui-tac-shadow-focus); }
.ui-tac[data-invalid] .ui-tac__box { box-shadow: 0 0 0 1px var(--ui-tac-danger-edge), 0 1px 2px 0 rgba(0, 0, 0, 0.05); animation: ui-tac-nudge 320ms var(--ui-tac-ease); }
.ui-tac[data-invalid] .ui-tac__box:focus-within { box-shadow: 0 0 0 1px var(--ui-tac-danger-edge-focus), 0 1px 2px 0 rgba(0, 0, 0, 0.05); }
.ui-tac[data-readonly] .ui-tac__box { background: var(--ui-tac-readonly); box-shadow: 0 0 0 0.5px rgba(0, 0, 0, 0.08); cursor: default; }
.ui-tac[data-disabled] .ui-tac__box { background: var(--ui-tac-readonly); box-shadow: 0 0 0 0.5px rgba(0, 0, 0, 0.06); cursor: not-allowed; }
.ui-tac[data-disabled] { opacity: 0.55; }

.ui-tac__input {
  display: block;
  flex: 1;
  box-sizing: border-box;
  width: 100%;
  min-width: 0;
  margin: 0;
  padding: 7px 10px;
  border: 0;
  border-radius: inherit;
  outline: 0;
  background: transparent;
  font: inherit;
  font-size: var(--fs);
  line-height: var(--lh);
  color: var(--ui-tac-ink);
  overflow-wrap: anywhere;
  resize: none;
  overflow-y: hidden;
  scrollbar-width: thin;
  -webkit-appearance: none;
  appearance: none;
}
/* The corner button keeps clear of the text */
.ui-tac[data-expandable] .ui-tac__input { padding-inline-end: 36px; }
.ui-tac__input::placeholder { color: var(--ui-tac-faint); opacity: 1; }
.ui-tac__input:disabled { cursor: not-allowed; }
.ui-tac__input[data-gliding] { transition: height 300ms var(--ui-tac-ease); }

/* More room: a small ghost button in the top corner */
.ui-tac__expand {
  position: absolute;
  top: 4px;
  inset-inline-end: 4px;
  display: grid;
  place-items: center;
  width: 26px;
  height: 26px;
  margin: 0;
  padding: 0;
  border: 0;
  border-radius: 5px;
  background: transparent;
  color: var(--ui-tac-icon);
  cursor: pointer;
  -webkit-tap-highlight-color: transparent;
  transition: background-color 140ms ease, color 140ms ease;
}
.ui-tac__expand:hover { background: var(--ui-tac-wash); color: var(--ui-tac-ink); }
.ui-tac__expand:focus-visible { outline: 2px solid var(--ui-tac-focus); outline-offset: -2px; }
.ui-tac__expand svg { display: block; }
.ui-tac__swap { display: grid; animation: ui-tac-swap 280ms var(--ui-tac-ease); }
@media (pointer: coarse) {
  .ui-tac__expand { width: 32px; height: 32px; }
  .ui-tac__expand::before { content: ""; position: absolute; inset: -4px; }
  .ui-tac[data-expandable] .ui-tac__input { padding-inline-end: 42px; }
}

/* Under the field: the hint, or the error in its place, and the count */
.ui-tac__foot { display: flex; align-items: flex-start; gap: 12px; min-width: 0; }
.ui-tac__message {
  flex: 1;
  min-width: 0;
  margin: 0;
  font-size: 12px;
  line-height: 16px;
  color: var(--ui-tac-subtle);
  overflow-wrap: anywhere;
  animation: ui-tac-message 260ms var(--ui-tac-ease);
}
.ui-tac[data-invalid] .ui-tac__message { color: var(--ui-tac-danger); }
.ui-tac__count { flex: none; margin-left: auto; font-size: 12px; line-height: 16px; font-variant-numeric: tabular-nums; color: var(--ui-tac-faint); transition: color 140ms ease; }
.ui-tac__count[data-full] { color: var(--ui-tac-muted); }
.ui-tac__count[data-over] { color: var(--ui-tac-danger); }

@keyframes ui-tac-nudge {
  30% { transform: translateX(-3px); }
  65% { transform: translateX(2px); }
}
@keyframes ui-tac-message {
  from { opacity: 0; transform: translateY(-3px); filter: blur(2px); }
}
@keyframes ui-tac-swap {
  from { opacity: 0; transform: scale(0.6); filter: blur(2px); }
}

@media (prefers-reduced-motion: reduce) {
  .ui-tac *, .ui-tac[data-invalid] .ui-tac__box { animation-duration: 1ms !important; }
  .ui-tac__box, .ui-tac__input[data-gliding] { transition-duration: 1ms; }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-tac {
  --ui-tac-title: var(--aui-ink, rgba(255, 255, 255, 0.92));
  --ui-tac-ink: var(--aui-ink, rgba(255, 255, 255, 0.9));
  --ui-tac-muted: var(--aui-muted, rgba(255, 255, 255, 0.62));
  --ui-tac-subtle: var(--aui-muted, rgba(255, 255, 255, 0.46));
  --ui-tac-faint: var(--aui-placeholder, rgba(255, 255, 255, 0.3));
  --ui-tac-icon: var(--aui-muted, rgba(255, 255, 255, 0.5));
  --ui-tac-surface: var(--aui-surface, #1c1c1e);
  --ui-tac-wash: rgba(255, 255, 255, 0.07);
  --ui-tac-readonly: rgba(255, 255, 255, 0.03);
  --ui-tac-shadow: 0 0 0 0.5px var(--aui-border, rgba(255, 255, 255, 0.14)), 0 1px 2px 0 rgba(0, 0, 0, 0.4);
  --ui-tac-shadow-hover: 0 0 0 0.5px var(--aui-border-strong, rgba(255, 255, 255, 0.2)), 0 1px 2px 0 rgba(0, 0, 0, 0.4);
  --ui-tac-shadow-focus: 0 0 0 1px var(--aui-border-strong, rgba(255, 255, 255, 0.3)), 0 1px 2px 0 rgba(0, 0, 0, 0.4);
  --ui-tac-danger: var(--aui-danger, #ff8a7a);
  --ui-tac-danger-edge: color-mix(in srgb, var(--aui-red, #ff6b5f) 50%, transparent);
  --ui-tac-danger-edge-focus: rgba(255, 99, 105, 0.75);
  --ui-tac-focus: var(--aui-focus, rgba(77, 141, 255, 0.8));
}
:where(.dark, [data-theme="dark"]) .ui-tac[data-readonly] .ui-tac__box,
:where(.dark, [data-theme="dark"]) .ui-tac[data-disabled] .ui-tac__box { box-shadow: 0 0 0 0.5px rgba(255, 255, 255, 0.12); }
`;var xg=N(D(),1);function Qu(){return(0,xg.jsx)(vg,{label:"Catatan internal",placeholder:"Tulis catatan\u2026"})}var _g=N(D(),1);function Iu(){return(0,_g.jsx)(hr,{label:"Email",type:"email",placeholder:"nama@contoh.test"})}var Pt=N(de(),1),Pa=N(D(),1),yg=["Thinking","Searching the web","Reading sources","Writing response"],$5=Array.from({length:8},(e,t)=>t),Z5=e=>{if(e<60)return`${e}s`;let t=Math.floor(e/60);if(t<60)return`${t}m ${e%60}s`;let a=Math.floor(t/60);return a<24?`${a}h ${String(t%60).padStart(2,"0")}m`:`${Math.floor(a/24)}d ${a%24}h`};function wg({phases:e=yg,interval:t=2200,phase:a,loop:i=!1,done:n=!1,doneLabel:r=u=>`Thought for ${Z5(u)}`,size:o="md",variant:c="pill",className:l}){let u=Array.isArray(e)?e.map(G=>String(G??"")):[],d=u.length?u:yg.slice(0,1),g=Number.isFinite(t)&&t>0?Math.max(t,200):2200,[s,p]=(0,Pt.useState)(0),[_,x]=(0,Pt.useState)(()=>Date.now()),[E,f]=(0,Pt.useState)(null),m=E??Math.max(1,Math.round((Date.now()-_)/1e3));n&&E===null&&f(m),!n&&E!==null&&(f(null),x(Date.now()),p(0)),(0,Pt.useEffect)(()=>{if(n||a!==void 0&&Number.isFinite(a)||d.length<2)return;let G=window.setInterval(()=>{p(C=>C+1<d.length?C+1:i?0:C)},g);return()=>window.clearInterval(G)},[n,a,d.length,g,i]);let h=a!==void 0&&Number.isFinite(a)?Math.floor(a):s,v=Math.min(Math.max(h,0),Math.max(d.length-1,0)),S=String((n?typeof r=="function"?r(m):r:d[v])??""),[R,b]=(0,Pt.useState)({key:0,text:S}),[M,w]=(0,Pt.useState)(null);S!==R.text&&(w(R),b({key:R.key+1,text:S}));let k=(0,Pt.useRef)(null),z=(0,Pt.useRef)(null),y=(0,Pt.useRef)(null),T=(0,Pt.useRef)(!1),K=(0,Pt.useRef)(()=>{});return K.current=()=>{let G=k.current,C=z.current,A=y.current;if(!G||!C||!A)return;let H=A.scrollWidth+1,L=G.parentElement,I={width:C.style.width,transition:C.style.transition};C.style.transition="none",C.style.width=`${H}px`;let O=L?getComputedStyle(L):null,q=L&&O?L.clientWidth-parseFloat(O.paddingLeft)-parseFloat(O.paddingRight):0,Y=L?Math.floor(q-(G.offsetWidth-C.offsetWidth)):H;C.style.width=I.width,C.getBoundingClientRect(),C.style.transition=I.transition;let Z=Y>0&&H>Y;G.toggleAttribute("data-cut",Z),C.style.width=`${Z?Y:H}px`},(0,Pt.useLayoutEffect)(()=>{let G=z.current;G&&(T.current||(G.style.transition="none"),K.current(),T.current||(G.getBoundingClientRect(),G.style.transition="",T.current=!0))},[R.key]),(0,Pt.useEffect)(()=>{let G=k.current?.parentElement;if(!G||typeof ResizeObserver>"u")return;let C=new ResizeObserver(()=>K.current());return C.observe(G),()=>C.disconnect()},[]),(0,Pa.jsxs)("span",{ref:k,className:["ui-tlc",l].filter(Boolean).join(" "),"data-size":o,"data-variant":c,"data-done":n||void 0,role:"status","aria-live":"polite",children:[(0,Pa.jsx)("style",{href:"ui-thinking-loader-clean",precedence:"default",children:P5}),(0,Pa.jsxs)("span",{className:"ui-tlc__icon","aria-hidden":"true",children:[(0,Pa.jsx)("svg",{className:"ui-tlc__spinner",viewBox:"0 0 16 16",children:$5.map(G=>(0,Pa.jsx)("line",{x1:"8",y1:"1.75",x2:"8",y2:"4.75",transform:`rotate(${G*45} 8 8)`,style:{animationDelay:`${(G-8)*100}ms`}},G))}),(0,Pa.jsx)("svg",{className:"ui-tlc__check",viewBox:"0 0 16 16",children:(0,Pa.jsx)("path",{d:"M3.5 8.4 6.6 11.3 12.5 4.9",pathLength:1})})]}),(0,Pa.jsxs)("span",{ref:z,className:"ui-tlc__text",children:[M&&(0,Pa.jsx)("span",{className:"ui-tlc__label ui-tlc__label--out","aria-hidden":"true",dir:"auto",onAnimationEnd:()=>w(null),children:M.text},M.key),(0,Pa.jsx)("span",{ref:y,className:["ui-tlc__label",R.key>0&&"ui-tlc__label--in",!n&&"ui-tlc__shine"].filter(Boolean).join(" "),"data-text":R.text,title:R.text,dir:"auto",children:R.text},R.key)]})]})}var P5=`
.ui-tlc {
  --ui-tlc-ink: var(--aui-ink, rgba(0, 0, 0, 0.88));
  --ui-tlc-text: var(--aui-muted, rgba(0, 0, 0, 0.61));
  --ui-tlc-accent: rgba(0, 96, 226, 0.765);
  --ui-tlc-bg: var(--aui-surface, #ffffff);
  --ui-tlc-shadow: var(--aui-shadow-card, 0 0 0 0.5px rgba(0, 0, 0, 0.06), 0 1px 1px -1px rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.05));
  --ui-tlc-shine: rgba(255, 255, 255, 0.82);
  --ui-tlc-ease: var(--aui-ease, cubic-bezier(0.22, 1, 0.36, 1));
  --ui-tlc-h: 32px;
  --ui-tlc-font: 13px;
  --ui-tlc-lh: 20px;
  --ui-tlc-icon: 16px;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  box-sizing: border-box;
  height: var(--ui-tlc-h);
  padding: 0 10px 0 8px;
  border-radius: calc(var(--aui-radius, 7px) + 1px);
  background: var(--ui-tlc-bg);
  box-shadow: var(--ui-tlc-shadow);
  color: var(--ui-tlc-text);
  font-family: var(--aui-font, "Inter", "InterVariable", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif);
  font-size: var(--ui-tlc-font);
  font-weight: 500;
  line-height: var(--ui-tlc-lh);
  letter-spacing: -0.003em;
  max-width: 100%;
  vertical-align: middle;
  -webkit-font-smoothing: antialiased;
}
.ui-tlc[data-size="sm"] {
  --ui-tlc-h: 26px;
  --ui-tlc-font: 12px;
  --ui-tlc-lh: 16px;
  --ui-tlc-icon: 14px;
  gap: 5px;
  padding: 0 8px 0 6px;
  border-radius: calc(var(--aui-radius, 7px) - 1px);
}
.ui-tlc[data-variant="plain"] {
  height: auto;
  padding: 0;
  background: none;
  box-shadow: none;
}

/* Spinner and check share one square and swap with a little scale */
.ui-tlc__icon {
  position: relative;
  flex: none;
  width: var(--ui-tlc-icon);
  height: var(--ui-tlc-icon);
}
.ui-tlc__icon svg {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  overflow: visible;
  transition: opacity 240ms ease, transform 420ms var(--ui-tlc-ease);
}
/* Thin rays in the accent blue \u2013 they fade one after another, so the spinner turns without rotating */
.ui-tlc__spinner line {
  stroke: var(--ui-tlc-accent);
  stroke-width: 1.1;
  stroke-linecap: round;
  opacity: 0.2;
  animation: ui-tlc-ray 800ms linear infinite;
}
.ui-tlc__check {
  opacity: 0;
  transform: scale(0.6);
  fill: none;
  stroke: var(--ui-tlc-accent);
  stroke-width: 1.2;
  stroke-linecap: round;
  stroke-linejoin: round;
}
.ui-tlc__check path {
  stroke-dasharray: 1;
  stroke-dashoffset: 1;
}
.ui-tlc[data-done] .ui-tlc__spinner {
  opacity: 0;
  transform: scale(0.6) rotate(-45deg);
}
.ui-tlc[data-done] .ui-tlc__check {
  opacity: 1;
  transform: none;
}
.ui-tlc[data-done] .ui-tlc__check path {
  animation: ui-tlc-draw 360ms var(--ui-tlc-ease) 120ms forwards;
}

/* The text box glides to the width of the incoming label; labels roll through it */
/* min-width 0: in a narrow container the box gives way and the label ends in "\u2026" */
.ui-tlc__text {
  position: relative;
  display: block;
  min-width: 0;
  height: var(--ui-tlc-lh);
  overflow: hidden;
  transition: width 460ms var(--ui-tlc-ease);
}
.ui-tlc__label {
  position: absolute;
  top: 0;
  left: 0;
  line-height: var(--ui-tlc-lh);
  white-space: nowrap;
}
.ui-tlc[data-cut] .ui-tlc__label {
  max-width: 100%;
  overflow: hidden;
  text-overflow: ellipsis;
}
.ui-tlc[data-done] .ui-tlc__label {
  color: var(--ui-tlc-ink);
}
.ui-tlc__label--in {
  animation: ui-tlc-in 460ms var(--ui-tlc-ease) both;
}
.ui-tlc__label--out {
  animation: ui-tlc-out 320ms var(--ui-tlc-ease) both;
}

/* A darker band sweeping through the gray label while it works */
.ui-tlc__shine::after {
  content: attr(data-text);
  content: attr(data-text) / "";
  position: absolute;
  inset: 0;
  white-space: nowrap;
  color: transparent;
  background: linear-gradient(90deg, transparent 38%, var(--ui-tlc-shine) 50%, transparent 62%) 100% 0 / 300% 100% no-repeat;
  -webkit-background-clip: text;
  background-clip: text;
  animation: ui-tlc-sweep 1.6s linear infinite;
  pointer-events: none;
}

@keyframes ui-tlc-ray {
  0% { opacity: 1; }
  100% { opacity: 0.2; }
}
@keyframes ui-tlc-in {
  from { opacity: 0; transform: translateY(70%); filter: blur(3px); }
  to { opacity: 1; transform: none; filter: none; }
}
@keyframes ui-tlc-out {
  from { opacity: 1; transform: none; filter: none; }
  to { opacity: 0; transform: translateY(-70%); filter: blur(3px); }
}
@keyframes ui-tlc-draw {
  to { stroke-dashoffset: 0; }
}
@keyframes ui-tlc-sweep {
  from { background-position: 100% 0; }
  to { background-position: 0% 0; }
}

@media (prefers-reduced-motion: reduce) {
  .ui-tlc *,
  .ui-tlc *::after {
    animation-duration: 1ms !important;
    animation-delay: 0ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 1ms !important;
  }
  .ui-tlc__spinner line { opacity: 0.6; }
  .ui-tlc__shine::after { display: none; }
  .ui-tlc__check path { stroke-dashoffset: 0; }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-tlc {
  --ui-tlc-ink: var(--aui-ink, rgba(255, 255, 255, 0.9));
  --ui-tlc-text: var(--aui-muted, rgba(255, 255, 255, 0.62));
  --ui-tlc-accent: var(--aui-blue, #4fb0fe);
  --ui-tlc-bg: var(--aui-surface, #1c1c1e);
  --ui-tlc-shadow: var(--aui-shadow-card, 0 0 0 0.5px rgba(255, 255, 255, 0.1), 0 1px 2px rgba(0, 0, 0, 0.4));
  --ui-tlc-shine: #ffffff;
}
`;var kg=N(D(),1);function Wu(){return(0,kg.jsx)(wg,{phases:["Membaca tiket","Menyiapkan ringkasan"],loop:!0})}var dt=N(de(),1),Pe=N(D(),1),Eg=1440,Sg=e=>String(e).padStart(2,"0"),Ic=e=>{let t=typeof e=="string"?e.trim().match(/^(\d{1,2}):(\d{2})(?::\d{2}(?:\.\d+)?)?$/):null;if(!t)return null;let a=Number(t[1]),i=Number(t[2]);return a<24&&i<60?a*60+i:null},Tg=e=>`${Sg(Math.floor(e/60))}:${Sg(e%60)}`,To=e=>e.toLowerCase().replace(/[.\s\u00a0\u202f]/g,""),Q5=[1632,1776,2406,2534,2662,2790,2918,3046,3174,3302,3430,3664,3792,3872,4160,6112,6160,65296],Ju=e=>e.replace(/\p{Nd}/gu,t=>{let a=t.codePointAt(0),i=Q5.find(n=>a>=n&&a<=n+9);return i==null?t:String(a-i)});function I5(e){if(e)try{return Intl.getCanonicalLocales(e)[0]}catch{return}}function Ng(e,t,a){let i=Ju(e).trim().toLowerCase();if(!i)return null;let n="",r="",o,c=0,l=i.match(/^(\D*?)\s*(\d{1,2})(?:\s*[:.h]\s*(\d{2}))?\s*(\D*)$/),u=l?null:i.match(/^(\D*?)\s*(\d{3,4})\s*(\D*)$/);if(l)[,n,,,r]=l,o=Number(l[2]),c=l[3]?Number(l[3]):0;else if(u)[,n,,r]=u,o=Number(u[2].slice(0,-2)),c=Number(u[2].slice(-2));else return null;let d=To(n),g=To(r);if(d&&g)return null;let s=d||g,p=s?t.has(s)?"am":a.has(s)?"pm":void 0:null;if(p===void 0||c>59)return null;if(p){if(o<1||o>12)return null;o=o%12+(p==="pm"?12:0)}else if(o===24&&c===0)o=0;else if(o>23)return null;return o*60+c}function zg({value:e,defaultValue:t=null,onChange:a,step:i=15,min:n,max:r,hourCycle:o,locale:c,placeholder:l,label:u,hint:d,error:g,optional:s=!1,size:p="md",disabled:_=!1,name:x,required:E,id:f,className:m,"aria-label":h,ref:v}){let S=(0,dt.useId)(),R=f??`${S}-input`,b=`${S}-list`,M=`${S}-label`,w=`${S}-message`,k=W=>`${S}-option-${W}`,z=I5(c),{format:y,am:T,pm:K}=(0,dt.useMemo)(()=>{let W=o===12||o===24?o===12:/h1[12]/.test(new Intl.DateTimeFormat(z,{hour:"numeric"}).resolvedOptions().hourCycle??""),ue=new Intl.DateTimeFormat(z,{hour:W?"numeric":"2-digit",minute:"2-digit",hourCycle:W?"h12":"h23"}),mt=Ba=>{let Ln=new Intl.DateTimeFormat(z,{hour:"numeric",hourCycle:"h12"}).formatToParts(new Date(2e3,0,1,Ba)).find(z1=>z1.type==="dayPeriod");return Ln?To(Ln.value):""};return{format:Ba=>ue.format(new Date(2e3,0,1,Math.floor(Ba/60),Ba%60)),am:new Set(["a","am",mt(1)].filter(Boolean)),pm:new Set(["p","pm",mt(13)].filter(Boolean))}},[z,o]),G=Number.isFinite(i)?Math.min(Eg,Math.max(1,Math.round(i))):15,C=Ic(n)??0,A=Ic(r),H=A!=null&&A>=C?A:Eg-1,L=(0,dt.useMemo)(()=>{let W=[];for(let ue=C;ue<=H;ue+=G)W.push(ue);return W},[C,H,G]),[I,O]=(0,dt.useState)(()=>Ic(t)),q=e!==void 0?Ic(e):I,Y=q!=null?y(q):"",[Z,X]=(0,dt.useState)(Y),[j,B]=(0,dt.useState)(!1),[P,$]=(0,dt.useState)(!1),[J,ee]=(0,dt.useState)(-1),[ge,$e]=(0,dt.useState)(null),ye=(0,dt.useRef)(!1),U=(0,dt.useRef)(!1),te=(0,dt.useRef)(null),oe=(0,dt.useRef)(null),Ne=(0,dt.useRef)(null),Et=j?Z:Y,De=!!g,Le=Wc(g)?g:Wc(d)?d:null,qt=W5.includes(p)?p:"md",St=W=>{let ue=L.findIndex(mt=>mt>=W);return ue<0?L.length-1:ue},ce=()=>{let W=new Date;return W.getHours()*60+W.getMinutes()},it=W=>{if(_||!L.length)return;let ue=q!=null?L.indexOf(q):-1;ee(W??(ue>=0?ue:St(q??ce()))),ye.current=!1,U.current=!0,$(!0)},pa=()=>{$(!1),$e(null)},Ha=W=>{e===void 0&&O(W),W!==q&&a?.(W==null?null:Tg(W)),B(!1)},Oa=W=>{W<0||W>=L.length||(Ha(L[W]),pa())},ae=()=>{if(!j)return;let W=Z.trim()?Ng(Z,T,K):null;Z.trim()?W!=null&&W>=C&&W<=H?Ha(W):B(!1):Ha(null)},F=W=>{if(X(W),B(!0),ye.current=!1,!L.length)return;let ue=W.trim()?Ng(W,T,K):null,mt=To(Ju(W)),Ba=ue!=null?St(ue):mt?L.findIndex(Ln=>To(Ju(y(Ln))).startsWith(mt)):-1;P||(U.current=!0,$(!0)),Ba>=0&&ee(Ba)};(0,dt.useLayoutEffect)(()=>{let W=Ne.current;if(!P||!W)return;"showPopover"in W&&!W.matches(":popover-open")&&W.showPopover();let ue=mt=>{mt?.type==="scroll"&&mt.target instanceof Node&&W.contains(mt.target)||oe.current&&J5(W,oe.current)};return ue(),window.addEventListener("resize",ue),window.addEventListener("scroll",ue,!0),()=>{window.removeEventListener("resize",ue),window.removeEventListener("scroll",ue,!0),"hidePopover"in W&&W.isConnected&&W.matches(":popover-open")&&W.hidePopover()}},[P]),(0,dt.useLayoutEffect)(()=>{if(!P||J<0)return;let W=Ne.current,ue=W?.querySelector(`[data-index="${J}"]`);!W||!ue||($e({top:ue.offsetTop,height:ue.offsetHeight}),U.current?(W.scrollTop=ue.offsetTop-(W.clientHeight-ue.offsetHeight)/2,U.current=!1):ue.scrollIntoView({block:"nearest"}))},[J,P]),(0,dt.useEffect)(()=>{if(!P)return;let W=ue=>{let mt=ue.target;oe.current?.contains(mt)||Ne.current?.contains(mt)||pa()};return document.addEventListener("pointerdown",W,!0),()=>document.removeEventListener("pointerdown",W,!0)},[P]);let V=W=>{if(!P)return it();ye.current=!0,ee(ue=>Math.min(L.length-1,Math.max(0,(ue<0?0:ue)+W)))},ne=W=>{if(_)return;let ue=Math.max(1,Math.round(60/G));switch(W.key){case"ArrowDown":W.preventDefault(),W.altKey&&!P?it():V(1);break;case"ArrowUp":W.preventDefault(),V(-1);break;case"PageDown":if(!P)return;W.preventDefault(),V(ue);break;case"PageUp":if(!P)return;W.preventDefault(),V(-ue);break;case"Enter":P&&ye.current&&J>=0?(W.preventDefault(),Oa(J)):(j||P)&&(W.preventDefault(),ae(),pa());break;case"Escape":P?(W.preventDefault(),W.stopPropagation(),pa()):j&&(W.preventDefault(),B(!1));break;case"Tab":pa();break}},pe=l??y(540);return(0,Pe.jsxs)("div",{className:["ui-tpkc",m].filter(Boolean).join(" "),"data-size":qt,"data-open":P||void 0,"data-invalid":De||void 0,"data-disabled":_||void 0,children:[(0,Pe.jsx)("style",{href:"ui-time-picker-clean",precedence:"default",children:aw}),u!=null&&(0,Pe.jsxs)("div",{className:"ui-tpkc__head",children:[(0,Pe.jsx)("label",{className:"ui-tpkc__label",id:M,htmlFor:R,children:u}),s&&(0,Pe.jsx)("span",{className:"ui-tpkc__optional",children:"Optional"})]}),(0,Pe.jsxs)("div",{ref:oe,className:"ui-tpkc__box",onClick:()=>te.current?.focus(),children:[(0,Pe.jsx)("span",{className:"ui-tpkc__icon","aria-hidden":"true",children:(0,Pe.jsx)(F5,{})}),(0,Pe.jsx)("input",{ref:W=>{te.current=W,typeof v=="function"?v(W):v&&(v.current=W)},id:R,className:"ui-tpkc__input",type:"text",role:"combobox",inputMode:"text",autoComplete:"off",autoCorrect:"off",spellCheck:!1,"aria-autocomplete":"list","aria-expanded":P,"aria-controls":b,"aria-activedescendant":P&&J>=0?k(J):void 0,"aria-label":h,"aria-describedby":Le?w:void 0,"aria-invalid":De||void 0,"aria-required":E||void 0,placeholder:pe,disabled:_,value:Et,onChange:W=>F(W.target.value),onKeyDown:ne,onPointerDown:()=>!P&&it(),onBlur:()=>{ae(),pa()}}),(0,Pe.jsx)("button",{type:"button",className:"ui-tpkc__toggle",tabIndex:-1,"aria-label":P?"Hide times":"Show times",disabled:_,onPointerDown:W=>W.preventDefault(),onClick:W=>{W.stopPropagation(),te.current?.focus(),P?pa():it()},children:(0,Pe.jsx)(ew,{})})]}),x&&(0,Pe.jsx)("input",{type:"hidden",name:x,value:q!=null?Tg(q):""}),P&&(0,Pe.jsxs)("div",{ref:Ne,id:b,className:"ui-tpkc__list",role:"listbox","aria-labelledby":u!=null?M:void 0,"aria-label":u==null?h??"Times":void 0,popover:"manual",children:[ge&&(0,Pe.jsx)("span",{className:"ui-tpkc__glow","aria-hidden":"true",style:{transform:`translateY(${ge.top}px)`,height:ge.height}}),L.map((W,ue)=>(0,Pe.jsxs)("div",{id:k(ue),className:"ui-tpkc__option",role:"option","data-index":ue,"aria-selected":W===q,"data-active":ue===J||void 0,onPointerMove:()=>{ye.current=!0,ue!==J&&ee(ue)},onPointerDown:mt=>mt.preventDefault(),onClick:()=>Oa(ue),children:[(0,Pe.jsx)("span",{className:"ui-tpkc__time",children:y(W)}),(0,Pe.jsx)("span",{className:"ui-tpkc__check","aria-hidden":"true",children:W===q&&(0,Pe.jsx)(tw,{})})]},W))]}),Le&&(0,Pe.jsx)("p",{className:"ui-tpkc__message",id:w,"aria-live":Wc(g)?"polite":void 0,children:Le},Wc(g)?"error":"hint")]})}var W5=["sm","md","lg"],Wc=e=>e!=null&&typeof e!="boolean"&&e!=="";function J5(e,t){let a=t.getBoundingClientRect(),i=4,n=8,r=document.documentElement.clientWidth||window.innerWidth,o=window.innerHeight,c=Math.min(Math.max(a.width,120),r-2*n);e.style.width=`${c}px`;let l=Math.min(e.scrollHeight,264),u=o-a.bottom-i-n,d=a.top-i-n,g=u<Math.min(l,160)&&d>u,s=Math.max(120,Math.min(264,g?d:u));e.style.maxHeight=`${s}px`;let p=Math.min(l,s);e.style.left=`${Math.round(Math.min(Math.max(n,a.left),r-n-c))}px`,e.style.top=`${Math.round(g?a.top-i-p:a.bottom+i)}px`,e.toggleAttribute("data-up",g)}function F5(){return(0,Pe.jsxs)("svg",{viewBox:"0 0 24 24",width:"16",height:"16",fill:"none",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:[(0,Pe.jsx)("circle",{cx:"12",cy:"12",r:"10"}),(0,Pe.jsx)("path",{d:"M12 8V12L14 14"})]})}function ew(){return(0,Pe.jsx)("svg",{viewBox:"0 0 24 24",width:"14",height:"14",fill:"none",stroke:"currentColor",strokeWidth:"1.8",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:(0,Pe.jsx)("path",{d:"M18 9C18 9 13.58 15 12 15C10.42 15 6 9 6 9"})})}function tw(){return(0,Pe.jsx)("svg",{viewBox:"0 0 24 24",width:"14",height:"14",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:(0,Pe.jsx)("path",{className:"ui-tpkc__tick",d:"M5 14L8.5 17.5L19 6.5",pathLength:1})})}var aw=`
/* Colors and motion as variables \u2013 override them on .ui-tpkc (see Theming in the docs) */
.ui-tpkc {
  --ui-tpkc-title: var(--aui-ink, rgba(0, 0, 0, 0.88));
  --ui-tpkc-ink: var(--aui-ink, rgba(0, 0, 0, 0.88));
  --ui-tpkc-subtle: var(--aui-muted, rgba(0, 0, 0, 0.45));
  --ui-tpkc-faint: var(--aui-placeholder, rgba(0, 0, 0, 0.3));
  --ui-tpkc-icon: var(--aui-muted, rgba(0, 0, 0, 0.447));
  --ui-tpkc-surface: var(--aui-surface, #ffffff);
  --ui-tpkc-menu: var(--aui-overlay, var(--aui-surface, #ffffff));
  --ui-tpkc-glow: rgba(0, 0, 0, 0.045);
  --ui-tpkc-readonly: rgba(0, 0, 0, 0.02);
  --ui-tpkc-shadow: 0 0 0 0.5px var(--aui-border, rgba(0, 0, 0, 0.08)), 0 1px 1px -1px rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.05);
  --ui-tpkc-shadow-hover: 0 0 0 0.5px var(--aui-border-strong, rgba(0, 0, 0, 0.13)), 0 1px 1px -1px rgba(0, 0, 0, 0.12), 0 1px 2px 0 rgba(0, 0, 0, 0.06);
  --ui-tpkc-edge-focus: 0 0 0 1px var(--aui-border-strong, rgba(0, 0, 0, 0.28)), 0 1px 2px 0 rgba(0, 0, 0, 0.06);
  --ui-tpkc-shadow-menu: var(--aui-shadow-popover, 0 0 0 0.5px rgba(0, 0, 0, 0.08), 0 8px 24px -6px rgba(0, 0, 0, 0.14), 0 2px 6px -2px rgba(0, 0, 0, 0.06));
  --ui-tpkc-danger: var(--aui-danger, #c4320a);
  --ui-tpkc-danger-edge: color-mix(in srgb, var(--aui-red, #f04438) 55%, transparent);
  --ui-tpkc-focus: var(--aui-focus, rgba(0, 96, 226, 0.7));
  --ui-tpkc-ease: var(--aui-ease, cubic-bezier(0.22, 1, 0.36, 1));

  --h: 32px;
  --px: 10px;
  --fs: 13px;
  --radius: var(--aui-radius, 7px);

  display: flex;
  flex-direction: column;
  gap: 6px;
  min-width: 0;
  font-family: var(--aui-font, "Inter", "InterVariable", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif);
  font-size: 13px;
  line-height: 20px;
  color: var(--ui-tpkc-ink);
  -webkit-font-smoothing: antialiased;
}
.ui-tpkc[data-size="sm"] { --h: 28px; --px: 8px; --radius: calc(var(--aui-radius, 7px) - 1px); }
.ui-tpkc[data-size="lg"] { --h: 36px; --px: 12px; --fs: 14px; --radius: calc(var(--aui-radius, 7px) + 1px); }
/* Touch screens: a comfortable tap height, and 16px text so iOS doesn't zoom in on focus */
@media (pointer: coarse) {
  .ui-tpkc { --fs: 16px; }
  .ui-tpkc[data-size="sm"] { --h: 34px; }
  .ui-tpkc[data-size="md"] { --h: 38px; }
  .ui-tpkc[data-size="lg"] { --h: 40px; }
}
.ui-tpkc *, .ui-tpkc *::before, .ui-tpkc *::after { box-sizing: border-box; }

.ui-tpkc__head { display: flex; align-items: baseline; gap: 6px; min-width: 0; }
.ui-tpkc__label { min-width: 0; font-weight: 500; color: var(--ui-tpkc-title); overflow-wrap: anywhere; cursor: default; }
.ui-tpkc__optional { flex: none; font-size: 12px; line-height: 16px; color: var(--ui-tpkc-subtle); }

/* The field: white, a hairline edge that firms up on hover and while typing \u2013 no ring on a text field */
.ui-tpkc__box {
  display: flex;
  align-items: center;
  gap: 8px;
  width: 100%;
  height: var(--h);
  min-width: 0;
  padding: 0 calc(var(--px) - 6px) 0 var(--px);
  border-radius: var(--radius);
  background: var(--ui-tpkc-surface);
  box-shadow: var(--ui-tpkc-shadow);
  cursor: text;
  transition: box-shadow 140ms ease, background-color 140ms ease;
}
.ui-tpkc__box:hover { box-shadow: var(--ui-tpkc-shadow-hover); }
.ui-tpkc__box:focus-within, .ui-tpkc[data-open] .ui-tpkc__box { box-shadow: var(--ui-tpkc-edge-focus); }
.ui-tpkc[data-invalid] .ui-tpkc__box { box-shadow: 0 0 0 1px var(--ui-tpkc-danger-edge), 0 1px 2px 0 rgba(0, 0, 0, 0.05); }
.ui-tpkc[data-disabled] .ui-tpkc__box { background: var(--ui-tpkc-readonly); box-shadow: 0 0 0 0.5px rgba(0, 0, 0, 0.06); cursor: not-allowed; }
.ui-tpkc[data-disabled] { opacity: 0.55; }
.ui-tpkc__icon { display: grid; flex: none; place-items: center; width: 16px; height: 16px; color: var(--ui-tpkc-icon); }
.ui-tpkc__icon svg { display: block; }
.ui-tpkc__input {
  flex: 1;
  width: 100%;
  min-width: 0;
  height: 100%;
  margin: 0;
  padding: 0;
  border: 0;
  outline: none;
  background: none;
  font: inherit;
  font-size: var(--fs);
  font-variant-numeric: tabular-nums;
  color: var(--ui-tpkc-ink);
  text-overflow: ellipsis;
}
.ui-tpkc__input::placeholder { color: var(--ui-tpkc-faint); opacity: 1; }
.ui-tpkc__input:disabled { cursor: not-allowed; }
.ui-tpkc__toggle {
  display: grid;
  flex: none;
  place-items: center;
  width: 24px;
  height: 24px;
  margin: 0;
  padding: 0;
  border: 0;
  border-radius: 5px;
  background: none;
  color: var(--ui-tpkc-icon);
  cursor: pointer;
  -webkit-tap-highlight-color: transparent;
  transition: background-color 120ms ease, color 120ms ease;
}
.ui-tpkc__toggle svg { display: block; transition: transform 240ms var(--ui-tpkc-ease); }
.ui-tpkc__toggle:hover:not(:disabled) { background: var(--ui-tpkc-glow); color: var(--ui-tpkc-ink); }
.ui-tpkc__toggle:focus-visible { outline: 2px solid var(--ui-tpkc-focus); outline-offset: -2px; }
.ui-tpkc__toggle:disabled { cursor: not-allowed; }
.ui-tpkc[data-open] .ui-tpkc__toggle svg { transform: rotate(180deg); }

/* The list: a white card in the top layer, at the field's edge */
.ui-tpkc__list {
  position: fixed;
  inset: auto;
  z-index: 1000;
  margin: 0;
  padding: 4px;
  border: 0;
  border-radius: 10px;
  background: var(--ui-tpkc-menu);
  box-shadow: var(--ui-tpkc-shadow-menu);
  color: var(--ui-tpkc-ink);
  font: inherit;
  overflow-y: auto;
  overscroll-behavior: contain;
  scrollbar-width: thin;
  transform-origin: top center;
  animation: ui-tpkc-in 200ms var(--ui-tpkc-ease) both;
}
.ui-tpkc__list[data-up] { transform-origin: bottom center; animation-name: ui-tpkc-in-up; }
.ui-tpkc__list::backdrop { display: none; }

/* One soft highlight that glides between the rows */
.ui-tpkc__glow {
  position: absolute;
  top: 0;
  left: 4px;
  right: 4px;
  border-radius: 6px;
  background: var(--ui-tpkc-glow);
  pointer-events: none;
  transition: transform 160ms var(--ui-tpkc-ease), height 160ms var(--ui-tpkc-ease);
}

.ui-tpkc__option {
  position: relative;
  display: flex;
  align-items: center;
  gap: 8px;
  height: 32px;
  padding: 0 8px;
  border-radius: 6px;
  font-size: 13px;
  line-height: 20px;
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
  cursor: pointer;
  user-select: none;
}
.ui-tpkc__time { flex: 1; min-width: 0; overflow: hidden; text-overflow: ellipsis; }
.ui-tpkc__option[aria-selected="true"] .ui-tpkc__time { font-weight: 500; }
.ui-tpkc__check { display: grid; flex: none; place-items: center; width: 16px; height: 16px; color: var(--ui-tpkc-ink); }
.ui-tpkc__check svg { display: block; }
.ui-tpkc__tick { stroke-dasharray: 1; animation: ui-tpkc-draw 280ms 40ms var(--ui-tpkc-ease) both; }
@media (pointer: coarse) {
  .ui-tpkc__option { height: 40px; font-size: 15px; }
  .ui-tpkc__toggle { width: 32px; height: 32px; }
}

.ui-tpkc__message { margin: 0; font-size: 12px; line-height: 16px; color: var(--ui-tpkc-subtle); overflow-wrap: anywhere; animation: ui-tpkc-message 260ms var(--ui-tpkc-ease); }
.ui-tpkc[data-invalid] .ui-tpkc__message { color: var(--ui-tpkc-danger); }

@keyframes ui-tpkc-in { from { opacity: 0; transform: translateY(-4px) scale(0.98); } }
@keyframes ui-tpkc-in-up { from { opacity: 0; transform: translateY(4px) scale(0.98); } }
@keyframes ui-tpkc-draw { from { stroke-dashoffset: 1; } to { stroke-dashoffset: 0; } }
@keyframes ui-tpkc-message { from { opacity: 0; transform: translateY(-3px); filter: blur(2px); } }

@media (prefers-reduced-motion: reduce) {
  .ui-tpkc *, .ui-tpkc *::before, .ui-tpkc *::after { animation-duration: 1ms !important; transition-duration: 1ms !important; }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-tpkc {
  --ui-tpkc-title: var(--aui-ink, rgba(255, 255, 255, 0.92));
  --ui-tpkc-ink: var(--aui-ink, rgba(255, 255, 255, 0.9));
  --ui-tpkc-subtle: var(--aui-muted, rgba(255, 255, 255, 0.46));
  --ui-tpkc-faint: var(--aui-placeholder, rgba(255, 255, 255, 0.3));
  --ui-tpkc-icon: var(--aui-muted, rgba(255, 255, 255, 0.5));
  --ui-tpkc-surface: var(--aui-surface, #1c1c1e);
  --ui-tpkc-menu: var(--aui-overlay, var(--aui-surface, #1f1f22));
  --ui-tpkc-glow: rgba(255, 255, 255, 0.07);
  --ui-tpkc-readonly: rgba(255, 255, 255, 0.03);
  --ui-tpkc-shadow: 0 0 0 0.5px var(--aui-border, rgba(255, 255, 255, 0.14)), 0 1px 2px 0 rgba(0, 0, 0, 0.4);
  --ui-tpkc-shadow-hover: 0 0 0 0.5px var(--aui-border-strong, rgba(255, 255, 255, 0.2)), 0 1px 2px 0 rgba(0, 0, 0, 0.4);
  --ui-tpkc-edge-focus: 0 0 0 1px var(--aui-border-strong, rgba(255, 255, 255, 0.3)), 0 1px 2px 0 rgba(0, 0, 0, 0.4);
  --ui-tpkc-shadow-menu: var(--aui-shadow-popover, 0 0 0 0.5px rgba(255, 255, 255, 0.12), 0 12px 32px -8px rgba(0, 0, 0, 0.6));
  --ui-tpkc-danger: var(--aui-danger, #ff8a7a);
  --ui-tpkc-danger-edge: color-mix(in srgb, var(--aui-red, #ff6b5f) 50%, transparent);
  --ui-tpkc-focus: var(--aui-focus, rgba(77, 141, 255, 0.8));
  color-scheme: dark;
}
:where(.dark, [data-theme="dark"]) .ui-tpkc[data-disabled] .ui-tpkc__box { box-shadow: 0 0 0 0.5px rgba(255, 255, 255, 0.12); }
`;var Mg=N(D(),1);function Fu(){return(0,Mg.jsx)(zg,{label:"Jam kirim",hourCycle:24,step:15})}var Rg=N(de(),1),pt=N(D(),1);function Ag({title:e="Tips",tips:t,onClose:a,closeLabel:i="Close",className:n}){let[r,o]=(0,Rg.useState)(new Set),c=new Map,l=t.map(d=>{let g=c.get(d.id)??0;return c.set(d.id,g+1),{tip:d,key:g?`${d.id}#${g}`:d.id}}),u=l.filter(d=>r.has(d.key)).length;return(0,pt.jsxs)(pt.Fragment,{children:[(0,pt.jsx)("style",{href:"ui-tips-panel-clean",precedence:"default",children:nw}),(0,pt.jsxs)("section",{className:["ui-tpc",n].filter(Boolean).join(" "),"aria-label":e,children:[(0,pt.jsxs)("header",{className:"ui-tpc__head",children:[(0,pt.jsx)("h3",{className:"ui-tpc__title",dir:"auto",children:e}),(0,pt.jsxs)("span",{className:"ui-tpc__count","aria-live":"polite",children:[Cg.format(u),"/",Cg.format(t.length)," done"]})]}),(0,pt.jsx)("div",{className:"ui-tpc__body",children:(0,pt.jsx)("ul",{className:"ui-tpc__grid",children:l.map(({tip:d,key:g},s)=>{let p=r.has(g);return(0,pt.jsxs)("li",{className:"ui-tpc__tip","data-done":p||void 0,style:{animationDelay:`${80+Math.min(s,12)*50}ms`},children:[(0,pt.jsx)("p",{className:"ui-tpc__tip-title",dir:"auto",children:d.title}),(0,pt.jsx)("p",{className:"ui-tpc__tip-text",dir:"auto",children:d.description}),p?(0,pt.jsxs)("span",{className:"ui-tpc__done",role:"status",children:[(0,pt.jsx)(iw,{}),d.doneLabel??"Done"]}):(0,pt.jsx)("button",{type:"button",className:["ui-tpc__btn",d.primary&&"ui-tpc__btn--primary"].filter(Boolean).join(" "),onClick:()=>{o(_=>new Set(_).add(g)),d.onAction?.()},children:d.action})]},g)})})}),a&&(0,pt.jsx)("footer",{className:"ui-tpc__foot",children:(0,pt.jsx)("button",{type:"button",className:"ui-tpc__btn",onClick:a,children:i})})]})]})}var Cg=new Intl.NumberFormat("en");var iw=()=>(0,pt.jsxs)("svg",{viewBox:"0 0 16 16",width:"16",height:"16","aria-hidden":"true",children:[(0,pt.jsx)("circle",{cx:"8",cy:"8",r:"6.5",fill:"currentColor"}),(0,pt.jsx)("path",{d:"m5.6 8.1 1.7 1.7 3.2-3.4",fill:"none",stroke:"#fff",strokeWidth:"1.3",strokeLinecap:"round",strokeLinejoin:"round"})]}),nw=`
/* Colors and motion as variables \u2013 override them on .ui-tpc */
.ui-tpc {
  --ui-tpc-card: var(--aui-surface, #ffffff);
  --ui-tpc-strong: var(--aui-ink, #000000);
  --ui-tpc-ink: var(--aui-ink, rgba(0, 0, 0, 0.88));
  --ui-tpc-text: var(--aui-muted, rgba(0, 0, 0, 0.61));
  --ui-tpc-muted: var(--aui-muted, rgba(0, 0, 0, 0.45));
  --ui-tpc-line: var(--aui-border, rgba(0, 0, 0, 0.06));
  --ui-tpc-wash: var(--aui-subtle, rgba(0, 0, 0, 0.015));
  --ui-tpc-hover: rgba(0, 0, 0, 0.03);
  --ui-tpc-ok: var(--aui-success, #1e8a4f);
  --ui-tpc-primary: var(--aui-primary, rgba(0, 0, 0, 0.88));
  --ui-tpc-primary-hover: rgba(0, 0, 0, 0.8);
  --ui-tpc-on-primary: var(--aui-on-primary, #fcfcfc);
  /* Strokes are shadows: a 0.5px hairline plus a soft lift */
  --ui-tpc-shadow: var(--aui-shadow-card, 0 0 0 0.5px rgba(0, 0, 0, 0.06), 0 1px 1px -1px rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.05));
  --ui-tpc-shadow-hover: 0 0 0 0.5px rgba(0, 0, 0, 0.1), 0 1px 1px -1px rgba(0, 0, 0, 0.12), 0 1px 3px 0 rgba(0, 0, 0, 0.07);
  --ui-tpc-focus: var(--aui-focus, rgba(0, 96, 226, 0.7));
  /* Height of the tip list before it scrolls */
  --ui-tpc-max-height: 420px;
  --ui-tpc-ease: var(--aui-ease, cubic-bezier(0.22, 1, 0.36, 1));
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  width: 100%;
  max-width: 760px;
  /* One white card \u2013 the edge is a shadow, not a border */
  border-radius: var(--aui-radius-lg, 10px);
  background: var(--ui-tpc-card);
  box-shadow: var(--ui-tpc-shadow);
  font-family: var(--aui-font, "Inter", "InterVariable", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif);
  font-size: 13px;
  line-height: 20px;
  font-weight: 400;
  color: var(--ui-tpc-ink);
  text-align: left;
  -webkit-font-smoothing: antialiased;
}
.ui-tpc *, .ui-tpc *::before, .ui-tpc *::after { box-sizing: border-box; }
:where(.ui-tpc) button { margin: 0; padding: 0; border: 0; background: none; font: inherit; color: inherit; cursor: pointer; -webkit-tap-highlight-color: transparent; }
.ui-tpc button:focus-visible { outline: 2px solid var(--ui-tpc-focus); outline-offset: 2px; }
:where(.ui-tpc) svg { display: block; flex: none; }

/* ----- Head ----- */
.ui-tpc__head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 12px 16px;
  border-bottom: 0.5px solid var(--ui-tpc-line);
}
.ui-tpc__title {
  min-width: 0;
  margin: 0;
  overflow-wrap: anywhere;
  font-size: 15px;
  font-weight: 500;
  line-height: 24px;
  color: var(--ui-tpc-strong);
}
.ui-tpc__count {
  flex: none;
  font-size: 12px;
  line-height: 16px;
  font-variant-numeric: tabular-nums;
  color: var(--ui-tpc-muted);
  white-space: nowrap;
}

/* ----- The tip list: the only part that scrolls ----- */
.ui-tpc__body {
  container-type: inline-size;
  max-height: var(--ui-tpc-max-height);
  overflow-y: auto;
  scrollbar-width: thin;
}
.ui-tpc__grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 8px;
  margin: 0;
  padding: 12px;
  list-style: none;
}
@container (max-width: 560px) { .ui-tpc__grid { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
@container (max-width: 380px) { .ui-tpc__grid { grid-template-columns: minmax(0, 1fr); } }

/* Each tip is a quiet tile: a hairline drawn as an inset shadow */
.ui-tpc__tip {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  padding: 12px;
  border-radius: calc(var(--aui-radius-lg, 10px) - 2px);
  box-shadow: inset 0 0 0 0.5px var(--ui-tpc-line);
  animation: ui-tpc-in 480ms var(--ui-tpc-ease) both;
  transition: background-color 260ms ease;
}
.ui-tpc__tip[data-done] { background: var(--ui-tpc-wash); }
/* Tips are shrink-to-fit flex items \u2013 max-width keeps long words and URLs inside the tile */
.ui-tpc__tip-title {
  max-width: 100%;
  margin: 0;
  overflow-wrap: anywhere;
  text-align: start;
  font-size: 13px;
  font-weight: 500;
  line-height: 20px;
  color: var(--ui-tpc-strong);
}
.ui-tpc__tip-text {
  flex: 1;
  max-width: 100%;
  overflow-wrap: anywhere;
  white-space: pre-line;
  text-align: start;
  margin: 2px 0 12px;
  font-size: 13px;
  line-height: 20px;
  color: var(--ui-tpc-text);
}
.ui-tpc__kbd {
  display: inline-grid;
  place-items: center;
  min-width: 20px;
  height: 18px;
  padding: 0 5px;
  border-radius: var(--aui-radius-sm, 5px);
  background: var(--ui-tpc-card);
  box-shadow: var(--ui-tpc-shadow);
  font-family: inherit;
  font-size: 11px;
  font-weight: 500;
  line-height: 1;
  color: var(--ui-tpc-ink);
  vertical-align: 1px;
}

/* Secondary: white with the card shadow */
/* A long label wraps inside the tile instead of leaving it; one line stays 28px */
.ui-tpc__btn {
  display: inline-flex;
  align-items: center;
  max-width: 100%;
  min-height: 28px;
  padding: 4px 10px;
  border-radius: calc(var(--aui-radius, 7px) - 1px);
  background: var(--ui-tpc-card);
  box-shadow: var(--ui-tpc-shadow);
  font-size: 13px !important;
  font-weight: 500;
  line-height: 20px;
  color: var(--ui-tpc-strong);
  text-align: start;
  overflow-wrap: anywhere;
  transition: box-shadow 140ms ease, background-color 140ms ease, transform 160ms var(--ui-tpc-ease);
}
.ui-tpc__btn:hover { box-shadow: var(--ui-tpc-shadow-hover); }
.ui-tpc__btn:active { transform: scale(0.98); }
/* Primary: the dark chip */
.ui-tpc__btn--primary {
  background: var(--ui-tpc-primary);
  box-shadow: none;
  color: var(--ui-tpc-on-primary);
}
.ui-tpc__btn--primary:hover { background: var(--ui-tpc-primary-hover); box-shadow: none; }

.ui-tpc__done {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  max-width: 100%;
  min-height: 28px;
  overflow-wrap: anywhere;
  font-size: 13px;
  font-weight: 500;
  line-height: 20px;
  color: var(--ui-tpc-ok);
  animation: ui-tpc-pop 360ms var(--ui-tpc-ease);
}

/* ----- The last row inside the card ----- */
.ui-tpc__foot {
  display: flex;
  justify-content: flex-end;
  padding: 8px;
  border-top: 0.5px solid var(--ui-tpc-line);
}

@keyframes ui-tpc-in {
  from { opacity: 0; transform: translateY(4px); }
}
@keyframes ui-tpc-pop {
  from { opacity: 0; transform: scale(0.94); }
}

@media (pointer: coarse) {
  .ui-tpc__btn, .ui-tpc__done { min-height: 34px; }
}
@media (prefers-reduced-motion: reduce) {
  .ui-tpc__tip, .ui-tpc__done { animation: none; }
  .ui-tpc__tip, .ui-tpc__btn { transition: none; }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-tpc {
  --ui-tpc-card: var(--aui-surface, #1c1c1e);
  --ui-tpc-strong: var(--aui-ink, #ffffff);
  --ui-tpc-ink: var(--aui-ink, rgba(255, 255, 255, 0.9));
  --ui-tpc-text: var(--aui-muted, rgba(255, 255, 255, 0.62));
  --ui-tpc-muted: var(--aui-muted, rgba(255, 255, 255, 0.46));
  --ui-tpc-line: var(--aui-border, rgba(255, 255, 255, 0.08));
  --ui-tpc-wash: var(--aui-subtle, rgba(255, 255, 255, 0.03));
  --ui-tpc-hover: rgba(255, 255, 255, 0.04);
  --ui-tpc-ok: var(--aui-green, #5fc88a);
  --ui-tpc-primary: var(--aui-primary, rgba(255, 255, 255, 0.9));
  --ui-tpc-primary-hover: rgba(255, 255, 255, 0.8);
  --ui-tpc-on-primary: var(--aui-on-primary, #1c1c1e);
  --ui-tpc-shadow: var(--aui-shadow-card, 0 0 0 0.5px rgba(255, 255, 255, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.4));
  --ui-tpc-shadow-hover: 0 0 0 0.5px rgba(255, 255, 255, 0.16), 0 1px 2px 0 rgba(0, 0, 0, 0.4);
  --ui-tpc-focus: var(--aui-focus, rgba(77, 141, 255, 0.8));
  color-scheme: dark;
}
:where(.dark, [data-theme="dark"]) .ui-tpc__btn:not(.ui-tpc__btn--primary) { background: var(--aui-surface, #232326); }
`;var Dg=N(D(),1);function ed(){return(0,Dg.jsx)(Ag,{title:"Tips workspace",tips:[{id:"1",title:"Hubungkan kanal",description:"Terima tiket dari email dan WhatsApp.",action:"Tandai selesai"}]})}var Kn=N(de(),1),Yn=N(D(),1);function Hg(e){let{items:t,size:a="md",variant:i="buttons",disabled:n=!1,"aria-label":r,"aria-labelledby":o,className:c}=e,l=e.type==="single",u=(0,Kn.useMemo)(()=>{let b=new Set;return(Array.isArray(t)?t:[]).filter(M=>!M||M.value==null||b.has(String(M.value))?!1:(b.add(String(M.value)),!0))},[t]),d=a==="sm"||a==="lg"?a:"md",g=i==="tray"?"tray":"buttons",[s,p]=(0,Kn.useState)(()=>Lg(e.defaultValue)),_=e.value!==void 0,x=_?Lg(e.value):s,E=(0,Kn.useRef)(null),[f,m]=(0,Kn.useState)(null),h=b=>{let M=u.find(z=>z.value===b);if(!M||M.disabled||n)return;let w=x.includes(b),k=l?w?[]:[b]:u.map(z=>z.value).filter(z=>z===b?!w:x.includes(z));_||p(k),e.type==="single"?e.onChange?.(k[0]??null):e.onChange?.(k)},v=u.filter(b=>!b.disabled&&!n),S=v.find(b=>b.value===f)?.value??v.find(b=>x.includes(b.value))?.value??v[0]?.value,R=b=>{if(!v.length||b.altKey||b.ctrlKey||b.metaKey)return;let M=Array.from(E.current?.querySelectorAll(":scope > .ui-tglc__item:not(:disabled)")??[]),w=M.indexOf(document.activeElement);if(w<0)return;let k=E.current?getComputedStyle(E.current).direction==="rtl":!1,z=k?"ArrowLeft":"ArrowRight",y=k?"ArrowRight":"ArrowLeft",T=-1;b.key===z||b.key==="ArrowDown"?T=(w+1)%M.length:b.key===y||b.key==="ArrowUp"?T=(w-1+M.length)%M.length:b.key==="Home"?T=0:b.key==="End"&&(T=M.length-1),!(T<0)&&(b.preventDefault(),M[T].focus())};return(0,Yn.jsxs)("div",{ref:E,role:"group","aria-label":r,"aria-labelledby":o,"aria-disabled":n||void 0,className:["ui-tglc",c].filter(Boolean).join(" "),"data-size":d,"data-variant":g,"data-disabled":n||void 0,onKeyDown:R,children:[(0,Yn.jsx)("style",{href:"ui-toggle-group-clean",precedence:"default",children:rw}),u.map(b=>{let M=x.includes(b.value),w=b.label??(b.icon?null:String(b.value)),k=w==null;return(0,Yn.jsxs)("button",{type:"button",className:"ui-tglc__item","aria-pressed":M,"aria-label":b.ariaLabel,title:k?b.ariaLabel:void 0,"data-icon-only":k||void 0,disabled:b.disabled||n,tabIndex:b.value===S?0:-1,onFocus:()=>m(b.value),onClick:()=>h(b.value),children:[b.icon!=null&&(0,Yn.jsx)("span",{className:"ui-tglc__icon","aria-hidden":"true",children:b.icon}),w!=null&&(0,Yn.jsx)("span",{className:"ui-tglc__label",dir:"auto",children:w})]},String(b.value))})]})}function Lg(e){return Array.isArray(e)?e.filter(t=>t!=null):e==null?[]:[e]}var rw=`
/* Colors as variables \u2013 override them on .ui-tglc (see Theming in the docs) */
.ui-tglc {
  --ui-tglc-ink: var(--aui-ink, rgba(0, 0, 0, 0.88));
  --ui-tglc-text: var(--aui-muted, rgba(0, 0, 0, 0.61));
  --ui-tglc-icon: var(--aui-muted, rgba(0, 0, 0, 0.447));
  --ui-tglc-line: var(--aui-border, rgba(0, 0, 0, 0.06));
  --ui-tglc-wash: var(--aui-subtle, rgba(0, 0, 0, 0.03));
  --ui-tglc-fill: rgba(0, 0, 0, 0.06);
  --ui-tglc-track: var(--aui-subtle, rgba(0, 0, 0, 0.04));
  --ui-tglc-card: var(--aui-surface, #ffffff);
  --ui-tglc-card-shadow: 0 0 0 0.5px rgba(0, 0, 0, 0.06), 0 1px 1px -1px rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.05);
  --ui-tglc-focus: var(--aui-focus, rgba(0, 96, 226, 0.7));
  --ui-tglc-ease: cubic-bezier(0.25, 0.9, 0.3, 1);
  /* Size: md \u2013 28px chips, 4px 10px */
  --ui-tglc-h: 28px;
  --ui-tglc-px: 10px;
  --ui-tglc-fs: 13px;
  --ui-tglc-lh: 20px;
  --ui-tglc-icon-size: 16px;
  --ui-tglc-gap: 8px;
  --ui-tglc-pad: 2px;
  --ui-tglc-r: var(--aui-radius, 6px);

  box-sizing: border-box;
  display: inline-flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--ui-tglc-gap);
  max-width: 100%;
  min-width: 0;
  vertical-align: middle;
  font-family: var(--aui-font, "Inter", "InterVariable", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif);
  font-size: var(--ui-tglc-fs);
  font-weight: 500;
  line-height: var(--ui-tglc-lh);
  color: var(--ui-tglc-text);
  -webkit-font-smoothing: antialiased;
}
.ui-tglc[data-size="sm"] { --ui-tglc-h: 24px; --ui-tglc-px: 8px; --ui-tglc-fs: 12px; --ui-tglc-lh: 16px; --ui-tglc-icon-size: 14px; --ui-tglc-gap: 6px; }
.ui-tglc[data-size="lg"] { --ui-tglc-h: 32px; --ui-tglc-px: 12px; }
.ui-tglc[data-disabled] { opacity: 0.5; }
.ui-tglc *, .ui-tglc *::before, .ui-tglc *::after { box-sizing: border-box; }
/* Nothing to show \u2013 no empty track */
.ui-tglc:not(:has(> .ui-tglc__item)) { display: none; }

/* An item: the fill is its own layer, so it can grow in from the middle */
.ui-tglc__item {
  position: relative;
  display: inline-flex;
  flex: none;
  align-items: center;
  justify-content: center;
  gap: 6px;
  max-width: 100%;
  min-width: var(--ui-tglc-h);
  height: var(--ui-tglc-h);
  margin: 0;
  padding: 0 var(--ui-tglc-px);
  border: 0;
  border-radius: var(--ui-tglc-r);
  background: transparent;
  color: inherit;
  font: inherit;
  white-space: nowrap;
  cursor: pointer;
  -webkit-user-select: none;
  user-select: none;
  -webkit-tap-highlight-color: transparent;
  transition: color 90ms ease, background-color 90ms ease, transform 160ms var(--ui-tglc-ease);
}
.ui-tglc__item::before {
  content: "";
  position: absolute;
  inset: 0;
  border-radius: inherit;
  background: var(--ui-tglc-fill);
  opacity: 0;
  transform: scale(0.88);
  pointer-events: none;
  transition: opacity 120ms ease, transform 200ms var(--ui-tglc-ease);
}
.ui-tglc__item[aria-pressed="true"] { color: var(--ui-tglc-ink); }
.ui-tglc__item[aria-pressed="true"]::before { opacity: 1; transform: none; }
.ui-tglc__item[data-icon-only] { padding: 0; width: var(--ui-tglc-h); }
.ui-tglc__item:active:not(:disabled) { transform: scale(0.96); }
.ui-tglc__item:disabled { opacity: 0.4; cursor: not-allowed; }
.ui-tglc[data-disabled] .ui-tglc__item:disabled { opacity: 1; }
.ui-tglc__item:focus-visible { outline: 2px solid var(--ui-tglc-focus); outline-offset: 2px; }
@media (hover: hover) {
  .ui-tglc__item:not([aria-pressed="true"]):not(:disabled):hover { background-color: var(--ui-tglc-wash); color: var(--ui-tglc-ink); }
}

.ui-tglc__icon, .ui-tglc__label { position: relative; z-index: 1; }
.ui-tglc__icon { display: grid; flex: none; place-items: center; width: var(--ui-tglc-icon-size); height: var(--ui-tglc-icon-size); overflow: hidden; color: var(--ui-tglc-icon); transition: color 90ms ease; }
.ui-tglc__icon svg, .ui-tglc__icon img { display: block; width: 100%; height: 100%; object-fit: contain; }
.ui-tglc__item[aria-pressed="true"] .ui-tglc__icon { color: var(--ui-tglc-ink); }
@media (hover: hover) {
  .ui-tglc__item:not(:disabled):hover .ui-tglc__icon { color: var(--ui-tglc-ink); }
}
/* Long labels end in \u2026 instead of pushing the row wider than its container */
.ui-tglc__label { min-width: 0; overflow: hidden; text-overflow: ellipsis; }

/* Buttons (default): separate chips with a hairline; many of them wrap onto the next line */
.ui-tglc[data-variant="buttons"] .ui-tglc__item { box-shadow: inset 0 0 0 0.5px var(--ui-tglc-line); }

/* Tray: a compact light-gray track; pressed items are raised in white */
.ui-tglc[data-variant="tray"] {
  flex-wrap: nowrap;
  gap: 0;
  padding: var(--ui-tglc-pad);
  overflow-x: auto;
  border-radius: calc(var(--ui-tglc-r) + var(--ui-tglc-pad));
  background: var(--ui-tglc-track);
  scrollbar-width: none;
}
.ui-tglc[data-variant="tray"]::-webkit-scrollbar { display: none; }
.ui-tglc[data-variant="tray"] .ui-tglc__item { --ui-tglc-h-in: calc(var(--ui-tglc-h) - var(--ui-tglc-pad) * 2); height: var(--ui-tglc-h-in); min-width: var(--ui-tglc-h-in); }
.ui-tglc[data-variant="tray"] .ui-tglc__item[data-icon-only] { width: var(--ui-tglc-h-in); }
.ui-tglc[data-variant="tray"] .ui-tglc__item::before { background: var(--ui-tglc-card); box-shadow: var(--ui-tglc-card-shadow); }
.ui-tglc[data-variant="tray"] .ui-tglc__item:focus-visible { outline-offset: -2px; }
@media (hover: hover) {
  .ui-tglc[data-variant="tray"] .ui-tglc__item:not([aria-pressed="true"]):not(:disabled):hover { background-color: transparent; }
}

/* Touch screens: every item at least 36px tall */
@media (pointer: coarse) {
  .ui-tglc[data-size] { --ui-tglc-h: 36px; }
  .ui-tglc[data-size="lg"] { --ui-tglc-h: 40px; }
  .ui-tglc[data-variant="tray"][data-size] { --ui-tglc-h: 40px; }
}
@media (prefers-reduced-motion: reduce) {
  .ui-tglc__item, .ui-tglc__item::before, .ui-tglc__icon { transition: none; }
  .ui-tglc__item:active:not(:disabled) { transform: none; }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-tglc {
  --ui-tglc-ink: var(--aui-ink, rgba(255, 255, 255, 0.9));
  --ui-tglc-text: var(--aui-muted, rgba(255, 255, 255, 0.62));
  --ui-tglc-icon: var(--aui-muted, rgba(255, 255, 255, 0.46));
  --ui-tglc-line: var(--aui-border, rgba(255, 255, 255, 0.08));
  --ui-tglc-wash: var(--aui-subtle, rgba(255, 255, 255, 0.04));
  --ui-tglc-fill: rgba(255, 255, 255, 0.08);
  --ui-tglc-track: var(--aui-subtle, rgba(255, 255, 255, 0.05));
  --ui-tglc-card: var(--aui-surface, #2c2c2f);
  --ui-tglc-card-shadow: 0 0 0 0.5px rgba(255, 255, 255, 0.1), 0 1px 2px rgba(0, 0, 0, 0.4);
  --ui-tglc-focus: var(--aui-focus, rgba(77, 141, 255, 0.8));
}
`;var Og=N(D(),1);function td(){return(0,Og.jsx)(Hg,{"aria-label":"Format",items:[{value:"bold",label:"Tebal"},{value:"italic",label:"Miring"}],defaultValue:["bold"]})}var yt=N(de(),1),le=N(D(),1);function jg({name:e,summary:t,icon:a,status:i,args:n,result:r,error:o,startedAt:c,duration:l,defaultOpen:u=!1,open:d,onOpenChange:g,openOnError:s=!0,onRetry:p,maxCodeHeight:_=220,className:x}){let E=(0,yt.useId)(),[f,m]=(0,yt.useState)(u),h=d??f,v=y=>{d===void 0&&m(y),g?.(y)},[S,R]=(0,yt.useState)(i),[b,M]=(0,yt.useState)(!1);i!==S&&(R(i),d===void 0&&s&&(i==="error"&&!f?(m(!0),M(!0)):S==="error"&&b&&(m(!1),M(!1))));let w=uw(i==="running",c,!1),k=i==="running"?w??0:l??w,z=i==="running"?`${e} running`:i==="success"?`${e} finished`:`${e} failed${o?`: ${o}`:""}`;return(0,le.jsxs)("div",{className:["ui-tclc",x].filter(Boolean).join(" "),"data-status":i,"data-open":h||void 0,children:[(0,le.jsx)("style",{href:"ui-tool-call-clean",precedence:"default",children:hw}),(0,le.jsx)("span",{className:"ui-tclc-sr",role:"status","aria-live":"polite",children:z}),(0,le.jsxs)("button",{type:"button",className:"ui-tclc__head","aria-expanded":h,"aria-controls":`${E}-body`,onClick:()=>{M(!1),v(!h)},children:[(0,le.jsx)("span",{className:"ui-tclc__icon","aria-hidden":"true",children:a??(0,le.jsx)(sw,{})}),(0,le.jsxs)("span",{className:"ui-tclc__main",children:[(0,le.jsx)("code",{className:"ui-tclc__name",title:e,children:e}),t!=null&&(0,le.jsx)("span",{className:"ui-tclc__summary",dir:"auto",title:typeof t=="string"?t:void 0,children:t})]}),(0,le.jsxs)("span",{className:"ui-tclc__status",children:[i==="running"&&(0,le.jsx)(cw,{}),i==="success"&&(0,le.jsxs)("svg",{className:"ui-tclc__ok",viewBox:"0 0 16 16","aria-hidden":"true",children:[(0,le.jsx)("circle",{cx:"8",cy:"8",r:"7"}),(0,le.jsx)("path",{d:"M5.1 8.2 7.1 10.1 10.9 6",pathLength:1})]}),i==="error"&&(0,le.jsx)(qg,{}),(0,le.jsx)("span",{className:"ui-tclc__time",children:i==="error"?"Failed":k!=null?dw(k,i==="running"):null})]},i),(0,le.jsx)(lw,{})]}),(0,le.jsx)("div",{className:"ui-tclc__body",id:`${E}-body`,inert:!h,children:(0,le.jsx)("div",{className:"ui-tclc__clip",children:(0,le.jsxs)("div",{className:"ui-tclc__sections",children:[i==="error"&&(0,le.jsxs)("div",{className:"ui-tclc__error",children:[(0,le.jsx)(qg,{}),(0,le.jsx)("p",{className:"ui-tclc__error-text",dir:"auto",children:o??"The tool call failed."}),p&&(0,le.jsxs)("button",{type:"button",className:"ui-tclc__retry",onClick:p,children:[(0,le.jsxs)("svg",{viewBox:"0 0 16 16","aria-hidden":"true",children:[(0,le.jsx)("path",{d:"M2.75 8a5.25 5.25 0 1 0 1.6-3.77"}),(0,le.jsx)("path",{d:"M2.5 2.5v2.75h2.75"})]}),"Retry"]})]}),n!==void 0&&(0,le.jsx)(Ug,{label:"Arguments",value:n,cap:_}),r!==void 0?(0,le.jsx)(Ug,{label:"Result",value:r,cap:_}):i==="running"?(0,le.jsxs)("div",{className:"ui-tclc__section",children:[(0,le.jsx)("div",{className:"ui-tclc__section-head",children:(0,le.jsx)("span",{className:"ui-tclc__label",children:"Result"})}),(0,le.jsx)("p",{className:"ui-tclc__pending",children:"Waiting for result\u2026"})]}):null,n===void 0&&r===void 0&&i==="success"&&(0,le.jsx)("p",{className:"ui-tclc__pending",children:"No arguments or result."})]})})})]})}var Bg=640;function Ug({label:e,value:t,cap:a}){let{text:i,json:n}=pw(t),r=(0,yt.useRef)(null),[o,c]=(0,yt.useState)(!1),[l,u]=(0,yt.useState)(0);(0,yt.useLayoutEffect)(()=>{let g=r.current,s=g?.firstElementChild;if(!g||!s)return;let p=()=>u(g.scrollHeight);p();let _=new ResizeObserver(p);return _.observe(s),()=>_.disconnect()},[i]);let d=l>a+24;return(0,le.jsxs)("div",{className:"ui-tclc__section",children:[(0,le.jsxs)("div",{className:"ui-tclc__section-head",children:[(0,le.jsx)("span",{className:"ui-tclc__label",children:e}),(0,le.jsx)(ow,{text:i,label:e.toLowerCase()})]}),(0,le.jsx)("pre",{ref:r,className:"ui-tclc__code","data-capped":d&&!o||void 0,"data-scroll":d&&o&&l>Bg||void 0,style:d?{maxHeight:o?Math.min(l,Bg):a}:void 0,children:(0,le.jsx)("code",{children:n?mw(i):i})}),d&&(0,le.jsx)("button",{type:"button",className:"ui-tclc__more","aria-expanded":o,onClick:()=>c(!o),children:o?"Show less":"Show all"})]})}function ow({text:e,label:t}){let[a,i]=(0,yt.useState)(!1);return(0,yt.useEffect)(()=>{if(!a)return;let n=window.setTimeout(()=>i(!1),1400);return()=>window.clearTimeout(n)},[a]),(0,le.jsxs)("button",{type:"button",className:"ui-tclc__copy","data-copied":a||void 0,"aria-label":a?"Copied":`Copy ${t}`,title:a?"Copied":`Copy ${t}`,onClick:()=>gw(e).then(n=>n&&i(!0)),children:[(0,le.jsxs)("svg",{className:"ui-tclc__copy-icon",viewBox:"0 0 16 16","aria-hidden":"true",children:[(0,le.jsx)("rect",{x:"5.5",y:"5.5",width:"8.5",height:"8.5",rx:"2"}),(0,le.jsx)("path",{d:"M10.5 3.75v-.25A1.5 1.5 0 0 0 9 2H3.5A1.5 1.5 0 0 0 2 3.5V9a1.5 1.5 0 0 0 1.5 1.5h.25"})]}),(0,le.jsx)("svg",{className:"ui-tclc__copy-done",viewBox:"0 0 16 16","aria-hidden":"true",children:(0,le.jsx)("path",{d:"M3.5 8.4 6.6 11.3 12.5 4.9",pathLength:1})})]})}function cw(){return(0,le.jsxs)("svg",{className:"ui-tclc__spinner",viewBox:"0 0 16 16","aria-hidden":"true",children:[(0,le.jsx)("circle",{cx:"8",cy:"8",r:"6"}),(0,le.jsx)("path",{d:"M8 2a6 6 0 0 1 6 6"})]})}function qg(){return(0,le.jsxs)("svg",{className:"ui-tclc__err",viewBox:"0 0 16 16","aria-hidden":"true",children:[(0,le.jsx)("circle",{cx:"8",cy:"8",r:"7"}),(0,le.jsx)("path",{d:"M8 4.9v3.5M8 10.9v.1"})]})}function lw(){return(0,le.jsx)("svg",{className:"ui-tclc__chevron",viewBox:"0 0 12 12","aria-hidden":"true",children:(0,le.jsx)("path",{d:"M3.5 5.25 6 7.75l2.5-2.5"})})}function sw(){return(0,le.jsx)("svg",{viewBox:"0 0 16 16",children:(0,le.jsx)("path",{d:"M10.2 2.4a3.5 3.5 0 0 0-4.3 4.6L2.6 10.3a1.4 1.4 0 0 0 2 2L7.9 9a3.5 3.5 0 0 0 4.6-4.3l-2 2-1.6-.4-.4-1.6 1.7-2.3Z"})})}function uw(e,t,a){let i=(0,yt.useRef)(null),n=(0,yt.useRef)(0),[r,o]=(0,yt.useState)(null);return(0,yt.useEffect)(()=>{if(!e){i.current!==null&&(n.current+=Date.now()-i.current,i.current=null,o(n.current));return}a||(n.current=0),i.current=t??Date.now();let c=()=>o(n.current+Date.now()-(i.current??Date.now()));c();let l=window.setInterval(c,100);return()=>window.clearInterval(l)},[e,t,a]),r}function dw(e,t){if(!t&&e<1e3)return`${Math.max(1,Math.round(e))}ms`;if(e<6e4)return`${(Math.floor(e/100)/10).toFixed(1)}s`;let a=Math.floor(e/1e3);if(a<3600)return`${Math.floor(a/60)}m ${String(a%60).padStart(2,"0")}s`;let i=Math.floor(a/3600);return i<24?`${i}h ${String(Math.floor(a/60)%60).padStart(2,"0")}m`:`${Math.floor(i/24)}d ${i%24}h`}function pw(e){if(typeof e=="string"){let t=e.trim();if(t.startsWith("{")||t.startsWith("["))try{return{text:JSON.stringify(JSON.parse(t),null,2),json:!0}}catch{}return{text:e,json:!1}}try{let t=JSON.stringify(e,null,2);return t===void 0?{text:String(e),json:!1}:{text:t,json:!0}}catch{return{text:String(e),json:!1}}}var fw=/("(?:[^"\\]|\\.)*")(\s*:)?|\b(?:true|false|null)\b|-?\d+(?:\.\d+)?(?:[eE][+-]?\d+)?/g;function mw(e){let t=[],a=new RegExp(fw.source,"g"),i=0,n;for(;n=a.exec(e);){if(n.index>i&&t.push(e.slice(i,n.index)),n[1]&&n[2])t.push((0,le.jsx)("span",{className:"ui-tclc__t-key",children:n[1]},n.index),n[2]);else{let r=n[1]?"str":/^[tfn]/.test(n[0])?"lit":"num";t.push((0,le.jsx)("span",{className:`ui-tclc__t-${r}`,children:n[0]},n.index))}i=n.index+n[0].length}return i<e.length&&t.push(e.slice(i)),t}async function gw(e){try{return await navigator.clipboard.writeText(e),!0}catch{let t=document.createElement("textarea");t.value=e,t.style.cssText="position:fixed;opacity:0",document.body.appendChild(t),t.select();let a=document.execCommand("copy");return t.remove(),a}}var hw=`
/* Colors and motion as variables \u2013 override them on .ui-tclc / .ui-tclc-group */
.ui-tclc,
.ui-tclc-group {
  --ui-tclc-card: #ffffff;
  --ui-tclc-strong: var(--aui-ink, #000000);
  --ui-tclc-ink: var(--aui-ink, rgba(0, 0, 0, 0.88));
  --ui-tclc-text: var(--aui-muted, rgba(0, 0, 0, 0.61));
  --ui-tclc-muted: var(--aui-muted, rgba(0, 0, 0, 0.45));
  --ui-tclc-faint: var(--aui-placeholder, rgba(0, 0, 0, 0.27));
  --ui-tclc-icon: var(--aui-muted, rgba(0, 0, 0, 0.447));
  --ui-tclc-line: var(--aui-border, rgba(0, 0, 0, 0.06));
  --ui-tclc-wash: var(--aui-subtle, rgba(0, 0, 0, 0.03));
  --ui-tclc-wash-big: var(--aui-subtle, rgba(0, 0, 0, 0.015));
  /* The code panel: a 2% black frame, kept opaque so the fade of capped blocks can end on it */
  --ui-tclc-code: #fafafa;
  --ui-tclc-accent: rgba(0, 96, 226, 0.765);
  --ui-tclc-red: var(--aui-red, #f04438);
  --ui-tclc-red-bg: color-mix(in srgb, var(--aui-red, #f04438) 4%, transparent);
  --ui-tclc-red-line: color-mix(in srgb, var(--aui-red, #f04438) 14%, transparent);
  --ui-tclc-key: rgba(0, 0, 0, 0.88);
  --ui-tclc-str: color-mix(in srgb, var(--aui-cyan, #14b3f0) 90%, transparent);
  --ui-tclc-num: var(--aui-warning, #b25e00);
  --ui-tclc-lit: var(--aui-purple, #a651f0);
  --ui-tclc-shine: rgba(255, 255, 255, 0.82);
  /* Strokes are shadows: a 0.5px hairline plus a soft lift */
  --ui-tclc-shadow: 0 0 0 0.5px rgba(0, 0, 0, 0.06), 0 1px 1px -1px rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.05);
  --ui-tclc-focus: var(--aui-focus, rgba(0, 96, 226, 0.7));
  --ui-tclc-ease: var(--aui-ease, cubic-bezier(0.22, 1, 0.36, 1));
  --ui-tclc-mono: var(--aui-font-mono, ui-monospace, "SF Mono", Menlo, monospace);
  box-sizing: border-box;
  container-type: inline-size;
  min-width: 0;
  color: var(--ui-tclc-ink);
  font-family: var(--aui-font, "Inter", "InterVariable", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif);
  font-size: 13px;
  line-height: 20px;
  font-weight: 400;
  -webkit-font-smoothing: antialiased;
}
.ui-tclc *,
.ui-tclc-group * { box-sizing: border-box; }

.ui-tclc {
  position: relative;
  border-radius: var(--aui-radius-lg, 10px);
  background: var(--aui-surface, var(--ui-tclc-card));
  box-shadow: var(--aui-shadow-card, var(--ui-tclc-shadow));
}
.ui-tclc-sr {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
}

/* Header row: icon, name + summary, status, chevron \u2013 everything truncates before it overflows */
.ui-tclc__head {
  all: unset;
  box-sizing: border-box;
  display: flex;
  align-items: center;
  gap: 10px;
  width: 100%;
  min-height: 44px;
  padding: 0 14px;
  border-radius: var(--aui-radius-lg, 10px);
  cursor: pointer;
  transition: background-color 160ms ease, border-radius 0ms linear 380ms;
}
.ui-tclc[data-open] .ui-tclc__head {
  border-radius: var(--aui-radius-lg, 10px) var(--aui-radius-lg, 10px) 0 0;
  transition: background-color 160ms ease;
}
.ui-tclc__head:focus-visible,
.ui-tclc-group__head:focus-visible,
.ui-tclc__copy:focus-visible,
.ui-tclc__more:focus-visible,
.ui-tclc__retry:focus-visible {
  outline: 2px solid var(--ui-tclc-focus);
  outline-offset: 2px;
}
@media (hover: hover) {
  .ui-tclc__head:hover { background: var(--ui-tclc-wash-big); }
  .ui-tclc__head:hover .ui-tclc__chevron { stroke: var(--ui-tclc-ink); }
  .ui-tclc-group__head:hover { background: var(--ui-tclc-wash); color: var(--ui-tclc-ink); }
  .ui-tclc__copy:hover { background: var(--ui-tclc-wash-big); color: var(--ui-tclc-ink); }
  .ui-tclc__more:hover { color: var(--ui-tclc-ink); }
  .ui-tclc__retry:hover { background: var(--ui-tclc-wash-big); }
}

/* The tool's icon: a plain 16px glyph, no tile */
.ui-tclc__icon {
  display: grid;
  place-items: center;
  flex: none;
  width: 16px;
  height: 16px;
  color: var(--ui-tclc-icon);
}
.ui-tclc__icon > svg { width: 16px; height: 16px; fill: none; stroke: currentColor; stroke-width: 1.4; stroke-linecap: round; stroke-linejoin: round; }

.ui-tclc__main {
  display: flex;
  align-items: baseline;
  gap: 8px;
  flex: 1;
  min-width: 0;
}
.ui-tclc__name {
  flex: 0 1 auto;
  max-width: 55%;
  overflow: hidden;
  color: var(--ui-tclc-strong);
  font-family: var(--ui-tclc-mono);
  font-size: 12px;
  font-weight: 500;
  letter-spacing: 0;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.ui-tclc__summary {
  flex: 1 1 0;
  min-width: 0;
  overflow: hidden;
  color: var(--ui-tclc-text);
  text-overflow: ellipsis;
  white-space: nowrap;
}

.ui-tclc__status {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  flex: none;
  color: var(--ui-tclc-muted);
  font-size: 12px;
  line-height: 16px;
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
  animation: ui-tclc-in 360ms var(--ui-tclc-ease) both;
}
.ui-tclc[data-status="error"] .ui-tclc__status { color: var(--ui-tclc-red); font-weight: 500; }
.ui-tclc__status > svg { width: 14px; height: 14px; flex: none; fill: none; stroke-linecap: round; stroke-linejoin: round; }
.ui-tclc__spinner circle { stroke: var(--ui-tclc-line); stroke-width: 1.6; }
.ui-tclc__spinner path { stroke: var(--ui-tclc-accent); stroke-width: 1.6; }
.ui-tclc__spinner { animation: ui-tclc-spin 800ms linear infinite; }
/* Done: a solid blue dot whose white check draws itself */
.ui-tclc__ok { animation: ui-tclc-pop 460ms cubic-bezier(0.34, 1.56, 0.64, 1) both; }
.ui-tclc__ok circle { fill: var(--ui-tclc-accent); }
.ui-tclc__ok path { stroke: #fff; stroke-width: 1.5; stroke-dasharray: 1; stroke-dashoffset: 1; animation: ui-tclc-draw 360ms var(--ui-tclc-ease) 160ms forwards; }
.ui-tclc__err circle { fill: var(--ui-tclc-red); }
.ui-tclc__err path { stroke: #fff; stroke-width: 1.6; stroke-linecap: round; }

.ui-tclc__chevron {
  flex: none;
  width: 12px;
  height: 12px;
  fill: none;
  stroke: var(--ui-tclc-icon);
  stroke-width: 1.2;
  stroke-linecap: round;
  stroke-linejoin: round;
  transition: transform 360ms var(--ui-tclc-ease), stroke 160ms ease;
}
.ui-tclc[data-open] > .ui-tclc__head .ui-tclc__chevron,
.ui-tclc-group[data-open] > .ui-tclc-group__head .ui-tclc__chevron { transform: rotate(180deg); }

/* Body: grows from 0fr to 1fr, so the height animates without measuring */
.ui-tclc__body {
  display: grid;
  grid-template-rows: 0fr;
  opacity: 0;
  transition: grid-template-rows 380ms var(--ui-tclc-ease), opacity 240ms ease;
}
.ui-tclc[data-open] > .ui-tclc__body,
.ui-tclc-group[data-open] > .ui-tclc__body {
  grid-template-rows: 1fr;
  opacity: 1;
}
.ui-tclc__clip { min-height: 0; overflow: hidden; }
.ui-tclc__sections {
  display: grid;
  gap: 14px;
  padding: 12px 14px 14px;
  border-top: 0.5px solid var(--ui-tclc-line);
}

.ui-tclc__section { display: grid; gap: 6px; min-width: 0; }
.ui-tclc__section-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  min-height: 28px;
}
/* Tiny uppercase labels: "ARGUMENTS", "RESULT" */
.ui-tclc__label {
  color: var(--ui-tclc-muted);
  font-size: 10px;
  line-height: 16px;
  font-weight: 500;
  letter-spacing: 0.5px;
  text-transform: uppercase;
}
.ui-tclc__pending { margin: 0; color: var(--ui-tclc-muted); font-size: 12px; line-height: 16px; }

/* Copy: a small white icon button with the card's hairline */
.ui-tclc__copy {
  all: unset;
  position: relative;
  display: grid;
  place-items: center;
  width: 28px;
  height: 28px;
  border-radius: calc(var(--aui-radius-sm, 5px) + 1px);
  background: var(--aui-surface, var(--ui-tclc-card));
  box-shadow: var(--ui-tclc-shadow);
  color: var(--ui-tclc-icon);
  cursor: pointer;
  transition: background-color 160ms ease, color 160ms ease;
}
.ui-tclc__copy svg {
  position: absolute;
  width: 16px;
  height: 16px;
  fill: none;
  stroke: currentColor;
  stroke-width: 1.4;
  stroke-linecap: round;
  stroke-linejoin: round;
  transition: opacity 200ms ease, transform 320ms var(--ui-tclc-ease), filter 200ms ease;
}
.ui-tclc__copy-icon rect { fill: currentColor; stroke: none; }
.ui-tclc__copy-done { opacity: 0; transform: scale(0.6); filter: blur(2px); stroke-width: 1.7; }
.ui-tclc__copy[data-copied] { color: var(--ui-tclc-accent); }
.ui-tclc__copy[data-copied] .ui-tclc__copy-icon { opacity: 0; transform: scale(0.6); filter: blur(2px); }
.ui-tclc__copy[data-copied] .ui-tclc__copy-done { opacity: 1; transform: none; filter: none; }

/* Code: a faint panel with a 0.5px frame; wraps instead of scrolling sideways, capped blocks fade out */
.ui-tclc__code {
  position: relative;
  margin: 0;
  padding: 10px 12px;
  overflow: hidden;
  border-radius: calc(var(--aui-radius-sm, 5px) + 3px);
  background: var(--ui-tclc-code);
  box-shadow: inset 0 0 0 0.5px var(--ui-tclc-line);
  color: var(--ui-tclc-muted);
  font-family: var(--ui-tclc-mono);
  font-size: 12px;
  line-height: 20px;
  white-space: pre-wrap;
  overflow-wrap: anywhere;
  tab-size: 2;
  transition: max-height 420ms var(--ui-tclc-ease);
}
.ui-tclc__code code { display: block; font: inherit; }
.ui-tclc__code::after {
  content: "";
  position: absolute;
  left: 0.5px;
  right: 0.5px;
  bottom: 0.5px;
  height: 56px;
  border-radius: 0 0 calc(var(--aui-radius-sm, 5px) + 2.5px) calc(var(--aui-radius-sm, 5px) + 2.5px);
  background: linear-gradient(to bottom, transparent, var(--ui-tclc-code));
  opacity: 0;
  transition: opacity 240ms ease;
  pointer-events: none;
}
.ui-tclc__code[data-capped]::after { opacity: 1; }
.ui-tclc__code[data-scroll] { overflow-y: auto; overscroll-behavior: contain; }
.ui-tclc__t-key { color: var(--ui-tclc-key); }
.ui-tclc__t-str { color: var(--ui-tclc-str); }
.ui-tclc__t-num { color: var(--ui-tclc-num); }
.ui-tclc__t-lit { color: var(--ui-tclc-lit); }

.ui-tclc__more {
  all: unset;
  justify-self: start;
  padding: 2px 4px;
  margin-left: -4px;
  border-radius: 6px;
  color: var(--ui-tclc-text);
  font-size: 12px;
  line-height: 16px;
  font-weight: 500;
  cursor: pointer;
  transition: color 160ms ease;
}

/* Error: the message on a faint red panel and an optional white Retry button */
.ui-tclc__error {
  display: flex;
  align-items: center;
  gap: 8px;
  min-height: 44px;
  padding: 8px 8px 8px 12px;
  border-radius: calc(var(--aui-radius-sm, 5px) + 3px);
  background: var(--ui-tclc-red-bg);
  box-shadow: inset 0 0 0 0.5px var(--ui-tclc-red-line);
}
.ui-tclc__error > .ui-tclc__err { flex: none; align-self: flex-start; width: 16px; height: 16px; margin-top: 6px; }
.ui-tclc__error-text {
  flex: 1;
  min-width: 0;
  /* A stack trace stops at 10 lines and scrolls, so Retry and the arguments stay close */
  max-height: 200px;
  margin: 0;
  overflow-y: auto;
  overscroll-behavior: contain;
  white-space: pre-line;
  color: var(--ui-tclc-red);
  font-size: 13px;
  line-height: 20px;
  overflow-wrap: anywhere;
}
.ui-tclc__retry {
  all: unset;
  box-sizing: border-box;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  flex: none;
  height: 28px;
  padding: 0 10px 0 6px;
  border-radius: calc(var(--aui-radius-sm, 5px) + 1px);
  background: var(--aui-surface, var(--ui-tclc-card));
  box-shadow: var(--ui-tclc-shadow);
  color: var(--ui-tclc-strong);
  font-size: 13px;
  line-height: 20px;
  font-weight: 500;
  cursor: pointer;
  transition: background-color 160ms ease;
}
.ui-tclc__retry svg { width: 16px; height: 16px; fill: none; stroke: var(--ui-tclc-icon); stroke-width: 1.5; stroke-linecap: round; stroke-linejoin: round; }
.ui-tclc__retry:active svg { transform: rotate(-60deg); transition: transform 200ms var(--ui-tclc-ease); }

/* Group: one quiet line with the tool icons stacked on small white tiles, the cards below */
.ui-tclc-group { display: grid; }
.ui-tclc-group__head {
  all: unset;
  box-sizing: border-box;
  display: flex;
  align-items: center;
  gap: 8px;
  justify-self: start;
  max-width: 100%;
  min-height: 32px;
  margin-left: -6px;
  padding: 4px 10px 4px 6px;
  border-radius: calc(var(--aui-radius, 7px) + 1px);
  color: var(--ui-tclc-ink);
  cursor: pointer;
  transition: background-color 160ms ease, color 160ms ease;
}
.ui-tclc-group__stack { display: flex; flex: none; padding: 0.5px; }
.ui-tclc-group__stack .ui-tclc__icon {
  width: 22px;
  height: 22px;
  border-radius: 6px;
  background: var(--ui-tclc-card);
  box-shadow: var(--ui-tclc-shadow);
  animation: ui-tclc-pop 420ms var(--ui-tclc-ease) both;
}
.ui-tclc-group__stack .ui-tclc__icon + .ui-tclc__icon { margin-left: -4px; }
.ui-tclc-group__stack .ui-tclc__icon > svg { width: 12px; height: 12px; stroke-width: 1.5; }
.ui-tclc-group__title {
  display: flex;
  align-items: baseline;
  gap: 6px;
  min-width: 0;
  white-space: nowrap;
  animation: ui-tclc-in 360ms var(--ui-tclc-ease) both;
}
.ui-tclc-group__label {
  position: relative;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  color: inherit;
  font-weight: 500;
}
.ui-tclc-group__label.ui-tclc__shine { color: var(--ui-tclc-muted); }
.ui-tclc-group__failed { flex: none; color: var(--ui-tclc-red); }
.ui-tclc-group__time { flex: none; color: var(--ui-tclc-faint); font-variant-numeric: tabular-nums; }
.ui-tclc-group__list { display: grid; gap: 8px; padding: 6px 0 2px; }

/* A soft light sweeping over "Using tools\u2026" */
.ui-tclc__shine::after {
  content: attr(data-text);
  content: attr(data-text) / "";
  position: absolute;
  inset: 0;
  white-space: nowrap;
  color: transparent;
  background: linear-gradient(90deg, transparent 38%, var(--ui-tclc-shine) 50%, transparent 62%) 100% 0 / 300% 100% no-repeat;
  -webkit-background-clip: text;
  background-clip: text;
  animation: ui-tclc-sweep 1.8s linear infinite;
  pointer-events: none;
}

@keyframes ui-tclc-in {
  from { opacity: 0; transform: translateY(3px); filter: blur(2px); }
  to { opacity: 1; transform: none; filter: none; }
}
@keyframes ui-tclc-pop {
  from { opacity: 0; transform: scale(0.6); }
  to { opacity: 1; transform: none; }
}
@keyframes ui-tclc-spin { to { transform: rotate(360deg); } }
@keyframes ui-tclc-draw { to { stroke-dashoffset: 0; } }
@keyframes ui-tclc-sweep {
  from { background-position: 100% 0; }
  to { background-position: 0% 0; }
}

/* Narrow (phones): a little less padding, the summary gives way first */
@container (max-width: 360px) {
  .ui-tclc__head { gap: 8px; padding: 0 12px; }
  .ui-tclc__sections { padding: 12px 12px 12px; }
}
/* Touch screens: bigger tap targets */
@media (pointer: coarse) {
  .ui-tclc__head { min-height: 52px; }
}
@media (prefers-reduced-motion: reduce) {
  .ui-tclc *,
  .ui-tclc-group *,
  .ui-tclc *::after,
  .ui-tclc-group *::after {
    animation-duration: 1ms !important;
    animation-delay: 0ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 1ms !important;
  }
  .ui-tclc__shine::after { display: none; }
  .ui-tclc__ok path { stroke-dashoffset: 0; }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-tclc,
:where(.dark, [data-theme="dark"]) .ui-tclc-group {
  --ui-tclc-card: #1c1c1e;
  --ui-tclc-strong: var(--aui-ink, #ffffff);
  --ui-tclc-ink: var(--aui-ink, rgba(255, 255, 255, 0.9));
  --ui-tclc-text: var(--aui-muted, rgba(255, 255, 255, 0.62));
  --ui-tclc-muted: var(--aui-muted, rgba(255, 255, 255, 0.46));
  --ui-tclc-faint: var(--aui-placeholder, rgba(255, 255, 255, 0.3));
  --ui-tclc-icon: var(--aui-muted, rgba(255, 255, 255, 0.5));
  --ui-tclc-line: var(--aui-border, rgba(255, 255, 255, 0.08));
  --ui-tclc-wash: var(--aui-subtle, rgba(255, 255, 255, 0.04));
  --ui-tclc-wash-big: var(--aui-subtle, rgba(255, 255, 255, 0.025));
  --ui-tclc-code: #212123;
  --ui-tclc-accent: var(--aui-blue, #4fb0fe);
  --ui-tclc-red: var(--aui-danger, #ff8a7a);
  --ui-tclc-red-bg: color-mix(in srgb, var(--aui-red, #ff6b5f) 7%, transparent);
  --ui-tclc-red-line: color-mix(in srgb, var(--aui-red, #ff6b5f) 18%, transparent);
  --ui-tclc-key: rgba(255, 255, 255, 0.9);
  --ui-tclc-str: var(--aui-cyan, #5cc6ee);
  --ui-tclc-num: var(--aui-orange, #f2a15c);
  --ui-tclc-lit: #cfaff5;
  --ui-tclc-shine: #ffffff;
  --ui-tclc-shadow: 0 0 0 0.5px rgba(255, 255, 255, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.4);
  --ui-tclc-focus: var(--aui-focus, rgba(77, 141, 255, 0.8));
}
`;var Yg=N(D(),1);function ad(){return(0,Yg.jsx)(jg,{name:"find_ticket",summary:"Mencari tiket #HT-1042",status:"success",args:{ticket:"HT-1042"},result:{found:!0}})}var ft=N(de(),1),li=N(D(),1),bw=300,vw=120,mi={current:null,warmUntil:0};function Kg({content:e,shortcut:t,children:a,side:i="top",align:n="center",offset:r=6,delay:o=500,disabled:c,open:l,onOpenChange:u,className:d}){let g=(0,ft.useId)(),s=`${g}-tip`,p=`${g}-keys`,_=(0,ft.useRef)(null),x=(0,ft.useRef)(null),E=(0,ft.useRef)(0),f=(0,ft.useRef)(!1),[m,h]=(0,ft.useState)(!1),[v,S]=(0,ft.useState)(!1),[R,b]=(0,ft.useState)(!1),M=e==null||typeof e=="boolean"||e==="",w=!c&&!M&&(l??m),k=(0,ft.useRef)(()=>{});k.current=L=>{window.clearTimeout(E.current),l===void 0&&h(L),L!==w&&u?.(L)};let z=(0,ft.useRef)({close:()=>k.current(!1)}),y=L=>{window.clearTimeout(E.current);let I=_.current;if(c||M||f.current||!I||I.getAttribute("aria-expanded")==="true")return;let O=mi.current&&mi.current!==z.current||Date.now()<mi.warmUntil;L||O?(S(!!O),k.current(!0)):E.current=window.setTimeout(()=>{S(!1),k.current(!0)},Math.max(0,o))},T=(L=!1)=>{window.clearTimeout(E.current),L?E.current=window.setTimeout(()=>k.current(!1),vw):k.current(!1)};if((0,ft.useEffect)(()=>{if(!w)return;let L=z.current;mi.current&&mi.current!==L&&mi.current.close(),mi.current=L;let I=_.current,O=(I?.getAttribute("aria-label")||I?.textContent||"").trim();return b(typeof e=="string"&&e.trim()===O),()=>{mi.current===L&&(mi.current=null,mi.warmUntil=Date.now()+bw)}},[w]),(0,ft.useEffect)(()=>()=>window.clearTimeout(E.current),[]),(0,ft.useLayoutEffect)(()=>{let L=x.current;if(!w||!L)return;xw(L);let I=()=>{let q=_.current;q&&yw(L,q,i,n,r)};I(),window.addEventListener("resize",I),window.addEventListener("scroll",I,!0);let O=typeof ResizeObserver>"u"?null:new ResizeObserver(I);return O?.observe(L),()=>{window.removeEventListener("resize",I),window.removeEventListener("scroll",I,!0),O?.disconnect(),_w(L)}},[w,i,n,r]),(0,ft.useEffect)(()=>{if(!w)return;let L=I=>{I.key!=="Escape"||I.defaultPrevented||(I.preventDefault(),I.stopPropagation(),f.current=!0,k.current(!1))};return window.addEventListener("keydown",L,!0),()=>window.removeEventListener("keydown",L,!0)},[w]),!(0,ft.isValidElement)(a))return(0,li.jsx)(li.Fragment,{children:a});let K=a.props,G=(L,I)=>K[L]?.(I),C=(L,I)=>O=>{G(L,O),O.defaultPrevented||I(O)},A=[K["aria-describedby"],w&&(R?t?p:null:s)].filter(Boolean).join(" ")||void 0,H=(0,ft.cloneElement)(a,{ref:L=>{_.current=L;let I=K.ref;typeof I=="function"?I(L):I&&(I.current=L)},"aria-describedby":A,onPointerEnter:C("onPointerEnter",L=>{L.pointerType!=="touch"&&y(!1)}),onPointerLeave:C("onPointerLeave",L=>{f.current=!1,L.pointerType!=="touch"&&T(!0)}),onPointerDown:C("onPointerDown",()=>{f.current=!0,T()}),onClick:C("onClick",()=>{f.current=!0,T()}),onFocus:C("onFocus",L=>{let I=!0;try{I=L.currentTarget.matches(":focus-visible")}catch{}I&&y(!0)}),onBlur:C("onBlur",()=>{f.current=!1,T()})});return(0,li.jsxs)(li.Fragment,{children:[H,w&&(0,li.jsxs)("span",{ref:x,id:s,role:"tooltip",className:["ui-tipc",d].filter(Boolean).join(" "),popover:"manual","data-side":i,"data-instant":v||void 0,onPointerEnter:()=>window.clearTimeout(E.current),onPointerLeave:()=>T(!0),children:[(0,li.jsx)("style",{href:"ui-tooltip-clean",precedence:"default",children:ww}),(0,li.jsx)("span",{className:"ui-tipc__text",dir:"auto",children:e}),t&&(0,li.jsx)("kbd",{className:"ui-tipc__keys",id:p,children:t})]})]})}function xw(e){"showPopover"in e&&!e.matches(":popover-open")&&e.showPopover()}function _w(e){"hidePopover"in e&&e.isConnected&&e.matches(":popover-open")&&e.hidePopover()}function yw(e,t,a,i,n){let o=t.getBoundingClientRect(),c=document.documentElement.clientWidth||window.innerWidth,l=window.innerHeight,u=e.offsetWidth,d=e.offsetHeight,g={bottom:l-o.bottom-n-8,top:o.top-n-8,right:c-o.right-n-8,left:o.left-n-8},s={top:"bottom",bottom:"top",left:"right",right:"left"},p=a;g[p]<(p==="top"||p==="bottom"?d:u)&&g[s[p]]>g[p]&&(p=s[p]),(p==="left"||p==="right")&&g[p]<u&&(p=g.top>=d||g.top>=g.bottom?"top":"bottom");let _=getComputedStyle(t).direction==="rtl",x=(p==="top"||p==="bottom")&&_&&i!=="center"?i==="start"?"end":"start":i,E,f;p==="top"||p==="bottom"?(E=p==="bottom"?o.bottom+n:o.top-n-d,f=x==="start"?o.left:x==="end"?o.right-u:o.left+o.width/2-u/2,f=Math.min(Math.max(8,f),c-8-u)):(f=p==="right"?o.right+n:o.left-n-u,E=x==="start"?o.top:x==="end"?o.bottom-d:o.top+o.height/2-d/2,E=Math.min(Math.max(8,E),Math.max(8,l-8-d))),e.style.top=`${Math.round(E)}px`,e.style.left=`${Math.round(f)}px`,e.dataset.side=p}var ww=`
/* Colors and motion as variables \u2013 override them on .ui-tipc (see Theming in the docs) */
.ui-tipc {
  --ui-tipc-bg: rgba(24, 24, 27, 0.92);
  --ui-tipc-ink: #fcfcfc;
  --ui-tipc-muted: rgba(255, 255, 255, 0.6);
  --ui-tipc-shadow: 0 4px 12px -4px rgba(0, 0, 0, 0.24);
  --ui-tipc-ease: var(--aui-ease, cubic-bezier(0.22, 1, 0.36, 1));

  /* A small dark label in the top layer \u2013 it fits its text and wraps at 240px */
  position: fixed;
  inset: auto;
  z-index: 1001;
  display: flex;
  align-items: baseline;
  gap: 6px;
  box-sizing: border-box;
  width: max-content;
  max-width: min(240px, calc(100vw - 16px));
  margin: 0;
  padding: 4px 8px;
  border: 0;
  border-radius: var(--aui-radius, 6px);
  background: var(--ui-tipc-bg);
  -webkit-backdrop-filter: blur(8px);
  backdrop-filter: blur(8px);
  box-shadow: var(--ui-tipc-shadow);
  color: var(--ui-tipc-ink);
  font-family: var(--aui-font, "Inter", "InterVariable", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif);
  font-size: 12px;
  line-height: 16px;
  font-weight: 500;
  text-align: start;
  white-space: normal;
  overflow: visible;
  -webkit-font-smoothing: antialiased;
  animation: ui-tipc-in 140ms var(--ui-tipc-ease) both;
}
.ui-tipc::backdrop { display: none; }
.ui-tipc__text { min-width: 0; overflow-wrap: anywhere; }
/* The shortcut: quieter, never broken across lines */
.ui-tipc__keys {
  flex: none;
  margin: 0;
  font: inherit;
  font-feature-settings: "tnum";
  letter-spacing: 0.02em;
  color: var(--ui-tipc-muted);
  white-space: nowrap;
}

/* It drifts in 2px from the trigger's side; a neighbour in the skip-delay window shows at once */
.ui-tipc[data-side="bottom"] { animation-name: ui-tipc-in-down; }
.ui-tipc[data-side="left"] { animation-name: ui-tipc-in-left; }
.ui-tipc[data-side="right"] { animation-name: ui-tipc-in-right; }
.ui-tipc[data-instant] { animation: none; }
@keyframes ui-tipc-in { from { opacity: 0; transform: translateY(2px); } }
@keyframes ui-tipc-in-down { from { opacity: 0; transform: translateY(-2px); } }
@keyframes ui-tipc-in-left { from { opacity: 0; transform: translateX(2px); } }
@keyframes ui-tipc-in-right { from { opacity: 0; transform: translateX(-2px); } }

/* Touch screens (a tablet with a mouse or pen): a little larger type */
@media (pointer: coarse) {
  .ui-tipc { padding: 5px 9px; font-size: 13px; line-height: 18px; }
}

@media (prefers-reduced-motion: reduce) {
  .ui-tipc { animation: none; }
}

/* Dark mode: a light label \u2013 follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-tipc {
  --ui-tipc-bg: rgba(250, 250, 250, 0.94);
  --ui-tipc-ink: #111113;
  --ui-tipc-muted: rgba(0, 0, 0, 0.5);
  --ui-tipc-shadow: 0 4px 12px -4px rgba(0, 0, 0, 0.6);
  color-scheme: dark;
}
`;var id=N(D(),1);function nd(){return(0,id.jsx)(Kg,{content:"Tambahkan anggota tim",children:(0,id.jsx)(ga,{variant:"secondary",children:"Undang"})})}var Qt=N(de(),1),aa=N(D(),1);function Vg({items:e,expanded:t,defaultExpanded:a,onExpandedChange:i,selected:n,defaultSelected:r=null,onSelect:o,guides:c=!0,emptyText:l="Empty","aria-label":u,"aria-labelledby":d,className:g}){let s=(0,Qt.useId)(),p=(0,Qt.useRef)(null),_=(0,Qt.useRef)(new Map),{roots:x,byId:E}=(0,Qt.useMemo)(()=>kw(e),[e]),[f,m]=(0,Qt.useState)(()=>Array.isArray(a)?a:[]),h=t!==void 0?Array.isArray(t)?t:[]:f,v=(0,Qt.useMemo)(()=>new Set(h.map(String)),[h]),[S,R]=(0,Qt.useState)(r),b=n!==void 0?n:S,[M,w]=(0,Qt.useState)(null),k=(0,Qt.useRef)(new Set),z=(0,Qt.useMemo)(()=>{let q=[],Y=Z=>{for(let X of Z)q.push(X),X.kids&&v.has(X.id)&&Y(X.kids)};return Y(x),q},[x,v]),y=z.filter(q=>!q.node.disabled),T=(q,Y)=>{if(v.has(q)===Y)return;let Z=Y?[...h,q]:h.filter(X=>String(X)!==q);t===void 0&&m(Z),i?.(Z)},K=q=>{let Y=q.filter(X=>!v.has(X));if(!Y.length)return;let Z=[...h,...Y];t===void 0&&m(Z),i?.(Z)},G=q=>{q.node.disabled||(n===void 0&&R(q.id),o?.(q.id,q.node))},C=q=>{q&&_.current.get(q)?.focus()},A=(y.find(q=>q.id===M)??y.find(q=>q.id===b)??y[0])?.id;(0,Qt.useEffect)(()=>{let q=document.activeElement;if(!q||!p.current?.contains(q)||q.getAttribute("role")!=="treeitem")return;let Y=q.dataset.id,Z=new Set(z.map(X=>X.id));if(!(Y&&Z.has(Y))){for(;Y&&!Z.has(Y);)Y=E.get(Y)?.parent;Y&&C(Y)}},[z,E]);let H=(0,Qt.useRef)({text:"",at:0}),L=(q,Y)=>{let Z=Date.now(),X=H.current;X.text=Z-X.at>700?q:X.text+q,X.at=Z;let j=X.text.toLocaleLowerCase(),B=[...j].every(J=>J===j[0]),P=B?j[0]:j,$=B?Y+1:Y;for(let J=0;J<y.length;J++){let ee=y[($+J+y.length)%y.length];if(String(ee.node.label??"").trimStart().toLocaleLowerCase().startsWith(P))return C(ee.id)}},I=q=>{let Y=q.target;if(Y.getAttribute("role")!=="treeitem"||q.ctrlKey||q.metaKey||q.altKey)return;let Z=E.get(Y.dataset.id??"");if(!Z)return;let X=y.indexOf(Z),j=p.current?getComputedStyle(p.current).direction==="rtl":!1,B=j?"ArrowLeft":"ArrowRight",P=j?"ArrowRight":"ArrowLeft",$=Z.kids!==null&&v.has(Z.id),J=!0;switch(q.key){case"ArrowDown":C(y[X+1]?.id);break;case"ArrowUp":C(X>0?y[X-1].id:void 0);break;case"Home":C(y[0]?.id);break;case"End":C(y[y.length-1]?.id);break;case B:Z.kids&&!Z.node.disabled&&($?C(Z.kids.find(ee=>!ee.node.disabled)?.id):T(Z.id,!0));break;case P:$?T(Z.id,!1):C(Z.parent??void 0);break;case"Enter":G(Z),Z.kids&&!Z.node.disabled&&T(Z.id,!$);break;case" ":G(Z);break;case"*":{let ee=Z.parent?E.get(Z.parent)?.kids??[]:x;K(ee.filter(ge=>ge.kids&&!ge.node.disabled).map(ge=>ge.id));break}default:q.key.length===1&&/\S/.test(q.key)?L(q.key,X):J=!1}J&&q.preventDefault()},O=q=>q.map(Y=>{let Z=Y.kids!==null,X=Z&&v.has(Y.id);X&&k.current.add(Y.id);let j=!!Y.node.disabled,B=`${s}-l${Y.n}`,P=`${s}-m${Y.n}`,$=X&&Y.node.openIcon!=null?Y.node.openIcon:Y.node.icon;return(0,aa.jsxs)("li",{ref:J=>{J?_.current.set(Y.id,J):_.current.delete(Y.id)},role:"treeitem",className:"ui-tvc__item","data-id":Y.id,"aria-level":Y.depth+1,"aria-posinset":Y.pos,"aria-setsize":Y.size,"aria-expanded":Z?X:void 0,"aria-selected":Y.id===b,"aria-disabled":j||void 0,"aria-labelledby":B,"aria-describedby":Y.node.meta!=null?P:void 0,tabIndex:Y.id===A?0:-1,onFocus:J=>{J.target===J.currentTarget&&w(Y.id)},children:[(0,aa.jsxs)("div",{className:"ui-tvc__row",style:{"--ui-tvc-d":Y.depth},onMouseDown:j?J=>J.preventDefault():void 0,onClick:()=>{j||(G(Y),Z&&T(Y.id,!X))},children:[(0,aa.jsx)("span",{className:"ui-tvc__chev","aria-hidden":"true",onClick:Z?J=>{J.stopPropagation(),j||T(Y.id,!X)}:void 0,children:Z&&(0,aa.jsx)(Ew,{})}),$!=null&&(0,aa.jsx)("span",{className:"ui-tvc__icon","aria-hidden":"true",children:$}),(0,aa.jsx)("span",{className:"ui-tvc__label",id:B,dir:"auto",title:Y.node.label,children:Y.node.label}),Y.node.meta!=null&&(0,aa.jsx)("span",{className:"ui-tvc__meta",id:P,dir:"auto",children:Y.node.meta})]}),Z&&(0,aa.jsx)("div",{className:"ui-tvc__fold","data-open":X||void 0,children:(0,aa.jsx)("ul",{role:"group",className:"ui-tvc__group",style:{"--ui-tvc-d":Y.depth+1},children:(X||k.current.has(Y.id))&&(Y.kids.length?O(Y.kids):(0,aa.jsx)("li",{role:"none",className:"ui-tvc__empty",style:{"--ui-tvc-d":Y.depth+1},children:l}))})})]},Y.id)});return(0,aa.jsxs)("ul",{ref:p,role:"tree","aria-label":u,"aria-labelledby":d,className:["ui-tvc",g].filter(Boolean).join(" "),"data-guides":c||void 0,onKeyDown:I,children:[(0,aa.jsx)("style",{href:"ui-tree-view-clean",precedence:"default",children:Sw}),O(x)]})}function kw(e){let t=new Map,a=0,i=(n,r,o)=>{let c=[];for(let l of Array.isArray(n)?n:[]){if(!l||l.id==null)continue;let u=String(l.id);if(t.has(u))continue;let d={node:l,id:u,n:a++,depth:r,parent:o,pos:0,size:0,kids:null};t.set(u,d),c.push(d)}return c.forEach((l,u)=>{l.pos=u+1,l.size=c.length,l.kids=Array.isArray(l.node.children)?i(l.node.children,r+1,l.id):null}),c};return{roots:i(e,0,null),byId:t}}var Ew=()=>(0,aa.jsx)("svg",{width:"12",height:"12",viewBox:"0 0 24 24",fill:"none","aria-hidden":"true",children:(0,aa.jsx)("path",{d:"M9 6c0 0 6 4.42 6 6s-6 6-6 6",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round"})}),Sw=`
/* Colors and motion as variables \u2013 override them on .ui-tvc (see Theming in the docs) */
.ui-tvc {
  --ui-tvc-ink: var(--aui-ink, rgba(0, 0, 0, 0.88));
  --ui-tvc-icon: var(--aui-muted, rgba(0, 0, 0, 0.447));
  --ui-tvc-meta: var(--aui-muted, rgba(0, 0, 0, 0.45));
  --ui-tvc-faint: var(--aui-placeholder, rgba(0, 0, 0, 0.27));
  --ui-tvc-wash: rgba(0, 0, 0, 0.03);
  --ui-tvc-fill: rgba(0, 0, 0, 0.06);
  --ui-tvc-guide: rgba(0, 0, 0, 0.07);
  --ui-tvc-guide-on: rgba(0, 0, 0, 0.2);
  --ui-tvc-focus: var(--aui-focus, rgba(0, 96, 226, 0.7));
  --ui-tvc-ease: var(--aui-ease, cubic-bezier(0.25, 0.9, 0.3, 1));
  /* Sizes: 28px rows, 16px per level */
  --ui-tvc-h: 28px;
  --ui-tvc-pad: 6px;
  --ui-tvc-indent: 16px;
  --ui-tvc-chev: 16px;
  --ui-tvc-r: var(--aui-radius, 6px);

  display: block;
  box-sizing: border-box;
  min-width: 0;
  margin: 0;
  padding: 0;
  list-style: none;
  font-family: var(--aui-font, "Inter", "InterVariable", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif);
  font-size: 13px;
  font-weight: 400;
  line-height: 20px;
  color: var(--ui-tvc-ink);
  -webkit-font-smoothing: antialiased;
}
.ui-tvc *, .ui-tvc *::before, .ui-tvc *::after { box-sizing: border-box; }
.ui-tvc__group { position: relative; min-height: 0; margin: 0; padding: 0; list-style: none; overflow: hidden; }
.ui-tvc__item { display: block; margin: 0; padding: 0; }

/* A row: chevron, glyph, name, meta \u2013 one fixed height; deeper levels indent (at most to 45% of the width) */
.ui-tvc__row {
  display: flex;
  align-items: center;
  gap: 4px;
  height: var(--ui-tvc-h);
  padding-inline: calc(var(--ui-tvc-pad) + min(var(--ui-tvc-d, 0) * var(--ui-tvc-indent), 45%)) var(--ui-tvc-pad);
  overflow: hidden;
  border-radius: var(--ui-tvc-r);
  cursor: pointer;
  -webkit-user-select: none;
  user-select: none;
  -webkit-tap-highlight-color: transparent;
  transition: background-color 90ms ease;
}
.ui-tvc__item[aria-selected="true"] > .ui-tvc__row { background: var(--ui-tvc-fill); }
@media (hover: hover) {
  .ui-tvc__item:not([aria-selected="true"]):not([aria-disabled="true"]) > .ui-tvc__row:hover { background: var(--ui-tvc-wash); }
  .ui-tvc__row:hover .ui-tvc__chev { color: var(--ui-tvc-meta); }
}
.ui-tvc__item[aria-disabled="true"] > .ui-tvc__row { opacity: 0.4; cursor: not-allowed; }

/* The ring sits on the row, inside it \u2013 never around the open branch below */
.ui-tvc__item:focus { outline: none; }
.ui-tvc__item:focus-visible > .ui-tvc__row { outline: 2px solid var(--ui-tvc-focus); outline-offset: -2px; }

.ui-tvc__chev {
  display: grid;
  flex: none;
  place-items: center;
  width: var(--ui-tvc-chev);
  height: var(--ui-tvc-chev);
  color: var(--ui-tvc-faint);
  transition: transform 200ms var(--ui-tvc-ease), color 90ms ease;
}
.ui-tvc__chev svg { display: block; }
.ui-tvc__chev:dir(rtl) svg { transform: scaleX(-1); }
.ui-tvc__item[aria-expanded="true"] > .ui-tvc__row > .ui-tvc__chev { transform: rotate(90deg); }
.ui-tvc__item[aria-expanded="true"] > .ui-tvc__row > .ui-tvc__chev:dir(rtl) { transform: rotate(-90deg); }

.ui-tvc__icon { display: grid; flex: none; place-items: center; width: 16px; height: 16px; margin-inline-end: 4px; overflow: hidden; color: var(--ui-tvc-icon); }
.ui-tvc__icon svg, .ui-tvc__icon img { display: block; width: 100%; height: 100%; object-fit: contain; }
.ui-tvc__item[aria-selected="true"] > .ui-tvc__row .ui-tvc__icon { color: var(--ui-tvc-ink); }

/* Long names end in \u2026 \u2013 the full name on hover */
.ui-tvc__label { flex: 1 1 auto; min-width: 0; overflow: hidden; white-space: nowrap; text-overflow: ellipsis; }
.ui-tvc__meta {
  flex: none;
  max-width: 45%;
  margin-inline-start: 8px;
  overflow: hidden;
  white-space: nowrap;
  text-overflow: ellipsis;
  font-size: 12px;
  line-height: 16px;
  color: var(--ui-tvc-meta);
  font-variant-numeric: tabular-nums;
}

/* A branch grows and shrinks in height; closed, its rows are hidden from the keyboard and screen readers too */
.ui-tvc__fold {
  display: grid;
  grid-template-rows: 0fr;
  visibility: hidden;
  transition: grid-template-rows 220ms var(--ui-tvc-ease), visibility 0s linear 220ms;
}
.ui-tvc__fold[data-open] { grid-template-rows: 1fr; visibility: visible; transition: grid-template-rows 220ms var(--ui-tvc-ease), visibility 0s; }

/* Guides: a thin line under each open branch's chevron \u2013 darker where the selected row is */
.ui-tvc[data-guides] .ui-tvc__group::before {
  content: "";
  position: absolute;
  top: 2px;
  bottom: 2px;
  inset-inline-start: calc(var(--ui-tvc-pad) + min((var(--ui-tvc-d) - 1) * var(--ui-tvc-indent), 45%) + var(--ui-tvc-chev) / 2 - 0.5px);
  width: 1px;
  background: var(--ui-tvc-guide);
  pointer-events: none;
  transition: background-color 160ms ease;
}
.ui-tvc[data-guides] .ui-tvc__group:has(> .ui-tvc__item[aria-selected="true"])::before { background: var(--ui-tvc-guide-on); }

.ui-tvc__empty {
  display: flex;
  align-items: center;
  height: var(--ui-tvc-h);
  padding-inline: calc(var(--ui-tvc-pad) + min(var(--ui-tvc-d, 0) * var(--ui-tvc-indent), 45%) + var(--ui-tvc-chev) + 4px) var(--ui-tvc-pad);
  font-size: 12px;
  color: var(--ui-tvc-faint);
  white-space: nowrap;
}

/* Touch screens: rows at least 36px tall */
@media (pointer: coarse) {
  .ui-tvc { --ui-tvc-h: 36px; --ui-tvc-indent: 18px; }
}
@media (prefers-reduced-motion: reduce) {
  .ui-tvc__row, .ui-tvc__chev, .ui-tvc__fold, .ui-tvc__fold[data-open], .ui-tvc[data-guides] .ui-tvc__group::before { transition: none; }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-tvc {
  --ui-tvc-ink: var(--aui-ink, rgba(255, 255, 255, 0.9));
  --ui-tvc-icon: var(--aui-muted, rgba(255, 255, 255, 0.46));
  --ui-tvc-meta: var(--aui-muted, rgba(255, 255, 255, 0.45));
  --ui-tvc-faint: var(--aui-placeholder, rgba(255, 255, 255, 0.28));
  --ui-tvc-wash: rgba(255, 255, 255, 0.04);
  --ui-tvc-fill: rgba(255, 255, 255, 0.08);
  --ui-tvc-guide: rgba(255, 255, 255, 0.08);
  --ui-tvc-guide-on: rgba(255, 255, 255, 0.24);
  --ui-tvc-focus: var(--aui-focus, rgba(77, 141, 255, 0.8));
}
`;var Gg=N(D(),1);function rd(){return(0,Gg.jsx)(Vg,{"aria-label":"Folder tim",defaultExpanded:["ops"],items:[{id:"ops",label:"Operasional",children:[{id:"tickets",label:"Tiket"},{id:"reports",label:"Laporan"}]}]})}var T1=N(w1(),1),N1=N(D(),1),k1={avatar:Hs,badge:Os,breadcrumb:Bs,button:qs,card:js,"change-summary":Ys,checkbox:Ks,"code-block":Gs,"color-picker":Ps,"comment-thread":Qs,"context-menu":Ws,"date-picker":tu,"decision-inbox":au,dialog:ou,"dropdown-menu":cu,"email-draft":lu,"empty-state":uu,"filter-menu":du,"form-field":fu,"hover-card":mu,"icon-button":hu,kbd:bu,"message-actions":_u,"notification-stack":yu,"number-input":Eu,"otp-input":Tu,pagination:Nu,popover:zu,"profile-menu":Ru,"progress-tracker":Au,rating:Du,"reaction-bar":Hu,resizable:Uu,"scroll-area":qu,"segmented-control":ju,select:Yu,separator:Ku,skeleton:Vu,"smart-recommendation":Xu,spinner:$u,switch:Zu,"tag-input":Pu,"text-area":Qu,"text-field":Iu,"thinking-loader":Wu,"time-picker":Fu,"tips-panel":ed,"toggle-group":td,"tool-call-card":ad,tooltip:nd,"tree-view":rd},qf=new URLSearchParams(location.search),E1=qf.get("id");document.documentElement.classList.toggle("dark",qf.get("theme")==="dark");document.documentElement.dataset.theme=qf.get("theme")==="dark"?"dark":"light";var S1=document.getElementById("affect-example");if(Object.hasOwn(k1,E1)){let e=k1[E1];(0,T1.createRoot)(S1).render((0,N1.jsx)(e,{}))}else S1.textContent="Contoh komponen tidak ditemukan.";})();
/*! For license information please see affect-preview.bundle.js.LEGAL.txt */
