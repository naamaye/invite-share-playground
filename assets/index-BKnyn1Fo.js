var vy=Object.defineProperty;var hy=(e,r,o)=>r in e?vy(e,r,{enumerable:!0,configurable:!0,writable:!0,value:o}):e[r]=o;var El=(e,r,o)=>hy(e,typeof r!="symbol"?r+"":r,o);function gy(e,r){for(var o=0;o<r.length;o++){const i=r[o];if(typeof i!="string"&&!Array.isArray(i)){for(const c in i)if(c!=="default"&&!(c in e)){const s=Object.getOwnPropertyDescriptor(i,c);s&&Object.defineProperty(e,c,s.get?s:{enumerable:!0,get:()=>i[c]})}}}return Object.freeze(Object.defineProperty(e,Symbol.toStringTag,{value:"Module"}))}(function(){const r=document.createElement("link").relList;if(r&&r.supports&&r.supports("modulepreload"))return;for(const c of document.querySelectorAll('link[rel="modulepreload"]'))i(c);new MutationObserver(c=>{for(const s of c)if(s.type==="childList")for(const d of s.addedNodes)d.tagName==="LINK"&&d.rel==="modulepreload"&&i(d)}).observe(document,{childList:!0,subtree:!0});function o(c){const s={};return c.integrity&&(s.integrity=c.integrity),c.referrerPolicy&&(s.referrerPolicy=c.referrerPolicy),c.crossOrigin==="use-credentials"?s.credentials="include":c.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(c){if(c.ep)return;c.ep=!0;const s=o(c);fetch(c.href,s)}})();function Es(e){return e&&e.__esModule&&Object.prototype.hasOwnProperty.call(e,"default")?e.default:e}var fd={exports:{}},Sl={},pd={exports:{}},ln={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Rv;function by(){if(Rv)return ln;Rv=1;var e=Symbol.for("react.element"),r=Symbol.for("react.portal"),o=Symbol.for("react.fragment"),i=Symbol.for("react.strict_mode"),c=Symbol.for("react.profiler"),s=Symbol.for("react.provider"),d=Symbol.for("react.context"),f=Symbol.for("react.forward_ref"),v=Symbol.for("react.suspense"),h=Symbol.for("react.memo"),g=Symbol.for("react.lazy"),b=Symbol.iterator;function _(S){return S===null||typeof S!="object"?null:(S=b&&S[b]||S["@@iterator"],typeof S=="function"?S:null)}var C={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},T=Object.assign,E={};function w(S,M,Y){this.props=S,this.context=M,this.refs=E,this.updater=Y||C}w.prototype.isReactComponent={},w.prototype.setState=function(S,M){if(typeof S!="object"&&typeof S!="function"&&S!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,S,M,"setState")},w.prototype.forceUpdate=function(S){this.updater.enqueueForceUpdate(this,S,"forceUpdate")};function O(){}O.prototype=w.prototype;function P(S,M,Y){this.props=S,this.context=M,this.refs=E,this.updater=Y||C}var A=P.prototype=new O;A.constructor=P,T(A,w.prototype),A.isPureReactComponent=!0;var j=Array.isArray,N=Object.prototype.hasOwnProperty,D={current:null},J={key:!0,ref:!0,__self:!0,__source:!0};function B(S,M,Y){var U,oe={},V=null,Z=null;if(M!=null)for(U in M.ref!==void 0&&(Z=M.ref),M.key!==void 0&&(V=""+M.key),M)N.call(M,U)&&!J.hasOwnProperty(U)&&(oe[U]=M[U]);var me=arguments.length-2;if(me===1)oe.children=Y;else if(1<me){for(var ce=Array(me),ke=0;ke<me;ke++)ce[ke]=arguments[ke+2];oe.children=ce}if(S&&S.defaultProps)for(U in me=S.defaultProps,me)oe[U]===void 0&&(oe[U]=me[U]);return{$$typeof:e,type:S,key:V,ref:Z,props:oe,_owner:D.current}}function Q(S,M){return{$$typeof:e,type:S.type,key:M,ref:S.ref,props:S.props,_owner:S._owner}}function K(S){return typeof S=="object"&&S!==null&&S.$$typeof===e}function z(S){var M={"=":"=0",":":"=2"};return"$"+S.replace(/[=:]/g,function(Y){return M[Y]})}var re=/\/+/g;function F(S,M){return typeof S=="object"&&S!==null&&S.key!=null?z(""+S.key):M.toString(36)}function H(S,M,Y,U,oe){var V=typeof S;(V==="undefined"||V==="boolean")&&(S=null);var Z=!1;if(S===null)Z=!0;else switch(V){case"string":case"number":Z=!0;break;case"object":switch(S.$$typeof){case e:case r:Z=!0}}if(Z)return Z=S,oe=oe(Z),S=U===""?"."+F(Z,0):U,j(oe)?(Y="",S!=null&&(Y=S.replace(re,"$&/")+"/"),H(oe,M,Y,"",function(ke){return ke})):oe!=null&&(K(oe)&&(oe=Q(oe,Y+(!oe.key||Z&&Z.key===oe.key?"":(""+oe.key).replace(re,"$&/")+"/")+S)),M.push(oe)),1;if(Z=0,U=U===""?".":U+":",j(S))for(var me=0;me<S.length;me++){V=S[me];var ce=U+F(V,me);Z+=H(V,M,Y,ce,oe)}else if(ce=_(S),typeof ce=="function")for(S=ce.call(S),me=0;!(V=S.next()).done;)V=V.value,ce=U+F(V,me++),Z+=H(V,M,Y,ce,oe);else if(V==="object")throw M=String(S),Error("Objects are not valid as a React child (found: "+(M==="[object Object]"?"object with keys {"+Object.keys(S).join(", ")+"}":M)+"). If you meant to render a collection of children, use an array instead.");return Z}function fe(S,M,Y){if(S==null)return S;var U=[],oe=0;return H(S,U,"","",function(V){return M.call(Y,V,oe++)}),U}function ne(S){if(S._status===-1){var M=S._result;M=M(),M.then(function(Y){(S._status===0||S._status===-1)&&(S._status=1,S._result=Y)},function(Y){(S._status===0||S._status===-1)&&(S._status=2,S._result=Y)}),S._status===-1&&(S._status=0,S._result=M)}if(S._status===1)return S._result.default;throw S._result}var ee={current:null},I={transition:null},$={ReactCurrentDispatcher:ee,ReactCurrentBatchConfig:I,ReactCurrentOwner:D};function q(){throw Error("act(...) is not supported in production builds of React.")}return ln.Children={map:fe,forEach:function(S,M,Y){fe(S,function(){M.apply(this,arguments)},Y)},count:function(S){var M=0;return fe(S,function(){M++}),M},toArray:function(S){return fe(S,function(M){return M})||[]},only:function(S){if(!K(S))throw Error("React.Children.only expected to receive a single React element child.");return S}},ln.Component=w,ln.Fragment=o,ln.Profiler=c,ln.PureComponent=P,ln.StrictMode=i,ln.Suspense=v,ln.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=$,ln.act=q,ln.cloneElement=function(S,M,Y){if(S==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+S+".");var U=T({},S.props),oe=S.key,V=S.ref,Z=S._owner;if(M!=null){if(M.ref!==void 0&&(V=M.ref,Z=D.current),M.key!==void 0&&(oe=""+M.key),S.type&&S.type.defaultProps)var me=S.type.defaultProps;for(ce in M)N.call(M,ce)&&!J.hasOwnProperty(ce)&&(U[ce]=M[ce]===void 0&&me!==void 0?me[ce]:M[ce])}var ce=arguments.length-2;if(ce===1)U.children=Y;else if(1<ce){me=Array(ce);for(var ke=0;ke<ce;ke++)me[ke]=arguments[ke+2];U.children=me}return{$$typeof:e,type:S.type,key:oe,ref:V,props:U,_owner:Z}},ln.createContext=function(S){return S={$$typeof:d,_currentValue:S,_currentValue2:S,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},S.Provider={$$typeof:s,_context:S},S.Consumer=S},ln.createElement=B,ln.createFactory=function(S){var M=B.bind(null,S);return M.type=S,M},ln.createRef=function(){return{current:null}},ln.forwardRef=function(S){return{$$typeof:f,render:S}},ln.isValidElement=K,ln.lazy=function(S){return{$$typeof:g,_payload:{_status:-1,_result:S},_init:ne}},ln.memo=function(S,M){return{$$typeof:h,type:S,compare:M===void 0?null:M}},ln.startTransition=function(S){var M=I.transition;I.transition={};try{S()}finally{I.transition=M}},ln.unstable_act=q,ln.useCallback=function(S,M){return ee.current.useCallback(S,M)},ln.useContext=function(S){return ee.current.useContext(S)},ln.useDebugValue=function(){},ln.useDeferredValue=function(S){return ee.current.useDeferredValue(S)},ln.useEffect=function(S,M){return ee.current.useEffect(S,M)},ln.useId=function(){return ee.current.useId()},ln.useImperativeHandle=function(S,M,Y){return ee.current.useImperativeHandle(S,M,Y)},ln.useInsertionEffect=function(S,M){return ee.current.useInsertionEffect(S,M)},ln.useLayoutEffect=function(S,M){return ee.current.useLayoutEffect(S,M)},ln.useMemo=function(S,M){return ee.current.useMemo(S,M)},ln.useReducer=function(S,M,Y){return ee.current.useReducer(S,M,Y)},ln.useRef=function(S){return ee.current.useRef(S)},ln.useState=function(S){return ee.current.useState(S)},ln.useSyncExternalStore=function(S,M,Y){return ee.current.useSyncExternalStore(S,M,Y)},ln.useTransition=function(){return ee.current.useTransition()},ln.version="18.3.1",ln}var Pv;function hf(){return Pv||(Pv=1,pd.exports=by()),pd.exports}/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Mv;function yy(){if(Mv)return Sl;Mv=1;var e=hf(),r=Symbol.for("react.element"),o=Symbol.for("react.fragment"),i=Object.prototype.hasOwnProperty,c=e.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,s={key:!0,ref:!0,__self:!0,__source:!0};function d(f,v,h){var g,b={},_=null,C=null;h!==void 0&&(_=""+h),v.key!==void 0&&(_=""+v.key),v.ref!==void 0&&(C=v.ref);for(g in v)i.call(v,g)&&!s.hasOwnProperty(g)&&(b[g]=v[g]);if(f&&f.defaultProps)for(g in v=f.defaultProps,v)b[g]===void 0&&(b[g]=v[g]);return{$$typeof:r,type:f,key:_,ref:C,props:b,_owner:c.current}}return Sl.Fragment=o,Sl.jsx=d,Sl.jsxs=d,Sl}var Dv;function _y(){return Dv||(Dv=1,fd.exports=yy()),fd.exports}var L=_y(),p=hf();const x=Es(p),T0=gy({__proto__:null,default:x},[p]);var $c={},md={exports:{}},cr={},vd={exports:{}},hd={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Bv;function xy(){return Bv||(Bv=1,(function(e){function r(I,$){var q=I.length;I.push($);e:for(;0<q;){var S=q-1>>>1,M=I[S];if(0<c(M,$))I[S]=$,I[q]=M,q=S;else break e}}function o(I){return I.length===0?null:I[0]}function i(I){if(I.length===0)return null;var $=I[0],q=I.pop();if(q!==$){I[0]=q;e:for(var S=0,M=I.length,Y=M>>>1;S<Y;){var U=2*(S+1)-1,oe=I[U],V=U+1,Z=I[V];if(0>c(oe,q))V<M&&0>c(Z,oe)?(I[S]=Z,I[V]=q,S=V):(I[S]=oe,I[U]=q,S=U);else if(V<M&&0>c(Z,q))I[S]=Z,I[V]=q,S=V;else break e}}return $}function c(I,$){var q=I.sortIndex-$.sortIndex;return q!==0?q:I.id-$.id}if(typeof performance=="object"&&typeof performance.now=="function"){var s=performance;e.unstable_now=function(){return s.now()}}else{var d=Date,f=d.now();e.unstable_now=function(){return d.now()-f}}var v=[],h=[],g=1,b=null,_=3,C=!1,T=!1,E=!1,w=typeof setTimeout=="function"?setTimeout:null,O=typeof clearTimeout=="function"?clearTimeout:null,P=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function A(I){for(var $=o(h);$!==null;){if($.callback===null)i(h);else if($.startTime<=I)i(h),$.sortIndex=$.expirationTime,r(v,$);else break;$=o(h)}}function j(I){if(E=!1,A(I),!T)if(o(v)!==null)T=!0,ne(N);else{var $=o(h);$!==null&&ee(j,$.startTime-I)}}function N(I,$){T=!1,E&&(E=!1,O(B),B=-1),C=!0;var q=_;try{for(A($),b=o(v);b!==null&&(!(b.expirationTime>$)||I&&!z());){var S=b.callback;if(typeof S=="function"){b.callback=null,_=b.priorityLevel;var M=S(b.expirationTime<=$);$=e.unstable_now(),typeof M=="function"?b.callback=M:b===o(v)&&i(v),A($)}else i(v);b=o(v)}if(b!==null)var Y=!0;else{var U=o(h);U!==null&&ee(j,U.startTime-$),Y=!1}return Y}finally{b=null,_=q,C=!1}}var D=!1,J=null,B=-1,Q=5,K=-1;function z(){return!(e.unstable_now()-K<Q)}function re(){if(J!==null){var I=e.unstable_now();K=I;var $=!0;try{$=J(!0,I)}finally{$?F():(D=!1,J=null)}}else D=!1}var F;if(typeof P=="function")F=function(){P(re)};else if(typeof MessageChannel<"u"){var H=new MessageChannel,fe=H.port2;H.port1.onmessage=re,F=function(){fe.postMessage(null)}}else F=function(){w(re,0)};function ne(I){J=I,D||(D=!0,F())}function ee(I,$){B=w(function(){I(e.unstable_now())},$)}e.unstable_IdlePriority=5,e.unstable_ImmediatePriority=1,e.unstable_LowPriority=4,e.unstable_NormalPriority=3,e.unstable_Profiling=null,e.unstable_UserBlockingPriority=2,e.unstable_cancelCallback=function(I){I.callback=null},e.unstable_continueExecution=function(){T||C||(T=!0,ne(N))},e.unstable_forceFrameRate=function(I){0>I||125<I?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):Q=0<I?Math.floor(1e3/I):5},e.unstable_getCurrentPriorityLevel=function(){return _},e.unstable_getFirstCallbackNode=function(){return o(v)},e.unstable_next=function(I){switch(_){case 1:case 2:case 3:var $=3;break;default:$=_}var q=_;_=$;try{return I()}finally{_=q}},e.unstable_pauseExecution=function(){},e.unstable_requestPaint=function(){},e.unstable_runWithPriority=function(I,$){switch(I){case 1:case 2:case 3:case 4:case 5:break;default:I=3}var q=_;_=I;try{return $()}finally{_=q}},e.unstable_scheduleCallback=function(I,$,q){var S=e.unstable_now();switch(typeof q=="object"&&q!==null?(q=q.delay,q=typeof q=="number"&&0<q?S+q:S):q=S,I){case 1:var M=-1;break;case 2:M=250;break;case 5:M=1073741823;break;case 4:M=1e4;break;default:M=5e3}return M=q+M,I={id:g++,callback:$,priorityLevel:I,startTime:q,expirationTime:M,sortIndex:-1},q>S?(I.sortIndex=q,r(h,I),o(v)===null&&I===o(h)&&(E?(O(B),B=-1):E=!0,ee(j,q-S))):(I.sortIndex=M,r(v,I),T||C||(T=!0,ne(N))),I},e.unstable_shouldYield=z,e.unstable_wrapCallback=function(I){var $=_;return function(){var q=_;_=$;try{return I.apply(this,arguments)}finally{_=q}}}})(hd)),hd}var jv;function ky(){return jv||(jv=1,vd.exports=xy()),vd.exports}/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Fv;function wy(){if(Fv)return cr;Fv=1;var e=hf(),r=ky();function o(n){for(var t="https://reactjs.org/docs/error-decoder.html?invariant="+n,a=1;a<arguments.length;a++)t+="&args[]="+encodeURIComponent(arguments[a]);return"Minified React error #"+n+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var i=new Set,c={};function s(n,t){d(n,t),d(n+"Capture",t)}function d(n,t){for(c[n]=t,n=0;n<t.length;n++)i.add(t[n])}var f=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),v=Object.prototype.hasOwnProperty,h=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,g={},b={};function _(n){return v.call(b,n)?!0:v.call(g,n)?!1:h.test(n)?b[n]=!0:(g[n]=!0,!1)}function C(n,t,a,l){if(a!==null&&a.type===0)return!1;switch(typeof t){case"function":case"symbol":return!0;case"boolean":return l?!1:a!==null?!a.acceptsBooleans:(n=n.toLowerCase().slice(0,5),n!=="data-"&&n!=="aria-");default:return!1}}function T(n,t,a,l){if(t===null||typeof t>"u"||C(n,t,a,l))return!0;if(l)return!1;if(a!==null)switch(a.type){case 3:return!t;case 4:return t===!1;case 5:return isNaN(t);case 6:return isNaN(t)||1>t}return!1}function E(n,t,a,l,u,m,y){this.acceptsBooleans=t===2||t===3||t===4,this.attributeName=l,this.attributeNamespace=u,this.mustUseProperty=a,this.propertyName=n,this.type=t,this.sanitizeURL=m,this.removeEmptyString=y}var w={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(n){w[n]=new E(n,0,!1,n,null,!1,!1)}),[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(n){var t=n[0];w[t]=new E(t,1,!1,n[1],null,!1,!1)}),["contentEditable","draggable","spellCheck","value"].forEach(function(n){w[n]=new E(n,2,!1,n.toLowerCase(),null,!1,!1)}),["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(n){w[n]=new E(n,2,!1,n,null,!1,!1)}),"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(n){w[n]=new E(n,3,!1,n.toLowerCase(),null,!1,!1)}),["checked","multiple","muted","selected"].forEach(function(n){w[n]=new E(n,3,!0,n,null,!1,!1)}),["capture","download"].forEach(function(n){w[n]=new E(n,4,!1,n,null,!1,!1)}),["cols","rows","size","span"].forEach(function(n){w[n]=new E(n,6,!1,n,null,!1,!1)}),["rowSpan","start"].forEach(function(n){w[n]=new E(n,5,!1,n.toLowerCase(),null,!1,!1)});var O=/[\-:]([a-z])/g;function P(n){return n[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(n){var t=n.replace(O,P);w[t]=new E(t,1,!1,n,null,!1,!1)}),"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(n){var t=n.replace(O,P);w[t]=new E(t,1,!1,n,"http://www.w3.org/1999/xlink",!1,!1)}),["xml:base","xml:lang","xml:space"].forEach(function(n){var t=n.replace(O,P);w[t]=new E(t,1,!1,n,"http://www.w3.org/XML/1998/namespace",!1,!1)}),["tabIndex","crossOrigin"].forEach(function(n){w[n]=new E(n,1,!1,n.toLowerCase(),null,!1,!1)}),w.xlinkHref=new E("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1),["src","href","action","formAction"].forEach(function(n){w[n]=new E(n,1,!1,n.toLowerCase(),null,!0,!0)});function A(n,t,a,l){var u=w.hasOwnProperty(t)?w[t]:null;(u!==null?u.type!==0:l||!(2<t.length)||t[0]!=="o"&&t[0]!=="O"||t[1]!=="n"&&t[1]!=="N")&&(T(t,a,u,l)&&(a=null),l||u===null?_(t)&&(a===null?n.removeAttribute(t):n.setAttribute(t,""+a)):u.mustUseProperty?n[u.propertyName]=a===null?u.type===3?!1:"":a:(t=u.attributeName,l=u.attributeNamespace,a===null?n.removeAttribute(t):(u=u.type,a=u===3||u===4&&a===!0?"":""+a,l?n.setAttributeNS(l,t,a):n.setAttribute(t,a))))}var j=e.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,N=Symbol.for("react.element"),D=Symbol.for("react.portal"),J=Symbol.for("react.fragment"),B=Symbol.for("react.strict_mode"),Q=Symbol.for("react.profiler"),K=Symbol.for("react.provider"),z=Symbol.for("react.context"),re=Symbol.for("react.forward_ref"),F=Symbol.for("react.suspense"),H=Symbol.for("react.suspense_list"),fe=Symbol.for("react.memo"),ne=Symbol.for("react.lazy"),ee=Symbol.for("react.offscreen"),I=Symbol.iterator;function $(n){return n===null||typeof n!="object"?null:(n=I&&n[I]||n["@@iterator"],typeof n=="function"?n:null)}var q=Object.assign,S;function M(n){if(S===void 0)try{throw Error()}catch(a){var t=a.stack.trim().match(/\n( *(at )?)/);S=t&&t[1]||""}return`
`+S+n}var Y=!1;function U(n,t){if(!n||Y)return"";Y=!0;var a=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(t)if(t=function(){throw Error()},Object.defineProperty(t.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(t,[])}catch(se){var l=se}Reflect.construct(n,[],t)}else{try{t.call()}catch(se){l=se}n.call(t.prototype)}else{try{throw Error()}catch(se){l=se}n()}}catch(se){if(se&&l&&typeof se.stack=="string"){for(var u=se.stack.split(`
`),m=l.stack.split(`
`),y=u.length-1,R=m.length-1;1<=y&&0<=R&&u[y]!==m[R];)R--;for(;1<=y&&0<=R;y--,R--)if(u[y]!==m[R]){if(y!==1||R!==1)do if(y--,R--,0>R||u[y]!==m[R]){var W=`
`+u[y].replace(" at new "," at ");return n.displayName&&W.includes("<anonymous>")&&(W=W.replace("<anonymous>",n.displayName)),W}while(1<=y&&0<=R);break}}}finally{Y=!1,Error.prepareStackTrace=a}return(n=n?n.displayName||n.name:"")?M(n):""}function oe(n){switch(n.tag){case 5:return M(n.type);case 16:return M("Lazy");case 13:return M("Suspense");case 19:return M("SuspenseList");case 0:case 2:case 15:return n=U(n.type,!1),n;case 11:return n=U(n.type.render,!1),n;case 1:return n=U(n.type,!0),n;default:return""}}function V(n){if(n==null)return null;if(typeof n=="function")return n.displayName||n.name||null;if(typeof n=="string")return n;switch(n){case J:return"Fragment";case D:return"Portal";case Q:return"Profiler";case B:return"StrictMode";case F:return"Suspense";case H:return"SuspenseList"}if(typeof n=="object")switch(n.$$typeof){case z:return(n.displayName||"Context")+".Consumer";case K:return(n._context.displayName||"Context")+".Provider";case re:var t=n.render;return n=n.displayName,n||(n=t.displayName||t.name||"",n=n!==""?"ForwardRef("+n+")":"ForwardRef"),n;case fe:return t=n.displayName||null,t!==null?t:V(n.type)||"Memo";case ne:t=n._payload,n=n._init;try{return V(n(t))}catch{}}return null}function Z(n){var t=n.type;switch(n.tag){case 24:return"Cache";case 9:return(t.displayName||"Context")+".Consumer";case 10:return(t._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return n=t.render,n=n.displayName||n.name||"",t.displayName||(n!==""?"ForwardRef("+n+")":"ForwardRef");case 7:return"Fragment";case 5:return t;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return V(t);case 8:return t===B?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof t=="function")return t.displayName||t.name||null;if(typeof t=="string")return t}return null}function me(n){switch(typeof n){case"boolean":case"number":case"string":case"undefined":return n;case"object":return n;default:return""}}function ce(n){var t=n.type;return(n=n.nodeName)&&n.toLowerCase()==="input"&&(t==="checkbox"||t==="radio")}function ke(n){var t=ce(n)?"checked":"value",a=Object.getOwnPropertyDescriptor(n.constructor.prototype,t),l=""+n[t];if(!n.hasOwnProperty(t)&&typeof a<"u"&&typeof a.get=="function"&&typeof a.set=="function"){var u=a.get,m=a.set;return Object.defineProperty(n,t,{configurable:!0,get:function(){return u.call(this)},set:function(y){l=""+y,m.call(this,y)}}),Object.defineProperty(n,t,{enumerable:a.enumerable}),{getValue:function(){return l},setValue:function(y){l=""+y},stopTracking:function(){n._valueTracker=null,delete n[t]}}}}function Ee(n){n._valueTracker||(n._valueTracker=ke(n))}function Fe(n){if(!n)return!1;var t=n._valueTracker;if(!t)return!0;var a=t.getValue(),l="";return n&&(l=ce(n)?n.checked?"true":"false":n.value),n=l,n!==a?(t.setValue(n),!0):!1}function Ae(n){if(n=n||(typeof document<"u"?document:void 0),typeof n>"u")return null;try{return n.activeElement||n.body}catch{return n.body}}function tn(n,t){var a=t.checked;return q({},t,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:a??n._wrapperState.initialChecked})}function rn(n,t){var a=t.defaultValue==null?"":t.defaultValue,l=t.checked!=null?t.checked:t.defaultChecked;a=me(t.value!=null?t.value:a),n._wrapperState={initialChecked:l,initialValue:a,controlled:t.type==="checkbox"||t.type==="radio"?t.checked!=null:t.value!=null}}function nn(n,t){t=t.checked,t!=null&&A(n,"checked",t,!1)}function Qe(n,t){nn(n,t);var a=me(t.value),l=t.type;if(a!=null)l==="number"?(a===0&&n.value===""||n.value!=a)&&(n.value=""+a):n.value!==""+a&&(n.value=""+a);else if(l==="submit"||l==="reset"){n.removeAttribute("value");return}t.hasOwnProperty("value")?Oe(n,t.type,a):t.hasOwnProperty("defaultValue")&&Oe(n,t.type,me(t.defaultValue)),t.checked==null&&t.defaultChecked!=null&&(n.defaultChecked=!!t.defaultChecked)}function an(n,t,a){if(t.hasOwnProperty("value")||t.hasOwnProperty("defaultValue")){var l=t.type;if(!(l!=="submit"&&l!=="reset"||t.value!==void 0&&t.value!==null))return;t=""+n._wrapperState.initialValue,a||t===n.value||(n.value=t),n.defaultValue=t}a=n.name,a!==""&&(n.name=""),n.defaultChecked=!!n._wrapperState.initialChecked,a!==""&&(n.name=a)}function Oe(n,t,a){(t!=="number"||Ae(n.ownerDocument)!==n)&&(a==null?n.defaultValue=""+n._wrapperState.initialValue:n.defaultValue!==""+a&&(n.defaultValue=""+a))}var Pe=Array.isArray;function Ce(n,t,a,l){if(n=n.options,t){t={};for(var u=0;u<a.length;u++)t["$"+a[u]]=!0;for(a=0;a<n.length;a++)u=t.hasOwnProperty("$"+n[a].value),n[a].selected!==u&&(n[a].selected=u),u&&l&&(n[a].defaultSelected=!0)}else{for(a=""+me(a),t=null,u=0;u<n.length;u++){if(n[u].value===a){n[u].selected=!0,l&&(n[u].defaultSelected=!0);return}t!==null||n[u].disabled||(t=n[u])}t!==null&&(t.selected=!0)}}function je(n,t){if(t.dangerouslySetInnerHTML!=null)throw Error(o(91));return q({},t,{value:void 0,defaultValue:void 0,children:""+n._wrapperState.initialValue})}function De(n,t){var a=t.value;if(a==null){if(a=t.children,t=t.defaultValue,a!=null){if(t!=null)throw Error(o(92));if(Pe(a)){if(1<a.length)throw Error(o(93));a=a[0]}t=a}t==null&&(t=""),a=t}n._wrapperState={initialValue:me(a)}}function qe(n,t){var a=me(t.value),l=me(t.defaultValue);a!=null&&(a=""+a,a!==n.value&&(n.value=a),t.defaultValue==null&&n.defaultValue!==a&&(n.defaultValue=a)),l!=null&&(n.defaultValue=""+l)}function cn(n){var t=n.textContent;t===n._wrapperState.initialValue&&t!==""&&t!==null&&(n.value=t)}function sn(n){switch(n){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function ze(n,t){return n==null||n==="http://www.w3.org/1999/xhtml"?sn(t):n==="http://www.w3.org/2000/svg"&&t==="foreignObject"?"http://www.w3.org/1999/xhtml":n}var Xe,fn=(function(n){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(t,a,l,u){MSApp.execUnsafeLocalFunction(function(){return n(t,a,l,u)})}:n})(function(n,t){if(n.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in n)n.innerHTML=t;else{for(Xe=Xe||document.createElement("div"),Xe.innerHTML="<svg>"+t.valueOf().toString()+"</svg>",t=Xe.firstChild;n.firstChild;)n.removeChild(n.firstChild);for(;t.firstChild;)n.appendChild(t.firstChild)}});function Tn(n,t){if(t){var a=n.firstChild;if(a&&a===n.lastChild&&a.nodeType===3){a.nodeValue=t;return}}n.textContent=t}var mn={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},In=["Webkit","ms","Moz","O"];Object.keys(mn).forEach(function(n){In.forEach(function(t){t=t+n.charAt(0).toUpperCase()+n.substring(1),mn[t]=mn[n]})});function wn(n,t,a){return t==null||typeof t=="boolean"||t===""?"":a||typeof t!="number"||t===0||mn.hasOwnProperty(n)&&mn[n]?(""+t).trim():t+"px"}function nt(n,t){n=n.style;for(var a in t)if(t.hasOwnProperty(a)){var l=a.indexOf("--")===0,u=wn(a,t[a],l);a==="float"&&(a="cssFloat"),l?n.setProperty(a,u):n[a]=u}}var qn=q({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function En(n,t){if(t){if(qn[n]&&(t.children!=null||t.dangerouslySetInnerHTML!=null))throw Error(o(137,n));if(t.dangerouslySetInnerHTML!=null){if(t.children!=null)throw Error(o(60));if(typeof t.dangerouslySetInnerHTML!="object"||!("__html"in t.dangerouslySetInnerHTML))throw Error(o(61))}if(t.style!=null&&typeof t.style!="object")throw Error(o(62))}}function xt(n,t){if(n.indexOf("-")===-1)return typeof t.is=="string";switch(n){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Xn=null;function st(n){return n=n.target||n.srcElement||window,n.correspondingUseElement&&(n=n.correspondingUseElement),n.nodeType===3?n.parentNode:n}var vt=null,tt=null,On=null;function kn(n){if(n=ul(n)){if(typeof vt!="function")throw Error(o(280));var t=n.stateNode;t&&(t=tc(t),vt(n.stateNode,n.type,t))}}function vn(n){tt?On?On.push(n):On=[n]:tt=n}function Mt(){if(tt){var n=tt,t=On;if(On=tt=null,kn(n),t)for(n=0;n<t.length;n++)kn(t[n])}}function ut(n,t){return n(t)}function Tt(){}var bt=!1;function kt(n,t,a){if(bt)return n(t,a);bt=!0;try{return ut(n,t,a)}finally{bt=!1,(tt!==null||On!==null)&&(Tt(),Mt())}}function Un(n,t){var a=n.stateNode;if(a===null)return null;var l=tc(a);if(l===null)return null;a=l[t];e:switch(t){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(l=!l.disabled)||(n=n.type,l=!(n==="button"||n==="input"||n==="select"||n==="textarea")),n=!l;break e;default:n=!1}if(n)return null;if(a&&typeof a!="function")throw Error(o(231,t,typeof a));return a}var kr=!1;if(f)try{var Kt={};Object.defineProperty(Kt,"passive",{get:function(){kr=!0}}),window.addEventListener("test",Kt,Kt),window.removeEventListener("test",Kt,Kt)}catch{kr=!1}function Gt(n,t,a,l,u,m,y,R,W){var se=Array.prototype.slice.call(arguments,3);try{t.apply(a,se)}catch(be){this.onError(be)}}var Dt=!1,Hn=null,Ln=!1,rt=null,Dn={onError:function(n){Dt=!0,Hn=n}};function dr(n,t,a,l,u,m,y,R,W){Dt=!1,Hn=null,Gt.apply(Dn,arguments)}function Bt(n,t,a,l,u,m,y,R,W){if(dr.apply(this,arguments),Dt){if(Dt){var se=Hn;Dt=!1,Hn=null}else throw Error(o(198));Ln||(Ln=!0,rt=se)}}function de(n){var t=n,a=n;if(n.alternate)for(;t.return;)t=t.return;else{n=t;do t=n,(t.flags&4098)!==0&&(a=t.return),n=t.return;while(n)}return t.tag===3?a:null}function Te(n){if(n.tag===13){var t=n.memoizedState;if(t===null&&(n=n.alternate,n!==null&&(t=n.memoizedState)),t!==null)return t.dehydrated}return null}function un(n){if(de(n)!==n)throw Error(o(188))}function Sn(n){var t=n.alternate;if(!t){if(t=de(n),t===null)throw Error(o(188));return t!==n?null:n}for(var a=n,l=t;;){var u=a.return;if(u===null)break;var m=u.alternate;if(m===null){if(l=u.return,l!==null){a=l;continue}break}if(u.child===m.child){for(m=u.child;m;){if(m===a)return un(u),n;if(m===l)return un(u),t;m=m.sibling}throw Error(o(188))}if(a.return!==l.return)a=u,l=m;else{for(var y=!1,R=u.child;R;){if(R===a){y=!0,a=u,l=m;break}if(R===l){y=!0,l=u,a=m;break}R=R.sibling}if(!y){for(R=m.child;R;){if(R===a){y=!0,a=m,l=u;break}if(R===l){y=!0,l=m,a=u;break}R=R.sibling}if(!y)throw Error(o(189))}}if(a.alternate!==l)throw Error(o(190))}if(a.tag!==3)throw Error(o(188));return a.stateNode.current===a?n:t}function Bn(n){return n=Sn(n),n!==null?Jr(n):null}function Jr(n){if(n.tag===5||n.tag===6)return n;for(n=n.child;n!==null;){var t=Jr(n);if(t!==null)return t;n=n.sibling}return null}var Br=r.unstable_scheduleCallback,jt=r.unstable_cancelCallback,eo=r.unstable_shouldYield,xo=r.unstable_requestPaint,He=r.unstable_now,qt=r.unstable_getCurrentPriorityLevel,fr=r.unstable_ImmediatePriority,wr=r.unstable_UserBlockingPriority,Jt=r.unstable_NormalPriority,er=r.unstable_LowPriority,Je=r.unstable_IdlePriority,jr=null,Xt=null;function la(n){if(Xt&&typeof Xt.onCommitFiberRoot=="function")try{Xt.onCommitFiberRoot(jr,n,void 0,(n.current.flags&128)===128)}catch{}}var Ft=Math.clz32?Math.clz32:yi,ca=Math.log,pr=Math.LN2;function yi(n){return n>>>=0,n===0?32:31-(ca(n)/pr|0)|0}var ko=64,mr=4194304;function vr(n){switch(n&-n){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return n&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return n}}function no(n,t){var a=n.pendingLanes;if(a===0)return 0;var l=0,u=n.suspendedLanes,m=n.pingedLanes,y=a&268435455;if(y!==0){var R=y&~u;R!==0?l=vr(R):(m&=y,m!==0&&(l=vr(m)))}else y=a&~u,y!==0?l=vr(y):m!==0&&(l=vr(m));if(l===0)return 0;if(t!==0&&t!==l&&(t&u)===0&&(u=l&-l,m=t&-t,u>=m||u===16&&(m&4194240)!==0))return t;if((l&4)!==0&&(l|=a&16),t=n.entangledLanes,t!==0)for(n=n.entanglements,t&=l;0<t;)a=31-Ft(t),u=1<<a,l|=n[a],t&=~u;return l}function _i(n,t){switch(n){case 1:case 2:case 4:return t+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function xi(n,t){for(var a=n.suspendedLanes,l=n.pingedLanes,u=n.expirationTimes,m=n.pendingLanes;0<m;){var y=31-Ft(m),R=1<<y,W=u[y];W===-1?((R&a)===0||(R&l)!==0)&&(u[y]=_i(R,t)):W<=t&&(n.expiredLanes|=R),m&=~R}}function ki(n){return n=n.pendingLanes&-1073741825,n!==0?n:n&1073741824?1073741824:0}function wi(){var n=ko;return ko<<=1,(ko&4194240)===0&&(ko=64),n}function wo(n){for(var t=[],a=0;31>a;a++)t.push(n);return t}function to(n,t,a){n.pendingLanes|=t,t!==536870912&&(n.suspendedLanes=0,n.pingedLanes=0),n=n.eventTimes,t=31-Ft(t),n[t]=a}function Qa(n,t){var a=n.pendingLanes&~t;n.pendingLanes=t,n.suspendedLanes=0,n.pingedLanes=0,n.expiredLanes&=t,n.mutableReadLanes&=t,n.entangledLanes&=t,t=n.entanglements;var l=n.eventTimes;for(n=n.expirationTimes;0<a;){var u=31-Ft(a),m=1<<u;t[u]=0,l[u]=-1,n[u]=-1,a&=~m}}function Ci(n,t){var a=n.entangledLanes|=t;for(n=n.entanglements;a;){var l=31-Ft(a),u=1<<l;u&t|n[l]&t&&(n[l]|=t),a&=~u}}var hn=0;function Ei(n){return n&=-n,1<n?4<n?(n&268435455)!==0?16:536870912:4:1}var Si,Co,Ti,Eo,So,To=!1,Io=[],Cr=null,hr=null,he=null,en=new Map,Nn=new Map,Yn=[],Er="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function Zn(n,t){switch(n){case"focusin":case"focusout":Cr=null;break;case"dragenter":case"dragleave":hr=null;break;case"mouseover":case"mouseout":he=null;break;case"pointerover":case"pointerout":en.delete(t.pointerId);break;case"gotpointercapture":case"lostpointercapture":Nn.delete(t.pointerId)}}function Ii(n,t,a,l,u,m){return n===null||n.nativeEvent!==m?(n={blockedOn:t,domEventName:a,eventSystemFlags:l,nativeEvent:m,targetContainers:[u]},t!==null&&(t=ul(t),t!==null&&Co(t)),n):(n.eventSystemFlags|=l,t=n.targetContainers,u!==null&&t.indexOf(u)===-1&&t.push(u),n)}function $s(n,t,a,l,u){switch(t){case"focusin":return Cr=Ii(Cr,n,t,a,l,u),!0;case"dragenter":return hr=Ii(hr,n,t,a,l,u),!0;case"mouseover":return he=Ii(he,n,t,a,l,u),!0;case"pointerover":var m=u.pointerId;return en.set(m,Ii(en.get(m)||null,n,t,a,l,u)),!0;case"gotpointercapture":return m=u.pointerId,Nn.set(m,Ii(Nn.get(m)||null,n,t,a,l,u)),!0}return!1}function Oi(n){var t=Pi(n.target);if(t!==null){var a=de(t);if(a!==null){if(t=a.tag,t===13){if(t=Te(a),t!==null){n.blockedOn=t,So(n.priority,function(){Ti(a)});return}}else if(t===3&&a.stateNode.current.memoizedState.isDehydrated){n.blockedOn=a.tag===3?a.stateNode.containerInfo:null;return}}}n.blockedOn=null}function sa(n){if(n.blockedOn!==null)return!1;for(var t=n.targetContainers;0<t.length;){var a=Ri(n.domEventName,n.eventSystemFlags,t[0],n.nativeEvent);if(a===null){a=n.nativeEvent;var l=new a.constructor(a.type,a);Xn=l,a.target.dispatchEvent(l),Xn=null}else return t=ul(a),t!==null&&Co(t),n.blockedOn=a,!1;t.shift()}return!0}function Ja(n,t,a){sa(n)&&a.delete(t)}function Ni(){To=!1,Cr!==null&&sa(Cr)&&(Cr=null),hr!==null&&sa(hr)&&(hr=null),he!==null&&sa(he)&&(he=null),en.forEach(Ja),Nn.forEach(Ja)}function Ai(n,t){n.blockedOn===t&&(n.blockedOn=null,To||(To=!0,r.unstable_scheduleCallback(r.unstable_NormalPriority,Ni)))}function Vo(n){function t(u){return Ai(u,n)}if(0<Io.length){Ai(Io[0],n);for(var a=1;a<Io.length;a++){var l=Io[a];l.blockedOn===n&&(l.blockedOn=null)}}for(Cr!==null&&Ai(Cr,n),hr!==null&&Ai(hr,n),he!==null&&Ai(he,n),en.forEach(t),Nn.forEach(t),a=0;a<Yn.length;a++)l=Yn[a],l.blockedOn===n&&(l.blockedOn=null);for(;0<Yn.length&&(a=Yn[0],a.blockedOn===null);)Oi(a),a.blockedOn===null&&Yn.shift()}var Ko=j.ReactCurrentBatchConfig,Li=!0;function Ws(n,t,a,l){var u=hn,m=Ko.transition;Ko.transition=null;try{hn=1,ua(n,t,a,l)}finally{hn=u,Ko.transition=m}}function Us(n,t,a,l){var u=hn,m=Ko.transition;Ko.transition=null;try{hn=4,ua(n,t,a,l)}finally{hn=u,Ko.transition=m}}function ua(n,t,a,l){if(Li){var u=Ri(n,t,a,l);if(u===null)tu(n,t,l,da,a),Zn(n,l);else if($s(u,n,t,a,l))l.stopPropagation();else if(Zn(n,l),t&4&&-1<Er.indexOf(n)){for(;u!==null;){var m=ul(u);if(m!==null&&Si(m),m=Ri(n,t,a,l),m===null&&tu(n,t,l,da,a),m===u)break;u=m}u!==null&&l.stopPropagation()}else tu(n,t,l,null,a)}}var da=null;function Ri(n,t,a,l){if(da=null,n=st(l),n=Pi(n),n!==null)if(t=de(n),t===null)n=null;else if(a=t.tag,a===13){if(n=Te(t),n!==null)return n;n=null}else if(a===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;n=null}else t!==n&&(n=null);return da=n,null}function fa(n){switch(n){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(qt()){case fr:return 1;case wr:return 4;case Jt:case er:return 16;case Je:return 536870912;default:return 16}default:return 16}}var Sr=null,el=null,_e=null;function k(){if(_e)return _e;var n,t=el,a=t.length,l,u="value"in Sr?Sr.value:Sr.textContent,m=u.length;for(n=0;n<a&&t[n]===u[n];n++);var y=a-n;for(l=1;l<=y&&t[a-l]===u[m-l];l++);return _e=u.slice(n,1<l?1-l:void 0)}function X(n){var t=n.keyCode;return"charCode"in n?(n=n.charCode,n===0&&t===13&&(n=13)):n=t,n===10&&(n=13),32<=n||n===13?n:0}function ae(){return!0}function ve(){return!1}function we(n){function t(a,l,u,m,y){this._reactName=a,this._targetInst=u,this.type=l,this.nativeEvent=m,this.target=y,this.currentTarget=null;for(var R in n)n.hasOwnProperty(R)&&(a=n[R],this[R]=a?a(m):m[R]);return this.isDefaultPrevented=(m.defaultPrevented!=null?m.defaultPrevented:m.returnValue===!1)?ae:ve,this.isPropagationStopped=ve,this}return q(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var a=this.nativeEvent;a&&(a.preventDefault?a.preventDefault():typeof a.returnValue!="unknown"&&(a.returnValue=!1),this.isDefaultPrevented=ae)},stopPropagation:function(){var a=this.nativeEvent;a&&(a.stopPropagation?a.stopPropagation():typeof a.cancelBubble!="unknown"&&(a.cancelBubble=!0),this.isPropagationStopped=ae)},persist:function(){},isPersistent:ae}),t}var Le={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(n){return n.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Be=we(Le),gn=q({},Le,{view:0,detail:0}),Fr=we(gn),nr,tr,gr,Rn=q({},gn,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Vs,button:0,buttons:0,relatedTarget:function(n){return n.relatedTarget===void 0?n.fromElement===n.srcElement?n.toElement:n.fromElement:n.relatedTarget},movementX:function(n){return"movementX"in n?n.movementX:(n!==gr&&(gr&&n.type==="mousemove"?(nr=n.screenX-gr.screenX,tr=n.screenY-gr.screenY):tr=nr=0,gr=n),nr)},movementY:function(n){return"movementY"in n?n.movementY:tr}}),Go=we(Rn),Ug=q({},Rn,{dataTransfer:0}),Hg=we(Ug),Vg=q({},gn,{relatedTarget:0}),Hs=we(Vg),Kg=q({},Le,{animationName:0,elapsedTime:0,pseudoElement:0}),Gg=we(Kg),qg=q({},Le,{clipboardData:function(n){return"clipboardData"in n?n.clipboardData:window.clipboardData}}),Xg=we(qg),Yg=q({},Le,{data:0}),wp=we(Yg),Zg={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},Qg={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},Jg={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function eb(n){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(n):(n=Jg[n])?!!t[n]:!1}function Vs(){return eb}var nb=q({},gn,{key:function(n){if(n.key){var t=Zg[n.key]||n.key;if(t!=="Unidentified")return t}return n.type==="keypress"?(n=X(n),n===13?"Enter":String.fromCharCode(n)):n.type==="keydown"||n.type==="keyup"?Qg[n.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Vs,charCode:function(n){return n.type==="keypress"?X(n):0},keyCode:function(n){return n.type==="keydown"||n.type==="keyup"?n.keyCode:0},which:function(n){return n.type==="keypress"?X(n):n.type==="keydown"||n.type==="keyup"?n.keyCode:0}}),tb=we(nb),rb=q({},Rn,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Cp=we(rb),ob=q({},gn,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Vs}),ib=we(ob),ab=q({},Le,{propertyName:0,elapsedTime:0,pseudoElement:0}),lb=we(ab),cb=q({},Rn,{deltaX:function(n){return"deltaX"in n?n.deltaX:"wheelDeltaX"in n?-n.wheelDeltaX:0},deltaY:function(n){return"deltaY"in n?n.deltaY:"wheelDeltaY"in n?-n.wheelDeltaY:"wheelDelta"in n?-n.wheelDelta:0},deltaZ:0,deltaMode:0}),sb=we(cb),ub=[9,13,27,32],Ks=f&&"CompositionEvent"in window,nl=null;f&&"documentMode"in document&&(nl=document.documentMode);var db=f&&"TextEvent"in window&&!nl,Ep=f&&(!Ks||nl&&8<nl&&11>=nl),Sp=" ",Tp=!1;function Ip(n,t){switch(n){case"keyup":return ub.indexOf(t.keyCode)!==-1;case"keydown":return t.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Op(n){return n=n.detail,typeof n=="object"&&"data"in n?n.data:null}var pa=!1;function fb(n,t){switch(n){case"compositionend":return Op(t);case"keypress":return t.which!==32?null:(Tp=!0,Sp);case"textInput":return n=t.data,n===Sp&&Tp?null:n;default:return null}}function pb(n,t){if(pa)return n==="compositionend"||!Ks&&Ip(n,t)?(n=k(),_e=el=Sr=null,pa=!1,n):null;switch(n){case"paste":return null;case"keypress":if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case"compositionend":return Ep&&t.locale!=="ko"?null:t.data;default:return null}}var mb={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Np(n){var t=n&&n.nodeName&&n.nodeName.toLowerCase();return t==="input"?!!mb[n.type]:t==="textarea"}function Ap(n,t,a,l){vn(l),t=Jl(t,"onChange"),0<t.length&&(a=new Be("onChange","change",null,a,l),n.push({event:a,listeners:t}))}var tl=null,rl=null;function vb(n){Xp(n,0)}function Xl(n){var t=ba(n);if(Fe(t))return n}function hb(n,t){if(n==="change")return t}var Lp=!1;if(f){var Gs;if(f){var qs="oninput"in document;if(!qs){var Rp=document.createElement("div");Rp.setAttribute("oninput","return;"),qs=typeof Rp.oninput=="function"}Gs=qs}else Gs=!1;Lp=Gs&&(!document.documentMode||9<document.documentMode)}function Pp(){tl&&(tl.detachEvent("onpropertychange",Mp),rl=tl=null)}function Mp(n){if(n.propertyName==="value"&&Xl(rl)){var t=[];Ap(t,rl,n,st(n)),kt(vb,t)}}function gb(n,t,a){n==="focusin"?(Pp(),tl=t,rl=a,tl.attachEvent("onpropertychange",Mp)):n==="focusout"&&Pp()}function bb(n){if(n==="selectionchange"||n==="keyup"||n==="keydown")return Xl(rl)}function yb(n,t){if(n==="click")return Xl(t)}function _b(n,t){if(n==="input"||n==="change")return Xl(t)}function xb(n,t){return n===t&&(n!==0||1/n===1/t)||n!==n&&t!==t}var zr=typeof Object.is=="function"?Object.is:xb;function ol(n,t){if(zr(n,t))return!0;if(typeof n!="object"||n===null||typeof t!="object"||t===null)return!1;var a=Object.keys(n),l=Object.keys(t);if(a.length!==l.length)return!1;for(l=0;l<a.length;l++){var u=a[l];if(!v.call(t,u)||!zr(n[u],t[u]))return!1}return!0}function Dp(n){for(;n&&n.firstChild;)n=n.firstChild;return n}function Bp(n,t){var a=Dp(n);n=0;for(var l;a;){if(a.nodeType===3){if(l=n+a.textContent.length,n<=t&&l>=t)return{node:a,offset:t-n};n=l}e:{for(;a;){if(a.nextSibling){a=a.nextSibling;break e}a=a.parentNode}a=void 0}a=Dp(a)}}function jp(n,t){return n&&t?n===t?!0:n&&n.nodeType===3?!1:t&&t.nodeType===3?jp(n,t.parentNode):"contains"in n?n.contains(t):n.compareDocumentPosition?!!(n.compareDocumentPosition(t)&16):!1:!1}function Fp(){for(var n=window,t=Ae();t instanceof n.HTMLIFrameElement;){try{var a=typeof t.contentWindow.location.href=="string"}catch{a=!1}if(a)n=t.contentWindow;else break;t=Ae(n.document)}return t}function Xs(n){var t=n&&n.nodeName&&n.nodeName.toLowerCase();return t&&(t==="input"&&(n.type==="text"||n.type==="search"||n.type==="tel"||n.type==="url"||n.type==="password")||t==="textarea"||n.contentEditable==="true")}function kb(n){var t=Fp(),a=n.focusedElem,l=n.selectionRange;if(t!==a&&a&&a.ownerDocument&&jp(a.ownerDocument.documentElement,a)){if(l!==null&&Xs(a)){if(t=l.start,n=l.end,n===void 0&&(n=t),"selectionStart"in a)a.selectionStart=t,a.selectionEnd=Math.min(n,a.value.length);else if(n=(t=a.ownerDocument||document)&&t.defaultView||window,n.getSelection){n=n.getSelection();var u=a.textContent.length,m=Math.min(l.start,u);l=l.end===void 0?m:Math.min(l.end,u),!n.extend&&m>l&&(u=l,l=m,m=u),u=Bp(a,m);var y=Bp(a,l);u&&y&&(n.rangeCount!==1||n.anchorNode!==u.node||n.anchorOffset!==u.offset||n.focusNode!==y.node||n.focusOffset!==y.offset)&&(t=t.createRange(),t.setStart(u.node,u.offset),n.removeAllRanges(),m>l?(n.addRange(t),n.extend(y.node,y.offset)):(t.setEnd(y.node,y.offset),n.addRange(t)))}}for(t=[],n=a;n=n.parentNode;)n.nodeType===1&&t.push({element:n,left:n.scrollLeft,top:n.scrollTop});for(typeof a.focus=="function"&&a.focus(),a=0;a<t.length;a++)n=t[a],n.element.scrollLeft=n.left,n.element.scrollTop=n.top}}var wb=f&&"documentMode"in document&&11>=document.documentMode,ma=null,Ys=null,il=null,Zs=!1;function zp(n,t,a){var l=a.window===a?a.document:a.nodeType===9?a:a.ownerDocument;Zs||ma==null||ma!==Ae(l)||(l=ma,"selectionStart"in l&&Xs(l)?l={start:l.selectionStart,end:l.selectionEnd}:(l=(l.ownerDocument&&l.ownerDocument.defaultView||window).getSelection(),l={anchorNode:l.anchorNode,anchorOffset:l.anchorOffset,focusNode:l.focusNode,focusOffset:l.focusOffset}),il&&ol(il,l)||(il=l,l=Jl(Ys,"onSelect"),0<l.length&&(t=new Be("onSelect","select",null,t,a),n.push({event:t,listeners:l}),t.target=ma)))}function Yl(n,t){var a={};return a[n.toLowerCase()]=t.toLowerCase(),a["Webkit"+n]="webkit"+t,a["Moz"+n]="moz"+t,a}var va={animationend:Yl("Animation","AnimationEnd"),animationiteration:Yl("Animation","AnimationIteration"),animationstart:Yl("Animation","AnimationStart"),transitionend:Yl("Transition","TransitionEnd")},Qs={},$p={};f&&($p=document.createElement("div").style,"AnimationEvent"in window||(delete va.animationend.animation,delete va.animationiteration.animation,delete va.animationstart.animation),"TransitionEvent"in window||delete va.transitionend.transition);function Zl(n){if(Qs[n])return Qs[n];if(!va[n])return n;var t=va[n],a;for(a in t)if(t.hasOwnProperty(a)&&a in $p)return Qs[n]=t[a];return n}var Wp=Zl("animationend"),Up=Zl("animationiteration"),Hp=Zl("animationstart"),Vp=Zl("transitionend"),Kp=new Map,Gp="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function qo(n,t){Kp.set(n,t),s(t,[n])}for(var Js=0;Js<Gp.length;Js++){var eu=Gp[Js],Cb=eu.toLowerCase(),Eb=eu[0].toUpperCase()+eu.slice(1);qo(Cb,"on"+Eb)}qo(Wp,"onAnimationEnd"),qo(Up,"onAnimationIteration"),qo(Hp,"onAnimationStart"),qo("dblclick","onDoubleClick"),qo("focusin","onFocus"),qo("focusout","onBlur"),qo(Vp,"onTransitionEnd"),d("onMouseEnter",["mouseout","mouseover"]),d("onMouseLeave",["mouseout","mouseover"]),d("onPointerEnter",["pointerout","pointerover"]),d("onPointerLeave",["pointerout","pointerover"]),s("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),s("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),s("onBeforeInput",["compositionend","keypress","textInput","paste"]),s("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),s("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),s("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var al="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),Sb=new Set("cancel close invalid load scroll toggle".split(" ").concat(al));function qp(n,t,a){var l=n.type||"unknown-event";n.currentTarget=a,Bt(l,t,void 0,n),n.currentTarget=null}function Xp(n,t){t=(t&4)!==0;for(var a=0;a<n.length;a++){var l=n[a],u=l.event;l=l.listeners;e:{var m=void 0;if(t)for(var y=l.length-1;0<=y;y--){var R=l[y],W=R.instance,se=R.currentTarget;if(R=R.listener,W!==m&&u.isPropagationStopped())break e;qp(u,R,se),m=W}else for(y=0;y<l.length;y++){if(R=l[y],W=R.instance,se=R.currentTarget,R=R.listener,W!==m&&u.isPropagationStopped())break e;qp(u,R,se),m=W}}}if(Ln)throw n=rt,Ln=!1,rt=null,n}function jn(n,t){var a=t[cu];a===void 0&&(a=t[cu]=new Set);var l=n+"__bubble";a.has(l)||(Yp(t,n,2,!1),a.add(l))}function nu(n,t,a){var l=0;t&&(l|=4),Yp(a,n,l,t)}var Ql="_reactListening"+Math.random().toString(36).slice(2);function ll(n){if(!n[Ql]){n[Ql]=!0,i.forEach(function(a){a!=="selectionchange"&&(Sb.has(a)||nu(a,!1,n),nu(a,!0,n))});var t=n.nodeType===9?n:n.ownerDocument;t===null||t[Ql]||(t[Ql]=!0,nu("selectionchange",!1,t))}}function Yp(n,t,a,l){switch(fa(t)){case 1:var u=Ws;break;case 4:u=Us;break;default:u=ua}a=u.bind(null,t,a,n),u=void 0,!kr||t!=="touchstart"&&t!=="touchmove"&&t!=="wheel"||(u=!0),l?u!==void 0?n.addEventListener(t,a,{capture:!0,passive:u}):n.addEventListener(t,a,!0):u!==void 0?n.addEventListener(t,a,{passive:u}):n.addEventListener(t,a,!1)}function tu(n,t,a,l,u){var m=l;if((t&1)===0&&(t&2)===0&&l!==null)e:for(;;){if(l===null)return;var y=l.tag;if(y===3||y===4){var R=l.stateNode.containerInfo;if(R===u||R.nodeType===8&&R.parentNode===u)break;if(y===4)for(y=l.return;y!==null;){var W=y.tag;if((W===3||W===4)&&(W=y.stateNode.containerInfo,W===u||W.nodeType===8&&W.parentNode===u))return;y=y.return}for(;R!==null;){if(y=Pi(R),y===null)return;if(W=y.tag,W===5||W===6){l=m=y;continue e}R=R.parentNode}}l=l.return}kt(function(){var se=m,be=st(a),ye=[];e:{var ge=Kp.get(n);if(ge!==void 0){var Se=Be,Ne=n;switch(n){case"keypress":if(X(a)===0)break e;case"keydown":case"keyup":Se=tb;break;case"focusin":Ne="focus",Se=Hs;break;case"focusout":Ne="blur",Se=Hs;break;case"beforeblur":case"afterblur":Se=Hs;break;case"click":if(a.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":Se=Go;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":Se=Hg;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":Se=ib;break;case Wp:case Up:case Hp:Se=Gg;break;case Vp:Se=lb;break;case"scroll":Se=Fr;break;case"wheel":Se=sb;break;case"copy":case"cut":case"paste":Se=Xg;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":Se=Cp}var Re=(t&4)!==0,dt=!Re&&n==="scroll",te=Re?ge!==null?ge+"Capture":null:ge;Re=[];for(var G=se,ie;G!==null;){ie=G;var xe=ie.stateNode;if(ie.tag===5&&xe!==null&&(ie=xe,te!==null&&(xe=Un(G,te),xe!=null&&Re.push(cl(G,xe,ie)))),dt)break;G=G.return}0<Re.length&&(ge=new Se(ge,Ne,null,a,be),ye.push({event:ge,listeners:Re}))}}if((t&7)===0){e:{if(ge=n==="mouseover"||n==="pointerover",Se=n==="mouseout"||n==="pointerout",ge&&a!==Xn&&(Ne=a.relatedTarget||a.fromElement)&&(Pi(Ne)||Ne[Oo]))break e;if((Se||ge)&&(ge=be.window===be?be:(ge=be.ownerDocument)?ge.defaultView||ge.parentWindow:window,Se?(Ne=a.relatedTarget||a.toElement,Se=se,Ne=Ne?Pi(Ne):null,Ne!==null&&(dt=de(Ne),Ne!==dt||Ne.tag!==5&&Ne.tag!==6)&&(Ne=null)):(Se=null,Ne=se),Se!==Ne)){if(Re=Go,xe="onMouseLeave",te="onMouseEnter",G="mouse",(n==="pointerout"||n==="pointerover")&&(Re=Cp,xe="onPointerLeave",te="onPointerEnter",G="pointer"),dt=Se==null?ge:ba(Se),ie=Ne==null?ge:ba(Ne),ge=new Re(xe,G+"leave",Se,a,be),ge.target=dt,ge.relatedTarget=ie,xe=null,Pi(be)===se&&(Re=new Re(te,G+"enter",Ne,a,be),Re.target=ie,Re.relatedTarget=dt,xe=Re),dt=xe,Se&&Ne)n:{for(Re=Se,te=Ne,G=0,ie=Re;ie;ie=ha(ie))G++;for(ie=0,xe=te;xe;xe=ha(xe))ie++;for(;0<G-ie;)Re=ha(Re),G--;for(;0<ie-G;)te=ha(te),ie--;for(;G--;){if(Re===te||te!==null&&Re===te.alternate)break n;Re=ha(Re),te=ha(te)}Re=null}else Re=null;Se!==null&&Zp(ye,ge,Se,Re,!1),Ne!==null&&dt!==null&&Zp(ye,dt,Ne,Re,!0)}}e:{if(ge=se?ba(se):window,Se=ge.nodeName&&ge.nodeName.toLowerCase(),Se==="select"||Se==="input"&&ge.type==="file")var Me=hb;else if(Np(ge))if(Lp)Me=_b;else{Me=bb;var $e=gb}else(Se=ge.nodeName)&&Se.toLowerCase()==="input"&&(ge.type==="checkbox"||ge.type==="radio")&&(Me=yb);if(Me&&(Me=Me(n,se))){Ap(ye,Me,a,be);break e}$e&&$e(n,ge,se),n==="focusout"&&($e=ge._wrapperState)&&$e.controlled&&ge.type==="number"&&Oe(ge,"number",ge.value)}switch($e=se?ba(se):window,n){case"focusin":(Np($e)||$e.contentEditable==="true")&&(ma=$e,Ys=se,il=null);break;case"focusout":il=Ys=ma=null;break;case"mousedown":Zs=!0;break;case"contextmenu":case"mouseup":case"dragend":Zs=!1,zp(ye,a,be);break;case"selectionchange":if(wb)break;case"keydown":case"keyup":zp(ye,a,be)}var We;if(Ks)e:{switch(n){case"compositionstart":var Ke="onCompositionStart";break e;case"compositionend":Ke="onCompositionEnd";break e;case"compositionupdate":Ke="onCompositionUpdate";break e}Ke=void 0}else pa?Ip(n,a)&&(Ke="onCompositionEnd"):n==="keydown"&&a.keyCode===229&&(Ke="onCompositionStart");Ke&&(Ep&&a.locale!=="ko"&&(pa||Ke!=="onCompositionStart"?Ke==="onCompositionEnd"&&pa&&(We=k()):(Sr=be,el="value"in Sr?Sr.value:Sr.textContent,pa=!0)),$e=Jl(se,Ke),0<$e.length&&(Ke=new wp(Ke,n,null,a,be),ye.push({event:Ke,listeners:$e}),We?Ke.data=We:(We=Op(a),We!==null&&(Ke.data=We)))),(We=db?fb(n,a):pb(n,a))&&(se=Jl(se,"onBeforeInput"),0<se.length&&(be=new wp("onBeforeInput","beforeinput",null,a,be),ye.push({event:be,listeners:se}),be.data=We))}Xp(ye,t)})}function cl(n,t,a){return{instance:n,listener:t,currentTarget:a}}function Jl(n,t){for(var a=t+"Capture",l=[];n!==null;){var u=n,m=u.stateNode;u.tag===5&&m!==null&&(u=m,m=Un(n,a),m!=null&&l.unshift(cl(n,m,u)),m=Un(n,t),m!=null&&l.push(cl(n,m,u))),n=n.return}return l}function ha(n){if(n===null)return null;do n=n.return;while(n&&n.tag!==5);return n||null}function Zp(n,t,a,l,u){for(var m=t._reactName,y=[];a!==null&&a!==l;){var R=a,W=R.alternate,se=R.stateNode;if(W!==null&&W===l)break;R.tag===5&&se!==null&&(R=se,u?(W=Un(a,m),W!=null&&y.unshift(cl(a,W,R))):u||(W=Un(a,m),W!=null&&y.push(cl(a,W,R)))),a=a.return}y.length!==0&&n.push({event:t,listeners:y})}var Tb=/\r\n?/g,Ib=/\u0000|\uFFFD/g;function Qp(n){return(typeof n=="string"?n:""+n).replace(Tb,`
`).replace(Ib,"")}function ec(n,t,a){if(t=Qp(t),Qp(n)!==t&&a)throw Error(o(425))}function nc(){}var ru=null,ou=null;function iu(n,t){return n==="textarea"||n==="noscript"||typeof t.children=="string"||typeof t.children=="number"||typeof t.dangerouslySetInnerHTML=="object"&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var au=typeof setTimeout=="function"?setTimeout:void 0,Ob=typeof clearTimeout=="function"?clearTimeout:void 0,Jp=typeof Promise=="function"?Promise:void 0,Nb=typeof queueMicrotask=="function"?queueMicrotask:typeof Jp<"u"?function(n){return Jp.resolve(null).then(n).catch(Ab)}:au;function Ab(n){setTimeout(function(){throw n})}function lu(n,t){var a=t,l=0;do{var u=a.nextSibling;if(n.removeChild(a),u&&u.nodeType===8)if(a=u.data,a==="/$"){if(l===0){n.removeChild(u),Vo(t);return}l--}else a!=="$"&&a!=="$?"&&a!=="$!"||l++;a=u}while(a);Vo(t)}function Xo(n){for(;n!=null;n=n.nextSibling){var t=n.nodeType;if(t===1||t===3)break;if(t===8){if(t=n.data,t==="$"||t==="$!"||t==="$?")break;if(t==="/$")return null}}return n}function em(n){n=n.previousSibling;for(var t=0;n;){if(n.nodeType===8){var a=n.data;if(a==="$"||a==="$!"||a==="$?"){if(t===0)return n;t--}else a==="/$"&&t++}n=n.previousSibling}return null}var ga=Math.random().toString(36).slice(2),ro="__reactFiber$"+ga,sl="__reactProps$"+ga,Oo="__reactContainer$"+ga,cu="__reactEvents$"+ga,Lb="__reactListeners$"+ga,Rb="__reactHandles$"+ga;function Pi(n){var t=n[ro];if(t)return t;for(var a=n.parentNode;a;){if(t=a[Oo]||a[ro]){if(a=t.alternate,t.child!==null||a!==null&&a.child!==null)for(n=em(n);n!==null;){if(a=n[ro])return a;n=em(n)}return t}n=a,a=n.parentNode}return null}function ul(n){return n=n[ro]||n[Oo],!n||n.tag!==5&&n.tag!==6&&n.tag!==13&&n.tag!==3?null:n}function ba(n){if(n.tag===5||n.tag===6)return n.stateNode;throw Error(o(33))}function tc(n){return n[sl]||null}var su=[],ya=-1;function Yo(n){return{current:n}}function Fn(n){0>ya||(n.current=su[ya],su[ya]=null,ya--)}function Pn(n,t){ya++,su[ya]=n.current,n.current=t}var Zo={},zt=Yo(Zo),rr=Yo(!1),Mi=Zo;function _a(n,t){var a=n.type.contextTypes;if(!a)return Zo;var l=n.stateNode;if(l&&l.__reactInternalMemoizedUnmaskedChildContext===t)return l.__reactInternalMemoizedMaskedChildContext;var u={},m;for(m in a)u[m]=t[m];return l&&(n=n.stateNode,n.__reactInternalMemoizedUnmaskedChildContext=t,n.__reactInternalMemoizedMaskedChildContext=u),u}function or(n){return n=n.childContextTypes,n!=null}function rc(){Fn(rr),Fn(zt)}function nm(n,t,a){if(zt.current!==Zo)throw Error(o(168));Pn(zt,t),Pn(rr,a)}function tm(n,t,a){var l=n.stateNode;if(t=t.childContextTypes,typeof l.getChildContext!="function")return a;l=l.getChildContext();for(var u in l)if(!(u in t))throw Error(o(108,Z(n)||"Unknown",u));return q({},a,l)}function oc(n){return n=(n=n.stateNode)&&n.__reactInternalMemoizedMergedChildContext||Zo,Mi=zt.current,Pn(zt,n),Pn(rr,rr.current),!0}function rm(n,t,a){var l=n.stateNode;if(!l)throw Error(o(169));a?(n=tm(n,t,Mi),l.__reactInternalMemoizedMergedChildContext=n,Fn(rr),Fn(zt),Pn(zt,n)):Fn(rr),Pn(rr,a)}var No=null,ic=!1,uu=!1;function om(n){No===null?No=[n]:No.push(n)}function Pb(n){ic=!0,om(n)}function Qo(){if(!uu&&No!==null){uu=!0;var n=0,t=hn;try{var a=No;for(hn=1;n<a.length;n++){var l=a[n];do l=l(!0);while(l!==null)}No=null,ic=!1}catch(u){throw No!==null&&(No=No.slice(n+1)),Br(fr,Qo),u}finally{hn=t,uu=!1}}return null}var xa=[],ka=0,ac=null,lc=0,Tr=[],Ir=0,Di=null,Ao=1,Lo="";function Bi(n,t){xa[ka++]=lc,xa[ka++]=ac,ac=n,lc=t}function im(n,t,a){Tr[Ir++]=Ao,Tr[Ir++]=Lo,Tr[Ir++]=Di,Di=n;var l=Ao;n=Lo;var u=32-Ft(l)-1;l&=~(1<<u),a+=1;var m=32-Ft(t)+u;if(30<m){var y=u-u%5;m=(l&(1<<y)-1).toString(32),l>>=y,u-=y,Ao=1<<32-Ft(t)+u|a<<u|l,Lo=m+n}else Ao=1<<m|a<<u|l,Lo=n}function du(n){n.return!==null&&(Bi(n,1),im(n,1,0))}function fu(n){for(;n===ac;)ac=xa[--ka],xa[ka]=null,lc=xa[--ka],xa[ka]=null;for(;n===Di;)Di=Tr[--Ir],Tr[Ir]=null,Lo=Tr[--Ir],Tr[Ir]=null,Ao=Tr[--Ir],Tr[Ir]=null}var br=null,yr=null,Vn=!1,$r=null;function am(n,t){var a=Lr(5,null,null,0);a.elementType="DELETED",a.stateNode=t,a.return=n,t=n.deletions,t===null?(n.deletions=[a],n.flags|=16):t.push(a)}function lm(n,t){switch(n.tag){case 5:var a=n.type;return t=t.nodeType!==1||a.toLowerCase()!==t.nodeName.toLowerCase()?null:t,t!==null?(n.stateNode=t,br=n,yr=Xo(t.firstChild),!0):!1;case 6:return t=n.pendingProps===""||t.nodeType!==3?null:t,t!==null?(n.stateNode=t,br=n,yr=null,!0):!1;case 13:return t=t.nodeType!==8?null:t,t!==null?(a=Di!==null?{id:Ao,overflow:Lo}:null,n.memoizedState={dehydrated:t,treeContext:a,retryLane:1073741824},a=Lr(18,null,null,0),a.stateNode=t,a.return=n,n.child=a,br=n,yr=null,!0):!1;default:return!1}}function pu(n){return(n.mode&1)!==0&&(n.flags&128)===0}function mu(n){if(Vn){var t=yr;if(t){var a=t;if(!lm(n,t)){if(pu(n))throw Error(o(418));t=Xo(a.nextSibling);var l=br;t&&lm(n,t)?am(l,a):(n.flags=n.flags&-4097|2,Vn=!1,br=n)}}else{if(pu(n))throw Error(o(418));n.flags=n.flags&-4097|2,Vn=!1,br=n}}}function cm(n){for(n=n.return;n!==null&&n.tag!==5&&n.tag!==3&&n.tag!==13;)n=n.return;br=n}function cc(n){if(n!==br)return!1;if(!Vn)return cm(n),Vn=!0,!1;var t;if((t=n.tag!==3)&&!(t=n.tag!==5)&&(t=n.type,t=t!=="head"&&t!=="body"&&!iu(n.type,n.memoizedProps)),t&&(t=yr)){if(pu(n))throw sm(),Error(o(418));for(;t;)am(n,t),t=Xo(t.nextSibling)}if(cm(n),n.tag===13){if(n=n.memoizedState,n=n!==null?n.dehydrated:null,!n)throw Error(o(317));e:{for(n=n.nextSibling,t=0;n;){if(n.nodeType===8){var a=n.data;if(a==="/$"){if(t===0){yr=Xo(n.nextSibling);break e}t--}else a!=="$"&&a!=="$!"&&a!=="$?"||t++}n=n.nextSibling}yr=null}}else yr=br?Xo(n.stateNode.nextSibling):null;return!0}function sm(){for(var n=yr;n;)n=Xo(n.nextSibling)}function wa(){yr=br=null,Vn=!1}function vu(n){$r===null?$r=[n]:$r.push(n)}var Mb=j.ReactCurrentBatchConfig;function dl(n,t,a){if(n=a.ref,n!==null&&typeof n!="function"&&typeof n!="object"){if(a._owner){if(a=a._owner,a){if(a.tag!==1)throw Error(o(309));var l=a.stateNode}if(!l)throw Error(o(147,n));var u=l,m=""+n;return t!==null&&t.ref!==null&&typeof t.ref=="function"&&t.ref._stringRef===m?t.ref:(t=function(y){var R=u.refs;y===null?delete R[m]:R[m]=y},t._stringRef=m,t)}if(typeof n!="string")throw Error(o(284));if(!a._owner)throw Error(o(290,n))}return n}function sc(n,t){throw n=Object.prototype.toString.call(t),Error(o(31,n==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":n))}function um(n){var t=n._init;return t(n._payload)}function dm(n){function t(te,G){if(n){var ie=te.deletions;ie===null?(te.deletions=[G],te.flags|=16):ie.push(G)}}function a(te,G){if(!n)return null;for(;G!==null;)t(te,G),G=G.sibling;return null}function l(te,G){for(te=new Map;G!==null;)G.key!==null?te.set(G.key,G):te.set(G.index,G),G=G.sibling;return te}function u(te,G){return te=ai(te,G),te.index=0,te.sibling=null,te}function m(te,G,ie){return te.index=ie,n?(ie=te.alternate,ie!==null?(ie=ie.index,ie<G?(te.flags|=2,G):ie):(te.flags|=2,G)):(te.flags|=1048576,G)}function y(te){return n&&te.alternate===null&&(te.flags|=2),te}function R(te,G,ie,xe){return G===null||G.tag!==6?(G=ad(ie,te.mode,xe),G.return=te,G):(G=u(G,ie),G.return=te,G)}function W(te,G,ie,xe){var Me=ie.type;return Me===J?be(te,G,ie.props.children,xe,ie.key):G!==null&&(G.elementType===Me||typeof Me=="object"&&Me!==null&&Me.$$typeof===ne&&um(Me)===G.type)?(xe=u(G,ie.props),xe.ref=dl(te,G,ie),xe.return=te,xe):(xe=Rc(ie.type,ie.key,ie.props,null,te.mode,xe),xe.ref=dl(te,G,ie),xe.return=te,xe)}function se(te,G,ie,xe){return G===null||G.tag!==4||G.stateNode.containerInfo!==ie.containerInfo||G.stateNode.implementation!==ie.implementation?(G=ld(ie,te.mode,xe),G.return=te,G):(G=u(G,ie.children||[]),G.return=te,G)}function be(te,G,ie,xe,Me){return G===null||G.tag!==7?(G=Vi(ie,te.mode,xe,Me),G.return=te,G):(G=u(G,ie),G.return=te,G)}function ye(te,G,ie){if(typeof G=="string"&&G!==""||typeof G=="number")return G=ad(""+G,te.mode,ie),G.return=te,G;if(typeof G=="object"&&G!==null){switch(G.$$typeof){case N:return ie=Rc(G.type,G.key,G.props,null,te.mode,ie),ie.ref=dl(te,null,G),ie.return=te,ie;case D:return G=ld(G,te.mode,ie),G.return=te,G;case ne:var xe=G._init;return ye(te,xe(G._payload),ie)}if(Pe(G)||$(G))return G=Vi(G,te.mode,ie,null),G.return=te,G;sc(te,G)}return null}function ge(te,G,ie,xe){var Me=G!==null?G.key:null;if(typeof ie=="string"&&ie!==""||typeof ie=="number")return Me!==null?null:R(te,G,""+ie,xe);if(typeof ie=="object"&&ie!==null){switch(ie.$$typeof){case N:return ie.key===Me?W(te,G,ie,xe):null;case D:return ie.key===Me?se(te,G,ie,xe):null;case ne:return Me=ie._init,ge(te,G,Me(ie._payload),xe)}if(Pe(ie)||$(ie))return Me!==null?null:be(te,G,ie,xe,null);sc(te,ie)}return null}function Se(te,G,ie,xe,Me){if(typeof xe=="string"&&xe!==""||typeof xe=="number")return te=te.get(ie)||null,R(G,te,""+xe,Me);if(typeof xe=="object"&&xe!==null){switch(xe.$$typeof){case N:return te=te.get(xe.key===null?ie:xe.key)||null,W(G,te,xe,Me);case D:return te=te.get(xe.key===null?ie:xe.key)||null,se(G,te,xe,Me);case ne:var $e=xe._init;return Se(te,G,ie,$e(xe._payload),Me)}if(Pe(xe)||$(xe))return te=te.get(ie)||null,be(G,te,xe,Me,null);sc(G,xe)}return null}function Ne(te,G,ie,xe){for(var Me=null,$e=null,We=G,Ke=G=0,Et=null;We!==null&&Ke<ie.length;Ke++){We.index>Ke?(Et=We,We=null):Et=We.sibling;var _n=ge(te,We,ie[Ke],xe);if(_n===null){We===null&&(We=Et);break}n&&We&&_n.alternate===null&&t(te,We),G=m(_n,G,Ke),$e===null?Me=_n:$e.sibling=_n,$e=_n,We=Et}if(Ke===ie.length)return a(te,We),Vn&&Bi(te,Ke),Me;if(We===null){for(;Ke<ie.length;Ke++)We=ye(te,ie[Ke],xe),We!==null&&(G=m(We,G,Ke),$e===null?Me=We:$e.sibling=We,$e=We);return Vn&&Bi(te,Ke),Me}for(We=l(te,We);Ke<ie.length;Ke++)Et=Se(We,te,Ke,ie[Ke],xe),Et!==null&&(n&&Et.alternate!==null&&We.delete(Et.key===null?Ke:Et.key),G=m(Et,G,Ke),$e===null?Me=Et:$e.sibling=Et,$e=Et);return n&&We.forEach(function(li){return t(te,li)}),Vn&&Bi(te,Ke),Me}function Re(te,G,ie,xe){var Me=$(ie);if(typeof Me!="function")throw Error(o(150));if(ie=Me.call(ie),ie==null)throw Error(o(151));for(var $e=Me=null,We=G,Ke=G=0,Et=null,_n=ie.next();We!==null&&!_n.done;Ke++,_n=ie.next()){We.index>Ke?(Et=We,We=null):Et=We.sibling;var li=ge(te,We,_n.value,xe);if(li===null){We===null&&(We=Et);break}n&&We&&li.alternate===null&&t(te,We),G=m(li,G,Ke),$e===null?Me=li:$e.sibling=li,$e=li,We=Et}if(_n.done)return a(te,We),Vn&&Bi(te,Ke),Me;if(We===null){for(;!_n.done;Ke++,_n=ie.next())_n=ye(te,_n.value,xe),_n!==null&&(G=m(_n,G,Ke),$e===null?Me=_n:$e.sibling=_n,$e=_n);return Vn&&Bi(te,Ke),Me}for(We=l(te,We);!_n.done;Ke++,_n=ie.next())_n=Se(We,te,Ke,_n.value,xe),_n!==null&&(n&&_n.alternate!==null&&We.delete(_n.key===null?Ke:_n.key),G=m(_n,G,Ke),$e===null?Me=_n:$e.sibling=_n,$e=_n);return n&&We.forEach(function(my){return t(te,my)}),Vn&&Bi(te,Ke),Me}function dt(te,G,ie,xe){if(typeof ie=="object"&&ie!==null&&ie.type===J&&ie.key===null&&(ie=ie.props.children),typeof ie=="object"&&ie!==null){switch(ie.$$typeof){case N:e:{for(var Me=ie.key,$e=G;$e!==null;){if($e.key===Me){if(Me=ie.type,Me===J){if($e.tag===7){a(te,$e.sibling),G=u($e,ie.props.children),G.return=te,te=G;break e}}else if($e.elementType===Me||typeof Me=="object"&&Me!==null&&Me.$$typeof===ne&&um(Me)===$e.type){a(te,$e.sibling),G=u($e,ie.props),G.ref=dl(te,$e,ie),G.return=te,te=G;break e}a(te,$e);break}else t(te,$e);$e=$e.sibling}ie.type===J?(G=Vi(ie.props.children,te.mode,xe,ie.key),G.return=te,te=G):(xe=Rc(ie.type,ie.key,ie.props,null,te.mode,xe),xe.ref=dl(te,G,ie),xe.return=te,te=xe)}return y(te);case D:e:{for($e=ie.key;G!==null;){if(G.key===$e)if(G.tag===4&&G.stateNode.containerInfo===ie.containerInfo&&G.stateNode.implementation===ie.implementation){a(te,G.sibling),G=u(G,ie.children||[]),G.return=te,te=G;break e}else{a(te,G);break}else t(te,G);G=G.sibling}G=ld(ie,te.mode,xe),G.return=te,te=G}return y(te);case ne:return $e=ie._init,dt(te,G,$e(ie._payload),xe)}if(Pe(ie))return Ne(te,G,ie,xe);if($(ie))return Re(te,G,ie,xe);sc(te,ie)}return typeof ie=="string"&&ie!==""||typeof ie=="number"?(ie=""+ie,G!==null&&G.tag===6?(a(te,G.sibling),G=u(G,ie),G.return=te,te=G):(a(te,G),G=ad(ie,te.mode,xe),G.return=te,te=G),y(te)):a(te,G)}return dt}var Ca=dm(!0),fm=dm(!1),uc=Yo(null),dc=null,Ea=null,hu=null;function gu(){hu=Ea=dc=null}function bu(n){var t=uc.current;Fn(uc),n._currentValue=t}function yu(n,t,a){for(;n!==null;){var l=n.alternate;if((n.childLanes&t)!==t?(n.childLanes|=t,l!==null&&(l.childLanes|=t)):l!==null&&(l.childLanes&t)!==t&&(l.childLanes|=t),n===a)break;n=n.return}}function Sa(n,t){dc=n,hu=Ea=null,n=n.dependencies,n!==null&&n.firstContext!==null&&((n.lanes&t)!==0&&(ir=!0),n.firstContext=null)}function Or(n){var t=n._currentValue;if(hu!==n)if(n={context:n,memoizedValue:t,next:null},Ea===null){if(dc===null)throw Error(o(308));Ea=n,dc.dependencies={lanes:0,firstContext:n}}else Ea=Ea.next=n;return t}var ji=null;function _u(n){ji===null?ji=[n]:ji.push(n)}function pm(n,t,a,l){var u=t.interleaved;return u===null?(a.next=a,_u(t)):(a.next=u.next,u.next=a),t.interleaved=a,Ro(n,l)}function Ro(n,t){n.lanes|=t;var a=n.alternate;for(a!==null&&(a.lanes|=t),a=n,n=n.return;n!==null;)n.childLanes|=t,a=n.alternate,a!==null&&(a.childLanes|=t),a=n,n=n.return;return a.tag===3?a.stateNode:null}var Jo=!1;function xu(n){n.updateQueue={baseState:n.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function mm(n,t){n=n.updateQueue,t.updateQueue===n&&(t.updateQueue={baseState:n.baseState,firstBaseUpdate:n.firstBaseUpdate,lastBaseUpdate:n.lastBaseUpdate,shared:n.shared,effects:n.effects})}function Po(n,t){return{eventTime:n,lane:t,tag:0,payload:null,callback:null,next:null}}function ei(n,t,a){var l=n.updateQueue;if(l===null)return null;if(l=l.shared,(bn&2)!==0){var u=l.pending;return u===null?t.next=t:(t.next=u.next,u.next=t),l.pending=t,Ro(n,a)}return u=l.interleaved,u===null?(t.next=t,_u(l)):(t.next=u.next,u.next=t),l.interleaved=t,Ro(n,a)}function fc(n,t,a){if(t=t.updateQueue,t!==null&&(t=t.shared,(a&4194240)!==0)){var l=t.lanes;l&=n.pendingLanes,a|=l,t.lanes=a,Ci(n,a)}}function vm(n,t){var a=n.updateQueue,l=n.alternate;if(l!==null&&(l=l.updateQueue,a===l)){var u=null,m=null;if(a=a.firstBaseUpdate,a!==null){do{var y={eventTime:a.eventTime,lane:a.lane,tag:a.tag,payload:a.payload,callback:a.callback,next:null};m===null?u=m=y:m=m.next=y,a=a.next}while(a!==null);m===null?u=m=t:m=m.next=t}else u=m=t;a={baseState:l.baseState,firstBaseUpdate:u,lastBaseUpdate:m,shared:l.shared,effects:l.effects},n.updateQueue=a;return}n=a.lastBaseUpdate,n===null?a.firstBaseUpdate=t:n.next=t,a.lastBaseUpdate=t}function pc(n,t,a,l){var u=n.updateQueue;Jo=!1;var m=u.firstBaseUpdate,y=u.lastBaseUpdate,R=u.shared.pending;if(R!==null){u.shared.pending=null;var W=R,se=W.next;W.next=null,y===null?m=se:y.next=se,y=W;var be=n.alternate;be!==null&&(be=be.updateQueue,R=be.lastBaseUpdate,R!==y&&(R===null?be.firstBaseUpdate=se:R.next=se,be.lastBaseUpdate=W))}if(m!==null){var ye=u.baseState;y=0,be=se=W=null,R=m;do{var ge=R.lane,Se=R.eventTime;if((l&ge)===ge){be!==null&&(be=be.next={eventTime:Se,lane:0,tag:R.tag,payload:R.payload,callback:R.callback,next:null});e:{var Ne=n,Re=R;switch(ge=t,Se=a,Re.tag){case 1:if(Ne=Re.payload,typeof Ne=="function"){ye=Ne.call(Se,ye,ge);break e}ye=Ne;break e;case 3:Ne.flags=Ne.flags&-65537|128;case 0:if(Ne=Re.payload,ge=typeof Ne=="function"?Ne.call(Se,ye,ge):Ne,ge==null)break e;ye=q({},ye,ge);break e;case 2:Jo=!0}}R.callback!==null&&R.lane!==0&&(n.flags|=64,ge=u.effects,ge===null?u.effects=[R]:ge.push(R))}else Se={eventTime:Se,lane:ge,tag:R.tag,payload:R.payload,callback:R.callback,next:null},be===null?(se=be=Se,W=ye):be=be.next=Se,y|=ge;if(R=R.next,R===null){if(R=u.shared.pending,R===null)break;ge=R,R=ge.next,ge.next=null,u.lastBaseUpdate=ge,u.shared.pending=null}}while(!0);if(be===null&&(W=ye),u.baseState=W,u.firstBaseUpdate=se,u.lastBaseUpdate=be,t=u.shared.interleaved,t!==null){u=t;do y|=u.lane,u=u.next;while(u!==t)}else m===null&&(u.shared.lanes=0);$i|=y,n.lanes=y,n.memoizedState=ye}}function hm(n,t,a){if(n=t.effects,t.effects=null,n!==null)for(t=0;t<n.length;t++){var l=n[t],u=l.callback;if(u!==null){if(l.callback=null,l=a,typeof u!="function")throw Error(o(191,u));u.call(l)}}}var fl={},oo=Yo(fl),pl=Yo(fl),ml=Yo(fl);function Fi(n){if(n===fl)throw Error(o(174));return n}function ku(n,t){switch(Pn(ml,t),Pn(pl,n),Pn(oo,fl),n=t.nodeType,n){case 9:case 11:t=(t=t.documentElement)?t.namespaceURI:ze(null,"");break;default:n=n===8?t.parentNode:t,t=n.namespaceURI||null,n=n.tagName,t=ze(t,n)}Fn(oo),Pn(oo,t)}function Ta(){Fn(oo),Fn(pl),Fn(ml)}function gm(n){Fi(ml.current);var t=Fi(oo.current),a=ze(t,n.type);t!==a&&(Pn(pl,n),Pn(oo,a))}function wu(n){pl.current===n&&(Fn(oo),Fn(pl))}var Qn=Yo(0);function mc(n){for(var t=n;t!==null;){if(t.tag===13){var a=t.memoizedState;if(a!==null&&(a=a.dehydrated,a===null||a.data==="$?"||a.data==="$!"))return t}else if(t.tag===19&&t.memoizedProps.revealOrder!==void 0){if((t.flags&128)!==0)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===n)break;for(;t.sibling===null;){if(t.return===null||t.return===n)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var Cu=[];function Eu(){for(var n=0;n<Cu.length;n++)Cu[n]._workInProgressVersionPrimary=null;Cu.length=0}var vc=j.ReactCurrentDispatcher,Su=j.ReactCurrentBatchConfig,zi=0,Jn=null,yt=null,wt=null,hc=!1,vl=!1,hl=0,Db=0;function $t(){throw Error(o(321))}function Tu(n,t){if(t===null)return!1;for(var a=0;a<t.length&&a<n.length;a++)if(!zr(n[a],t[a]))return!1;return!0}function Iu(n,t,a,l,u,m){if(zi=m,Jn=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,vc.current=n===null||n.memoizedState===null?zb:$b,n=a(l,u),vl){m=0;do{if(vl=!1,hl=0,25<=m)throw Error(o(301));m+=1,wt=yt=null,t.updateQueue=null,vc.current=Wb,n=a(l,u)}while(vl)}if(vc.current=yc,t=yt!==null&&yt.next!==null,zi=0,wt=yt=Jn=null,hc=!1,t)throw Error(o(300));return n}function Ou(){var n=hl!==0;return hl=0,n}function io(){var n={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return wt===null?Jn.memoizedState=wt=n:wt=wt.next=n,wt}function Nr(){if(yt===null){var n=Jn.alternate;n=n!==null?n.memoizedState:null}else n=yt.next;var t=wt===null?Jn.memoizedState:wt.next;if(t!==null)wt=t,yt=n;else{if(n===null)throw Error(o(310));yt=n,n={memoizedState:yt.memoizedState,baseState:yt.baseState,baseQueue:yt.baseQueue,queue:yt.queue,next:null},wt===null?Jn.memoizedState=wt=n:wt=wt.next=n}return wt}function gl(n,t){return typeof t=="function"?t(n):t}function Nu(n){var t=Nr(),a=t.queue;if(a===null)throw Error(o(311));a.lastRenderedReducer=n;var l=yt,u=l.baseQueue,m=a.pending;if(m!==null){if(u!==null){var y=u.next;u.next=m.next,m.next=y}l.baseQueue=u=m,a.pending=null}if(u!==null){m=u.next,l=l.baseState;var R=y=null,W=null,se=m;do{var be=se.lane;if((zi&be)===be)W!==null&&(W=W.next={lane:0,action:se.action,hasEagerState:se.hasEagerState,eagerState:se.eagerState,next:null}),l=se.hasEagerState?se.eagerState:n(l,se.action);else{var ye={lane:be,action:se.action,hasEagerState:se.hasEagerState,eagerState:se.eagerState,next:null};W===null?(R=W=ye,y=l):W=W.next=ye,Jn.lanes|=be,$i|=be}se=se.next}while(se!==null&&se!==m);W===null?y=l:W.next=R,zr(l,t.memoizedState)||(ir=!0),t.memoizedState=l,t.baseState=y,t.baseQueue=W,a.lastRenderedState=l}if(n=a.interleaved,n!==null){u=n;do m=u.lane,Jn.lanes|=m,$i|=m,u=u.next;while(u!==n)}else u===null&&(a.lanes=0);return[t.memoizedState,a.dispatch]}function Au(n){var t=Nr(),a=t.queue;if(a===null)throw Error(o(311));a.lastRenderedReducer=n;var l=a.dispatch,u=a.pending,m=t.memoizedState;if(u!==null){a.pending=null;var y=u=u.next;do m=n(m,y.action),y=y.next;while(y!==u);zr(m,t.memoizedState)||(ir=!0),t.memoizedState=m,t.baseQueue===null&&(t.baseState=m),a.lastRenderedState=m}return[m,l]}function bm(){}function ym(n,t){var a=Jn,l=Nr(),u=t(),m=!zr(l.memoizedState,u);if(m&&(l.memoizedState=u,ir=!0),l=l.queue,Lu(km.bind(null,a,l,n),[n]),l.getSnapshot!==t||m||wt!==null&&wt.memoizedState.tag&1){if(a.flags|=2048,bl(9,xm.bind(null,a,l,u,t),void 0,null),Ct===null)throw Error(o(349));(zi&30)!==0||_m(a,t,u)}return u}function _m(n,t,a){n.flags|=16384,n={getSnapshot:t,value:a},t=Jn.updateQueue,t===null?(t={lastEffect:null,stores:null},Jn.updateQueue=t,t.stores=[n]):(a=t.stores,a===null?t.stores=[n]:a.push(n))}function xm(n,t,a,l){t.value=a,t.getSnapshot=l,wm(t)&&Cm(n)}function km(n,t,a){return a(function(){wm(t)&&Cm(n)})}function wm(n){var t=n.getSnapshot;n=n.value;try{var a=t();return!zr(n,a)}catch{return!0}}function Cm(n){var t=Ro(n,1);t!==null&&Vr(t,n,1,-1)}function Em(n){var t=io();return typeof n=="function"&&(n=n()),t.memoizedState=t.baseState=n,n={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:gl,lastRenderedState:n},t.queue=n,n=n.dispatch=Fb.bind(null,Jn,n),[t.memoizedState,n]}function bl(n,t,a,l){return n={tag:n,create:t,destroy:a,deps:l,next:null},t=Jn.updateQueue,t===null?(t={lastEffect:null,stores:null},Jn.updateQueue=t,t.lastEffect=n.next=n):(a=t.lastEffect,a===null?t.lastEffect=n.next=n:(l=a.next,a.next=n,n.next=l,t.lastEffect=n)),n}function Sm(){return Nr().memoizedState}function gc(n,t,a,l){var u=io();Jn.flags|=n,u.memoizedState=bl(1|t,a,void 0,l===void 0?null:l)}function bc(n,t,a,l){var u=Nr();l=l===void 0?null:l;var m=void 0;if(yt!==null){var y=yt.memoizedState;if(m=y.destroy,l!==null&&Tu(l,y.deps)){u.memoizedState=bl(t,a,m,l);return}}Jn.flags|=n,u.memoizedState=bl(1|t,a,m,l)}function Tm(n,t){return gc(8390656,8,n,t)}function Lu(n,t){return bc(2048,8,n,t)}function Im(n,t){return bc(4,2,n,t)}function Om(n,t){return bc(4,4,n,t)}function Nm(n,t){if(typeof t=="function")return n=n(),t(n),function(){t(null)};if(t!=null)return n=n(),t.current=n,function(){t.current=null}}function Am(n,t,a){return a=a!=null?a.concat([n]):null,bc(4,4,Nm.bind(null,t,n),a)}function Ru(){}function Lm(n,t){var a=Nr();t=t===void 0?null:t;var l=a.memoizedState;return l!==null&&t!==null&&Tu(t,l[1])?l[0]:(a.memoizedState=[n,t],n)}function Rm(n,t){var a=Nr();t=t===void 0?null:t;var l=a.memoizedState;return l!==null&&t!==null&&Tu(t,l[1])?l[0]:(n=n(),a.memoizedState=[n,t],n)}function Pm(n,t,a){return(zi&21)===0?(n.baseState&&(n.baseState=!1,ir=!0),n.memoizedState=a):(zr(a,t)||(a=wi(),Jn.lanes|=a,$i|=a,n.baseState=!0),t)}function Bb(n,t){var a=hn;hn=a!==0&&4>a?a:4,n(!0);var l=Su.transition;Su.transition={};try{n(!1),t()}finally{hn=a,Su.transition=l}}function Mm(){return Nr().memoizedState}function jb(n,t,a){var l=oi(n);if(a={lane:l,action:a,hasEagerState:!1,eagerState:null,next:null},Dm(n))Bm(t,a);else if(a=pm(n,t,a,l),a!==null){var u=Zt();Vr(a,n,l,u),jm(a,t,l)}}function Fb(n,t,a){var l=oi(n),u={lane:l,action:a,hasEagerState:!1,eagerState:null,next:null};if(Dm(n))Bm(t,u);else{var m=n.alternate;if(n.lanes===0&&(m===null||m.lanes===0)&&(m=t.lastRenderedReducer,m!==null))try{var y=t.lastRenderedState,R=m(y,a);if(u.hasEagerState=!0,u.eagerState=R,zr(R,y)){var W=t.interleaved;W===null?(u.next=u,_u(t)):(u.next=W.next,W.next=u),t.interleaved=u;return}}catch{}finally{}a=pm(n,t,u,l),a!==null&&(u=Zt(),Vr(a,n,l,u),jm(a,t,l))}}function Dm(n){var t=n.alternate;return n===Jn||t!==null&&t===Jn}function Bm(n,t){vl=hc=!0;var a=n.pending;a===null?t.next=t:(t.next=a.next,a.next=t),n.pending=t}function jm(n,t,a){if((a&4194240)!==0){var l=t.lanes;l&=n.pendingLanes,a|=l,t.lanes=a,Ci(n,a)}}var yc={readContext:Or,useCallback:$t,useContext:$t,useEffect:$t,useImperativeHandle:$t,useInsertionEffect:$t,useLayoutEffect:$t,useMemo:$t,useReducer:$t,useRef:$t,useState:$t,useDebugValue:$t,useDeferredValue:$t,useTransition:$t,useMutableSource:$t,useSyncExternalStore:$t,useId:$t,unstable_isNewReconciler:!1},zb={readContext:Or,useCallback:function(n,t){return io().memoizedState=[n,t===void 0?null:t],n},useContext:Or,useEffect:Tm,useImperativeHandle:function(n,t,a){return a=a!=null?a.concat([n]):null,gc(4194308,4,Nm.bind(null,t,n),a)},useLayoutEffect:function(n,t){return gc(4194308,4,n,t)},useInsertionEffect:function(n,t){return gc(4,2,n,t)},useMemo:function(n,t){var a=io();return t=t===void 0?null:t,n=n(),a.memoizedState=[n,t],n},useReducer:function(n,t,a){var l=io();return t=a!==void 0?a(t):t,l.memoizedState=l.baseState=t,n={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:n,lastRenderedState:t},l.queue=n,n=n.dispatch=jb.bind(null,Jn,n),[l.memoizedState,n]},useRef:function(n){var t=io();return n={current:n},t.memoizedState=n},useState:Em,useDebugValue:Ru,useDeferredValue:function(n){return io().memoizedState=n},useTransition:function(){var n=Em(!1),t=n[0];return n=Bb.bind(null,n[1]),io().memoizedState=n,[t,n]},useMutableSource:function(){},useSyncExternalStore:function(n,t,a){var l=Jn,u=io();if(Vn){if(a===void 0)throw Error(o(407));a=a()}else{if(a=t(),Ct===null)throw Error(o(349));(zi&30)!==0||_m(l,t,a)}u.memoizedState=a;var m={value:a,getSnapshot:t};return u.queue=m,Tm(km.bind(null,l,m,n),[n]),l.flags|=2048,bl(9,xm.bind(null,l,m,a,t),void 0,null),a},useId:function(){var n=io(),t=Ct.identifierPrefix;if(Vn){var a=Lo,l=Ao;a=(l&~(1<<32-Ft(l)-1)).toString(32)+a,t=":"+t+"R"+a,a=hl++,0<a&&(t+="H"+a.toString(32)),t+=":"}else a=Db++,t=":"+t+"r"+a.toString(32)+":";return n.memoizedState=t},unstable_isNewReconciler:!1},$b={readContext:Or,useCallback:Lm,useContext:Or,useEffect:Lu,useImperativeHandle:Am,useInsertionEffect:Im,useLayoutEffect:Om,useMemo:Rm,useReducer:Nu,useRef:Sm,useState:function(){return Nu(gl)},useDebugValue:Ru,useDeferredValue:function(n){var t=Nr();return Pm(t,yt.memoizedState,n)},useTransition:function(){var n=Nu(gl)[0],t=Nr().memoizedState;return[n,t]},useMutableSource:bm,useSyncExternalStore:ym,useId:Mm,unstable_isNewReconciler:!1},Wb={readContext:Or,useCallback:Lm,useContext:Or,useEffect:Lu,useImperativeHandle:Am,useInsertionEffect:Im,useLayoutEffect:Om,useMemo:Rm,useReducer:Au,useRef:Sm,useState:function(){return Au(gl)},useDebugValue:Ru,useDeferredValue:function(n){var t=Nr();return yt===null?t.memoizedState=n:Pm(t,yt.memoizedState,n)},useTransition:function(){var n=Au(gl)[0],t=Nr().memoizedState;return[n,t]},useMutableSource:bm,useSyncExternalStore:ym,useId:Mm,unstable_isNewReconciler:!1};function Wr(n,t){if(n&&n.defaultProps){t=q({},t),n=n.defaultProps;for(var a in n)t[a]===void 0&&(t[a]=n[a]);return t}return t}function Pu(n,t,a,l){t=n.memoizedState,a=a(l,t),a=a==null?t:q({},t,a),n.memoizedState=a,n.lanes===0&&(n.updateQueue.baseState=a)}var _c={isMounted:function(n){return(n=n._reactInternals)?de(n)===n:!1},enqueueSetState:function(n,t,a){n=n._reactInternals;var l=Zt(),u=oi(n),m=Po(l,u);m.payload=t,a!=null&&(m.callback=a),t=ei(n,m,u),t!==null&&(Vr(t,n,u,l),fc(t,n,u))},enqueueReplaceState:function(n,t,a){n=n._reactInternals;var l=Zt(),u=oi(n),m=Po(l,u);m.tag=1,m.payload=t,a!=null&&(m.callback=a),t=ei(n,m,u),t!==null&&(Vr(t,n,u,l),fc(t,n,u))},enqueueForceUpdate:function(n,t){n=n._reactInternals;var a=Zt(),l=oi(n),u=Po(a,l);u.tag=2,t!=null&&(u.callback=t),t=ei(n,u,l),t!==null&&(Vr(t,n,l,a),fc(t,n,l))}};function Fm(n,t,a,l,u,m,y){return n=n.stateNode,typeof n.shouldComponentUpdate=="function"?n.shouldComponentUpdate(l,m,y):t.prototype&&t.prototype.isPureReactComponent?!ol(a,l)||!ol(u,m):!0}function zm(n,t,a){var l=!1,u=Zo,m=t.contextType;return typeof m=="object"&&m!==null?m=Or(m):(u=or(t)?Mi:zt.current,l=t.contextTypes,m=(l=l!=null)?_a(n,u):Zo),t=new t(a,m),n.memoizedState=t.state!==null&&t.state!==void 0?t.state:null,t.updater=_c,n.stateNode=t,t._reactInternals=n,l&&(n=n.stateNode,n.__reactInternalMemoizedUnmaskedChildContext=u,n.__reactInternalMemoizedMaskedChildContext=m),t}function $m(n,t,a,l){n=t.state,typeof t.componentWillReceiveProps=="function"&&t.componentWillReceiveProps(a,l),typeof t.UNSAFE_componentWillReceiveProps=="function"&&t.UNSAFE_componentWillReceiveProps(a,l),t.state!==n&&_c.enqueueReplaceState(t,t.state,null)}function Mu(n,t,a,l){var u=n.stateNode;u.props=a,u.state=n.memoizedState,u.refs={},xu(n);var m=t.contextType;typeof m=="object"&&m!==null?u.context=Or(m):(m=or(t)?Mi:zt.current,u.context=_a(n,m)),u.state=n.memoizedState,m=t.getDerivedStateFromProps,typeof m=="function"&&(Pu(n,t,m,a),u.state=n.memoizedState),typeof t.getDerivedStateFromProps=="function"||typeof u.getSnapshotBeforeUpdate=="function"||typeof u.UNSAFE_componentWillMount!="function"&&typeof u.componentWillMount!="function"||(t=u.state,typeof u.componentWillMount=="function"&&u.componentWillMount(),typeof u.UNSAFE_componentWillMount=="function"&&u.UNSAFE_componentWillMount(),t!==u.state&&_c.enqueueReplaceState(u,u.state,null),pc(n,a,u,l),u.state=n.memoizedState),typeof u.componentDidMount=="function"&&(n.flags|=4194308)}function Ia(n,t){try{var a="",l=t;do a+=oe(l),l=l.return;while(l);var u=a}catch(m){u=`
Error generating stack: `+m.message+`
`+m.stack}return{value:n,source:t,stack:u,digest:null}}function Du(n,t,a){return{value:n,source:null,stack:a??null,digest:t??null}}function Bu(n,t){try{console.error(t.value)}catch(a){setTimeout(function(){throw a})}}var Ub=typeof WeakMap=="function"?WeakMap:Map;function Wm(n,t,a){a=Po(-1,a),a.tag=3,a.payload={element:null};var l=t.value;return a.callback=function(){Tc||(Tc=!0,Qu=l),Bu(n,t)},a}function Um(n,t,a){a=Po(-1,a),a.tag=3;var l=n.type.getDerivedStateFromError;if(typeof l=="function"){var u=t.value;a.payload=function(){return l(u)},a.callback=function(){Bu(n,t)}}var m=n.stateNode;return m!==null&&typeof m.componentDidCatch=="function"&&(a.callback=function(){Bu(n,t),typeof l!="function"&&(ti===null?ti=new Set([this]):ti.add(this));var y=t.stack;this.componentDidCatch(t.value,{componentStack:y!==null?y:""})}),a}function Hm(n,t,a){var l=n.pingCache;if(l===null){l=n.pingCache=new Ub;var u=new Set;l.set(t,u)}else u=l.get(t),u===void 0&&(u=new Set,l.set(t,u));u.has(a)||(u.add(a),n=ry.bind(null,n,t,a),t.then(n,n))}function Vm(n){do{var t;if((t=n.tag===13)&&(t=n.memoizedState,t=t!==null?t.dehydrated!==null:!0),t)return n;n=n.return}while(n!==null);return null}function Km(n,t,a,l,u){return(n.mode&1)===0?(n===t?n.flags|=65536:(n.flags|=128,a.flags|=131072,a.flags&=-52805,a.tag===1&&(a.alternate===null?a.tag=17:(t=Po(-1,1),t.tag=2,ei(a,t,1))),a.lanes|=1),n):(n.flags|=65536,n.lanes=u,n)}var Hb=j.ReactCurrentOwner,ir=!1;function Yt(n,t,a,l){t.child=n===null?fm(t,null,a,l):Ca(t,n.child,a,l)}function Gm(n,t,a,l,u){a=a.render;var m=t.ref;return Sa(t,u),l=Iu(n,t,a,l,m,u),a=Ou(),n!==null&&!ir?(t.updateQueue=n.updateQueue,t.flags&=-2053,n.lanes&=~u,Mo(n,t,u)):(Vn&&a&&du(t),t.flags|=1,Yt(n,t,l,u),t.child)}function qm(n,t,a,l,u){if(n===null){var m=a.type;return typeof m=="function"&&!id(m)&&m.defaultProps===void 0&&a.compare===null&&a.defaultProps===void 0?(t.tag=15,t.type=m,Xm(n,t,m,l,u)):(n=Rc(a.type,null,l,t,t.mode,u),n.ref=t.ref,n.return=t,t.child=n)}if(m=n.child,(n.lanes&u)===0){var y=m.memoizedProps;if(a=a.compare,a=a!==null?a:ol,a(y,l)&&n.ref===t.ref)return Mo(n,t,u)}return t.flags|=1,n=ai(m,l),n.ref=t.ref,n.return=t,t.child=n}function Xm(n,t,a,l,u){if(n!==null){var m=n.memoizedProps;if(ol(m,l)&&n.ref===t.ref)if(ir=!1,t.pendingProps=l=m,(n.lanes&u)!==0)(n.flags&131072)!==0&&(ir=!0);else return t.lanes=n.lanes,Mo(n,t,u)}return ju(n,t,a,l,u)}function Ym(n,t,a){var l=t.pendingProps,u=l.children,m=n!==null?n.memoizedState:null;if(l.mode==="hidden")if((t.mode&1)===0)t.memoizedState={baseLanes:0,cachePool:null,transitions:null},Pn(Na,_r),_r|=a;else{if((a&1073741824)===0)return n=m!==null?m.baseLanes|a:a,t.lanes=t.childLanes=1073741824,t.memoizedState={baseLanes:n,cachePool:null,transitions:null},t.updateQueue=null,Pn(Na,_r),_r|=n,null;t.memoizedState={baseLanes:0,cachePool:null,transitions:null},l=m!==null?m.baseLanes:a,Pn(Na,_r),_r|=l}else m!==null?(l=m.baseLanes|a,t.memoizedState=null):l=a,Pn(Na,_r),_r|=l;return Yt(n,t,u,a),t.child}function Zm(n,t){var a=t.ref;(n===null&&a!==null||n!==null&&n.ref!==a)&&(t.flags|=512,t.flags|=2097152)}function ju(n,t,a,l,u){var m=or(a)?Mi:zt.current;return m=_a(t,m),Sa(t,u),a=Iu(n,t,a,l,m,u),l=Ou(),n!==null&&!ir?(t.updateQueue=n.updateQueue,t.flags&=-2053,n.lanes&=~u,Mo(n,t,u)):(Vn&&l&&du(t),t.flags|=1,Yt(n,t,a,u),t.child)}function Qm(n,t,a,l,u){if(or(a)){var m=!0;oc(t)}else m=!1;if(Sa(t,u),t.stateNode===null)kc(n,t),zm(t,a,l),Mu(t,a,l,u),l=!0;else if(n===null){var y=t.stateNode,R=t.memoizedProps;y.props=R;var W=y.context,se=a.contextType;typeof se=="object"&&se!==null?se=Or(se):(se=or(a)?Mi:zt.current,se=_a(t,se));var be=a.getDerivedStateFromProps,ye=typeof be=="function"||typeof y.getSnapshotBeforeUpdate=="function";ye||typeof y.UNSAFE_componentWillReceiveProps!="function"&&typeof y.componentWillReceiveProps!="function"||(R!==l||W!==se)&&$m(t,y,l,se),Jo=!1;var ge=t.memoizedState;y.state=ge,pc(t,l,y,u),W=t.memoizedState,R!==l||ge!==W||rr.current||Jo?(typeof be=="function"&&(Pu(t,a,be,l),W=t.memoizedState),(R=Jo||Fm(t,a,R,l,ge,W,se))?(ye||typeof y.UNSAFE_componentWillMount!="function"&&typeof y.componentWillMount!="function"||(typeof y.componentWillMount=="function"&&y.componentWillMount(),typeof y.UNSAFE_componentWillMount=="function"&&y.UNSAFE_componentWillMount()),typeof y.componentDidMount=="function"&&(t.flags|=4194308)):(typeof y.componentDidMount=="function"&&(t.flags|=4194308),t.memoizedProps=l,t.memoizedState=W),y.props=l,y.state=W,y.context=se,l=R):(typeof y.componentDidMount=="function"&&(t.flags|=4194308),l=!1)}else{y=t.stateNode,mm(n,t),R=t.memoizedProps,se=t.type===t.elementType?R:Wr(t.type,R),y.props=se,ye=t.pendingProps,ge=y.context,W=a.contextType,typeof W=="object"&&W!==null?W=Or(W):(W=or(a)?Mi:zt.current,W=_a(t,W));var Se=a.getDerivedStateFromProps;(be=typeof Se=="function"||typeof y.getSnapshotBeforeUpdate=="function")||typeof y.UNSAFE_componentWillReceiveProps!="function"&&typeof y.componentWillReceiveProps!="function"||(R!==ye||ge!==W)&&$m(t,y,l,W),Jo=!1,ge=t.memoizedState,y.state=ge,pc(t,l,y,u);var Ne=t.memoizedState;R!==ye||ge!==Ne||rr.current||Jo?(typeof Se=="function"&&(Pu(t,a,Se,l),Ne=t.memoizedState),(se=Jo||Fm(t,a,se,l,ge,Ne,W)||!1)?(be||typeof y.UNSAFE_componentWillUpdate!="function"&&typeof y.componentWillUpdate!="function"||(typeof y.componentWillUpdate=="function"&&y.componentWillUpdate(l,Ne,W),typeof y.UNSAFE_componentWillUpdate=="function"&&y.UNSAFE_componentWillUpdate(l,Ne,W)),typeof y.componentDidUpdate=="function"&&(t.flags|=4),typeof y.getSnapshotBeforeUpdate=="function"&&(t.flags|=1024)):(typeof y.componentDidUpdate!="function"||R===n.memoizedProps&&ge===n.memoizedState||(t.flags|=4),typeof y.getSnapshotBeforeUpdate!="function"||R===n.memoizedProps&&ge===n.memoizedState||(t.flags|=1024),t.memoizedProps=l,t.memoizedState=Ne),y.props=l,y.state=Ne,y.context=W,l=se):(typeof y.componentDidUpdate!="function"||R===n.memoizedProps&&ge===n.memoizedState||(t.flags|=4),typeof y.getSnapshotBeforeUpdate!="function"||R===n.memoizedProps&&ge===n.memoizedState||(t.flags|=1024),l=!1)}return Fu(n,t,a,l,m,u)}function Fu(n,t,a,l,u,m){Zm(n,t);var y=(t.flags&128)!==0;if(!l&&!y)return u&&rm(t,a,!1),Mo(n,t,m);l=t.stateNode,Hb.current=t;var R=y&&typeof a.getDerivedStateFromError!="function"?null:l.render();return t.flags|=1,n!==null&&y?(t.child=Ca(t,n.child,null,m),t.child=Ca(t,null,R,m)):Yt(n,t,R,m),t.memoizedState=l.state,u&&rm(t,a,!0),t.child}function Jm(n){var t=n.stateNode;t.pendingContext?nm(n,t.pendingContext,t.pendingContext!==t.context):t.context&&nm(n,t.context,!1),ku(n,t.containerInfo)}function ev(n,t,a,l,u){return wa(),vu(u),t.flags|=256,Yt(n,t,a,l),t.child}var zu={dehydrated:null,treeContext:null,retryLane:0};function $u(n){return{baseLanes:n,cachePool:null,transitions:null}}function nv(n,t,a){var l=t.pendingProps,u=Qn.current,m=!1,y=(t.flags&128)!==0,R;if((R=y)||(R=n!==null&&n.memoizedState===null?!1:(u&2)!==0),R?(m=!0,t.flags&=-129):(n===null||n.memoizedState!==null)&&(u|=1),Pn(Qn,u&1),n===null)return mu(t),n=t.memoizedState,n!==null&&(n=n.dehydrated,n!==null)?((t.mode&1)===0?t.lanes=1:n.data==="$!"?t.lanes=8:t.lanes=1073741824,null):(y=l.children,n=l.fallback,m?(l=t.mode,m=t.child,y={mode:"hidden",children:y},(l&1)===0&&m!==null?(m.childLanes=0,m.pendingProps=y):m=Pc(y,l,0,null),n=Vi(n,l,a,null),m.return=t,n.return=t,m.sibling=n,t.child=m,t.child.memoizedState=$u(a),t.memoizedState=zu,n):Wu(t,y));if(u=n.memoizedState,u!==null&&(R=u.dehydrated,R!==null))return Vb(n,t,y,l,R,u,a);if(m){m=l.fallback,y=t.mode,u=n.child,R=u.sibling;var W={mode:"hidden",children:l.children};return(y&1)===0&&t.child!==u?(l=t.child,l.childLanes=0,l.pendingProps=W,t.deletions=null):(l=ai(u,W),l.subtreeFlags=u.subtreeFlags&14680064),R!==null?m=ai(R,m):(m=Vi(m,y,a,null),m.flags|=2),m.return=t,l.return=t,l.sibling=m,t.child=l,l=m,m=t.child,y=n.child.memoizedState,y=y===null?$u(a):{baseLanes:y.baseLanes|a,cachePool:null,transitions:y.transitions},m.memoizedState=y,m.childLanes=n.childLanes&~a,t.memoizedState=zu,l}return m=n.child,n=m.sibling,l=ai(m,{mode:"visible",children:l.children}),(t.mode&1)===0&&(l.lanes=a),l.return=t,l.sibling=null,n!==null&&(a=t.deletions,a===null?(t.deletions=[n],t.flags|=16):a.push(n)),t.child=l,t.memoizedState=null,l}function Wu(n,t){return t=Pc({mode:"visible",children:t},n.mode,0,null),t.return=n,n.child=t}function xc(n,t,a,l){return l!==null&&vu(l),Ca(t,n.child,null,a),n=Wu(t,t.pendingProps.children),n.flags|=2,t.memoizedState=null,n}function Vb(n,t,a,l,u,m,y){if(a)return t.flags&256?(t.flags&=-257,l=Du(Error(o(422))),xc(n,t,y,l)):t.memoizedState!==null?(t.child=n.child,t.flags|=128,null):(m=l.fallback,u=t.mode,l=Pc({mode:"visible",children:l.children},u,0,null),m=Vi(m,u,y,null),m.flags|=2,l.return=t,m.return=t,l.sibling=m,t.child=l,(t.mode&1)!==0&&Ca(t,n.child,null,y),t.child.memoizedState=$u(y),t.memoizedState=zu,m);if((t.mode&1)===0)return xc(n,t,y,null);if(u.data==="$!"){if(l=u.nextSibling&&u.nextSibling.dataset,l)var R=l.dgst;return l=R,m=Error(o(419)),l=Du(m,l,void 0),xc(n,t,y,l)}if(R=(y&n.childLanes)!==0,ir||R){if(l=Ct,l!==null){switch(y&-y){case 4:u=2;break;case 16:u=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:u=32;break;case 536870912:u=268435456;break;default:u=0}u=(u&(l.suspendedLanes|y))!==0?0:u,u!==0&&u!==m.retryLane&&(m.retryLane=u,Ro(n,u),Vr(l,n,u,-1))}return od(),l=Du(Error(o(421))),xc(n,t,y,l)}return u.data==="$?"?(t.flags|=128,t.child=n.child,t=oy.bind(null,n),u._reactRetry=t,null):(n=m.treeContext,yr=Xo(u.nextSibling),br=t,Vn=!0,$r=null,n!==null&&(Tr[Ir++]=Ao,Tr[Ir++]=Lo,Tr[Ir++]=Di,Ao=n.id,Lo=n.overflow,Di=t),t=Wu(t,l.children),t.flags|=4096,t)}function tv(n,t,a){n.lanes|=t;var l=n.alternate;l!==null&&(l.lanes|=t),yu(n.return,t,a)}function Uu(n,t,a,l,u){var m=n.memoizedState;m===null?n.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:l,tail:a,tailMode:u}:(m.isBackwards=t,m.rendering=null,m.renderingStartTime=0,m.last=l,m.tail=a,m.tailMode=u)}function rv(n,t,a){var l=t.pendingProps,u=l.revealOrder,m=l.tail;if(Yt(n,t,l.children,a),l=Qn.current,(l&2)!==0)l=l&1|2,t.flags|=128;else{if(n!==null&&(n.flags&128)!==0)e:for(n=t.child;n!==null;){if(n.tag===13)n.memoizedState!==null&&tv(n,a,t);else if(n.tag===19)tv(n,a,t);else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===t)break e;for(;n.sibling===null;){if(n.return===null||n.return===t)break e;n=n.return}n.sibling.return=n.return,n=n.sibling}l&=1}if(Pn(Qn,l),(t.mode&1)===0)t.memoizedState=null;else switch(u){case"forwards":for(a=t.child,u=null;a!==null;)n=a.alternate,n!==null&&mc(n)===null&&(u=a),a=a.sibling;a=u,a===null?(u=t.child,t.child=null):(u=a.sibling,a.sibling=null),Uu(t,!1,u,a,m);break;case"backwards":for(a=null,u=t.child,t.child=null;u!==null;){if(n=u.alternate,n!==null&&mc(n)===null){t.child=u;break}n=u.sibling,u.sibling=a,a=u,u=n}Uu(t,!0,a,null,m);break;case"together":Uu(t,!1,null,null,void 0);break;default:t.memoizedState=null}return t.child}function kc(n,t){(t.mode&1)===0&&n!==null&&(n.alternate=null,t.alternate=null,t.flags|=2)}function Mo(n,t,a){if(n!==null&&(t.dependencies=n.dependencies),$i|=t.lanes,(a&t.childLanes)===0)return null;if(n!==null&&t.child!==n.child)throw Error(o(153));if(t.child!==null){for(n=t.child,a=ai(n,n.pendingProps),t.child=a,a.return=t;n.sibling!==null;)n=n.sibling,a=a.sibling=ai(n,n.pendingProps),a.return=t;a.sibling=null}return t.child}function Kb(n,t,a){switch(t.tag){case 3:Jm(t),wa();break;case 5:gm(t);break;case 1:or(t.type)&&oc(t);break;case 4:ku(t,t.stateNode.containerInfo);break;case 10:var l=t.type._context,u=t.memoizedProps.value;Pn(uc,l._currentValue),l._currentValue=u;break;case 13:if(l=t.memoizedState,l!==null)return l.dehydrated!==null?(Pn(Qn,Qn.current&1),t.flags|=128,null):(a&t.child.childLanes)!==0?nv(n,t,a):(Pn(Qn,Qn.current&1),n=Mo(n,t,a),n!==null?n.sibling:null);Pn(Qn,Qn.current&1);break;case 19:if(l=(a&t.childLanes)!==0,(n.flags&128)!==0){if(l)return rv(n,t,a);t.flags|=128}if(u=t.memoizedState,u!==null&&(u.rendering=null,u.tail=null,u.lastEffect=null),Pn(Qn,Qn.current),l)break;return null;case 22:case 23:return t.lanes=0,Ym(n,t,a)}return Mo(n,t,a)}var ov,Hu,iv,av;ov=function(n,t){for(var a=t.child;a!==null;){if(a.tag===5||a.tag===6)n.appendChild(a.stateNode);else if(a.tag!==4&&a.child!==null){a.child.return=a,a=a.child;continue}if(a===t)break;for(;a.sibling===null;){if(a.return===null||a.return===t)return;a=a.return}a.sibling.return=a.return,a=a.sibling}},Hu=function(){},iv=function(n,t,a,l){var u=n.memoizedProps;if(u!==l){n=t.stateNode,Fi(oo.current);var m=null;switch(a){case"input":u=tn(n,u),l=tn(n,l),m=[];break;case"select":u=q({},u,{value:void 0}),l=q({},l,{value:void 0}),m=[];break;case"textarea":u=je(n,u),l=je(n,l),m=[];break;default:typeof u.onClick!="function"&&typeof l.onClick=="function"&&(n.onclick=nc)}En(a,l);var y;a=null;for(se in u)if(!l.hasOwnProperty(se)&&u.hasOwnProperty(se)&&u[se]!=null)if(se==="style"){var R=u[se];for(y in R)R.hasOwnProperty(y)&&(a||(a={}),a[y]="")}else se!=="dangerouslySetInnerHTML"&&se!=="children"&&se!=="suppressContentEditableWarning"&&se!=="suppressHydrationWarning"&&se!=="autoFocus"&&(c.hasOwnProperty(se)?m||(m=[]):(m=m||[]).push(se,null));for(se in l){var W=l[se];if(R=u!=null?u[se]:void 0,l.hasOwnProperty(se)&&W!==R&&(W!=null||R!=null))if(se==="style")if(R){for(y in R)!R.hasOwnProperty(y)||W&&W.hasOwnProperty(y)||(a||(a={}),a[y]="");for(y in W)W.hasOwnProperty(y)&&R[y]!==W[y]&&(a||(a={}),a[y]=W[y])}else a||(m||(m=[]),m.push(se,a)),a=W;else se==="dangerouslySetInnerHTML"?(W=W?W.__html:void 0,R=R?R.__html:void 0,W!=null&&R!==W&&(m=m||[]).push(se,W)):se==="children"?typeof W!="string"&&typeof W!="number"||(m=m||[]).push(se,""+W):se!=="suppressContentEditableWarning"&&se!=="suppressHydrationWarning"&&(c.hasOwnProperty(se)?(W!=null&&se==="onScroll"&&jn("scroll",n),m||R===W||(m=[])):(m=m||[]).push(se,W))}a&&(m=m||[]).push("style",a);var se=m;(t.updateQueue=se)&&(t.flags|=4)}},av=function(n,t,a,l){a!==l&&(t.flags|=4)};function yl(n,t){if(!Vn)switch(n.tailMode){case"hidden":t=n.tail;for(var a=null;t!==null;)t.alternate!==null&&(a=t),t=t.sibling;a===null?n.tail=null:a.sibling=null;break;case"collapsed":a=n.tail;for(var l=null;a!==null;)a.alternate!==null&&(l=a),a=a.sibling;l===null?t||n.tail===null?n.tail=null:n.tail.sibling=null:l.sibling=null}}function Wt(n){var t=n.alternate!==null&&n.alternate.child===n.child,a=0,l=0;if(t)for(var u=n.child;u!==null;)a|=u.lanes|u.childLanes,l|=u.subtreeFlags&14680064,l|=u.flags&14680064,u.return=n,u=u.sibling;else for(u=n.child;u!==null;)a|=u.lanes|u.childLanes,l|=u.subtreeFlags,l|=u.flags,u.return=n,u=u.sibling;return n.subtreeFlags|=l,n.childLanes=a,t}function Gb(n,t,a){var l=t.pendingProps;switch(fu(t),t.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Wt(t),null;case 1:return or(t.type)&&rc(),Wt(t),null;case 3:return l=t.stateNode,Ta(),Fn(rr),Fn(zt),Eu(),l.pendingContext&&(l.context=l.pendingContext,l.pendingContext=null),(n===null||n.child===null)&&(cc(t)?t.flags|=4:n===null||n.memoizedState.isDehydrated&&(t.flags&256)===0||(t.flags|=1024,$r!==null&&(nd($r),$r=null))),Hu(n,t),Wt(t),null;case 5:wu(t);var u=Fi(ml.current);if(a=t.type,n!==null&&t.stateNode!=null)iv(n,t,a,l,u),n.ref!==t.ref&&(t.flags|=512,t.flags|=2097152);else{if(!l){if(t.stateNode===null)throw Error(o(166));return Wt(t),null}if(n=Fi(oo.current),cc(t)){l=t.stateNode,a=t.type;var m=t.memoizedProps;switch(l[ro]=t,l[sl]=m,n=(t.mode&1)!==0,a){case"dialog":jn("cancel",l),jn("close",l);break;case"iframe":case"object":case"embed":jn("load",l);break;case"video":case"audio":for(u=0;u<al.length;u++)jn(al[u],l);break;case"source":jn("error",l);break;case"img":case"image":case"link":jn("error",l),jn("load",l);break;case"details":jn("toggle",l);break;case"input":rn(l,m),jn("invalid",l);break;case"select":l._wrapperState={wasMultiple:!!m.multiple},jn("invalid",l);break;case"textarea":De(l,m),jn("invalid",l)}En(a,m),u=null;for(var y in m)if(m.hasOwnProperty(y)){var R=m[y];y==="children"?typeof R=="string"?l.textContent!==R&&(m.suppressHydrationWarning!==!0&&ec(l.textContent,R,n),u=["children",R]):typeof R=="number"&&l.textContent!==""+R&&(m.suppressHydrationWarning!==!0&&ec(l.textContent,R,n),u=["children",""+R]):c.hasOwnProperty(y)&&R!=null&&y==="onScroll"&&jn("scroll",l)}switch(a){case"input":Ee(l),an(l,m,!0);break;case"textarea":Ee(l),cn(l);break;case"select":case"option":break;default:typeof m.onClick=="function"&&(l.onclick=nc)}l=u,t.updateQueue=l,l!==null&&(t.flags|=4)}else{y=u.nodeType===9?u:u.ownerDocument,n==="http://www.w3.org/1999/xhtml"&&(n=sn(a)),n==="http://www.w3.org/1999/xhtml"?a==="script"?(n=y.createElement("div"),n.innerHTML="<script><\/script>",n=n.removeChild(n.firstChild)):typeof l.is=="string"?n=y.createElement(a,{is:l.is}):(n=y.createElement(a),a==="select"&&(y=n,l.multiple?y.multiple=!0:l.size&&(y.size=l.size))):n=y.createElementNS(n,a),n[ro]=t,n[sl]=l,ov(n,t,!1,!1),t.stateNode=n;e:{switch(y=xt(a,l),a){case"dialog":jn("cancel",n),jn("close",n),u=l;break;case"iframe":case"object":case"embed":jn("load",n),u=l;break;case"video":case"audio":for(u=0;u<al.length;u++)jn(al[u],n);u=l;break;case"source":jn("error",n),u=l;break;case"img":case"image":case"link":jn("error",n),jn("load",n),u=l;break;case"details":jn("toggle",n),u=l;break;case"input":rn(n,l),u=tn(n,l),jn("invalid",n);break;case"option":u=l;break;case"select":n._wrapperState={wasMultiple:!!l.multiple},u=q({},l,{value:void 0}),jn("invalid",n);break;case"textarea":De(n,l),u=je(n,l),jn("invalid",n);break;default:u=l}En(a,u),R=u;for(m in R)if(R.hasOwnProperty(m)){var W=R[m];m==="style"?nt(n,W):m==="dangerouslySetInnerHTML"?(W=W?W.__html:void 0,W!=null&&fn(n,W)):m==="children"?typeof W=="string"?(a!=="textarea"||W!=="")&&Tn(n,W):typeof W=="number"&&Tn(n,""+W):m!=="suppressContentEditableWarning"&&m!=="suppressHydrationWarning"&&m!=="autoFocus"&&(c.hasOwnProperty(m)?W!=null&&m==="onScroll"&&jn("scroll",n):W!=null&&A(n,m,W,y))}switch(a){case"input":Ee(n),an(n,l,!1);break;case"textarea":Ee(n),cn(n);break;case"option":l.value!=null&&n.setAttribute("value",""+me(l.value));break;case"select":n.multiple=!!l.multiple,m=l.value,m!=null?Ce(n,!!l.multiple,m,!1):l.defaultValue!=null&&Ce(n,!!l.multiple,l.defaultValue,!0);break;default:typeof u.onClick=="function"&&(n.onclick=nc)}switch(a){case"button":case"input":case"select":case"textarea":l=!!l.autoFocus;break e;case"img":l=!0;break e;default:l=!1}}l&&(t.flags|=4)}t.ref!==null&&(t.flags|=512,t.flags|=2097152)}return Wt(t),null;case 6:if(n&&t.stateNode!=null)av(n,t,n.memoizedProps,l);else{if(typeof l!="string"&&t.stateNode===null)throw Error(o(166));if(a=Fi(ml.current),Fi(oo.current),cc(t)){if(l=t.stateNode,a=t.memoizedProps,l[ro]=t,(m=l.nodeValue!==a)&&(n=br,n!==null))switch(n.tag){case 3:ec(l.nodeValue,a,(n.mode&1)!==0);break;case 5:n.memoizedProps.suppressHydrationWarning!==!0&&ec(l.nodeValue,a,(n.mode&1)!==0)}m&&(t.flags|=4)}else l=(a.nodeType===9?a:a.ownerDocument).createTextNode(l),l[ro]=t,t.stateNode=l}return Wt(t),null;case 13:if(Fn(Qn),l=t.memoizedState,n===null||n.memoizedState!==null&&n.memoizedState.dehydrated!==null){if(Vn&&yr!==null&&(t.mode&1)!==0&&(t.flags&128)===0)sm(),wa(),t.flags|=98560,m=!1;else if(m=cc(t),l!==null&&l.dehydrated!==null){if(n===null){if(!m)throw Error(o(318));if(m=t.memoizedState,m=m!==null?m.dehydrated:null,!m)throw Error(o(317));m[ro]=t}else wa(),(t.flags&128)===0&&(t.memoizedState=null),t.flags|=4;Wt(t),m=!1}else $r!==null&&(nd($r),$r=null),m=!0;if(!m)return t.flags&65536?t:null}return(t.flags&128)!==0?(t.lanes=a,t):(l=l!==null,l!==(n!==null&&n.memoizedState!==null)&&l&&(t.child.flags|=8192,(t.mode&1)!==0&&(n===null||(Qn.current&1)!==0?_t===0&&(_t=3):od())),t.updateQueue!==null&&(t.flags|=4),Wt(t),null);case 4:return Ta(),Hu(n,t),n===null&&ll(t.stateNode.containerInfo),Wt(t),null;case 10:return bu(t.type._context),Wt(t),null;case 17:return or(t.type)&&rc(),Wt(t),null;case 19:if(Fn(Qn),m=t.memoizedState,m===null)return Wt(t),null;if(l=(t.flags&128)!==0,y=m.rendering,y===null)if(l)yl(m,!1);else{if(_t!==0||n!==null&&(n.flags&128)!==0)for(n=t.child;n!==null;){if(y=mc(n),y!==null){for(t.flags|=128,yl(m,!1),l=y.updateQueue,l!==null&&(t.updateQueue=l,t.flags|=4),t.subtreeFlags=0,l=a,a=t.child;a!==null;)m=a,n=l,m.flags&=14680066,y=m.alternate,y===null?(m.childLanes=0,m.lanes=n,m.child=null,m.subtreeFlags=0,m.memoizedProps=null,m.memoizedState=null,m.updateQueue=null,m.dependencies=null,m.stateNode=null):(m.childLanes=y.childLanes,m.lanes=y.lanes,m.child=y.child,m.subtreeFlags=0,m.deletions=null,m.memoizedProps=y.memoizedProps,m.memoizedState=y.memoizedState,m.updateQueue=y.updateQueue,m.type=y.type,n=y.dependencies,m.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),a=a.sibling;return Pn(Qn,Qn.current&1|2),t.child}n=n.sibling}m.tail!==null&&He()>Aa&&(t.flags|=128,l=!0,yl(m,!1),t.lanes=4194304)}else{if(!l)if(n=mc(y),n!==null){if(t.flags|=128,l=!0,a=n.updateQueue,a!==null&&(t.updateQueue=a,t.flags|=4),yl(m,!0),m.tail===null&&m.tailMode==="hidden"&&!y.alternate&&!Vn)return Wt(t),null}else 2*He()-m.renderingStartTime>Aa&&a!==1073741824&&(t.flags|=128,l=!0,yl(m,!1),t.lanes=4194304);m.isBackwards?(y.sibling=t.child,t.child=y):(a=m.last,a!==null?a.sibling=y:t.child=y,m.last=y)}return m.tail!==null?(t=m.tail,m.rendering=t,m.tail=t.sibling,m.renderingStartTime=He(),t.sibling=null,a=Qn.current,Pn(Qn,l?a&1|2:a&1),t):(Wt(t),null);case 22:case 23:return rd(),l=t.memoizedState!==null,n!==null&&n.memoizedState!==null!==l&&(t.flags|=8192),l&&(t.mode&1)!==0?(_r&1073741824)!==0&&(Wt(t),t.subtreeFlags&6&&(t.flags|=8192)):Wt(t),null;case 24:return null;case 25:return null}throw Error(o(156,t.tag))}function qb(n,t){switch(fu(t),t.tag){case 1:return or(t.type)&&rc(),n=t.flags,n&65536?(t.flags=n&-65537|128,t):null;case 3:return Ta(),Fn(rr),Fn(zt),Eu(),n=t.flags,(n&65536)!==0&&(n&128)===0?(t.flags=n&-65537|128,t):null;case 5:return wu(t),null;case 13:if(Fn(Qn),n=t.memoizedState,n!==null&&n.dehydrated!==null){if(t.alternate===null)throw Error(o(340));wa()}return n=t.flags,n&65536?(t.flags=n&-65537|128,t):null;case 19:return Fn(Qn),null;case 4:return Ta(),null;case 10:return bu(t.type._context),null;case 22:case 23:return rd(),null;case 24:return null;default:return null}}var wc=!1,Ut=!1,Xb=typeof WeakSet=="function"?WeakSet:Set,Ie=null;function Oa(n,t){var a=n.ref;if(a!==null)if(typeof a=="function")try{a(null)}catch(l){ot(n,t,l)}else a.current=null}function Vu(n,t,a){try{a()}catch(l){ot(n,t,l)}}var lv=!1;function Yb(n,t){if(ru=Li,n=Fp(),Xs(n)){if("selectionStart"in n)var a={start:n.selectionStart,end:n.selectionEnd};else e:{a=(a=n.ownerDocument)&&a.defaultView||window;var l=a.getSelection&&a.getSelection();if(l&&l.rangeCount!==0){a=l.anchorNode;var u=l.anchorOffset,m=l.focusNode;l=l.focusOffset;try{a.nodeType,m.nodeType}catch{a=null;break e}var y=0,R=-1,W=-1,se=0,be=0,ye=n,ge=null;n:for(;;){for(var Se;ye!==a||u!==0&&ye.nodeType!==3||(R=y+u),ye!==m||l!==0&&ye.nodeType!==3||(W=y+l),ye.nodeType===3&&(y+=ye.nodeValue.length),(Se=ye.firstChild)!==null;)ge=ye,ye=Se;for(;;){if(ye===n)break n;if(ge===a&&++se===u&&(R=y),ge===m&&++be===l&&(W=y),(Se=ye.nextSibling)!==null)break;ye=ge,ge=ye.parentNode}ye=Se}a=R===-1||W===-1?null:{start:R,end:W}}else a=null}a=a||{start:0,end:0}}else a=null;for(ou={focusedElem:n,selectionRange:a},Li=!1,Ie=t;Ie!==null;)if(t=Ie,n=t.child,(t.subtreeFlags&1028)!==0&&n!==null)n.return=t,Ie=n;else for(;Ie!==null;){t=Ie;try{var Ne=t.alternate;if((t.flags&1024)!==0)switch(t.tag){case 0:case 11:case 15:break;case 1:if(Ne!==null){var Re=Ne.memoizedProps,dt=Ne.memoizedState,te=t.stateNode,G=te.getSnapshotBeforeUpdate(t.elementType===t.type?Re:Wr(t.type,Re),dt);te.__reactInternalSnapshotBeforeUpdate=G}break;case 3:var ie=t.stateNode.containerInfo;ie.nodeType===1?ie.textContent="":ie.nodeType===9&&ie.documentElement&&ie.removeChild(ie.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(o(163))}}catch(xe){ot(t,t.return,xe)}if(n=t.sibling,n!==null){n.return=t.return,Ie=n;break}Ie=t.return}return Ne=lv,lv=!1,Ne}function _l(n,t,a){var l=t.updateQueue;if(l=l!==null?l.lastEffect:null,l!==null){var u=l=l.next;do{if((u.tag&n)===n){var m=u.destroy;u.destroy=void 0,m!==void 0&&Vu(t,a,m)}u=u.next}while(u!==l)}}function Cc(n,t){if(t=t.updateQueue,t=t!==null?t.lastEffect:null,t!==null){var a=t=t.next;do{if((a.tag&n)===n){var l=a.create;a.destroy=l()}a=a.next}while(a!==t)}}function Ku(n){var t=n.ref;if(t!==null){var a=n.stateNode;switch(n.tag){case 5:n=a;break;default:n=a}typeof t=="function"?t(n):t.current=n}}function cv(n){var t=n.alternate;t!==null&&(n.alternate=null,cv(t)),n.child=null,n.deletions=null,n.sibling=null,n.tag===5&&(t=n.stateNode,t!==null&&(delete t[ro],delete t[sl],delete t[cu],delete t[Lb],delete t[Rb])),n.stateNode=null,n.return=null,n.dependencies=null,n.memoizedProps=null,n.memoizedState=null,n.pendingProps=null,n.stateNode=null,n.updateQueue=null}function sv(n){return n.tag===5||n.tag===3||n.tag===4}function uv(n){e:for(;;){for(;n.sibling===null;){if(n.return===null||sv(n.return))return null;n=n.return}for(n.sibling.return=n.return,n=n.sibling;n.tag!==5&&n.tag!==6&&n.tag!==18;){if(n.flags&2||n.child===null||n.tag===4)continue e;n.child.return=n,n=n.child}if(!(n.flags&2))return n.stateNode}}function Gu(n,t,a){var l=n.tag;if(l===5||l===6)n=n.stateNode,t?a.nodeType===8?a.parentNode.insertBefore(n,t):a.insertBefore(n,t):(a.nodeType===8?(t=a.parentNode,t.insertBefore(n,a)):(t=a,t.appendChild(n)),a=a._reactRootContainer,a!=null||t.onclick!==null||(t.onclick=nc));else if(l!==4&&(n=n.child,n!==null))for(Gu(n,t,a),n=n.sibling;n!==null;)Gu(n,t,a),n=n.sibling}function qu(n,t,a){var l=n.tag;if(l===5||l===6)n=n.stateNode,t?a.insertBefore(n,t):a.appendChild(n);else if(l!==4&&(n=n.child,n!==null))for(qu(n,t,a),n=n.sibling;n!==null;)qu(n,t,a),n=n.sibling}var It=null,Ur=!1;function ni(n,t,a){for(a=a.child;a!==null;)dv(n,t,a),a=a.sibling}function dv(n,t,a){if(Xt&&typeof Xt.onCommitFiberUnmount=="function")try{Xt.onCommitFiberUnmount(jr,a)}catch{}switch(a.tag){case 5:Ut||Oa(a,t);case 6:var l=It,u=Ur;It=null,ni(n,t,a),It=l,Ur=u,It!==null&&(Ur?(n=It,a=a.stateNode,n.nodeType===8?n.parentNode.removeChild(a):n.removeChild(a)):It.removeChild(a.stateNode));break;case 18:It!==null&&(Ur?(n=It,a=a.stateNode,n.nodeType===8?lu(n.parentNode,a):n.nodeType===1&&lu(n,a),Vo(n)):lu(It,a.stateNode));break;case 4:l=It,u=Ur,It=a.stateNode.containerInfo,Ur=!0,ni(n,t,a),It=l,Ur=u;break;case 0:case 11:case 14:case 15:if(!Ut&&(l=a.updateQueue,l!==null&&(l=l.lastEffect,l!==null))){u=l=l.next;do{var m=u,y=m.destroy;m=m.tag,y!==void 0&&((m&2)!==0||(m&4)!==0)&&Vu(a,t,y),u=u.next}while(u!==l)}ni(n,t,a);break;case 1:if(!Ut&&(Oa(a,t),l=a.stateNode,typeof l.componentWillUnmount=="function"))try{l.props=a.memoizedProps,l.state=a.memoizedState,l.componentWillUnmount()}catch(R){ot(a,t,R)}ni(n,t,a);break;case 21:ni(n,t,a);break;case 22:a.mode&1?(Ut=(l=Ut)||a.memoizedState!==null,ni(n,t,a),Ut=l):ni(n,t,a);break;default:ni(n,t,a)}}function fv(n){var t=n.updateQueue;if(t!==null){n.updateQueue=null;var a=n.stateNode;a===null&&(a=n.stateNode=new Xb),t.forEach(function(l){var u=iy.bind(null,n,l);a.has(l)||(a.add(l),l.then(u,u))})}}function Hr(n,t){var a=t.deletions;if(a!==null)for(var l=0;l<a.length;l++){var u=a[l];try{var m=n,y=t,R=y;e:for(;R!==null;){switch(R.tag){case 5:It=R.stateNode,Ur=!1;break e;case 3:It=R.stateNode.containerInfo,Ur=!0;break e;case 4:It=R.stateNode.containerInfo,Ur=!0;break e}R=R.return}if(It===null)throw Error(o(160));dv(m,y,u),It=null,Ur=!1;var W=u.alternate;W!==null&&(W.return=null),u.return=null}catch(se){ot(u,t,se)}}if(t.subtreeFlags&12854)for(t=t.child;t!==null;)pv(t,n),t=t.sibling}function pv(n,t){var a=n.alternate,l=n.flags;switch(n.tag){case 0:case 11:case 14:case 15:if(Hr(t,n),ao(n),l&4){try{_l(3,n,n.return),Cc(3,n)}catch(Re){ot(n,n.return,Re)}try{_l(5,n,n.return)}catch(Re){ot(n,n.return,Re)}}break;case 1:Hr(t,n),ao(n),l&512&&a!==null&&Oa(a,a.return);break;case 5:if(Hr(t,n),ao(n),l&512&&a!==null&&Oa(a,a.return),n.flags&32){var u=n.stateNode;try{Tn(u,"")}catch(Re){ot(n,n.return,Re)}}if(l&4&&(u=n.stateNode,u!=null)){var m=n.memoizedProps,y=a!==null?a.memoizedProps:m,R=n.type,W=n.updateQueue;if(n.updateQueue=null,W!==null)try{R==="input"&&m.type==="radio"&&m.name!=null&&nn(u,m),xt(R,y);var se=xt(R,m);for(y=0;y<W.length;y+=2){var be=W[y],ye=W[y+1];be==="style"?nt(u,ye):be==="dangerouslySetInnerHTML"?fn(u,ye):be==="children"?Tn(u,ye):A(u,be,ye,se)}switch(R){case"input":Qe(u,m);break;case"textarea":qe(u,m);break;case"select":var ge=u._wrapperState.wasMultiple;u._wrapperState.wasMultiple=!!m.multiple;var Se=m.value;Se!=null?Ce(u,!!m.multiple,Se,!1):ge!==!!m.multiple&&(m.defaultValue!=null?Ce(u,!!m.multiple,m.defaultValue,!0):Ce(u,!!m.multiple,m.multiple?[]:"",!1))}u[sl]=m}catch(Re){ot(n,n.return,Re)}}break;case 6:if(Hr(t,n),ao(n),l&4){if(n.stateNode===null)throw Error(o(162));u=n.stateNode,m=n.memoizedProps;try{u.nodeValue=m}catch(Re){ot(n,n.return,Re)}}break;case 3:if(Hr(t,n),ao(n),l&4&&a!==null&&a.memoizedState.isDehydrated)try{Vo(t.containerInfo)}catch(Re){ot(n,n.return,Re)}break;case 4:Hr(t,n),ao(n);break;case 13:Hr(t,n),ao(n),u=n.child,u.flags&8192&&(m=u.memoizedState!==null,u.stateNode.isHidden=m,!m||u.alternate!==null&&u.alternate.memoizedState!==null||(Zu=He())),l&4&&fv(n);break;case 22:if(be=a!==null&&a.memoizedState!==null,n.mode&1?(Ut=(se=Ut)||be,Hr(t,n),Ut=se):Hr(t,n),ao(n),l&8192){if(se=n.memoizedState!==null,(n.stateNode.isHidden=se)&&!be&&(n.mode&1)!==0)for(Ie=n,be=n.child;be!==null;){for(ye=Ie=be;Ie!==null;){switch(ge=Ie,Se=ge.child,ge.tag){case 0:case 11:case 14:case 15:_l(4,ge,ge.return);break;case 1:Oa(ge,ge.return);var Ne=ge.stateNode;if(typeof Ne.componentWillUnmount=="function"){l=ge,a=ge.return;try{t=l,Ne.props=t.memoizedProps,Ne.state=t.memoizedState,Ne.componentWillUnmount()}catch(Re){ot(l,a,Re)}}break;case 5:Oa(ge,ge.return);break;case 22:if(ge.memoizedState!==null){hv(ye);continue}}Se!==null?(Se.return=ge,Ie=Se):hv(ye)}be=be.sibling}e:for(be=null,ye=n;;){if(ye.tag===5){if(be===null){be=ye;try{u=ye.stateNode,se?(m=u.style,typeof m.setProperty=="function"?m.setProperty("display","none","important"):m.display="none"):(R=ye.stateNode,W=ye.memoizedProps.style,y=W!=null&&W.hasOwnProperty("display")?W.display:null,R.style.display=wn("display",y))}catch(Re){ot(n,n.return,Re)}}}else if(ye.tag===6){if(be===null)try{ye.stateNode.nodeValue=se?"":ye.memoizedProps}catch(Re){ot(n,n.return,Re)}}else if((ye.tag!==22&&ye.tag!==23||ye.memoizedState===null||ye===n)&&ye.child!==null){ye.child.return=ye,ye=ye.child;continue}if(ye===n)break e;for(;ye.sibling===null;){if(ye.return===null||ye.return===n)break e;be===ye&&(be=null),ye=ye.return}be===ye&&(be=null),ye.sibling.return=ye.return,ye=ye.sibling}}break;case 19:Hr(t,n),ao(n),l&4&&fv(n);break;case 21:break;default:Hr(t,n),ao(n)}}function ao(n){var t=n.flags;if(t&2){try{e:{for(var a=n.return;a!==null;){if(sv(a)){var l=a;break e}a=a.return}throw Error(o(160))}switch(l.tag){case 5:var u=l.stateNode;l.flags&32&&(Tn(u,""),l.flags&=-33);var m=uv(n);qu(n,m,u);break;case 3:case 4:var y=l.stateNode.containerInfo,R=uv(n);Gu(n,R,y);break;default:throw Error(o(161))}}catch(W){ot(n,n.return,W)}n.flags&=-3}t&4096&&(n.flags&=-4097)}function Zb(n,t,a){Ie=n,mv(n)}function mv(n,t,a){for(var l=(n.mode&1)!==0;Ie!==null;){var u=Ie,m=u.child;if(u.tag===22&&l){var y=u.memoizedState!==null||wc;if(!y){var R=u.alternate,W=R!==null&&R.memoizedState!==null||Ut;R=wc;var se=Ut;if(wc=y,(Ut=W)&&!se)for(Ie=u;Ie!==null;)y=Ie,W=y.child,y.tag===22&&y.memoizedState!==null?gv(u):W!==null?(W.return=y,Ie=W):gv(u);for(;m!==null;)Ie=m,mv(m),m=m.sibling;Ie=u,wc=R,Ut=se}vv(n)}else(u.subtreeFlags&8772)!==0&&m!==null?(m.return=u,Ie=m):vv(n)}}function vv(n){for(;Ie!==null;){var t=Ie;if((t.flags&8772)!==0){var a=t.alternate;try{if((t.flags&8772)!==0)switch(t.tag){case 0:case 11:case 15:Ut||Cc(5,t);break;case 1:var l=t.stateNode;if(t.flags&4&&!Ut)if(a===null)l.componentDidMount();else{var u=t.elementType===t.type?a.memoizedProps:Wr(t.type,a.memoizedProps);l.componentDidUpdate(u,a.memoizedState,l.__reactInternalSnapshotBeforeUpdate)}var m=t.updateQueue;m!==null&&hm(t,m,l);break;case 3:var y=t.updateQueue;if(y!==null){if(a=null,t.child!==null)switch(t.child.tag){case 5:a=t.child.stateNode;break;case 1:a=t.child.stateNode}hm(t,y,a)}break;case 5:var R=t.stateNode;if(a===null&&t.flags&4){a=R;var W=t.memoizedProps;switch(t.type){case"button":case"input":case"select":case"textarea":W.autoFocus&&a.focus();break;case"img":W.src&&(a.src=W.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(t.memoizedState===null){var se=t.alternate;if(se!==null){var be=se.memoizedState;if(be!==null){var ye=be.dehydrated;ye!==null&&Vo(ye)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(o(163))}Ut||t.flags&512&&Ku(t)}catch(ge){ot(t,t.return,ge)}}if(t===n){Ie=null;break}if(a=t.sibling,a!==null){a.return=t.return,Ie=a;break}Ie=t.return}}function hv(n){for(;Ie!==null;){var t=Ie;if(t===n){Ie=null;break}var a=t.sibling;if(a!==null){a.return=t.return,Ie=a;break}Ie=t.return}}function gv(n){for(;Ie!==null;){var t=Ie;try{switch(t.tag){case 0:case 11:case 15:var a=t.return;try{Cc(4,t)}catch(W){ot(t,a,W)}break;case 1:var l=t.stateNode;if(typeof l.componentDidMount=="function"){var u=t.return;try{l.componentDidMount()}catch(W){ot(t,u,W)}}var m=t.return;try{Ku(t)}catch(W){ot(t,m,W)}break;case 5:var y=t.return;try{Ku(t)}catch(W){ot(t,y,W)}}}catch(W){ot(t,t.return,W)}if(t===n){Ie=null;break}var R=t.sibling;if(R!==null){R.return=t.return,Ie=R;break}Ie=t.return}}var Qb=Math.ceil,Ec=j.ReactCurrentDispatcher,Xu=j.ReactCurrentOwner,Ar=j.ReactCurrentBatchConfig,bn=0,Ct=null,ht=null,Ot=0,_r=0,Na=Yo(0),_t=0,xl=null,$i=0,Sc=0,Yu=0,kl=null,ar=null,Zu=0,Aa=1/0,Do=null,Tc=!1,Qu=null,ti=null,Ic=!1,ri=null,Oc=0,wl=0,Ju=null,Nc=-1,Ac=0;function Zt(){return(bn&6)!==0?He():Nc!==-1?Nc:Nc=He()}function oi(n){return(n.mode&1)===0?1:(bn&2)!==0&&Ot!==0?Ot&-Ot:Mb.transition!==null?(Ac===0&&(Ac=wi()),Ac):(n=hn,n!==0||(n=window.event,n=n===void 0?16:fa(n.type)),n)}function Vr(n,t,a,l){if(50<wl)throw wl=0,Ju=null,Error(o(185));to(n,a,l),((bn&2)===0||n!==Ct)&&(n===Ct&&((bn&2)===0&&(Sc|=a),_t===4&&ii(n,Ot)),lr(n,l),a===1&&bn===0&&(t.mode&1)===0&&(Aa=He()+500,ic&&Qo()))}function lr(n,t){var a=n.callbackNode;xi(n,t);var l=no(n,n===Ct?Ot:0);if(l===0)a!==null&&jt(a),n.callbackNode=null,n.callbackPriority=0;else if(t=l&-l,n.callbackPriority!==t){if(a!=null&&jt(a),t===1)n.tag===0?Pb(yv.bind(null,n)):om(yv.bind(null,n)),Nb(function(){(bn&6)===0&&Qo()}),a=null;else{switch(Ei(l)){case 1:a=fr;break;case 4:a=wr;break;case 16:a=Jt;break;case 536870912:a=Je;break;default:a=Jt}a=Tv(a,bv.bind(null,n))}n.callbackPriority=t,n.callbackNode=a}}function bv(n,t){if(Nc=-1,Ac=0,(bn&6)!==0)throw Error(o(327));var a=n.callbackNode;if(La()&&n.callbackNode!==a)return null;var l=no(n,n===Ct?Ot:0);if(l===0)return null;if((l&30)!==0||(l&n.expiredLanes)!==0||t)t=Lc(n,l);else{t=l;var u=bn;bn|=2;var m=xv();(Ct!==n||Ot!==t)&&(Do=null,Aa=He()+500,Ui(n,t));do try{ny();break}catch(R){_v(n,R)}while(!0);gu(),Ec.current=m,bn=u,ht!==null?t=0:(Ct=null,Ot=0,t=_t)}if(t!==0){if(t===2&&(u=ki(n),u!==0&&(l=u,t=ed(n,u))),t===1)throw a=xl,Ui(n,0),ii(n,l),lr(n,He()),a;if(t===6)ii(n,l);else{if(u=n.current.alternate,(l&30)===0&&!Jb(u)&&(t=Lc(n,l),t===2&&(m=ki(n),m!==0&&(l=m,t=ed(n,m))),t===1))throw a=xl,Ui(n,0),ii(n,l),lr(n,He()),a;switch(n.finishedWork=u,n.finishedLanes=l,t){case 0:case 1:throw Error(o(345));case 2:Hi(n,ar,Do);break;case 3:if(ii(n,l),(l&130023424)===l&&(t=Zu+500-He(),10<t)){if(no(n,0)!==0)break;if(u=n.suspendedLanes,(u&l)!==l){Zt(),n.pingedLanes|=n.suspendedLanes&u;break}n.timeoutHandle=au(Hi.bind(null,n,ar,Do),t);break}Hi(n,ar,Do);break;case 4:if(ii(n,l),(l&4194240)===l)break;for(t=n.eventTimes,u=-1;0<l;){var y=31-Ft(l);m=1<<y,y=t[y],y>u&&(u=y),l&=~m}if(l=u,l=He()-l,l=(120>l?120:480>l?480:1080>l?1080:1920>l?1920:3e3>l?3e3:4320>l?4320:1960*Qb(l/1960))-l,10<l){n.timeoutHandle=au(Hi.bind(null,n,ar,Do),l);break}Hi(n,ar,Do);break;case 5:Hi(n,ar,Do);break;default:throw Error(o(329))}}}return lr(n,He()),n.callbackNode===a?bv.bind(null,n):null}function ed(n,t){var a=kl;return n.current.memoizedState.isDehydrated&&(Ui(n,t).flags|=256),n=Lc(n,t),n!==2&&(t=ar,ar=a,t!==null&&nd(t)),n}function nd(n){ar===null?ar=n:ar.push.apply(ar,n)}function Jb(n){for(var t=n;;){if(t.flags&16384){var a=t.updateQueue;if(a!==null&&(a=a.stores,a!==null))for(var l=0;l<a.length;l++){var u=a[l],m=u.getSnapshot;u=u.value;try{if(!zr(m(),u))return!1}catch{return!1}}}if(a=t.child,t.subtreeFlags&16384&&a!==null)a.return=t,t=a;else{if(t===n)break;for(;t.sibling===null;){if(t.return===null||t.return===n)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function ii(n,t){for(t&=~Yu,t&=~Sc,n.suspendedLanes|=t,n.pingedLanes&=~t,n=n.expirationTimes;0<t;){var a=31-Ft(t),l=1<<a;n[a]=-1,t&=~l}}function yv(n){if((bn&6)!==0)throw Error(o(327));La();var t=no(n,0);if((t&1)===0)return lr(n,He()),null;var a=Lc(n,t);if(n.tag!==0&&a===2){var l=ki(n);l!==0&&(t=l,a=ed(n,l))}if(a===1)throw a=xl,Ui(n,0),ii(n,t),lr(n,He()),a;if(a===6)throw Error(o(345));return n.finishedWork=n.current.alternate,n.finishedLanes=t,Hi(n,ar,Do),lr(n,He()),null}function td(n,t){var a=bn;bn|=1;try{return n(t)}finally{bn=a,bn===0&&(Aa=He()+500,ic&&Qo())}}function Wi(n){ri!==null&&ri.tag===0&&(bn&6)===0&&La();var t=bn;bn|=1;var a=Ar.transition,l=hn;try{if(Ar.transition=null,hn=1,n)return n()}finally{hn=l,Ar.transition=a,bn=t,(bn&6)===0&&Qo()}}function rd(){_r=Na.current,Fn(Na)}function Ui(n,t){n.finishedWork=null,n.finishedLanes=0;var a=n.timeoutHandle;if(a!==-1&&(n.timeoutHandle=-1,Ob(a)),ht!==null)for(a=ht.return;a!==null;){var l=a;switch(fu(l),l.tag){case 1:l=l.type.childContextTypes,l!=null&&rc();break;case 3:Ta(),Fn(rr),Fn(zt),Eu();break;case 5:wu(l);break;case 4:Ta();break;case 13:Fn(Qn);break;case 19:Fn(Qn);break;case 10:bu(l.type._context);break;case 22:case 23:rd()}a=a.return}if(Ct=n,ht=n=ai(n.current,null),Ot=_r=t,_t=0,xl=null,Yu=Sc=$i=0,ar=kl=null,ji!==null){for(t=0;t<ji.length;t++)if(a=ji[t],l=a.interleaved,l!==null){a.interleaved=null;var u=l.next,m=a.pending;if(m!==null){var y=m.next;m.next=u,l.next=y}a.pending=l}ji=null}return n}function _v(n,t){do{var a=ht;try{if(gu(),vc.current=yc,hc){for(var l=Jn.memoizedState;l!==null;){var u=l.queue;u!==null&&(u.pending=null),l=l.next}hc=!1}if(zi=0,wt=yt=Jn=null,vl=!1,hl=0,Xu.current=null,a===null||a.return===null){_t=1,xl=t,ht=null;break}e:{var m=n,y=a.return,R=a,W=t;if(t=Ot,R.flags|=32768,W!==null&&typeof W=="object"&&typeof W.then=="function"){var se=W,be=R,ye=be.tag;if((be.mode&1)===0&&(ye===0||ye===11||ye===15)){var ge=be.alternate;ge?(be.updateQueue=ge.updateQueue,be.memoizedState=ge.memoizedState,be.lanes=ge.lanes):(be.updateQueue=null,be.memoizedState=null)}var Se=Vm(y);if(Se!==null){Se.flags&=-257,Km(Se,y,R,m,t),Se.mode&1&&Hm(m,se,t),t=Se,W=se;var Ne=t.updateQueue;if(Ne===null){var Re=new Set;Re.add(W),t.updateQueue=Re}else Ne.add(W);break e}else{if((t&1)===0){Hm(m,se,t),od();break e}W=Error(o(426))}}else if(Vn&&R.mode&1){var dt=Vm(y);if(dt!==null){(dt.flags&65536)===0&&(dt.flags|=256),Km(dt,y,R,m,t),vu(Ia(W,R));break e}}m=W=Ia(W,R),_t!==4&&(_t=2),kl===null?kl=[m]:kl.push(m),m=y;do{switch(m.tag){case 3:m.flags|=65536,t&=-t,m.lanes|=t;var te=Wm(m,W,t);vm(m,te);break e;case 1:R=W;var G=m.type,ie=m.stateNode;if((m.flags&128)===0&&(typeof G.getDerivedStateFromError=="function"||ie!==null&&typeof ie.componentDidCatch=="function"&&(ti===null||!ti.has(ie)))){m.flags|=65536,t&=-t,m.lanes|=t;var xe=Um(m,R,t);vm(m,xe);break e}}m=m.return}while(m!==null)}wv(a)}catch(Me){t=Me,ht===a&&a!==null&&(ht=a=a.return);continue}break}while(!0)}function xv(){var n=Ec.current;return Ec.current=yc,n===null?yc:n}function od(){(_t===0||_t===3||_t===2)&&(_t=4),Ct===null||($i&268435455)===0&&(Sc&268435455)===0||ii(Ct,Ot)}function Lc(n,t){var a=bn;bn|=2;var l=xv();(Ct!==n||Ot!==t)&&(Do=null,Ui(n,t));do try{ey();break}catch(u){_v(n,u)}while(!0);if(gu(),bn=a,Ec.current=l,ht!==null)throw Error(o(261));return Ct=null,Ot=0,_t}function ey(){for(;ht!==null;)kv(ht)}function ny(){for(;ht!==null&&!eo();)kv(ht)}function kv(n){var t=Sv(n.alternate,n,_r);n.memoizedProps=n.pendingProps,t===null?wv(n):ht=t,Xu.current=null}function wv(n){var t=n;do{var a=t.alternate;if(n=t.return,(t.flags&32768)===0){if(a=Gb(a,t,_r),a!==null){ht=a;return}}else{if(a=qb(a,t),a!==null){a.flags&=32767,ht=a;return}if(n!==null)n.flags|=32768,n.subtreeFlags=0,n.deletions=null;else{_t=6,ht=null;return}}if(t=t.sibling,t!==null){ht=t;return}ht=t=n}while(t!==null);_t===0&&(_t=5)}function Hi(n,t,a){var l=hn,u=Ar.transition;try{Ar.transition=null,hn=1,ty(n,t,a,l)}finally{Ar.transition=u,hn=l}return null}function ty(n,t,a,l){do La();while(ri!==null);if((bn&6)!==0)throw Error(o(327));a=n.finishedWork;var u=n.finishedLanes;if(a===null)return null;if(n.finishedWork=null,n.finishedLanes=0,a===n.current)throw Error(o(177));n.callbackNode=null,n.callbackPriority=0;var m=a.lanes|a.childLanes;if(Qa(n,m),n===Ct&&(ht=Ct=null,Ot=0),(a.subtreeFlags&2064)===0&&(a.flags&2064)===0||Ic||(Ic=!0,Tv(Jt,function(){return La(),null})),m=(a.flags&15990)!==0,(a.subtreeFlags&15990)!==0||m){m=Ar.transition,Ar.transition=null;var y=hn;hn=1;var R=bn;bn|=4,Xu.current=null,Yb(n,a),pv(a,n),kb(ou),Li=!!ru,ou=ru=null,n.current=a,Zb(a),xo(),bn=R,hn=y,Ar.transition=m}else n.current=a;if(Ic&&(Ic=!1,ri=n,Oc=u),m=n.pendingLanes,m===0&&(ti=null),la(a.stateNode),lr(n,He()),t!==null)for(l=n.onRecoverableError,a=0;a<t.length;a++)u=t[a],l(u.value,{componentStack:u.stack,digest:u.digest});if(Tc)throw Tc=!1,n=Qu,Qu=null,n;return(Oc&1)!==0&&n.tag!==0&&La(),m=n.pendingLanes,(m&1)!==0?n===Ju?wl++:(wl=0,Ju=n):wl=0,Qo(),null}function La(){if(ri!==null){var n=Ei(Oc),t=Ar.transition,a=hn;try{if(Ar.transition=null,hn=16>n?16:n,ri===null)var l=!1;else{if(n=ri,ri=null,Oc=0,(bn&6)!==0)throw Error(o(331));var u=bn;for(bn|=4,Ie=n.current;Ie!==null;){var m=Ie,y=m.child;if((Ie.flags&16)!==0){var R=m.deletions;if(R!==null){for(var W=0;W<R.length;W++){var se=R[W];for(Ie=se;Ie!==null;){var be=Ie;switch(be.tag){case 0:case 11:case 15:_l(8,be,m)}var ye=be.child;if(ye!==null)ye.return=be,Ie=ye;else for(;Ie!==null;){be=Ie;var ge=be.sibling,Se=be.return;if(cv(be),be===se){Ie=null;break}if(ge!==null){ge.return=Se,Ie=ge;break}Ie=Se}}}var Ne=m.alternate;if(Ne!==null){var Re=Ne.child;if(Re!==null){Ne.child=null;do{var dt=Re.sibling;Re.sibling=null,Re=dt}while(Re!==null)}}Ie=m}}if((m.subtreeFlags&2064)!==0&&y!==null)y.return=m,Ie=y;else e:for(;Ie!==null;){if(m=Ie,(m.flags&2048)!==0)switch(m.tag){case 0:case 11:case 15:_l(9,m,m.return)}var te=m.sibling;if(te!==null){te.return=m.return,Ie=te;break e}Ie=m.return}}var G=n.current;for(Ie=G;Ie!==null;){y=Ie;var ie=y.child;if((y.subtreeFlags&2064)!==0&&ie!==null)ie.return=y,Ie=ie;else e:for(y=G;Ie!==null;){if(R=Ie,(R.flags&2048)!==0)try{switch(R.tag){case 0:case 11:case 15:Cc(9,R)}}catch(Me){ot(R,R.return,Me)}if(R===y){Ie=null;break e}var xe=R.sibling;if(xe!==null){xe.return=R.return,Ie=xe;break e}Ie=R.return}}if(bn=u,Qo(),Xt&&typeof Xt.onPostCommitFiberRoot=="function")try{Xt.onPostCommitFiberRoot(jr,n)}catch{}l=!0}return l}finally{hn=a,Ar.transition=t}}return!1}function Cv(n,t,a){t=Ia(a,t),t=Wm(n,t,1),n=ei(n,t,1),t=Zt(),n!==null&&(to(n,1,t),lr(n,t))}function ot(n,t,a){if(n.tag===3)Cv(n,n,a);else for(;t!==null;){if(t.tag===3){Cv(t,n,a);break}else if(t.tag===1){var l=t.stateNode;if(typeof t.type.getDerivedStateFromError=="function"||typeof l.componentDidCatch=="function"&&(ti===null||!ti.has(l))){n=Ia(a,n),n=Um(t,n,1),t=ei(t,n,1),n=Zt(),t!==null&&(to(t,1,n),lr(t,n));break}}t=t.return}}function ry(n,t,a){var l=n.pingCache;l!==null&&l.delete(t),t=Zt(),n.pingedLanes|=n.suspendedLanes&a,Ct===n&&(Ot&a)===a&&(_t===4||_t===3&&(Ot&130023424)===Ot&&500>He()-Zu?Ui(n,0):Yu|=a),lr(n,t)}function Ev(n,t){t===0&&((n.mode&1)===0?t=1:(t=mr,mr<<=1,(mr&130023424)===0&&(mr=4194304)));var a=Zt();n=Ro(n,t),n!==null&&(to(n,t,a),lr(n,a))}function oy(n){var t=n.memoizedState,a=0;t!==null&&(a=t.retryLane),Ev(n,a)}function iy(n,t){var a=0;switch(n.tag){case 13:var l=n.stateNode,u=n.memoizedState;u!==null&&(a=u.retryLane);break;case 19:l=n.stateNode;break;default:throw Error(o(314))}l!==null&&l.delete(t),Ev(n,a)}var Sv;Sv=function(n,t,a){if(n!==null)if(n.memoizedProps!==t.pendingProps||rr.current)ir=!0;else{if((n.lanes&a)===0&&(t.flags&128)===0)return ir=!1,Kb(n,t,a);ir=(n.flags&131072)!==0}else ir=!1,Vn&&(t.flags&1048576)!==0&&im(t,lc,t.index);switch(t.lanes=0,t.tag){case 2:var l=t.type;kc(n,t),n=t.pendingProps;var u=_a(t,zt.current);Sa(t,a),u=Iu(null,t,l,n,u,a);var m=Ou();return t.flags|=1,typeof u=="object"&&u!==null&&typeof u.render=="function"&&u.$$typeof===void 0?(t.tag=1,t.memoizedState=null,t.updateQueue=null,or(l)?(m=!0,oc(t)):m=!1,t.memoizedState=u.state!==null&&u.state!==void 0?u.state:null,xu(t),u.updater=_c,t.stateNode=u,u._reactInternals=t,Mu(t,l,n,a),t=Fu(null,t,l,!0,m,a)):(t.tag=0,Vn&&m&&du(t),Yt(null,t,u,a),t=t.child),t;case 16:l=t.elementType;e:{switch(kc(n,t),n=t.pendingProps,u=l._init,l=u(l._payload),t.type=l,u=t.tag=ly(l),n=Wr(l,n),u){case 0:t=ju(null,t,l,n,a);break e;case 1:t=Qm(null,t,l,n,a);break e;case 11:t=Gm(null,t,l,n,a);break e;case 14:t=qm(null,t,l,Wr(l.type,n),a);break e}throw Error(o(306,l,""))}return t;case 0:return l=t.type,u=t.pendingProps,u=t.elementType===l?u:Wr(l,u),ju(n,t,l,u,a);case 1:return l=t.type,u=t.pendingProps,u=t.elementType===l?u:Wr(l,u),Qm(n,t,l,u,a);case 3:e:{if(Jm(t),n===null)throw Error(o(387));l=t.pendingProps,m=t.memoizedState,u=m.element,mm(n,t),pc(t,l,null,a);var y=t.memoizedState;if(l=y.element,m.isDehydrated)if(m={element:l,isDehydrated:!1,cache:y.cache,pendingSuspenseBoundaries:y.pendingSuspenseBoundaries,transitions:y.transitions},t.updateQueue.baseState=m,t.memoizedState=m,t.flags&256){u=Ia(Error(o(423)),t),t=ev(n,t,l,a,u);break e}else if(l!==u){u=Ia(Error(o(424)),t),t=ev(n,t,l,a,u);break e}else for(yr=Xo(t.stateNode.containerInfo.firstChild),br=t,Vn=!0,$r=null,a=fm(t,null,l,a),t.child=a;a;)a.flags=a.flags&-3|4096,a=a.sibling;else{if(wa(),l===u){t=Mo(n,t,a);break e}Yt(n,t,l,a)}t=t.child}return t;case 5:return gm(t),n===null&&mu(t),l=t.type,u=t.pendingProps,m=n!==null?n.memoizedProps:null,y=u.children,iu(l,u)?y=null:m!==null&&iu(l,m)&&(t.flags|=32),Zm(n,t),Yt(n,t,y,a),t.child;case 6:return n===null&&mu(t),null;case 13:return nv(n,t,a);case 4:return ku(t,t.stateNode.containerInfo),l=t.pendingProps,n===null?t.child=Ca(t,null,l,a):Yt(n,t,l,a),t.child;case 11:return l=t.type,u=t.pendingProps,u=t.elementType===l?u:Wr(l,u),Gm(n,t,l,u,a);case 7:return Yt(n,t,t.pendingProps,a),t.child;case 8:return Yt(n,t,t.pendingProps.children,a),t.child;case 12:return Yt(n,t,t.pendingProps.children,a),t.child;case 10:e:{if(l=t.type._context,u=t.pendingProps,m=t.memoizedProps,y=u.value,Pn(uc,l._currentValue),l._currentValue=y,m!==null)if(zr(m.value,y)){if(m.children===u.children&&!rr.current){t=Mo(n,t,a);break e}}else for(m=t.child,m!==null&&(m.return=t);m!==null;){var R=m.dependencies;if(R!==null){y=m.child;for(var W=R.firstContext;W!==null;){if(W.context===l){if(m.tag===1){W=Po(-1,a&-a),W.tag=2;var se=m.updateQueue;if(se!==null){se=se.shared;var be=se.pending;be===null?W.next=W:(W.next=be.next,be.next=W),se.pending=W}}m.lanes|=a,W=m.alternate,W!==null&&(W.lanes|=a),yu(m.return,a,t),R.lanes|=a;break}W=W.next}}else if(m.tag===10)y=m.type===t.type?null:m.child;else if(m.tag===18){if(y=m.return,y===null)throw Error(o(341));y.lanes|=a,R=y.alternate,R!==null&&(R.lanes|=a),yu(y,a,t),y=m.sibling}else y=m.child;if(y!==null)y.return=m;else for(y=m;y!==null;){if(y===t){y=null;break}if(m=y.sibling,m!==null){m.return=y.return,y=m;break}y=y.return}m=y}Yt(n,t,u.children,a),t=t.child}return t;case 9:return u=t.type,l=t.pendingProps.children,Sa(t,a),u=Or(u),l=l(u),t.flags|=1,Yt(n,t,l,a),t.child;case 14:return l=t.type,u=Wr(l,t.pendingProps),u=Wr(l.type,u),qm(n,t,l,u,a);case 15:return Xm(n,t,t.type,t.pendingProps,a);case 17:return l=t.type,u=t.pendingProps,u=t.elementType===l?u:Wr(l,u),kc(n,t),t.tag=1,or(l)?(n=!0,oc(t)):n=!1,Sa(t,a),zm(t,l,u),Mu(t,l,u,a),Fu(null,t,l,!0,n,a);case 19:return rv(n,t,a);case 22:return Ym(n,t,a)}throw Error(o(156,t.tag))};function Tv(n,t){return Br(n,t)}function ay(n,t,a,l){this.tag=n,this.key=a,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=l,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Lr(n,t,a,l){return new ay(n,t,a,l)}function id(n){return n=n.prototype,!(!n||!n.isReactComponent)}function ly(n){if(typeof n=="function")return id(n)?1:0;if(n!=null){if(n=n.$$typeof,n===re)return 11;if(n===fe)return 14}return 2}function ai(n,t){var a=n.alternate;return a===null?(a=Lr(n.tag,t,n.key,n.mode),a.elementType=n.elementType,a.type=n.type,a.stateNode=n.stateNode,a.alternate=n,n.alternate=a):(a.pendingProps=t,a.type=n.type,a.flags=0,a.subtreeFlags=0,a.deletions=null),a.flags=n.flags&14680064,a.childLanes=n.childLanes,a.lanes=n.lanes,a.child=n.child,a.memoizedProps=n.memoizedProps,a.memoizedState=n.memoizedState,a.updateQueue=n.updateQueue,t=n.dependencies,a.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},a.sibling=n.sibling,a.index=n.index,a.ref=n.ref,a}function Rc(n,t,a,l,u,m){var y=2;if(l=n,typeof n=="function")id(n)&&(y=1);else if(typeof n=="string")y=5;else e:switch(n){case J:return Vi(a.children,u,m,t);case B:y=8,u|=8;break;case Q:return n=Lr(12,a,t,u|2),n.elementType=Q,n.lanes=m,n;case F:return n=Lr(13,a,t,u),n.elementType=F,n.lanes=m,n;case H:return n=Lr(19,a,t,u),n.elementType=H,n.lanes=m,n;case ee:return Pc(a,u,m,t);default:if(typeof n=="object"&&n!==null)switch(n.$$typeof){case K:y=10;break e;case z:y=9;break e;case re:y=11;break e;case fe:y=14;break e;case ne:y=16,l=null;break e}throw Error(o(130,n==null?n:typeof n,""))}return t=Lr(y,a,t,u),t.elementType=n,t.type=l,t.lanes=m,t}function Vi(n,t,a,l){return n=Lr(7,n,l,t),n.lanes=a,n}function Pc(n,t,a,l){return n=Lr(22,n,l,t),n.elementType=ee,n.lanes=a,n.stateNode={isHidden:!1},n}function ad(n,t,a){return n=Lr(6,n,null,t),n.lanes=a,n}function ld(n,t,a){return t=Lr(4,n.children!==null?n.children:[],n.key,t),t.lanes=a,t.stateNode={containerInfo:n.containerInfo,pendingChildren:null,implementation:n.implementation},t}function cy(n,t,a,l,u){this.tag=t,this.containerInfo=n,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=wo(0),this.expirationTimes=wo(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=wo(0),this.identifierPrefix=l,this.onRecoverableError=u,this.mutableSourceEagerHydrationData=null}function cd(n,t,a,l,u,m,y,R,W){return n=new cy(n,t,a,R,W),t===1?(t=1,m===!0&&(t|=8)):t=0,m=Lr(3,null,null,t),n.current=m,m.stateNode=n,m.memoizedState={element:l,isDehydrated:a,cache:null,transitions:null,pendingSuspenseBoundaries:null},xu(m),n}function sy(n,t,a){var l=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:D,key:l==null?null:""+l,children:n,containerInfo:t,implementation:a}}function Iv(n){if(!n)return Zo;n=n._reactInternals;e:{if(de(n)!==n||n.tag!==1)throw Error(o(170));var t=n;do{switch(t.tag){case 3:t=t.stateNode.context;break e;case 1:if(or(t.type)){t=t.stateNode.__reactInternalMemoizedMergedChildContext;break e}}t=t.return}while(t!==null);throw Error(o(171))}if(n.tag===1){var a=n.type;if(or(a))return tm(n,a,t)}return t}function Ov(n,t,a,l,u,m,y,R,W){return n=cd(a,l,!0,n,u,m,y,R,W),n.context=Iv(null),a=n.current,l=Zt(),u=oi(a),m=Po(l,u),m.callback=t??null,ei(a,m,u),n.current.lanes=u,to(n,u,l),lr(n,l),n}function Mc(n,t,a,l){var u=t.current,m=Zt(),y=oi(u);return a=Iv(a),t.context===null?t.context=a:t.pendingContext=a,t=Po(m,y),t.payload={element:n},l=l===void 0?null:l,l!==null&&(t.callback=l),n=ei(u,t,y),n!==null&&(Vr(n,u,y,m),fc(n,u,y)),y}function Dc(n){if(n=n.current,!n.child)return null;switch(n.child.tag){case 5:return n.child.stateNode;default:return n.child.stateNode}}function Nv(n,t){if(n=n.memoizedState,n!==null&&n.dehydrated!==null){var a=n.retryLane;n.retryLane=a!==0&&a<t?a:t}}function sd(n,t){Nv(n,t),(n=n.alternate)&&Nv(n,t)}function uy(){return null}var Av=typeof reportError=="function"?reportError:function(n){console.error(n)};function ud(n){this._internalRoot=n}Bc.prototype.render=ud.prototype.render=function(n){var t=this._internalRoot;if(t===null)throw Error(o(409));Mc(n,t,null,null)},Bc.prototype.unmount=ud.prototype.unmount=function(){var n=this._internalRoot;if(n!==null){this._internalRoot=null;var t=n.containerInfo;Wi(function(){Mc(null,n,null,null)}),t[Oo]=null}};function Bc(n){this._internalRoot=n}Bc.prototype.unstable_scheduleHydration=function(n){if(n){var t=Eo();n={blockedOn:null,target:n,priority:t};for(var a=0;a<Yn.length&&t!==0&&t<Yn[a].priority;a++);Yn.splice(a,0,n),a===0&&Oi(n)}};function dd(n){return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11)}function jc(n){return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11&&(n.nodeType!==8||n.nodeValue!==" react-mount-point-unstable "))}function Lv(){}function dy(n,t,a,l,u){if(u){if(typeof l=="function"){var m=l;l=function(){var se=Dc(y);m.call(se)}}var y=Ov(t,l,n,0,null,!1,!1,"",Lv);return n._reactRootContainer=y,n[Oo]=y.current,ll(n.nodeType===8?n.parentNode:n),Wi(),y}for(;u=n.lastChild;)n.removeChild(u);if(typeof l=="function"){var R=l;l=function(){var se=Dc(W);R.call(se)}}var W=cd(n,0,!1,null,null,!1,!1,"",Lv);return n._reactRootContainer=W,n[Oo]=W.current,ll(n.nodeType===8?n.parentNode:n),Wi(function(){Mc(t,W,a,l)}),W}function Fc(n,t,a,l,u){var m=a._reactRootContainer;if(m){var y=m;if(typeof u=="function"){var R=u;u=function(){var W=Dc(y);R.call(W)}}Mc(t,y,n,u)}else y=dy(a,t,n,u,l);return Dc(y)}Si=function(n){switch(n.tag){case 3:var t=n.stateNode;if(t.current.memoizedState.isDehydrated){var a=vr(t.pendingLanes);a!==0&&(Ci(t,a|1),lr(t,He()),(bn&6)===0&&(Aa=He()+500,Qo()))}break;case 13:Wi(function(){var l=Ro(n,1);if(l!==null){var u=Zt();Vr(l,n,1,u)}}),sd(n,1)}},Co=function(n){if(n.tag===13){var t=Ro(n,134217728);if(t!==null){var a=Zt();Vr(t,n,134217728,a)}sd(n,134217728)}},Ti=function(n){if(n.tag===13){var t=oi(n),a=Ro(n,t);if(a!==null){var l=Zt();Vr(a,n,t,l)}sd(n,t)}},Eo=function(){return hn},So=function(n,t){var a=hn;try{return hn=n,t()}finally{hn=a}},vt=function(n,t,a){switch(t){case"input":if(Qe(n,a),t=a.name,a.type==="radio"&&t!=null){for(a=n;a.parentNode;)a=a.parentNode;for(a=a.querySelectorAll("input[name="+JSON.stringify(""+t)+'][type="radio"]'),t=0;t<a.length;t++){var l=a[t];if(l!==n&&l.form===n.form){var u=tc(l);if(!u)throw Error(o(90));Fe(l),Qe(l,u)}}}break;case"textarea":qe(n,a);break;case"select":t=a.value,t!=null&&Ce(n,!!a.multiple,t,!1)}},ut=td,Tt=Wi;var fy={usingClientEntryPoint:!1,Events:[ul,ba,tc,vn,Mt,td]},Cl={findFiberByHostInstance:Pi,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},py={bundleType:Cl.bundleType,version:Cl.version,rendererPackageName:Cl.rendererPackageName,rendererConfig:Cl.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:j.ReactCurrentDispatcher,findHostInstanceByFiber:function(n){return n=Bn(n),n===null?null:n.stateNode},findFiberByHostInstance:Cl.findFiberByHostInstance||uy,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var zc=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!zc.isDisabled&&zc.supportsFiber)try{jr=zc.inject(py),Xt=zc}catch{}}return cr.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=fy,cr.createPortal=function(n,t){var a=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!dd(t))throw Error(o(200));return sy(n,t,null,a)},cr.createRoot=function(n,t){if(!dd(n))throw Error(o(299));var a=!1,l="",u=Av;return t!=null&&(t.unstable_strictMode===!0&&(a=!0),t.identifierPrefix!==void 0&&(l=t.identifierPrefix),t.onRecoverableError!==void 0&&(u=t.onRecoverableError)),t=cd(n,1,!1,null,null,a,!1,l,u),n[Oo]=t.current,ll(n.nodeType===8?n.parentNode:n),new ud(t)},cr.findDOMNode=function(n){if(n==null)return null;if(n.nodeType===1)return n;var t=n._reactInternals;if(t===void 0)throw typeof n.render=="function"?Error(o(188)):(n=Object.keys(n).join(","),Error(o(268,n)));return n=Bn(t),n=n===null?null:n.stateNode,n},cr.flushSync=function(n){return Wi(n)},cr.hydrate=function(n,t,a){if(!jc(t))throw Error(o(200));return Fc(null,n,t,!0,a)},cr.hydrateRoot=function(n,t,a){if(!dd(n))throw Error(o(405));var l=a!=null&&a.hydratedSources||null,u=!1,m="",y=Av;if(a!=null&&(a.unstable_strictMode===!0&&(u=!0),a.identifierPrefix!==void 0&&(m=a.identifierPrefix),a.onRecoverableError!==void 0&&(y=a.onRecoverableError)),t=Ov(t,null,n,1,a??null,u,!1,m,y),n[Oo]=t.current,ll(n),l)for(n=0;n<l.length;n++)a=l[n],u=a._getVersion,u=u(a._source),t.mutableSourceEagerHydrationData==null?t.mutableSourceEagerHydrationData=[a,u]:t.mutableSourceEagerHydrationData.push(a,u);return new Bc(t)},cr.render=function(n,t,a){if(!jc(t))throw Error(o(200));return Fc(null,n,t,!1,a)},cr.unmountComponentAtNode=function(n){if(!jc(n))throw Error(o(40));return n._reactRootContainer?(Wi(function(){Fc(null,null,n,!1,function(){n._reactRootContainer=null,n[Oo]=null})}),!0):!1},cr.unstable_batchedUpdates=td,cr.unstable_renderSubtreeIntoContainer=function(n,t,a,l){if(!jc(a))throw Error(o(200));if(n==null||n._reactInternals===void 0)throw Error(o(38));return Fc(n,t,a,!1,l)},cr.version="18.3.1-next-f1338f8080-20240426",cr}var zv;function I0(){if(zv)return md.exports;zv=1;function e(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(e)}catch(r){console.error(r)}}return e(),md.exports=wy(),md.exports}var $v;function Cy(){if($v)return $c;$v=1;var e=I0();return $c.createRoot=e.createRoot,$c.hydrateRoot=e.hydrateRoot,$c}var Ey=Cy();function O0(e,r,{signal:o,edges:i}={}){let c,s=null;const d=i!=null&&i.includes("leading"),f=i==null||i.includes("trailing"),v=()=>{s!==null&&(e.apply(c,s),c=void 0,s=null)},h=()=>{f&&v(),C()};let g=null;const b=()=>{g!=null&&clearTimeout(g),g=setTimeout(()=>{g=null,h()},r)},_=()=>{g!==null&&(clearTimeout(g),g=null)},C=()=>{_(),c=void 0,s=null},T=()=>{v()},E=function(...w){if(o!=null&&o.aborted)return;c=this,s=w;const O=g==null;b(),d&&O&&v()};return E.schedule=b,E.cancel=C,E.flush=T,o==null||o.addEventListener("abort",C,{once:!0}),E}function Qt(){}function Sy(e){return e.charAt(0).toUpperCase()+e.slice(1).toLowerCase()}const Ty=new RegExp("\\p{Lu}?\\p{Ll}+|[0-9]+|\\p{Lu}+(?!\\p{Ll})|\\p{Emoji_Presentation}|\\p{Extended_Pictographic}|\\p{L}+","gu");function Iy(e){return Array.from(e.match(Ty)??[])}function Kn(e){const r=Iy(e);if(r.length===0)return"";const[o,...i]=r;return`${o.toLowerCase()}${i.map(c=>Sy(c)).join("")}`}function Oy(e){return Array.isArray(e)}function N0(e){return typeof e=="function"}function ea(e){return e==null}function Ny(e,r,o){return r=is(r),By(e,A0()?Reflect.construct(r,o||[],is(e).constructor):r.apply(e,o))}function A0(){try{var e=!Boolean.prototype.valueOf.call(Reflect.construct(Boolean,[],(function(){})))}catch{}return(A0=function(){return!!e})()}function Ay(e,r){var o=e==null?null:typeof Symbol<"u"&&e[Symbol.iterator]||e["@@iterator"];if(o!=null){var i,c,s,d,f=[],v=!0,h=!1;try{if(s=(o=o.call(e)).next,r===0){if(Object(o)!==o)return;v=!1}else for(;!(v=(i=s.call(o)).done)&&(f.push(i.value),f.length!==r);v=!0);}catch(g){h=!0,c=g}finally{try{if(!v&&o.return!=null&&(d=o.return(),Object(d)!==d))return}finally{if(h)throw c}}return f}}function Ly(e,r){if(typeof e!="object"||!e)return e;var o=e[Symbol.toPrimitive];if(o!==void 0){var i=o.call(e,r);if(typeof i!="object")return i;throw new TypeError("@@toPrimitive must return a primitive value.")}return(r==="string"?String:Number)(e)}function L0(e){var r=Ly(e,"string");return typeof r=="symbol"?r:r+""}function ra(e){return ra=typeof Symbol=="function"&&typeof Symbol.iterator=="symbol"?function(r){return typeof r}:function(r){return r&&typeof Symbol=="function"&&r.constructor===Symbol&&r!==Symbol.prototype?"symbol":typeof r},ra(e)}function Ry(e,r){if(!(e instanceof r))throw new TypeError("Cannot call a class as a function")}function Py(e,r){for(var o=0;r.length>o;o++){var i=r[o];i.enumerable=i.enumerable||!1,i.configurable=!0,"value"in i&&(i.writable=!0),Object.defineProperty(e,L0(i.key),i)}}function My(e,r,o){return r&&Py(e.prototype,r),Object.defineProperty(e,"prototype",{writable:!1}),e}function pe(e,r,o){return(r=L0(r))in e?Object.defineProperty(e,r,{value:o,enumerable:!0,configurable:!0,writable:!0}):e[r]=o,e}function Dy(e,r){if(typeof r!="function"&&r!==null)throw new TypeError("Super expression must either be null or a function");e.prototype=Object.create(r&&r.prototype,{constructor:{value:e,writable:!0,configurable:!0}}),Object.defineProperty(e,"prototype",{writable:!1}),r&&Kd(e,r)}function is(e){return is=Object.setPrototypeOf?Object.getPrototypeOf.bind():function(r){return r.__proto__||Object.getPrototypeOf(r)},is(e)}function Kd(e,r){return Kd=Object.setPrototypeOf?Object.setPrototypeOf.bind():function(o,i){return o.__proto__=i,o},Kd(e,r)}function Pl(e){if(e===void 0)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return e}function By(e,r){if(r&&(typeof r=="object"||typeof r=="function"))return r;if(r!==void 0)throw new TypeError("Derived constructors may only return object or undefined");return Pl(e)}function Ze(e,r){return Fy(e)||Ay(e,r)||gf(e,r)||Wy()}function mi(e){return jy(e)||zy(e)||gf(e)||$y()}function jy(e){if(Array.isArray(e))return Gd(e)}function Fy(e){if(Array.isArray(e))return e}function zy(e){if(typeof Symbol<"u"&&e[Symbol.iterator]!=null||e["@@iterator"]!=null)return Array.from(e)}function gf(e,r){if(e){if(typeof e=="string")return Gd(e,r);var o=Object.prototype.toString.call(e).slice(8,-1);return o==="Object"&&e.constructor&&(o=e.constructor.name),o==="Map"||o==="Set"?Array.from(e):o==="Arguments"||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(o)?Gd(e,r):void 0}}function Gd(e,r){(r==null||r>e.length)&&(r=e.length);for(var o=0,i=Array(r);r>o;o++)i[o]=e[o];return i}function $y(){throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)}function Wy(){throw new TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)}function Uy(e,r){var o=typeof Symbol<"u"&&e[Symbol.iterator]||e["@@iterator"];if(!o){if(Array.isArray(e)||(o=gf(e))||r){o&&(e=o);var i=0,c=function(){};return{s:c,n:function(){return e.length>i?{done:!1,value:e[i++]}:{done:!0}},e:function(v){throw v},f:c}}throw new TypeError(`Invalid attempt to iterate non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)}var s,d=!0,f=!1;return{s:function(){o=o.call(e)},n:function(){var v=o.next();return d=v.done,v},e:function(v){f=!0,s=v},f:function(){try{d||o.return==null||o.return()}finally{if(f)throw s}}}}function Rt(e){var r=e.eventName,o=e.callback,i=e.ref,c=e.capture,s=c!==void 0&&c;p.useEffect((function(){var d=i&&i.current;if(d){var f={capture:s};return d.addEventListener(r,o,f),function(){d.removeEventListener(r,o,f)}}}),[r,i,o,s])}var Wl=function(){return typeof window<"u"},Zr=Wl()?p.useLayoutEffect:p.useEffect;function R0(e){var r=e.ref,o=e.callback,i=e.debounceTime,c=i===void 0?200:i,s=p.useCallback(O0(o,c),[o,c]);p.useEffect((function(){if(window.ResizeObserver&&(r!=null&&r.current)){var d=null,f=new ResizeObserver((function(h){var g,b=h[0];if(b&&b.borderBoxSize)d=v(Array.isArray(b.borderBoxSize)?b.borderBoxSize[0]:b.borderBoxSize);else{if(!b.contentRect)return;var _={blockSize:b.contentRect.height,inlineSize:((g=b==null?void 0:b.contentRect)===null||g===void 0?void 0:g.width)||0};d=v(_)}}));return f.observe(r==null?void 0:r.current),function(){c!==0&&s.cancel(),d&&window.cancelAnimationFrame(d),f.disconnect()}}function v(h){var g=Array.isArray(h)?h[0]:h;return window.requestAnimationFrame((function(){s({borderBoxSize:g})}))}}),[r==null?void 0:r.current,o,c,s])}var gd={exports:{}};/*!
	Copyright (c) 2018 Jed Watson.
	Licensed under the MIT License (MIT), see
	http://jedwatson.github.io/classnames
*/var Wv;function Hy(){return Wv||(Wv=1,(function(e){(function(){var r={}.hasOwnProperty;function o(){for(var s="",d=0;d<arguments.length;d++){var f=arguments[d];f&&(s=c(s,i(f)))}return s}function i(s){if(typeof s=="string"||typeof s=="number")return s;if(typeof s!="object")return"";if(Array.isArray(s))return o.apply(null,s);if(s.toString!==Object.prototype.toString&&!s.toString.toString().includes("[native code]"))return s.toString();var d="";for(var f in s)r.call(s,f)&&s[f]&&(d=c(d,f));return d}function c(s,d){return d?s?s+" "+d:s+d:s}e.exports?(o.default=o,e.exports=o):window.classNames=o})()})(gd)),gd.exports}var Vy=Hy();const ue=Es(Vy);function Ky(e,r){var o={};for(var i in e)Object.prototype.hasOwnProperty.call(e,i)&&0>r.indexOf(i)&&(o[i]=e[i]);if(e!=null&&typeof Object.getOwnPropertySymbols=="function"){var c=0;for(i=Object.getOwnPropertySymbols(e);i.length>c;c++)0>r.indexOf(i[c])&&Object.prototype.propertyIsEnumerable.call(e,i[c])&&(o[i[c]]=e[i[c]])}return o}var At={buttonGroup:"buttonGroup_52941aab03",subTextContainer:"subTextContainer_eb337c8229",buttonsContainer:"buttonsContainer_25254656b8",fullWidth:"fullWidth_dbe3ac656d",button:"button_3ee1f4d692",activeButton:"activeButton_3ce66201ee",disabled:"disabled_9d0e073443",buttonDisabled:"buttonDisabled_84efa742bb",startBorder:"startBorder_c2e9414a6c",endBorder:"endBorder_e63046e4f5",kindTertiary:"kindTertiary_6180168e23",optionText:"optionText_ecc30a3ce3",selected:"selected_6931c7ca5e",wrapper:"wrapper_3ff5601e1e"};(function(e){var r="s_id-3abf5c8d9776_4_0_18";if(typeof document<"u"){var o=document.head||document.getElementsByTagName("head")[0];if(o.querySelector("#"+r))return;var i=document.createElement("style");i.id=r,o.firstChild?o.insertBefore(i,o.firstChild):o.appendChild(i),i.appendChild(document.createTextNode(e))}else globalThis.injectedStyles&&(globalThis.injectedStyles[r]=e)})(`/* stylelint-disable */
/* stylelint-enable */
.buttonGroup_52941aab03 {
  display: flex;
  flex-direction: column;
}
.subTextContainer_eb337c8229 {
  font: var(--font-text2-normal);
  -webkit-font-smoothing: var(--font-smoothing-webkit);
  -moz-osx-font-smoothing: var(--font-smoothing-moz);
}
.buttonsContainer_25254656b8 {
  display: flex;
  align-items: center;
  justify-content: center;
}
.buttonsContainer_25254656b8.fullWidth_dbe3ac656d {
  justify-content: flex-start;
  width: 100%;
}
.buttonsContainer_25254656b8 .button_3ee1f4d692 {
  border-style: solid;
  border-width: 1px 0;
  background-color: var(--primary-background-color);
  border-color: var(--ui-border-color);
}
.buttonsContainer_25254656b8 .button_3ee1f4d692.activeButton_3ce66201ee {
  background-color: var(--primary-selected-color);
  border-color: var(--primary-color);
  border-inline-start-width: 1px;
  border-inline-end-width: 1px;
}
.buttonsContainer_25254656b8 .button_3ee1f4d692.activeButton_3ce66201ee:hover {
  background-color: var(--primary-selected-color);
}
.buttonsContainer_25254656b8 .button_3ee1f4d692.disabled_9d0e073443, .buttonsContainer_25254656b8 .button_3ee1f4d692.buttonDisabled_84efa742bb {
  background-color: var(--disabled-background-color);
  opacity: 0.5;
  cursor: not-allowed;
}
.buttonsContainer_25254656b8 .button_3ee1f4d692.startBorder_c2e9414a6c {
  border-inline-start-width: 1px;
}
.buttonsContainer_25254656b8 .button_3ee1f4d692.endBorder_e63046e4f5 {
  border-inline-end-width: 1px;
}
.buttonsContainer_25254656b8 .button_3ee1f4d692.fullWidth_dbe3ac656d {
  width: 100%;
  display: flex;
}
.kindTertiary_6180168e23 .buttonsContainer_25254656b8 .button_3ee1f4d692 {
  border-color: transparent;
}
.kindTertiary_6180168e23 .buttonsContainer_25254656b8 .button_3ee1f4d692:first-child {
  border-color: transparent;
}
.optionText_ecc30a3ce3:not(.disabled_9d0e073443) {
  color: var(--primary-text-color);
}
.optionText_ecc30a3ce3:not(.disabled_9d0e073443).selected_6931c7ca5e {
  color: var(--primary-text-color);
}
.wrapper_3ff5601e1e.disabled_9d0e073443 {
  cursor: not-allowed;
}
.fullWidth_dbe3ac656d {
  flex: 1;
}`);var P0="rgba(0, 0, 0, 0)";function M0(e,r){var o=e.parentElement;if(e===e.parentElement)return e?window.getComputedStyle(e).backgroundColor:r;if(!o)return r;var i=window.getComputedStyle(o).backgroundColor;return i&&i!==r?i===P0?r:i:M0(o,r)}var it={button:"button_f049b77719","focus-visible":"focus-visible_ef6ab7c90d",loader:"loader_9ff5ddc8eb",loaderSvg:"loaderSvg_1a45d6a5f9",textPlaceholder:"textPlaceholder_8720603f8a",success:"success_cd26af8682",successContent:"successContent_e3e917b93c",marginRight:"marginRight_8cc26f7835",marginLeft:"marginLeft_17f9d395be",rightFlat:"rightFlat_da2038694d",leftFlat:"leftFlat_05b92f84a2",preventClickAnimation:"preventClickAnimation_9a66362056",leftIcon:"leftIcon_8cc26f7835",rightIcon:"rightIcon_17f9d395be",sizeXxs:"sizeXxs_9364331697",sizeXs:"sizeXs_1f58c1b542",sizeSmall:"sizeSmall_5e2928f30f",sizeMedium:"sizeMedium_f1df4cc310",sizeLarge:"sizeLarge_8435f9b918",kindPrimary:"kindPrimary_cd15ba9e3a",colorPrimary:"colorPrimary_a071c5473e",colorBrand:"colorBrand_e13520fa23",colorPrimaryActive:"colorPrimaryActive_fdd6e1a0e3",colorBrandActive:"colorBrandActive_5b8fbfc629",colorPositive:"colorPositive_66480a561e",colorPositiveActive:"colorPositiveActive_07a5def11d",colorNegative:"colorNegative_b388e57fc2",colorNegativeActive:"colorNegativeActive_07a5def11d",colorInverted:"colorInverted_3c136a9756",colorInvertedActive:"colorInvertedActive_07a5def11d",disabled:"disabled_14527e7cec",colorOnPrimaryColor:"colorOnPrimaryColor_7811f9e68b",colorOnPrimaryColorActive:"colorOnPrimaryColorActive_fa783b133e",colorFixedLight:"colorFixedLight_6272d3828a",colorFixedLightActive:"colorFixedLightActive_9a66362056",colorFixedDark:"colorFixedDark_88f6c950d7",colorFixedDarkActive:"colorFixedDarkActive_7ed36b0a5e",colorOnInvertedBackground:"colorOnInvertedBackground_ee0d7ca79a",colorOnInvertedBackgroundActive:"colorOnInvertedBackgroundActive_5cdfc0025d",kindSecondary:"kindSecondary_e19f66bee3",kindTertiary:"kindTertiary_5e68bc98e2",noSidePadding:"noSidePadding_c0db708dd4",insetFocusStyle:"insetFocusStyle_efca82ce8c"};(function(e){var r="s_id-216fe7e3e8d5_4_0_16";if(typeof document<"u"){var o=document.head||document.getElementsByTagName("head")[0];if(o.querySelector("#"+r))return;var i=document.createElement("style");i.id=r,o.firstChild?o.insertBefore(i,o.firstChild):o.appendChild(i),i.appendChild(document.createTextNode(e))}else globalThis.injectedStyles&&(globalThis.injectedStyles[r]=e)})(`/* stylelint-disable */
/* stylelint-enable */
.button_f049b77719 {
  --loader-padding: 8px;
  outline: none;
  border: none;
  height: auto;
  border-radius: var(--border-radius-small);
  cursor: pointer;
  white-space: nowrap;
  transition: var(--motion-productive-short) transform, var(--motion-productive-medium) var(--motion-timing-transition) min-width;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  /* Prevent text selection */
  -webkit-user-select: none;
  -moz-user-select: none;
  user-select: none;
  min-width: auto;
}
.button_f049b77719:focus-visible, .button_f049b77719.focus-visible_ef6ab7c90d {
  outline: none;
  z-index: 11;
  border-radius: 4px;
  box-shadow: 0 0 0 3px hsla(209, 100%, 50%, 0.5), 0 0 0 1px var(--primary-hover-color) inset;
}
.button_f049b77719:focus:not(.focus-visible_ef6ab7c90d) {
  outline: none;
}
.button_f049b77719 .loader_9ff5ddc8eb {
  height: 100%;
}
.button_f049b77719 .loader_9ff5ddc8eb .loaderSvg_1a45d6a5f9 {
  position: static;
  height: 100%;
  margin: 0;
}
.button_f049b77719 .textPlaceholder_8720603f8a {
  display: inline-block;
  opacity: 0;
  height: 0;
  visibility: hidden;
  white-space: pre;
}
.button_f049b77719.success_cd26af8682 {
  display: inline-flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
}
.button_f049b77719.success_cd26af8682 .successContent_e3e917b93c {
  display: inline-flex;
  align-items: center;
  justify-content: center;
}
.marginRight_8cc26f7835 {
  margin-inline-end: var(--space-8);
}
.marginLeft_17f9d395be {
  margin-inline-start: var(--space-8);
}
.rightFlat_da2038694d {
  border-start-end-radius: 0;
  border-end-end-radius: 0;
}
.leftFlat_05b92f84a2 {
  border-start-start-radius: 0;
  border-end-start-radius: 0;
}
.button_f049b77719:active:not(.preventClickAnimation_9a66362056) {
  transform: scale(0.95) translate3d(0, 0, 0);
}
.button_f049b77719 .leftIcon_8cc26f7835 {
  margin-inline-end: var(--space-8);
}
.button_f049b77719 .rightIcon_17f9d395be {
  margin-inline-start: var(--space-8);
}
.sizeXxs_9364331697 {
  -webkit-font-smoothing: var(--font-smoothing-webkit);
  -moz-osx-font-smoothing: var(--font-smoothing-moz);
  font: var(--font-text2-normal);
  padding: 2px var(--space-4);
  height: 16px;
  line-height: 16px;
}
.sizeXs_1f58c1b542 {
  -webkit-font-smoothing: var(--font-smoothing-webkit);
  -moz-osx-font-smoothing: var(--font-smoothing-moz);
  font: var(--font-text2-normal);
  padding: var(--space-4) var(--space-8);
  height: 24px;
  line-height: 21px;
}
.sizeSmall_5e2928f30f {
  -webkit-font-smoothing: var(--font-smoothing-webkit);
  -moz-osx-font-smoothing: var(--font-smoothing-moz);
  font: var(--font-text2-normal);
  padding: var(--space-4) var(--space-8);
  height: 32px;
  line-height: 24px;
}
.sizeSmall_5e2928f30f .loader_9ff5ddc8eb {
  top: 7px;
}
.sizeMedium_f1df4cc310 {
  -webkit-font-smoothing: var(--font-smoothing-webkit);
  -moz-osx-font-smoothing: var(--font-smoothing-moz);
  font: var(--font-text1-normal);
  padding: var(--space-8) var(--space-16);
  height: 40px;
}
.sizeLarge_8435f9b918 {
  -webkit-font-smoothing: var(--font-smoothing-webkit);
  -moz-osx-font-smoothing: var(--font-smoothing-moz);
  font: var(--font-text1-normal);
  padding: 12px var(--space-24);
  height: 48px;
}
.kindPrimary_cd15ba9e3a {
  color: var(--text-color-on-primary);
}
.kindPrimary_cd15ba9e3a.colorPrimary_a071c5473e {
  background: var(--primary-color);
}
.kindPrimary_cd15ba9e3a.colorBrand_e13520fa23 {
  background: var(--brand-color);
  color: var(--text-color-on-brand);
}
.kindPrimary_cd15ba9e3a.colorPrimaryActive_fdd6e1a0e3,
.kindPrimary_cd15ba9e3a.colorPrimary_a071c5473e:hover,
.kindPrimary_cd15ba9e3a.colorPrimary_a071c5473e:focus {
  background: var(--primary-hover-color);
}
.kindPrimary_cd15ba9e3a.colorBrandActive_5b8fbfc629,
.kindPrimary_cd15ba9e3a.colorBrand_e13520fa23:hover,
.kindPrimary_cd15ba9e3a.colorBrand_e13520fa23:focus {
  background: var(--brand-hover-color);
}
.kindPrimary_cd15ba9e3a.colorPositive_66480a561e {
  background: var(--positive-color);
}
.kindPrimary_cd15ba9e3a.colorPositiveActive_07a5def11d,
.kindPrimary_cd15ba9e3a.colorPositive_66480a561e:hover,
.kindPrimary_cd15ba9e3a.colorPositive_66480a561e:focus {
  background: var(--positive-color-hover);
}
.kindPrimary_cd15ba9e3a.colorNegative_b388e57fc2 {
  background: var(--negative-color);
}
.kindPrimary_cd15ba9e3a.colorNegativeActive_07a5def11d,
.kindPrimary_cd15ba9e3a.colorNegative_b388e57fc2:hover,
.kindPrimary_cd15ba9e3a.colorNegative_b388e57fc2:focus {
  background: var(--negative-color-hover);
}
.kindPrimary_cd15ba9e3a.colorInverted_3c136a9756 {
  background: var(--inverted-color-background);
  color: var(--text-color-on-inverted);
}
.kindPrimary_cd15ba9e3a.colorInvertedActive_07a5def11d,
.kindPrimary_cd15ba9e3a.colorInverted_3c136a9756:hover,
.kindPrimary_cd15ba9e3a.colorInverted_3c136a9756:focus {
  background: var(--placeholder-color);
}
.kindPrimary_cd15ba9e3a.button_f049b77719.colorInverted_3c136a9756.disabled_14527e7cec {
  background: var(--disabled-text-color);
  color: var(--disabled-background-color);
}
.kindPrimary_cd15ba9e3a.colorOnPrimaryColor_7811f9e68b {
  background: var(--text-color-on-primary);
}
.kindPrimary_cd15ba9e3a.colorOnPrimaryColorActive_fa783b133e,
.kindPrimary_cd15ba9e3a.colorOnPrimaryColor_7811f9e68b:hover,
.kindPrimary_cd15ba9e3a.colorOnPrimaryColor_7811f9e68b:focus {
  background-color: #e6e9ef;
  -webkit-backdrop-filter: brightness(85%);
          backdrop-filter: brightness(85%);
}
.kindPrimary_cd15ba9e3a.colorOnPrimaryColorActive_fa783b133e:focus-visible, .kindPrimary_cd15ba9e3a.colorOnPrimaryColorActive_fa783b133e.focus-visible_ef6ab7c90d,
.kindPrimary_cd15ba9e3a.colorOnPrimaryColor_7811f9e68b:hover:focus-visible,
.kindPrimary_cd15ba9e3a.colorOnPrimaryColor_7811f9e68b:hover.focus-visible_ef6ab7c90d,
.kindPrimary_cd15ba9e3a.colorOnPrimaryColor_7811f9e68b:focus:focus-visible,
.kindPrimary_cd15ba9e3a.colorOnPrimaryColor_7811f9e68b:focus.focus-visible_ef6ab7c90d {
  outline: none;
  z-index: 11;
  border-radius: 4px;
  box-shadow: 0 0 0 3px var(--text-color-on-primary-with-opacity), 0 0 0 1px var(--text-color-on-primary) inset;
}
.kindPrimary_cd15ba9e3a.colorOnPrimaryColorActive_fa783b133e:focus:not(.focus-visible_ef6ab7c90d),
.kindPrimary_cd15ba9e3a.colorOnPrimaryColor_7811f9e68b:hover:focus:not(.focus-visible_ef6ab7c90d),
.kindPrimary_cd15ba9e3a.colorOnPrimaryColor_7811f9e68b:focus:focus:not(.focus-visible_ef6ab7c90d) {
  outline: none;
}
.kindPrimary_cd15ba9e3a.colorOnPrimaryColor_7811f9e68b.disabled_14527e7cec {
  opacity: 0.5;
  color: var(--text-color-on-primary);
}
.kindPrimary_cd15ba9e3a.colorFixedLight_6272d3828a {
  background: var(--fixed-light-color);
}
.kindPrimary_cd15ba9e3a.colorFixedLightActive_9a66362056,
.kindPrimary_cd15ba9e3a.colorFixedLight_6272d3828a:hover,
.kindPrimary_cd15ba9e3a.colorFixedLight_6272d3828a:focus {
  background-color: #e6e9ef;
  -webkit-backdrop-filter: brightness(85%);
          backdrop-filter: brightness(85%);
}
.kindPrimary_cd15ba9e3a.colorFixedLightActive_9a66362056:focus-visible, .kindPrimary_cd15ba9e3a.colorFixedLightActive_9a66362056.focus-visible_ef6ab7c90d,
.kindPrimary_cd15ba9e3a.colorFixedLight_6272d3828a:hover:focus-visible,
.kindPrimary_cd15ba9e3a.colorFixedLight_6272d3828a:hover.focus-visible_ef6ab7c90d,
.kindPrimary_cd15ba9e3a.colorFixedLight_6272d3828a:focus:focus-visible,
.kindPrimary_cd15ba9e3a.colorFixedLight_6272d3828a:focus.focus-visible_ef6ab7c90d {
  outline: none;
  z-index: 11;
  border-radius: 4px;
  box-shadow: 0 0 0 3px var(--text-color-on-primary-with-opacity), 0 0 0 1px var(--text-color-on-primary) inset;
}
.kindPrimary_cd15ba9e3a.colorFixedLightActive_9a66362056:focus:not(.focus-visible_ef6ab7c90d),
.kindPrimary_cd15ba9e3a.colorFixedLight_6272d3828a:hover:focus:not(.focus-visible_ef6ab7c90d),
.kindPrimary_cd15ba9e3a.colorFixedLight_6272d3828a:focus:focus:not(.focus-visible_ef6ab7c90d) {
  outline: none;
}
.kindPrimary_cd15ba9e3a.colorFixedLight_6272d3828a.disabled_14527e7cec {
  opacity: 0.5;
  color: var(--fixed-light-color);
}
.kindPrimary_cd15ba9e3a.colorFixedDark_88f6c950d7 {
  background: var(--fixed-dark-color);
  color: var(--fixed-light-color);
}
.kindPrimary_cd15ba9e3a.colorFixedDarkActive_7ed36b0a5e,
.kindPrimary_cd15ba9e3a.colorFixedDark_88f6c950d7:hover,
.kindPrimary_cd15ba9e3a.colorFixedDark_88f6c950d7:focus {
  filter: brightness(125%);
}
.kindPrimary_cd15ba9e3a.colorFixedDarkActive_7ed36b0a5e:focus-visible, .kindPrimary_cd15ba9e3a.colorFixedDarkActive_7ed36b0a5e.focus-visible_ef6ab7c90d,
.kindPrimary_cd15ba9e3a.colorFixedDark_88f6c950d7:hover:focus-visible,
.kindPrimary_cd15ba9e3a.colorFixedDark_88f6c950d7:hover.focus-visible_ef6ab7c90d,
.kindPrimary_cd15ba9e3a.colorFixedDark_88f6c950d7:focus:focus-visible,
.kindPrimary_cd15ba9e3a.colorFixedDark_88f6c950d7:focus.focus-visible_ef6ab7c90d {
  outline: none;
  z-index: 11;
  border-radius: 4px;
  box-shadow: 0 0 0 3px var(--text-color-on-primary-with-opacity), 0 0 0 1px var(--text-color-on-primary) inset;
}
.kindPrimary_cd15ba9e3a.colorFixedDarkActive_7ed36b0a5e:focus:not(.focus-visible_ef6ab7c90d),
.kindPrimary_cd15ba9e3a.colorFixedDark_88f6c950d7:hover:focus:not(.focus-visible_ef6ab7c90d),
.kindPrimary_cd15ba9e3a.colorFixedDark_88f6c950d7:focus:focus:not(.focus-visible_ef6ab7c90d) {
  outline: none;
}
.kindPrimary_cd15ba9e3a.colorFixedDark_88f6c950d7.disabled_14527e7cec {
  opacity: 0.5;
  color: var(--fixed-dark-color);
}
.kindPrimary_cd15ba9e3a.colorOnInvertedBackground_ee0d7ca79a {
  background: var(--primary-background-color);
  color: var(--primary-text-color);
}
.kindPrimary_cd15ba9e3a.colorOnInvertedBackgroundActive_5cdfc0025d,
.kindPrimary_cd15ba9e3a.colorOnInvertedBackground_ee0d7ca79a:hover,
.kindPrimary_cd15ba9e3a.colorOnInvertedBackground_ee0d7ca79a:focus {
  background: var(--ui-background-color);
}
.kindPrimary_cd15ba9e3a.button_f049b77719.colorOnInvertedBackground_ee0d7ca79a.disabled_14527e7cec {
  background: var(--ui-background-color);
  color: var(--primary-text-color);
  opacity: 0.5;
}
.kindPrimary_cd15ba9e3a.button_f049b77719.disabled_14527e7cec {
  background: var(--disabled-background-color);
  color: var(--disabled-text-color);
  cursor: not-allowed;
  pointer-events: none;
}
.kindSecondary_e19f66bee3 {
  border: 1px solid;
  border-color: var(--ui-border-color);
  color: var(--primary-text-color);
  background-color: transparent;
}
.kindSecondary_e19f66bee3.sizeSmall_5e2928f30f {
  line-height: 22px;
}
.kindSecondary_e19f66bee3.sizeMedium_f1df4cc310 {
  line-height: 22px;
}
.kindSecondary_e19f66bee3.sizeLarge_8435f9b918 {
  line-height: 22px;
}
.kindSecondary_e19f66bee3.colorPrimaryActive_fdd6e1a0e3 {
  background-color: var(--primary-selected-color);
  border-color: var(--primary-color);
}
.kindSecondary_e19f66bee3.colorPrimaryActive_fdd6e1a0e3:hover {
  background-color: var(--primary-selected-hover-color);
  border-color: var(--primary-color);
}
.kindSecondary_e19f66bee3.colorBrandActive_5b8fbfc629 {
  color: var(--text-color-on-brand);
}
.kindSecondary_e19f66bee3.colorBrandActive_5b8fbfc629,
.kindSecondary_e19f66bee3.colorBrandActive_5b8fbfc629:hover {
  background-color: var(--brand-selected-color);
  border-color: var(--brand-color);
}
.kindSecondary_e19f66bee3.colorPrimary_a071c5473e:hover:not(.colorPrimaryActive_fdd6e1a0e3),
.kindSecondary_e19f66bee3.colorPrimary_a071c5473e:focus:not(.colorPrimaryActive_fdd6e1a0e3) {
  background: var(--primary-background-hover-color);
}
.kindSecondary_e19f66bee3.colorBrand_e13520fa23:hover:not(.colorBrandActive_5b8fbfc629),
.kindSecondary_e19f66bee3.colorBrand_e13520fa23:focus:not(.colorBrandActive_5b8fbfc629) {
  background: var(--primary-background-hover-color);
}
.kindSecondary_e19f66bee3.colorPositive_66480a561e {
  color: var(--positive-color);
  border-color: var(--positive-color);
}
.kindSecondary_e19f66bee3.colorPositiveActive_07a5def11d,
.kindSecondary_e19f66bee3.colorPositive_66480a561e:hover,
.kindSecondary_e19f66bee3.colorPositive_66480a561e:focus {
  background: var(--positive-color-selected);
}
.kindSecondary_e19f66bee3.colorNegative_b388e57fc2 {
  color: var(--negative-color);
  border-color: var(--negative-color);
}
.kindSecondary_e19f66bee3.colorNegativeActive_07a5def11d,
.kindSecondary_e19f66bee3.colorNegative_b388e57fc2:hover,
.kindSecondary_e19f66bee3.colorNegative_b388e57fc2:focus {
  background: var(--negative-color-selected);
}
.kindSecondary_e19f66bee3.colorInverted_3c136a9756 {
  color: var(--primary-text-color);
  border-color: var(--primary-text-color);
}
.kindSecondary_e19f66bee3.colorInvertedActive_07a5def11d,
.kindSecondary_e19f66bee3.colorInverted_3c136a9756:hover,
.kindSecondary_e19f66bee3.colorInverted_3c136a9756:focus {
  background: var(--primary-background-hover-color);
}
.kindSecondary_e19f66bee3.colorInverted_3c136a9756.disabled_14527e7cec {
  border-color: var(--disabled-text-color);
  color: var(--disabled-text-color);
}
.kindSecondary_e19f66bee3.colorOnPrimaryColor_7811f9e68b {
  color: var(--text-color-on-primary);
  border-color: var(--text-color-on-primary);
}
.kindSecondary_e19f66bee3.colorOnPrimaryColorActive_fa783b133e,
.kindSecondary_e19f66bee3.colorOnPrimaryColor_7811f9e68b:hover,
.kindSecondary_e19f66bee3.colorOnPrimaryColor_7811f9e68b:focus {
  -webkit-backdrop-filter: brightness(85%);
          backdrop-filter: brightness(85%);
}
.kindSecondary_e19f66bee3.colorOnPrimaryColorActive_fa783b133e:focus-visible, .kindSecondary_e19f66bee3.colorOnPrimaryColorActive_fa783b133e.focus-visible_ef6ab7c90d,
.kindSecondary_e19f66bee3.colorOnPrimaryColor_7811f9e68b:hover:focus-visible,
.kindSecondary_e19f66bee3.colorOnPrimaryColor_7811f9e68b:hover.focus-visible_ef6ab7c90d,
.kindSecondary_e19f66bee3.colorOnPrimaryColor_7811f9e68b:focus:focus-visible,
.kindSecondary_e19f66bee3.colorOnPrimaryColor_7811f9e68b:focus.focus-visible_ef6ab7c90d {
  outline: none;
  z-index: 11;
  border-radius: 4px;
  box-shadow: 0 0 0 3px var(--text-color-on-primary-with-opacity), 0 0 0 1px var(--text-color-on-primary) inset;
}
.kindSecondary_e19f66bee3.colorOnPrimaryColorActive_fa783b133e:focus:not(.focus-visible_ef6ab7c90d),
.kindSecondary_e19f66bee3.colorOnPrimaryColor_7811f9e68b:hover:focus:not(.focus-visible_ef6ab7c90d),
.kindSecondary_e19f66bee3.colorOnPrimaryColor_7811f9e68b:focus:focus:not(.focus-visible_ef6ab7c90d) {
  outline: none;
}
.kindSecondary_e19f66bee3.colorOnPrimaryColor_7811f9e68b.disabled_14527e7cec {
  opacity: 0.5;
  color: var(--text-color-on-primary);
}
.kindSecondary_e19f66bee3.colorFixedLight_6272d3828a {
  border-color: var(--fixed-light-color);
  color: var(--fixed-light-color);
}
.kindSecondary_e19f66bee3.colorFixedLightActive_9a66362056,
.kindSecondary_e19f66bee3.colorFixedLight_6272d3828a:hover,
.kindSecondary_e19f66bee3.colorFixedLight_6272d3828a:focus {
  -webkit-backdrop-filter: brightness(85%);
          backdrop-filter: brightness(85%);
}
.kindSecondary_e19f66bee3.colorFixedLightActive_9a66362056:focus-visible, .kindSecondary_e19f66bee3.colorFixedLightActive_9a66362056.focus-visible_ef6ab7c90d,
.kindSecondary_e19f66bee3.colorFixedLight_6272d3828a:hover:focus-visible,
.kindSecondary_e19f66bee3.colorFixedLight_6272d3828a:hover.focus-visible_ef6ab7c90d,
.kindSecondary_e19f66bee3.colorFixedLight_6272d3828a:focus:focus-visible,
.kindSecondary_e19f66bee3.colorFixedLight_6272d3828a:focus.focus-visible_ef6ab7c90d {
  outline: none;
  z-index: 11;
  border-radius: 4px;
  box-shadow: 0 0 0 3px var(--text-color-on-primary-with-opacity), 0 0 0 1px var(--text-color-on-primary) inset;
}
.kindSecondary_e19f66bee3.colorFixedLightActive_9a66362056:focus:not(.focus-visible_ef6ab7c90d),
.kindSecondary_e19f66bee3.colorFixedLight_6272d3828a:hover:focus:not(.focus-visible_ef6ab7c90d),
.kindSecondary_e19f66bee3.colorFixedLight_6272d3828a:focus:focus:not(.focus-visible_ef6ab7c90d) {
  outline: none;
}
.kindSecondary_e19f66bee3.colorFixedDark_88f6c950d7 {
  border-color: var(--fixed-dark-color);
  color: var(--fixed-dark-color);
}
.kindSecondary_e19f66bee3.colorFixedDarkActive_7ed36b0a5e,
.kindSecondary_e19f66bee3.colorFixedDark_88f6c950d7:hover,
.kindSecondary_e19f66bee3.colorFixedDark_88f6c950d7:focus {
  background-color: var(--primary-background-hover-color);
}
.kindSecondary_e19f66bee3.colorFixedDarkActive_7ed36b0a5e:focus-visible, .kindSecondary_e19f66bee3.colorFixedDarkActive_7ed36b0a5e.focus-visible_ef6ab7c90d,
.kindSecondary_e19f66bee3.colorFixedDark_88f6c950d7:hover:focus-visible,
.kindSecondary_e19f66bee3.colorFixedDark_88f6c950d7:hover.focus-visible_ef6ab7c90d,
.kindSecondary_e19f66bee3.colorFixedDark_88f6c950d7:focus:focus-visible,
.kindSecondary_e19f66bee3.colorFixedDark_88f6c950d7:focus.focus-visible_ef6ab7c90d {
  outline: none;
  z-index: 11;
  border-radius: 4px;
  box-shadow: 0 0 0 3px var(--text-color-on-primary-with-opacity), 0 0 0 1px var(--text-color-on-primary) inset;
}
.kindSecondary_e19f66bee3.colorFixedDarkActive_7ed36b0a5e:focus:not(.focus-visible_ef6ab7c90d),
.kindSecondary_e19f66bee3.colorFixedDark_88f6c950d7:hover:focus:not(.focus-visible_ef6ab7c90d),
.kindSecondary_e19f66bee3.colorFixedDark_88f6c950d7:focus:focus:not(.focus-visible_ef6ab7c90d) {
  outline: none;
}
.kindSecondary_e19f66bee3.colorOnInvertedBackground_ee0d7ca79a {
  border-color: var(--text-color-on-inverted);
  color: var(--text-color-on-inverted);
}
.kindSecondary_e19f66bee3.colorOnInvertedBackgroundActive_5cdfc0025d,
.kindSecondary_e19f66bee3.colorOnInvertedBackground_ee0d7ca79a:hover,
.kindSecondary_e19f66bee3.colorOnInvertedBackground_ee0d7ca79a:focus {
  background: var(--icon-color);
}
.kindSecondary_e19f66bee3.colorOnInvertedBackground_ee0d7ca79a.disabled_14527e7cec {
  border-color: var(--text-color-on-inverted);
  color: var(--text-color-on-inverted);
  opacity: 0.5;
}
.kindSecondary_e19f66bee3.colorFixedLight_6272d3828a.disabled_14527e7cec {
  opacity: 0.5;
  color: var(--fixed-light-color);
}
.kindSecondary_e19f66bee3.colorFixedDark_88f6c950d7.disabled_14527e7cec {
  opacity: 0.5;
  color: var(--fixed-dark-color);
}
.kindSecondary_e19f66bee3.disabled_14527e7cec {
  border-color: var(--disabled-text-color);
  color: var(--disabled-text-color);
  cursor: not-allowed;
  pointer-events: none;
}
.kindSecondary_e19f66bee3.disabled_14527e7cec:hover {
  background-color: transparent;
}
.kindTertiary_5e68bc98e2 {
  color: var(--primary-text-color);
  background-color: transparent;
}
.kindTertiary_5e68bc98e2.colorPrimaryActive_fdd6e1a0e3 {
  background-color: var(--primary-selected-color);
}
.kindTertiary_5e68bc98e2.colorPrimaryActive_fdd6e1a0e3:hover {
  background-color: var(--primary-selected-hover-color);
}
.kindTertiary_5e68bc98e2.colorBrandActive_5b8fbfc629 {
  color: var(--text-color-on-brand);
}
.kindTertiary_5e68bc98e2.colorBrandActive_5b8fbfc629,
.kindTertiary_5e68bc98e2.colorBrandActive_5b8fbfc629:hover {
  background-color: var(--brand-selected-color);
}
.kindTertiary_5e68bc98e2.colorPrimary_a071c5473e:hover:not(.colorPrimaryActive_fdd6e1a0e3),
.kindTertiary_5e68bc98e2.colorPrimary_a071c5473e:focus:not(.colorPrimaryActive_fdd6e1a0e3) {
  background: var(--primary-background-hover-color);
}
.kindTertiary_5e68bc98e2.colorBrand_e13520fa23:hover:not(.colorBrandActive_5b8fbfc629),
.kindTertiary_5e68bc98e2.colorBrand_e13520fa23:focus:not(.colorBrandActive_5b8fbfc629) {
  background: var(--primary-background-hover-color);
}
.kindTertiary_5e68bc98e2.colorPositive_66480a561e {
  color: var(--positive-color);
}
.kindTertiary_5e68bc98e2.colorPositiveActive_07a5def11d,
.kindTertiary_5e68bc98e2.colorPositive_66480a561e:hover,
.kindTertiary_5e68bc98e2.colorPositive_66480a561e:focus {
  background: var(--positive-color-selected);
}
.kindTertiary_5e68bc98e2.colorNegative_b388e57fc2 {
  color: var(--negative-color);
}
.kindTertiary_5e68bc98e2.colorNegativeActive_07a5def11d,
.kindTertiary_5e68bc98e2.colorNegative_b388e57fc2:hover,
.kindTertiary_5e68bc98e2.colorNegative_b388e57fc2:focus {
  background: var(--negative-color-selected);
}
.kindTertiary_5e68bc98e2.colorInverted_3c136a9756 {
  color: var(--primary-text-color);
}
.kindTertiary_5e68bc98e2.colorInvertedActive_07a5def11d,
.kindTertiary_5e68bc98e2.colorInverted_3c136a9756:hover,
.kindTertiary_5e68bc98e2.colorInverted_3c136a9756:focus {
  background: var(--primary-background-hover-color);
}
.kindTertiary_5e68bc98e2.colorInverted_3c136a9756.disabled_14527e7cec {
  color: var(--disabled-text-color);
}
.kindTertiary_5e68bc98e2.colorOnPrimaryColor_7811f9e68b {
  color: var(--text-color-on-primary);
}
.kindTertiary_5e68bc98e2.colorOnPrimaryColorActive_fa783b133e,
.kindTertiary_5e68bc98e2.colorOnPrimaryColor_7811f9e68b:hover,
.kindTertiary_5e68bc98e2.colorOnPrimaryColor_7811f9e68b:focus {
  -webkit-backdrop-filter: brightness(85%);
          backdrop-filter: brightness(85%);
}
.kindTertiary_5e68bc98e2.colorOnPrimaryColorActive_fa783b133e:focus-visible, .kindTertiary_5e68bc98e2.colorOnPrimaryColorActive_fa783b133e.focus-visible_ef6ab7c90d,
.kindTertiary_5e68bc98e2.colorOnPrimaryColor_7811f9e68b:hover:focus-visible,
.kindTertiary_5e68bc98e2.colorOnPrimaryColor_7811f9e68b:hover.focus-visible_ef6ab7c90d,
.kindTertiary_5e68bc98e2.colorOnPrimaryColor_7811f9e68b:focus:focus-visible,
.kindTertiary_5e68bc98e2.colorOnPrimaryColor_7811f9e68b:focus.focus-visible_ef6ab7c90d {
  outline: none;
  z-index: 11;
  border-radius: 4px;
  box-shadow: 0 0 0 3px var(--text-color-on-primary-with-opacity), 0 0 0 1px var(--text-color-on-primary) inset;
}
.kindTertiary_5e68bc98e2.colorOnPrimaryColorActive_fa783b133e:focus:not(.focus-visible_ef6ab7c90d),
.kindTertiary_5e68bc98e2.colorOnPrimaryColor_7811f9e68b:hover:focus:not(.focus-visible_ef6ab7c90d),
.kindTertiary_5e68bc98e2.colorOnPrimaryColor_7811f9e68b:focus:focus:not(.focus-visible_ef6ab7c90d) {
  outline: none;
}
.kindTertiary_5e68bc98e2.colorOnPrimaryColor_7811f9e68b.disabled_14527e7cec {
  opacity: 0.5;
  color: var(--text-color-on-primary);
}
.kindTertiary_5e68bc98e2.colorFixedLight_6272d3828a {
  color: var(--fixed-light-color);
}
.kindTertiary_5e68bc98e2.colorFixedLightActive_9a66362056,
.kindTertiary_5e68bc98e2.colorFixedLight_6272d3828a:hover,
.kindTertiary_5e68bc98e2.colorFixedLight_6272d3828a:focus {
  -webkit-backdrop-filter: brightness(85%);
          backdrop-filter: brightness(85%);
}
.kindTertiary_5e68bc98e2.colorFixedLightActive_9a66362056:focus-visible, .kindTertiary_5e68bc98e2.colorFixedLightActive_9a66362056.focus-visible_ef6ab7c90d,
.kindTertiary_5e68bc98e2.colorFixedLight_6272d3828a:hover:focus-visible,
.kindTertiary_5e68bc98e2.colorFixedLight_6272d3828a:hover.focus-visible_ef6ab7c90d,
.kindTertiary_5e68bc98e2.colorFixedLight_6272d3828a:focus:focus-visible,
.kindTertiary_5e68bc98e2.colorFixedLight_6272d3828a:focus.focus-visible_ef6ab7c90d {
  outline: none;
  z-index: 11;
  border-radius: 4px;
  box-shadow: 0 0 0 3px var(--text-color-on-primary-with-opacity), 0 0 0 1px var(--text-color-on-primary) inset;
}
.kindTertiary_5e68bc98e2.colorFixedLightActive_9a66362056:focus:not(.focus-visible_ef6ab7c90d),
.kindTertiary_5e68bc98e2.colorFixedLight_6272d3828a:hover:focus:not(.focus-visible_ef6ab7c90d),
.kindTertiary_5e68bc98e2.colorFixedLight_6272d3828a:focus:focus:not(.focus-visible_ef6ab7c90d) {
  outline: none;
}
.kindTertiary_5e68bc98e2.colorFixedLight_6272d3828a.disabled_14527e7cec {
  opacity: 0.5;
  color: var(--fixed-light-color);
}
.kindTertiary_5e68bc98e2.colorFixedDark_88f6c950d7 {
  color: var(--fixed-dark-color);
}
.kindTertiary_5e68bc98e2.colorFixedDarkActive_7ed36b0a5e,
.kindTertiary_5e68bc98e2.colorFixedDark_88f6c950d7:hover,
.kindTertiary_5e68bc98e2.colorFixedDark_88f6c950d7:focus {
  background-color: var(--primary-background-hover-color);
}
.kindTertiary_5e68bc98e2.colorFixedDarkActive_7ed36b0a5e:focus-visible, .kindTertiary_5e68bc98e2.colorFixedDarkActive_7ed36b0a5e.focus-visible_ef6ab7c90d,
.kindTertiary_5e68bc98e2.colorFixedDark_88f6c950d7:hover:focus-visible,
.kindTertiary_5e68bc98e2.colorFixedDark_88f6c950d7:hover.focus-visible_ef6ab7c90d,
.kindTertiary_5e68bc98e2.colorFixedDark_88f6c950d7:focus:focus-visible,
.kindTertiary_5e68bc98e2.colorFixedDark_88f6c950d7:focus.focus-visible_ef6ab7c90d {
  outline: none;
  z-index: 11;
  border-radius: 4px;
  box-shadow: 0 0 0 3px var(--text-color-on-primary-with-opacity), 0 0 0 1px var(--text-color-on-primary) inset;
}
.kindTertiary_5e68bc98e2.colorFixedDarkActive_7ed36b0a5e:focus:not(.focus-visible_ef6ab7c90d),
.kindTertiary_5e68bc98e2.colorFixedDark_88f6c950d7:hover:focus:not(.focus-visible_ef6ab7c90d),
.kindTertiary_5e68bc98e2.colorFixedDark_88f6c950d7:focus:focus:not(.focus-visible_ef6ab7c90d) {
  outline: none;
}
.kindTertiary_5e68bc98e2.colorFixedDark_88f6c950d7.disabled_14527e7cec {
  opacity: 0.5;
  color: var(--fixed-dark-color);
}
.kindTertiary_5e68bc98e2.colorOnInvertedBackground_ee0d7ca79a {
  color: var(--text-color-on-inverted);
}
.kindTertiary_5e68bc98e2.colorOnInvertedBackgroundActive_5cdfc0025d,
.kindTertiary_5e68bc98e2.colorOnInvertedBackground_ee0d7ca79a:hover,
.kindTertiary_5e68bc98e2.colorOnInvertedBackground_ee0d7ca79a:focus {
  background: var(--icon-color);
}
.kindTertiary_5e68bc98e2.colorOnInvertedBackground_ee0d7ca79a.disabled_14527e7cec {
  background: var(--icon-color);
  opacity: 0.5;
  color: var(--text-color-on-inverted);
}
.kindTertiary_5e68bc98e2.disabled_14527e7cec {
  color: var(--disabled-text-color);
  cursor: not-allowed;
  pointer-events: none;
}
.kindTertiary_5e68bc98e2.disabled_14527e7cec:hover {
  background-color: transparent;
}
.noSidePadding_c0db708dd4 {
  padding-inline: 0;
}
.button_f049b77719.insetFocusStyle_efca82ce8c:focus-visible, .button_f049b77719.insetFocusStyle_efca82ce8c.focus-visible_ef6ab7c90d {
  outline: none;
  z-index: 11;
  border-radius: 4px;
  box-shadow: 0 0 0 3px hsla(209, 100%, 50%, 0.5) inset, 0 0 0 1px var(--primary-hover-color) inset;
}
.button_f049b77719.insetFocusStyle_efca82ce8c:focus:not(.focus-visible_ef6ab7c90d) {
  outline: none;
}`);function Gy(e){var r=e.isLoading,o=p.useState(r),i=Ze(o,2),c=i[0],s=i[1];return p.useEffect((function(){var d=window.requestAnimationFrame((function(){s(r)}));return function(){window.cancelAnimationFrame(d)}}),[r]),{loading:c}}const qy="react-inlinesvg",An={IDLE:"idle",LOADING:"loading",LOADED:"loaded",FAILED:"failed",READY:"ready",UNSUPPORTED:"unsupported"};function Xy(e){return e[Math.floor(Math.random()*e.length)]}function Bl(){var e;return!!(typeof window<"u"&&((e=window.document)!=null&&e.createElement))}function Yy(){return Jy()&&typeof window<"u"&&window!==null}function Zy(e,...r){const o={};for(const i in e)({}).hasOwnProperty.call(e,i)&&!r.includes(i)&&(o[i]=e[i]);return o}function Qy(e){const r="abcdefghijklmnopqrstuvwxyz",o=`${r}${r.toUpperCase()}1234567890`;let i="";for(let c=0;c<e;c++)i+=Xy(o);return i}async function D0(e,r){const o=await fetch(e,r),[i]=(o.headers.get("content-type")??"").split(/ ?; ?/);if(o.status>299)throw new Error("Not found");if(!["image/svg+xml","text/plain"].some(c=>i.includes(c)))throw new Error(`Content type isn't valid: ${i}`);return o.text()}function Jy(){if(!document)return!1;const e=document.createElement("div");e.innerHTML="<svg />";const r=e.firstChild;return!!r&&r.namespaceURI==="http://www.w3.org/2000/svg"}var e_=class{constructor(e={}){El(this,"cacheApi");El(this,"cacheStore");El(this,"subscribers",[]);El(this,"isReady",!1);const{name:r=qy,persistent:o=!1}=e;this.cacheStore=new Map,o&&Bl()&&"caches"in window?caches.open(r).then(i=>{this.cacheApi=i}).catch(i=>{console.error(`Failed to open cache: ${i.message}`),this.cacheApi=void 0}).finally(()=>{this.isReady=!0;const i=[...this.subscribers];this.subscribers.length=0,i.forEach(c=>{try{c()}catch(s){console.error(`Error in CacheStore subscriber callback: ${s.message}`)}})}):this.isReady=!0}onReady(e){return this.isReady?(e(),()=>{}):(this.subscribers.push(e),()=>{const r=this.subscribers.indexOf(e);r>=0&&this.subscribers.splice(r,1)})}waitForReady(){return this.isReady?Promise.resolve():new Promise(e=>{this.onReady(e)})}async get(e,r){var o;return await this.fetchAndCache(e,r),((o=this.cacheStore.get(e))==null?void 0:o.content)??""}getContent(e){var r;return((r=this.cacheStore.get(e))==null?void 0:r.content)??""}set(e,r){this.cacheStore.set(e,r)}isCached(e){var r;return((r=this.cacheStore.get(e))==null?void 0:r.status)===An.LOADED}async fetchAndCache(e,r){this.isReady||await this.waitForReady();const o=this.cacheStore.get(e);if((o==null?void 0:o.status)!==An.LOADED){if((o==null?void 0:o.status)===An.LOADING){await this.handleLoading(e,(r==null?void 0:r.signal)||void 0,async()=>{this.cacheStore.set(e,{content:"",status:An.IDLE}),await this.fetchAndCache(e,r)});const i=this.cacheStore.get(e);if((i==null?void 0:i.status)===An.FAILED){if(i.error)throw i.error;this.cacheStore.delete(e),await this.fetchAndCache(e,r)}return}this.cacheStore.set(e,{content:"",status:An.LOADING});try{const i=this.cacheApi?await this.fetchFromPersistentCache(e,r):await D0(e,r);this.cacheStore.set(e,{content:i,status:An.LOADED})}catch(i){const c=(i==null?void 0:i.name)==="AbortError";throw this.cacheStore.set(e,{content:"",error:c?void 0:i,status:An.FAILED}),i}}}async fetchFromPersistentCache(e,r){var i,c,s,d;const o=await((i=this.cacheApi)==null?void 0:i.match(e));return o?o.text():(await((c=this.cacheApi)==null?void 0:c.add(new Request(e,r))),await((d=await((s=this.cacheApi)==null?void 0:s.match(e)))==null?void 0:d.text())??"")}async handleLoading(e,r,o){var i;for(let c=0;c<10;c++){if(r!=null&&r.aborted)throw r.reason instanceof Error?r.reason:new DOMException("The operation was aborted.","AbortError");if(((i=this.cacheStore.get(e))==null?void 0:i.status)!==An.LOADING)return;await n_(.1)}await o()}keys(){return[...this.cacheStore.keys()]}data(){return[...this.cacheStore.entries()].map(([e,r])=>({[e]:r}))}async delete(e){this.cacheApi&&await this.cacheApi.delete(e),this.cacheStore.delete(e)}async clear(){if(this.cacheApi){const e=await this.cacheApi.keys();await Promise.allSettled(e.map(r=>this.cacheApi.delete(r)))}this.cacheStore.clear()}};function n_(e=1){return new Promise(r=>{setTimeout(r,e*1e3)})}const t_=p.createContext(null);function r_(){return p.useContext(t_)}var o_=e=>typeof e!="string"?{}:e.split(/ ?; ?/).reduce((r,o)=>{const[i,c]=o.split(/ ?: ?/).map((s,d)=>d===0?s.replace(/\s+/g,""):s.trim());if(i&&c){const s=i.replace(/(\w)-(\w)/g,(f,v,h)=>`${v}${h.toUpperCase()}`);let d=c.trim();Number.isNaN(Number(c))||(d=Number(c)),r[i.startsWith("-")?i:s]=d}return r},{});function i_(e=6){const r="0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";let o="";for(let i=e;i>0;--i)o+=r[Math.round(Math.random()*(r.length-1))];return o}var a_=["br","col","colgroup","dl","hr","iframe","img","input","link","menuitem","meta","ol","param","select","table","tbody","tfoot","thead","tr","ul","wbr"],Uv={"accept-charset":"acceptCharset",acceptcharset:"acceptCharset",accesskey:"accessKey",allowfullscreen:"allowFullScreen",autocapitalize:"autoCapitalize",autocomplete:"autoComplete",autocorrect:"autoCorrect",autofocus:"autoFocus",autoplay:"autoPlay",autosave:"autoSave",cellpadding:"cellPadding",cellspacing:"cellSpacing",charset:"charSet",class:"className",classid:"classID",classname:"className",colspan:"colSpan",contenteditable:"contentEditable",contextmenu:"contextMenu",controlslist:"controlsList",crossorigin:"crossOrigin",dangerouslysetinnerhtml:"dangerouslySetInnerHTML",datetime:"dateTime",defaultchecked:"defaultChecked",defaultvalue:"defaultValue",enctype:"encType",for:"htmlFor",formmethod:"formMethod",formaction:"formAction",formenctype:"formEncType",formnovalidate:"formNoValidate",formtarget:"formTarget",frameborder:"frameBorder",hreflang:"hrefLang",htmlfor:"htmlFor",httpequiv:"httpEquiv","http-equiv":"httpEquiv",icon:"icon",innerhtml:"innerHTML",inputmode:"inputMode",itemid:"itemID",itemprop:"itemProp",itemref:"itemRef",itemscope:"itemScope",itemtype:"itemType",keyparams:"keyParams",keytype:"keyType",marginwidth:"marginWidth",marginheight:"marginHeight",maxlength:"maxLength",mediagroup:"mediaGroup",minlength:"minLength",nomodule:"noModule",novalidate:"noValidate",playsinline:"playsInline",radiogroup:"radioGroup",readonly:"readOnly",referrerpolicy:"referrerPolicy",rowspan:"rowSpan",spellcheck:"spellCheck",srcdoc:"srcDoc",srclang:"srcLang",srcset:"srcSet",tabindex:"tabIndex",typemustmatch:"typeMustMatch",usemap:"useMap",accentheight:"accentHeight","accent-height":"accentHeight",alignmentbaseline:"alignmentBaseline","alignment-baseline":"alignmentBaseline",allowreorder:"allowReorder",arabicform:"arabicForm","arabic-form":"arabicForm",attributename:"attributeName",attributetype:"attributeType",autoreverse:"autoReverse",basefrequency:"baseFrequency",baselineshift:"baselineShift","baseline-shift":"baselineShift",baseprofile:"baseProfile",calcmode:"calcMode",capheight:"capHeight","cap-height":"capHeight",clippath:"clipPath","clip-path":"clipPath",clippathunits:"clipPathUnits",cliprule:"clipRule","clip-rule":"clipRule",colorinterpolation:"colorInterpolation","color-interpolation":"colorInterpolation",colorinterpolationfilters:"colorInterpolationFilters","color-interpolation-filters":"colorInterpolationFilters",colorprofile:"colorProfile","color-profile":"colorProfile",colorrendering:"colorRendering","color-rendering":"colorRendering",contentscripttype:"contentScriptType",contentstyletype:"contentStyleType",diffuseconstant:"diffuseConstant",dominantbaseline:"dominantBaseline","dominant-baseline":"dominantBaseline",edgemode:"edgeMode",enablebackground:"enableBackground","enable-background":"enableBackground",externalresourcesrequired:"externalResourcesRequired",fillopacity:"fillOpacity","fill-opacity":"fillOpacity",fillrule:"fillRule","fill-rule":"fillRule",filterres:"filterRes",filterunits:"filterUnits",floodopacity:"floodOpacity","flood-opacity":"floodOpacity",floodcolor:"floodColor","flood-color":"floodColor",fontfamily:"fontFamily","font-family":"fontFamily",fontsize:"fontSize","font-size":"fontSize",fontsizeadjust:"fontSizeAdjust","font-size-adjust":"fontSizeAdjust",fontstretch:"fontStretch","font-stretch":"fontStretch",fontstyle:"fontStyle","font-style":"fontStyle",fontvariant:"fontVariant","font-variant":"fontVariant",fontweight:"fontWeight","font-weight":"fontWeight",glyphname:"glyphName","glyph-name":"glyphName",glyphorientationhorizontal:"glyphOrientationHorizontal","glyph-orientation-horizontal":"glyphOrientationHorizontal",glyphorientationvertical:"glyphOrientationVertical","glyph-orientation-vertical":"glyphOrientationVertical",glyphref:"glyphRef",gradienttransform:"gradientTransform",gradientunits:"gradientUnits",horizadvx:"horizAdvX","horiz-adv-x":"horizAdvX",horizoriginx:"horizOriginX","horiz-origin-x":"horizOriginX",imagerendering:"imageRendering","image-rendering":"imageRendering",kernelmatrix:"kernelMatrix",kernelunitlength:"kernelUnitLength",keypoints:"keyPoints",keysplines:"keySplines",keytimes:"keyTimes",lengthadjust:"lengthAdjust",letterspacing:"letterSpacing","letter-spacing":"letterSpacing",lightingcolor:"lightingColor","lighting-color":"lightingColor",limitingconeangle:"limitingConeAngle",markerend:"markerEnd","marker-end":"markerEnd",markerheight:"markerHeight",markermid:"markerMid","marker-mid":"markerMid",markerstart:"markerStart","marker-start":"markerStart",markerunits:"markerUnits",markerwidth:"markerWidth",maskcontentunits:"maskContentUnits",maskunits:"maskUnits",numoctaves:"numOctaves",overlineposition:"overlinePosition","overline-position":"overlinePosition",overlinethickness:"overlineThickness","overline-thickness":"overlineThickness",paintorder:"paintOrder","paint-order":"paintOrder","panose-1":"panose1",pathlength:"pathLength",patterncontentunits:"patternContentUnits",patterntransform:"patternTransform",patternunits:"patternUnits",pointerevents:"pointerEvents","pointer-events":"pointerEvents",pointsatx:"pointsAtX",pointsaty:"pointsAtY",pointsatz:"pointsAtZ",preservealpha:"preserveAlpha",preserveaspectratio:"preserveAspectRatio",primitiveunits:"primitiveUnits",refx:"refX",refy:"refY",renderingintent:"renderingIntent","rendering-intent":"renderingIntent",repeatcount:"repeatCount",repeatdur:"repeatDur",requiredextensions:"requiredExtensions",requiredfeatures:"requiredFeatures",shaperendering:"shapeRendering","shape-rendering":"shapeRendering",specularconstant:"specularConstant",specularexponent:"specularExponent",spreadmethod:"spreadMethod",startoffset:"startOffset",stddeviation:"stdDeviation",stitchtiles:"stitchTiles",stopcolor:"stopColor","stop-color":"stopColor",stopopacity:"stopOpacity","stop-opacity":"stopOpacity",strikethroughposition:"strikethroughPosition","strikethrough-position":"strikethroughPosition",strikethroughthickness:"strikethroughThickness","strikethrough-thickness":"strikethroughThickness",strokedasharray:"strokeDasharray","stroke-dasharray":"strokeDasharray",strokedashoffset:"strokeDashoffset","stroke-dashoffset":"strokeDashoffset",strokelinecap:"strokeLinecap","stroke-linecap":"strokeLinecap",strokelinejoin:"strokeLinejoin","stroke-linejoin":"strokeLinejoin",strokemiterlimit:"strokeMiterlimit","stroke-miterlimit":"strokeMiterlimit",strokewidth:"strokeWidth","stroke-width":"strokeWidth",strokeopacity:"strokeOpacity","stroke-opacity":"strokeOpacity",suppresscontenteditablewarning:"suppressContentEditableWarning",suppresshydrationwarning:"suppressHydrationWarning",surfacescale:"surfaceScale",systemlanguage:"systemLanguage",tablevalues:"tableValues",targetx:"targetX",targety:"targetY",textanchor:"textAnchor","text-anchor":"textAnchor",textdecoration:"textDecoration","text-decoration":"textDecoration",textlength:"textLength",textrendering:"textRendering","text-rendering":"textRendering",underlineposition:"underlinePosition","underline-position":"underlinePosition",underlinethickness:"underlineThickness","underline-thickness":"underlineThickness",unicodebidi:"unicodeBidi","unicode-bidi":"unicodeBidi",unicoderange:"unicodeRange","unicode-range":"unicodeRange",unitsperem:"unitsPerEm","units-per-em":"unitsPerEm",unselectable:"unselectable",valphabetic:"vAlphabetic","v-alphabetic":"vAlphabetic",vectoreffect:"vectorEffect","vector-effect":"vectorEffect",vertadvy:"vertAdvY","vert-adv-y":"vertAdvY",vertoriginx:"vertOriginX","vert-origin-x":"vertOriginX",vertoriginy:"vertOriginY","vert-origin-y":"vertOriginY",vhanging:"vHanging","v-hanging":"vHanging",videographic:"vIdeographic","v-ideographic":"vIdeographic",viewbox:"viewBox",viewtarget:"viewTarget",vmathematical:"vMathematical","v-mathematical":"vMathematical",wordspacing:"wordSpacing","word-spacing":"wordSpacing",writingmode:"writingMode","writing-mode":"writingMode",xchannelselector:"xChannelSelector",xheight:"xHeight","x-height":"xHeight",xlinkactuate:"xlinkActuate","xlink:actuate":"xlinkActuate",xlinkarcrole:"xlinkArcrole","xlink:arcrole":"xlinkArcrole",xlinkhref:"xlinkHref","xlink:href":"xlinkHref",xlinkrole:"xlinkRole","xlink:role":"xlinkRole",xlinkshow:"xlinkShow","xlink:show":"xlinkShow",xlinktitle:"xlinkTitle","xlink:title":"xlinkTitle",xlinktype:"xlinkType","xlink:type":"xlinkType",xmlbase:"xmlBase","xml:base":"xmlBase",xmllang:"xmlLang","xml:lang":"xmlLang","xml:space":"xmlSpace",xmlnsxlink:"xmlnsXlink","xmlns:xlink":"xmlnsXlink",xmlspace:"xmlSpace",ychannelselector:"yChannelSelector",zoomandpan:"zoomAndPan",onblur:"onBlur",onchange:"onChange",onclick:"onClick",oncontextmenu:"onContextMenu",ondoubleclick:"onDoubleClick",ondrag:"onDrag",ondragend:"onDragEnd",ondragenter:"onDragEnter",ondragexit:"onDragExit",ondragleave:"onDragLeave",ondragover:"onDragOver",ondragstart:"onDragStart",ondrop:"onDrop",onerror:"onError",onfocus:"onFocus",oninput:"onInput",oninvalid:"onInvalid",onkeydown:"onKeyDown",onkeypress:"onKeyPress",onkeyup:"onKeyUp",onload:"onLoad",onmousedown:"onMouseDown",onmouseenter:"onMouseEnter",onmouseleave:"onMouseLeave",onmousemove:"onMouseMove",onmouseout:"onMouseOut",onmouseover:"onMouseOver",onmouseup:"onMouseUp",onscroll:"onScroll",onsubmit:"onSubmit",ontouchcancel:"onTouchCancel",ontouchend:"onTouchEnd",ontouchmove:"onTouchMove",ontouchstart:"onTouchStart",onwheel:"onWheel"};function l_(e,r){var s;const{key:o,level:i,...c}=r;switch(e.nodeType){case 1:return p.createElement(s_(e.nodeName),c_(e,o),Hv(e.childNodes,i,c));case 3:{const d=((s=e.nodeValue)==null?void 0:s.toString())??"";if(!c.allowWhiteSpaces&&/^\s+$/.test(d)&&!/[\u00A0\u202F]/.test(d))return null;if(!e.parentNode)return d;const f=e.parentNode.nodeName.toLowerCase();return a_.includes(f)?(/\S/.test(d)&&console.warn(`A textNode is not allowed inside '${f}'. Your text "${d}" will be ignored`),null):d}case 8:return null;case 11:return Hv(e.childNodes,i,r);default:return null}}function c_(e,r){const o={key:r};if(e instanceof Element){const i=e.getAttribute("class");i&&(o.className=i),[...e.attributes].forEach(c=>{switch(c.name){case"class":break;case"style":o[c.name]=o_(c.value);break;case"allowfullscreen":case"allowpaymentrequest":case"async":case"autofocus":case"autoplay":case"checked":case"controls":case"default":case"defer":case"disabled":case"formnovalidate":case"hidden":case"ismap":case"itemscope":case"loop":case"multiple":case"muted":case"nomodule":case"novalidate":case"open":case"readonly":case"required":case"reversed":case"selected":case"typemustmatch":o[Uv[c.name]||c.name]=!0;break;default:o[Uv[c.name]||c.name]=c.value}})}return o}function Hv(e,r,o){const i=[...e].map((c,s)=>as(c,{...o,index:s,level:r+1})).filter(Boolean);return i.length?i:null}function s_(e){return/[a-z]+[A-Z]+[a-z]+/.test(e)?e:e.toLowerCase()}function B0(e,r={}){return typeof e=="string"?u_(e,r):e instanceof Node?as(e,r):null}function as(e,r={}){if(!e||!(e instanceof Node))return null;const{actions:o=[],index:i=0,level:c=0,randomKey:s}=r;let d=e,f=`${c}-${i}`;const v=[];return s&&c===0&&(f=`${i_()}-${f}`),Array.isArray(o)&&o.forEach(h=>{h.condition(d,f,c)&&(typeof h.pre=="function"&&(d=h.pre(d,f,c),d instanceof Node||(d=e)),typeof h.post=="function"&&v.push(h.post(d,f,c)))}),v.length?v:l_(d,{key:f,level:c,...r})}function u_(e,r={}){if(!e||typeof e!="string")return null;const{includeAllNodes:o=!1,nodeOnly:i=!1,selector:c="body > *",type:s="text/html"}=r;try{const f=new DOMParser().parseFromString(e,s);if(o){const{childNodes:h}=f.body;return i?h:[...h].map(g=>as(g,r))}const v=f.querySelector(c)||f.body.childNodes[0];if(!(v instanceof Node))throw new TypeError("Error parsing input");return i?v:as(v,r)}catch{}return null}function d_(e){p.useEffect(e,[])}function Vv(e){const r=p.useRef(void 0);return p.useEffect(()=>{r.current=e}),r.current}const pi=new Map;function f_(e){const r=pi.get(e);return r&&(pi.delete(e),pi.set(e,r)),r}function p_(e,r){if(pi.delete(e),pi.set(e,r),pi.size>100){const o=pi.keys().next().value;o!==void 0&&pi.delete(o)}}function m_(e,r,o,i,c,s){return JSON.stringify([e,r===void 0?!1:r,o,i?c:null,i?s??"":null])}function v_(e,r,o){const i=e.matchAll(/\bid=(["'])([^"']+)\1/g),c=[...new Set([...i].map(s=>s[2]))];return c.length?(c.sort((s,d)=>d.length-s.length),e.replace(/<style[^>]*>([\S\s]*?)<\/style>/gi,(s,d)=>{let f=d;for(const v of c){const h=v.replace(/[$()*+.?[\\\]^{|}]/g,"\\$&");f=f.replace(new RegExp(`url\\((['"]?)#${h}\\1\\)`,"g"),`url($1${o}#${v}__${r}$1)`),f=f.replace(new RegExp(`#${h}(?![a-zA-Z0-9_-])`,"g"),`#${v}__${r}`)}return s.replace(d,f)})):e}function Kv(e){const{baseURL:r,cacheElements:o,content:i,description:c,hash:s,preProcessor:d,title:f,uniquifyIDs:v}=e,h=d?d(i):i,g=o?m_(h,f,c,v,s,r):null;if(g){const C=f_(g);if(C)return C}const b=h_({...e,content:h,preProcessor:void 0}),_=B0(b);return p.isValidElement(_)?(g&&p_(g,_),_):null}function h_(e){const{baseURL:r,content:o,description:i,handleError:c,hash:s,preProcessor:d,title:f,uniquifyIDs:v=!1}=e;try{let h=d?d(o):o;v&&(h=v_(h,s,r??""));const g=B0(h,{nodeOnly:!0});if(!g||!(g instanceof SVGSVGElement))throw new Error("Could not convert the src to a DOM Node");const b=j0(g,{baseURL:r,hash:s,uniquifyIDs:v});if(i){const _=b.querySelector("desc");_!=null&&_.parentNode&&_.parentNode.removeChild(_);const C=document.createElementNS("http://www.w3.org/2000/svg","desc");C.innerHTML=i,b.prepend(C)}if(typeof f<"u"){const _=b.querySelector("title");if(_!=null&&_.parentNode&&_.parentNode.removeChild(_),f){const C=document.createElementNS("http://www.w3.org/2000/svg","title");C.innerHTML=f,b.prepend(C)}}return b}catch(h){return c(h)}}function j0(e,r){const{baseURL:o="",hash:i,uniquifyIDs:c}=r,s=["id","href","xlink:href","xlink:role","xlink:arcrole"],d=["href","xlink:href"],f=(v,h)=>d.includes(v)&&(h?!h.includes("#"):!1);return c&&[...e.children].forEach(v=>{var h;if((h=v.attributes)!=null&&h.length){const g=Object.values(v.attributes).map(b=>{const _=b,C=/url\((.*?)\)/.exec(b.value);return C!=null&&C[1]&&(_.value=b.value.replace(C[0],`url(${o}${C[1]}__${i})`)),_});s.forEach(b=>{const _=g.find(C=>C.name===b);_&&!f(b,_.value)&&(_.value=`${_.value}__${i}`)})}return v.children.length?j0(v,r):v}),e}function g_(e,r){const{baseURL:o,cacheElements:i=!1,cacheRequests:c=!0,description:s,fetchOptions:d,onError:f,onLoad:v,preProcessor:h,src:g,title:b,uniqueHash:_,uniquifyIDs:C}=e,T=p.useRef(_),E=p.useRef(_!==void 0).current,w=i&&!(C&&!E),O=p.useRef(d),P=p.useRef(f),A=p.useRef(v),j=p.useRef(h);O.current=d,P.current=f,A.current=v,j.current=h;const N=p.useCallback(()=>{const I=T.current??Qy(8);return T.current=I,I},[]),[D,J]=p.useReducer((I,$)=>({...I,...$}),{content:"",element:null,isCached:!1,status:An.IDLE},I=>{if(!(c&&r.isCached(g)))return I;const $=r.getContent(g);try{const q=Kv({...e,cacheElements:w,handleError:()=>{},hash:C?N():"",content:$});if(q)return{content:$,element:q,isCached:!0,status:An.READY}}catch{}return{...I,content:$,isCached:!0,status:An.LOADED}}),{content:B,element:Q,isCached:K,status:z}=D,re=Vv(e),F=Vv(D),H=p.useRef(!1),fe=p.useRef(!1),ne=p.useCallback(I=>{var $;H.current&&(J({status:I.message==="Browser does not support SVG"?An.UNSUPPORTED:An.FAILED}),($=P.current)==null||$.call(P,I))},[]),ee=p.useCallback(()=>{try{const I=Kv({baseURL:o,cacheElements:w,content:B,description:s,handleError:ne,hash:C?N():"",preProcessor:j.current,src:g,title:b,uniquifyIDs:C});if(!I)throw new Error("Could not convert the src to a React element");J({element:I,status:An.READY})}catch(I){ne(I)}},[o,B,s,N,ne,w,g,b,C]);return d_(()=>{var I;if(H.current=!0,!(!Bl()||fe.current)){try{if(z===An.READY)(I=A.current)==null||I.call(A,g,K);else if(z===An.IDLE){if(!Yy())throw new Error("Browser does not support SVG");if(!g)throw new Error("Missing src");J({content:"",element:null,isCached:!1,status:An.LOADING})}}catch($){ne($)}return fe.current=!0,()=>{H.current=!1}}}),p.useEffect(()=>{if(!(!Bl()||!re)&&re.src!==g){if(!g){ne(new Error("Missing src"));return}J({content:"",element:null,isCached:!1,status:An.LOADING})}},[ne,re,g]),p.useEffect(()=>{if(z!==An.LOADING)return;const I=new AbortController;let $=!0;return(async()=>{try{const q=/^data:image\/svg[^,]*?(;base64)?,(.*)/.exec(g);let S;if(q?S=q[1]?window.atob(q[2]):decodeURIComponent(q[2]):g.includes("<svg")&&(S=g),S){$&&J({content:S,isCached:!1,status:An.LOADED});return}const M={...O.current,signal:I.signal};let Y,U=!1;c?(U=r.isCached(g),Y=await r.get(g,M)):Y=await D0(g,M),$&&J({content:Y,isCached:U,status:An.LOADED})}catch(q){$&&q.name!=="AbortError"&&ne(q)}})(),()=>{$=!1,I.abort()}},[c,r,ne,g,z]),p.useEffect(()=>{z===An.LOADED&&B&&ee()},[B,ee,z]),p.useEffect(()=>{!Bl()||!re||re.src!==g||(re.title!==b||re.description!==s)&&ee()},[s,ee,re,g,b]),p.useEffect(()=>{var I;F&&z===An.READY&&F.status!==An.READY&&((I=A.current)==null||I.call(A,g,K))},[K,F,g,z]),{element:Q,status:z}}const b_=new e_;function Gv(e){const{children:r=null,innerRef:o,loader:i=null}=e,{element:c,status:s}=g_(e,r_()??b_);return Bl()?c?p.cloneElement(c,{ref:o,...Zy(e,"baseURL","cacheElements","cacheRequests","children","description","fetchOptions","innerRef","loader","onError","onLoad","preProcessor","src","title","uniqueHash","uniquifyIDs")}):[An.UNSUPPORTED,An.FAILED].includes(s)?r:i:i}function y_(e){var r=e.isKeyboardAccessible,o=e.isDecorationOnly,i=e.isHoverOnly;return{role:i!==void 0&&i?"img":"button",tabIndex:r===void 0||r?0:-1,"aria-hidden":o!==void 0&&o}}function __(e){var r=e.label,o=e.isDecorationOnly,i=e.isKeyboardAccessible,c=e.isHoverOnly;return Object.assign(Object.assign({},y_({isDecorationOnly:o!==void 0&&o,isKeyboardAccessible:i===void 0||i,isHoverOnly:c!==void 0&&c})),{"aria-label":r})}function x_(e){var r=e.isClickable,o=e.isDecorationOnly,i=e.label,c=o??(!r&&!i);return r||i?__({label:i,isDecorationOnly:c,isKeyboardAccessible:e.isKeyboardAccessible,isHoverOnly:!r&&!!i}):{role:c?void 0:"img","aria-hidden":c,tabIndex:void 0,"aria-label":o?void 0:i}}function F0(e){var r=e.isClickable,o=e.label,i=e.isDecorationOnly;return p.useMemo((function(){return x_({isClickable:r,label:o,isDecorationOnly:i})}),[r,o,i])}/*! @license DOMPurify 3.5.0 | (c) Cure53 and other contributors | Released under the Apache license 2.0 and Mozilla Public License 2.0 | github.com/cure53/DOMPurify/blob/3.5.0/LICENSE */function qv(e,r){(r==null||r>e.length)&&(r=e.length);for(var o=0,i=Array(r);o<r;o++)i[o]=e[o];return i}function k_(e){if(Array.isArray(e))return e}function w_(e,r){var o=e==null?null:typeof Symbol<"u"&&e[Symbol.iterator]||e["@@iterator"];if(o!=null){var i,c,s,d,f=[],v=!0,h=!1;try{if(s=(o=o.call(e)).next,r!==0)for(;!(v=(i=s.call(o)).done)&&(f.push(i.value),f.length!==r);v=!0);}catch(g){h=!0,c=g}finally{try{if(!v&&o.return!=null&&(d=o.return(),Object(d)!==d))return}finally{if(h)throw c}}return f}}function C_(){throw new TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)}/*! regenerator-runtime -- Copyright (c) 2014-present, Facebook, Inc. -- license (MIT): https://github.com/babel/babel/blob/main/packages/babel-helpers/LICENSE */function E_(e,r){return k_(e)||w_(e,r)||S_(e,r)||C_()}function S_(e,r){if(e){if(typeof e=="string")return qv(e,r);var o={}.toString.call(e).slice(8,-1);return o==="Object"&&e.constructor&&(o=e.constructor.name),o==="Map"||o==="Set"?Array.from(e):o==="Arguments"||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(o)?qv(e,r):void 0}}const z0=Object.entries,T_=Object.keys,Xv=Object.setPrototypeOf,I_=Object.isFrozen,$0=Object.getPrototypeOf,W0=Object.getOwnPropertyDescriptor;let gt=Object.freeze,et=Object.seal,fi=Object.create,U0=typeof Reflect<"u"&&Reflect,ls=U0.apply,qd=U0.construct;gt||(gt=function(r){return r});et||(et=function(r){return r});ls||(ls=function(r,o){for(var i=arguments.length,c=new Array(i>2?i-2:0),s=2;s<i;s++)c[s-2]=arguments[s];return r.apply(o,c)});qd||(qd=function(r){for(var o=arguments.length,i=new Array(o>1?o-1:0),c=1;c<o;c++)i[c-1]=arguments[c];return new r(...i)});const Kr=Mn(Array.prototype.forEach),O_=Mn(Array.prototype.lastIndexOf),Yv=Mn(Array.prototype.pop),Tl=Mn(Array.prototype.push),Zv=Mn(Array.prototype.slice),N_=Mn(Array.prototype.splice),Ha=Array.isArray,bd=bf(Set),yd=Mn(Set.prototype.add),Il=Mn(Set.prototype.has),A_=Mn(Set.prototype.delete),L_=bf(Map),Qv=Mn(Map.prototype.get),Jv=Mn(Map.prototype.set),zo=Mn(String.prototype.toLowerCase),_d=Mn(String.prototype.toString),R_=Mn(String.prototype.match),Ol=Mn(String.prototype.replace),xd=Mn(String.prototype.indexOf),P_=Mn(String.prototype.trim),M_=Mn(Number.prototype.toString),D_=Mn(Boolean.prototype.toString),eh=typeof BigInt>"u"?null:Mn(BigInt.prototype.toString),nh=typeof Symbol>"u"?null:Mn(Symbol.prototype.toString),Ht=Mn(Object.prototype.hasOwnProperty),Nl=Mn(Object.prototype.toString),B_=RegExp.prototype.test,ft=function(r,o){return r instanceof RegExp&&(r.lastIndex=0),ls(B_,r,[o])},lo=bf(TypeError);function Mn(e){return function(r){for(var o=arguments.length,i=new Array(o>1?o-1:0),c=1;c<o;c++)i[c-1]=arguments[c];return ls(e,r,i)}}function bf(e){return function(){for(var r=arguments.length,o=new Array(r),i=0;i<r;i++)o[i]=arguments[i];return qd(e,o)}}function yn(e,r){let o=arguments.length>2&&arguments[2]!==void 0?arguments[2]:zo;if(Xv&&Xv(e,null),!Ha(r))return e;let i=r.length;for(;i--;){let c=r[i];if(typeof c=="string"){const s=o(c);s!==c&&(I_(r)||(r[i]=s),c=s)}e[c]=!0}return e}function j_(e){for(let r=0;r<e.length;r++)Ht(e,r)||(e[r]=null);return e}function cs(e){const r=fi(null);for(const i of z0(e)){var o=E_(i,2);const c=o[0],s=o[1];Ht(e,c)&&(Ha(s)?r[c]=j_(s):s&&typeof s=="object"&&s.constructor===Object?r[c]=cs(s):r[c]=s)}return r}function Ml(e){const r=fi(null),o=T_(e);let i=o.length;for(;i--;)r[o[i]]=e[o[i]];return r}function F_(e){switch(typeof e){case"string":return e;case"number":return M_(e);case"boolean":return D_(e);case"bigint":return eh?eh(e):"0";case"symbol":return nh?nh(e):"Symbol()";case"undefined":return Nl(e);case"function":case"object":{if(e===null)return Nl(e);const r=e,o=xr(r,"toString");if(typeof o=="function"){const i=o(r);return typeof i=="string"?i:Nl(i)}return Nl(e)}default:return Nl(e)}}function xr(e,r){for(;e!==null;){const i=W0(e,r);if(i){if(i.get)return Mn(i.get);if(typeof i.value=="function")return Mn(i.value)}e=$0(e)}function o(){return null}return o}function z_(e,r){for(;e!==null;){const o=W0(e,r);if(o)return o.get?Mn(o.get):null;e=$0(e)}return null}function $_(e){if(!e)return!1;try{return ft(e,""),!0}catch{return!1}}const th=gt(["a","abbr","acronym","address","area","article","aside","audio","b","bdi","bdo","big","blink","blockquote","body","br","button","canvas","caption","center","cite","code","col","colgroup","content","data","datalist","dd","decorator","del","details","dfn","dialog","dir","div","dl","dt","element","em","fieldset","figcaption","figure","font","footer","form","h1","h2","h3","h4","h5","h6","head","header","hgroup","hr","html","i","img","input","ins","kbd","label","legend","li","main","map","mark","marquee","menu","menuitem","meter","nav","nobr","ol","optgroup","option","output","p","picture","pre","progress","q","rp","rt","ruby","s","samp","search","section","select","shadow","slot","small","source","spacer","span","strike","strong","style","sub","summary","sup","table","tbody","td","template","textarea","tfoot","th","thead","time","tr","track","tt","u","ul","var","video","wbr"]),kd=gt(["svg","a","altglyph","altglyphdef","altglyphitem","animatecolor","animatemotion","animatetransform","circle","clippath","defs","desc","ellipse","filter","font","g","glyph","glyphref","hkern","image","line","lineargradient","marker","mask","metadata","mpath","path","pattern","polygon","polyline","radialgradient","rect","stop","style","switch","symbol","text","textpath","title","tref","tspan","view","vkern"]),wd=gt(["feBlend","feColorMatrix","feComponentTransfer","feComposite","feConvolveMatrix","feDiffuseLighting","feDisplacementMap","feDistantLight","feDropShadow","feFlood","feFuncA","feFuncB","feFuncG","feFuncR","feGaussianBlur","feImage","feMerge","feMergeNode","feMorphology","feOffset","fePointLight","feSpecularLighting","feSpotLight","feTile","feTurbulence"]),W_=gt(["animate","color-profile","cursor","discard","font-face","font-face-format","font-face-name","font-face-src","font-face-uri","foreignobject","hatch","hatchpath","mesh","meshgradient","meshpatch","meshrow","missing-glyph","script","set","solidcolor","unknown","use"]),Cd=gt(["math","menclose","merror","mfenced","mfrac","mglyph","mi","mlabeledtr","mmultiscripts","mn","mo","mover","mpadded","mphantom","mroot","mrow","ms","mspace","msqrt","mstyle","msub","msup","msubsup","mtable","mtd","mtext","mtr","munder","munderover","mprescripts"]),U_=gt(["maction","maligngroup","malignmark","mlongdiv","mscarries","mscarry","msgroup","mstack","msline","msrow","semantics","annotation","annotation-xml","mprescripts","none"]),rh=gt(["#text"]),oh=gt(["accept","action","align","alt","autocapitalize","autocomplete","autopictureinpicture","autoplay","background","bgcolor","border","capture","cellpadding","cellspacing","checked","cite","class","clear","color","cols","colspan","command","commandfor","controls","controlslist","coords","crossorigin","datetime","decoding","default","dir","disabled","disablepictureinpicture","disableremoteplayback","download","draggable","enctype","enterkeyhint","exportparts","face","for","headers","height","hidden","high","href","hreflang","id","inert","inputmode","integrity","ismap","kind","label","lang","list","loading","loop","low","max","maxlength","media","method","min","minlength","multiple","muted","name","nonce","noshade","novalidate","nowrap","open","optimum","part","pattern","placeholder","playsinline","popover","popovertarget","popovertargetaction","poster","preload","pubdate","radiogroup","readonly","rel","required","rev","reversed","role","rows","rowspan","spellcheck","scope","selected","shape","size","sizes","slot","span","srclang","start","src","srcset","step","style","summary","tabindex","title","translate","type","usemap","valign","value","width","wrap","xmlns"]),Ed=gt(["accent-height","accumulate","additive","alignment-baseline","amplitude","ascent","attributename","attributetype","azimuth","basefrequency","baseline-shift","begin","bias","by","class","clip","clippathunits","clip-path","clip-rule","color","color-interpolation","color-interpolation-filters","color-profile","color-rendering","cx","cy","d","dx","dy","diffuseconstant","direction","display","divisor","dominant-baseline","dur","edgemode","elevation","end","exponent","fill","fill-opacity","fill-rule","filter","filterunits","flood-color","flood-opacity","font-family","font-size","font-size-adjust","font-stretch","font-style","font-variant","font-weight","fx","fy","g1","g2","glyph-name","glyphref","gradientunits","gradienttransform","height","href","id","image-rendering","in","in2","intercept","k","k1","k2","k3","k4","kerning","keypoints","keysplines","keytimes","lang","lengthadjust","letter-spacing","kernelmatrix","kernelunitlength","lighting-color","local","marker-end","marker-mid","marker-start","markerheight","markerunits","markerwidth","maskcontentunits","maskunits","max","mask","mask-type","media","method","mode","min","name","numoctaves","offset","operator","opacity","order","orient","orientation","origin","overflow","paint-order","path","pathlength","patterncontentunits","patterntransform","patternunits","pointer-events","points","preservealpha","preserveaspectratio","primitiveunits","r","rx","ry","radius","refx","refy","repeatcount","repeatdur","restart","result","rotate","scale","seed","shape-rendering","slope","specularconstant","specularexponent","spreadmethod","startoffset","stddeviation","stitchtiles","stop-color","stop-opacity","stroke-dasharray","stroke-dashoffset","stroke-linecap","stroke-linejoin","stroke-miterlimit","stroke-opacity","stroke","stroke-width","style","surfacescale","systemlanguage","tabindex","tablevalues","targetx","targety","transform","transform-origin","text-anchor","text-decoration","text-orientation","text-rendering","textlength","type","u1","u2","unicode","values","vector-effect","viewbox","visibility","version","vert-adv-y","vert-origin-x","vert-origin-y","width","word-spacing","wrap","writing-mode","xchannelselector","ychannelselector","x","x1","x2","xmlns","y","y1","y2","z","zoomandpan"]),ih=gt(["accent","accentunder","align","bevelled","close","columnalign","columnlines","columnspacing","columnspan","denomalign","depth","dir","display","displaystyle","encoding","fence","frame","height","href","id","largeop","length","linethickness","lquote","lspace","mathbackground","mathcolor","mathsize","mathvariant","maxsize","minsize","movablelimits","notation","numalign","open","rowalign","rowlines","rowspacing","rowspan","rspace","rquote","scriptlevel","scriptminsize","scriptsizemultiplier","selection","separator","separators","stretchy","subscriptshift","supscriptshift","symmetric","voffset","width","xmlns"]),Wc=gt(["xlink:href","xml:id","xlink:title","xml:space","xmlns:xlink"]),H_=et(/{{[\w\W]*|^[\w\W]*}}/g),V_=et(/<%[\w\W]*|^[\w\W]*%>/g),K_=et(/\${[\w\W]*/g),ah=et(/{{|}}|\${|<%|%>/),G_=et(/[^\t\n\f\r ]/),lh=et(/\u0000/g),q_=et(/^data-[\-\w.\u00B7-\uFFFF]+$/),X_=et(/^aria-[\-\w]+$/),ch=et(/^(?:(?:(?:f|ht)tps?|mailto|tel|callto|sms|cid|xmpp|matrix):|[^a-z]|[a-z+.\-]+(?:[^a-z+.\-:]|$))/i),Y_=et(/^(?:\w+script|data):/i),Z_=et(/[\u0000-\u0020\u00A0\u1680\u180E\u2000-\u2029\u205F\u3000]/g),Q_=et(/^html$/i),J_=et(/^[a-z][.\w]*(-[.\w]+)+$/i),Sd=et(/<[/\w!]/g),e2=et(/<[/\w]/g),n2=et(/<[/\w]|^-?>|--!?>|<!-$/g),t2=et(/<\/no(script|embed|frames)/i),sh=et(/\/>/i),r2=et(/((--!?|])>)|<\/(style|script|title|xmp|textarea|noscript|iframe|noembed|noframes)/i),o2=et(/^[\r\n\t ]+/),zn={element:1,text:3,processingInstruction:7,comment:8,document:9,documentFragment:11},i2=gt(yn({},["style","script","xmp","iframe","noembed","noframes","plaintext","noscript"])),a2=gt(yn({},["textarea","title"])),l2=gt(yn({},["area","base","basefont","bgsound","br","col","embed","frame","hr","img","input","keygen","link","meta","param","source","track","wbr"])),c2=function(){return typeof window>"u"?null:window},s2=function(r,o){if(typeof r!="object"||typeof r.createPolicy!="function")return null;let i=null;const c="data-tt-policy-suffix";o&&o.hasAttribute(c)&&(i=o.getAttribute(c));const s="dompurify"+(i?"#"+i:"");try{return r.createPolicy(s,{createHTML(d){return d},createScriptURL(d){return d}})}catch{return console.warn("TrustedTypes policy "+s+" could not be created."),null}},uh=function(){return{afterSanitizeAttributes:[],afterSanitizeElements:[],afterSanitizeShadowDOM:[],beforeSanitizeAttributes:[],beforeSanitizeElements:[],beforeSanitizeShadowDOM:[],uponSanitizeAttribute:[],uponSanitizeElement:[],uponSanitizeShadowNode:[]}},ci=function(r,o,i,c){return Ht(r,o)&&Ha(r[o])?yn(c.base?Ml(c.base):{},r[o],c.transform):i},Td=function(r,o,i){const c=Ht(r,o)?r[o]:void 0;return c&&typeof c=="object"?cs(c):i};function H0(){let e=arguments.length>0&&arguments[0]!==void 0?arguments[0]:c2();const r=_e=>H0(_e);if(r.version="3.5.0",r.removed=[],!e||!e.document||e.document.nodeType!==zn.document||!e.Element)return r.isSupported=!1,r;let o=e.document;const i=o,c=i.currentScript,s=e.HTMLTemplateElement,d=e.Node,f=e.Element,v=e.NodeFilter,h=e.DOMParser,g=e.trustedTypes,b=f.prototype,_=xr(b,"cloneNode"),C=xr(b,"remove"),T=xr(b,"removeChild"),E=xr(b,"removeAttributeNode"),w=xr(b,"nextSibling"),O=xr(b,"childNodes"),P=xr(b,"parentNode"),A=xr(b,"shadowRoot"),j=xr(b,"attributes"),N=d&&d.prototype?xr(d.prototype,"nodeType"):null,D=d&&d.prototype?xr(d.prototype,"nodeName"):null,J=d&&d.prototype?xr(d.prototype,"ownerDocument"):null,B=function(k){return N?N(k):k.nodeType},Q=function(k){return D?D(k):k.nodeName},K=z_(b,"namespaceURI"),z=function(k){return K?K(k):k.namespaceURI},re=function(k){return B(k)===zn.element?j(k):null};if(typeof s=="function"){const _e=o.createElement("template");_e.content&&_e.content.ownerDocument&&(o=_e.content.ownerDocument)}let F,H="",fe,ne=!1,ee=0;const I=function(){if(ee>0)throw lo('A configured TRUSTED_TYPES_POLICY callback (createHTML or createScriptURL) must not call DOMPurify.sanitize, as that causes infinite recursion. Do not pass a policy whose callbacks wrap DOMPurify as TRUSTED_TYPES_POLICY; see the "DOMPurify and Trusted Types" section of the README.')},$=function(k){I(),ee++;try{return F.createHTML(k)}finally{ee--}},q=function(k){return F&&vt?$(k):k},S=function(k){I(),ee++;try{return F.createScriptURL(k)}finally{ee--}},M=function(){return ne||(fe=s2(g,c),ne=!0),fe},Y=o,U=Y.implementation,oe=Y.createNodeIterator,V=Y.createDocumentFragment,Z=Y.getElementsByTagName,me=i.importNode;let ce=uh();r.isSupported=typeof z0=="function"&&typeof P=="function"&&U&&U.createHTMLDocument!==void 0;const ke=H_,Ee=V_,Fe=K_,Ae=q_,tn=X_,rn=Y_,nn=Z_,Qe=J_;let an=ch,Oe=null;const Pe=yn({},[...th,...kd,...wd,...Cd,...rh]);let Ce=null;const je=yn({},[...oh,...Ed,...ih,...Wc]);let De=null,qe=null,cn=null;const sn=Object.seal(fi(null,{tagCheck:{writable:!0,configurable:!1,enumerable:!0,value:null},attributeCheck:{writable:!0,configurable:!1,enumerable:!0,value:null}}));let ze=!0,Xe=!0,fn=!1,Tn=!0,mn=!1,In=!0,wn=!1,nt=!1,qn=null,En=null,xt=!1,Xn=!1,st=!1,vt=!1,tt=!0,On=!1;const kn="user-content-";let vn=!0,Mt=!1,ut=null,Tt=null,bt=!1,kt=null;const Un=yn({},["annotation-xml","audio","colgroup","desc","foreignobject","head","iframe","math","mi","mn","mo","ms","mtext","noembed","noframes","noscript","plaintext","script","selectedcontent","style","svg","template","thead","title","video","xmp"]);let kr=null;const Kt=yn({},["audio","video","img","source","image","track"]);let Gt=null;const Dt=yn({},["alt","class","for","id","label","name","pattern","placeholder","role","summary","title","value","style","xmlns"]),Hn="http://www.w3.org/1998/Math/MathML",Ln="http://www.w3.org/2000/svg",rt="http://www.w3.org/1999/xhtml";let Dn=rt,dr=!1,Bt=null;const de=yn({},[Hn,Ln,rt],_d),Te=gt(yn({},["mi","mo","mn","ms","mtext"]));let un=null;const Sn=gt(yn({},["annotation-xml"]));let Bn=null;const Jr=gt(fi(null)),Br=yn({},["title","style","font","a","script"]);let jt=null;const eo=["application/xhtml+xml","text/html"],xo="text/html";let He=null,qt=null,fr=null;const wr=o.createElement("form"),Jt=function(k){return k instanceof RegExp||k instanceof Function},er=function(){let k=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{};(!k||typeof k!="object")&&(k={}),k=cs(k),jt=eo.indexOf(k.PARSER_MEDIA_TYPE)===-1?xo:k.PARSER_MEDIA_TYPE,He=jt==="application/xhtml+xml"?_d:zo,Oe=ci(k,"ALLOWED_TAGS",Pe,{transform:He}),Ce=ci(k,"ALLOWED_ATTR",je,{transform:He}),Bt=ci(k,"ALLOWED_NAMESPACES",de,{transform:_d}),Gt=ci(k,"ADD_URI_SAFE_ATTR",Dt,{transform:He,base:Dt}),kr=ci(k,"ADD_DATA_URI_TAGS",Kt,{transform:He,base:Kt}),kt=ci(k,"FORBID_CONTENTS",Un,{transform:He}),qe=ci(k,"FORBID_TAGS",fi(null),{transform:He}),cn=ci(k,"FORBID_ATTR",fi(null),{transform:He}),bt=Ht(k,"USE_PROFILES")?k.USE_PROFILES&&typeof k.USE_PROFILES=="object"?cs(k.USE_PROFILES):k.USE_PROFILES:!1,ze=k.ALLOW_ARIA_ATTR!==!1,Xe=k.ALLOW_DATA_ATTR!==!1,fn=k.ALLOW_UNKNOWN_PROTOCOLS||!1,Tn=k.ALLOW_SELF_CLOSE_IN_ATTR!==!1,mn=k.SAFE_FOR_TEMPLATES||!1,In=k.SAFE_FOR_XML!==!1,wn=k.WHOLE_DOCUMENT||!1,Xn=k.RETURN_DOM||!1,st=k.RETURN_DOM_FRAGMENT||!1,vt=k.RETURN_TRUSTED_TYPE||!1,xt=k.FORCE_BODY||!1,tt=k.SANITIZE_DOM!==!1,On=k.SANITIZE_NAMED_PROPS||!1,vn=k.KEEP_CONTENT!==!1,Mt=k.IN_PLACE||!1,an=$_(k.ALLOWED_URI_REGEXP)?k.ALLOWED_URI_REGEXP:ch,Dn=typeof k.NAMESPACE=="string"?k.NAMESPACE:rt,un=Td(k,"MATHML_TEXT_INTEGRATION_POINTS",Te),Bn=Td(k,"HTML_INTEGRATION_POINTS",Sn);const X=Td(k,"CUSTOM_ELEMENT_HANDLING",Jr);if(De=fi(null),Ht(X,"tagNameCheck")&&Jt(X.tagNameCheck)&&(De.tagNameCheck=X.tagNameCheck),Ht(X,"attributeNameCheck")&&Jt(X.attributeNameCheck)&&(De.attributeNameCheck=X.attributeNameCheck),Ht(X,"allowCustomizedBuiltInElements")&&typeof X.allowCustomizedBuiltInElements=="boolean"&&(De.allowCustomizedBuiltInElements=X.allowCustomizedBuiltInElements),et(De),mn&&(Xe=!1),st&&(Xn=!0),bt&&((Ht(k,"ALLOWED_TAGS")||Ht(k,"ALLOWED_ATTR"))&&typeof console<"u"&&typeof console.warn=="function"&&console.warn("DOMPurify: USE_PROFILES overrides ALLOWED_TAGS and ALLOWED_ATTR. Do not use these options together."),Oe=yn({},rh),Ce=fi(null),bt.html===!0&&(yn(Oe,th),yn(Ce,oh)),bt.svg===!0&&(yn(Oe,kd),yn(Ce,Ed),yn(Ce,Wc)),bt.svgFilters===!0&&(yn(Oe,wd),yn(Ce,Ed),yn(Ce,Wc)),bt.mathMl===!0&&(yn(Oe,Cd),yn(Ce,ih),yn(Ce,Wc))),sn.tagCheck=null,sn.attributeCheck=null,Ht(k,"ADD_TAGS")&&(typeof k.ADD_TAGS=="function"?sn.tagCheck=k.ADD_TAGS:Ha(k.ADD_TAGS)&&(Oe===Pe&&(Oe=Ml(Oe)),yn(Oe,k.ADD_TAGS,He))),Ht(k,"ADD_ATTR")&&(typeof k.ADD_ATTR=="function"?sn.attributeCheck=k.ADD_ATTR:Ha(k.ADD_ATTR)&&(Ce===je&&(Ce=Ml(Ce)),yn(Ce,k.ADD_ATTR,He))),Ht(k,"ADD_FORBID_CONTENTS")&&Ha(k.ADD_FORBID_CONTENTS)&&(kt===Un&&(kt=Ml(kt)),yn(kt,k.ADD_FORBID_CONTENTS,He)),vn&&(Oe["#text"]=!0),wn&&yn(Oe,["html","head","body"]),Oe.table&&(Oe.tbody=!0,delete qe.tbody),k.TRUSTED_TYPES_POLICY){if(typeof k.TRUSTED_TYPES_POLICY.createHTML!="function")throw lo('TRUSTED_TYPES_POLICY configuration option must provide a "createHTML" hook.');if(typeof k.TRUSTED_TYPES_POLICY.createScriptURL!="function")throw lo('TRUSTED_TYPES_POLICY configuration option must provide a "createScriptURL" hook.');const ae=F;F=k.TRUSTED_TYPES_POLICY;try{H=$("")}catch(ve){throw F=ae,ve}}else k.TRUSTED_TYPES_POLICY===null?(F=void 0,H=""):(F===void 0&&(F=M()),F&&typeof H=="string"&&(H=$("")));qt=gt(k)},Je=yn({},[...kd,...wd,...W_]),jr=yn({},[...Cd,...U_]),Xt=function(k,X,ae){return X===rt?k==="svg":X===Hn?k==="svg"&&(ae==="annotation-xml"||un[ae]):!!Je[k]},la=function(k,X,ae){return X===rt?k==="math":X===Ln?k==="math"&&Bn[ae]:!!jr[k]},Ft=function(k,X,ae){return X===Ln&&!Bn[ae]||X===Hn&&!un[ae]?!1:!jr[k]&&(Br[k]||!Je[k])},ca=function(k){const X=z(k),ae=zo(Q(k)),ve=P(k);let we=Dn,Le="template";return ve&&B(ve)===zn.element&&(we=z(ve),Le=zo(Q(ve))),Bt[X]?X===Ln?Xt(ae,we,Le):X===Hn?la(ae,we,Le):X===rt?Ft(ae,we,Le):jt==="application/xhtml+xml":!1},pr=function(k){Tl(r.removed,{element:k}),Ei(k);try{P(k).removeChild(k)}catch{if(C(k),!P(k))throw lo("a node selected for removal could not be detached from its tree and cannot be safely returned; refusing to sanitize in place")}},yi=function(k,X,ae){try{E(k,X)}catch{try{k.removeAttribute(ae)}catch{}}},ko=function(k){_i(k);const X=O(k);X&&Kr(Zv(X),ae=>{try{T(k,ae)}catch{}}),B(k)===zn.element&&vr(k,!1)},mr=function(k,X,ae){if(!ae)try{ae=X.getAttributeNode(k)}catch{ae=null}if(Tl(r.removed,{attribute:ae||null,from:X}),ae)yi(X,ae,k);else try{X.removeAttribute(k)}catch{}if(k==="is")if(Xn||st)try{pr(X)}catch{}else try{X.setAttribute(k,"")}catch{}},vr=function(k,X){const ae=j(k);if(ae)for(let ve=ae.length-1;ve>=0;--ve){const we=ae[ve],Le=we&&we.name;typeof Le=="string"&&!(X&&Ce[He(Le)])&&yi(k,we,Le)}},no=function(k,X){let ae=arguments.length>2&&arguments[2]!==void 0?arguments[2]:!1;const ve=[k];for(;ve.length>0;){const we=ve.pop();if(X(we)===!1)continue;if(ae&&B(we)===zn.element){const Be=A(we);Yn(Be)&&ve.push(Be)}const Le=O(we);if(Le)for(let Be=Le.length-1;Be>=0;--Be)ve.push(Le[Be])}},_i=function(k){no(k,X=>{B(X)===zn.element&&vr(X,!0)})},xi=function(k){const X=[];return no(k,ae=>{X.push(ae)},!0),X},ki=function(k,X){const ae=bd();Kr(xi(k),ve=>{B(ve)===zn.element&&yd(ae,ve)}),Kr(X,ve=>{B(ve)===zn.element&&!Il(ae,ve)&&vr(ve,!0)})},wi=function(k,X){let ae=!1;return Kr(r.removed,ve=>{ve.element&&(ae=ae||ve.element===k,_i(ve.element))}),ki(k,X),ae},wo=function(k,X){ko(k),wi(k,X)},to=8,Qa=function(k,X){const ae=ut;let ve=null;const we=()=>(ve||(ve=bd(),Kr(X,Le=>{yd(ve,Le)})),ve);for(let Le=0;;Le++){const Be=xi(k),gn=[k];let Fr=!1;if(Kr(Be,nr=>{B(nr)===zn.documentFragment?Tl(gn,nr):!Fr&&!Il(ae,nr)&&(Fr=Il(we(),nr))}),!Fr)return;if(Le>=to)throw lo("the tree kept changing during in-place sanitization; refusing to return it");Kr(gn,(nr,tr)=>{Ci(nr,tr>0,k,we())})}},Ci=function(k,X,ae,ve){const we=Eo(k);let Le;for(;Le=we.nextNode();)!Il(ve,Le)||Il(ut,Le)||(X&&Zn(ce.uponSanitizeShadowNode,Le,null),Ri(Le,ae))},hn=function(k){if(!ut)return;yd(ut,k);const X=Qv(Tt,k);if(X!==void 0){if(X>=to)throw lo("the tree kept changing during in-place sanitization; refusing to return it");Jv(Tt,k,X+1)}},Ei=function(k){ut&&(A_(ut,k),Qv(Tt,k)===void 0&&Jv(Tt,k,0))},Si=function(k,X){return In?k==="patchsrc"?!0:k==="for"&&X!=="label"&&X!=="output":!1},Co=function(k){In&&no(k,X=>{const ae=B(X);if(ae===zn.processingInstruction||ae===zn.comment&&ft(e2,X.data)){try{C(X)}catch{}return!1}if(ae===zn.element){const ve=X,we=He(Q(X));try{ve.hasAttribute&&ve.hasAttribute("patchsrc")&&ve.removeAttribute("patchsrc"),ve.hasAttribute&&ve.hasAttribute("for")&&Si("for",we)&&ve.removeAttribute("for")}catch{}}return!0})},Ti=function(k){let X=null,ae=null;if(xt)k="<remove></remove>"+k;else{const Le=R_(k,o2);ae=Le&&Le[0]}jt==="application/xhtml+xml"&&Dn===rt&&(k='<html xmlns="http://www.w3.org/1999/xhtml"><head></head><body>'+k+"</body></html>");const ve=F?$(k):k;if(Dn===rt)try{X=new h().parseFromString(ve,jt)}catch{}if(!X||!X.documentElement){X=U.createDocument(Dn,"template",null);try{X.documentElement.innerHTML=dr?H:ve}catch{}}const we=X.body||X.documentElement;return k&&ae&&we.insertBefore(o.createTextNode(ae),we.childNodes[0]||null),Dn===rt?Z.call(X,wn?"html":"body")[0]:wn?X.documentElement:we},Eo=function(k){let X=arguments.length>1&&arguments[1]!==void 0?arguments[1]:!1;const ae=J?J(k):k.ownerDocument;return oe.call(ae||k,k,(X?0:v.SHOW_ELEMENT)|v.SHOW_COMMENT|v.SHOW_TEXT|v.SHOW_PROCESSING_INSTRUCTION|v.SHOW_CDATA_SECTION,null)},So=function(k){return k=Ol(k,ke," "),k=Ol(k,Ee," "),k=Ol(k,Fe," "),k},To=function(k){var X;he(k);const ae=(X=k.querySelectorAll)===null||X===void 0?void 0:X.call(k,"template");ae&&Kr(ae,ve=>{Yn(ve.content)&&To(ve.content)})},Io="table,tbody,thead,tfoot,tr,colgroup",Cr=yn({},["caption","colgroup","col","thead","tbody","tfoot","tr","td","th","style","script","template"]),hr=function(k){var X;if(jt==="application/xhtml+xml")return;const ae=(X=k.querySelectorAll)===null||X===void 0?void 0:X.call(k,Io);!ae||ae.length===0||Kr(ae,ve=>{Kr(Zv(O(ve)),we=>{const Le=B(we);if(!(Le===zn.text?ft(G_,we.data):Le===zn.element&&!Cr[zo(Q(we))]))return;let Be=ve;for(;Be&&zo(Q(Be))!=="table";)Be=Be===k?null:P(Be);const gn=Be&&Be!==k?P(Be):null;if(gn)try{gn.insertBefore(we,Be)}catch{}})})},he=function(k){hr(k),k.normalize();const X=Eo(k,!0);let ae=null,ve=X.nextNode();for(;ve;){let we=ve.data;if(ft(lh,we)&&(we=Ol(we,lh,""),ve.data=we),ft(ah,we)&&(we=So(we),ve.data=we),we&&B(ve)===zn.text){if(ae){const Le=ae.data,Be=Le[Le.length-1]+we[0];ft(ah,Be)&&(ae.data=So(Le+we[0]))}ae=ve}ve=X.nextNode()}},en=function(k){const X=D?D(k):null;return typeof X!="string"||He(X)!=="form"?!1:typeof k.nodeName!="string"||typeof k.textContent!="string"||typeof k.removeChild!="function"||k.attributes!==j(k)||typeof k.removeAttribute!="function"||typeof k.removeAttributeNode!="function"||typeof k.getAttributeNode!="function"||typeof k.setAttribute!="function"||typeof k.namespaceURI!="string"||typeof k.insertBefore!="function"||typeof k.hasChildNodes!="function"||k.nodeType!==N(k)||k.childNodes!==O(k)},Nn=function(k){if(!N||typeof k!="object"||k===null)return null;try{const X=N(k);return typeof X=="number"?X:null}catch{return null}},Yn=function(k){return Nn(k)===zn.documentFragment},Er=function(k){return Nn(k)!==null};function Zn(_e,k,X){_e.length!==0&&Kr(_e,ae=>{ae.call(r,k,X,qt)})}const Ii=function(k,X){const ae=!!l2[X],ve=!!i2[X];return!ae&&!ve&&!a2[X]||z(k)!==rt?!1:ae?k.hasChildNodes():Er(k.firstElementChild)?!0:ve&&typeof k.textContent=="string"&&ft(Sd,k.textContent)},$s=function(k,X,ae){return!!(In&&ae===zn.element&&k.hasChildNodes()&&!Er(k.firstElementChild)&&ft(Sd,k.textContent)&&ft(Sd,k.innerHTML)||In&&ae===zn.element&&Ii(k,X)||ae===zn.processingInstruction||In&&ae===zn.comment&&ft(n2,k.data))},Oi=function(k,X){if(k instanceof RegExp)return ft(k,X);if(k instanceof Function){for(var ae=arguments.length,ve=new Array(ae>2?ae-2:0),we=2;we<ae;we++)ve[we-2]=arguments[we];return!!k(X,...ve)}return!1},sa=function(k,X,ae){if(!qe[X]&&Li(X)&&Oi(De.tagNameCheck,X))return!1;if(vn&&!kt[X]&&!kt[zo(X)]){const ve=P(k),we=O(k);if(we&&ve){const Le=we.length;for(let Be=Le-1;Be>=0;--Be){const gn=k===ae?_(we[Be],!0):we[Be];ve.insertBefore(gn,w(k))}}}return pr(k),!0},Ja=function(k,X,ae,ve){return k.length===0?X:X===ae||X===ve?Ml(X):X},Ni=function(k,X){return k===X||P(k)!==null?!1:(Mt&&_i(k),Ei(k),!0)},Ai=function(k,X){if(hn(k),Zn(ce.beforeSanitizeElements,k,null),Ni(k,X))return!0;if(en(k))return pr(k),!0;const ae=He(Q(k)),ve=B(k);if(Oe=Ja(ce.uponSanitizeElement,Oe,Pe,qn),Zn(ce.uponSanitizeElement,k,{tagName:ae,allowedTags:Oe}),Ni(k,X))return!0;if($s(k,ae,ve))return pr(k),!0;if((qe[ae]||!(sn.tagCheck instanceof Function&&sn.tagCheck(ae))&&!Oe[ae])&&sa(k,ae,X))return!0;if(ve===zn.element&&!ca(k)||(ae==="noscript"||ae==="noembed"||ae==="noframes")&&ft(t2,k.innerHTML))return pr(k),!0;if(mn&&ve===zn.text){const we=k.textContent,Le=So(we);we!==Le&&(Tl(r.removed,{element:k.cloneNode()}),k.textContent=Le)}return Zn(ce.afterSanitizeElements,k,null),Ni(k,X)},Vo=function(k,X,ae){if(cn[X]||Si(X,k)||tt&&(X==="id"||X==="name")&&(ae in o||ae in wr))return!1;const ve=Ce[X]||sn.attributeCheck instanceof Function&&sn.attributeCheck(X,k);if(Xe&&ft(Ae,X)||ze&&ft(tn,X))return!0;if(!ve)return Li(k)&&Oi(De.tagNameCheck,k)&&Oi(De.attributeNameCheck,X,k)||X==="is"&&De.allowCustomizedBuiltInElements&&Oi(De.tagNameCheck,ae);if(Gt[X])return!0;const we=Ol(ae,nn,"");return ft(an,we)||(X==="src"||X==="xlink:href"||X==="href")&&k!=="script"&&xd(ae,"data:")===0&&kr[k]||fn&&!ft(rn,we)?!0:!ae},Ko=yn({},["annotation-xml","color-profile","font-face","font-face-format","font-face-name","font-face-src","font-face-uri","missing-glyph"]),Li=function(k){return!Ko[zo(k)]&&ft(Qe,k)},Ws=function(k,X,ae,ve){if(F&&typeof g=="object"&&typeof g.getAttributeType=="function"&&!ae)switch(g.getAttributeType(k,X)){case"TrustedHTML":return $(ve);case"TrustedScriptURL":return S(ve)}return ve},Us=function(k,X,ae,ve){try{return ae?k.setAttributeNS(ae,X,ve):k.setAttribute(X,ve),en(k)?(pr(k),!1):!0}catch{return mr(X,k),!1}},ua=function(k,X){return In&&ft(r2,X)?!0:zo(k)==="attributename"&&xd(X,"href")!==-1},da=function(k,X){if(Zn(ce.beforeSanitizeAttributes,k,null),Ni(k,X))return;const ae=re(k);if(!ae||en(k))return;Ce=Ja(ce.uponSanitizeAttribute,Ce,je,En);const ve={attrName:"",attrValue:"",keepAttr:!0,allowedAttributes:Ce,forceKeepAttr:void 0};let we=ae.length;const Le=He(Q(k));for(;we--;){const Be=ae[we];if(!Be)continue;const gn=Be.name,Fr=Be.namespaceURI,nr=Be.value,tr=He(gn),gr=nr;let Rn=gn==="value"?gr:P_(gr),Go=!1;if(ve.attrName=tr,ve.attrValue=Rn,ve.keepAttr=!0,ve.forceKeepAttr=void 0,Zn(ce.uponSanitizeAttribute,k,ve),Rn=ve.attrValue,On&&(tr==="id"||tr==="name")&&xd(Rn,kn)!==0&&(mr(gn,k,Be),Rn=kn+Rn,Go=!0),ua(gn,Rn)){mr(gn,k,Be);continue}if(!ve.forceKeepAttr){if(!ve.keepAttr){mr(gn,k,Be);continue}if(!Tn&&ft(sh,Rn)){mr(gn,k,Be);continue}if(mn&&(Rn=So(Rn)),!Vo(Le,tr,Rn)){mr(gn,k,Be);continue}Rn=Ws(Le,tr,Fr,Rn),Rn!==gr&&Us(k,gn,Fr,Rn)&&Go&&Yv(r.removed)}}Zn(ce.afterSanitizeAttributes,k,null),Ni(k,X)},Ri=function(k,X){Ai(k,X),da(k,X),Yn(k.content)&&fa(k.content)},fa=function(k){let X=null;const ae=Eo(k);for(Zn(ce.beforeSanitizeShadowDOM,k,null);X=ae.nextNode();)if(Zn(ce.uponSanitizeShadowNode,X,null),Ri(X,k),B(X)===zn.element){const ve=A(X);Yn(ve)&&(Sr(ve),fa(ve))}mn&&he(k),Zn(ce.afterSanitizeShadowDOM,k,null)},Sr=function(k){const X=[{node:k,shadow:null}];for(;X.length>0;){const ae=X.pop();if(ae.shadow){fa(ae.shadow);continue}const ve=ae.node,we=B(ve)===zn.element,Le=O(ve);if(Le)for(let Be=Le.length-1;Be>=0;--Be)X.push({node:Le[Be],shadow:null});if(we){const Be=D?D(ve):null;if(typeof Be=="string"&&He(Be)==="template"){const gn=ve.content;Yn(gn)&&X.push({node:gn,shadow:null})}}if(we){const Be=A(ve);Yn(Be)&&X.push({node:null,shadow:Be},{node:Be,shadow:null})}}},el=function(k){let X=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{},ae=null,ve=null,we=null,Le=null;if(dr=!k,dr&&(k="<!-->"),typeof k!="string"&&!Er(k)&&(k=F_(k),typeof k!="string"))throw lo("dirty is not a string, aborting");if(!r.isSupported)return k;nt?(Oe=qn,Ce=En):er(X),fr=qt,r.removed=[];const Be=Mt&&typeof k!="string"&&Er(k);let gn=[];const Fr=ut,nr=Tt;if(Be){Co(k),gn=xi(k);const Rn=Q(k);if(typeof Rn=="string"){const Go=He(Rn);if(!Oe[Go]||qe[Go])throw wo(k,gn),lo("root node is forbidden and cannot be sanitized in-place")}if(en(k))throw wo(k,gn),lo("root node is clobbered and cannot be sanitized in-place");ut=bd(),Tt=L_()}else if(Er(k))ae=Ti("<!---->"),ve=ae.ownerDocument.importNode(k,!0),ve.nodeType===zn.element&&ve.nodeName==="BODY"||ve.nodeName==="HTML"?ae=ve:ae.appendChild(ve),Sr(ae);else{if(!Xn&&!mn&&!wn&&k.indexOf("<")===-1)return q(k);if(ae=Ti(k),!ae)return Xn?null:vt?H:""}ae&&xt&&pr(ae.firstChild);const tr=Be?k:ae;try{Be&&Sr(k);const Rn=Eo(tr);for(;we=Rn.nextNode();)Ri(we,tr);Be&&Qa(k,gn)}catch(Rn){throw Be&&wo(k,gn),Rn}finally{ut=Fr,Tt=nr}if(Be){if(wi(k,gn))throw lo("a node selected for removal could not be safely returned; refusing to sanitize in place");return mn&&To(k),k}if(Xn){if(mn&&To(ae),st)for(Le=V.call(ae.ownerDocument);ae.firstChild;)Le.appendChild(ae.firstChild);else Le=ae;return(Ce.shadowroot||Ce.shadowrootmode)&&(Le=me.call(i,Le,!0)),Le}mn&&he(ae);let gr=wn?ae.outerHTML:ae.innerHTML;return wn&&Oe["!doctype"]&&ae.ownerDocument&&ae.ownerDocument.doctype&&ae.ownerDocument.doctype.name&&ft(Q_,ae.ownerDocument.doctype.name)&&(gr="<!DOCTYPE "+ae.ownerDocument.doctype.name+`>
`+gr),q(gr)};return r.sanitize=function(_e){let k=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{};const X=fr,ae=Oe,ve=Ce,we=r.removed;fr=null;try{return el(_e,k)}finally{fr=X,X&&(nt||er(X),Oe=ae,Ce=ve,r.removed=we)}},r.setConfig=function(){let _e=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{};er(_e),nt=!0,qn=Oe,En=Ce},r.clearConfig=function(){qt=null,nt=!1,qn=null,En=null,F=fe,H=""},r.isValidAttribute=function(_e,k,X){qt||er({});const ae=He(_e),ve=He(k);return typeof X=="string"&&(ua(k,X)||!Tn&&ft(sh,X))?!1:Vo(ae,ve,X)},r.addHook=function(_e,k){typeof k=="function"&&Ht(ce,_e)&&Tl(ce[_e],k)},r.removeHook=function(_e,k){if(Ht(ce,_e)){if(k!==void 0){const X=O_(ce[_e],k);return X===-1?void 0:N_(ce[_e],X,1)[0]}return Yv(ce[_e])}},r.removeHooks=function(_e){Ht(ce,_e)&&(ce[_e]=[])},r.removeAllHooks=function(){ce=uh()},r}var dh=H0();function u2(e){return dh.isSupported?dh.sanitize(e,{USE_PROFILES:{svg:!0,svgFilters:!0},FORBID_TAGS:["script","foreignObject"]}):""}var d2=/^([a-z][a-z0-9+.-]*):/i,f2=/[\u0000-\u0020\u007f-\u009f\u00ad\u200b-\u200d\u2028\u2029\ufeff]/g,p2=["http","https"];function m2(e){var r,o=e.replace(f2,"");if(!o)return null;var i=(r=d2.exec(o))===null||r===void 0?void 0:r[1].toLowerCase();return i?p2.includes(i)||o.toLowerCase().startsWith("data:image/svg+xml")?e.trim():null:e.trim()}var v2=/<foreignObject[\s>/]/i,h2='<svg xmlns="http://www.w3.org/2000/svg"></svg>';function g2(e){return v2.test(e)}function b2(e){return e.includes("<svg")?"data:image/svg+xml;charset=utf-8,"+encodeURIComponent(e):e}var y2=function(){var e=p.useState(!1),r=Ze(e,2),o=r[0],i=r[1];return p.useEffect((function(){return i(!0),function(){i(!1)}}),[]),o},Ye=function(e,r){var o=""+(r??"");return"".concat(e).concat(o&&"_".concat(o))},Ge,fh,Wn;(function(e){e.EMPTY_STATE="empty-state",e.TRANSITION_VIEW="transition-view",e.TEXT_AREA="text-area",e.EDITABLE_TEXT="editable-text",e.TIPSEEN_MEDIA="tipseen-media",e.INDICATOR="indicator",e.BADGE="badge",e.TITLE="title",e.TEXT="text",e.COMBOBOX="combobox",e.COMBOBOX_CATEGORY="combobox-category",e.COMBOBOX_OPTION="combobox-option",e.COLOR_PICKER="color-picker",e.CHECKBOX="checkbox",e.CHECKBOX_LABEL="checkbox-label",e.CHECKBOX_CHECKBOX="checkbox-checkbox",e.DROPDOWN="dropdown",e.DROPDOWN_OPTION_CONTENT="dropdown-option-content",e.BUTTON="button",e.BUTTON_GROUP="button-group",e.CLICKABLE="clickable",e.VIRTUALIZED_LIST="virtualized-list",e.VIRTUALIZED_GRID="virtualized-grid",e.TEXT_FIELD="text-field",e.TEXT_FIELD_SECONDARY_BUTTON="text-field-secondary-button",e.SEARCH="search",e.CLEAN_SEARCH_BUTTON="clean-search-button",e.COLOR_PICKER_ITEM="color-picker-item",e.ICON_BUTTON="icon-button",e.SVG_ICON="svg-icon",e.CHIP="chip",e.RADIO_BUTTON="radio-button",e.RADIO_BUTTON_LABEL="radio-button-label",e.RADIO_BUTTON_CONTROL="radio-button-control",e.TAB="tab",e.TAB_PANEL="tab-panel",e.TAB_PANELS="tab-panels",e.TAB_LIST="tab-list",e.TABS_CONTEXT="tabs-context",e.ALERT_BANNER="alert-banner",e.ALERT_BANNER_BUTTON="alert-banner-button",e.ALERT_BANNER_LINK="alert-banner-link",e.ALERT_BANNER_TEXT="alert-banner-text",e.ATTENTION_BOX="attention-box",e.BOX="box",e.AVATAR="avatar",e.AVATAR_BADGE="avatar-badge",e.AVATAR_CONTENT="avatar-content",e.BREADCRUMB_ITEM="breadcrumb-item",e.BREADCRUMBS_BAR="breadcrumbs-bar",e.BREADCRUMB_MENU="breadcrumb-menu",e.BREADCRUMB_MENU_ITEM="breadcrumb-menu-item",e.PROGRESS_BAR="progress-bar",e.BAR="bar",e.BAR_PRIMARY="bar-primary",e.BAR_SECONDARY="bar-secondary",e.COLOR_PICKER_ITEM_COMPONENT="color-picker-item-component",e.COUNTER="counter",e.MENU="menu",e.OPTION="option",e.EXPAND_COLLAPSE="expand-collapse",e.EDITABLE_INPUT="editable-input",e.EDITABLE_HEADING="editable-heading",e.HEADING="heading",e.LABEL="label",e.LINK="link",e.MENU_DIVIDER="menu-divider",e.MENU_ITEM="menu-item",e.MENU_ITEM_BUTTON="menu-item-button",e.MENU_TITLE="menu-title",e.MENU_TITLE_CAPTION="menu-title-caption",e.MENU_GRID_ITEM="menu-grid-item",e.MENU_BUTTON="menu-button",e.STEP_INDICATOR="step-indicator",e.STEPS="steps",e.STEPS_FORWARD_COMMAND="steps-forward-command",e.STEPS_BACKWARD_COMMAND="steps-backward-command",e.MULTI_STEP_INDICATOR="multi-step-indicator",e.SKELETON="skeleton",e.SPLIT_BUTTON="split-button",e.SPLIT_BUTTON_PRIMARY_BUTTON="split-button-primary-button",e.SPLIT_BUTTON_SECONDARY_BUTTON="split-button-secondary-button",e.TEXT_WITH_HIGHLIGHT="text-with-highlight",e.TOAST="toast",e.TOAST_CONTENT="toast-content",e.TOAST_LINK="toast-link",e.TOAST_BUTTON="toast-button",e.TOAST_CLOSE_BUTTON="toast-close-button",e.TOGGLE="toggle",e.TIPSEEN="tipseen",e.TIPSEEN_CONTENT="tipseen-content",e.TIPSEEN_CONTENT_SUBMIT="tipseen-content-submit",e.TIPSEEN_CONTENT_DISMISS="tipseen-content-dismiss",e.TIPSEEN_TITLE="tipseen-title",e.DIVIDER="divider",e.DATEPICKER="date-picker",e.DATEPICKER_HEADER="date-picker-header",e.DATEPICKER_YEAR_SELECTION="date-picker-year-selection",e.LOADER="loader",e.ICON="icon",e.RESPONSIVE_LIST="responsive-list",e.LIST="list",e.LIST_TITLE="list-title",e.MODAL="modal",e.MODAL_OVERLAY="modal-overlay",e.MODAL_HEADER="modal-header",e.MODAL_CLOSE_BUTTON="modal-close-button",e.MODAL_CONTENT="modal-content",e.MODAL_FOOTER="modal-footer",e.MODAL_MEDIA="modal-media",e.MODAL_BASIC_LAYOUT="modal-basic-layout",e.MODAL_SIDE_BY_SIDE_LAYOUT="modal-side-by-side-layout",e.MODAL_MEDIA_LAYOUT="modal-media-layout",e.FORMATTED_NUMBER="formatted-number",e.HIDDEN_TEXT="hidden-text",e.DIALOG_CONTENT_CONTAINER="dialog-content-container",e.FLEX="flex",e.TOOLTIP="tooltip",e.DIALOG="dialog",e.TABLE="table",e.TABLE_CONTAINER="table-container",e.TABLE_BODY="table-body",e.TABLE_VIRTUALIZED_BODY="table-virtualized-body",e.TABLE_CELL="table-cell",e.TABLE_HEADER="table-header",e.TABLE_HEADER_CELL="table-header-cell",e.TABLE_ROW="table-row",e.TABLE_ROW_MENU="table-row-menu",e.INFO="info"})(Ge||(Ge={})),(function(e){e.RIGHT_ARROW="{arrowright}",e.LEFT_ARROW="{arrowleft}",e.UP_ARROW="{arrowup}",e.DOWN_ARROW="{arrowdown}",e.TAB="#TAB#",e.ENTER="{enter}",e.PAGE_UP="{pageup}",e.PAGE_DOWN="{pagedown}"})(fh||(fh={})),(function(e){e.ACCORDION="Accordion",e.ALERT_BANNER="AlertBanner",e.ATTENTION_BOX="AttentionBox",e.AVATAR="Avatar",e.AVATAR_GROUP="AvatarGroup",e.BADGE="Badge",e.BOX="Box",e.BREADCRUMBS_BAR="BreadcrumbsBar",e.BUTTON="Button",e.BUTTON_GROUP="ButtonGroup",e.CHECKBOX="Checkbox",e.CHIPS="Chips",e.COLOR_PICKER="ColorPicker",e.COMBOBOX="Combobox",e.COUNTER="Counter",e.DATE_PICKER="DatePicker",e.DIALOG="Dialog",e.DIVIDER="Divider",e.DROPDOWN="Dropdown",e.EMPTY_STATE="EmptyState",e.EDITABLE_HEADING="EditableHeading",e.EDITABLE_TEXT="EditableText",e.EXPAND_COLLAPSE="ExpandCollapse",e.FLEX="Flex",e.HEADING="Heading",e.ICON="Icon",e.ICON_BUTTON="IconButton",e.LABEL="Label",e.PROGRESS_BAR="ProgressBar",e.LINK="Link",e.LIST="List",e.LIST_TITLE="ListTitle",e.LOADER="Loader",e.MENU="Menu",e.MENU_BUTTON="MenuButton",e.MODAL="Modal",e.MULTI_STEP_INDICATOR="MultiStepIndicator",e.NUMBER_FIELD="NumberField",e.RADIO_BUTTON="RadioButton",e.SEARCH="Search",e.SKELETON="Skeleton",e.SLIDER="Slider",e.SPLIT_BUTTON="SplitButton",e.STEPS="Steps",e.TAB="Tab",e.TABLE="Table",e.TEXT="Text",e.TEXT_AREA="TextArea",e.TEXT_FIELD="TextField",e.TEXT_WITH_HIGHLIGHT="TextWithHighlight",e.THEME_PROVIDER="ThemeProvider",e.TIPSEEN="Tipseen",e.TOAST="Toast",e.TOGGLE="Toggle",e.TOOLTIP="Tooltip",e.VIRTUALIZED_GRID="VirtualizedGrid",e.VIRTUALIZED_LIST="VirtualizedList",e.INFO="Info"})(Wn||(Wn={}));function ph(e){return e.replace(/fill=".*?"/g,'fill="'.concat(arguments.length>1&&arguments[1]!==void 0?arguments[1]:"currentColor",'"'))}var V0=function(e){var r=e.className,o=e.ref,i=e.src,c=e["aria-label"],s=e.replaceToCurrentColor,d=s!==void 0&&s,f=e.customColor,v=e.size,h=e.id,g=e["data-testid"],b=F0({isClickable:!1,label:c,isDecorationOnly:e["aria-hidden"]}),_=y2(),C=p.useState(null),T=Ze(C,2),E=T[0],w=T[1],O=typeof i=="string"?m2(i):null,P=p.useCallback((function(N){return g2(N)?(w(O),h2):u2(d?ph(N,"currentColor"):f?ph(N,f):N)}),[d,f,O]);if(!O)return null;var A=Gv.default||Gv,j=x.createElement("div",{className:r,id:h});return _?E===O?x.createElement("img",Object.assign({},b,{src:b2(O),alt:c||"",className:r,width:v,height:v,id:h,"data-testid":g||Ye(Ge.SVG_ICON,h),"data-vibe":Wn.ICON})):x.createElement(A,Object.assign({innerRef:o},b,{loader:j,src:O,className:r,preProcessor:P,width:v,height:v,id:h,"data-testid":g||Ye(Ge.SVG_ICON,h),"data-vibe":Wn.ICON}),j):j},_2=p.forwardRef((function(e,r){var o=e.id,i=e.onClick,c=e["aria-label"],s=e.tabIndex,d=e.icon,f=e.role,v=f===void 0?"img":f,h=e["data-testid"],g=typeof d=="function";return x.createElement("span",{"aria-hidden":e["aria-hidden"],className:ue(e.className,"fa",g?"":d),onClick:i,ref:r,"aria-label":c,tabIndex:s,role:v,id:o,"data-testid":h,"data-vibe":Wn.ICON},g&&x.createElement(d,null))})),Id={icon:"icon_cb747edd48",noFocusStyle:"noFocusStyle_e6053c6c5a",clickable:"clickable_48948261f9"};(function(e){var r="s_id-039c30c54242_4_0_12";if(typeof document<"u"){var o=document.head||document.getElementsByTagName("head")[0];if(o.querySelector("#"+r))return;var i=document.createElement("style");i.id=r,o.firstChild?o.insertBefore(i,o.firstChild):o.appendChild(i),i.appendChild(document.createTextNode(e))}else globalThis.injectedStyles&&(globalThis.injectedStyles[r]=e)})(`.icon_cb747edd48 {
  position: relative;
}

.icon_cb747edd48:before {
  text-decoration: none !important;
}

.noFocusStyle_e6053c6c5a:focus {
  outline: none;
}

.clickable_48948261f9 {
  cursor: pointer;
}`);var ss;(function(e){e.ALT="altKey",e.META="metaKey",e.CTRL="ctrlKey",e.SHIFT="shiftKey",e.CTRL_OR_META="ctrlOrMetaKey"})(ss||(ss={}));function mt(e){var r=e.keys,o=r===void 0?[]:r,i=e.callback,c=e.modifier,s=e.withoutAnyModifier,d=e.ref,f=e.ignoreDocumentFallback,v=f!==void 0&&f,h=e.capture,g=h!==void 0&&h,b=e.preventDefault,_=b!==void 0&&b,C=e.stopPropagation,T=C!==void 0&&C,E=e.keyEventName,w=E===void 0?"keydown":E,O=p.useRef(Wl()?document.body:null),P=p.useCallback((function(A){o.includes(A.key)&&(c&&!(function(j,N){return N===ss.CTRL_OR_META?j.ctrlKey||j.metaKey:j[N]})(A,c)||s&&!(function(j){return!Object.values(mt.modifiers).some((function(N){if(N!=="ctrlOrMetaKey")return!!j[N]}))})(A)||(_&&A.preventDefault(),T&&A.stopPropagation(),i(A)))}),[o,c,s,_,T,i]);Rt({eventName:w,callback:P,ref:d||(v?null:O),capture:g})}mt.modifiers=ss;var Pt={ENTER:"Enter",SPACE:" ",ESCAPE:"Escape",LEFT_ARROW:"ArrowLeft",RIGHT_ARROW:"ArrowRight",TAB:"Tab"},x2=["Enter"," "],k2=["Enter"],w2=["Escape"],K0=["End"],G0=["Home"],C2=[Pt.ENTER,Pt.SPACE];function E2(e){var r=e.onClick,o=e.className,i=e.clickable,c=e.ignoreFocusStyle,s=e.isDecorationOnly,d=e.label,f=e.externalTabIndex,v=p.useRef(null),h=p.useCallback((function(T){document.activeElement===v.current&&r(T)}),[v,r]),g=p.useCallback((function(T){T.preventDefault()}),[]),b=p.useMemo((function(){return ue(Id.icon,o,pe(pe({},Id.clickable,i),Id.noFocusStyle,c))}),[i,o,c]);Rt({eventName:"mousedown",callback:g,ref:v}),mt({keys:C2,ref:v,callback:h,ignoreDocumentFallback:!0,capture:!0,stopPropagation:!0,preventDefault:!0});var _=p.useCallback((function(T){(r||Qt)(T)}),[r]),C=F0({isClickable:i,label:d,isDecorationOnly:s});return C.tabIndex=f??C.tabIndex,{screenReaderAccessProps:C,onClickCallback:_,computedClassName:b,onEnterCallback:h,iconRef:v}}function Gn(){for(var e=arguments.length,r=Array(e),o=0;e>o;o++)r[o]=arguments[o];var i=p.useRef(null);return Zr((function(){r.forEach((function(c){c&&(typeof c=="function"?c(i.current):c.current=i.current)}))}),[r]),i}var ct=p.forwardRef((function(e,r){var o=e.id,i=e.icon,c=i===void 0?"":i,s=e.type,d=s===void 0?"svg":s,f=e.size,v=f===void 0?16:f,h=e.ignoreFocusStyle,g=e.tabindex,b=e.style,_=e.useCurrentColor,C=_!==void 0&&_,T=e.customColor,E=e["data-testid"],w=E2({label:e.label,className:e.className,isDecorationOnly:e["aria-hidden"],ignoreFocusStyle:h!==void 0&&h,externalTabIndex:g&&+g||void 0}),O=w.screenReaderAccessProps,P=w.onClickCallback,A=w.computedClassName,j=Gn(r,w.iconRef);if(!c)return null;var N=typeof c=="function",D=E||Ye(Ge.ICON,o);return d==="svg"||N||ra(c)=="object"?(function(J,B){return x.createElement(J,Object.assign({},B,{"data-testid":B["data-testid"]||Ye(Ge.ICON,B.id),"data-vibe":Wn.ICON}))})(c,Object.assign(Object.assign({id:o},O),{ref:N?void 0:j,size:""+v,className:A,style:b,"data-testid":D})):d==="src"?x.createElement(V0,Object.assign({id:o,src:c},O,{className:ue(A),replaceToCurrentColor:C,customColor:T,size:v,"data-testid":D})):x.createElement(_2,Object.assign({id:o},O,{className:ue(A),onClick:P,ref:j,icon:c,"data-testid":D}))})),Uc={loaderContainer:"loaderContainer_8db9a18bec",circleLoaderSpinnerBackground:"circleLoaderSpinnerBackground_a7cdf1aa00",circleLoaderSpinner:"circleLoaderSpinner_defbeab1ec",circleLoaderSpinnerPath:"circleLoaderSpinnerPath_e1fc324a58"};(function(e){var r="s_id-dcd4d8f866fa_4_0_10";if(typeof document<"u"){var o=document.head||document.getElementsByTagName("head")[0];if(o.querySelector("#"+r))return;var i=document.createElement("style");i.id=r,o.firstChild?o.insertBefore(i,o.firstChild):o.appendChild(i),i.appendChild(document.createTextNode(e))}else globalThis.injectedStyles&&(globalThis.injectedStyles[r]=e)})(`.loaderContainer_8db9a18bec {
  position: relative;
  height: 100%;
  width: 100%;
}
.loaderContainer_8db9a18bec .circleLoaderSpinnerBackground_a7cdf1aa00 {
  position: absolute;
  top: 50%;
  left: 50%;
  margin-top: -50%;
  margin-left: -50%;
  stroke: var(--ui-background-color);
}
.loaderContainer_8db9a18bec .circleLoaderSpinner_defbeab1ec {
  animation: rotate_22885190d8 1s linear infinite;
  position: absolute;
  top: 50%;
  left: 50%;
  margin-top: -50%;
  margin-left: -50%;
  stroke: currentColor;
  stroke-linecap: round;
}
.loaderContainer_8db9a18bec .circleLoaderSpinner_defbeab1ec .circleLoaderSpinnerPath_e1fc324a58 {
  animation: dash_c2ac2bac3d 1s infinite;
}
@keyframes rotate_22885190d8 {
  100% {
    transform: rotate(360deg);
  }
}
@keyframes dash_c2ac2bac3d {
  0% {
    stroke-dasharray: 1, 150;
    stroke-dashoffset: 0;
  }
  50% {
    stroke-dasharray: 90, 150;
    stroke-dashoffset: -35;
  }
  100% {
    stroke-dasharray: 90, 150;
    stroke-dashoffset: -124;
  }
}`);var S2={xs:16,small:24,medium:40,large:64},mh={primary:"primary-color",secondary:"secondary-text-color",onPrimary:"text-color-on-inverted",dark:"primary-text-color"},Ss=p.forwardRef((function(e,r){var o=e.className,i=e.wrapperClassName,c=e.size,s=e.color,d=e.hasBackground,f=d!==void 0&&d,v=e.id,h=e["data-testid"],g=p.useMemo((function(){var _=typeof c=="string"?S2[c]:c;if(typeof _=="number")return{width:_,height:_}}),[c]),b=p.useMemo((function(){if(mh[s])return"var(--".concat(mh[s],")")}),[s]);return x.createElement("div",{className:ue(Uc.loaderContainer,i),ref:r,role:"alert",title:"loading",style:g,id:v,"data-testid":h||Ye(Ge.LOADER,v)},x.createElement("svg",{className:ue(Uc.circleLoaderSpinner,o),viewBox:"0 0 50 50",color:b,"aria-hidden":!0},f&&x.createElement("circle",{className:Uc.circleLoaderSpinnerBackground,cx:"25",cy:"25",r:"20",fill:"none",strokeWidth:"5"}),x.createElement("circle",{className:Uc.circleLoaderSpinnerPath,cx:"25",cy:"25",r:"20",fill:"none",strokeWidth:"5"})))}));function dn(e,r){return r&&e[r]?e[r]:""}function yf(e,r){if(typeof e!="function"||r!=null&&typeof r!="function")throw new TypeError("Expected a function");const o=function(...i){const c=r?r.apply(this,i):i[0],s=o.cache;if(s.has(c))return s.get(c);const d=e.apply(this,i);return o.cache=s.set(c,d)||s,d};return o.cache=new(yf.Cache||Map),o}yf.Cache=Map;function T2(e){return typeof e=="function"}function q0(e){var r=arguments.length>1&&arguments[1]!==void 0&&arguments[1];return function(o){for(var i=0;e.length>i;i++){var c=e[i];try{var s=void 0;if(T2(c)?s=c(o):c&&(c.current=o),s===!1&&r)return}catch(d){return void console.error(d)}}}}function Xr(e){var r=arguments.length>1&&arguments[1]!==void 0&&arguments[1];return function(o){for(var i=0;e.length>i;i++){var c=e[i];try{if((c&&c(o))===!1&&r)return}catch(s){return void console.error(s)}}}}function vh(e){return Oy(e)?e:[e]}function pn(){}var Pr=p.forwardRef((function(e,r){var o=e.className,i=e.children,c=e.kind,s=c===void 0?"primary":c,d=e.onClick,f=d===void 0?pn:d,v=e.name,h=e.size,g=h===void 0?"medium":h,b=e.color,_=b===void 0?"primary":b,C=e.disabled,T=C!==void 0&&C,E=e.rightIcon,w=E===void 0?null:E,O=e.leftIcon,P=O===void 0?null:O,A=e.success,j=A!==void 0&&A,N=e.successText,D=N===void 0?"":N,J=e.successIcon,B=J===void 0?null:J,Q=e.style,K=e.loading,z=K!==void 0&&K,re=e.loaderClassName,F=e.active,H=F!==void 0&&F,fe=e.activeButtonClassName,ne=e.id,ee=e.marginRight,I=ee!==void 0&&ee,$=e.marginLeft,q=$!==void 0&&$,S=e.type,M=S===void 0?"button":S,Y=e.onMouseDown,U=Y===void 0?pn:Y,oe=e["aria-label"],V=e.rightFlat,Z=V!==void 0&&V,me=e.leftFlat,ce=me!==void 0&&me,ke=e.preventClickAnimation,Ee=ke!==void 0&&ke,Fe=e.noSidePadding,Ae=Fe!==void 0&&Fe,tn=e.onFocus,rn=tn===void 0?pn:tn,nn=e.onBlur,Qe=nn===void 0?pn:nn,an=e["aria-labelledby"],Oe=e.defaultTextColorOnPrimaryColor,Pe=Oe===void 0?P0:Oe,Ce=e["aria-expanded"],je=e["aria-haspopup"],De=e["aria-controls"],qe=e["aria-describedby"],cn=e["aria-hidden"],sn=e["aria-pressed"],ze=e.blurOnMouseUp,Xe=ze===void 0||ze,fn=e["data-testid"],Tn=e.insetFocus,mn=Tn!==void 0&&Tn,In=e.tabIndex,wn=p.useRef(null),nt=Gn(r,wn),qn=Gy({isLoading:z}).loading;p.useEffect((function(){if((_==="on-primary-color"||_==="fixed-light")&&s==="primary"&&wn.current){var vn=wn.current;vn.style.color=M0(vn,Pe)}}),[s,wn,_,Pe]);var En=p.useCallback((function(){var vn=wn.current;!T&&vn&&Xe&&vn.blur()}),[T,wn,Xe]),xt=p.useCallback((function(vn){T||qn||j?vn.preventDefault():f&&f(vn)}),[f,T,qn,j]),Xn=p.useCallback((function(vn){T||qn||j?vn.preventDefault():U&&U(vn)}),[U,T,qn,j]),st=p.useMemo((function(){var vn,Mt=j?"positive":_;return ue(o,it.button,dn(it,Kn("size-"+g)),dn(it,Kn("kind-"+s)),dn(it,Kn("color-"+Mt)),(pe(pe(pe(pe(pe(pe(pe(pe(pe(pe(vn={},it.success,j),dn(it,Kn("color-"+Mt+"-active")),H),fe,H),it.marginRight,I),it.marginLeft,q),it.rightFlat,Z),it.leftFlat,ce),it.preventClickAnimation,Ee),it.noSidePadding,Ae),it.disabled,T),pe(vn,it.insetFocusStyle,mn)))}),[j,_,o,g,s,H,fe,I,q,Z,ce,Ee,Ae,T,mn]),vt=p.useMemo((function(){return{ref:nt,type:M,className:st,name:v,onMouseUp:En,style:Q,onClick:xt,id:ne,onFocus:rn,onBlur:Qe,tabIndex:In??(T||cn?-1:void 0),"data-testid":fn||Ye(Ge.BUTTON,ne),"data-vibe":Wn.BUTTON,onMouseDown:Xn,"aria-disabled":T,"aria-busy":qn,"aria-labelledby":an,"aria-label":oe,"aria-haspopup":je,"aria-expanded":Ce,"aria-controls":De,"aria-describedby":qe,"aria-hidden":cn,"aria-pressed":sn}}),[nt,M,st,v,En,Q,xt,ne,rn,Qe,In,fn,Xn,T,qn,an,oe,je,Ce,De,qe,cn,sn]),tt=p.useCallback((function(vn){if(typeof vn=="function")switch(g){case"xxs":case"xs":return 16;default:return 20}}),[g]),On=p.useMemo((function(){return x.Children.toArray(i).some(Boolean)}),[i]),kn=p.useMemo((function(){return x.createElement(x.Fragment,null,P?x.createElement(ct,{type:"font",icon:P,size:tt(P),className:ue(pe({},it.leftIcon,On)),ignoreFocusStyle:!0}):null,i,w?x.createElement(ct,{type:"font",icon:w,size:tt(w),className:ue(pe({},it.rightIcon,On)),ignoreFocusStyle:!0}):null)}),[i,On,tt,P,w]);return qn?x.createElement("button",Object.assign({},vt,{key:ne+"-loading"}),x.createElement("span",{className:ue(it.loader,re)},x.createElement(Ss,{className:it.loaderSvg}),x.createElement("span",{"aria-hidden":!0,className:it.textPlaceholder},kn))):j?x.createElement("button",Object.assign({},vt,{key:ne+"-success"}),x.createElement("span",{className:it.successContent},B?x.createElement(ct,{type:"font",icon:B,size:tt(B),className:ue(pe({},it.leftIcon,!!D)),ignoreFocusStyle:!0}):null,D),x.createElement("span",{"aria-hidden":"true",className:it.textPlaceholder},kn)):x.createElement("button",Object.assign({},vt,{key:ne+"-button"}),kn)})),Ki={tooltip:"tooltip_dcb915c890",image:"image_7f03db4ae1",title:"title_576831bdbb",content:"content_941582fdff",paddingSizeMd:"paddingSizeMd_979443f1d5",tooltipWhiteLink:"tooltipWhiteLink_3543cf4990",arrow:"arrow_20837bf758",dark:"dark_c873008d4e",primary:"primary_e54742ab92"};(function(e){var r="s_id-9f2070a53c2f_4_0_24";if(typeof document<"u"){var o=document.head||document.getElementsByTagName("head")[0];if(o.querySelector("#"+r))return;var i=document.createElement("style");i.id=r,o.firstChild?o.insertBefore(i,o.firstChild):o.appendChild(i),i.appendChild(document.createTextNode(e))}else globalThis.injectedStyles&&(globalThis.injectedStyles[r]=e)})(`/* stylelint-disable */
/* stylelint-enable */
.tooltip_dcb915c890 {
  position: relative;
  display: inline-block;
  border-radius: var(--tooltip-border-radius, var(--border-radius-small));
  box-shadow: var(--box-shadow-medium);
  font: var(--font-text2-normal);
  max-width: var(--tooltip-max-width, 50vw);
  word-break: break-word;
  background-color: var(--inverted-color-background);
  color: var(--text-color-on-inverted);
  --tooltip-max-width: 240px;
  white-space: pre-wrap;
}
.tooltip_dcb915c890 .image_7f03db4ae1 {
  display: block;
  position: relative;
  border-start-end-radius: 2px;
  border-start-start-radius: 2px;
  padding: 2px 2px 0 2px;
  -o-object-fit: cover;
     object-fit: cover;
  width: 100%;
  height: 100%;
  min-width: var(--tooltip-max-width);
  z-index: 1;
}
.tooltip_dcb915c890 .title_576831bdbb {
  font: var(--font-text2-bold);
}
.tooltip_dcb915c890 .content_941582fdff {
  word-break: break-word;
  display: inline-block;
  padding: var(--tooltip-padding, var(--space-8) var(--space-16));
}
.tooltip_dcb915c890.paddingSizeMd_979443f1d5 {
  border-radius: var(--border-radius-medium);
  padding: var(--space-16);
  font: var(--font-text2-normal);
}
.tooltip_dcb915c890 a.tooltipWhiteLink_3543cf4990 {
  color: #fff;
}
.arrow_20837bf758,
.dark_c873008d4e,
.arrow_20837bf758.dark_c873008d4e {
  background-color: var(--inverted-color-background);
  color: var(--text-color-on-inverted);
}
.dark-app-theme .arrow_20837bf758.arrow_20837bf758.dark_c873008d4e, .black-app-theme .arrow_20837bf758.arrow_20837bf758.dark_c873008d4e, .hacker-app-theme .arrow_20837bf758.arrow_20837bf758.dark_c873008d4e,
.dark-app-theme .arrow_20837bf758.arrow_20837bf758.primary_e54742ab92,
.black-app-theme .arrow_20837bf758.arrow_20837bf758.primary_e54742ab92,
.hacker-app-theme .arrow_20837bf758.arrow_20837bf758.primary_e54742ab92 {
  box-shadow: none;
}
.primary_e54742ab92,
.arrow_20837bf758.primary_e54742ab92 {
  background-color: var(--primary-color);
  color: var(--text-color-on-primary);
}`);var Al={container:"container_b7303cd9a5",justifyStart:"justifyStart_1613c43c09",justifyEnd:"justifyEnd_cb20b10a7b",justifyCenter:"justifyCenter_b1d6b17f3a",justifySpaceBetween:"justifySpaceBetween_52f15a0e33",justifySpaceAround:"justifySpaceAround_d21920ff1e",justifyInital:"justifyInital_140bb04f8e",alignStart:"alignStart_8dae80f44f",alignEnd:"alignEnd_eeff4a0142",alignCenter:"alignCenter_29f3b994a6",alignStretch:"alignStretch_c5210fd72e",alignBaseline:"alignBaseline_4168925071",alignInitial:"alignInitial_e6dad4da67",directionColumn:"directionColumn_60d7c307b7",wrap:"wrap_91e5837480"};(function(e){var r="s_id-3ad7193e0a34_4_0_14";if(typeof document<"u"){var o=document.head||document.getElementsByTagName("head")[0];if(o.querySelector("#"+r))return;var i=document.createElement("style");i.id=r,o.firstChild?o.insertBefore(i,o.firstChild):o.appendChild(i),i.appendChild(document.createTextNode(e))}else globalThis.injectedStyles&&(globalThis.injectedStyles[r]=e)})(`.container_b7303cd9a5 {
  display: flex;
  flex-direction: row;
}
.container_b7303cd9a5.justifyStart_1613c43c09 {
  justify-content: flex-start;
}
.container_b7303cd9a5.justifyEnd_cb20b10a7b {
  justify-content: flex-end;
}
.container_b7303cd9a5.justifyCenter_b1d6b17f3a {
  justify-content: center;
}
.container_b7303cd9a5.justifySpaceBetween_52f15a0e33 {
  justify-content: space-between;
}
.container_b7303cd9a5.justifySpaceAround_d21920ff1e {
  justify-content: space-around;
}
.container_b7303cd9a5.justifyInital_140bb04f8e {
  justify-content: initial;
}
.container_b7303cd9a5.alignStart_8dae80f44f {
  align-items: flex-start;
}
.container_b7303cd9a5.alignEnd_eeff4a0142 {
  align-items: flex-end;
}
.container_b7303cd9a5.alignCenter_29f3b994a6 {
  align-items: center;
}
.container_b7303cd9a5.alignStretch_c5210fd72e {
  align-items: stretch;
}
.container_b7303cd9a5.alignBaseline_4168925071 {
  align-items: baseline;
}
.container_b7303cd9a5.alignInitial_e6dad4da67 {
  align-items: initial;
}
.container_b7303cd9a5.directionColumn_60d7c307b7 {
  flex-direction: column;
}
.container_b7303cd9a5.wrap_91e5837480 {
  flex-wrap: wrap;
}`);function I2(e){return p.useCallback((function(r){r.key!==Pt.SPACE&&r.key!==Pt.ENTER||e(r)}),[e])}function _f(e,r){var o=e.onClick,i=o===void 0?pn:o,c=e.onMouseDown,s=c===void 0?pn:c,d=e.onMouseEnter,f=d===void 0?pn:d,v=e.onMouseLeave,h=v===void 0?pn:v,g=e.disabled,b=g!==void 0&&g,_=e.id,C=e["data-testid"],T=e.role,E=T===void 0?"button":T,w=e.tabIndex,O=w===void 0?0:w,P=e["aria-label"],A=e["aria-hidden"],j=e["aria-haspopup"],N=e["aria-expanded"],D=I2(i),J=p.useRef(null);return{ref:Gn(r,J),id:_,"data-testid":C||Ye(Ge.CLICKABLE,_),onClick:b?void 0:i,onKeyDown:b?void 0:D,onMouseDown:s,onMouseEnter:f,onMouseLeave:h,tabIndex:b?-1:O,role:E,"aria-label":P,"aria-hidden":A,"aria-haspopup":j,"aria-expanded":N}}var Od={clickable:"clickable_43f844bc7c",disabled:"disabled_f6479c5762",disableTextSelection:"disableTextSelection_b2342436a2"};(function(e){var r="s_id-1682472bae1f_4_0_13";if(typeof document<"u"){var o=document.head||document.getElementsByTagName("head")[0];if(o.querySelector("#"+r))return;var i=document.createElement("style");i.id=r,o.firstChild?o.insertBefore(i,o.firstChild):o.appendChild(i),i.appendChild(document.createTextNode(e))}else globalThis.injectedStyles&&(globalThis.injectedStyles[r]=e)})(`/* stylelint-disable */
/* stylelint-enable */
.clickable_43f844bc7c {
  cursor: pointer;
}
.clickable_43f844bc7c:focus-visible, .clickable_43f844bc7c.focus-visible_2934ddc6e3 {
  outline: none;
  z-index: 11;
  border-radius: 4px;
  box-shadow: 0 0 0 3px hsla(209, 100%, 50%, 0.5), 0 0 0 1px var(--primary-hover-color) inset;
}
.clickable_43f844bc7c:focus:not(.focus-visible_2934ddc6e3) {
  outline: none;
}
.clickable_43f844bc7c.disabled_f6479c5762 {
  cursor: default;
}
.disableTextSelection_b2342436a2 {
  -webkit-touch-callout: none; /* iOS Safari */
  -webkit-user-select: none; /* Safari */ /* Konqueror HTML */
  -moz-user-select: none; /* Old versions of Firefox */ /* Internet Explorer/Edge */
  user-select: none; /* Non-prefixed version, currently supported by Chrome, Edge, Opera and Firefox */
}`);var us=p.forwardRef((function(e,r){var o=e.elementType,i=o===void 0?"div":o,c=e.className,s=c===void 0?"":c,d=e.children,f=e.role,v=e.onClick,h=e.enableTextSelection,g=h!==void 0&&h,b=e.onMouseDown,_=e.onMouseEnter,C=e.onMouseLeave,T=e.tabIndex,E=e.disabled,w=E!==void 0&&E,O=e.style,P=_f({onClick:v===void 0?Qt:v,onMouseDown:b===void 0?Qt:b,onMouseEnter:_===void 0?Qt:_,onMouseLeave:C===void 0?Qt:C,disabled:w,id:e.id,"data-testid":e["data-testid"],role:f===void 0?"button":f,tabIndex:T===void 0?0:T,"aria-label":e["aria-label"],"aria-hidden":e["aria-hidden"],"aria-haspopup":e["aria-haspopup"],"aria-expanded":e["aria-expanded"]},r),A=ue(Od.clickable,s,pe(pe({},Od.disabled,w),Od.disableTextSelection,!g));return x.createElement(i,Object.assign(Object.assign({},P),{className:A,style:O}),d)})),St=p.forwardRef((function(e,r){var o=e.className,i=e.id,c=e.elementType,s=c===void 0?"div":c,d=e.direction,f=d===void 0?"row":d,v=e.wrap,h=v!==void 0&&v,g=e.children,b=e.justify,_=b===void 0?"start":b,C=e.align,T=C===void 0?"center":C,E=e.flex,w=e.gap,O=e.onClick,P=e.onMouseDown,A=e.style,j=e["aria-labelledby"],N=e["aria-label"],D=e.role,J=e.tabIndex,B=e["data-testid"],Q=p.useRef(null),K=Gn(r,Q),z=p.useMemo((function(){if(w)return typeof w=="number"?{gap:w+"px"}:{gap:{xs:"var(--space-4)",small:"var(--space-8)",medium:"var(--space-16)",large:"var(--space-24)"}[w]}}),[w]),re=p.useMemo((function(){return E?["string","number"].includes(ra(E))?{flex:E}:ra(E)=="object"?{flexGrow:E.grow,flexShrink:E.shrink,flexBasis:E.basis}:{}:{}}),[E]),F=p.useMemo((function(){return Object.assign(Object.assign(Object.assign({},A),z),re)}),[A,z,re]),H=p.useMemo((function(){return O?{elementType:s,"aria-labelledby":j}:{"aria-labelledby":j}}),[O,s,j]);return x.createElement(O?us:s,Object.assign({id:i,"data-testid":B},H,{ref:K,className:ue(Al.container,dn(Al,Kn("direction-"+f)),dn(Al,Kn("justify-"+_)),dn(Al,Kn("align-"+T)),o,pe({},Al.wrap,h)),tabIndex:J,onClick:O,onMouseDown:P,style:F,"aria-label":N,role:D}),g)})),xf=I0();const Hc=Es(xf),O2=["top","right","bottom","left"],Ka=Math.min,na=Math.max,ds=Math.round,Vc=Math.floor,Wo=e=>({x:e,y:e}),N2={left:"right",right:"left",bottom:"top",top:"bottom"};function X0(e,r,o){return na(e,Ka(r,o))}function Xa(e,r){return typeof e=="function"?e(r):e}function Ga(e){return e.split("-")[0]}function Kl(e){return e.split("-")[1]}function Y0(e){return e==="x"?"y":"x"}function kf(e){return e==="y"?"height":"width"}function vi(e){const r=e[0];return r==="t"||r==="b"?"y":"x"}function wf(e){return Y0(vi(e))}function A2(e,r,o){o===void 0&&(o=!1);const i=Kl(e),c=wf(e),s=kf(c);let d=c==="x"?i===(o?"end":"start")?"right":"left":i==="start"?"bottom":"top";return r.reference[s]>r.floating[s]&&(d=fs(d)),[d,fs(d)]}function L2(e){const r=fs(e);return[Xd(e),r,Xd(r)]}function Xd(e){return e.includes("start")?e.replace("start","end"):e.replace("end","start")}const hh=["left","right"],gh=["right","left"],R2=["top","bottom"],P2=["bottom","top"];function M2(e,r,o){switch(e){case"top":case"bottom":return o?r?gh:hh:r?hh:gh;case"left":case"right":return r?R2:P2;default:return[]}}function D2(e,r,o,i){const c=Kl(e);let s=M2(Ga(e),o==="start",i);return c&&(s=s.map(d=>d+"-"+c),r&&(s=s.concat(s.map(Xd)))),s}function fs(e){const r=Ga(e);return N2[r]+e.slice(r.length)}function B2(e){var r,o,i,c;return{top:(r=e.top)!=null?r:0,right:(o=e.right)!=null?o:0,bottom:(i=e.bottom)!=null?i:0,left:(c=e.left)!=null?c:0}}function Z0(e){return typeof e!="number"?B2(e):{top:e,right:e,bottom:e,left:e}}function ps(e){const{x:r,y:o,width:i,height:c}=e;return{width:i,height:c,top:o,left:r,right:r+i,bottom:o+c,x:r,y:o}}function bh(e,r,o){let{reference:i,floating:c}=e;const s=vi(r),d=wf(r),f=kf(d),v=Ga(r),h=s==="y",g=i.x+i.width/2-c.width/2,b=i.y+i.height/2-c.height/2,_=i[f]/2-c[f]/2;let C;switch(v){case"top":C={x:g,y:i.y-c.height};break;case"bottom":C={x:g,y:i.y+i.height};break;case"right":C={x:i.x+i.width,y:b};break;case"left":C={x:i.x-c.width,y:b};break;default:C={x:i.x,y:i.y}}const T=Kl(r);return T&&(C[d]+=_*(T==="end"?1:-1)*(o&&h?-1:1)),C}async function j2(e,r){var o;r===void 0&&(r={});const{x:i,y:c,platform:s,rects:d,elements:f,strategy:v}=e,{boundary:h="clippingAncestors",rootBoundary:g="viewport",elementContext:b="floating",altBoundary:_=!1,padding:C=0}=Xa(r,e),T=Z0(C),w=f[_?b==="floating"?"reference":"floating":b],O=ps(await s.getClippingRect({element:(o=await(s.isElement==null?void 0:s.isElement(w)))==null||o?w:w.contextElement||await(s.getDocumentElement==null?void 0:s.getDocumentElement(f.floating)),boundary:h,rootBoundary:g,strategy:v})),P=b==="floating"?{x:i,y:c,width:d.floating.width,height:d.floating.height}:d.reference,A=await(s.getOffsetParent==null?void 0:s.getOffsetParent(f.floating)),j=await(s.isElement==null?void 0:s.isElement(A))&&await(s.getScale==null?void 0:s.getScale(A))||{x:1,y:1},N=ps(s.convertOffsetParentRelativeRectToViewportRelativeRect?await s.convertOffsetParentRelativeRectToViewportRelativeRect({elements:f,rect:P,offsetParent:A,strategy:v}):P);return{top:(O.top-N.top+T.top)/j.y,bottom:(N.bottom-O.bottom+T.bottom)/j.y,left:(O.left-N.left+T.left)/j.x,right:(N.right-O.right+T.right)/j.x}}const F2=50,z2=async(e,r,o)=>{const{placement:i="bottom",strategy:c="absolute",middleware:s=[],platform:d}=o,f=d.detectOverflow?d:{...d,detectOverflow:j2},v=await(d.isRTL==null?void 0:d.isRTL(r));let h=await d.getElementRects({reference:e,floating:r,strategy:c}),{x:g,y:b}=bh(h,i,v),_=i,C=0;const T={};for(let E=0;E<s.length;E++){const w=s[E];if(!w)continue;const{name:O,fn:P}=w,{x:A,y:j,data:N,reset:D}=await P({x:g,y:b,initialPlacement:i,placement:_,strategy:c,middlewareData:T,rects:h,platform:f,elements:{reference:e,floating:r}});g=A??g,b=j??b,T[O]={...T[O],...N},D&&C<F2&&(C++,typeof D=="object"&&(D.placement&&(_=D.placement),D.rects&&(h=D.rects===!0?await d.getElementRects({reference:e,floating:r,strategy:c}):D.rects),{x:g,y:b}=bh(h,_,v)),E=-1)}return{x:g,y:b,placement:_,strategy:c,middlewareData:T}},$2=e=>({name:"arrow",options:e,async fn(r){const{x:o,y:i,placement:c,rects:s,platform:d,elements:f,middlewareData:v}=r,{element:h,padding:g=0}=Xa(e,r)||{};if(h==null)return{};const b=Z0(g),_={x:o,y:i},C=wf(c),T=kf(C),E=await d.getDimensions(h),w=C==="y",O=w?"top":"left",P=w?"bottom":"right",A=w?"clientHeight":"clientWidth",j=s.reference[T]+s.reference[C]-_[C]-s.floating[T],N=_[C]-s.reference[C],D=await(d.getOffsetParent==null?void 0:d.getOffsetParent(h));let J=D?D[A]:0;(!J||!await(d.isElement==null?void 0:d.isElement(D)))&&(J=f.floating[A]||s.floating[T]);const B=j/2-N/2,Q=J/2-E[T]/2-1,K=Ka(b[O],Q),z=Ka(b[P],Q),re=J-E[T]-z,F=J/2-E[T]/2+B,H=X0(K,F,re),fe=!v.arrow&&Kl(c)!=null&&F!==H&&s.reference[T]/2-(F<K?K:z)-E[T]/2<0,ne=fe?F<K?F-K:F-re:0;return{[C]:_[C]+ne,data:{[C]:H,centerOffset:F-H-ne,...fe&&{alignmentOffset:ne}},reset:fe}}}),W2=function(e){return e===void 0&&(e={}),{name:"flip",options:e,async fn(r){var o,i;const{placement:c,middlewareData:s,rects:d,initialPlacement:f,platform:v,elements:h}=r,{mainAxis:g=!0,crossAxis:b=!0,fallbackPlacements:_,fallbackStrategy:C="bestFit",fallbackAxisSideDirection:T="none",flipAlignment:E=!0,...w}=Xa(e,r);if((o=s.arrow)!=null&&o.alignmentOffset)return{};const O=Ga(c),P=vi(f),A=Ga(f)===f,j=await(v.isRTL==null?void 0:v.isRTL(h.floating)),N=_||(A||!E?[fs(f)]:L2(f)),D=T!=="none";!_&&D&&N.push(...D2(f,E,T,j));const J=[f,...N],B=await v.detectOverflow(r,w),Q=[];let K=((i=s.flip)==null?void 0:i.overflows)||[];if(g&&Q.push(B[O]),b){const H=A2(c,d,j);Q.push(B[H[0]],B[H[1]])}if(K=[...K,{placement:c,overflows:Q}],!Q.every(H=>H<=0)){var z,re;const H=(((z=s.flip)==null?void 0:z.index)||0)+1,fe=J[H];if(fe&&(!(b==="alignment"?P!==vi(fe):!1)||K.every(I=>vi(I.placement)===P?I.overflows[0]>0:!0)))return{data:{index:H,overflows:K},reset:{placement:fe}};let ne=(re=K.filter(ee=>ee.overflows[0]<=0).sort((ee,I)=>ee.overflows[1]-I.overflows[1])[0])==null?void 0:re.placement;if(!ne)switch(C){case"bestFit":{var F;const ee=(F=K.filter(I=>{if(D){const $=vi(I.placement);return $===P||$==="y"}return!0}).map(I=>[I.placement,I.overflows.filter($=>$>0).reduce(($,q)=>$+q,0)]).sort((I,$)=>I[1]-$[1])[0])==null?void 0:F[0];ee&&(ne=ee);break}case"initialPlacement":ne=f;break}if(c!==ne)return{reset:{placement:ne}}}return{}}}};function yh(e,r){return{top:e.top-r.height,right:e.right-r.width,bottom:e.bottom-r.height,left:e.left-r.width}}function _h(e){return O2.some(r=>e[r]>=0)}const U2=function(e){return e===void 0&&(e={}),{name:"hide",options:e,async fn(r){const{rects:o,platform:i}=r,{strategy:c="referenceHidden",...s}=Xa(e,r);switch(c){case"referenceHidden":{const d=await i.detectOverflow(r,{...s,elementContext:"reference"}),f=yh(d,o.reference);return{data:{referenceHiddenOffsets:f,referenceHidden:_h(f)}}}case"escaped":{const d=await i.detectOverflow(r,{...s,altBoundary:!0}),f=yh(d,o.floating);return{data:{escapedOffsets:f,escaped:_h(f)}}}default:return{}}}}},H2=new Set(["left","top"]);async function V2(e,r){const{placement:o,platform:i,elements:c}=e,s=await(i.isRTL==null?void 0:i.isRTL(c.floating)),d=Ga(o),f=Kl(o),v=vi(o)==="y",h=H2.has(d)?-1:1,g=s&&v?-1:1,b=Xa(r,e);let{mainAxis:_,crossAxis:C,alignmentAxis:T}=typeof b=="number"?{mainAxis:b,crossAxis:0,alignmentAxis:null}:{mainAxis:b.mainAxis||0,crossAxis:b.crossAxis||0,alignmentAxis:b.alignmentAxis};return f&&typeof T=="number"&&(C=f==="end"?T*-1:T),v?{x:C*g,y:_*h}:{x:_*h,y:C*g}}const K2=function(e){return e===void 0&&(e=0),{name:"offset",options:e,async fn(r){var o,i;const{x:c,y:s,placement:d,middlewareData:f}=r,v=await V2(r,e);return d===((o=f.offset)==null?void 0:o.placement)&&(i=f.arrow)!=null&&i.alignmentOffset?{}:{x:c+v.x,y:s+v.y,data:{...v,placement:d}}}}},G2=function(e){return e===void 0&&(e={}),{name:"shift",options:e,async fn(r){const{x:o,y:i,placement:c,platform:s}=r,{mainAxis:d=!0,crossAxis:f=!1,limiter:v={fn:P=>{let{x:A,y:j}=P;return{x:A,y:j}}},...h}=Xa(e,r),g={x:o,y:i},b=await s.detectOverflow(r,h),_=vi(c),C=Y0(_);let T=g[C],E=g[_];const w=(P,A)=>X0(A+b[P==="y"?"top":"left"],A,A-b[P==="y"?"bottom":"right"]);d&&(T=w(C,T)),f&&(E=w(_,E));const O=v.fn({...r,[C]:T,[_]:E});return{...O,data:{x:O.x-o,y:O.y-i,enabled:{[C]:d,[_]:f}}}}}};function Ts(){return typeof window<"u"}function Ya(e){return Q0(e)?(e.nodeName||"").toLowerCase():"#document"}function sr(e){var r;return(e==null||(r=e.ownerDocument)==null?void 0:r.defaultView)||window}function Uo(e){var r;return(r=(Q0(e)?e.ownerDocument:e.document)||window.document)==null?void 0:r.documentElement}function Q0(e){return Ts()?e instanceof Node||e instanceof sr(e).Node:!1}function go(e){return Ts()?e instanceof Element||e instanceof sr(e).Element:!1}function bi(e){return Ts()?e instanceof HTMLElement||e instanceof sr(e).HTMLElement:!1}function xh(e){return!Ts()||typeof ShadowRoot>"u"?!1:e instanceof ShadowRoot||e instanceof sr(e).ShadowRoot}function Is(e){const{overflow:r,overflowX:o,overflowY:i,display:c}=bo(e);return/auto|scroll|overlay|hidden|clip/.test(r+i+o)&&c!=="inline"&&c!=="contents"}function q2(e){return/^(table|td|th)$/.test(Ya(e))}function Os(e){try{if(e.matches(":popover-open"))return!0}catch{}try{return e.matches(":modal")}catch{return!1}}const X2=/transform|translate|scale|rotate|perspective|filter/,Y2=/paint|layout|strict|content/,Gi=e=>!!e&&e!=="none";let Nd;function Cf(e){const r=go(e)?bo(e):e;return Gi(r.transform)||Gi(r.translate)||Gi(r.scale)||Gi(r.rotate)||Gi(r.perspective)||!Ef()&&(Gi(r.backdropFilter)||Gi(r.filter))||X2.test(r.willChange||"")||Y2.test(r.contain||"")}function Z2(e){let r=oa(e);for(;bi(r)&&!Ul(r);){if(Cf(r))return r;if(Os(r))return null;r=oa(r)}return null}function Ef(){return Nd==null&&(Nd=typeof CSS<"u"&&CSS.supports&&CSS.supports("-webkit-backdrop-filter","none")),Nd}function Ul(e){return/^(html|body|#document)$/.test(Ya(e))}function bo(e){return sr(e).getComputedStyle(e)}function Ns(e){return go(e)?{scrollLeft:e.scrollLeft,scrollTop:e.scrollTop}:{scrollLeft:e.scrollX,scrollTop:e.scrollY}}function oa(e){if(Ya(e)==="html")return e;const r=e.assignedSlot||e.parentNode||xh(e)&&e.host||Uo(e);return xh(r)?r.host:r}function J0(e){const r=oa(e);return Ul(r)?(e.ownerDocument||e).body:bi(r)&&Is(r)?r:J0(r)}function Hl(e,r,o){var i;r===void 0&&(r=[]),o===void 0&&(o=!0);const c=J0(e),s=c===((i=e.ownerDocument)==null?void 0:i.body),d=sr(c);if(s){const f=Yd(d);return r.concat(d,d.visualViewport||[],Is(c)?c:[],f&&o?Hl(f):[])}else return r.concat(c,Hl(c,[],o))}function Yd(e){return e.parent&&Object.getPrototypeOf(e.parent)?e.frameElement:null}function e1(e){const r=bo(e);let o=parseFloat(r.width)||0,i=parseFloat(r.height)||0;const c=bi(e),s=c?e.offsetWidth:o,d=c?e.offsetHeight:i,f=ds(o)!==s||ds(i)!==d;return f&&(o=s,i=d),{width:o,height:i,$:f}}function Sf(e){return go(e)?e:e.contextElement}function Va(e){const r=Sf(e);if(!bi(r))return Wo(1);const o=r.getBoundingClientRect(),{width:i,height:c,$:s}=e1(r);let d=(s?ds(o.width):o.width)/i,f=(s?ds(o.height):o.height)/c;return(!d||!Number.isFinite(d))&&(d=1),(!f||!Number.isFinite(f))&&(f=1),{x:d,y:f}}const Q2=Wo(0);function n1(e){const r=sr(e);return!Ef()||!r.visualViewport?Q2:{x:r.visualViewport.offsetLeft,y:r.visualViewport.offsetTop}}function J2(e,r,o){return r===void 0&&(r=!1),!!o&&r&&o===sr(e)}function ia(e,r,o,i){r===void 0&&(r=!1),o===void 0&&(o=!1);const c=e.getBoundingClientRect(),s=Sf(e);let d=Wo(1);r&&(i?go(i)&&(d=Va(i)):d=Va(e));const f=J2(s,o,i)?n1(s):Wo(0);let v=(c.left+f.x)/d.x,h=(c.top+f.y)/d.y,g=c.width/d.x,b=c.height/d.y;if(s&&i){const _=sr(s),C=go(i)?sr(i):i;let T=_,E=Yd(T);for(;E&&C!==T;){const w=Va(E),O=E.getBoundingClientRect(),P=bo(E),A=O.left+(E.clientLeft+parseFloat(P.paddingLeft))*w.x,j=O.top+(E.clientTop+parseFloat(P.paddingTop))*w.y;v*=w.x,h*=w.y,g*=w.x,b*=w.y,v+=A,h+=j,T=sr(E),E=Yd(T)}}return ps({width:g,height:b,x:v,y:h})}function As(e,r){const o=Ns(e).scrollLeft;return r?r.left+o:ia(Uo(e)).left+o}function t1(e,r){const o=e.getBoundingClientRect(),i=o.left+r.scrollLeft-As(e,o),c=o.top+r.scrollTop;return{x:i,y:c}}function e6(e){let{elements:r,rect:o,offsetParent:i,strategy:c}=e;const s=c==="fixed",d=Uo(i),f=r?Os(r.floating):!1;if(i===d||f&&s)return o;let v={scrollLeft:0,scrollTop:0},h=Wo(1);const g=Wo(0),b=bi(i);if((b||!s)&&((Ya(i)!=="body"||Is(d))&&(v=Ns(i)),b)){const C=ia(i);h=Va(i),g.x=C.x+i.clientLeft,g.y=C.y+i.clientTop}const _=d&&!b&&!s?t1(d,v):Wo(0);return{width:o.width*h.x,height:o.height*h.y,x:o.x*h.x-v.scrollLeft*h.x+g.x+_.x,y:o.y*h.y-v.scrollTop*h.y+g.y+_.y}}function n6(e){return e.getClientRects?Array.from(e.getClientRects()):[]}function t6(e){const r=Ns(e),o=e.ownerDocument.body,i=na(e.scrollWidth,e.clientWidth,o.scrollWidth,o.clientWidth),c=na(e.scrollHeight,e.clientHeight,o.scrollHeight,o.clientHeight);let s=-r.scrollLeft+As(e);const d=-r.scrollTop;return bo(o).direction==="rtl"&&(s+=na(e.clientWidth,o.clientWidth)-i),{width:i,height:c,x:s,y:d}}const r6=25;function o6(e,r,o){o===void 0&&(o="viewport");const i=o==="layoutViewport",c=sr(e),s=Uo(e),d=c.visualViewport;let f=s.clientWidth,v=s.clientHeight,h=0,g=0;if(d){const _=!Ef()||r==="fixed";i?_||(h=-d.offsetLeft,g=-d.offsetTop):(f=d.width,v=d.height,_&&(h=d.offsetLeft,g=d.offsetTop))}if(As(s)<=0){const _=s.ownerDocument,C=_.body,T=getComputedStyle(C),E=_.compatMode==="CSS1Compat"&&parseFloat(T.marginLeft)+parseFloat(T.marginRight)||0,w=Math.abs(s.clientWidth-C.clientWidth-E),O=getComputedStyle(s).scrollbarGutter==="stable both-edges"?w/2:w;O<=r6&&(f-=O)}return{width:f,height:v,x:h,y:g}}function i6(e,r){const o=ia(e,!0,r==="fixed"),i=o.top+e.clientTop,c=o.left+e.clientLeft,s=Va(e),d=e.clientWidth*s.x,f=e.clientHeight*s.y,v=c*s.x,h=i*s.y;return{width:d,height:f,x:v,y:h}}function kh(e,r,o){let i;if(r==="viewport"||r==="layoutViewport")i=o6(e,o,r);else if(r==="document")i=t6(Uo(e));else if(go(r))i=i6(r,o);else{const c=n1(e);i={x:r.x-c.x,y:r.y-c.y,width:r.width,height:r.height}}return ps(i)}function a6(e,r){const o=r.get(e);if(o)return o;let i=Hl(e,[],!1).filter(f=>go(f)&&Ya(f)!=="body"),c=null;const s=bo(e).position==="fixed";let d=s?oa(e):e;for(;go(d)&&!Ul(d);){const f=bo(d),v=Cf(d),h=c?c.position:s?"fixed":"";!v&&(h==="fixed"||h==="absolute"&&f.position==="static")?i=i.filter(b=>b!==d):c=f,d=oa(d)}return r.set(e,i),i}function l6(e){let{element:r,boundary:o,rootBoundary:i,strategy:c}=e;const d=[...o==="clippingAncestors"?Os(r)?[]:a6(r,this._c):[].concat(o),i],f=kh(r,d[0],c);let v=f.top,h=f.right,g=f.bottom,b=f.left;for(let _=1;_<d.length;_++){const C=kh(r,d[_],c);v=na(C.top,v),h=Ka(C.right,h),g=Ka(C.bottom,g),b=na(C.left,b)}return{width:h-b,height:g-v,x:b,y:v}}function c6(e){const{width:r,height:o}=e1(e);return{width:r,height:o}}function s6(e,r,o){const i=bi(r),c=Uo(r),s=o==="fixed",d=ia(e,!0,s,r);let f={scrollLeft:0,scrollTop:0};const v=Wo(0);if((i||!s)&&((Ya(r)!=="body"||Is(c))&&(f=Ns(r)),i)){const _=ia(r,!0,s,r);v.x=_.x+r.clientLeft,v.y=_.y+r.clientTop}!i&&c&&(v.x=As(c));const h=c&&!i&&!s?t1(c,f):Wo(0),g=d.left+f.scrollLeft-v.x-h.x,b=d.top+f.scrollTop-v.y-h.y;return{x:g,y:b,width:d.width,height:d.height}}function Ad(e){return bo(e).position==="static"}function wh(e,r){if(!bi(e)||bo(e).position==="fixed")return null;if(r)return r(e);let o=e.offsetParent;return Uo(e)===o&&(o=o.ownerDocument.body),o}function r1(e,r){const o=sr(e);if(Os(e))return o;if(!bi(e)){let c=oa(e);for(;c&&!Ul(c);){if(go(c)&&!Ad(c))return c;c=oa(c)}return o}let i=wh(e,r);for(;i&&q2(i)&&Ad(i);)i=wh(i,r);return i&&Ul(i)&&Ad(i)&&!Cf(i)?o:i||Z2(e)||o}const u6=async function(e){const r=this.getOffsetParent||r1,o=this.getDimensions,i=await o(e.floating);return{reference:s6(e.reference,await r(e.floating),e.strategy),floating:{x:0,y:0,width:i.width,height:i.height}}};function d6(e){return bo(e).direction==="rtl"}const f6={convertOffsetParentRelativeRectToViewportRelativeRect:e6,getDocumentElement:Uo,getClippingRect:l6,getOffsetParent:r1,getElementRects:u6,getClientRects:n6,getDimensions:c6,getScale:Va,isElement:go,isRTL:d6};function o1(e,r){return e.x===r.x&&e.y===r.y&&e.width===r.width&&e.height===r.height}function p6(e,r,o){let i=null,c;const s=Uo(e);function d(){var g;clearTimeout(c),(g=i)==null||g.disconnect(),i=null}function f(g,b){g===void 0&&(g=!1),b===void 0&&(b=1),d();const _=e.getBoundingClientRect(),{left:C,top:T,width:E,height:w}=_;if(g||r(),!E||!w)return;const O=Vc(T),P=Vc(s.clientWidth-(C+E)),A=Vc(s.clientHeight-(T+w)),j=Vc(C),D={rootMargin:-O+"px "+-P+"px "+-A+"px "+-j+"px",threshold:na(0,Ka(1,b))||1};let J=!0;function B(Q){const K=Q[0].intersectionRatio;if(!o1(_,e.getBoundingClientRect()))return f();if(K!==b){if(!J)return f();K?f(!1,K):c=setTimeout(()=>{f(!1,1e-7)},1e3)}J=!1}try{i=new IntersectionObserver(B,{...D,root:s.ownerDocument})}catch{i=new IntersectionObserver(B,D)}i.observe(e)}const v=sr(e),h=()=>f(o);return v.addEventListener("resize",h),f(!0),()=>{v.removeEventListener("resize",h),d()}}function i1(e,r,o,i){i===void 0&&(i={});const{ancestorScroll:c=!0,ancestorResize:s=!0,elementResize:d=typeof ResizeObserver=="function",layoutShift:f=typeof IntersectionObserver=="function",animationFrame:v=!1}=i,h=Sf(e),g=c||s?[...h?Hl(h):[],...r?Hl(r):[]]:[];g.forEach(O=>{c&&O.addEventListener("scroll",o),s&&O.addEventListener("resize",o)});const b=h&&f?p6(h,o,s):null;let _=-1,C=null;d&&(C=new ResizeObserver(O=>{let[P]=O;P&&P.target===h&&C&&r&&(C.unobserve(r),cancelAnimationFrame(_),_=requestAnimationFrame(()=>{var A;(A=C)==null||A.observe(r)})),o()}),h&&!v&&C.observe(h),r&&C.observe(r));let T,E=v?ia(e):null;v&&w();function w(){const O=ia(e);E&&!o1(E,O)&&o(),E=O,T=requestAnimationFrame(w)}return o(),()=>{var O;g.forEach(P=>{c&&P.removeEventListener("scroll",o),s&&P.removeEventListener("resize",o)}),b==null||b(),(O=C)==null||O.disconnect(),C=null,v&&cancelAnimationFrame(T)}}const m6=K2,v6=G2,h6=W2,g6=U2,Ch=$2,b6=(e,r,o)=>{const i=new Map,c=o??{},s={...f6,...c.platform,_c:i};return z2(e,r,{...c,platform:s})};var y6=typeof document<"u",_6=function(){},ns=y6?p.useLayoutEffect:_6;function ms(e,r){if(e===r)return!0;if(typeof e!=typeof r)return!1;if(typeof e=="function"&&e.toString()===r.toString())return!0;let o,i,c;if(e&&r&&typeof e=="object"){if(Array.isArray(e)){if(o=e.length,o!==r.length)return!1;for(i=o;i--!==0;)if(!ms(e[i],r[i]))return!1;return!0}if(c=Object.keys(e),o=c.length,o!==Object.keys(r).length)return!1;for(i=o;i--!==0;)if(!{}.hasOwnProperty.call(r,c[i]))return!1;for(i=o;i--!==0;){const s=c[i];if(!(s==="_owner"&&e.$$typeof)&&!ms(e[s],r[s]))return!1}return!0}return e!==e&&r!==r}function a1(e){return typeof window>"u"?1:(e.ownerDocument.defaultView||window).devicePixelRatio||1}function Eh(e,r){const o=a1(e);return Math.round(r*o)/o}function Ld(e){const r=p.useRef(e);return ns(()=>{r.current=e}),r}function l1(e){e===void 0&&(e={});const{placement:r="bottom",strategy:o="absolute",middleware:i=[],platform:c,elements:{reference:s,floating:d}={},transform:f=!0,whileElementsMounted:v,open:h}=e,[g,b]=p.useState({x:0,y:0,strategy:o,placement:r,middlewareData:{},isPositioned:!1}),[_,C]=p.useState(i);ms(_,i)||C(i);const[T,E]=p.useState(null),[w,O]=p.useState(null),P=p.useCallback(I=>{I!==D.current&&(D.current=I,E(I))},[]),A=p.useCallback(I=>{I!==J.current&&(J.current=I,O(I))},[]),j=s||T,N=d||w,D=p.useRef(null),J=p.useRef(null),B=p.useRef(g),Q=v!=null,K=Ld(v),z=Ld(c),re=Ld(h),F=p.useCallback(()=>{if(!D.current||!J.current)return;const I={placement:r,strategy:o,middleware:_};z.current&&(I.platform=z.current),b6(D.current,J.current,I).then($=>{const q={...$,isPositioned:re.current!==!1};H.current&&!ms(B.current,q)&&(B.current=q,xf.flushSync(()=>{b(q)}))})},[_,r,o,z,re]);ns(()=>{h===!1&&B.current.isPositioned&&(B.current.isPositioned=!1,b(I=>({...I,isPositioned:!1})))},[h]);const H=p.useRef(!1);ns(()=>(H.current=!0,()=>{H.current=!1}),[]),ns(()=>{if(j&&(D.current=j),N&&(J.current=N),j&&N){if(K.current)return K.current(j,N,F);F()}},[j,N,F,K,Q]);const fe=p.useMemo(()=>({reference:D,floating:J,setReference:P,setFloating:A}),[P,A]),ne=p.useMemo(()=>({reference:j,floating:N}),[j,N]),ee=p.useMemo(()=>{const I={position:o,left:0,top:0};if(!ne.floating)return I;const $=Eh(ne.floating,g.x),q=Eh(ne.floating,g.y);return f?{...I,transform:"translate("+$+"px, "+q+"px)",...a1(ne.floating)>=1.5&&{willChange:"transform"}}:{position:o,left:$,top:q}},[o,f,ne.floating,g.x,g.y]);return p.useMemo(()=>({...g,update:F,refs:fe,elements:ne,floatingStyles:ee}),[g,F,fe,ne,ee])}const x6=e=>{function r(o){return{}.hasOwnProperty.call(o,"current")}return{name:"arrow",options:e,fn(o){const{element:i,padding:c}=typeof e=="function"?e(o):e;return i&&r(i)?i.current!=null?Ch({element:i.current,padding:c}).fn(o):{}:i?Ch({element:i,padding:c}).fn(o):{}}}},k6=(e,r)=>{const o=m6(e);return{name:o.name,fn:o.fn,options:[e,r]}},c1=(e,r)=>{const o=v6(e);return{name:o.name,fn:o.fn,options:[e,r]}},s1=(e,r)=>{const o=h6(e);return{name:o.name,fn:o.fn,options:[e,r]}},w6=(e,r)=>{const o=g6(e);return{name:o.name,fn:o.fn,options:[e,r]}},C6=(e,r)=>{const o=x6(e);return{name:o.name,fn:o.fn,options:[e,r]}};function on(){return on=Object.assign?Object.assign.bind():function(e){for(var r=1;r<arguments.length;r++){var o=arguments[r];for(var i in o)({}).hasOwnProperty.call(o,i)&&(e[i]=o[i])}return e},on.apply(null,arguments)}function Mr(e,r){if(e==null)return{};var o={};for(var i in e)if({}.hasOwnProperty.call(e,i)){if(r.indexOf(i)!==-1)continue;o[i]=e[i]}return o}function Zd(e,r){return Zd=Object.setPrototypeOf?Object.setPrototypeOf.bind():function(o,i){return o.__proto__=i,o},Zd(e,r)}function u1(e,r){e.prototype=Object.create(r.prototype),e.prototype.constructor=e,Zd(e,r)}var Rd={exports:{}},Pd,Sh;function E6(){if(Sh)return Pd;Sh=1;var e="SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED";return Pd=e,Pd}var Md,Th;function S6(){if(Th)return Md;Th=1;var e=E6();function r(){}function o(){}return o.resetWarningCache=r,Md=function(){function i(d,f,v,h,g,b){if(b!==e){var _=new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");throw _.name="Invariant Violation",_}}i.isRequired=i;function c(){return i}var s={array:i,bigint:i,bool:i,func:i,number:i,object:i,string:i,symbol:i,any:i,arrayOf:c,element:i,elementType:i,instanceOf:c,node:i,objectOf:c,oneOf:c,oneOfType:c,shape:c,exact:c,checkPropTypes:o,resetWarningCache:r};return s.PropTypes=s,s},Md}var Ih;function T6(){return Ih||(Ih=1,Rd.exports=S6()()),Rd.exports}var I6=T6();const Ue=Es(I6);function O6(e,r){return e.classList?!!r&&e.classList.contains(r):(" "+(e.className.baseVal||e.className)+" ").indexOf(" "+r+" ")!==-1}function N6(e,r){e.classList?e.classList.add(r):O6(e,r)||(typeof e.className=="string"?e.className=e.className+" "+r:e.setAttribute("class",(e.className&&e.className.baseVal||"")+" "+r))}function Oh(e,r){return e.replace(new RegExp("(^|\\s)"+r+"(?:\\s|$)","g"),"$1").replace(/\s+/g," ").replace(/^\s*|\s*$/g,"")}function A6(e,r){e.classList?e.classList.remove(r):typeof e.className=="string"?e.className=Oh(e.className,r):e.setAttribute("class",Oh(e.className&&e.className.baseVal||"",r))}const Nh={disabled:!1},d1=x.createContext(null);var f1=function(r){return r.scrollTop},Dl="unmounted",Zi="exited",Qi="entering",$a="entered",Qd="exiting",Ho=(function(e){u1(r,e);function r(i,c){var s;s=e.call(this,i,c)||this;var d=c,f=d&&!d.isMounting?i.enter:i.appear,v;return s.appearStatus=null,i.in?f?(v=Zi,s.appearStatus=Qi):v=$a:i.unmountOnExit||i.mountOnEnter?v=Dl:v=Zi,s.state={status:v},s.nextCallback=null,s}r.getDerivedStateFromProps=function(c,s){var d=c.in;return d&&s.status===Dl?{status:Zi}:null};var o=r.prototype;return o.componentDidMount=function(){this.updateStatus(!0,this.appearStatus)},o.componentDidUpdate=function(c){var s=null;if(c!==this.props){var d=this.state.status;this.props.in?d!==Qi&&d!==$a&&(s=Qi):(d===Qi||d===$a)&&(s=Qd)}this.updateStatus(!1,s)},o.componentWillUnmount=function(){this.cancelNextCallback()},o.getTimeouts=function(){var c=this.props.timeout,s,d,f;return s=d=f=c,c!=null&&typeof c!="number"&&(s=c.exit,d=c.enter,f=c.appear!==void 0?c.appear:d),{exit:s,enter:d,appear:f}},o.updateStatus=function(c,s){if(c===void 0&&(c=!1),s!==null)if(this.cancelNextCallback(),s===Qi){if(this.props.unmountOnExit||this.props.mountOnEnter){var d=this.props.nodeRef?this.props.nodeRef.current:Hc.findDOMNode(this);d&&f1(d)}this.performEnter(c)}else this.performExit();else this.props.unmountOnExit&&this.state.status===Zi&&this.setState({status:Dl})},o.performEnter=function(c){var s=this,d=this.props.enter,f=this.context?this.context.isMounting:c,v=this.props.nodeRef?[f]:[Hc.findDOMNode(this),f],h=v[0],g=v[1],b=this.getTimeouts(),_=f?b.appear:b.enter;if(!c&&!d||Nh.disabled){this.safeSetState({status:$a},function(){s.props.onEntered(h)});return}this.props.onEnter(h,g),this.safeSetState({status:Qi},function(){s.props.onEntering(h,g),s.onTransitionEnd(_,function(){s.safeSetState({status:$a},function(){s.props.onEntered(h,g)})})})},o.performExit=function(){var c=this,s=this.props.exit,d=this.getTimeouts(),f=this.props.nodeRef?void 0:Hc.findDOMNode(this);if(!s||Nh.disabled){this.safeSetState({status:Zi},function(){c.props.onExited(f)});return}this.props.onExit(f),this.safeSetState({status:Qd},function(){c.props.onExiting(f),c.onTransitionEnd(d.exit,function(){c.safeSetState({status:Zi},function(){c.props.onExited(f)})})})},o.cancelNextCallback=function(){this.nextCallback!==null&&(this.nextCallback.cancel(),this.nextCallback=null)},o.safeSetState=function(c,s){s=this.setNextCallback(s),this.setState(c,s)},o.setNextCallback=function(c){var s=this,d=!0;return this.nextCallback=function(f){d&&(d=!1,s.nextCallback=null,c(f))},this.nextCallback.cancel=function(){d=!1},this.nextCallback},o.onTransitionEnd=function(c,s){this.setNextCallback(s);var d=this.props.nodeRef?this.props.nodeRef.current:Hc.findDOMNode(this),f=c==null&&!this.props.addEndListener;if(!d||f){setTimeout(this.nextCallback,0);return}if(this.props.addEndListener){var v=this.props.nodeRef?[this.nextCallback]:[d,this.nextCallback],h=v[0],g=v[1];this.props.addEndListener(h,g)}c!=null&&setTimeout(this.nextCallback,c)},o.render=function(){var c=this.state.status;if(c===Dl)return null;var s=this.props,d=s.children;s.in,s.mountOnEnter,s.unmountOnExit,s.appear,s.enter,s.exit,s.timeout,s.addEndListener,s.onEnter,s.onEntering,s.onEntered,s.onExit,s.onExiting,s.onExited,s.nodeRef;var f=Mr(s,["children","in","mountOnEnter","unmountOnExit","appear","enter","exit","timeout","addEndListener","onEnter","onEntering","onEntered","onExit","onExiting","onExited","nodeRef"]);return x.createElement(d1.Provider,{value:null},typeof d=="function"?d(c,f):x.cloneElement(x.Children.only(d),f))},r})(x.Component);Ho.contextType=d1;Ho.propTypes={};function Ra(){}Ho.defaultProps={in:!1,mountOnEnter:!1,unmountOnExit:!1,appear:!1,enter:!0,exit:!0,onEnter:Ra,onEntering:Ra,onEntered:Ra,onExit:Ra,onExiting:Ra,onExited:Ra};Ho.UNMOUNTED=Dl;Ho.EXITED=Zi;Ho.ENTERING=Qi;Ho.ENTERED=$a;Ho.EXITING=Qd;var L6=function(r,o){return r&&o&&o.split(" ").forEach(function(i){return N6(r,i)})},Dd=function(r,o){return r&&o&&o.split(" ").forEach(function(i){return A6(r,i)})},Tf=(function(e){u1(r,e);function r(){for(var i,c=arguments.length,s=new Array(c),d=0;d<c;d++)s[d]=arguments[d];return i=e.call.apply(e,[this].concat(s))||this,i.appliedClasses={appear:{},enter:{},exit:{}},i.onEnter=function(f,v){var h=i.resolveArguments(f,v),g=h[0],b=h[1];i.removeClasses(g,"exit"),i.addClass(g,b?"appear":"enter","base"),i.props.onEnter&&i.props.onEnter(f,v)},i.onEntering=function(f,v){var h=i.resolveArguments(f,v),g=h[0],b=h[1],_=b?"appear":"enter";i.addClass(g,_,"active"),i.props.onEntering&&i.props.onEntering(f,v)},i.onEntered=function(f,v){var h=i.resolveArguments(f,v),g=h[0],b=h[1],_=b?"appear":"enter";i.removeClasses(g,_),i.addClass(g,_,"done"),i.props.onEntered&&i.props.onEntered(f,v)},i.onExit=function(f){var v=i.resolveArguments(f),h=v[0];i.removeClasses(h,"appear"),i.removeClasses(h,"enter"),i.addClass(h,"exit","base"),i.props.onExit&&i.props.onExit(f)},i.onExiting=function(f){var v=i.resolveArguments(f),h=v[0];i.addClass(h,"exit","active"),i.props.onExiting&&i.props.onExiting(f)},i.onExited=function(f){var v=i.resolveArguments(f),h=v[0];i.removeClasses(h,"exit"),i.addClass(h,"exit","done"),i.props.onExited&&i.props.onExited(f)},i.resolveArguments=function(f,v){return i.props.nodeRef?[i.props.nodeRef.current,f]:[f,v]},i.getClassNames=function(f){var v=i.props.classNames,h=typeof v=="string",g=h&&v?v+"-":"",b=h?""+g+f:v[f],_=h?b+"-active":v[f+"Active"],C=h?b+"-done":v[f+"Done"];return{baseClassName:b,activeClassName:_,doneClassName:C}},i}var o=r.prototype;return o.addClass=function(c,s,d){var f=this.getClassNames(s)[d+"ClassName"],v=this.getClassNames("enter"),h=v.doneClassName;s==="appear"&&d==="done"&&h&&(f+=" "+h),d==="active"&&c&&f1(c),f&&(this.appliedClasses[s][d]=f,L6(c,f))},o.removeClasses=function(c,s){var d=this.appliedClasses[s],f=d.base,v=d.active,h=d.done;this.appliedClasses[s]={},f&&Dd(c,f),v&&Dd(c,v),h&&Dd(c,h)},o.render=function(){var c=this.props;c.classNames;var s=Mr(c,["classNames"]);return x.createElement(Ho,on({},s,{onEnter:this.onEnter,onEntered:this.onEntered,onEntering:this.onEntering,onExit:this.onExit,onExiting:this.onExiting,onExited:this.onExited}))},r})(x.Component);Tf.defaultProps={classNames:""};Tf.propTypes={};var co={contentWrapper:"contentWrapper_49a8b949e6",top:"top_885dda1464",right:"right_3f9cee0079",left:"left_0d325cfdf0",bottom:"bottom_991688aae8",bottomStart:"bottomStart_8b2584c15f",topStart:"topStart_73f413662f",bottomEnd:"bottomEnd_07c8d3fa06",topEnd:"topEnd_ec19f5ebfe",leftStart:"leftStart_edc2cb3eb2",rightStart:"rightStart_e129126d7f",leftEnd:"leftEnd_b0011bba80",rightEnd:"rightEnd_697adf885c",contentComponent:"contentComponent_5394acfce5",hasTooltip:"hasTooltip_d826f334c2",opacitySlideAppear:"opacitySlideAppear_f108c3ff0e",opacitySlideAppearActive:"opacitySlideAppearActive_7655426a17",expandAppear:"expandAppear_481d21c453",expandExit:"expandExit_a4a2efbcc1",edgeBottom:"edgeBottom_30b699c507",edgeTop:"edgeTop_30d8a7c294",expandAppearActive:"expandAppearActive_1104a447cb"};(function(e){var r="s_id-b5fc9eb29715_4_1_18";if(typeof document<"u"){var o=document.head||document.getElementsByTagName("head")[0];if(o.querySelector("#"+r))return;var i=document.createElement("style");i.id=r,o.firstChild?o.insertBefore(i,o.firstChild):o.appendChild(i),i.appendChild(document.createTextNode(e))}else globalThis.injectedStyles&&(globalThis.injectedStyles[r]=e)})(`/* stylelint-disable */
/* stylelint-enable */
.contentWrapper_49a8b949e6 {
  outline: 0;
}
.contentWrapper_49a8b949e6.top_885dda1464, .contentWrapper_49a8b949e6.right_3f9cee0079, .contentWrapper_49a8b949e6.left_0d325cfdf0, .contentWrapper_49a8b949e6.bottom_991688aae8 {
  padding: var(--space-4);
}
.contentWrapper_49a8b949e6.bottomStart_8b2584c15f, .contentWrapper_49a8b949e6.topStart_73f413662f, .contentWrapper_49a8b949e6.bottomEnd_07c8d3fa06, .contentWrapper_49a8b949e6.topEnd_ec19f5ebfe {
  padding-block: var(--space-4);
}
.contentWrapper_49a8b949e6.bottomStart_8b2584c15f, .contentWrapper_49a8b949e6.topStart_73f413662f {
  padding-inline-end: var(--space-4);
}
.contentWrapper_49a8b949e6.bottomEnd_07c8d3fa06, .contentWrapper_49a8b949e6.topEnd_ec19f5ebfe {
  padding-inline-start: var(--space-4);
}
.contentWrapper_49a8b949e6.leftStart_edc2cb3eb2, .contentWrapper_49a8b949e6.rightStart_e129126d7f, .contentWrapper_49a8b949e6.leftEnd_b0011bba80, .contentWrapper_49a8b949e6.rightEnd_697adf885c {
  padding-inline: var(--space-4);
}
.contentWrapper_49a8b949e6.leftStart_edc2cb3eb2, .contentWrapper_49a8b949e6.rightStart_e129126d7f {
  padding-block-end: var(--space-4);
}
.contentWrapper_49a8b949e6.leftEnd_b0011bba80, .contentWrapper_49a8b949e6.rightEnd_697adf885c {
  padding-block-start: var(--space-4);
}
.contentWrapper_49a8b949e6[data-dialog-reference-hidden=true] {
  visibility: hidden;
  pointer-events: none;
}
.contentComponent_5394acfce5:focus {
  outline: none;
}
.contentComponent_5394acfce5.hasTooltip_d826f334c2 {
  padding: 6px;
}
.opacitySlideAppear_f108c3ff0e {
  opacity: 0;
}
.opacitySlideAppear_f108c3ff0e.top_885dda1464 {
  transform: translateY(var(--space-16));
}
.opacitySlideAppear_f108c3ff0e.right_3f9cee0079 {
  transform: translateX(calc(var(--space-16) * -1));
}
.opacitySlideAppear_f108c3ff0e.bottom_991688aae8 {
  transform: translateY(calc(var(--space-16) * -1));
}
.opacitySlideAppear_f108c3ff0e.left_0d325cfdf0 {
  transform: translateX(var(--space-16));
}
.opacitySlideAppearActive_7655426a17 {
  transition: opacity 0.2s ease, transform 0.2s ease-out;
  opacity: 1;
  pointer-events: none;
}
.opacitySlideAppearActive_7655426a17.top_885dda1464, .opacitySlideAppearActive_7655426a17.bottom_991688aae8 {
  transform: translateY(0);
}
.opacitySlideAppearActive_7655426a17.right_3f9cee0079, .opacitySlideAppearActive_7655426a17.left_0d325cfdf0 {
  transform: translateX(0);
}
.expandAppear_481d21c453,
.expandExit_a4a2efbcc1 {
  transition: transform 0.1s cubic-bezier(0, 0, 0.35, 1);
}
.expandAppear_481d21c453.top_885dda1464, .expandAppear_481d21c453.topStart_73f413662f, .expandAppear_481d21c453.topEnd_ec19f5ebfe,
.expandExit_a4a2efbcc1.top_885dda1464,
.expandExit_a4a2efbcc1.topStart_73f413662f,
.expandExit_a4a2efbcc1.topEnd_ec19f5ebfe {
  transform-origin: bottom center;
  transform: scale(0.8);
}
.expandAppear_481d21c453.top_885dda1464.edgeBottom_30b699c507, .expandAppear_481d21c453.topStart_73f413662f.edgeBottom_30b699c507, .expandAppear_481d21c453.topEnd_ec19f5ebfe.edgeBottom_30b699c507,
.expandExit_a4a2efbcc1.top_885dda1464.edgeBottom_30b699c507,
.expandExit_a4a2efbcc1.topStart_73f413662f.edgeBottom_30b699c507,
.expandExit_a4a2efbcc1.topEnd_ec19f5ebfe.edgeBottom_30b699c507 {
  transform-origin: bottom left;
}
.expandAppear_481d21c453.top_885dda1464.edgeTop_30d8a7c294, .expandAppear_481d21c453.topStart_73f413662f.edgeTop_30d8a7c294, .expandAppear_481d21c453.topEnd_ec19f5ebfe.edgeTop_30d8a7c294,
.expandExit_a4a2efbcc1.top_885dda1464.edgeTop_30d8a7c294,
.expandExit_a4a2efbcc1.topStart_73f413662f.edgeTop_30d8a7c294,
.expandExit_a4a2efbcc1.topEnd_ec19f5ebfe.edgeTop_30d8a7c294 {
  transform-origin: bottom right;
}
.expandAppear_481d21c453.right_3f9cee0079, .expandAppear_481d21c453.rightStart_e129126d7f, .expandAppear_481d21c453.rightEnd_697adf885c,
.expandExit_a4a2efbcc1.right_3f9cee0079,
.expandExit_a4a2efbcc1.rightStart_e129126d7f,
.expandExit_a4a2efbcc1.rightEnd_697adf885c {
  transform-origin: left;
  transform: scale(0.8);
}
.expandAppear_481d21c453.right_3f9cee0079.edgeBottom_30b699c507, .expandAppear_481d21c453.rightStart_e129126d7f.edgeBottom_30b699c507, .expandAppear_481d21c453.rightEnd_697adf885c.edgeBottom_30b699c507,
.expandExit_a4a2efbcc1.right_3f9cee0079.edgeBottom_30b699c507,
.expandExit_a4a2efbcc1.rightStart_e129126d7f.edgeBottom_30b699c507,
.expandExit_a4a2efbcc1.rightEnd_697adf885c.edgeBottom_30b699c507 {
  transform-origin: top left;
}
.expandAppear_481d21c453.right_3f9cee0079.edgeTop_30d8a7c294, .expandAppear_481d21c453.rightStart_e129126d7f.edgeTop_30d8a7c294, .expandAppear_481d21c453.rightEnd_697adf885c.edgeTop_30d8a7c294,
.expandExit_a4a2efbcc1.right_3f9cee0079.edgeTop_30d8a7c294,
.expandExit_a4a2efbcc1.rightStart_e129126d7f.edgeTop_30d8a7c294,
.expandExit_a4a2efbcc1.rightEnd_697adf885c.edgeTop_30d8a7c294 {
  transform-origin: bottom left;
}
.expandAppear_481d21c453.bottom_991688aae8, .expandAppear_481d21c453.bottomStart_8b2584c15f, .expandAppear_481d21c453.bottomEnd_07c8d3fa06,
.expandExit_a4a2efbcc1.bottom_991688aae8,
.expandExit_a4a2efbcc1.bottomStart_8b2584c15f,
.expandExit_a4a2efbcc1.bottomEnd_07c8d3fa06 {
  transform-origin: top;
  transform: scale(0.8);
}
.expandAppear_481d21c453.bottom_991688aae8.edgeBottom_30b699c507, .expandAppear_481d21c453.bottomStart_8b2584c15f.edgeBottom_30b699c507, .expandAppear_481d21c453.bottomEnd_07c8d3fa06.edgeBottom_30b699c507,
.expandExit_a4a2efbcc1.bottom_991688aae8.edgeBottom_30b699c507,
.expandExit_a4a2efbcc1.bottomStart_8b2584c15f.edgeBottom_30b699c507,
.expandExit_a4a2efbcc1.bottomEnd_07c8d3fa06.edgeBottom_30b699c507 {
  transform-origin: top left;
}
.expandAppear_481d21c453.bottom_991688aae8.edgeTop_30d8a7c294, .expandAppear_481d21c453.bottomStart_8b2584c15f.edgeTop_30d8a7c294, .expandAppear_481d21c453.bottomEnd_07c8d3fa06.edgeTop_30d8a7c294,
.expandExit_a4a2efbcc1.bottom_991688aae8.edgeTop_30d8a7c294,
.expandExit_a4a2efbcc1.bottomStart_8b2584c15f.edgeTop_30d8a7c294,
.expandExit_a4a2efbcc1.bottomEnd_07c8d3fa06.edgeTop_30d8a7c294 {
  transform-origin: top right;
}
.expandAppear_481d21c453.left_0d325cfdf0, .expandAppear_481d21c453.leftStart_edc2cb3eb2, .expandAppear_481d21c453.leftEnd_b0011bba80,
.expandExit_a4a2efbcc1.left_0d325cfdf0,
.expandExit_a4a2efbcc1.leftStart_edc2cb3eb2,
.expandExit_a4a2efbcc1.leftEnd_b0011bba80 {
  transform-origin: right;
  transform: scale(0.8);
}
.expandAppear_481d21c453.left_0d325cfdf0.edgeBottom_30b699c507, .expandAppear_481d21c453.leftStart_edc2cb3eb2.edgeBottom_30b699c507, .expandAppear_481d21c453.leftEnd_b0011bba80.edgeBottom_30b699c507,
.expandExit_a4a2efbcc1.left_0d325cfdf0.edgeBottom_30b699c507,
.expandExit_a4a2efbcc1.leftStart_edc2cb3eb2.edgeBottom_30b699c507,
.expandExit_a4a2efbcc1.leftEnd_b0011bba80.edgeBottom_30b699c507 {
  transform-origin: top right;
}
.expandAppear_481d21c453.left_0d325cfdf0.edgeTop_30d8a7c294, .expandAppear_481d21c453.leftStart_edc2cb3eb2.edgeTop_30d8a7c294, .expandAppear_481d21c453.leftEnd_b0011bba80.edgeTop_30d8a7c294,
.expandExit_a4a2efbcc1.left_0d325cfdf0.edgeTop_30d8a7c294,
.expandExit_a4a2efbcc1.leftStart_edc2cb3eb2.edgeTop_30d8a7c294,
.expandExit_a4a2efbcc1.leftEnd_b0011bba80.edgeTop_30d8a7c294 {
  transform-origin: bottom right;
}
.expandExit_a4a2efbcc1 {
  transition: transform 0.1s cubic-bezier(0, 0, 0.35, 1);
}
.expandAppearActive_1104a447cb {
  transition: transform 0.1s cubic-bezier(0, 0, 0.35, 1);
  pointer-events: none;
}
.expandAppearActive_1104a447cb.top_885dda1464, .expandAppearActive_1104a447cb.topStart_73f413662f, .expandAppearActive_1104a447cb.topEnd_ec19f5ebfe, .expandAppearActive_1104a447cb.bottom_991688aae8, .expandAppearActive_1104a447cb.bottomStart_8b2584c15f, .expandAppearActive_1104a447cb.bottomEnd_07c8d3fa06, .expandAppearActive_1104a447cb.right_3f9cee0079, .expandAppearActive_1104a447cb.rightStart_e129126d7f, .expandAppearActive_1104a447cb.rightEnd_697adf885c, .expandAppearActive_1104a447cb.left_0d325cfdf0, .expandAppearActive_1104a447cb.leftStart_edc2cb3eb2, .expandAppearActive_1104a447cb.leftEnd_b0011bba80 {
  transform: scale(1);
}`);var R6=function(e){var r=p.useCallback((function(c){return c.preventDefault(),c.stopPropagation(),!1}),[]),o=p.useCallback((function(){e!=null&&e.length&&e.length>0&&document.querySelectorAll(e).forEach((function(c){c.addEventListener("wheel",r,{passive:!1})}))}),[r,e]),i=p.useCallback((function(){e!=null&&e.length&&e.length>0&&document.querySelectorAll(e).forEach((function(c){c.removeEventListener("wheel",r)}))}),[r,e]);return p.useEffect((function(){return i}),[i]),{disableScroll:o,enableScroll:i}};function Jd(e){var r=e.ref,o=e.callback,i=e.ignoreClasses,c=e.eventName,s=c===void 0?"click":c,d=p.useCallback((function(v){r&&r.current&&!r.current.contains(v.target)&&(i&&v.target instanceof HTMLElement&&v.target.closest(i.join(","))||o(v))}),[r,o,i]),f=p.useRef(Wl()?document.body:null);Rt({eventName:s,ref:f,callback:d,capture:!0}),Rt({eventName:"touchend",ref:f,callback:d,capture:!0})}var P6={},M6=[Pt.ESCAPE],D6=p.forwardRef((function(e,r){var o=e.onEsc,i=o===void 0?pn:o,c=e.children,s=e.position,d=e.wrapperClassName,f=e.isOpen,v=f!==void 0&&f,h=e.startingEdge,g=e.animationType,b=g===void 0?"expand":g,_=e.onMouseEnter,C=_===void 0?pn:_,T=e.onMouseLeave,E=T===void 0?pn:T,w=e.onClickOutside,O=w===void 0?pn:w,P=e.onClick,A=P===void 0?pn:P,j=e.onContextMenu,N=j===void 0?pn:j,D=e.showDelay,J=e.styleObject,B=J===void 0?P6:J,Q=e.isReferenceHidden,K=e.hasTooltip,z=K!==void 0&&K,re=e.containerSelector,F=e.disableContainerScroll,H=F!==void 0&&F,fe=e["data-testid"],ne=p.useRef(null),ee=p.useRef(null),I=Gn(r,ee),$=p.useCallback((function(Z){if(v)return O(Z,"clickoutside")}),[v,O]),q=p.useCallback((function(Z){v&&N(Z)}),[v,N]),S=p.useMemo((function(){return function(Z){v&&i!==pn&&i(Z)}}),[v,i]);mt({keys:M6,callback:S}),Jd({callback:$,ref:ee}),Jd({eventName:"contextmenu",callback:q,ref:ee});var M=R6(typeof H=="string"?H:re),Y=M.disableScroll,U=M.enableScroll;p.useEffect((function(){H&&(v?Y():U())}),[H,Y,U,v]);var oe={classNames:void 0};switch(b){case"expand":oe.classNames={appear:co.expandAppear,appearActive:co.expandAppearActive,exit:co.expandExit};break;case"opacity-and-slide":oe.classNames={appear:co.opacitySlideAppear,appearActive:co.opacitySlideAppearActive}}var V=x.Children.map(c,(function(Z){return x.isValidElement(Z)?p.cloneElement(Z,{onMouseEnter:Xr([Z.props.onMouseEnter,C]),onMouseLeave:Xr([Z.props.onMouseLeave,E])}):Z}));return x.createElement("span",{className:ue("monday-style-dialog-content-wrapper",co.contentWrapper,d),ref:I,"data-testid":fe,style:B,onClickCapture:A,"data-dialog-reference-hidden":Q},x.createElement(Tf,{classNames:oe.classNames,nodeRef:ne,in:v,appear:!!b,timeout:D},x.createElement("div",{className:ue(co.contentComponent,dn(co,Kn(s)),pe(pe({},dn(co,Kn("edge-"+h)),h),co.hasTooltip,z)),ref:ne},V)))}));function p1(e,r){var o={};for(var i in e)Object.prototype.hasOwnProperty.call(e,i)&&0>r.indexOf(i)&&(o[i]=e[i]);if(e!=null&&typeof Object.getOwnPropertySymbols=="function"){var c=0;for(i=Object.getOwnPropertySymbols(e);i.length>c;c++)0>r.indexOf(i[c])&&Object.prototype.propertyIsEnumerable.call(e,i[c])&&(o[i[c]]=e[i[c]])}return o}var B6=x.forwardRef((function(e,r){var o=e.children,i=e.wrapperElement,c=i===void 0?"span":i,s=p1(e,["children","wrapperElement"]);return x.Children.map(o,(function(d){if(!x.isValidElement(d))return null;if(typeof d.type!="string")return x.createElement(c,Object.assign({ref:r},s),d);var f=d.props;return x.cloneElement(d,Object.assign(Object.assign(Object.assign({},s),f),{onClick:si("onClick",f,s),onBlur:si("onBlur",f,s),onFocus:si("onFocus",f,s),onMouseEnter:si("onMouseEnter",f,s),onMouseLeave:si("onMouseLeave",f,s),onMouseDown:si("onMouseDown",f,s),onKeyDown:si("onKeyDown",f,s),onContextMenu:si("onContextMenu",f,s),ref:q0([d.ref,r])}))}))}));function si(e,r,o){return Xr([r[e],o[e]],!0)}var j6={arrow:"arrow_0cdb65712e"};(function(e){var r="s_id-3fb64cda561a_4_1_18";if(typeof document<"u"){var o=document.head||document.getElementsByTagName("head")[0];if(o.querySelector("#"+r))return;var i=document.createElement("style");i.id=r,o.firstChild?o.insertBefore(i,o.firstChild):o.appendChild(i),i.appendChild(document.createTextNode(e))}else globalThis.injectedStyles&&(globalThis.injectedStyles[r]=e)})(`.arrow_0cdb65712e {
  width: 12px;
  height: 12px;
  position: absolute;
  border-radius: 2px;
  background-color: var(--secondary-background-color);
}
.dark-app-theme .arrow_0cdb65712e[data-placement*=right], .black-app-theme .arrow_0cdb65712e[data-placement*=right], .hacker-app-theme .arrow_0cdb65712e[data-placement*=right] {
  box-shadow: -1px 1px 0px 0px var(--layout-border-color);
}
.dark-app-theme .arrow_0cdb65712e[data-placement*=left], .black-app-theme .arrow_0cdb65712e[data-placement*=left], .hacker-app-theme .arrow_0cdb65712e[data-placement*=left] {
  box-shadow: 1px -1px 0px 0px var(--layout-border-color);
}
.dark-app-theme .arrow_0cdb65712e[data-placement*=bottom], .black-app-theme .arrow_0cdb65712e[data-placement*=bottom], .hacker-app-theme .arrow_0cdb65712e[data-placement*=bottom] {
  box-shadow: -1px -1px 0px 0px var(--layout-border-color);
}
.dark-app-theme .arrow_0cdb65712e[data-placement*=top], .black-app-theme .arrow_0cdb65712e[data-placement*=top], .hacker-app-theme .arrow_0cdb65712e[data-placement*=top] {
  box-shadow: 1px 1px 0px 0px var(--layout-border-color);
}
.arrow_0cdb65712e[data-placement*=bottom] {
  top: 1px;
}
.arrow_0cdb65712e[data-placement*=top] {
  bottom: 1px;
}
.arrow_0cdb65712e[data-placement*=left] {
  right: 1px;
}
.arrow_0cdb65712e[data-placement*=right] {
  left: 1px;
}`);var m1=x.createContext({layerRef:null});function ef(e,r){return!!r&&(o=Array.isArray(r)?r.map((function(i){return".".concat(i)})).join(","):".".concat(r),!!e.parentElement.closest(o));var o}yf((function(e){if(!e)return null;for(;e.parentElement;){if(F6(e.parentElement))return e.parentElement;e=e.parentElement}return document.body}),(function(e){return e.outerHTML}));var F6=function(e){return["auto","scroll"].includes(getComputedStyle(e).getPropertyValue("overflow-y"))},z6=function(e){var r=e.children;return x.createElement(m1.Provider,{value:{layerRef:e.layerRef}},r)};function Ls(e){var r,o,i=e.id,c=e["data-testid"],s=e.children,d=e.content,f=e.position,v=f===void 0?"top":f,h=e.moveBy,g=h===void 0?{main:0,secondary:0}:h,b=e.middleware,_=b===void 0?[]:b,C=e.startingEdge,T=e.showDelay,E=T===void 0?100:T,w=e.hideDelay,O=w===void 0?100:w,P=e.instantShowAndHide,A=P!==void 0&&P,j=e.getDynamicShowDelay,N=e.showTrigger,D=N===void 0?"mouseenter":N,J=e.hideTrigger,B=J===void 0?"mouseleave":J,Q=e.showOnDialogEnter,K=Q!==void 0&&Q,z=e.showTriggerIgnoreClass,re=e.hideTriggerIgnoreClass,F=e.addKeyboardHideShowTriggersByDefault,H=F===void 0||F,fe=e.shouldShowOnMount,ne=fe!==void 0&&fe,ee=e.disable,I=ee!==void 0&&ee,$=e.open,q=$!==void 0&&$,S=e.isOpen,M=e.positioningActive,Y=M===void 0||M,U=e.useDerivedStateFromProps,oe=U!==void 0&&U,V=e.animationType,Z=V===void 0?"expand":V,me=e.preventAnimationOnMount,ce=me!==void 0&&me,ke=e.tooltip,Ee=ke!==void 0&&ke,Fe=e.tooltipClassName,Ae=e.containerSelector,tn=e.disableContainerScroll,rn=e.zIndex,nn=e.wrapperClassName,Qe=e.referenceWrapperClassName,an=e.referenceWrapperElement,Oe=e.onBlur,Pe=e.onKeyDown,Ce=e.onClick,je=e.onFocus,De=e.onMouseDown,qe=e.onMouseEnter,cn=e.onMouseLeave,sn=e.onContextMenu,ze=e.onDialogDidShow,Xe=ze===void 0?pn:ze,fn=e.onDialogDidHide,Tn=fn===void 0?pn:fn,mn=e.onClickOutside,In=mn===void 0?pn:mn,wn=e.onContentClick,nt=wn===void 0?pn:wn,qn=e.hideWhenReferenceHidden,En=qn!==void 0&&qn,xt=e.shouldCallbackOnMount,Xn=xt!==void 0&&xt,st=e.observeContentResize,vt=st!==void 0&&st,tt=e.enableNestedDialogLayer,On=tt===void 0||tt,kn=p.useState(ne),vn=Ze(kn,2),Mt=vn[0],ut=vn[1],Tt=p.useState(!1),bt=Ze(Tt,2),kt=bt[0],Un=bt[1],kr=p.useState(null),Kt=Ze(kr,2),Gt=Kt[0],Dt=Kt[1],Hn=p.useRef(null),Ln=p.useRef(null),rt=p.useRef(null),Dn=p.useRef(null),dr=x.Children.toArray(s).some((function(he){return x.isValidElement(he)})),Bt=p.useContext(m1).layerRef,de=(oe?S:Mt)||q,Te=de&&Y,un=p.useMemo((function(){if(!Te)return[];var he=[],en=_.filter((function(Zn){return Zn!=null&&ra(Zn)=="object"&&typeof Zn.fn=="function"})),Nn=en.some((function(Zn){return Zn.name==="offset"})),Yn=en.some((function(Zn){return Zn.name==="flip"})),Er=en.some((function(Zn){return Zn.name==="shift"}));return Nn||g.main===0&&g.secondary===0||he.push(k6({mainAxis:g.main||0,crossAxis:g.secondary||0})),Yn||he.push(s1()),Er||he.push(c1()),he.push.apply(he,mi(en)),Ee&&he.push(C6({element:Dn})),En&&he.push(w6()),he}),[Te,g.main,g.secondary,Ee,En,_]),Sn=p.useCallback((function(he,en,Nn){return i1(he,en,Nn,{elementResize:vt,layoutShift:!1})}),[vt]),Bn=l1({placement:v,middleware:un,whileElementsMounted:Te?Sn:void 0,elements:{reference:Gt}}),Jr=Bn.refs,Br=Bn.floatingStyles,jt=Bn.placement,eo=Bn.middlewareData,xo=(o=(r=eo.hide)===null||r===void 0?void 0:r.referenceHidden)!==null&&o!==void 0&&o,He=p.useCallback((function(he){var en=vh(D);return!(!H||he!=="focus"||!en.includes("mouseenter"))||en.includes(he)}),[D,H]),qt=p.useCallback((function(he){var en=vh(B);return!(!H||he!=="blur"||!en.includes("mouseleave"))||en.includes(he)}),[B,H]),fr=p.useCallback((function(he,en){var Nn=E,Yn=(arguments.length>2&&arguments[2]!==void 0?arguments[2]:{}).preventAnimation;if(j){var Er=j();Nn=Er.showDelay||0,Yn=Yn??Er.preventAnimation}A?(Xe(he,en),ut(!0),Un(!!Yn),Hn.current=null):Hn.current=setTimeout((function(){Xe(he,en),Hn.current=null,ut(!0),Un(!!Yn)}),Nn)}),[E,j,A,Xe]),wr=p.useCallback((function(he,en){A?(Tn(he,en),ut(!1),Ln.current=null):Ln.current=setTimeout((function(){Tn(he,en),ut(!1),Ln.current=null}),O)}),[O,A,Tn]),Jt=p.useCallback((function(he,en){var Nn=arguments.length>2&&arguments[2]!==void 0?arguments[2]:{};I||(Ln.current&&(clearTimeout(Ln.current),Ln.current=null),Hn.current||fr(he,en,Nn))}),[I,fr]),er=p.useCallback((function(he,en){Hn.current&&(clearTimeout(Hn.current),Hn.current=null),Ln.current||wr(he,en)}),[wr]),Je=p.useCallback((function(he,en,Nn){if(en)return!He(he)||de||ef(en,z)?qt(he)&&!ef(en,re)?er(Nn,he):void 0:Jt(Nn,he)}),[He,qt,de,z,re,Jt,er]),jr=p.useCallback((function(){if(Ae){var he=document.querySelector(Ae);if(he instanceof Element)return he}return(Bt==null?void 0:Bt.current)||document.body}),[Ae,Bt]),Xt=p.useCallback((function(he){return Je("mouseenter",he.target,he)}),[Je]),la=p.useCallback((function(he){return Je("mouseleave",he.target,he)}),[Je]),Ft=p.useCallback((function(he){he.button||Je("click",he.target,he)}),[Je]),ca=p.useCallback((function(he){he.key==="Enter"&&Je("enter",he.target,he),he.key==="Tab"&&Je("tab",he.target,he)}),[Je]),pr=p.useCallback((function(he){he.button||Je("mousedown",he.target,he)}),[Je]),yi=p.useCallback((function(he){return Je("focus",he.target,he)}),[Je]),ko=p.useCallback((function(he){Je("blur",he.relatedTarget||he.target,he)}),[Je]),mr=p.useCallback((function(he){return Je("esckey",he.target,he)}),[Je]),vr=p.useCallback((function(he){(He("contextmenu")&&!de||qt("contextmenu")&&de)&&he.preventDefault(),Je("contextmenu",he.target,he)}),[de,He,qt,Je]),no=p.useCallback((function(he){Je("clickoutside",he.target,he),In(he)}),[Je,In]),_i=p.useCallback((function(he){K&&Jt(he,"DialogEnter")}),[K,Jt]),xi=p.useCallback((function(he){K&&er(he,"DialogLeave")}),[K,er]),ki=p.useCallback((function(he){Je("onContentClick",he.target,he),nt(he)}),[Je,nt]),wi=p.useMemo((function(){return Xr([Oe,ko],!0)}),[Oe,ko]),wo=p.useMemo((function(){return Xr([Pe,ca],!0)}),[Pe,ca]),to=p.useMemo((function(){return Xr([Ce,Ft],!0)}),[Ce,Ft]),Qa=p.useMemo((function(){return Xr([je,yi],!0)}),[je,yi]),Ci=p.useMemo((function(){return Xr([De,pr],!0)}),[De,pr]),hn=p.useMemo((function(){return Xr([qe,Xt],!0)}),[qe,Xt]),Ei=p.useMemo((function(){return Xr([cn,la],!0)}),[cn,la]),Si=p.useMemo((function(){return Xr([sn,vr],!0)}),[sn,vr]),Co=p.useRef();Co.current=function(he){if(de)switch(he.key){case"Escape":er(he,"esckey");break;case"Tab":Je("tab",he.target,he);break;case"Enter":Je("enter",he.target,he)}},p.useEffect((function(){Xn&&ne&&Xe()}),[]),p.useEffect((function(){return function(){Hn.current&&clearTimeout(Hn.current),Ln.current&&clearTimeout(Ln.current)}}),[]),p.useEffect((function(){if(Wl()){var he=function(en){var Nn;return(Nn=Co.current)===null||Nn===void 0?void 0:Nn.call(Co,en)};return document.addEventListener("keyup",he),function(){return document.removeEventListener("keyup",he)}}}),[]),p.useEffect((function(){if(En&&xo&&de){var he=new CustomEvent("onReferenceHidden");wr(he,"onReferenceHidden")}}),[En,xo,de,wr]);var Ti=c||Ye(Ge.DIALOG,i),Eo=p.useMemo((function(){if(!eo.arrow)return{};var he=eo.arrow,en=he.x,Nn=he.y;return{left:en!=null?en+"px":"",top:Nn!=null?Nn+"px":"",transform:"rotate(45deg)"}}),[eo.arrow]),So=p.useMemo((function(){return Object.assign(dr?Object.assign({},Br):{},rn!==void 0&&{zIndex:rn})}),[Br,rn,dr]),To=ce||kt?void 0:Z,Io=N0(d)?d():d;if(!Io)return x.createElement(x.Fragment,null,s);var Cr=q0([Jr.setFloating,rt]),hr=x.createElement(D6,{"data-testid":Ti,isReferenceHidden:En&&xo,onMouseEnter:_i,onMouseLeave:xi,onClickOutside:no,onContextMenu:vr,onEsc:mr,animationType:To,position:jt,wrapperClassName:nn,startingEdge:C,isOpen:de,showDelay:E,styleObject:So,ref:Cr,onClick:ki,hasTooltip:!!Ee,containerSelector:Ae,disableContainerScroll:tn},Io,Ee&&x.createElement("div",{style:Eo,ref:Dn,className:ue(j6.arrow,Fe),"data-placement":jt}));return x.createElement(x.Fragment,null,x.createElement(B6,{className:ue(Qe),wrapperElement:an,ref:Dt,onBlur:wi,onKeyDown:wo,onClick:to,onFocus:Qa,onMouseDown:Ci,onMouseEnter:hn,onMouseLeave:Ei,onContextMenu:Si},s),Wl()&&de&&xf.createPortal(On?x.createElement(z6,{layerRef:rt},hr):hr,jr()))}var Pa={lastTooltipHideTS:null,openTooltipsCount:0},Qr=(function(e){function r(o){var i;return Ry(this,r),(i=Ny(this,r,[o])).renderTooltipContent=i.renderTooltipContent.bind(Pl(i)),i.getShowDelay=i.getShowDelay.bind(Pl(i)),i.onTooltipShow=i.onTooltipShow.bind(Pl(i)),i.onTooltipHide=i.onTooltipHide.bind(Pl(i)),i.wasShown=!1,i}return Dy(r,p.PureComponent),My(r,[{key:"renderTooltipContent",value:function(){var o,i=this.props,c=i.theme,s=i.content,d=i.className,f=i.style,v=i.maxWidth,h=i.title,g=i.image,b=i.icon,_=i.dir;return s?(N0(s)?o=s():(p.isValidElement(s)||typeof s=="string"&&s||Array.isArray(s)&&s.length>0)&&(o=s),o?x.createElement("div",{style:v?Object.assign(Object.assign({},f),{"--tooltip-max-width":v+"px"}):f,className:ue(Ki.tooltip,dn(Ki,Kn(c)),d),dir:_},g&&x.createElement("img",{className:Ki.image,src:g,alt:""}),x.createElement("div",{className:ue(Ki.content)},h&&x.createElement(St,{gap:"xs"},b&&x.createElement(ct,{size:"20",icon:b}),x.createElement("div",{className:Ki.title},h)),o)):null):null}},{key:"onTooltipShow",value:function(){if(!this.wasShown){var o=this.props.onTooltipShow;Pa.openTooltipsCount++,this.wasShown=!0,o&&o()}}},{key:"onTooltipHide",value:function(){if(this.wasShown){var o=this.props.onTooltipHide;Pa.lastTooltipHideTS=Date.now(),Pa.openTooltipsCount--,this.wasShown=!1,o&&o()}}},{key:"getTimeSinceLastTooltip",value:function(){return Pa.openTooltipsCount>0?0:Pa.lastTooltipHideTS?Date.now()-Pa.lastTooltipHideTS:1/0}},{key:"getShowDelay",value:function(){var o=this.props,i=o.showDelay,c=o.immediateShowDelay,s=this.getTimeSinceLastTooltip();return(c===0||c)&&1500>s?{showDelay:c,preventAnimation:!0}:{showDelay:i,preventAnimation:!1}}},{key:"render",value:function(){var o=this.props,i=o.children,c=o.theme,s=o.tip,d=o.arrowClassName,f=o.id,v=o["data-testid"],h=o.position;if(!i&&!o.forceRenderWithoutChildren)return null;if(o.withoutDialog)return this.renderTooltipContent();if(!this.props.content)return x.createElement(x.Fragment,null,i);var g=this.renderTooltipContent,b=Object.assign(Object.assign({},this.props),{position:h,"data-testid":v||Ye(Ge.TOOLTIP,f),tooltip:s,content:g,tooltipClassName:ue(Ki.arrow,dn(Ki,c),d),onDialogDidHide:this.onTooltipHide,onDialogDidShow:this.onTooltipShow,getDynamicShowDelay:this.getShowDelay});return x.createElement(Ls,Object.assign({},b,{animationType:"expand"}),i)}}])})();Qr.defaultProps={moveBy:{main:4,secondary:0},theme:"dark",position:"top",hideDelay:100,showDelay:300,disableDialogSlide:!0,animationType:"expand",withoutDialog:!1,tip:!0,hideWhenReferenceHidden:!1,showTrigger:"mouseenter",hideTrigger:"mouseleave",showOnDialogEnter:!0,referenceWrapperClassName:"",addKeyboardHideShowTriggersByDefault:!0,open:!1};var $6=function(e){var r=e.tooltipContent,o=e.tooltipPosition,i=e.tooltipHideDelay,c=e.tooltipShowDelay,s=e.tooltipContainerSelector,d=e.tooltipMoveBy,f=e.fullWidth,v=e.className,h=Ky(e,["tooltipContent","tooltipPosition","tooltipHideDelay","tooltipShowDelay","tooltipContainerSelector","tooltipMoveBy","fullWidth","className"]),g=x.createElement(Pr,Object.assign({},h,{className:v}));return ea(r)?f?x.createElement("div",{className:At.fullWidth},g):g:x.createElement(Qr,{moveBy:d,position:o,hideDelay:i,showDelay:c,content:r,showTrigger:["mouseenter"],hideTrigger:["mouseleave"],containerSelector:s,referenceWrapperClassName:f?At.fullWidth:void 0},g)};function vo(e){var r=p.useRef(void 0);return Zr((function(){r.current=e})),r.current}var Bo=p.forwardRef((function(e,r){var o=e.className,i=e.options,c=e.name,s=c===void 0?"":c,d=e.disabled,f=d!==void 0&&d,v=e.value,h=v===void 0?"":v,g=e.onSelect,b=e.size,_=b===void 0?"small":b,C=e.kind,T=C===void 0?"secondary":C,E=e.groupAriaLabel,w=E===void 0?"":E,O=e.tooltipPosition,P=e.tooltipHideDelay,A=e.tooltipShowDelay,j=e.tooltipContainerSelector,N=e.tooltipMoveBy,D=e.blurOnMouseUp,J=D===void 0||D,B=e.id,Q=e["data-testid"],K=e.fullWidth,z=K!==void 0&&K,re=p.useRef(),F=Gn(r,re),H=p.useState(h),fe=Ze(H,2),ne=fe[0],ee=fe[1],I=vo(h),$=p.useCallback((function(Y){f||Y.disabled||(ee(Y.value),g&&g(Y.value,s))}),[g,f,s]),q=function(Y){return(Y==null?void 0:Y.value)===ne},S=p.useMemo((function(){return i.find((function(Y){return q(Y)}))}),[i,ne]),M=p.useMemo((function(){return i.map((function(Y,U){var oe=q(Y),V=U===0,Z=U===i.length-1,me=q(i[U+1]);return x.createElement($6,{key:Y.value,size:_,onClick:function(){return $(Y)},rightIcon:Y.icon,leftIcon:Y.leftIcon,active:oe,rightFlat:U!==i.length-1,leftFlat:U!==0,kind:"tertiary",preventClickAnimation:!0,"aria-label":Y["aria-label"],tooltipContent:Y.tooltipContent,tooltipPosition:O,tooltipHideDelay:P,tooltipShowDelay:A,tooltipContainerSelector:j,tooltipMoveBy:N,blurOnMouseUp:J,fullWidth:z,className:ue(At.button,At.optionText,pe(pe(pe(pe(pe(pe({},At.selected,oe),At.disabled,f),At.buttonDisabled,Y.disabled),At.fullWidth,z),At.startBorder,V),At.endBorder,Z||!me)),activeButtonClassName:At.activeButton},Y.text)}))}),[i,ne,_,O,P,A,j,N,J,f,z,$]);return p.useEffect((function(){h!==I&&h!==ne&&ee(h)}),[h,I,ne,ee]),x.createElement("div",{className:ue(At.buttonGroup,o,dn(At,Kn("kind-"+T)),pe({},At.disabled,f)),id:B,"data-testid":Q||Ye(Ge.BUTTON_GROUP,B),"data-vibe":Wn.BUTTON_GROUP,ref:F},x.createElement("div",{role:"group","aria-label":w,className:ue(At.buttonsContainer,pe({},At.fullWidth,z)),"aria-disabled":f},M),S&&S.subText&&x.createElement("div",{className:ue(At.subTextContainer)},S.subText))})),Bd={dialogContentContainer:"dialogContentContainer_6487abc0c2",sizeSmall:"sizeSmall_f30bbabf1c",sizeMedium:"sizeMedium_e179ebe67e",sizeLarge:"sizeLarge_7b0dba2b3a",typePopover:"typePopover_ed87b5caf0",typeModal:"typeModal_a61cfd506e"};(function(e){var r="s_id-e25392b9c982_4_1_18";if(typeof document<"u"){var o=document.head||document.getElementsByTagName("head")[0];if(o.querySelector("#"+r))return;var i=document.createElement("style");i.id=r,o.firstChild?o.insertBefore(i,o.firstChild):o.appendChild(i),i.appendChild(document.createTextNode(e))}else globalThis.injectedStyles&&(globalThis.injectedStyles[r]=e)})(`.dialogContentContainer_6487abc0c2:focus {
  outline: none;
}

.sizeSmall_f30bbabf1c {
  padding: var(--space-8);
}

.sizeMedium_e179ebe67e {
  padding: var(--space-16);
}

.sizeLarge_7b0dba2b3a {
  padding: var(--space-24);
}

.typePopover_ed87b5caf0 {
  box-shadow: var(--box-shadow-medium);
  border-radius: var(--border-radius-medium);
  background-color: var(--secondary-background-color);
}

.dark-app-theme .typePopover_ed87b5caf0, .black-app-theme .typePopover_ed87b5caf0, .hacker-app-theme .typePopover_ed87b5caf0 {
  box-shadow: 0 0 0 1px var(--layout-border-color), var(--box-shadow-medium);
}

.typeModal_a61cfd506e {
  box-shadow: var(--box-shadow-large);
  border-radius: var(--border-radius-big);
  background-color: var(--primary-background-color);
}`);var Rs=p.forwardRef((function(e,r){var o=e.id,i=e.className,c=i===void 0?"":i,s=e["aria-labelledby"],d=s===void 0?"":s,f=e["aria-describedby"],v=f===void 0?"":f,h=e.type,g=h===void 0?"popover":h,b=e.size,_=b===void 0?"small":b,C=e.children,T=e.style,E=e.role,w=e["data-testid"],O=w===void 0?Ye(Ge.DIALOG_CONTENT_CONTAINER,o):w,P=p1(e,["id","className","aria-labelledby","aria-describedby","type","size","children","style","role","data-testid"]),A=p.useRef(null),j=Gn(r,A);return x.createElement("div",Object.assign({id:o,role:E===null?void 0:E||"dialog","data-testid":O,"aria-labelledby":d,"aria-describedby":v,ref:j,style:T,className:ue(Bd.dialogContentContainer,c,dn(Bd,Kn("type--"+g)),dn(Bd,Kn("size--"+_)))},P),C)}));function v1(e,r){var o={};for(var i in e)Object.prototype.hasOwnProperty.call(e,i)&&0>r.indexOf(i)&&(o[i]=e[i]);if(e!=null&&typeof Object.getOwnPropertySymbols=="function"){var c=0;for(i=Object.getOwnPropertySymbols(e);i.length>c;c++)0>r.indexOf(i[c])&&Object.prototype.propertyIsEnumerable.call(e,i[c])&&(o[i[c]]=e[i[c]])}return o}var jl={typography:"typography_fd4d695190","focus-visible":"focus-visible_24628a753f",primary:"primary_4e666490e3",secondary:"secondary_e2aa33b41f",negative:"negative_ee6e0d6324",onPrimary:"onPrimary_c811072874",onInverted:"onInverted_1bf7be5b1a",fixedLight:"fixedLight_cebecef2ff",fixedDark:"fixedDark_dd01cfe6f3",inherit:"inherit_6b587717d1",alignInherit:"alignInherit_b527013ac1",start:"start_90a5eeb29e",center:"center_17bcfe7072",end:"end_89a332e592",singleLineEllipsis:"singleLineEllipsis_b1d3bfc458",multiLineEllipsis:"multiLineEllipsis_225a4e88da"};(function(e){var r="s_id-e72de339a7ec_4_0_24";if(typeof document<"u"){var o=document.head||document.getElementsByTagName("head")[0];if(o.querySelector("#"+r))return;var i=document.createElement("style");i.id=r,o.firstChild?o.insertBefore(i,o.firstChild):o.appendChild(i),i.appendChild(document.createTextNode(e))}else globalThis.injectedStyles&&(globalThis.injectedStyles[r]=e)})(`/* stylelint-disable */
/* stylelint-enable */
.typography_fd4d695190 > a {
  text-decoration: none;
  color: var(--link-color);
}
.typography_fd4d695190 > a:focus-visible, .typography_fd4d695190 > a.focus-visible_24628a753f {
  outline: none;
  z-index: 11;
  border-radius: 4px;
  box-shadow: 0 0 0 3px hsla(209, 100%, 50%, 0.5), 0 0 0 1px var(--primary-hover-color) inset;
}
.typography_fd4d695190 > a:focus:not(.focus-visible_24628a753f) {
  outline: none;
}
.typography_fd4d695190 > a:hover {
  text-decoration: underline;
}
.typography_fd4d695190:disabled, .typography_fd4d695190[aria-disabled=true] {
  color: var(--disabled-text-color);
}
.primary_4e666490e3 {
  color: var(--primary-text-color);
}
.secondary_e2aa33b41f {
  color: var(--secondary-text-color);
}
.negative_ee6e0d6324 {
  color: var(--color-error);
}
.onPrimary_c811072874 {
  color: var(--text-color-on-primary);
}
.onPrimary_c811072874 a {
  color: var(--text-color-on-primary);
  text-decoration: underline;
}
.onInverted_1bf7be5b1a {
  color: var(--text-color-on-inverted);
}
.onInverted_1bf7be5b1a a {
  color: var(--text-color-on-inverted);
  text-decoration: underline;
}
.fixedLight_cebecef2ff {
  color: var(--fixed-light-color);
}
.fixedLight_cebecef2ff a {
  color: var(--fixed-light-color);
  text-decoration: underline;
}
.fixedDark_dd01cfe6f3 {
  color: var(--fixed-dark-color);
}
.fixedDark_dd01cfe6f3 a {
  color: var(--fixed-dark-color);
  text-decoration: underline;
}
.inherit_6b587717d1 {
  color: inherit;
}
.inherit_6b587717d1 a {
  color: inherit;
  text-decoration: underline;
}
.alignInherit_b527013ac1 {
  text-align: inherit;
}
.start_90a5eeb29e {
  text-align: start;
}
.center_17bcfe7072 {
  text-align: center;
}
.end_89a332e592 {
  text-align: end;
}
.singleLineEllipsis_b1d3bfc458 {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.multiLineEllipsis_225a4e88da {
  overflow: hidden;
  display: -webkit-box;
  -webkit-line-clamp: var(--text-clamp-lines);
  -webkit-box-orient: vertical;
  white-space: initial;
}`);function Ah(e,r){return!!e&&(e.scrollWidth>e.clientWidth+(arguments.length>3&&arguments[3]!==void 0?arguments[3]:0)||!r&&e.scrollHeight>e.clientHeight+(arguments.length>2&&arguments[2]!==void 0?arguments[2]:0))}function h1(e){var r=e.ref,o=e.ignoreHeightOverflow,i=o!==void 0&&o,c=e.tolerance,s=e.widthTolerance,d=p.useState((function(){return Ah(r==null?void 0:r.current,i,c,s)})),f=Ze(d,2),v=f[0],h=f[1],g=p.useCallback((function(){var b=r==null?void 0:r.current;if(b){var _=Ah(b,i,c,s);h((function(C){return C!==_?_:C}))}}),[i,r,c,s]);return R0({ref:r,callback:g,debounceTime:0}),v}function W6(e){var r=arguments.length>1&&arguments[1]!==void 0?arguments[1]:1;return p.useMemo((function(){var o,i;return e&&(o=r>1?jl.multiLineEllipsis:jl.singleLineEllipsis,r>1&&(i={"--text-clamp-lines":""+r})),{class:o,style:i}}),[e,r])}function U6(e,r,o,i,c,s,d){var f=h1({ref:o?e:null,ignoreHeightOverflow:s,tolerance:d});return!r&&o&&f?Object.assign(Object.assign({},i),{content:c}):{}}var H6=x.createContext({overflowTolerance:0}),V6=p.forwardRef((function(e,r){var o=e.className,i=e.id,c=e.children,s=e.tooltipProps,d=e["data-testid"],f=d===void 0?Ye(Ge.TEXT,i):d,v=e.element,h=v===void 0?"span":v,g=e.color,b=g===void 0?"primary":g,_=e.align,C=_===void 0?"start":_,T=e.ellipsis,E=T===void 0||T,w=e.maxLines,O=w===void 0?1:w,P=e.withoutTooltip,A=P!==void 0&&P,j=e.role,N=v1(e,["className","id","children","tooltipProps","data-testid","element","color","align","ellipsis","maxLines","withoutTooltip","role"]),D=p.useContext(H6).overflowTolerance,J=p.useRef(null),B=Gn(r,J),Q=O===1,K=W6(E,O),z=K.class,re=K.style,F=U6(J,A,E,s,c,Q,D),H=C==="inherit"?"alignInherit":C;return x.createElement(Qr,Object.assign({},F),x.createElement(h,Object.assign({id:i,style:re,"data-testid":f,className:ue(jl.typography,jl[b],jl[H],z,o),ref:B,role:j},N),c))})),Lh={text1Bold:"text1Bold_2e5ba233b9",text1Medium:"text1Medium_a0d9c3d1b5",text1Normal:"text1Normal_ed0affcd02",text2Bold:"text2Bold_576831bdbb",text2Medium:"text2Medium_3359ea1037",text2Normal:"text2Normal_cc05048b5d",text3Bold:"text3Bold_0be63b648a",text3Medium:"text3Medium_e70a06100a",text3Normal:"text3Normal_e98d12586f",text:"text_4caff1ebc5"};(function(e){var r="s_id-3c82829425e2_4_0_24";if(typeof document<"u"){var o=document.head||document.getElementsByTagName("head")[0];if(o.querySelector("#"+r))return;var i=document.createElement("style");i.id=r,o.firstChild?o.insertBefore(i,o.firstChild):o.appendChild(i),i.appendChild(document.createTextNode(e))}else globalThis.injectedStyles&&(globalThis.injectedStyles[r]=e)})(`/* stylelint-disable */
/* stylelint-enable */
.text1Bold_2e5ba233b9 {
  font: var(--font-text1-bold);
}
.text1Medium_a0d9c3d1b5 {
  font: var(--font-text1-medium);
}
.text1Normal_ed0affcd02 {
  font: var(--font-text1-normal);
}
.text2Bold_576831bdbb {
  font: var(--font-text2-bold);
}
.text2Medium_3359ea1037 {
  font: var(--font-text2-medium);
}
.text2Normal_cc05048b5d {
  font: var(--font-text2-normal);
}
.text3Bold_0be63b648a {
  font: var(--font-text3-bold);
}
.text3Medium_e70a06100a {
  font: var(--font-text3-medium);
}
.text3Normal_e98d12586f {
  font: var(--font-text3-normal);
}
p:first-of-type.text_4caff1ebc5 {
  margin-block: 0;
}
p.text_4caff1ebc5 + p {
  margin-block-start: var(--space-24);
  margin-block-end: 0;
}`);var Vt=p.forwardRef((function(e,r){var o=e.className,i=e.type,c=i===void 0?"text2":i,s=e.weight,d=s===void 0?"normal":s,f=e.ellipsis,v=e.element,h=v===void 0?"div":v,g=e.children,b=v1(e,["className","type","weight","ellipsis","element","children"]),_=f??h!=="p";return x.createElement(V6,Object.assign({ref:r,className:ue(Lh.text,dn(Lh,Kn(c+"-"+d)),o),ellipsis:_,element:h},b),g)}));function Dr(e,r){var o={};for(var i in e)Object.prototype.hasOwnProperty.call(e,i)&&0>r.indexOf(i)&&(o[i]=e[i]);if(e!=null&&typeof Object.getOwnPropertySymbols=="function"){var c=0;for(i=Object.getOwnPropertySymbols(e);i.length>c;c++)0>r.indexOf(i[c])&&Object.prototype.propertyIsEnumerable.call(e,i[c])&&(o[i[c]]=e[i[c]])}return o}var If=function(e){var r=e.size,o=Dr(e,["size"]);return p.createElement("svg",Object.assign({viewBox:"0 0 20 20",fill:"currentColor",width:r||"20",height:r||"20"},o),p.createElement("path",{d:"M9.442 12.76a.77.77 0 0 0 1.116 0l4.21-4.363a.84.84 0 0 0 0-1.157.77.77 0 0 0-1.116 0L10 11.025 6.348 7.24a.77.77 0 0 0-1.117 0 .84.84 0 0 0 0 1.157l4.21 4.363Z"}))};If.displayName="DropdownChevronDown";function K6(){var e=p.useState(null),r=Ze(e,2),o=r[0],i=r[1],c=typeof o=="number",s=p.useCallback((function(f,v){i(v?f:null)}),[i]),d=p.useCallback((function(){i(null)}),[i]);return{setSubMenuIsOpenByIndex:s,hasOpenSubMenu:c,openSubMenuIndex:o,setOpenSubMenuIndex:i,resetOpenSubMenuIndex:d}}function G6(e){var r=e.setActiveItemIndex,o=e.setOpenSubMenuIndex,i=e.onClose;return p.useCallback((function(){var c=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{propagate:!1};r(-1),o(null),i&&i(c)}),[i,o,r])}var q6=[Pt.ESCAPE,Pt.LEFT_ARROW,Pt.TAB];function X6(e){var r=e.hasOpenSubMenu,o=e.onCloseMenu,i=e.ref,c=e.onClose,s=e.isSubMenu,d=e.useDocumentEventListeners,f=p.useCallback((function(v){var h=v.key;r||(h!==Pt.LEFT_ARROW||s)&&[Pt.ESCAPE,Pt.LEFT_ARROW,Pt.TAB].includes(h)&&(o({propagate:!1}),c&&(c({propagate:!1},h),v.preventDefault(),v.stopPropagation()))}),[c,r,o,s]);mt({keys:q6,callback:f,ref:d?void 0:i})}var lt;(function(e){e.UP="up",e.DOWN="down",e.LEFT="left",e.RIGHT="right"})(lt||(lt={}));var Ps=["ArrowDown"],Ms=["ArrowUp"],Of=["ArrowRight"],Nf=["ArrowLeft"];function Y6(e){var r=e.hasOpenSubMenu,o=e.getNextSelectableIndex,i=e.getPreviousSelectableIndex,c=e.activeItemIndex,s=e.setActiveItemIndex,d=e.isVisible,f=e.ref,v=e.useDocumentEventListeners,h=p.useCallback((function(w){var O;if(r)return!1;w===lt.DOWN?O=o(c):w===lt.UP&&(O=i(c)),(O||O===0)&&s(O)}),[c,o,i,r,s]),g=p.useCallback((function(){h(lt.UP)}),[h]),b=p.useCallback((function(){h(lt.DOWN)}),[h]),_=p.useCallback((function(w){d&&c===-1&&s(0)}),[s,c,d]),C=p.useCallback((function(){if(!r){var w=o(-1);w!==-1&&s(w)}}),[r,o,s]),T=p.useCallback((function(){if(!r){var w=i(0);w!==-1&&s(w)}}),[r,i,s]),E=p.useMemo((function(){if(!v)return{ref:f,preventDefault:!0,stopPropagation:!0}}),[v,f]);mt(Object.assign({keys:Ps,callback:b},E)),mt(Object.assign({keys:Ms,callback:g},E)),mt(Object.assign({keys:k2,callback:_},E)),mt(Object.assign({keys:G0,callback:C},E)),mt(Object.assign({keys:K0,callback:T},E))}function Vl(e){var r=e.ref,o=p.useState(!1),i=Ze(o,2),c=i[0],s=i[1],d=p.useCallback((function(v){s(v.target===(r&&r.current))}),[s,r]),f=p.useCallback((function(){return s(!1)}),[s]);return Rt({eventName:"mouseenter",callback:d,ref:r}),Rt({eventName:"mouseleave",callback:f,ref:r}),c}function Z6(e){var r=e.resetOpenSubMenuIndex,o=e.hasOpenSubMenu,i=e.ref,c=e.setActiveItemIndex,s=Vl({ref:i}),d=vo(s);return Zr((function(){s||s!==d&&(o||(r(),c(-1)))}),[r,i,d,s,o,c]),s}function nf(e){return!!e.type.isSelectable&&!e.props.disabled}var Q6=function(e,r,o){return r.props.id||"".concat(e,"-item-").concat(o)},J6=function(e){var r=e.children;return{getNextSelectableIndex:p.useCallback((function(o){for(var i,c=1;r.length>=c;c++)if(nf(r[i=(o+c)%r.length]))return i;return null}),[r]),getPreviousSelectableIndex:p.useCallback((function(o){for(var i,c=r.length-1;c>0;c--)if(nf(r[i=(o+c)%r.length]))return i;return null}),[r])}};function e5(e){var r=e.onFocusWithin,o=e.onFocusWithinChange,i=e.isDisabled,c=e.onBlurWithin,s=p.useRef({isFocusWithin:!1}).current,d=p.useCallback((function(h){s.isFocusWithin||(r&&r(h),o&&o(!0),s.isFocusWithin=!0)}),[r,o,s]),f=p.useCallback((function(h){s.isFocusWithin&&!h.currentTarget.contains(h.relatedTarget)&&(c&&c(h),o&&o(!1),s.isFocusWithin=!1)}),[c,o,s]),v=p.useMemo((function(){return i?{focusWithinProps:{}}:{}}),[i]);return i?v:{focusWithinProps:{onFocus:d,onBlur:f}}}var n5=function(e){var r=e.focusItemIndexOnMount,o=e.focusChildOnMount,i=e.getNextSelectableIndex,c=e.updateActiveItemIndex,s=e.setIsInitialFocusSet;p.useEffect((function(){if(r!==-1){var d=nf(o)?r:i(r);d!==null&&requestAnimationFrame((function(){c(d),s(!0)}))}}),[o,r,i,s,c])},t5=0,r5=function(){return"menu-"+t5++},o5=function(e){var r=p.useState(),o=Ze(r,2),i=o[0],c=o[1];return Zr((function(){c(e||r5())}),[e]),i},Rh={menu:"menu_a927d6e895",small:"small_032a7844f5",medium:"medium_0ba7385dbc",large:"large_4356d86217"};(function(e){var r="s_id-6387c64b99f4_4_0_9";if(typeof document<"u"){var o=document.head||document.getElementsByTagName("head")[0];if(o.querySelector("#"+r))return;var i=document.createElement("style");i.id=r,o.firstChild?o.insertBefore(i,o.firstChild):o.appendChild(i),i.appendChild(document.createTextNode(e))}else globalThis.injectedStyles&&(globalThis.injectedStyles[r]=e)})(`/* stylelint-disable */
/* stylelint-enable */
.menu_a927d6e895 {
  margin: unset;
  padding: unset;
  position: relative;
}
.menu_a927d6e895:focus {
  outline: none;
}
.small_032a7844f5 {
  width: 200px;
}
.medium_0ba7385dbc {
  width: 220px;
}
.large_4356d86217 {
  width: 240px;
}`);var Ph,Mh,ts={SMALL:"small",MEDIUM:"medium",LARGE:"large"},Wa=Object.assign({XXS:"xxs",XS:"xs"},ts);(function(e){e.SMALL="small",e.MEDIUM="medium",e.LARGE="large"})(Ph||(Ph={})),(function(e){e.XXS="xxs",e.XS="xs",e.SMALL="small",e.MEDIUM="medium",e.LARGE="large"})(Mh||(Mh={}));var g1=p.forwardRef((function(e,r){var o=e.id,i=e.className,c=e.size,s=c===void 0?Wa.MEDIUM:c,d=e.tabIndex,f=d===void 0?0:d,v=e["aria-label"],h=v===void 0?"Menu":v,g=e["aria-describedby"],b=e.children,_=e.isVisible,C=_===void 0||_,T=e.onClose,E=e.onItemFocus,w=e.focusOnMount,O=w!==void 0&&w,P=e.focusItemIndex,A=P===void 0?-1:P,j=e.focusItemIndexOnMount,N=j===void 0?-1:j,D=e.isSubMenu,J=D!==void 0&&D,B=e.useDocumentEventListeners,Q=B!==void 0&&B,K=e.shouldScrollMenu,z=K!==void 0&&K,re=e["data-testid"],F=p.useRef(null),H=Gn(F,r),fe=o5(o),ne=p.useRef(null),ee=p.useState(A),I=Ze(ee,2),$=I[0],q=I[1],S=p.useState(!1),M=Ze(S,2),Y=M[0],U=M[1],oe=p.useMemo((function(){return x.Children.toArray(b).filter((function(Pe){return!!Pe.type.isMenuChild||(console.error("Menu child must be a menuChild item (such as MenuItem, MenuDivider, MenuTitle, etc). This child is not supported: ",Pe),!1)}))}),[b]),V=p.useCallback((function(Pe){var Ce,je,De;q(Pe);var qe=oe[Pe],cn=x.isValidElement(qe)?((Ce=qe==null?void 0:qe.props)===null||Ce===void 0?void 0:Ce.id)||"".concat(fe,"-item-").concat(Pe):void 0;cn?(je=F==null?void 0:F.current)===null||je===void 0||je.setAttribute("aria-activedescendant",cn):(De=F==null?void 0:F.current)===null||De===void 0||De.removeAttribute("aria-activedescendant")}),[oe,fe]),Z=p.useCallback((function(Pe){E&&E(Pe),V(Pe),U(!1)}),[V,E]),me=K6(),ce=me.setSubMenuIsOpenByIndex,ke=me.hasOpenSubMenu,Ee=me.openSubMenuIndex,Fe=me.resetOpenSubMenuIndex,Ae=G6({setActiveItemIndex:Z,setOpenSubMenuIndex:me.setOpenSubMenuIndex,onClose:T});Jd({ref:F,callback:function(){return Ae()}}),X6({hasOpenSubMenu:ke,onCloseMenu:Ae,ref:F,onClose:T,isSubMenu:J,useDocumentEventListeners:Q});var tn=J6({children:oe}),rn=tn.getNextSelectableIndex,nn=tn.getPreviousSelectableIndex;Y6({hasOpenSubMenu:ke,getNextSelectableIndex:rn,getPreviousSelectableIndex:nn,activeItemIndex:$,setActiveItemIndex:Z,isVisible:C,ref:F,useDocumentEventListeners:Q}),Z6({resetOpenSubMenuIndex:Fe,hasOpenSubMenu:ke,ref:F,setActiveItemIndex:Z}),n5({focusItemIndexOnMount:N,focusChildOnMount:oe[N],getNextSelectableIndex:rn,updateActiveItemIndex:V,setIsInitialFocusSet:U});var Qe=p.useCallback((function(){U(!0)}),[U]),an=vo(ke);p.useEffect((function(){var Pe;ke||Q||$>-1&&an&&((Pe=F==null?void 0:F.current)===null||Pe===void 0||Pe.focus())}),[$,ke,an,Q]),Zr((function(){O&&!Q&&requestAnimationFrame((function(){F&&F.current&&F.current.focus()}))}),[F,O,Q]);var Oe=e5({onBlurWithin:function(){Ae&&Ae()}}).focusWithinProps;return x.createElement("ul",{onFocus:Oe==null?void 0:Oe.onFocus,onBlur:Oe==null?void 0:Oe.onBlur,id:fe,"data-testid":re||Ye(Ge.MENU,o),"data-vibe":Wn.MENU,className:ue(Rh.menu,dn(Rh,s),i),ref:H,tabIndex:f,"aria-label":h,role:"menu","aria-describedby":g,onMouseOver:Qe},oe&&x.Children.map(oe,(function(Pe,Ce){return x.isValidElement(Pe)?x.cloneElement(Pe,Object.assign(Object.assign({},Pe==null?void 0:Pe.props),{activeItemIndex:$,index:Ce,setActiveItemIndex:V,menuRef:F,resetOpenSubMenuIndex:Fe,isParentMenuVisible:C,setSubMenuIsOpenByIndex:ce,hasOpenSubMenu:Ce===Ee,closeMenu:Ae,id:Q6(fe,Pe,Ce),useDocumentEventListeners:Q,isInitialSelectedState:Y,shouldScrollMenu:z,getNextSelectableIndex:rn,getPreviousSelectableIndex:nn,isUnderSubMenu:J,splitMenuItemIconButtonRef:ne})):null})))}));Object.assign(g1,{isMenu:!0,supportFocusOnMount:!0});function i5(e,r){var o={};for(var i in e)Object.prototype.hasOwnProperty.call(e,i)&&0>r.indexOf(i)&&(o[i]=e[i]);if(e!=null&&typeof Object.getOwnPropertySymbols=="function"){var c=0;for(i=Object.getOwnPropertySymbols(e);i.length>c;c++)0>r.indexOf(i[c])&&Object.prototype.propertyIsEnumerable.call(e,i[c])&&(o[i[c]]=e[i[c]])}return o}var a5={title:"title_db6dcaffb9"};(function(e){var r="s_id-b06386a2bb6c_4_0_9";if(typeof document<"u"){var o=document.head||document.getElementsByTagName("head")[0];if(o.querySelector("#"+r))return;var i=document.createElement("style");i.id=r,o.firstChild?o.insertBefore(i,o.firstChild):o.appendChild(i),i.appendChild(document.createTextNode(e))}else globalThis.injectedStyles&&(globalThis.injectedStyles[r]=e)})(`.title_db6dcaffb9 {
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  flex-grow: 1;
  padding-block: 1px;
}`);var l5=-1,qi={subMenuIconWrapper:"subMenuIconWrapper_cd6b457a7a",divider:"divider_14ab72a4b5",splitSubMenuIcon:"splitSubMenuIcon_0dcdbde2f2",subMenuIcon:"subMenuIcon_39ec6078ea",disabled:"disabled_990985f302",splitMenuItemIconButton:"splitMenuItemIconButton_b2bcf72af0"};(function(e){var r="s_id-b28b9c0c92bb_4_0_9";if(typeof document<"u"){var o=document.head||document.getElementsByTagName("head")[0];if(o.querySelector("#"+r))return;var i=document.createElement("style");i.id=r,o.firstChild?o.insertBefore(i,o.firstChild):o.appendChild(i),i.appendChild(document.createTextNode(e))}else globalThis.injectedStyles&&(globalThis.injectedStyles[r]=e)})(`.subMenuIconWrapper_cd6b457a7a {
  margin-inline-start: var(--space-4);
}
.subMenuIconWrapper_cd6b457a7a .divider_14ab72a4b5 {
  height: 19px;
}
.subMenuIconWrapper_cd6b457a7a .splitSubMenuIcon_0dcdbde2f2 {
  width: 18px;
  height: 18px;
}
.subMenuIconWrapper_cd6b457a7a .subMenuIcon_39ec6078ea,
.subMenuIconWrapper_cd6b457a7a .splitSubMenuIcon_0dcdbde2f2 {
  color: var(--icon-color);
}
.subMenuIconWrapper_cd6b457a7a .subMenuIcon_39ec6078ea.disabled_990985f302,
.subMenuIconWrapper_cd6b457a7a .splitSubMenuIcon_0dcdbde2f2.disabled_990985f302 {
  cursor: not-allowed;
  color: var(--disabled-text-color);
}
.subMenuIconWrapper_cd6b457a7a .splitMenuItemIconButton_b2bcf72af0 {
  width: 34px;
  height: 30px;
  --primary-selected-color: rgba(103, 104, 121, 0.1);
}`);var jd={divider:"divider_e1c644e706",withoutMargin:"withoutMargin_aefdcec15a",horizontal:"horizontal_38abbcfad0",vertical:"vertical_776f2e997a"};(function(e){var r="s_id-8d5ec08ca0ea_4_0_8";if(typeof document<"u"){var o=document.head||document.getElementsByTagName("head")[0];if(o.querySelector("#"+r))return;var i=document.createElement("style");i.id=r,o.firstChild?o.insertBefore(i,o.firstChild):o.appendChild(i),i.appendChild(document.createTextNode(e))}else globalThis.injectedStyles&&(globalThis.injectedStyles[r]=e)})(`.divider_e1c644e706 {
  background-color: var(--layout-border-color);
}

.divider_e1c644e706.withoutMargin_aefdcec15a {
  margin: 0;
}

.horizontal_38abbcfad0 {
  height: 1px;
  width: 100%;
  margin: var(--space-8) 0;
}

.vertical_776f2e997a {
  height: 100%;
  width: 1px;
  margin: 0 var(--space-4);
}`);var b1=function(e){var r=e.className,o=e.withoutMargin,i=o!==void 0&&o,c=e.direction,s=c===void 0?"horizontal":c,d=e.id;return x.createElement("div",{id:d,"data-testid":e["data-testid"]||Ye(Ge.DIVIDER,d),"data-vibe":Wn.DIVIDER,className:ue(jd.divider,r,dn(jd,s),pe({},jd.withoutMargin,i))})},Dh=pe(pe(pe(pe(pe({},Wa.XXS,16),Wa.XS,24),Wa.SMALL,32),Wa.MEDIUM,40),Wa.LARGE,48);function c5(e){return{width:Dh[e]+"px",height:Dh[e]+"px"}}var Kc={wrapper:"wrapper_25ac6736ca",referenceWrapper:"referenceWrapper_9bf8cce967",loader:"loader_e6a460bbfe",xxs:"xxs_2eb1714d2d"};(function(e){var r="s_id-8d1605f1f87b_4_0_24";if(typeof document<"u"){var o=document.head||document.getElementsByTagName("head")[0];if(o.querySelector("#"+r))return;var i=document.createElement("style");i.id=r,o.firstChild?o.insertBefore(i,o.firstChild):o.appendChild(i),i.appendChild(document.createTextNode(e))}else globalThis.injectedStyles&&(globalThis.injectedStyles[r]=e)})(`.wrapper_25ac6736ca {
  width: -moz-fit-content;
  width: fit-content;
  height: -moz-fit-content;
  height: fit-content;
  display: inline-flex;
}

.referenceWrapper_9bf8cce967 {
  display: inline-flex;
}

.referenceWrapper_9bf8cce967 button .loader_e6a460bbfe {
  width: 16px;
  height: 16px;
}

.referenceWrapper_9bf8cce967 button .loader_e6a460bbfe.xxs_2eb1714d2d {
  width: 10px;
  height: 10px;
}

.referenceWrapper_9bf8cce967 button .loader_e6a460bbfe.xxs_2eb1714d2d svg {
  display: block;
}`);var y1=function(e){var r=e.size,o=Dr(e,["size"]);return p.createElement("svg",Object.assign({viewBox:"0 0 20 20",fill:"currentColor",width:r||"20",height:r||"20"},o),p.createElement("path",{d:"M10.75 6C10.75 5.58579 10.4142 5.25 10 5.25C9.58579 5.25 9.25 5.58579 9.25 6V9.25H6C5.58579 9.25 5.25 9.58579 5.25 10C5.25 10.4142 5.58579 10.75 6 10.75H9.25V14C9.25 14.4142 9.58579 14.75 10 14.75C10.4142 14.75 10.75 14.4142 10.75 14V10.75H14C14.4142 10.75 14.75 10.4142 14.75 10C14.75 9.58579 14.4142 9.25 14 9.25H10.75V6Z",fill:"currentColor",fillRule:"evenodd",clipRule:"evenodd"}))};y1.displayName="AddSmall";var Yr=p.forwardRef((function(e,r){var o=e.className,i=e.wrapperClassName,c=e.iconClassName,s=e.id,d=e.icon,f=d===void 0?y1:d,v=e.size,h=v===void 0?"medium":v,g=e.tooltipProps,b=g===void 0?{}:g,_=e.tooltipContent,C=e["aria-labelledby"],T=e["aria-label"],E=e["aria-haspopup"],w=e["aria-expanded"],O=e["aria-controls"],P=e["aria-describedby"],A=e["aria-hidden"],j=e["aria-pressed"],N=e.hideTooltip,D=N!==void 0&&N,J=e.kind,B=J===void 0?"tertiary":J,Q=e.active,K=e.disabled,z=K!==void 0&&K,re=e.disabledReason,F=e.onClick,H=F===void 0?Qt:F,fe=e.color,ne=e["data-testid"],ee=e.insetFocus,I=ee!==void 0&&ee,$=e.tabIndex,q=e.loading,S=q!==void 0&&q,M=p.useRef(null),Y=Gn(r,M),U=p.useMemo((function(){return(b==null?void 0:b.content)||_}),[b==null?void 0:b.content,_]),oe=p.useMemo((function(){return T||(typeof U=="string"?U:void 0)}),[T,U]),V=p.useMemo((function(){switch(h){case"xxs":case"xs":return 16;case"small":case"medium":case"large":return 20;default:return 24}}),[h]),Z=p.useMemo((function(){var Ee={justifyContent:"center",alignItems:"center",padding:0};return h&&(Ee=Object.assign(Object.assign({},Ee),c5(h))),Ee}),[h]),me=p.useMemo((function(){return D?null:z&&re?re:U||T}),[D,z,re,U,T]),ce=i?"div":p.Fragment,ke=p.useMemo((function(){return i?{className:ue(i,Kc.wrapper)}:{}}),[i]);return x.createElement(ce,Object.assign({},ke),x.createElement(Qr,Object.assign({},b,{content:me,referenceWrapperClassName:Kc.referenceWrapper}),x.createElement(Pr,{onClick:H,disabled:z,color:fe,kind:B,"aria-labelledby":C,"aria-label":oe,"aria-haspopup":E,"aria-expanded":w,"aria-controls":O,"aria-describedby":P,"aria-hidden":A,"aria-pressed":j,ref:Y,id:s,"data-testid":ne||Ye(Ge.ICON_BUTTON,s),"data-vibe":Wn.ICON_BUTTON,noSidePadding:!0,active:Q,className:o,style:Z,insetFocus:I,tabIndex:$,loading:S,loaderClassName:ue(Kc.loader,dn(Kc,h))},x.createElement(ct,{icon:f,type:"svg",size:V,ignoreFocusStyle:!0,className:c}))))})),tf=function(e){var r=e.size,o=Dr(e,["size"]);return p.createElement("svg",Object.assign({viewBox:"0 0 20 20",fill:"currentColor",width:r||"20",height:r||"20"},o),p.createElement("path",{fill:"currentColor",d:"M12.76 10.56a.77.77 0 0 0 0-1.116L8.397 5.233a.84.84 0 0 0-1.157 0 .77.77 0 0 0 0 1.116l3.785 3.653-3.785 3.652a.77.77 0 0 0 0 1.117.84.84 0 0 0 1.157 0l4.363-4.211Z"}))};tf.displayName="DropdownChevronRight";var s5=p.forwardRef((function(e,r){return x.createElement(St,{justify:"center",className:qi.subMenuIconWrapper},e.isSplit===!0?x.createElement(x.Fragment,null,x.createElement(b1,{direction:"vertical",className:qi.divider}),x.createElement(Yr,{icon:tf,className:qi.splitMenuItemIconButton,kind:"tertiary",size:null,iconClassName:ue(qi.splitSubMenuIcon,pe({},qi.disabled,e.disabled)),tabIndex:-1,ref:r,active:e.active,disabled:e.disabled})):x.createElement(ct,{icon:tf,label:e.label,className:ue(qi.subMenuIcon,pe({},qi.disabled,e.disabled)),ignoreFocusStyle:!0,size:18}))})),u5=["right-end","left-start","left-end"],d5=function(e){var r,o=e.anchorRef,i=e.open,c=e.autoFocusOnMount,s=e.onClose,d=e.children,f=e.submenuPosition,v=e.autoAdjustOnSubMenuContentResize,h=p.useRef(null);Zr((function(){c&&i&&(h!=null&&h.current)&&requestAnimationFrame((function(){h.current.focus()}))}),[c,i]);var g=p.useMemo((function(){return f==="left"?"left-start":"right-start"}),[f]),b=l1({placement:g,middleware:[s1({fallbackPlacements:u5}),c1()],open:i,elements:{reference:o==null?void 0:o.current},whileElementsMounted:i?function(w,O,P){return i1(w,O,P,{animationFrame:!!v})}:void 0}),_=b.refs,C=b.floatingStyles,T=b.placement,E=d&&x.Children.only(d);return!((r=E==null?void 0:E.type)===null||r===void 0)&&r.isMenu?x.createElement("div",{style:Object.assign(Object.assign({},C),{visibility:i?"visible":"hidden"}),ref:_.setFloating,"data-popper-placement":T},E&&i&&x.createElement(Rs,null,x.cloneElement(E,Object.assign(Object.assign({},E==null?void 0:E.props),{isVisible:i,isSubMenu:!0,onClose:s,ref:h,useDocumentEventListeners:!c})))):(console.error("MenuItem can accept only Menu element as first level child, this element is not valid: ",E),null)};function f5(e){var r=e.resetOpenSubMenuIndex,o=e.setSubMenuIsOpenByIndex,i=e.isActive,c=e.setActiveItemIndex,s=e.index,d=e.hasChildren,f=e.splitMenuItemIconButtonRef,v=e.splitMenuItem,h=v!==void 0&&v,g=Vl({ref:e.ref}),b=Vl({ref:f}),_=vo(g),C=vo(b);return Zr((function(){b&&b!==C&&(i?o(s,!0):r())}),[o,s,b,C,i,r]),Zr((function(){g&&g!==_&&(o&&r?(r(),i||h||(c(s),d?o(s,!0):r()),i&&d&&o(s,!!g),!i&&h&&(c(s),b&&o(s,!0))):console.error("MenuItem must be a first level child of a menu"))}),[r,_,g,b,o,i,c,s,d,h]),g}var p5=[Pt.ENTER,Pt.RIGHT_ARROW];function m5(e){var r=e.onClick,o=e.disabled,i=e.isActive,c=e.index,s=e.setActiveItemIndex,d=e.hasChildren,f=e.shouldShowSubMenu,v=e.setSubMenuIsOpenByIndex,h=e.menuRef,g=e.isMouseEnter,b=e.closeMenu,_=e.useDocumentEventListeners,C=e.splitMenuItem,T=e.isMouseEnterMenuItem,E=e.isMouseEnterIconButton,w=p.useCallback((function(P){if(i||g)if(s&&v){var A=P instanceof KeyboardEvent;if(i&&d&&(s(c),!C||E))v(c,!0);else if(A&&C&&v(c,!0),!f){var j=function(){P.preventDefault(),r(P),b({propagate:!0})};if(A&&r&&!o&&i){if(P.key==="ArrowRight")return;j()}!A&&r&&!o&&g&&(i||(s(c),d&&v(c,!0)),(C&&T&&!E||!d)&&requestAnimationFrame((function(){requestAnimationFrame((function(){j()}))})))}}else console.error("MenuItem must be a first level child of a menu")}),[i,g,s,v,d,C,f,r,o,c,b,T,E]),O=p.useCallback((function(P){return w(P)}),[w]);return mt({keys:p5,callback:O,ref:_?void 0:h}),{onClickCallback:w}}var Ma={item:"item_f161f952eb",splitMenuItem:"splitMenuItem_ccb0162d37",disabled:"disabled_990985f302",focused:"focused_c0c99a87d4",initialSelected:"initialSelected_7ef5d03b74",selected:"selected_da16d4faad"};(function(e){var r="s_id-55109d4cd936_4_0_9";if(typeof document<"u"){var o=document.head||document.getElementsByTagName("head")[0];if(o.querySelector("#"+r))return;var i=document.createElement("style");i.id=r,o.firstChild?o.insertBefore(i,o.firstChild):o.appendChild(i),i.appendChild(document.createTextNode(e))}else globalThis.injectedStyles&&(globalThis.injectedStyles[r]=e)})(`/* stylelint-disable */
/* stylelint-enable */
.item_f161f952eb {
  -webkit-font-smoothing: var(--font-smoothing-webkit);
  -moz-osx-font-smoothing: var(--font-smoothing-moz);
  margin: unset;
  display: flex;
  flex-direction: row;
  padding: var(--space-4) var(--space-8);
  cursor: pointer;
  -webkit-user-select: none;
     -moz-user-select: none;
          user-select: none;
  align-items: center;
  border: 1px solid transparent;
  outline: none;
}
.item_f161f952eb.splitMenuItem_ccb0162d37 {
  padding: 0 0 0 var(--space-8);
}
.item_f161f952eb.disabled_990985f302 {
  cursor: not-allowed;
  color: var(--disabled-text-color);
}
.item_f161f952eb.focused_c0c99a87d4:not(.disabled_990985f302) {
  background-color: var(--primary-background-hover-color);
  border-radius: var(--border-radius-small);
}
.item_f161f952eb.focused_c0c99a87d4:not(.disabled_990985f302):not(:hover):not(.initialSelected_7ef5d03b74) {
  outline: none;
  z-index: 11;
  border-radius: 4px;
  box-shadow: 0 0 0 3px hsla(209, 100%, 50%, 0.5), 0 0 0 1px var(--primary-hover-color) inset;
}
.item_f161f952eb.selected_da16d4faad:not(.disabled_990985f302) {
  background-color: var(--primary-selected-color);
  border-radius: var(--border-radius-small);
}`);var v5=p.forwardRef((function(e,r){var o=e.subMenu,i=e.className,c=e.menuRef,s=e.disabled,d=s!==void 0&&s,f=e.selected,v=f!==void 0&&f,h=e.onClick,g=e.activeItemIndex,b=e.setActiveItemIndex,_=e.index,C=e.id,T=e.isParentMenuVisible,E=e.resetOpenSubMenuIndex,w=e.hasOpenSubMenu,O=e.setSubMenuIsOpenByIndex,P=e.closeMenu,A=e.useDocumentEventListeners,j=A!==void 0&&A,N=e.isInitialSelectedState,D=e.onMouseEnter,J=e.onMouseLeave,B=e.shouldScrollMenu,Q=e["data-testid"],K=e.splitMenuItem,z=K!==void 0&&K,re=e.children,F=e.submenuPosition,H=F===void 0?"right":F,fe=e.autoAdjustOnSubMenuContentResize,ne=(g===void 0?-1:g)===_,ee=!d&&!!o&&T!==void 0&&T&&ne&&w!==void 0&&w,I=p.useRef(null),$=p.useRef(null),q=Gn(r,I),S=Vl({ref:I}),M=Vl({ref:$});p.useEffect((function(){var V,Z=I.current;ne&&B&&Z&&(Z.scrollIntoViewIfNeeded?Z.scrollIntoViewIfNeeded({behaviour:"smooth"}):(V=Z.scrollIntoView)===null||V===void 0||V.call(Z,{behavior:"smooth",block:"center"}))}),[ne,B]),p.useEffect((function(){var V=I.current;j||ne&&(V==null||V.focus())}),[ne,j]);var Y=f5({ref:I,splitMenuItemIconButtonRef:$,resetOpenSubMenuIndex:E,setSubMenuIsOpenByIndex:O,isActive:ne,setActiveItemIndex:b,index:_,hasChildren:!!o,splitMenuItem:z}),U=m5({onClick:h,disabled:d,isActive:ne,index:_,setActiveItemIndex:b,hasChildren:!!o,shouldShowSubMenu:ee,setSubMenuIsOpenByIndex:O,menuRef:c,isMouseEnter:Y,closeMenu:P,useDocumentEventListeners:j,splitMenuItem:z,isMouseEnterMenuItem:S,isMouseEnterIconButton:M}).onClickCallback,oe=p.useCallback((function(){var V=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{};O(_,!1),V.propagate&&P(V)}),[O,_,P]);return x.createElement(Vt,{id:C,element:"li",type:"text2","aria-haspopup":!!o||void 0,"aria-expanded":o?ee:void 0,"data-testid":Q||Ye(Ge.MENU_ITEM,_),className:ue(Ma.item,i,pe(pe(pe(pe(pe({},Ma.disabled,d),Ma.focused,ne),Ma.selected,v),Ma.initialSelected,N),Ma.splitMenuItem,z)),ref:q,onClick:U,role:"menuitem","aria-selected":ne,onMouseLeave:J,onMouseEnter:D,tabIndex:l5,withoutTooltip:!0},re,!!o&&x.createElement(x.Fragment,null,x.createElement(s5,{ref:$,isSplit:z,active:ee,disabled:d}),x.createElement(d5,{anchorRef:I,open:ee,onClose:oe,autoFocusOnMount:!j,submenuPosition:H,autoAdjustOnSubMenuContentResize:fe},o)))})),Da={iconWrapper:"iconWrapper_e3aa93b867",rightIcon:"rightIcon_b75bc68fdc",withBackgroundColor:"withBackgroundColor_bd871814be",disabled:"disabled_02d82720c7",icon:"icon_0c6198504a",selected:"selected_034532b424"};(function(e){var r="s_id-031e2c862ceb_4_0_9";if(typeof document<"u"){var o=document.head||document.getElementsByTagName("head")[0];if(o.querySelector("#"+r))return;var i=document.createElement("style");i.id=r,o.firstChild?o.insertBefore(i,o.firstChild):o.appendChild(i),i.appendChild(document.createTextNode(e))}else globalThis.injectedStyles&&(globalThis.injectedStyles[r]=e)})(`.iconWrapper_e3aa93b867 {
  margin-inline-end: var(--space-8);
}
.iconWrapper_e3aa93b867.rightIcon_b75bc68fdc {
  margin-inline-end: 0;
  margin-inline-start: var(--space-8);
}
.iconWrapper_e3aa93b867.withBackgroundColor_bd871814be {
  border-radius: var(--space-4);
}
.iconWrapper_e3aa93b867.withBackgroundColor_bd871814be.disabled_02d82720c7 {
  opacity: 0.4;
}
.iconWrapper_e3aa93b867.withBackgroundColor_bd871814be .icon_0c6198504a {
  color: var(--text-color-on-primary);
}
.iconWrapper_e3aa93b867.disabled_02d82720c7 .icon_0c6198504a {
  cursor: not-allowed;
  color: var(--disabled-text-color);
}
.iconWrapper_e3aa93b867 .icon_0c6198504a {
  color: var(--icon-color);
}
.iconWrapper_e3aa93b867 .icon_0c6198504a.selected_034532b424 {
  color: var(--primary-color);
}`);var Bh=function(e){var r=e.icon,o=e.isRightIcon,i=e.type,c=e.disabled,s=e.selected,d=e.backgroundColor,f=e.wrapperClassName;return x.createElement(St,{justify:"center",className:ue(Da.iconWrapper,pe(pe(pe({},Da.rightIcon,o!==void 0&&o),Da.disabled,c),Da.withBackgroundColor,!!d),f),style:Object.assign({},d&&{backgroundColor:d})},x.createElement(ct,{type:i||(typeof r=="function"?"svg":"font"),icon:r,className:ue(Da.icon,pe({},Da.selected,!c&&s)),ignoreFocusStyle:!0,size:18}))},_1=function(){return x.createElement("svg",{width:"8",height:"5",viewBox:"0 0 8 5",fill:"none",xmlns:"http://www.w3.org/2000/svg"},x.createElement("path",{d:"M0 0V2.76772C0 4.21783 1.77351 4.92116 2.76736 3.86519L5.45681 1.00765C6.06097 0.365738 6.90294 0.00127805 7.7843 3.35493e-06C5.30942 2.53165e-06 2.69058 1.4328e-06 0 0Z",fill:"#E44258"}))};_1.displayName="Leg";var jo={clickableWrapper:"clickableWrapper_864788657b","focus-visible":"focus-visible_3e5cb757a6",label:"label_5b58e3e4a7",small:"small_c489780015",withLeg:"withLeg_dc0e8b1480",legWrapper:"legWrapper_c4d7a86d4c",kindFill:"kindFill_ba9a9fddb8",colorPrimary:"colorPrimary_0133e83ea0",clickable:"clickable_e09eb5b0fc",colorDark:"colorDark_39a1cec507",colorNegative:"colorNegative_3cf14c595e",colorPositive:"colorPositive_723657cfb5",kindLine:"kindLine_3e0d15b6a2",smallText:"smallText_319fafd9bc"};(function(e){var r="s_id-7ba6c6dd9512_4_0_18";if(typeof document<"u"){var o=document.head||document.getElementsByTagName("head")[0];if(o.querySelector("#"+r))return;var i=document.createElement("style");i.id=r,o.firstChild?o.insertBefore(i,o.firstChild):o.appendChild(i),i.appendChild(document.createTextNode(e))}else globalThis.injectedStyles&&(globalThis.injectedStyles[r]=e)})(`/* stylelint-disable */
/* stylelint-enable */
.clickableWrapper_864788657b {
  cursor: pointer;
}
.clickableWrapper_864788657b:focus-visible, .clickableWrapper_864788657b.focus-visible_3e5cb757a6 {
  outline: none;
  z-index: 11;
  border-radius: 4px;
  box-shadow: 0 0 0 3px hsla(209, 100%, 50%, 0.5), 0 0 0 1px var(--primary-hover-color) inset;
}
.clickableWrapper_864788657b:focus:not(.focus-visible_3e5cb757a6) {
  outline: none;
}
.clickableWrapper_864788657b:active {
  transform: scale(0.95) translate3d(0, 0, 0);
  transition: var(--motion-productive-short) transform;
}
.label_5b58e3e4a7 {
  -webkit-font-smoothing: var(--font-smoothing-webkit);
  -moz-osx-font-smoothing: var(--font-smoothing-moz);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border-radius: var(--border-radius-small);
  padding: 2px var(--space-8);
  position: relative;
}
.label_5b58e3e4a7.small_c489780015 {
  padding: 0 var(--space-4);
  border-radius: 2px;
}
.withLeg_dc0e8b1480 {
  border-start-start-radius: var(--border-radius-small);
  border-start-end-radius: var(--border-radius-small);
  border-end-end-radius: var(--border-radius-small);
  border-end-start-radius: 0;
}
.legWrapper_c4d7a86d4c {
  position: absolute;
  height: 8px;
  top: 100%;
  inset-inline-start: 0;
  display: inline-flex;
}
.kindFill_ba9a9fddb8.colorPrimary_0133e83ea0 {
  background-color: var(--primary-color);
}
.kindFill_ba9a9fddb8.colorPrimary_0133e83ea0 svg path {
  fill: var(--primary-color);
}
.kindFill_ba9a9fddb8.colorPrimary_0133e83ea0.clickable_e09eb5b0fc:hover, .kindFill_ba9a9fddb8.colorPrimary_0133e83ea0.clickable_e09eb5b0fc:active {
  background-color: var(--primary-hover-color);
}
.kindFill_ba9a9fddb8.colorDark_39a1cec507 {
  background-color: var(--inverted-color-background);
}
.kindFill_ba9a9fddb8.colorDark_39a1cec507 svg path {
  fill: var(--inverted-color-background);
}
.kindFill_ba9a9fddb8.colorNegative_3cf14c595e {
  background-color: var(--negative-color);
}
.kindFill_ba9a9fddb8.colorNegative_3cf14c595e svg path {
  fill: var(--negative-color);
}
.kindFill_ba9a9fddb8.colorNegative_3cf14c595e.clickable_e09eb5b0fc:hover, .kindFill_ba9a9fddb8.colorNegative_3cf14c595e.clickable_e09eb5b0fc:active {
  background-color: var(--negative-color-hover);
}
.kindFill_ba9a9fddb8.colorPositive_723657cfb5 {
  background-color: var(--positive-color);
}
.kindFill_ba9a9fddb8.colorPositive_723657cfb5 svg path {
  fill: var(--positive-color);
}
.kindFill_ba9a9fddb8.colorPositive_723657cfb5.clickable_e09eb5b0fc:hover, .kindFill_ba9a9fddb8.colorPositive_723657cfb5.clickable_e09eb5b0fc:active {
  background-color: var(--positive-color-hover);
}
.kindLine_3e0d15b6a2 {
  border: 1px solid currentColor;
  padding: 1px var(--space-8);
}
.kindLine_3e0d15b6a2 .legWrapper_c4d7a86d4c {
  inset-inline-start: -1px;
  top: calc(100% + 1px);
}
.kindLine_3e0d15b6a2.colorPrimary_0133e83ea0 {
  color: var(--primary-color);
}
.kindLine_3e0d15b6a2.colorPrimary_0133e83ea0 svg path {
  fill: var(--primary-color);
}
.kindLine_3e0d15b6a2.colorPrimary_0133e83ea0.clickable_e09eb5b0fc:hover, .kindLine_3e0d15b6a2.colorPrimary_0133e83ea0.clickable_e09eb5b0fc:active {
  background-color: var(--primary-background-hover-color);
}
.kindLine_3e0d15b6a2.colorDark_39a1cec507 {
  color: var(--inverted-color-background);
}
.kindLine_3e0d15b6a2.colorDark_39a1cec507 svg path {
  fill: var(--inverted-color-background);
}
.kindLine_3e0d15b6a2.colorDark_39a1cec507.clickable_e09eb5b0fc:hover, .kindLine_3e0d15b6a2.colorDark_39a1cec507.clickable_e09eb5b0fc:active {
  background-color: var(--primary-background-hover-color);
}
.kindLine_3e0d15b6a2.colorNegative_3cf14c595e {
  color: var(--negative-color);
}
.kindLine_3e0d15b6a2.colorNegative_3cf14c595e svg path {
  fill: var(--negative-color);
}
.kindLine_3e0d15b6a2.colorNegative_3cf14c595e.clickable_e09eb5b0fc:hover, .kindLine_3e0d15b6a2.colorNegative_3cf14c595e.clickable_e09eb5b0fc:active {
  background-color: var(--negative-color-selected);
}
.kindLine_3e0d15b6a2.colorPositive_723657cfb5 {
  color: var(--positive-color);
}
.kindLine_3e0d15b6a2.colorPositive_723657cfb5 svg path {
  fill: var(--positive-color);
}
.kindLine_3e0d15b6a2.colorPositive_723657cfb5.clickable_e09eb5b0fc:hover, .kindLine_3e0d15b6a2.colorPositive_723657cfb5.clickable_e09eb5b0fc:active {
  background-color: var(--positive-color-selected);
}
.kindLine_3e0d15b6a2 .smallText_319fafd9bc {
  line-height: 14px;
}`);var so={celebration:"celebration_f3eece9254",svg:"svg_f2edcc881f",stroke:"stroke_4c9e7e8708",base:"base_0c12c13223",first:"first_7243221640",second:"second_006064cf6b",third:"third_4ed229645d"};(function(e){var r="s_id-f81803454b25_4_0_18";if(typeof document<"u"){var o=document.head||document.getElementsByTagName("head")[0];if(o.querySelector("#"+r))return;var i=document.createElement("style");i.id=r,o.firstChild?o.insertBefore(i,o.firstChild):o.appendChild(i),i.appendChild(document.createTextNode(e))}else globalThis.injectedStyles&&(globalThis.injectedStyles[r]=e)})(`.celebration_f3eece9254 {
  --container-perimeter: 840;
  position: relative;
}
.celebration_f3eece9254 .svg_f2edcc881f {
  position: absolute;
  top: 0;
  inset-inline-start: 0;
  height: 100%;
  width: 100%;
}
.celebration_f3eece9254 .svg_f2edcc881f .stroke_4c9e7e8708 {
  fill: none;
  stroke-width: 1;
  stroke-linecap: round;
  stroke-linejoin: round;
  animation: stroke-rotate_bb80d904c1 cubic-bezier(0.33, 0, 0.67, 1) forwards;
  stroke-dasharray: var(--container-perimeter);
  stroke-dashoffset: var(--container-perimeter);
}
.celebration_f3eece9254 .svg_f2edcc881f .stroke_4c9e7e8708.base_0c12c13223 {
  stroke: var(--color-egg_yolk);
  animation: fade_19b809d402 200ms linear forwards;
  animation-delay: 80ms;
  stroke-dasharray: 0;
  stroke-dashoffset: 0;
  opacity: 0;
}
.celebration_f3eece9254 .svg_f2edcc881f .stroke_4c9e7e8708.first_7243221640 {
  stroke: var(--color-done-green);
  animation-delay: 80ms;
  animation-duration: 320ms;
}
.celebration_f3eece9254 .svg_f2edcc881f .stroke_4c9e7e8708.second_006064cf6b {
  stroke: var(--color-stuck-red);
  animation-delay: 200ms;
  animation-duration: 320ms;
}
.celebration_f3eece9254 .svg_f2edcc881f .stroke_4c9e7e8708.third_4ed229645d {
  stroke: var(--primary-color);
  animation-delay: 360ms;
  animation-duration: 320ms;
}
.celebration_f3eece9254.celebration_f3eece9254 [data-celebration-text] {
  background-size: 300% 100%;
  background-repeat: no-repeat;
  background-clip: text;
  -webkit-background-clip: text;
  color: transparent;
  animation: gradient-text-fill_bb71f2e5f5 680ms linear forwards;
  background-image: linear-gradient(to right, var(--primary-color) 30%, var(--color-stuck-red) 40%, var(--color-done-green) 60%, var(--color-egg_yolk) 85%, transparent 90%);
}
@keyframes fade_19b809d402 {
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
}
@keyframes stroke-rotate_bb80d904c1 {
  to {
    stroke-dashoffset: 0;
  }
}
@keyframes gradient-text-fill_bb71f2e5f5 {
  from {
    background-position: 150% 0;
  }
  to {
    background-position: 0% 0;
  }
}`);function h5(e){var r=e.children,o=e.onAnimationEnd,i=p.useRef(),c=p.useRef(),s=p.useState(),d=Ze(s,2),f=d[0],v=d[1],h=p.useCallback((function(b){var _=b.borderBoxSize||{},C=_.blockSize,T=_.inlineSize;if(i.current){var E=(function(O){var P=O.width,A=O.height,j=O.borderRadius,N=j===void 0?4:j,D=O.strokeWidth,J=D===void 0?1:D,B=J/2;return"M ".concat(P-J/2,", ").concat(N," V ").concat(A-N," A ").concat(N," ").concat(N," 0 0 1 ").concat(P-N," ").concat(A-J/2," H ").concat(N+B," A ").concat(N," ").concat(N," 0 0 1 ").concat(J/2," ").concat(A-N," V ").concat(N+B," A ").concat(N," ").concat(N," 0 0 1 ").concat(N," ").concat(J/2," L ").concat(P-N,", ").concat(J/2," A ").concat(N," ").concat(N," 0 0 1 ").concat(P-J/2," ").concat(N," Z")})({width:T,height:C});v(E);var w=(function(O){var P=O.borderRadius,A=P===void 0?4:P;return 2*Math.PI*A+2*(O.width-2*A)+2*(O.height-2*A)})({width:T,height:C});i.current.style.setProperty("--container-perimeter",w+"")}}),[]);R0({ref:i,callback:h,debounceTime:0});var g=p.forwardRef((function(b,_){return p.cloneElement(r,{ref:_})}));return x.createElement("div",{className:so.celebration,ref:i},x.createElement("svg",{className:so.svg},x.createElement("path",{className:ue(so.stroke,so.base),d:f}),x.createElement("path",{className:ue(so.stroke,so.first),d:f}),x.createElement("path",{className:ue(so.stroke,so.second),d:f}),x.createElement("path",{className:ue(so.stroke,so.third),d:f,onAnimationEnd:o})),x.createElement(g,{ref:c}))}var jh={small:"text3",medium:"text2"},g5=[{color:"--primary-color",description:"Use to emphasise main ui components"},{color:"--primary-on-secondary-color",description:"Use to emphasise main ui components on secondary background color"},{color:"--primary-hover-color",description:"Use only as a hover on primary color"},{color:"--primary-hover-on-secondary-color",description:"Use only as a hover on primary color on secondary background color"},{color:"--primary-selected-color",description:"Use to indicate selected state of primary items"},{color:"--primary-selected-hover-color",description:"Use to indicate hover state on a primary-selected-color items"},{color:"--primary-highlighted-color",description:"Use this to indicate highlighted components of primary items"},{color:"--primary-surface-color",description:"Use this as the surface of the main layout appearance"},{color:"--primary-selected-on-secondary-color",description:"Use to indicate selected state of primary items on secondary background color"},{color:"--primary-text-color",description:"Use for default text color"},{color:"--primary-text-on-secondary-color",description:"Use for default text color on secondary background color"},{color:"--secondary-text-color",description:"Use when you need text with lesser importance"},{color:"--secondary-text-on-secondary-color",description:"Use when you need text with lesser importance (on secondary background color)"},{color:"--primary-background-hover-color",description:"Use as hover color"},{color:"--primary-background-hover-on-secondary-color",description:"Use as hover color on secondary color"},{color:"--inverted-color-background",description:"Inverted background color (opposite of primary background color)"},{color:"--text-color-on-inverted",description:"Inverted text color (opposite of primary text color)"},{color:"--text-color-on-primary",description:"Use for text on primary color"},{color:"--fixed-light-color",description:"Use as color that should remain light in all themes"},{color:"--fixed-dark-color",description:"Use as color that should remain dark in all themes"},{color:"--positive-color",description:"Use to indicate a positive action/state (success, completion, approval...)"},{color:"--positive-color-hover",description:"Use only as hover color on positive color"},{color:"--positive-color-selected",description:"Use only as selected indication for a positive colors"},{color:"--positive-color-selected-hover",description:"Use to indicate hover state on a positive-color-selected items"},{color:"--negative-color",description:"Use to indicate a negative action/state (delete, error...)"},{color:"--negative-color-hover",description:"Use only as hover color on negative color"},{color:"--negative-color-selected",description:"Use as selected indication for negative colors"},{color:"--negative-color-selected-hover",description:"Use to indicate hover state on a negative-selected items"},{color:"--warning-color",description:"Use to indicate a warning action/state (severity, alert, caution...)"},{color:"--warning-color-hover",description:"Use only as hover color on warning color"},{color:"--warning-color-selected",description:"Use as selected indication for warning colors"},{color:"--warning-color-selected-hover",description:"Use to indicate hover state on a warning-selected items"},{color:"--ui-border-color",description:"Border color for ui elements and components (Button, Input...)"},{color:"--ui-border-on-secondary-color",description:"Border color for ui elements on secondary color"},{color:"--layout-border-color",description:"Border color for general layout and separators (Leftpane, Menu Divider...)"},{color:"--layout-border-on-secondary-color",description:"Border color for general layout on secondary background color"},{color:"--placeholder-color",description:"Use for placeholder text in inputs fields"},{color:"--placeholder-on-secondary-color",description:"Use for placeholder text in inputs fields on secondary background color"},{color:"--icon-color",description:"Default color for icons"},{color:"--icon-on-secondary-color",description:"Default color for icons on secondary background color"},{color:"--disabled-background-color",description:"Use as background for disabled elements (ui hovers or elements)"},{color:"--disabled-text-color",description:"Use as text in disabled components"},{color:"--disabled-background-on-secondary-color",description:"Use as background for disabled elements on secondary background"},{color:"--disabled-text-on-secondary-color",description:"Use as text in disabled components on secondary background color"},{color:"--link-color",description:"Use only for links"},{color:"--link-on-secondary-color",description:"Use only for links on secondary colors"},{color:"--primary-background-color",description:"Primary background color"},{color:"--secondary-background-color",description:"Secondary background color"},{color:"--grey-background-color",description:"Grey background color"},{color:"--allgrey-background-color",description:"Grey background color, stays grey in dark and black themes"},{color:"--ui-background-color",description:"Background color for UI elements and components"}];g5.reduce((function(e,r){var o=r.color.substring(2);return e.set(o,r.description),e}),new Map);var Fh,zh,$h,x1=["grass_green","done-green","bright-green","saladish","egg_yolk","working_orange","dark-orange","peach","sunset","stuck-red","dark-red","sofia_pink","lipstick","bubble","purple","dark_purple","berry","dark_indigo","indigo","navy","bright-blue","dark-blue","aquamarine","chili-blue","river","winter","explosive","american_gray","blackish","brown","orchid","tan","sky","coffee","royal","teal","lavender","steel","lilac","pecan"];(function(e){e.GRASS_GREEN="grass_green",e.DONE_GREEN="done-green",e.BRIGHT_GREEN="bright-green",e.SALADISH="saladish",e.EGG_YOLK="egg_yolk",e.WORKING_ORANGE="working_orange",e.DARK_ORANGE="dark-orange",e.PEACH="peach",e.SUNSET="sunset",e.STUCK_RED="stuck-red",e.DARK_RED="dark-red",e.SOFIA_PINK="sofia_pink",e.LIPSTICK="lipstick",e.BUBBLE="bubble",e.PURPLE="purple",e.DARK_PURPLE="dark_purple",e.BERRY="berry",e.DARK_INDIGO="dark_indigo",e.INDIGO="indigo",e.NAVY="navy",e.BRIGHT_BLUE="bright-blue",e.DARK_BLUE="dark-blue",e.AQUAMARINE="aquamarine",e.CHILI_BLUE="chili-blue",e.RIVER="river",e.WINTER="winter",e.EXPLOSIVE="explosive",e.AMERICAN_GRAY="american_gray",e.BLACKISH="blackish",e.BROWN="brown",e.ORCHID="orchid",e.TAN="tan",e.SKY="sky",e.COFFEE="coffee",e.ROYAL="royal",e.TEAL="teal",e.LAVENDER="lavender",e.STEEL="steel",e.LILAC="lilac",e.PECAN="pecan"})(Fh||(Fh={})),(function(e){e.POSITIVE="positive",e.NEGATIVE="negative",e.PRIMARY="primary",e.WARNING="warning"})(zh||(zh={})),(function(e){e.POSITIVE="positive",e.NEGATIVE="negative",e.PRIMARY="primary"})($h||($h={}));var Wh=p.forwardRef((function(e,r){var o=e.className,i=e.labelClassName,c=e.kind,s=c===void 0?"fill":c,d=e.color,f=d===void 0?"primary":d,v=e.text,h=v===void 0?"":v,g=e.isLegIncluded,b=g!==void 0&&g,_=e.id,C=e["data-testid"],T=e.onClick,E=e.celebrationAnimation,w=e.size,O=w===void 0?"medium":w,P=p.useRef(null),A=Gn(r,P),j=p.useState(E),N=Ze(j,2),D=N[0],J=N[1],B=!!T,Q=p.useMemo((function(){return ue(jo.label,dn(jo,Kn("kind-"+s)),dn(jo,Kn("color-"+f)),pe(pe(pe({},jo.withLeg,b),jo.clickable,B),jo.small,O==="small"),i)}),[s,f,b,i,B,O]),K=p.useMemo((function(){if(x1.includes(f))return s==="line"?{color:"var(--color-".concat(f,")")}:{backgroundColor:"var(--color-".concat(f,")")}}),[f,s]),z=p.useCallback((function(H){T&&(H.preventDefault(),T(H))}),[T]),re=_f({onClick:z,id:_,"aria-hidden":!1,"aria-haspopup":!1,"aria-expanded":!1},P);p.useEffect((function(){J(E)}),[E]);var F=p.useMemo((function(){return x.createElement("span",Object.assign({},B&&re,{className:ue(pe({},jo.clickableWrapper,B),o),"data-testid":C||Ye(Ge.LABEL,_),"data-vibe":Wn.LABEL,ref:A}),x.createElement(Vt,{style:K,element:"span",type:jh[O],className:Q,color:f==="dark"?"onInverted":"onPrimary","data-celebration-text":D},x.createElement(Vt,{element:"span",type:jh[O],color:"inherit",className:ue(pe({},jo.smallText,O==="small"))},h),x.createElement("span",{className:ue(jo.legWrapper)},b?x.createElement(_1,null):null)))}),[B,re,o,C,_,A,Q,D,h,b,O,K,f]);return D&&s==="line"?x.createElement(h5,{onAnimationEnd:function(){return J(!1)}},F):F})),k1=p.forwardRef((function(e,r){var o=e.className,i=e.iconWrapperClassName,c=e.rightIconWrapperClassName,s=e.title,d=s===void 0?"":s,f=e.label,v=f===void 0?"":f,h=e.icon,g=h===void 0?"":h,b=e.rightIcon,_=b===void 0?"":b,C=e.rightIconType,T=e.rightIconBackgroundColor,E=e.iconType,w=e.iconBackgroundColor,O=e.disabled,P=O!==void 0&&O,A=e.disableReason,j=e.selected,N=j!==void 0&&j,D=e.key,J=e.children,B=e.tooltipContent,Q=e.tooltipPosition,K=Q===void 0?"right":Q,z=e.tooltipShowDelay,re=z===void 0?300:z,F=e.tooltipProps,H=i5(e,["className","iconWrapperClassName","rightIconWrapperClassName","title","label","icon","rightIcon","rightIconType","rightIconBackgroundColor","iconType","iconBackgroundColor","disabled","disableReason","selected","key","children","tooltipContent","tooltipPosition","tooltipShowDelay","tooltipProps"]),fe=p.useRef(),ne=h1({ref:fe})||P||B,ee=p.useMemo((function(){return P?A:B||d}),[A,P,d,B]),I=p.useMemo((function(){if(v)return typeof v=="string"?x.createElement(Wh,{kind:"line",text:v}):x.isValidElement(v)&&v.type===Wh?v:void 0}),[v]);return x.createElement(Qr,Object.assign({content:ne?ee:null,position:K,showDelay:re},F),x.createElement(v5,Object.assign({key:D,ref:r,subMenu:J,className:o,disabled:P,selected:N},H),!!g&&x.createElement(Bh,{icon:g,type:E,disabled:P,selected:N,backgroundColor:w,wrapperClassName:i}),x.createElement("div",{ref:fe,className:a5.title},d),x.createElement(St,{gap:"xs"},!!_&&!J&&x.createElement(Bh,{icon:_,type:C,disabled:P,selected:N,backgroundColor:T,isRightIcon:!0,wrapperClassName:c}),I)))}));Object.assign(k1,{isSelectable:!0,isMenuChild:!0});var b5=[].concat(mi(Ms),mi(Of),mi(Ps),mi(Nf)),y5=function(){var e=p.useRef(document),r=p.useRef(),o=p.useCallback((function(s){r.current=s}),[]),i=p.useCallback((function(s){var d=s.key;Ms.includes(d)?o(lt.UP):Of.includes(d)?o(lt.RIGHT):Ps.includes(d)?o(lt.DOWN):Nf.includes(d)&&o(lt.LEFT)}),[o]),c=p.useCallback((function(){r.current=void 0}),[r]);return mt({ref:e,capture:!0,keys:b5,callback:i}),Rt({eventName:"mousedown",ref:e,capture:!0,callback:c}),{lastNavigationDirectionRef:r}},_5=x.createContext(null),Gc={labelComponentWrapper:"labelComponentWrapper_fcf082833e",labelComponentIcon:"labelComponentIcon_00f9759898",labelComponentText:"labelComponentText_d0e231da62",required:"required_a2eedce115"};(function(e){var r="s_id-c78e4bf29ce0_4_0_9";if(typeof document<"u"){var o=document.head||document.getElementsByTagName("head")[0];if(o.querySelector("#"+r))return;var i=document.createElement("style");i.id=r,o.firstChild?o.insertBefore(i,o.firstChild):o.appendChild(i),i.appendChild(document.createTextNode(e))}else globalThis.injectedStyles&&(globalThis.injectedStyles[r]=e)})(`/* stylelint-disable */
/* stylelint-enable */
.labelComponentWrapper_fcf082833e {
  font: var(--font-text2-normal);
  display: flex;
  padding-bottom: var(--space-4);
  align-items: center;
}
.labelComponentIcon_00f9759898 {
  margin: 0 var(--space-8) 0 var(--space-4);
  line-height: 24px;
  color: var(--secondary-text-color);
}
.labelComponentText_d0e231da62 {
  color: var(--primary-text-color);
  padding-block: 2px;
}
.required_a2eedce115 {
  color: var(--negative-color);
}`);var w1=p.forwardRef((function(e,r){var o=e.icon,i=o===void 0?"":o,c=e.labelText,s=c===void 0?"":c,d=e.labelFor,f=d===void 0?"":d,v=e.iconClassName,h=v===void 0?"":v,g=e.labelClassName,b=g===void 0?"":g,_=e.required,C=_!==void 0&&_,T=e.id,E=T===void 0?"":T,w=e.htmlFor,O=w===void 0?"":w;return s?x.createElement("section",{className:ue(Gc.labelComponentWrapper,e.className)},x.createElement(ct,{icon:i,className:ue(Gc.labelComponentIcon,h),id:f,type:"font"}),x.createElement("label",{id:E,htmlFor:f||O,ref:r,className:ue(Gc.labelComponentText,b)},s,C&&x.createElement("span",{className:Gc.required}," *"))):null})),xn={textField:"textField_d86266f032",labelWrapper:"labelWrapper_a3b18e468f",subTextContainer:"subTextContainer_e0ac9761c1",counter:"counter_b585c7a716",disabled:"disabled_778927f365",icon:"icon_75a5f26d46",inputWrapper:"inputWrapper_75a5f26d46",input:"input_8956a21833",iconContainer:"iconContainer_1080a06627",iconContainerHasIcon:"iconContainerHasIcon_ec7aa2a4cc",readOnly:"readOnly_4ba93ceae9",inputHasIcon:"inputHasIcon_f8f17b6da6",onlyUnderline:"onlyUnderline_c14aa1154b",tooltipContainer:"tooltipContainer_51318ea404",wrapperSizeMedium:"wrapperSizeMedium_a01cae9be8",wrapperSizeLarge:"wrapperSizeLarge_510585d0e3",iconContainerActive:"iconContainerActive_81972121e6",iconContainerClickable:"iconContainerClickable_50a2314c90",inputErrorValidation:"inputErrorValidation_ec7aa2a4cc",subTextContainerStatus:"subTextContainerStatus_4c0e6c74f2",inputSuccessValidation:"inputSuccessValidation_eca70ae384",wrapperSizeSmall:"wrapperSizeSmall_0339950a4c",loaderContainer:"loaderContainer_727575ee65",loaderContainerHasIcon:"loaderContainerHasIcon_4c7d52bb6b",loader:"loader_9b55d5b38d",loaderSvg:"loaderSvg_8c9b8cba37"};(function(e){var r="s_id-4c29f678bc32_4_0_9";if(typeof document<"u"){var o=document.head||document.getElementsByTagName("head")[0];if(o.querySelector("#"+r))return;var i=document.createElement("style");i.id=r,o.firstChild?o.insertBefore(i,o.firstChild):o.appendChild(i),i.appendChild(document.createTextNode(e))}else globalThis.injectedStyles&&(globalThis.injectedStyles[r]=e)})(`/* stylelint-disable */
/* stylelint-enable */
.textField_d86266f032 {
  position: relative;
  box-sizing: border-box;
  font: var(--font-text2-normal);
  -webkit-font-smoothing: var(--font-smoothing-webkit);
  -moz-osx-font-smoothing: var(--font-smoothing-moz);
  width: 100%;
}
.textField_d86266f032 * {
  box-sizing: border-box;
}
.textField_d86266f032 .labelWrapper_a3b18e468f {
  width: 100%;
}
.textField_d86266f032 .subTextContainer_e0ac9761c1 {
  display: flex;
  -webkit-font-smoothing: var(--font-smoothing-webkit);
  -moz-osx-font-smoothing: var(--font-smoothing-moz);
  padding-block: 1px;
}
.textField_d86266f032 .subTextContainer_e0ac9761c1 .counter_b585c7a716 {
  margin-inline-start: auto;
}
.textField_d86266f032.disabled_778927f365 .icon_75a5f26d46 {
  cursor: not-allowed;
}
.textField_d86266f032.disabled_778927f365 .inputWrapper_75a5f26d46 {
  cursor: not-allowed;
}
.textField_d86266f032.disabled_778927f365 .inputWrapper_75a5f26d46 .input_8956a21833 {
  -webkit-user-select: none;
     -moz-user-select: none;
          user-select: none;
  border: none;
  pointer-events: none;
  background-color: var(--disabled-background-color);
  cursor: not-allowed;
}
.textField_d86266f032.disabled_778927f365 .inputWrapper_75a5f26d46 .input_8956a21833::-moz-placeholder {
  color: var(--disabled-text-color);
}
.textField_d86266f032.disabled_778927f365 .inputWrapper_75a5f26d46 .input_8956a21833::placeholder {
  color: var(--disabled-text-color);
}
.textField_d86266f032.disabled_778927f365 .inputWrapper_75a5f26d46 .iconContainer_1080a06627.iconContainerHasIcon_ec7aa2a4cc:hover {
  background-color: transparent;
}
.textField_d86266f032 .inputWrapper_75a5f26d46 {
  width: 100%;
  position: relative;
}
.textField_d86266f032 .inputWrapper_75a5f26d46 .input_8956a21833 {
  width: 100%;
  height: 100%;
  outline: 0;
  background-color: var(--secondary-background-color);
  border: 1px solid;
  border-color: var(--ui-border-color);
  border-radius: var(--border-radius-small);
  transition: border-color var(--motion-productive-medium) ease-in;
  padding: var(--space-8) var(--space-4) var(--space-8) var(--space-12);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  color: var(--primary-text-color);
}
.textField_d86266f032 .inputWrapper_75a5f26d46 .input_8956a21833.readOnly_4ba93ceae9 {
  background-color: var(--allgrey-background-color);
  border: none;
}
.textField_d86266f032 .inputWrapper_75a5f26d46 .input_8956a21833.inputHover_9f1bd885ff {
  border-color: var(--primary-text-color);
}
.textField_d86266f032 .inputWrapper_75a5f26d46 .input_8956a21833:focus,
.textField_d86266f032 .inputWrapper_75a5f26d46 .input_8956a21833:active,
.textField_d86266f032 .inputWrapper_75a5f26d46 .input_8956a21833.inputActive_194352b411 {
  border-color: var(--primary-color);
}
.textField_d86266f032 .inputWrapper_75a5f26d46 .input_8956a21833::-moz-placeholder {
  color: var(--placeholder-color);
  font-weight: 400;
}
.textField_d86266f032 .inputWrapper_75a5f26d46 .input_8956a21833::placeholder {
  color: var(--placeholder-color);
  font-weight: 400;
}
.textField_d86266f032 .inputWrapper_75a5f26d46 .input_8956a21833.inputHasIcon_f8f17b6da6 {
  padding: var(--space-8) var(--space-24) var(--space-8) var(--space-8);
}
.textField_d86266f032 .inputWrapper_75a5f26d46 .input_8956a21833.round_51aace053c {
  border-radius: 50px;
}
.textField_d86266f032 .inputWrapper_75a5f26d46 .input_8956a21833.square_aacf608a6c {
  border-radius: 0;
}
.textField_d86266f032 .inputWrapper_75a5f26d46 .input_8956a21833.onlyUnderline_c14aa1154b {
  border-inline: none;
  border-top: none;
  padding: var(--space-8) var(--space-24) var(--space-8) var(--space-4);
  border-radius: 0 !important;
}
.textField_d86266f032 .inputWrapper_75a5f26d46 .tooltipContainer_51318ea404 {
  position: absolute;
  top: 50%;
  inset-inline-end: 0;
  width: 32px;
  height: 20px;
  transform: translateY(-50%);
}
.textField_d86266f032 .inputWrapper_75a5f26d46.wrapperSizeMedium_a01cae9be8 .tooltipContainer_51318ea404 {
  width: 40px;
}
.textField_d86266f032 .inputWrapper_75a5f26d46.wrapperSizeLarge_510585d0e3 .tooltipContainer_51318ea404 {
  width: 46px;
}
.textField_d86266f032 .inputWrapper_75a5f26d46 .iconContainer_1080a06627 {
  position: absolute;
  top: 50%;
  inset-inline-end: 4px;
  width: 24px;
  height: 24px;
  transform: translateY(-50%);
  display: flex;
  justify-content: center;
  align-items: center;
  border-radius: var(--border-radius-small);
  opacity: 0;
  pointer-events: none;
  -webkit-appearance: none;
}
.textField_d86266f032 .inputWrapper_75a5f26d46 .iconContainer_1080a06627.iconContainerActive_81972121e6.iconContainerHasIcon_ec7aa2a4cc.iconContainerClickable_50a2314c90 {
  pointer-events: all;
  cursor: pointer;
}
.textField_d86266f032 .inputWrapper_75a5f26d46 .iconContainer_1080a06627.iconContainerActive_81972121e6.iconContainerHasIcon_ec7aa2a4cc:not(.iconContainerClickable_50a2314c90) {
  pointer-events: none;
  cursor: default;
}
.textField_d86266f032 .inputWrapper_75a5f26d46 .iconContainer_1080a06627.iconContainerActive_81972121e6 {
  opacity: 1;
}
.textField_d86266f032 .inputWrapper_75a5f26d46 .iconContainer_1080a06627.iconContainerActive_81972121e6 .icon_75a5f26d46 {
  opacity: 1;
  pointer-events: all;
  transform: rotate(0) scale(1);
}
.textField_d86266f032 .inputWrapper_75a5f26d46 .iconContainer_1080a06627.iconContainerHasIcon_ec7aa2a4cc.iconContainerClickable_50a2314c90:hover {
  background-color: var(--primary-background-hover-color);
}
.textField_d86266f032 .inputWrapper_75a5f26d46 .iconContainer_1080a06627.iconContainerHasIcon_ec7aa2a4cc.iconContainerClickable_50a2314c90:active {
  transform: translateY(-50%) scale(0.9);
}
.textField_d86266f032 .inputWrapper_75a5f26d46 .iconContainer_1080a06627 .icon_75a5f26d46 {
  transform: rotate(90deg) scale(0.8);
  color: var(--icon-color);
  will-change: transform;
  pointer-events: none;
  transition: color var(--motion-productive-short) var(--motion-timing-enter), transform var(--motion-productive-short) var(--motion-timing-enter);
  font-size: 14px;
  font-family: var(--font-family);
}
.textField_d86266f032 .inputWrapper_75a5f26d46.inputErrorValidation_ec7aa2a4cc:hover .input_8956a21833 {
  border-color: var(--negative-color);
}
.textField_d86266f032 .inputWrapper_75a5f26d46.inputErrorValidation_ec7aa2a4cc .input_8956a21833 {
  border-color: var(--negative-color);
}
.textField_d86266f032 .inputWrapper_75a5f26d46.inputErrorValidation_ec7aa2a4cc .input_8956a21833:focus,
.textField_d86266f032 .inputWrapper_75a5f26d46.inputErrorValidation_ec7aa2a4cc .input_8956a21833:active {
  border-color: var(--negative-color);
}
.textField_d86266f032 .inputWrapper_75a5f26d46.inputErrorValidation_ec7aa2a4cc .iconContainer_1080a06627 .icon_75a5f26d46 {
  color: var(--negative-color);
}
.textField_d86266f032 .inputWrapper_75a5f26d46.inputErrorValidation_ec7aa2a4cc .iconContainer_1080a06627 .icon_75a5f26d46:hover {
  color: var(--negative-color);
}
.textField_d86266f032 .inputWrapper_75a5f26d46.inputErrorValidation_ec7aa2a4cc + .subTextContainer_e0ac9761c1 .subTextContainerStatus_4c0e6c74f2,
.textField_d86266f032 .inputWrapper_75a5f26d46.inputErrorValidation_ec7aa2a4cc + .subTextContainer_e0ac9761c1 .counter_b585c7a716 {
  color: var(--negative-color);
}
.textField_d86266f032 .inputWrapper_75a5f26d46.inputSuccessValidation_eca70ae384:hover .input_8956a21833 {
  border-color: var(--positive-color);
}
.textField_d86266f032 .inputWrapper_75a5f26d46.inputSuccessValidation_eca70ae384 .input_8956a21833 {
  border-color: var(--positive-color);
}
.textField_d86266f032 .inputWrapper_75a5f26d46.inputSuccessValidation_eca70ae384 .input_8956a21833:focus,
.textField_d86266f032 .inputWrapper_75a5f26d46.inputSuccessValidation_eca70ae384 .input_8956a21833:active {
  border-color: var(--positive-color);
}
.textField_d86266f032 .inputWrapper_75a5f26d46.inputSuccessValidation_eca70ae384 .iconContainer_1080a06627 .icon_75a5f26d46 {
  color: var(--positive-color);
}
.textField_d86266f032 .inputWrapper_75a5f26d46.inputSuccessValidation_eca70ae384 .iconContainer_1080a06627 .icon_75a5f26d46:hover {
  color: var(--positive-color);
}
.textField_d86266f032 .inputWrapper_75a5f26d46.inputSuccessValidation_eca70ae384 + .subTextContainer_e0ac9761c1 .subTextContainerStatus_4c0e6c74f2 {
  color: var(--positive-color);
}
.textField_d86266f032 .inputWrapper_75a5f26d46.wrapperSizeSmall_0339950a4c {
  height: 32px;
}
.textField_d86266f032 .inputWrapper_75a5f26d46.wrapperSizeSmall_0339950a4c .input_8956a21833 {
  padding-inline-start: var(--space-8);
  font: var(--font-text2-normal);
  -webkit-font-smoothing: var(--font-smoothing-webkit);
  -moz-osx-font-smoothing: var(--font-smoothing-moz);
}
.textField_d86266f032 .inputWrapper_75a5f26d46.inputWrapperSizeSmall_568ce1a24c .input_8956a21833.inputHasIcon_f8f17b6da6.onlyUnderline_c14aa1154b {
  padding-inline-start: var(--space-4);
}
.textField_d86266f032 .inputWrapper_75a5f26d46.wrapperSizeMedium_a01cae9be8 {
  height: 40px;
}
.textField_d86266f032 .inputWrapper_75a5f26d46.wrapperSizeMedium_a01cae9be8 .input_8956a21833 {
  font: var(--font-text1-normal);
  -webkit-font-smoothing: var(--font-smoothing-webkit);
  -moz-osx-font-smoothing: var(--font-smoothing-moz);
}
.textField_d86266f032 .inputWrapper_75a5f26d46.wrapperSizeMedium_a01cae9be8 .input_8956a21833.inputHasIcon_f8f17b6da6 {
  padding: var(--space-8) var(--space-32) var(--space-8) var(--space-12);
}
.textField_d86266f032 .inputWrapper_75a5f26d46.wrapperSizeMedium_a01cae9be8 .input_8956a21833.inputHasIcon_f8f17b6da6.onlyUnderline_c14aa1154b {
  padding-inline-start: 4px;
}
.textField_d86266f032 .inputWrapper_75a5f26d46.wrapperSizeMedium_a01cae9be8 .iconContainer_1080a06627 {
  pointer-events: none;
  height: 32px;
  width: 32px;
  outline: none;
}
.textField_d86266f032 .inputWrapper_75a5f26d46.wrapperSizeMedium_a01cae9be8 .iconContainer_1080a06627:hover + .iconContainer_1080a06627 + .input_8956a21833 {
  border-color: var(--primary-text-color);
}
.textField_d86266f032 .inputWrapper_75a5f26d46.wrapperSizeLarge_510585d0e3 {
  height: 48px;
}
.textField_d86266f032 .inputWrapper_75a5f26d46.wrapperSizeLarge_510585d0e3 .input_8956a21833 {
  font: var(--font-text1-normal);
  -webkit-font-smoothing: var(--font-smoothing-webkit);
  -moz-osx-font-smoothing: var(--font-smoothing-moz);
}
.textField_d86266f032 .inputWrapper_75a5f26d46.wrapperSizeLarge_510585d0e3 .input_8956a21833.inputHasIcon_f8f17b6da6 {
  padding: var(--space-8) var(--space-32) var(--space-8) var(--space-12);
}
.textField_d86266f032 .inputWrapper_75a5f26d46.wrapperSizeLarge_510585d0e3 .input_8956a21833.inputHasIcon_f8f17b6da6.onlyUnderline_c14aa1154b {
  padding-inline-start: var(--space-4);
}
.textField_d86266f032 .inputWrapper_75a5f26d46.wrapperSizeLarge_510585d0e3 .iconContainer_1080a06627 {
  height: 40px;
  width: 40px;
}
.textField_d86266f032 .inputWrapper_75a5f26d46:hover .input_8956a21833 {
  border-color: var(--primary-text-color);
}
.textField_d86266f032 .inputWrapper_75a5f26d46 .loaderContainer_727575ee65 {
  position: absolute;
  top: 50%;
  inset-inline-end: 4px;
  width: 24px;
  height: 24px;
  transform: translateY(-50%);
  display: flex;
  justify-content: center;
  align-items: center;
}
.textField_d86266f032 .inputWrapper_75a5f26d46 .loaderContainer_727575ee65.loaderContainerHasIcon_4c7d52bb6b {
  inset-inline-end: 32px;
}
.textField_d86266f032 .inputWrapper_75a5f26d46 .loaderContainer_727575ee65 .loader_9b55d5b38d {
  width: 16px;
  height: 16px;
}
.textField_d86266f032 .inputWrapper_75a5f26d46 .loaderContainer_727575ee65 .loader_9b55d5b38d .loaderSvg_8c9b8cba37 {
  color: var(--secondary-text-color);
}
.textField_d86266f032 .inputWrapper_75a5f26d46.wrapperSizeMedium_a01cae9be8 .iconContainer_1080a06627 .icon_75a5f26d46 {
  font-size: 16px;
  font-family: var(--font-family);
}
.textField_d86266f032 .inputWrapper_75a5f26d46.wrapperSizeLarge_510585d0e3 .iconContainer_1080a06627 .icon_75a5f26d46 {
  font-size: 16px;
  font-family: var(--font-family);
}
.dark-app-theme input[type=date]::-webkit-calendar-picker-indicator, .black-app-theme input[type=date]::-webkit-calendar-picker-indicator, .hacker_theme-app-theme input[type=date]::-webkit-calendar-picker-indicator,
.dark-app-theme input[type=datetime-local]::-webkit-calendar-picker-indicator,
.black-app-theme input[type=datetime-local]::-webkit-calendar-picker-indicator,
.hacker_theme-app-theme input[type=datetime-local]::-webkit-calendar-picker-indicator {
  filter: invert(1);
}`);var rf,Uh;(Uh=rf||(rf={})).CHAR="Input char count",Uh.VALIDATION_TEXT="Additional helper text";var Hh={error:xn.inputErrorValidation,success:xn.inputSuccessValidation},x5=pe(pe(pe({},ts.SMALL,xn.wrapperSizeSmall),ts.MEDIUM,xn.wrapperSizeMedium),ts.LARGE,xn.wrapperSizeLarge);function C1(e){var r=e.delay,o=r===void 0?0:r,i=e.onChange,c=e.initialStateValue,s=c===void 0?"":c,d=e.trim,f=p.useState(s),v=Ze(f,2),h=v[0],g=v[1],b=p.useRef(null);p.useEffect((function(){b.current=s}));var _=p.useMemo((function(){return o?i?O0(i,o):Qt:i}),[i,o]),C=p.useCallback((function(E){var w=E.target.value,O=d?w.trim():w;g(O),_(O)}),[_,g,d]),T=p.useCallback((function(){g(""),i&&i("")}),[g,i]);return s!==b.current&&s!==h&&g(s),{inputValue:h,onEventChanged:C,clearValue:T,updateValue:g}}var k5={hiddenTextWrapper:"hiddenTextWrapper_9e91fb2ccc"};(function(e){var r="s_id-7775bfa41c76_4_0_7";if(typeof document<"u"){var o=document.head||document.getElementsByTagName("head")[0];if(o.querySelector("#"+r))return;var i=document.createElement("style");i.id=r,o.firstChild?o.insertBefore(i,o.firstChild):o.appendChild(i),i.appendChild(document.createTextNode(e))}else globalThis.injectedStyles&&(globalThis.injectedStyles[r]=e)})(`.hiddenTextWrapper_9e91fb2ccc {
  /* clip pattern taken from https://www.a11yproject.com/posts/2013-01-11-how-to-hide-content/. */
  clip: rect(0, 0, 0, 0);
  -webkit-clip-path: inset(50%);
          clip-path: inset(50%);
  height: 1px;
  overflow: hidden;
  position: absolute;
  white-space: nowrap;
  width: 1px;
}`);var w5=p.forwardRef((function(e,r){var o=e.text,i=e.className,c=i===void 0?"":i,s=e.id,d=s===void 0?"hiddenText":s,f=e["data-testid"],v=p.useRef(null),h=Gn(r,v);return x.createElement("span",{ref:h,id:d,"data-testid":f||Ye(Ge.HIDDEN_TEXT,d),className:ue(k5.hiddenTextWrapper,c)},o)})),Vh=p.forwardRef((function(e,r){var o=e.className,i=o===void 0?"":o,c=e.placeholder,s=c===void 0?"":c,d=e.autoComplete,f=d===void 0?"off":d,v=e.value,h=e.onChange,g=h===void 0?pn:h,b=e.onBlur,_=b===void 0?pn:b,C=e.onFocus,T=C===void 0?pn:C,E=e.onKeyDown,w=E===void 0?pn:E,O=e.onWheel,P=O===void 0?pn:O,A=e.debounceRate,j=A===void 0?0:A,N=e.autoFocus,D=N!==void 0&&N,J=e.disabled,B=J!==void 0&&J,Q=e.readonly,K=Q!==void 0&&Q,z=e.setRef,re=z===void 0?pn:z,F=e.icon,H=e.secondaryIconName,fe=e.id,ne=fe===void 0?"input":fe,ee=e.title,I=ee===void 0?"":ee,$=e.size,q=$===void 0?"small":$,S=e.validation,M=S===void 0?null:S,Y=e.wrapperClassName,U=Y===void 0?"":Y,oe=e.onIconClick,V=oe===void 0?pn:oe,Z=e.clearOnIconClick,me=Z!==void 0&&Z,ce=e.labelIconName,ke=e.showCharCount,Ee=ke!==void 0&&ke,Fe=e.inputAriaLabel,Ae=e.searchResultsContainerId,tn=Ae===void 0?"":Ae,rn=e.activeDescendant,nn=rn===void 0?"":rn,Qe=e.iconLabel,an=e.secondaryIconLabel,Oe=e.type,Pe=Oe===void 0?"text":Oe,Ce=e.maxLength,je=Ce===void 0?null:Ce,De=e.allowExceedingMaxLength,qe=De!==void 0&&De,cn=e.trim,sn=cn!==void 0&&cn,ze=e.role,Xe=ze===void 0?"":ze,fn=e.required,Tn=fn!==void 0&&fn,mn=e.requiredErrorText,In=mn===void 0?"":mn,wn=e.loading,nt=wn!==void 0&&wn,qn=e["data-testid"],En=e.secondaryDataTestId,xt=e.tabIndex,Xn=e.underline,st=Xn!==void 0&&Xn,vt=e.name,tt=e.controlled,On=tt!==void 0&&tt,kn=e.iconTooltipContent,vn=e.secondaryTooltipContent,Mt=e.dir,ut=p.useState(!1),Tt=Ze(ut,2),bt=Tt[0],kt=Tt[1],Un=p.useRef(null),kr=Gn(r,Un,re),Kt=p.useCallback((function(Je){Tn&&!Je.target.value&&kt(!0),_(Je)}),[_,Tn]),Gt=p.useCallback((function(Je,jr){bt&&Je&&kt(!1),g(Je,jr||{target:Un.current})}),[g,bt]),Dt=C1({delay:j,onChange:Gt,initialStateValue:v,trim:sn}),Hn=Dt.inputValue,Ln=Dt.onEventChanged,rt=Dt.clearValue,Dn=p.useMemo((function(){return On?v:Hn}),[On,v,Hn]),dr=p.useCallback((function(Je){On?Gt(Je.target.value,Je):Ln(Je)}),[On,Gt,Ln]),Bt=p.useMemo((function(){return H&&Dn?H:F}),[F,H,Dn]),de=p.useCallback((function(){B||(me&&(Un.current&&Un.current.focus(),Un.current.value="",On?Gt(""):rt()),V(Bt))}),[B,me,V,Bt,On,Gt,rt]),Te=bt&&!Dn,un=p.useMemo((function(){return typeof je=="number"&&Dn&&Dn.length>je?Hh.error:M&&M.status||Te?Hh[Te?"error":M.status]:""}),[je,M,Te,Dn]),Sn=F||H,Bn=!!(M&&M.text||Te&&In),Jr=Ee||Bn,Br=H===Bt,jt=F===Bt,eo=(V!==pn||Qe||kn)&&Dn&&F.length&&jt,xo=(H||vn)&&Br&&!!Dn,He=qe?ne+"-allow-exceeding-max-length-text":void 0,qt=Bn?ne+"-validation-text":void 0,fr=[qt,He].filter(Boolean).join(" ")||void 0;p.useEffect((function(){if(Un!=null&&Un.current&&D){var Je=requestAnimationFrame((function(){return Un.current.focus()}));return function(){return cancelAnimationFrame(Je)}}}),[Un,D]);var wr=V!==pn||me,Jt=Qe||kn,er=an||vn;return x.createElement("div",{className:ue(xn.textField,U,pe(pe({},xn.disabled,B),xn.onlyUnderline,st)),role:Xe,"aria-busy":nt},x.createElement("div",{className:ue(xn.labelWrapper)},x.createElement(w1,{labelText:I,icon:ce,labelFor:ne,required:Tn}),x.createElement("div",{className:ue(xn.inputWrapper,x5[q],un)},x.createElement("input",{className:ue(i,xn.input,pe(pe({},xn.inputHasIcon,!!Sn),xn.readOnly,K)),placeholder:s,autoComplete:f,value:Dn,onChange:dr,disabled:B,readOnly:K,ref:kr,type:Pe,id:ne,"data-testid":qn||Ye(Ge.TEXT_FIELD,ne),"data-vibe":Wn.TEXT_FIELD,name:vt,onBlur:Kt,onFocus:T,onKeyDown:w,onWheel:P,maxLength:typeof je!="number"||qe?void 0:je,role:tn&&"combobox","aria-label":Fe||s,"aria-invalid":M&&M.status==="error"||Te,"aria-owns":tn||void 0,"aria-activedescendant":nn||void 0,"aria-required":Tn,"aria-describedby":fr,required:Tn,tabIndex:xt,dir:Mt}),nt&&x.createElement("div",{className:ue(xn.loaderContainer,pe({},xn.loaderContainerHasIcon,Sn))},x.createElement("div",{className:ue(xn.loader)},x.createElement(Ss,{className:ue(xn.loaderSvg)}))),F&&x.createElement(Qr,{content:jt?kn:void 0,referenceWrapperClassName:xn.tooltipContainer},x.createElement(us,{className:ue(xn.iconContainer,pe(pe(pe({},xn.iconContainerHasIcon,Sn),xn.iconContainerActive,jt),xn.iconContainerClickable,wr)),onClick:de,tabIndex:eo?0:-1,"aria-label":Jt},x.createElement(ct,{icon:F,className:ue(xn.icon),type:"font",size:q==="small"?"16px":"18px"}))),H&&x.createElement(Qr,{content:Br?vn:void 0,addKeyboardHideShowTriggersByDefault:!0,referenceWrapperClassName:xn.tooltipContainer},x.createElement(us,{className:ue(xn.iconContainer,pe(pe(pe({},xn.iconContainerHasIcon,Sn),xn.iconContainerActive,Br),xn.iconContainerClickable,wr)),onClick:de,tabIndex:xo?0:-1,"data-testid":En||Ye(Ge.TEXT_FIELD_SECONDARY_BUTTON,ne),"aria-label":er},x.createElement(ct,{icon:H,className:ue(xn.icon),type:"font",size:q==="small"?"16px":"18px"})))),Jr&&x.createElement(Vt,{type:"text2",color:"secondary",className:ue(xn.subTextContainer)},Bn&&x.createElement("span",{id:qt,className:ue(xn.subTextContainerStatus)},Te?In:M.text),Ee&&x.createElement("span",{className:ue(xn.counter),"aria-label":rf.CHAR},Dn&&Dn.length||0,typeof je=="number"&&"/"+je,x.createElement(w5,{id:He,text:"Maximum of ".concat(je," characters")})))))})),E1=function(e){var r=e.size,o=Dr(e,["size"]);return p.createElement("svg",Object.assign({viewBox:"0 0 20 20",fill:"currentColor",width:r||"20",height:r||"20"},o),p.createElement("path",{d:"M10.558 7.24a.77.77 0 0 0-1.116 0l-4.21 4.363a.84.84 0 0 0 0 1.157.77.77 0 0 0 1.116 0L10 8.975l3.652 3.785a.77.77 0 0 0 1.117 0 .84.84 0 0 0 0-1.157l-4.21-4.363Z"}))};E1.displayName="DropdownChevronUp";function C5(e,r){var o={};for(var i in e)Object.prototype.hasOwnProperty.call(e,i)&&0>r.indexOf(i)&&(o[i]=e[i]);if(e!=null&&typeof Object.getOwnPropertySymbols=="function"){var c=0;for(i=Object.getOwnPropertySymbols(e);i.length>c;c++)0>r.indexOf(i[c])&&Object.prototype.propertyIsEnumerable.call(e,i[c])&&(o[i[c]]=e[i[c]])}return o}var ui={wrapper:"wrapper_ef03e788ca",small:"small_7a854bee44",medium:"medium_92a6beeeac",large:"large_c13ed7e81e",rightThinnerPadding:"rightThinnerPadding_620a4f760f",input:"input_ff0251468b",success:"success_39b8dcc046",readOnly:"readOnly_09aec92e34",disabled:"disabled_01e2c4217a",error:"error_4840b8736f"};(function(e){var r="s_id-b69634d43ba7_4_0_12";if(typeof document<"u"){var o=document.head||document.getElementsByTagName("head")[0];if(o.querySelector("#"+r))return;var i=document.createElement("style");i.id=r,o.firstChild?o.insertBefore(i,o.firstChild):o.appendChild(i),i.appendChild(document.createTextNode(e))}else globalThis.injectedStyles&&(globalThis.injectedStyles[r]=e)})(`/* stylelint-disable */
/* stylelint-enable */
.wrapper_ef03e788ca {
  width: 100%;
  position: relative;
  display: flex;
  align-items: center;
  gap: var(--space-8);
  padding-block: var(--space-8);
  padding-inline: var(--space-12) var(--space-4);
  font: var(--font-text1-normal);
  -webkit-font-smoothing: var(--font-smoothing-webkit);
  -moz-osx-font-smoothing: var(--font-smoothing-moz);
  outline: none;
  border: 1px solid var(--ui-border-color);
  border-radius: var(--border-radius-small);
  color: var(--primary-text-color);
  background-color: var(--secondary-background-color);
  transition: border-color var(--motion-productive-medium) ease-in;
}
.wrapper_ef03e788ca.small_7a854bee44 {
  min-height: 32px;
  height: 32px;
  padding-inline-start: var(--space-8);
  gap: var(--space-4);
  font: var(--font-text2-normal);
}
.wrapper_ef03e788ca.medium_92a6beeeac {
  min-height: 40px;
  height: 40px;
}
.wrapper_ef03e788ca.large_c13ed7e81e {
  min-height: 48px;
  height: 48px;
  padding-block: var(--space-8);
}
.wrapper_ef03e788ca.rightThinnerPadding_620a4f760f {
  padding-inline-end: var(--space-16);
}
.wrapper_ef03e788ca:hover {
  border-color: var(--primary-text-color);
}
@supports selector(:has(*)) {
  .wrapper_ef03e788ca:has(.input_ff0251468b:active, .input_ff0251468b:focus) {
    border-color: var(--primary-color);
  }
  .wrapper_ef03e788ca:has(.input_ff0251468b:-moz-read-only) {
    background-color: var(--allgrey-background-color);
    border: none;
  }
  .wrapper_ef03e788ca:has(.input_ff0251468b:read-only) {
    background-color: var(--allgrey-background-color);
    border: none;
  }
  .wrapper_ef03e788ca:has(.input_ff0251468b:-moz-read-only) .input_ff0251468b {
    background-color: var(--allgrey-background-color);
  }
  .wrapper_ef03e788ca:has(.input_ff0251468b:read-only) .input_ff0251468b {
    background-color: var(--allgrey-background-color);
  }
  .wrapper_ef03e788ca:has(.input_ff0251468b:disabled) {
    cursor: not-allowed;
    -webkit-user-select: none;
       -moz-user-select: none;
            user-select: none;
    border: none;
    pointer-events: none;
    background-color: var(--disabled-background-color);
    color: var(--disabled-text-color);
  }
  .wrapper_ef03e788ca:has(.input_ff0251468b:disabled) .input_ff0251468b {
    background-color: var(--disabled-background-color);
  }
  .wrapper_ef03e788ca.success_39b8dcc046 {
    border-color: var(--positive-color);
  }
  .wrapper_ef03e788ca.success_39b8dcc046:hover {
    border-color: var(--positive-color);
  }
  .wrapper_ef03e788ca.success_39b8dcc046:has(.input_ff0251468b:active, .input_ff0251468b:focus) {
    border-color: var(--positive-color);
  }
  .wrapper_ef03e788ca:has(.input_ff0251468b[aria-invalid=true]) {
    border-color: var(--negative-color);
  }
  .wrapper_ef03e788ca:has(.input_ff0251468b[aria-invalid=true]):hover {
    border-color: var(--negative-color);
  }
  .wrapper_ef03e788ca:has(.input_ff0251468b[aria-invalid=true]):has(.input_ff0251468b:active, .input_ff0251468b:focus) {
    border-color: var(--negative-color);
  }
}
@supports not selector(:has(*)) {
  .wrapper_ef03e788ca:focus-within {
    border-color: var(--primary-color);
  }
  .wrapper_ef03e788ca.readOnly_09aec92e34 {
    background-color: var(--allgrey-background-color);
    border: none;
  }
  .wrapper_ef03e788ca.readOnly_09aec92e34 .input_ff0251468b {
    background-color: var(--allgrey-background-color);
  }
  .wrapper_ef03e788ca.disabled_01e2c4217a {
    cursor: not-allowed;
    -webkit-user-select: none;
       -moz-user-select: none;
            user-select: none;
    border: none;
    pointer-events: none;
    background-color: var(--disabled-background-color);
  }
  .wrapper_ef03e788ca.disabled_01e2c4217a .input_ff0251468b {
    background-color: var(--disabled-background-color);
  }
  .wrapper_ef03e788ca.success_39b8dcc046 {
    border-color: var(--positive-color);
  }
  .wrapper_ef03e788ca.success_39b8dcc046:hover {
    border-color: var(--positive-color);
  }
  .wrapper_ef03e788ca.success_39b8dcc046:focus-within {
    border-color: var(--positive-color);
  }
  .wrapper_ef03e788ca.error_4840b8736f {
    border-color: var(--negative-color);
  }
  .wrapper_ef03e788ca.error_4840b8736f:hover {
    border-color: var(--negative-color);
  }
  .wrapper_ef03e788ca.error_4840b8736f:focus-within {
    border-color: var(--negative-color);
  }
}
.wrapper_ef03e788ca .input_ff0251468b {
  all: unset;
  flex: 1;
  width: 100%;
  height: 100%;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  border: none;
  outline: none;
}
.wrapper_ef03e788ca .input_ff0251468b::-moz-placeholder {
  color: var(--placeholder-color);
  font-weight: 400;
}
.wrapper_ef03e788ca .input_ff0251468b::placeholder {
  color: var(--placeholder-color);
  font-weight: 400;
}
.wrapper_ef03e788ca .input_ff0251468b:disabled::-moz-placeholder {
  color: var(--disabled-text-color);
}
.wrapper_ef03e788ca .input_ff0251468b:disabled::placeholder {
  color: var(--disabled-text-color);
}`);var S1=p.forwardRef((function(e,r){var o=e.size,i=o===void 0?"medium":o,c=e.renderLeft,s=e.renderRight,d=e.success,f=e.error,v=e.wrapperRole,h=e.inputRole,g=e.className,b=e.inputClassName,_=C5(e,["size","renderLeft","renderRight","success","error","wrapperRole","inputRole","className","inputClassName"]),C=ue(ui.wrapper,pe(pe(pe(pe(pe({},ui.rightThinnerPadding,!s),ui.error,f),ui.success,d),ui.readOnly,_.readOnly),ui.disabled,_.disabled),dn(ui,i),g);return x.createElement("div",{className:C,role:v},c,x.createElement("input",Object.assign({},_,{ref:r,className:ue(ui.input,b),"aria-invalid":f,role:h})),s)})),vs=function(e){var r=e.size,o=Dr(e,["size"]);return p.createElement("svg",Object.assign({viewBox:"0 0 20 20",fill:"currentColor",width:r||"20",height:r||"20"},o),p.createElement("path",{d:"M8.53033 14.2478L8 13.7175L7.46967 14.2478C7.76256 14.5407 8.23744 14.5407 8.53033 14.2478ZM8 12.6569L4.53033 9.18718C4.23744 8.89429 3.76256 8.89429 3.46967 9.18718C3.17678 9.48008 3.17678 9.95495 3.46967 10.2478L7.46967 14.2478L8 13.7175L8.53033 14.2478L16.2478 6.53033C16.5407 6.23743 16.5407 5.76256 16.2478 5.46967C15.955 5.17677 15.4801 5.17677 15.1872 5.46967L8 12.6569Z",fill:"currentColor",fillRule:"evenodd",clipRule:"evenodd"}))};vs.displayName="Check";var E5={"hidden-switch":"hidden-switch_0bbc799107"};(function(e){var r="s_id-fad3709be591_4_0_12";if(typeof document<"u"){var o=document.head||document.getElementsByTagName("head")[0];if(o.querySelector("#"+r))return;var i=document.createElement("style");i.id=r,o.firstChild?o.insertBefore(i,o.firstChild):o.appendChild(i),i.appendChild(document.createTextNode(e))}else globalThis.injectedStyles&&(globalThis.injectedStyles[r]=e)})(`/* stylelint-disable */
/* stylelint-enable */
.hidden-switch_0bbc799107 { /* stylelint-disable-line selector-class-pattern */
  opacity: 0;
  width: 0;
  height: 0;
  position: absolute;
}`);var Fd,Kh;function T1(){var e=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{},r=e.isChecked,o=e.onChange,i=e.isDisabled,c=p.useState(r??!!e.defaultChecked),s=Ze(c,2),d=s[0],f=s[1],v=p.useCallback((function(h){if(!i){var g=!d;r===void 0&&f(g),h&&ra(h)=="object"&&"target"in h?o==null||o(g,h):o==null||o(g)}}),[r,i,o,d]);return p.useEffect((function(){r!==void 0&&f(r)}),[r]),{isChecked:d,onChange:v}}(Kh=Fd||(Fd={})).CHECKBOX="checkbox",Kh.BUTTON="button",T1.switchRole=Fd;var S5=p.forwardRef((function(e,r){var o=e.id,i=e.name,c=e.value,s=e.role,d=e.disabled,f=e["aria-label"],v=e["aria-labelledby"],h=e.inputClassName,g=e["aria-controls"],b=e.children,_=e.wrapperClassName,C=e["data-testid"],T=T1({isDisabled:d,isChecked:e.checked,defaultChecked:e.defaultChecked,onChange:e.onChange}),E=T.onChange,w=T.isChecked,O=p.useMemo((function(){return x.cloneElement(b,Object.assign(Object.assign({},b==null?void 0:b.props),{checked:w}))}),[b,w]);return x.createElement("label",{htmlFor:o,className:_,"data-vibe":Wn.TOGGLE},x.createElement("input",{ref:r,id:o,"aria-controls":g,value:c,name:i,type:"checkbox",className:ue(E5["hidden-switch"],h),checked:w,role:s||"switch",onChange:E,disabled:d,"aria-label":f,"aria-labelledby":v,"aria-checked":w,"data-testid":C}),O)})),Gh={text:"text_3a157b64d3",disabled:"disabled_aa4f9493e8"};(function(e){var r="s_id-1dee71639eb3_4_0_12";if(typeof document<"u"){var o=document.head||document.getElementsByTagName("head")[0];if(o.querySelector("#"+r))return;var i=document.createElement("style");i.id=r,o.firstChild?o.insertBefore(i,o.firstChild):o.appendChild(i),i.appendChild(document.createTextNode(e))}else globalThis.injectedStyles&&(globalThis.injectedStyles[r]=e)})(`.text_3a157b64d3 {
  color: var(--primary-text-color);
  font-style: normal;
  font-weight: normal;
  font-size: 14px;
  line-height: 22px;
}

.disabled_aa4f9493e8 {
  color: var(--disabled-text-color);
}`);var qh=function(e){var r=e.children;return x.createElement(Vt,{element:"span",type:"text2",className:ue(Gh.text,pe({},Gh.disabled,e.disabled))},r)},Ba={toggle:"toggle_845c4efff6","focus-visible":"focus-visible_b84f1b695f",selected:"selected_123d2dbc35",notSelected:"notSelected_4dbc5243f3",disabled:"disabled_31e9d3b5ee",medium:"medium_277940c17b",small:"small_091049cce2",noSpacing:"noSpacing_f16f588932"};(function(e){var r="s_id-5e47b8a7e8fd_4_0_12";if(typeof document<"u"){var o=document.head||document.getElementsByTagName("head")[0];if(o.querySelector("#"+r))return;var i=document.createElement("style");i.id=r,o.firstChild?o.insertBefore(i,o.firstChild):o.appendChild(i),i.appendChild(document.createTextNode(e))}else globalThis.injectedStyles&&(globalThis.injectedStyles[r]=e)})(`/* stylelint-disable */
/* stylelint-enable */
.toggle_845c4efff6 {
  border: none;
  margin: 0;
  padding: 0;
  width: auto;
  overflow: visible;
  background: transparent;
  /* inherit font & color from ancestor */
  color: inherit;
  font: inherit;
  /* Normalize \`line-height\`. Cannot be changed from \`normal\` in Firefox 4+. */
  line-height: normal;
  /* Corrects font smoothing for webkit */
  -webkit-font-smoothing: inherit;
  -moz-osx-font-smoothing: inherit;
  /* Corrects inability to style clickable \`input\` types in iOS */
  -webkit-appearance: none;
     -moz-appearance: none;
          appearance: none;
  transition: background-color var(--motion-productive-medium) var(--motion-timing-transition);
  margin: 0 var(--space-8);
  position: relative;
  height: var(--toggle-height);
  width: var(--toggle-width);
  cursor: pointer;
  border-radius: 100px !important;
}
.toggle_845c4efff6:focus-visible, .toggle_845c4efff6.focus-visible_b84f1b695f {
  outline: none;
  z-index: 11;
  border-radius: 4px;
  box-shadow: 0 0 0 3px hsla(209, 100%, 50%, 0.5), 0 0 0 1px var(--primary-hover-color) inset;
}
.toggle_845c4efff6:focus:not(.focus-visible_b84f1b695f) {
  outline: none;
}
.toggle_845c4efff6::after {
  background-color: var(--primary-background-color);
  content: " ";
  position: absolute;
  width: var(--circle-size);
  height: var(--circle-size);
  border-radius: 50%;
  top: calc(50% - 9px);
  transition: inset-inline-start var(--motion-productive-medium) var(--motion-timing-transition);
}
.toggle_845c4efff6.selected_123d2dbc35 {
  background-color: var(--primary-color);
}
.toggle_845c4efff6.selected_123d2dbc35::after {
  inset-inline-start: 20px;
}
.toggle_845c4efff6.notSelected_4dbc5243f3 {
  background-color: var(--ui-border-color);
}
.toggle_845c4efff6.notSelected_4dbc5243f3::after {
  inset-inline-start: 3px;
}
.toggle_845c4efff6.disabled_31e9d3b5ee {
  opacity: var(--disabled-component-opacity);
  cursor: not-allowed;
}
.toggle_845c4efff6.medium_277940c17b {
  --toggle-width: 41px;
  --toggle-height: 24px;
}
.toggle_845c4efff6.medium_277940c17b::after {
  --circle-size: 18px;
}
.toggle_845c4efff6.small_091049cce2 {
  --toggle-width: 28px;
  --toggle-height: 16px;
}
.toggle_845c4efff6.small_091049cce2::after {
  --circle-size: 12px;
  top: calc(50% - 6px);
  inset-inline-start: 14px;
}
.toggle_845c4efff6.small_091049cce2.notSelected_4dbc5243f3::after {
  inset-inline-start: 2px;
}
.toggle_845c4efff6.noSpacing_f16f588932 {
  margin: 0;
}`);var T5=function(e){var r=e.areLabelsHidden,o=e.checked,i=e.onOverrideText,c=e.className,s=e.selectedClassName,d=e.disabled,f=e.size,v=f===void 0?"medium":f;return x.createElement(x.Fragment,null,r?null:x.createElement(qh,{disabled:d},e.offOverrideText),x.createElement("div",{className:ue(Ba.toggle,dn(Ba,v),c,pe(pe(pe(pe({},ue(Ba.selected,s),o),Ba.notSelected,!o),Ba.disabled,d),Ba.noSpacing,r)),"aria-hidden":"true"}),r?null:x.createElement(qh,{disabled:d},i))},zd={toggleInput:"toggleInput_c78c043618",toggleFocusTarget:"toggleFocusTarget_b84f1b695f",wrapper:"wrapper_d47358ae7c"};(function(e){var r="s_id-63f3aa95b3fd_4_0_12";if(typeof document<"u"){var o=document.head||document.getElementsByTagName("head")[0];if(o.querySelector("#"+r))return;var i=document.createElement("style");i.id=r,o.firstChild?o.insertBefore(i,o.firstChild):o.appendChild(i),i.appendChild(document.createTextNode(e))}else globalThis.injectedStyles&&(globalThis.injectedStyles[r]=e)})(`/* stylelint-disable */
/* stylelint-enable */
.toggleInput_c78c043618:focus-visible, .toggleInput_c78c043618.focus-visible_40a5abe08f { /* stylelint-disable-line selector-class-pattern */ }
.toggleInput_c78c043618:focus-visible ~ .toggleFocusTarget_b84f1b695f, .toggleInput_c78c043618.focus-visible_40a5abe08f ~ .toggleFocusTarget_b84f1b695f {
  outline: none;
  z-index: 11;
  border-radius: 4px;
  box-shadow: 0 0 0 3px hsla(209, 100%, 50%, 0.5), 0 0 0 1px var(--primary-hover-color) inset;
}
.wrapper_d47358ae7c {
  display: flex;
  align-items: center;
}`);var I1=p.forwardRef((function(e,r){var o=e.id,i=e.className,c=e.toggleSelectedClassName,s=e.isDefaultSelected,d=s===void 0||s,f=e.isSelected,v=e.onChange,h=v===void 0?Qt:v,g=e.value,b=e.name,_=e.disabled,C=e["aria-label"],T=e["aria-controls"],E=e.areLabelsHidden,w=E!==void 0&&E,O=e.onOverrideText,P=O===void 0?"On":O,A=e.offOverrideText,j=A===void 0?"Off":A,N=e.size,D=N===void 0?"medium":N,J=e["data-testid"],B=ue(zd.wrapper),Q=ue(zd.toggleInput);return x.createElement(S5,{defaultChecked:d,checked:f,id:o,wrapperClassName:B,onChange:h,value:g,name:b,disabled:_,"aria-label":C,"aria-controls":T,inputClassName:Q,ref:r,"data-testid":J||Ye(Ge.TOGGLE),"data-vibe":Wn.TOGGLE},x.createElement(T5,{areLabelsHidden:w,offOverrideText:j,onOverrideText:P,disabled:_,className:ue(i,zd.toggleFocusTarget),selectedClassName:c,size:D}))})),Gl=function(e){var r=e.size,o=Dr(e,["size"]);return p.createElement("svg",Object.assign({viewBox:"0 0 20 20",fill:"currentColor",width:r||"20",height:r||"20"},o),p.createElement("path",{d:"M6.331 5.27a.75.75 0 0 0-1.06 1.06L8.94 10l-3.67 3.668a.75.75 0 1 0 1.06 1.06L10 11.06l3.668 3.669a.75.75 0 0 0 1.06-1.06l-3.668-3.67 3.67-3.669a.75.75 0 0 0-1.061-1.06L10 8.939l-3.669-3.67Z"}))};Gl.displayName="CloseSmall";var Xi={link:"link_751595d97f","focus-visible":"focus-visible_b84f1b695f",colorOnPrimary:"colorOnPrimary_0d5b94c53f",colorOnInverted:"colorOnInverted_22935bb3f3",text:"text_140a24ca65",inlineText:"inlineText_a1722959f9",inheritFontSize:"inheritFontSize_dd8dd7ee5e",iconStart:"iconStart_56d5004d2e",iconEnd:"iconEnd_9b706e4713"};(function(e){var r="s_id-f634b8f1d921_4_0_12";if(typeof document<"u"){var o=document.head||document.getElementsByTagName("head")[0];if(o.querySelector("#"+r))return;var i=document.createElement("style");i.id=r,o.firstChild?o.insertBefore(i,o.firstChild):o.appendChild(i),i.appendChild(document.createTextNode(e))}else globalThis.injectedStyles&&(globalThis.injectedStyles[r]=e)})(`/* stylelint-disable */
/* stylelint-enable */
.link_751595d97f {
  display: flex;
  align-items: center;
  color: var(--link-color);
  font: var(--font-text2-normal);
  -webkit-font-smoothing: var(--font-smoothing-webkit);
  -moz-osx-font-smoothing: var(--font-smoothing-moz);
  text-decoration: none;
  writing-mode: horizontal-tb;
}
.link_751595d97f:focus-visible, .link_751595d97f.focus-visible_b84f1b695f {
  outline: none;
  z-index: 11;
  border-radius: 4px;
  box-shadow: 0 0 0 3px hsla(209, 100%, 50%, 0.5), 0 0 0 1px var(--primary-hover-color) inset;
}
.link_751595d97f:focus:not(.focus-visible_b84f1b695f) {
  outline: none;
}
.link_751595d97f.colorOnPrimary_0d5b94c53f {
  color: var(--text-color-on-primary);
}
.link_751595d97f.colorOnInverted_22935bb3f3 {
  color: var(--text-color-on-inverted);
}
.link_751595d97f:hover .text_140a24ca65 {
  text-decoration: underline;
  color: inherit;
}
.link_751595d97f.inlineText_a1722959f9 {
  display: inline-flex;
  align-items: unset;
}
.link_751595d97f.inheritFontSize_dd8dd7ee5e {
  font-size: inherit;
  line-height: inherit;
}
.iconStart_56d5004d2e {
  line-height: 24px;
  margin-inline-end: var(--space-4);
}
.iconEnd_9b706e4713 {
  line-height: 24px;
  margin-inline-start: var(--space-4);
}`);var I5=p.forwardRef((function(e,r){var o=e.className,i=e.textClassName,c=e.href,s=c===void 0?"":c,d=e.text,f=d===void 0?"":d,v=e.rel,h=v===void 0?"noreferrer":v,g=e.onClick,b=g===void 0?pn:g,_=e.target,C=_===void 0?"_blank":_,T=e["aria-label"],E=T===void 0?"":T,w=e.color,O=w===void 0?"primary":w,P=e["aria-describedby"],A=P===void 0?"":P,j=e.icon,N=j===void 0?"":j,D=e.iconPosition,J=e.id,B=J===void 0?"":J,Q=e["aria-labelledby"],K=Q===void 0?"":Q,z=e.disableNavigation,re=z!==void 0&&z,F=e.inheritFontSize,H=F!==void 0&&F,fe=e.inlineText,ne=fe!==void 0&&fe,ee=e.style,I=e["data-testid"],$=(D===void 0?"start":D)==="start",q=p.useCallback((function(S){re&&S.preventDefault(),b&&b(S)}),[re,b]);return x.createElement("a",{"data-testid":I||Ye(Ge.LINK,B),"data-vibe":Wn.LINK,id:B,href:s,rel:h,ref:r,onClick:q,target:C,style:ee,className:ue(Xi.link,o,dn(Xi,Kn("color-"+O)),pe(pe({},Xi.inheritFontSize,H),Xi.inlineText,ne)),"aria-label":E,"aria-describedby":A,"aria-labelledby":K},Xh($,N,ue(Xi.iconStart)),x.createElement("span",{className:ue(Xi.text,i)},f),Xh(!$,N,ue(Xi.iconEnd)))}));function Xh(e,r,o){if(e)return x.createElement(ct,{className:o,icon:r,type:"font"})}function O1(e,r){var o={};for(var i in e)Object.prototype.hasOwnProperty.call(e,i)&&0>r.indexOf(i)&&(o[i]=e[i]);if(e!=null&&typeof Object.getOwnPropertySymbols=="function"){var c=0;for(i=Object.getOwnPropertySymbols(e);i.length>c;c++)0>r.indexOf(i[c])&&Object.prototype.propertyIsEnumerable.call(e,i[c])&&(o[i[c]]=e[i[c]])}return o}var N1=p.forwardRef((function(e,r){var o=e.text,i=O1(e,["text"]);return x.createElement(Pr,Object.assign({ref:r,size:"small",kind:"secondary",color:"inverted"},i),o)})),O5={attentionBoxLink:"attentionBoxLink_d08a583497"};(function(e){var r="s_id-f7cefb69d475_4_0_11";if(typeof document<"u"){var o=document.head||document.getElementsByTagName("head")[0];if(o.querySelector("#"+r))return;var i=document.createElement("style");i.id=r,o.firstChild?o.insertBefore(i,o.firstChild):o.appendChild(i),i.appendChild(document.createTextNode(e))}else globalThis.injectedStyles&&(globalThis.injectedStyles[r]=e)})(`a.attentionBoxLink_d08a583497 {
  color: var(--primary-text-color);
  text-decoration: underline;
}`);var A1=p.forwardRef((function(e,r){var o=e.target,i=e.className,c=O1(e,["target","className"]);return x.createElement(I5,Object.assign({ref:r,target:o,className:ue(O5.attentionBoxLink,i)},c))})),N5={closeButton:"closeButton_1b96ba5298"};(function(e){var r="s_id-979f8aeb619b_4_0_11";if(typeof document<"u"){var o=document.head||document.getElementsByTagName("head")[0];if(o.querySelector("#"+r))return;var i=document.createElement("style");i.id=r,o.firstChild?o.insertBefore(i,o.firstChild):o.appendChild(i),i.appendChild(document.createTextNode(e))}else globalThis.injectedStyles&&(globalThis.injectedStyles[r]=e)})(`.closeButton_1b96ba5298 {
  flex-shrink: 0;
}
.closeButton_1b96ba5298:hover {
  background-color: var(--primary-background-hover-color);
}`);var L1=function(e){var r=e.onClose,o=e.closeButtonAriaLabel;return x.createElement(Yr,{icon:Gl,size:"xs",kind:"tertiary",onClick:r,"aria-label":o===void 0?"Close":o,hideTooltip:!0,className:ue(N5.closeButton,e.className)})},A5={icon:"icon_9d456b059d"};(function(e){var r="s_id-55a80ba34ba3_4_0_11";if(typeof document<"u"){var o=document.head||document.getElementsByTagName("head")[0];if(o.querySelector("#"+r))return;var i=document.createElement("style");i.id=r,o.firstChild?o.insertBefore(i,o.firstChild):o.appendChild(i),i.appendChild(document.createTextNode(e))}else globalThis.injectedStyles&&(globalThis.injectedStyles[r]=e)})(`.icon_9d456b059d {
  color: var(--primary-text-color);
  flex-shrink: 0;
}`);var R1=function(e){var r=e.icon,o=e.iconType;return x.createElement(ct,{icon:r,type:o===void 0?"svg":o,size:20,className:ue(A5.icon,e.className)})},uo={container:"container_605ca35f51",icon:"icon_0dd682dae2",title:"title_730044930d",text:"text_7d0f15d157",actions:"actions_20aada25f4",closeButton:"closeButton_d967c853bf",hasIcon:"hasIcon_401fc32a1b",hasCloseButton:"hasCloseButton_81751fd878",hasTitle:"hasTitle_0b2f7d41f3"};(function(e){var r="s_id-d1aa0b2532e6_4_0_11";if(typeof document<"u"){var o=document.head||document.getElementsByTagName("head")[0];if(o.querySelector("#"+r))return;var i=document.createElement("style");i.id=r,o.firstChild?o.insertBefore(i,o.firstChild):o.appendChild(i),i.appendChild(document.createTextNode(e))}else globalThis.injectedStyles&&(globalThis.injectedStyles[r]=e)})(`.container_605ca35f51 {
  --grid-columns: auto 1fr auto;
  display: grid;
  gap: var(--space-4);
  width: 100%;
  grid-template-columns: var(--grid-columns);
}
.container_605ca35f51 .icon_0dd682dae2 {
  grid-column: 1;
  grid-row: 1;
  align-self: center;
}
.container_605ca35f51 .title_730044930d {
  grid-row: 1;
  grid-column: 2;
  align-self: center;
}
.container_605ca35f51 .text_7d0f15d157,
.container_605ca35f51 .actions_20aada25f4 {
  grid-column: 2/-1;
}
.container_605ca35f51 .text_7d0f15d157 {
  grid-row: 2;
  min-width: 0;
  margin-inline-end: var(--space-8);
}
.container_605ca35f51 .closeButton_d967c853bf {
  grid-row: 1;
  grid-column: 3;
  align-self: start;
}
.container_605ca35f51 .actions_20aada25f4 {
  grid-row: 3;
  margin-block-start: var(--space-8);
}
.container_605ca35f51:not(.hasIcon_401fc32a1b) {
  --grid-columns: 1fr auto;
}
.container_605ca35f51:not(.hasIcon_401fc32a1b):not(.hasCloseButton_81751fd878) {
  --grid-columns: 1fr;
}
.container_605ca35f51:not(.hasIcon_401fc32a1b) .title_730044930d {
  grid-column: 1;
}
.container_605ca35f51:not(.hasIcon_401fc32a1b) .text_7d0f15d157,
.container_605ca35f51:not(.hasIcon_401fc32a1b) .actions_20aada25f4 {
  grid-column: 1/-1;
}
.container_605ca35f51:not(.hasIcon_401fc32a1b) .closeButton_d967c853bf {
  grid-column: 2;
}
.container_605ca35f51:not(.hasCloseButton_81751fd878) {
  --grid-columns: auto 1fr;
}
.container_605ca35f51:not(.hasTitle_0b2f7d41f3) .icon_0dd682dae2 {
  align-self: start;
}
.container_605ca35f51:not(.hasTitle_0b2f7d41f3) .text_7d0f15d157 {
  grid-row: 1;
  grid-column-end: -2;
}
.container_605ca35f51:not(.hasTitle_0b2f7d41f3) .closeButton_d967c853bf {
  margin-block-start: -1px;
}
.container_605ca35f51:not(.hasTitle_0b2f7d41f3) .actions_20aada25f4 {
  grid-row: 2;
}`);var L5=function(e){var r=e.title,o=e.icon,i=e.iconType,c=e.onClose,s=e.closeButtonAriaLabel,d=s===void 0?"Close":s,f=e.action,v=e.link,h=e.content,g=f||v;return x.createElement("div",{className:ue(uo.container,pe(pe(pe(pe({},uo.hasIcon,!!o),uo.hasTitle,!!r),uo.hasActions,g),uo.hasCloseButton,!!c))},o&&x.createElement(R1,{icon:o,iconType:i,className:uo.icon}),r&&x.createElement(Vt,{type:"text1",weight:"medium",className:uo.title},r),!!c&&x.createElement(L1,{onClose:c,closeButtonAriaLabel:d,className:uo.closeButton}),x.createElement(Vt,{type:"text2",className:uo.text,ellipsis:!1,element:typeof h=="string"?"p":void 0},h),g&&x.createElement(St,{gap:"medium",className:uo.actions},v&&x.createElement(A1,Object.assign({},v,{inlineText:!1})),f&&x.createElement(N1,Object.assign({},f))))},qc={container:"container_9bdf10f0fd",mainContentGroup:"mainContentGroup_ca9474c620",leadingIcon:"leadingIcon_6c1d5aba1b",actionsGroup:"actionsGroup_d4fbfbf09d"};(function(e){var r="s_id-2f71fab0a877_4_0_11";if(typeof document<"u"){var o=document.head||document.getElementsByTagName("head")[0];if(o.querySelector("#"+r))return;var i=document.createElement("style");i.id=r,o.firstChild?o.insertBefore(i,o.firstChild):o.appendChild(i),i.appendChild(document.createTextNode(e))}else globalThis.injectedStyles&&(globalThis.injectedStyles[r]=e)})(`.container_9bdf10f0fd {
  gap: var(--space-32);
}

.mainContentGroup_ca9474c620 {
  min-width: 0;
}

.leadingIcon_6c1d5aba1b {
  align-self: flex-start;
}

.actionsGroup_d4fbfbf09d {
  gap: var(--space-12);
}`);var R5=function(e){var r=e.icon,o=e.onClose,i=e.closeButtonAriaLabel,c=i===void 0?"Close":i,s=e.action,d=e.link,f=e.content,v=!(!s&&!d);return x.createElement(St,{align:"center",className:qc.container},x.createElement(St,{gap:"xs",flex:"1",className:qc.mainContentGroup},r&&x.createElement(R1,{icon:r,iconType:e.iconType,className:qc.leadingIcon}),x.createElement(Vt,{type:"text2",element:typeof f=="string"?"p":void 0,ellipsis:!0},f)),(v||!!o)&&x.createElement(St,{className:qc.actionsGroup},d&&x.createElement(A1,Object.assign({},d,{inlineText:!1})),s&&x.createElement(N1,Object.assign({},s)),!!o&&x.createElement(L1,{onClose:o,closeButtonAriaLabel:c})))},P1=function(e){var r=e.size,o=Dr(e,["size"]);return p.createElement("svg",Object.assign({viewBox:"0 0 20 20",fill:"currentColor",width:r||"20",height:r||"20"},o),p.createElement("path",{d:"M4.5559 4.55593C5.99976 3.11206 7.95806 2.3009 10 2.3009C12.0419 2.3009 14.0002 3.11206 15.4441 4.55593C16.888 5.99979 17.6991 7.9581 17.6991 10C17.6991 12.042 16.888 14.0003 15.4441 15.4441C14.0002 16.888 12.0419 17.6992 10 17.6992C7.95806 17.6992 5.99976 16.888 4.5559 15.4441C3.11203 14.0003 2.30087 12.042 2.30087 10C2.30087 7.9581 3.11203 5.99979 4.5559 4.55593ZM10 3.8009C8.35589 3.8009 6.77912 4.45402 5.61656 5.61659C4.45399 6.77915 3.80087 8.35592 3.80087 10C3.80087 11.6441 4.45399 13.2209 5.61656 14.3835C6.77912 15.546 8.35589 16.1992 10 16.1992C11.6441 16.1992 13.2209 15.546 14.3834 14.3835C15.546 13.2209 16.1991 11.6441 16.1991 10C16.1991 8.35592 15.546 6.77915 14.3834 5.61659C13.2209 4.45402 11.6441 3.8009 10 3.8009ZM10 9.25006C10.4142 9.25006 10.75 9.58585 10.75 10.0001V13.4746C10.75 13.8888 10.4142 14.2246 10 14.2246C9.58579 14.2246 9.25 13.8888 9.25 13.4746V10.0001C9.25 9.58585 9.58579 9.25006 10 9.25006ZM9.54135 6.21669C9.7058 6.10681 9.89914 6.04816 10.0969 6.04816C10.3621 6.04816 10.6165 6.15351 10.804 6.34105C10.9916 6.52859 11.0969 6.78294 11.0969 7.04816C11.0969 7.24593 11.0383 7.43927 10.9284 7.60373C10.8185 7.76818 10.6623 7.89635 10.4796 7.97204C10.2969 8.04772 10.0958 8.06753 9.90183 8.02894C9.70786 7.99036 9.52967 7.89512 9.38982 7.75526C9.24996 7.61541 9.15472 7.43722 9.11614 7.24325C9.07755 7.04927 9.09736 6.8482 9.17304 6.66547C9.24873 6.48275 9.3769 6.32657 9.54135 6.21669Z",fill:"currentColor",fillRule:"evenodd",clipRule:"evenodd"}))};P1.displayName="Info";var M1=function(e){var r=e.size,o=Dr(e,["size"]);return p.createElement("svg",Object.assign({viewBox:"0 0 20 20",fill:"currentColor",width:r||"20",height:r||"20"},o),p.createElement("path",{d:"M10 2.10596C9.661 2.10596 9.32868 2.20028 9.04023 2.37836C8.75177 2.55645 8.51855 2.81128 8.36665 3.11435L8.36633 3.11498L2.44277 14.9621L2.44269 14.9623C2.30353 15.2407 2.23784 15.5502 2.25185 15.8612C2.26586 16.1721 2.3591 16.4744 2.52272 16.7392C2.68635 17.0041 2.91493 17.2227 3.18678 17.3744C3.45863 17.5261 3.76473 17.6058 4.07604 17.606H4.07644H15.9236H15.924C16.2353 17.6058 16.5414 17.5261 16.8132 17.3744C17.0851 17.2227 17.3137 17.0041 17.4773 16.7392C17.6409 16.4744 17.7341 16.1721 17.7481 15.8612C17.7622 15.5502 17.6965 15.2407 17.5573 14.9623L17.5572 14.9621L11.6337 3.11498L11.6333 3.11435C11.4815 2.81128 11.2482 2.55645 10.9598 2.37836C10.6713 2.20028 10.339 2.10596 10 2.10596ZM9.82821 3.65471C9.87984 3.62284 9.93932 3.60596 10 3.60596C10.0607 3.60596 10.1202 3.62284 10.1718 3.65471C10.2233 3.68654 10.265 3.73207 10.2922 3.78622L10.2923 3.78645L16.2155 15.6328L16.2156 15.6329C16.2404 15.6827 16.2522 15.7381 16.2497 15.7937C16.2472 15.8493 16.2305 15.9034 16.2012 15.9508C16.1719 15.9982 16.131 16.0374 16.0823 16.0645C16.0337 16.0917 15.9789 16.1059 15.9232 16.106H4.07684C4.02112 16.1059 3.96633 16.0917 3.91767 16.0645C3.86901 16.0374 3.8281 15.9982 3.79881 15.9508C3.76953 15.9034 3.75284 15.8493 3.75033 15.7937C3.74783 15.7381 3.75956 15.6827 3.78441 15.6329L3.78449 15.6328L9.70765 3.78645L9.70777 3.7862C9.73496 3.73206 9.77666 3.68654 9.82821 3.65471ZM10 6.95135C10.4142 6.95135 10.75 7.28714 10.75 7.70135V10.9324C10.75 11.3466 10.4142 11.6824 10 11.6824C9.58579 11.6824 9.25 11.3466 9.25 10.9324V7.70135C9.25 7.28714 9.58579 6.95135 10 6.95135ZM9.2303 13.3937C9.43444 13.1896 9.7113 13.0749 9.99999 13.0749C10.2887 13.0749 10.5655 13.1896 10.7697 13.3937C10.9738 13.5979 11.0885 13.8747 11.0885 14.1634C11.0885 14.4521 10.9738 14.729 10.7697 14.9331C10.5655 15.1372 10.2887 15.2519 9.99999 15.2519C9.7113 15.2519 9.43444 15.1372 9.2303 14.9331C9.02617 14.729 8.91149 14.4521 8.91149 14.1634C8.91149 13.8747 9.02617 13.5979 9.2303 13.3937ZM9.99999 14.1749C10.003 14.1749 10.006 14.1737 10.0081 14.1715C10.0103 14.1694 10.0115 14.1665 10.0115 14.1634C10.0115 14.1604 10.0103 14.1574 10.0081 14.1553C10.006 14.1531 10.003 14.1519 9.99999 14.1519C9.99695 14.1519 9.99402 14.1531 9.99187 14.1553C9.98971 14.1574 9.9885 14.1604 9.9885 14.1634C9.9885 14.1665 9.98971 14.1694 9.99187 14.1715C9.99402 14.1737 9.99695 14.1749 9.99999 14.1749Z",fill:"currentColor",fillRule:"evenodd",clipRule:"evenodd"}))};M1.displayName="Alert";var D1=function(e){var r=e.size,o=Dr(e,["size"]);return p.createElement("svg",Object.assign({viewBox:"0 0 20 20",fill:"currentColor",width:r||"20",height:r||"20"},o),p.createElement("path",{d:"M10 10.977c-.414 0-.75-.355-.75-.793V6.369c0-.438.336-.792.75-.792s.75.354.75.792v3.815c0 .438-.336.793-.75.793Zm0 3.1a1 1 0 1 0 0-2.002 1 1 0 0 0 0 2.002Z"}),p.createElement("path",{d:"M15.638 15.636A7.97 7.97 0 1 1 4.366 4.364a7.97 7.97 0 0 1 11.272 11.272Zm-5.636.835a6.471 6.471 0 1 0 0-12.942 6.471 6.471 0 0 0 0 12.942Z",fillRule:"evenodd",clipRule:"evenodd"}))};D1.displayName="Warning";var B1=function(e){var r=e.size,o=Dr(e,["size"]);return p.createElement("svg",Object.assign({viewBox:"0 0 20 20",fill:"currentColor",width:r||"20",height:r||"20"},o),p.createElement("path",{d:"M11.234 3.016a1.379 1.379 0 0 0-2.47 0l-1.78 3.61-3.99.584h-.003a1.376 1.376 0 0 0-.754 2.348v.001l2.878 2.813-.68 3.97v.001a1.376 1.376 0 0 0 2.005 1.45L10 15.921l3.549 1.866a1.377 1.377 0 0 0 2.005-1.45v-.001l-.68-3.97 2.882-2.81v-.001a1.377 1.377 0 0 0-.753-2.348l-3.989-.58-1.78-3.61Zm-1.235.888L8.3 7.35a1.378 1.378 0 0 1-1.034.752l-3.803.557 2.747 2.685a1.376 1.376 0 0 1 .395 1.22l-.649 3.79 3.404-1.79a1.377 1.377 0 0 1 1.28 0l3.395 1.785-.65-3.79v-.002a1.374 1.374 0 0 1 .396-1.218l2.751-2.683-3.796-.554a1.382 1.382 0 0 1-1.037-.752L10 3.904Z",fillRule:"evenodd",clipRule:"evenodd"}))};B1.displayName="Favorite";var P5={primary:P1,positive:vs,negative:M1,warning:D1,neutral:B1},M5=function(e,r){return e===!1?null:e||P5[r||"primary"]},$d={attention:"attention_927494c933",animate:"animate_73a657efa6",attentionBoxAnimation:"attentionBoxAnimation_1c6a45e2fc",primary:"primary_2258ded9e1",positive:"positive_322aacbe34",negative:"negative_dfe6d8b879",warning:"warning_5e572a6d07",neutral:"neutral_2586928912"};(function(e){var r="s_id-4a6eadcbcb7d_4_0_11";if(typeof document<"u"){var o=document.head||document.getElementsByTagName("head")[0];if(o.querySelector("#"+r))return;var i=document.createElement("style");i.id=r,o.firstChild?o.insertBefore(i,o.firstChild):o.appendChild(i),i.appendChild(document.createTextNode(e))}else globalThis.injectedStyles&&(globalThis.injectedStyles[r]=e)})(`@keyframes attentionBoxAnimation_1c6a45e2fc {
  0% {
    opacity: 0;
    transform: translateY(-10px);
  }
  50% {
    opacity: 1;
  }
  100% {
    opacity: 1;
    transform: translateY(0);
  }
}
.attention_927494c933 {
  width: 100%;
  border-radius: var(--border-radius-medium);
  padding: var(--space-12) var(--space-16);
  position: relative;
  overflow: hidden;
}
.attention_927494c933.animate_73a657efa6 {
  animation: attentionBoxAnimation_1c6a45e2fc 200ms var(--motion-timing-transition);
}
.attention_927494c933.primary_2258ded9e1 {
  background-color: var(--primary-selected-color);
}
.attention_927494c933.positive_322aacbe34 {
  background-color: var(--positive-color-selected);
}
.attention_927494c933.negative_dfe6d8b879 {
  background-color: var(--negative-color-selected);
}
.attention_927494c933.warning_5e572a6d07 {
  background-color: var(--warning-color-selected);
}
.attention_927494c933.neutral_2586928912 {
  background-color: var(--allgrey-background-color);
}`);var D5=p.forwardRef((function(e,r){var o=e.compact,i=o!==void 0&&o,c=e.title,s=e.animate,d=s===void 0||s,f=e.iconType,v=f===void 0?"svg":f,h=e.type,g=h===void 0?"primary":h,b=e.children,_=e.text,C=e.action,T=e.link,E=e.id,w=e.onClose,O=e.closeButtonAriaLabel,P=e.className,A=e["data-testid"],j=g==="negative"?"alert":"status",N=M5(e.icon,g),D=b||_,J=ue($d.attention,$d[g],pe({},$d.animate,d),P),B={onClose:w,closeButtonAriaLabel:O,action:C,link:T,icon:N,iconType:v,content:D};return x.createElement("div",{ref:r,className:J,role:j,id:E,"data-testid":A||Ye(Ge.ATTENTION_BOX,E),"data-vibe":Wn.ATTENTION_BOX},i?x.createElement(R5,Object.assign({},B)):x.createElement(L5,Object.assign({title:c},B)))}));function B5(e,r){var o={};for(var i in e)Object.prototype.hasOwnProperty.call(e,i)&&0>r.indexOf(i)&&(o[i]=e[i]);if(e!=null&&typeof Object.getOwnPropertySymbols=="function"){var c=0;for(i=Object.getOwnPropertySymbols(e);i.length>c;c++)0>r.indexOf(i[c])&&Object.prototype.propertyIsEnumerable.call(e,i[c])&&(o[i[c]]=e[i[c]])}return o}var j5={badgeLarge:"badgeLarge_1b3b98e16f",badgeMedium:"badgeMedium_28eda63ef5",badgeSmall:"badgeSmall_d367004afb",badgeXs:"badgeXs_89fb75d349"};(function(e){var r="s_id-e545a08d61b0_4_0_16";if(typeof document<"u"){var o=document.head||document.getElementsByTagName("head")[0];if(o.querySelector("#"+r))return;var i=document.createElement("style");i.id=r,o.firstChild?o.insertBefore(i,o.firstChild):o.appendChild(i),i.appendChild(document.createTextNode(e))}else globalThis.injectedStyles&&(globalThis.injectedStyles[r]=e)})(`.badgeLarge_1b3b98e16f {
  height: 19px;
  width: 19px;
}

.badgeMedium_28eda63ef5 {
  height: 13px;
  width: 13px;
}

.badgeSmall_d367004afb,
.badgeXs_89fb75d349 {
  height: 10px;
  width: 10px;
}`);var of=p.forwardRef((function(e,r){var o=e.children,i=e.isClickable,c=e.clickableProps;return i===void 0||i?x.createElement(us,Object.assign({},c===void 0?{}:c,{ref:r}),o):x.createElement(x.Fragment,null,o)})),Xc=function(e){var r=e.src,o=e.icon,i=e.tabIndex,c=i===void 0?0:i,s=e.className,d=e.size,f=d===void 0?"large":d,v=e.id,h=e.onClick,g=e["data-testid"],b=B5(e,["src","icon","tabIndex","className","size","id","onClick","data-testid"]),_=ue(dn(j5,Kn("badge--"+f)),s),C=g||Ye(Ge.AVATAR_BADGE,v),T=c===-1&&!!h;if(o)return T?x.createElement(of,{isClickable:!0,clickableProps:{onClick:h,tabIndex:c}},x.createElement(ct,Object.assign({icon:o,className:_},b,{"data-testid":C}))):x.createElement(ct,Object.assign({icon:o,className:_,tabindex:c},b,{"data-testid":C}));var E=x.createElement(V0,Object.assign({src:r,className:_},b,{"data-testid":C}));return r?T?x.createElement(of,{isClickable:!0,clickableProps:{onClick:h,tabIndex:c}},E):E:null},Yh={contentImg:"contentImg_f333c38d8f",contentText:"contentText_b3056a86bf",contentTextLarge:"contentTextLarge_8f30d1e480",contentTextMedium:"contentTextMedium_dc6d4a364a",contentTextSmall:"contentTextSmall_e04c59ce2b",contentTextXs:"contentTextXs_2d7cc360b1",contentIconLarge:"contentIconLarge_03fd1425c8",contentIconMedium:"contentIconMedium_4bde10998a",contentIconSmall:"contentIconSmall_b0ad992c16"};(function(e){var r="s_id-96188bc3d932_4_0_16";if(typeof document<"u"){var o=document.head||document.getElementsByTagName("head")[0];if(o.querySelector("#"+r))return;var i=document.createElement("style");i.id=r,o.firstChild?o.insertBefore(i,o.firstChild):o.appendChild(i),i.appendChild(document.createTextNode(e))}else globalThis.injectedStyles&&(globalThis.injectedStyles[r]=e)})(`/* stylelint-disable */
/* stylelint-enable */
.contentImg_f333c38d8f {
  -o-object-fit: cover;
     object-fit: cover;
  width: 100%;
  height: 100%;
}
.contentText_b3056a86bf {
  font-family: var(--font-family);
  font-weight: 400;
  line-height: 21px;
  letter-spacing: -0.5px;
  display: flex;
  justify-content: center;
  align-items: center;
  width: 100%;
  height: 100%;
}
.contentTextLarge_8f30d1e480 {
  font: var(--font-h3-normal);
  letter-spacing: var(--letter-spacing-h3-normal);
  -webkit-font-smoothing: var(--font-smoothing-webkit);
  -moz-osx-font-smoothing: var(--font-smoothing-moz);
  font-family: var(--font-family) !important;
}
.contentTextMedium_dc6d4a364a {
  font: var(--font-text1-normal);
  margin-top: 1px;
}
.contentTextSmall_e04c59ce2b {
  margin-top: 1px;
  font-size: 12px;
}
.contentTextXs_2d7cc360b1 {
  margin-top: 1px;
  font: var(--font-text3-normal);
}
.contentIconLarge_03fd1425c8 {
  height: 28px;
  width: 28px;
}
.contentIconMedium_4bde10998a {
  height: 18px;
  width: 18px;
}
.contentIconSmall_b0ad992c16 {
  height: 12px;
  width: 12px;
}`);var F5=function(e){var r=e.type,o=r===void 0?"text":r,i=e.src,c=e.icon,s=e.text,d=e["aria-label"],f=e.role,v=e.size,h=v===void 0?"large":v,g=e.textClassName,b=g===void 0?"":g,_=e.id,C=e["data-testid"],T=ue(dn(Yh,Kn("content_"+o)),dn(Yh,Kn("content_"+o+"--"+h)));switch(o){case"img":return x.createElement("img",{role:f,alt:d,src:i,className:T,id:_,"data-testid":C||Ye(Ge.AVATAR_CONTENT,_)});case"icon":return x.createElement(ct,{icon:c,"aria-label":d,className:T,"aria-hidden":!1,id:_,"data-testid":C||Ye(Ge.AVATAR_CONTENT,_)});case"text":return x.createElement("span",{"aria-label":d,role:f,className:ue(T,b),id:_,"data-testid":C||Ye(Ge.AVATAR_CONTENT,_)},s);default:return null}},Nt={avatar:"avatar_85e63c71f0",large:"large_3f2c8c861a",medium:"medium_4882b97f70",small:"small_03fd1425c8",xs:"xs_ea0ee99f0b",clickableWrapper:"clickableWrapper_c18b777b5a",circle:"circle_741cc5c2e3","focus-visible":"focus-visible_f7dbf32f6d",circleImg:"circleImg_20b4f1a53d",circleText:"circleText_2dce45ff20",disabled:"disabled_ea9e9fe774",square:"square_b8592b3d35",withoutBorder:"withoutBorder_440a54ef83",badges:"badges_682c27094b",badge:"badge_6840621047",badgeTopLeft:"badgeTopLeft_81fe50c205",badgeTopRight:"badgeTopRight_4d3fb5ba49",badgeBottomLeft:"badgeBottomLeft_b3eee7d031",badgeBottomRight:"badgeBottomRight_34972e01e4"};(function(e){var r="s_id-4487266934ef_4_0_16";if(typeof document<"u"){var o=document.head||document.getElementsByTagName("head")[0];if(o.querySelector("#"+r))return;var i=document.createElement("style");i.id=r,o.firstChild?o.insertBefore(i,o.firstChild):o.appendChild(i),i.appendChild(document.createTextNode(e))}else globalThis.injectedStyles&&(globalThis.injectedStyles[r]=e)})(`/* stylelint-disable */
/* stylelint-enable */
.avatar_85e63c71f0 {
  position: relative;
}
.large_3f2c8c861a {
  height: 50px;
  width: 50px;
}
.medium_4882b97f70 {
  height: 32px;
  width: 32px;
}
.small_03fd1425c8 {
  height: 28px;
  width: 28px;
}
.xs_ea0ee99f0b {
  height: 20px;
  width: 20px;
}
.clickableWrapper_c18b777b5a {
  height: 100%;
  width: 100%;
}
.circle_741cc5c2e3 {
  height: 100%;
  width: 100%;
  position: relative;
  border: 1px solid;
  border-radius: 50%;
  overflow: hidden;
  display: flex;
  justify-content: center;
  align-items: center;
  color: var(--text-color-on-primary);
}
.circle_741cc5c2e3:focus {
  outline: none;
}
.circle_741cc5c2e3:focus:focus-visible, .circle_741cc5c2e3:focus.focus-visible_f7dbf32f6d {
  outline: none;
  z-index: 11;
  border-radius: 50%;
  box-shadow: 0 0 0 3px hsla(209, 100%, 50%, 0.5), 0 0 0 1px var(--primary-hover-color) inset;
}
.circle_741cc5c2e3:focus:focus:not(.focus-visible_f7dbf32f6d) {
  outline: none;
}
.circleImg_20b4f1a53d {
  border-color: var(--primary-background-color);
}
.circleText_2dce45ff20 {
  border-color: var(--layout-border-color);
}
.disabled_ea9e9fe774:before {
  content: "";
  height: 100%;
  width: 100%;
  position: absolute;
  top: 0;
  opacity: 0.7;
  background: var(--primary-background-color);
}
.square_b8592b3d35 {
  border-radius: var(--border-radius-small);
}
.square_b8592b3d35:focus {
  outline: none;
}
.square_b8592b3d35:focus:focus-visible, .square_b8592b3d35:focus.focus-visible_f7dbf32f6d {
  outline: none;
  z-index: 11;
  border-radius: var(--border-radius-small);
  box-shadow: 0 0 0 3px hsla(209, 100%, 50%, 0.5), 0 0 0 1px var(--primary-hover-color) inset;
}
.square_b8592b3d35:focus:focus:not(.focus-visible_f7dbf32f6d) {
  outline: none;
}
.withoutBorder_440a54ef83 {
  border: none;
}
.badges_682c27094b {
  position: absolute;
  top: 50%;
  left: 50%; /* position the left edge of the element at the middle of the parent */
  transform: translate(-50%, -50%);
  display: grid;
  grid-template-columns: 50% 50%;
  margin-inline: auto;
  height: 110%;
  width: 110%;
}
.badges_682c27094b .badge_6840621047 {
  display: flex;
}
.badges_682c27094b .badgeTopLeft_81fe50c205 {
  grid-row: 1;
  grid-column: 1;
  justify-self: start;
}
.badges_682c27094b .badgeTopRight_4d3fb5ba49 {
  grid-row: 1;
  grid-column: 2;
  justify-self: end;
}
.badges_682c27094b .badgeBottomLeft_b3eee7d031 {
  grid-row: 2;
  grid-column: 1;
  justify-self: start;
  align-self: end;
}
.badges_682c27094b .badgeBottomRight_34972e01e4 {
  grid-row: 2;
  grid-column: 2;
  justify-self: end;
  align-self: end;
}`);var Zh={positive:"--positive-color-selected",negative:"--negative-color-selected",primary:"--primary-selected-color",warning:"--warning-color-selected",neutral:"--ui-background-color"},Qh={positive:"--positive-color-selected-hover",negative:"--negative-color-selected-hover",primary:"--primary-selected-hover-color",warning:"--warning-color-selected-hover",neutral:"--ui-background-hover-color"};function af(e){var r=arguments.length>1&&arguments[1]!==void 0&&arguments[1],o=arguments.length>2&&arguments[2]!==void 0&&arguments[2];return x1.includes(e)?"var(--color-".concat(e).concat(r?"-selected":"",")"):Object.keys(Qh).includes(e)&&o?"var(".concat(Qh[e],")"):Object.keys(Zh).includes(e)&&r?"var(".concat(Zh[e],")"):e}var aa=function(e){var r=e.id,o=e.type,i=o===void 0?"text":o,c=e.className,s=e.avatarContentWrapperClassName,d=e.textClassName,f=d===void 0?"":d,v=e.size,h=v===void 0?"large":v,g=e.src,b=e.icon,_=e.text,C=e.tooltipProps,T=e["aria-label"],E=e.withoutTooltip,w=E!==void 0&&E,O=e.role,P=e.backgroundColor,A=P===void 0?"chili-blue":P,j=e.square,N=e.disabled,D=e.tabIndex,J=e["aria-hidden"],B=J!==void 0&&J,Q=e.topLeftBadgeProps,K=e.topRightBadgeProps,z=e.bottomLeftBadgeProps,re=e.bottomRightBadgeProps,F=e.withoutBorder,H=F!==void 0&&F,fe=e.customSize,ne=fe===void 0?null:fe,ee=e.customBackgroundColor,I=ee===void 0?null:ee,$=e.onClick,q=e["data-testid"],S=p.useMemo((function(){return I?{backgroundColor:I}:g?{}:{backgroundColor:af(A)}}),[g,A,I]),M=p.useMemo((function(){return ne?{height:ne,width:ne}:{}}),[ne]),Y=p.useMemo((function(){if(!w)return C?Object.assign({content:T},C):{content:T}}),[T,C,w]),U=p.useMemo((function(){var me=[];return ea(Q)||me.push(x.createElement("div",{key:"top-left-badge",className:ue(Nt.badge,Nt.badgeTopLeft)},x.createElement(Xc,Object.assign({size:h},Q)))),ea(K)||me.push(x.createElement("div",{key:"top-right-badge",className:ue(Nt.badge,Nt.badgeTopRight)},x.createElement(Xc,Object.assign({size:h},K)))),ea(z)||me.push(x.createElement("div",{key:"bottom-left-badge",className:ue(Nt.badge,Nt.badgeBottomLeft)},x.createElement(Xc,Object.assign({size:h},z)))),ea(re)||me.push(x.createElement("div",{key:"bottom-right-bade",className:ue(Nt.badge,Nt.badgeBottomRight)},x.createElement(Xc,Object.assign({size:h},re)))),me.length>0?x.createElement("div",{className:ue(Nt.badges)},me):null}),[h,Q,K,z,re]),oe=p.useMemo((function(){return N||!$&&!(Y!=null&&Y.content)?-1:0}),[N,$,Y==null?void 0:Y.content]),V=D??oe,Z=p.useCallback((function(me){me.preventDefault(),$&&$(me,r)}),[$,r]);return x.createElement("div",{id:r,"data-testid":q||Ye(Ge.AVATAR,r),className:ue(Nt.avatar,Nt[h],c),style:M,"data-vibe":Wn.AVATAR},x.createElement(of,{isClickable:!!$,clickableProps:{onClick:Z,tabIndex:-1,className:Nt.clickableWrapper}},x.createElement(Qr,Object.assign({showTrigger:["focus","mouseenter"],hideTrigger:["blur","mouseleave"]},Y),x.createElement("div",{className:ue(Nt.circle,dn(Nt,Kn("circle--"+i)),pe(pe(pe({},Nt.disabled,N),Nt.square,j),Nt.withoutBorder,H),s),"aria-hidden":B,tabIndex:V,style:Object.assign({},S)},x.createElement(F5,{type:i,size:h,src:g,icon:b,text:_,"aria-label":T,role:O,textClassName:f})),U)))};function z5(){return!!/Firefox\/([0-9.]+)(?:\s|$)/.exec(window.navigator.userAgent)}function $5(e){var r=e.inputRef,o=p.useRef(!1);return{onClickCapture:p.useCallback((function(i){var c;if(!o.current&&i.shiftKey&&z5()&&(!((c=r==null?void 0:r.current)===null||c===void 0)&&c.dispatchEvent)){i.preventDefault();var s=new MouseEvent("click",{shiftKey:!0,bubbles:!0,cancelable:!0});o.current=!0,r.current.dispatchEvent(s)}else o.current&&(o.current=!1)}),[o,r])}}var fo={wrapper:"wrapper_54020b87a0",checkbox:"checkbox_166dd512f5",icon:"icon_9c63964590",label:"label_0c166e16d0",input:"input_88383637c5"};(function(e){var r="s_id-8a379b10a26b_4_0_18";if(typeof document<"u"){var o=document.head||document.getElementsByTagName("head")[0];if(o.querySelector("#"+r))return;var i=document.createElement("style");i.id=r,o.firstChild?o.insertBefore(i,o.firstChild):o.appendChild(i),i.appendChild(document.createTextNode(e))}else globalThis.injectedStyles&&(globalThis.injectedStyles[r]=e)})(`@charset "UTF-8";
/* stylelint-disable */
/* stylelint-enable */
.wrapper_54020b87a0 {
  position: relative;
  display: flex;
  align-items: center;
  width: -moz-fit-content;
  width: fit-content;
  height: -moz-min-content;
  height: min-content;
  outline: none; /* focus ring is rendered on .checkbox child, not the wrapper */
}
.checkbox_166dd512f5 {
  cursor: pointer;
  visibility: visible;
  display: flex;
  justify-content: center;
  flex-direction: column;
  height: 16px;
  width: 16px;
  border: 1px solid;
  border-color: var(--ui-border-color);
  border-radius: 2px;
  transition: transform var(--motion-productive-short) var(--motion-timing-enter);
  position: relative;
  overflow: hidden;
  background-color: var(--secondary-background-color);
}
.checkbox_166dd512f5:after {
  content: " ";
  background-color: transparent;
  position: absolute;
  height: 16px;
  z-index: 2;
  inset-inline: 0;
  width: 100%;
}
.checkbox_166dd512f5:hover {
  border-color: var(--secondary-text-color);
}
.icon_9c63964590 {
  width: 100%;
  color: var(--text-color-on-primary);
  visibility: hidden;
}
.label_0c166e16d0 {
  -webkit-font-smoothing: var(--font-smoothing-webkit);
  -moz-osx-font-smoothing: var(--font-smoothing-moz);
  cursor: pointer;
  -webkit-user-select: none;
     -moz-user-select: none;
          user-select: none;
  margin-inline-start: var(--space-8);
}
/* Since it is not possible to change the design of the checkbox according to the requirements using css, */
/* we hide the checkbox and draw a new one instead. */
/* In order to allow accessibility, all operations will be performed on the hidden checkbox and be reflected */
.input_88383637c5 {
  opacity: 0;
  width: 0;
  height: 0;
  position: absolute;
}
/* For any active attribute in the hidden checkbox, we will change the appearance of the checkbox we drew in its place. */
.input_88383637c5:focus + .checkbox_166dd512f5 {
  border-color: var(--secondary-text-color);
}
.input_88383637c5:focus:checked + .checkbox_166dd512f5 {
  background-color: var(--primary-hover-color);
  border-color: transparent;
}
.input_88383637c5:focus-visible + .checkbox_166dd512f5 {
  outline: none;
  z-index: 11;
  border-radius: 2px;
  box-shadow: 0 0 0 3px hsla(209, 100%, 50%, 0.5), 0 0 0 1px var(--primary-hover-color) inset;
}
.input_88383637c5:checked:focus + .checkbox_166dd512f5:after,
.input_88383637c5:indeterminate:focus + .checkbox_166dd512f5:after {
  background-color: var(--primary-hover-color);
}
/* Tab navigation — non-separate mode: the wrapper <label> is the Tab target */
.wrapper_54020b87a0:focus-visible > .checkbox_166dd512f5 {
  outline: none;
  z-index: 11;
  border-radius: 2px;
  box-shadow: 0 0 0 3px hsla(209, 100%, 50%, 0.5), 0 0 0 1px var(--primary-hover-color) inset;
}
.wrapper_54020b87a0:focus-visible > .input_88383637c5:checked ~ .checkbox_166dd512f5,
.wrapper_54020b87a0:focus-visible > .input_88383637c5:indeterminate ~ .checkbox_166dd512f5 {
  background-color: var(--primary-hover-color);
  border-color: transparent;
}
/* Tab navigation — separate mode: the .checkbox <label> is the Tab target */
.checkbox_166dd512f5:focus-visible {
  outline: none;
  z-index: 11;
  border-radius: 2px;
  box-shadow: 0 0 0 3px hsla(209, 100%, 50%, 0.5), 0 0 0 1px var(--primary-hover-color) inset;
}
.input_88383637c5:checked + .checkbox_166dd512f5:focus-visible,
.input_88383637c5:indeterminate + .checkbox_166dd512f5:focus-visible {
  background-color: var(--primary-hover-color);
  border-color: transparent;
}
.input_88383637c5:checked + .checkbox_166dd512f5,
.input_88383637c5:indeterminate + .checkbox_166dd512f5 {
  animation: checkboxGrowAnimation_5131d5b805 var(--motion-productive-short);
  background-color: var(--primary-color);
  border-color: transparent;
}
.input_88383637c5:checked + .checkbox_166dd512f5:hover,
.input_88383637c5:indeterminate + .checkbox_166dd512f5:hover {
  background-color: var(--primary-hover-color);
  border-color: transparent;
}
.input_88383637c5:checked + .checkbox_166dd512f5:hover:after,
.input_88383637c5:indeterminate + .checkbox_166dd512f5:hover:after {
  background-color: var(--primary-hover-color);
}
.input_88383637c5:checked + .checkbox_166dd512f5:after,
.input_88383637c5:indeterminate + .checkbox_166dd512f5:after {
  content: " ";
  background-color: var(--primary-color);
  height: 16px;
  transform: scaleX(0);
  transition: transform var(--motion-productive-long);
  transform-origin: right;
  inset-inline-start: 0;
}
.input_88383637c5:checked + .checkbox_166dd512f5 > .icon_9c63964590,
.input_88383637c5:indeterminate + .checkbox_166dd512f5 > .icon_9c63964590 {
  visibility: visible;
}
.input_88383637c5:checked:disabled + .checkbox_166dd512f5:after,
.input_88383637c5:indeterminate:disabled + .checkbox_166dd512f5:after {
  background-color: var(--disabled-background-color);
}
.input_88383637c5:disabled + .checkbox_166dd512f5 .icon_9c63964590,
.input_88383637c5:disabled + .checkbox_166dd512f5:hover .icon_9c63964590 {
  color: var(--disabled-text-color);
}
.input_88383637c5:disabled + .checkbox_166dd512f5,
.input_88383637c5:disabled + .checkbox_166dd512f5:hover {
  cursor: not-allowed;
  background-color: var(--disabled-background-color);
  border-color: var(--ui-border-color);
}
.input_88383637c5:disabled ~ .label_0c166e16d0 {
  cursor: not-allowed;
  color: var(--disabled-text-color);
}
@keyframes checkboxGrowAnimation_5131d5b805 {
  0% {
    transform: scale(0.8);
  }
  100% {
    transform: scale(1);
  }
}`);var lf=function(e){var r=e.size,o=Dr(e,["size"]);return p.createElement("svg",Object.assign({viewBox:"0 0 20 20",fill:"currentColor",width:r||"20",height:r||"20"},o),p.createElement("path",{d:"M2.25 10C2.25 9.58579 2.58579 9.25 3 9.25H17C17.4142 9.25 17.75 9.58579 17.75 10C17.75 10.4142 17.4142 10.75 17 10.75H3C2.58579 10.75 2.25 10.4142 2.25 10Z",fill:"currentColor",fillRule:"evenodd",clipRule:"evenodd"}))};lf.displayName="Remove";var W5=p.forwardRef((function(e,r){var o=e.className,i=e.checkboxClassName,c=e.labelClassName,s=e["aria-label"],d=e.label,f=e["aria-labelledby"],v=e.onChange,h=v===void 0?Qt:v,g=e.checked,b=e.autoFocus,_=e.indeterminate,C=_!==void 0&&_,T=e.disabled,E=T!==void 0&&T,w=e.defaultChecked,O=e.tabIndex,P=e.value,A=P===void 0?"":P,j=e.name,N=j===void 0?"":j,D=e.id,J=e.separateLabel,B=J!==void 0&&J,Q=e["data-testid"],K=p.useRef(null),z=Gn(r,K),re=p.useCallback((function(I){var $=I.currentTarget;window.requestAnimationFrame((function(){window.requestAnimationFrame((function(){$.blur()}))}))}),[]),F=w;ea(F)&&ea(g)&&(F=!1),p.useEffect((function(){K.current&&(K.current.indeterminate=C)}),[K,C]);var H=$5({inputRef:K}).onClickCapture,fe=p.useMemo((function(){return s||(typeof d=="string"?d:"")}),[s,d]),ne=p.useCallback((function(I){var $;I.key===" "&&(I.preventDefault(),($=K.current)===null||$===void 0||$.click())}),[K]),ee=E?void 0:O??0;return B?x.createElement("div",{className:ue(fo.wrapper,o),"data-testid":Q||Ye(Ge.CHECKBOX,D),"data-vibe":Wn.CHECKBOX},x.createElement("input",{ref:z,id:D,className:fo.input,value:A,name:N,type:"checkbox",autoFocus:b,onChange:h,defaultChecked:F,disabled:E,"aria-label":fe,"aria-labelledby":f,checked:g,tabIndex:-1}),x.createElement("label",{htmlFor:D,className:ue(fo.checkbox,i),"data-testid":Ye(Ge.CHECKBOX_CHECKBOX,D),tabIndex:ee,onMouseUp:re,onKeyDown:ne,onClickCapture:H},x.createElement(ct,{className:fo.icon,type:"svg",icon:C?lf:vs,ignoreFocusStyle:!0,"aria-hidden":!0,size:"16"})),d===!1?null:x.createElement("label",{htmlFor:D,className:ue(fo.label,c),"data-testid":Ye(Ge.CHECKBOX_LABEL,D),onMouseUp:re,onClickCapture:H},x.createElement(Vt,{element:"span",type:"text2"},d))):x.createElement("label",{className:ue(fo.wrapper,o),tabIndex:ee,onMouseUp:re,onKeyDown:ne,"data-testid":Q||Ye(Ge.CHECKBOX,D),htmlFor:D,onClickCapture:H,"data-vibe":Wn.CHECKBOX},x.createElement("input",{ref:z,id:D,className:fo.input,value:A,name:N,type:"checkbox",autoFocus:b,onChange:h,defaultChecked:F,disabled:E,"aria-label":fe,"aria-labelledby":f,checked:g,tabIndex:-1}),x.createElement("div",{className:ue(fo.checkbox,i),"data-testid":Ye(Ge.CHECKBOX_CHECKBOX,D)},x.createElement(ct,{className:fo.icon,type:"svg",icon:C?lf:vs,ignoreFocusStyle:!0,"aria-hidden":!0,size:"16"})),d===!1?null:x.createElement(Vt,{element:"span",type:"text2",className:ue(fo.label,c),"data-testid":Ye(Ge.CHECKBOX_LABEL,D)},d))})),$n={chips:"chips_6cb4ab0dba",border:"border_8cdf8b2e56",withUserSelect:"withUserSelect_0c19cc9a5a",noMargin:"noMargin_3e8454ce27",small:"small_989fd9dbf6",icon:"icon_7b778912a1",left:"left_22081e0bd2",avatar:"avatar_c9622a506e",customRenderer:"customRenderer_e9e612815f",right:"right_604cc03505",close:"close_604cc03505",label:"label_fe5a227ae5",noAnimation:"noAnimation_d7db5277cb",disabled:"disabled_4445531e3a",clickable:"clickable_0b6e84f944",disableTextSelection:"disableTextSelection_568ab52140"};(function(e){var r="s_id-9057a0b3f0b2_4_0_10";if(typeof document<"u"){var o=document.head||document.getElementsByTagName("head")[0];if(o.querySelector("#"+r))return;var i=document.createElement("style");i.id=r,o.firstChild?o.insertBefore(i,o.firstChild):o.appendChild(i),i.appendChild(document.createTextNode(e))}else globalThis.injectedStyles&&(globalThis.injectedStyles[r]=e)})(`/* stylelint-disable */
/* stylelint-enable */
.chips_6cb4ab0dba {
  display: inline-flex;
  overflow: hidden;
  height: 24px;
  border-radius: 4px;
  padding: 0 8px;
  align-items: center;
  justify-content: center;
  margin: var(--chips-margin, 0 var(--space-4));
  -webkit-user-select: none;
     -moz-user-select: none;
          user-select: none;
  -webkit-font-smoothing: var(--font-smoothing-webkit);
  -moz-osx-font-smoothing: var(--font-smoothing-moz);
  color: var(--primary-text-color);
  animation: chips-pop-in-emphasized_5898e3b5c0 var(--motion-productive-medium) var(--motion-timing-emphasize);
}
.chips_6cb4ab0dba.border_8cdf8b2e56 {
  border: 1px solid var(--primary-background-color);
}
.chips_6cb4ab0dba.withUserSelect_0c19cc9a5a {
  -webkit-user-select: text;
     -moz-user-select: text;
          user-select: text;
  cursor: text;
}
.chips_6cb4ab0dba.noMargin_3e8454ce27 {
  margin: 0;
}
.chips_6cb4ab0dba.small_989fd9dbf6 {
  height: 20px;
  padding: 0 4px;
}
.chips_6cb4ab0dba.small_989fd9dbf6 .icon_7b778912a1.left_22081e0bd2,
.chips_6cb4ab0dba.small_989fd9dbf6 .avatar_c9622a506e.left_22081e0bd2,
.chips_6cb4ab0dba.small_989fd9dbf6 .customRenderer_e9e612815f.left_22081e0bd2 {
  margin-inline-end: var(--space-2);
}
.chips_6cb4ab0dba.small_989fd9dbf6 .icon_7b778912a1.right_604cc03505,
.chips_6cb4ab0dba.small_989fd9dbf6 .avatar_c9622a506e.right_604cc03505,
.chips_6cb4ab0dba.small_989fd9dbf6 .customRenderer_e9e612815f.right_604cc03505 {
  margin-inline-start: var(--space-2);
}
.chips_6cb4ab0dba.small_989fd9dbf6 .icon_7b778912a1.close_604cc03505,
.chips_6cb4ab0dba.small_989fd9dbf6 .avatar_c9622a506e.close_604cc03505,
.chips_6cb4ab0dba.small_989fd9dbf6 .customRenderer_e9e612815f.close_604cc03505 {
  margin-inline-start: var(--space-2);
}
.chips_6cb4ab0dba .label_fe5a227ae5 {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.chips_6cb4ab0dba.noAnimation_d7db5277cb {
  animation: none;
}
.chips_6cb4ab0dba .icon_7b778912a1,
.chips_6cb4ab0dba .avatar_c9622a506e,
.chips_6cb4ab0dba .customRenderer_e9e612815f {
  min-width: 18px;
}
.chips_6cb4ab0dba .icon_7b778912a1.left_22081e0bd2,
.chips_6cb4ab0dba .avatar_c9622a506e.left_22081e0bd2,
.chips_6cb4ab0dba .customRenderer_e9e612815f.left_22081e0bd2 {
  margin-inline-end: var(--space-4);
}
.chips_6cb4ab0dba .icon_7b778912a1.right_604cc03505,
.chips_6cb4ab0dba .avatar_c9622a506e.right_604cc03505,
.chips_6cb4ab0dba .customRenderer_e9e612815f.right_604cc03505 {
  margin-inline-start: var(--space-4);
}
.chips_6cb4ab0dba .icon_7b778912a1.close_604cc03505,
.chips_6cb4ab0dba .avatar_c9622a506e.close_604cc03505,
.chips_6cb4ab0dba .customRenderer_e9e612815f.close_604cc03505 {
  margin-inline-start: var(--space-4);
  color: var(--primary-text-color);
}
.chips_6cb4ab0dba.disabled_4445531e3a .icon_7b778912a1 {
  color: var(--disabled-text-color);
}
.chips_6cb4ab0dba.disabled_4445531e3a .label_fe5a227ae5 {
  color: var(--disabled-text-color);
}
.chips_6cb4ab0dba.defaultCursor_4445531e3a {
  cursor: default;
}
.chips_6cb4ab0dba.clickable_0b6e84f944 {
  cursor: pointer;
}
.chips_6cb4ab0dba.clickable_0b6e84f944:focus-visible, .chips_6cb4ab0dba.clickable_0b6e84f944.focus-visible_8be3487503 {
  outline: none;
  z-index: 11;
  border-radius: 4px;
  box-shadow: 0 0 0 3px hsla(209, 100%, 50%, 0.5), 0 0 0 1px var(--primary-hover-color) inset;
}
.chips_6cb4ab0dba.clickable_0b6e84f944:focus:not(.focus-visible_8be3487503) {
  outline: none;
}
.chips_6cb4ab0dba.clickable_0b6e84f944.disabled_4445531e3a {
  cursor: default;
}
.chips_6cb4ab0dba.clickable_0b6e84f944.disableTextSelection_568ab52140 {
  -webkit-touch-callout: none; /* iOS Safari */
  -webkit-user-select: none; /* Safari */ /* Konqueror HTML */
  -moz-user-select: none; /* Old versions of Firefox */ /* Internet Explorer/Edge */
  user-select: none; /* Non-prefixed version, currently supported by Chrome, Edge, Opera and Firefox */
}
@keyframes chips-pop-in-emphasized_5898e3b5c0 {
  0% {
    transform: scale(0.3);
    opacity: 0;
  }
  70% {
    opacity: 1;
  }
  100% {
    transform: scale(1);
  }
}`);function U5(e){var r=e.ref,o=e.focusCallback,i=e.blurCallback,c=p.useState(!1),s=Ze(c,2),d=s[0],f=s[1],v=vo(d);p.useEffect((function(){v!==void 0&&(d?o&&o():i&&i())}),[i,o,d,v]);var h=p.useCallback((function(){r.current.focus()}),[r]),g=p.useCallback((function(){r.current.blur()}),[r]);return Rt({eventName:"focus",ref:r,callback:function(){f(!0)}}),Rt({eventName:"blur",ref:r,callback:function(){f(!1)}}),{isFocused:d,focus:h,blur:g}}function H5(e,r){var o="";if((function(){try{return!(!window.CSS||!window.CSS.supports)&&window.CSS.supports("color","var(--fake-var)")}catch{return!1}})())return"var(--".concat(e).concat(o,")")}var j1=p.forwardRef((function(e,r){var o=e.className,i=e.avatarClassName,c=e.iconClassName,s=e.id,d=e.label,f=d===void 0?"":d,v=e.leftIcon,h=v===void 0?null:v,g=e.rightIcon,b=g===void 0?null:g,_=e.leftAvatar,C=_===void 0?null:_,T=e.rightAvatar,E=T===void 0?null:T,w=e.disabled,O=w!==void 0&&w,P=e.readOnly,A=P!==void 0&&P,j=e.allowTextSelection,N=j!==void 0&&j,D=e.color,J=D===void 0?"primary":D,B=e.iconSize,Q=B===void 0?18:B,K=e.onDelete,z=K===void 0?function(En,xt){}:K,re=e.onMouseDown,F=e.onClick,H=e.noAnimation,fe=H===void 0||H,ne=e["aria-label"],ee=e["aria-haspopup"],I=ee!==void 0&&ee,$=e.leftAvatarType,q=$===void 0?"img":$,S=e.rightAvatarType,M=S===void 0?"img":S,Y=e.showBorder,U=Y!==void 0&&Y,oe=e.leftRenderer,V=e.rightRenderer,Z=e.closeButtonAriaLabel,me=Z===void 0?"Remove":Z,ce=e.noMargin,ke=ce!==void 0&&ce,Ee=e.size,Fe=Ee===void 0?"medium":Ee,Ae=e["data-testid"]||Ye(Ge.CHIP,s),tn=!!F||!!re,rn=!A&&!O,nn=ne||typeof f=="string"&&f||"",Qe=p.useRef(null),an=p.useRef(null),Oe=p.useState(!1),Pe=Ze(Oe,2),Ce=Pe[0],je=Pe[1],De=p.useCallback((function(){return je(!0)}),[]),qe=p.useCallback((function(){return je(!1)}),[]),cn=U5({ref:an}).isFocused,sn=Gn(r,an),ze=ue($n.chips,o,pe(pe(pe(pe(pe(pe({},$n.disabled,O),$n.noAnimation,fe),$n.withUserSelect,N),$n.border,U),$n.noMargin,ke),$n.small,Fe==="small")),Xe=ue($n.clickable,ze,pe(pe({},$n.disabled,O),$n.disableTextSelection,!N)),fn=p.useMemo((function(){return{backgroundColor:O?H5("disabled-background-color"):tn&&(Ce||cn)?af(J,!0,!0):af(J,!0)}}),[O,tn,Ce,cn,J]),Tn=p.useCallback((function(En){En.stopPropagation(),z&&z(s,En)}),[s,z]),mn=p.useCallback((function(En){F!==void 0&&En.target!==Qe.current&&(En.preventDefault(),F(En))}),[F]),In=_f({onClick:mn,onMouseDown:re,disabled:O,id:s,"data-testid":Ae,"aria-label":nn,"aria-hidden":!1,"aria-haspopup":I,"aria-expanded":!1},sn),wn=tn?Object.assign(Object.assign({},In),{ref:sn,className:Xe,style:fn,onMouseEnter:De,onMouseLeave:qe}):{className:ze,"aria-label":nn,style:fn,ref:sn,onClick:mn,onMouseDown:re,id:s,"data-testid":Ae,onMouseEnter:De,onMouseLeave:qe},nt=q==="text"?{text:C}:{src:C},qn=q==="text"?{text:E}:{src:E};return x.createElement("div",Object.assign({},wn,{"data-vibe":Wn.CHIPS}),C?x.createElement(aa,Object.assign({withoutBorder:!0,className:ue($n.avatar,$n.left,i),customSize:18,type:q,key:s},nt)):null,h?x.createElement(ct,{className:ue($n.icon,$n.left,c),type:"font",icon:h,size:Q,ignoreFocusStyle:!0}):null,oe&&x.createElement("div",{className:ue($n.customRenderer,$n.left)},oe),x.createElement(Vt,{type:"text2",className:$n.label},f),b?x.createElement(ct,{className:ue($n.icon,$n.right,c),type:"font",icon:b,size:Q,ignoreFocusStyle:!0}):null,E?x.createElement(aa,Object.assign({withoutBorder:!0,className:ue($n.avatar,$n.right,i),customSize:18,type:M,key:s},qn)):null,V&&x.createElement("div",{className:ue($n.customRenderer,$n.right)},V),rn&&x.createElement(Yr,{size:"xxs",color:"on-primary-color",className:ue($n.icon,$n.close),"aria-label":me,hideTooltip:!0,icon:Gl,onClick:Tn,"data-testid":Ae+"-close",ref:Qe}))}));function V5(e){var r=e.direction,o=e.numberOfItemsInLine,i=e.itemsCount,c=(function(){var s=Math.floor(o/2);if(r===lt.UP)return(Math.ceil(i/o)-1)*o+s;if(r===lt.DOWN)return s;if(r===lt.LEFT){for(var d=o-1,f=Math.floor((i-1)/2);f>d;)d+=o;return d}if(r===lt.RIGHT){for(var v=0,h=Math.floor((i-1)/2);h>v+o;)v+=o;return v}})();return Math.max(0,Math.min(c,i-1))}function Jh(e){var r=e.activeIndex,o=e.itemsCount,i=e.numberOfItemsInLine,c=e.circularNavigation,s=c!==void 0&&c,d=function(h){return Math.ceil((h+1)/i)},f=function(h){var g=r+(h?1:-1);if(0>g||g>=o){if(!s)return{isOutbound:!0};0>g?g=o-1:o>g||(g=0)}return d(r)!==d(g)?{isOutbound:!0}:{isOutbound:!1,nextIndex:g}},v=function(h){var g=r+i*(h?1:-1);return 0>g||g>=o?{isOutbound:!0}:{isOutbound:!1,nextIndex:g}};switch(e.direction){case lt.RIGHT:return f(!0);case lt.LEFT:return f(!1);case lt.DOWN:return v(!0);case lt.UP:return v(!1)}}function K5(e){for(var r=e.itemsCount,o=e.numberOfItemsInLine,i=e.direction,c=e.disabledIndexes,s=c===void 0?[]:c,d=e.circularNavigation,f=d!==void 0&&d,v=Jh({activeIndex:e.activeIndex,itemsCount:r,numberOfItemsInLine:o,direction:i,circularNavigation:f});!v.isOutbound&&s.includes(v.nextIndex);)v=Jh({activeIndex:v.nextIndex,itemsCount:r,numberOfItemsInLine:o,direction:i,circularNavigation:f});return v}function G5(e){var r=e.ref,o=e.onSelectionKey,i=o===void 0?Qt:o,c=e.onArrowNavigation,s=c===void 0?Qt:c,d=e.onEscape,f=d===void 0?Qt:d,v=e.onHome,h=v===void 0?Qt:v,g=e.onEnd,b=g===void 0?Qt:g,_=e.useDocumentEventListeners,C=_!==void 0&&_,T=e.focusOnMount,E=T!==void 0&&T,w=p.useMemo((function(){if(!C)return{ref:r,preventDefault:!0,stopPropagation:!0}}),[C,r]),O=p.useCallback((function(){return s(lt.DOWN)}),[s]),P=p.useCallback((function(){return s(lt.UP)}),[s]),A=p.useCallback((function(){return s(lt.RIGHT)}),[s]),j=p.useCallback((function(){return s(lt.LEFT)}),[s]);mt(Object.assign({keys:Ps,callback:O},w)),mt(Object.assign({keys:Ms,callback:P},w)),mt(Object.assign({keys:Of,callback:A},w)),mt(Object.assign({keys:Nf,callback:j},w)),mt(Object.assign({keys:x2,callback:i},w)),mt(Object.assign({keys:w2,callback:f},w)),mt(Object.assign({keys:G0,callback:h},w)),mt(Object.assign({keys:K0,callback:b},w)),p.useEffect((function(){var N;E&&!C&&((N=r==null?void 0:r.current)===null||N===void 0||N.focus())}),[E,r,C])}var ja=-1;function q5(e){var r=e.ref,o=e.itemsCount,i=e.numberOfItemsInLine,c=e.onItemClicked,s=e.entryFocusStrategy,d=s===void 0?"directional":s,f=e.getItemByIndex,v=f===void 0?function(U){}:f,h=e.focusOnMount,g=h!==void 0&&h,b=e.focusItemIndexOnMount,_=b===void 0?-1:b,C=e.disabledIndexes,T=C===void 0?[]:C,E=e.circularNavigation,w=E!==void 0&&E,O=p.useState(g&&_!==ja),P=Ze(O,2),A=P[0],j=P[1],N=p.useRef(!1),D=p.useState(A?_:ja),J=Ze(D,2),B=J[0],Q=J[1],K=p.useState(!0),z=Ze(K,2),re=z[0],F=z[1],H=p.useContext(_5),fe=p.useCallback((function(){var U;F(!0);var oe=T.includes(0)&&o>T.length&&(U=Array.from({length:o},(function(V,Z){return Z})).find((function(V){return!T.includes(V)})))!==null&&U!==void 0?U:0;Q(oe)}),[T,o]),ne=p.useCallback((function(){var U;F(!0);var oe=T.includes(o-1)&&o>T.length&&(U=Array.from({length:o},(function(V,Z){return o-1-Z})).find((function(V){return!T.includes(V)})))!==null&&U!==void 0?U:o-1;Q(oe)}),[T,o]);p.useEffect((function(){N.current?j(!1):N.current=!0}),[B]);var ee=p.useCallback((function(){var U;return(U=r.current)===null||U===void 0?void 0:U.blur()}),[r]),I=y5().lastNavigationDirectionRef,$=p.useCallback((function(){if(B===ja){var U=I.current;Q(d==="directional"&&U?V5({direction:U,numberOfItemsInLine:i,itemsCount:o}):0),F(!0)}else F(!0)}),[B,d,o,I,i,Q,F]),q=p.useCallback((function(){F(!1)}),[F]),S=p.useCallback((function(){F(!0),Q(ja)}),[Q]);Rt({eventName:"focus",callback:$,ref:r}),Rt({eventName:"mousedown",callback:q,ref:r}),Rt({eventName:"blur",callback:S,ref:r}),p.useEffect((function(){var U;B>-1&&((U=r.current)===null||U===void 0||U.focus())}),[B,r]);var M=p.useCallback((function(U){F(arguments.length>1&&arguments[1]!==void 0&&arguments[1]),Q(U),c(v(U),U)}),[Q,c,v]),Y=p.useCallback((function(){if(re)return M(B,!0)}),[re,M,B]);return G5({ref:r,onSelectionKey:Y,onArrowNavigation:function(U){if(F(!0),B!==ja){var oe=K5({activeIndex:B,itemsCount:o,numberOfItemsInLine:i,direction:U,disabledIndexes:T,circularNavigation:w}),V=oe.nextIndex;oe.isOutbound?H==null||H.onOutboundNavigation(r,U):Q(V)}else Q(0)},onEscape:ee,onHome:fe,onEnd:ne,focusOnMount:g}),{activeIndex:re?B:ja,onSelectionAction:M,isInitialActiveState:A}}var Fa={searchWrapper:"searchWrapper_b8706c0d12",search:"search_9aff0d9581",loader:"loader_7c21f0a4fb",icon:"icon_86abcb2fa7",empty:"empty_b808a799ae"};(function(e){var r="s_id-7351621e5f98_4_0_9";if(typeof document<"u"){var o=document.head||document.getElementsByTagName("head")[0];if(o.querySelector("#"+r))return;var i=document.createElement("style");i.id=r,o.firstChild?o.insertBefore(i,o.firstChild):o.appendChild(i),i.appendChild(document.createTextNode(e))}else globalThis.injectedStyles&&(globalThis.injectedStyles[r]=e)})(`.searchWrapper_b8706c0d12 .search_9aff0d9581 {
  -webkit-appearance: textfield;
     -moz-appearance: textfield;
          appearance: textfield;
}
.searchWrapper_b8706c0d12 .search_9aff0d9581::-webkit-search-cancel-button, .searchWrapper_b8706c0d12 .search_9aff0d9581::-webkit-search-results-button {
  -webkit-appearance: none;
          appearance: none;
}
.searchWrapper_b8706c0d12 .loader_7c21f0a4fb {
  margin-inline-end: var(--space-4);
}
.searchWrapper_b8706c0d12 .icon_86abcb2fa7 {
  opacity: 1;
  color: var(--icon-color);
  transition: opacity var(--motion-productive-short);
}
.searchWrapper_b8706c0d12 .icon_86abcb2fa7.empty_b808a799ae {
  opacity: 0;
}`);var F1=function(e){var r=e.size,o=Dr(e,["size"]);return p.createElement("svg",Object.assign({viewBox:"0 0 20 20",fill:"currentColor",width:r||"20",height:r||"20"},o),p.createElement("path",{d:"M8.65191 2.37299C6.9706 2.37299 5.35814 3.04089 4.16927 4.22976C2.9804 5.41863 2.3125 7.03108 2.3125 8.7124C2.3125 10.3937 2.9804 12.0062 4.16927 13.195C5.35814 14.3839 6.9706 15.0518 8.65191 15.0518C10.0813 15.0518 11.4609 14.5691 12.5728 13.6939L16.4086 17.5303C16.7014 17.8232 17.1763 17.8232 17.4692 17.5303C17.7621 17.2375 17.7622 16.7626 17.4693 16.4697L13.6334 12.6333C14.5086 11.5214 14.9913 10.1418 14.9913 8.7124C14.9913 7.03108 14.3234 5.41863 13.1346 4.22976C11.9457 3.04089 10.3332 2.37299 8.65191 2.37299ZM12.091 12.1172C12.9878 11.2113 13.4913 9.98783 13.4913 8.7124C13.4913 7.42891 12.9815 6.19798 12.0739 5.29042C11.1663 4.38285 9.9354 3.87299 8.65191 3.87299C7.36842 3.87299 6.1375 4.38285 5.22993 5.29042C4.32237 6.19798 3.8125 7.42891 3.8125 8.7124C3.8125 9.99589 4.32237 11.2268 5.22993 12.1344C6.1375 13.0419 7.36842 13.5518 8.65191 13.5518C9.92736 13.5518 11.1509 13.0483 12.0568 12.1514C12.0623 12.1455 12.0679 12.1397 12.0737 12.134C12.0794 12.1283 12.0851 12.1227 12.091 12.1172Z",fill:"currentColor",fillRule:"evenodd",clipRule:"evenodd"}))};F1.displayName="Search";var e0=p.forwardRef((function(e,r){var o=e.searchIconName,i=o===void 0?F1:o,c=e.clearIconName,s=c===void 0?Gl:c,d=e.clearIconLabel,f=d===void 0?"Clear":d,v=e.renderAction,h=e.hideRenderActionOnInput,g=e.value,b=e.placeholder,_=e.size,C=_===void 0?"medium":_,T=e.disabled,E=e.loading,w=e.autoFocus,O=e.autoComplete,P=O===void 0?"off":O,A=e.inputAriaLabel,j=e.debounceRate,N=j===void 0?400:j,D=e.searchResultsContainerId,J=e.currentAriaResultId,B=e.onChange,Q=e.onFocus,K=e.onBlur,z=e.onClear,re=e.onKeyDown,F=e.className,H=e["aria-expanded"],fe=e["aria-haspopup"],ne=e.showClearIcon,ee=ne===void 0||ne,I=e.id,$=e["data-testid"],q=p.useRef(null),S=Gn(r,q),M=C1({delay:N,onChange:B,initialStateValue:g}),Y=M.inputValue,U=M.onEventChanged,oe=M.clearValue,V=p.useCallback((function(){var ke,Ee;T||((Ee=(ke=q.current)===null||ke===void 0?void 0:ke.focus)===null||Ee===void 0||Ee.call(ke),oe(),z==null||z())}),[T,oe,z]),Z=x.createElement(ct,{icon:i,className:Fa.icon,type:"font",size:C==="small"?"16px":"20px"}),me=x.createElement(Yr,{className:ue(Fa.icon,pe({},Fa.empty,!Y)),icon:s,"aria-label":f,onClick:V,size:C==="small"?"xs":"small","data-testid":Ye(Ge.CLEAN_SEARCH_BUTTON,I)}),ce=x.createElement(x.Fragment,null,E&&x.createElement(Ss,{size:C==="small"?"xs":20,color:"secondary",wrapperClassName:ue(pe({},Fa.loader,!Y&&!v))}),ee&&Y&&!T&&me,!(h&&Y)&&v);return x.createElement(S1,{ref:S,id:I,type:"search","data-testid":$||Ye(Ge.SEARCH,I),"data-vibe":Wn.SEARCH,className:ue(Fa.searchWrapper,F),inputClassName:Fa.search,value:Y,renderLeft:Z,renderRight:ce,autoFocus:w,placeholder:b,disabled:T,onChange:U,onBlur:K,onFocus:Q,onKeyDown:re,autoComplete:P,size:C,wrapperRole:"search",inputRole:D?"combobox":void 0,"aria-label":A,"aria-busy":E,"aria-controls":H?D:void 0,"aria-activedescendant":J,"aria-haspopup":fe,"aria-expanded":H})})),Wd={exports:{}},Cn={};/**
 * @license React
 * react-is.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var n0;function X5(){if(n0)return Cn;n0=1;var e=Symbol.for("react.element"),r=Symbol.for("react.portal"),o=Symbol.for("react.fragment"),i=Symbol.for("react.strict_mode"),c=Symbol.for("react.profiler"),s=Symbol.for("react.provider"),d=Symbol.for("react.context"),f=Symbol.for("react.server_context"),v=Symbol.for("react.forward_ref"),h=Symbol.for("react.suspense"),g=Symbol.for("react.suspense_list"),b=Symbol.for("react.memo"),_=Symbol.for("react.lazy"),C=Symbol.for("react.offscreen"),T;T=Symbol.for("react.module.reference");function E(w){if(typeof w=="object"&&w!==null){var O=w.$$typeof;switch(O){case e:switch(w=w.type,w){case o:case c:case i:case h:case g:return w;default:switch(w=w&&w.$$typeof,w){case f:case d:case v:case _:case b:case s:return w;default:return O}}case r:return O}}}return Cn.ContextConsumer=d,Cn.ContextProvider=s,Cn.Element=e,Cn.ForwardRef=v,Cn.Fragment=o,Cn.Lazy=_,Cn.Memo=b,Cn.Portal=r,Cn.Profiler=c,Cn.StrictMode=i,Cn.Suspense=h,Cn.SuspenseList=g,Cn.isAsyncMode=function(){return!1},Cn.isConcurrentMode=function(){return!1},Cn.isContextConsumer=function(w){return E(w)===d},Cn.isContextProvider=function(w){return E(w)===s},Cn.isElement=function(w){return typeof w=="object"&&w!==null&&w.$$typeof===e},Cn.isForwardRef=function(w){return E(w)===v},Cn.isFragment=function(w){return E(w)===o},Cn.isLazy=function(w){return E(w)===_},Cn.isMemo=function(w){return E(w)===b},Cn.isPortal=function(w){return E(w)===r},Cn.isProfiler=function(w){return E(w)===c},Cn.isStrictMode=function(w){return E(w)===i},Cn.isSuspense=function(w){return E(w)===h},Cn.isSuspenseList=function(w){return E(w)===g},Cn.isValidElementType=function(w){return typeof w=="string"||typeof w=="function"||w===o||w===c||w===i||w===h||w===g||w===C||typeof w=="object"&&w!==null&&(w.$$typeof===_||w.$$typeof===b||w.$$typeof===s||w.$$typeof===d||w.$$typeof===v||w.$$typeof===T||w.getModuleId!==void 0)},Cn.typeOf=E,Cn}var t0;function Y5(){return t0||(t0=1,Wd.exports=X5()),Wd.exports}Y5();const r0=e=>typeof e=="object"&&e!=null&&e.nodeType===1,o0=(e,r)=>(!r||e!=="hidden")&&e!=="visible"&&e!=="clip",Yc=(e,r)=>{if(e.clientHeight<e.scrollHeight||e.clientWidth<e.scrollWidth){const o=getComputedStyle(e,null);return o0(o.overflowY,r)||o0(o.overflowX,r)||(i=>{const c=(s=>{if(!s.ownerDocument||!s.ownerDocument.defaultView)return null;try{return s.ownerDocument.defaultView.frameElement}catch{return null}})(i);return!!c&&(c.clientHeight<i.scrollHeight||c.clientWidth<i.scrollWidth)})(e)}return!1},Zc=(e,r,o,i,c,s,d,f)=>s<e&&d>r||s>e&&d<r?0:s<=e&&f<=o||d>=r&&f>=o?s-e-i:d>r&&f<o||s<e&&f>o?d-r+c:0,Z5=e=>{const r=e.parentElement;return r??(e.getRootNode().host||null)},Q5=(e,r)=>{var o,i,c,s;if(typeof document>"u")return[];const{inline:d,boundary:f,skipOverflowHiddenElements:v}=r,h=typeof f=="function"?f:F=>F!==f;if(!r0(e))throw new TypeError("Invalid target");const g=document.scrollingElement||document.documentElement,b=[];let _=e;for(;r0(_)&&h(_);){if(_=Z5(_),_===g){b.push(_);break}_!=null&&_===document.body&&Yc(_)&&!Yc(document.documentElement)||_!=null&&Yc(_,v)&&b.push(_)}const C=(i=(o=window.visualViewport)==null?void 0:o.width)!=null?i:innerWidth,T=(s=(c=window.visualViewport)==null?void 0:c.height)!=null?s:innerHeight,{scrollX:E,scrollY:w}=window,{height:O,width:P,top:A,right:j,bottom:N,left:D}=e.getBoundingClientRect(),{top:J,right:B,left:Q}=(F=>{const H=window.getComputedStyle(F);return{top:parseFloat(H.scrollMarginTop)||0,right:parseFloat(H.scrollMarginRight)||0,bottom:parseFloat(H.scrollMarginBottom)||0,left:parseFloat(H.scrollMarginLeft)||0}})(e);let K=A-J,z=d==="center"?D+P/2-Q+B:d==="end"?j+B:D-Q;const re=[];for(let F=0;F<b.length;F++){const H=b[F],{height:fe,width:ne,top:ee,right:I,bottom:$,left:q}=H.getBoundingClientRect();if(A>=0&&D>=0&&N<=T&&j<=C&&(H===g&&!Yc(H)||A>=ee&&N<=$&&D>=q&&j<=I))return re;const S=getComputedStyle(H),M=parseInt(S.borderLeftWidth,10),Y=parseInt(S.borderTopWidth,10),U=parseInt(S.borderRightWidth,10),oe=parseInt(S.borderBottomWidth,10);let V=0,Z=0;const me="offsetWidth"in H?H.offsetWidth-H.clientWidth-M-U:0,ce="offsetHeight"in H?H.offsetHeight-H.clientHeight-Y-oe:0,ke="offsetWidth"in H?H.offsetWidth===0?0:ne/H.offsetWidth:0,Ee="offsetHeight"in H?H.offsetHeight===0?0:fe/H.offsetHeight:0;if(g===H)V=Zc(w,w+T,T,Y,oe,w+K,w+K+O,O),Z=d==="start"?z:d==="center"?z-C/2:d==="end"?z-C:Zc(E,E+C,C,M,U,E+z,E+z+P,P),V=Math.max(0,V+w),Z=Math.max(0,Z+E);else{V=Zc(ee,$,fe,Y,oe+ce,K,K+O,O),Z=d==="start"?z-q-M:d==="center"?z-(q+ne/2)+me/2:d==="end"?z-I+U+me:Zc(q,I,ne,M,U+me,z,z+P,P);const{scrollLeft:Fe,scrollTop:Ae}=H;V=Ee===0?0:Math.max(0,Math.min(Ae+V/Ee,H.scrollHeight-fe/Ee+ce)),Z=ke===0?0:Math.max(0,Math.min(Fe+Z/ke,H.scrollWidth-ne/ke+me)),K+=Ae-V,z+=Fe-Z}re.push({el:H,top:V,left:Z})}return re};var J5=0;function e3(){return String(J5++)}var n3=typeof window<"u"&&typeof window.document<"u"&&typeof window.document.createElement<"u",z1=n3?p.useLayoutEffect:p.useEffect;function Af(e){var r=p.useRef(e);return z1(function(){r.current=e},[e]),r}function $o(){for(var e=arguments.length,r=new Array(e),o=0;o<e;o++)r[o]=arguments[o];return function(i){r.forEach(function(c){typeof c=="function"?c(i):c&&(c.current=i)})}}function pt(){for(var e=arguments.length,r=new Array(e),o=0;o<e;o++)r[o]=arguments[o];return function(i){for(var c=arguments.length,s=new Array(c>1?c-1:0),d=1;d<c;d++)s[d-1]=arguments[d];return r.some(function(f){return f&&f.apply(void 0,[i].concat(s)),i.preventDownshiftDefault||i.hasOwnProperty("nativeEvent")&&i.nativeEvent.preventDownshiftDefault})}}function Lf(e,r){var o;function i(){o&&clearTimeout(o)}function c(){for(var s=arguments.length,d=new Array(s),f=0;f<s;f++)d[f]=arguments[f];i(),o=setTimeout(function(){o=null,e.apply(void 0,d)},r)}return c.cancel=i,c}var t3=Lf(function(e){$1(e).textContent=""},500);function $1(e){var r=e.getElementById("a11y-status-message");return r||(r=e.createElement("div"),r.setAttribute("id","a11y-status-message"),r.setAttribute("role","status"),r.setAttribute("aria-live","polite"),r.setAttribute("aria-relevant","additions text"),Object.assign(r.style,{border:"0",clip:"rect(0 0 0 0)",height:"1px",margin:"-1px",overflow:"hidden",padding:"0",position:"absolute",width:"1px"}),e.body.appendChild(r),r)}function r3(e,r){if(!(!e||!r)){var o=$1(r);o.textContent=e,t3(r)}}function o3(e){var r=e==null?void 0:e.getElementById("a11y-status-message");r&&r.remove()}function W1(){}function hs(e,r){if(!r)return e;var o=Object.keys(e);return o.reduce(function(i,c){return r[c]!==void 0&&(i[c]=r[c]),i},on({},e))}function i3(e,r){if(e){var o=Q5(e,{boundary:r});o.forEach(function(i){var c=i.el,s=i.top,d=i.left;c.scrollTop=s,c.scrollLeft=d})}}function gs(e){var r=e.key,o=e.keyCode;return o>=37&&o<=40&&!r.startsWith("Arrow")?"Arrow"+r:r}function qa(e,r,o,i,c){c===void 0&&(c=!1);var s=o.length;if(r){for(var d=e;d>=0;d--)if(!i(o[d],d))return d}else for(var f=e;f<s;f++)if(!i(o[f],f))return f;return c?qa(r?s-1:0,r,o,i):-1}function hi(e,r,o,i,c){c===void 0&&(c=!1);var s=o.length;if(s===0)return-1;var d=s-1;(typeof e!="number"||e<0||e>d)&&(e=r>0?-1:d+1);var f=e+r;f<0?f=c?d:0:f>d&&(f=c?0:d);var v=qa(f,r<0,o,i,c);return v===-1?e>=s?-1:e:v}function i0(e,r,o,i){return i===void 0&&(i=!0),!!o&&r.some(function(c){return c&&(a0(c,e,o)||i&&a0(c,o.document.activeElement,o))})}function a0(e,r,o){var i=e===r||r instanceof o.Node&&e.contains(r);return i}function a3(e){return""+e.slice(0,1).toUpperCase()+e.slice(1)}function l3(e,r,o,i){for(var c=e.type,s={},d=Object.keys(o),f=0,v=d;f<v.length;f++){var h=v[f];c3(h,e,r,o,i),i[h]!==o[h]&&(s[h]=i[h])}typeof r.onStateChange=="function"&&Object.keys(s).length&&r.onStateChange(on({type:c},s))}function c3(e,r,o,i,c){if(c[e]!==i[e]){var s="on"+a3(e)+"Change",d=o[s];if(typeof d=="function"){var f=r.type;d(on({type:f},c))}}}function U1(e,r,o,i){var c=p.useRef({}),s=p.useCallback(function(C,T){var E=C.state;E=hs(E,T.props);var w=e(E,T),O=T.props.stateReducer(E,on({},T,{changes:w}));return{state:on({},E,O),lastAction:T}},[e]),d=p.useReducer(s,r,function(C){return{state:o(C),lastAction:void 0}}),f=d[0],v=f.state,h=f.lastAction,g=d[1],b=Af(r),_=p.useCallback(function(C){return g(on({},C,{props:b.current}))},[b]);return p.useEffect(function(){if(h){var C=hs(c.current,h.props),T=!i(C,v);T&&l3(h,h.props,C,v)}c.current=v},[v,h,i]),[v,_]}function H1(e,r,o,i){var c=U1(e,r,o,i),s=c[0],d=c[1];return[hs(s,r),d]}function Rf(e,r,o,i){if(e!==void 0&&r!==void 0)return[e,r];if(e!==void 0){var c=o.indexOf(e);if(c<0)throw new Error(i);return[e,o.indexOf(e)]}if(r!==void 0){var s=o[r];if(s===void 0)throw new Error(i);return[s,r]}throw new Error(i)}function Ds(){var e=p.useRef(!0);return p.useEffect(function(){return e.current=!1,function(){e.current=!0}},[]),e.current}var s3={environment:Ue.shape({addEventListener:Ue.func.isRequired,removeEventListener:Ue.func.isRequired,document:Ue.shape({createElement:Ue.func.isRequired,getElementById:Ue.func.isRequired,activeElement:Ue.any.isRequired,body:Ue.any.isRequired}).isRequired,Node:Ue.func.isRequired}),itemToKey:Ue.func,stateReducer:Ue.func};function ho(e,r){return e===void 0?r:e}function gi(e,r,o,i){return e!==void 0?e:r!==void 0?r:o!==void 0?o:i}var l0=Lf(function(e,r){r3(e,r)},200);function Pf(e,r,o,i){var c=i==null?void 0:i.document,s=Ds();p.useEffect(function(){if(!(!e||s||!c)){var d=e(r);l0(d,c)}},o),p.useEffect(function(){return function(){l0.cancel(),o3(c)}},[c])}var Fl=on({},s3,{getA11yStatusMessage:Ue.func,highlightedIndex:Ue.number,defaultHighlightedIndex:Ue.number,initialHighlightedIndex:Ue.number,isOpen:Ue.bool,defaultIsOpen:Ue.bool,initialIsOpen:Ue.bool,selectedItem:Ue.any,initialSelectedItem:Ue.any,defaultSelectedItem:Ue.any,id:Ue.string,labelId:Ue.string,menuId:Ue.string,getItemId:Ue.func,toggleButtonId:Ue.string,onSelectedItemChange:Ue.func,onHighlightedIndexChange:Ue.func,onStateChange:Ue.func,onIsOpenChange:Ue.func,scrollIntoView:Ue.func}),zl={itemToString:function(r){return r?String(r):""},itemToKey:function(r){return r},isItemDisabled:function(r){return!1},stateReducer:function(r,o){return o.changes},scrollIntoView:i3,environment:typeof window>"u"?void 0:window},ur={highlightedIndex:-1,isOpen:!1,selectedItem:null,inputValue:""},u3=on({},T0),V1=u3.useId,K1=typeof V1=="function"?d3:f3;function d3(e){var r=e.id,o=e.labelId,i=e.menuId,c=e.getItemId,s=e.toggleButtonId,d=e.inputId,f="downshift-"+V1();r||(r=f);var v=p.useMemo(function(){return{labelId:o??r+"-label",menuId:i??r+"-menu",getItemId:c??function(h){return r+"-item-"+h},toggleButtonId:s??r+"-toggle-button",inputId:d??r+"-input"}},[c,r,d,o,i,s]);return v}function f3(e){var r=e.id,o=e.labelId,i=e.menuId,c=e.getItemId,s=e.toggleButtonId,d=e.inputId,f=p.useState(function(){return r??"downshift-"+e3()}),v=f[0],h=p.useMemo(function(){return{labelId:o??v+"-label",menuId:i??v+"-menu",getItemId:c??function(g){return v+"-item-"+g},toggleButtonId:s??v+"-toggle-button",inputId:d??v+"-input"}},[c,d,o,i,s,v]);return h}function bs(e,r,o){var i=ho(o,ur.highlightedIndex);return e[i]&&r(e[i],i)?-1:i}function ys(e,r,o,i,c,s){var d=e.length&&c>=0;return on({isOpen:!1,highlightedIndex:-1},d&&on({selectedItem:e[c],isOpen:ho(o,ur.isOpen),highlightedIndex:ho(i,ur.highlightedIndex)},s&&{inputValue:r(e[c])}))}function ta(e,r,o,i,c,s,d,f){return e.length===0?-1:r!==void 0&&d===r&&(r===-1||e[r]!==void 0&&!i(e[r],r))?r:o!==void 0&&(o===-1||e[o]!==void 0&&!i(e[o],o))?o:s?e.findIndex(function(v){return c(s)===c(v)}):f<0&&e[e.length-1]&&!i(e[e.length-1],e.length-1)?e.length-1:f>0&&e[0]&&!i(e[0],0)?0:-1}function G1(e){var r=gi(e.selectedItem,e.initialSelectedItem,e.defaultSelectedItem,ur.selectedItem),o=gi(e.isOpen,e.initialIsOpen,e.defaultIsOpen,ur.isOpen),i=p3(e),c=gi(e.inputValue,e.initialInputValue,e.defaultInputValue,ur.inputValue);return{highlightedIndex:i<0&&r&&o?e.items.findIndex(function(s){return e.itemToKey(s)===e.itemToKey(r)}):i,isOpen:o,selectedItem:r,inputValue:c}}function p3(e){var r=gi(e.highlightedIndex,e.initialHighlightedIndex,e.defaultHighlightedIndex,ur.highlightedIndex);return r>-1&&e.items[r]&&e.isItemDisabled(e.items[r],r)?-1:r}function q1(e,r,o){var i=p.useRef({isMouseDown:!1,isTouchMove:!1,isTouchEnd:!1}),c=p.useCallback(function(){return o.map(function(s){return s.current})},[o]);return p.useEffect(function(){if(!e)return W1;function s(){i.current.isTouchEnd=!1,i.current.isMouseDown=!0}function d(b){i.current.isMouseDown=!1,i0(b.target,c(),e)||r()}function f(){i.current.isTouchEnd=!1,i.current.isTouchMove=!1}function v(){i.current.isTouchMove=!0}function h(b){i.current.isTouchEnd=!0,!i.current.isTouchMove&&!i0(b.target,c(),e,!1)&&r()}var g={passive:!0};return e.addEventListener("mousedown",s,g),e.addEventListener("mouseup",d,g),e.addEventListener("touchstart",f,g),e.addEventListener("touchmove",v,g),e.addEventListener("touchend",h,g),function(){e.removeEventListener("mousedown",s),e.removeEventListener("mouseup",d),e.removeEventListener("touchstart",f),e.removeEventListener("touchmove",v),e.removeEventListener("touchend",h)}},[e,c,r]),i}var Mf=function(){return W1};function X1(e,r,o,i,c,s){var d=p.useRef(!0);return z1(function(){if(!(r<0||!o||!Object.keys(c.current).length))if(d.current){var f=c.current[s(r)];f&&i.current&&e(f,i.current)}else d.current=!0},[r]),p.useCallback(function(){d.current=!1},[])}function Y1(e,r){return e.isOpen===r.isOpen&&e.inputValue===r.inputValue&&e.highlightedIndex===r.highlightedIndex&&e.selectedItem===r.selectedItem}function Z1(e,r,o,i){var c=o.type,s;switch(c){case i.ItemMouseMove:s={highlightedIndex:o.disabled?-1:o.index};break;case i.MenuMouseLeave:s={highlightedIndex:-1};break;case i.ToggleButtonClick:case i.FunctionToggleMenu:s={isOpen:!e.isOpen,highlightedIndex:e.isOpen?-1:ta(r.items,r.initialHighlightedIndex,r.defaultHighlightedIndex,r.isItemDisabled,r.itemToKey,e.selectedItem,e.highlightedIndex,0)};break;case i.FunctionOpenMenu:s={isOpen:!0,highlightedIndex:ta(r.items,r.initialHighlightedIndex,r.defaultHighlightedIndex,r.isItemDisabled,r.itemToKey,e.selectedItem,e.highlightedIndex,0)};break;case i.FunctionCloseMenu:s={isOpen:!1};break;case i.FunctionSetHighlightedIndex:{var d=o.highlightedIndex;s={highlightedIndex:r.isItemDisabled(r.items[d],d)?-1:d}}break;case i.FunctionSetInputValue:s={inputValue:o.inputValue};break;case i.FunctionReset:s={highlightedIndex:bs(r.items,r.isItemDisabled,r.defaultHighlightedIndex),isOpen:ho(r.defaultIsOpen,ur.isOpen),selectedItem:ho(r.defaultSelectedItem,ur.selectedItem),inputValue:ho(r.defaultInputValue,ur.inputValue)};break;default:throw new Error("Reducer called without proper action type.")}return on({},e,s)}on({},Fl,{items:Ue.array.isRequired,isItemDisabled:Ue.func});function m3(e){for(var r=e.keysSoFar,o=e.highlightedIndex,i=e.items,c=e.itemToString,s=e.isItemDisabled,d=r.toLowerCase(),f=0;f<i.length;f++){var v=(f+o+(r.length<2?1:0))%i.length,h=i[v];if(h!==void 0&&c(h).toLowerCase().startsWith(d)&&!s(h,v))return v}return o}var rs=0,Df=1,Bf=2,_s=3,jf=4,Ff=5,zf=6,$f=7,Wf=8,Uf=9,Hf=10,xs=11,Q1=12,J1=13,Vf=14,eg=15,ng=16,tg=17,rg=18,Kf=19,cf=20,og=21,ig=Object.freeze({__proto__:null,FunctionCloseMenu:tg,FunctionOpenMenu:ng,FunctionReset:og,FunctionSelectItem:Kf,FunctionSetHighlightedIndex:rg,FunctionSetInputValue:cf,FunctionToggleMenu:eg,ItemClick:Vf,ItemMouseMove:J1,MenuMouseLeave:Q1,ToggleButtonBlur:xs,ToggleButtonClick:rs,ToggleButtonKeyDownArrowDown:Df,ToggleButtonKeyDownArrowUp:Bf,ToggleButtonKeyDownCharacter:_s,ToggleButtonKeyDownEnd:zf,ToggleButtonKeyDownEnter:$f,ToggleButtonKeyDownEscape:jf,ToggleButtonKeyDownHome:Ff,ToggleButtonKeyDownPageDown:Hf,ToggleButtonKeyDownPageUp:Uf,ToggleButtonKeyDownSpaceButton:Wf});function v3(e,r){var o=r.type,i=r.props,c;switch(o){case Vf:c={isOpen:ho(i.defaultIsOpen,ur.isOpen),highlightedIndex:bs(i.items,i.isItemDisabled,i.defaultHighlightedIndex),selectedItem:i.items[r.index]};break;case _s:{var s=r.key,d=""+e.inputValue+s,f=!e.isOpen&&e.selectedItem?i.items.findIndex(function(C){return i.itemToKey(C)===i.itemToKey(e.selectedItem)}):e.highlightedIndex,v=m3({keysSoFar:d,highlightedIndex:f,items:i.items,itemToString:i.itemToString,isItemDisabled:i.isItemDisabled});c={inputValue:d,highlightedIndex:v,isOpen:!0}}break;case Df:{var h=r.altKey,g=e.isOpen?hi(e.highlightedIndex,1,i.items,i.isItemDisabled):h&&e.selectedItem==null?-1:ta(i.items,i.initialHighlightedIndex,i.defaultHighlightedIndex,i.isItemDisabled,i.itemToKey,e.selectedItem,e.highlightedIndex,1);c={highlightedIndex:g,isOpen:!0}}break;case Bf:{var b=r.altKey;if(e.isOpen&&b)c=ys(i.items,i.itemToString,i.defaultIsOpen,i.defaultHighlightedIndex,e.highlightedIndex,!1);else{var _=e.isOpen?hi(e.highlightedIndex,-1,i.items,i.isItemDisabled):ta(i.items,i.initialHighlightedIndex,i.defaultHighlightedIndex,i.isItemDisabled,i.itemToKey,e.selectedItem,e.highlightedIndex,-1);c={highlightedIndex:_,isOpen:!0}}}break;case $f:case Wf:c=ys(i.items,i.itemToString,i.defaultIsOpen,i.defaultHighlightedIndex,e.highlightedIndex,!1);break;case Ff:c={highlightedIndex:qa(0,!1,i.items,i.isItemDisabled),isOpen:!0};break;case zf:c={highlightedIndex:qa(i.items.length-1,!0,i.items,i.isItemDisabled),isOpen:!0};break;case Uf:c={highlightedIndex:hi(e.highlightedIndex,-10,i.items,i.isItemDisabled)};break;case Hf:c={highlightedIndex:hi(e.highlightedIndex,10,i.items,i.isItemDisabled)};break;case jf:c={isOpen:!1,highlightedIndex:-1};break;case xs:c=on({isOpen:!1,highlightedIndex:-1},e.highlightedIndex>=0&&i.items.length&&{selectedItem:i.items[e.highlightedIndex]});break;case Kf:c={selectedItem:r.selectedItem};break;default:return Z1(e,i,r,ig)}return on({},e,c)}var h3=["onClick"],g3=["onMouseLeave","refKey","ref","aria-label"],b3=["onBlur","onClick","onPress","onKeyDown","refKey","ref"],y3=["item","index","onMouseMove","onClick","onMouseDown","onPress","refKey","disabled","ref"];$l.stateChangeTypes=ig;function $l(e){e===void 0&&(e={});var r=on({},zl,e),o=r.items,i=r.isItemDisabled,c=r.scrollIntoView,s=r.environment,d=r.getA11yStatusMessage,f=H1(v3,r,G1,Y1),v=f[0],h=f[1],g=v.isOpen,b=v.highlightedIndex,_=v.selectedItem,C=v.inputValue,T=p.useRef(null),E=p.useRef(null),w=p.useRef({}),O=p.useRef(null),P=K1(r),A=Af(v);Pf(d,v,[g,b,_,C],s);var j=X1(c,b,g,E,w,P.getItemId);p.useEffect(function(){return O.current=Lf(function(S){S({type:cf,inputValue:""})},500),function(){var S;(S=O.current)==null||S.cancel()}},[]),p.useEffect(function(){C&&(O.current==null||O.current(h))},[h,C]),p.useEffect(function(){var S=gi(r.isOpen,r.initialIsOpen,r.defaultIsOpen,ur.isOpen);S&&T.current&&T.current.focus()},[]);var N=p.useCallback(function(){A.current.isOpen&&h({type:xs,source:"outside"})},[h,A]),D=p.useMemo(function(){return[E,T]},[]),J=q1(s,N,D),B=Mf();p.useEffect(function(){g||(w.current={})},[g]);var Q=p.useMemo(function(){return{ArrowDown:function(M){M.preventDefault(),h({type:Df,altKey:M.altKey})},ArrowUp:function(M){M.preventDefault(),h({type:Bf,altKey:M.altKey})},Home:function(M){M.preventDefault(),h({type:Ff})},End:function(M){M.preventDefault(),h({type:zf})},Escape:function(){A.current.isOpen&&h({type:jf})},Enter:function(M){M.preventDefault(),h({type:A.current.isOpen?$f:rs})},PageUp:function(M){A.current.isOpen&&(M.preventDefault(),h({type:Uf}))},PageDown:function(M){A.current.isOpen&&(M.preventDefault(),h({type:Hf}))}," ":function(M){M.preventDefault();var Y=A.current;if(!Y.isOpen){h({type:rs});return}Y.inputValue?h({type:_s,key:" "}):h({type:Wf})}}},[h,A]),K=p.useCallback(function(S){var M=S??{},Y=M.onClick,U=Mr(M,h3),oe=function(){var Z;(Z=T.current)==null||Z.focus()};return on({id:P.labelId,htmlFor:P.toggleButtonId,onClick:pt(Y,oe)},U)},[P]),z=p.useCallback(function(S,M){var Y,U=S??{},oe=U.onMouseLeave,V=U.refKey,Z=V===void 0?"ref":V,me=U.ref,ce=U["aria-label"],ke=Mr(U,g3),Ee=M??{};Ee.suppressRefError;var Fe=function(){h({type:Q1})};return on((Y={},Y[Z]=$o(me,function(Ae){E.current=Ae}),Y.id=P.menuId,Y.role="listbox",Y["aria-label"]=ce,Y["aria-labelledby"]=ce?void 0:""+P.labelId,Y.onMouseLeave=pt(oe,Fe),Y),ke)},[h,B,P]),re=p.useCallback(function(S,M){var Y,U=S??{},oe=U.onBlur,V=U.onClick;U.onPress;var Z=U.onKeyDown,me=U.refKey,ce=me===void 0?"ref":me,ke=U.ref,Ee=Mr(U,b3),Fe=M??{};Fe.suppressRefError;var Ae=function(){h({type:rs})},tn=function(){A.current.isOpen&&!J.current.isMouseDown&&h({type:xs})},rn=function(an){var Oe=gs(an);Oe&&Oe in Q?Q[Oe](an):/^\S{1}$/.test(Oe)&&h({type:_s,key:Oe})},nn=on((Y={},Y[ce]=$o(ke,function(Qe){T.current=Qe}),Y["aria-activedescendant"]=g&&b>-1?P.getItemId(b):"",Y["aria-controls"]=P.menuId,Y["aria-expanded"]=g,Y["aria-haspopup"]="listbox",Y["aria-labelledby"]=Ee["aria-label"]?void 0:""+P.labelId,Y.id=P.toggleButtonId,Y.role="combobox",Y.tabIndex=0,Y.onBlur=pt(oe,tn),Y),Ee);return Ee.disabled||Object.assign(nn,{onClick:pt(V,Ae),onKeyDown:pt(Z,rn)}),nn},[h,P,g,b,J,B,Q,A]),F=p.useCallback(function(S){var M,Y=S??{},U=Y.item,oe=Y.index,V=Y.onMouseMove,Z=Y.onClick,me=Y.onMouseDown;Y.onPress;var ce=Y.refKey,ke=ce===void 0?"ref":ce,Ee=Y.disabled,Fe=Y.ref,Ae=Mr(Y,y3);Ee!==void 0&&console.warn('Passing "disabled" as an argument to getItemProps is not supported anymore. Please use the isItemDisabled prop from useSelect.');var tn=Rf(U,oe,o,"Pass either item or index to getItemProps!"),rn=tn[0],nn=tn[1],Qe=i(rn,nn),an=function(){J.current.isTouchEnd||nn===A.current.highlightedIndex||(j(),h({type:J1,index:nn,disabled:Qe}))},Oe=function(){h({type:Vf,index:nn})},Pe=function(De){return De.preventDefault()},Ce=on((M={},M[ke]=$o(Fe,function(je){je&&(w.current[P.getItemId(nn)]=je)}),M["aria-disabled"]=Qe,M["aria-selected"]=rn===_,M.id=P.getItemId(nn),M.role="option",M.onMouseMove=pt(V,an),M.onMouseDown=pt(me,Pe),M),Ae);return Qe||Object.assign(Ce,{onClick:pt(Z,Oe)}),Ce},[o,i,_,P,J,j,h,A]),H=p.useCallback(function(){h({type:eg})},[h]),fe=p.useCallback(function(){h({type:tg})},[h]),ne=p.useCallback(function(){h({type:ng})},[h]),ee=p.useCallback(function(S){h({type:rg,highlightedIndex:S})},[h]),I=p.useCallback(function(S){h({type:Kf,selectedItem:S})},[h]),$=p.useCallback(function(){h({type:og})},[h]),q=p.useCallback(function(S){h({type:cf,inputValue:S})},[h]);return{getToggleButtonProps:re,getLabelProps:K,getMenuProps:z,getItemProps:F,toggleMenu:H,openMenu:ne,closeMenu:fe,setHighlightedIndex:ee,selectItem:I,reset:$,setInputValue:q,highlightedIndex:b,isOpen:g,selectedItem:_,inputValue:C}}function _3(e){var r=G1(e),o=r.selectedItem,i=r.inputValue;return i===""&&o&&e.defaultInputValue===void 0&&e.initialInputValue===void 0&&e.inputValue===void 0&&(i=e.itemToString(o)),on({},r,{inputValue:i})}var Gf=0,qf=1,Xf=2,Yf=3,Zf=4,Qf=5,Jf=6,ep=7,np=8,ks=9,tp=10,ag=11,lg=12,rp=13,cg=14,sg=15,ug=16,dg=17,fg=18,op=19,pg=20,mg=21,ip=22,vg=Object.freeze({__proto__:null,ControlledPropUpdatedSelectedItem:ip,FunctionCloseMenu:dg,FunctionOpenMenu:ug,FunctionReset:mg,FunctionSelectItem:op,FunctionSetHighlightedIndex:fg,FunctionSetInputValue:pg,FunctionToggleMenu:sg,InputBlur:ks,InputChange:np,InputClick:tp,InputKeyDownArrowDown:Gf,InputKeyDownArrowUp:qf,InputKeyDownEnd:Zf,InputKeyDownEnter:ep,InputKeyDownEscape:Xf,InputKeyDownHome:Yf,InputKeyDownPageDown:Jf,InputKeyDownPageUp:Qf,ItemClick:rp,ItemMouseMove:lg,MenuMouseLeave:ag,ToggleButtonClick:cg});function x3(e,r,o,i){var c=p.useRef(null),s=U1(e,r,o,i),d=s[0],f=s[1],v=Ds();return p.useEffect(function(){if(r.selectedItem!==void 0){if(!v){var h=r.itemToKey(r.selectedItem)!==r.itemToKey(c.current);h&&f({type:ip,inputValue:r.itemToString(r.selectedItem)})}c.current=d.selectedItem===c.current?r.selectedItem:d.selectedItem}},[d.selectedItem,r.selectedItem]),[hs(d,r),f]}on({},Fl,{items:Ue.array.isRequired,isItemDisabled:Ue.func,inputValue:Ue.string,defaultInputValue:Ue.string,initialInputValue:Ue.string,inputId:Ue.string,onInputValueChange:Ue.func});function k3(e,r){var o=r.type,i=r.props,c;switch(o){case rp:c={isOpen:ho(i.defaultIsOpen,ur.isOpen),highlightedIndex:bs(i.items,i.isItemDisabled,i.defaultHighlightedIndex),selectedItem:i.items[r.index],inputValue:i.itemToString(i.items[r.index])};break;case Gf:e.isOpen?c={highlightedIndex:hi(e.highlightedIndex,1,i.items,i.isItemDisabled,!0)}:c={highlightedIndex:r.altKey&&e.selectedItem==null?-1:ta(i.items,i.initialHighlightedIndex,i.defaultHighlightedIndex,i.isItemDisabled,i.itemToKey,e.selectedItem,e.highlightedIndex,1),isOpen:i.items.length>=0};break;case qf:e.isOpen?r.altKey?c=ys(i.items,i.itemToString,i.defaultIsOpen,i.defaultHighlightedIndex,e.highlightedIndex,!0):c={highlightedIndex:hi(e.highlightedIndex,-1,i.items,i.isItemDisabled,!0)}:c={highlightedIndex:ta(i.items,i.initialHighlightedIndex,i.defaultHighlightedIndex,i.isItemDisabled,i.itemToKey,e.selectedItem,e.highlightedIndex,-1),isOpen:i.items.length>=0};break;case ep:c=ys(i.items,i.itemToString,i.defaultIsOpen,i.defaultHighlightedIndex,e.highlightedIndex,!0);break;case Xf:c=on({isOpen:!1,highlightedIndex:-1},!e.isOpen&&{selectedItem:null,inputValue:""});break;case Qf:c={highlightedIndex:hi(e.highlightedIndex,-10,i.items,i.isItemDisabled,!0)};break;case Jf:c={highlightedIndex:hi(e.highlightedIndex,10,i.items,i.isItemDisabled,!0)};break;case Yf:c={highlightedIndex:qa(0,!1,i.items,i.isItemDisabled)};break;case Zf:c={highlightedIndex:qa(i.items.length-1,!0,i.items,i.isItemDisabled)};break;case ks:c=on({isOpen:!1,highlightedIndex:-1},e.highlightedIndex>=0&&i.items.length&&r.selectItem&&{selectedItem:i.items[e.highlightedIndex],inputValue:i.itemToString(i.items[e.highlightedIndex])});break;case np:c={isOpen:!0,highlightedIndex:bs(i.items,i.isItemDisabled,i.defaultHighlightedIndex),inputValue:r.inputValue};break;case tp:c={isOpen:!e.isOpen,highlightedIndex:e.isOpen?-1:ta(i.items,i.initialHighlightedIndex,i.defaultHighlightedIndex,i.isItemDisabled,i.itemToKey,e.selectedItem,e.highlightedIndex,0)};break;case op:c={selectedItem:r.selectedItem,inputValue:i.itemToString(r.selectedItem)};break;case ip:c={inputValue:r.inputValue};break;default:return Z1(e,i,r,vg)}return on({},e,c)}var w3=["onMouseLeave","refKey","ref","aria-label"],C3=["item","index","refKey","ref","onMouseMove","onMouseDown","onClick","onPress","disabled"],E3=["onClick","onPress","refKey","ref"],S3=["aria-label","onKeyDown","onChange","onInput","onBlur","onChangeText","onClick","refKey","ref"];Lt.stateChangeTypes=vg;function Lt(e){e===void 0&&(e={});var r=on({},zl,e),o=r.items,i=r.isItemDisabled,c=r.scrollIntoView,s=r.environment,d=r.getA11yStatusMessage,f=x3(k3,r,_3,Y1),v=f[0],h=f[1],g=v.isOpen,b=v.highlightedIndex,_=v.selectedItem,C=v.inputValue,T=p.useRef(null),E=p.useRef({}),w=p.useRef(null),O=p.useRef(null),P=Ds(),A=K1(r),j=p.useRef(),N=Af(v);Pf(d,v,[g,b,_,C],s);var D=X1(c,b,g,T,E,A.getItemId);p.useEffect(function(){var U=gi(r.isOpen,r.initialIsOpen,r.defaultIsOpen,ur.isOpen);U&&w.current&&w.current.focus()},[]),p.useEffect(function(){P||(j.current=o.length)});var J=p.useCallback(function(){N.current.isOpen&&h({type:ks,source:"outside"})},[h,N]),B=p.useMemo(function(){return[T,O,w]},[]),Q=q1(s,J,B),K=Mf();p.useEffect(function(){g||(E.current={})},[g]),p.useEffect(function(){var U;!g||!(s!=null&&s.document)||!((U=w.current)!=null&&U.focus)||s.document.activeElement!==w.current&&w.current.focus()},[g,s]);var z=p.useMemo(function(){return{ArrowDown:function(oe){oe.preventDefault(),h({type:Gf,altKey:oe.altKey})},ArrowUp:function(oe){oe.preventDefault(),h({type:qf,altKey:oe.altKey})},Home:function(oe){N.current.isOpen&&(oe.preventDefault(),h({type:Yf}))},End:function(oe){N.current.isOpen&&(oe.preventDefault(),h({type:Zf}))},Escape:function(oe){var V=N.current;(V.isOpen||V.inputValue||V.selectedItem||V.highlightedIndex>-1)&&(oe.preventDefault(),h({type:Xf}))},Enter:function(oe){var V=N.current;!V.isOpen||oe.which===229||(oe.preventDefault(),h({type:ep}))},PageUp:function(oe){N.current.isOpen&&(oe.preventDefault(),h({type:Qf}))},PageDown:function(oe){N.current.isOpen&&(oe.preventDefault(),h({type:Jf}))}}},[h,N]),re=p.useCallback(function(U){return on({id:A.labelId,htmlFor:A.inputId},U)},[A]),F=p.useCallback(function(U,oe){var V,Z=U??{},me=Z.onMouseLeave,ce=Z.refKey,ke=ce===void 0?"ref":ce,Ee=Z.ref,Fe=Z["aria-label"],Ae=Mr(Z,w3),tn=oe??{};return tn.suppressRefError,on((V={},V[ke]=$o(Ee,function(rn){T.current=rn}),V.id=A.menuId,V.role="listbox",V["aria-label"]=Fe,V["aria-labelledby"]=Fe?void 0:""+A.labelId,V.onMouseLeave=pt(me,function(){h({type:ag})}),V),Ae)},[h,K,A]),H=p.useCallback(function(U){var oe,V,Z=U??{},me=Z.item,ce=Z.index,ke=Z.refKey,Ee=ke===void 0?"ref":ke,Fe=Z.ref,Ae=Z.onMouseMove,tn=Z.onMouseDown,rn=Z.onClick;Z.onPress;var nn=Z.disabled,Qe=Mr(Z,C3);nn!==void 0&&console.warn('Passing "disabled" as an argument to getItemProps is not supported anymore. Please use the isItemDisabled prop from useCombobox.');var an=Rf(me,ce,o,"Pass either item or index to getItemProps!"),Oe=an[0],Pe=an[1],Ce=i(Oe,Pe),je="onClick",De=rn,qe=function(){Q.current.isTouchEnd||Pe===N.current.highlightedIndex||(D(),h({type:lg,index:Pe,disabled:Ce}))},cn=function(){h({type:rp,index:Pe})},sn=function(Xe){return Xe.preventDefault()};return on((oe={},oe[Ee]=$o(Fe,function(ze){ze&&(E.current[A.getItemId(Pe)]=ze)}),oe["aria-disabled"]=Ce,oe["aria-selected"]=Pe===b,oe.id=A.getItemId(Pe),oe.role="option",oe),!Ce&&(V={},V[je]=pt(De,cn),V),{onMouseMove:pt(Ae,qe),onMouseDown:pt(tn,sn)},Qe)},[h,A,o,i,b,Q,D,N]),fe=p.useCallback(function(U){var oe,V=U??{},Z=V.onClick;V.onPress;var me=V.refKey,ce=me===void 0?"ref":me,ke=V.ref,Ee=Mr(V,E3),Fe=function(){h({type:cg})};return on((oe={},oe[ce]=$o(ke,function(Ae){O.current=Ae}),oe["aria-controls"]=A.menuId,oe["aria-expanded"]=g,oe.id=A.toggleButtonId,oe.tabIndex=-1,oe),!Ee.disabled&&on({},{onClick:pt(Z,Fe)}),Ee)},[h,g,A]),ne=p.useCallback(function(U,oe){var V,Z=U??{},me=Z["aria-label"],ce=Z.onKeyDown,ke=Z.onChange,Ee=Z.onInput,Fe=Z.onBlur;Z.onChangeText;var Ae=Z.onClick,tn=Z.refKey,rn=tn===void 0?"ref":tn,nn=Z.ref,Qe=Mr(Z,S3),an=oe??{};an.suppressRefError;var Oe=function(ze){var Xe=gs(ze);if(Xe&&Xe in z){var fn=Xe;z[fn](ze)}},Pe=function(ze){h({type:np,inputValue:ze.target.value})},Ce=function(ze){if(s!=null&&s.document&&N.current.isOpen&&!Q.current.isMouseDown){var Xe=ze.relatedTarget===null&&s.document.activeElement!==s.document.body;h({type:ks,selectItem:!Xe})}},je=function(){h({type:tp})},De="onChange",qe={};if(!Qe.disabled){var cn;qe=(cn={},cn[De]=pt(ke,Ee,Pe),cn.onKeyDown=pt(ce,Oe),cn.onBlur=pt(Fe,Ce),cn.onClick=pt(Ae,je),cn)}return on((V={},V[rn]=$o(nn,function(sn){w.current=sn}),V["aria-activedescendant"]=g&&b>-1?A.getItemId(b):"",V["aria-autocomplete"]="list",V["aria-controls"]=A.menuId,V["aria-expanded"]=g,V["aria-labelledby"]=me?void 0:A.labelId,V["aria-label"]=me,V.autoComplete="off",V.id=A.inputId,V.role="combobox",V.value=C,V),qe,Qe)},[h,A,s,z,g,b,C,Q,K,N]),ee=p.useCallback(function(){h({type:sg})},[h]),I=p.useCallback(function(){h({type:dg})},[h]),$=p.useCallback(function(){h({type:ug})},[h]),q=p.useCallback(function(U){h({type:fg,highlightedIndex:U})},[h]),S=p.useCallback(function(U){h({type:op,selectedItem:U})},[h]),M=p.useCallback(function(U){h({type:pg,inputValue:U})},[h]),Y=p.useCallback(function(){h({type:mg})},[h]);return{getItemProps:H,getLabelProps:re,getMenuProps:F,getInputProps:ne,getToggleButtonProps:fe,toggleMenu:ee,openMenu:$,closeMenu:I,setHighlightedIndex:q,setInputValue:M,selectItem:S,reset:Y,highlightedIndex:b,isOpen:g,selectedItem:_,inputValue:C}}var ws={activeIndex:-1,selectedItems:[]};function T3(e){var r=gi(e.activeIndex,e.initialActiveIndex,e.defaultActiveIndex,ws.activeIndex),o=gi(e.selectedItems,e.initialSelectedItems,e.defaultSelectedItems,ws.selectedItems);return{activeIndex:r,selectedItems:o}}function c0(e){if(e.shiftKey||e.metaKey||e.ctrlKey||e.altKey)return!1;var r=e.target;return!(r instanceof HTMLInputElement&&r.value!==""&&(r.selectionStart!==0||r.selectionEnd!==0))}function I3(e,r){return e.selectedItems===r.selectedItems&&e.activeIndex===r.activeIndex}Fl.stateReducer,Fl.itemToKey,Fl.environment,Ue.array,Ue.array,Ue.array,Ue.func,Ue.number,Ue.number,Ue.number,Ue.func,Ue.func,Ue.string,Ue.string;var O3={itemToKey:zl.itemToKey,stateReducer:zl.stateReducer,environment:zl.environment,keyNavigationNext:"ArrowRight",keyNavigationPrevious:"ArrowLeft"},ap=0,lp=1,cp=2,sp=3,up=4,dp=5,fp=6,pp=7,mp=8,vp=9,hp=10,gp=11,bp=12,N3=Object.freeze({__proto__:null,DropdownClick:pp,DropdownKeyDownBackspace:fp,DropdownKeyDownNavigationPrevious:dp,FunctionAddSelectedItem:mp,FunctionRemoveSelectedItem:vp,FunctionReset:bp,FunctionSetActiveIndex:gp,FunctionSetSelectedItems:hp,SelectedItemClick:ap,SelectedItemKeyDownBackspace:cp,SelectedItemKeyDownDelete:lp,SelectedItemKeyDownNavigationNext:sp,SelectedItemKeyDownNavigationPrevious:up});function A3(e,r){var o=r.type,i=r.index,c=r.selectedItem,s=r.props,d=e.activeIndex,f=e.selectedItems,v;switch(o){case ap:v={activeIndex:i};break;case up:v={activeIndex:d-1<0?0:d-1};break;case sp:v={activeIndex:d+1>=f.length?-1:d+1};break;case cp:case lp:{if(d<0)break;var h=d;f.length===1?h=-1:d===f.length-1&&(h=f.length-2),v=on({selectedItems:[].concat(f.slice(0,d),f.slice(d+1))},{activeIndex:h});break}case dp:v={activeIndex:f.length-1};break;case fp:v={selectedItems:f.slice(0,f.length-1)};break;case mp:v={selectedItems:[].concat(f,[c])};break;case pp:v={activeIndex:-1};break;case vp:{var g=d,b=f.findIndex(function(T){return s.itemToKey(T)===s.itemToKey(c)});if(b<0)break;f.length===1?g=-1:b===f.length-1&&(g=f.length-2),v={selectedItems:[].concat(f.slice(0,b),f.slice(b+1)),activeIndex:g};break}case hp:{var _=r.selectedItems;v={selectedItems:_};break}case gp:{var C=r.activeIndex;v={activeIndex:C};break}case bp:v={activeIndex:ho(s.defaultActiveIndex,ws.activeIndex),selectedItems:ho(s.defaultSelectedItems,ws.selectedItems)};break;default:throw new Error("Reducer called without proper action type.")}return on({},e,v)}var L3=["refKey","ref","onClick","onKeyDown","selectedItem","index"],R3=["refKey","ref","onKeyDown","onClick","preventKeyAction"];Ji.stateChangeTypes=N3;function Ji(e){e===void 0&&(e={});var r=on({},O3,e),o=r.getA11yStatusMessage,i=r.environment,c=r.keyNavigationNext,s=r.keyNavigationPrevious,d=H1(A3,r,T3,I3),f=d[0],v=d[1],h=f.activeIndex,g=f.selectedItems,b=Ds(),_=p.useRef(null),C=p.useRef(null);C.current===null&&(C.current=new Map),Pf(o,f,[h,g],i),p.useEffect(function(){if(!b)if(h===-1&&_.current)_.current.focus();else{var B;(B=C.current.get(h))==null||B.focus()}},[h]);var T=Mf(),E=p.useMemo(function(){var B;return B={},B[s]=function(){v({type:up})},B[c]=function(){v({type:sp})},B.Delete=function(){v({type:lp})},B.Backspace=function(){v({type:cp})},B},[v,c,s]),w=p.useMemo(function(){var B;return B={},B[s]=function(Q){c0(Q)&&v({type:dp})},B.Backspace=function(K){c0(K)&&v({type:fp})},B},[v,s]),O=p.useCallback(function(B){var Q,K=B===void 0?{}:B,z=K.refKey,re=z===void 0?"ref":z,F=K.ref,H=K.onClick,fe=K.onKeyDown,ne=K.selectedItem,ee=K.index,I=Mr(K,L3),$=Rf(ne,ee,g,"Pass either item or index to getSelectedItemProps!"),q=$[1],S=q>-1&&q===h,M=function(){v({type:ap,index:q})},Y=function(oe){var V=gs(oe);V&&E[V]&&E[V](oe)};return on((Q={},Q[re]=$o(F,function(U){U?C.current.set(q,U):C.current.delete(q)}),Q.tabIndex=S?0:-1,Q.onClick=pt(H,M),Q.onKeyDown=pt(fe,Y),Q),I)},[v,g,h,E]),P=p.useCallback(function(B,Q){var K,z=B===void 0?{}:B,re=z.refKey,F=re===void 0?"ref":re,H=z.ref,fe=z.onKeyDown,ne=z.onClick,ee=z.preventKeyAction,I=ee===void 0?!1:ee,$=Mr(z,R3),q=Q===void 0?{}:Q;q.suppressRefError;var S=function(U){var oe=gs(U);oe&&w[oe]&&w[oe](U)},M=function(){v({type:pp})};return on((K={},K[F]=$o(H,function(Y){Y&&(_.current=Y)}),K),!I&&{onKeyDown:pt(fe,S),onClick:pt(ne,M)},$)},[v,w,T]),A=p.useCallback(function(B){v({type:mp,selectedItem:B})},[v]),j=p.useCallback(function(B){v({type:vp,selectedItem:B})},[v]),N=p.useCallback(function(B){v({type:hp,selectedItems:B})},[v]),D=p.useCallback(function(B){v({type:gp,activeIndex:B})},[v]),J=p.useCallback(function(){v({type:bp})},[v]);return{getSelectedItemProps:O,getDropdownProps:P,addSelectedItem:A,removeSelectedItem:j,setSelectedItems:N,setActiveIndex:D,reset:J,selectedItems:g,activeIndex:h}}var P3=on({},T0);P3.useId;Ue.func;function s0(e,r,o){var i=3>=arguments.length||arguments[3]===void 0||arguments[3],c=arguments.length>4&&arguments[4]!==void 0?arguments[4]:[],s=0,d=o||function(v,h){return!h||v.label.toLowerCase().includes(h.toLowerCase())},f=function(v){return c.some((function(h){return h.value===v.value}))};return Array.isArray(e)&&e.some((function(v){return"options"in v}))?e.flatMap((function(v){var h=v.options.filter((function(g){var b=d(g,r||"");return!(!i&&f(g))&&b})).map((function(g){return g.index=s++,g}));return h.length>0?[Object.assign(Object.assign({},v),{options:h})]:[]})):[{label:void 0,options:e.filter((function(v){var h=d(v,r||"");return!(!i&&f(v))&&h})).map((function(v){return v.index=s++,v}))}]}function Bs(e,r,o,i){var c=p.useState((function(){return s0(e,void 0,void 0,o,i)})),s=Ze(c,2),d=s[0],f=s[1],v=p.useState(""),h=Ze(v,2),g=h[0],b=h[1];return p.useEffect((function(){f(s0(e,g,r,o,i))}),[e,g,r,o,i]),{filteredOptions:d,filterOptions:function(_){b(_)},setFilteredOptions:f}}function M3(e,r,o,i,c,s,d,f,v,h,g,b,_,C,T,E){var w=p.useState(c||null),O=Ze(w,2),P=O[0],A=O[1],j=p.useRef(null),N=s!==void 0?s:P,D=p.useMemo((function(){return N?[N]:[]}),[N]),J=Bs(e,_,C,D),B=J.filteredOptions,Q=J.filterOptions,K=p.useMemo((function(){return B.flatMap((function(ee){return ee.options}))}),[B]),z=Lt({items:K,itemToString:function(ee){var I;return(I=ee==null?void 0:ee.label)!==null&&I!==void 0?I:""},itemToKey:function(ee){return(ee==null?void 0:ee.value)!==void 0?ee.value+"":""},isItemDisabled:function(ee){return!!ee.disabled},initialInputValue:d||(E?N==null?void 0:N.label:void 0)||"",selectedItem:N,isOpen:r,initialIsOpen:o,id:T,onIsOpenChange:function(ee){var I=ee.isOpen;E&&!I&&Q(""),I?g==null||g():h==null||h()},onInputValueChange:p.useCallback((function(ee){var I=ee.inputValue;E&&ee.type!==Lt.stateChangeTypes.InputChange||Q(I||""),v==null||v(I)}),[v,Q,E]),onSelectedItemChange:p.useCallback((function(ee){var I=ee.selectedItem;s===void 0&&A(I||null),I?(b==null||b(I),f==null||f(I),Q("")):(f==null||f(null),Q(""))}),[s,b,Q,f]),onStateChange:p.useCallback((function(ee){var I,$=ee.type;!i||$!==Lt.stateChangeTypes.ItemClick&&$!==Lt.stateChangeTypes.InputKeyDownEnter||(I=j.current)===null||I===void 0||I.focus()}),[i]),stateReducer:function(ee,I){var $=I.changes;switch(I.type){case Lt.stateChangeTypes.InputKeyDownEnter:case Lt.stateChangeTypes.ItemClick:case Lt.stateChangeTypes.FunctionSelectItem:return Object.assign(Object.assign({},$),E?{isOpen:!i}:{inputValue:null,isOpen:!i});case Lt.stateChangeTypes.InputBlur:case Lt.stateChangeTypes.ControlledPropUpdatedSelectedItem:return E?$:Object.assign(Object.assign({},$),{inputValue:null});default:return $}}}),re=z.isOpen,F=z.highlightedIndex,H=z.getInputProps,fe=z.reset,ne=z.selectItem;return{isOpen:re,inputValue:z.inputValue,highlightedIndex:F,selectedItem:N,getToggleButtonProps:z.getToggleButtonProps,getLabelProps:z.getLabelProps,getMenuProps:z.getMenuProps,getInputProps:function(ee){return H(Object.assign(Object.assign({},ee),{ref:j,onKeyDown:function(I){var $;if(($=ee==null?void 0:ee.onKeyDown)===null||$===void 0||$.call(ee,I),I.key===" "&&!I.defaultPrevented&&re&&F>=0){var q=K[F];q&&!q.disabled&&(I.preventDefault(),ne(q))}}}))},getItemProps:z.getItemProps,reset:function(){s===void 0&&A(null),fe(),Q("")},filteredOptions:B,openMenu:z.openMenu,toggleMenu:z.toggleMenu,closeMenu:z.closeMenu}}var hg=p.createContext(void 0);function yo(){var e=p.useContext(hg);if(e===void 0)throw Error("useDropdownContext must be used within a DropdownProvider");return e}var D3={name:"matchWidth",fn:function(e){return Object.assign(e.elements.floating.style,{width:e.rects.reference.width+"px"}),{}}};function gg(e,r){var o={};for(var i in e)Object.prototype.hasOwnProperty.call(e,i)&&0>r.indexOf(i)&&(o[i]=e[i]);if(e!=null&&typeof Object.getOwnPropertySymbols=="function"){var c=0;for(i=Object.getOwnPropertySymbols(e);i.length>c;c++)0>r.indexOf(i[c])&&Object.prototype.propertyIsEnumerable.call(e,i[c])&&(o[i[c]]=e[i[c]])}return o}var Ud={wrapper:"wrapper_8126d4bc8c",groupTitle:"groupTitle_aeac8c2e15",sticky:"sticky_ba07e308d6"};(function(e){var r="s_id-87eb930dd60f_4_2_2";if(typeof document<"u"){var o=document.head||document.getElementsByTagName("head")[0];if(o.querySelector("#"+r))return;var i=document.createElement("style");i.id=r,o.firstChild?o.insertBefore(i,o.firstChild):o.appendChild(i),i.appendChild(document.createTextNode(e))}else globalThis.injectedStyles&&(globalThis.injectedStyles[r]=e)})(`/* stylelint-disable */
/* stylelint-enable */
.wrapper_8126d4bc8c {
  overflow-y: auto;
  padding: 0;
  margin: 0;
}
.wrapper_8126d4bc8c::-webkit-scrollbar {
  width: 4px;
  height: 6px;
}
.wrapper_8126d4bc8c::-webkit-scrollbar-thumb {
  background-color: var(--ui-border-color);
  border-radius: 4px;
}
.wrapper_8126d4bc8c .groupTitle_aeac8c2e15 {
  color: var(--secondary-text-color);
  padding: var(--space-8) var(--space-4);
  background-color: var(--secondary-background-color);
}
.wrapper_8126d4bc8c .groupTitle_aeac8c2e15.sticky_ba07e308d6 {
  position: sticky;
  top: 0;
}
.wrapper_8126d4bc8c > li:not(:last-child) {
  margin-bottom: 2px;
}`);p.createContext({activeItemIndex:-1,updateFocusedItem:pn,registerItem:pn,size:"medium"});var B3=p.createContext(void 0),j3=function(){return p.useContext(B3)};function F3(e){var r,o,i,c,s,d,f=j3();return f?{id:(s=e.id)!==null&&s!==void 0?s:f.id,component:e.component!=="li"?e.component:f.component,size:e.size!=="medium"?e.size:f.size,highlighted:e.highlighted!==void 0?e.highlighted:f.highlighted,role:(d=e.role)!==null&&d!==void 0?d:f.role,itemProps:Object.assign({tabIndex:f.tabIndex},e.itemProps),refCallback:f.refCallback}:{id:e.id,component:(r=e.component)!==null&&r!==void 0?r:"li",size:(o=e.size)!==null&&o!==void 0?o:"medium",highlighted:(i=e.highlighted)!==null&&i!==void 0&&i,role:e.role,itemProps:(c=e.itemProps)!==null&&c!==void 0?c:{},refCallback:void 0}}var mo={wrapper:"wrapper_a694e21114","focus-visible":"focus-visible_30c08358f0",highlighted:"highlighted_99a563793a",disabled:"disabled_56bbea76ca",readOnly:"readOnly_eb478fc9fa",selected:"selected_7323727cbd",small:"small_612c40452e",medium:"medium_629ebbfdc4",large:"large_9bb707fd03",avatar:"avatar_64f2f50885",icon:"icon_1951d5e6b8",indent:"indent_e8ece16edb",endElement:"endElement_e1b84404e0"};(function(e){var r="s_id-fb2c5ea2db1c_4_1_4";if(typeof document<"u"){var o=document.head||document.getElementsByTagName("head")[0];if(o.querySelector("#"+r))return;var i=document.createElement("style");i.id=r,o.firstChild?o.insertBefore(i,o.firstChild):o.appendChild(i),i.appendChild(document.createTextNode(e))}else globalThis.injectedStyles&&(globalThis.injectedStyles[r]=e)})(`/* stylelint-disable */
/* stylelint-enable */
.wrapper_a694e21114 {
  display: flex;
  align-items: center;
  gap: var(--space-4);
  border-radius: var(--border-radius-small);
  color: var(--primary-text-color);
  cursor: pointer;
}
.wrapper_a694e21114:focus-visible, .wrapper_a694e21114.focus-visible_30c08358f0 {
  outline: none;
  z-index: 11;
  border-radius: 4px;
  box-shadow: 0 0 0 3px hsla(209, 100%, 50%, 0.5) inset, 0 0 0 1px var(--primary-hover-color) inset;
}
.wrapper_a694e21114:focus:not(.focus-visible_30c08358f0) {
  outline: none;
}
.wrapper_a694e21114.highlighted_99a563793a, .wrapper_a694e21114:hover:not(.disabled_56bbea76ca):not(.readOnly_eb478fc9fa) {
  background-color: var(--primary-background-hover-color);
}
.wrapper_a694e21114.disabled_56bbea76ca {
  color: var(--disabled-text-color);
  cursor: not-allowed;
}
.wrapper_a694e21114.readOnly_eb478fc9fa {
  cursor: default;
}
.wrapper_a694e21114.selected_7323727cbd {
  background-color: var(--primary-selected-color);
}
.wrapper_a694e21114.selected_7323727cbd.highlighted_99a563793a, .wrapper_a694e21114.selected_7323727cbd:hover:not(.disabled_56bbea76ca):not(.readOnly_eb478fc9fa) {
  background-color: var(--primary-selected-hover-color);
}
.wrapper_a694e21114.small_612c40452e {
  padding: 6px var(--space-8);
}
.wrapper_a694e21114.medium_629ebbfdc4 {
  padding: 9px 12px;
}
.wrapper_a694e21114.large_9bb707fd03 {
  padding: 13px 12px;
}
.wrapper_a694e21114 .avatar_64f2f50885,
.wrapper_a694e21114 .icon_1951d5e6b8 {
  flex-shrink: 0;
}
.wrapper_a694e21114 .indent_e8ece16edb {
  width: 20px;
}
.wrapper_a694e21114 .endElement_e1b84404e0 {
  padding-inline-start: var(--space-8);
  margin-inline-start: auto;
  display: flex;
}`);function u0(e,r,o){switch(e.type){case"avatar":return x.createElement(aa,{className:mo.avatar,src:e.value,withoutBorder:!0,square:e.square,type:"img",customSize:20,disabled:r});case"icon":return x.createElement(ct,{className:mo.icon,icon:e.value,size:20});case"indent":return x.createElement("div",{className:mo.indent});case"suffix":return x.createElement(Vt,{type:o,color:"secondary",style:{maxWidth:"112px"}},e.value);case"custom":return e.render()}}var sf=p.forwardRef((function(e,r){var o=e.className,i=e.id,c=e.component,s=c===void 0?"li":c,d=e.size,f=d===void 0?"medium":d,v=e.selected,h=v!==void 0&&v,g=e.readOnly,b=g!==void 0&&g,_=e.highlighted,C=_!==void 0&&_,T=e.role,E=e.dir,w=E===void 0?"auto":E,O=e.itemRenderer,P=e.itemProps,A=P===void 0?{}:P,j=e.item,N=j===void 0?{}:j,D=p.useRef(null),J=Gn(r,D),B=F3({id:i,component:s,size:f,highlighted:C,role:T,itemProps:A});p.useEffect((function(){var q;(q=B.refCallback)===null||q===void 0||q.call(B,D.current)}),[B]);var Q=N.label,K=Q===void 0?"":Q,z=N.disabled,re=z!==void 0&&z,F=N.startElement,H=N.endElement,fe=N.tooltipProps,ne=fe===void 0?{}:fe,ee=p.useMemo((function(){return ue(mo.wrapper,pe(pe(pe(pe({},mo.selected,h),mo.disabled,re),mo.highlighted,B.highlighted),mo.readOnly,b),dn(mo,B.size),o)}),[h,re,B.highlighted,b,B.size,o]),I=B.size==="small"?"text2":"text1",$=B.component;return x.createElement(Qr,Object.assign({},ne,{content:ne==null?void 0:ne.content,position:w==="rtl"?"right":"left",containerSelector:"body"}),x.createElement($,Object.assign({id:B.id,ref:J,className:ee,role:B.role,"aria-selected":h,"aria-disabled":re||void 0},B.itemProps),O?O(N):x.createElement(x.Fragment,null,F&&u0(F,re,I),x.createElement(Vt,{type:I,color:"inherit",tooltipProps:{containerSelector:"body"}},K),H&&x.createElement("div",{className:mo.endElement},u0(H,re,I)))))})),z3=p.forwardRef((function(e,r){var o=e.options,i=e.selectedItems,c=e.highlightedIndex,s=e.menuAriaLabel,d=e.getMenuProps,f=e.getItemProps,v=e.size,h=v===void 0?"medium":v,g=e.withGroupDivider,b=g!==void 0&&g,_=e.dir,C=_===void 0?"ltr":_,T=e.itemRenderer,E=e.menuRenderer,w=e.noOptionsMessage,O=w===void 0?"No results":w,P=e.stickyGroupTitle,A=P!==void 0&&P,j=e.renderOptions,N=j===void 0||j,D=e.onScroll,J=e.maxMenuHeight,B=J===void 0?300:J,Q=h==="small"?"text2":"text1",K=N?o.every((function(z){var re;return((re=z.options)===null||re===void 0?void 0:re.length)===0}))?x.createElement("div",{role:"status"},typeof O=="string"?x.createElement(St,{justify:"center"},x.createElement(sf,{component:"div",item:{label:O,value:""},size:h,readOnly:!0})):O):o.map((function(z,re){var F;return x.createElement(x.Fragment,{key:(F=z.label)!==null&&F!==void 0?F:re},z.label&&x.createElement("li",{className:ue(Ud.groupTitle,pe({},Ud.sticky,A))},x.createElement(Vt,{type:Q,color:"inherit"},z.label)),z.options.map((function(H,fe){var ne,ee=(ne=f==null?void 0:f({item:H,index:H.index}))!==null&&ne!==void 0?ne:{},I=gg(ee,["aria-selected"]),$=c!==void 0&&c===H.index&&!H.disabled,q=(i==null?void 0:i.some((function(S){return(S==null?void 0:S.value)===H.value})))&&!H.disabled;return x.createElement(sf,{itemProps:I,key:typeof H.value=="string"?H.value:fe,size:h,highlighted:$,selected:q,itemRenderer:T,item:H,role:"option"})})),b&&o.length-1>re&&x.createElement(b1,null))})):null;return x.createElement("ul",Object.assign({ref:r,dir:C,className:Ud.wrapper},d==null?void 0:d({"aria-label":s}),{onScroll:D,style:{maxHeight:B}}),E&&N?E({children:K,filteredOptions:o,selectedItem:(i==null?void 0:i[0])||null,selectedItems:i||[]}):K)})),bg=function(){var e=yo(),r=e.filteredOptions,o=e.getMenuProps,i=e.selectedItem,c=e.selectedItems,s=e.multi;return x.createElement(z3,{size:e.size,options:r,selectedItems:(c==null?void 0:c.length)>0?c:i?[i]:[],highlightedIndex:e.highlightedIndex,menuAriaLabel:e.menuAriaLabel,getMenuProps:function(d){var f=(o==null?void 0:o(d))||{};return s?Object.assign(Object.assign({},f),{"aria-multiselectable":"true"}):f},getItemProps:e.getItemProps,withGroupDivider:e.withGroupDivider,stickyGroupTitle:e.stickyGroupTitle,dir:e.dir,itemRenderer:e.optionRenderer,noOptionsMessage:e.noOptionsMessage,renderOptions:!!e.boxMode||e.isOpen,onScroll:e.onScroll,maxMenuHeight:e.maxMenuHeight,menuRenderer:e.menuRenderer})},d0={menuVisible:"menuVisible_73164a77d4",menuHidden:"menuHidden_41ffac051e"};(function(e){var r="s_id-448dc11ee0f4_4_2_2";if(typeof document<"u"){var o=document.head||document.getElementsByTagName("head")[0];if(o.querySelector("#"+r))return;var i=document.createElement("style");i.id=r,o.firstChild?o.insertBefore(i,o.firstChild):o.appendChild(i),i.appendChild(document.createTextNode(e))}else globalThis.injectedStyles&&(globalThis.injectedStyles[r]=e)})(`.menuVisible_73164a77d4 {
  visibility: visible;
}

.menuHidden_41ffac051e {
  visibility: hidden;
}`);var $3=function(){var e=yo(),r=e.isOpen,o=e.menuWrapperClassName;return x.createElement(Rs,{className:ue(pe(pe({},d0.menuVisible,r),d0.menuHidden,!r),o),style:r?void 0:{padding:0}},x.createElement(bg,null))},at={triggerWrapper:"triggerWrapper_9a5631355f",small:"small_a9e5230655",placeholderText:"placeholderText_17a03cd166",medium:"medium_d1dc483c4f",large:"large_8ab9059ad4",inputWrapper:"inputWrapper_982ea8193c",multiSelected:"multiSelected_8a59a26b09",fullWidth:"fullWidth_fc98d9e942",hasSelected:"hasSelected_b002cf5c13",selectedItem:"selectedItem_bd48edcc18",faded:"faded_c4ead7d376",disabled:"disabled_ddcf1354e4",multiWrapper:"multiWrapper_db6affc3e9",multilineItem:"multilineItem_2600ef8b27",multilineChip:"multilineChip_f719c354e4",multilineChipRoot:"multilineChipRoot_cb4ce2c8be",actionsWrapper:"actionsWrapper_fcbacd6568",visuallyHidden:"visuallyHidden_2f51d91c8d"};(function(e){var r="s_id-91b51686c9f5_4_2_2";if(typeof document<"u"){var o=document.head||document.getElementsByTagName("head")[0];if(o.querySelector("#"+r))return;var i=document.createElement("style");i.id=r,o.firstChild?o.insertBefore(i,o.firstChild):o.appendChild(i),i.appendChild(document.createTextNode(e))}else globalThis.injectedStyles&&(globalThis.injectedStyles[r]=e)})(`/* stylelint-disable */
/* stylelint-enable */
.triggerWrapper_9a5631355f {
  flex-grow: 1;
  position: relative;
  min-width: 1px;
  display: flex;
  align-items: center;
  cursor: pointer;
  outline: none;
}
.triggerWrapper_9a5631355f.small_a9e5230655 {
  min-height: 32px;
}
.triggerWrapper_9a5631355f.small_a9e5230655 .placeholderText_17a03cd166 {
  padding-inline-start: var(--space-8);
}
.triggerWrapper_9a5631355f.medium_d1dc483c4f {
  min-height: 40px;
}
.triggerWrapper_9a5631355f.large_8ab9059ad4 {
  min-height: 48px;
}
.triggerWrapper_9a5631355f .inputWrapper_982ea8193c {
  border: none;
  width: 100%;
  background: transparent;
}
.triggerWrapper_9a5631355f .inputWrapper_982ea8193c.small_a9e5230655 {
  height: 24px;
  min-height: 24px;
}
.triggerWrapper_9a5631355f .inputWrapper_982ea8193c.multiSelected_8a59a26b09 {
  width: 48px;
  flex-shrink: 0;
  padding: 0 var(--space-4);
}
.triggerWrapper_9a5631355f .inputWrapper_982ea8193c.multiSelected_8a59a26b09.fullWidth_fc98d9e942 {
  width: 100%;
  flex-grow: 1;
}
.triggerWrapper_9a5631355f .inputWrapper_982ea8193c.hasSelected_b002cf5c13 {
  position: absolute;
  inset: 0;
  cursor: pointer;
}
.triggerWrapper_9a5631355f .selectedItem_bd48edcc18 {
  position: relative;
  pointer-events: none;
  inset: 0;
  padding-inline-start: 0;
  width: 100%;
  -webkit-font-smoothing: var(--font-smoothing-webkit);
  -moz-osx-font-smoothing: var(--font-smoothing-moz);
}
.triggerWrapper_9a5631355f .selectedItem_bd48edcc18.small_a9e5230655 {
  min-height: 32px;
  height: 32px;
}
.triggerWrapper_9a5631355f .selectedItem_bd48edcc18.medium_d1dc483c4f {
  min-height: 40px;
  height: 40px;
}
.triggerWrapper_9a5631355f .selectedItem_bd48edcc18.large_8ab9059ad4 {
  min-height: 48px;
  height: 48px;
}
.triggerWrapper_9a5631355f .selectedItem_bd48edcc18.faded_c4ead7d376 {
  opacity: 0.6;
}
.triggerWrapper_9a5631355f .placeholderText_17a03cd166 {
  padding-inline-start: var(--space-12);
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  cursor: pointer;
  color: var(--placeholder-color);
  -webkit-font-smoothing: var(--font-smoothing-webkit);
  -moz-osx-font-smoothing: var(--font-smoothing-moz);
}
.triggerWrapper_9a5631355f .placeholderText_17a03cd166.disabled_ddcf1354e4 {
  color: var(--disabled-text-color);
}
.multiWrapper_db6affc3e9 {
  padding: var(--space-4) 0 var(--space-4) var(--space-8);
  width: 100%;
}
.multilineItem_2600ef8b27 {
  min-width: 0;
  max-width: 100%;
}
.multilineChip_f719c354e4 {
  min-width: 0;
  max-width: 100%;
  flex-shrink: 1;
}
.multilineChipRoot_cb4ce2c8be {
  max-width: 100%;
}
.actionsWrapper_fcbacd6568 {
  padding: 0 var(--space-4);
}
.visuallyHidden_2f51d91c8d {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border: 0;
}`);var Ua=function(e){var r=e.inputSize,o=e.fullWidth,i=e.onKeyDown,c=e.inputRef,s=yo(),d=s.inputValue,f=s.autoFocus,v=s.disabled,h=s.readOnly,g=s.placeholder,b=s.multi,_=s.selectedItem,C=s.selectedItems,T=C===void 0?[]:C,E=s.inputAriaLabel,w=s["aria-label"],O=s.searchable,P=s.size,A=s.label,j=s.isOpen,N=s.getDropdownProps,D=s.getLabelProps,J=s.getInputProps,B=s.interactiveChips,Q=s.helperTextId,K=p.useRef(null),z=p.useMemo((function(){return b?(function(ee){return ee.map((function(I){return I.label||I.value||""})).filter(Boolean).join(", ")})(T):""}),[b,T]),re=c??K,F=b?T.length>0:!!_,H=N?N({preventKeyAction:B?!(!d||0>=d.length):j}):{},fe=D().id+"-selected-value",ne=[Q,z?fe:void 0].filter(Boolean).join(" ")||void 0;return x.createElement(x.Fragment,null,O?x.createElement(x.Fragment,null,x.createElement(S1,Object.assign({},J(Object.assign({"aria-labelledby":A?D().id:void 0,"aria-label":E||(A?void 0:w),"aria-describedby":ne,"aria-haspopup":"dialog",placeholder:F?"":g,ref:re,onKeyDown:i},H)),{inputRole:"combobox",value:d||"",autoFocus:f,size:r||P,className:ue(at.inputWrapper,pe(pe(pe(pe(pe({},at.hasSelected,!b&&_&&!d),at.small,r==="small"),at.multi,b&&F),at.multiSelected,b&&F&&r==="small"),at.fullWidth,o)),disabled:v,readOnly:h})),z&&x.createElement("span",{id:fe,className:at.visuallyHidden},z)):x.createElement(x.Fragment,null,!F&&g&&x.createElement(Vt,{color:"secondary",className:ue(at.placeholderText,pe({},at.disabled,!!v)),type:P==="small"?"text2":"text1"},g)))},W3={large:"medium",medium:"small",small:"xs"},yg=function(){var e=yo(),r=e.isOpen,o=e.reset,i=e.contextOnClear,c=e.disabled,s=e.clearable,d=e.readOnly,f=e.selectedItems,v=f===void 0?[]:f,h=e.toggleMenu,g=e.getMenuProps,b=e.loading,_=e.clearAriaLabel,C=e.boxMode,T=e.label,E=e["aria-label"],w=e.inputAriaLabel,O=e.multi?(v==null?void 0:v.length)>0:!!e.selectedItem,P=W3[e.size]||"small",A=T?(0,e.getLabelProps)().id:void 0,j=T?void 0:E||w;return d?null:x.createElement("div",{onKeyDown:function(N){N.stopPropagation()}},x.createElement(St,{className:at.actionsWrapper},b&&x.createElement(Ss,{size:P==="xs"?16:P==="small"?20:24,color:"secondary"}),O&&s&&!c&&x.createElement(Yr,{"data-testid":"dropdown-clear-button",icon:Gl,onClick:function(N){N.stopPropagation(),i?i():o()},size:P,"aria-label":_,hideTooltip:!0}),!C&&x.createElement(Yr,{icon:r?E1:If,size:P,disabled:c,"aria-controls":g().id,"aria-expanded":r,"aria-labelledby":A,"aria-label":j,hideTooltip:!0,tabIndex:-1,onClick:function(){h()}})))},yp=function(){var e,r=yo(),o=r.isFocused,i=r.selectedItem,c=r.searchable,s=r.size,d=r.valueRenderer,f=r.getToggleButtonProps,v=r.disabled,h=r.readOnly,g=r.error,b=r.label,_=r.getLabelProps,C=r["aria-label"],T=r.helperTextId,E=r.inlineSelectedValue,w=(E?!c:!r.inputValue)&&!!i;return x.createElement(St,{justify:"space-between",align:"center"},x.createElement("div",Object.assign({className:ue(at.triggerWrapper,dn(at,s))},c?{}:f({"aria-haspopup":"dialog","aria-labelledby":b?_().id:void 0,"aria-label":b?void 0:C,"aria-describedby":T,"aria-disabled":v?"true":void 0,"aria-invalid":g?"true":void 0,"aria-readonly":h?"true":void 0})),x.createElement(Ua,null),w&&x.createElement("div",{className:ue(at.selectedItem,pe({},at.faded,!E&&o&&c),dn(at,s))},x.createElement(sf,{component:"div",itemRenderer:d,size:s,readOnly:!0,item:Object.assign(Object.assign({},i),{disabled:v,startElement:((e=i.startElement)===null||e===void 0?void 0:e.type)==="indent"?void 0:i.startElement})}))),x.createElement(yg,null))};function U3(e){var r=e.containerRef,o=e.gap,i=e.deductedSpaceRef,c=e.deductedWidth,s=c===void 0?0:c,d=e.itemRefs,f=e.minVisibleCount,v=f===void 0?0:f,h=p.useState(0),g=Ze(h,2),b=g[0],_=g[1],C=p.useState(!1),T=Ze(C,2),E=T[0],w=T[1],O=p.useRef([]),P=p.useRef(0),A=p.useRef(!1),j=p.useCallback((function(){var B=r==null?void 0:r.current;if(B&&d.length){for(var Q=B.offsetWidth,K=Q-P.current-(Q>0?s:0),z=0,re=0,F=Math.min(d.length,O.current.length),H=0;F>H;H++){var fe=O.current[H],ne=H>0?fe+o:fe;if(z+ne>K)break;z+=ne,re++}_(Math.max(re,Math.min(v,F)))}else _(d.length)}),[r,d,o,v,s]),N=p.useCallback((function(){P.current=i!=null&&i.current?i.current.getBoundingClientRect().width:0}),[i]),D=p.useCallback((function(){if(!r.current||!d.length)return _(d.length),void w(!0);N();var B=d.map((function(Q){return Q.current})).filter((function(Q){return Q!==null}));if(B.length===0)return _(0),O.current=[],void w(!0);O.current=B.map((function(Q){return Q.getBoundingClientRect().width})),j(),w(!0)}),[r,d,j,N]),J=p.useCallback((function(){A.current||(A.current=!0,requestAnimationFrame((function(){try{D()}finally{A.current=!1}})))}),[D]);return Zr((function(){if(r.current){var B=new ResizeObserver((function(){d.length>0?O.current.length?(N(),j()):J():(_(0),O.current=[])}));return B.observe(r.current),i!=null&&i.current&&B.observe(i.current),function(){return B.disconnect()}}}),[r,i,N,j,J,d]),Zr((function(){d.length>0?(w(!1),D()):(_(0),O.current=[],w(!0))}),[d,D]),{visibleCount:b,hasMeasured:E}}var Gr={containerWrapper:"containerWrapper_0937f0ae8b",singleChip:"singleChip_383bf21be4",measuring:"measuring_d9b8e0ca03",hiddenChip:"hiddenChip_b00d56136a",inputAndCounterWrapper:"inputAndCounterWrapper_23d83b2989",inputWrapper:"inputWrapper_429d66fc76",chipWrapperWithOverflow:"chipWrapperWithOverflow_9e8626bda2",visibleChip:"visibleChip_cb4ce2c8be",hiddenChipsDialog:"hiddenChipsDialog_131d9cd50c",dialogChip:"dialogChip_cb4ce2c8be"};(function(e){var r="s_id-a777ca35d111_4_2_2";if(typeof document<"u"){var o=document.head||document.getElementsByTagName("head")[0];if(o.querySelector("#"+r))return;var i=document.createElement("style");i.id=r,o.firstChild?o.insertBefore(i,o.firstChild):o.appendChild(i),i.appendChild(document.createTextNode(e))}else globalThis.injectedStyles&&(globalThis.injectedStyles[r]=e)})(`.containerWrapper_0937f0ae8b {
  min-width: 1px;
  flex-grow: 1;
}
.containerWrapper_0937f0ae8b.singleChip_383bf21be4 > div:first-child {
  min-width: 50px;
  flex-shrink: 1;
}
.containerWrapper_0937f0ae8b.singleChip_383bf21be4 > div:first-child div {
  max-width: 100%;
}
.containerWrapper_0937f0ae8b.measuring_d9b8e0ca03 > div:not(.hiddenChip_b00d56136a) {
  opacity: 0;
}
.inputAndCounterWrapper_23d83b2989 {
  flex-grow: 1;
  min-width: 0;
}
.inputWrapper_429d66fc76 {
  flex-grow: 1;
}
.inputWrapper_429d66fc76 input {
  width: 100%;
}
.chipWrapperWithOverflow_9e8626bda2 {
  max-width: 100%;
  flex-shrink: 0;
}
.chipWrapperWithOverflow_9e8626bda2 .visibleChip_cb4ce2c8be {
  max-width: 100%;
}
.hiddenChip_b00d56136a {
  position: absolute;
  visibility: hidden;
  pointer-events: none;
  z-index: -1;
}
.hiddenChipsDialog_131d9cd50c {
  max-width: 192px;
}
.dialogChip_cb4ce2c8be {
  max-width: 100%;
}`);var uf=function(e){var r=e.item,o=e.onDelete,i=e.disabled,c=e.readOnly,s=e.className,d=(function(f){var v,h,g,b,_,C,T,E={};if(f!=null&&f.startElement)switch((v=f==null?void 0:f.startElement)===null||v===void 0?void 0:v.type){case"icon":E.leftIcon=(h=f==null?void 0:f.startElement)===null||h===void 0?void 0:h.value;break;case"avatar":E.leftAvatar=(g=f==null?void 0:f.startElement)===null||g===void 0?void 0:g.value;break;case"custom":E.leftRenderer=(b=f==null?void 0:f.startElement)===null||b===void 0?void 0:b.render()}if(f!=null&&f.endElement)switch((_=f==null?void 0:f.endElement)===null||_===void 0?void 0:_.type){case"icon":E.rightIcon=(C=f==null?void 0:f.endElement)===null||C===void 0?void 0:C.value;break;case"custom":E.rightRenderer=(T=f==null?void 0:f.endElement)===null||T===void 0?void 0:T.render()}return E})(r);return x.createElement(j1,Object.assign({label:r.label,closeButtonAriaLabel:"Remove "+r.label,onDelete:o,disabled:i,readOnly:c||r.removable===!1,noMargin:!0,className:s,color:r.chipColor||"primary"},d))};function f0(e){var r=e.selectedItems,o=e.onRemove,i=e.renderInput,c=e.disabled,s=e.readOnly,d=e.minVisibleCount,f=d===void 0?0:d,v=e.getChipContainerProps,h=e.badgeRef,g=p.useRef(null),b=p.useRef(null),_=p.useRef(null),C=p.useRef(null),T=Gn(h,C),E=p.useCallback((function(){requestAnimationFrame((function(){var K,z=(K=_.current)===null||K===void 0?void 0:K.querySelector("button, [href], input, [tabindex]:not([tabindex='-1'])");z==null||z.focus()}))}),[]),w=p.useCallback((function(K,z){z==="esckey"&&requestAnimationFrame((function(){var re,F,H=(re=C.current)!==null&&re!==void 0?re:(F=b.current)===null||F===void 0?void 0:F.querySelector('[data-testid="dropdown-overflow-counter"]');H==null||H.focus()}))}),[]),O=p.useMemo((function(){return r.map((function(){return p.createRef()}))}),[r]),P=U3({containerRef:g,itemRefs:O,gap:4,deductedSpaceRef:b,deductedWidth:i?48:0,minVisibleCount:r.length===1?1:f}),A=P.visibleCount,j=P.hasMeasured,N=p.useMemo((function(){var K=r.length>A?r.slice(A):[];return{hiddenItems:K,hiddenCount:K.length}}),[r,A]),D=N.hiddenItems,J=N.hiddenCount,B=p.useMemo((function(){return function(){return x.createElement(Rs,null,x.createElement(St,{direction:"column",gap:"xs",align:"start",ref:_,className:Gr.hiddenChipsDialog},D.map((function(K){return x.createElement(uf,{key:"dropdown-chip-dialog-"+K.value,item:K,onDelete:function(){return o(K)},className:Gr.dialogChip,disabled:c,readOnly:s})}))))}}),[D,o,c,s]),Q=p.useMemo((function(){return r.map((function(K,z){var re=A>z,F=re&&v?v(K,z):{},H=F.ref,fe=gg(F,["ref"]);return x.createElement("div",Object.assign({key:"dropdown-chip-visible-"+K.value,ref:function(ne){O[z].current=ne,typeof H=="function"&&H(ne)},className:ue(pe(pe({},Gr.chipWrapperWithOverflow,f!==void 0),Gr.hiddenChip,!re)),"aria-hidden":!re,"data-testid":"dropdown-chip-"+K.value},fe),x.createElement(uf,{item:K,onDelete:function(){return o(K)},disabled:c,readOnly:s,className:Gr.visibleChip}))}))}),[r,A,o,O,c,s,f,v]);return r!=null&&r.length?x.createElement(St,{align:"center",wrap:!1,gap:"xs",ref:g,role:"group","aria-label":"selected items",className:ue(Gr.containerWrapper,pe(pe({},Gr.singleChip,r.length===1),Gr.measuring,!j))},Q,x.createElement(St,{gap:"xs",className:Gr.inputAndCounterWrapper},J>0&&x.createElement("div",{ref:b,onClick:function(K){K.stopPropagation()},onKeyDown:function(K){var z,re;K.stopPropagation(),K.key==="ArrowLeft"&&(K.preventDefault(),(re=(z=O[A-1])===null||z===void 0?void 0:z.current)===null||re===void 0||re.focus())},onMouseDown:function(K){K.stopPropagation()}},x.createElement(Ls,{content:B,showTrigger:["click","enter"],hideTrigger:["clickoutside"],position:"bottom",moveBy:{main:4},hideWhenReferenceHidden:!0,addKeyboardHideShowTriggersByDefault:!0,onDialogDidShow:E,onDialogDidHide:w},x.createElement(j1,{ref:T,label:"+ "+J,readOnly:!0,noMargin:!0,"aria-label":"+".concat(J,". ").concat(r.length-J," items are visible out of ").concat(r.length),"data-testid":"dropdown-overflow-counter",className:Gr.overflowCounter,onClick:function(){},onMouseDown:function(K){K.preventDefault()}}))),i&&x.createElement("div",{className:Gr.inputWrapper},i()))):null}var _p=function(){var e=yo(),r=e.selectedItems,o=r===void 0?[]:r,i=e.contextOnOptionRemove,c=e.getSelectedItemProps,s=e.multiline,d=e.disabled,f=e.readOnly,v=e.error,h=e.size,g=e.searchable,b=e.getToggleButtonProps,_=e.label,C=e.getLabelProps,T=e["aria-label"],E=e.minVisibleCount,w=e.interactiveChips,O=e.helperTextId,P=o.length>0,A=p.useRef(null);return x.createElement(St,{justify:"space-between",align:"center"},x.createElement("div",Object.assign({className:ue(at.triggerWrapper,dn(at,h))},g?{}:b({"aria-haspopup":"dialog","aria-labelledby":_?C().id:void 0,"aria-label":_?void 0:T,"aria-describedby":O,"aria-disabled":d?"true":void 0,"aria-invalid":v?"true":void 0,"aria-readonly":f?"true":void 0})),w&&g&&!f?o.length===0?x.createElement(Ua,null):x.createElement("div",{className:at.multiWrapper,onKeyDown:function(j){j.key==="ArrowLeft"&&j.target instanceof HTMLInputElement&&!j.target.value&&A.current&&A.current.focus()}},x.createElement(f0,{disabled:d,readOnly:f,selectedItems:o,onRemove:function(j){return i==null?void 0:i(j)},renderInput:function(){return x.createElement(Ua,{inputSize:"small",fullWidth:!0})},getChipContainerProps:function(j,N){var D;return(D=c==null?void 0:c({selectedItem:j,index:N}))!==null&&D!==void 0?D:{}},badgeRef:A,minVisibleCount:E})):P?x.createElement("div",{className:at.multiWrapper},s?x.createElement(St,{gap:"xs",wrap:!0},o.map((function(j,N){var D,J;return x.createElement(St,{key:((J=(D=j.id)!==null&&D!==void 0?D:j.value)!==null&&J!==void 0?J:N)+"",className:at.multilineItem},x.createElement("div",{className:at.multilineChip},x.createElement(uf,{item:j,onDelete:function(){i==null||i(j)},readOnly:f,disabled:d,className:at.multilineChipRoot})),N===o.length-1&&x.createElement(Ua,{inputSize:"small"}))}))):x.createElement(f0,{disabled:d,readOnly:f,selectedItems:o,onRemove:function(j){i==null||i(j)},renderInput:g?function(){return x.createElement(Ua,{inputSize:"small",fullWidth:!0})}:void 0,minVisibleCount:E})):x.createElement(Ua,null)),x.createElement(yg,null))},H3=function(){var e=yo(),r=e.multi;return x.createElement(Ls,{open:!0,useDerivedStateFromProps:!0,positioningActive:e.isOpen,position:"bottom-start",moveBy:{main:4,secondary:0},observeContentResize:!0,showTrigger:[],hideTrigger:[],middleware:[D3],content:x.createElement($3,null),referenceWrapperElement:"div"},x.createElement(r?_p:yp,null))},za={boxModeContainer:"boxModeContainer_ab37721680",inputContainer:"inputContainer_e11e25532b",disabled:"disabled_1968ab9109",readOnly:"readOnly_15a3d029c6",error:"error_5dd54b6fcf",menuContainer:"menuContainer_519bc92cac"};(function(e){var r="s_id-f92aa28952f8_4_2_2";if(typeof document<"u"){var o=document.head||document.getElementsByTagName("head")[0];if(o.querySelector("#"+r))return;var i=document.createElement("style");i.id=r,o.firstChild?o.insertBefore(i,o.firstChild):o.appendChild(i),i.appendChild(document.createTextNode(e))}else globalThis.injectedStyles&&(globalThis.injectedStyles[r]=e)})(`.boxModeContainer_ab37721680 {
  display: flex;
  flex-direction: column;
  width: 100%;
}

.inputContainer_e11e25532b {
  --border-color: var(--ui-border-color);
  --background-color: var(--secondary-background-color);
  border-radius: var(--border-radius-small);
  box-shadow: inset 0 0 0 1px var(--border-color);
  background: var(--background-color);
  width: 100%;
}

.inputContainer_e11e25532b:hover {
  --border-color: var(--primary-text-color);
}

.inputContainer_e11e25532b:focus-within {
  --border-color: var(--primary-color);
}

.inputContainer_e11e25532b.disabled_1968ab9109 {
  --border-color: var(--disabled-background-color);
  --background-color: var(--disabled-background-color);
}

.inputContainer_e11e25532b.readOnly_15a3d029c6 {
  --border-color: var(--allgrey-background-color);
  --background-color: var(--allgrey-background-color);
}

.inputContainer_e11e25532b.error_5dd54b6fcf {
  --border-color: var(--negative-color);
}

.menuContainer_519bc92cac {
  width: 100%;
}`);var V3=function(){var e=yo(),r=e.multi,o=e.disabled,i=e.readOnly,c=e.error,s=e.menuWrapperClassName;return e.searchable?x.createElement(St,{direction:"column",gap:"xs",className:ue(za.boxModeContainer)},x.createElement("div",{className:ue(za.inputContainer,pe(pe(pe({},za.disabled,o),za.readOnly,i),za.error,c))},x.createElement(r?_p:yp,null)),x.createElement("div",{className:ue(za.menuContainer,s)},x.createElement(bg,null))):null},Fo={outerWrapper:"outerWrapper_519bc92cac",wrapper:"wrapper_c552e9faff",active:"active_99df3440f0",disabled:"disabled_c2a0e642f3",readOnly:"readOnly_61011cfea1",error:"error_5dd54b6fcf",boxMode:"boxMode_7a0c11770a",borderless:"borderless_ac13f183f9",helperText:"helperText_ae07e2efc3"};(function(e){var r="s_id-8dd14e35d33c_4_2_2";if(typeof document<"u"){var o=document.head||document.getElementsByTagName("head")[0];if(o.querySelector("#"+r))return;var i=document.createElement("style");i.id=r,o.firstChild?o.insertBefore(i,o.firstChild):o.appendChild(i),i.appendChild(document.createTextNode(e))}else globalThis.injectedStyles&&(globalThis.injectedStyles[r]=e)})(`.outerWrapper_519bc92cac {
  width: 100%;
}

.wrapper_c552e9faff {
  --border-color: var(--ui-border-color);
  --background-color: var(--secondary-background-color);
  border-radius: var(--border-radius-small);
  box-shadow: inset 0 0 0 1px var(--border-color);
  background: var(--background-color);
  cursor: pointer;
}

.wrapper_c552e9faff:hover {
  --border-color: var(--primary-text-color);
}

.wrapper_c552e9faff.active_99df3440f0, .wrapper_c552e9faff:focus {
  --border-color: var(--primary-color);
}

.wrapper_c552e9faff.disabled_c2a0e642f3 {
  --border-color: var(--disabled-background-color);
  --background-color: var(--disabled-background-color);
  cursor: not-allowed;
}

.wrapper_c552e9faff.readOnly_61011cfea1 {
  --border-color: var(--allgrey-background-color);
  --background-color: var(--allgrey-background-color);
  cursor: default;
}

.wrapper_c552e9faff.error_5dd54b6fcf {
  --border-color: var(--negative-color);
}

.wrapper_c552e9faff.boxMode_7a0c11770a {
  box-shadow: none;
  background: transparent;
  cursor: default;
}

.wrapper_c552e9faff.borderless_ac13f183f9 {
  --border-color: transparent;
}

.wrapper_c552e9faff.borderless_ac13f183f9:hover {
  --border-color: var(--primary-text-color);
}

.wrapper_c552e9faff.borderless_ac13f183f9.active_99df3440f0, .wrapper_c552e9faff.borderless_ac13f183f9:focus {
  --border-color: var(--primary-color);
}

.helperText_ae07e2efc3 {
  margin-top: var(--space-4);
}`);var K3=function(e){var r=e.dropdownRef,o=e.children,i=yo(),c=i.label,s=i.required,d=i.getLabelProps,f=i.className,v=i.id,h=i["aria-label"],g=i["data-testid"],b=i.readOnly,_=i.error,C=i.isFocused,T=i.isOpen,E=i.helperText,w=i.helperTextId,O=i.dir,P=i.tooltipProps,A=i.boxMode,j=i.borderless,N=i.lazyRootProps,D=x.createElement("div",{ref:r,className:ue(Fo.wrapper,pe(pe(pe(pe(pe(pe({},Fo.disabled,i.disabled),Fo.readOnly,b),Fo.error,_),Fo.active,C||T),Fo.boxMode,A),Fo.borderless,j),f),id:v,"aria-label":h,"data-testid":g||Ye(Ge.DROPDOWN,v),"data-vibe":Wn.DROPDOWN},o);return x.createElement("div",Object.assign({dir:O,className:Fo.outerWrapper},N),c&&x.createElement(w1,Object.assign({labelText:c,required:s},d())),x.createElement(Qr,Object.assign({},P,{content:P==null?void 0:P.content}),D),E&&x.createElement(Vt,{id:w,color:_?"negative":"secondary",className:Fo.helperText},E))},G3=function(){var e=yo().multi;return x.createElement("div",{className:""},x.createElement(e?_p:yp,null))},ql=function(e){var r=e.contextValue,o=e.dropdownRef,i=e.isStatic,c=r.helperText&&r.id?r.id+"-helper-text":void 0;return x.createElement(hg.Provider,{value:Object.assign(Object.assign({},r),{helperTextId:c})},x.createElement(K3,{dropdownRef:o},x.createElement(r.boxMode?V3:i?G3:H3,null)))},q3=function(e){var r=e.options,o=e.isMenuOpen,i=e.autoFocus,c=e.closeMenuOnSelect,s=c===void 0||c,d=e.defaultValue,f=e.value,v=e.inputValue,h=e.onChange,g=e.onInputChange,b=e.onMenuClose,_=e.onMenuOpen,C=e.onOptionSelect,T=e.filterOption,E=e.showSelectedOptions,w=E===void 0||E,O=e.clearable,P=O===void 0||O,A=e.searchable,j=A===void 0||A,N=e.multi,D=N!==void 0&&N,J=e.dropdownRef,B=e.onFocus,Q=e.onBlur,K=e.onKeyDown,z=e.onClear,re=e.loading,F=re!==void 0&&re,H=e.size,fe=H===void 0?"medium":H,ne=e.id,ee=e.readOnly,I=e.disabled,$=e.boxMode,q=$!==void 0&&$,S=e.inlineSelectedValue,M=S!==void 0&&S,Y=p.useState(!1),U=Ze(Y,2),oe=U[0],V=U[1],Z=M3(r,q?void 0:o,i,s,d,f,v,h,g,b,_,(function(Ce){C==null||C(Ce),Ce&&V(!1)}),T,w,ne,M),me=Z.isOpen,ce=Z.inputValue,ke=Z.highlightedIndex,Ee=Z.getToggleButtonProps,Fe=Z.getLabelProps,Ae=Z.getMenuProps,tn=Z.getItemProps,rn=Z.getInputProps,nn=Z.reset,Qe=Z.filteredOptions,an=Z.selectedItem,Oe=Z.toggleMenu,Pe=Object.assign(Object.assign({},e),{isOpen:!!q||me,inputValue:ce??null,highlightedIndex:ke,selectedItem:an,selectedItems:[],filteredOptions:Qe,getToggleButtonProps:Ee,getLabelProps:Fe,getMenuProps:Ae,getItemProps:tn,getInputProps:function(Ce){return rn(Object.assign(Object.assign({},Ce||{}),{disabled:ee||I,onFocus:function(je){var De;V(!0),B==null||B(je),(De=Ce==null?void 0:Ce.onFocus)===null||De===void 0||De.call(Ce,je)},onBlur:function(je){var De;V(!1),Q==null||Q(je),(De=Ce==null?void 0:Ce.onBlur)===null||De===void 0||De.call(Ce,je)},onKeyDown:function(je){var De;K==null||K(je),(De=Ce==null?void 0:Ce.onKeyDown)===null||De===void 0||De.call(Ce,je)}}))},reset:nn,contextOnClear:function(){nn(),z==null||z()},contextOnOptionRemove:function(){},addSelectedItem:void 0,removeSelectedItem:void 0,isFocused:oe,clearable:P,searchable:j,multi:D,closeMenuOnSelect:s,size:fe,toggleMenu:Oe,loading:F});return x.createElement(ql,{contextValue:Pe,dropdownRef:J})};function X3(e,r,o,i,c,s,d,f,v,h,g,b,_,C,T,E,w){var O=d!==void 0?d:r,P=Bs(e,C,T,O),A=P.filteredOptions,j=P.filterOptions,N=p.useMemo((function(){return A.flatMap((function(V){return V.options}))}),[A]),D=Ji({selectedItems:O,initialSelectedItems:s,stateReducer:function(V,Z){var me=Z.type,ce=Z.changes;if(me===Ji.stateChangeTypes.SelectedItemKeyDownBackspace||me===Ji.stateChangeTypes.SelectedItemKeyDownDelete){var ke=V.selectedItems.find((function(Ee){return!(ce.selectedItems||[]).some((function(Fe){return Fe.value===Ee.value}))}));if((ke==null?void 0:ke.removable)===!1)return Object.assign(Object.assign({},ce),{selectedItems:V.selectedItems})}return ce},onSelectedItemsChange:function(V){var Z=V.selectedItems;d===void 0&&o(Z||[]),v==null||v(Z||[])},onStateChange:function(V){var Z=V.type,me=V.selectedItems;if((Z===Ji.stateChangeTypes.SelectedItemKeyDownBackspace||Z===Ji.stateChangeTypes.SelectedItemKeyDownDelete)&&me){var ce=O.find((function(ke){return!me.some((function(Ee){return Ee.value===ke.value}))}));ce&&(w==null||w(ce))}}}),J=D.getSelectedItemProps,B=D.getDropdownProps,Q=D.addSelectedItem,K=D.removeSelectedItem,z=Lt({items:N,itemToString:function(V){var Z;return(Z=V==null?void 0:V.label)!==null&&Z!==void 0?Z:""},itemToKey:function(V){return(V==null?void 0:V.value)!==void 0?V.value+"":""},isItemDisabled:function(V){return!!V.disabled},isOpen:i,initialIsOpen:c,initialInputValue:f??"",id:E,onIsOpenChange:function(V){var Z=V.isOpen;j(""),Z?b==null||b():g==null||g()},onInputValueChange:p.useCallback((function(V){var Z=V.inputValue;V.type===Lt.stateChangeTypes.InputChange&&j(Z||""),h==null||h(Z)}),[h,j]),onSelectedItemChange:function(V){var Z=V.selectedItem;if(Z){var me=O.find((function(ce){return ce.value===Z.value}));if(me){if(me.removable===!1)return;K(me),w==null||w(me)}else Q(Z);_==null||_(Z),j("")}},stateReducer:function(V,Z){var me,ce,ke=Z.changes;switch(Z.type){case Lt.stateChangeTypes.InputKeyDownEnter:case Lt.stateChangeTypes.ItemClick:case Lt.stateChangeTypes.FunctionSelectItem:return Object.assign(Object.assign({},ke),{inputValue:null,isOpen:!0,highlightedIndex:(ce=(me=ke.selectedItem)===null||me===void 0?void 0:me.index)!==null&&ce!==void 0?ce:0});case Lt.stateChangeTypes.InputBlur:case Lt.stateChangeTypes.ControlledPropUpdatedSelectedItem:return Object.assign(Object.assign({},ke),{inputValue:null});default:return!ke.isOpen&&V.isOpen?Object.assign(Object.assign({},ke),{inputValue:null}):ke}}}),re=z.isOpen,F=z.inputValue,H=z.highlightedIndex,fe=z.getToggleButtonProps,ne=z.getLabelProps,ee=z.getMenuProps,I=z.getInputProps,$=z.getItemProps,q=z.reset,S=z.openMenu,M=z.toggleMenu,Y=z.closeMenu,U=z.selectItem,oe=p.useCallback((function(){var V=arguments.length>0&&arguments[0]!==void 0?arguments[0]:[];d===void 0&&o(V),q(),v==null||v(V)}),[d,o,q,v]);return{isOpen:re,inputValue:F,highlightedIndex:H,selectedItems:O,getSelectedItemProps:J,getDropdownProps:B,addSelectedItem:Q,getToggleButtonProps:fe,getLabelProps:ne,getMenuProps:ee,getInputProps:function(V){return I(Object.assign(Object.assign({},V),{onKeyDown:function(Z){var me;if((me=V==null?void 0:V.onKeyDown)===null||me===void 0||me.call(V,Z),Z.key===" "&&!Z.defaultPrevented&&re&&H>=0){var ce=N[H];ce&&!ce.disabled&&(Z.preventDefault(),U(ce))}}}))},getItemProps:$,reset:oe,removeSelectedItem:K,filteredOptions:A,openMenu:S,toggleMenu:M,closeMenu:Y}}var Y3=function(e){var r=e.options,o=e.isMenuOpen,i=e.autoFocus,c=e.defaultValue,s=e.value,d=e.inputValue,f=e.onChange,v=e.onInputChange,h=e.onMenuClose,g=e.onMenuOpen,b=e.onOptionSelect,_=e.filterOption,C=e.showSelectedOptions,T=C===void 0||C,E=e.clearable,w=E===void 0||E,O=e.searchable,P=O===void 0||O,A=e.multi,j=A===void 0||A,N=e.closeMenuOnSelect,D=N===void 0||N,J=e.dropdownRef,B=e.onFocus,Q=e.onBlur,K=e.onKeyDown,z=e.onClear,re=e.onOptionRemove,F=e.loading,H=F!==void 0&&F,fe=e.size,ne=fe===void 0?"medium":fe,ee=e.id,I=e.boxMode,$=I!==void 0&&I,q=e.interactiveChips,S=p.useState(Array.isArray(c)?c:[]),M=Ze(S,2),Y=M[0],U=M[1],oe=p.useState(!1),V=Ze(oe,2),Z=V[0],me=V[1],ce=X3(r,Y,U,$?void 0:o,i,c,s,d,f,v,h,g,b,_,T,ee,re),ke=ce.isOpen,Ee=ce.inputValue,Fe=ce.highlightedIndex,Ae=ce.getToggleButtonProps,tn=ce.getLabelProps,rn=ce.getMenuProps,nn=ce.getItemProps,Qe=ce.getInputProps,an=ce.reset,Oe=ce.toggleMenu,Pe=ce.filteredOptions,Ce=ce.selectedItems,je=ce.addSelectedItem,De=ce.removeSelectedItem,qe=ce.getDropdownProps,cn=ce.getSelectedItemProps,sn=Object.assign(Object.assign({},e),{isOpen:!!$||ke,inputValue:Ee??null,highlightedIndex:Fe,selectedItems:Ce||[],filteredOptions:Pe,getToggleButtonProps:Ae,getLabelProps:tn,getMenuProps:rn,getItemProps:nn,getInputProps:function(ze){return Qe(Object.assign(Object.assign({},ze||{}),{disabled:e.readOnly||e.disabled,onFocus:function(Xe){var fn;me(!0),B==null||B(Xe),(fn=ze==null?void 0:ze.onFocus)===null||fn===void 0||fn.call(ze,Xe)},onBlur:function(Xe){var fn;me(!1),Q==null||Q(Xe),(fn=ze==null?void 0:ze.onBlur)===null||fn===void 0||fn.call(ze,Xe)},onKeyDown:function(Xe){var fn;K==null||K(Xe),(fn=ze==null?void 0:ze.onKeyDown)===null||fn===void 0||fn.call(ze,Xe)}}))},reset:an,contextOnClear:function(){var ze=(s??Y).filter((function(Xe){return Xe.removable===!1}));an(ze),z==null||z()},contextOnOptionRemove:function(ze){ze.removable!==!1&&(De&&De(ze),re==null||re(ze))},addSelectedItem:je,removeSelectedItem:De,getSelectedItemProps:cn,isFocused:Z,clearable:w,searchable:P,multi:j,closeMenuOnSelect:D,size:ne,getDropdownProps:qe,toggleMenu:Oe,loading:H,interactiveChips:q});return x.createElement(ql,{contextValue:sn,dropdownRef:J})};function Z3(e,r,o,i,c,s,d,f,v,h,g,b){var _=p.useState(i||null),C=Ze(_,2),T=C[1],E=c!==void 0?c:C[0],w=p.useMemo((function(){return E?[E]:[]}),[E]),O=Bs(e,g,h,w).filteredOptions,P=p.useMemo((function(){return O.flatMap((function(N){return N.options}))}),[O]),A=$l({items:P,itemToString:function(N){var D;return(D=N==null?void 0:N.label)!==null&&D!==void 0?D:""},itemToKey:function(N){return(N==null?void 0:N.value)!==void 0?N.value+"":""},isItemDisabled:function(N){return!!N.disabled},isOpen:o,initialIsOpen:r,selectedItem:E,id:b,onSelectedItemChange:function(N){var D=N.selectedItem;c===void 0&&T(D||null),D&&(v==null||v(D)),s==null||s(D||null)},onIsOpenChange:function(N){N.isOpen?d==null||d():f==null||f()}}),j=A.reset;return{isOpen:A.isOpen,inputValue:"",highlightedIndex:A.highlightedIndex,selectedItem:E,getToggleButtonProps:A.getToggleButtonProps,getLabelProps:A.getLabelProps,getMenuProps:A.getMenuProps,getInputProps:function(){return{}},getItemProps:A.getItemProps,reset:function(){c===void 0&&T(null),j(),s==null||s(null)},filteredOptions:O,openMenu:A.openMenu,toggleMenu:A.toggleMenu,closeMenu:A.closeMenu}}var Q3=function(e){var r=e.options,o=e.autoFocus,i=e.isMenuOpen,c=e.defaultValue,s=e.value,d=e.onChange,f=e.onMenuOpen,v=e.onMenuClose,h=e.onOptionSelect,g=e.showSelectedOptions,b=g===void 0||g,_=e.filterOption,C=e.clearable,T=C===void 0||C,E=e.searchable,w=E!==void 0&&E,O=e.multi,P=O!==void 0&&O,A=e.dropdownRef,j=e.onClear,N=e.onFocus,D=e.onBlur,J=e.loading,B=J!==void 0&&J,Q=e.size,K=Q===void 0?"medium":Q,z=e.id,re=p.useState(!1),F=Ze(re,2),H=F[0],fe=F[1],ne=Z3(r,o,i,c,s,d,f,v,h,b,_,z),ee=ne.isOpen,I=ne.highlightedIndex,$=ne.getToggleButtonProps,q=ne.getLabelProps,S=ne.getMenuProps,M=ne.getItemProps,Y=ne.reset,U=ne.toggleMenu,oe=ne.filteredOptions,V=ne.selectedItem,Z=Object.assign(Object.assign({},e),{isOpen:ee,highlightedIndex:I,selectedItem:V,filteredOptions:oe,getToggleButtonProps:function(me){return $(Object.assign(Object.assign({},me||{}),{disabled:e.readOnly||e.disabled,onFocus:function(ce){fe(!0),N==null||N(ce)},onBlur:function(ce){fe(!1),D==null||D(ce)}}))},getLabelProps:q,getMenuProps:S,getItemProps:M,reset:Y,inputValue:null,selectedItems:[],addSelectedItem:void 0,removeSelectedItem:void 0,contextOnClear:function(){Y(),j==null||j()},contextOnOptionRemove:function(){},clearable:T,searchable:w,multi:P,autoFocus:o,onClear:j,size:K,toggleMenu:U,isFocused:H,loading:B});return x.createElement(ql,{contextValue:Z,dropdownRef:A})};function J3(e,r,o,i,c,s,d,f,v,h,g,b,_,C){var T=d!==void 0?d:r,E=Bs(e,_,b,T).filteredOptions,w=p.useMemo((function(){return E.flatMap((function(I){return I.options}))}),[E]),O=Ji({selectedItems:T,initialSelectedItems:s,onSelectedItemsChange:function(I){var $=I.selectedItems;d===void 0&&o($||[]),f==null||f($||[])}}),P=O.getSelectedItemProps,A=O.addSelectedItem,j=O.removeSelectedItem,N=O.getDropdownProps,D=$l({items:w,itemToString:function(I){var $;return($=I==null?void 0:I.label)!==null&&$!==void 0?$:""},itemToKey:function(I){return(I==null?void 0:I.value)!==void 0?I.value+"":""},isItemDisabled:function(I){return!!I.disabled},selectedItem:null,isOpen:i,initialIsOpen:c,id:C,onSelectedItemChange:function(I){var $=I.selectedItem;if($){var q=T.find((function(S){return S.value===$.value}));if(q){if(q.removable===!1)return;j(q)}else A($);g==null||g($)}},stateReducer:function(I,$){var q,S,M=$.changes;switch($.type){case $l.stateChangeTypes.ToggleButtonKeyDownSpaceButton:case $l.stateChangeTypes.ItemClick:return Object.assign(Object.assign({},M),{isOpen:!0,highlightedIndex:(S=(q=M.selectedItem)===null||q===void 0?void 0:q.index)!==null&&S!==void 0?S:0});default:return M}},onIsOpenChange:function(I){I.isOpen?v==null||v():h==null||h()}}),J=D.isOpen,B=D.highlightedIndex,Q=D.getToggleButtonProps,K=D.getLabelProps,z=D.getMenuProps,re=D.getItemProps,F=D.reset,H=D.openMenu,fe=D.toggleMenu,ne=D.closeMenu,ee=p.useCallback((function(){var I=arguments.length>0&&arguments[0]!==void 0?arguments[0]:[];d===void 0&&o(I),F(),f==null||f(I)}),[d,o,F,f]);return{isOpen:J,inputValue:"",highlightedIndex:B,selectedItems:T,getSelectedItemProps:P,addSelectedItem:A,removeSelectedItem:j,getToggleButtonProps:Q,getLabelProps:K,getMenuProps:z,getInputProps:function(){return{}},getItemProps:re,reset:ee,filteredOptions:E,openMenu:H,toggleMenu:fe,closeMenu:ne,getDropdownProps:N}}var ex=function(e){var r=e.options,o=e.isMenuOpen,i=e.autoFocus,c=e.defaultValue,s=e.value,d=e.onChange,f=e.onMenuOpen,v=e.onMenuClose,h=e.onOptionSelect,g=e.clearable,b=g===void 0||g,_=e.showSelectedOptions,C=_===void 0||_,T=e.filterOption,E=e.dropdownRef,w=e.onClear,O=e.onOptionRemove,P=e.onFocus,A=e.onBlur,j=e.loading,N=j!==void 0&&j,D=e.size,J=D===void 0?"medium":D,B=e.id,Q=p.useState(Array.isArray(c)?c:[]),K=Ze(Q,2),z=K[0],re=K[1],F=p.useState(!1),H=Ze(F,2),fe=H[0],ne=H[1],ee=J3(r,z,re,o,i,c,s,d,f,v,h,C,T,B),I=ee.isOpen,$=ee.highlightedIndex,q=ee.getToggleButtonProps,S=ee.getLabelProps,M=ee.getMenuProps,Y=ee.getItemProps,U=ee.reset,oe=ee.toggleMenu,V=ee.filteredOptions,Z=ee.selectedItems,me=ee.addSelectedItem,ce=ee.removeSelectedItem,ke=ee.getDropdownProps,Ee=Object.assign(Object.assign({},e),{isOpen:I,inputValue:null,highlightedIndex:$,selectedItem:void 0,selectedItems:Z||[],filteredOptions:V,clearable:b,getToggleButtonProps:function(Fe){return q(Object.assign(Object.assign({},Fe||{}),{disabled:e.readOnly||e.disabled,onFocus:function(Ae){ne(!0),P==null||P(Ae)},onBlur:function(Ae){ne(!1),A==null||A(Ae)}}))},getLabelProps:S,getMenuProps:M,getItemProps:Y,reset:U,getDropdownProps:ke,contextOnClear:function(){var Fe=(s??z).filter((function(Ae){return Ae.removable===!1}));U(Fe),w==null||w()},contextOnOptionRemove:function(Fe){Fe.removable!==!1&&(ce&&ce(Fe),O==null||O(Fe))},addSelectedItem:me,removeSelectedItem:ce,size:J,toggleMenu:oe,isFocused:fe,loading:N});return x.createElement(ql,{contextValue:Ee,dropdownRef:E})};function _g(e,r){var o=!!e.searchable;return e.multi?x.createElement(o?Y3:ex,Object.assign({},e,{dropdownRef:r})):(function(i){return!i.multi})(e)?x.createElement(o?q3:Q3,Object.assign({},e,{dropdownRef:r})):null}var nx=0,tx="useId"in x?function(e){var r=x.useId();return e||"dropdown-static-"+r}:function(e){var r=p.useState((function(){return"dropdown-static-"+ ++nx})),o=Ze(r,1);return e||o[0]},Ll=function(){},Hd=function(){return{}},rx=function(e){var r,o=e.dropdownProps,i=e.selectedValue,c=e.dropdownRef,s=e.lazyRootProps,d=o.multi,f=d!==void 0&&d,v=o.searchable,h=v!==void 0&&v,g=o.inlineSelectedValue,b=g!==void 0&&g,_=o.inputValue,C=o.disabled,T=o.readOnly,E=o.clearable,w=E===void 0||E,O=o.loading,P=O!==void 0&&O,A=o.size,j=A===void 0?"medium":A,N=o.closeMenuOnSelect,D=N===void 0||N,J=tx(o.id),B=J+"-label",Q=J+"-input",K=J+"-toggle-button",z=f&&Array.isArray(i)?i:[],re=f?void 0:(r=i)!==null&&r!==void 0?r:null,F=null;h&&(F=f?_??"":_||(b?re==null?void 0:re.label:void 0)||"");var H=Object.assign(Object.assign({},o),{isOpen:!1,inputValue:F,highlightedIndex:-1,selectedItem:re,selectedItems:z,filteredOptions:[],getLabelProps:function(){return{id:B,htmlFor:h?Q:K}},getToggleButtonProps:function(fe){return Object.assign(Object.assign({"aria-activedescendant":"","aria-expanded":!1,"aria-haspopup":"listbox","aria-labelledby":fe!=null&&fe["aria-label"]?void 0:B,id:K,role:"combobox",tabIndex:0},fe),{disabled:T||C})},getInputProps:function(fe){return Object.assign(Object.assign({"aria-activedescendant":"","aria-autocomplete":"list","aria-expanded":!1,"aria-labelledby":fe!=null&&fe["aria-label"]?void 0:B,autoComplete:"off",id:Q,role:"combobox",value:F??"",onChange:Ll},fe),{disabled:T||C})},getMenuProps:Hd,getItemProps:Hd,getDropdownProps:f&&h?Hd:void 0,getSelectedItemProps:f&&h?function(){return{tabIndex:-1}}:void 0,reset:Ll,toggleMenu:Ll,contextOnClear:Ll,contextOnOptionRemove:Ll,addSelectedItem:void 0,removeSelectedItem:void 0,isFocused:!1,clearable:w,searchable:h,multi:f,closeMenuOnSelect:D,size:j,loading:P,autoFocus:!1,lazyRootProps:s});return x.createElement(ql,{contextValue:H,dropdownRef:c,isStatic:!0})};function p0(e,r){if(e&&r instanceof Node&&e.contains(r)){for(var o=[],i=r;i!==e&&i.parentNode;)o.unshift(Array.prototype.indexOf.call(i.parentNode.childNodes,i)),i=i.parentNode;return o}}var ox=function(e){var r=e.dropdownProps,o=e.dropdownRef,i=r.multi,c=r.value,s=r.defaultValue,d=r.onChange,f=r.onMenuOpen,v=r.onMenuClose,h=r.isMenuOpen,g=r.autoFocus,b=r.disabled,_=p.useState((function(){return g?{reason:"initial"}:null})),C=Ze(_,2),T=C[0],E=C[1],w=p.useState((function(){var I;return i?Array.isArray(s)?s:[]:(I=s)!==null&&I!==void 0?I:null})),O=Ze(w,2),P=O[0],A=O[1],j=p.useRef(null),N=p.useRef(T),D=p.useRef(void 0),J=p.useRef(!1),B=p.useRef(!1),Q=p.useRef(!1),K=p.useRef(),z=h===!0,re=T!==null||z,F=p.useCallback((function(I){j.current=I}),[]),H=p.useCallback((function(I,$){var q={reason:I,path:$};N.current=q,J.current=I==="click"&&D.current!=="touch",E(q)}),[]),fe=p.useCallback((function(){clearTimeout(K.current),K.current=setTimeout((function(){J.current||B.current||Q.current||(N.current=null,E(null))}),0)}),[]);if(p.useEffect((function(){return function(){return clearTimeout(K.current)}}),[]),p.useEffect((function(){z||(T==null?void 0:T.reason)!=="forced"||fe()}),[z,T,fe]),p.useEffect((function(){z&&!T&&E({reason:"forced"})}),[z,T]),Zr((function(){var I,$=N.current;if(re&&$&&(N.current=null,$.reason==="focus"||$.reason==="click")){var q=j.current,S=(I=(function(Y,U){var oe;if(!Y||!U)return null;var V,Z=Y,me=Uy(U);try{for(me.s();!(V=me.n()).done;)if(!(Z=Z==null?void 0:Z.childNodes[V.value]))return null}catch(ke){me.e(ke)}finally{me.f()}for(var ce=Z instanceof Element?Z:(oe=Z==null?void 0:Z.parentElement)!==null&&oe!==void 0?oe:null;ce&&!(ce instanceof HTMLElement);)ce=ce.parentElement;return ce instanceof HTMLElement?ce:null})(q,$.path))!==null&&I!==void 0?I:(function(Y){var U;return(U=Y==null?void 0:Y.querySelector('[role="combobox"]'))!==null&&U!==void 0?U:null})(q);if(S){var M=S.closest("input, select, textarea, button, a[href], [tabindex]");M&&(q!=null&&q.contains(M))&&M.focus(),$.reason==="click"&&S.click()}}}),[re,T]),!re)return x.createElement(rx,{dropdownProps:r,selectedValue:c!==void 0?c:P,dropdownRef:o,lazyRootProps:b?{ref:F}:{ref:F,onPointerDownCapture:function(I){D.current=I.pointerType},onMouseDownCapture:function(I){I.preventDefault()},onClickCapture:function(I){I.preventDefault(),I.stopPropagation(),H("click",p0(j.current,I.target))},onFocusCapture:function(I){H("focus",p0(j.current,I.target))}}});var ne={ref:F,onPointerEnter:function(){J.current=!0},onPointerLeave:function(){J.current=!1,fe()},onFocus:function(){B.current=!0},onBlur:function(){B.current=!1,fe()}},ee=Object.assign(Object.assign({},r),{autoFocus:(T==null?void 0:T.reason)==="initial"&&g,defaultValue:c!==void 0?s:P,onChange:function(I){c===void 0&&A(I??(i?[]:null)),d==null||d(I)},onMenuOpen:function(){Q.current=!0,f==null||f()},onMenuClose:function(){Q.current=!1,v==null||v(),fe()},lazyRootProps:ne});return _g(ee,o)},js=p.forwardRef((function(e,r){var o=p.useRef(null),i=Gn(r,o);return e.lazy&&!e.boxMode?x.createElement(ox,{dropdownProps:e,dropdownRef:i}):_g(e,i)}));function xg(e,r){var o={};for(var i in e)Object.prototype.hasOwnProperty.call(e,i)&&0>r.indexOf(i)&&(o[i]=e[i]);if(e!=null&&typeof Object.getOwnPropertySymbols=="function"){var c=0;for(i=Object.getOwnPropertySymbols(e);i.length>c;c++)0>r.indexOf(i[c])&&Object.prototype.propertyIsEnumerable.call(e,i[c])&&(o[i[c]]=e[i[c]])}return o}var ix={main:8,secondary:0},ax=["click"],m0=["clickoutside","click","esckey"],lx="monday-style-split-button__secondary-button-wrapper",cx=[Pt.ENTER],sx="additional actions",Rr={button:"button_430046c7e6",mainButton:"mainButton_135e1da376",secondaryButton:"secondaryButton_3c6b15775b",secondaryButtonWrapper:"secondaryButtonWrapper_f06e2a03cc",secondaryButtonIconWrapper:"secondaryButtonIconWrapper_15f8c37414",active:"active_2305690827",disabled:"disabled_d62a658279",kindTertiary:"kindTertiary_2f49cd6886",colorPrimary:"colorPrimary_2f49cd6886",mainActive:"mainActive_46b2349789",splitContentOpen:"splitContentOpen_d16a6aa1f0",hovered:"hovered_937a424376",colorBrand:"colorBrand_46b2349789",colorPositive:"colorPositive_c4c3ca5509",colorNegative:"colorNegative_c4c3ca5509",kindPrimary:"kindPrimary_df1921b81b",colorOnPrimaryColor:"colorOnPrimaryColor_0d69fda5a6",kindSecondary:"kindSecondary_c4c3ca5509"};(function(e){var r="s_id-de44e8b791c3_4_0_9";if(typeof document<"u"){var o=document.head||document.getElementsByTagName("head")[0];if(o.querySelector("#"+r))return;var i=document.createElement("style");i.id=r,o.firstChild?o.insertBefore(i,o.firstChild):o.appendChild(i),i.appendChild(document.createTextNode(e))}else globalThis.injectedStyles&&(globalThis.injectedStyles[r]=e)})(`.button_430046c7e6 {
  display: inline-flex;
  border-radius: var(--border-radius-small);
  transition: var(--motion-productive-short) transform, var(--motion-productive-medium) var(--motion-timing-transition) min-width;
}

.button_430046c7e6 .mainButton_135e1da376 {
  margin-inline-end: 0;
}

.button_430046c7e6 .secondaryButton_3c6b15775b {
  margin-inline-start: 0;
}

.secondaryButtonWrapper_f06e2a03cc .secondaryButtonIconWrapper_15f8c37414 {
  display: inline-flex;
  padding: 0 4px;
}

.active_2305690827 {
  transform: scale(0.95);
}

.disabled_d62a658279 {
  cursor: not-allowed;
  pointer-events: none;
}

.kindTertiary_2f49cd6886.colorPrimary_2f49cd6886.mainActive_46b2349789 .mainButton_135e1da376 {
  background-color: var(--primary-selected-color);
}

.kindTertiary_2f49cd6886.colorPrimary_2f49cd6886.mainActive_46b2349789 .mainButton_135e1da376:hover {
  background-color: var(--primary-selected-hover-color);
}

.kindTertiary_2f49cd6886.colorPrimary_2f49cd6886.mainActive_46b2349789 .secondaryButton_3c6b15775b {
  background-color: var(--primary-selected-color);
}

.kindTertiary_2f49cd6886.colorPrimary_2f49cd6886.mainActive_46b2349789 .secondaryButton_3c6b15775b:hover {
  background-color: var(--primary-selected-hover-color);
}

.kindTertiary_2f49cd6886.colorPrimary_2f49cd6886.mainActive_46b2349789.splitContentOpen_d16a6aa1f0.splitContentOpen_d16a6aa1f0 .secondaryButton_3c6b15775b,
.kindTertiary_2f49cd6886.colorPrimary_2f49cd6886.mainActive_46b2349789.splitContentOpen_d16a6aa1f0.splitContentOpen_d16a6aa1f0 .secondaryButton_3c6b15775b:hover,
.kindTertiary_2f49cd6886.colorPrimary_2f49cd6886.mainActive_46b2349789.hovered_937a424376.splitContentOpen_d16a6aa1f0 .secondaryButton_3c6b15775b,
.kindTertiary_2f49cd6886.colorPrimary_2f49cd6886.mainActive_46b2349789.hovered_937a424376.splitContentOpen_d16a6aa1f0 .secondaryButton_3c6b15775b:hover {
  color: var(--primary-color);
}

.kindTertiary_2f49cd6886.colorBrand_46b2349789.mainActive_46b2349789 .mainButton_135e1da376 {
  background-color: var(--brand-selected-color);
}

.kindTertiary_2f49cd6886.colorBrand_46b2349789.mainActive_46b2349789 .secondaryButton_3c6b15775b {
  background-color: var(--brand-selected-color);
}

.kindTertiary_2f49cd6886.colorBrand_46b2349789.mainActive_46b2349789.splitContentOpen_d16a6aa1f0.splitContentOpen_d16a6aa1f0 .secondaryButton_3c6b15775b,
.kindTertiary_2f49cd6886.colorBrand_46b2349789.mainActive_46b2349789.splitContentOpen_d16a6aa1f0.splitContentOpen_d16a6aa1f0 .secondaryButton_3c6b15775b:hover,
.kindTertiary_2f49cd6886.colorBrand_46b2349789.mainActive_46b2349789.hovered_937a424376.splitContentOpen_d16a6aa1f0 .secondaryButton_3c6b15775b,
.kindTertiary_2f49cd6886.colorBrand_46b2349789.mainActive_46b2349789.hovered_937a424376.splitContentOpen_d16a6aa1f0 .secondaryButton_3c6b15775b:hover {
  color: var(--brand-color);
}

.kindTertiary_2f49cd6886.colorPositive_c4c3ca5509.splitContentOpen_d16a6aa1f0 .secondaryButton_3c6b15775b,
.kindTertiary_2f49cd6886.colorPositive_c4c3ca5509:hover .secondaryButton_3c6b15775b,
.kindTertiary_2f49cd6886.colorPositive_c4c3ca5509:focus .secondaryButton_3c6b15775b {
  border-color: transparent;
  background-color: var(--positive-color-selected);
}

.kindTertiary_2f49cd6886.colorPositive_c4c3ca5509.splitContentOpen_d16a6aa1f0 .mainButton_135e1da376,
.kindTertiary_2f49cd6886.colorPositive_c4c3ca5509:hover .mainButton_135e1da376,
.kindTertiary_2f49cd6886.colorPositive_c4c3ca5509:focus .mainButton_135e1da376 {
  background-color: var(--positive-color-selected);
}

.kindTertiary_2f49cd6886.colorNegative_c4c3ca5509.splitContentOpen_d16a6aa1f0 .secondaryButton_3c6b15775b,
.kindTertiary_2f49cd6886.colorNegative_c4c3ca5509:hover .secondaryButton_3c6b15775b,
.kindTertiary_2f49cd6886.colorNegative_c4c3ca5509:focus .secondaryButton_3c6b15775b {
  border-color: transparent;
  background-color: var(--negative-color-selected);
}

.kindTertiary_2f49cd6886.colorNegative_c4c3ca5509.splitContentOpen_d16a6aa1f0 .mainButton_135e1da376,
.kindTertiary_2f49cd6886.colorNegative_c4c3ca5509:hover .mainButton_135e1da376,
.kindTertiary_2f49cd6886.colorNegative_c4c3ca5509:focus .mainButton_135e1da376 {
  background-color: var(--negative-color-selected);
}

.kindTertiary_2f49cd6886 .secondaryButton_3c6b15775b {
  border-inline-start: 1px solid transparent;
  margin-inline-start: 1px;
}

.kindPrimary_df1921b81b.disabled_d62a658279 .secondaryButton_3c6b15775b {
  border-inline-start: 1px solid;
  border-color: var(--ui-border-color);
}

.kindPrimary_df1921b81b:not(.disabled_d62a658279).colorPrimary_2f49cd6886.mainActive_46b2349789 .secondaryButton_3c6b15775b {
  background-color: var(--primary-hover-color);
  border-color: var(--text-color-on-primary);
}

.kindPrimary_df1921b81b:not(.disabled_d62a658279).colorPrimary_2f49cd6886 .secondaryButton_3c6b15775b {
  border-inline-start: 1px solid;
  border-color: var(--primary-hover-color);
}

.kindPrimary_df1921b81b:not(.disabled_d62a658279).colorBrand_46b2349789.mainActive_46b2349789 .secondaryButton_3c6b15775b {
  background-color: var(--brand-hover-color);
  border-color: var(--text-color-on-primary);
}

.kindPrimary_df1921b81b:not(.disabled_d62a658279).colorBrand_46b2349789 .secondaryButton_3c6b15775b {
  border-inline-start: 1px solid;
  border-color: var(--brand-hover-color);
}

.kindPrimary_df1921b81b:not(.disabled_d62a658279).colorPositive_c4c3ca5509 .secondaryButton_3c6b15775b {
  border-inline-start: 1px solid;
  border-color: var(--positive-color-hover);
}

.kindPrimary_df1921b81b:not(.disabled_d62a658279).colorNegative_c4c3ca5509 .secondaryButton_3c6b15775b {
  border-inline-start: 1px solid;
  border-color: var(--negative-color-hover);
}

.kindPrimary_df1921b81b:not(.disabled_d62a658279).colorOnPrimaryColor_0d69fda5a6 .secondaryButton_3c6b15775b {
  border-inline-start: 1px solid;
  border-color: var(--color-ui_grey);
}

.kindSecondary_c4c3ca5509 .mainButton_135e1da376 {
  border-inline-end: none;
}

.kindSecondary_c4c3ca5509.colorPrimary_2f49cd6886.mainActive_46b2349789 .mainButton_135e1da376 {
  background-color: var(--primary-selected-color);
}

.kindSecondary_c4c3ca5509.colorPrimary_2f49cd6886.mainActive_46b2349789 .mainButton_135e1da376:hover {
  background-color: var(--primary-selected-hover-color);
}

.kindSecondary_c4c3ca5509.colorPrimary_2f49cd6886.mainActive_46b2349789 .secondaryButton_3c6b15775b {
  background-color: var(--primary-selected-color);
  border-color: var(--primary-color);
}

.kindSecondary_c4c3ca5509.colorPrimary_2f49cd6886.splitContentOpen_d16a6aa1f0 .secondaryButton_3c6b15775b {
  color: var(--primary-color);
  border-color: var(--primary-color);
  background-color: var(--primary-selected-color);
}

.kindSecondary_c4c3ca5509.colorPrimary_2f49cd6886.splitContentOpen_d16a6aa1f0 .secondaryButton_3c6b15775b:hover {
  background-color: var(--primary-selected-hover-color);
}

.kindSecondary_c4c3ca5509.colorBrand_46b2349789.mainActive_46b2349789 .mainButton_135e1da376 {
  background-color: var(--brand-selected-color);
}

.kindSecondary_c4c3ca5509.colorBrand_46b2349789.mainActive_46b2349789 .secondaryButton_3c6b15775b {
  background-color: var(--brand-selected-color);
  border-color: var(--brand-color);
}

.kindSecondary_c4c3ca5509.colorBrand_46b2349789.splitContentOpen_d16a6aa1f0 .secondaryButton_3c6b15775b,
.kindSecondary_c4c3ca5509.colorBrand_46b2349789.splitContentOpen_d16a6aa1f0 .secondaryButton_3c6b15775b:hover {
  color: var(--brand-color);
  border-color: var(--brand-color);
  background-color: var(--brand-selected-color);
}`);var v0=function(e){var r=e.secondaryDialogContent,o=e.onSecondaryDialogDidShow,i=o===void 0?pn:o,c=e.onSecondaryDialogDidHide,s=c===void 0?pn:c,d=e.shouldCloseOnClickInsideDialog,f=e.zIndex,v=f===void 0?null:f,h=e.secondaryDialogClassName,g=h===void 0?"":h,b=e.secondaryDialogPosition,_=b===void 0?"bottom-start":b,C=e.dialogContainerSelector,T=e.dialogPaddingSize,E=T===void 0?"medium":T,w=e.disabled,O=e.loading,P=e.kind,A=P===void 0?"primary":P,j=e.color,N=j===void 0?"primary":j,D=e.className,J=e.leftIcon,B=e.rightIcon,Q=e.onClick,K=e.children,z=e.marginLeft,re=e.marginRight,F=e.active,H=e.id,fe=e["data-testid"],ne=xg(e,["secondaryDialogContent","onSecondaryDialogDidShow","onSecondaryDialogDidHide","shouldCloseOnClickInsideDialog","zIndex","secondaryDialogClassName","secondaryDialogPosition","dialogContainerSelector","dialogPaddingSize","disabled","success","loading","kind","color","className","leftIcon","rightIcon","onClick","children","marginLeft","marginRight","active","id","data-testid"]),ee=p.useState(!1),I=Ze(ee,2),$=I[0],q=I[1],S=p.useState(!1),M=Ze(S,2),Y=M[0],U=M[1],oe=p.useState(!1),V=Ze(oe,2),Z=V[0],me=V[1],ce=p.useRef(null),ke=p.useRef(null),Ee=p.useCallback((function(){return U(!0)}),[U]),Fe=p.useCallback((function(){return U(!1)}),[U]),Ae=p.useCallback((function(qe){return!w&&!ef(qe.target,lx)}),[w]),tn=p.useCallback((function(qe){Ae(qe)&&me(!0)}),[me,Ae]),rn=p.useCallback((function(){return me(!1)}),[me]),nn=p.useCallback((function(qe){Ae(qe)&&me(!0)}),[me,Ae]),Qe=p.useCallback((function(){q(!0),i()}),[q,i]),an=p.useCallback((function(qe,cn){q(!1),s(),cn==="esckey"&&ke.current.focus()}),[q,s]);Rt({eventName:"mouseenter",callback:Ee,ref:ce}),Rt({eventName:"mouseleave",callback:Fe,ref:ce}),Rt({eventName:"mousedown",callback:tn,ref:ce}),Rt({eventName:"mouseup",callback:rn,ref:ce}),Rt({eventName:"transitionend",callback:rn,ref:ce}),mt({keys:cx,ref:ce,callback:nn});var Oe=p.useMemo((function(){return ue(Rr.button,dn(Rr,Kn("kind-"+A)),dn(Rr,Kn("color-"+N)),pe(pe(pe(pe(pe({},Rr.mainActive,F),Rr.active,Z),Rr.splitContentOpen,$),Rr.hovered,Y),Rr.disabled,w),D)}),[D,A,N,F,Z,$,Y,w]),Pe=p.useMemo((function(){return w?[]:ax}),[w]),Ce=p.useMemo((function(){return d?[].concat(mi(m0),["onContentClick"]):m0}),[d]),je=p.useCallback((function(){var qe=typeof r=="function"?r():r;return x.createElement(Rs,{type:"popover",size:E},qe)}),[r,E]),De=p.useMemo((function(){if(_!=="bottom")return _==="bottom-start"?"bottom":"top"}),[_]);return x.createElement("div",{className:Oe,ref:ce,id:H,"data-testid":fe||Ye(Ge.SPLIT_BUTTON,H),"data-vibe":Wn.SPLIT_BUTTON},x.createElement(Pr,Object.assign({},ne,{preventClickAnimation:!0,leftIcon:J,rightIcon:B,rightFlat:!0,color:N,kind:A,active:F,onClick:Q,className:Rr.mainButton,marginLeft:z,onFocus:Ee,onBlur:Fe,disabled:w,loading:O,"data-testid":Ye(Ge.SPLIT_BUTTON_PRIMARY_BUTTON,H)}),K),x.createElement("div",{className:Rr.secondaryButtonWrapper},x.createElement(Ls,{wrapperClassName:g,zIndex:v,content:je,position:_,containerSelector:C,startingEdge:De,animationType:"expand",moveBy:ix,onDialogDidShow:Qe,onDialogDidHide:an,showTrigger:Pe,hideTrigger:Ce},x.createElement(Pr,Object.assign({},ne,{ref:ke,preventClickAnimation:!0,leftFlat:!0,noSidePadding:!0,color:N,kind:A,className:Rr.secondaryButton,active:$,marginRight:re,onFocus:Ee,onBlur:Fe,disabled:w,"aria-label":sx,"aria-haspopup":!0,"aria-expanded":$,"data-testid":Ye(Ge.SPLIT_BUTTON_SECONDARY_BUTTON,H)}),x.createElement("div",{className:Rr.secondaryButtonIconWrapper},x.createElement(If,{"aria-hidden":"true"}))))))},ux=p.forwardRef((function(e,r){var o=e.children,i=xg(e,["children"]),c=p.useRef(null),s=Gn(r,c);return x.createElement(g1,Object.assign({focusItemIndexOnMount:0},i,{ref:s}),o)})),di={tabWrapper:"tabWrapper_9239c58f77",stretchedUnderline:"stretchedUnderline_ccbd57e7db",tabInner:"tabInner_f8fe0fc31c",tabIcon:"tabIcon_24dd722f1a",right:"right_d46bf26911",tabFocusVisibleInset:"tabFocusVisibleInset_635f8228a2",active:"active_71ec8057fe",disabled:"disabled_5f695f5c56"};(function(e){var r="s_id-904f8f658a4a_4_0_13";if(typeof document<"u"){var o=document.head||document.getElementsByTagName("head")[0];if(o.querySelector("#"+r))return;var i=document.createElement("style");i.id=r,o.firstChild?o.insertBefore(i,o.firstChild):o.appendChild(i),i.appendChild(document.createTextNode(e))}else globalThis.injectedStyles&&(globalThis.injectedStyles[r]=e)})(`/* stylelint-disable */
/* stylelint-enable */
.tabWrapper_9239c58f77 {
  position: relative;
  display: inline-block;
  padding-inline: 1px;
  border-top: 1px solid transparent;
  border-bottom: 2px solid;
  border-bottom-color: var(--ui-background-color);
  color: var(--primary-text-color);
  text-align: center;
  height: 100%;
  margin: 0;
}
.tabWrapper_9239c58f77.stretchedUnderline_ccbd57e7db {
  border-bottom: 0;
}
.tabWrapper_9239c58f77:after {
  display: block;
  position: absolute;
  inset-inline: 0;
  content: "";
  border-bottom: solid 2px;
  border-bottom-color: var(--primary-color);
  transform: scaleX(0);
  z-index: 0;
}
.tabWrapper_9239c58f77 .tabInner_f8fe0fc31c {
  height: calc(100% - 1px);
  display: flex;
  align-items: center;
  justify-content: center;
  text-decoration: none;
  padding: 4px 16px;
  font: var(--font-text1-normal);
  -webkit-user-select: none;
     -moz-user-select: none;
          user-select: none;
  margin-bottom: 1px;
  cursor: pointer;
  color: var(--primary-text-color);
}
.tabWrapper_9239c58f77 .tabInner_f8fe0fc31c:focus {
  outline: none;
}
.tabWrapper_9239c58f77 .tabInner_f8fe0fc31c .tabIcon_24dd722f1a {
  color: var(--icon-color);
  margin-inline-end: var(--space-8);
}
.tabWrapper_9239c58f77 .tabInner_f8fe0fc31c .tabIcon_24dd722f1a.right_d46bf26911 {
  margin-inline-end: 0;
  margin-inline-start: var(--space-8);
}
.tabWrapper_9239c58f77.tabFocusVisibleInset_635f8228a2 {
  outline: none;
  z-index: 11;
  border-radius: 3px;
  box-shadow: 0 0 0 3px hsla(209, 100%, 50%, 0.5) inset, 0 0 0 1px var(--primary-hover-color) inset;
  position: relative;
}
.tabWrapper_9239c58f77.active_71ec8057fe:after {
  transform: scaleX(1);
  transition: transform var(--motion-productive-medium) var(--motion-timing-enter);
}
.tabWrapper_9239c58f77.disabled_5f695f5c56 .tabInner_f8fe0fc31c {
  color: var(--disabled-text-color);
  cursor: not-allowed;
}
.tabWrapper_9239c58f77:not(.disabled_5f695f5c56) .tabInner_f8fe0fc31c:hover {
  border-radius: 4px;
  background-color: var(--primary-background-hover-color);
}`);var h0=p.forwardRef((function(e,r){var o=e.className,i=e.tabInnerClassName,c=e.id,s=e.value,d=s===void 0?0:s,f=e.disabled,v=f!==void 0&&f,h=e.active,g=h!==void 0&&h,b=e.focus,_=b!==void 0&&b,C=e.stretchedUnderline,T=C!==void 0&&C,E=e.onClick,w=E===void 0?Qt:E,O=e.tooltipProps,P=O===void 0?{}:O,A=e.icon,j=e.iconType,N=e.iconSide,D=N===void 0?"left":N,J=e.children,B=e["data-testid"],Q=e.tabIndex,K=e["aria-controls"],z=p.useRef(null),re=Gn(r,z);return x.createElement(Qr,Object.assign({},P,{content:P.content}),x.createElement("li",{ref:re,key:c,className:ue(di.tabWrapper,o,pe(pe(pe(pe({},di.active,g),di.disabled,v),di.tabFocusVisibleInset,_),di.stretchedUnderline,T)),id:c,role:"tab","aria-selected":g,"aria-disabled":v,"aria-controls":K||void 0,tabIndex:Q,"data-testid":B||Ye(Ge.TAB,c),"data-vibe":Wn.TAB,onClick:function(){return!v&&w(d)},onKeyDown:function(F){F.key!==Pt.ENTER&&F.key!==Pt.SPACE||(F.preventDefault(),!v&&w(d))}},x.createElement("div",{className:ue(di.tabInner,i)},(function(){if(!A)return J;var F=x.createElement(ct,{"aria-hidden":!0,type:j,icon:A,className:ue(di.tabIcon,dn(di,D)),size:18,ignoreFocusStyle:!0}),H=x.Children.toArray(J);return D==="left"?[F].concat(mi(H)):[].concat(mi(H),[F])})())))})),Yi={tabsWrapper:"tabsWrapper_ee9e73edd4",tabsList:"tabsList_84052fcd51",sm:"sm_7927a436be",lg:"lg_9968f84080",stretched:"stretched_1c90f43dd0",tabListTabWrapper:"tabListTabWrapper_bf1fcff097",tabListTabInner:"tabListTabInner_bf1fcff097",disabled:"disabled_d32affd22c",stretchedUnderline:"stretchedUnderline_79c3e5715b"};(function(e){var r="s_id-e10f957193d6_4_0_13";if(typeof document<"u"){var o=document.head||document.getElementsByTagName("head")[0];if(o.querySelector("#"+r))return;var i=document.createElement("style");i.id=r,o.firstChild?o.insertBefore(i,o.firstChild):o.appendChild(i),i.appendChild(document.createTextNode(e))}else globalThis.injectedStyles&&(globalThis.injectedStyles[r]=e)})(`.tabsWrapper_ee9e73edd4 .tabsList_84052fcd51 {
  display: flex;
  flex-direction: row;
  list-style-type: none;
  font-size: 0;
  position: relative;
  height: 40px;
  outline: none;
  padding: 0;
}

.tabsWrapper_ee9e73edd4 .tabsList_84052fcd51.sm_7927a436be {
  height: 32px;
}

.tabsWrapper_ee9e73edd4 .tabsList_84052fcd51.lg_9968f84080 {
  height: 48px;
}

.tabsWrapper_ee9e73edd4.stretched_1c90f43dd0 .tabsList_84052fcd51 {
  width: 100%;
}

.tabsWrapper_ee9e73edd4.stretched_1c90f43dd0 .tabsList_84052fcd51 .tabListTabWrapper_bf1fcff097 {
  width: 100%;
}

.tabsWrapper_ee9e73edd4.stretched_1c90f43dd0 .tabsList_84052fcd51 .tabListTabWrapper_bf1fcff097 .tabListTabInner_bf1fcff097 {
  width: 100%;
}

.tabsWrapper_ee9e73edd4.disabled_d32affd22c {
  opacity: 0;
  height: 0;
  padding-bottom: 5px;
  pointer-events: none;
}

.tabsWrapper_ee9e73edd4.stretchedUnderline_79c3e5715b {
  border-bottom: 2px solid var(--ui-background-color);
}`);var kg=p.forwardRef((function(e,r){var o=e.className,i=e.id,c=e.onTabChange,s=c===void 0?pn:c,d=e.activeTabId,f=d===void 0?0:d,v=e.tabType,h=v===void 0?"Compact":v,g=e.size,b=e.stretchedUnderline,_=b!==void 0&&b,C=e.tabPanelIds,T=C===void 0?[]:C,E=e.children,w=e["data-testid"],O=p.useRef(null),P=Gn(r,O),A=p.useRef({}),j=p.useState(f),N=Ze(j,2),D=N[0],J=N[1],B=vo(f),Q=vo(D);p.useEffect((function(){f!==B&&f!==D&&J(f)}),[f,B,D,J]),p.useEffect((function(){var S;Q!==void 0&&Q!==D&&A.current[D]&&((S=A.current[D])===null||S===void 0||S.focus())}),[D,Q]);var K=p.useMemo((function(){var S=new Set;return x.Children.forEach(E,(function(M,Y){M.props.disabled&&S.add(Y)})),S}),[E]),z=p.useCallback((function(S){K.has(S)||(J(S),s&&s(S))}),[s,K]),re=p.useCallback((function(S,M){var Y,U=(Y=E[M].props)===null||Y===void 0?void 0:Y.onClick;K.has(M)||(U&&U(M),z(M))}),[E,K,z]),F=p.useCallback((function(S){return E[S]}),[E]),H=p.useMemo((function(){return Array.from(K)}),[K]),fe=p.useRef(),ne=q5({ref:fe,numberOfItemsInLine:E==null?void 0:E.length,itemsCount:E==null?void 0:E.length,getItemByIndex:F,onItemClicked:re,disabledIndexes:H,circularNavigation:!0}),ee=ne.activeIndex,I=ne.onSelectionAction,$=vo(ee);p.useEffect((function(){var S;ee!==void 0&&ee>=0&&$!==ee&&A.current[ee]&&((S=A.current[ee])===null||S===void 0||S.focus())}),[ee,$]);var q=p.useMemo((function(){return x.Children.map(E,(function(S,M){var Y=D===M,U=ee===void 0||0>ee?Y:ee===M;return x.cloneElement(S,{value:M,active:Y,focus:ee===M,onClick:I,stretchedUnderline:_,className:ue(Yi.tabListTabWrapper,S.props.className),tabInnerClassName:ue(Yi.tabListTabInner,S.props.tabInnerClassName),tabIndex:U?0:-1,"aria-controls":T[M],ref:function(oe){A.current[M]=oe}})}))}),[E,D,ee,I,_,T,i]);return x.createElement("div",{ref:P,className:ue(Yi.tabsWrapper,o,[dn(Yi,Kn(h))],pe({},Yi.stretchedUnderline,_)),id:i,"data-testid":w||Ye(Ge.TAB_LIST,i)},x.createElement("ul",{ref:fe,className:ue(Yi.tabsList,[dn(Yi,g)]),role:"tablist"},q))}));Object.assign(kg,{isTabList:!0});var dx=p.forwardRef((function(e,r){var o=e.className,i=e.id,c=e.activeTabId,s=c===void 0?0:c,d=e.children,f=e["data-testid"],v=p.useRef(null),h=Gn(r,v),g=p.useState(s),b=Ze(g,2),_=b[0],C=b[1],T=p.useState(s),E=Ze(T,2),w=E[0],O=E[1],P=vo(s);p.useEffect((function(){s!==P&&s!==w&&(C(w),O(s))}),[s,w,P]);var A=p.useCallback((function(N){C(w),O(N)}),[w]),j=p.useMemo((function(){var N=[];return x.Children.forEach(d,(function(D){D.type.isTabPanels&&x.Children.forEach(D.props.children,(function(J,B){N[B]=J.props.id}))})),N}),[d]);return x.createElement("div",{ref:h,className:o,id:i,"data-testid":f||Ye(Ge.TABS_CONTEXT,i)},x.Children.map(d,(function(N){if(N.type.isTabList){var D=N.props.onTabChange;return x.cloneElement(N,{activeTabId:w,onTabChange:function(J){A(J),D==null||D(J)},tabPanelIds:j})}return N.type.isTabPanels?x.cloneElement(N,{activeTabId:w,animationDirection:w>_?"ltr":"rtl"}):N})))}));function _o(e,r){var o={};for(var i in e)Object.prototype.hasOwnProperty.call(e,i)&&r.indexOf(i)<0&&(o[i]=e[i]);if(e!=null&&typeof Object.getOwnPropertySymbols=="function"){var c=0;for(i=Object.getOwnPropertySymbols(e);c<i.length;c++)r.indexOf(i[c])<0&&Object.prototype.propertyIsEnumerable.call(e,i[c])&&(o[i[c]]=e[i[c]])}return o}const df=e=>{var{size:r}=e,o=_o(e,["size"]);return p.createElement("svg",Object.assign({viewBox:"0 0 20 20",fill:"currentColor",width:r||"20",height:r||"20"},o),p.createElement("path",{d:"M6.331 5.27a.75.75 0 0 0-1.06 1.06L8.94 10l-3.67 3.668a.75.75 0 1 0 1.06 1.06L10 11.06l3.668 3.669a.75.75 0 0 0 1.06-1.06l-3.668-3.67 3.67-3.669a.75.75 0 0 0-1.061-1.06L10 8.939l-3.669-3.67Z"}))};df.displayName="CloseSmall";const wg=e=>{var{size:r}=e,o=_o(e,["size"]);return p.createElement("svg",Object.assign({viewBox:"0 0 20 20",fill:"currentColor",width:r||"20",height:r||"20"},o),p.createElement("path",{d:"M8.30035 1.86462C7.77994 1.86462 7.29477 2.08976 6.94732 2.46719C6.60179 2.84253 6.41724 3.33927 6.41724 3.84552V4.32642H4.901H2.63477C2.22055 4.32642 1.88477 4.6622 1.88477 5.07642C1.88477 5.49063 2.22055 5.82642 2.63477 5.82642H4.151V16.1545C4.151 16.6608 4.33556 17.1575 4.68109 17.5328C5.02853 17.9103 5.51371 18.1354 6.03411 18.1354H13.9659C14.4863 18.1354 14.9715 17.9103 15.3189 17.5328C15.6645 17.1575 15.849 16.6608 15.849 16.1545V5.82642H17.3652C17.7794 5.82642 18.1152 5.49063 18.1152 5.07642C18.1152 4.6622 17.7794 4.32642 17.3652 4.32642H15.099H13.5828V3.84552C13.5828 3.33927 13.3982 2.84253 13.0527 2.46719C12.7053 2.08976 12.2201 1.86462 11.6997 1.86462H8.30035ZM7.16447 5.82642C7.16539 5.82642 7.16631 5.82642 7.16724 5.82642H12.8328C12.8337 5.82642 12.8346 5.82642 12.8356 5.82642H14.349V16.1545C14.349 16.3012 14.2948 16.4306 14.2153 16.5169C14.1378 16.6012 14.0465 16.6354 13.9659 16.6354H6.03411C5.95348 16.6354 5.86223 16.6012 5.78468 16.5169C5.7052 16.4306 5.651 16.3012 5.651 16.1545V5.82642H7.16447ZM12.0828 4.32642V3.84552C12.0828 3.69887 12.0286 3.56943 11.9491 3.4831C11.8716 3.39886 11.7803 3.36462 11.6997 3.36462H8.30035C8.21972 3.36462 8.12847 3.39886 8.05091 3.4831C7.97144 3.56943 7.91724 3.69887 7.91724 3.84552V4.32642L12.0828 4.32642Z",fill:"currentColor",fillRule:"evenodd",clipRule:"evenodd"}))};wg.displayName="Delete";const Cg=e=>{var{size:r}=e,o=_o(e,["size"]);return p.createElement("svg",Object.assign({viewBox:"0 0 20 20",fill:"currentColor",width:r||"20",height:r||"20"},o),p.createElement("path",{d:"M13.8542 3.59561C13.8541 3.59568 13.8542 3.59555 13.8542 3.59561L4.80915 12.6503L3.81363 16.189L7.35682 15.1957L16.4018 6.14C16.4746 6.06722 16.5161 5.96795 16.5161 5.86503C16.5161 5.76221 16.4753 5.6636 16.4026 5.59083C16.4025 5.59076 16.4026 5.59091 16.4026 5.59083L14.4038 3.59568C14.3309 3.52292 14.232 3.48197 14.1289 3.48197C14.026 3.48197 13.927 3.52297 13.8542 3.59561ZM12.8051 2.54754C13.1562 2.19695 13.6324 2 14.1289 2C14.6254 2 15.1016 2.19693 15.4527 2.54747C15.4527 2.5475 15.4527 2.54745 15.4527 2.54747L17.4515 4.54263C17.8026 4.89333 18 5.36914 18 5.86503C18 6.36091 17.8028 6.8365 17.4518 7.18719L8.26993 16.3799C8.17984 16.4701 8.06798 16.5356 7.94516 16.57L2.94244 17.9724C2.68418 18.0448 2.4069 17.9723 2.21725 17.7829C2.0276 17.5934 1.95512 17.3165 2.02768 17.0586L3.43296 12.0633C3.46728 11.9413 3.53237 11.8301 3.62199 11.7404L12.8051 2.54754Z",fill:"currentColor",fillRule:"evenodd",clipRule:"evenodd"}))};Cg.displayName="Edit";const xp=e=>{var{size:r}=e,o=_o(e,["size"]);return p.createElement("svg",Object.assign({viewBox:"0 0 20 20",fill:"currentColor",width:r||"20",height:r||"20"},o),p.createElement("path",{d:"M4.52 4.52a7.75 7.75 0 0 1 12.988 3.56 7.283 7.283 0 0 1 .242 1.89V10a7.75 7.75 0 0 1-15.296 1.768 5.989 5.989 0 0 1-.203-1.652L2.25 10a7.75 7.75 0 0 1 2.27-5.48Zm-.61 6.883a6.248 6.248 0 0 1-.159-1.284c.003-.123.01-.246.024-.369h2.788c.075 0 .136.022.175.047.025.017.034.03.035.034l.473 1.607-.001.002a.198.198 0 0 1-.07.045.348.348 0 0 1-.133.025h-.689a.75.75 0 0 0-.73.579l-.37 1.57a5.23 5.23 0 0 1-1.13-1.646 4.691 4.691 0 0 1-.213-.61Zm2.536 3.739.501-2.132h.095c.242 0 .483-.046.708-.14.224-.093.431-.233.6-.416a1.51 1.51 0 0 0 .357-.659c.062-.25.057-.511-.016-.76l-.48-1.63a1.566 1.566 0 0 0-.643-.857 1.82 1.82 0 0 0-1.005-.298H4a6.25 6.25 0 0 1 10.062-3h-.75a1.624 1.624 0 0 0-1.576 1.23l-.438 1.75a1.625 1.625 0 0 0 1.576 2.02h.285l.356 2.143a1.625 1.625 0 0 0 1.488 1.353 6.249 6.249 0 0 1-8.557 1.396ZM16.25 9.97a6.246 6.246 0 0 0-.194-1.514 5.783 5.783 0 0 0-.765-1.706h-1.98a.124.124 0 0 0-.12.094l-.437 1.75a.127.127 0 0 0 .023.107.124.124 0 0 0 .097.048h.92a.75.75 0 0 1 .74.627l.461 2.77a.125.125 0 0 0 .123.104h.651c.313-.72.477-1.496.48-2.28Z",fillRule:"evenodd",clipRule:"evenodd"}))};xp.displayName="Globe";const Eg=e=>{var{size:r}=e,o=_o(e,["size"]);return p.createElement("svg",Object.assign({viewBox:"0 0 20 20",fill:"currentColor",width:r||"20",height:r||"20"},o),p.createElement("path",{d:"M10.75 3a.75.75 0 0 0-1.5 0v1.25H3.923A1.673 1.673 0 0 0 2.25 5.923v8.308a1.673 1.673 0 0 0 1.673 1.673h12a1.673 1.673 0 0 0 1.673-1.673V5.923a1.673 1.673 0 0 0-1.673-1.673H10.75V3Zm-1.5 2.75V6a.75.75 0 0 0 1.5 0v-.25h5.173a.173.173 0 0 1 .173.173v8.308a.173.173 0 0 1-.173.173h-4.868a3.52 3.52 0 0 0-1.818-2.374l.051-.05a2.366 2.366 0 1 0-3.293.05 3.52 3.52 0 0 0-1.816 2.374h-.256a.173.173 0 0 1-.173-.173V5.923a.173.173 0 0 1 .173-.173H9.25Zm-3.06 7.976a2.019 2.019 0 0 0-.448.678h3.75a2.019 2.019 0 0 0-3.303-.678Zm1.094-4.218a.865.865 0 1 1 .663 1.6.865.865 0 0 1-.663-1.6Z",fillRule:"evenodd",clipRule:"evenodd"}))};Eg.displayName="Guest";const Sg=e=>{var{size:r}=e,o=_o(e,["size"]);return p.createElement("svg",Object.assign({viewBox:"0 0 20 20",fill:"currentColor",width:r||"20",height:r||"20"},o),p.createElement("path",{d:"M15.336 3.32813C15.535 3.32803 15.7259 3.40706 15.8667 3.5478L18.1054 5.78649C18.3983 6.07938 18.3983 6.55426 18.1054 6.84715C17.8125 7.14004 17.3376 7.14004 17.0447 6.84715L15.3369 5.13929L13.8163 6.66272L15.0669 7.91338C15.3598 8.20628 15.3598 8.68115 15.0669 8.97404C14.774 9.26694 14.2992 9.26694 14.0063 8.97404L12.7566 7.72438L9.89632 10.5901C10.415 11.3267 10.6988 12.2104 10.6988 13.1234C10.6988 14.2904 10.2352 15.4096 9.41003 16.2347C8.58486 17.0599 7.46569 17.5235 6.29873 17.5235C5.13176 17.5235 4.01259 17.0599 3.18743 16.2347C2.36226 15.4096 1.89868 14.2904 1.89868 13.1234C1.89868 11.9565 2.36226 10.8373 3.18743 10.0121C4.01259 9.18696 5.13176 8.72339 6.29873 8.72339C7.21347 8.72339 8.09885 9.00823 8.83628 9.5288L14.8055 3.5483C14.9461 3.40742 15.137 3.32822 15.336 3.32813ZM4.24809 11.0728C4.79195 10.5289 5.52959 10.2234 6.29873 10.2234C7.06787 10.2234 7.8055 10.5289 8.34937 11.0728C8.89323 11.6167 9.19877 12.3543 9.19877 13.1234C9.19877 13.8926 8.89323 14.6302 8.34937 15.1741C7.8055 15.7179 7.06787 16.0235 6.29873 16.0235C5.52959 16.0235 4.79195 15.7179 4.24809 15.1741C3.70422 14.6302 3.39868 13.8926 3.39868 13.1234C3.39868 12.3543 3.70422 11.6167 4.24809 11.0728Z",fill:"currentColor",fillRule:"evenodd",clipRule:"evenodd"}))};Sg.displayName="Key";const os=e=>{var{size:r}=e,o=_o(e,["size"]);return p.createElement("svg",Object.assign({viewBox:"0 0 20 20",fill:"currentColor",width:r||"20",height:r||"20"},o),p.createElement("path",{d:"M7.3125 5.3125C7.72671 5.3125 8.0625 5.64829 8.0625 6.0625C8.0625 6.47671 7.72671 6.8125 7.3125 6.8125H6.8125C5.00032 6.8125 3.53125 8.28157 3.53125 10.0938C3.53125 11.9059 5.00032 13.375 6.8125 13.375H7.3125C7.72671 13.375 8.0625 13.7108 8.0625 14.125C8.0625 14.5392 7.72671 14.875 7.3125 14.875H6.8125C4.17189 14.875 2.03125 12.7344 2.03125 10.0938C2.03125 7.45314 4.17189 5.3125 6.8125 5.3125H7.3125ZM11.9688 6.0625C11.9688 5.64829 12.3045 5.3125 12.7188 5.3125H13.1875C15.8281 5.3125 17.9688 7.45314 17.9688 10.0938C17.9688 12.7344 15.8281 14.875 13.1875 14.875H12.7188C12.3045 14.875 11.9688 14.5392 11.9688 14.125C11.9688 13.7108 12.3045 13.375 12.7188 13.375H13.1875C14.9997 13.375 16.4688 11.9059 16.4688 10.0938C16.4688 8.28157 14.9997 6.8125 13.1875 6.8125H12.7188C12.3045 6.8125 11.9688 6.47671 11.9688 6.0625ZM5.85834 10.079C5.85834 9.66477 6.19412 9.32898 6.60834 9.32898H13.3604C13.7746 9.32898 14.1104 9.66477 14.1104 10.079C14.1104 10.4932 13.7746 10.829 13.3604 10.829H6.60834C6.19412 10.829 5.85834 10.4932 5.85834 10.079Z",fill:"currentColor",fillRule:"evenodd",clipRule:"evenodd"}))};os.displayName="Link";const Tg=e=>{var{size:r}=e,o=_o(e,["size"]);return p.createElement("svg",Object.assign({viewBox:"0 0 20 20",fill:"currentColor",width:r||"20",height:r||"20"},o),p.createElement("path",{d:"M8.13563 4.26517C8.63009 3.77071 9.30073 3.49292 10 3.49292C10.6993 3.49292 11.3699 3.77071 11.8644 4.26517C12.3589 4.75964 12.6367 5.43028 12.6367 6.12956V7.79858H7.36337V6.12956C7.36337 5.43028 7.64116 4.75964 8.13563 4.26517ZM6.60927 9.29858C6.61064 9.29859 6.61201 9.29859 6.61337 9.29859C6.61474 9.29859 6.61611 9.29859 6.61747 9.29858H13.3826C13.3839 9.29859 13.3853 9.29859 13.3867 9.29859C13.388 9.29859 13.3894 9.29859 13.3908 9.29858H14.5719V16.5071H5.42813V9.29858H6.60927ZM5.86337 7.79858V6.12956C5.86337 5.03246 6.2992 3.98029 7.07497 3.20451C7.85074 2.42874 8.90291 1.99292 10 1.99292C11.0971 1.99292 12.1493 2.42874 12.9251 3.20451C13.7008 3.98029 14.1367 5.03246 14.1367 6.12956V7.79858H15.3219C15.7361 7.79858 16.0719 8.13437 16.0719 8.54858V17.2571C16.0719 17.6713 15.7361 18.0071 15.3219 18.0071H4.67813C4.26392 18.0071 3.92813 17.6713 3.92813 17.2571V8.54858C3.92813 8.13437 4.26392 7.79858 4.67813 7.79858H5.86337Z",fill:"currentColor",fillRule:"evenodd",clipRule:"evenodd"}))};Tg.displayName="Locked";const Ig=e=>{var{size:r}=e,o=_o(e,["size"]);return p.createElement("svg",Object.assign({viewBox:"0 0 20 20",fill:"currentColor",width:r||"20",height:r||"20"},o),p.createElement("path",{d:"M17.8921 10.071C17.8921 10.4853 17.5563 10.821 17.1421 10.821L4.81065 10.821L9.43897 15.4494C9.73186 15.7423 9.73186 16.2171 9.43897 16.51C9.14608 16.8029 8.6712 16.8029 8.37831 16.51L2.46966 10.6014C2.17677 10.3085 2.17677 9.83361 2.46966 9.54071L8.37831 3.63207C8.67121 3.33917 9.14608 3.33917 9.43897 3.63207C9.73187 3.92496 9.73187 4.39983 9.43897 4.69273L4.81065 9.32104L17.1421 9.32104C17.5563 9.32104 17.8921 9.65683 17.8921 10.071Z",fill:"currentColor",fillRule:"evenodd",clipRule:"evenodd"}))};Ig.displayName="MoveArrowLeft";const ff=e=>{var{size:r}=e,o=_o(e,["size"]);return p.createElement("svg",Object.assign({viewBox:"0 0 20 20",fill:"currentColor",width:r||"20",height:r||"20"},o),p.createElement("path",{d:"M2.24999 10.071C2.24999 9.65683 2.58578 9.32104 2.99999 9.32104L15.3315 9.32105L10.7031 4.69273C10.4103 4.39983 10.4103 3.92496 10.7031 3.63207C10.996 3.33917 11.4709 3.33917 11.7638 3.63207L17.6725 9.54071C17.9653 9.83361 17.9653 10.3085 17.6725 10.6014L11.7638 16.51C11.4709 16.8029 10.996 16.8029 10.7031 16.51C10.4103 16.2171 10.4103 15.7423 10.7031 15.4494L15.3315 10.821L2.99999 10.821C2.58578 10.821 2.24999 10.4853 2.24999 10.071Z",fill:"currentColor",fillRule:"evenodd",clipRule:"evenodd"}))};ff.displayName="MoveArrowRight";const fx="_viewport_4bxoa_1",px="_environment_4bxoa_13",mx="_envTopBar_4bxoa_21",vx="_envBrand_4bxoa_31",hx="_envTopPills_4bxoa_38",gx="_envBody_4bxoa_49",bx="_envSidebar_4bxoa_55",yx="_envSideItem_4bxoa_65",_x="_envSideItemActive_4bxoa_71",xx="_envBoard_4bxoa_75",kx="_envBoardHeader_4bxoa_84",wx="_envBoardTitle_4bxoa_90",Cx="_envBoardActions_4bxoa_97",Ex="_envColumns_4bxoa_108",Sx="_envColumn_4bxoa_108",Tx="_envColumnHead_4bxoa_125",Ix="_envCard_4bxoa_132",Ox="_backdrop_4bxoa_139",Nx="_backdropBare_4bxoa_140",Ax="_modal_4bxoa_161",Lx="_header_4bxoa_174",Rx="_title_4bxoa_183",Px="_headerLeading_4bxoa_195",Mx="_headerActions_4bxoa_205",Dx="_copyLinkButton_4bxoa_214",Bx="_requestedTag_4bxoa_219",jx="_requestInviteResult_4bxoa_234",Fx="_searchResultName_4bxoa_234",zx="_body_4bxoa_238",$x="_attentionBanner_4bxoa_249",Wx="_searchWrap_4bxoa_254",Ux="_searchField_4bxoa_260",Hx="_searchDropdown_4bxoa_268",Vx="_searchSectionTitle_4bxoa_281",Kx="_searchResults_4bxoa_289",Gx="_searchResult_4bxoa_234",qx="_highlighted_4bxoa_308",Xx="_searchResultText_4bxoa_312",Yx="_searchResultTitle_4bxoa_328",Zx="_tabs_4bxoa_338",Qx="_listSection_4bxoa_345",Jx="_sectionTitle_4bxoa_353",e8="_peopleList_4bxoa_362",n8="_personRow_4bxoa_375",t8="_agentRow_4bxoa_376",r8="_personInfo_4bxoa_385",o8="_personName_4bxoa_392",i8="_personTitle_4bxoa_399",a8="_roleDropdownWrap_4bxoa_406",l8="_roleDropdown_4bxoa_406",c8="_roleMenu_4bxoa_421",s8="_roleOption_4bxoa_436",u8="_roleOptionLabel_4bxoa_444",d8="_roleValue_4bxoa_454",f8="_ownerCrown_4bxoa_461",p8="_roleOptionDescription_4bxoa_468",m8="_roleOptionAction_4bxoa_475",v8="_roleOptionActionIcon_4bxoa_485",h8="_footer_4bxoa_492",g8="_footerWithScroll_4bxoa_503",b8="_footerAccess_4bxoa_514",y8="_generalAccessRow_4bxoa_520",_8="_privacyDropdownWrap_4bxoa_527",x8="_privacyDropdown_4bxoa_527",k8="_privacyMenu_4bxoa_544",w8="_privacyOption_4bxoa_550",C8="_privacyOptionIcon_4bxoa_558",E8="_privacyOptionText_4bxoa_566",S8="_privacyOptionLabel_4bxoa_573",T8="_privacyOptionDescription_4bxoa_580",I8="_privacyValue_4bxoa_587",O8="_privacyValueIcon_4bxoa_594",N8="_externalLinkRow_4bxoa_603",A8="_publicLinkText_4bxoa_621",L8="_publicLinkTitle_4bxoa_628",R8="_publicLinkDescription_4bxoa_635",P8="_directoryCard_4bxoa_642",M8="_directoryAvatars_4bxoa_661",D8="_directoryAvatarsImage_4bxoa_667",B8="_directoryText_4bxoa_674",j8="_directoryTitle_4bxoa_682",F8="_directoryDescription_4bxoa_689",z8="_directoryChevron_4bxoa_696",$8="_footerActions_4bxoa_703",W8="_footerActionsEnd_4bxoa_709",U8="_externalLinkScreen_4bxoa_716",H8="_externalLinkIntro_4bxoa_725",V8="_externalLinkAccessRow_4bxoa_731",K8="_externalLinkHint_4bxoa_738",G8="_externalLinkSection_4bxoa_743",q8="_externalLinkSectionTitle_4bxoa_749",X8="_externalLinkCheckboxList_4bxoa_757",Y8="_expiryDropdownWrap_4bxoa_763",Z8="_expiryDropdown_4bxoa_763",Q8="_expiryMenu_4bxoa_772",J8="_externalLinkField_4bxoa_778",e4="_externalLinkToggleRow_4bxoa_783",n4="_previousLinksList_4bxoa_796",t4="_previousLinkRow_4bxoa_802",r4="_previousLinkText_4bxoa_812",o4="_previousLinkUrl_4bxoa_820",i4="_previousLinkMeta_4bxoa_830",a4="_previousLinkActions_4bxoa_836",l4="_agentMeta_4bxoa_843",c4="_agentOwner_4bxoa_849",s4="_suggestedAgentRow_4bxoa_869",u4="_toast_4bxoa_889",le={viewport:fx,environment:px,envTopBar:mx,envBrand:vx,envTopPills:hx,envBody:gx,envSidebar:bx,envSideItem:yx,envSideItemActive:_x,envBoard:xx,envBoardHeader:kx,envBoardTitle:wx,envBoardActions:Cx,envColumns:Ex,envColumn:Sx,envColumnHead:Tx,envCard:Ix,backdrop:Ox,backdropBare:Nx,modal:Ax,header:Lx,title:Rx,headerLeading:Px,headerActions:Mx,copyLinkButton:Dx,requestedTag:Bx,requestInviteResult:jx,searchResultName:Fx,body:zx,attentionBanner:$x,searchWrap:Wx,searchField:Ux,searchDropdown:Hx,searchSectionTitle:Vx,searchResults:Kx,searchResult:Gx,highlighted:qx,searchResultText:Xx,searchResultTitle:Yx,tabs:Zx,listSection:Qx,sectionTitle:Jx,peopleList:e8,personRow:n8,agentRow:t8,personInfo:r8,personName:o8,personTitle:i8,roleDropdownWrap:a8,roleDropdown:l8,roleMenu:c8,roleOption:s8,roleOptionLabel:u8,roleValue:d8,ownerCrown:f8,roleOptionDescription:p8,roleOptionAction:m8,roleOptionActionIcon:v8,footer:h8,footerWithScroll:g8,footerAccess:b8,generalAccessRow:y8,privacyDropdownWrap:_8,privacyDropdown:x8,privacyMenu:k8,privacyOption:w8,privacyOptionIcon:C8,privacyOptionText:E8,privacyOptionLabel:S8,privacyOptionDescription:T8,privacyValue:I8,privacyValueIcon:O8,externalLinkRow:N8,publicLinkText:A8,publicLinkTitle:L8,publicLinkDescription:R8,directoryCard:P8,directoryAvatars:M8,directoryAvatarsImage:D8,directoryText:B8,directoryTitle:j8,directoryDescription:F8,directoryChevron:z8,footerActions:$8,footerActionsEnd:W8,externalLinkScreen:U8,externalLinkIntro:H8,externalLinkAccessRow:V8,externalLinkHint:K8,externalLinkSection:G8,externalLinkSectionTitle:q8,externalLinkCheckboxList:X8,expiryDropdownWrap:Y8,expiryDropdown:Z8,expiryMenu:Q8,externalLinkField:J8,externalLinkToggleRow:e4,previousLinksList:n4,previousLinkRow:t4,previousLinkText:r4,previousLinkUrl:o4,previousLinkMeta:i4,previousLinkActions:a4,agentMeta:l4,agentOwner:c4,suggestedAgentRow:s4,toast:u4},d4=""+new URL("directory-avatars-CpmYgxk4.png",import.meta.url).href,f4="_agentAvatarLarge_6435t_1",p4="_agentAvatarMedium_6435t_5",m4="_agentAvatarSmall_6435t_9",v4="_agentAvatarXs_6435t_13",Qc={agentAvatarLarge:f4,agentAvatarMedium:p4,agentAvatarSmall:m4,agentAvatarXs:v4},h4={large:Qc.agentAvatarLarge,medium:Qc.agentAvatarMedium,small:Qc.agentAvatarSmall,xs:Qc.agentAvatarXs},g0=({size:e,avatarContentWrapperClassName:r,...o})=>L.jsx(aa,{...o,size:e,type:"img",square:!0,avatarContentWrapperClassName:ue(e?h4[e]:void 0,r)}),Og=""+new URL("person-01-Cs8h4rWU.png",import.meta.url).href,g4=""+new URL("person-02-CpKuHvez.png",import.meta.url).href,b4=""+new URL("person-03-XMKLma9l.png",import.meta.url).href,y4=""+new URL("person-04-wPEZ4dob.png",import.meta.url).href,_4=""+new URL("person-05-BjW7DaoV.png",import.meta.url).href,x4=""+new URL("person-06-D8kwNbO5.png",import.meta.url).href,k4=""+new URL("person-07-m8N-WHDP.png",import.meta.url).href,Ng=""+new URL("person-08-BkIU2ON_.png",import.meta.url).href,Ag=""+new URL("person-09-g6_30LfU.png",import.meta.url).href,Lg=""+new URL("agent-01-CYGJ87_f.png",import.meta.url).href,Rg=""+new URL("agent-02-BALz2NWK.png",import.meta.url).href,Pg=""+new URL("agent-03-BmqXC8o2.png",import.meta.url).href,w4=""+new URL("agent-04-CMpoDV4q.png",import.meta.url).href,C4=""+new URL("agent-05-BrnjUwim.png",import.meta.url).href,E4=""+new URL("agent-06--j8iZYY9.png",import.meta.url).href,S4=[{id:"ron-yakov",name:"Ron Yakov",title:"Corporate Controller Group Lead",initials:"RY",avatarColor:"done-green",photoUrl:Og},{id:"maya-cohen",name:"Maya Cohen",title:"Product Manager",initials:"MC",avatarColor:"bright-blue",photoUrl:Ng},{id:"alex-kim",name:"Alex Kim",title:"Design Ops",initials:"AK",avatarColor:"purple",photoUrl:Ag}],kp=[{id:"ron-yakar",name:"Ron Yakar (you)",title:"Senior UX Writer",initials:"RY",avatarColor:"grass_green",photoUrl:Og,role:"owner",isYou:!0},{id:"dana-levi",name:"Dana Levi",title:"Product Designer",initials:"DL",avatarColor:"done-green",photoUrl:g4,role:"editor"},{id:"sam-carter",name:"Sam Carter",title:"Software Engineer",initials:"SC",avatarColor:"teal",photoUrl:b4,role:"viewer"},{id:"naama",name:"Naama Yeffet",title:"Experienced Product Designer",initials:"NY",avatarColor:"done-green",photoUrl:y4,role:"editor"}],Mg=[{id:"jordan-lee",name:"Jordan Lee",title:"Engineering Manager",initials:"JL",avatarColor:"bright-blue",photoUrl:_4,role:"editor"},{id:"priya-shah",name:"Priya Shah",title:"Customer Success",initials:"PS",avatarColor:"purple",photoUrl:x4,role:"contributor"},{id:"omar-hassan",name:"Omar Hassan",title:"Solutions Architect",initials:"OH",avatarColor:"dark_indigo",photoUrl:k4,role:"viewer"},{id:"lisa-chen",name:"Lisa Chen",title:"Marketing Lead",initials:"LC",avatarColor:"lipstick",photoUrl:Ng,role:"editor"},{id:"ben-ross",name:"Ben Ross",title:"Data Analyst",initials:"BR",avatarColor:"egg_yolk",photoUrl:Ag,role:"viewer"}],T4=[...kp,...Mg.slice(0,3)],I4=[...kp,...Mg],O4=kp.filter(e=>e.isYou),N4=[{id:"suggest-jessica",name:"Jessica, Personal assistant",description:"I'll help you organise all of your tasks and thoughts",avatarUrl:Lg},{id:"suggest-lori-analyst",name:"Lori, Analyst",description:"I'll help you organise all of your tasks and thoughts",avatarUrl:Rg},{id:"suggest-lori-pm",name:"Lori, Product manager",description:"I'll help you organise all of your tasks and thoughts",avatarUrl:Pg}],b0=[{id:"jessica",name:"Jessica, Personal assistant",ownerName:"Naama Yeffet",role:"owner",avatarUrl:Lg},{id:"lori",name:"Lori, Analyst",ownerName:"Ron Yakar",role:"viewer",avatarUrl:Rg},{id:"nova",name:"Nova, Research agent",ownerName:"Dana Levi",role:"editor",avatarUrl:Pg},{id:"atlas",name:"Atlas, Ops agent",ownerName:"Sam Carter",role:"contributor",avatarUrl:w4},{id:"mira",name:"Mira, Writing agent",ownerName:"Maya Cohen",role:"viewer",avatarUrl:C4},{id:"kite",name:"Kite, Support agent",ownerName:"Alex Kim",role:"viewer",avatarUrl:E4}],Dg=[{value:"owner",label:"Owner",description:"Manage the board and edit everything."},{value:"editor",label:"Editor",description:"View and edit everything on this board."},{value:"contributor",label:"Contributor",description:"Can create and edit items."},{value:"assigned-contributor",label:"Assigned contributor",description:"Only edit items assigned to them."},{value:"viewer",label:"Viewer",description:"Only view the board and add updates."}],A4=[{value:"editor",label:"Editor",description:"View and edit everything on this board."},{value:"contributor",label:"Contributor",description:"Can create and edit items."},{value:"assigned-contributor",label:"Assigned contributor",description:"Only edit items assigned to them."},{value:"viewer",label:"Viewer",description:"Only view the board and add updates."}],Fs={value:"edit-permissions",label:"Edit permissions"},L4=[{value:720,label:"720",note:"Figma baseline · ~700px bucket"},{value:800,label:"800",note:"Common laptop height"},{value:900,label:"900",note:"Most common customer height"},{value:1080,label:"1080",note:"Large desktop displays"}],zs=[{value:"workspace",label:"Workspace",areaLabel:"workspace"},{value:"board",label:"Board",areaLabel:"board"},{value:"dataset",label:"Dataset",areaLabel:"dataset"},{value:"dashboard",label:"Dashboard",areaLabel:"dashboard"},{value:"doc",label:"Doc",areaLabel:"doc"},{value:"project",label:"Project",areaLabel:"project"},{value:"portfolio",label:"Portfolio",areaLabel:"portfolio"},{value:"board-view",label:"Board view",areaLabel:"board view"},{value:"form",label:"Form",areaLabel:"form"},{value:"canvas",label:"Canvas",areaLabel:"canvas"},{value:"vibe-app",label:"Vibe App",areaLabel:"Vibe App"},{value:"workflow",label:"Workflow",areaLabel:"workflow"},{value:"agent",label:"Agent",areaLabel:"agent"},{value:"notetaker",label:"NoteTaker",areaLabel:"meeting"}];function R4(e){var r;return((r=zs.find(o=>o.value===e))==null?void 0:r.areaLabel)??"board"}const qr={showGeneralAccess:!0,showPublicLink:!1,showAddToDirectory:!1,showExport:!1},Vd={showGeneralAccess:!0,showPublicLink:!0,showAddToDirectory:!1,showExport:!1},P4={workspace:{...qr,tabsMode:"no-tabs",generalAccessRoleMode:"none"},board:{...qr,tabsMode:"no-tabs",generalAccessRoleMode:"editable"},dataset:{...qr,tabsMode:"no-tabs",generalAccessRoleMode:"editable"},dashboard:{...qr,tabsMode:"no-tabs",generalAccessRoleMode:"none"},doc:{...Vd,tabsMode:"no-tabs",generalAccessRoleMode:"editable"},project:{...qr,tabsMode:"no-tabs",generalAccessRoleMode:"editable"},portfolio:{...qr,tabsMode:"no-tabs",generalAccessRoleMode:"editable"},"board-view":{...Vd,tabsMode:"no-tabs",generalAccessRoleMode:"editable"},form:{...qr,tabsMode:"no-tabs",generalAccessRoleMode:"editable"},canvas:{...qr,tabsMode:"no-tabs",generalAccessRoleMode:"none"},"vibe-app":{...qr,tabsMode:"no-tabs",generalAccessRoleMode:"none"},workflow:{...qr,tabsMode:"no-tabs",generalAccessRoleMode:"none"},agent:{...qr,showAddToDirectory:!0,tabsMode:"no-tabs",generalAccessRoleMode:"none"},notetaker:{...Vd,tabsMode:"with-tabs",generalAccessRoleMode:"editable"}};function Cs(e){return P4[e]}const Bg=/^[^\s@]+@[^\s@]+\.[^\s@]+$/i,M4=e=>L.jsx("svg",{width:"20",height:"20",viewBox:"0 0 20 20",fill:"none",xmlns:"http://www.w3.org/2000/svg","aria-hidden":"true",...e,children:L.jsx("path",{d:"M2.99634 4C2.99634 3.0335 3.77984 2.25 4.74634 2.25H15.2539C16.2204 2.25 17.0039 3.0335 17.0039 4V16C17.0039 16.0848 16.9979 16.1683 16.9862 16.25H18.246C18.6602 16.25 18.996 16.5857 18.996 17C18.996 17.4142 18.6602 17.75 18.246 17.75H15.2539H4.74634H1.75391C1.33969 17.75 1.00391 17.4142 1.00391 17C1.00391 16.5857 1.33969 16.25 1.75391 16.25H3.01406C3.00238 16.1683 2.99634 16.0848 2.99634 16V4ZM4.74634 16.25H7.01435C7.00264 16.1682 6.99658 16.0846 6.99658 15.9997V12.7539C6.99658 11.7874 7.78009 11.0039 8.74658 11.0039H11.254C12.2204 11.0039 13.004 11.7874 13.004 12.7539V15.9997C13.004 16.0846 12.9979 16.1682 12.9862 16.25H15.2539C15.392 16.25 15.5039 16.138 15.5039 16V4C15.5039 3.86192 15.392 3.75 15.2539 3.75H4.74634C4.60827 3.75 4.49634 3.86192 4.49634 4V16C4.49634 16.138 4.60827 16.25 4.74634 16.25ZM8.74658 12.5039C8.60851 12.5039 8.49658 12.6158 8.49658 12.7539V15.9997C8.49658 16.1377 8.60851 16.2497 8.74658 16.2497H11.254C11.392 16.2497 11.504 16.1377 11.504 15.9997V12.7539C11.504 12.6158 11.392 12.5039 11.254 12.5039H8.74658ZM9.00006 6C9.00006 6.55228 8.55235 7 8.00006 7C7.44778 7 7.00006 6.55228 7.00006 6C7.00006 5.44771 7.44778 5 8.00006 5C8.55235 5 9.00006 5.44771 9.00006 6ZM8.00006 10C8.55235 10 9.00006 9.55228 9.00006 9C9.00006 8.44771 8.55235 8 8.00006 8C7.44778 8 7.00006 8.44771 7.00006 9C7.00006 9.55228 7.44778 10 8.00006 10ZM13.0001 6C13.0001 6.55228 12.5523 7 12.0001 7C11.4478 7 11.0001 6.55228 11.0001 6C11.0001 5.44771 11.4478 5 12.0001 5C12.5523 5 13.0001 5.44771 13.0001 6ZM12.0001 10C12.5523 10 13.0001 9.55228 13.0001 9C13.0001 8.44771 12.5523 8 12.0001 8C11.4478 8 11.0001 8.44771 11.0001 9C11.0001 9.55228 11.4478 10 12.0001 10Z",fillRule:"evenodd",clipRule:"evenodd",fill:"currentColor"})}),pf=[{value:"private",label:"Specific people",description:"Only people with access can find and view",Icon:Tg},{value:"main",label:"Anyone in the account",description:"Anyone in the account with the link can view",Icon:M4},{value:"shareable",label:"Anyone with the link",description:"Anyone on the internet with the link can view",Icon:xp}];function D4(e){return pf.find(r=>r.value===e)??pf[0]}function B4(e){const r=e.trim();if(Bg.test(r))return r.slice(0,2).toUpperCase();const o=r.split(/\s+/).filter(Boolean);return o.length>=2?`${o[0][0]}${o[1][0]}`.toUpperCase():r.slice(0,2).toUpperCase()||"?"}function y0({person:e,size:r="medium"}){return e.photoUrl?L.jsx(aa,{size:r,type:"img",src:e.photoUrl,"aria-label":e.name,withoutTooltip:!0}):L.jsx(aa,{size:r,type:"text",text:e.initials,backgroundColor:e.avatarColor,"aria-label":e.name,withoutTooltip:!0})}function j4(e,r,o){const i=e<=720?5:e<=800?6:7,c=Math.min(3,Math.max(0,r)),s=o?1:0;return Math.max(0,i-c-s)}function F4(e){return[e.showPublicLinkRow,e.showAddToDirectory].filter(Boolean).length}const jg=[{key:"transcript",label:"Transcript"},{key:"summary",label:"Summary"},{key:"actionItems",label:"Action items"},{key:"videoAudio",label:"Video / audio"}],_0=[{value:"1",label:"1 day"},{value:"7",label:"7 days"},{value:"30",label:"30 days"},{value:"90",label:"90 days"},{value:"365",label:"1 year"},{value:"never",label:"Never expires"},{value:"custom",label:"Custom date"}],z4={transcript:!0,summary:!0,actionItems:!0,videoAudio:!1};function $4(e,r){return e==="custom"?r.trim()?`Expires ${r}`:"Custom expiry":e==="never"?"Never expires":e==="365"?"Expires in 1 year":e==="1"?"Expires in 1 day":`Expires in ${e} days`}function W4(e){const r=jg.filter(o=>e[o.key]).map(o=>o.label);return r.length?r.join(" · "):"Nothing selected"}function x0(e,r,o,i,c){const s=e==="with-scroll"?I4:e==="empty"?O4:T4.slice(0,j4(r,i,c));return o?s.map(d=>({...d,role:zg(d.role,!0)})):s}function U4({accessFooter:e,showGeneralAccess:r,showPublicLink:o,showAddToDirectory:i}){const c=e==="general-and-public-link"?{showGeneralAccess:!0,showPublicLink:!0}:e==="general-only"?{showGeneralAccess:!0,showPublicLink:!1}:{};return{showGeneralAccess:r??c.showGeneralAccess??!0,showPublicLink:o??c.showPublicLink??!1,showAddToDirectory:i??!1}}function k0(e){return e==="empty"?[]:e==="with-scroll"?b0:b0.slice(0,3)}const Za=Fs.value,Fg=Dg.filter(e=>e.value!=="owner").map(e=>({value:e.value,label:e.label,description:e.description})),mf=Dg.filter(e=>e.value==="owner"||e.value==="contributor"||e.value==="viewer").map(e=>({value:e.value,label:e.label,description:e.description})),H4=[{options:Fg},{options:[{value:Za,label:Fs.label}]}],V4=[{options:mf},{options:[{value:Za,label:Fs.label}]}],vf=A4.map(e=>({value:e.value,label:e.label,description:e.description})),K4=[{options:vf},{options:[{value:Za,label:Fs.label}]}];function zg(e,r){return e==="default-editor"?r?"contributor":"editor":r&&e!=="owner"&&e!=="contributor"&&e!=="viewer"?"contributor":e}function G4(e,r){const o=zg(e,r),i=r?mf:Fg;return o==="owner"?mf.find(c=>c.value==="owner")??{value:"owner",label:"Owner",description:"Manage the board and edit everything."}:i.find(c=>c.value===o)??i.find(c=>c.value===(r?"contributor":"editor"))}function q4(e){return vf.find(r=>r.value===e)??vf.find(r=>r.value==="editor")}function $g({className:e}){return L.jsxs("svg",{className:e,width:"16",height:"16",viewBox:"0 0 20 20",fill:"none",xmlns:"http://www.w3.org/2000/svg","aria-hidden":"true",children:[L.jsx("path",{fillRule:"evenodd",clipRule:"evenodd",d:"M9.50454 4.60798C9.66002 4.53683 9.82901 4.5 10 4.5C10.171 4.5 10.34 4.53683 10.4955 4.60798C10.651 4.67913 10.7893 4.78294 10.9011 4.91234C10.9185 4.93248 10.9347 4.95358 10.9497 4.97554L13.5554 8.78235L16.1462 6.76057C16.1826 6.73213 16.2217 6.70731 16.263 6.68647C16.4589 6.58748 16.6783 6.54427 16.8971 6.56156C17.1159 6.57885 17.3258 6.65597 17.5038 6.78449C17.6817 6.91302 17.8209 7.08799 17.9061 7.29029C17.9904 7.49034 18.0187 7.70951 17.988 7.92432L17.1332 14.8819C17.0865 15.2356 16.785 15.5 16.4282 15.5H3.57184C3.21533 15.5 2.91391 15.236 2.86689 14.8826L2.0121 7.97663C1.9813 7.76167 2.00955 7.54233 2.09388 7.34213C2.17909 7.13983 2.31829 6.96485 2.49624 6.83633C2.67419 6.70781 2.88406 6.63069 3.10289 6.6134C3.32172 6.59611 3.54109 6.63932 3.73701 6.73831C3.77579 6.7579 3.81269 6.781 3.84725 6.80732L6.44312 8.78455L9.05026 4.97554C9.06529 4.95358 9.08154 4.93248 9.09894 4.91234C9.21071 4.78294 9.34905 4.67913 9.50454 4.60798ZM10 6.10617L12.5148 9.7802C12.6067 9.91726 12.7261 10.0337 12.8655 10.1222C13.0067 10.2118 13.1652 10.2707 13.3307 10.295C13.4961 10.3193 13.6648 10.3084 13.8258 10.2632C13.9825 10.2191 14.1284 10.1435 14.2546 10.0409L16.5058 8.2841L15.8047 14.0777H4.19465L3.49344 8.32579L5.74941 10.0441C5.87469 10.145 6.01918 10.2196 6.17417 10.2632C6.33517 10.3084 6.50389 10.3193 6.66935 10.295C6.83481 10.2707 6.99329 10.2118 7.13449 10.1222C7.27388 10.0337 7.39333 9.91724 7.48527 9.78017L10 6.10617Z",fill:"currentColor"}),L.jsx("path",{d:"M3 7.5L3.5 15H16L17 7.5L13.5 9.5L10.5 5L6 9.5L3 7.5Z",fill:"currentColor"})]})}function Wg({option:e}){return e.value===Za?L.jsxs("div",{className:le.roleOptionAction,children:[L.jsx(Cg,{className:le.roleOptionActionIcon}),L.jsx("span",{children:e.label})]}):L.jsxs("div",{className:le.roleOption,children:[L.jsxs("span",{className:le.roleOptionLabel,children:[e.value==="owner"?L.jsx($g,{className:le.ownerCrown}):null,e.label]}),e.description&&L.jsx("span",{className:le.roleOptionDescription,children:e.description})]})}function X4({option:e}){return L.jsxs("span",{className:le.roleValue,children:[e.value==="owner"?L.jsx($g,{className:le.ownerCrown}):null,e.label]})}function w0({role:e,onChange:r,onEditPermissions:o,ariaLabel:i,workspaceRolesOnly:c=!1}){return L.jsx("div",{className:le.roleDropdownWrap,children:L.jsx(js,{className:le.roleDropdown,size:"medium",clearable:!1,options:c?V4:H4,withGroupDivider:!0,maxMenuHeight:220,menuWrapperClassName:ue(le.roleMenu,"invite-share-role-menu"),optionRenderer:s=>L.jsx(Wg,{option:s}),valueRenderer:s=>L.jsx(X4,{option:s}),value:G4(e,c),onChange:s=>{if(s!=null&&s.value){if(s.value===Za){o();return}r(s.value)}},"aria-label":i})})}function C0({role:e,onChange:r,onEditPermissions:o,readOnly:i=!1}){return L.jsx("div",{className:le.roleDropdownWrap,children:L.jsx(js,{className:le.roleDropdown,size:"medium",clearable:!1,readOnly:i,options:K4,withGroupDivider:!0,maxMenuHeight:220,menuWrapperClassName:ue(le.roleMenu,"invite-share-role-menu"),optionRenderer:c=>L.jsx(Wg,{option:c}),valueRenderer:c=>c.label,value:q4(e),onChange:c=>{if(c!=null&&c.value){if(c.value===Za){o();return}r(c.value)}},"aria-label":"General access role"})})}function Y4({option:e}){const r=e.Icon;return L.jsxs("div",{className:le.privacyOption,children:[L.jsx(r,{className:le.privacyOptionIcon}),L.jsxs("div",{className:le.privacyOptionText,children:[L.jsx("span",{className:le.privacyOptionLabel,children:e.label}),L.jsx("span",{className:le.privacyOptionDescription,children:e.description})]})]})}function Z4({option:e}){const r=e.Icon;return L.jsxs("div",{className:le.privacyValue,children:[L.jsx(r,{className:le.privacyValueIcon}),L.jsx("span",{children:e.label})]})}function Q4({value:e,onChange:r,readOnly:o=!1}){return L.jsx("div",{className:le.privacyDropdownWrap,children:L.jsx(js,{className:le.privacyDropdown,size:"medium",clearable:!1,readOnly:o,options:pf,maxMenuHeight:280,menuWrapperClassName:ue(le.privacyMenu,"invite-share-role-menu"),optionRenderer:i=>L.jsx(Y4,{option:i}),valueRenderer:i=>L.jsx(Z4,{option:i}),value:D4(e),onChange:i=>{i!=null&&i.value&&r(i.value)},"aria-label":"General access"})})}function J4({onShare:e}){return L.jsx(D5,{className:le.attentionBanner,compact:!0,icon:!1,text:"3 participants don't have access yet",link:{text:"Share with participants",href:"#",disableNavigation:!0,onClick:e}})}function e9(){return L.jsxs("div",{className:le.environment,"aria-hidden":"true",children:[L.jsxs("div",{className:le.envTopBar,children:[L.jsx("div",{className:le.envBrand}),L.jsxs("div",{className:le.envTopPills,children:[L.jsx("span",{}),L.jsx("span",{}),L.jsx("span",{})]})]}),L.jsxs("div",{className:le.envBody,children:[L.jsxs("div",{className:le.envSidebar,children:[L.jsx("div",{className:le.envSideItem}),L.jsx("div",{className:le.envSideItem}),L.jsx("div",{className:le.envSideItem}),L.jsx("div",{className:ue(le.envSideItem,le.envSideItemActive)}),L.jsx("div",{className:le.envSideItem})]}),L.jsxs("div",{className:le.envBoard,children:[L.jsxs("div",{className:le.envBoardHeader,children:[L.jsx("div",{className:le.envBoardTitle}),L.jsxs("div",{className:le.envBoardActions,children:[L.jsx("span",{}),L.jsx("span",{})]})]}),L.jsx("div",{className:le.envColumns,children:[0,1,2,3].map(e=>L.jsxs("div",{className:le.envColumn,children:[L.jsx("div",{className:le.envColumnHead}),L.jsx("div",{className:le.envCard}),L.jsx("div",{className:le.envCard}),L.jsx("div",{className:le.envCard})]},e))})]})]})]})}function E0({useCase:e="workspace",accessFooter:r,showGeneralAccess:o,showPublicLink:i,showAddToDirectory:c,tabsMode:s="no-tabs",listVariant:d="max-no-scroll",generalAccessRoleMode:f="none",assetPrivacyType:v="private",onAssetPrivacyTypeChange:h,copyLinkPosition:g="footer",externalLinkEntry:b="copy-menu",attentionBoxPlacement:_="off",screenHeight:C=720,showEnvironment:T=!0,className:E}){const w=U4({accessFooter:r,showGeneralAccess:o,showPublicLink:i,showAddToDirectory:c}),O=w.showPublicLink&&b==="copy-menu",P=w.showPublicLink&&b==="footer-row",A=w.showGeneralAccess||P||w.showAddToDirectory,j=F4({showPublicLinkRow:P,showAddToDirectory:w.showAddToDirectory}),N=s==="with-tabs",[D,J]=p.useState(0),[B,Q]=p.useState(""),[K,z]=p.useState(!1),[re,F]=p.useState(0),H=e==="workspace",[fe,ne]=p.useState(()=>x0(d,C,H,j,N)),[ee,I]=p.useState(()=>k0(d)),[$,q]=p.useState("main"),[S,M]=p.useState(z4),[Y,U]=p.useState("30"),[oe,V]=p.useState(""),[Z,me]=p.useState(!1),[ce,ke]=p.useState(""),[Ee,Fe]=p.useState([{id:"prev-1",url:"https://monday.com/p/share/ntk-8f2a",createdLabel:"Created 12 days ago",expiresLabel:"Expires in 18 days",hasPassword:!0,shareSummary:"Transcript · Summary · Action items"}]),[Ae,tn]=p.useState("editor"),[rn,nn]=p.useState(v),[Qe,an]=p.useState(null),[Oe,Pe]=p.useState(!1),[Ce,je]=p.useState(!1),De=p.useRef(null),qe=p.useRef(null),cn=p.useRef(null),sn=p.useRef(null),ze=p.useRef(null),Xe=N,fn=Math.min(Math.round(C*.8),700),Tn=d==="empty",mn=Xe&&D===1,In=!mn&&B.trim().length>0&&K,wn=R4(e),nt=g==="header",qn=f==="readonly",En=mn?Tn?"Suggested agents for you":"Agents with access":"People with access";p.useEffect(()=>{ne(x0(d,C,H,j,N)),I(k0(d))},[d,C,H,j,N]),p.useEffect(()=>{J(0),Q(""),z(!1)},[s]),p.useEffect(()=>{nn(v)},[v]),p.useEffect(()=>{w.showPublicLink||q("main")},[w.showPublicLink]),p.useEffect(()=>{if($!=="external-link"){Pe(!1);return}const de=cn.current;if(!de)return;const Te=()=>{const Sn=de.scrollHeight>de.clientHeight+1&&de.scrollTop+de.clientHeight<de.scrollHeight-1;Pe(Sn)};Te(),de.addEventListener("scroll",Te,{passive:!0});const un=new ResizeObserver(Te);return un.observe(de),()=>{de.removeEventListener("scroll",Te),un.disconnect()}},[$,S,Y,oe,Z,ce,Ee,fn]),p.useEffect(()=>{if($!=="main"||In){je(!1);return}let de=0;const Te=()=>{cancelAnimationFrame(de),de=requestAnimationFrame(()=>{const Bn=sn.current;if(!Bn){je(!1);return}const Jr=Bn.scrollHeight>Bn.clientHeight+1&&Bn.scrollTop+Bn.clientHeight<Bn.scrollHeight-1;je(Jr)})};Te();const un=sn.current;un==null||un.addEventListener("scroll",Te,{passive:!0});const Sn=new ResizeObserver(Te);return un&&Sn.observe(un),qe.current&&Sn.observe(qe.current),ze.current&&Sn.observe(ze.current),()=>{cancelAnimationFrame(de),un==null||un.removeEventListener("scroll",Te),Sn.disconnect()}},[$,In,fe,ee,D,d,_,A,fn,Xe,nt]);const xt=de=>{nn(de),h==null||h(de)},Xn=p.useMemo(()=>{const de=B.trim().toLowerCase();return de?S4.filter(Te=>Te.name.toLowerCase().includes(de)||Te.title.toLowerCase().includes(de)):[]},[B]),st=B.trim(),vt=In&&st.length>0&&Xn.length===0,tt=st,On=vt?1:Xn.length;p.useEffect(()=>{F(0)},[B]),p.useEffect(()=>{if(!Qe)return;const de=window.setTimeout(()=>an(null),1800);return()=>window.clearTimeout(de)},[Qe]),p.useEffect(()=>{const de=Te=>{const un=Te.target;De.current&&!De.current.contains(un)&&z(!1)};return document.addEventListener("mousedown",de),()=>document.removeEventListener("mousedown",de)},[]);const kn=de=>an(de),vn=de=>{ne(Te=>Te.some(un=>un.id===de.id)?Te:[...Te,{...de,role:H?"contributor":"editor"}]),Q(""),z(!1),kn(`Invited ${de.name}`)},Mt=de=>{const Te=de.trim();if(!Te)return;const un=`request-${Te.toLowerCase()}`;ne(Sn=>Sn.some(Bn=>Bn.id===un||Bn.name.toLowerCase()===Te.toLowerCase())?Sn:[...Sn,{id:un,name:Te,title:Bg.test(Te)?Te:"Pending admin approval",initials:B4(Te),avatarColor:"bright-blue",role:H?"contributor":"viewer",isRequested:!0}]),Q(""),z(!1),kn("Request sent to an admin")},ut=(de,Te)=>{ne(un=>un.map(Sn=>Sn.id===de?{...Sn,role:Te}:Sn))},Tt=(de,Te)=>{I(un=>un.map(Sn=>Sn.id===de?{...Sn,role:Te}:Sn))},bt=de=>{if(!(!In||On===0))if(de.key==="ArrowDown")de.preventDefault(),F(Te=>(Te+1)%On);else if(de.key==="ArrowUp")de.preventDefault(),F(Te=>(Te-1+On)%On);else if(de.key==="Enter"){if(de.preventDefault(),vt){Mt(st);return}const Te=Xn[re];Te&&vn(Te)}else de.key==="Escape"&&z(!1)},kt=()=>q("external-link"),Un=Object.values(S).some(Boolean)&&(!Z||ce.trim().length>0)&&(Y!=="custom"||oe.trim().length>0),kr=()=>{if(!Un)return;const de=`link-${Date.now()}`,Te={id:de,url:`https://monday.com/p/share/ntk-${de.slice(-4)}`,createdLabel:"Created just now",expiresLabel:$4(Y,oe),hasPassword:Z,shareSummary:W4(S)};Fe(un=>[Te,...un]),ke(""),me(!1),kn("External link created")},Kt=de=>{Fe(Te=>Te.filter(un=>un.id!==de)),kn("External link revoked")},Gt=L.jsx(ux,{id:"copy-link-menu",className:"invite-share-copy-menu",children:L.jsx(k1,{title:"Create external link",icon:xp,onClick:kt})}),Dt=O?L.jsx(v0,{kind:"tertiary",size:"small",leftIcon:os,onClick:()=>kn("Link copied"),className:le.copyLinkButton,secondaryDialogContent:Gt,secondaryDialogClassName:"invite-share-copy-menu",shouldCloseOnClickInsideDialog:!0,"aria-label":"Copy link",children:"Copy link"}):L.jsx(Pr,{kind:"tertiary",size:"small",leftIcon:os,onClick:()=>kn("Link copied"),className:le.copyLinkButton,children:"Copy link"}),Hn=O?L.jsx(v0,{kind:"tertiary",size:"medium",onClick:()=>kn("Link copied"),secondaryDialogContent:Gt,secondaryDialogClassName:"invite-share-copy-menu",shouldCloseOnClickInsideDialog:!0,"aria-label":"Copy link",children:"Copy link"}):L.jsx(Pr,{kind:"tertiary",size:"medium",onClick:()=>kn("Link copied"),children:"Copy link"}),Ln=$==="external-link",rt=!Ln&&_==="top",Dn=!Ln&&_==="footer",dr=L.jsx(J4,{onShare:()=>kn("Shared with participants")}),Bt=L.jsxs("div",{className:le.modal,ref:qe,role:"dialog","aria-modal":"true","aria-label":`Share this ${wn}`,style:{height:fn},children:[Ln?L.jsxs(L.Fragment,{children:[L.jsxs("div",{className:le.header,children:[L.jsxs("div",{className:le.headerLeading,children:[L.jsx(Yr,{icon:Ig,size:"small",kind:"tertiary","aria-label":"Back",onClick:()=>q("main")}),L.jsx("h2",{className:le.title,children:`Share this ${wn}`})]}),L.jsx("div",{className:le.headerActions,children:L.jsx(Yr,{icon:df,size:"small",kind:"tertiary","aria-label":"Close"})})]}),L.jsx("div",{className:le.body,children:L.jsxs("div",{className:le.externalLinkScreen,ref:cn,children:[L.jsxs("div",{className:le.externalLinkIntro,children:[L.jsx("p",{className:le.sectionTitle,children:"Create external link"}),L.jsxs("div",{className:le.externalLinkAccessRow,children:[L.jsxs("p",{className:le.externalLinkHint,children:["Anyone with the link can view this ",wn,"."]}),L.jsx(C0,{role:"viewer",onChange:()=>{},onEditPermissions:()=>{},readOnly:!0})]})]}),L.jsxs("div",{className:le.externalLinkSection,children:[L.jsx("p",{className:le.externalLinkSectionTitle,children:"What’s shared"}),L.jsx("div",{className:le.externalLinkCheckboxList,children:jg.map(de=>L.jsx(W5,{id:`share-content-${de.key}`,label:de.label,checked:S[de.key],onChange:()=>M(Te=>({...Te,[de.key]:!Te[de.key]}))},de.key))})]}),L.jsxs("div",{className:le.externalLinkSection,children:[L.jsx("p",{className:le.externalLinkSectionTitle,children:"Expiration"}),L.jsx("div",{className:le.expiryDropdownWrap,children:L.jsx(js,{className:le.expiryDropdown,size:"medium",clearable:!1,searchable:!1,options:_0,maxMenuHeight:260,menuWrapperClassName:ue(le.expiryMenu,"invite-share-role-menu"),valueRenderer:de=>de.label,optionRenderer:de=>de.label,value:_0.find(de=>de.value===Y),onChange:de=>{de!=null&&de.value&&U(de.value)},"aria-label":"Link expiration"})}),Y==="custom"?L.jsx(Vh,{className:le.externalLinkField,title:"Custom expiry date",placeholder:"YYYY-MM-DD",value:oe,onChange:V,size:"medium"}):null]}),L.jsxs("div",{className:le.externalLinkSection,children:[L.jsxs("div",{className:le.externalLinkToggleRow,children:[L.jsxs("div",{className:le.publicLinkText,children:[L.jsx("span",{className:le.publicLinkTitle,children:"Password"}),L.jsx("span",{className:le.publicLinkDescription,children:"Require a password to open the link"})]}),L.jsx(I1,{isSelected:Z,onChange:de=>{me(de),de||ke("")},areLabelsHidden:!0,"aria-label":"Require password"})]}),Z?L.jsx(Vh,{className:le.externalLinkField,title:"Password",placeholder:"Enter a password",type:"password",value:ce,onChange:ke,size:"medium",icon:Sg}):null]}),Ee.length>0?L.jsxs("div",{className:le.externalLinkSection,children:[L.jsx("p",{className:le.externalLinkSectionTitle,children:"Previous links"}),L.jsx("div",{className:le.previousLinksList,children:Ee.map(de=>L.jsxs("div",{className:le.previousLinkRow,children:[L.jsxs("div",{className:le.previousLinkText,children:[L.jsx("div",{className:le.previousLinkUrl,title:de.url,children:de.url}),L.jsxs("div",{className:le.previousLinkMeta,children:[de.createdLabel," · ",de.expiresLabel,de.hasPassword?" · Password":""]}),L.jsx("div",{className:le.previousLinkMeta,children:de.shareSummary})]}),L.jsxs("div",{className:le.previousLinkActions,children:[L.jsx(Yr,{icon:os,size:"small",kind:"tertiary","aria-label":"Copy external link",onClick:()=>kn("External link copied")}),L.jsx(Yr,{icon:wg,size:"small",kind:"tertiary","aria-label":"Revoke external link",onClick:()=>Kt(de.id)})]})]},de.id))})]}):null]})}),L.jsx("div",{className:ue(le.footer,{[le.footerWithScroll]:Oe}),children:L.jsxs("div",{className:le.footerActionsEnd,children:[L.jsx(Pr,{kind:"tertiary",size:"medium",onClick:()=>q("main"),children:"Cancel"}),L.jsx(Pr,{kind:"primary",size:"medium",disabled:!Un,onClick:kr,children:"Create link"})]})})]}):L.jsxs(L.Fragment,{children:[L.jsxs("div",{className:le.header,children:[L.jsx("h2",{className:le.title,children:`Share this ${wn}`}),L.jsxs("div",{className:le.headerActions,children:[nt?Dt:null,L.jsx(Yr,{icon:df,size:"small",kind:"tertiary","aria-label":"Close"})]})]}),L.jsxs("div",{className:le.body,children:[rt?dr:null,Xe&&L.jsx(dx,{activeTabId:D,children:L.jsxs(kg,{className:le.tabs,activeTabId:D,onTabChange:J,children:[L.jsx(h0,{children:"People"}),L.jsx(h0,{children:"Agents"})]})}),L.jsxs("div",{className:le.searchWrap,ref:De,children:[mn?L.jsx(e0,{className:le.searchField,value:"",debounceRate:0,onChange:()=>{},placeholder:"Adding agents is not available",size:"medium",disabled:!0,inputAriaLabel:"Adding agents is not available"}):L.jsx(e0,{className:le.searchField,value:B,debounceRate:0,onChange:de=>{Q(de),z(!0)},onFocus:()=>z(!0),onKeyDown:bt,placeholder:"Search by name, team, or email address",size:"medium",inputAriaLabel:"Search by name, team, or email address"}),In&&L.jsxs("div",{className:le.searchDropdown,role:"listbox","aria-label":"People",children:[L.jsx("div",{className:le.searchSectionTitle,children:"People"}),L.jsx("div",{className:le.searchResults,children:vt?L.jsxs("button",{type:"button",role:"option","aria-selected":re===0,className:ue(le.searchResult,le.requestInviteResult,{[le.highlighted]:re===0}),onMouseEnter:()=>F(0),onClick:()=>Mt(st),children:[L.jsx(aa,{size:"small",type:"icon",icon:Eg,customBackgroundColor:"#F6F7FB","aria-label":"Request invite",withoutTooltip:!0}),L.jsx("div",{className:le.searchResultText,children:L.jsx("span",{className:le.searchResultName,children:`Request to invite ${tt} to the account`})})]}):Xn.map((de,Te)=>L.jsxs("button",{type:"button",role:"option","aria-selected":Te===re,className:ue(le.searchResult,{[le.highlighted]:Te===re}),onMouseEnter:()=>F(Te),onClick:()=>vn(de),children:[L.jsx(y0,{person:de,size:"small"}),L.jsxs("div",{className:le.searchResultText,children:[L.jsx("span",{className:le.searchResultName,children:de.name}),L.jsxs("span",{className:le.searchResultTitle,children:["(",de.title,")"]})]})]},de.id))})]})]}),!In&&L.jsxs("div",{className:le.listSection,children:[L.jsx("p",{className:le.sectionTitle,children:En}),L.jsxs("div",{ref:sn,className:le.peopleList,children:[(!Xe||D===0)&&fe.map(de=>L.jsxs("div",{className:le.personRow,children:[L.jsx(y0,{person:de}),L.jsxs("div",{className:le.personInfo,children:[L.jsx("div",{className:le.personName,children:de.name}),L.jsx("div",{className:le.personTitle,children:de.title})]}),de.isRequested?L.jsx("span",{className:le.requestedTag,children:"Requested"}):L.jsx(w0,{role:de.role,onChange:Te=>ut(de.id,Te),onEditPermissions:()=>kn("Edit permissions"),ariaLabel:`Role for ${de.name}`,workspaceRolesOnly:H})]},de.id)),mn&&!Tn&&ee.map(de=>L.jsxs("div",{className:le.agentRow,children:[L.jsx(g0,{size:"medium",src:de.avatarUrl,"aria-label":de.name,withoutTooltip:!0}),L.jsxs("div",{className:le.personInfo,children:[L.jsx("div",{className:le.personName,children:de.name}),L.jsx("div",{className:le.agentMeta,children:L.jsx("span",{className:le.agentOwner,children:de.ownerName})})]}),L.jsx(w0,{role:de.role,onChange:Te=>Tt(de.id,Te),onEditPermissions:()=>kn("Edit permissions"),ariaLabel:`Role for ${de.name}`,workspaceRolesOnly:H})]},de.id)),mn&&Tn&&N4.map(de=>L.jsxs("button",{type:"button",className:ue(le.agentRow,le.suggestedAgentRow),onClick:()=>kn(`Suggested ${de.name}`),children:[L.jsx(g0,{size:"medium",src:de.avatarUrl,"aria-label":de.name,withoutTooltip:!0}),L.jsxs("div",{className:le.personInfo,children:[L.jsx("div",{className:le.personName,children:de.name}),L.jsx("div",{className:le.agentOwner,children:de.description})]})]},de.id))]})]})]}),L.jsxs("div",{ref:ze,className:ue(le.footer,{[le.footerWithScroll]:Ce}),children:[A&&L.jsxs("div",{className:le.footerAccess,children:[w.showGeneralAccess&&L.jsxs(L.Fragment,{children:[L.jsx("p",{className:le.sectionTitle,children:"General access"}),L.jsxs("div",{className:le.generalAccessRow,children:[L.jsx(Q4,{value:rn,onChange:xt,readOnly:qn}),(f==="readonly"||f==="editable")&&L.jsx(C0,{role:Ae,onChange:tn,onEditPermissions:()=>kn("Edit permissions"),readOnly:f==="readonly"})]})]}),P&&L.jsxs("button",{type:"button",className:le.externalLinkRow,onClick:kt,children:[L.jsxs("div",{className:le.publicLinkText,children:[L.jsx("span",{className:le.publicLinkTitle,children:"External link"}),L.jsx("span",{className:le.publicLinkDescription,children:Ee.length>0?`${Ee.length} link${Ee.length===1?"":"s"} · view only`:"Create an external link for view only access"})]}),L.jsx(ff,{className:le.directoryChevron})]}),w.showAddToDirectory&&L.jsxs("button",{type:"button",className:le.directoryCard,onClick:()=>kn("Add to agent directory"),children:[L.jsx("div",{className:le.directoryAvatars,"aria-hidden":"true",children:L.jsx("img",{className:le.directoryAvatarsImage,src:d4,alt:"",width:63,height:44})}),L.jsxs("div",{className:le.directoryText,children:[L.jsx("span",{className:le.directoryTitle,children:"Add to agent directory"}),L.jsx("span",{className:le.directoryDescription,children:"Everyone in your org will be able to find and use Ethan."})]}),L.jsx(ff,{className:le.directoryChevron})]})]}),nt?null:L.jsxs("div",{className:le.footerActions,children:[Hn,L.jsx(Pr,{kind:"primary",size:"medium",children:"Done"})]}),Dn?dr:null]})]}),Qe&&L.jsx("div",{className:le.toast,children:Qe})]});return T?L.jsxs("div",{className:ue(le.viewport,E),style:{height:C},"data-screen-height":C,children:[L.jsx(e9,{}),L.jsx("div",{className:le.backdrop,children:Bt})]}):L.jsx("div",{className:ue(le.backdropBare,E),children:Bt})}const n9=""+new URL("workspace-Ba_mEvz3.png",import.meta.url).href,S0=""+new URL("board-Bg_OTQf1.png",import.meta.url).href,t9=""+new URL("dashboard-BLJRsWb0.png",import.meta.url).href,r9=""+new URL("doc-DBPB37Wo.png",import.meta.url).href,o9=""+new URL("project-BdmT7ojn.png",import.meta.url).href,i9=""+new URL("portfolio-BaGxdciH.png",import.meta.url).href,a9=""+new URL("board-view-Do0AUGr0.png",import.meta.url).href,l9=""+new URL("form-CTl9--3-.png",import.meta.url).href,c9=""+new URL("canvas-CBtnfse5.png",import.meta.url).href,s9=""+new URL("vibe-app-CdJ6V-x9.png",import.meta.url).href,u9=""+new URL("workflow-DwC9iwCc.png",import.meta.url).href,d9=""+new URL("agent-DxrgSq4W.png",import.meta.url).href,f9=""+new URL("notetaker-_oCIHUj_.png",import.meta.url).href,Jc={workspace:{src:n9},board:{src:S0},dataset:{src:S0,note:"No separate production Dataset screenshot yet — using Board as the closest match."},dashboard:{src:t9,note:"Production uses a separate “Dashboard members” flow; capacity manager shares a similar pattern."},doc:{src:r9},project:{src:o9},portfolio:{src:i9},"board-view":{src:a9,note:"Board view uses a side panel (Share view), not the centered invite modal."},form:{src:l9},canvas:{src:c9},"vibe-app":{src:s9},workflow:{src:u9},agent:{src:d9},notetaker:{src:f9}},p9="_page_qno40_1",m9="_controls_qno40_11",v9="_useCaseRail_qno40_18",h9="_useCaseRailHeader_qno40_30",g9="_resetButton_qno40_37",b9="_useCaseList_qno40_42",y9="_useCaseOption_qno40_51",_9="_controlsRow_qno40_56",x9="_accessToggles_qno40_65",k9="_accessToggle_qno40_65",w9="_accessToggleLabel_qno40_80",C9="_control_qno40_11",E9="_controlLabel_qno40_95",S9="_workspace_qno40_102",T9="_stage_qno40_110",I9="_compareStage_qno40_117",O9="_compareColumn_qno40_127",N9="_compareHeader_qno40_134",A9="_compareTitle_qno40_141",L9="_compareSubtitle_qno40_149",R9="_comparePanel_qno40_156",P9="_comparePanelLive_qno40_169",M9="_productionImage_qno40_178",D9="_productionEmpty_qno40_187",Ve={page:p9,controls:m9,useCaseRail:v9,useCaseRailHeader:h9,resetButton:g9,useCaseList:b9,useCaseOption:y9,controlsRow:_9,accessToggles:x9,accessToggle:k9,accessToggleLabel:w9,control:C9,controlLabel:E9,workspace:S9,stage:T9,compareStage:I9,compareColumn:O9,compareHeader:N9,compareTitle:A9,compareSubtitle:L9,comparePanel:R9,comparePanelLive:P9,productionImage:M9,productionEmpty:D9},B9=new Set(zs.map(e=>e.value)),j9=new Set(["no-tabs","with-tabs"]),F9=new Set(["max-no-scroll","with-scroll","empty"]),z9=new Set(["none","readonly","editable"]),$9=new Set(["main","private","shareable"]),W9=new Set(["footer","header"]),U9=new Set(["footer-row","copy-menu"]),H9=new Set(["off","top","footer"]),V9=new Set([720,800,900,1080]),K9=new Set(["live","compare"]),po={useCase:"workspace",...Cs("workspace"),listVariant:"max-no-scroll",assetPrivacyType:"private",copyLinkPosition:"footer",externalLinkEntry:"copy-menu",attentionBoxPlacement:"off",screenHeight:720,showScreenBackground:!1,viewMode:"live"};function Rl(e,r){return e===null?r:e==="1"||e==="true"}function G9(){const e=new URLSearchParams(window.location.search),r=e.get("useCase"),o=r&&B9.has(r)?r:po.useCase,i=Cs(o),c=e.get("tabsMode"),s=e.get("listVariant"),d=e.get("generalAccessRoleMode"),f=e.get("assetPrivacyType"),v=e.get("copyLinkPosition"),h=e.get("externalLinkEntry"),g=e.get("attentionBoxPlacement"),b=e.get("screenHeight"),_=b?Number(b):po.screenHeight,C=e.get("viewMode");return{useCase:o,showGeneralAccess:Rl(e.get("showGeneralAccess"),i.showGeneralAccess),showPublicLink:Rl(e.get("showPublicLink"),i.showPublicLink),showAddToDirectory:Rl(e.get("showAddToDirectory"),i.showAddToDirectory),showExport:Rl(e.get("showExport"),i.showExport),tabsMode:c&&j9.has(c)?c:i.tabsMode,listVariant:s&&F9.has(s)?s:po.listVariant,generalAccessRoleMode:d&&z9.has(d)?d:i.generalAccessRoleMode,assetPrivacyType:f&&$9.has(f)?f:po.assetPrivacyType,copyLinkPosition:v&&W9.has(v)?v:po.copyLinkPosition,externalLinkEntry:h&&U9.has(h)?h:po.externalLinkEntry,attentionBoxPlacement:g&&H9.has(g)?g:po.attentionBoxPlacement,screenHeight:V9.has(_)?_:po.screenHeight,showScreenBackground:Rl(e.get("showScreenBackground"),po.showScreenBackground),viewMode:C&&K9.has(C)?C:po.viewMode}}function q9(e){const r=new URLSearchParams;return r.set("useCase",e.useCase),r.set("showGeneralAccess",String(e.showGeneralAccess)),r.set("showPublicLink",String(e.showPublicLink)),r.set("showAddToDirectory",String(e.showAddToDirectory)),r.set("showExport",String(e.showExport)),r.set("tabsMode",e.tabsMode),r.set("listVariant",e.listVariant),r.set("generalAccessRoleMode",e.generalAccessRoleMode),r.set("assetPrivacyType",e.assetPrivacyType),r.set("copyLinkPosition",e.copyLinkPosition),r.set("externalLinkEntry",e.externalLinkEntry),r.set("attentionBoxPlacement",e.attentionBoxPlacement),r.set("screenHeight",String(e.screenHeight)),r.set("showScreenBackground",String(e.showScreenBackground)),r.set("viewMode",e.viewMode),r}const X9=zs.map(e=>({value:e.value,text:e.label,tooltipContent:`Share this ${e.areaLabel}`})),Y9=[{value:"no-tabs",text:"Off",tooltipContent:"People list only"},{value:"with-tabs",text:"On",tooltipContent:"People / Agents tabs"}],Z9=[{value:"max-no-scroll",text:"No scroll",tooltipContent:"Longest list that still fits"},{value:"with-scroll",text:"Scroll",tooltipContent:"List overflows and scrolls inside the modal"},{value:"empty",text:"Empty",tooltipContent:"Only you on People; suggested agents on Agents"}],Q9=[{value:"none",text:"None",tooltipContent:"No role control on general access"},{value:"readonly",text:"Readonly",tooltipContent:"Role badge, not editable"},{value:"editable",text:"Editable",tooltipContent:"Role dropdown, editable"}],J9=[{value:"main",text:"Main",tooltipContent:"Open to the whole account"},{value:"private",text:"Private",tooltipContent:"Only invited people"},{value:"shareable",text:"Shareable",tooltipContent:"Can include guests from outside the account"}],e7=[{value:"footer",text:"Footer",tooltipContent:"Copy link in the modal footer (default)"},{value:"header",text:"Header",tooltipContent:"Copy link in the top-right next to close"}],n7=[{value:"footer-row",text:"Footer row",tooltipContent:"External link as a row under General access"},{value:"copy-menu",text:"Copy menu",tooltipContent:"External link under the Copy link dropdown"}],t7=[{value:"off",text:"Off",tooltipContent:"No participants attention banner"},{value:"top",text:"Top",tooltipContent:"Under the title, above search"},{value:"footer",text:"Footer",tooltipContent:"At the very bottom of the modal, under Done"}],r7=L4.map(e=>({value:String(e.value),text:String(e.value),tooltipContent:`${e.value}px · ${e.note}`})),o7=[{value:"live",text:"Live",tooltipContent:"Interactive new design only"},{value:"compare",text:"Compare",tooltipContent:"Production original side by side with the new design"}],es=({label:e,checked:r,onChange:o})=>L.jsxs("label",{className:Ve.accessToggle,children:[L.jsx("span",{className:Ve.accessToggleLabel,children:e}),L.jsx(I1,{size:"small",isSelected:r,onChange:o,areLabelsHidden:!0,"aria-label":e})]});function i7(){var s,d;const[e,r]=p.useState(()=>G9()),o=p.useCallback(f=>{r(v=>({...v,...f}))},[]);p.useEffect(()=>{const f=q9(e),v=`${window.location.pathname}?${f.toString()}`;window.history.replaceState(null,"",v)},[e]);const i=f=>{o({useCase:f,...Cs(f)})},c=()=>{o(Cs(e.useCase))};return L.jsxs("div",{className:Ve.page,children:[L.jsx("div",{className:Ve.controls,children:L.jsxs("div",{className:Ve.controlsRow,children:[L.jsxs("div",{className:Ve.control,children:[L.jsx("span",{className:Ve.controlLabel,children:"Access"}),L.jsxs("div",{className:Ve.accessToggles,children:[L.jsx(es,{label:"General",checked:e.showGeneralAccess,onChange:f=>o({showGeneralAccess:f})}),L.jsx(es,{label:"External link",checked:e.showPublicLink,onChange:f=>o({showPublicLink:f})}),L.jsx(es,{label:"Directory",checked:e.showAddToDirectory,onChange:f=>o({showAddToDirectory:f})})]})]}),L.jsxs("div",{className:Ve.control,children:[L.jsx("span",{className:Ve.controlLabel,children:"Tabs"}),L.jsx(Bo,{value:e.tabsMode,options:Y9,onSelect:f=>o({tabsMode:f}),groupAriaLabel:"Tabs variant",size:"xs",kind:"secondary"})]}),L.jsxs("div",{className:Ve.control,children:[L.jsx("span",{className:Ve.controlLabel,children:"Access role"}),L.jsx(Bo,{value:e.generalAccessRoleMode,options:Q9,onSelect:f=>o({generalAccessRoleMode:f}),groupAriaLabel:"General access role variant",size:"xs",kind:"secondary"})]}),L.jsxs("div",{className:Ve.control,children:[L.jsx("span",{className:Ve.controlLabel,children:"Asset type"}),L.jsx(Bo,{value:e.assetPrivacyType,options:J9,onSelect:f=>o({assetPrivacyType:f}),groupAriaLabel:"Asset privacy type",size:"xs",kind:"secondary"})]}),L.jsxs("div",{className:Ve.control,children:[L.jsx("span",{className:Ve.controlLabel,children:"Copy link"}),L.jsx(Bo,{value:e.copyLinkPosition,options:e7,onSelect:f=>o({copyLinkPosition:f}),groupAriaLabel:"Copy link position",size:"xs",kind:"secondary"})]}),L.jsxs("div",{className:Ve.control,children:[L.jsx("span",{className:Ve.controlLabel,children:"External link entry"}),L.jsx(Bo,{value:e.externalLinkEntry,options:n7,onSelect:f=>o({externalLinkEntry:f}),groupAriaLabel:"External link entry point",size:"xs",kind:"secondary"})]}),L.jsxs("div",{className:Ve.control,children:[L.jsx("span",{className:Ve.controlLabel,children:"Attention box"}),L.jsx(Bo,{value:e.attentionBoxPlacement,options:t7,onSelect:f=>o({attentionBoxPlacement:f}),groupAriaLabel:"Attention box placement",size:"xs",kind:"secondary"})]}),L.jsxs("div",{className:Ve.control,children:[L.jsx("span",{className:Ve.controlLabel,children:"List"}),L.jsx(Bo,{value:e.listVariant,options:Z9,onSelect:f=>o({listVariant:f}),groupAriaLabel:"List scroll variant",size:"xs",kind:"secondary"})]}),L.jsxs("div",{className:Ve.control,children:[L.jsx("span",{className:Ve.controlLabel,children:"Screen"}),L.jsx(Bo,{value:String(e.screenHeight),options:r7,onSelect:f=>o({screenHeight:Number(f)}),groupAriaLabel:"Customer screen height",size:"xs",kind:"secondary"})]}),L.jsxs("div",{className:Ve.control,children:[L.jsx("span",{className:Ve.controlLabel,children:"View"}),L.jsx(Bo,{value:e.viewMode,options:o7,onSelect:f=>o({viewMode:f}),groupAriaLabel:"Playground view mode",size:"xs",kind:"secondary"})]})]})}),L.jsxs("div",{className:Ve.workspace,children:[e.viewMode==="compare"?L.jsxs("div",{className:Ve.compareStage,children:[L.jsxs("div",{className:Ve.compareColumn,children:[L.jsxs("div",{className:Ve.compareHeader,children:[L.jsx("p",{className:Ve.compareTitle,children:"Production"}),L.jsxs("p",{className:Ve.compareSubtitle,children:["Current invite / share for"," ",((s=zs.find(f=>f.value===e.useCase))==null?void 0:s.label)??e.useCase]})]}),L.jsx("div",{className:Ve.comparePanel,children:Jc[e.useCase]?L.jsx("img",{className:Ve.productionImage,src:Jc[e.useCase].src,alt:`Production ${e.useCase} invite modal`}):L.jsx("p",{className:Ve.productionEmpty,children:"No production screenshot mapped for this use case yet."})}),(d=Jc[e.useCase])!=null&&d.note?L.jsx("p",{className:Ve.compareSubtitle,children:Jc[e.useCase].note}):null]}),L.jsxs("div",{className:Ve.compareColumn,children:[L.jsxs("div",{className:Ve.compareHeader,children:[L.jsx("p",{className:Ve.compareTitle,children:"New design"}),L.jsx("p",{className:Ve.compareSubtitle,children:"Live playground prototype"})]}),L.jsx("div",{className:`${Ve.comparePanel} ${Ve.comparePanelLive}`,children:L.jsx(E0,{useCase:e.useCase,showGeneralAccess:e.showGeneralAccess,showPublicLink:e.showPublicLink,showAddToDirectory:e.showAddToDirectory,tabsMode:e.tabsMode,listVariant:e.listVariant,generalAccessRoleMode:e.generalAccessRoleMode,assetPrivacyType:e.assetPrivacyType,onAssetPrivacyTypeChange:f=>o({assetPrivacyType:f}),copyLinkPosition:e.copyLinkPosition,externalLinkEntry:e.externalLinkEntry,attentionBoxPlacement:e.attentionBoxPlacement,screenHeight:e.screenHeight,showEnvironment:e.showScreenBackground})})]})]}):L.jsx("div",{className:Ve.stage,children:L.jsx(E0,{useCase:e.useCase,showGeneralAccess:e.showGeneralAccess,showPublicLink:e.showPublicLink,showAddToDirectory:e.showAddToDirectory,tabsMode:e.tabsMode,listVariant:e.listVariant,generalAccessRoleMode:e.generalAccessRoleMode,assetPrivacyType:e.assetPrivacyType,onAssetPrivacyTypeChange:f=>o({assetPrivacyType:f}),copyLinkPosition:e.copyLinkPosition,externalLinkEntry:e.externalLinkEntry,attentionBoxPlacement:e.attentionBoxPlacement,screenHeight:e.screenHeight,showEnvironment:e.showScreenBackground})}),L.jsxs("aside",{className:Ve.useCaseRail,"aria-label":"Share use case",style:e.showScreenBackground?{height:e.screenHeight}:void 0,children:[L.jsxs("div",{className:Ve.useCaseRailHeader,children:[L.jsx("span",{className:Ve.controlLabel,children:"Use case"}),L.jsx(Pr,{kind:"tertiary",size:"small",className:Ve.resetButton,onClick:c,children:"Reset variants"}),L.jsx(es,{label:"Screen background",checked:e.showScreenBackground,onChange:f=>o({showScreenBackground:f})})]}),L.jsx("div",{className:Ve.useCaseList,role:"listbox","aria-label":"Share use case",children:X9.map(f=>{const v=f.value===e.useCase;return L.jsx(Pr,{kind:v?"secondary":"tertiary",size:"small",className:Ve.useCaseOption,"aria-pressed":v,onClick:()=>i(f.value),children:f.text},f.value)})})]})]})]})}Ey.createRoot(document.getElementById("root")).render(L.jsx(p.StrictMode,{children:L.jsx(i7,{})}));
