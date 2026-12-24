var a_=Object.defineProperty;var l_=(e,r,o)=>r in e?a_(e,r,{enumerable:!0,configurable:!0,writable:!0,value:o}):e[r]=o;var Fl=(e,r,o)=>l_(e,typeof r!="symbol"?r+"":r,o);function s_(e,r){for(var o=0;o<r.length;o++){const i=r[o];if(typeof i!="string"&&!Array.isArray(i)){for(const s in i)if(s!=="default"&&!(s in e)){const c=Object.getOwnPropertyDescriptor(i,s);c&&Object.defineProperty(e,s,c.get?c:{enumerable:!0,get:()=>i[s]})}}}return Object.freeze(Object.defineProperty(e,Symbol.toStringTag,{value:"Module"}))}(function(){const r=document.createElement("link").relList;if(r&&r.supports&&r.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))i(s);new MutationObserver(s=>{for(const c of s)if(c.type==="childList")for(const u of c.addedNodes)u.tagName==="LINK"&&u.rel==="modulepreload"&&i(u)}).observe(document,{childList:!0,subtree:!0});function o(s){const c={};return s.integrity&&(c.integrity=s.integrity),s.referrerPolicy&&(c.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?c.credentials="include":s.crossOrigin==="anonymous"?c.credentials="omit":c.credentials="same-origin",c}function i(s){if(s.ep)return;s.ep=!0;const c=o(s);fetch(s.href,c)}})();function Jc(e){return e&&e.__esModule&&Object.prototype.hasOwnProperty.call(e,"default")?e.default:e}var ju={exports:{}},Wl={},Bu={exports:{}},pn={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var vh;function c_(){if(vh)return pn;vh=1;var e=Symbol.for("react.element"),r=Symbol.for("react.portal"),o=Symbol.for("react.fragment"),i=Symbol.for("react.strict_mode"),s=Symbol.for("react.profiler"),c=Symbol.for("react.provider"),u=Symbol.for("react.context"),p=Symbol.for("react.forward_ref"),m=Symbol.for("react.suspense"),h=Symbol.for("react.memo"),g=Symbol.for("react.lazy"),y=Symbol.iterator;function _(N){return N===null||typeof N!="object"?null:(N=y&&N[y]||N["@@iterator"],typeof N=="function"?N:null)}var S={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},O=Object.assign,w={};function C(N,B,J){this.props=N,this.context=B,this.refs=w,this.updater=J||S}C.prototype.isReactComponent={},C.prototype.setState=function(N,B){if(typeof N!="object"&&typeof N!="function"&&N!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,N,B,"setState")},C.prototype.forceUpdate=function(N){this.updater.enqueueForceUpdate(this,N,"forceUpdate")};function L(){}L.prototype=C.prototype;function M(N,B,J){this.props=N,this.context=B,this.refs=w,this.updater=J||S}var P=M.prototype=new L;P.constructor=M,O(P,C.prototype),P.isPureReactComponent=!0;var I=Array.isArray,T=Object.prototype.hasOwnProperty,j={current:null},Q={key:!0,ref:!0,__self:!0,__source:!0};function z(N,B,J){var H,se={},G=null,X=null;if(B!=null)for(H in B.ref!==void 0&&(X=B.ref),B.key!==void 0&&(G=""+B.key),B)T.call(B,H)&&!Q.hasOwnProperty(H)&&(se[H]=B[H]);var me=arguments.length-2;if(me===1)se.children=J;else if(1<me){for(var le=Array(me),_e=0;_e<me;_e++)le[_e]=arguments[_e+2];se.children=le}if(N&&N.defaultProps)for(H in me=N.defaultProps,me)se[H]===void 0&&(se[H]=me[H]);return{$$typeof:e,type:N,key:G,ref:X,props:se,_owner:j.current}}function ne(N,B){return{$$typeof:e,type:N.type,key:B,ref:N.ref,props:N.props,_owner:N._owner}}function q(N){return typeof N=="object"&&N!==null&&N.$$typeof===e}function W(N){var B={"=":"=0",":":"=2"};return"$"+N.replace(/[=:]/g,function(J){return B[J]})}var ie=/\/+/g;function F(N,B){return typeof N=="object"&&N!==null&&N.key!=null?W(""+N.key):B.toString(36)}function V(N,B,J,H,se){var G=typeof N;(G==="undefined"||G==="boolean")&&(N=null);var X=!1;if(N===null)X=!0;else switch(G){case"string":case"number":X=!0;break;case"object":switch(N.$$typeof){case e:case r:X=!0}}if(X)return X=N,se=se(X),N=H===""?"."+F(X,0):H,I(se)?(J="",N!=null&&(J=N.replace(ie,"$&/")+"/"),V(se,B,J,"",function(_e){return _e})):se!=null&&(q(se)&&(se=ne(se,J+(!se.key||X&&X.key===se.key?"":(""+se.key).replace(ie,"$&/")+"/")+N)),B.push(se)),1;if(X=0,H=H===""?".":H+":",I(N))for(var me=0;me<N.length;me++){G=N[me];var le=H+F(G,me);X+=V(G,B,J,le,se)}else if(le=_(N),typeof le=="function")for(N=le.call(N),me=0;!(G=N.next()).done;)G=G.value,le=H+F(G,me++),X+=V(G,B,J,le,se);else if(G==="object")throw B=String(N),Error("Objects are not valid as a React child (found: "+(B==="[object Object]"?"object with keys {"+Object.keys(N).join(", ")+"}":B)+"). If you meant to render a collection of children, use an array instead.");return X}function pe(N,B,J){if(N==null)return N;var H=[],se=0;return V(N,H,"","",function(G){return B.call(J,G,se++)}),H}function re(N){if(N._status===-1){var B=N._result;B=B(),B.then(function(J){(N._status===0||N._status===-1)&&(N._status=1,N._result=J)},function(J){(N._status===0||N._status===-1)&&(N._status=2,N._result=J)}),N._status===-1&&(N._status=0,N._result=B)}if(N._status===1)return N._result.default;throw N._result}var te={current:null},A={transition:null},$={ReactCurrentDispatcher:te,ReactCurrentBatchConfig:A,ReactCurrentOwner:j};function Z(){throw Error("act(...) is not supported in production builds of React.")}return pn.Children={map:pe,forEach:function(N,B,J){pe(N,function(){B.apply(this,arguments)},J)},count:function(N){var B=0;return pe(N,function(){B++}),B},toArray:function(N){return pe(N,function(B){return B})||[]},only:function(N){if(!q(N))throw Error("React.Children.only expected to receive a single React element child.");return N}},pn.Component=C,pn.Fragment=o,pn.Profiler=s,pn.PureComponent=M,pn.StrictMode=i,pn.Suspense=m,pn.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=$,pn.act=Z,pn.cloneElement=function(N,B,J){if(N==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+N+".");var H=O({},N.props),se=N.key,G=N.ref,X=N._owner;if(B!=null){if(B.ref!==void 0&&(G=B.ref,X=j.current),B.key!==void 0&&(se=""+B.key),N.type&&N.type.defaultProps)var me=N.type.defaultProps;for(le in B)T.call(B,le)&&!Q.hasOwnProperty(le)&&(H[le]=B[le]===void 0&&me!==void 0?me[le]:B[le])}var le=arguments.length-2;if(le===1)H.children=J;else if(1<le){me=Array(le);for(var _e=0;_e<le;_e++)me[_e]=arguments[_e+2];H.children=me}return{$$typeof:e,type:N.type,key:se,ref:G,props:H,_owner:X}},pn.createContext=function(N){return N={$$typeof:u,_currentValue:N,_currentValue2:N,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},N.Provider={$$typeof:c,_context:N},N.Consumer=N},pn.createElement=z,pn.createFactory=function(N){var B=z.bind(null,N);return B.type=N,B},pn.createRef=function(){return{current:null}},pn.forwardRef=function(N){return{$$typeof:p,render:N}},pn.isValidElement=q,pn.lazy=function(N){return{$$typeof:g,_payload:{_status:-1,_result:N},_init:re}},pn.memo=function(N,B){return{$$typeof:h,type:N,compare:B===void 0?null:B}},pn.startTransition=function(N){var B=A.transition;A.transition={};try{N()}finally{A.transition=B}},pn.unstable_act=Z,pn.useCallback=function(N,B){return te.current.useCallback(N,B)},pn.useContext=function(N){return te.current.useContext(N)},pn.useDebugValue=function(){},pn.useDeferredValue=function(N){return te.current.useDeferredValue(N)},pn.useEffect=function(N,B){return te.current.useEffect(N,B)},pn.useId=function(){return te.current.useId()},pn.useImperativeHandle=function(N,B,J){return te.current.useImperativeHandle(N,B,J)},pn.useInsertionEffect=function(N,B){return te.current.useInsertionEffect(N,B)},pn.useLayoutEffect=function(N,B){return te.current.useLayoutEffect(N,B)},pn.useMemo=function(N,B){return te.current.useMemo(N,B)},pn.useReducer=function(N,B,J){return te.current.useReducer(N,B,J)},pn.useRef=function(N){return te.current.useRef(N)},pn.useState=function(N){return te.current.useState(N)},pn.useSyncExternalStore=function(N,B,J){return te.current.useSyncExternalStore(N,B,J)},pn.useTransition=function(){return te.current.useTransition()},pn.version="18.3.1",pn}var hh;function Kf(){return hh||(hh=1,Bu.exports=c_()),Bu.exports}/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var gh;function d_(){if(gh)return Wl;gh=1;var e=Kf(),r=Symbol.for("react.element"),o=Symbol.for("react.fragment"),i=Object.prototype.hasOwnProperty,s=e.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,c={key:!0,ref:!0,__self:!0,__source:!0};function u(p,m,h){var g,y={},_=null,S=null;h!==void 0&&(_=""+h),m.key!==void 0&&(_=""+m.key),m.ref!==void 0&&(S=m.ref);for(g in m)i.call(m,g)&&!c.hasOwnProperty(g)&&(y[g]=m[g]);if(p&&p.defaultProps)for(g in m=p.defaultProps,m)y[g]===void 0&&(y[g]=m[g]);return{$$typeof:r,type:p,key:_,ref:S,props:y,_owner:s.current}}return Wl.Fragment=o,Wl.jsx=u,Wl.jsxs=u,Wl}var bh;function u_(){return bh||(bh=1,ju.exports=d_()),ju.exports}var b=u_(),f=Kf();const x=Jc(f),pg=s_({__proto__:null,default:x},[f]);var cc={},zu={exports:{}},Or={},Fu={exports:{}},Wu={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var yh;function f_(){return yh||(yh=1,(function(e){function r(A,$){var Z=A.length;A.push($);e:for(;0<Z;){var N=Z-1>>>1,B=A[N];if(0<s(B,$))A[N]=$,A[Z]=B,Z=N;else break e}}function o(A){return A.length===0?null:A[0]}function i(A){if(A.length===0)return null;var $=A[0],Z=A.pop();if(Z!==$){A[0]=Z;e:for(var N=0,B=A.length,J=B>>>1;N<J;){var H=2*(N+1)-1,se=A[H],G=H+1,X=A[G];if(0>s(se,Z))G<B&&0>s(X,se)?(A[N]=X,A[G]=Z,N=G):(A[N]=se,A[H]=Z,N=H);else if(G<B&&0>s(X,Z))A[N]=X,A[G]=Z,N=G;else break e}}return $}function s(A,$){var Z=A.sortIndex-$.sortIndex;return Z!==0?Z:A.id-$.id}if(typeof performance=="object"&&typeof performance.now=="function"){var c=performance;e.unstable_now=function(){return c.now()}}else{var u=Date,p=u.now();e.unstable_now=function(){return u.now()-p}}var m=[],h=[],g=1,y=null,_=3,S=!1,O=!1,w=!1,C=typeof setTimeout=="function"?setTimeout:null,L=typeof clearTimeout=="function"?clearTimeout:null,M=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function P(A){for(var $=o(h);$!==null;){if($.callback===null)i(h);else if($.startTime<=A)i(h),$.sortIndex=$.expirationTime,r(m,$);else break;$=o(h)}}function I(A){if(w=!1,P(A),!O)if(o(m)!==null)O=!0,re(T);else{var $=o(h);$!==null&&te(I,$.startTime-A)}}function T(A,$){O=!1,w&&(w=!1,L(z),z=-1),S=!0;var Z=_;try{for(P($),y=o(m);y!==null&&(!(y.expirationTime>$)||A&&!W());){var N=y.callback;if(typeof N=="function"){y.callback=null,_=y.priorityLevel;var B=N(y.expirationTime<=$);$=e.unstable_now(),typeof B=="function"?y.callback=B:y===o(m)&&i(m),P($)}else i(m);y=o(m)}if(y!==null)var J=!0;else{var H=o(h);H!==null&&te(I,H.startTime-$),J=!1}return J}finally{y=null,_=Z,S=!1}}var j=!1,Q=null,z=-1,ne=5,q=-1;function W(){return!(e.unstable_now()-q<ne)}function ie(){if(Q!==null){var A=e.unstable_now();q=A;var $=!0;try{$=Q(!0,A)}finally{$?F():(j=!1,Q=null)}}else j=!1}var F;if(typeof M=="function")F=function(){M(ie)};else if(typeof MessageChannel<"u"){var V=new MessageChannel,pe=V.port2;V.port1.onmessage=ie,F=function(){pe.postMessage(null)}}else F=function(){C(ie,0)};function re(A){Q=A,j||(j=!0,F())}function te(A,$){z=C(function(){A(e.unstable_now())},$)}e.unstable_IdlePriority=5,e.unstable_ImmediatePriority=1,e.unstable_LowPriority=4,e.unstable_NormalPriority=3,e.unstable_Profiling=null,e.unstable_UserBlockingPriority=2,e.unstable_cancelCallback=function(A){A.callback=null},e.unstable_continueExecution=function(){O||S||(O=!0,re(T))},e.unstable_forceFrameRate=function(A){0>A||125<A?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):ne=0<A?Math.floor(1e3/A):5},e.unstable_getCurrentPriorityLevel=function(){return _},e.unstable_getFirstCallbackNode=function(){return o(m)},e.unstable_next=function(A){switch(_){case 1:case 2:case 3:var $=3;break;default:$=_}var Z=_;_=$;try{return A()}finally{_=Z}},e.unstable_pauseExecution=function(){},e.unstable_requestPaint=function(){},e.unstable_runWithPriority=function(A,$){switch(A){case 1:case 2:case 3:case 4:case 5:break;default:A=3}var Z=_;_=A;try{return $()}finally{_=Z}},e.unstable_scheduleCallback=function(A,$,Z){var N=e.unstable_now();switch(typeof Z=="object"&&Z!==null?(Z=Z.delay,Z=typeof Z=="number"&&0<Z?N+Z:N):Z=N,A){case 1:var B=-1;break;case 2:B=250;break;case 5:B=1073741823;break;case 4:B=1e4;break;default:B=5e3}return B=Z+B,A={id:g++,callback:$,priorityLevel:A,startTime:Z,expirationTime:B,sortIndex:-1},Z>N?(A.sortIndex=Z,r(h,A),o(m)===null&&A===o(h)&&(w?(L(z),z=-1):w=!0,te(I,Z-N))):(A.sortIndex=B,r(m,A),O||S||(O=!0,re(T))),A},e.unstable_shouldYield=W,e.unstable_wrapCallback=function(A){var $=_;return function(){var Z=_;_=$;try{return A.apply(this,arguments)}finally{_=Z}}}})(Wu)),Wu}var _h;function p_(){return _h||(_h=1,Fu.exports=f_()),Fu.exports}/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var xh;function m_(){if(xh)return Or;xh=1;var e=Kf(),r=p_();function o(n){for(var t="https://reactjs.org/docs/error-decoder.html?invariant="+n,a=1;a<arguments.length;a++)t+="&args[]="+encodeURIComponent(arguments[a]);return"Minified React error #"+n+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var i=new Set,s={};function c(n,t){u(n,t),u(n+"Capture",t)}function u(n,t){for(s[n]=t,n=0;n<t.length;n++)i.add(t[n])}var p=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),m=Object.prototype.hasOwnProperty,h=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,g={},y={};function _(n){return m.call(y,n)?!0:m.call(g,n)?!1:h.test(n)?y[n]=!0:(g[n]=!0,!1)}function S(n,t,a,l){if(a!==null&&a.type===0)return!1;switch(typeof t){case"function":case"symbol":return!0;case"boolean":return l?!1:a!==null?!a.acceptsBooleans:(n=n.toLowerCase().slice(0,5),n!=="data-"&&n!=="aria-");default:return!1}}function O(n,t,a,l){if(t===null||typeof t>"u"||S(n,t,a,l))return!0;if(l)return!1;if(a!==null)switch(a.type){case 3:return!t;case 4:return t===!1;case 5:return isNaN(t);case 6:return isNaN(t)||1>t}return!1}function w(n,t,a,l,d,v,k){this.acceptsBooleans=t===2||t===3||t===4,this.attributeName=l,this.attributeNamespace=d,this.mustUseProperty=a,this.propertyName=n,this.type=t,this.sanitizeURL=v,this.removeEmptyString=k}var C={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(n){C[n]=new w(n,0,!1,n,null,!1,!1)}),[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(n){var t=n[0];C[t]=new w(t,1,!1,n[1],null,!1,!1)}),["contentEditable","draggable","spellCheck","value"].forEach(function(n){C[n]=new w(n,2,!1,n.toLowerCase(),null,!1,!1)}),["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(n){C[n]=new w(n,2,!1,n,null,!1,!1)}),"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(n){C[n]=new w(n,3,!1,n.toLowerCase(),null,!1,!1)}),["checked","multiple","muted","selected"].forEach(function(n){C[n]=new w(n,3,!0,n,null,!1,!1)}),["capture","download"].forEach(function(n){C[n]=new w(n,4,!1,n,null,!1,!1)}),["cols","rows","size","span"].forEach(function(n){C[n]=new w(n,6,!1,n,null,!1,!1)}),["rowSpan","start"].forEach(function(n){C[n]=new w(n,5,!1,n.toLowerCase(),null,!1,!1)});var L=/[\-:]([a-z])/g;function M(n){return n[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(n){var t=n.replace(L,M);C[t]=new w(t,1,!1,n,null,!1,!1)}),"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(n){var t=n.replace(L,M);C[t]=new w(t,1,!1,n,"http://www.w3.org/1999/xlink",!1,!1)}),["xml:base","xml:lang","xml:space"].forEach(function(n){var t=n.replace(L,M);C[t]=new w(t,1,!1,n,"http://www.w3.org/XML/1998/namespace",!1,!1)}),["tabIndex","crossOrigin"].forEach(function(n){C[n]=new w(n,1,!1,n.toLowerCase(),null,!1,!1)}),C.xlinkHref=new w("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1),["src","href","action","formAction"].forEach(function(n){C[n]=new w(n,1,!1,n.toLowerCase(),null,!0,!0)});function P(n,t,a,l){var d=C.hasOwnProperty(t)?C[t]:null;(d!==null?d.type!==0:l||!(2<t.length)||t[0]!=="o"&&t[0]!=="O"||t[1]!=="n"&&t[1]!=="N")&&(O(t,a,d,l)&&(a=null),l||d===null?_(t)&&(a===null?n.removeAttribute(t):n.setAttribute(t,""+a)):d.mustUseProperty?n[d.propertyName]=a===null?d.type===3?!1:"":a:(t=d.attributeName,l=d.attributeNamespace,a===null?n.removeAttribute(t):(d=d.type,a=d===3||d===4&&a===!0?"":""+a,l?n.setAttributeNS(l,t,a):n.setAttribute(t,a))))}var I=e.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,T=Symbol.for("react.element"),j=Symbol.for("react.portal"),Q=Symbol.for("react.fragment"),z=Symbol.for("react.strict_mode"),ne=Symbol.for("react.profiler"),q=Symbol.for("react.provider"),W=Symbol.for("react.context"),ie=Symbol.for("react.forward_ref"),F=Symbol.for("react.suspense"),V=Symbol.for("react.suspense_list"),pe=Symbol.for("react.memo"),re=Symbol.for("react.lazy"),te=Symbol.for("react.offscreen"),A=Symbol.iterator;function $(n){return n===null||typeof n!="object"?null:(n=A&&n[A]||n["@@iterator"],typeof n=="function"?n:null)}var Z=Object.assign,N;function B(n){if(N===void 0)try{throw Error()}catch(a){var t=a.stack.trim().match(/\n( *(at )?)/);N=t&&t[1]||""}return`
`+N+n}var J=!1;function H(n,t){if(!n||J)return"";J=!0;var a=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(t)if(t=function(){throw Error()},Object.defineProperty(t.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(t,[])}catch(ue){var l=ue}Reflect.construct(n,[],t)}else{try{t.call()}catch(ue){l=ue}n.call(t.prototype)}else{try{throw Error()}catch(ue){l=ue}n()}}catch(ue){if(ue&&l&&typeof ue.stack=="string"){for(var d=ue.stack.split(`
`),v=l.stack.split(`
`),k=d.length-1,D=v.length-1;1<=k&&0<=D&&d[k]!==v[D];)D--;for(;1<=k&&0<=D;k--,D--)if(d[k]!==v[D]){if(k!==1||D!==1)do if(k--,D--,0>D||d[k]!==v[D]){var K=`
`+d[k].replace(" at new "," at ");return n.displayName&&K.includes("<anonymous>")&&(K=K.replace("<anonymous>",n.displayName)),K}while(1<=k&&0<=D);break}}}finally{J=!1,Error.prepareStackTrace=a}return(n=n?n.displayName||n.name:"")?B(n):""}function se(n){switch(n.tag){case 5:return B(n.type);case 16:return B("Lazy");case 13:return B("Suspense");case 19:return B("SuspenseList");case 0:case 2:case 15:return n=H(n.type,!1),n;case 11:return n=H(n.type.render,!1),n;case 1:return n=H(n.type,!0),n;default:return""}}function G(n){if(n==null)return null;if(typeof n=="function")return n.displayName||n.name||null;if(typeof n=="string")return n;switch(n){case Q:return"Fragment";case j:return"Portal";case ne:return"Profiler";case z:return"StrictMode";case F:return"Suspense";case V:return"SuspenseList"}if(typeof n=="object")switch(n.$$typeof){case W:return(n.displayName||"Context")+".Consumer";case q:return(n._context.displayName||"Context")+".Provider";case ie:var t=n.render;return n=n.displayName,n||(n=t.displayName||t.name||"",n=n!==""?"ForwardRef("+n+")":"ForwardRef"),n;case pe:return t=n.displayName||null,t!==null?t:G(n.type)||"Memo";case re:t=n._payload,n=n._init;try{return G(n(t))}catch{}}return null}function X(n){var t=n.type;switch(n.tag){case 24:return"Cache";case 9:return(t.displayName||"Context")+".Consumer";case 10:return(t._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return n=t.render,n=n.displayName||n.name||"",t.displayName||(n!==""?"ForwardRef("+n+")":"ForwardRef");case 7:return"Fragment";case 5:return t;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return G(t);case 8:return t===z?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof t=="function")return t.displayName||t.name||null;if(typeof t=="string")return t}return null}function me(n){switch(typeof n){case"boolean":case"number":case"string":case"undefined":return n;case"object":return n;default:return""}}function le(n){var t=n.type;return(n=n.nodeName)&&n.toLowerCase()==="input"&&(t==="checkbox"||t==="radio")}function _e(n){var t=le(n)?"checked":"value",a=Object.getOwnPropertyDescriptor(n.constructor.prototype,t),l=""+n[t];if(!n.hasOwnProperty(t)&&typeof a<"u"&&typeof a.get=="function"&&typeof a.set=="function"){var d=a.get,v=a.set;return Object.defineProperty(n,t,{configurable:!0,get:function(){return d.call(this)},set:function(k){l=""+k,v.call(this,k)}}),Object.defineProperty(n,t,{enumerable:a.enumerable}),{getValue:function(){return l},setValue:function(k){l=""+k},stopTracking:function(){n._valueTracker=null,delete n[t]}}}}function Te(n){n._valueTracker||(n._valueTracker=_e(n))}function Pe(n){if(!n)return!1;var t=n._valueTracker;if(!t)return!0;var a=t.getValue(),l="";return n&&(l=le(n)?n.checked?"true":"false":n.value),n=l,n!==a?(t.setValue(n),!0):!1}function Se(n){if(n=n||(typeof document<"u"?document:void 0),typeof n>"u")return null;try{return n.activeElement||n.body}catch{return n.body}}function nn(n,t){var a=t.checked;return Z({},t,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:a??n._wrapperState.initialChecked})}function qe(n,t){var a=t.defaultValue==null?"":t.defaultValue,l=t.checked!=null?t.checked:t.defaultChecked;a=me(t.value!=null?t.value:a),n._wrapperState={initialChecked:l,initialValue:a,controlled:t.type==="checkbox"||t.type==="radio"?t.checked!=null:t.value!=null}}function on(n,t){t=t.checked,t!=null&&P(n,"checked",t,!1)}function Xe(n,t){on(n,t);var a=me(t.value),l=t.type;if(a!=null)l==="number"?(a===0&&n.value===""||n.value!=a)&&(n.value=""+a):n.value!==""+a&&(n.value=""+a);else if(l==="submit"||l==="reset"){n.removeAttribute("value");return}t.hasOwnProperty("value")?Ie(n,t.type,a):t.hasOwnProperty("defaultValue")&&Ie(n,t.type,me(t.defaultValue)),t.checked==null&&t.defaultChecked!=null&&(n.defaultChecked=!!t.defaultChecked)}function dn(n,t,a){if(t.hasOwnProperty("value")||t.hasOwnProperty("defaultValue")){var l=t.type;if(!(l!=="submit"&&l!=="reset"||t.value!==void 0&&t.value!==null))return;t=""+n._wrapperState.initialValue,a||t===n.value||(n.value=t),n.defaultValue=t}a=n.name,a!==""&&(n.name=""),n.defaultChecked=!!n._wrapperState.initialChecked,a!==""&&(n.name=a)}function Ie(n,t,a){(t!=="number"||Se(n.ownerDocument)!==n)&&(a==null?n.defaultValue=""+n._wrapperState.initialValue:n.defaultValue!==""+a&&(n.defaultValue=""+a))}var Me=Array.isArray;function we(n,t,a,l){if(n=n.options,t){t={};for(var d=0;d<a.length;d++)t["$"+a[d]]=!0;for(a=0;a<n.length;a++)d=t.hasOwnProperty("$"+n[a].value),n[a].selected!==d&&(n[a].selected=d),d&&l&&(n[a].defaultSelected=!0)}else{for(a=""+me(a),t=null,d=0;d<n.length;d++){if(n[d].value===a){n[d].selected=!0,l&&(n[d].defaultSelected=!0);return}t!==null||n[d].disabled||(t=n[d])}t!==null&&(t.selected=!0)}}function je(n,t){if(t.dangerouslySetInnerHTML!=null)throw Error(o(91));return Z({},t,{value:void 0,defaultValue:void 0,children:""+n._wrapperState.initialValue})}function Fe(n,t){var a=t.value;if(a==null){if(a=t.children,t=t.defaultValue,a!=null){if(t!=null)throw Error(o(92));if(Me(a)){if(1<a.length)throw Error(o(93));a=a[0]}t=a}t==null&&(t=""),a=t}n._wrapperState={initialValue:me(a)}}function Ze(n,t){var a=me(t.value),l=me(t.defaultValue);a!=null&&(a=""+a,a!==n.value&&(n.value=a),t.defaultValue==null&&n.defaultValue!==a&&(n.defaultValue=a)),l!=null&&(n.defaultValue=""+l)}function un(n){var t=n.textContent;t===n._wrapperState.initialValue&&t!==""&&t!==null&&(n.value=t)}function fn(n){switch(n){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function Oe(n,t){return n==null||n==="http://www.w3.org/1999/xhtml"?fn(t):n==="http://www.w3.org/2000/svg"&&t==="foreignObject"?"http://www.w3.org/1999/xhtml":n}var Ae,ln=(function(n){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(t,a,l,d){MSApp.execUnsafeLocalFunction(function(){return n(t,a,l,d)})}:n})(function(n,t){if(n.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in n)n.innerHTML=t;else{for(Ae=Ae||document.createElement("div"),Ae.innerHTML="<svg>"+t.valueOf().toString()+"</svg>",t=Ae.firstChild;n.firstChild;)n.removeChild(n.firstChild);for(;t.firstChild;)n.appendChild(t.firstChild)}});function kn(n,t){if(t){var a=n.firstChild;if(a&&a===n.lastChild&&a.nodeType===3){a.nodeValue=t;return}}n.textContent=t}var _n={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},Fn=["Webkit","ms","Moz","O"];Object.keys(_n).forEach(function(n){Fn.forEach(function(t){t=t+n.charAt(0).toUpperCase()+n.substring(1),_n[t]=_n[n]})});function On(n,t,a){return t==null||typeof t=="boolean"||t===""?"":a||typeof t!="number"||t===0||_n.hasOwnProperty(n)&&_n[n]?(""+t).trim():t+"px"}function it(n,t){n=n.style;for(var a in t)if(t.hasOwnProperty(a)){var l=a.indexOf("--")===0,d=On(a,t[a],l);a==="float"&&(a="cssFloat"),l?n.setProperty(a,d):n[a]=d}}var Wn=Z({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function wn(n,t){if(t){if(Wn[n]&&(t.children!=null||t.dangerouslySetInnerHTML!=null))throw Error(o(137,n));if(t.dangerouslySetInnerHTML!=null){if(t.children!=null)throw Error(o(60));if(typeof t.dangerouslySetInnerHTML!="object"||!("__html"in t.dangerouslySetInnerHTML))throw Error(o(61))}if(t.style!=null&&typeof t.style!="object")throw Error(o(62))}}function at(n,t){if(n.indexOf("-")===-1)return typeof t.is=="string";switch(n){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var ft=null;function $n(n){return n=n.target||n.srcElement||window,n.correspondingUseElement&&(n=n.correspondingUseElement),n.nodeType===3?n.parentNode:n}var pt=null,Rn=null,Pn=null;function lt(n){if(n=El(n)){if(typeof pt!="function")throw Error(o(280));var t=n.stateNode;t&&(t=Cs(t),pt(n.stateNode,n.type,t))}}function hn(n){Rn?Pn?Pn.push(n):Pn=[n]:Rn=n}function St(){if(Rn){var n=Rn,t=Pn;if(Pn=Rn=null,lt(n),t)for(n=0;n<t.length;n++)lt(t[n])}}function Hn(n,t){return n(t)}function an(){}var gn=!1;function Ln(n,t,a){if(gn)return n(t,a);gn=!0;try{return Hn(n,t,a)}finally{gn=!1,(Rn!==null||Pn!==null)&&(an(),St())}}function qn(n,t){var a=n.stateNode;if(a===null)return null;var l=Cs(a);if(l===null)return null;a=l[t];e:switch(t){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(l=!l.disabled)||(n=n.type,l=!(n==="button"||n==="input"||n==="select"||n==="textarea")),n=!l;break e;default:n=!1}if(n)return null;if(a&&typeof a!="function")throw Error(o(231,t,typeof a));return a}var _t=!1;if(p)try{var ir={};Object.defineProperty(ir,"passive",{get:function(){_t=!0}}),window.addEventListener("test",ir,ir),window.removeEventListener("test",ir,ir)}catch{_t=!1}function Ut(n,t,a,l,d,v,k,D,K){var ue=Array.prototype.slice.call(arguments,3);try{t.apply(a,ue)}catch(be){this.onError(be)}}var Vt=!1,tt=null,Xn=!1,mt=null,Mn={onError:function(n){Vt=!0,tt=n}};function _r(n,t,a,l,d,v,k,D,K){Vt=!1,tt=null,Ut.apply(Mn,arguments)}function Kt(n,t,a,l,d,v,k,D,K){if(_r.apply(this,arguments),Vt){if(Vt){var ue=tt;Vt=!1,tt=null}else throw Error(o(198));Xn||(Xn=!0,mt=ue)}}function Dn(n){var t=n,a=n;if(n.alternate)for(;t.return;)t=t.return;else{n=t;do t=n,(t.flags&4098)!==0&&(a=t.return),n=t.return;while(n)}return t.tag===3?a:null}function At(n){if(n.tag===13){var t=n.memoizedState;if(t===null&&(n=n.alternate,n!==null&&(t=n.memoizedState)),t!==null)return t.dehydrated}return null}function xr(n){if(Dn(n)!==n)throw Error(o(188))}function Tt(n){var t=n.alternate;if(!t){if(t=Dn(n),t===null)throw Error(o(188));return t!==n?null:n}for(var a=n,l=t;;){var d=a.return;if(d===null)break;var v=d.alternate;if(v===null){if(l=d.return,l!==null){a=l;continue}break}if(d.child===v.child){for(v=d.child;v;){if(v===a)return xr(d),n;if(v===l)return xr(d),t;v=v.sibling}throw Error(o(188))}if(a.return!==l.return)a=d,l=v;else{for(var k=!1,D=d.child;D;){if(D===a){k=!0,a=d,l=v;break}if(D===l){k=!0,l=d,a=v;break}D=D.sibling}if(!k){for(D=v.child;D;){if(D===a){k=!0,a=v,l=d;break}if(D===l){k=!0,l=v,a=d;break}D=D.sibling}if(!k)throw Error(o(189))}}if(a.alternate!==l)throw Error(o(190))}if(a.tag!==3)throw Error(o(188));return a.stateNode.current===a?n:t}function Lt(n){return n=Tt(n),n!==null?qr(n):null}function qr(n){if(n.tag===5||n.tag===6)return n;for(n=n.child;n!==null;){var t=qr(n);if(t!==null)return t;n=n.sibling}return null}var Dt=r.unstable_scheduleCallback,st=r.unstable_cancelCallback,ar=r.unstable_shouldYield,Pr=r.unstable_requestPaint,Ue=r.unstable_now,Gt=r.unstable_getCurrentPriorityLevel,qt=r.unstable_ImmediatePriority,Xt=r.unstable_UserBlockingPriority,It=r.unstable_NormalPriority,jt=r.unstable_LowPriority,tn=r.unstable_IdlePriority,lr=null,sn=null;function wo(n){if(sn&&typeof sn.onCommitFiberRoot=="function")try{sn.onCommitFiberRoot(lr,n,void 0,(n.current.flags&128)===128)}catch{}}var Bt=Math.clz32?Math.clz32:Co,Uo=Math.log,Yt=Math.LN2;function Co(n){return n>>>=0,n===0?32:31-(Uo(n)/Yt|0)|0}var Xr=64,sr=4194304;function zt(n){switch(n&-n){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return n&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return n}}function Yr(n,t){var a=n.pendingLanes;if(a===0)return 0;var l=0,d=n.suspendedLanes,v=n.pingedLanes,k=a&268435455;if(k!==0){var D=k&~d;D!==0?l=zt(D):(v&=k,v!==0&&(l=zt(v)))}else k=a&~d,k!==0?l=zt(k):v!==0&&(l=zt(v));if(l===0)return 0;if(t!==0&&t!==l&&(t&d)===0&&(d=l&-l,v=t&-t,d>=v||d===16&&(v&4194240)!==0))return t;if((l&4)!==0&&(l|=a&16),t=n.entangledLanes,t!==0)for(n=n.entanglements,t&=l;0<t;)a=31-Bt(t),d=1<<a,l|=n[a],t&=~d;return l}function Vo(n,t){switch(n){case 1:case 2:case 4:return t+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Ko(n,t){for(var a=n.suspendedLanes,l=n.pingedLanes,d=n.expirationTimes,v=n.pendingLanes;0<v;){var k=31-Bt(v),D=1<<k,K=d[k];K===-1?((D&a)===0||(D&l)!==0)&&(d[k]=Vo(D,t)):K<=t&&(n.expiredLanes|=D),v&=~D}}function Go(n){return n=n.pendingLanes&-1073741825,n!==0?n:n&1073741824?1073741824:0}function Eo(){var n=Xr;return Xr<<=1,(Xr&4194240)===0&&(Xr=64),n}function Mr(n){for(var t=[],a=0;31>a;a++)t.push(n);return t}function Dr(n,t,a){n.pendingLanes|=t,t!==536870912&&(n.suspendedLanes=0,n.pingedLanes=0),n=n.eventTimes,t=31-Bt(t),n[t]=a}function $i(n,t){var a=n.pendingLanes&~t;n.pendingLanes=t,n.suspendedLanes=0,n.pingedLanes=0,n.expiredLanes&=t,n.mutableReadLanes&=t,n.entangledLanes&=t,t=n.entanglements;var l=n.eventTimes;for(n=n.expirationTimes;0<a;){var d=31-Bt(a),v=1<<d;t[d]=0,l[d]=-1,n[d]=-1,a&=~v}}function So(n,t){var a=n.entangledLanes|=t;for(n=n.entanglements;a;){var l=31-Bt(a),d=1<<l;d&t|n[l]&t&&(n[l]|=t),a&=~d}}var bn=0;function qo(n){return n&=-n,1<n?4<n?(n&268435455)!==0?16:536870912:4:1}var To,co,Xo,jr,Br,zr=!1,Fr=[],mr=null,vr=null,he=null,rn=new Map,An=new Map,jn=[],hr="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function Un(n,t){switch(n){case"focusin":case"focusout":mr=null;break;case"dragenter":case"dragleave":vr=null;break;case"mouseover":case"mouseout":he=null;break;case"pointerover":case"pointerout":rn.delete(t.pointerId);break;case"gotpointercapture":case"lostpointercapture":An.delete(t.pointerId)}}function Yo(n,t,a,l,d,v){return n===null||n.nativeEvent!==v?(n={blockedOn:t,domEventName:a,eventSystemFlags:l,nativeEvent:v,targetContainers:[d]},t!==null&&(t=El(t),t!==null&&co(t)),n):(n.eventSystemFlags|=l,t=n.targetContainers,d!==null&&t.indexOf(d)===-1&&t.push(d),n)}function ml(n,t,a,l,d){switch(t){case"focusin":return mr=Yo(mr,n,t,a,l,d),!0;case"dragenter":return vr=Yo(vr,n,t,a,l,d),!0;case"mouseover":return he=Yo(he,n,t,a,l,d),!0;case"pointerover":var v=d.pointerId;return rn.set(v,Yo(rn.get(v)||null,n,t,a,l,d)),!0;case"gotpointercapture":return v=d.pointerId,An.set(v,Yo(An.get(v)||null,n,t,a,l,d)),!0}return!1}function pi(n){var t=Ui(n.target);if(t!==null){var a=Dn(t);if(a!==null){if(t=a.tag,t===13){if(t=At(a),t!==null){n.blockedOn=t,Br(n.priority,function(){Xo(a)});return}}else if(t===3&&a.stateNode.current.memoizedState.isDehydrated){n.blockedOn=a.tag===3?a.stateNode.containerInfo:null;return}}}n.blockedOn=null}function Zo(n){if(n.blockedOn!==null)return!1;for(var t=n.targetContainers;0<t.length;){var a=Hi(n.domEventName,n.eventSystemFlags,t[0],n.nativeEvent);if(a===null){a=n.nativeEvent;var l=new a.constructor(a.type,a);ft=l,a.target.dispatchEvent(l),ft=null}else return t=El(a),t!==null&&co(t),n.blockedOn=a,!1;t.shift()}return!0}function mi(n,t,a){Zo(n)&&a.delete(t)}function Io(){zr=!1,mr!==null&&Zo(mr)&&(mr=null),vr!==null&&Zo(vr)&&(vr=null),he!==null&&Zo(he)&&(he=null),rn.forEach(mi),An.forEach(mi)}function U(n,t){n.blockedOn===t&&(n.blockedOn=null,zr||(zr=!0,r.unstable_scheduleCallback(r.unstable_NormalPriority,Io)))}function Ce(n){function t(d){return U(d,n)}if(0<Fr.length){U(Fr[0],n);for(var a=1;a<Fr.length;a++){var l=Fr[a];l.blockedOn===n&&(l.blockedOn=null)}}for(mr!==null&&U(mr,n),vr!==null&&U(vr,n),he!==null&&U(he,n),rn.forEach(t),An.forEach(t),a=0;a<jn.length;a++)l=jn[a],l.blockedOn===n&&(l.blockedOn=null);for(;0<jn.length&&(a=jn[0],a.blockedOn===null);)pi(a),a.blockedOn===null&&jn.shift()}var $e=I.ReactCurrentBatchConfig,yn=!0;function xn(n,t,a,l){var d=bn,v=$e.transition;$e.transition=null;try{bn=1,xa(n,t,a,l)}finally{bn=d,$e.transition=v}}function Zt(n,t,a,l){var d=bn,v=$e.transition;$e.transition=null;try{bn=4,xa(n,t,a,l)}finally{bn=d,$e.transition=v}}function xa(n,t,a,l){if(yn){var d=Hi(n,t,a,l);if(d===null)Td(n,t,l,ka,a),Un(n,l);else if(ml(d,n,t,a,l))l.stopPropagation();else if(Un(n,l),t&4&&-1<hr.indexOf(n)){for(;d!==null;){var v=El(d);if(v!==null&&To(v),v=Hi(n,t,a,l),v===null&&Td(n,t,l,ka,a),v===d)break;d=v}d!==null&&l.stopPropagation()}else Td(n,t,l,null,a)}}var ka=null;function Hi(n,t,a,l){if(ka=null,n=$n(l),n=Ui(n),n!==null)if(t=Dn(n),t===null)n=null;else if(a=t.tag,a===13){if(n=At(t),n!==null)return n;n=null}else if(a===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;n=null}else t!==n&&(n=null);return ka=n,null}function wa(n){switch(n){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(Gt()){case qt:return 1;case Xt:return 4;case It:case jt:return 16;case tn:return 536870912;default:return 16}default:return 16}}var Zr=null,vl=null,xe=null;function E(){if(xe)return xe;var n,t=vl,a=t.length,l,d="value"in Zr?Zr.value:Zr.textContent,v=d.length;for(n=0;n<a&&t[n]===d[n];n++);var k=a-n;for(l=1;l<=k&&t[a-l]===d[v-l];l++);return xe=d.slice(n,1<l?1-l:void 0)}function ee(n){var t=n.keyCode;return"charCode"in n?(n=n.charCode,n===0&&t===13&&(n=13)):n=t,n===10&&(n=13),32<=n||n===13?n:0}function de(){return!0}function ve(){return!1}function Ee(n){function t(a,l,d,v,k){this._reactName=a,this._targetInst=d,this.type=l,this.nativeEvent=v,this.target=k,this.currentTarget=null;for(var D in n)n.hasOwnProperty(D)&&(a=n[D],this[D]=a?a(v):v[D]);return this.isDefaultPrevented=(v.defaultPrevented!=null?v.defaultPrevented:v.returnValue===!1)?de:ve,this.isPropagationStopped=ve,this}return Z(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var a=this.nativeEvent;a&&(a.preventDefault?a.preventDefault():typeof a.returnValue!="unknown"&&(a.returnValue=!1),this.isDefaultPrevented=de)},stopPropagation:function(){var a=this.nativeEvent;a&&(a.stopPropagation?a.stopPropagation():typeof a.cancelBubble!="unknown"&&(a.cancelBubble=!0),this.isPropagationStopped=de)},persist:function(){},isPersistent:de}),t}var Be={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(n){return n.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},He=Ee(Be),Cn=Z({},Be,{view:0,detail:0}),uo=Ee(Cn),kr,wr,Wr,Vn=Z({},Cn,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:hd,button:0,buttons:0,relatedTarget:function(n){return n.relatedTarget===void 0?n.fromElement===n.srcElement?n.toElement:n.fromElement:n.relatedTarget},movementX:function(n){return"movementX"in n?n.movementX:(n!==Wr&&(Wr&&n.type==="mousemove"?(kr=n.screenX-Wr.screenX,wr=n.screenY-Wr.screenY):wr=kr=0,Wr=n),kr)},movementY:function(n){return"movementY"in n?n.movementY:wr}}),vi=Ee(Vn),Pb=Z({},Vn,{dataTransfer:0}),Mb=Ee(Pb),Db=Z({},Cn,{relatedTarget:0}),vd=Ee(Db),jb=Z({},Be,{animationName:0,elapsedTime:0,pseudoElement:0}),Bb=Ee(jb),zb=Z({},Be,{clipboardData:function(n){return"clipboardData"in n?n.clipboardData:window.clipboardData}}),Fb=Ee(zb),Wb=Z({},Be,{data:0}),im=Ee(Wb),$b={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},Hb={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},Ub={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function Vb(n){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(n):(n=Ub[n])?!!t[n]:!1}function hd(){return Vb}var Kb=Z({},Cn,{key:function(n){if(n.key){var t=$b[n.key]||n.key;if(t!=="Unidentified")return t}return n.type==="keypress"?(n=ee(n),n===13?"Enter":String.fromCharCode(n)):n.type==="keydown"||n.type==="keyup"?Hb[n.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:hd,charCode:function(n){return n.type==="keypress"?ee(n):0},keyCode:function(n){return n.type==="keydown"||n.type==="keyup"?n.keyCode:0},which:function(n){return n.type==="keypress"?ee(n):n.type==="keydown"||n.type==="keyup"?n.keyCode:0}}),Gb=Ee(Kb),qb=Z({},Vn,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),am=Ee(qb),Xb=Z({},Cn,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:hd}),Yb=Ee(Xb),Zb=Z({},Be,{propertyName:0,elapsedTime:0,pseudoElement:0}),Qb=Ee(Zb),Jb=Z({},Vn,{deltaX:function(n){return"deltaX"in n?n.deltaX:"wheelDeltaX"in n?-n.wheelDeltaX:0},deltaY:function(n){return"deltaY"in n?n.deltaY:"wheelDeltaY"in n?-n.wheelDeltaY:"wheelDelta"in n?-n.wheelDelta:0},deltaZ:0,deltaMode:0}),ey=Ee(Jb),ny=[9,13,27,32],gd=p&&"CompositionEvent"in window,hl=null;p&&"documentMode"in document&&(hl=document.documentMode);var ty=p&&"TextEvent"in window&&!hl,lm=p&&(!gd||hl&&8<hl&&11>=hl),sm=" ",cm=!1;function dm(n,t){switch(n){case"keyup":return ny.indexOf(t.keyCode)!==-1;case"keydown":return t.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function um(n){return n=n.detail,typeof n=="object"&&"data"in n?n.data:null}var Ca=!1;function ry(n,t){switch(n){case"compositionend":return um(t);case"keypress":return t.which!==32?null:(cm=!0,sm);case"textInput":return n=t.data,n===sm&&cm?null:n;default:return null}}function oy(n,t){if(Ca)return n==="compositionend"||!gd&&dm(n,t)?(n=E(),xe=vl=Zr=null,Ca=!1,n):null;switch(n){case"paste":return null;case"keypress":if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case"compositionend":return lm&&t.locale!=="ko"?null:t.data;default:return null}}var iy={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function fm(n){var t=n&&n.nodeName&&n.nodeName.toLowerCase();return t==="input"?!!iy[n.type]:t==="textarea"}function pm(n,t,a,l){hn(l),t=xs(t,"onChange"),0<t.length&&(a=new He("onChange","change",null,a,l),n.push({event:a,listeners:t}))}var gl=null,bl=null;function ay(n){Am(n,0)}function gs(n){var t=Oa(n);if(Pe(t))return n}function ly(n,t){if(n==="change")return t}var mm=!1;if(p){var bd;if(p){var yd="oninput"in document;if(!yd){var vm=document.createElement("div");vm.setAttribute("oninput","return;"),yd=typeof vm.oninput=="function"}bd=yd}else bd=!1;mm=bd&&(!document.documentMode||9<document.documentMode)}function hm(){gl&&(gl.detachEvent("onpropertychange",gm),bl=gl=null)}function gm(n){if(n.propertyName==="value"&&gs(bl)){var t=[];pm(t,bl,n,$n(n)),Ln(ay,t)}}function sy(n,t,a){n==="focusin"?(hm(),gl=t,bl=a,gl.attachEvent("onpropertychange",gm)):n==="focusout"&&hm()}function cy(n){if(n==="selectionchange"||n==="keyup"||n==="keydown")return gs(bl)}function dy(n,t){if(n==="click")return gs(t)}function uy(n,t){if(n==="input"||n==="change")return gs(t)}function fy(n,t){return n===t&&(n!==0||1/n===1/t)||n!==n&&t!==t}var fo=typeof Object.is=="function"?Object.is:fy;function yl(n,t){if(fo(n,t))return!0;if(typeof n!="object"||n===null||typeof t!="object"||t===null)return!1;var a=Object.keys(n),l=Object.keys(t);if(a.length!==l.length)return!1;for(l=0;l<a.length;l++){var d=a[l];if(!m.call(t,d)||!fo(n[d],t[d]))return!1}return!0}function bm(n){for(;n&&n.firstChild;)n=n.firstChild;return n}function ym(n,t){var a=bm(n);n=0;for(var l;a;){if(a.nodeType===3){if(l=n+a.textContent.length,n<=t&&l>=t)return{node:a,offset:t-n};n=l}e:{for(;a;){if(a.nextSibling){a=a.nextSibling;break e}a=a.parentNode}a=void 0}a=bm(a)}}function _m(n,t){return n&&t?n===t?!0:n&&n.nodeType===3?!1:t&&t.nodeType===3?_m(n,t.parentNode):"contains"in n?n.contains(t):n.compareDocumentPosition?!!(n.compareDocumentPosition(t)&16):!1:!1}function xm(){for(var n=window,t=Se();t instanceof n.HTMLIFrameElement;){try{var a=typeof t.contentWindow.location.href=="string"}catch{a=!1}if(a)n=t.contentWindow;else break;t=Se(n.document)}return t}function _d(n){var t=n&&n.nodeName&&n.nodeName.toLowerCase();return t&&(t==="input"&&(n.type==="text"||n.type==="search"||n.type==="tel"||n.type==="url"||n.type==="password")||t==="textarea"||n.contentEditable==="true")}function py(n){var t=xm(),a=n.focusedElem,l=n.selectionRange;if(t!==a&&a&&a.ownerDocument&&_m(a.ownerDocument.documentElement,a)){if(l!==null&&_d(a)){if(t=l.start,n=l.end,n===void 0&&(n=t),"selectionStart"in a)a.selectionStart=t,a.selectionEnd=Math.min(n,a.value.length);else if(n=(t=a.ownerDocument||document)&&t.defaultView||window,n.getSelection){n=n.getSelection();var d=a.textContent.length,v=Math.min(l.start,d);l=l.end===void 0?v:Math.min(l.end,d),!n.extend&&v>l&&(d=l,l=v,v=d),d=ym(a,v);var k=ym(a,l);d&&k&&(n.rangeCount!==1||n.anchorNode!==d.node||n.anchorOffset!==d.offset||n.focusNode!==k.node||n.focusOffset!==k.offset)&&(t=t.createRange(),t.setStart(d.node,d.offset),n.removeAllRanges(),v>l?(n.addRange(t),n.extend(k.node,k.offset)):(t.setEnd(k.node,k.offset),n.addRange(t)))}}for(t=[],n=a;n=n.parentNode;)n.nodeType===1&&t.push({element:n,left:n.scrollLeft,top:n.scrollTop});for(typeof a.focus=="function"&&a.focus(),a=0;a<t.length;a++)n=t[a],n.element.scrollLeft=n.left,n.element.scrollTop=n.top}}var my=p&&"documentMode"in document&&11>=document.documentMode,Ea=null,xd=null,_l=null,kd=!1;function km(n,t,a){var l=a.window===a?a.document:a.nodeType===9?a:a.ownerDocument;kd||Ea==null||Ea!==Se(l)||(l=Ea,"selectionStart"in l&&_d(l)?l={start:l.selectionStart,end:l.selectionEnd}:(l=(l.ownerDocument&&l.ownerDocument.defaultView||window).getSelection(),l={anchorNode:l.anchorNode,anchorOffset:l.anchorOffset,focusNode:l.focusNode,focusOffset:l.focusOffset}),_l&&yl(_l,l)||(_l=l,l=xs(xd,"onSelect"),0<l.length&&(t=new He("onSelect","select",null,t,a),n.push({event:t,listeners:l}),t.target=Ea)))}function bs(n,t){var a={};return a[n.toLowerCase()]=t.toLowerCase(),a["Webkit"+n]="webkit"+t,a["Moz"+n]="moz"+t,a}var Sa={animationend:bs("Animation","AnimationEnd"),animationiteration:bs("Animation","AnimationIteration"),animationstart:bs("Animation","AnimationStart"),transitionend:bs("Transition","TransitionEnd")},wd={},wm={};p&&(wm=document.createElement("div").style,"AnimationEvent"in window||(delete Sa.animationend.animation,delete Sa.animationiteration.animation,delete Sa.animationstart.animation),"TransitionEvent"in window||delete Sa.transitionend.transition);function ys(n){if(wd[n])return wd[n];if(!Sa[n])return n;var t=Sa[n],a;for(a in t)if(t.hasOwnProperty(a)&&a in wm)return wd[n]=t[a];return n}var Cm=ys("animationend"),Em=ys("animationiteration"),Sm=ys("animationstart"),Tm=ys("transitionend"),Im=new Map,Om="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function hi(n,t){Im.set(n,t),c(t,[n])}for(var Cd=0;Cd<Om.length;Cd++){var Ed=Om[Cd],vy=Ed.toLowerCase(),hy=Ed[0].toUpperCase()+Ed.slice(1);hi(vy,"on"+hy)}hi(Cm,"onAnimationEnd"),hi(Em,"onAnimationIteration"),hi(Sm,"onAnimationStart"),hi("dblclick","onDoubleClick"),hi("focusin","onFocus"),hi("focusout","onBlur"),hi(Tm,"onTransitionEnd"),u("onMouseEnter",["mouseout","mouseover"]),u("onMouseLeave",["mouseout","mouseover"]),u("onPointerEnter",["pointerout","pointerover"]),u("onPointerLeave",["pointerout","pointerover"]),c("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),c("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),c("onBeforeInput",["compositionend","keypress","textInput","paste"]),c("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),c("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),c("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var xl="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),gy=new Set("cancel close invalid load scroll toggle".split(" ").concat(xl));function Nm(n,t,a){var l=n.type||"unknown-event";n.currentTarget=a,Kt(l,t,void 0,n),n.currentTarget=null}function Am(n,t){t=(t&4)!==0;for(var a=0;a<n.length;a++){var l=n[a],d=l.event;l=l.listeners;e:{var v=void 0;if(t)for(var k=l.length-1;0<=k;k--){var D=l[k],K=D.instance,ue=D.currentTarget;if(D=D.listener,K!==v&&d.isPropagationStopped())break e;Nm(d,D,ue),v=K}else for(k=0;k<l.length;k++){if(D=l[k],K=D.instance,ue=D.currentTarget,D=D.listener,K!==v&&d.isPropagationStopped())break e;Nm(d,D,ue),v=K}}}if(Xn)throw n=mt,Xn=!1,mt=null,n}function Yn(n,t){var a=t[Rd];a===void 0&&(a=t[Rd]=new Set);var l=n+"__bubble";a.has(l)||(Lm(t,n,2,!1),a.add(l))}function Sd(n,t,a){var l=0;t&&(l|=4),Lm(a,n,l,t)}var _s="_reactListening"+Math.random().toString(36).slice(2);function kl(n){if(!n[_s]){n[_s]=!0,i.forEach(function(a){a!=="selectionchange"&&(gy.has(a)||Sd(a,!1,n),Sd(a,!0,n))});var t=n.nodeType===9?n:n.ownerDocument;t===null||t[_s]||(t[_s]=!0,Sd("selectionchange",!1,t))}}function Lm(n,t,a,l){switch(wa(t)){case 1:var d=xn;break;case 4:d=Zt;break;default:d=xa}a=d.bind(null,t,a,n),d=void 0,!_t||t!=="touchstart"&&t!=="touchmove"&&t!=="wheel"||(d=!0),l?d!==void 0?n.addEventListener(t,a,{capture:!0,passive:d}):n.addEventListener(t,a,!0):d!==void 0?n.addEventListener(t,a,{passive:d}):n.addEventListener(t,a,!1)}function Td(n,t,a,l,d){var v=l;if((t&1)===0&&(t&2)===0&&l!==null)e:for(;;){if(l===null)return;var k=l.tag;if(k===3||k===4){var D=l.stateNode.containerInfo;if(D===d||D.nodeType===8&&D.parentNode===d)break;if(k===4)for(k=l.return;k!==null;){var K=k.tag;if((K===3||K===4)&&(K=k.stateNode.containerInfo,K===d||K.nodeType===8&&K.parentNode===d))return;k=k.return}for(;D!==null;){if(k=Ui(D),k===null)return;if(K=k.tag,K===5||K===6){l=v=k;continue e}D=D.parentNode}}l=l.return}Ln(function(){var ue=v,be=$n(a),ye=[];e:{var ge=Im.get(n);if(ge!==void 0){var Ne=He,De=n;switch(n){case"keypress":if(ee(a)===0)break e;case"keydown":case"keyup":Ne=Gb;break;case"focusin":De="focus",Ne=vd;break;case"focusout":De="blur",Ne=vd;break;case"beforeblur":case"afterblur":Ne=vd;break;case"click":if(a.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":Ne=vi;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":Ne=Mb;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":Ne=Yb;break;case Cm:case Em:case Sm:Ne=Bb;break;case Tm:Ne=Qb;break;case"scroll":Ne=uo;break;case"wheel":Ne=ey;break;case"copy":case"cut":case"paste":Ne=Fb;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":Ne=am}var ze=(t&4)!==0,xt=!ze&&n==="scroll",ae=ze?ge!==null?ge+"Capture":null:ge;ze=[];for(var Y=ue,ce;Y!==null;){ce=Y;var ke=ce.stateNode;if(ce.tag===5&&ke!==null&&(ce=ke,ae!==null&&(ke=qn(Y,ae),ke!=null&&ze.push(wl(Y,ke,ce)))),xt)break;Y=Y.return}0<ze.length&&(ge=new Ne(ge,De,null,a,be),ye.push({event:ge,listeners:ze}))}}if((t&7)===0){e:{if(ge=n==="mouseover"||n==="pointerover",Ne=n==="mouseout"||n==="pointerout",ge&&a!==ft&&(De=a.relatedTarget||a.fromElement)&&(Ui(De)||De[Qo]))break e;if((Ne||ge)&&(ge=be.window===be?be:(ge=be.ownerDocument)?ge.defaultView||ge.parentWindow:window,Ne?(De=a.relatedTarget||a.toElement,Ne=ue,De=De?Ui(De):null,De!==null&&(xt=Dn(De),De!==xt||De.tag!==5&&De.tag!==6)&&(De=null)):(Ne=null,De=ue),Ne!==De)){if(ze=vi,ke="onMouseLeave",ae="onMouseEnter",Y="mouse",(n==="pointerout"||n==="pointerover")&&(ze=am,ke="onPointerLeave",ae="onPointerEnter",Y="pointer"),xt=Ne==null?ge:Oa(Ne),ce=De==null?ge:Oa(De),ge=new ze(ke,Y+"leave",Ne,a,be),ge.target=xt,ge.relatedTarget=ce,ke=null,Ui(be)===ue&&(ze=new ze(ae,Y+"enter",De,a,be),ze.target=ce,ze.relatedTarget=xt,ke=ze),xt=ke,Ne&&De)n:{for(ze=Ne,ae=De,Y=0,ce=ze;ce;ce=Ta(ce))Y++;for(ce=0,ke=ae;ke;ke=Ta(ke))ce++;for(;0<Y-ce;)ze=Ta(ze),Y--;for(;0<ce-Y;)ae=Ta(ae),ce--;for(;Y--;){if(ze===ae||ae!==null&&ze===ae.alternate)break n;ze=Ta(ze),ae=Ta(ae)}ze=null}else ze=null;Ne!==null&&Rm(ye,ge,Ne,ze,!1),De!==null&&xt!==null&&Rm(ye,xt,De,ze,!0)}}e:{if(ge=ue?Oa(ue):window,Ne=ge.nodeName&&ge.nodeName.toLowerCase(),Ne==="select"||Ne==="input"&&ge.type==="file")var We=ly;else if(fm(ge))if(mm)We=uy;else{We=cy;var Ve=sy}else(Ne=ge.nodeName)&&Ne.toLowerCase()==="input"&&(ge.type==="checkbox"||ge.type==="radio")&&(We=dy);if(We&&(We=We(n,ue))){pm(ye,We,a,be);break e}Ve&&Ve(n,ge,ue),n==="focusout"&&(Ve=ge._wrapperState)&&Ve.controlled&&ge.type==="number"&&Ie(ge,"number",ge.value)}switch(Ve=ue?Oa(ue):window,n){case"focusin":(fm(Ve)||Ve.contentEditable==="true")&&(Ea=Ve,xd=ue,_l=null);break;case"focusout":_l=xd=Ea=null;break;case"mousedown":kd=!0;break;case"contextmenu":case"mouseup":case"dragend":kd=!1,km(ye,a,be);break;case"selectionchange":if(my)break;case"keydown":case"keyup":km(ye,a,be)}var Ke;if(gd)e:{switch(n){case"compositionstart":var Qe="onCompositionStart";break e;case"compositionend":Qe="onCompositionEnd";break e;case"compositionupdate":Qe="onCompositionUpdate";break e}Qe=void 0}else Ca?dm(n,a)&&(Qe="onCompositionEnd"):n==="keydown"&&a.keyCode===229&&(Qe="onCompositionStart");Qe&&(lm&&a.locale!=="ko"&&(Ca||Qe!=="onCompositionStart"?Qe==="onCompositionEnd"&&Ca&&(Ke=E()):(Zr=be,vl="value"in Zr?Zr.value:Zr.textContent,Ca=!0)),Ve=xs(ue,Qe),0<Ve.length&&(Qe=new im(Qe,n,null,a,be),ye.push({event:Qe,listeners:Ve}),Ke?Qe.data=Ke:(Ke=um(a),Ke!==null&&(Qe.data=Ke)))),(Ke=ty?ry(n,a):oy(n,a))&&(ue=xs(ue,"onBeforeInput"),0<ue.length&&(be=new im("onBeforeInput","beforeinput",null,a,be),ye.push({event:be,listeners:ue}),be.data=Ke))}Am(ye,t)})}function wl(n,t,a){return{instance:n,listener:t,currentTarget:a}}function xs(n,t){for(var a=t+"Capture",l=[];n!==null;){var d=n,v=d.stateNode;d.tag===5&&v!==null&&(d=v,v=qn(n,a),v!=null&&l.unshift(wl(n,v,d)),v=qn(n,t),v!=null&&l.push(wl(n,v,d))),n=n.return}return l}function Ta(n){if(n===null)return null;do n=n.return;while(n&&n.tag!==5);return n||null}function Rm(n,t,a,l,d){for(var v=t._reactName,k=[];a!==null&&a!==l;){var D=a,K=D.alternate,ue=D.stateNode;if(K!==null&&K===l)break;D.tag===5&&ue!==null&&(D=ue,d?(K=qn(a,v),K!=null&&k.unshift(wl(a,K,D))):d||(K=qn(a,v),K!=null&&k.push(wl(a,K,D)))),a=a.return}k.length!==0&&n.push({event:t,listeners:k})}var by=/\r\n?/g,yy=/\u0000|\uFFFD/g;function Pm(n){return(typeof n=="string"?n:""+n).replace(by,`
`).replace(yy,"")}function ks(n,t,a){if(t=Pm(t),Pm(n)!==t&&a)throw Error(o(425))}function ws(){}var Id=null,Od=null;function Nd(n,t){return n==="textarea"||n==="noscript"||typeof t.children=="string"||typeof t.children=="number"||typeof t.dangerouslySetInnerHTML=="object"&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var Ad=typeof setTimeout=="function"?setTimeout:void 0,_y=typeof clearTimeout=="function"?clearTimeout:void 0,Mm=typeof Promise=="function"?Promise:void 0,xy=typeof queueMicrotask=="function"?queueMicrotask:typeof Mm<"u"?function(n){return Mm.resolve(null).then(n).catch(ky)}:Ad;function ky(n){setTimeout(function(){throw n})}function Ld(n,t){var a=t,l=0;do{var d=a.nextSibling;if(n.removeChild(a),d&&d.nodeType===8)if(a=d.data,a==="/$"){if(l===0){n.removeChild(d),Ce(t);return}l--}else a!=="$"&&a!=="$?"&&a!=="$!"||l++;a=d}while(a);Ce(t)}function gi(n){for(;n!=null;n=n.nextSibling){var t=n.nodeType;if(t===1||t===3)break;if(t===8){if(t=n.data,t==="$"||t==="$!"||t==="$?")break;if(t==="/$")return null}}return n}function Dm(n){n=n.previousSibling;for(var t=0;n;){if(n.nodeType===8){var a=n.data;if(a==="$"||a==="$!"||a==="$?"){if(t===0)return n;t--}else a==="/$"&&t++}n=n.previousSibling}return null}var Ia=Math.random().toString(36).slice(2),Oo="__reactFiber$"+Ia,Cl="__reactProps$"+Ia,Qo="__reactContainer$"+Ia,Rd="__reactEvents$"+Ia,wy="__reactListeners$"+Ia,Cy="__reactHandles$"+Ia;function Ui(n){var t=n[Oo];if(t)return t;for(var a=n.parentNode;a;){if(t=a[Qo]||a[Oo]){if(a=t.alternate,t.child!==null||a!==null&&a.child!==null)for(n=Dm(n);n!==null;){if(a=n[Oo])return a;n=Dm(n)}return t}n=a,a=n.parentNode}return null}function El(n){return n=n[Oo]||n[Qo],!n||n.tag!==5&&n.tag!==6&&n.tag!==13&&n.tag!==3?null:n}function Oa(n){if(n.tag===5||n.tag===6)return n.stateNode;throw Error(o(33))}function Cs(n){return n[Cl]||null}var Pd=[],Na=-1;function bi(n){return{current:n}}function Zn(n){0>Na||(n.current=Pd[Na],Pd[Na]=null,Na--)}function Kn(n,t){Na++,Pd[Na]=n.current,n.current=t}var yi={},cr=bi(yi),Cr=bi(!1),Vi=yi;function Aa(n,t){var a=n.type.contextTypes;if(!a)return yi;var l=n.stateNode;if(l&&l.__reactInternalMemoizedUnmaskedChildContext===t)return l.__reactInternalMemoizedMaskedChildContext;var d={},v;for(v in a)d[v]=t[v];return l&&(n=n.stateNode,n.__reactInternalMemoizedUnmaskedChildContext=t,n.__reactInternalMemoizedMaskedChildContext=d),d}function Er(n){return n=n.childContextTypes,n!=null}function Es(){Zn(Cr),Zn(cr)}function jm(n,t,a){if(cr.current!==yi)throw Error(o(168));Kn(cr,t),Kn(Cr,a)}function Bm(n,t,a){var l=n.stateNode;if(t=t.childContextTypes,typeof l.getChildContext!="function")return a;l=l.getChildContext();for(var d in l)if(!(d in t))throw Error(o(108,X(n)||"Unknown",d));return Z({},a,l)}function Ss(n){return n=(n=n.stateNode)&&n.__reactInternalMemoizedMergedChildContext||yi,Vi=cr.current,Kn(cr,n),Kn(Cr,Cr.current),!0}function zm(n,t,a){var l=n.stateNode;if(!l)throw Error(o(169));a?(n=Bm(n,t,Vi),l.__reactInternalMemoizedMergedChildContext=n,Zn(Cr),Zn(cr),Kn(cr,n)):Zn(Cr),Kn(Cr,a)}var Jo=null,Ts=!1,Md=!1;function Fm(n){Jo===null?Jo=[n]:Jo.push(n)}function Ey(n){Ts=!0,Fm(n)}function _i(){if(!Md&&Jo!==null){Md=!0;var n=0,t=bn;try{var a=Jo;for(bn=1;n<a.length;n++){var l=a[n];do l=l(!0);while(l!==null)}Jo=null,Ts=!1}catch(d){throw Jo!==null&&(Jo=Jo.slice(n+1)),Dt(qt,_i),d}finally{bn=t,Md=!1}}return null}var La=[],Ra=0,Is=null,Os=0,Qr=[],Jr=0,Ki=null,ei=1,ni="";function Gi(n,t){La[Ra++]=Os,La[Ra++]=Is,Is=n,Os=t}function Wm(n,t,a){Qr[Jr++]=ei,Qr[Jr++]=ni,Qr[Jr++]=Ki,Ki=n;var l=ei;n=ni;var d=32-Bt(l)-1;l&=~(1<<d),a+=1;var v=32-Bt(t)+d;if(30<v){var k=d-d%5;v=(l&(1<<k)-1).toString(32),l>>=k,d-=k,ei=1<<32-Bt(t)+d|a<<d|l,ni=v+n}else ei=1<<v|a<<d|l,ni=n}function Dd(n){n.return!==null&&(Gi(n,1),Wm(n,1,0))}function jd(n){for(;n===Is;)Is=La[--Ra],La[Ra]=null,Os=La[--Ra],La[Ra]=null;for(;n===Ki;)Ki=Qr[--Jr],Qr[Jr]=null,ni=Qr[--Jr],Qr[Jr]=null,ei=Qr[--Jr],Qr[Jr]=null}var $r=null,Hr=null,rt=!1,po=null;function $m(n,t){var a=ro(5,null,null,0);a.elementType="DELETED",a.stateNode=t,a.return=n,t=n.deletions,t===null?(n.deletions=[a],n.flags|=16):t.push(a)}function Hm(n,t){switch(n.tag){case 5:var a=n.type;return t=t.nodeType!==1||a.toLowerCase()!==t.nodeName.toLowerCase()?null:t,t!==null?(n.stateNode=t,$r=n,Hr=gi(t.firstChild),!0):!1;case 6:return t=n.pendingProps===""||t.nodeType!==3?null:t,t!==null?(n.stateNode=t,$r=n,Hr=null,!0):!1;case 13:return t=t.nodeType!==8?null:t,t!==null?(a=Ki!==null?{id:ei,overflow:ni}:null,n.memoizedState={dehydrated:t,treeContext:a,retryLane:1073741824},a=ro(18,null,null,0),a.stateNode=t,a.return=n,n.child=a,$r=n,Hr=null,!0):!1;default:return!1}}function Bd(n){return(n.mode&1)!==0&&(n.flags&128)===0}function zd(n){if(rt){var t=Hr;if(t){var a=t;if(!Hm(n,t)){if(Bd(n))throw Error(o(418));t=gi(a.nextSibling);var l=$r;t&&Hm(n,t)?$m(l,a):(n.flags=n.flags&-4097|2,rt=!1,$r=n)}}else{if(Bd(n))throw Error(o(418));n.flags=n.flags&-4097|2,rt=!1,$r=n}}}function Um(n){for(n=n.return;n!==null&&n.tag!==5&&n.tag!==3&&n.tag!==13;)n=n.return;$r=n}function Ns(n){if(n!==$r)return!1;if(!rt)return Um(n),rt=!0,!1;var t;if((t=n.tag!==3)&&!(t=n.tag!==5)&&(t=n.type,t=t!=="head"&&t!=="body"&&!Nd(n.type,n.memoizedProps)),t&&(t=Hr)){if(Bd(n))throw Vm(),Error(o(418));for(;t;)$m(n,t),t=gi(t.nextSibling)}if(Um(n),n.tag===13){if(n=n.memoizedState,n=n!==null?n.dehydrated:null,!n)throw Error(o(317));e:{for(n=n.nextSibling,t=0;n;){if(n.nodeType===8){var a=n.data;if(a==="/$"){if(t===0){Hr=gi(n.nextSibling);break e}t--}else a!=="$"&&a!=="$!"&&a!=="$?"||t++}n=n.nextSibling}Hr=null}}else Hr=$r?gi(n.stateNode.nextSibling):null;return!0}function Vm(){for(var n=Hr;n;)n=gi(n.nextSibling)}function Pa(){Hr=$r=null,rt=!1}function Fd(n){po===null?po=[n]:po.push(n)}var Sy=I.ReactCurrentBatchConfig;function Sl(n,t,a){if(n=a.ref,n!==null&&typeof n!="function"&&typeof n!="object"){if(a._owner){if(a=a._owner,a){if(a.tag!==1)throw Error(o(309));var l=a.stateNode}if(!l)throw Error(o(147,n));var d=l,v=""+n;return t!==null&&t.ref!==null&&typeof t.ref=="function"&&t.ref._stringRef===v?t.ref:(t=function(k){var D=d.refs;k===null?delete D[v]:D[v]=k},t._stringRef=v,t)}if(typeof n!="string")throw Error(o(284));if(!a._owner)throw Error(o(290,n))}return n}function As(n,t){throw n=Object.prototype.toString.call(t),Error(o(31,n==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":n))}function Km(n){var t=n._init;return t(n._payload)}function Gm(n){function t(ae,Y){if(n){var ce=ae.deletions;ce===null?(ae.deletions=[Y],ae.flags|=16):ce.push(Y)}}function a(ae,Y){if(!n)return null;for(;Y!==null;)t(ae,Y),Y=Y.sibling;return null}function l(ae,Y){for(ae=new Map;Y!==null;)Y.key!==null?ae.set(Y.key,Y):ae.set(Y.index,Y),Y=Y.sibling;return ae}function d(ae,Y){return ae=Ii(ae,Y),ae.index=0,ae.sibling=null,ae}function v(ae,Y,ce){return ae.index=ce,n?(ce=ae.alternate,ce!==null?(ce=ce.index,ce<Y?(ae.flags|=2,Y):ce):(ae.flags|=2,Y)):(ae.flags|=1048576,Y)}function k(ae){return n&&ae.alternate===null&&(ae.flags|=2),ae}function D(ae,Y,ce,ke){return Y===null||Y.tag!==6?(Y=Au(ce,ae.mode,ke),Y.return=ae,Y):(Y=d(Y,ce),Y.return=ae,Y)}function K(ae,Y,ce,ke){var We=ce.type;return We===Q?be(ae,Y,ce.props.children,ke,ce.key):Y!==null&&(Y.elementType===We||typeof We=="object"&&We!==null&&We.$$typeof===re&&Km(We)===Y.type)?(ke=d(Y,ce.props),ke.ref=Sl(ae,Y,ce),ke.return=ae,ke):(ke=nc(ce.type,ce.key,ce.props,null,ae.mode,ke),ke.ref=Sl(ae,Y,ce),ke.return=ae,ke)}function ue(ae,Y,ce,ke){return Y===null||Y.tag!==4||Y.stateNode.containerInfo!==ce.containerInfo||Y.stateNode.implementation!==ce.implementation?(Y=Lu(ce,ae.mode,ke),Y.return=ae,Y):(Y=d(Y,ce.children||[]),Y.return=ae,Y)}function be(ae,Y,ce,ke,We){return Y===null||Y.tag!==7?(Y=na(ce,ae.mode,ke,We),Y.return=ae,Y):(Y=d(Y,ce),Y.return=ae,Y)}function ye(ae,Y,ce){if(typeof Y=="string"&&Y!==""||typeof Y=="number")return Y=Au(""+Y,ae.mode,ce),Y.return=ae,Y;if(typeof Y=="object"&&Y!==null){switch(Y.$$typeof){case T:return ce=nc(Y.type,Y.key,Y.props,null,ae.mode,ce),ce.ref=Sl(ae,null,Y),ce.return=ae,ce;case j:return Y=Lu(Y,ae.mode,ce),Y.return=ae,Y;case re:var ke=Y._init;return ye(ae,ke(Y._payload),ce)}if(Me(Y)||$(Y))return Y=na(Y,ae.mode,ce,null),Y.return=ae,Y;As(ae,Y)}return null}function ge(ae,Y,ce,ke){var We=Y!==null?Y.key:null;if(typeof ce=="string"&&ce!==""||typeof ce=="number")return We!==null?null:D(ae,Y,""+ce,ke);if(typeof ce=="object"&&ce!==null){switch(ce.$$typeof){case T:return ce.key===We?K(ae,Y,ce,ke):null;case j:return ce.key===We?ue(ae,Y,ce,ke):null;case re:return We=ce._init,ge(ae,Y,We(ce._payload),ke)}if(Me(ce)||$(ce))return We!==null?null:be(ae,Y,ce,ke,null);As(ae,ce)}return null}function Ne(ae,Y,ce,ke,We){if(typeof ke=="string"&&ke!==""||typeof ke=="number")return ae=ae.get(ce)||null,D(Y,ae,""+ke,We);if(typeof ke=="object"&&ke!==null){switch(ke.$$typeof){case T:return ae=ae.get(ke.key===null?ce:ke.key)||null,K(Y,ae,ke,We);case j:return ae=ae.get(ke.key===null?ce:ke.key)||null,ue(Y,ae,ke,We);case re:var Ve=ke._init;return Ne(ae,Y,ce,Ve(ke._payload),We)}if(Me(ke)||$(ke))return ae=ae.get(ce)||null,be(Y,ae,ke,We,null);As(Y,ke)}return null}function De(ae,Y,ce,ke){for(var We=null,Ve=null,Ke=Y,Qe=Y=0,$t=null;Ke!==null&&Qe<ce.length;Qe++){Ke.index>Qe?($t=Ke,Ke=null):$t=Ke.sibling;var Tn=ge(ae,Ke,ce[Qe],ke);if(Tn===null){Ke===null&&(Ke=$t);break}n&&Ke&&Tn.alternate===null&&t(ae,Ke),Y=v(Tn,Y,Qe),Ve===null?We=Tn:Ve.sibling=Tn,Ve=Tn,Ke=$t}if(Qe===ce.length)return a(ae,Ke),rt&&Gi(ae,Qe),We;if(Ke===null){for(;Qe<ce.length;Qe++)Ke=ye(ae,ce[Qe],ke),Ke!==null&&(Y=v(Ke,Y,Qe),Ve===null?We=Ke:Ve.sibling=Ke,Ve=Ke);return rt&&Gi(ae,Qe),We}for(Ke=l(ae,Ke);Qe<ce.length;Qe++)$t=Ne(Ke,ae,Qe,ce[Qe],ke),$t!==null&&(n&&$t.alternate!==null&&Ke.delete($t.key===null?Qe:$t.key),Y=v($t,Y,Qe),Ve===null?We=$t:Ve.sibling=$t,Ve=$t);return n&&Ke.forEach(function(Oi){return t(ae,Oi)}),rt&&Gi(ae,Qe),We}function ze(ae,Y,ce,ke){var We=$(ce);if(typeof We!="function")throw Error(o(150));if(ce=We.call(ce),ce==null)throw Error(o(151));for(var Ve=We=null,Ke=Y,Qe=Y=0,$t=null,Tn=ce.next();Ke!==null&&!Tn.done;Qe++,Tn=ce.next()){Ke.index>Qe?($t=Ke,Ke=null):$t=Ke.sibling;var Oi=ge(ae,Ke,Tn.value,ke);if(Oi===null){Ke===null&&(Ke=$t);break}n&&Ke&&Oi.alternate===null&&t(ae,Ke),Y=v(Oi,Y,Qe),Ve===null?We=Oi:Ve.sibling=Oi,Ve=Oi,Ke=$t}if(Tn.done)return a(ae,Ke),rt&&Gi(ae,Qe),We;if(Ke===null){for(;!Tn.done;Qe++,Tn=ce.next())Tn=ye(ae,Tn.value,ke),Tn!==null&&(Y=v(Tn,Y,Qe),Ve===null?We=Tn:Ve.sibling=Tn,Ve=Tn);return rt&&Gi(ae,Qe),We}for(Ke=l(ae,Ke);!Tn.done;Qe++,Tn=ce.next())Tn=Ne(Ke,ae,Qe,Tn.value,ke),Tn!==null&&(n&&Tn.alternate!==null&&Ke.delete(Tn.key===null?Qe:Tn.key),Y=v(Tn,Y,Qe),Ve===null?We=Tn:Ve.sibling=Tn,Ve=Tn);return n&&Ke.forEach(function(i_){return t(ae,i_)}),rt&&Gi(ae,Qe),We}function xt(ae,Y,ce,ke){if(typeof ce=="object"&&ce!==null&&ce.type===Q&&ce.key===null&&(ce=ce.props.children),typeof ce=="object"&&ce!==null){switch(ce.$$typeof){case T:e:{for(var We=ce.key,Ve=Y;Ve!==null;){if(Ve.key===We){if(We=ce.type,We===Q){if(Ve.tag===7){a(ae,Ve.sibling),Y=d(Ve,ce.props.children),Y.return=ae,ae=Y;break e}}else if(Ve.elementType===We||typeof We=="object"&&We!==null&&We.$$typeof===re&&Km(We)===Ve.type){a(ae,Ve.sibling),Y=d(Ve,ce.props),Y.ref=Sl(ae,Ve,ce),Y.return=ae,ae=Y;break e}a(ae,Ve);break}else t(ae,Ve);Ve=Ve.sibling}ce.type===Q?(Y=na(ce.props.children,ae.mode,ke,ce.key),Y.return=ae,ae=Y):(ke=nc(ce.type,ce.key,ce.props,null,ae.mode,ke),ke.ref=Sl(ae,Y,ce),ke.return=ae,ae=ke)}return k(ae);case j:e:{for(Ve=ce.key;Y!==null;){if(Y.key===Ve)if(Y.tag===4&&Y.stateNode.containerInfo===ce.containerInfo&&Y.stateNode.implementation===ce.implementation){a(ae,Y.sibling),Y=d(Y,ce.children||[]),Y.return=ae,ae=Y;break e}else{a(ae,Y);break}else t(ae,Y);Y=Y.sibling}Y=Lu(ce,ae.mode,ke),Y.return=ae,ae=Y}return k(ae);case re:return Ve=ce._init,xt(ae,Y,Ve(ce._payload),ke)}if(Me(ce))return De(ae,Y,ce,ke);if($(ce))return ze(ae,Y,ce,ke);As(ae,ce)}return typeof ce=="string"&&ce!==""||typeof ce=="number"?(ce=""+ce,Y!==null&&Y.tag===6?(a(ae,Y.sibling),Y=d(Y,ce),Y.return=ae,ae=Y):(a(ae,Y),Y=Au(ce,ae.mode,ke),Y.return=ae,ae=Y),k(ae)):a(ae,Y)}return xt}var Ma=Gm(!0),qm=Gm(!1),Ls=bi(null),Rs=null,Da=null,Wd=null;function $d(){Wd=Da=Rs=null}function Hd(n){var t=Ls.current;Zn(Ls),n._currentValue=t}function Ud(n,t,a){for(;n!==null;){var l=n.alternate;if((n.childLanes&t)!==t?(n.childLanes|=t,l!==null&&(l.childLanes|=t)):l!==null&&(l.childLanes&t)!==t&&(l.childLanes|=t),n===a)break;n=n.return}}function ja(n,t){Rs=n,Wd=Da=null,n=n.dependencies,n!==null&&n.firstContext!==null&&((n.lanes&t)!==0&&(Sr=!0),n.firstContext=null)}function eo(n){var t=n._currentValue;if(Wd!==n)if(n={context:n,memoizedValue:t,next:null},Da===null){if(Rs===null)throw Error(o(308));Da=n,Rs.dependencies={lanes:0,firstContext:n}}else Da=Da.next=n;return t}var qi=null;function Vd(n){qi===null?qi=[n]:qi.push(n)}function Xm(n,t,a,l){var d=t.interleaved;return d===null?(a.next=a,Vd(t)):(a.next=d.next,d.next=a),t.interleaved=a,ti(n,l)}function ti(n,t){n.lanes|=t;var a=n.alternate;for(a!==null&&(a.lanes|=t),a=n,n=n.return;n!==null;)n.childLanes|=t,a=n.alternate,a!==null&&(a.childLanes|=t),a=n,n=n.return;return a.tag===3?a.stateNode:null}var xi=!1;function Kd(n){n.updateQueue={baseState:n.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function Ym(n,t){n=n.updateQueue,t.updateQueue===n&&(t.updateQueue={baseState:n.baseState,firstBaseUpdate:n.firstBaseUpdate,lastBaseUpdate:n.lastBaseUpdate,shared:n.shared,effects:n.effects})}function ri(n,t){return{eventTime:n,lane:t,tag:0,payload:null,callback:null,next:null}}function ki(n,t,a){var l=n.updateQueue;if(l===null)return null;if(l=l.shared,(En&2)!==0){var d=l.pending;return d===null?t.next=t:(t.next=d.next,d.next=t),l.pending=t,ti(n,a)}return d=l.interleaved,d===null?(t.next=t,Vd(l)):(t.next=d.next,d.next=t),l.interleaved=t,ti(n,a)}function Ps(n,t,a){if(t=t.updateQueue,t!==null&&(t=t.shared,(a&4194240)!==0)){var l=t.lanes;l&=n.pendingLanes,a|=l,t.lanes=a,So(n,a)}}function Zm(n,t){var a=n.updateQueue,l=n.alternate;if(l!==null&&(l=l.updateQueue,a===l)){var d=null,v=null;if(a=a.firstBaseUpdate,a!==null){do{var k={eventTime:a.eventTime,lane:a.lane,tag:a.tag,payload:a.payload,callback:a.callback,next:null};v===null?d=v=k:v=v.next=k,a=a.next}while(a!==null);v===null?d=v=t:v=v.next=t}else d=v=t;a={baseState:l.baseState,firstBaseUpdate:d,lastBaseUpdate:v,shared:l.shared,effects:l.effects},n.updateQueue=a;return}n=a.lastBaseUpdate,n===null?a.firstBaseUpdate=t:n.next=t,a.lastBaseUpdate=t}function Ms(n,t,a,l){var d=n.updateQueue;xi=!1;var v=d.firstBaseUpdate,k=d.lastBaseUpdate,D=d.shared.pending;if(D!==null){d.shared.pending=null;var K=D,ue=K.next;K.next=null,k===null?v=ue:k.next=ue,k=K;var be=n.alternate;be!==null&&(be=be.updateQueue,D=be.lastBaseUpdate,D!==k&&(D===null?be.firstBaseUpdate=ue:D.next=ue,be.lastBaseUpdate=K))}if(v!==null){var ye=d.baseState;k=0,be=ue=K=null,D=v;do{var ge=D.lane,Ne=D.eventTime;if((l&ge)===ge){be!==null&&(be=be.next={eventTime:Ne,lane:0,tag:D.tag,payload:D.payload,callback:D.callback,next:null});e:{var De=n,ze=D;switch(ge=t,Ne=a,ze.tag){case 1:if(De=ze.payload,typeof De=="function"){ye=De.call(Ne,ye,ge);break e}ye=De;break e;case 3:De.flags=De.flags&-65537|128;case 0:if(De=ze.payload,ge=typeof De=="function"?De.call(Ne,ye,ge):De,ge==null)break e;ye=Z({},ye,ge);break e;case 2:xi=!0}}D.callback!==null&&D.lane!==0&&(n.flags|=64,ge=d.effects,ge===null?d.effects=[D]:ge.push(D))}else Ne={eventTime:Ne,lane:ge,tag:D.tag,payload:D.payload,callback:D.callback,next:null},be===null?(ue=be=Ne,K=ye):be=be.next=Ne,k|=ge;if(D=D.next,D===null){if(D=d.shared.pending,D===null)break;ge=D,D=ge.next,ge.next=null,d.lastBaseUpdate=ge,d.shared.pending=null}}while(!0);if(be===null&&(K=ye),d.baseState=K,d.firstBaseUpdate=ue,d.lastBaseUpdate=be,t=d.shared.interleaved,t!==null){d=t;do k|=d.lane,d=d.next;while(d!==t)}else v===null&&(d.shared.lanes=0);Zi|=k,n.lanes=k,n.memoizedState=ye}}function Qm(n,t,a){if(n=t.effects,t.effects=null,n!==null)for(t=0;t<n.length;t++){var l=n[t],d=l.callback;if(d!==null){if(l.callback=null,l=a,typeof d!="function")throw Error(o(191,d));d.call(l)}}}var Tl={},No=bi(Tl),Il=bi(Tl),Ol=bi(Tl);function Xi(n){if(n===Tl)throw Error(o(174));return n}function Gd(n,t){switch(Kn(Ol,t),Kn(Il,n),Kn(No,Tl),n=t.nodeType,n){case 9:case 11:t=(t=t.documentElement)?t.namespaceURI:Oe(null,"");break;default:n=n===8?t.parentNode:t,t=n.namespaceURI||null,n=n.tagName,t=Oe(t,n)}Zn(No),Kn(No,t)}function Ba(){Zn(No),Zn(Il),Zn(Ol)}function Jm(n){Xi(Ol.current);var t=Xi(No.current),a=Oe(t,n.type);t!==a&&(Kn(Il,n),Kn(No,a))}function qd(n){Il.current===n&&(Zn(No),Zn(Il))}var ct=bi(0);function Ds(n){for(var t=n;t!==null;){if(t.tag===13){var a=t.memoizedState;if(a!==null&&(a=a.dehydrated,a===null||a.data==="$?"||a.data==="$!"))return t}else if(t.tag===19&&t.memoizedProps.revealOrder!==void 0){if((t.flags&128)!==0)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===n)break;for(;t.sibling===null;){if(t.return===null||t.return===n)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var Xd=[];function Yd(){for(var n=0;n<Xd.length;n++)Xd[n]._workInProgressVersionPrimary=null;Xd.length=0}var js=I.ReactCurrentDispatcher,Zd=I.ReactCurrentBatchConfig,Yi=0,dt=null,Rt=null,Ft=null,Bs=!1,Nl=!1,Al=0,Ty=0;function dr(){throw Error(o(321))}function Qd(n,t){if(t===null)return!1;for(var a=0;a<t.length&&a<n.length;a++)if(!fo(n[a],t[a]))return!1;return!0}function Jd(n,t,a,l,d,v){if(Yi=v,dt=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,js.current=n===null||n.memoizedState===null?Ay:Ly,n=a(l,d),Nl){v=0;do{if(Nl=!1,Al=0,25<=v)throw Error(o(301));v+=1,Ft=Rt=null,t.updateQueue=null,js.current=Ry,n=a(l,d)}while(Nl)}if(js.current=Ws,t=Rt!==null&&Rt.next!==null,Yi=0,Ft=Rt=dt=null,Bs=!1,t)throw Error(o(300));return n}function eu(){var n=Al!==0;return Al=0,n}function Ao(){var n={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Ft===null?dt.memoizedState=Ft=n:Ft=Ft.next=n,Ft}function no(){if(Rt===null){var n=dt.alternate;n=n!==null?n.memoizedState:null}else n=Rt.next;var t=Ft===null?dt.memoizedState:Ft.next;if(t!==null)Ft=t,Rt=n;else{if(n===null)throw Error(o(310));Rt=n,n={memoizedState:Rt.memoizedState,baseState:Rt.baseState,baseQueue:Rt.baseQueue,queue:Rt.queue,next:null},Ft===null?dt.memoizedState=Ft=n:Ft=Ft.next=n}return Ft}function Ll(n,t){return typeof t=="function"?t(n):t}function nu(n){var t=no(),a=t.queue;if(a===null)throw Error(o(311));a.lastRenderedReducer=n;var l=Rt,d=l.baseQueue,v=a.pending;if(v!==null){if(d!==null){var k=d.next;d.next=v.next,v.next=k}l.baseQueue=d=v,a.pending=null}if(d!==null){v=d.next,l=l.baseState;var D=k=null,K=null,ue=v;do{var be=ue.lane;if((Yi&be)===be)K!==null&&(K=K.next={lane:0,action:ue.action,hasEagerState:ue.hasEagerState,eagerState:ue.eagerState,next:null}),l=ue.hasEagerState?ue.eagerState:n(l,ue.action);else{var ye={lane:be,action:ue.action,hasEagerState:ue.hasEagerState,eagerState:ue.eagerState,next:null};K===null?(D=K=ye,k=l):K=K.next=ye,dt.lanes|=be,Zi|=be}ue=ue.next}while(ue!==null&&ue!==v);K===null?k=l:K.next=D,fo(l,t.memoizedState)||(Sr=!0),t.memoizedState=l,t.baseState=k,t.baseQueue=K,a.lastRenderedState=l}if(n=a.interleaved,n!==null){d=n;do v=d.lane,dt.lanes|=v,Zi|=v,d=d.next;while(d!==n)}else d===null&&(a.lanes=0);return[t.memoizedState,a.dispatch]}function tu(n){var t=no(),a=t.queue;if(a===null)throw Error(o(311));a.lastRenderedReducer=n;var l=a.dispatch,d=a.pending,v=t.memoizedState;if(d!==null){a.pending=null;var k=d=d.next;do v=n(v,k.action),k=k.next;while(k!==d);fo(v,t.memoizedState)||(Sr=!0),t.memoizedState=v,t.baseQueue===null&&(t.baseState=v),a.lastRenderedState=v}return[v,l]}function ev(){}function nv(n,t){var a=dt,l=no(),d=t(),v=!fo(l.memoizedState,d);if(v&&(l.memoizedState=d,Sr=!0),l=l.queue,ru(ov.bind(null,a,l,n),[n]),l.getSnapshot!==t||v||Ft!==null&&Ft.memoizedState.tag&1){if(a.flags|=2048,Rl(9,rv.bind(null,a,l,d,t),void 0,null),Wt===null)throw Error(o(349));(Yi&30)!==0||tv(a,t,d)}return d}function tv(n,t,a){n.flags|=16384,n={getSnapshot:t,value:a},t=dt.updateQueue,t===null?(t={lastEffect:null,stores:null},dt.updateQueue=t,t.stores=[n]):(a=t.stores,a===null?t.stores=[n]:a.push(n))}function rv(n,t,a,l){t.value=a,t.getSnapshot=l,iv(t)&&av(n)}function ov(n,t,a){return a(function(){iv(t)&&av(n)})}function iv(n){var t=n.getSnapshot;n=n.value;try{var a=t();return!fo(n,a)}catch{return!0}}function av(n){var t=ti(n,1);t!==null&&go(t,n,1,-1)}function lv(n){var t=Ao();return typeof n=="function"&&(n=n()),t.memoizedState=t.baseState=n,n={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:Ll,lastRenderedState:n},t.queue=n,n=n.dispatch=Ny.bind(null,dt,n),[t.memoizedState,n]}function Rl(n,t,a,l){return n={tag:n,create:t,destroy:a,deps:l,next:null},t=dt.updateQueue,t===null?(t={lastEffect:null,stores:null},dt.updateQueue=t,t.lastEffect=n.next=n):(a=t.lastEffect,a===null?t.lastEffect=n.next=n:(l=a.next,a.next=n,n.next=l,t.lastEffect=n)),n}function sv(){return no().memoizedState}function zs(n,t,a,l){var d=Ao();dt.flags|=n,d.memoizedState=Rl(1|t,a,void 0,l===void 0?null:l)}function Fs(n,t,a,l){var d=no();l=l===void 0?null:l;var v=void 0;if(Rt!==null){var k=Rt.memoizedState;if(v=k.destroy,l!==null&&Qd(l,k.deps)){d.memoizedState=Rl(t,a,v,l);return}}dt.flags|=n,d.memoizedState=Rl(1|t,a,v,l)}function cv(n,t){return zs(8390656,8,n,t)}function ru(n,t){return Fs(2048,8,n,t)}function dv(n,t){return Fs(4,2,n,t)}function uv(n,t){return Fs(4,4,n,t)}function fv(n,t){if(typeof t=="function")return n=n(),t(n),function(){t(null)};if(t!=null)return n=n(),t.current=n,function(){t.current=null}}function pv(n,t,a){return a=a!=null?a.concat([n]):null,Fs(4,4,fv.bind(null,t,n),a)}function ou(){}function mv(n,t){var a=no();t=t===void 0?null:t;var l=a.memoizedState;return l!==null&&t!==null&&Qd(t,l[1])?l[0]:(a.memoizedState=[n,t],n)}function vv(n,t){var a=no();t=t===void 0?null:t;var l=a.memoizedState;return l!==null&&t!==null&&Qd(t,l[1])?l[0]:(n=n(),a.memoizedState=[n,t],n)}function hv(n,t,a){return(Yi&21)===0?(n.baseState&&(n.baseState=!1,Sr=!0),n.memoizedState=a):(fo(a,t)||(a=Eo(),dt.lanes|=a,Zi|=a,n.baseState=!0),t)}function Iy(n,t){var a=bn;bn=a!==0&&4>a?a:4,n(!0);var l=Zd.transition;Zd.transition={};try{n(!1),t()}finally{bn=a,Zd.transition=l}}function gv(){return no().memoizedState}function Oy(n,t,a){var l=Si(n);if(a={lane:l,action:a,hasEagerState:!1,eagerState:null,next:null},bv(n))yv(t,a);else if(a=Xm(n,t,a,l),a!==null){var d=br();go(a,n,l,d),_v(a,t,l)}}function Ny(n,t,a){var l=Si(n),d={lane:l,action:a,hasEagerState:!1,eagerState:null,next:null};if(bv(n))yv(t,d);else{var v=n.alternate;if(n.lanes===0&&(v===null||v.lanes===0)&&(v=t.lastRenderedReducer,v!==null))try{var k=t.lastRenderedState,D=v(k,a);if(d.hasEagerState=!0,d.eagerState=D,fo(D,k)){var K=t.interleaved;K===null?(d.next=d,Vd(t)):(d.next=K.next,K.next=d),t.interleaved=d;return}}catch{}finally{}a=Xm(n,t,d,l),a!==null&&(d=br(),go(a,n,l,d),_v(a,t,l))}}function bv(n){var t=n.alternate;return n===dt||t!==null&&t===dt}function yv(n,t){Nl=Bs=!0;var a=n.pending;a===null?t.next=t:(t.next=a.next,a.next=t),n.pending=t}function _v(n,t,a){if((a&4194240)!==0){var l=t.lanes;l&=n.pendingLanes,a|=l,t.lanes=a,So(n,a)}}var Ws={readContext:eo,useCallback:dr,useContext:dr,useEffect:dr,useImperativeHandle:dr,useInsertionEffect:dr,useLayoutEffect:dr,useMemo:dr,useReducer:dr,useRef:dr,useState:dr,useDebugValue:dr,useDeferredValue:dr,useTransition:dr,useMutableSource:dr,useSyncExternalStore:dr,useId:dr,unstable_isNewReconciler:!1},Ay={readContext:eo,useCallback:function(n,t){return Ao().memoizedState=[n,t===void 0?null:t],n},useContext:eo,useEffect:cv,useImperativeHandle:function(n,t,a){return a=a!=null?a.concat([n]):null,zs(4194308,4,fv.bind(null,t,n),a)},useLayoutEffect:function(n,t){return zs(4194308,4,n,t)},useInsertionEffect:function(n,t){return zs(4,2,n,t)},useMemo:function(n,t){var a=Ao();return t=t===void 0?null:t,n=n(),a.memoizedState=[n,t],n},useReducer:function(n,t,a){var l=Ao();return t=a!==void 0?a(t):t,l.memoizedState=l.baseState=t,n={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:n,lastRenderedState:t},l.queue=n,n=n.dispatch=Oy.bind(null,dt,n),[l.memoizedState,n]},useRef:function(n){var t=Ao();return n={current:n},t.memoizedState=n},useState:lv,useDebugValue:ou,useDeferredValue:function(n){return Ao().memoizedState=n},useTransition:function(){var n=lv(!1),t=n[0];return n=Iy.bind(null,n[1]),Ao().memoizedState=n,[t,n]},useMutableSource:function(){},useSyncExternalStore:function(n,t,a){var l=dt,d=Ao();if(rt){if(a===void 0)throw Error(o(407));a=a()}else{if(a=t(),Wt===null)throw Error(o(349));(Yi&30)!==0||tv(l,t,a)}d.memoizedState=a;var v={value:a,getSnapshot:t};return d.queue=v,cv(ov.bind(null,l,v,n),[n]),l.flags|=2048,Rl(9,rv.bind(null,l,v,a,t),void 0,null),a},useId:function(){var n=Ao(),t=Wt.identifierPrefix;if(rt){var a=ni,l=ei;a=(l&~(1<<32-Bt(l)-1)).toString(32)+a,t=":"+t+"R"+a,a=Al++,0<a&&(t+="H"+a.toString(32)),t+=":"}else a=Ty++,t=":"+t+"r"+a.toString(32)+":";return n.memoizedState=t},unstable_isNewReconciler:!1},Ly={readContext:eo,useCallback:mv,useContext:eo,useEffect:ru,useImperativeHandle:pv,useInsertionEffect:dv,useLayoutEffect:uv,useMemo:vv,useReducer:nu,useRef:sv,useState:function(){return nu(Ll)},useDebugValue:ou,useDeferredValue:function(n){var t=no();return hv(t,Rt.memoizedState,n)},useTransition:function(){var n=nu(Ll)[0],t=no().memoizedState;return[n,t]},useMutableSource:ev,useSyncExternalStore:nv,useId:gv,unstable_isNewReconciler:!1},Ry={readContext:eo,useCallback:mv,useContext:eo,useEffect:ru,useImperativeHandle:pv,useInsertionEffect:dv,useLayoutEffect:uv,useMemo:vv,useReducer:tu,useRef:sv,useState:function(){return tu(Ll)},useDebugValue:ou,useDeferredValue:function(n){var t=no();return Rt===null?t.memoizedState=n:hv(t,Rt.memoizedState,n)},useTransition:function(){var n=tu(Ll)[0],t=no().memoizedState;return[n,t]},useMutableSource:ev,useSyncExternalStore:nv,useId:gv,unstable_isNewReconciler:!1};function mo(n,t){if(n&&n.defaultProps){t=Z({},t),n=n.defaultProps;for(var a in n)t[a]===void 0&&(t[a]=n[a]);return t}return t}function iu(n,t,a,l){t=n.memoizedState,a=a(l,t),a=a==null?t:Z({},t,a),n.memoizedState=a,n.lanes===0&&(n.updateQueue.baseState=a)}var $s={isMounted:function(n){return(n=n._reactInternals)?Dn(n)===n:!1},enqueueSetState:function(n,t,a){n=n._reactInternals;var l=br(),d=Si(n),v=ri(l,d);v.payload=t,a!=null&&(v.callback=a),t=ki(n,v,d),t!==null&&(go(t,n,d,l),Ps(t,n,d))},enqueueReplaceState:function(n,t,a){n=n._reactInternals;var l=br(),d=Si(n),v=ri(l,d);v.tag=1,v.payload=t,a!=null&&(v.callback=a),t=ki(n,v,d),t!==null&&(go(t,n,d,l),Ps(t,n,d))},enqueueForceUpdate:function(n,t){n=n._reactInternals;var a=br(),l=Si(n),d=ri(a,l);d.tag=2,t!=null&&(d.callback=t),t=ki(n,d,l),t!==null&&(go(t,n,l,a),Ps(t,n,l))}};function xv(n,t,a,l,d,v,k){return n=n.stateNode,typeof n.shouldComponentUpdate=="function"?n.shouldComponentUpdate(l,v,k):t.prototype&&t.prototype.isPureReactComponent?!yl(a,l)||!yl(d,v):!0}function kv(n,t,a){var l=!1,d=yi,v=t.contextType;return typeof v=="object"&&v!==null?v=eo(v):(d=Er(t)?Vi:cr.current,l=t.contextTypes,v=(l=l!=null)?Aa(n,d):yi),t=new t(a,v),n.memoizedState=t.state!==null&&t.state!==void 0?t.state:null,t.updater=$s,n.stateNode=t,t._reactInternals=n,l&&(n=n.stateNode,n.__reactInternalMemoizedUnmaskedChildContext=d,n.__reactInternalMemoizedMaskedChildContext=v),t}function wv(n,t,a,l){n=t.state,typeof t.componentWillReceiveProps=="function"&&t.componentWillReceiveProps(a,l),typeof t.UNSAFE_componentWillReceiveProps=="function"&&t.UNSAFE_componentWillReceiveProps(a,l),t.state!==n&&$s.enqueueReplaceState(t,t.state,null)}function au(n,t,a,l){var d=n.stateNode;d.props=a,d.state=n.memoizedState,d.refs={},Kd(n);var v=t.contextType;typeof v=="object"&&v!==null?d.context=eo(v):(v=Er(t)?Vi:cr.current,d.context=Aa(n,v)),d.state=n.memoizedState,v=t.getDerivedStateFromProps,typeof v=="function"&&(iu(n,t,v,a),d.state=n.memoizedState),typeof t.getDerivedStateFromProps=="function"||typeof d.getSnapshotBeforeUpdate=="function"||typeof d.UNSAFE_componentWillMount!="function"&&typeof d.componentWillMount!="function"||(t=d.state,typeof d.componentWillMount=="function"&&d.componentWillMount(),typeof d.UNSAFE_componentWillMount=="function"&&d.UNSAFE_componentWillMount(),t!==d.state&&$s.enqueueReplaceState(d,d.state,null),Ms(n,a,d,l),d.state=n.memoizedState),typeof d.componentDidMount=="function"&&(n.flags|=4194308)}function za(n,t){try{var a="",l=t;do a+=se(l),l=l.return;while(l);var d=a}catch(v){d=`
Error generating stack: `+v.message+`
`+v.stack}return{value:n,source:t,stack:d,digest:null}}function lu(n,t,a){return{value:n,source:null,stack:a??null,digest:t??null}}function su(n,t){try{console.error(t.value)}catch(a){setTimeout(function(){throw a})}}var Py=typeof WeakMap=="function"?WeakMap:Map;function Cv(n,t,a){a=ri(-1,a),a.tag=3,a.payload={element:null};var l=t.value;return a.callback=function(){Xs||(Xs=!0,wu=l),su(n,t)},a}function Ev(n,t,a){a=ri(-1,a),a.tag=3;var l=n.type.getDerivedStateFromError;if(typeof l=="function"){var d=t.value;a.payload=function(){return l(d)},a.callback=function(){su(n,t)}}var v=n.stateNode;return v!==null&&typeof v.componentDidCatch=="function"&&(a.callback=function(){su(n,t),typeof l!="function"&&(Ci===null?Ci=new Set([this]):Ci.add(this));var k=t.stack;this.componentDidCatch(t.value,{componentStack:k!==null?k:""})}),a}function Sv(n,t,a){var l=n.pingCache;if(l===null){l=n.pingCache=new Py;var d=new Set;l.set(t,d)}else d=l.get(t),d===void 0&&(d=new Set,l.set(t,d));d.has(a)||(d.add(a),n=qy.bind(null,n,t,a),t.then(n,n))}function Tv(n){do{var t;if((t=n.tag===13)&&(t=n.memoizedState,t=t!==null?t.dehydrated!==null:!0),t)return n;n=n.return}while(n!==null);return null}function Iv(n,t,a,l,d){return(n.mode&1)===0?(n===t?n.flags|=65536:(n.flags|=128,a.flags|=131072,a.flags&=-52805,a.tag===1&&(a.alternate===null?a.tag=17:(t=ri(-1,1),t.tag=2,ki(a,t,1))),a.lanes|=1),n):(n.flags|=65536,n.lanes=d,n)}var My=I.ReactCurrentOwner,Sr=!1;function gr(n,t,a,l){t.child=n===null?qm(t,null,a,l):Ma(t,n.child,a,l)}function Ov(n,t,a,l,d){a=a.render;var v=t.ref;return ja(t,d),l=Jd(n,t,a,l,v,d),a=eu(),n!==null&&!Sr?(t.updateQueue=n.updateQueue,t.flags&=-2053,n.lanes&=~d,oi(n,t,d)):(rt&&a&&Dd(t),t.flags|=1,gr(n,t,l,d),t.child)}function Nv(n,t,a,l,d){if(n===null){var v=a.type;return typeof v=="function"&&!Nu(v)&&v.defaultProps===void 0&&a.compare===null&&a.defaultProps===void 0?(t.tag=15,t.type=v,Av(n,t,v,l,d)):(n=nc(a.type,null,l,t,t.mode,d),n.ref=t.ref,n.return=t,t.child=n)}if(v=n.child,(n.lanes&d)===0){var k=v.memoizedProps;if(a=a.compare,a=a!==null?a:yl,a(k,l)&&n.ref===t.ref)return oi(n,t,d)}return t.flags|=1,n=Ii(v,l),n.ref=t.ref,n.return=t,t.child=n}function Av(n,t,a,l,d){if(n!==null){var v=n.memoizedProps;if(yl(v,l)&&n.ref===t.ref)if(Sr=!1,t.pendingProps=l=v,(n.lanes&d)!==0)(n.flags&131072)!==0&&(Sr=!0);else return t.lanes=n.lanes,oi(n,t,d)}return cu(n,t,a,l,d)}function Lv(n,t,a){var l=t.pendingProps,d=l.children,v=n!==null?n.memoizedState:null;if(l.mode==="hidden")if((t.mode&1)===0)t.memoizedState={baseLanes:0,cachePool:null,transitions:null},Kn(Wa,Ur),Ur|=a;else{if((a&1073741824)===0)return n=v!==null?v.baseLanes|a:a,t.lanes=t.childLanes=1073741824,t.memoizedState={baseLanes:n,cachePool:null,transitions:null},t.updateQueue=null,Kn(Wa,Ur),Ur|=n,null;t.memoizedState={baseLanes:0,cachePool:null,transitions:null},l=v!==null?v.baseLanes:a,Kn(Wa,Ur),Ur|=l}else v!==null?(l=v.baseLanes|a,t.memoizedState=null):l=a,Kn(Wa,Ur),Ur|=l;return gr(n,t,d,a),t.child}function Rv(n,t){var a=t.ref;(n===null&&a!==null||n!==null&&n.ref!==a)&&(t.flags|=512,t.flags|=2097152)}function cu(n,t,a,l,d){var v=Er(a)?Vi:cr.current;return v=Aa(t,v),ja(t,d),a=Jd(n,t,a,l,v,d),l=eu(),n!==null&&!Sr?(t.updateQueue=n.updateQueue,t.flags&=-2053,n.lanes&=~d,oi(n,t,d)):(rt&&l&&Dd(t),t.flags|=1,gr(n,t,a,d),t.child)}function Pv(n,t,a,l,d){if(Er(a)){var v=!0;Ss(t)}else v=!1;if(ja(t,d),t.stateNode===null)Us(n,t),kv(t,a,l),au(t,a,l,d),l=!0;else if(n===null){var k=t.stateNode,D=t.memoizedProps;k.props=D;var K=k.context,ue=a.contextType;typeof ue=="object"&&ue!==null?ue=eo(ue):(ue=Er(a)?Vi:cr.current,ue=Aa(t,ue));var be=a.getDerivedStateFromProps,ye=typeof be=="function"||typeof k.getSnapshotBeforeUpdate=="function";ye||typeof k.UNSAFE_componentWillReceiveProps!="function"&&typeof k.componentWillReceiveProps!="function"||(D!==l||K!==ue)&&wv(t,k,l,ue),xi=!1;var ge=t.memoizedState;k.state=ge,Ms(t,l,k,d),K=t.memoizedState,D!==l||ge!==K||Cr.current||xi?(typeof be=="function"&&(iu(t,a,be,l),K=t.memoizedState),(D=xi||xv(t,a,D,l,ge,K,ue))?(ye||typeof k.UNSAFE_componentWillMount!="function"&&typeof k.componentWillMount!="function"||(typeof k.componentWillMount=="function"&&k.componentWillMount(),typeof k.UNSAFE_componentWillMount=="function"&&k.UNSAFE_componentWillMount()),typeof k.componentDidMount=="function"&&(t.flags|=4194308)):(typeof k.componentDidMount=="function"&&(t.flags|=4194308),t.memoizedProps=l,t.memoizedState=K),k.props=l,k.state=K,k.context=ue,l=D):(typeof k.componentDidMount=="function"&&(t.flags|=4194308),l=!1)}else{k=t.stateNode,Ym(n,t),D=t.memoizedProps,ue=t.type===t.elementType?D:mo(t.type,D),k.props=ue,ye=t.pendingProps,ge=k.context,K=a.contextType,typeof K=="object"&&K!==null?K=eo(K):(K=Er(a)?Vi:cr.current,K=Aa(t,K));var Ne=a.getDerivedStateFromProps;(be=typeof Ne=="function"||typeof k.getSnapshotBeforeUpdate=="function")||typeof k.UNSAFE_componentWillReceiveProps!="function"&&typeof k.componentWillReceiveProps!="function"||(D!==ye||ge!==K)&&wv(t,k,l,K),xi=!1,ge=t.memoizedState,k.state=ge,Ms(t,l,k,d);var De=t.memoizedState;D!==ye||ge!==De||Cr.current||xi?(typeof Ne=="function"&&(iu(t,a,Ne,l),De=t.memoizedState),(ue=xi||xv(t,a,ue,l,ge,De,K)||!1)?(be||typeof k.UNSAFE_componentWillUpdate!="function"&&typeof k.componentWillUpdate!="function"||(typeof k.componentWillUpdate=="function"&&k.componentWillUpdate(l,De,K),typeof k.UNSAFE_componentWillUpdate=="function"&&k.UNSAFE_componentWillUpdate(l,De,K)),typeof k.componentDidUpdate=="function"&&(t.flags|=4),typeof k.getSnapshotBeforeUpdate=="function"&&(t.flags|=1024)):(typeof k.componentDidUpdate!="function"||D===n.memoizedProps&&ge===n.memoizedState||(t.flags|=4),typeof k.getSnapshotBeforeUpdate!="function"||D===n.memoizedProps&&ge===n.memoizedState||(t.flags|=1024),t.memoizedProps=l,t.memoizedState=De),k.props=l,k.state=De,k.context=K,l=ue):(typeof k.componentDidUpdate!="function"||D===n.memoizedProps&&ge===n.memoizedState||(t.flags|=4),typeof k.getSnapshotBeforeUpdate!="function"||D===n.memoizedProps&&ge===n.memoizedState||(t.flags|=1024),l=!1)}return du(n,t,a,l,v,d)}function du(n,t,a,l,d,v){Rv(n,t);var k=(t.flags&128)!==0;if(!l&&!k)return d&&zm(t,a,!1),oi(n,t,v);l=t.stateNode,My.current=t;var D=k&&typeof a.getDerivedStateFromError!="function"?null:l.render();return t.flags|=1,n!==null&&k?(t.child=Ma(t,n.child,null,v),t.child=Ma(t,null,D,v)):gr(n,t,D,v),t.memoizedState=l.state,d&&zm(t,a,!0),t.child}function Mv(n){var t=n.stateNode;t.pendingContext?jm(n,t.pendingContext,t.pendingContext!==t.context):t.context&&jm(n,t.context,!1),Gd(n,t.containerInfo)}function Dv(n,t,a,l,d){return Pa(),Fd(d),t.flags|=256,gr(n,t,a,l),t.child}var uu={dehydrated:null,treeContext:null,retryLane:0};function fu(n){return{baseLanes:n,cachePool:null,transitions:null}}function jv(n,t,a){var l=t.pendingProps,d=ct.current,v=!1,k=(t.flags&128)!==0,D;if((D=k)||(D=n!==null&&n.memoizedState===null?!1:(d&2)!==0),D?(v=!0,t.flags&=-129):(n===null||n.memoizedState!==null)&&(d|=1),Kn(ct,d&1),n===null)return zd(t),n=t.memoizedState,n!==null&&(n=n.dehydrated,n!==null)?((t.mode&1)===0?t.lanes=1:n.data==="$!"?t.lanes=8:t.lanes=1073741824,null):(k=l.children,n=l.fallback,v?(l=t.mode,v=t.child,k={mode:"hidden",children:k},(l&1)===0&&v!==null?(v.childLanes=0,v.pendingProps=k):v=tc(k,l,0,null),n=na(n,l,a,null),v.return=t,n.return=t,v.sibling=n,t.child=v,t.child.memoizedState=fu(a),t.memoizedState=uu,n):pu(t,k));if(d=n.memoizedState,d!==null&&(D=d.dehydrated,D!==null))return Dy(n,t,k,l,D,d,a);if(v){v=l.fallback,k=t.mode,d=n.child,D=d.sibling;var K={mode:"hidden",children:l.children};return(k&1)===0&&t.child!==d?(l=t.child,l.childLanes=0,l.pendingProps=K,t.deletions=null):(l=Ii(d,K),l.subtreeFlags=d.subtreeFlags&14680064),D!==null?v=Ii(D,v):(v=na(v,k,a,null),v.flags|=2),v.return=t,l.return=t,l.sibling=v,t.child=l,l=v,v=t.child,k=n.child.memoizedState,k=k===null?fu(a):{baseLanes:k.baseLanes|a,cachePool:null,transitions:k.transitions},v.memoizedState=k,v.childLanes=n.childLanes&~a,t.memoizedState=uu,l}return v=n.child,n=v.sibling,l=Ii(v,{mode:"visible",children:l.children}),(t.mode&1)===0&&(l.lanes=a),l.return=t,l.sibling=null,n!==null&&(a=t.deletions,a===null?(t.deletions=[n],t.flags|=16):a.push(n)),t.child=l,t.memoizedState=null,l}function pu(n,t){return t=tc({mode:"visible",children:t},n.mode,0,null),t.return=n,n.child=t}function Hs(n,t,a,l){return l!==null&&Fd(l),Ma(t,n.child,null,a),n=pu(t,t.pendingProps.children),n.flags|=2,t.memoizedState=null,n}function Dy(n,t,a,l,d,v,k){if(a)return t.flags&256?(t.flags&=-257,l=lu(Error(o(422))),Hs(n,t,k,l)):t.memoizedState!==null?(t.child=n.child,t.flags|=128,null):(v=l.fallback,d=t.mode,l=tc({mode:"visible",children:l.children},d,0,null),v=na(v,d,k,null),v.flags|=2,l.return=t,v.return=t,l.sibling=v,t.child=l,(t.mode&1)!==0&&Ma(t,n.child,null,k),t.child.memoizedState=fu(k),t.memoizedState=uu,v);if((t.mode&1)===0)return Hs(n,t,k,null);if(d.data==="$!"){if(l=d.nextSibling&&d.nextSibling.dataset,l)var D=l.dgst;return l=D,v=Error(o(419)),l=lu(v,l,void 0),Hs(n,t,k,l)}if(D=(k&n.childLanes)!==0,Sr||D){if(l=Wt,l!==null){switch(k&-k){case 4:d=2;break;case 16:d=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:d=32;break;case 536870912:d=268435456;break;default:d=0}d=(d&(l.suspendedLanes|k))!==0?0:d,d!==0&&d!==v.retryLane&&(v.retryLane=d,ti(n,d),go(l,n,d,-1))}return Ou(),l=lu(Error(o(421))),Hs(n,t,k,l)}return d.data==="$?"?(t.flags|=128,t.child=n.child,t=Xy.bind(null,n),d._reactRetry=t,null):(n=v.treeContext,Hr=gi(d.nextSibling),$r=t,rt=!0,po=null,n!==null&&(Qr[Jr++]=ei,Qr[Jr++]=ni,Qr[Jr++]=Ki,ei=n.id,ni=n.overflow,Ki=t),t=pu(t,l.children),t.flags|=4096,t)}function Bv(n,t,a){n.lanes|=t;var l=n.alternate;l!==null&&(l.lanes|=t),Ud(n.return,t,a)}function mu(n,t,a,l,d){var v=n.memoizedState;v===null?n.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:l,tail:a,tailMode:d}:(v.isBackwards=t,v.rendering=null,v.renderingStartTime=0,v.last=l,v.tail=a,v.tailMode=d)}function zv(n,t,a){var l=t.pendingProps,d=l.revealOrder,v=l.tail;if(gr(n,t,l.children,a),l=ct.current,(l&2)!==0)l=l&1|2,t.flags|=128;else{if(n!==null&&(n.flags&128)!==0)e:for(n=t.child;n!==null;){if(n.tag===13)n.memoizedState!==null&&Bv(n,a,t);else if(n.tag===19)Bv(n,a,t);else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===t)break e;for(;n.sibling===null;){if(n.return===null||n.return===t)break e;n=n.return}n.sibling.return=n.return,n=n.sibling}l&=1}if(Kn(ct,l),(t.mode&1)===0)t.memoizedState=null;else switch(d){case"forwards":for(a=t.child,d=null;a!==null;)n=a.alternate,n!==null&&Ds(n)===null&&(d=a),a=a.sibling;a=d,a===null?(d=t.child,t.child=null):(d=a.sibling,a.sibling=null),mu(t,!1,d,a,v);break;case"backwards":for(a=null,d=t.child,t.child=null;d!==null;){if(n=d.alternate,n!==null&&Ds(n)===null){t.child=d;break}n=d.sibling,d.sibling=a,a=d,d=n}mu(t,!0,a,null,v);break;case"together":mu(t,!1,null,null,void 0);break;default:t.memoizedState=null}return t.child}function Us(n,t){(t.mode&1)===0&&n!==null&&(n.alternate=null,t.alternate=null,t.flags|=2)}function oi(n,t,a){if(n!==null&&(t.dependencies=n.dependencies),Zi|=t.lanes,(a&t.childLanes)===0)return null;if(n!==null&&t.child!==n.child)throw Error(o(153));if(t.child!==null){for(n=t.child,a=Ii(n,n.pendingProps),t.child=a,a.return=t;n.sibling!==null;)n=n.sibling,a=a.sibling=Ii(n,n.pendingProps),a.return=t;a.sibling=null}return t.child}function jy(n,t,a){switch(t.tag){case 3:Mv(t),Pa();break;case 5:Jm(t);break;case 1:Er(t.type)&&Ss(t);break;case 4:Gd(t,t.stateNode.containerInfo);break;case 10:var l=t.type._context,d=t.memoizedProps.value;Kn(Ls,l._currentValue),l._currentValue=d;break;case 13:if(l=t.memoizedState,l!==null)return l.dehydrated!==null?(Kn(ct,ct.current&1),t.flags|=128,null):(a&t.child.childLanes)!==0?jv(n,t,a):(Kn(ct,ct.current&1),n=oi(n,t,a),n!==null?n.sibling:null);Kn(ct,ct.current&1);break;case 19:if(l=(a&t.childLanes)!==0,(n.flags&128)!==0){if(l)return zv(n,t,a);t.flags|=128}if(d=t.memoizedState,d!==null&&(d.rendering=null,d.tail=null,d.lastEffect=null),Kn(ct,ct.current),l)break;return null;case 22:case 23:return t.lanes=0,Lv(n,t,a)}return oi(n,t,a)}var Fv,vu,Wv,$v;Fv=function(n,t){for(var a=t.child;a!==null;){if(a.tag===5||a.tag===6)n.appendChild(a.stateNode);else if(a.tag!==4&&a.child!==null){a.child.return=a,a=a.child;continue}if(a===t)break;for(;a.sibling===null;){if(a.return===null||a.return===t)return;a=a.return}a.sibling.return=a.return,a=a.sibling}},vu=function(){},Wv=function(n,t,a,l){var d=n.memoizedProps;if(d!==l){n=t.stateNode,Xi(No.current);var v=null;switch(a){case"input":d=nn(n,d),l=nn(n,l),v=[];break;case"select":d=Z({},d,{value:void 0}),l=Z({},l,{value:void 0}),v=[];break;case"textarea":d=je(n,d),l=je(n,l),v=[];break;default:typeof d.onClick!="function"&&typeof l.onClick=="function"&&(n.onclick=ws)}wn(a,l);var k;a=null;for(ue in d)if(!l.hasOwnProperty(ue)&&d.hasOwnProperty(ue)&&d[ue]!=null)if(ue==="style"){var D=d[ue];for(k in D)D.hasOwnProperty(k)&&(a||(a={}),a[k]="")}else ue!=="dangerouslySetInnerHTML"&&ue!=="children"&&ue!=="suppressContentEditableWarning"&&ue!=="suppressHydrationWarning"&&ue!=="autoFocus"&&(s.hasOwnProperty(ue)?v||(v=[]):(v=v||[]).push(ue,null));for(ue in l){var K=l[ue];if(D=d!=null?d[ue]:void 0,l.hasOwnProperty(ue)&&K!==D&&(K!=null||D!=null))if(ue==="style")if(D){for(k in D)!D.hasOwnProperty(k)||K&&K.hasOwnProperty(k)||(a||(a={}),a[k]="");for(k in K)K.hasOwnProperty(k)&&D[k]!==K[k]&&(a||(a={}),a[k]=K[k])}else a||(v||(v=[]),v.push(ue,a)),a=K;else ue==="dangerouslySetInnerHTML"?(K=K?K.__html:void 0,D=D?D.__html:void 0,K!=null&&D!==K&&(v=v||[]).push(ue,K)):ue==="children"?typeof K!="string"&&typeof K!="number"||(v=v||[]).push(ue,""+K):ue!=="suppressContentEditableWarning"&&ue!=="suppressHydrationWarning"&&(s.hasOwnProperty(ue)?(K!=null&&ue==="onScroll"&&Yn("scroll",n),v||D===K||(v=[])):(v=v||[]).push(ue,K))}a&&(v=v||[]).push("style",a);var ue=v;(t.updateQueue=ue)&&(t.flags|=4)}},$v=function(n,t,a,l){a!==l&&(t.flags|=4)};function Pl(n,t){if(!rt)switch(n.tailMode){case"hidden":t=n.tail;for(var a=null;t!==null;)t.alternate!==null&&(a=t),t=t.sibling;a===null?n.tail=null:a.sibling=null;break;case"collapsed":a=n.tail;for(var l=null;a!==null;)a.alternate!==null&&(l=a),a=a.sibling;l===null?t||n.tail===null?n.tail=null:n.tail.sibling=null:l.sibling=null}}function ur(n){var t=n.alternate!==null&&n.alternate.child===n.child,a=0,l=0;if(t)for(var d=n.child;d!==null;)a|=d.lanes|d.childLanes,l|=d.subtreeFlags&14680064,l|=d.flags&14680064,d.return=n,d=d.sibling;else for(d=n.child;d!==null;)a|=d.lanes|d.childLanes,l|=d.subtreeFlags,l|=d.flags,d.return=n,d=d.sibling;return n.subtreeFlags|=l,n.childLanes=a,t}function By(n,t,a){var l=t.pendingProps;switch(jd(t),t.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return ur(t),null;case 1:return Er(t.type)&&Es(),ur(t),null;case 3:return l=t.stateNode,Ba(),Zn(Cr),Zn(cr),Yd(),l.pendingContext&&(l.context=l.pendingContext,l.pendingContext=null),(n===null||n.child===null)&&(Ns(t)?t.flags|=4:n===null||n.memoizedState.isDehydrated&&(t.flags&256)===0||(t.flags|=1024,po!==null&&(Su(po),po=null))),vu(n,t),ur(t),null;case 5:qd(t);var d=Xi(Ol.current);if(a=t.type,n!==null&&t.stateNode!=null)Wv(n,t,a,l,d),n.ref!==t.ref&&(t.flags|=512,t.flags|=2097152);else{if(!l){if(t.stateNode===null)throw Error(o(166));return ur(t),null}if(n=Xi(No.current),Ns(t)){l=t.stateNode,a=t.type;var v=t.memoizedProps;switch(l[Oo]=t,l[Cl]=v,n=(t.mode&1)!==0,a){case"dialog":Yn("cancel",l),Yn("close",l);break;case"iframe":case"object":case"embed":Yn("load",l);break;case"video":case"audio":for(d=0;d<xl.length;d++)Yn(xl[d],l);break;case"source":Yn("error",l);break;case"img":case"image":case"link":Yn("error",l),Yn("load",l);break;case"details":Yn("toggle",l);break;case"input":qe(l,v),Yn("invalid",l);break;case"select":l._wrapperState={wasMultiple:!!v.multiple},Yn("invalid",l);break;case"textarea":Fe(l,v),Yn("invalid",l)}wn(a,v),d=null;for(var k in v)if(v.hasOwnProperty(k)){var D=v[k];k==="children"?typeof D=="string"?l.textContent!==D&&(v.suppressHydrationWarning!==!0&&ks(l.textContent,D,n),d=["children",D]):typeof D=="number"&&l.textContent!==""+D&&(v.suppressHydrationWarning!==!0&&ks(l.textContent,D,n),d=["children",""+D]):s.hasOwnProperty(k)&&D!=null&&k==="onScroll"&&Yn("scroll",l)}switch(a){case"input":Te(l),dn(l,v,!0);break;case"textarea":Te(l),un(l);break;case"select":case"option":break;default:typeof v.onClick=="function"&&(l.onclick=ws)}l=d,t.updateQueue=l,l!==null&&(t.flags|=4)}else{k=d.nodeType===9?d:d.ownerDocument,n==="http://www.w3.org/1999/xhtml"&&(n=fn(a)),n==="http://www.w3.org/1999/xhtml"?a==="script"?(n=k.createElement("div"),n.innerHTML="<script><\/script>",n=n.removeChild(n.firstChild)):typeof l.is=="string"?n=k.createElement(a,{is:l.is}):(n=k.createElement(a),a==="select"&&(k=n,l.multiple?k.multiple=!0:l.size&&(k.size=l.size))):n=k.createElementNS(n,a),n[Oo]=t,n[Cl]=l,Fv(n,t,!1,!1),t.stateNode=n;e:{switch(k=at(a,l),a){case"dialog":Yn("cancel",n),Yn("close",n),d=l;break;case"iframe":case"object":case"embed":Yn("load",n),d=l;break;case"video":case"audio":for(d=0;d<xl.length;d++)Yn(xl[d],n);d=l;break;case"source":Yn("error",n),d=l;break;case"img":case"image":case"link":Yn("error",n),Yn("load",n),d=l;break;case"details":Yn("toggle",n),d=l;break;case"input":qe(n,l),d=nn(n,l),Yn("invalid",n);break;case"option":d=l;break;case"select":n._wrapperState={wasMultiple:!!l.multiple},d=Z({},l,{value:void 0}),Yn("invalid",n);break;case"textarea":Fe(n,l),d=je(n,l),Yn("invalid",n);break;default:d=l}wn(a,d),D=d;for(v in D)if(D.hasOwnProperty(v)){var K=D[v];v==="style"?it(n,K):v==="dangerouslySetInnerHTML"?(K=K?K.__html:void 0,K!=null&&ln(n,K)):v==="children"?typeof K=="string"?(a!=="textarea"||K!=="")&&kn(n,K):typeof K=="number"&&kn(n,""+K):v!=="suppressContentEditableWarning"&&v!=="suppressHydrationWarning"&&v!=="autoFocus"&&(s.hasOwnProperty(v)?K!=null&&v==="onScroll"&&Yn("scroll",n):K!=null&&P(n,v,K,k))}switch(a){case"input":Te(n),dn(n,l,!1);break;case"textarea":Te(n),un(n);break;case"option":l.value!=null&&n.setAttribute("value",""+me(l.value));break;case"select":n.multiple=!!l.multiple,v=l.value,v!=null?we(n,!!l.multiple,v,!1):l.defaultValue!=null&&we(n,!!l.multiple,l.defaultValue,!0);break;default:typeof d.onClick=="function"&&(n.onclick=ws)}switch(a){case"button":case"input":case"select":case"textarea":l=!!l.autoFocus;break e;case"img":l=!0;break e;default:l=!1}}l&&(t.flags|=4)}t.ref!==null&&(t.flags|=512,t.flags|=2097152)}return ur(t),null;case 6:if(n&&t.stateNode!=null)$v(n,t,n.memoizedProps,l);else{if(typeof l!="string"&&t.stateNode===null)throw Error(o(166));if(a=Xi(Ol.current),Xi(No.current),Ns(t)){if(l=t.stateNode,a=t.memoizedProps,l[Oo]=t,(v=l.nodeValue!==a)&&(n=$r,n!==null))switch(n.tag){case 3:ks(l.nodeValue,a,(n.mode&1)!==0);break;case 5:n.memoizedProps.suppressHydrationWarning!==!0&&ks(l.nodeValue,a,(n.mode&1)!==0)}v&&(t.flags|=4)}else l=(a.nodeType===9?a:a.ownerDocument).createTextNode(l),l[Oo]=t,t.stateNode=l}return ur(t),null;case 13:if(Zn(ct),l=t.memoizedState,n===null||n.memoizedState!==null&&n.memoizedState.dehydrated!==null){if(rt&&Hr!==null&&(t.mode&1)!==0&&(t.flags&128)===0)Vm(),Pa(),t.flags|=98560,v=!1;else if(v=Ns(t),l!==null&&l.dehydrated!==null){if(n===null){if(!v)throw Error(o(318));if(v=t.memoizedState,v=v!==null?v.dehydrated:null,!v)throw Error(o(317));v[Oo]=t}else Pa(),(t.flags&128)===0&&(t.memoizedState=null),t.flags|=4;ur(t),v=!1}else po!==null&&(Su(po),po=null),v=!0;if(!v)return t.flags&65536?t:null}return(t.flags&128)!==0?(t.lanes=a,t):(l=l!==null,l!==(n!==null&&n.memoizedState!==null)&&l&&(t.child.flags|=8192,(t.mode&1)!==0&&(n===null||(ct.current&1)!==0?Pt===0&&(Pt=3):Ou())),t.updateQueue!==null&&(t.flags|=4),ur(t),null);case 4:return Ba(),vu(n,t),n===null&&kl(t.stateNode.containerInfo),ur(t),null;case 10:return Hd(t.type._context),ur(t),null;case 17:return Er(t.type)&&Es(),ur(t),null;case 19:if(Zn(ct),v=t.memoizedState,v===null)return ur(t),null;if(l=(t.flags&128)!==0,k=v.rendering,k===null)if(l)Pl(v,!1);else{if(Pt!==0||n!==null&&(n.flags&128)!==0)for(n=t.child;n!==null;){if(k=Ds(n),k!==null){for(t.flags|=128,Pl(v,!1),l=k.updateQueue,l!==null&&(t.updateQueue=l,t.flags|=4),t.subtreeFlags=0,l=a,a=t.child;a!==null;)v=a,n=l,v.flags&=14680066,k=v.alternate,k===null?(v.childLanes=0,v.lanes=n,v.child=null,v.subtreeFlags=0,v.memoizedProps=null,v.memoizedState=null,v.updateQueue=null,v.dependencies=null,v.stateNode=null):(v.childLanes=k.childLanes,v.lanes=k.lanes,v.child=k.child,v.subtreeFlags=0,v.deletions=null,v.memoizedProps=k.memoizedProps,v.memoizedState=k.memoizedState,v.updateQueue=k.updateQueue,v.type=k.type,n=k.dependencies,v.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),a=a.sibling;return Kn(ct,ct.current&1|2),t.child}n=n.sibling}v.tail!==null&&Ue()>$a&&(t.flags|=128,l=!0,Pl(v,!1),t.lanes=4194304)}else{if(!l)if(n=Ds(k),n!==null){if(t.flags|=128,l=!0,a=n.updateQueue,a!==null&&(t.updateQueue=a,t.flags|=4),Pl(v,!0),v.tail===null&&v.tailMode==="hidden"&&!k.alternate&&!rt)return ur(t),null}else 2*Ue()-v.renderingStartTime>$a&&a!==1073741824&&(t.flags|=128,l=!0,Pl(v,!1),t.lanes=4194304);v.isBackwards?(k.sibling=t.child,t.child=k):(a=v.last,a!==null?a.sibling=k:t.child=k,v.last=k)}return v.tail!==null?(t=v.tail,v.rendering=t,v.tail=t.sibling,v.renderingStartTime=Ue(),t.sibling=null,a=ct.current,Kn(ct,l?a&1|2:a&1),t):(ur(t),null);case 22:case 23:return Iu(),l=t.memoizedState!==null,n!==null&&n.memoizedState!==null!==l&&(t.flags|=8192),l&&(t.mode&1)!==0?(Ur&1073741824)!==0&&(ur(t),t.subtreeFlags&6&&(t.flags|=8192)):ur(t),null;case 24:return null;case 25:return null}throw Error(o(156,t.tag))}function zy(n,t){switch(jd(t),t.tag){case 1:return Er(t.type)&&Es(),n=t.flags,n&65536?(t.flags=n&-65537|128,t):null;case 3:return Ba(),Zn(Cr),Zn(cr),Yd(),n=t.flags,(n&65536)!==0&&(n&128)===0?(t.flags=n&-65537|128,t):null;case 5:return qd(t),null;case 13:if(Zn(ct),n=t.memoizedState,n!==null&&n.dehydrated!==null){if(t.alternate===null)throw Error(o(340));Pa()}return n=t.flags,n&65536?(t.flags=n&-65537|128,t):null;case 19:return Zn(ct),null;case 4:return Ba(),null;case 10:return Hd(t.type._context),null;case 22:case 23:return Iu(),null;case 24:return null;default:return null}}var Vs=!1,fr=!1,Fy=typeof WeakSet=="function"?WeakSet:Set,Re=null;function Fa(n,t){var a=n.ref;if(a!==null)if(typeof a=="function")try{a(null)}catch(l){vt(n,t,l)}else a.current=null}function hu(n,t,a){try{a()}catch(l){vt(n,t,l)}}var Hv=!1;function Wy(n,t){if(Id=yn,n=xm(),_d(n)){if("selectionStart"in n)var a={start:n.selectionStart,end:n.selectionEnd};else e:{a=(a=n.ownerDocument)&&a.defaultView||window;var l=a.getSelection&&a.getSelection();if(l&&l.rangeCount!==0){a=l.anchorNode;var d=l.anchorOffset,v=l.focusNode;l=l.focusOffset;try{a.nodeType,v.nodeType}catch{a=null;break e}var k=0,D=-1,K=-1,ue=0,be=0,ye=n,ge=null;n:for(;;){for(var Ne;ye!==a||d!==0&&ye.nodeType!==3||(D=k+d),ye!==v||l!==0&&ye.nodeType!==3||(K=k+l),ye.nodeType===3&&(k+=ye.nodeValue.length),(Ne=ye.firstChild)!==null;)ge=ye,ye=Ne;for(;;){if(ye===n)break n;if(ge===a&&++ue===d&&(D=k),ge===v&&++be===l&&(K=k),(Ne=ye.nextSibling)!==null)break;ye=ge,ge=ye.parentNode}ye=Ne}a=D===-1||K===-1?null:{start:D,end:K}}else a=null}a=a||{start:0,end:0}}else a=null;for(Od={focusedElem:n,selectionRange:a},yn=!1,Re=t;Re!==null;)if(t=Re,n=t.child,(t.subtreeFlags&1028)!==0&&n!==null)n.return=t,Re=n;else for(;Re!==null;){t=Re;try{var De=t.alternate;if((t.flags&1024)!==0)switch(t.tag){case 0:case 11:case 15:break;case 1:if(De!==null){var ze=De.memoizedProps,xt=De.memoizedState,ae=t.stateNode,Y=ae.getSnapshotBeforeUpdate(t.elementType===t.type?ze:mo(t.type,ze),xt);ae.__reactInternalSnapshotBeforeUpdate=Y}break;case 3:var ce=t.stateNode.containerInfo;ce.nodeType===1?ce.textContent="":ce.nodeType===9&&ce.documentElement&&ce.removeChild(ce.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(o(163))}}catch(ke){vt(t,t.return,ke)}if(n=t.sibling,n!==null){n.return=t.return,Re=n;break}Re=t.return}return De=Hv,Hv=!1,De}function Ml(n,t,a){var l=t.updateQueue;if(l=l!==null?l.lastEffect:null,l!==null){var d=l=l.next;do{if((d.tag&n)===n){var v=d.destroy;d.destroy=void 0,v!==void 0&&hu(t,a,v)}d=d.next}while(d!==l)}}function Ks(n,t){if(t=t.updateQueue,t=t!==null?t.lastEffect:null,t!==null){var a=t=t.next;do{if((a.tag&n)===n){var l=a.create;a.destroy=l()}a=a.next}while(a!==t)}}function gu(n){var t=n.ref;if(t!==null){var a=n.stateNode;switch(n.tag){case 5:n=a;break;default:n=a}typeof t=="function"?t(n):t.current=n}}function Uv(n){var t=n.alternate;t!==null&&(n.alternate=null,Uv(t)),n.child=null,n.deletions=null,n.sibling=null,n.tag===5&&(t=n.stateNode,t!==null&&(delete t[Oo],delete t[Cl],delete t[Rd],delete t[wy],delete t[Cy])),n.stateNode=null,n.return=null,n.dependencies=null,n.memoizedProps=null,n.memoizedState=null,n.pendingProps=null,n.stateNode=null,n.updateQueue=null}function Vv(n){return n.tag===5||n.tag===3||n.tag===4}function Kv(n){e:for(;;){for(;n.sibling===null;){if(n.return===null||Vv(n.return))return null;n=n.return}for(n.sibling.return=n.return,n=n.sibling;n.tag!==5&&n.tag!==6&&n.tag!==18;){if(n.flags&2||n.child===null||n.tag===4)continue e;n.child.return=n,n=n.child}if(!(n.flags&2))return n.stateNode}}function bu(n,t,a){var l=n.tag;if(l===5||l===6)n=n.stateNode,t?a.nodeType===8?a.parentNode.insertBefore(n,t):a.insertBefore(n,t):(a.nodeType===8?(t=a.parentNode,t.insertBefore(n,a)):(t=a,t.appendChild(n)),a=a._reactRootContainer,a!=null||t.onclick!==null||(t.onclick=ws));else if(l!==4&&(n=n.child,n!==null))for(bu(n,t,a),n=n.sibling;n!==null;)bu(n,t,a),n=n.sibling}function yu(n,t,a){var l=n.tag;if(l===5||l===6)n=n.stateNode,t?a.insertBefore(n,t):a.appendChild(n);else if(l!==4&&(n=n.child,n!==null))for(yu(n,t,a),n=n.sibling;n!==null;)yu(n,t,a),n=n.sibling}var Qt=null,vo=!1;function wi(n,t,a){for(a=a.child;a!==null;)Gv(n,t,a),a=a.sibling}function Gv(n,t,a){if(sn&&typeof sn.onCommitFiberUnmount=="function")try{sn.onCommitFiberUnmount(lr,a)}catch{}switch(a.tag){case 5:fr||Fa(a,t);case 6:var l=Qt,d=vo;Qt=null,wi(n,t,a),Qt=l,vo=d,Qt!==null&&(vo?(n=Qt,a=a.stateNode,n.nodeType===8?n.parentNode.removeChild(a):n.removeChild(a)):Qt.removeChild(a.stateNode));break;case 18:Qt!==null&&(vo?(n=Qt,a=a.stateNode,n.nodeType===8?Ld(n.parentNode,a):n.nodeType===1&&Ld(n,a),Ce(n)):Ld(Qt,a.stateNode));break;case 4:l=Qt,d=vo,Qt=a.stateNode.containerInfo,vo=!0,wi(n,t,a),Qt=l,vo=d;break;case 0:case 11:case 14:case 15:if(!fr&&(l=a.updateQueue,l!==null&&(l=l.lastEffect,l!==null))){d=l=l.next;do{var v=d,k=v.destroy;v=v.tag,k!==void 0&&((v&2)!==0||(v&4)!==0)&&hu(a,t,k),d=d.next}while(d!==l)}wi(n,t,a);break;case 1:if(!fr&&(Fa(a,t),l=a.stateNode,typeof l.componentWillUnmount=="function"))try{l.props=a.memoizedProps,l.state=a.memoizedState,l.componentWillUnmount()}catch(D){vt(a,t,D)}wi(n,t,a);break;case 21:wi(n,t,a);break;case 22:a.mode&1?(fr=(l=fr)||a.memoizedState!==null,wi(n,t,a),fr=l):wi(n,t,a);break;default:wi(n,t,a)}}function qv(n){var t=n.updateQueue;if(t!==null){n.updateQueue=null;var a=n.stateNode;a===null&&(a=n.stateNode=new Fy),t.forEach(function(l){var d=Yy.bind(null,n,l);a.has(l)||(a.add(l),l.then(d,d))})}}function ho(n,t){var a=t.deletions;if(a!==null)for(var l=0;l<a.length;l++){var d=a[l];try{var v=n,k=t,D=k;e:for(;D!==null;){switch(D.tag){case 5:Qt=D.stateNode,vo=!1;break e;case 3:Qt=D.stateNode.containerInfo,vo=!0;break e;case 4:Qt=D.stateNode.containerInfo,vo=!0;break e}D=D.return}if(Qt===null)throw Error(o(160));Gv(v,k,d),Qt=null,vo=!1;var K=d.alternate;K!==null&&(K.return=null),d.return=null}catch(ue){vt(d,t,ue)}}if(t.subtreeFlags&12854)for(t=t.child;t!==null;)Xv(t,n),t=t.sibling}function Xv(n,t){var a=n.alternate,l=n.flags;switch(n.tag){case 0:case 11:case 14:case 15:if(ho(t,n),Lo(n),l&4){try{Ml(3,n,n.return),Ks(3,n)}catch(ze){vt(n,n.return,ze)}try{Ml(5,n,n.return)}catch(ze){vt(n,n.return,ze)}}break;case 1:ho(t,n),Lo(n),l&512&&a!==null&&Fa(a,a.return);break;case 5:if(ho(t,n),Lo(n),l&512&&a!==null&&Fa(a,a.return),n.flags&32){var d=n.stateNode;try{kn(d,"")}catch(ze){vt(n,n.return,ze)}}if(l&4&&(d=n.stateNode,d!=null)){var v=n.memoizedProps,k=a!==null?a.memoizedProps:v,D=n.type,K=n.updateQueue;if(n.updateQueue=null,K!==null)try{D==="input"&&v.type==="radio"&&v.name!=null&&on(d,v),at(D,k);var ue=at(D,v);for(k=0;k<K.length;k+=2){var be=K[k],ye=K[k+1];be==="style"?it(d,ye):be==="dangerouslySetInnerHTML"?ln(d,ye):be==="children"?kn(d,ye):P(d,be,ye,ue)}switch(D){case"input":Xe(d,v);break;case"textarea":Ze(d,v);break;case"select":var ge=d._wrapperState.wasMultiple;d._wrapperState.wasMultiple=!!v.multiple;var Ne=v.value;Ne!=null?we(d,!!v.multiple,Ne,!1):ge!==!!v.multiple&&(v.defaultValue!=null?we(d,!!v.multiple,v.defaultValue,!0):we(d,!!v.multiple,v.multiple?[]:"",!1))}d[Cl]=v}catch(ze){vt(n,n.return,ze)}}break;case 6:if(ho(t,n),Lo(n),l&4){if(n.stateNode===null)throw Error(o(162));d=n.stateNode,v=n.memoizedProps;try{d.nodeValue=v}catch(ze){vt(n,n.return,ze)}}break;case 3:if(ho(t,n),Lo(n),l&4&&a!==null&&a.memoizedState.isDehydrated)try{Ce(t.containerInfo)}catch(ze){vt(n,n.return,ze)}break;case 4:ho(t,n),Lo(n);break;case 13:ho(t,n),Lo(n),d=n.child,d.flags&8192&&(v=d.memoizedState!==null,d.stateNode.isHidden=v,!v||d.alternate!==null&&d.alternate.memoizedState!==null||(ku=Ue())),l&4&&qv(n);break;case 22:if(be=a!==null&&a.memoizedState!==null,n.mode&1?(fr=(ue=fr)||be,ho(t,n),fr=ue):ho(t,n),Lo(n),l&8192){if(ue=n.memoizedState!==null,(n.stateNode.isHidden=ue)&&!be&&(n.mode&1)!==0)for(Re=n,be=n.child;be!==null;){for(ye=Re=be;Re!==null;){switch(ge=Re,Ne=ge.child,ge.tag){case 0:case 11:case 14:case 15:Ml(4,ge,ge.return);break;case 1:Fa(ge,ge.return);var De=ge.stateNode;if(typeof De.componentWillUnmount=="function"){l=ge,a=ge.return;try{t=l,De.props=t.memoizedProps,De.state=t.memoizedState,De.componentWillUnmount()}catch(ze){vt(l,a,ze)}}break;case 5:Fa(ge,ge.return);break;case 22:if(ge.memoizedState!==null){Qv(ye);continue}}Ne!==null?(Ne.return=ge,Re=Ne):Qv(ye)}be=be.sibling}e:for(be=null,ye=n;;){if(ye.tag===5){if(be===null){be=ye;try{d=ye.stateNode,ue?(v=d.style,typeof v.setProperty=="function"?v.setProperty("display","none","important"):v.display="none"):(D=ye.stateNode,K=ye.memoizedProps.style,k=K!=null&&K.hasOwnProperty("display")?K.display:null,D.style.display=On("display",k))}catch(ze){vt(n,n.return,ze)}}}else if(ye.tag===6){if(be===null)try{ye.stateNode.nodeValue=ue?"":ye.memoizedProps}catch(ze){vt(n,n.return,ze)}}else if((ye.tag!==22&&ye.tag!==23||ye.memoizedState===null||ye===n)&&ye.child!==null){ye.child.return=ye,ye=ye.child;continue}if(ye===n)break e;for(;ye.sibling===null;){if(ye.return===null||ye.return===n)break e;be===ye&&(be=null),ye=ye.return}be===ye&&(be=null),ye.sibling.return=ye.return,ye=ye.sibling}}break;case 19:ho(t,n),Lo(n),l&4&&qv(n);break;case 21:break;default:ho(t,n),Lo(n)}}function Lo(n){var t=n.flags;if(t&2){try{e:{for(var a=n.return;a!==null;){if(Vv(a)){var l=a;break e}a=a.return}throw Error(o(160))}switch(l.tag){case 5:var d=l.stateNode;l.flags&32&&(kn(d,""),l.flags&=-33);var v=Kv(n);yu(n,v,d);break;case 3:case 4:var k=l.stateNode.containerInfo,D=Kv(n);bu(n,D,k);break;default:throw Error(o(161))}}catch(K){vt(n,n.return,K)}n.flags&=-3}t&4096&&(n.flags&=-4097)}function $y(n,t,a){Re=n,Yv(n)}function Yv(n,t,a){for(var l=(n.mode&1)!==0;Re!==null;){var d=Re,v=d.child;if(d.tag===22&&l){var k=d.memoizedState!==null||Vs;if(!k){var D=d.alternate,K=D!==null&&D.memoizedState!==null||fr;D=Vs;var ue=fr;if(Vs=k,(fr=K)&&!ue)for(Re=d;Re!==null;)k=Re,K=k.child,k.tag===22&&k.memoizedState!==null?Jv(d):K!==null?(K.return=k,Re=K):Jv(d);for(;v!==null;)Re=v,Yv(v),v=v.sibling;Re=d,Vs=D,fr=ue}Zv(n)}else(d.subtreeFlags&8772)!==0&&v!==null?(v.return=d,Re=v):Zv(n)}}function Zv(n){for(;Re!==null;){var t=Re;if((t.flags&8772)!==0){var a=t.alternate;try{if((t.flags&8772)!==0)switch(t.tag){case 0:case 11:case 15:fr||Ks(5,t);break;case 1:var l=t.stateNode;if(t.flags&4&&!fr)if(a===null)l.componentDidMount();else{var d=t.elementType===t.type?a.memoizedProps:mo(t.type,a.memoizedProps);l.componentDidUpdate(d,a.memoizedState,l.__reactInternalSnapshotBeforeUpdate)}var v=t.updateQueue;v!==null&&Qm(t,v,l);break;case 3:var k=t.updateQueue;if(k!==null){if(a=null,t.child!==null)switch(t.child.tag){case 5:a=t.child.stateNode;break;case 1:a=t.child.stateNode}Qm(t,k,a)}break;case 5:var D=t.stateNode;if(a===null&&t.flags&4){a=D;var K=t.memoizedProps;switch(t.type){case"button":case"input":case"select":case"textarea":K.autoFocus&&a.focus();break;case"img":K.src&&(a.src=K.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(t.memoizedState===null){var ue=t.alternate;if(ue!==null){var be=ue.memoizedState;if(be!==null){var ye=be.dehydrated;ye!==null&&Ce(ye)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(o(163))}fr||t.flags&512&&gu(t)}catch(ge){vt(t,t.return,ge)}}if(t===n){Re=null;break}if(a=t.sibling,a!==null){a.return=t.return,Re=a;break}Re=t.return}}function Qv(n){for(;Re!==null;){var t=Re;if(t===n){Re=null;break}var a=t.sibling;if(a!==null){a.return=t.return,Re=a;break}Re=t.return}}function Jv(n){for(;Re!==null;){var t=Re;try{switch(t.tag){case 0:case 11:case 15:var a=t.return;try{Ks(4,t)}catch(K){vt(t,a,K)}break;case 1:var l=t.stateNode;if(typeof l.componentDidMount=="function"){var d=t.return;try{l.componentDidMount()}catch(K){vt(t,d,K)}}var v=t.return;try{gu(t)}catch(K){vt(t,v,K)}break;case 5:var k=t.return;try{gu(t)}catch(K){vt(t,k,K)}}}catch(K){vt(t,t.return,K)}if(t===n){Re=null;break}var D=t.sibling;if(D!==null){D.return=t.return,Re=D;break}Re=t.return}}var Hy=Math.ceil,Gs=I.ReactCurrentDispatcher,_u=I.ReactCurrentOwner,to=I.ReactCurrentBatchConfig,En=0,Wt=null,Ot=null,Jt=0,Ur=0,Wa=bi(0),Pt=0,Dl=null,Zi=0,qs=0,xu=0,jl=null,Tr=null,ku=0,$a=1/0,ii=null,Xs=!1,wu=null,Ci=null,Ys=!1,Ei=null,Zs=0,Bl=0,Cu=null,Qs=-1,Js=0;function br(){return(En&6)!==0?Ue():Qs!==-1?Qs:Qs=Ue()}function Si(n){return(n.mode&1)===0?1:(En&2)!==0&&Jt!==0?Jt&-Jt:Sy.transition!==null?(Js===0&&(Js=Eo()),Js):(n=bn,n!==0||(n=window.event,n=n===void 0?16:wa(n.type)),n)}function go(n,t,a,l){if(50<Bl)throw Bl=0,Cu=null,Error(o(185));Dr(n,a,l),((En&2)===0||n!==Wt)&&(n===Wt&&((En&2)===0&&(qs|=a),Pt===4&&Ti(n,Jt)),Ir(n,l),a===1&&En===0&&(t.mode&1)===0&&($a=Ue()+500,Ts&&_i()))}function Ir(n,t){var a=n.callbackNode;Ko(n,t);var l=Yr(n,n===Wt?Jt:0);if(l===0)a!==null&&st(a),n.callbackNode=null,n.callbackPriority=0;else if(t=l&-l,n.callbackPriority!==t){if(a!=null&&st(a),t===1)n.tag===0?Ey(nh.bind(null,n)):Fm(nh.bind(null,n)),xy(function(){(En&6)===0&&_i()}),a=null;else{switch(qo(l)){case 1:a=qt;break;case 4:a=Xt;break;case 16:a=It;break;case 536870912:a=tn;break;default:a=It}a=ch(a,eh.bind(null,n))}n.callbackPriority=t,n.callbackNode=a}}function eh(n,t){if(Qs=-1,Js=0,(En&6)!==0)throw Error(o(327));var a=n.callbackNode;if(Ha()&&n.callbackNode!==a)return null;var l=Yr(n,n===Wt?Jt:0);if(l===0)return null;if((l&30)!==0||(l&n.expiredLanes)!==0||t)t=ec(n,l);else{t=l;var d=En;En|=2;var v=rh();(Wt!==n||Jt!==t)&&(ii=null,$a=Ue()+500,Ji(n,t));do try{Ky();break}catch(D){th(n,D)}while(!0);$d(),Gs.current=v,En=d,Ot!==null?t=0:(Wt=null,Jt=0,t=Pt)}if(t!==0){if(t===2&&(d=Go(n),d!==0&&(l=d,t=Eu(n,d))),t===1)throw a=Dl,Ji(n,0),Ti(n,l),Ir(n,Ue()),a;if(t===6)Ti(n,l);else{if(d=n.current.alternate,(l&30)===0&&!Uy(d)&&(t=ec(n,l),t===2&&(v=Go(n),v!==0&&(l=v,t=Eu(n,v))),t===1))throw a=Dl,Ji(n,0),Ti(n,l),Ir(n,Ue()),a;switch(n.finishedWork=d,n.finishedLanes=l,t){case 0:case 1:throw Error(o(345));case 2:ea(n,Tr,ii);break;case 3:if(Ti(n,l),(l&130023424)===l&&(t=ku+500-Ue(),10<t)){if(Yr(n,0)!==0)break;if(d=n.suspendedLanes,(d&l)!==l){br(),n.pingedLanes|=n.suspendedLanes&d;break}n.timeoutHandle=Ad(ea.bind(null,n,Tr,ii),t);break}ea(n,Tr,ii);break;case 4:if(Ti(n,l),(l&4194240)===l)break;for(t=n.eventTimes,d=-1;0<l;){var k=31-Bt(l);v=1<<k,k=t[k],k>d&&(d=k),l&=~v}if(l=d,l=Ue()-l,l=(120>l?120:480>l?480:1080>l?1080:1920>l?1920:3e3>l?3e3:4320>l?4320:1960*Hy(l/1960))-l,10<l){n.timeoutHandle=Ad(ea.bind(null,n,Tr,ii),l);break}ea(n,Tr,ii);break;case 5:ea(n,Tr,ii);break;default:throw Error(o(329))}}}return Ir(n,Ue()),n.callbackNode===a?eh.bind(null,n):null}function Eu(n,t){var a=jl;return n.current.memoizedState.isDehydrated&&(Ji(n,t).flags|=256),n=ec(n,t),n!==2&&(t=Tr,Tr=a,t!==null&&Su(t)),n}function Su(n){Tr===null?Tr=n:Tr.push.apply(Tr,n)}function Uy(n){for(var t=n;;){if(t.flags&16384){var a=t.updateQueue;if(a!==null&&(a=a.stores,a!==null))for(var l=0;l<a.length;l++){var d=a[l],v=d.getSnapshot;d=d.value;try{if(!fo(v(),d))return!1}catch{return!1}}}if(a=t.child,t.subtreeFlags&16384&&a!==null)a.return=t,t=a;else{if(t===n)break;for(;t.sibling===null;){if(t.return===null||t.return===n)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function Ti(n,t){for(t&=~xu,t&=~qs,n.suspendedLanes|=t,n.pingedLanes&=~t,n=n.expirationTimes;0<t;){var a=31-Bt(t),l=1<<a;n[a]=-1,t&=~l}}function nh(n){if((En&6)!==0)throw Error(o(327));Ha();var t=Yr(n,0);if((t&1)===0)return Ir(n,Ue()),null;var a=ec(n,t);if(n.tag!==0&&a===2){var l=Go(n);l!==0&&(t=l,a=Eu(n,l))}if(a===1)throw a=Dl,Ji(n,0),Ti(n,t),Ir(n,Ue()),a;if(a===6)throw Error(o(345));return n.finishedWork=n.current.alternate,n.finishedLanes=t,ea(n,Tr,ii),Ir(n,Ue()),null}function Tu(n,t){var a=En;En|=1;try{return n(t)}finally{En=a,En===0&&($a=Ue()+500,Ts&&_i())}}function Qi(n){Ei!==null&&Ei.tag===0&&(En&6)===0&&Ha();var t=En;En|=1;var a=to.transition,l=bn;try{if(to.transition=null,bn=1,n)return n()}finally{bn=l,to.transition=a,En=t,(En&6)===0&&_i()}}function Iu(){Ur=Wa.current,Zn(Wa)}function Ji(n,t){n.finishedWork=null,n.finishedLanes=0;var a=n.timeoutHandle;if(a!==-1&&(n.timeoutHandle=-1,_y(a)),Ot!==null)for(a=Ot.return;a!==null;){var l=a;switch(jd(l),l.tag){case 1:l=l.type.childContextTypes,l!=null&&Es();break;case 3:Ba(),Zn(Cr),Zn(cr),Yd();break;case 5:qd(l);break;case 4:Ba();break;case 13:Zn(ct);break;case 19:Zn(ct);break;case 10:Hd(l.type._context);break;case 22:case 23:Iu()}a=a.return}if(Wt=n,Ot=n=Ii(n.current,null),Jt=Ur=t,Pt=0,Dl=null,xu=qs=Zi=0,Tr=jl=null,qi!==null){for(t=0;t<qi.length;t++)if(a=qi[t],l=a.interleaved,l!==null){a.interleaved=null;var d=l.next,v=a.pending;if(v!==null){var k=v.next;v.next=d,l.next=k}a.pending=l}qi=null}return n}function th(n,t){do{var a=Ot;try{if($d(),js.current=Ws,Bs){for(var l=dt.memoizedState;l!==null;){var d=l.queue;d!==null&&(d.pending=null),l=l.next}Bs=!1}if(Yi=0,Ft=Rt=dt=null,Nl=!1,Al=0,_u.current=null,a===null||a.return===null){Pt=1,Dl=t,Ot=null;break}e:{var v=n,k=a.return,D=a,K=t;if(t=Jt,D.flags|=32768,K!==null&&typeof K=="object"&&typeof K.then=="function"){var ue=K,be=D,ye=be.tag;if((be.mode&1)===0&&(ye===0||ye===11||ye===15)){var ge=be.alternate;ge?(be.updateQueue=ge.updateQueue,be.memoizedState=ge.memoizedState,be.lanes=ge.lanes):(be.updateQueue=null,be.memoizedState=null)}var Ne=Tv(k);if(Ne!==null){Ne.flags&=-257,Iv(Ne,k,D,v,t),Ne.mode&1&&Sv(v,ue,t),t=Ne,K=ue;var De=t.updateQueue;if(De===null){var ze=new Set;ze.add(K),t.updateQueue=ze}else De.add(K);break e}else{if((t&1)===0){Sv(v,ue,t),Ou();break e}K=Error(o(426))}}else if(rt&&D.mode&1){var xt=Tv(k);if(xt!==null){(xt.flags&65536)===0&&(xt.flags|=256),Iv(xt,k,D,v,t),Fd(za(K,D));break e}}v=K=za(K,D),Pt!==4&&(Pt=2),jl===null?jl=[v]:jl.push(v),v=k;do{switch(v.tag){case 3:v.flags|=65536,t&=-t,v.lanes|=t;var ae=Cv(v,K,t);Zm(v,ae);break e;case 1:D=K;var Y=v.type,ce=v.stateNode;if((v.flags&128)===0&&(typeof Y.getDerivedStateFromError=="function"||ce!==null&&typeof ce.componentDidCatch=="function"&&(Ci===null||!Ci.has(ce)))){v.flags|=65536,t&=-t,v.lanes|=t;var ke=Ev(v,D,t);Zm(v,ke);break e}}v=v.return}while(v!==null)}ih(a)}catch(We){t=We,Ot===a&&a!==null&&(Ot=a=a.return);continue}break}while(!0)}function rh(){var n=Gs.current;return Gs.current=Ws,n===null?Ws:n}function Ou(){(Pt===0||Pt===3||Pt===2)&&(Pt=4),Wt===null||(Zi&268435455)===0&&(qs&268435455)===0||Ti(Wt,Jt)}function ec(n,t){var a=En;En|=2;var l=rh();(Wt!==n||Jt!==t)&&(ii=null,Ji(n,t));do try{Vy();break}catch(d){th(n,d)}while(!0);if($d(),En=a,Gs.current=l,Ot!==null)throw Error(o(261));return Wt=null,Jt=0,Pt}function Vy(){for(;Ot!==null;)oh(Ot)}function Ky(){for(;Ot!==null&&!ar();)oh(Ot)}function oh(n){var t=sh(n.alternate,n,Ur);n.memoizedProps=n.pendingProps,t===null?ih(n):Ot=t,_u.current=null}function ih(n){var t=n;do{var a=t.alternate;if(n=t.return,(t.flags&32768)===0){if(a=By(a,t,Ur),a!==null){Ot=a;return}}else{if(a=zy(a,t),a!==null){a.flags&=32767,Ot=a;return}if(n!==null)n.flags|=32768,n.subtreeFlags=0,n.deletions=null;else{Pt=6,Ot=null;return}}if(t=t.sibling,t!==null){Ot=t;return}Ot=t=n}while(t!==null);Pt===0&&(Pt=5)}function ea(n,t,a){var l=bn,d=to.transition;try{to.transition=null,bn=1,Gy(n,t,a,l)}finally{to.transition=d,bn=l}return null}function Gy(n,t,a,l){do Ha();while(Ei!==null);if((En&6)!==0)throw Error(o(327));a=n.finishedWork;var d=n.finishedLanes;if(a===null)return null;if(n.finishedWork=null,n.finishedLanes=0,a===n.current)throw Error(o(177));n.callbackNode=null,n.callbackPriority=0;var v=a.lanes|a.childLanes;if($i(n,v),n===Wt&&(Ot=Wt=null,Jt=0),(a.subtreeFlags&2064)===0&&(a.flags&2064)===0||Ys||(Ys=!0,ch(It,function(){return Ha(),null})),v=(a.flags&15990)!==0,(a.subtreeFlags&15990)!==0||v){v=to.transition,to.transition=null;var k=bn;bn=1;var D=En;En|=4,_u.current=null,Wy(n,a),Xv(a,n),py(Od),yn=!!Id,Od=Id=null,n.current=a,$y(a),Pr(),En=D,bn=k,to.transition=v}else n.current=a;if(Ys&&(Ys=!1,Ei=n,Zs=d),v=n.pendingLanes,v===0&&(Ci=null),wo(a.stateNode),Ir(n,Ue()),t!==null)for(l=n.onRecoverableError,a=0;a<t.length;a++)d=t[a],l(d.value,{componentStack:d.stack,digest:d.digest});if(Xs)throw Xs=!1,n=wu,wu=null,n;return(Zs&1)!==0&&n.tag!==0&&Ha(),v=n.pendingLanes,(v&1)!==0?n===Cu?Bl++:(Bl=0,Cu=n):Bl=0,_i(),null}function Ha(){if(Ei!==null){var n=qo(Zs),t=to.transition,a=bn;try{if(to.transition=null,bn=16>n?16:n,Ei===null)var l=!1;else{if(n=Ei,Ei=null,Zs=0,(En&6)!==0)throw Error(o(331));var d=En;for(En|=4,Re=n.current;Re!==null;){var v=Re,k=v.child;if((Re.flags&16)!==0){var D=v.deletions;if(D!==null){for(var K=0;K<D.length;K++){var ue=D[K];for(Re=ue;Re!==null;){var be=Re;switch(be.tag){case 0:case 11:case 15:Ml(8,be,v)}var ye=be.child;if(ye!==null)ye.return=be,Re=ye;else for(;Re!==null;){be=Re;var ge=be.sibling,Ne=be.return;if(Uv(be),be===ue){Re=null;break}if(ge!==null){ge.return=Ne,Re=ge;break}Re=Ne}}}var De=v.alternate;if(De!==null){var ze=De.child;if(ze!==null){De.child=null;do{var xt=ze.sibling;ze.sibling=null,ze=xt}while(ze!==null)}}Re=v}}if((v.subtreeFlags&2064)!==0&&k!==null)k.return=v,Re=k;else e:for(;Re!==null;){if(v=Re,(v.flags&2048)!==0)switch(v.tag){case 0:case 11:case 15:Ml(9,v,v.return)}var ae=v.sibling;if(ae!==null){ae.return=v.return,Re=ae;break e}Re=v.return}}var Y=n.current;for(Re=Y;Re!==null;){k=Re;var ce=k.child;if((k.subtreeFlags&2064)!==0&&ce!==null)ce.return=k,Re=ce;else e:for(k=Y;Re!==null;){if(D=Re,(D.flags&2048)!==0)try{switch(D.tag){case 0:case 11:case 15:Ks(9,D)}}catch(We){vt(D,D.return,We)}if(D===k){Re=null;break e}var ke=D.sibling;if(ke!==null){ke.return=D.return,Re=ke;break e}Re=D.return}}if(En=d,_i(),sn&&typeof sn.onPostCommitFiberRoot=="function")try{sn.onPostCommitFiberRoot(lr,n)}catch{}l=!0}return l}finally{bn=a,to.transition=t}}return!1}function ah(n,t,a){t=za(a,t),t=Cv(n,t,1),n=ki(n,t,1),t=br(),n!==null&&(Dr(n,1,t),Ir(n,t))}function vt(n,t,a){if(n.tag===3)ah(n,n,a);else for(;t!==null;){if(t.tag===3){ah(t,n,a);break}else if(t.tag===1){var l=t.stateNode;if(typeof t.type.getDerivedStateFromError=="function"||typeof l.componentDidCatch=="function"&&(Ci===null||!Ci.has(l))){n=za(a,n),n=Ev(t,n,1),t=ki(t,n,1),n=br(),t!==null&&(Dr(t,1,n),Ir(t,n));break}}t=t.return}}function qy(n,t,a){var l=n.pingCache;l!==null&&l.delete(t),t=br(),n.pingedLanes|=n.suspendedLanes&a,Wt===n&&(Jt&a)===a&&(Pt===4||Pt===3&&(Jt&130023424)===Jt&&500>Ue()-ku?Ji(n,0):xu|=a),Ir(n,t)}function lh(n,t){t===0&&((n.mode&1)===0?t=1:(t=sr,sr<<=1,(sr&130023424)===0&&(sr=4194304)));var a=br();n=ti(n,t),n!==null&&(Dr(n,t,a),Ir(n,a))}function Xy(n){var t=n.memoizedState,a=0;t!==null&&(a=t.retryLane),lh(n,a)}function Yy(n,t){var a=0;switch(n.tag){case 13:var l=n.stateNode,d=n.memoizedState;d!==null&&(a=d.retryLane);break;case 19:l=n.stateNode;break;default:throw Error(o(314))}l!==null&&l.delete(t),lh(n,a)}var sh;sh=function(n,t,a){if(n!==null)if(n.memoizedProps!==t.pendingProps||Cr.current)Sr=!0;else{if((n.lanes&a)===0&&(t.flags&128)===0)return Sr=!1,jy(n,t,a);Sr=(n.flags&131072)!==0}else Sr=!1,rt&&(t.flags&1048576)!==0&&Wm(t,Os,t.index);switch(t.lanes=0,t.tag){case 2:var l=t.type;Us(n,t),n=t.pendingProps;var d=Aa(t,cr.current);ja(t,a),d=Jd(null,t,l,n,d,a);var v=eu();return t.flags|=1,typeof d=="object"&&d!==null&&typeof d.render=="function"&&d.$$typeof===void 0?(t.tag=1,t.memoizedState=null,t.updateQueue=null,Er(l)?(v=!0,Ss(t)):v=!1,t.memoizedState=d.state!==null&&d.state!==void 0?d.state:null,Kd(t),d.updater=$s,t.stateNode=d,d._reactInternals=t,au(t,l,n,a),t=du(null,t,l,!0,v,a)):(t.tag=0,rt&&v&&Dd(t),gr(null,t,d,a),t=t.child),t;case 16:l=t.elementType;e:{switch(Us(n,t),n=t.pendingProps,d=l._init,l=d(l._payload),t.type=l,d=t.tag=Qy(l),n=mo(l,n),d){case 0:t=cu(null,t,l,n,a);break e;case 1:t=Pv(null,t,l,n,a);break e;case 11:t=Ov(null,t,l,n,a);break e;case 14:t=Nv(null,t,l,mo(l.type,n),a);break e}throw Error(o(306,l,""))}return t;case 0:return l=t.type,d=t.pendingProps,d=t.elementType===l?d:mo(l,d),cu(n,t,l,d,a);case 1:return l=t.type,d=t.pendingProps,d=t.elementType===l?d:mo(l,d),Pv(n,t,l,d,a);case 3:e:{if(Mv(t),n===null)throw Error(o(387));l=t.pendingProps,v=t.memoizedState,d=v.element,Ym(n,t),Ms(t,l,null,a);var k=t.memoizedState;if(l=k.element,v.isDehydrated)if(v={element:l,isDehydrated:!1,cache:k.cache,pendingSuspenseBoundaries:k.pendingSuspenseBoundaries,transitions:k.transitions},t.updateQueue.baseState=v,t.memoizedState=v,t.flags&256){d=za(Error(o(423)),t),t=Dv(n,t,l,a,d);break e}else if(l!==d){d=za(Error(o(424)),t),t=Dv(n,t,l,a,d);break e}else for(Hr=gi(t.stateNode.containerInfo.firstChild),$r=t,rt=!0,po=null,a=qm(t,null,l,a),t.child=a;a;)a.flags=a.flags&-3|4096,a=a.sibling;else{if(Pa(),l===d){t=oi(n,t,a);break e}gr(n,t,l,a)}t=t.child}return t;case 5:return Jm(t),n===null&&zd(t),l=t.type,d=t.pendingProps,v=n!==null?n.memoizedProps:null,k=d.children,Nd(l,d)?k=null:v!==null&&Nd(l,v)&&(t.flags|=32),Rv(n,t),gr(n,t,k,a),t.child;case 6:return n===null&&zd(t),null;case 13:return jv(n,t,a);case 4:return Gd(t,t.stateNode.containerInfo),l=t.pendingProps,n===null?t.child=Ma(t,null,l,a):gr(n,t,l,a),t.child;case 11:return l=t.type,d=t.pendingProps,d=t.elementType===l?d:mo(l,d),Ov(n,t,l,d,a);case 7:return gr(n,t,t.pendingProps,a),t.child;case 8:return gr(n,t,t.pendingProps.children,a),t.child;case 12:return gr(n,t,t.pendingProps.children,a),t.child;case 10:e:{if(l=t.type._context,d=t.pendingProps,v=t.memoizedProps,k=d.value,Kn(Ls,l._currentValue),l._currentValue=k,v!==null)if(fo(v.value,k)){if(v.children===d.children&&!Cr.current){t=oi(n,t,a);break e}}else for(v=t.child,v!==null&&(v.return=t);v!==null;){var D=v.dependencies;if(D!==null){k=v.child;for(var K=D.firstContext;K!==null;){if(K.context===l){if(v.tag===1){K=ri(-1,a&-a),K.tag=2;var ue=v.updateQueue;if(ue!==null){ue=ue.shared;var be=ue.pending;be===null?K.next=K:(K.next=be.next,be.next=K),ue.pending=K}}v.lanes|=a,K=v.alternate,K!==null&&(K.lanes|=a),Ud(v.return,a,t),D.lanes|=a;break}K=K.next}}else if(v.tag===10)k=v.type===t.type?null:v.child;else if(v.tag===18){if(k=v.return,k===null)throw Error(o(341));k.lanes|=a,D=k.alternate,D!==null&&(D.lanes|=a),Ud(k,a,t),k=v.sibling}else k=v.child;if(k!==null)k.return=v;else for(k=v;k!==null;){if(k===t){k=null;break}if(v=k.sibling,v!==null){v.return=k.return,k=v;break}k=k.return}v=k}gr(n,t,d.children,a),t=t.child}return t;case 9:return d=t.type,l=t.pendingProps.children,ja(t,a),d=eo(d),l=l(d),t.flags|=1,gr(n,t,l,a),t.child;case 14:return l=t.type,d=mo(l,t.pendingProps),d=mo(l.type,d),Nv(n,t,l,d,a);case 15:return Av(n,t,t.type,t.pendingProps,a);case 17:return l=t.type,d=t.pendingProps,d=t.elementType===l?d:mo(l,d),Us(n,t),t.tag=1,Er(l)?(n=!0,Ss(t)):n=!1,ja(t,a),kv(t,l,d),au(t,l,d,a),du(null,t,l,!0,n,a);case 19:return zv(n,t,a);case 22:return Lv(n,t,a)}throw Error(o(156,t.tag))};function ch(n,t){return Dt(n,t)}function Zy(n,t,a,l){this.tag=n,this.key=a,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=l,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function ro(n,t,a,l){return new Zy(n,t,a,l)}function Nu(n){return n=n.prototype,!(!n||!n.isReactComponent)}function Qy(n){if(typeof n=="function")return Nu(n)?1:0;if(n!=null){if(n=n.$$typeof,n===ie)return 11;if(n===pe)return 14}return 2}function Ii(n,t){var a=n.alternate;return a===null?(a=ro(n.tag,t,n.key,n.mode),a.elementType=n.elementType,a.type=n.type,a.stateNode=n.stateNode,a.alternate=n,n.alternate=a):(a.pendingProps=t,a.type=n.type,a.flags=0,a.subtreeFlags=0,a.deletions=null),a.flags=n.flags&14680064,a.childLanes=n.childLanes,a.lanes=n.lanes,a.child=n.child,a.memoizedProps=n.memoizedProps,a.memoizedState=n.memoizedState,a.updateQueue=n.updateQueue,t=n.dependencies,a.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},a.sibling=n.sibling,a.index=n.index,a.ref=n.ref,a}function nc(n,t,a,l,d,v){var k=2;if(l=n,typeof n=="function")Nu(n)&&(k=1);else if(typeof n=="string")k=5;else e:switch(n){case Q:return na(a.children,d,v,t);case z:k=8,d|=8;break;case ne:return n=ro(12,a,t,d|2),n.elementType=ne,n.lanes=v,n;case F:return n=ro(13,a,t,d),n.elementType=F,n.lanes=v,n;case V:return n=ro(19,a,t,d),n.elementType=V,n.lanes=v,n;case te:return tc(a,d,v,t);default:if(typeof n=="object"&&n!==null)switch(n.$$typeof){case q:k=10;break e;case W:k=9;break e;case ie:k=11;break e;case pe:k=14;break e;case re:k=16,l=null;break e}throw Error(o(130,n==null?n:typeof n,""))}return t=ro(k,a,t,d),t.elementType=n,t.type=l,t.lanes=v,t}function na(n,t,a,l){return n=ro(7,n,l,t),n.lanes=a,n}function tc(n,t,a,l){return n=ro(22,n,l,t),n.elementType=te,n.lanes=a,n.stateNode={isHidden:!1},n}function Au(n,t,a){return n=ro(6,n,null,t),n.lanes=a,n}function Lu(n,t,a){return t=ro(4,n.children!==null?n.children:[],n.key,t),t.lanes=a,t.stateNode={containerInfo:n.containerInfo,pendingChildren:null,implementation:n.implementation},t}function Jy(n,t,a,l,d){this.tag=t,this.containerInfo=n,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=Mr(0),this.expirationTimes=Mr(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Mr(0),this.identifierPrefix=l,this.onRecoverableError=d,this.mutableSourceEagerHydrationData=null}function Ru(n,t,a,l,d,v,k,D,K){return n=new Jy(n,t,a,D,K),t===1?(t=1,v===!0&&(t|=8)):t=0,v=ro(3,null,null,t),n.current=v,v.stateNode=n,v.memoizedState={element:l,isDehydrated:a,cache:null,transitions:null,pendingSuspenseBoundaries:null},Kd(v),n}function e_(n,t,a){var l=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:j,key:l==null?null:""+l,children:n,containerInfo:t,implementation:a}}function dh(n){if(!n)return yi;n=n._reactInternals;e:{if(Dn(n)!==n||n.tag!==1)throw Error(o(170));var t=n;do{switch(t.tag){case 3:t=t.stateNode.context;break e;case 1:if(Er(t.type)){t=t.stateNode.__reactInternalMemoizedMergedChildContext;break e}}t=t.return}while(t!==null);throw Error(o(171))}if(n.tag===1){var a=n.type;if(Er(a))return Bm(n,a,t)}return t}function uh(n,t,a,l,d,v,k,D,K){return n=Ru(a,l,!0,n,d,v,k,D,K),n.context=dh(null),a=n.current,l=br(),d=Si(a),v=ri(l,d),v.callback=t??null,ki(a,v,d),n.current.lanes=d,Dr(n,d,l),Ir(n,l),n}function rc(n,t,a,l){var d=t.current,v=br(),k=Si(d);return a=dh(a),t.context===null?t.context=a:t.pendingContext=a,t=ri(v,k),t.payload={element:n},l=l===void 0?null:l,l!==null&&(t.callback=l),n=ki(d,t,k),n!==null&&(go(n,d,k,v),Ps(n,d,k)),k}function oc(n){if(n=n.current,!n.child)return null;switch(n.child.tag){case 5:return n.child.stateNode;default:return n.child.stateNode}}function fh(n,t){if(n=n.memoizedState,n!==null&&n.dehydrated!==null){var a=n.retryLane;n.retryLane=a!==0&&a<t?a:t}}function Pu(n,t){fh(n,t),(n=n.alternate)&&fh(n,t)}function n_(){return null}var ph=typeof reportError=="function"?reportError:function(n){console.error(n)};function Mu(n){this._internalRoot=n}ic.prototype.render=Mu.prototype.render=function(n){var t=this._internalRoot;if(t===null)throw Error(o(409));rc(n,t,null,null)},ic.prototype.unmount=Mu.prototype.unmount=function(){var n=this._internalRoot;if(n!==null){this._internalRoot=null;var t=n.containerInfo;Qi(function(){rc(null,n,null,null)}),t[Qo]=null}};function ic(n){this._internalRoot=n}ic.prototype.unstable_scheduleHydration=function(n){if(n){var t=jr();n={blockedOn:null,target:n,priority:t};for(var a=0;a<jn.length&&t!==0&&t<jn[a].priority;a++);jn.splice(a,0,n),a===0&&pi(n)}};function Du(n){return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11)}function ac(n){return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11&&(n.nodeType!==8||n.nodeValue!==" react-mount-point-unstable "))}function mh(){}function t_(n,t,a,l,d){if(d){if(typeof l=="function"){var v=l;l=function(){var ue=oc(k);v.call(ue)}}var k=uh(t,l,n,0,null,!1,!1,"",mh);return n._reactRootContainer=k,n[Qo]=k.current,kl(n.nodeType===8?n.parentNode:n),Qi(),k}for(;d=n.lastChild;)n.removeChild(d);if(typeof l=="function"){var D=l;l=function(){var ue=oc(K);D.call(ue)}}var K=Ru(n,0,!1,null,null,!1,!1,"",mh);return n._reactRootContainer=K,n[Qo]=K.current,kl(n.nodeType===8?n.parentNode:n),Qi(function(){rc(t,K,a,l)}),K}function lc(n,t,a,l,d){var v=a._reactRootContainer;if(v){var k=v;if(typeof d=="function"){var D=d;d=function(){var K=oc(k);D.call(K)}}rc(t,k,n,d)}else k=t_(a,t,n,d,l);return oc(k)}To=function(n){switch(n.tag){case 3:var t=n.stateNode;if(t.current.memoizedState.isDehydrated){var a=zt(t.pendingLanes);a!==0&&(So(t,a|1),Ir(t,Ue()),(En&6)===0&&($a=Ue()+500,_i()))}break;case 13:Qi(function(){var l=ti(n,1);if(l!==null){var d=br();go(l,n,1,d)}}),Pu(n,1)}},co=function(n){if(n.tag===13){var t=ti(n,134217728);if(t!==null){var a=br();go(t,n,134217728,a)}Pu(n,134217728)}},Xo=function(n){if(n.tag===13){var t=Si(n),a=ti(n,t);if(a!==null){var l=br();go(a,n,t,l)}Pu(n,t)}},jr=function(){return bn},Br=function(n,t){var a=bn;try{return bn=n,t()}finally{bn=a}},pt=function(n,t,a){switch(t){case"input":if(Xe(n,a),t=a.name,a.type==="radio"&&t!=null){for(a=n;a.parentNode;)a=a.parentNode;for(a=a.querySelectorAll("input[name="+JSON.stringify(""+t)+'][type="radio"]'),t=0;t<a.length;t++){var l=a[t];if(l!==n&&l.form===n.form){var d=Cs(l);if(!d)throw Error(o(90));Pe(l),Xe(l,d)}}}break;case"textarea":Ze(n,a);break;case"select":t=a.value,t!=null&&we(n,!!a.multiple,t,!1)}},Hn=Tu,an=Qi;var r_={usingClientEntryPoint:!1,Events:[El,Oa,Cs,hn,St,Tu]},zl={findFiberByHostInstance:Ui,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},o_={bundleType:zl.bundleType,version:zl.version,rendererPackageName:zl.rendererPackageName,rendererConfig:zl.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:I.ReactCurrentDispatcher,findHostInstanceByFiber:function(n){return n=Lt(n),n===null?null:n.stateNode},findFiberByHostInstance:zl.findFiberByHostInstance||n_,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var sc=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!sc.isDisabled&&sc.supportsFiber)try{lr=sc.inject(o_),sn=sc}catch{}}return Or.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=r_,Or.createPortal=function(n,t){var a=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!Du(t))throw Error(o(200));return e_(n,t,null,a)},Or.createRoot=function(n,t){if(!Du(n))throw Error(o(299));var a=!1,l="",d=ph;return t!=null&&(t.unstable_strictMode===!0&&(a=!0),t.identifierPrefix!==void 0&&(l=t.identifierPrefix),t.onRecoverableError!==void 0&&(d=t.onRecoverableError)),t=Ru(n,1,!1,null,null,a,!1,l,d),n[Qo]=t.current,kl(n.nodeType===8?n.parentNode:n),new Mu(t)},Or.findDOMNode=function(n){if(n==null)return null;if(n.nodeType===1)return n;var t=n._reactInternals;if(t===void 0)throw typeof n.render=="function"?Error(o(188)):(n=Object.keys(n).join(","),Error(o(268,n)));return n=Lt(t),n=n===null?null:n.stateNode,n},Or.flushSync=function(n){return Qi(n)},Or.hydrate=function(n,t,a){if(!ac(t))throw Error(o(200));return lc(null,n,t,!0,a)},Or.hydrateRoot=function(n,t,a){if(!Du(n))throw Error(o(405));var l=a!=null&&a.hydratedSources||null,d=!1,v="",k=ph;if(a!=null&&(a.unstable_strictMode===!0&&(d=!0),a.identifierPrefix!==void 0&&(v=a.identifierPrefix),a.onRecoverableError!==void 0&&(k=a.onRecoverableError)),t=uh(t,null,n,1,a??null,d,!1,v,k),n[Qo]=t.current,kl(n),l)for(n=0;n<l.length;n++)a=l[n],d=a._getVersion,d=d(a._source),t.mutableSourceEagerHydrationData==null?t.mutableSourceEagerHydrationData=[a,d]:t.mutableSourceEagerHydrationData.push(a,d);return new ic(t)},Or.render=function(n,t,a){if(!ac(t))throw Error(o(200));return lc(null,n,t,!1,a)},Or.unmountComponentAtNode=function(n){if(!ac(n))throw Error(o(40));return n._reactRootContainer?(Qi(function(){lc(null,null,n,!1,function(){n._reactRootContainer=null,n[Qo]=null})}),!0):!1},Or.unstable_batchedUpdates=Tu,Or.unstable_renderSubtreeIntoContainer=function(n,t,a,l){if(!ac(a))throw Error(o(200));if(n==null||n._reactInternals===void 0)throw Error(o(38));return lc(n,t,a,!1,l)},Or.version="18.3.1-next-f1338f8080-20240426",Or}var kh;function mg(){if(kh)return zu.exports;kh=1;function e(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(e)}catch(r){console.error(r)}}return e(),zu.exports=m_(),zu.exports}var wh;function v_(){if(wh)return cc;wh=1;var e=mg();return cc.createRoot=e.createRoot,cc.hydrateRoot=e.hydrateRoot,cc}var h_=v_();function vg(e,r,{signal:o,edges:i}={}){let s,c=null;const u=i!=null&&i.includes("leading"),p=i==null||i.includes("trailing"),m=()=>{c!==null&&(e.apply(s,c),s=void 0,c=null)},h=()=>{p&&m(),S()};let g=null;const y=()=>{g!=null&&clearTimeout(g),g=setTimeout(()=>{g=null,h()},r)},_=()=>{g!==null&&(clearTimeout(g),g=null)},S=()=>{_(),s=void 0,c=null},O=()=>{m()},w=function(...C){if(o!=null&&o.aborted)return;s=this,c=C;const L=g==null;y(),u&&L&&m()};return w.schedule=y,w.cancel=S,w.flush=O,o==null||o.addEventListener("abort",S,{once:!0}),w}function yr(){}function g_(e){return e.charAt(0).toUpperCase()+e.slice(1).toLowerCase()}const b_=new RegExp("\\p{Lu}?\\p{Ll}+|[0-9]+|\\p{Lu}+(?!\\p{Ll})|\\p{Emoji_Presentation}|\\p{Extended_Pictographic}|\\p{L}+","gu");function y_(e){return Array.from(e.match(b_)??[])}function et(e){const r=y_(e);if(r.length===0)return"";const[o,...i]=r;return`${o.toLowerCase()}${i.map(s=>g_(s)).join("")}`}function __(e){return Array.isArray(e)}function hg(e){return typeof e=="function"}function pa(e){return e==null}function x_(e,r,o){return r=Lc(r),I_(e,gg()?Reflect.construct(r,o||[],Lc(e).constructor):r.apply(e,o))}function gg(){try{var e=!Boolean.prototype.valueOf.call(Reflect.construct(Boolean,[],(function(){})))}catch{}return(gg=function(){return!!e})()}function k_(e,r){var o=e==null?null:typeof Symbol<"u"&&e[Symbol.iterator]||e["@@iterator"];if(o!=null){var i,s,c,u,p=[],m=!0,h=!1;try{if(c=(o=o.call(e)).next,r===0){if(Object(o)!==o)return;m=!1}else for(;!(m=(i=c.call(o)).done)&&(p.push(i.value),p.length!==r);m=!0);}catch(g){h=!0,s=g}finally{try{if(!m&&o.return!=null&&(u=o.return(),Object(u)!==u))return}finally{if(h)throw s}}return p}}function w_(e,r){if(typeof e!="object"||!e)return e;var o=e[Symbol.toPrimitive];if(o!==void 0){var i=o.call(e,r);if(typeof i!="object")return i;throw new TypeError("@@toPrimitive must return a primitive value.")}return(r==="string"?String:Number)(e)}function bg(e){var r=w_(e,"string");return typeof r=="symbol"?r:r+""}function ga(e){return ga=typeof Symbol=="function"&&typeof Symbol.iterator=="symbol"?function(r){return typeof r}:function(r){return r&&typeof Symbol=="function"&&r.constructor===Symbol&&r!==Symbol.prototype?"symbol":typeof r},ga(e)}function C_(e,r){if(!(e instanceof r))throw new TypeError("Cannot call a class as a function")}function E_(e,r){for(var o=0;r.length>o;o++){var i=r[o];i.enumerable=i.enumerable||!1,i.configurable=!0,"value"in i&&(i.writable=!0),Object.defineProperty(e,bg(i.key),i)}}function S_(e,r,o){return r&&E_(e.prototype,r),Object.defineProperty(e,"prototype",{writable:!1}),e}function fe(e,r,o){return(r=bg(r))in e?Object.defineProperty(e,r,{value:o,enumerable:!0,configurable:!0,writable:!0}):e[r]=o,e}function T_(e,r){if(typeof r!="function"&&r!==null)throw new TypeError("Super expression must either be null or a function");e.prototype=Object.create(r&&r.prototype,{constructor:{value:e,writable:!0,configurable:!0}}),Object.defineProperty(e,"prototype",{writable:!1}),r&&Cf(e,r)}function Lc(e){return Lc=Object.setPrototypeOf?Object.getPrototypeOf.bind():function(r){return r.__proto__||Object.getPrototypeOf(r)},Lc(e)}function Cf(e,r){return Cf=Object.setPrototypeOf?Object.setPrototypeOf.bind():function(o,i){return o.__proto__=i,o},Cf(e,r)}function Zl(e){if(e===void 0)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return e}function I_(e,r){if(r&&(typeof r=="object"||typeof r=="function"))return r;if(r!==void 0)throw new TypeError("Derived constructors may only return object or undefined");return Zl(e)}function en(e,r){return N_(e)||k_(e,r)||Gf(e,r)||R_()}function Di(e){return O_(e)||A_(e)||Gf(e)||L_()}function O_(e){if(Array.isArray(e))return Ef(e)}function N_(e){if(Array.isArray(e))return e}function A_(e){if(typeof Symbol<"u"&&e[Symbol.iterator]!=null||e["@@iterator"]!=null)return Array.from(e)}function Gf(e,r){if(e){if(typeof e=="string")return Ef(e,r);var o=Object.prototype.toString.call(e).slice(8,-1);return o==="Object"&&e.constructor&&(o=e.constructor.name),o==="Map"||o==="Set"?Array.from(e):o==="Arguments"||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(o)?Ef(e,r):void 0}}function Ef(e,r){(r==null||r>e.length)&&(r=e.length);for(var o=0,i=Array(r);r>o;o++)i[o]=e[o];return i}function L_(){throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)}function R_(){throw new TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)}function P_(e,r){var o=typeof Symbol<"u"&&e[Symbol.iterator]||e["@@iterator"];if(!o){if(Array.isArray(e)||(o=Gf(e))||r){o&&(e=o);var i=0,s=function(){};return{s,n:function(){return e.length>i?{done:!1,value:e[i++]}:{done:!0}},e:function(m){throw m},f:s}}throw new TypeError(`Invalid attempt to iterate non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)}var c,u=!0,p=!1;return{s:function(){o=o.call(e)},n:function(){var m=o.next();return u=m.done,m},e:function(m){p=!0,c=m},f:function(){try{u||o.return==null||o.return()}finally{if(p)throw c}}}}function rr(e){var r=e.eventName,o=e.callback,i=e.ref,s=e.capture,c=s!==void 0&&s;f.useEffect((function(){var u=i&&i.current;if(u){var p={capture:c};return u.addEventListener(r,o,p),function(){u.removeEventListener(r,o,p)}}}),[r,i,o,c])}var ls=function(){return typeof window<"u"},lo=ls()?f.useLayoutEffect:f.useEffect;function yg(e){var r=e.ref,o=e.callback,i=e.debounceTime,s=i===void 0?200:i,c=f.useCallback(vg(o,s),[o,s]);f.useEffect((function(){if(window.ResizeObserver&&(r!=null&&r.current)){var u=null,p=new ResizeObserver((function(h){var g,y=h[0];if(y&&y.borderBoxSize)u=m(Array.isArray(y.borderBoxSize)?y.borderBoxSize[0]:y.borderBoxSize);else{if(!y.contentRect)return;var _={blockSize:y.contentRect.height,inlineSize:((g=y==null?void 0:y.contentRect)===null||g===void 0?void 0:g.width)||0};u=m(_)}}));return p.observe(r==null?void 0:r.current),function(){s!==0&&c.cancel(),u&&window.cancelAnimationFrame(u),p.disconnect()}}function m(h){var g=Array.isArray(h)?h[0]:h;return window.requestAnimationFrame((function(){c({borderBoxSize:g})}))}}),[r==null?void 0:r.current,o,s,c])}var $u={exports:{}};/*!
	Copyright (c) 2018 Jed Watson.
	Licensed under the MIT License (MIT), see
	http://jedwatson.github.io/classnames
*/var Ch;function M_(){return Ch||(Ch=1,(function(e){(function(){var r={}.hasOwnProperty;function o(){for(var c="",u=0;u<arguments.length;u++){var p=arguments[u];p&&(c=s(c,i(p)))}return c}function i(c){if(typeof c=="string"||typeof c=="number")return c;if(typeof c!="object")return"";if(Array.isArray(c))return o.apply(null,c);if(c.toString!==Object.prototype.toString&&!c.toString.toString().includes("[native code]"))return c.toString();var u="";for(var p in c)r.call(c,p)&&c[p]&&(u=s(u,p));return u}function s(c,u){return u?c?c+" "+u:c+u:c}e.exports?(o.default=o,e.exports=o):window.classNames=o})()})($u)),$u.exports}var D_=M_();const oe=Jc(D_);function j_(e,r){var o={};for(var i in e)Object.prototype.hasOwnProperty.call(e,i)&&0>r.indexOf(i)&&(o[i]=e[i]);if(e!=null&&typeof Object.getOwnPropertySymbols=="function"){var s=0;for(i=Object.getOwnPropertySymbols(e);i.length>s;s++)0>r.indexOf(i[s])&&Object.prototype.propertyIsEnumerable.call(e,i[s])&&(o[i[s]]=e[i[s]])}return o}var nr={buttonGroup:"buttonGroup_52941aab03",subTextContainer:"subTextContainer_eb337c8229",buttonsContainer:"buttonsContainer_25254656b8",fullWidth:"fullWidth_dbe3ac656d",button:"button_3ee1f4d692",activeButton:"activeButton_3ce66201ee",disabled:"disabled_9d0e073443",buttonDisabled:"buttonDisabled_84efa742bb",startBorder:"startBorder_c2e9414a6c",endBorder:"endBorder_e63046e4f5",kindTertiary:"kindTertiary_6180168e23",optionText:"optionText_ecc30a3ce3",selected:"selected_6931c7ca5e",wrapper:"wrapper_3ff5601e1e"};(function(e){var r="s_id-3abf5c8d9776_4_0_18";if(typeof document<"u"){var o=document.head||document.getElementsByTagName("head")[0];if(o.querySelector("#"+r))return;var i=document.createElement("style");i.id=r,o.firstChild?o.insertBefore(i,o.firstChild):o.appendChild(i),i.appendChild(document.createTextNode(e))}else globalThis.injectedStyles&&(globalThis.injectedStyles[r]=e)})(`/* stylelint-disable */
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
}`);var _g="rgba(0, 0, 0, 0)";function xg(e,r){var o=e.parentElement;if(e===e.parentElement)return e?window.getComputedStyle(e).backgroundColor:r;if(!o)return r;var i=window.getComputedStyle(o).backgroundColor;return i&&i!==r?i===_g?r:i:xg(o,r)}var ht={button:"button_f049b77719","focus-visible":"focus-visible_ef6ab7c90d",loader:"loader_9ff5ddc8eb",loaderSvg:"loaderSvg_1a45d6a5f9",textPlaceholder:"textPlaceholder_8720603f8a",success:"success_cd26af8682",successContent:"successContent_e3e917b93c",marginRight:"marginRight_8cc26f7835",marginLeft:"marginLeft_17f9d395be",rightFlat:"rightFlat_da2038694d",leftFlat:"leftFlat_05b92f84a2",preventClickAnimation:"preventClickAnimation_9a66362056",leftIcon:"leftIcon_8cc26f7835",rightIcon:"rightIcon_17f9d395be",sizeXxs:"sizeXxs_9364331697",sizeXs:"sizeXs_1f58c1b542",sizeSmall:"sizeSmall_5e2928f30f",sizeMedium:"sizeMedium_f1df4cc310",sizeLarge:"sizeLarge_8435f9b918",kindPrimary:"kindPrimary_cd15ba9e3a",colorPrimary:"colorPrimary_a071c5473e",colorBrand:"colorBrand_e13520fa23",colorPrimaryActive:"colorPrimaryActive_fdd6e1a0e3",colorBrandActive:"colorBrandActive_5b8fbfc629",colorPositive:"colorPositive_66480a561e",colorPositiveActive:"colorPositiveActive_07a5def11d",colorNegative:"colorNegative_b388e57fc2",colorNegativeActive:"colorNegativeActive_07a5def11d",colorInverted:"colorInverted_3c136a9756",colorInvertedActive:"colorInvertedActive_07a5def11d",disabled:"disabled_14527e7cec",colorOnPrimaryColor:"colorOnPrimaryColor_7811f9e68b",colorOnPrimaryColorActive:"colorOnPrimaryColorActive_fa783b133e",colorFixedLight:"colorFixedLight_6272d3828a",colorFixedLightActive:"colorFixedLightActive_9a66362056",colorFixedDark:"colorFixedDark_88f6c950d7",colorFixedDarkActive:"colorFixedDarkActive_7ed36b0a5e",colorOnInvertedBackground:"colorOnInvertedBackground_ee0d7ca79a",colorOnInvertedBackgroundActive:"colorOnInvertedBackgroundActive_5cdfc0025d",kindSecondary:"kindSecondary_e19f66bee3",kindTertiary:"kindTertiary_5e68bc98e2",noSidePadding:"noSidePadding_c0db708dd4",insetFocusStyle:"insetFocusStyle_efca82ce8c"};(function(e){var r="s_id-216fe7e3e8d5_4_0_16";if(typeof document<"u"){var o=document.head||document.getElementsByTagName("head")[0];if(o.querySelector("#"+r))return;var i=document.createElement("style");i.id=r,o.firstChild?o.insertBefore(i,o.firstChild):o.appendChild(i),i.appendChild(document.createTextNode(e))}else globalThis.injectedStyles&&(globalThis.injectedStyles[r]=e)})(`/* stylelint-disable */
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
}`);function B_(e){var r=e.isLoading,o=f.useState(r),i=en(o,2),s=i[0],c=i[1];return f.useEffect((function(){var u=window.requestAnimationFrame((function(){c(r)}));return function(){window.cancelAnimationFrame(u)}}),[r]),{loading:s}}const z_="react-inlinesvg",Bn={IDLE:"idle",LOADING:"loading",LOADED:"loaded",FAILED:"failed",READY:"ready",UNSUPPORTED:"unsupported"};function F_(e){return e[Math.floor(Math.random()*e.length)]}function ts(){var e;return!!(typeof window<"u"&&((e=window.document)!=null&&e.createElement))}function W_(){return U_()&&typeof window<"u"&&window!==null}function $_(e,...r){const o={};for(const i in e)({}).hasOwnProperty.call(e,i)&&!r.includes(i)&&(o[i]=e[i]);return o}function H_(e){const r="abcdefghijklmnopqrstuvwxyz",o=`${r}${r.toUpperCase()}1234567890`;let i="";for(let s=0;s<e;s++)i+=F_(o);return i}async function kg(e,r){const o=await fetch(e,r),[i]=(o.headers.get("content-type")??"").split(/ ?; ?/);if(o.status>299)throw new Error("Not found");if(!["image/svg+xml","text/plain"].some(s=>i.includes(s)))throw new Error(`Content type isn't valid: ${i}`);return o.text()}function U_(){if(!document)return!1;const e=document.createElement("div");e.innerHTML="<svg />";const r=e.firstChild;return!!r&&r.namespaceURI==="http://www.w3.org/2000/svg"}var V_=class{constructor(e={}){Fl(this,"cacheApi");Fl(this,"cacheStore");Fl(this,"subscribers",[]);Fl(this,"isReady",!1);const{name:r=z_,persistent:o=!1}=e;this.cacheStore=new Map,o&&ts()&&"caches"in window?caches.open(r).then(i=>{this.cacheApi=i}).catch(i=>{console.error(`Failed to open cache: ${i.message}`),this.cacheApi=void 0}).finally(()=>{this.isReady=!0;const i=[...this.subscribers];this.subscribers.length=0,i.forEach(s=>{try{s()}catch(c){console.error(`Error in CacheStore subscriber callback: ${c.message}`)}})}):this.isReady=!0}onReady(e){return this.isReady?(e(),()=>{}):(this.subscribers.push(e),()=>{const r=this.subscribers.indexOf(e);r>=0&&this.subscribers.splice(r,1)})}waitForReady(){return this.isReady?Promise.resolve():new Promise(e=>{this.onReady(e)})}async get(e,r){var o;return await this.fetchAndCache(e,r),((o=this.cacheStore.get(e))==null?void 0:o.content)??""}getContent(e){var r;return((r=this.cacheStore.get(e))==null?void 0:r.content)??""}set(e,r){this.cacheStore.set(e,r)}isCached(e){var r;return((r=this.cacheStore.get(e))==null?void 0:r.status)===Bn.LOADED}async fetchAndCache(e,r){this.isReady||await this.waitForReady();const o=this.cacheStore.get(e);if((o==null?void 0:o.status)!==Bn.LOADED){if((o==null?void 0:o.status)===Bn.LOADING){await this.handleLoading(e,(r==null?void 0:r.signal)||void 0,async()=>{this.cacheStore.set(e,{content:"",status:Bn.IDLE}),await this.fetchAndCache(e,r)});const i=this.cacheStore.get(e);if((i==null?void 0:i.status)===Bn.FAILED){if(i.error)throw i.error;this.cacheStore.delete(e),await this.fetchAndCache(e,r)}return}this.cacheStore.set(e,{content:"",status:Bn.LOADING});try{const i=this.cacheApi?await this.fetchFromPersistentCache(e,r):await kg(e,r);this.cacheStore.set(e,{content:i,status:Bn.LOADED})}catch(i){const s=(i==null?void 0:i.name)==="AbortError";throw this.cacheStore.set(e,{content:"",error:s?void 0:i,status:Bn.FAILED}),i}}}async fetchFromPersistentCache(e,r){var i,s,c,u;const o=await((i=this.cacheApi)==null?void 0:i.match(e));return o?o.text():(await((s=this.cacheApi)==null?void 0:s.add(new Request(e,r))),await((u=await((c=this.cacheApi)==null?void 0:c.match(e)))==null?void 0:u.text())??"")}async handleLoading(e,r,o){var i;for(let s=0;s<10;s++){if(r!=null&&r.aborted)throw r.reason instanceof Error?r.reason:new DOMException("The operation was aborted.","AbortError");if(((i=this.cacheStore.get(e))==null?void 0:i.status)!==Bn.LOADING)return;await K_(.1)}await o()}keys(){return[...this.cacheStore.keys()]}data(){return[...this.cacheStore.entries()].map(([e,r])=>({[e]:r}))}async delete(e){this.cacheApi&&await this.cacheApi.delete(e),this.cacheStore.delete(e)}async clear(){if(this.cacheApi){const e=await this.cacheApi.keys();await Promise.allSettled(e.map(r=>this.cacheApi.delete(r)))}this.cacheStore.clear()}};function K_(e=1){return new Promise(r=>{setTimeout(r,e*1e3)})}const G_=f.createContext(null);function q_(){return f.useContext(G_)}var X_=e=>typeof e!="string"?{}:e.split(/ ?; ?/).reduce((r,o)=>{const[i,s]=o.split(/ ?: ?/).map((c,u)=>u===0?c.replace(/\s+/g,""):c.trim());if(i&&s){const c=i.replace(/(\w)-(\w)/g,(p,m,h)=>`${m}${h.toUpperCase()}`);let u=s.trim();Number.isNaN(Number(s))||(u=Number(s)),r[i.startsWith("-")?i:c]=u}return r},{});function Y_(e=6){const r="0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";let o="";for(let i=e;i>0;--i)o+=r[Math.round(Math.random()*(r.length-1))];return o}var Z_=["br","col","colgroup","dl","hr","iframe","img","input","link","menuitem","meta","ol","param","select","table","tbody","tfoot","thead","tr","ul","wbr"],Eh={"accept-charset":"acceptCharset",acceptcharset:"acceptCharset",accesskey:"accessKey",allowfullscreen:"allowFullScreen",autocapitalize:"autoCapitalize",autocomplete:"autoComplete",autocorrect:"autoCorrect",autofocus:"autoFocus",autoplay:"autoPlay",autosave:"autoSave",cellpadding:"cellPadding",cellspacing:"cellSpacing",charset:"charSet",class:"className",classid:"classID",classname:"className",colspan:"colSpan",contenteditable:"contentEditable",contextmenu:"contextMenu",controlslist:"controlsList",crossorigin:"crossOrigin",dangerouslysetinnerhtml:"dangerouslySetInnerHTML",datetime:"dateTime",defaultchecked:"defaultChecked",defaultvalue:"defaultValue",enctype:"encType",for:"htmlFor",formmethod:"formMethod",formaction:"formAction",formenctype:"formEncType",formnovalidate:"formNoValidate",formtarget:"formTarget",frameborder:"frameBorder",hreflang:"hrefLang",htmlfor:"htmlFor",httpequiv:"httpEquiv","http-equiv":"httpEquiv",icon:"icon",innerhtml:"innerHTML",inputmode:"inputMode",itemid:"itemID",itemprop:"itemProp",itemref:"itemRef",itemscope:"itemScope",itemtype:"itemType",keyparams:"keyParams",keytype:"keyType",marginwidth:"marginWidth",marginheight:"marginHeight",maxlength:"maxLength",mediagroup:"mediaGroup",minlength:"minLength",nomodule:"noModule",novalidate:"noValidate",playsinline:"playsInline",radiogroup:"radioGroup",readonly:"readOnly",referrerpolicy:"referrerPolicy",rowspan:"rowSpan",spellcheck:"spellCheck",srcdoc:"srcDoc",srclang:"srcLang",srcset:"srcSet",tabindex:"tabIndex",typemustmatch:"typeMustMatch",usemap:"useMap",accentheight:"accentHeight","accent-height":"accentHeight",alignmentbaseline:"alignmentBaseline","alignment-baseline":"alignmentBaseline",allowreorder:"allowReorder",arabicform:"arabicForm","arabic-form":"arabicForm",attributename:"attributeName",attributetype:"attributeType",autoreverse:"autoReverse",basefrequency:"baseFrequency",baselineshift:"baselineShift","baseline-shift":"baselineShift",baseprofile:"baseProfile",calcmode:"calcMode",capheight:"capHeight","cap-height":"capHeight",clippath:"clipPath","clip-path":"clipPath",clippathunits:"clipPathUnits",cliprule:"clipRule","clip-rule":"clipRule",colorinterpolation:"colorInterpolation","color-interpolation":"colorInterpolation",colorinterpolationfilters:"colorInterpolationFilters","color-interpolation-filters":"colorInterpolationFilters",colorprofile:"colorProfile","color-profile":"colorProfile",colorrendering:"colorRendering","color-rendering":"colorRendering",contentscripttype:"contentScriptType",contentstyletype:"contentStyleType",diffuseconstant:"diffuseConstant",dominantbaseline:"dominantBaseline","dominant-baseline":"dominantBaseline",edgemode:"edgeMode",enablebackground:"enableBackground","enable-background":"enableBackground",externalresourcesrequired:"externalResourcesRequired",fillopacity:"fillOpacity","fill-opacity":"fillOpacity",fillrule:"fillRule","fill-rule":"fillRule",filterres:"filterRes",filterunits:"filterUnits",floodopacity:"floodOpacity","flood-opacity":"floodOpacity",floodcolor:"floodColor","flood-color":"floodColor",fontfamily:"fontFamily","font-family":"fontFamily",fontsize:"fontSize","font-size":"fontSize",fontsizeadjust:"fontSizeAdjust","font-size-adjust":"fontSizeAdjust",fontstretch:"fontStretch","font-stretch":"fontStretch",fontstyle:"fontStyle","font-style":"fontStyle",fontvariant:"fontVariant","font-variant":"fontVariant",fontweight:"fontWeight","font-weight":"fontWeight",glyphname:"glyphName","glyph-name":"glyphName",glyphorientationhorizontal:"glyphOrientationHorizontal","glyph-orientation-horizontal":"glyphOrientationHorizontal",glyphorientationvertical:"glyphOrientationVertical","glyph-orientation-vertical":"glyphOrientationVertical",glyphref:"glyphRef",gradienttransform:"gradientTransform",gradientunits:"gradientUnits",horizadvx:"horizAdvX","horiz-adv-x":"horizAdvX",horizoriginx:"horizOriginX","horiz-origin-x":"horizOriginX",imagerendering:"imageRendering","image-rendering":"imageRendering",kernelmatrix:"kernelMatrix",kernelunitlength:"kernelUnitLength",keypoints:"keyPoints",keysplines:"keySplines",keytimes:"keyTimes",lengthadjust:"lengthAdjust",letterspacing:"letterSpacing","letter-spacing":"letterSpacing",lightingcolor:"lightingColor","lighting-color":"lightingColor",limitingconeangle:"limitingConeAngle",markerend:"markerEnd","marker-end":"markerEnd",markerheight:"markerHeight",markermid:"markerMid","marker-mid":"markerMid",markerstart:"markerStart","marker-start":"markerStart",markerunits:"markerUnits",markerwidth:"markerWidth",maskcontentunits:"maskContentUnits",maskunits:"maskUnits",numoctaves:"numOctaves",overlineposition:"overlinePosition","overline-position":"overlinePosition",overlinethickness:"overlineThickness","overline-thickness":"overlineThickness",paintorder:"paintOrder","paint-order":"paintOrder","panose-1":"panose1",pathlength:"pathLength",patterncontentunits:"patternContentUnits",patterntransform:"patternTransform",patternunits:"patternUnits",pointerevents:"pointerEvents","pointer-events":"pointerEvents",pointsatx:"pointsAtX",pointsaty:"pointsAtY",pointsatz:"pointsAtZ",preservealpha:"preserveAlpha",preserveaspectratio:"preserveAspectRatio",primitiveunits:"primitiveUnits",refx:"refX",refy:"refY",renderingintent:"renderingIntent","rendering-intent":"renderingIntent",repeatcount:"repeatCount",repeatdur:"repeatDur",requiredextensions:"requiredExtensions",requiredfeatures:"requiredFeatures",shaperendering:"shapeRendering","shape-rendering":"shapeRendering",specularconstant:"specularConstant",specularexponent:"specularExponent",spreadmethod:"spreadMethod",startoffset:"startOffset",stddeviation:"stdDeviation",stitchtiles:"stitchTiles",stopcolor:"stopColor","stop-color":"stopColor",stopopacity:"stopOpacity","stop-opacity":"stopOpacity",strikethroughposition:"strikethroughPosition","strikethrough-position":"strikethroughPosition",strikethroughthickness:"strikethroughThickness","strikethrough-thickness":"strikethroughThickness",strokedasharray:"strokeDasharray","stroke-dasharray":"strokeDasharray",strokedashoffset:"strokeDashoffset","stroke-dashoffset":"strokeDashoffset",strokelinecap:"strokeLinecap","stroke-linecap":"strokeLinecap",strokelinejoin:"strokeLinejoin","stroke-linejoin":"strokeLinejoin",strokemiterlimit:"strokeMiterlimit","stroke-miterlimit":"strokeMiterlimit",strokewidth:"strokeWidth","stroke-width":"strokeWidth",strokeopacity:"strokeOpacity","stroke-opacity":"strokeOpacity",suppresscontenteditablewarning:"suppressContentEditableWarning",suppresshydrationwarning:"suppressHydrationWarning",surfacescale:"surfaceScale",systemlanguage:"systemLanguage",tablevalues:"tableValues",targetx:"targetX",targety:"targetY",textanchor:"textAnchor","text-anchor":"textAnchor",textdecoration:"textDecoration","text-decoration":"textDecoration",textlength:"textLength",textrendering:"textRendering","text-rendering":"textRendering",underlineposition:"underlinePosition","underline-position":"underlinePosition",underlinethickness:"underlineThickness","underline-thickness":"underlineThickness",unicodebidi:"unicodeBidi","unicode-bidi":"unicodeBidi",unicoderange:"unicodeRange","unicode-range":"unicodeRange",unitsperem:"unitsPerEm","units-per-em":"unitsPerEm",unselectable:"unselectable",valphabetic:"vAlphabetic","v-alphabetic":"vAlphabetic",vectoreffect:"vectorEffect","vector-effect":"vectorEffect",vertadvy:"vertAdvY","vert-adv-y":"vertAdvY",vertoriginx:"vertOriginX","vert-origin-x":"vertOriginX",vertoriginy:"vertOriginY","vert-origin-y":"vertOriginY",vhanging:"vHanging","v-hanging":"vHanging",videographic:"vIdeographic","v-ideographic":"vIdeographic",viewbox:"viewBox",viewtarget:"viewTarget",vmathematical:"vMathematical","v-mathematical":"vMathematical",wordspacing:"wordSpacing","word-spacing":"wordSpacing",writingmode:"writingMode","writing-mode":"writingMode",xchannelselector:"xChannelSelector",xheight:"xHeight","x-height":"xHeight",xlinkactuate:"xlinkActuate","xlink:actuate":"xlinkActuate",xlinkarcrole:"xlinkArcrole","xlink:arcrole":"xlinkArcrole",xlinkhref:"xlinkHref","xlink:href":"xlinkHref",xlinkrole:"xlinkRole","xlink:role":"xlinkRole",xlinkshow:"xlinkShow","xlink:show":"xlinkShow",xlinktitle:"xlinkTitle","xlink:title":"xlinkTitle",xlinktype:"xlinkType","xlink:type":"xlinkType",xmlbase:"xmlBase","xml:base":"xmlBase",xmllang:"xmlLang","xml:lang":"xmlLang","xml:space":"xmlSpace",xmlnsxlink:"xmlnsXlink","xmlns:xlink":"xmlnsXlink",xmlspace:"xmlSpace",ychannelselector:"yChannelSelector",zoomandpan:"zoomAndPan",onblur:"onBlur",onchange:"onChange",onclick:"onClick",oncontextmenu:"onContextMenu",ondoubleclick:"onDoubleClick",ondrag:"onDrag",ondragend:"onDragEnd",ondragenter:"onDragEnter",ondragexit:"onDragExit",ondragleave:"onDragLeave",ondragover:"onDragOver",ondragstart:"onDragStart",ondrop:"onDrop",onerror:"onError",onfocus:"onFocus",oninput:"onInput",oninvalid:"onInvalid",onkeydown:"onKeyDown",onkeypress:"onKeyPress",onkeyup:"onKeyUp",onload:"onLoad",onmousedown:"onMouseDown",onmouseenter:"onMouseEnter",onmouseleave:"onMouseLeave",onmousemove:"onMouseMove",onmouseout:"onMouseOut",onmouseover:"onMouseOver",onmouseup:"onMouseUp",onscroll:"onScroll",onsubmit:"onSubmit",ontouchcancel:"onTouchCancel",ontouchend:"onTouchEnd",ontouchmove:"onTouchMove",ontouchstart:"onTouchStart",onwheel:"onWheel"};function Q_(e,r){var c;const{key:o,level:i,...s}=r;switch(e.nodeType){case 1:return f.createElement(e2(e.nodeName),J_(e,o),Sh(e.childNodes,i,s));case 3:{const u=((c=e.nodeValue)==null?void 0:c.toString())??"";if(!s.allowWhiteSpaces&&/^\s+$/.test(u)&&!/[\u00A0\u202F]/.test(u))return null;if(!e.parentNode)return u;const p=e.parentNode.nodeName.toLowerCase();return Z_.includes(p)?(/\S/.test(u)&&console.warn(`A textNode is not allowed inside '${p}'. Your text "${u}" will be ignored`),null):u}case 8:return null;case 11:return Sh(e.childNodes,i,r);default:return null}}function J_(e,r){const o={key:r};if(e instanceof Element){const i=e.getAttribute("class");i&&(o.className=i),[...e.attributes].forEach(s=>{switch(s.name){case"class":break;case"style":o[s.name]=X_(s.value);break;case"allowfullscreen":case"allowpaymentrequest":case"async":case"autofocus":case"autoplay":case"checked":case"controls":case"default":case"defer":case"disabled":case"formnovalidate":case"hidden":case"ismap":case"itemscope":case"loop":case"multiple":case"muted":case"nomodule":case"novalidate":case"open":case"readonly":case"required":case"reversed":case"selected":case"typemustmatch":o[Eh[s.name]||s.name]=!0;break;default:o[Eh[s.name]||s.name]=s.value}})}return o}function Sh(e,r,o){const i=[...e].map((s,c)=>Rc(s,{...o,index:c,level:r+1})).filter(Boolean);return i.length?i:null}function e2(e){return/[a-z]+[A-Z]+[a-z]+/.test(e)?e:e.toLowerCase()}function wg(e,r={}){return typeof e=="string"?n2(e,r):e instanceof Node?Rc(e,r):null}function Rc(e,r={}){if(!e||!(e instanceof Node))return null;const{actions:o=[],index:i=0,level:s=0,randomKey:c}=r;let u=e,p=`${s}-${i}`;const m=[];return c&&s===0&&(p=`${Y_()}-${p}`),Array.isArray(o)&&o.forEach(h=>{h.condition(u,p,s)&&(typeof h.pre=="function"&&(u=h.pre(u,p,s),u instanceof Node||(u=e)),typeof h.post=="function"&&m.push(h.post(u,p,s)))}),m.length?m:Q_(u,{key:p,level:s,...r})}function n2(e,r={}){if(!e||typeof e!="string")return null;const{includeAllNodes:o=!1,nodeOnly:i=!1,selector:s="body > *",type:c="text/html"}=r;try{const p=new DOMParser().parseFromString(e,c);if(o){const{childNodes:h}=p.body;return i?h:[...h].map(g=>Rc(g,r))}const m=p.querySelector(s)||p.body.childNodes[0];if(!(m instanceof Node))throw new TypeError("Error parsing input");return i?m:Rc(m,r)}catch{}return null}function t2(e){f.useEffect(e,[])}function Th(e){const r=f.useRef(void 0);return f.useEffect(()=>{r.current=e}),r.current}const Mi=new Map;function r2(e){const r=Mi.get(e);return r&&(Mi.delete(e),Mi.set(e,r)),r}function o2(e,r){if(Mi.delete(e),Mi.set(e,r),Mi.size>100){const o=Mi.keys().next().value;o!==void 0&&Mi.delete(o)}}function i2(e,r,o,i,s,c){return JSON.stringify([e,r===void 0?!1:r,o,i?s:null,i?c??"":null])}function a2(e,r,o){const i=e.matchAll(/\bid=(["'])([^"']+)\1/g),s=[...new Set([...i].map(c=>c[2]))];return s.length?(s.sort((c,u)=>u.length-c.length),e.replace(/<style[^>]*>([\S\s]*?)<\/style>/gi,(c,u)=>{let p=u;for(const m of s){const h=m.replace(/[$()*+.?[\\\]^{|}]/g,"\\$&");p=p.replace(new RegExp(`url\\((['"]?)#${h}\\1\\)`,"g"),`url($1${o}#${m}__${r}$1)`),p=p.replace(new RegExp(`#${h}(?![a-zA-Z0-9_-])`,"g"),`#${m}__${r}`)}return c.replace(u,p)})):e}function Ih(e){const{baseURL:r,cacheElements:o,content:i,description:s,hash:c,preProcessor:u,title:p,uniquifyIDs:m}=e,h=u?u(i):i,g=o?i2(h,p,s,m,c,r):null;if(g){const S=r2(g);if(S)return S}const y=l2({...e,content:h,preProcessor:void 0}),_=wg(y);return f.isValidElement(_)?(g&&o2(g,_),_):null}function l2(e){const{baseURL:r,content:o,description:i,handleError:s,hash:c,preProcessor:u,title:p,uniquifyIDs:m=!1}=e;try{let h=u?u(o):o;m&&(h=a2(h,c,r??""));const g=wg(h,{nodeOnly:!0});if(!g||!(g instanceof SVGSVGElement))throw new Error("Could not convert the src to a DOM Node");const y=Cg(g,{baseURL:r,hash:c,uniquifyIDs:m});if(i){const _=y.querySelector("desc");_!=null&&_.parentNode&&_.parentNode.removeChild(_);const S=document.createElementNS("http://www.w3.org/2000/svg","desc");S.innerHTML=i,y.prepend(S)}if(typeof p<"u"){const _=y.querySelector("title");if(_!=null&&_.parentNode&&_.parentNode.removeChild(_),p){const S=document.createElementNS("http://www.w3.org/2000/svg","title");S.innerHTML=p,y.prepend(S)}}return y}catch(h){return s(h)}}function Cg(e,r){const{baseURL:o="",hash:i,uniquifyIDs:s}=r,c=["id","href","xlink:href","xlink:role","xlink:arcrole"],u=["href","xlink:href"],p=(m,h)=>u.includes(m)&&(h?!h.includes("#"):!1);return s&&[...e.children].forEach(m=>{var h;if((h=m.attributes)!=null&&h.length){const g=Object.values(m.attributes).map(y=>{const _=y,S=/url\((.*?)\)/.exec(y.value);return S!=null&&S[1]&&(_.value=y.value.replace(S[0],`url(${o}${S[1]}__${i})`)),_});c.forEach(y=>{const _=g.find(S=>S.name===y);_&&!p(y,_.value)&&(_.value=`${_.value}__${i}`)})}return m.children.length?Cg(m,r):m}),e}function s2(e,r){const{baseURL:o,cacheElements:i=!1,cacheRequests:s=!0,description:c,fetchOptions:u,onError:p,onLoad:m,preProcessor:h,src:g,title:y,uniqueHash:_,uniquifyIDs:S}=e,O=f.useRef(_),w=f.useRef(_!==void 0).current,C=i&&!(S&&!w),L=f.useRef(u),M=f.useRef(p),P=f.useRef(m),I=f.useRef(h);L.current=u,M.current=p,P.current=m,I.current=h;const T=f.useCallback(()=>{const A=O.current??H_(8);return O.current=A,A},[]),[j,Q]=f.useReducer((A,$)=>({...A,...$}),{content:"",element:null,isCached:!1,status:Bn.IDLE},A=>{if(!(s&&r.isCached(g)))return A;const $=r.getContent(g);try{const Z=Ih({...e,cacheElements:C,handleError:()=>{},hash:S?T():"",content:$});if(Z)return{content:$,element:Z,isCached:!0,status:Bn.READY}}catch{}return{...A,content:$,isCached:!0,status:Bn.LOADED}}),{content:z,element:ne,isCached:q,status:W}=j,ie=Th(e),F=Th(j),V=f.useRef(!1),pe=f.useRef(!1),re=f.useCallback(A=>{var $;V.current&&(Q({status:A.message==="Browser does not support SVG"?Bn.UNSUPPORTED:Bn.FAILED}),($=M.current)==null||$.call(M,A))},[]),te=f.useCallback(()=>{try{const A=Ih({baseURL:o,cacheElements:C,content:z,description:c,handleError:re,hash:S?T():"",preProcessor:I.current,src:g,title:y,uniquifyIDs:S});if(!A)throw new Error("Could not convert the src to a React element");Q({element:A,status:Bn.READY})}catch(A){re(A)}},[o,z,c,T,re,C,g,y,S]);return t2(()=>{var A;if(V.current=!0,!(!ts()||pe.current)){try{if(W===Bn.READY)(A=P.current)==null||A.call(P,g,q);else if(W===Bn.IDLE){if(!W_())throw new Error("Browser does not support SVG");if(!g)throw new Error("Missing src");Q({content:"",element:null,isCached:!1,status:Bn.LOADING})}}catch($){re($)}return pe.current=!0,()=>{V.current=!1}}}),f.useEffect(()=>{if(!(!ts()||!ie)&&ie.src!==g){if(!g){re(new Error("Missing src"));return}Q({content:"",element:null,isCached:!1,status:Bn.LOADING})}},[re,ie,g]),f.useEffect(()=>{if(W!==Bn.LOADING)return;const A=new AbortController;let $=!0;return(async()=>{try{const Z=/^data:image\/svg[^,]*?(;base64)?,(.*)/.exec(g);let N;if(Z?N=Z[1]?window.atob(Z[2]):decodeURIComponent(Z[2]):g.includes("<svg")&&(N=g),N){$&&Q({content:N,isCached:!1,status:Bn.LOADED});return}const B={...L.current,signal:A.signal};let J,H=!1;s?(H=r.isCached(g),J=await r.get(g,B)):J=await kg(g,B),$&&Q({content:J,isCached:H,status:Bn.LOADED})}catch(Z){$&&Z.name!=="AbortError"&&re(Z)}})(),()=>{$=!1,A.abort()}},[s,r,re,g,W]),f.useEffect(()=>{W===Bn.LOADED&&z&&te()},[z,te,W]),f.useEffect(()=>{!ts()||!ie||ie.src!==g||(ie.title!==y||ie.description!==c)&&te()},[c,te,ie,g,y]),f.useEffect(()=>{var A;F&&W===Bn.READY&&F.status!==Bn.READY&&((A=P.current)==null||A.call(P,g,q))},[q,F,g,W]),{element:ne,status:W}}const c2=new V_;function Oh(e){const{children:r=null,innerRef:o,loader:i=null}=e,{element:s,status:c}=s2(e,q_()??c2);return ts()?s?f.cloneElement(s,{ref:o,...$_(e,"baseURL","cacheElements","cacheRequests","children","description","fetchOptions","innerRef","loader","onError","onLoad","preProcessor","src","title","uniqueHash","uniquifyIDs")}):[Bn.UNSUPPORTED,Bn.FAILED].includes(c)?r:i:i}function d2(e){var r=e.isKeyboardAccessible,o=e.isDecorationOnly,i=e.isHoverOnly;return{role:i!==void 0&&i?"img":"button",tabIndex:r===void 0||r?0:-1,"aria-hidden":o!==void 0&&o}}function u2(e){var r=e.label,o=e.isDecorationOnly,i=e.isKeyboardAccessible,s=e.isHoverOnly;return Object.assign(Object.assign({},d2({isDecorationOnly:o!==void 0&&o,isKeyboardAccessible:i===void 0||i,isHoverOnly:s!==void 0&&s})),{"aria-label":r})}function f2(e){var r=e.isClickable,o=e.isDecorationOnly,i=e.label,s=o??(!r&&!i);return r||i?u2({label:i,isDecorationOnly:s,isKeyboardAccessible:e.isKeyboardAccessible,isHoverOnly:!r&&!!i}):{role:s?void 0:"img","aria-hidden":s,tabIndex:void 0,"aria-label":o?void 0:i}}function Eg(e){var r=e.isClickable,o=e.label,i=e.isDecorationOnly;return f.useMemo((function(){return f2({isClickable:r,label:o,isDecorationOnly:i})}),[r,o,i])}/*! @license DOMPurify 3.5.0 | (c) Cure53 and other contributors | Released under the Apache license 2.0 and Mozilla Public License 2.0 | github.com/cure53/DOMPurify/blob/3.5.0/LICENSE */function Nh(e,r){(r==null||r>e.length)&&(r=e.length);for(var o=0,i=Array(r);o<r;o++)i[o]=e[o];return i}function p2(e){if(Array.isArray(e))return e}function m2(e,r){var o=e==null?null:typeof Symbol<"u"&&e[Symbol.iterator]||e["@@iterator"];if(o!=null){var i,s,c,u,p=[],m=!0,h=!1;try{if(c=(o=o.call(e)).next,r!==0)for(;!(m=(i=c.call(o)).done)&&(p.push(i.value),p.length!==r);m=!0);}catch(g){h=!0,s=g}finally{try{if(!m&&o.return!=null&&(u=o.return(),Object(u)!==u))return}finally{if(h)throw s}}return p}}function v2(){throw new TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)}/*! regenerator-runtime -- Copyright (c) 2014-present, Facebook, Inc. -- license (MIT): https://github.com/babel/babel/blob/main/packages/babel-helpers/LICENSE */function h2(e,r){return p2(e)||m2(e,r)||g2(e,r)||v2()}function g2(e,r){if(e){if(typeof e=="string")return Nh(e,r);var o={}.toString.call(e).slice(8,-1);return o==="Object"&&e.constructor&&(o=e.constructor.name),o==="Map"||o==="Set"?Array.from(e):o==="Arguments"||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(o)?Nh(e,r):void 0}}const Sg=Object.entries,b2=Object.keys,Ah=Object.setPrototypeOf,y2=Object.isFrozen,Tg=Object.getPrototypeOf,Ig=Object.getOwnPropertyDescriptor;let Nt=Object.freeze,ut=Object.seal,Pi=Object.create,Og=typeof Reflect<"u"&&Reflect,Pc=Og.apply,Sf=Og.construct;Nt||(Nt=function(r){return r});ut||(ut=function(r){return r});Pc||(Pc=function(r,o){for(var i=arguments.length,s=new Array(i>2?i-2:0),c=2;c<i;c++)s[c-2]=arguments[c];return r.apply(o,s)});Sf||(Sf=function(r){for(var o=arguments.length,i=new Array(o>1?o-1:0),s=1;s<o;s++)i[s-1]=arguments[s];return new r(...i)});const bo=Gn(Array.prototype.forEach),_2=Gn(Array.prototype.lastIndexOf),Lh=Gn(Array.prototype.pop),$l=Gn(Array.prototype.push),Rh=Gn(Array.prototype.slice),x2=Gn(Array.prototype.splice),tl=Array.isArray,Hu=qf(Set),Uu=Gn(Set.prototype.add),Hl=Gn(Set.prototype.has),k2=Gn(Set.prototype.delete),w2=qf(Map),Ph=Gn(Map.prototype.get),Mh=Gn(Map.prototype.set),si=Gn(String.prototype.toLowerCase),Vu=Gn(String.prototype.toString),C2=Gn(String.prototype.match),Ul=Gn(String.prototype.replace),Ku=Gn(String.prototype.indexOf),E2=Gn(String.prototype.trim),S2=Gn(Number.prototype.toString),T2=Gn(Boolean.prototype.toString),Dh=typeof BigInt>"u"?null:Gn(BigInt.prototype.toString),jh=typeof Symbol>"u"?null:Gn(Symbol.prototype.toString),pr=Gn(Object.prototype.hasOwnProperty),Vl=Gn(Object.prototype.toString),I2=RegExp.prototype.test,kt=function(r,o){return r instanceof RegExp&&(r.lastIndex=0),Pc(I2,r,[o])},Ro=qf(TypeError);function Gn(e){return function(r){for(var o=arguments.length,i=new Array(o>1?o-1:0),s=1;s<o;s++)i[s-1]=arguments[s];return Pc(e,r,i)}}function qf(e){return function(){for(var r=arguments.length,o=new Array(r),i=0;i<r;i++)o[i]=arguments[i];return Sf(e,o)}}function Sn(e,r){let o=arguments.length>2&&arguments[2]!==void 0?arguments[2]:si;if(Ah&&Ah(e,null),!tl(r))return e;let i=r.length;for(;i--;){let s=r[i];if(typeof s=="string"){const c=o(s);c!==s&&(y2(r)||(r[i]=c),s=c)}e[s]=!0}return e}function O2(e){for(let r=0;r<e.length;r++)pr(e,r)||(e[r]=null);return e}function Mc(e){const r=Pi(null);for(const i of Sg(e)){var o=h2(i,2);const s=o[0],c=o[1];pr(e,s)&&(tl(c)?r[s]=O2(c):c&&typeof c=="object"&&c.constructor===Object?r[s]=Mc(c):r[s]=c)}return r}function Ql(e){const r=Pi(null),o=b2(e);let i=o.length;for(;i--;)r[o[i]]=e[o[i]];return r}function N2(e){switch(typeof e){case"string":return e;case"number":return S2(e);case"boolean":return T2(e);case"bigint":return Dh?Dh(e):"0";case"symbol":return jh?jh(e):"Symbol()";case"undefined":return Vl(e);case"function":case"object":{if(e===null)return Vl(e);const r=e,o=Kr(r,"toString");if(typeof o=="function"){const i=o(r);return typeof i=="string"?i:Vl(i)}return Vl(e)}default:return Vl(e)}}function Kr(e,r){for(;e!==null;){const i=Ig(e,r);if(i){if(i.get)return Gn(i.get);if(typeof i.value=="function")return Gn(i.value)}e=Tg(e)}function o(){return null}return o}function A2(e,r){for(;e!==null;){const o=Ig(e,r);if(o)return o.get?Gn(o.get):null;e=Tg(e)}return null}function L2(e){if(!e)return!1;try{return kt(e,""),!0}catch{return!1}}const Bh=Nt(["a","abbr","acronym","address","area","article","aside","audio","b","bdi","bdo","big","blink","blockquote","body","br","button","canvas","caption","center","cite","code","col","colgroup","content","data","datalist","dd","decorator","del","details","dfn","dialog","dir","div","dl","dt","element","em","fieldset","figcaption","figure","font","footer","form","h1","h2","h3","h4","h5","h6","head","header","hgroup","hr","html","i","img","input","ins","kbd","label","legend","li","main","map","mark","marquee","menu","menuitem","meter","nav","nobr","ol","optgroup","option","output","p","picture","pre","progress","q","rp","rt","ruby","s","samp","search","section","select","shadow","slot","small","source","spacer","span","strike","strong","style","sub","summary","sup","table","tbody","td","template","textarea","tfoot","th","thead","time","tr","track","tt","u","ul","var","video","wbr"]),Gu=Nt(["svg","a","altglyph","altglyphdef","altglyphitem","animatecolor","animatemotion","animatetransform","circle","clippath","defs","desc","ellipse","filter","font","g","glyph","glyphref","hkern","image","line","lineargradient","marker","mask","metadata","mpath","path","pattern","polygon","polyline","radialgradient","rect","stop","style","switch","symbol","text","textpath","title","tref","tspan","view","vkern"]),qu=Nt(["feBlend","feColorMatrix","feComponentTransfer","feComposite","feConvolveMatrix","feDiffuseLighting","feDisplacementMap","feDistantLight","feDropShadow","feFlood","feFuncA","feFuncB","feFuncG","feFuncR","feGaussianBlur","feImage","feMerge","feMergeNode","feMorphology","feOffset","fePointLight","feSpecularLighting","feSpotLight","feTile","feTurbulence"]),R2=Nt(["animate","color-profile","cursor","discard","font-face","font-face-format","font-face-name","font-face-src","font-face-uri","foreignobject","hatch","hatchpath","mesh","meshgradient","meshpatch","meshrow","missing-glyph","script","set","solidcolor","unknown","use"]),Xu=Nt(["math","menclose","merror","mfenced","mfrac","mglyph","mi","mlabeledtr","mmultiscripts","mn","mo","mover","mpadded","mphantom","mroot","mrow","ms","mspace","msqrt","mstyle","msub","msup","msubsup","mtable","mtd","mtext","mtr","munder","munderover","mprescripts"]),P2=Nt(["maction","maligngroup","malignmark","mlongdiv","mscarries","mscarry","msgroup","mstack","msline","msrow","semantics","annotation","annotation-xml","mprescripts","none"]),zh=Nt(["#text"]),Fh=Nt(["accept","action","align","alt","autocapitalize","autocomplete","autopictureinpicture","autoplay","background","bgcolor","border","capture","cellpadding","cellspacing","checked","cite","class","clear","color","cols","colspan","command","commandfor","controls","controlslist","coords","crossorigin","datetime","decoding","default","dir","disabled","disablepictureinpicture","disableremoteplayback","download","draggable","enctype","enterkeyhint","exportparts","face","for","headers","height","hidden","high","href","hreflang","id","inert","inputmode","integrity","ismap","kind","label","lang","list","loading","loop","low","max","maxlength","media","method","min","minlength","multiple","muted","name","nonce","noshade","novalidate","nowrap","open","optimum","part","pattern","placeholder","playsinline","popover","popovertarget","popovertargetaction","poster","preload","pubdate","radiogroup","readonly","rel","required","rev","reversed","role","rows","rowspan","spellcheck","scope","selected","shape","size","sizes","slot","span","srclang","start","src","srcset","step","style","summary","tabindex","title","translate","type","usemap","valign","value","width","wrap","xmlns"]),Yu=Nt(["accent-height","accumulate","additive","alignment-baseline","amplitude","ascent","attributename","attributetype","azimuth","basefrequency","baseline-shift","begin","bias","by","class","clip","clippathunits","clip-path","clip-rule","color","color-interpolation","color-interpolation-filters","color-profile","color-rendering","cx","cy","d","dx","dy","diffuseconstant","direction","display","divisor","dominant-baseline","dur","edgemode","elevation","end","exponent","fill","fill-opacity","fill-rule","filter","filterunits","flood-color","flood-opacity","font-family","font-size","font-size-adjust","font-stretch","font-style","font-variant","font-weight","fx","fy","g1","g2","glyph-name","glyphref","gradientunits","gradienttransform","height","href","id","image-rendering","in","in2","intercept","k","k1","k2","k3","k4","kerning","keypoints","keysplines","keytimes","lang","lengthadjust","letter-spacing","kernelmatrix","kernelunitlength","lighting-color","local","marker-end","marker-mid","marker-start","markerheight","markerunits","markerwidth","maskcontentunits","maskunits","max","mask","mask-type","media","method","mode","min","name","numoctaves","offset","operator","opacity","order","orient","orientation","origin","overflow","paint-order","path","pathlength","patterncontentunits","patterntransform","patternunits","pointer-events","points","preservealpha","preserveaspectratio","primitiveunits","r","rx","ry","radius","refx","refy","repeatcount","repeatdur","restart","result","rotate","scale","seed","shape-rendering","slope","specularconstant","specularexponent","spreadmethod","startoffset","stddeviation","stitchtiles","stop-color","stop-opacity","stroke-dasharray","stroke-dashoffset","stroke-linecap","stroke-linejoin","stroke-miterlimit","stroke-opacity","stroke","stroke-width","style","surfacescale","systemlanguage","tabindex","tablevalues","targetx","targety","transform","transform-origin","text-anchor","text-decoration","text-orientation","text-rendering","textlength","type","u1","u2","unicode","values","vector-effect","viewbox","visibility","version","vert-adv-y","vert-origin-x","vert-origin-y","width","word-spacing","wrap","writing-mode","xchannelselector","ychannelselector","x","x1","x2","xmlns","y","y1","y2","z","zoomandpan"]),Wh=Nt(["accent","accentunder","align","bevelled","close","columnalign","columnlines","columnspacing","columnspan","denomalign","depth","dir","display","displaystyle","encoding","fence","frame","height","href","id","largeop","length","linethickness","lquote","lspace","mathbackground","mathcolor","mathsize","mathvariant","maxsize","minsize","movablelimits","notation","numalign","open","rowalign","rowlines","rowspacing","rowspan","rspace","rquote","scriptlevel","scriptminsize","scriptsizemultiplier","selection","separator","separators","stretchy","subscriptshift","supscriptshift","symmetric","voffset","width","xmlns"]),dc=Nt(["xlink:href","xml:id","xlink:title","xml:space","xmlns:xlink"]),M2=ut(/{{[\w\W]*|^[\w\W]*}}/g),D2=ut(/<%[\w\W]*|^[\w\W]*%>/g),j2=ut(/\${[\w\W]*/g),$h=ut(/{{|}}|\${|<%|%>/),B2=ut(/[^\t\n\f\r ]/),Hh=ut(/\u0000/g),z2=ut(/^data-[\-\w.\u00B7-\uFFFF]+$/),F2=ut(/^aria-[\-\w]+$/),Uh=ut(/^(?:(?:(?:f|ht)tps?|mailto|tel|callto|sms|cid|xmpp|matrix):|[^a-z]|[a-z+.\-]+(?:[^a-z+.\-:]|$))/i),W2=ut(/^(?:\w+script|data):/i),$2=ut(/[\u0000-\u0020\u00A0\u1680\u180E\u2000-\u2029\u205F\u3000]/g),H2=ut(/^html$/i),U2=ut(/^[a-z][.\w]*(-[.\w]+)+$/i),Zu=ut(/<[/\w!]/g),V2=ut(/<[/\w]/g),K2=ut(/<[/\w]|^-?>|--!?>|<!-$/g),G2=ut(/<\/no(script|embed|frames)/i),Vh=ut(/\/>/i),q2=ut(/((--!?|])>)|<\/(style|script|title|xmp|textarea|noscript|iframe|noembed|noframes)/i),X2=ut(/^[\r\n\t ]+/),Qn={element:1,text:3,processingInstruction:7,comment:8,document:9,documentFragment:11},Y2=Nt(Sn({},["style","script","xmp","iframe","noembed","noframes","plaintext","noscript"])),Z2=Nt(Sn({},["textarea","title"])),Q2=Nt(Sn({},["area","base","basefont","bgsound","br","col","embed","frame","hr","img","input","keygen","link","meta","param","source","track","wbr"])),J2=function(){return typeof window>"u"?null:window},e6=function(r,o){if(typeof r!="object"||typeof r.createPolicy!="function")return null;let i=null;const s="data-tt-policy-suffix";o&&o.hasAttribute(s)&&(i=o.getAttribute(s));const c="dompurify"+(i?"#"+i:"");try{return r.createPolicy(c,{createHTML(u){return u},createScriptURL(u){return u}})}catch{return console.warn("TrustedTypes policy "+c+" could not be created."),null}},Kh=function(){return{afterSanitizeAttributes:[],afterSanitizeElements:[],afterSanitizeShadowDOM:[],beforeSanitizeAttributes:[],beforeSanitizeElements:[],beforeSanitizeShadowDOM:[],uponSanitizeAttribute:[],uponSanitizeElement:[],uponSanitizeShadowNode:[]}},Ni=function(r,o,i,s){return pr(r,o)&&tl(r[o])?Sn(s.base?Ql(s.base):{},r[o],s.transform):i},Qu=function(r,o,i){const s=pr(r,o)?r[o]:void 0;return s&&typeof s=="object"?Mc(s):i};function Ng(){let e=arguments.length>0&&arguments[0]!==void 0?arguments[0]:J2();const r=xe=>Ng(xe);if(r.version="3.5.0",r.removed=[],!e||!e.document||e.document.nodeType!==Qn.document||!e.Element)return r.isSupported=!1,r;let o=e.document;const i=o,s=i.currentScript,c=e.HTMLTemplateElement,u=e.Node,p=e.Element,m=e.NodeFilter,h=e.DOMParser,g=e.trustedTypes,y=p.prototype,_=Kr(y,"cloneNode"),S=Kr(y,"remove"),O=Kr(y,"removeChild"),w=Kr(y,"removeAttributeNode"),C=Kr(y,"nextSibling"),L=Kr(y,"childNodes"),M=Kr(y,"parentNode"),P=Kr(y,"shadowRoot"),I=Kr(y,"attributes"),T=u&&u.prototype?Kr(u.prototype,"nodeType"):null,j=u&&u.prototype?Kr(u.prototype,"nodeName"):null,Q=u&&u.prototype?Kr(u.prototype,"ownerDocument"):null,z=function(E){return T?T(E):E.nodeType},ne=function(E){return j?j(E):E.nodeName},q=A2(y,"namespaceURI"),W=function(E){return q?q(E):E.namespaceURI},ie=function(E){return z(E)===Qn.element?I(E):null};if(typeof c=="function"){const xe=o.createElement("template");xe.content&&xe.content.ownerDocument&&(o=xe.content.ownerDocument)}let F,V="",pe,re=!1,te=0;const A=function(){if(te>0)throw Ro('A configured TRUSTED_TYPES_POLICY callback (createHTML or createScriptURL) must not call DOMPurify.sanitize, as that causes infinite recursion. Do not pass a policy whose callbacks wrap DOMPurify as TRUSTED_TYPES_POLICY; see the "DOMPurify and Trusted Types" section of the README.')},$=function(E){A(),te++;try{return F.createHTML(E)}finally{te--}},Z=function(E){return F&&pt?$(E):E},N=function(E){A(),te++;try{return F.createScriptURL(E)}finally{te--}},B=function(){return re||(pe=e6(g,s),re=!0),pe},J=o,H=J.implementation,se=J.createNodeIterator,G=J.createDocumentFragment,X=J.getElementsByTagName,me=i.importNode;let le=Kh();r.isSupported=typeof Sg=="function"&&typeof M=="function"&&H&&H.createHTMLDocument!==void 0;const _e=M2,Te=D2,Pe=j2,Se=z2,nn=F2,qe=W2,on=$2,Xe=U2;let dn=Uh,Ie=null;const Me=Sn({},[...Bh,...Gu,...qu,...Xu,...zh]);let we=null;const je=Sn({},[...Fh,...Yu,...Wh,...dc]);let Fe=null,Ze=null,un=null;const fn=Object.seal(Pi(null,{tagCheck:{writable:!0,configurable:!1,enumerable:!0,value:null},attributeCheck:{writable:!0,configurable:!1,enumerable:!0,value:null}}));let Oe=!0,Ae=!0,ln=!1,kn=!0,_n=!1,Fn=!0,On=!1,it=!1,Wn=null,wn=null,at=!1,ft=!1,$n=!1,pt=!1,Rn=!0,Pn=!1;const lt="user-content-";let hn=!0,St=!1,Hn=null,an=null,gn=!1,Ln=null;const qn=Sn({},["annotation-xml","audio","colgroup","desc","foreignobject","head","iframe","math","mi","mn","mo","ms","mtext","noembed","noframes","noscript","plaintext","script","selectedcontent","style","svg","template","thead","title","video","xmp"]);let _t=null;const ir=Sn({},["audio","video","img","source","image","track"]);let Ut=null;const Vt=Sn({},["alt","class","for","id","label","name","pattern","placeholder","role","summary","title","value","style","xmlns"]),tt="http://www.w3.org/1998/Math/MathML",Xn="http://www.w3.org/2000/svg",mt="http://www.w3.org/1999/xhtml";let Mn=mt,_r=!1,Kt=null;const Dn=Sn({},[tt,Xn,mt],Vu),At=Nt(Sn({},["mi","mo","mn","ms","mtext"]));let xr=null;const Tt=Nt(Sn({},["annotation-xml"]));let Lt=null;const qr=Nt(Pi(null)),Dt=Sn({},["title","style","font","a","script"]);let st=null;const ar=["application/xhtml+xml","text/html"],Pr="text/html";let Ue=null,Gt=null,qt=null;const Xt=o.createElement("form"),It=function(E){return E instanceof RegExp||E instanceof Function},jt=function(){let E=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{};(!E||typeof E!="object")&&(E={}),E=Mc(E),st=ar.indexOf(E.PARSER_MEDIA_TYPE)===-1?Pr:E.PARSER_MEDIA_TYPE,Ue=st==="application/xhtml+xml"?Vu:si,Ie=Ni(E,"ALLOWED_TAGS",Me,{transform:Ue}),we=Ni(E,"ALLOWED_ATTR",je,{transform:Ue}),Kt=Ni(E,"ALLOWED_NAMESPACES",Dn,{transform:Vu}),Ut=Ni(E,"ADD_URI_SAFE_ATTR",Vt,{transform:Ue,base:Vt}),_t=Ni(E,"ADD_DATA_URI_TAGS",ir,{transform:Ue,base:ir}),Ln=Ni(E,"FORBID_CONTENTS",qn,{transform:Ue}),Ze=Ni(E,"FORBID_TAGS",Pi(null),{transform:Ue}),un=Ni(E,"FORBID_ATTR",Pi(null),{transform:Ue}),gn=pr(E,"USE_PROFILES")?E.USE_PROFILES&&typeof E.USE_PROFILES=="object"?Mc(E.USE_PROFILES):E.USE_PROFILES:!1,Oe=E.ALLOW_ARIA_ATTR!==!1,Ae=E.ALLOW_DATA_ATTR!==!1,ln=E.ALLOW_UNKNOWN_PROTOCOLS||!1,kn=E.ALLOW_SELF_CLOSE_IN_ATTR!==!1,_n=E.SAFE_FOR_TEMPLATES||!1,Fn=E.SAFE_FOR_XML!==!1,On=E.WHOLE_DOCUMENT||!1,ft=E.RETURN_DOM||!1,$n=E.RETURN_DOM_FRAGMENT||!1,pt=E.RETURN_TRUSTED_TYPE||!1,at=E.FORCE_BODY||!1,Rn=E.SANITIZE_DOM!==!1,Pn=E.SANITIZE_NAMED_PROPS||!1,hn=E.KEEP_CONTENT!==!1,St=E.IN_PLACE||!1,dn=L2(E.ALLOWED_URI_REGEXP)?E.ALLOWED_URI_REGEXP:Uh,Mn=typeof E.NAMESPACE=="string"?E.NAMESPACE:mt,xr=Qu(E,"MATHML_TEXT_INTEGRATION_POINTS",At),Lt=Qu(E,"HTML_INTEGRATION_POINTS",Tt);const ee=Qu(E,"CUSTOM_ELEMENT_HANDLING",qr);if(Fe=Pi(null),pr(ee,"tagNameCheck")&&It(ee.tagNameCheck)&&(Fe.tagNameCheck=ee.tagNameCheck),pr(ee,"attributeNameCheck")&&It(ee.attributeNameCheck)&&(Fe.attributeNameCheck=ee.attributeNameCheck),pr(ee,"allowCustomizedBuiltInElements")&&typeof ee.allowCustomizedBuiltInElements=="boolean"&&(Fe.allowCustomizedBuiltInElements=ee.allowCustomizedBuiltInElements),ut(Fe),_n&&(Ae=!1),$n&&(ft=!0),gn&&((pr(E,"ALLOWED_TAGS")||pr(E,"ALLOWED_ATTR"))&&typeof console<"u"&&typeof console.warn=="function"&&console.warn("DOMPurify: USE_PROFILES overrides ALLOWED_TAGS and ALLOWED_ATTR. Do not use these options together."),Ie=Sn({},zh),we=Pi(null),gn.html===!0&&(Sn(Ie,Bh),Sn(we,Fh)),gn.svg===!0&&(Sn(Ie,Gu),Sn(we,Yu),Sn(we,dc)),gn.svgFilters===!0&&(Sn(Ie,qu),Sn(we,Yu),Sn(we,dc)),gn.mathMl===!0&&(Sn(Ie,Xu),Sn(we,Wh),Sn(we,dc))),fn.tagCheck=null,fn.attributeCheck=null,pr(E,"ADD_TAGS")&&(typeof E.ADD_TAGS=="function"?fn.tagCheck=E.ADD_TAGS:tl(E.ADD_TAGS)&&(Ie===Me&&(Ie=Ql(Ie)),Sn(Ie,E.ADD_TAGS,Ue))),pr(E,"ADD_ATTR")&&(typeof E.ADD_ATTR=="function"?fn.attributeCheck=E.ADD_ATTR:tl(E.ADD_ATTR)&&(we===je&&(we=Ql(we)),Sn(we,E.ADD_ATTR,Ue))),pr(E,"ADD_FORBID_CONTENTS")&&tl(E.ADD_FORBID_CONTENTS)&&(Ln===qn&&(Ln=Ql(Ln)),Sn(Ln,E.ADD_FORBID_CONTENTS,Ue)),hn&&(Ie["#text"]=!0),On&&Sn(Ie,["html","head","body"]),Ie.table&&(Ie.tbody=!0,delete Ze.tbody),E.TRUSTED_TYPES_POLICY){if(typeof E.TRUSTED_TYPES_POLICY.createHTML!="function")throw Ro('TRUSTED_TYPES_POLICY configuration option must provide a "createHTML" hook.');if(typeof E.TRUSTED_TYPES_POLICY.createScriptURL!="function")throw Ro('TRUSTED_TYPES_POLICY configuration option must provide a "createScriptURL" hook.');const de=F;F=E.TRUSTED_TYPES_POLICY;try{V=$("")}catch(ve){throw F=de,ve}}else E.TRUSTED_TYPES_POLICY===null?(F=void 0,V=""):(F===void 0&&(F=B()),F&&typeof V=="string"&&(V=$("")));Gt=Nt(E)},tn=Sn({},[...Gu,...qu,...R2]),lr=Sn({},[...Xu,...P2]),sn=function(E,ee,de){return ee===mt?E==="svg":ee===tt?E==="svg"&&(de==="annotation-xml"||xr[de]):!!tn[E]},wo=function(E,ee,de){return ee===mt?E==="math":ee===Xn?E==="math"&&Lt[de]:!!lr[E]},Bt=function(E,ee,de){return ee===Xn&&!Lt[de]||ee===tt&&!xr[de]?!1:!lr[E]&&(Dt[E]||!tn[E])},Uo=function(E){const ee=W(E),de=si(ne(E)),ve=M(E);let Ee=Mn,Be="template";return ve&&z(ve)===Qn.element&&(Ee=W(ve),Be=si(ne(ve))),Kt[ee]?ee===Xn?sn(de,Ee,Be):ee===tt?wo(de,Ee,Be):ee===mt?Bt(de,Ee,Be):st==="application/xhtml+xml":!1},Yt=function(E){$l(r.removed,{element:E}),qo(E);try{M(E).removeChild(E)}catch{if(S(E),!M(E))throw Ro("a node selected for removal could not be detached from its tree and cannot be safely returned; refusing to sanitize in place")}},Co=function(E,ee,de){try{w(E,ee)}catch{try{E.removeAttribute(de)}catch{}}},Xr=function(E){Vo(E);const ee=L(E);ee&&bo(Rh(ee),de=>{try{O(E,de)}catch{}}),z(E)===Qn.element&&zt(E,!1)},sr=function(E,ee,de){if(!de)try{de=ee.getAttributeNode(E)}catch{de=null}if($l(r.removed,{attribute:de||null,from:ee}),de)Co(ee,de,E);else try{ee.removeAttribute(E)}catch{}if(E==="is")if(ft||$n)try{Yt(ee)}catch{}else try{ee.setAttribute(E,"")}catch{}},zt=function(E,ee){const de=I(E);if(de)for(let ve=de.length-1;ve>=0;--ve){const Ee=de[ve],Be=Ee&&Ee.name;typeof Be=="string"&&!(ee&&we[Ue(Be)])&&Co(E,Ee,Be)}},Yr=function(E,ee){let de=arguments.length>2&&arguments[2]!==void 0?arguments[2]:!1;const ve=[E];for(;ve.length>0;){const Ee=ve.pop();if(ee(Ee)===!1)continue;if(de&&z(Ee)===Qn.element){const He=P(Ee);jn(He)&&ve.push(He)}const Be=L(Ee);if(Be)for(let He=Be.length-1;He>=0;--He)ve.push(Be[He])}},Vo=function(E){Yr(E,ee=>{z(ee)===Qn.element&&zt(ee,!0)})},Ko=function(E){const ee=[];return Yr(E,de=>{ee.push(de)},!0),ee},Go=function(E,ee){const de=Hu();bo(Ko(E),ve=>{z(ve)===Qn.element&&Uu(de,ve)}),bo(ee,ve=>{z(ve)===Qn.element&&!Hl(de,ve)&&zt(ve,!0)})},Eo=function(E,ee){let de=!1;return bo(r.removed,ve=>{ve.element&&(de=de||ve.element===E,Vo(ve.element))}),Go(E,ee),de},Mr=function(E,ee){Xr(E),Eo(E,ee)},Dr=8,$i=function(E,ee){const de=Hn;let ve=null;const Ee=()=>(ve||(ve=Hu(),bo(ee,Be=>{Uu(ve,Be)})),ve);for(let Be=0;;Be++){const He=Ko(E),Cn=[E];let uo=!1;if(bo(He,kr=>{z(kr)===Qn.documentFragment?$l(Cn,kr):!uo&&!Hl(de,kr)&&(uo=Hl(Ee(),kr))}),!uo)return;if(Be>=Dr)throw Ro("the tree kept changing during in-place sanitization; refusing to return it");bo(Cn,(kr,wr)=>{So(kr,wr>0,E,Ee())})}},So=function(E,ee,de,ve){const Ee=jr(E);let Be;for(;Be=Ee.nextNode();)!Hl(ve,Be)||Hl(Hn,Be)||(ee&&Un(le.uponSanitizeShadowNode,Be,null),Hi(Be,de))},bn=function(E){if(!Hn)return;Uu(Hn,E);const ee=Ph(an,E);if(ee!==void 0){if(ee>=Dr)throw Ro("the tree kept changing during in-place sanitization; refusing to return it");Mh(an,E,ee+1)}},qo=function(E){Hn&&(k2(Hn,E),Ph(an,E)===void 0&&Mh(an,E,0))},To=function(E,ee){return Fn?E==="patchsrc"?!0:E==="for"&&ee!=="label"&&ee!=="output":!1},co=function(E){Fn&&Yr(E,ee=>{const de=z(ee);if(de===Qn.processingInstruction||de===Qn.comment&&kt(V2,ee.data)){try{S(ee)}catch{}return!1}if(de===Qn.element){const ve=ee,Ee=Ue(ne(ee));try{ve.hasAttribute&&ve.hasAttribute("patchsrc")&&ve.removeAttribute("patchsrc"),ve.hasAttribute&&ve.hasAttribute("for")&&To("for",Ee)&&ve.removeAttribute("for")}catch{}}return!0})},Xo=function(E){let ee=null,de=null;if(at)E="<remove></remove>"+E;else{const Be=C2(E,X2);de=Be&&Be[0]}st==="application/xhtml+xml"&&Mn===mt&&(E='<html xmlns="http://www.w3.org/1999/xhtml"><head></head><body>'+E+"</body></html>");const ve=F?$(E):E;if(Mn===mt)try{ee=new h().parseFromString(ve,st)}catch{}if(!ee||!ee.documentElement){ee=H.createDocument(Mn,"template",null);try{ee.documentElement.innerHTML=_r?V:ve}catch{}}const Ee=ee.body||ee.documentElement;return E&&de&&Ee.insertBefore(o.createTextNode(de),Ee.childNodes[0]||null),Mn===mt?X.call(ee,On?"html":"body")[0]:On?ee.documentElement:Ee},jr=function(E){let ee=arguments.length>1&&arguments[1]!==void 0?arguments[1]:!1;const de=Q?Q(E):E.ownerDocument;return se.call(de||E,E,(ee?0:m.SHOW_ELEMENT)|m.SHOW_COMMENT|m.SHOW_TEXT|m.SHOW_PROCESSING_INSTRUCTION|m.SHOW_CDATA_SECTION,null)},Br=function(E){return E=Ul(E,_e," "),E=Ul(E,Te," "),E=Ul(E,Pe," "),E},zr=function(E){var ee;he(E);const de=(ee=E.querySelectorAll)===null||ee===void 0?void 0:ee.call(E,"template");de&&bo(de,ve=>{jn(ve.content)&&zr(ve.content)})},Fr="table,tbody,thead,tfoot,tr,colgroup",mr=Sn({},["caption","colgroup","col","thead","tbody","tfoot","tr","td","th","style","script","template"]),vr=function(E){var ee;if(st==="application/xhtml+xml")return;const de=(ee=E.querySelectorAll)===null||ee===void 0?void 0:ee.call(E,Fr);!de||de.length===0||bo(de,ve=>{bo(Rh(L(ve)),Ee=>{const Be=z(Ee);if(!(Be===Qn.text?kt(B2,Ee.data):Be===Qn.element&&!mr[si(ne(Ee))]))return;let He=ve;for(;He&&si(ne(He))!=="table";)He=He===E?null:M(He);const Cn=He&&He!==E?M(He):null;if(Cn)try{Cn.insertBefore(Ee,He)}catch{}})})},he=function(E){vr(E),E.normalize();const ee=jr(E,!0);let de=null,ve=ee.nextNode();for(;ve;){let Ee=ve.data;if(kt(Hh,Ee)&&(Ee=Ul(Ee,Hh,""),ve.data=Ee),kt($h,Ee)&&(Ee=Br(Ee),ve.data=Ee),Ee&&z(ve)===Qn.text){if(de){const Be=de.data,He=Be[Be.length-1]+Ee[0];kt($h,He)&&(de.data=Br(Be+Ee[0]))}de=ve}ve=ee.nextNode()}},rn=function(E){const ee=j?j(E):null;return typeof ee!="string"||Ue(ee)!=="form"?!1:typeof E.nodeName!="string"||typeof E.textContent!="string"||typeof E.removeChild!="function"||E.attributes!==I(E)||typeof E.removeAttribute!="function"||typeof E.removeAttributeNode!="function"||typeof E.getAttributeNode!="function"||typeof E.setAttribute!="function"||typeof E.namespaceURI!="string"||typeof E.insertBefore!="function"||typeof E.hasChildNodes!="function"||E.nodeType!==T(E)||E.childNodes!==L(E)},An=function(E){if(!T||typeof E!="object"||E===null)return null;try{const ee=T(E);return typeof ee=="number"?ee:null}catch{return null}},jn=function(E){return An(E)===Qn.documentFragment},hr=function(E){return An(E)!==null};function Un(xe,E,ee){xe.length!==0&&bo(xe,de=>{de.call(r,E,ee,Gt)})}const Yo=function(E,ee){const de=!!Q2[ee],ve=!!Y2[ee];return!de&&!ve&&!Z2[ee]||W(E)!==mt?!1:de?E.hasChildNodes():hr(E.firstElementChild)?!0:ve&&typeof E.textContent=="string"&&kt(Zu,E.textContent)},ml=function(E,ee,de){return!!(Fn&&de===Qn.element&&E.hasChildNodes()&&!hr(E.firstElementChild)&&kt(Zu,E.textContent)&&kt(Zu,E.innerHTML)||Fn&&de===Qn.element&&Yo(E,ee)||de===Qn.processingInstruction||Fn&&de===Qn.comment&&kt(K2,E.data))},pi=function(E,ee){if(E instanceof RegExp)return kt(E,ee);if(E instanceof Function){for(var de=arguments.length,ve=new Array(de>2?de-2:0),Ee=2;Ee<de;Ee++)ve[Ee-2]=arguments[Ee];return!!E(ee,...ve)}return!1},Zo=function(E,ee,de){if(!Ze[ee]&&yn(ee)&&pi(Fe.tagNameCheck,ee))return!1;if(hn&&!Ln[ee]&&!Ln[si(ee)]){const ve=M(E),Ee=L(E);if(Ee&&ve){const Be=Ee.length;for(let He=Be-1;He>=0;--He){const Cn=E===de?_(Ee[He],!0):Ee[He];ve.insertBefore(Cn,C(E))}}}return Yt(E),!0},mi=function(E,ee,de,ve){return E.length===0?ee:ee===de||ee===ve?Ql(ee):ee},Io=function(E,ee){return E===ee||M(E)!==null?!1:(St&&Vo(E),qo(E),!0)},U=function(E,ee){if(bn(E),Un(le.beforeSanitizeElements,E,null),Io(E,ee))return!0;if(rn(E))return Yt(E),!0;const de=Ue(ne(E)),ve=z(E);if(Ie=mi(le.uponSanitizeElement,Ie,Me,Wn),Un(le.uponSanitizeElement,E,{tagName:de,allowedTags:Ie}),Io(E,ee))return!0;if(ml(E,de,ve))return Yt(E),!0;if((Ze[de]||!(fn.tagCheck instanceof Function&&fn.tagCheck(de))&&!Ie[de])&&Zo(E,de,ee))return!0;if(ve===Qn.element&&!Uo(E)||(de==="noscript"||de==="noembed"||de==="noframes")&&kt(G2,E.innerHTML))return Yt(E),!0;if(_n&&ve===Qn.text){const Ee=E.textContent,Be=Br(Ee);Ee!==Be&&($l(r.removed,{element:E.cloneNode()}),E.textContent=Be)}return Un(le.afterSanitizeElements,E,null),Io(E,ee)},Ce=function(E,ee,de){if(un[ee]||To(ee,E)||Rn&&(ee==="id"||ee==="name")&&(de in o||de in Xt))return!1;const ve=we[ee]||fn.attributeCheck instanceof Function&&fn.attributeCheck(ee,E);if(Ae&&kt(Se,ee)||Oe&&kt(nn,ee))return!0;if(!ve)return yn(E)&&pi(Fe.tagNameCheck,E)&&pi(Fe.attributeNameCheck,ee,E)||ee==="is"&&Fe.allowCustomizedBuiltInElements&&pi(Fe.tagNameCheck,de);if(Ut[ee])return!0;const Ee=Ul(de,on,"");return kt(dn,Ee)||(ee==="src"||ee==="xlink:href"||ee==="href")&&E!=="script"&&Ku(de,"data:")===0&&_t[E]||ln&&!kt(qe,Ee)?!0:!de},$e=Sn({},["annotation-xml","color-profile","font-face","font-face-format","font-face-name","font-face-src","font-face-uri","missing-glyph"]),yn=function(E){return!$e[si(E)]&&kt(Xe,E)},xn=function(E,ee,de,ve){if(F&&typeof g=="object"&&typeof g.getAttributeType=="function"&&!de)switch(g.getAttributeType(E,ee)){case"TrustedHTML":return $(ve);case"TrustedScriptURL":return N(ve)}return ve},Zt=function(E,ee,de,ve){try{return de?E.setAttributeNS(de,ee,ve):E.setAttribute(ee,ve),rn(E)?(Yt(E),!1):!0}catch{return sr(ee,E),!1}},xa=function(E,ee){return Fn&&kt(q2,ee)?!0:si(E)==="attributename"&&Ku(ee,"href")!==-1},ka=function(E,ee){if(Un(le.beforeSanitizeAttributes,E,null),Io(E,ee))return;const de=ie(E);if(!de||rn(E))return;we=mi(le.uponSanitizeAttribute,we,je,wn);const ve={attrName:"",attrValue:"",keepAttr:!0,allowedAttributes:we,forceKeepAttr:void 0};let Ee=de.length;const Be=Ue(ne(E));for(;Ee--;){const He=de[Ee];if(!He)continue;const Cn=He.name,uo=He.namespaceURI,kr=He.value,wr=Ue(Cn),Wr=kr;let Vn=Cn==="value"?Wr:E2(Wr),vi=!1;if(ve.attrName=wr,ve.attrValue=Vn,ve.keepAttr=!0,ve.forceKeepAttr=void 0,Un(le.uponSanitizeAttribute,E,ve),Vn=ve.attrValue,Pn&&(wr==="id"||wr==="name")&&Ku(Vn,lt)!==0&&(sr(Cn,E,He),Vn=lt+Vn,vi=!0),xa(Cn,Vn)){sr(Cn,E,He);continue}if(!ve.forceKeepAttr){if(!ve.keepAttr){sr(Cn,E,He);continue}if(!kn&&kt(Vh,Vn)){sr(Cn,E,He);continue}if(_n&&(Vn=Br(Vn)),!Ce(Be,wr,Vn)){sr(Cn,E,He);continue}Vn=xn(Be,wr,uo,Vn),Vn!==Wr&&Zt(E,Cn,uo,Vn)&&vi&&Lh(r.removed)}}Un(le.afterSanitizeAttributes,E,null),Io(E,ee)},Hi=function(E,ee){U(E,ee),ka(E,ee),jn(E.content)&&wa(E.content)},wa=function(E){let ee=null;const de=jr(E);for(Un(le.beforeSanitizeShadowDOM,E,null);ee=de.nextNode();)if(Un(le.uponSanitizeShadowNode,ee,null),Hi(ee,E),z(ee)===Qn.element){const ve=P(ee);jn(ve)&&(Zr(ve),wa(ve))}_n&&he(E),Un(le.afterSanitizeShadowDOM,E,null)},Zr=function(E){const ee=[{node:E,shadow:null}];for(;ee.length>0;){const de=ee.pop();if(de.shadow){wa(de.shadow);continue}const ve=de.node,Ee=z(ve)===Qn.element,Be=L(ve);if(Be)for(let He=Be.length-1;He>=0;--He)ee.push({node:Be[He],shadow:null});if(Ee){const He=j?j(ve):null;if(typeof He=="string"&&Ue(He)==="template"){const Cn=ve.content;jn(Cn)&&ee.push({node:Cn,shadow:null})}}if(Ee){const He=P(ve);jn(He)&&ee.push({node:null,shadow:He},{node:He,shadow:null})}}},vl=function(E){let ee=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{},de=null,ve=null,Ee=null,Be=null;if(_r=!E,_r&&(E="<!-->"),typeof E!="string"&&!hr(E)&&(E=N2(E),typeof E!="string"))throw Ro("dirty is not a string, aborting");if(!r.isSupported)return E;it?(Ie=Wn,we=wn):jt(ee),qt=Gt,r.removed=[];const He=St&&typeof E!="string"&&hr(E);let Cn=[];const uo=Hn,kr=an;if(He){co(E),Cn=Ko(E);const Vn=ne(E);if(typeof Vn=="string"){const vi=Ue(Vn);if(!Ie[vi]||Ze[vi])throw Mr(E,Cn),Ro("root node is forbidden and cannot be sanitized in-place")}if(rn(E))throw Mr(E,Cn),Ro("root node is clobbered and cannot be sanitized in-place");Hn=Hu(),an=w2()}else if(hr(E))de=Xo("<!---->"),ve=de.ownerDocument.importNode(E,!0),ve.nodeType===Qn.element&&ve.nodeName==="BODY"||ve.nodeName==="HTML"?de=ve:de.appendChild(ve),Zr(de);else{if(!ft&&!_n&&!On&&E.indexOf("<")===-1)return Z(E);if(de=Xo(E),!de)return ft?null:pt?V:""}de&&at&&Yt(de.firstChild);const wr=He?E:de;try{He&&Zr(E);const Vn=jr(wr);for(;Ee=Vn.nextNode();)Hi(Ee,wr);He&&$i(E,Cn)}catch(Vn){throw He&&Mr(E,Cn),Vn}finally{Hn=uo,an=kr}if(He){if(Eo(E,Cn))throw Ro("a node selected for removal could not be safely returned; refusing to sanitize in place");return _n&&zr(E),E}if(ft){if(_n&&zr(de),$n)for(Be=G.call(de.ownerDocument);de.firstChild;)Be.appendChild(de.firstChild);else Be=de;return(we.shadowroot||we.shadowrootmode)&&(Be=me.call(i,Be,!0)),Be}_n&&he(de);let Wr=On?de.outerHTML:de.innerHTML;return On&&Ie["!doctype"]&&de.ownerDocument&&de.ownerDocument.doctype&&de.ownerDocument.doctype.name&&kt(H2,de.ownerDocument.doctype.name)&&(Wr="<!DOCTYPE "+de.ownerDocument.doctype.name+`>
`+Wr),Z(Wr)};return r.sanitize=function(xe){let E=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{};const ee=qt,de=Ie,ve=we,Ee=r.removed;qt=null;try{return vl(xe,E)}finally{qt=ee,ee&&(it||jt(ee),Ie=de,we=ve,r.removed=Ee)}},r.setConfig=function(){let xe=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{};jt(xe),it=!0,Wn=Ie,wn=we},r.clearConfig=function(){Gt=null,it=!1,Wn=null,wn=null,F=pe,V=""},r.isValidAttribute=function(xe,E,ee){Gt||jt({});const de=Ue(xe),ve=Ue(E);return typeof ee=="string"&&(xa(E,ee)||!kn&&kt(Vh,ee))?!1:Ce(de,ve,ee)},r.addHook=function(xe,E){typeof E=="function"&&pr(le,xe)&&$l(le[xe],E)},r.removeHook=function(xe,E){if(pr(le,xe)){if(E!==void 0){const ee=_2(le[xe],E);return ee===-1?void 0:x2(le[xe],ee,1)[0]}return Lh(le[xe])}},r.removeHooks=function(xe){pr(le,xe)&&(le[xe]=[])},r.removeAllHooks=function(){le=Kh()},r}var Gh=Ng();function n6(e){return Gh.isSupported?Gh.sanitize(e,{USE_PROFILES:{svg:!0,svgFilters:!0},FORBID_TAGS:["script","foreignObject"]}):""}var t6=/^([a-z][a-z0-9+.-]*):/i,r6=/[\u0000-\u0020\u007f-\u009f\u00ad\u200b-\u200d\u2028\u2029\ufeff]/g,o6=["http","https"];function i6(e){var r,o=e.replace(r6,"");if(!o)return null;var i=(r=t6.exec(o))===null||r===void 0?void 0:r[1].toLowerCase();return i?o6.includes(i)||o.toLowerCase().startsWith("data:image/svg+xml")?e.trim():null:e.trim()}var a6=/<foreignObject[\s>/]/i,l6='<svg xmlns="http://www.w3.org/2000/svg"></svg>';function s6(e){return a6.test(e)}function c6(e){return e.includes("<svg")?"data:image/svg+xml;charset=utf-8,"+encodeURIComponent(e):e}var d6=function(){var e=f.useState(!1),r=en(e,2),o=r[0],i=r[1];return f.useEffect((function(){return i(!0),function(){i(!1)}}),[]),o},Je=function(e,r){var o=""+(r??"");return"".concat(e).concat(o&&"_".concat(o))},Ye,qh,zn;(function(e){e.EMPTY_STATE="empty-state",e.TRANSITION_VIEW="transition-view",e.TEXT_AREA="text-area",e.EDITABLE_TEXT="editable-text",e.TIPSEEN_MEDIA="tipseen-media",e.INDICATOR="indicator",e.BADGE="badge",e.TITLE="title",e.TEXT="text",e.COMBOBOX="combobox",e.COMBOBOX_CATEGORY="combobox-category",e.COMBOBOX_OPTION="combobox-option",e.COLOR_PICKER="color-picker",e.CHECKBOX="checkbox",e.CHECKBOX_LABEL="checkbox-label",e.CHECKBOX_CHECKBOX="checkbox-checkbox",e.DROPDOWN="dropdown",e.DROPDOWN_OPTION_CONTENT="dropdown-option-content",e.BUTTON="button",e.BUTTON_GROUP="button-group",e.CLICKABLE="clickable",e.VIRTUALIZED_LIST="virtualized-list",e.VIRTUALIZED_GRID="virtualized-grid",e.TEXT_FIELD="text-field",e.TEXT_FIELD_SECONDARY_BUTTON="text-field-secondary-button",e.SEARCH="search",e.CLEAN_SEARCH_BUTTON="clean-search-button",e.COLOR_PICKER_ITEM="color-picker-item",e.ICON_BUTTON="icon-button",e.SVG_ICON="svg-icon",e.CHIP="chip",e.RADIO_BUTTON="radio-button",e.RADIO_BUTTON_LABEL="radio-button-label",e.RADIO_BUTTON_CONTROL="radio-button-control",e.TAB="tab",e.TAB_PANEL="tab-panel",e.TAB_PANELS="tab-panels",e.TAB_LIST="tab-list",e.TABS_CONTEXT="tabs-context",e.ALERT_BANNER="alert-banner",e.ALERT_BANNER_BUTTON="alert-banner-button",e.ALERT_BANNER_LINK="alert-banner-link",e.ALERT_BANNER_TEXT="alert-banner-text",e.ATTENTION_BOX="attention-box",e.BOX="box",e.AVATAR="avatar",e.AVATAR_BADGE="avatar-badge",e.AVATAR_CONTENT="avatar-content",e.BREADCRUMB_ITEM="breadcrumb-item",e.BREADCRUMBS_BAR="breadcrumbs-bar",e.BREADCRUMB_MENU="breadcrumb-menu",e.BREADCRUMB_MENU_ITEM="breadcrumb-menu-item",e.PROGRESS_BAR="progress-bar",e.BAR="bar",e.BAR_PRIMARY="bar-primary",e.BAR_SECONDARY="bar-secondary",e.COLOR_PICKER_ITEM_COMPONENT="color-picker-item-component",e.COUNTER="counter",e.MENU="menu",e.OPTION="option",e.EXPAND_COLLAPSE="expand-collapse",e.EDITABLE_INPUT="editable-input",e.EDITABLE_HEADING="editable-heading",e.HEADING="heading",e.LABEL="label",e.LINK="link",e.MENU_DIVIDER="menu-divider",e.MENU_ITEM="menu-item",e.MENU_ITEM_BUTTON="menu-item-button",e.MENU_TITLE="menu-title",e.MENU_TITLE_CAPTION="menu-title-caption",e.MENU_GRID_ITEM="menu-grid-item",e.MENU_BUTTON="menu-button",e.STEP_INDICATOR="step-indicator",e.STEPS="steps",e.STEPS_FORWARD_COMMAND="steps-forward-command",e.STEPS_BACKWARD_COMMAND="steps-backward-command",e.MULTI_STEP_INDICATOR="multi-step-indicator",e.SKELETON="skeleton",e.SPLIT_BUTTON="split-button",e.SPLIT_BUTTON_PRIMARY_BUTTON="split-button-primary-button",e.SPLIT_BUTTON_SECONDARY_BUTTON="split-button-secondary-button",e.TEXT_WITH_HIGHLIGHT="text-with-highlight",e.TOAST="toast",e.TOAST_CONTENT="toast-content",e.TOAST_LINK="toast-link",e.TOAST_BUTTON="toast-button",e.TOAST_CLOSE_BUTTON="toast-close-button",e.TOGGLE="toggle",e.TIPSEEN="tipseen",e.TIPSEEN_CONTENT="tipseen-content",e.TIPSEEN_CONTENT_SUBMIT="tipseen-content-submit",e.TIPSEEN_CONTENT_DISMISS="tipseen-content-dismiss",e.TIPSEEN_TITLE="tipseen-title",e.DIVIDER="divider",e.DATEPICKER="date-picker",e.DATEPICKER_HEADER="date-picker-header",e.DATEPICKER_YEAR_SELECTION="date-picker-year-selection",e.LOADER="loader",e.ICON="icon",e.RESPONSIVE_LIST="responsive-list",e.LIST="list",e.LIST_TITLE="list-title",e.MODAL="modal",e.MODAL_OVERLAY="modal-overlay",e.MODAL_HEADER="modal-header",e.MODAL_CLOSE_BUTTON="modal-close-button",e.MODAL_CONTENT="modal-content",e.MODAL_FOOTER="modal-footer",e.MODAL_MEDIA="modal-media",e.MODAL_BASIC_LAYOUT="modal-basic-layout",e.MODAL_SIDE_BY_SIDE_LAYOUT="modal-side-by-side-layout",e.MODAL_MEDIA_LAYOUT="modal-media-layout",e.FORMATTED_NUMBER="formatted-number",e.HIDDEN_TEXT="hidden-text",e.DIALOG_CONTENT_CONTAINER="dialog-content-container",e.FLEX="flex",e.TOOLTIP="tooltip",e.DIALOG="dialog",e.TABLE="table",e.TABLE_CONTAINER="table-container",e.TABLE_BODY="table-body",e.TABLE_VIRTUALIZED_BODY="table-virtualized-body",e.TABLE_CELL="table-cell",e.TABLE_HEADER="table-header",e.TABLE_HEADER_CELL="table-header-cell",e.TABLE_ROW="table-row",e.TABLE_ROW_MENU="table-row-menu",e.INFO="info"})(Ye||(Ye={})),(function(e){e.RIGHT_ARROW="{arrowright}",e.LEFT_ARROW="{arrowleft}",e.UP_ARROW="{arrowup}",e.DOWN_ARROW="{arrowdown}",e.TAB="#TAB#",e.ENTER="{enter}",e.PAGE_UP="{pageup}",e.PAGE_DOWN="{pagedown}"})(qh||(qh={})),(function(e){e.ACCORDION="Accordion",e.ALERT_BANNER="AlertBanner",e.ATTENTION_BOX="AttentionBox",e.AVATAR="Avatar",e.AVATAR_GROUP="AvatarGroup",e.BADGE="Badge",e.BOX="Box",e.BREADCRUMBS_BAR="BreadcrumbsBar",e.BUTTON="Button",e.BUTTON_GROUP="ButtonGroup",e.CHECKBOX="Checkbox",e.CHIPS="Chips",e.COLOR_PICKER="ColorPicker",e.COMBOBOX="Combobox",e.COUNTER="Counter",e.DATE_PICKER="DatePicker",e.DIALOG="Dialog",e.DIVIDER="Divider",e.DROPDOWN="Dropdown",e.EMPTY_STATE="EmptyState",e.EDITABLE_HEADING="EditableHeading",e.EDITABLE_TEXT="EditableText",e.EXPAND_COLLAPSE="ExpandCollapse",e.FLEX="Flex",e.HEADING="Heading",e.ICON="Icon",e.ICON_BUTTON="IconButton",e.LABEL="Label",e.PROGRESS_BAR="ProgressBar",e.LINK="Link",e.LIST="List",e.LIST_TITLE="ListTitle",e.LOADER="Loader",e.MENU="Menu",e.MENU_BUTTON="MenuButton",e.MODAL="Modal",e.MULTI_STEP_INDICATOR="MultiStepIndicator",e.NUMBER_FIELD="NumberField",e.RADIO_BUTTON="RadioButton",e.SEARCH="Search",e.SKELETON="Skeleton",e.SLIDER="Slider",e.SPLIT_BUTTON="SplitButton",e.STEPS="Steps",e.TAB="Tab",e.TABLE="Table",e.TEXT="Text",e.TEXT_AREA="TextArea",e.TEXT_FIELD="TextField",e.TEXT_WITH_HIGHLIGHT="TextWithHighlight",e.THEME_PROVIDER="ThemeProvider",e.TIPSEEN="Tipseen",e.TOAST="Toast",e.TOGGLE="Toggle",e.TOOLTIP="Tooltip",e.VIRTUALIZED_GRID="VirtualizedGrid",e.VIRTUALIZED_LIST="VirtualizedList",e.INFO="Info"})(zn||(zn={}));function Xh(e){return e.replace(/fill=".*?"/g,'fill="'.concat(arguments.length>1&&arguments[1]!==void 0?arguments[1]:"currentColor",'"'))}var Ag=function(e){var r=e.className,o=e.ref,i=e.src,s=e["aria-label"],c=e.replaceToCurrentColor,u=c!==void 0&&c,p=e.customColor,m=e.size,h=e.id,g=e["data-testid"],y=Eg({isClickable:!1,label:s,isDecorationOnly:e["aria-hidden"]}),_=d6(),S=f.useState(null),O=en(S,2),w=O[0],C=O[1],L=typeof i=="string"?i6(i):null,M=f.useCallback((function(T){return s6(T)?(C(L),l6):n6(u?Xh(T,"currentColor"):p?Xh(T,p):T)}),[u,p,L]);if(!L)return null;var P=Oh.default||Oh,I=x.createElement("div",{className:r,id:h});return _?w===L?x.createElement("img",Object.assign({},y,{src:c6(L),alt:s||"",className:r,width:m,height:m,id:h,"data-testid":g||Je(Ye.SVG_ICON,h),"data-vibe":zn.ICON})):x.createElement(P,Object.assign({innerRef:o},y,{loader:I,src:L,className:r,preProcessor:M,width:m,height:m,id:h,"data-testid":g||Je(Ye.SVG_ICON,h),"data-vibe":zn.ICON}),I):I},u6=f.forwardRef((function(e,r){var o=e.id,i=e.onClick,s=e["aria-label"],c=e.tabIndex,u=e.icon,p=e.role,m=p===void 0?"img":p,h=e["data-testid"],g=typeof u=="function";return x.createElement("span",{"aria-hidden":e["aria-hidden"],className:oe(e.className,"fa",g?"":u),onClick:i,ref:r,"aria-label":s,tabIndex:c,role:m,id:o,"data-testid":h,"data-vibe":zn.ICON},g&&x.createElement(u,null))})),Ju={icon:"icon_cb747edd48",noFocusStyle:"noFocusStyle_e6053c6c5a",clickable:"clickable_48948261f9"};(function(e){var r="s_id-039c30c54242_4_0_12";if(typeof document<"u"){var o=document.head||document.getElementsByTagName("head")[0];if(o.querySelector("#"+r))return;var i=document.createElement("style");i.id=r,o.firstChild?o.insertBefore(i,o.firstChild):o.appendChild(i),i.appendChild(document.createTextNode(e))}else globalThis.injectedStyles&&(globalThis.injectedStyles[r]=e)})(`.icon_cb747edd48 {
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
}`);var Dc;(function(e){e.ALT="altKey",e.META="metaKey",e.CTRL="ctrlKey",e.SHIFT="shiftKey",e.CTRL_OR_META="ctrlOrMetaKey"})(Dc||(Dc={}));function Et(e){var r=e.keys,o=r===void 0?[]:r,i=e.callback,s=e.modifier,c=e.withoutAnyModifier,u=e.ref,p=e.ignoreDocumentFallback,m=p!==void 0&&p,h=e.capture,g=h!==void 0&&h,y=e.preventDefault,_=y!==void 0&&y,S=e.stopPropagation,O=S!==void 0&&S,w=e.keyEventName,C=w===void 0?"keydown":w,L=f.useRef(ls()?document.body:null),M=f.useCallback((function(P){o.includes(P.key)&&(s&&!(function(I,T){return T===Dc.CTRL_OR_META?I.ctrlKey||I.metaKey:I[T]})(P,s)||c&&!(function(I){return!Object.values(Et.modifiers).some((function(T){if(T!=="ctrlOrMetaKey")return!!I[T]}))})(P)||(_&&P.preventDefault(),O&&P.stopPropagation(),i(P)))}),[o,s,c,_,O,i]);rr({eventName:C,callback:M,ref:u||(m?null:L),capture:g})}Et.modifiers=Dc;var or={ENTER:"Enter",SPACE:" ",ESCAPE:"Escape",LEFT_ARROW:"ArrowLeft",RIGHT_ARROW:"ArrowRight",TAB:"Tab"},f6=["Enter"," "],p6=["Enter"],m6=["Escape"],Lg=["End"],Rg=["Home"],v6=[or.ENTER,or.SPACE];function h6(e){var r=e.onClick,o=e.className,i=e.clickable,s=e.ignoreFocusStyle,c=e.isDecorationOnly,u=e.label,p=e.externalTabIndex,m=f.useRef(null),h=f.useCallback((function(O){document.activeElement===m.current&&r(O)}),[m,r]),g=f.useCallback((function(O){O.preventDefault()}),[]),y=f.useMemo((function(){return oe(Ju.icon,o,fe(fe({},Ju.clickable,i),Ju.noFocusStyle,s))}),[i,o,s]);rr({eventName:"mousedown",callback:g,ref:m}),Et({keys:v6,ref:m,callback:h,ignoreDocumentFallback:!0,capture:!0,stopPropagation:!0,preventDefault:!0});var _=f.useCallback((function(O){(r||yr)(O)}),[r]),S=Eg({isClickable:i,label:u,isDecorationOnly:c});return S.tabIndex=p??S.tabIndex,{screenReaderAccessProps:S,onClickCallback:_,computedClassName:y,onEnterCallback:h,iconRef:m}}function nt(){for(var e=arguments.length,r=Array(e),o=0;e>o;o++)r[o]=arguments[o];var i=f.useRef(null);return lo((function(){r.forEach((function(s){s&&(typeof s=="function"?s(i.current):s.current=i.current)}))}),[r]),i}var yt=f.forwardRef((function(e,r){var o=e.id,i=e.icon,s=i===void 0?"":i,c=e.type,u=c===void 0?"svg":c,p=e.size,m=p===void 0?16:p,h=e.ignoreFocusStyle,g=e.tabindex,y=e.style,_=e.useCurrentColor,S=_!==void 0&&_,O=e.customColor,w=e["data-testid"],C=h6({label:e.label,className:e.className,isDecorationOnly:e["aria-hidden"],ignoreFocusStyle:h!==void 0&&h,externalTabIndex:g&&+g||void 0}),L=C.screenReaderAccessProps,M=C.onClickCallback,P=C.computedClassName,I=nt(r,C.iconRef);if(!s)return null;var T=typeof s=="function",j=w||Je(Ye.ICON,o);return u==="svg"||T||ga(s)=="object"?(function(Q,z){return x.createElement(Q,Object.assign({},z,{"data-testid":z["data-testid"]||Je(Ye.ICON,z.id),"data-vibe":zn.ICON}))})(s,Object.assign(Object.assign({id:o},L),{ref:T?void 0:I,size:""+m,className:P,style:y,"data-testid":j})):u==="src"?x.createElement(Ag,Object.assign({id:o,src:s},L,{className:oe(P),replaceToCurrentColor:S,customColor:O,size:m,"data-testid":j})):x.createElement(u6,Object.assign({id:o},L,{className:oe(P),onClick:M,ref:I,icon:s,"data-testid":j}))})),uc={loaderContainer:"loaderContainer_8db9a18bec",circleLoaderSpinnerBackground:"circleLoaderSpinnerBackground_a7cdf1aa00",circleLoaderSpinner:"circleLoaderSpinner_defbeab1ec",circleLoaderSpinnerPath:"circleLoaderSpinnerPath_e1fc324a58"};(function(e){var r="s_id-dcd4d8f866fa_4_0_10";if(typeof document<"u"){var o=document.head||document.getElementsByTagName("head")[0];if(o.querySelector("#"+r))return;var i=document.createElement("style");i.id=r,o.firstChild?o.insertBefore(i,o.firstChild):o.appendChild(i),i.appendChild(document.createTextNode(e))}else globalThis.injectedStyles&&(globalThis.injectedStyles[r]=e)})(`.loaderContainer_8db9a18bec {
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
}`);var g6={xs:16,small:24,medium:40,large:64},Yh={primary:"primary-color",secondary:"secondary-text-color",onPrimary:"text-color-on-inverted",dark:"primary-text-color"},ed=f.forwardRef((function(e,r){var o=e.className,i=e.wrapperClassName,s=e.size,c=e.color,u=e.hasBackground,p=u!==void 0&&u,m=e.id,h=e["data-testid"],g=f.useMemo((function(){var _=typeof s=="string"?g6[s]:s;if(typeof _=="number")return{width:_,height:_}}),[s]),y=f.useMemo((function(){if(Yh[c])return"var(--".concat(Yh[c],")")}),[c]);return x.createElement("div",{className:oe(uc.loaderContainer,i),ref:r,role:"alert",title:"loading",style:g,id:m,"data-testid":h||Je(Ye.LOADER,m)},x.createElement("svg",{className:oe(uc.circleLoaderSpinner,o),viewBox:"0 0 50 50",color:y,"aria-hidden":!0},p&&x.createElement("circle",{className:uc.circleLoaderSpinnerBackground,cx:"25",cy:"25",r:"20",fill:"none",strokeWidth:"5"}),x.createElement("circle",{className:uc.circleLoaderSpinnerPath,cx:"25",cy:"25",r:"20",fill:"none",strokeWidth:"5"})))}));function mn(e,r){return r&&e[r]?e[r]:""}function Xf(e,r){if(typeof e!="function"||r!=null&&typeof r!="function")throw new TypeError("Expected a function");const o=function(...i){const s=r?r.apply(this,i):i[0],c=o.cache;if(c.has(s))return c.get(s);const u=e.apply(this,i);return o.cache=c.set(s,u)||c,u};return o.cache=new(Xf.Cache||Map),o}Xf.Cache=Map;function b6(e){return typeof e=="function"}function Pg(e){var r=arguments.length>1&&arguments[1]!==void 0&&arguments[1];return function(o){for(var i=0;e.length>i;i++){var s=e[i];try{var c=void 0;if(b6(s)?c=s(o):s&&(s.current=o),c===!1&&r)return}catch(u){return void console.error(u)}}}}function ko(e){var r=arguments.length>1&&arguments[1]!==void 0&&arguments[1];return function(o){for(var i=0;e.length>i;i++){var s=e[i];try{if((s&&s(o))===!1&&r)return}catch(c){return void console.error(c)}}}}function Zh(e){return __(e)?e:[e]}function vn(){}var ot=f.forwardRef((function(e,r){var o=e.className,i=e.children,s=e.kind,c=s===void 0?"primary":s,u=e.onClick,p=u===void 0?vn:u,m=e.name,h=e.size,g=h===void 0?"medium":h,y=e.color,_=y===void 0?"primary":y,S=e.disabled,O=S!==void 0&&S,w=e.rightIcon,C=w===void 0?null:w,L=e.leftIcon,M=L===void 0?null:L,P=e.success,I=P!==void 0&&P,T=e.successText,j=T===void 0?"":T,Q=e.successIcon,z=Q===void 0?null:Q,ne=e.style,q=e.loading,W=q!==void 0&&q,ie=e.loaderClassName,F=e.active,V=F!==void 0&&F,pe=e.activeButtonClassName,re=e.id,te=e.marginRight,A=te!==void 0&&te,$=e.marginLeft,Z=$!==void 0&&$,N=e.type,B=N===void 0?"button":N,J=e.onMouseDown,H=J===void 0?vn:J,se=e["aria-label"],G=e.rightFlat,X=G!==void 0&&G,me=e.leftFlat,le=me!==void 0&&me,_e=e.preventClickAnimation,Te=_e!==void 0&&_e,Pe=e.noSidePadding,Se=Pe!==void 0&&Pe,nn=e.onFocus,qe=nn===void 0?vn:nn,on=e.onBlur,Xe=on===void 0?vn:on,dn=e["aria-labelledby"],Ie=e.defaultTextColorOnPrimaryColor,Me=Ie===void 0?_g:Ie,we=e["aria-expanded"],je=e["aria-haspopup"],Fe=e["aria-controls"],Ze=e["aria-describedby"],un=e["aria-hidden"],fn=e["aria-pressed"],Oe=e.blurOnMouseUp,Ae=Oe===void 0||Oe,ln=e["data-testid"],kn=e.insetFocus,_n=kn!==void 0&&kn,Fn=e.tabIndex,On=f.useRef(null),it=nt(r,On),Wn=B_({isLoading:W}).loading;f.useEffect((function(){if((_==="on-primary-color"||_==="fixed-light")&&c==="primary"&&On.current){var hn=On.current;hn.style.color=xg(hn,Me)}}),[c,On,_,Me]);var wn=f.useCallback((function(){var hn=On.current;!O&&hn&&Ae&&hn.blur()}),[O,On,Ae]),at=f.useCallback((function(hn){O||Wn||I?hn.preventDefault():p&&p(hn)}),[p,O,Wn,I]),ft=f.useCallback((function(hn){O||Wn||I?hn.preventDefault():H&&H(hn)}),[H,O,Wn,I]),$n=f.useMemo((function(){var hn,St=I?"positive":_;return oe(o,ht.button,mn(ht,et("size-"+g)),mn(ht,et("kind-"+c)),mn(ht,et("color-"+St)),(fe(fe(fe(fe(fe(fe(fe(fe(fe(fe(hn={},ht.success,I),mn(ht,et("color-"+St+"-active")),V),pe,V),ht.marginRight,A),ht.marginLeft,Z),ht.rightFlat,X),ht.leftFlat,le),ht.preventClickAnimation,Te),ht.noSidePadding,Se),ht.disabled,O),fe(hn,ht.insetFocusStyle,_n)))}),[I,_,o,g,c,V,pe,A,Z,X,le,Te,Se,O,_n]),pt=f.useMemo((function(){return{ref:it,type:B,className:$n,name:m,onMouseUp:wn,style:ne,onClick:at,id:re,onFocus:qe,onBlur:Xe,tabIndex:Fn??(O||un?-1:void 0),"data-testid":ln||Je(Ye.BUTTON,re),"data-vibe":zn.BUTTON,onMouseDown:ft,"aria-disabled":O,"aria-busy":Wn,"aria-labelledby":dn,"aria-label":se,"aria-haspopup":je,"aria-expanded":we,"aria-controls":Fe,"aria-describedby":Ze,"aria-hidden":un,"aria-pressed":fn}}),[it,B,$n,m,wn,ne,at,re,qe,Xe,Fn,ln,ft,O,Wn,dn,se,je,we,Fe,Ze,un,fn]),Rn=f.useCallback((function(hn){if(typeof hn=="function")switch(g){case"xxs":case"xs":return 16;default:return 20}}),[g]),Pn=f.useMemo((function(){return x.Children.toArray(i).some(Boolean)}),[i]),lt=f.useMemo((function(){return x.createElement(x.Fragment,null,M?x.createElement(yt,{type:"font",icon:M,size:Rn(M),className:oe(fe({},ht.leftIcon,Pn)),ignoreFocusStyle:!0}):null,i,C?x.createElement(yt,{type:"font",icon:C,size:Rn(C),className:oe(fe({},ht.rightIcon,Pn)),ignoreFocusStyle:!0}):null)}),[i,Pn,Rn,M,C]);return Wn?x.createElement("button",Object.assign({},pt,{key:re+"-loading"}),x.createElement("span",{className:oe(ht.loader,ie)},x.createElement(ed,{className:ht.loaderSvg}),x.createElement("span",{"aria-hidden":!0,className:ht.textPlaceholder},lt))):I?x.createElement("button",Object.assign({},pt,{key:re+"-success"}),x.createElement("span",{className:ht.successContent},z?x.createElement(yt,{type:"font",icon:z,size:Rn(z),className:oe(fe({},ht.leftIcon,!!j)),ignoreFocusStyle:!0}):null,j),x.createElement("span",{"aria-hidden":"true",className:ht.textPlaceholder},lt)):x.createElement("button",Object.assign({},pt,{key:re+"-button"}),lt)})),ta={tooltip:"tooltip_dcb915c890",image:"image_7f03db4ae1",title:"title_576831bdbb",content:"content_941582fdff",paddingSizeMd:"paddingSizeMd_979443f1d5",tooltipWhiteLink:"tooltipWhiteLink_3543cf4990",arrow:"arrow_20837bf758",dark:"dark_c873008d4e",primary:"primary_e54742ab92"};(function(e){var r="s_id-9f2070a53c2f_4_0_24";if(typeof document<"u"){var o=document.head||document.getElementsByTagName("head")[0];if(o.querySelector("#"+r))return;var i=document.createElement("style");i.id=r,o.firstChild?o.insertBefore(i,o.firstChild):o.appendChild(i),i.appendChild(document.createTextNode(e))}else globalThis.injectedStyles&&(globalThis.injectedStyles[r]=e)})(`/* stylelint-disable */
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
}`);var Kl={container:"container_b7303cd9a5",justifyStart:"justifyStart_1613c43c09",justifyEnd:"justifyEnd_cb20b10a7b",justifyCenter:"justifyCenter_b1d6b17f3a",justifySpaceBetween:"justifySpaceBetween_52f15a0e33",justifySpaceAround:"justifySpaceAround_d21920ff1e",justifyInital:"justifyInital_140bb04f8e",alignStart:"alignStart_8dae80f44f",alignEnd:"alignEnd_eeff4a0142",alignCenter:"alignCenter_29f3b994a6",alignStretch:"alignStretch_c5210fd72e",alignBaseline:"alignBaseline_4168925071",alignInitial:"alignInitial_e6dad4da67",directionColumn:"directionColumn_60d7c307b7",wrap:"wrap_91e5837480"};(function(e){var r="s_id-3ad7193e0a34_4_0_14";if(typeof document<"u"){var o=document.head||document.getElementsByTagName("head")[0];if(o.querySelector("#"+r))return;var i=document.createElement("style");i.id=r,o.firstChild?o.insertBefore(i,o.firstChild):o.appendChild(i),i.appendChild(document.createTextNode(e))}else globalThis.injectedStyles&&(globalThis.injectedStyles[r]=e)})(`.container_b7303cd9a5 {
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
}`);function y6(e){return f.useCallback((function(r){r.key!==or.SPACE&&r.key!==or.ENTER||e(r)}),[e])}function Yf(e,r){var o=e.onClick,i=o===void 0?vn:o,s=e.onMouseDown,c=s===void 0?vn:s,u=e.onMouseEnter,p=u===void 0?vn:u,m=e.onMouseLeave,h=m===void 0?vn:m,g=e.disabled,y=g!==void 0&&g,_=e.id,S=e["data-testid"],O=e.role,w=O===void 0?"button":O,C=e.tabIndex,L=C===void 0?0:C,M=e["aria-label"],P=e["aria-hidden"],I=e["aria-haspopup"],T=e["aria-expanded"],j=y6(i),Q=f.useRef(null);return{ref:nt(r,Q),id:_,"data-testid":S||Je(Ye.CLICKABLE,_),onClick:y?void 0:i,onKeyDown:y?void 0:j,onMouseDown:c,onMouseEnter:p,onMouseLeave:h,tabIndex:y?-1:L,role:w,"aria-label":M,"aria-hidden":P,"aria-haspopup":I,"aria-expanded":T}}var ef={clickable:"clickable_43f844bc7c",disabled:"disabled_f6479c5762",disableTextSelection:"disableTextSelection_b2342436a2"};(function(e){var r="s_id-1682472bae1f_4_0_13";if(typeof document<"u"){var o=document.head||document.getElementsByTagName("head")[0];if(o.querySelector("#"+r))return;var i=document.createElement("style");i.id=r,o.firstChild?o.insertBefore(i,o.firstChild):o.appendChild(i),i.appendChild(document.createTextNode(e))}else globalThis.injectedStyles&&(globalThis.injectedStyles[r]=e)})(`/* stylelint-disable */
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
}`);var jc=f.forwardRef((function(e,r){var o=e.elementType,i=o===void 0?"div":o,s=e.className,c=s===void 0?"":s,u=e.children,p=e.role,m=e.onClick,h=e.enableTextSelection,g=h!==void 0&&h,y=e.onMouseDown,_=e.onMouseEnter,S=e.onMouseLeave,O=e.tabIndex,w=e.disabled,C=w!==void 0&&w,L=e.style,M=Yf({onClick:m===void 0?yr:m,onMouseDown:y===void 0?yr:y,onMouseEnter:_===void 0?yr:_,onMouseLeave:S===void 0?yr:S,disabled:C,id:e.id,"data-testid":e["data-testid"],role:p===void 0?"button":p,tabIndex:O===void 0?0:O,"aria-label":e["aria-label"],"aria-hidden":e["aria-hidden"],"aria-haspopup":e["aria-haspopup"],"aria-expanded":e["aria-expanded"]},r),P=oe(ef.clickable,c,fe(fe({},ef.disabled,C),ef.disableTextSelection,!g));return x.createElement(i,Object.assign(Object.assign({},M),{className:P,style:L}),u)})),Mt=f.forwardRef((function(e,r){var o=e.className,i=e.id,s=e.elementType,c=s===void 0?"div":s,u=e.direction,p=u===void 0?"row":u,m=e.wrap,h=m!==void 0&&m,g=e.children,y=e.justify,_=y===void 0?"start":y,S=e.align,O=S===void 0?"center":S,w=e.flex,C=e.gap,L=e.onClick,M=e.onMouseDown,P=e.style,I=e["aria-labelledby"],T=e["aria-label"],j=e.role,Q=e.tabIndex,z=e["data-testid"],ne=f.useRef(null),q=nt(r,ne),W=f.useMemo((function(){if(C)return typeof C=="number"?{gap:C+"px"}:{gap:{xs:"var(--space-4)",small:"var(--space-8)",medium:"var(--space-16)",large:"var(--space-24)"}[C]}}),[C]),ie=f.useMemo((function(){return w?["string","number"].includes(ga(w))?{flex:w}:ga(w)=="object"?{flexGrow:w.grow,flexShrink:w.shrink,flexBasis:w.basis}:{}:{}}),[w]),F=f.useMemo((function(){return Object.assign(Object.assign(Object.assign({},P),W),ie)}),[P,W,ie]),V=f.useMemo((function(){return L?{elementType:c,"aria-labelledby":I}:{"aria-labelledby":I}}),[L,c,I]);return x.createElement(L?jc:c,Object.assign({id:i,"data-testid":z},V,{ref:q,className:oe(Kl.container,mn(Kl,et("direction-"+p)),mn(Kl,et("justify-"+_)),mn(Kl,et("align-"+O)),o,fe({},Kl.wrap,h)),tabIndex:Q,onClick:L,onMouseDown:M,style:F,"aria-label":T,role:j}),g)})),Zf=mg();const fc=Jc(Zf),_6=["top","right","bottom","left"],il=Math.min,ma=Math.max,Bc=Math.round,pc=Math.floor,di=e=>({x:e,y:e}),x6={left:"right",right:"left",bottom:"top",top:"bottom"};function Mg(e,r,o){return ma(e,il(r,o))}function cl(e,r){return typeof e=="function"?e(r):e}function al(e){return e.split("-")[0]}function us(e){return e.split("-")[1]}function Dg(e){return e==="x"?"y":"x"}function Qf(e){return e==="y"?"height":"width"}function ji(e){const r=e[0];return r==="t"||r==="b"?"y":"x"}function Jf(e){return Dg(ji(e))}function k6(e,r,o){o===void 0&&(o=!1);const i=us(e),s=Jf(e),c=Qf(s);let u=s==="x"?i===(o?"end":"start")?"right":"left":i==="start"?"bottom":"top";return r.reference[c]>r.floating[c]&&(u=zc(u)),[u,zc(u)]}function w6(e){const r=zc(e);return[Tf(e),r,Tf(r)]}function Tf(e){return e.includes("start")?e.replace("start","end"):e.replace("end","start")}const Qh=["left","right"],Jh=["right","left"],C6=["top","bottom"],E6=["bottom","top"];function S6(e,r,o){switch(e){case"top":case"bottom":return o?r?Jh:Qh:r?Qh:Jh;case"left":case"right":return r?C6:E6;default:return[]}}function T6(e,r,o,i){const s=us(e);let c=S6(al(e),o==="start",i);return s&&(c=c.map(u=>u+"-"+s),r&&(c=c.concat(c.map(Tf)))),c}function zc(e){const r=al(e);return x6[r]+e.slice(r.length)}function I6(e){var r,o,i,s;return{top:(r=e.top)!=null?r:0,right:(o=e.right)!=null?o:0,bottom:(i=e.bottom)!=null?i:0,left:(s=e.left)!=null?s:0}}function jg(e){return typeof e!="number"?I6(e):{top:e,right:e,bottom:e,left:e}}function Fc(e){const{x:r,y:o,width:i,height:s}=e;return{width:i,height:s,top:o,left:r,right:r+i,bottom:o+s,x:r,y:o}}function e0(e,r,o){let{reference:i,floating:s}=e;const c=ji(r),u=Jf(r),p=Qf(u),m=al(r),h=c==="y",g=i.x+i.width/2-s.width/2,y=i.y+i.height/2-s.height/2,_=i[p]/2-s[p]/2;let S;switch(m){case"top":S={x:g,y:i.y-s.height};break;case"bottom":S={x:g,y:i.y+i.height};break;case"right":S={x:i.x+i.width,y};break;case"left":S={x:i.x-s.width,y};break;default:S={x:i.x,y:i.y}}const O=us(r);return O&&(S[u]+=_*(O==="end"?1:-1)*(o&&h?-1:1)),S}async function O6(e,r){var o;r===void 0&&(r={});const{x:i,y:s,platform:c,rects:u,elements:p,strategy:m}=e,{boundary:h="clippingAncestors",rootBoundary:g="viewport",elementContext:y="floating",altBoundary:_=!1,padding:S=0}=cl(r,e),O=jg(S),C=p[_?y==="floating"?"reference":"floating":y],L=Fc(await c.getClippingRect({element:(o=await(c.isElement==null?void 0:c.isElement(C)))==null||o?C:C.contextElement||await(c.getDocumentElement==null?void 0:c.getDocumentElement(p.floating)),boundary:h,rootBoundary:g,strategy:m})),M=y==="floating"?{x:i,y:s,width:u.floating.width,height:u.floating.height}:u.reference,P=await(c.getOffsetParent==null?void 0:c.getOffsetParent(p.floating)),I=await(c.isElement==null?void 0:c.isElement(P))&&await(c.getScale==null?void 0:c.getScale(P))||{x:1,y:1},T=Fc(c.convertOffsetParentRelativeRectToViewportRelativeRect?await c.convertOffsetParentRelativeRectToViewportRelativeRect({elements:p,rect:M,offsetParent:P,strategy:m}):M);return{top:(L.top-T.top+O.top)/I.y,bottom:(T.bottom-L.bottom+O.bottom)/I.y,left:(L.left-T.left+O.left)/I.x,right:(T.right-L.right+O.right)/I.x}}const N6=50,A6=async(e,r,o)=>{const{placement:i="bottom",strategy:s="absolute",middleware:c=[],platform:u}=o,p=u.detectOverflow?u:{...u,detectOverflow:O6},m=await(u.isRTL==null?void 0:u.isRTL(r));let h=await u.getElementRects({reference:e,floating:r,strategy:s}),{x:g,y}=e0(h,i,m),_=i,S=0;const O={};for(let w=0;w<c.length;w++){const C=c[w];if(!C)continue;const{name:L,fn:M}=C,{x:P,y:I,data:T,reset:j}=await M({x:g,y,initialPlacement:i,placement:_,strategy:s,middlewareData:O,rects:h,platform:p,elements:{reference:e,floating:r}});g=P??g,y=I??y,O[L]={...O[L],...T},j&&S<N6&&(S++,typeof j=="object"&&(j.placement&&(_=j.placement),j.rects&&(h=j.rects===!0?await u.getElementRects({reference:e,floating:r,strategy:s}):j.rects),{x:g,y}=e0(h,_,m)),w=-1)}return{x:g,y,placement:_,strategy:s,middlewareData:O}},L6=e=>({name:"arrow",options:e,async fn(r){const{x:o,y:i,placement:s,rects:c,platform:u,elements:p,middlewareData:m}=r,{element:h,padding:g=0}=cl(e,r)||{};if(h==null)return{};const y=jg(g),_={x:o,y:i},S=Jf(s),O=Qf(S),w=await u.getDimensions(h),C=S==="y",L=C?"top":"left",M=C?"bottom":"right",P=C?"clientHeight":"clientWidth",I=c.reference[O]+c.reference[S]-_[S]-c.floating[O],T=_[S]-c.reference[S],j=await(u.getOffsetParent==null?void 0:u.getOffsetParent(h));let Q=j?j[P]:0;(!Q||!await(u.isElement==null?void 0:u.isElement(j)))&&(Q=p.floating[P]||c.floating[O]);const z=I/2-T/2,ne=Q/2-w[O]/2-1,q=il(y[L],ne),W=il(y[M],ne),ie=Q-w[O]-W,F=Q/2-w[O]/2+z,V=Mg(q,F,ie),pe=!m.arrow&&us(s)!=null&&F!==V&&c.reference[O]/2-(F<q?q:W)-w[O]/2<0,re=pe?F<q?F-q:F-ie:0;return{[S]:_[S]+re,data:{[S]:V,centerOffset:F-V-re,...pe&&{alignmentOffset:re}},reset:pe}}}),R6=function(e){return e===void 0&&(e={}),{name:"flip",options:e,async fn(r){var o,i;const{placement:s,middlewareData:c,rects:u,initialPlacement:p,platform:m,elements:h}=r,{mainAxis:g=!0,crossAxis:y=!0,fallbackPlacements:_,fallbackStrategy:S="bestFit",fallbackAxisSideDirection:O="none",flipAlignment:w=!0,...C}=cl(e,r);if((o=c.arrow)!=null&&o.alignmentOffset)return{};const L=al(s),M=ji(p),P=al(p)===p,I=await(m.isRTL==null?void 0:m.isRTL(h.floating)),T=_||(P||!w?[zc(p)]:w6(p)),j=O!=="none";!_&&j&&T.push(...T6(p,w,O,I));const Q=[p,...T],z=await m.detectOverflow(r,C),ne=[];let q=((i=c.flip)==null?void 0:i.overflows)||[];if(g&&ne.push(z[L]),y){const V=k6(s,u,I);ne.push(z[V[0]],z[V[1]])}if(q=[...q,{placement:s,overflows:ne}],!ne.every(V=>V<=0)){var W,ie;const V=(((W=c.flip)==null?void 0:W.index)||0)+1,pe=Q[V];if(pe&&(!(y==="alignment"?M!==ji(pe):!1)||q.every(A=>ji(A.placement)===M?A.overflows[0]>0:!0)))return{data:{index:V,overflows:q},reset:{placement:pe}};let re=(ie=q.filter(te=>te.overflows[0]<=0).sort((te,A)=>te.overflows[1]-A.overflows[1])[0])==null?void 0:ie.placement;if(!re)switch(S){case"bestFit":{var F;const te=(F=q.filter(A=>{if(j){const $=ji(A.placement);return $===M||$==="y"}return!0}).map(A=>[A.placement,A.overflows.filter($=>$>0).reduce(($,Z)=>$+Z,0)]).sort((A,$)=>A[1]-$[1])[0])==null?void 0:F[0];te&&(re=te);break}case"initialPlacement":re=p;break}if(s!==re)return{reset:{placement:re}}}return{}}}};function n0(e,r){return{top:e.top-r.height,right:e.right-r.width,bottom:e.bottom-r.height,left:e.left-r.width}}function t0(e){return _6.some(r=>e[r]>=0)}const P6=function(e){return e===void 0&&(e={}),{name:"hide",options:e,async fn(r){const{rects:o,platform:i}=r,{strategy:s="referenceHidden",...c}=cl(e,r);switch(s){case"referenceHidden":{const u=await i.detectOverflow(r,{...c,elementContext:"reference"}),p=n0(u,o.reference);return{data:{referenceHiddenOffsets:p,referenceHidden:t0(p)}}}case"escaped":{const u=await i.detectOverflow(r,{...c,altBoundary:!0}),p=n0(u,o.floating);return{data:{escapedOffsets:p,escaped:t0(p)}}}default:return{}}}}},M6=new Set(["left","top"]);async function D6(e,r){const{placement:o,platform:i,elements:s}=e,c=await(i.isRTL==null?void 0:i.isRTL(s.floating)),u=al(o),p=us(o),m=ji(o)==="y",h=M6.has(u)?-1:1,g=c&&m?-1:1,y=cl(r,e);let{mainAxis:_,crossAxis:S,alignmentAxis:O}=typeof y=="number"?{mainAxis:y,crossAxis:0,alignmentAxis:null}:{mainAxis:y.mainAxis||0,crossAxis:y.crossAxis||0,alignmentAxis:y.alignmentAxis};return p&&typeof O=="number"&&(S=p==="end"?O*-1:O),m?{x:S*g,y:_*h}:{x:_*h,y:S*g}}const j6=function(e){return e===void 0&&(e=0),{name:"offset",options:e,async fn(r){var o,i;const{x:s,y:c,placement:u,middlewareData:p}=r,m=await D6(r,e);return u===((o=p.offset)==null?void 0:o.placement)&&(i=p.arrow)!=null&&i.alignmentOffset?{}:{x:s+m.x,y:c+m.y,data:{...m,placement:u}}}}},B6=function(e){return e===void 0&&(e={}),{name:"shift",options:e,async fn(r){const{x:o,y:i,placement:s,platform:c}=r,{mainAxis:u=!0,crossAxis:p=!1,limiter:m={fn:M=>{let{x:P,y:I}=M;return{x:P,y:I}}},...h}=cl(e,r),g={x:o,y:i},y=await c.detectOverflow(r,h),_=ji(s),S=Dg(_);let O=g[S],w=g[_];const C=(M,P)=>Mg(P+y[M==="y"?"top":"left"],P,P-y[M==="y"?"bottom":"right"]);u&&(O=C(S,O)),p&&(w=C(_,w));const L=m.fn({...r,[S]:O,[_]:w});return{...L,data:{x:L.x-o,y:L.y-i,enabled:{[S]:u,[_]:p}}}}}};function nd(){return typeof window<"u"}function dl(e){return Bg(e)?(e.nodeName||"").toLowerCase():"#document"}function Ar(e){var r;return(e==null||(r=e.ownerDocument)==null?void 0:r.defaultView)||window}function ui(e){var r;return(r=(Bg(e)?e.ownerDocument:e.document)||window.document)==null?void 0:r.documentElement}function Bg(e){return nd()?e instanceof Node||e instanceof Ar(e).Node:!1}function Wo(e){return nd()?e instanceof Element||e instanceof Ar(e).Element:!1}function Wi(e){return nd()?e instanceof HTMLElement||e instanceof Ar(e).HTMLElement:!1}function r0(e){return!nd()||typeof ShadowRoot>"u"?!1:e instanceof ShadowRoot||e instanceof Ar(e).ShadowRoot}function td(e){const{overflow:r,overflowX:o,overflowY:i,display:s}=$o(e);return/auto|scroll|overlay|hidden|clip/.test(r+i+o)&&s!=="inline"&&s!=="contents"}function z6(e){return/^(table|td|th)$/.test(dl(e))}function rd(e){try{if(e.matches(":popover-open"))return!0}catch{}try{return e.matches(":modal")}catch{return!1}}const F6=/transform|translate|scale|rotate|perspective|filter/,W6=/paint|layout|strict|content/,ra=e=>!!e&&e!=="none";let nf;function ep(e){const r=Wo(e)?$o(e):e;return ra(r.transform)||ra(r.translate)||ra(r.scale)||ra(r.rotate)||ra(r.perspective)||!np()&&(ra(r.backdropFilter)||ra(r.filter))||F6.test(r.willChange||"")||W6.test(r.contain||"")}function $6(e){let r=ba(e);for(;Wi(r)&&!ss(r);){if(ep(r))return r;if(rd(r))return null;r=ba(r)}return null}function np(){return nf==null&&(nf=typeof CSS<"u"&&CSS.supports&&CSS.supports("-webkit-backdrop-filter","none")),nf}function ss(e){return/^(html|body|#document)$/.test(dl(e))}function $o(e){return Ar(e).getComputedStyle(e)}function od(e){return Wo(e)?{scrollLeft:e.scrollLeft,scrollTop:e.scrollTop}:{scrollLeft:e.scrollX,scrollTop:e.scrollY}}function ba(e){if(dl(e)==="html")return e;const r=e.assignedSlot||e.parentNode||r0(e)&&e.host||ui(e);return r0(r)?r.host:r}function zg(e){const r=ba(e);return ss(r)?(e.ownerDocument||e).body:Wi(r)&&td(r)?r:zg(r)}function cs(e,r,o){var i;r===void 0&&(r=[]),o===void 0&&(o=!0);const s=zg(e),c=s===((i=e.ownerDocument)==null?void 0:i.body),u=Ar(s);if(c){const p=If(u);return r.concat(u,u.visualViewport||[],td(s)?s:[],p&&o?cs(p):[])}else return r.concat(s,cs(s,[],o))}function If(e){return e.parent&&Object.getPrototypeOf(e.parent)?e.frameElement:null}function Fg(e){const r=$o(e);let o=parseFloat(r.width)||0,i=parseFloat(r.height)||0;const s=Wi(e),c=s?e.offsetWidth:o,u=s?e.offsetHeight:i,p=Bc(o)!==c||Bc(i)!==u;return p&&(o=c,i=u),{width:o,height:i,$:p}}function tp(e){return Wo(e)?e:e.contextElement}function rl(e){const r=tp(e);if(!Wi(r))return di(1);const o=r.getBoundingClientRect(),{width:i,height:s,$:c}=Fg(r);let u=(c?Bc(o.width):o.width)/i,p=(c?Bc(o.height):o.height)/s;return(!u||!Number.isFinite(u))&&(u=1),(!p||!Number.isFinite(p))&&(p=1),{x:u,y:p}}const H6=di(0);function Wg(e){const r=Ar(e);return!np()||!r.visualViewport?H6:{x:r.visualViewport.offsetLeft,y:r.visualViewport.offsetTop}}function U6(e,r,o){return r===void 0&&(r=!1),!!o&&r&&o===Ar(e)}function ya(e,r,o,i){r===void 0&&(r=!1),o===void 0&&(o=!1);const s=e.getBoundingClientRect(),c=tp(e);let u=di(1);r&&(i?Wo(i)&&(u=rl(i)):u=rl(e));const p=U6(c,o,i)?Wg(c):di(0);let m=(s.left+p.x)/u.x,h=(s.top+p.y)/u.y,g=s.width/u.x,y=s.height/u.y;if(c&&i){const _=Ar(c),S=Wo(i)?Ar(i):i;let O=_,w=If(O);for(;w&&S!==O;){const C=rl(w),L=w.getBoundingClientRect(),M=$o(w),P=L.left+(w.clientLeft+parseFloat(M.paddingLeft))*C.x,I=L.top+(w.clientTop+parseFloat(M.paddingTop))*C.y;m*=C.x,h*=C.y,g*=C.x,y*=C.y,m+=P,h+=I,O=Ar(w),w=If(O)}}return Fc({width:g,height:y,x:m,y:h})}function id(e,r){const o=od(e).scrollLeft;return r?r.left+o:ya(ui(e)).left+o}function $g(e,r){const o=e.getBoundingClientRect(),i=o.left+r.scrollLeft-id(e,o),s=o.top+r.scrollTop;return{x:i,y:s}}function V6(e){let{elements:r,rect:o,offsetParent:i,strategy:s}=e;const c=s==="fixed",u=ui(i),p=r?rd(r.floating):!1;if(i===u||p&&c)return o;let m={scrollLeft:0,scrollTop:0},h=di(1);const g=di(0),y=Wi(i);if((y||!c)&&((dl(i)!=="body"||td(u))&&(m=od(i)),y)){const S=ya(i);h=rl(i),g.x=S.x+i.clientLeft,g.y=S.y+i.clientTop}const _=u&&!y&&!c?$g(u,m):di(0);return{width:o.width*h.x,height:o.height*h.y,x:o.x*h.x-m.scrollLeft*h.x+g.x+_.x,y:o.y*h.y-m.scrollTop*h.y+g.y+_.y}}function K6(e){return e.getClientRects?Array.from(e.getClientRects()):[]}function G6(e){const r=od(e),o=e.ownerDocument.body,i=ma(e.scrollWidth,e.clientWidth,o.scrollWidth,o.clientWidth),s=ma(e.scrollHeight,e.clientHeight,o.scrollHeight,o.clientHeight);let c=-r.scrollLeft+id(e);const u=-r.scrollTop;return $o(o).direction==="rtl"&&(c+=ma(e.clientWidth,o.clientWidth)-i),{width:i,height:s,x:c,y:u}}const q6=25;function X6(e,r,o){o===void 0&&(o="viewport");const i=o==="layoutViewport",s=Ar(e),c=ui(e),u=s.visualViewport;let p=c.clientWidth,m=c.clientHeight,h=0,g=0;if(u){const _=!np()||r==="fixed";i?_||(h=-u.offsetLeft,g=-u.offsetTop):(p=u.width,m=u.height,_&&(h=u.offsetLeft,g=u.offsetTop))}if(id(c)<=0){const _=c.ownerDocument,S=_.body,O=getComputedStyle(S),w=_.compatMode==="CSS1Compat"&&parseFloat(O.marginLeft)+parseFloat(O.marginRight)||0,C=Math.abs(c.clientWidth-S.clientWidth-w),L=getComputedStyle(c).scrollbarGutter==="stable both-edges"?C/2:C;L<=q6&&(p-=L)}return{width:p,height:m,x:h,y:g}}function Y6(e,r){const o=ya(e,!0,r==="fixed"),i=o.top+e.clientTop,s=o.left+e.clientLeft,c=rl(e),u=e.clientWidth*c.x,p=e.clientHeight*c.y,m=s*c.x,h=i*c.y;return{width:u,height:p,x:m,y:h}}function o0(e,r,o){let i;if(r==="viewport"||r==="layoutViewport")i=X6(e,o,r);else if(r==="document")i=G6(ui(e));else if(Wo(r))i=Y6(r,o);else{const s=Wg(e);i={x:r.x-s.x,y:r.y-s.y,width:r.width,height:r.height}}return Fc(i)}function Z6(e,r){const o=r.get(e);if(o)return o;let i=cs(e,[],!1).filter(p=>Wo(p)&&dl(p)!=="body"),s=null;const c=$o(e).position==="fixed";let u=c?ba(e):e;for(;Wo(u)&&!ss(u);){const p=$o(u),m=ep(u),h=s?s.position:c?"fixed":"";!m&&(h==="fixed"||h==="absolute"&&p.position==="static")?i=i.filter(y=>y!==u):s=p,u=ba(u)}return r.set(e,i),i}function Q6(e){let{element:r,boundary:o,rootBoundary:i,strategy:s}=e;const u=[...o==="clippingAncestors"?rd(r)?[]:Z6(r,this._c):[].concat(o),i],p=o0(r,u[0],s);let m=p.top,h=p.right,g=p.bottom,y=p.left;for(let _=1;_<u.length;_++){const S=o0(r,u[_],s);m=ma(S.top,m),h=il(S.right,h),g=il(S.bottom,g),y=ma(S.left,y)}return{width:h-y,height:g-m,x:y,y:m}}function J6(e){const{width:r,height:o}=Fg(e);return{width:r,height:o}}function e3(e,r,o){const i=Wi(r),s=ui(r),c=o==="fixed",u=ya(e,!0,c,r);let p={scrollLeft:0,scrollTop:0};const m=di(0);if((i||!c)&&((dl(r)!=="body"||td(s))&&(p=od(r)),i)){const _=ya(r,!0,c,r);m.x=_.x+r.clientLeft,m.y=_.y+r.clientTop}!i&&s&&(m.x=id(s));const h=s&&!i&&!c?$g(s,p):di(0),g=u.left+p.scrollLeft-m.x-h.x,y=u.top+p.scrollTop-m.y-h.y;return{x:g,y,width:u.width,height:u.height}}function tf(e){return $o(e).position==="static"}function i0(e,r){if(!Wi(e)||$o(e).position==="fixed")return null;if(r)return r(e);let o=e.offsetParent;return ui(e)===o&&(o=o.ownerDocument.body),o}function Hg(e,r){const o=Ar(e);if(rd(e))return o;if(!Wi(e)){let s=ba(e);for(;s&&!ss(s);){if(Wo(s)&&!tf(s))return s;s=ba(s)}return o}let i=i0(e,r);for(;i&&z6(i)&&tf(i);)i=i0(i,r);return i&&ss(i)&&tf(i)&&!ep(i)?o:i||$6(e)||o}const n3=async function(e){const r=this.getOffsetParent||Hg,o=this.getDimensions,i=await o(e.floating);return{reference:e3(e.reference,await r(e.floating),e.strategy),floating:{x:0,y:0,width:i.width,height:i.height}}};function t3(e){return $o(e).direction==="rtl"}const r3={convertOffsetParentRelativeRectToViewportRelativeRect:V6,getDocumentElement:ui,getClippingRect:Q6,getOffsetParent:Hg,getElementRects:n3,getClientRects:K6,getDimensions:J6,getScale:rl,isElement:Wo,isRTL:t3};function Ug(e,r){return e.x===r.x&&e.y===r.y&&e.width===r.width&&e.height===r.height}function o3(e,r,o){let i=null,s;const c=ui(e);function u(){var g;clearTimeout(s),(g=i)==null||g.disconnect(),i=null}function p(g,y){g===void 0&&(g=!1),y===void 0&&(y=1),u();const _=e.getBoundingClientRect(),{left:S,top:O,width:w,height:C}=_;if(g||r(),!w||!C)return;const L=pc(O),M=pc(c.clientWidth-(S+w)),P=pc(c.clientHeight-(O+C)),I=pc(S),j={rootMargin:-L+"px "+-M+"px "+-P+"px "+-I+"px",threshold:ma(0,il(1,y))||1};let Q=!0;function z(ne){const q=ne[0].intersectionRatio;if(!Ug(_,e.getBoundingClientRect()))return p();if(q!==y){if(!Q)return p();q?p(!1,q):s=setTimeout(()=>{p(!1,1e-7)},1e3)}Q=!1}try{i=new IntersectionObserver(z,{...j,root:c.ownerDocument})}catch{i=new IntersectionObserver(z,j)}i.observe(e)}const m=Ar(e),h=()=>p(o);return m.addEventListener("resize",h),p(!0),()=>{m.removeEventListener("resize",h),u()}}function Vg(e,r,o,i){i===void 0&&(i={});const{ancestorScroll:s=!0,ancestorResize:c=!0,elementResize:u=typeof ResizeObserver=="function",layoutShift:p=typeof IntersectionObserver=="function",animationFrame:m=!1}=i,h=tp(e),g=s||c?[...h?cs(h):[],...r?cs(r):[]]:[];g.forEach(L=>{s&&L.addEventListener("scroll",o),c&&L.addEventListener("resize",o)});const y=h&&p?o3(h,o,c):null;let _=-1,S=null;u&&(S=new ResizeObserver(L=>{let[M]=L;M&&M.target===h&&S&&r&&(S.unobserve(r),cancelAnimationFrame(_),_=requestAnimationFrame(()=>{var P;(P=S)==null||P.observe(r)})),o()}),h&&!m&&S.observe(h),r&&S.observe(r));let O,w=m?ya(e):null;m&&C();function C(){const L=ya(e);w&&!Ug(w,L)&&o(),w=L,O=requestAnimationFrame(C)}return o(),()=>{var L;g.forEach(M=>{s&&M.removeEventListener("scroll",o),c&&M.removeEventListener("resize",o)}),y==null||y(),(L=S)==null||L.disconnect(),S=null,m&&cancelAnimationFrame(O)}}const i3=j6,a3=B6,l3=R6,s3=P6,a0=L6,c3=(e,r,o)=>{const i=new Map,s=o??{},c={...r3,...s.platform,_c:i};return A6(e,r,{...s,platform:c})};var d3=typeof document<"u",u3=function(){},Sc=d3?f.useLayoutEffect:u3;function Wc(e,r){if(e===r)return!0;if(typeof e!=typeof r)return!1;if(typeof e=="function"&&e.toString()===r.toString())return!0;let o,i,s;if(e&&r&&typeof e=="object"){if(Array.isArray(e)){if(o=e.length,o!==r.length)return!1;for(i=o;i--!==0;)if(!Wc(e[i],r[i]))return!1;return!0}if(s=Object.keys(e),o=s.length,o!==Object.keys(r).length)return!1;for(i=o;i--!==0;)if(!{}.hasOwnProperty.call(r,s[i]))return!1;for(i=o;i--!==0;){const c=s[i];if(!(c==="_owner"&&e.$$typeof)&&!Wc(e[c],r[c]))return!1}return!0}return e!==e&&r!==r}function Kg(e){return typeof window>"u"?1:(e.ownerDocument.defaultView||window).devicePixelRatio||1}function l0(e,r){const o=Kg(e);return Math.round(r*o)/o}function rf(e){const r=f.useRef(e);return Sc(()=>{r.current=e}),r}function Gg(e){e===void 0&&(e={});const{placement:r="bottom",strategy:o="absolute",middleware:i=[],platform:s,elements:{reference:c,floating:u}={},transform:p=!0,whileElementsMounted:m,open:h}=e,[g,y]=f.useState({x:0,y:0,strategy:o,placement:r,middlewareData:{},isPositioned:!1}),[_,S]=f.useState(i);Wc(_,i)||S(i);const[O,w]=f.useState(null),[C,L]=f.useState(null),M=f.useCallback(A=>{A!==j.current&&(j.current=A,w(A))},[]),P=f.useCallback(A=>{A!==Q.current&&(Q.current=A,L(A))},[]),I=c||O,T=u||C,j=f.useRef(null),Q=f.useRef(null),z=f.useRef(g),ne=m!=null,q=rf(m),W=rf(s),ie=rf(h),F=f.useCallback(()=>{if(!j.current||!Q.current)return;const A={placement:r,strategy:o,middleware:_};W.current&&(A.platform=W.current),c3(j.current,Q.current,A).then($=>{const Z={...$,isPositioned:ie.current!==!1};V.current&&!Wc(z.current,Z)&&(z.current=Z,Zf.flushSync(()=>{y(Z)}))})},[_,r,o,W,ie]);Sc(()=>{h===!1&&z.current.isPositioned&&(z.current.isPositioned=!1,y(A=>({...A,isPositioned:!1})))},[h]);const V=f.useRef(!1);Sc(()=>(V.current=!0,()=>{V.current=!1}),[]),Sc(()=>{if(I&&(j.current=I),T&&(Q.current=T),I&&T){if(q.current)return q.current(I,T,F);F()}},[I,T,F,q,ne]);const pe=f.useMemo(()=>({reference:j,floating:Q,setReference:M,setFloating:P}),[M,P]),re=f.useMemo(()=>({reference:I,floating:T}),[I,T]),te=f.useMemo(()=>{const A={position:o,left:0,top:0};if(!re.floating)return A;const $=l0(re.floating,g.x),Z=l0(re.floating,g.y);return p?{...A,transform:"translate("+$+"px, "+Z+"px)",...Kg(re.floating)>=1.5&&{willChange:"transform"}}:{position:o,left:$,top:Z}},[o,p,re.floating,g.x,g.y]);return f.useMemo(()=>({...g,update:F,refs:pe,elements:re,floatingStyles:te}),[g,F,pe,re,te])}const f3=e=>{function r(o){return{}.hasOwnProperty.call(o,"current")}return{name:"arrow",options:e,fn(o){const{element:i,padding:s}=typeof e=="function"?e(o):e;return i&&r(i)?i.current!=null?a0({element:i.current,padding:s}).fn(o):{}:i?a0({element:i,padding:s}).fn(o):{}}}},p3=(e,r)=>{const o=i3(e);return{name:o.name,fn:o.fn,options:[e,r]}},qg=(e,r)=>{const o=a3(e);return{name:o.name,fn:o.fn,options:[e,r]}},Xg=(e,r)=>{const o=l3(e);return{name:o.name,fn:o.fn,options:[e,r]}},m3=(e,r)=>{const o=s3(e);return{name:o.name,fn:o.fn,options:[e,r]}},v3=(e,r)=>{const o=f3(e);return{name:o.name,fn:o.fn,options:[e,r]}};function cn(){return cn=Object.assign?Object.assign.bind():function(e){for(var r=1;r<arguments.length;r++){var o=arguments[r];for(var i in o)({}).hasOwnProperty.call(o,i)&&(e[i]=o[i])}return e},cn.apply(null,arguments)}function ao(e,r){if(e==null)return{};var o={};for(var i in e)if({}.hasOwnProperty.call(e,i)){if(r.indexOf(i)!==-1)continue;o[i]=e[i]}return o}function Of(e,r){return Of=Object.setPrototypeOf?Object.setPrototypeOf.bind():function(o,i){return o.__proto__=i,o},Of(e,r)}function Yg(e,r){e.prototype=Object.create(r.prototype),e.prototype.constructor=e,Of(e,r)}var of={exports:{}},af,s0;function h3(){if(s0)return af;s0=1;var e="SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED";return af=e,af}var lf,c0;function g3(){if(c0)return lf;c0=1;var e=h3();function r(){}function o(){}return o.resetWarningCache=r,lf=function(){function i(u,p,m,h,g,y){if(y!==e){var _=new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");throw _.name="Invariant Violation",_}}i.isRequired=i;function s(){return i}var c={array:i,bigint:i,bool:i,func:i,number:i,object:i,string:i,symbol:i,any:i,arrayOf:s,element:i,elementType:i,instanceOf:s,node:i,objectOf:s,oneOf:s,oneOfType:s,shape:s,exact:s,checkPropTypes:o,resetWarningCache:r};return c.PropTypes=c,c},lf}var d0;function b3(){return d0||(d0=1,of.exports=g3()()),of.exports}var y3=b3();const Ge=Jc(y3);function _3(e,r){return e.classList?!!r&&e.classList.contains(r):(" "+(e.className.baseVal||e.className)+" ").indexOf(" "+r+" ")!==-1}function x3(e,r){e.classList?e.classList.add(r):_3(e,r)||(typeof e.className=="string"?e.className=e.className+" "+r:e.setAttribute("class",(e.className&&e.className.baseVal||"")+" "+r))}function u0(e,r){return e.replace(new RegExp("(^|\\s)"+r+"(?:\\s|$)","g"),"$1").replace(/\s+/g," ").replace(/^\s*|\s*$/g,"")}function k3(e,r){e.classList?e.classList.remove(r):typeof e.className=="string"?e.className=u0(e.className,r):e.setAttribute("class",u0(e.className&&e.className.baseVal||"",r))}const f0={disabled:!1},Zg=x.createContext(null);var Qg=function(r){return r.scrollTop},Jl="unmounted",sa="exited",ca="entering",Qa="entered",Nf="exiting",fi=(function(e){Yg(r,e);function r(i,s){var c;c=e.call(this,i,s)||this;var u=s,p=u&&!u.isMounting?i.enter:i.appear,m;return c.appearStatus=null,i.in?p?(m=sa,c.appearStatus=ca):m=Qa:i.unmountOnExit||i.mountOnEnter?m=Jl:m=sa,c.state={status:m},c.nextCallback=null,c}r.getDerivedStateFromProps=function(s,c){var u=s.in;return u&&c.status===Jl?{status:sa}:null};var o=r.prototype;return o.componentDidMount=function(){this.updateStatus(!0,this.appearStatus)},o.componentDidUpdate=function(s){var c=null;if(s!==this.props){var u=this.state.status;this.props.in?u!==ca&&u!==Qa&&(c=ca):(u===ca||u===Qa)&&(c=Nf)}this.updateStatus(!1,c)},o.componentWillUnmount=function(){this.cancelNextCallback()},o.getTimeouts=function(){var s=this.props.timeout,c,u,p;return c=u=p=s,s!=null&&typeof s!="number"&&(c=s.exit,u=s.enter,p=s.appear!==void 0?s.appear:u),{exit:c,enter:u,appear:p}},o.updateStatus=function(s,c){if(s===void 0&&(s=!1),c!==null)if(this.cancelNextCallback(),c===ca){if(this.props.unmountOnExit||this.props.mountOnEnter){var u=this.props.nodeRef?this.props.nodeRef.current:fc.findDOMNode(this);u&&Qg(u)}this.performEnter(s)}else this.performExit();else this.props.unmountOnExit&&this.state.status===sa&&this.setState({status:Jl})},o.performEnter=function(s){var c=this,u=this.props.enter,p=this.context?this.context.isMounting:s,m=this.props.nodeRef?[p]:[fc.findDOMNode(this),p],h=m[0],g=m[1],y=this.getTimeouts(),_=p?y.appear:y.enter;if(!s&&!u||f0.disabled){this.safeSetState({status:Qa},function(){c.props.onEntered(h)});return}this.props.onEnter(h,g),this.safeSetState({status:ca},function(){c.props.onEntering(h,g),c.onTransitionEnd(_,function(){c.safeSetState({status:Qa},function(){c.props.onEntered(h,g)})})})},o.performExit=function(){var s=this,c=this.props.exit,u=this.getTimeouts(),p=this.props.nodeRef?void 0:fc.findDOMNode(this);if(!c||f0.disabled){this.safeSetState({status:sa},function(){s.props.onExited(p)});return}this.props.onExit(p),this.safeSetState({status:Nf},function(){s.props.onExiting(p),s.onTransitionEnd(u.exit,function(){s.safeSetState({status:sa},function(){s.props.onExited(p)})})})},o.cancelNextCallback=function(){this.nextCallback!==null&&(this.nextCallback.cancel(),this.nextCallback=null)},o.safeSetState=function(s,c){c=this.setNextCallback(c),this.setState(s,c)},o.setNextCallback=function(s){var c=this,u=!0;return this.nextCallback=function(p){u&&(u=!1,c.nextCallback=null,s(p))},this.nextCallback.cancel=function(){u=!1},this.nextCallback},o.onTransitionEnd=function(s,c){this.setNextCallback(c);var u=this.props.nodeRef?this.props.nodeRef.current:fc.findDOMNode(this),p=s==null&&!this.props.addEndListener;if(!u||p){setTimeout(this.nextCallback,0);return}if(this.props.addEndListener){var m=this.props.nodeRef?[this.nextCallback]:[u,this.nextCallback],h=m[0],g=m[1];this.props.addEndListener(h,g)}s!=null&&setTimeout(this.nextCallback,s)},o.render=function(){var s=this.state.status;if(s===Jl)return null;var c=this.props,u=c.children;c.in,c.mountOnEnter,c.unmountOnExit,c.appear,c.enter,c.exit,c.timeout,c.addEndListener,c.onEnter,c.onEntering,c.onEntered,c.onExit,c.onExiting,c.onExited,c.nodeRef;var p=ao(c,["children","in","mountOnEnter","unmountOnExit","appear","enter","exit","timeout","addEndListener","onEnter","onEntering","onEntered","onExit","onExiting","onExited","nodeRef"]);return x.createElement(Zg.Provider,{value:null},typeof u=="function"?u(s,p):x.cloneElement(x.Children.only(u),p))},r})(x.Component);fi.contextType=Zg;fi.propTypes={};function Ua(){}fi.defaultProps={in:!1,mountOnEnter:!1,unmountOnExit:!1,appear:!1,enter:!0,exit:!0,onEnter:Ua,onEntering:Ua,onEntered:Ua,onExit:Ua,onExiting:Ua,onExited:Ua};fi.UNMOUNTED=Jl;fi.EXITED=sa;fi.ENTERING=ca;fi.ENTERED=Qa;fi.EXITING=Nf;var w3=function(r,o){return r&&o&&o.split(" ").forEach(function(i){return x3(r,i)})},sf=function(r,o){return r&&o&&o.split(" ").forEach(function(i){return k3(r,i)})},rp=(function(e){Yg(r,e);function r(){for(var i,s=arguments.length,c=new Array(s),u=0;u<s;u++)c[u]=arguments[u];return i=e.call.apply(e,[this].concat(c))||this,i.appliedClasses={appear:{},enter:{},exit:{}},i.onEnter=function(p,m){var h=i.resolveArguments(p,m),g=h[0],y=h[1];i.removeClasses(g,"exit"),i.addClass(g,y?"appear":"enter","base"),i.props.onEnter&&i.props.onEnter(p,m)},i.onEntering=function(p,m){var h=i.resolveArguments(p,m),g=h[0],y=h[1],_=y?"appear":"enter";i.addClass(g,_,"active"),i.props.onEntering&&i.props.onEntering(p,m)},i.onEntered=function(p,m){var h=i.resolveArguments(p,m),g=h[0],y=h[1],_=y?"appear":"enter";i.removeClasses(g,_),i.addClass(g,_,"done"),i.props.onEntered&&i.props.onEntered(p,m)},i.onExit=function(p){var m=i.resolveArguments(p),h=m[0];i.removeClasses(h,"appear"),i.removeClasses(h,"enter"),i.addClass(h,"exit","base"),i.props.onExit&&i.props.onExit(p)},i.onExiting=function(p){var m=i.resolveArguments(p),h=m[0];i.addClass(h,"exit","active"),i.props.onExiting&&i.props.onExiting(p)},i.onExited=function(p){var m=i.resolveArguments(p),h=m[0];i.removeClasses(h,"exit"),i.addClass(h,"exit","done"),i.props.onExited&&i.props.onExited(p)},i.resolveArguments=function(p,m){return i.props.nodeRef?[i.props.nodeRef.current,p]:[p,m]},i.getClassNames=function(p){var m=i.props.classNames,h=typeof m=="string",g=h&&m?m+"-":"",y=h?""+g+p:m[p],_=h?y+"-active":m[p+"Active"],S=h?y+"-done":m[p+"Done"];return{baseClassName:y,activeClassName:_,doneClassName:S}},i}var o=r.prototype;return o.addClass=function(s,c,u){var p=this.getClassNames(c)[u+"ClassName"],m=this.getClassNames("enter"),h=m.doneClassName;c==="appear"&&u==="done"&&h&&(p+=" "+h),u==="active"&&s&&Qg(s),p&&(this.appliedClasses[c][u]=p,w3(s,p))},o.removeClasses=function(s,c){var u=this.appliedClasses[c],p=u.base,m=u.active,h=u.done;this.appliedClasses[c]={},p&&sf(s,p),m&&sf(s,m),h&&sf(s,h)},o.render=function(){var s=this.props;s.classNames;var c=ao(s,["classNames"]);return x.createElement(fi,cn({},c,{onEnter:this.onEnter,onEntered:this.onEntered,onEntering:this.onEntering,onExit:this.onExit,onExiting:this.onExiting,onExited:this.onExited}))},r})(x.Component);rp.defaultProps={classNames:""};rp.propTypes={};var Po={contentWrapper:"contentWrapper_49a8b949e6",top:"top_885dda1464",right:"right_3f9cee0079",left:"left_0d325cfdf0",bottom:"bottom_991688aae8",bottomStart:"bottomStart_8b2584c15f",topStart:"topStart_73f413662f",bottomEnd:"bottomEnd_07c8d3fa06",topEnd:"topEnd_ec19f5ebfe",leftStart:"leftStart_edc2cb3eb2",rightStart:"rightStart_e129126d7f",leftEnd:"leftEnd_b0011bba80",rightEnd:"rightEnd_697adf885c",contentComponent:"contentComponent_5394acfce5",hasTooltip:"hasTooltip_d826f334c2",opacitySlideAppear:"opacitySlideAppear_f108c3ff0e",opacitySlideAppearActive:"opacitySlideAppearActive_7655426a17",expandAppear:"expandAppear_481d21c453",expandExit:"expandExit_a4a2efbcc1",edgeBottom:"edgeBottom_30b699c507",edgeTop:"edgeTop_30d8a7c294",expandAppearActive:"expandAppearActive_1104a447cb"};(function(e){var r="s_id-b5fc9eb29715_4_1_18";if(typeof document<"u"){var o=document.head||document.getElementsByTagName("head")[0];if(o.querySelector("#"+r))return;var i=document.createElement("style");i.id=r,o.firstChild?o.insertBefore(i,o.firstChild):o.appendChild(i),i.appendChild(document.createTextNode(e))}else globalThis.injectedStyles&&(globalThis.injectedStyles[r]=e)})(`/* stylelint-disable */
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
}`);var C3=function(e){var r=f.useCallback((function(s){return s.preventDefault(),s.stopPropagation(),!1}),[]),o=f.useCallback((function(){e!=null&&e.length&&e.length>0&&document.querySelectorAll(e).forEach((function(s){s.addEventListener("wheel",r,{passive:!1})}))}),[r,e]),i=f.useCallback((function(){e!=null&&e.length&&e.length>0&&document.querySelectorAll(e).forEach((function(s){s.removeEventListener("wheel",r)}))}),[r,e]);return f.useEffect((function(){return i}),[i]),{disableScroll:o,enableScroll:i}};function Af(e){var r=e.ref,o=e.callback,i=e.ignoreClasses,s=e.eventName,c=s===void 0?"click":s,u=f.useCallback((function(m){r&&r.current&&!r.current.contains(m.target)&&(i&&m.target instanceof HTMLElement&&m.target.closest(i.join(","))||o(m))}),[r,o,i]),p=f.useRef(ls()?document.body:null);rr({eventName:c,ref:p,callback:u,capture:!0}),rr({eventName:"touchend",ref:p,callback:u,capture:!0})}var E3={},S3=[or.ESCAPE],T3=f.forwardRef((function(e,r){var o=e.onEsc,i=o===void 0?vn:o,s=e.children,c=e.position,u=e.wrapperClassName,p=e.isOpen,m=p!==void 0&&p,h=e.startingEdge,g=e.animationType,y=g===void 0?"expand":g,_=e.onMouseEnter,S=_===void 0?vn:_,O=e.onMouseLeave,w=O===void 0?vn:O,C=e.onClickOutside,L=C===void 0?vn:C,M=e.onClick,P=M===void 0?vn:M,I=e.onContextMenu,T=I===void 0?vn:I,j=e.showDelay,Q=e.styleObject,z=Q===void 0?E3:Q,ne=e.isReferenceHidden,q=e.hasTooltip,W=q!==void 0&&q,ie=e.containerSelector,F=e.disableContainerScroll,V=F!==void 0&&F,pe=e["data-testid"],re=f.useRef(null),te=f.useRef(null),A=nt(r,te),$=f.useCallback((function(X){if(m)return L(X,"clickoutside")}),[m,L]),Z=f.useCallback((function(X){m&&T(X)}),[m,T]),N=f.useMemo((function(){return function(X){m&&i!==vn&&i(X)}}),[m,i]);Et({keys:S3,callback:N}),Af({callback:$,ref:te}),Af({eventName:"contextmenu",callback:Z,ref:te});var B=C3(typeof V=="string"?V:ie),J=B.disableScroll,H=B.enableScroll;f.useEffect((function(){V&&(m?J():H())}),[V,J,H,m]);var se={classNames:void 0};switch(y){case"expand":se.classNames={appear:Po.expandAppear,appearActive:Po.expandAppearActive,exit:Po.expandExit};break;case"opacity-and-slide":se.classNames={appear:Po.opacitySlideAppear,appearActive:Po.opacitySlideAppearActive}}var G=x.Children.map(s,(function(X){return x.isValidElement(X)?f.cloneElement(X,{onMouseEnter:ko([X.props.onMouseEnter,S]),onMouseLeave:ko([X.props.onMouseLeave,w])}):X}));return x.createElement("span",{className:oe("monday-style-dialog-content-wrapper",Po.contentWrapper,u),ref:A,"data-testid":pe,style:z,onClickCapture:P,"data-dialog-reference-hidden":ne},x.createElement(rp,{classNames:se.classNames,nodeRef:re,in:m,appear:!!y,timeout:j},x.createElement("div",{className:oe(Po.contentComponent,mn(Po,et(c)),fe(fe({},mn(Po,et("edge-"+h)),h),Po.hasTooltip,W)),ref:re},G)))}));function Jg(e,r){var o={};for(var i in e)Object.prototype.hasOwnProperty.call(e,i)&&0>r.indexOf(i)&&(o[i]=e[i]);if(e!=null&&typeof Object.getOwnPropertySymbols=="function"){var s=0;for(i=Object.getOwnPropertySymbols(e);i.length>s;s++)0>r.indexOf(i[s])&&Object.prototype.propertyIsEnumerable.call(e,i[s])&&(o[i[s]]=e[i[s]])}return o}var I3=x.forwardRef((function(e,r){var o=e.children,i=e.wrapperElement,s=i===void 0?"span":i,c=Jg(e,["children","wrapperElement"]);return x.Children.map(o,(function(u){if(!x.isValidElement(u))return null;if(typeof u.type!="string")return x.createElement(s,Object.assign({ref:r},c),u);var p=u.props;return x.cloneElement(u,Object.assign(Object.assign(Object.assign({},c),p),{onClick:Ai("onClick",p,c),onBlur:Ai("onBlur",p,c),onFocus:Ai("onFocus",p,c),onMouseEnter:Ai("onMouseEnter",p,c),onMouseLeave:Ai("onMouseLeave",p,c),onMouseDown:Ai("onMouseDown",p,c),onKeyDown:Ai("onKeyDown",p,c),onContextMenu:Ai("onContextMenu",p,c),ref:Pg([u.ref,r])}))}))}));function Ai(e,r,o){return ko([r[e],o[e]],!0)}var O3={arrow:"arrow_0cdb65712e"};(function(e){var r="s_id-3fb64cda561a_4_1_18";if(typeof document<"u"){var o=document.head||document.getElementsByTagName("head")[0];if(o.querySelector("#"+r))return;var i=document.createElement("style");i.id=r,o.firstChild?o.insertBefore(i,o.firstChild):o.appendChild(i),i.appendChild(document.createTextNode(e))}else globalThis.injectedStyles&&(globalThis.injectedStyles[r]=e)})(`.arrow_0cdb65712e {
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
}`);var e1=x.createContext({layerRef:null});function Lf(e,r){return!!r&&(o=Array.isArray(r)?r.map((function(i){return".".concat(i)})).join(","):".".concat(r),!!e.parentElement.closest(o));var o}Xf((function(e){if(!e)return null;for(;e.parentElement;){if(N3(e.parentElement))return e.parentElement;e=e.parentElement}return document.body}),(function(e){return e.outerHTML}));var N3=function(e){return["auto","scroll"].includes(getComputedStyle(e).getPropertyValue("overflow-y"))},A3=function(e){var r=e.children;return x.createElement(e1.Provider,{value:{layerRef:e.layerRef}},r)};function fs(e){var r,o,i=e.id,s=e["data-testid"],c=e.children,u=e.content,p=e.position,m=p===void 0?"top":p,h=e.moveBy,g=h===void 0?{main:0,secondary:0}:h,y=e.middleware,_=y===void 0?[]:y,S=e.startingEdge,O=e.showDelay,w=O===void 0?100:O,C=e.hideDelay,L=C===void 0?100:C,M=e.instantShowAndHide,P=M!==void 0&&M,I=e.getDynamicShowDelay,T=e.showTrigger,j=T===void 0?"mouseenter":T,Q=e.hideTrigger,z=Q===void 0?"mouseleave":Q,ne=e.showOnDialogEnter,q=ne!==void 0&&ne,W=e.showTriggerIgnoreClass,ie=e.hideTriggerIgnoreClass,F=e.addKeyboardHideShowTriggersByDefault,V=F===void 0||F,pe=e.shouldShowOnMount,re=pe!==void 0&&pe,te=e.disable,A=te!==void 0&&te,$=e.open,Z=$!==void 0&&$,N=e.isOpen,B=e.positioningActive,J=B===void 0||B,H=e.useDerivedStateFromProps,se=H!==void 0&&H,G=e.animationType,X=G===void 0?"expand":G,me=e.preventAnimationOnMount,le=me!==void 0&&me,_e=e.tooltip,Te=_e!==void 0&&_e,Pe=e.tooltipClassName,Se=e.containerSelector,nn=e.disableContainerScroll,qe=e.zIndex,on=e.wrapperClassName,Xe=e.referenceWrapperClassName,dn=e.referenceWrapperElement,Ie=e.onBlur,Me=e.onKeyDown,we=e.onClick,je=e.onFocus,Fe=e.onMouseDown,Ze=e.onMouseEnter,un=e.onMouseLeave,fn=e.onContextMenu,Oe=e.onDialogDidShow,Ae=Oe===void 0?vn:Oe,ln=e.onDialogDidHide,kn=ln===void 0?vn:ln,_n=e.onClickOutside,Fn=_n===void 0?vn:_n,On=e.onContentClick,it=On===void 0?vn:On,Wn=e.hideWhenReferenceHidden,wn=Wn!==void 0&&Wn,at=e.shouldCallbackOnMount,ft=at!==void 0&&at,$n=e.observeContentResize,pt=$n!==void 0&&$n,Rn=e.enableNestedDialogLayer,Pn=Rn===void 0||Rn,lt=f.useState(re),hn=en(lt,2),St=hn[0],Hn=hn[1],an=f.useState(!1),gn=en(an,2),Ln=gn[0],qn=gn[1],_t=f.useState(null),ir=en(_t,2),Ut=ir[0],Vt=ir[1],tt=f.useRef(null),Xn=f.useRef(null),mt=f.useRef(null),Mn=f.useRef(null),_r=x.Children.toArray(c).some((function(he){return x.isValidElement(he)})),Kt=f.useContext(e1).layerRef,Dn=(se?N:St)||Z,At=Dn&&J,xr=f.useMemo((function(){if(!At)return[];var he=[],rn=_.filter((function(Un){return Un!=null&&ga(Un)=="object"&&typeof Un.fn=="function"})),An=rn.some((function(Un){return Un.name==="offset"})),jn=rn.some((function(Un){return Un.name==="flip"})),hr=rn.some((function(Un){return Un.name==="shift"}));return An||g.main===0&&g.secondary===0||he.push(p3({mainAxis:g.main||0,crossAxis:g.secondary||0})),jn||he.push(Xg()),hr||he.push(qg()),he.push.apply(he,Di(rn)),Te&&he.push(v3({element:Mn})),wn&&he.push(m3()),he}),[At,g.main,g.secondary,Te,wn,_]),Tt=f.useCallback((function(he,rn,An){return Vg(he,rn,An,{elementResize:pt,layoutShift:!1})}),[pt]),Lt=Gg({placement:m,middleware:xr,whileElementsMounted:At?Tt:void 0,elements:{reference:Ut}}),qr=Lt.refs,Dt=Lt.floatingStyles,st=Lt.placement,ar=Lt.middlewareData,Pr=(o=(r=ar.hide)===null||r===void 0?void 0:r.referenceHidden)!==null&&o!==void 0&&o,Ue=f.useCallback((function(he){var rn=Zh(j);return!(!V||he!=="focus"||!rn.includes("mouseenter"))||rn.includes(he)}),[j,V]),Gt=f.useCallback((function(he){var rn=Zh(z);return!(!V||he!=="blur"||!rn.includes("mouseleave"))||rn.includes(he)}),[z,V]),qt=f.useCallback((function(he,rn){var An=w,jn=(arguments.length>2&&arguments[2]!==void 0?arguments[2]:{}).preventAnimation;if(I){var hr=I();An=hr.showDelay||0,jn=jn??hr.preventAnimation}P?(Ae(he,rn),Hn(!0),qn(!!jn),tt.current=null):tt.current=setTimeout((function(){Ae(he,rn),tt.current=null,Hn(!0),qn(!!jn)}),An)}),[w,I,P,Ae]),Xt=f.useCallback((function(he,rn){P?(kn(he,rn),Hn(!1),Xn.current=null):Xn.current=setTimeout((function(){kn(he,rn),Hn(!1),Xn.current=null}),L)}),[L,P,kn]),It=f.useCallback((function(he,rn){var An=arguments.length>2&&arguments[2]!==void 0?arguments[2]:{};A||(Xn.current&&(clearTimeout(Xn.current),Xn.current=null),tt.current||qt(he,rn,An))}),[A,qt]),jt=f.useCallback((function(he,rn){tt.current&&(clearTimeout(tt.current),tt.current=null),Xn.current||Xt(he,rn)}),[Xt]),tn=f.useCallback((function(he,rn,An){if(rn)return!Ue(he)||Dn||Lf(rn,W)?Gt(he)&&!Lf(rn,ie)?jt(An,he):void 0:It(An,he)}),[Ue,Gt,Dn,W,ie,It,jt]),lr=f.useCallback((function(){if(Se){var he=document.querySelector(Se);if(he instanceof Element)return he}return(Kt==null?void 0:Kt.current)||document.body}),[Se,Kt]),sn=f.useCallback((function(he){return tn("mouseenter",he.target,he)}),[tn]),wo=f.useCallback((function(he){return tn("mouseleave",he.target,he)}),[tn]),Bt=f.useCallback((function(he){he.button||tn("click",he.target,he)}),[tn]),Uo=f.useCallback((function(he){he.key==="Enter"&&tn("enter",he.target,he),he.key==="Tab"&&tn("tab",he.target,he)}),[tn]),Yt=f.useCallback((function(he){he.button||tn("mousedown",he.target,he)}),[tn]),Co=f.useCallback((function(he){return tn("focus",he.target,he)}),[tn]),Xr=f.useCallback((function(he){tn("blur",he.relatedTarget||he.target,he)}),[tn]),sr=f.useCallback((function(he){return tn("esckey",he.target,he)}),[tn]),zt=f.useCallback((function(he){(Ue("contextmenu")&&!Dn||Gt("contextmenu")&&Dn)&&he.preventDefault(),tn("contextmenu",he.target,he)}),[Dn,Ue,Gt,tn]),Yr=f.useCallback((function(he){tn("clickoutside",he.target,he),Fn(he)}),[tn,Fn]),Vo=f.useCallback((function(he){q&&It(he,"DialogEnter")}),[q,It]),Ko=f.useCallback((function(he){q&&jt(he,"DialogLeave")}),[q,jt]),Go=f.useCallback((function(he){tn("onContentClick",he.target,he),it(he)}),[tn,it]),Eo=f.useMemo((function(){return ko([Ie,Xr],!0)}),[Ie,Xr]),Mr=f.useMemo((function(){return ko([Me,Uo],!0)}),[Me,Uo]),Dr=f.useMemo((function(){return ko([we,Bt],!0)}),[we,Bt]),$i=f.useMemo((function(){return ko([je,Co],!0)}),[je,Co]),So=f.useMemo((function(){return ko([Fe,Yt],!0)}),[Fe,Yt]),bn=f.useMemo((function(){return ko([Ze,sn],!0)}),[Ze,sn]),qo=f.useMemo((function(){return ko([un,wo],!0)}),[un,wo]),To=f.useMemo((function(){return ko([fn,zt],!0)}),[fn,zt]),co=f.useRef();co.current=function(he){if(Dn)switch(he.key){case"Escape":jt(he,"esckey");break;case"Tab":tn("tab",he.target,he);break;case"Enter":tn("enter",he.target,he)}},f.useEffect((function(){ft&&re&&Ae()}),[]),f.useEffect((function(){return function(){tt.current&&clearTimeout(tt.current),Xn.current&&clearTimeout(Xn.current)}}),[]),f.useEffect((function(){if(ls()){var he=function(rn){var An;return(An=co.current)===null||An===void 0?void 0:An.call(co,rn)};return document.addEventListener("keyup",he),function(){return document.removeEventListener("keyup",he)}}}),[]),f.useEffect((function(){if(wn&&Pr&&Dn){var he=new CustomEvent("onReferenceHidden");Xt(he,"onReferenceHidden")}}),[wn,Pr,Dn,Xt]);var Xo=s||Je(Ye.DIALOG,i),jr=f.useMemo((function(){if(!ar.arrow)return{};var he=ar.arrow,rn=he.x,An=he.y;return{left:rn!=null?rn+"px":"",top:An!=null?An+"px":"",transform:"rotate(45deg)"}}),[ar.arrow]),Br=f.useMemo((function(){return Object.assign(_r?Object.assign({},Dt):{},qe!==void 0&&{zIndex:qe})}),[Dt,qe,_r]),zr=le||Ln?void 0:X,Fr=hg(u)?u():u;if(!Fr)return x.createElement(x.Fragment,null,c);var mr=Pg([qr.setFloating,mt]),vr=x.createElement(T3,{"data-testid":Xo,isReferenceHidden:wn&&Pr,onMouseEnter:Vo,onMouseLeave:Ko,onClickOutside:Yr,onContextMenu:zt,onEsc:sr,animationType:zr,position:st,wrapperClassName:on,startingEdge:S,isOpen:Dn,showDelay:w,styleObject:Br,ref:mr,onClick:Go,hasTooltip:!!Te,containerSelector:Se,disableContainerScroll:nn},Fr,Te&&x.createElement("div",{style:jr,ref:Mn,className:oe(O3.arrow,Pe),"data-placement":st}));return x.createElement(x.Fragment,null,x.createElement(I3,{className:oe(Xe),wrapperElement:dn,ref:Vt,onBlur:Eo,onKeyDown:Mr,onClick:Dr,onFocus:$i,onMouseDown:So,onMouseEnter:bn,onMouseLeave:qo,onContextMenu:To},c),ls()&&Dn&&Zf.createPortal(Pn?x.createElement(A3,{layerRef:mt},vr):vr,lr()))}var Va={lastTooltipHideTS:null,openTooltipsCount:0},so=(function(e){function r(o){var i;return C_(this,r),(i=x_(this,r,[o])).renderTooltipContent=i.renderTooltipContent.bind(Zl(i)),i.getShowDelay=i.getShowDelay.bind(Zl(i)),i.onTooltipShow=i.onTooltipShow.bind(Zl(i)),i.onTooltipHide=i.onTooltipHide.bind(Zl(i)),i.wasShown=!1,i}return T_(r,f.PureComponent),S_(r,[{key:"renderTooltipContent",value:function(){var o,i=this.props,s=i.theme,c=i.content,u=i.className,p=i.style,m=i.maxWidth,h=i.title,g=i.image,y=i.icon,_=i.dir;return c?(hg(c)?o=c():(f.isValidElement(c)||typeof c=="string"&&c||Array.isArray(c)&&c.length>0)&&(o=c),o?x.createElement("div",{style:m?Object.assign(Object.assign({},p),{"--tooltip-max-width":m+"px"}):p,className:oe(ta.tooltip,mn(ta,et(s)),u),dir:_},g&&x.createElement("img",{className:ta.image,src:g,alt:""}),x.createElement("div",{className:oe(ta.content)},h&&x.createElement(Mt,{gap:"xs"},y&&x.createElement(yt,{size:"20",icon:y}),x.createElement("div",{className:ta.title},h)),o)):null):null}},{key:"onTooltipShow",value:function(){if(!this.wasShown){var o=this.props.onTooltipShow;Va.openTooltipsCount++,this.wasShown=!0,o&&o()}}},{key:"onTooltipHide",value:function(){if(this.wasShown){var o=this.props.onTooltipHide;Va.lastTooltipHideTS=Date.now(),Va.openTooltipsCount--,this.wasShown=!1,o&&o()}}},{key:"getTimeSinceLastTooltip",value:function(){return Va.openTooltipsCount>0?0:Va.lastTooltipHideTS?Date.now()-Va.lastTooltipHideTS:1/0}},{key:"getShowDelay",value:function(){var o=this.props,i=o.showDelay,s=o.immediateShowDelay,c=this.getTimeSinceLastTooltip();return(s===0||s)&&1500>c?{showDelay:s,preventAnimation:!0}:{showDelay:i,preventAnimation:!1}}},{key:"render",value:function(){var o=this.props,i=o.children,s=o.theme,c=o.tip,u=o.arrowClassName,p=o.id,m=o["data-testid"],h=o.position;if(!i&&!o.forceRenderWithoutChildren)return null;if(o.withoutDialog)return this.renderTooltipContent();if(!this.props.content)return x.createElement(x.Fragment,null,i);var g=this.renderTooltipContent,y=Object.assign(Object.assign({},this.props),{position:h,"data-testid":m||Je(Ye.TOOLTIP,p),tooltip:c,content:g,tooltipClassName:oe(ta.arrow,mn(ta,s),u),onDialogDidHide:this.onTooltipHide,onDialogDidShow:this.onTooltipShow,getDynamicShowDelay:this.getShowDelay});return x.createElement(fs,Object.assign({},y,{animationType:"expand"}),i)}}])})();so.defaultProps={moveBy:{main:4,secondary:0},theme:"dark",position:"top",hideDelay:100,showDelay:300,disableDialogSlide:!0,animationType:"expand",withoutDialog:!1,tip:!0,hideWhenReferenceHidden:!1,showTrigger:"mouseenter",hideTrigger:"mouseleave",showOnDialogEnter:!0,referenceWrapperClassName:"",addKeyboardHideShowTriggersByDefault:!0,open:!1};var L3=function(e){var r=e.tooltipContent,o=e.tooltipPosition,i=e.tooltipHideDelay,s=e.tooltipShowDelay,c=e.tooltipContainerSelector,u=e.tooltipMoveBy,p=e.fullWidth,m=e.className,h=j_(e,["tooltipContent","tooltipPosition","tooltipHideDelay","tooltipShowDelay","tooltipContainerSelector","tooltipMoveBy","fullWidth","className"]),g=x.createElement(ot,Object.assign({},h,{className:m}));return pa(r)?p?x.createElement("div",{className:nr.fullWidth},g):g:x.createElement(so,{moveBy:u,position:o,hideDelay:i,showDelay:s,content:r,showTrigger:["mouseenter"],hideTrigger:["mouseleave"],containerSelector:c,referenceWrapperClassName:p?nr.fullWidth:void 0},g)};function zo(e){var r=f.useRef(void 0);return lo((function(){r.current=e})),r.current}var yo=f.forwardRef((function(e,r){var o=e.className,i=e.options,s=e.name,c=s===void 0?"":s,u=e.disabled,p=u!==void 0&&u,m=e.value,h=m===void 0?"":m,g=e.onSelect,y=e.size,_=y===void 0?"small":y,S=e.kind,O=S===void 0?"secondary":S,w=e.groupAriaLabel,C=w===void 0?"":w,L=e.tooltipPosition,M=e.tooltipHideDelay,P=e.tooltipShowDelay,I=e.tooltipContainerSelector,T=e.tooltipMoveBy,j=e.blurOnMouseUp,Q=j===void 0||j,z=e.id,ne=e["data-testid"],q=e.fullWidth,W=q!==void 0&&q,ie=f.useRef(),F=nt(r,ie),V=f.useState(h),pe=en(V,2),re=pe[0],te=pe[1],A=zo(h),$=f.useCallback((function(J){p||J.disabled||(te(J.value),g&&g(J.value,c))}),[g,p,c]),Z=function(J){return(J==null?void 0:J.value)===re},N=f.useMemo((function(){return i.find((function(J){return Z(J)}))}),[i,re]),B=f.useMemo((function(){return i.map((function(J,H){var se=Z(J),G=H===0,X=H===i.length-1,me=Z(i[H+1]);return x.createElement(L3,{key:J.value,size:_,onClick:function(){return $(J)},rightIcon:J.icon,leftIcon:J.leftIcon,active:se,rightFlat:H!==i.length-1,leftFlat:H!==0,kind:"tertiary",preventClickAnimation:!0,"aria-label":J["aria-label"],tooltipContent:J.tooltipContent,tooltipPosition:L,tooltipHideDelay:M,tooltipShowDelay:P,tooltipContainerSelector:I,tooltipMoveBy:T,blurOnMouseUp:Q,fullWidth:W,className:oe(nr.button,nr.optionText,fe(fe(fe(fe(fe(fe({},nr.selected,se),nr.disabled,p),nr.buttonDisabled,J.disabled),nr.fullWidth,W),nr.startBorder,G),nr.endBorder,X||!me)),activeButtonClassName:nr.activeButton},J.text)}))}),[i,re,_,L,M,P,I,T,Q,p,W,$]);return f.useEffect((function(){h!==A&&h!==re&&te(h)}),[h,A,re,te]),x.createElement("div",{className:oe(nr.buttonGroup,o,mn(nr,et("kind-"+O)),fe({},nr.disabled,p)),id:z,"data-testid":ne||Je(Ye.BUTTON_GROUP,z),"data-vibe":zn.BUTTON_GROUP,ref:F},x.createElement("div",{role:"group","aria-label":C,className:oe(nr.buttonsContainer,fe({},nr.fullWidth,W)),"aria-disabled":p},B),N&&N.subText&&x.createElement("div",{className:oe(nr.subTextContainer)},N.subText))})),cf={dialogContentContainer:"dialogContentContainer_6487abc0c2",sizeSmall:"sizeSmall_f30bbabf1c",sizeMedium:"sizeMedium_e179ebe67e",sizeLarge:"sizeLarge_7b0dba2b3a",typePopover:"typePopover_ed87b5caf0",typeModal:"typeModal_a61cfd506e"};(function(e){var r="s_id-e25392b9c982_4_1_18";if(typeof document<"u"){var o=document.head||document.getElementsByTagName("head")[0];if(o.querySelector("#"+r))return;var i=document.createElement("style");i.id=r,o.firstChild?o.insertBefore(i,o.firstChild):o.appendChild(i),i.appendChild(document.createTextNode(e))}else globalThis.injectedStyles&&(globalThis.injectedStyles[r]=e)})(`.dialogContentContainer_6487abc0c2:focus {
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
}`);var ps=f.forwardRef((function(e,r){var o=e.id,i=e.className,s=i===void 0?"":i,c=e["aria-labelledby"],u=c===void 0?"":c,p=e["aria-describedby"],m=p===void 0?"":p,h=e.type,g=h===void 0?"popover":h,y=e.size,_=y===void 0?"small":y,S=e.children,O=e.style,w=e.role,C=e["data-testid"],L=C===void 0?Je(Ye.DIALOG_CONTENT_CONTAINER,o):C,M=Jg(e,["id","className","aria-labelledby","aria-describedby","type","size","children","style","role","data-testid"]),P=f.useRef(null),I=nt(r,P);return x.createElement("div",Object.assign({id:o,role:w===null?void 0:w||"dialog","data-testid":L,"aria-labelledby":u,"aria-describedby":m,ref:I,style:O,className:oe(cf.dialogContentContainer,s,mn(cf,et("type--"+g)),mn(cf,et("size--"+_)))},M),S)}));function n1(e,r){var o={};for(var i in e)Object.prototype.hasOwnProperty.call(e,i)&&0>r.indexOf(i)&&(o[i]=e[i]);if(e!=null&&typeof Object.getOwnPropertySymbols=="function"){var s=0;for(i=Object.getOwnPropertySymbols(e);i.length>s;s++)0>r.indexOf(i[s])&&Object.prototype.propertyIsEnumerable.call(e,i[s])&&(o[i[s]]=e[i[s]])}return o}var rs={typography:"typography_fd4d695190","focus-visible":"focus-visible_24628a753f",primary:"primary_4e666490e3",secondary:"secondary_e2aa33b41f",negative:"negative_ee6e0d6324",onPrimary:"onPrimary_c811072874",onInverted:"onInverted_1bf7be5b1a",fixedLight:"fixedLight_cebecef2ff",fixedDark:"fixedDark_dd01cfe6f3",inherit:"inherit_6b587717d1",alignInherit:"alignInherit_b527013ac1",start:"start_90a5eeb29e",center:"center_17bcfe7072",end:"end_89a332e592",singleLineEllipsis:"singleLineEllipsis_b1d3bfc458",multiLineEllipsis:"multiLineEllipsis_225a4e88da"};(function(e){var r="s_id-e72de339a7ec_4_0_24";if(typeof document<"u"){var o=document.head||document.getElementsByTagName("head")[0];if(o.querySelector("#"+r))return;var i=document.createElement("style");i.id=r,o.firstChild?o.insertBefore(i,o.firstChild):o.appendChild(i),i.appendChild(document.createTextNode(e))}else globalThis.injectedStyles&&(globalThis.injectedStyles[r]=e)})(`/* stylelint-disable */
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
}`);function p0(e,r){return!!e&&(e.scrollWidth>e.clientWidth+(arguments.length>3&&arguments[3]!==void 0?arguments[3]:0)||!r&&e.scrollHeight>e.clientHeight+(arguments.length>2&&arguments[2]!==void 0?arguments[2]:0))}function t1(e){var r=e.ref,o=e.ignoreHeightOverflow,i=o!==void 0&&o,s=e.tolerance,c=e.widthTolerance,u=f.useState((function(){return p0(r==null?void 0:r.current,i,s,c)})),p=en(u,2),m=p[0],h=p[1],g=f.useCallback((function(){var y=r==null?void 0:r.current;if(y){var _=p0(y,i,s,c);h((function(S){return S!==_?_:S}))}}),[i,r,s,c]);return yg({ref:r,callback:g,debounceTime:0}),m}function R3(e){var r=arguments.length>1&&arguments[1]!==void 0?arguments[1]:1;return f.useMemo((function(){var o,i;return e&&(o=r>1?rs.multiLineEllipsis:rs.singleLineEllipsis,r>1&&(i={"--text-clamp-lines":""+r})),{class:o,style:i}}),[e,r])}function P3(e,r,o,i,s,c,u){var p=t1({ref:o?e:null,ignoreHeightOverflow:c,tolerance:u});return!r&&o&&p?Object.assign(Object.assign({},i),{content:s}):{}}var M3=x.createContext({overflowTolerance:0}),D3=f.forwardRef((function(e,r){var o=e.className,i=e.id,s=e.children,c=e.tooltipProps,u=e["data-testid"],p=u===void 0?Je(Ye.TEXT,i):u,m=e.element,h=m===void 0?"span":m,g=e.color,y=g===void 0?"primary":g,_=e.align,S=_===void 0?"start":_,O=e.ellipsis,w=O===void 0||O,C=e.maxLines,L=C===void 0?1:C,M=e.withoutTooltip,P=M!==void 0&&M,I=e.role,T=n1(e,["className","id","children","tooltipProps","data-testid","element","color","align","ellipsis","maxLines","withoutTooltip","role"]),j=f.useContext(M3).overflowTolerance,Q=f.useRef(null),z=nt(r,Q),ne=L===1,q=R3(w,L),W=q.class,ie=q.style,F=P3(Q,P,w,c,s,ne,j),V=S==="inherit"?"alignInherit":S;return x.createElement(so,Object.assign({},F),x.createElement(h,Object.assign({id:i,style:ie,"data-testid":p,className:oe(rs.typography,rs[y],rs[V],W,o),ref:z,role:I},T),s))})),m0={text1Bold:"text1Bold_2e5ba233b9",text1Medium:"text1Medium_a0d9c3d1b5",text1Normal:"text1Normal_ed0affcd02",text2Bold:"text2Bold_576831bdbb",text2Medium:"text2Medium_3359ea1037",text2Normal:"text2Normal_cc05048b5d",text3Bold:"text3Bold_0be63b648a",text3Medium:"text3Medium_e70a06100a",text3Normal:"text3Normal_e98d12586f",text:"text_4caff1ebc5"};(function(e){var r="s_id-3c82829425e2_4_0_24";if(typeof document<"u"){var o=document.head||document.getElementsByTagName("head")[0];if(o.querySelector("#"+r))return;var i=document.createElement("style");i.id=r,o.firstChild?o.insertBefore(i,o.firstChild):o.appendChild(i),i.appendChild(document.createTextNode(e))}else globalThis.injectedStyles&&(globalThis.injectedStyles[r]=e)})(`/* stylelint-disable */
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
}`);var Ht=f.forwardRef((function(e,r){var o=e.className,i=e.type,s=i===void 0?"text2":i,c=e.weight,u=c===void 0?"normal":c,p=e.ellipsis,m=e.element,h=m===void 0?"div":m,g=e.children,y=n1(e,["className","type","weight","ellipsis","element","children"]),_=p??h!=="p";return x.createElement(D3,Object.assign({ref:r,className:oe(m0.text,mn(m0,et(s+"-"+u)),o),ellipsis:_,element:h},y),g)}));function Gr(e,r){var o={};for(var i in e)Object.prototype.hasOwnProperty.call(e,i)&&0>r.indexOf(i)&&(o[i]=e[i]);if(e!=null&&typeof Object.getOwnPropertySymbols=="function"){var s=0;for(i=Object.getOwnPropertySymbols(e);i.length>s;s++)0>r.indexOf(i[s])&&Object.prototype.propertyIsEnumerable.call(e,i[s])&&(o[i[s]]=e[i[s]])}return o}var op=function(e){var r=e.size,o=Gr(e,["size"]);return f.createElement("svg",Object.assign({viewBox:"0 0 20 20",fill:"currentColor",width:r||"20",height:r||"20"},o),f.createElement("path",{d:"M9.442 12.76a.77.77 0 0 0 1.116 0l4.21-4.363a.84.84 0 0 0 0-1.157.77.77 0 0 0-1.116 0L10 11.025 6.348 7.24a.77.77 0 0 0-1.117 0 .84.84 0 0 0 0 1.157l4.21 4.363Z"}))};op.displayName="DropdownChevronDown";function j3(){var e=f.useState(null),r=en(e,2),o=r[0],i=r[1],s=typeof o=="number",c=f.useCallback((function(p,m){i(m?p:null)}),[i]),u=f.useCallback((function(){i(null)}),[i]);return{setSubMenuIsOpenByIndex:c,hasOpenSubMenu:s,openSubMenuIndex:o,setOpenSubMenuIndex:i,resetOpenSubMenuIndex:u}}function B3(e){var r=e.setActiveItemIndex,o=e.setOpenSubMenuIndex,i=e.onClose;return f.useCallback((function(){var s=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{propagate:!1};r(-1),o(null),i&&i(s)}),[i,o,r])}var z3=[or.ESCAPE,or.LEFT_ARROW,or.TAB];function F3(e){var r=e.hasOpenSubMenu,o=e.onCloseMenu,i=e.ref,s=e.onClose,c=e.isSubMenu,u=e.useDocumentEventListeners,p=f.useCallback((function(m){var h=m.key;r||(h!==or.LEFT_ARROW||c)&&[or.ESCAPE,or.LEFT_ARROW,or.TAB].includes(h)&&(o({propagate:!1}),s&&(s({propagate:!1},h),m.preventDefault(),m.stopPropagation()))}),[s,r,o,c]);Et({keys:z3,callback:p,ref:u?void 0:i})}var bt;(function(e){e.UP="up",e.DOWN="down",e.LEFT="left",e.RIGHT="right"})(bt||(bt={}));var ad=["ArrowDown"],ld=["ArrowUp"],ip=["ArrowRight"],ap=["ArrowLeft"];function W3(e){var r=e.hasOpenSubMenu,o=e.getNextSelectableIndex,i=e.getPreviousSelectableIndex,s=e.activeItemIndex,c=e.setActiveItemIndex,u=e.isVisible,p=e.ref,m=e.useDocumentEventListeners,h=f.useCallback((function(C){var L;if(r)return!1;C===bt.DOWN?L=o(s):C===bt.UP&&(L=i(s)),(L||L===0)&&c(L)}),[s,o,i,r,c]),g=f.useCallback((function(){h(bt.UP)}),[h]),y=f.useCallback((function(){h(bt.DOWN)}),[h]),_=f.useCallback((function(C){u&&s===-1&&c(0)}),[c,s,u]),S=f.useCallback((function(){if(!r){var C=o(-1);C!==-1&&c(C)}}),[r,o,c]),O=f.useCallback((function(){if(!r){var C=i(0);C!==-1&&c(C)}}),[r,i,c]),w=f.useMemo((function(){if(!m)return{ref:p,preventDefault:!0,stopPropagation:!0}}),[m,p]);Et(Object.assign({keys:ad,callback:y},w)),Et(Object.assign({keys:ld,callback:g},w)),Et(Object.assign({keys:p6,callback:_},w)),Et(Object.assign({keys:Rg,callback:S},w)),Et(Object.assign({keys:Lg,callback:O},w))}function ds(e){var r=e.ref,o=f.useState(!1),i=en(o,2),s=i[0],c=i[1],u=f.useCallback((function(m){c(m.target===(r&&r.current))}),[c,r]),p=f.useCallback((function(){return c(!1)}),[c]);return rr({eventName:"mouseenter",callback:u,ref:r}),rr({eventName:"mouseleave",callback:p,ref:r}),s}function $3(e){var r=e.resetOpenSubMenuIndex,o=e.hasOpenSubMenu,i=e.ref,s=e.setActiveItemIndex,c=ds({ref:i}),u=zo(c);return lo((function(){c||c!==u&&(o||(r(),s(-1)))}),[r,i,u,c,o,s]),c}function Rf(e){return!!e.type.isSelectable&&!e.props.disabled}var H3=function(e,r,o){return r.props.id||"".concat(e,"-item-").concat(o)},U3=function(e){var r=e.children;return{getNextSelectableIndex:f.useCallback((function(o){for(var i,s=1;r.length>=s;s++)if(Rf(r[i=(o+s)%r.length]))return i;return null}),[r]),getPreviousSelectableIndex:f.useCallback((function(o){for(var i,s=r.length-1;s>0;s--)if(Rf(r[i=(o+s)%r.length]))return i;return null}),[r])}};function V3(e){var r=e.onFocusWithin,o=e.onFocusWithinChange,i=e.isDisabled,s=e.onBlurWithin,c=f.useRef({isFocusWithin:!1}).current,u=f.useCallback((function(h){c.isFocusWithin||(r&&r(h),o&&o(!0),c.isFocusWithin=!0)}),[r,o,c]),p=f.useCallback((function(h){c.isFocusWithin&&!h.currentTarget.contains(h.relatedTarget)&&(s&&s(h),o&&o(!1),c.isFocusWithin=!1)}),[s,o,c]),m=f.useMemo((function(){return i?{focusWithinProps:{}}:{}}),[i]);return i?m:{focusWithinProps:{onFocus:u,onBlur:p}}}var K3=function(e){var r=e.focusItemIndexOnMount,o=e.focusChildOnMount,i=e.getNextSelectableIndex,s=e.updateActiveItemIndex,c=e.setIsInitialFocusSet;f.useEffect((function(){if(r!==-1){var u=Rf(o)?r:i(r);u!==null&&requestAnimationFrame((function(){s(u),c(!0)}))}}),[o,r,i,c,s])},G3=0,q3=function(){return"menu-"+G3++},X3=function(e){var r=f.useState(),o=en(r,2),i=o[0],s=o[1];return lo((function(){s(e||q3())}),[e]),i},v0={menu:"menu_a927d6e895",small:"small_032a7844f5",medium:"medium_0ba7385dbc",large:"large_4356d86217"};(function(e){var r="s_id-6387c64b99f4_4_0_9";if(typeof document<"u"){var o=document.head||document.getElementsByTagName("head")[0];if(o.querySelector("#"+r))return;var i=document.createElement("style");i.id=r,o.firstChild?o.insertBefore(i,o.firstChild):o.appendChild(i),i.appendChild(document.createTextNode(e))}else globalThis.injectedStyles&&(globalThis.injectedStyles[r]=e)})(`/* stylelint-disable */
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
}`);var h0,g0,Tc={SMALL:"small",MEDIUM:"medium",LARGE:"large"},Ja=Object.assign({XXS:"xxs",XS:"xs"},Tc);(function(e){e.SMALL="small",e.MEDIUM="medium",e.LARGE="large"})(h0||(h0={})),(function(e){e.XXS="xxs",e.XS="xs",e.SMALL="small",e.MEDIUM="medium",e.LARGE="large"})(g0||(g0={}));var ul=f.forwardRef((function(e,r){var o=e.id,i=e.className,s=e.size,c=s===void 0?Ja.MEDIUM:s,u=e.tabIndex,p=u===void 0?0:u,m=e["aria-label"],h=m===void 0?"Menu":m,g=e["aria-describedby"],y=e.children,_=e.isVisible,S=_===void 0||_,O=e.onClose,w=e.onItemFocus,C=e.focusOnMount,L=C!==void 0&&C,M=e.focusItemIndex,P=M===void 0?-1:M,I=e.focusItemIndexOnMount,T=I===void 0?-1:I,j=e.isSubMenu,Q=j!==void 0&&j,z=e.useDocumentEventListeners,ne=z!==void 0&&z,q=e.shouldScrollMenu,W=q!==void 0&&q,ie=e["data-testid"],F=f.useRef(null),V=nt(F,r),pe=X3(o),re=f.useRef(null),te=f.useState(P),A=en(te,2),$=A[0],Z=A[1],N=f.useState(!1),B=en(N,2),J=B[0],H=B[1],se=f.useMemo((function(){return x.Children.toArray(y).filter((function(Me){return!!Me.type.isMenuChild||(console.error("Menu child must be a menuChild item (such as MenuItem, MenuDivider, MenuTitle, etc). This child is not supported: ",Me),!1)}))}),[y]),G=f.useCallback((function(Me){var we,je,Fe;Z(Me);var Ze=se[Me],un=x.isValidElement(Ze)?((we=Ze==null?void 0:Ze.props)===null||we===void 0?void 0:we.id)||"".concat(pe,"-item-").concat(Me):void 0;un?(je=F==null?void 0:F.current)===null||je===void 0||je.setAttribute("aria-activedescendant",un):(Fe=F==null?void 0:F.current)===null||Fe===void 0||Fe.removeAttribute("aria-activedescendant")}),[se,pe]),X=f.useCallback((function(Me){w&&w(Me),G(Me),H(!1)}),[G,w]),me=j3(),le=me.setSubMenuIsOpenByIndex,_e=me.hasOpenSubMenu,Te=me.openSubMenuIndex,Pe=me.resetOpenSubMenuIndex,Se=B3({setActiveItemIndex:X,setOpenSubMenuIndex:me.setOpenSubMenuIndex,onClose:O});Af({ref:F,callback:function(){return Se()}}),F3({hasOpenSubMenu:_e,onCloseMenu:Se,ref:F,onClose:O,isSubMenu:Q,useDocumentEventListeners:ne});var nn=U3({children:se}),qe=nn.getNextSelectableIndex,on=nn.getPreviousSelectableIndex;W3({hasOpenSubMenu:_e,getNextSelectableIndex:qe,getPreviousSelectableIndex:on,activeItemIndex:$,setActiveItemIndex:X,isVisible:S,ref:F,useDocumentEventListeners:ne}),$3({resetOpenSubMenuIndex:Pe,hasOpenSubMenu:_e,ref:F,setActiveItemIndex:X}),K3({focusItemIndexOnMount:T,focusChildOnMount:se[T],getNextSelectableIndex:qe,updateActiveItemIndex:G,setIsInitialFocusSet:H});var Xe=f.useCallback((function(){H(!0)}),[H]),dn=zo(_e);f.useEffect((function(){var Me;_e||ne||$>-1&&dn&&((Me=F==null?void 0:F.current)===null||Me===void 0||Me.focus())}),[$,_e,dn,ne]),lo((function(){L&&!ne&&requestAnimationFrame((function(){F&&F.current&&F.current.focus()}))}),[F,L,ne]);var Ie=V3({onBlurWithin:function(){Se&&Se()}}).focusWithinProps;return x.createElement("ul",{onFocus:Ie==null?void 0:Ie.onFocus,onBlur:Ie==null?void 0:Ie.onBlur,id:pe,"data-testid":ie||Je(Ye.MENU,o),"data-vibe":zn.MENU,className:oe(v0.menu,mn(v0,c),i),ref:V,tabIndex:p,"aria-label":h,role:"menu","aria-describedby":g,onMouseOver:Xe},se&&x.Children.map(se,(function(Me,we){return x.isValidElement(Me)?x.cloneElement(Me,Object.assign(Object.assign({},Me==null?void 0:Me.props),{activeItemIndex:$,index:we,setActiveItemIndex:G,menuRef:F,resetOpenSubMenuIndex:Pe,isParentMenuVisible:S,setSubMenuIsOpenByIndex:le,hasOpenSubMenu:we===Te,closeMenu:Se,id:H3(pe,Me,we),useDocumentEventListeners:ne,isInitialSelectedState:J,shouldScrollMenu:W,getNextSelectableIndex:qe,getPreviousSelectableIndex:on,isUnderSubMenu:Q,splitMenuItemIconButtonRef:re})):null})))}));Object.assign(ul,{isMenu:!0,supportFocusOnMount:!0});function Y3(e,r){var o={};for(var i in e)Object.prototype.hasOwnProperty.call(e,i)&&0>r.indexOf(i)&&(o[i]=e[i]);if(e!=null&&typeof Object.getOwnPropertySymbols=="function"){var s=0;for(i=Object.getOwnPropertySymbols(e);i.length>s;s++)0>r.indexOf(i[s])&&Object.prototype.propertyIsEnumerable.call(e,i[s])&&(o[i[s]]=e[i[s]])}return o}var Z3={title:"title_db6dcaffb9"};(function(e){var r="s_id-b06386a2bb6c_4_0_9";if(typeof document<"u"){var o=document.head||document.getElementsByTagName("head")[0];if(o.querySelector("#"+r))return;var i=document.createElement("style");i.id=r,o.firstChild?o.insertBefore(i,o.firstChild):o.appendChild(i),i.appendChild(document.createTextNode(e))}else globalThis.injectedStyles&&(globalThis.injectedStyles[r]=e)})(`.title_db6dcaffb9 {
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  flex-grow: 1;
  padding-block: 1px;
}`);var Q3=-1,oa={subMenuIconWrapper:"subMenuIconWrapper_cd6b457a7a",divider:"divider_14ab72a4b5",splitSubMenuIcon:"splitSubMenuIcon_0dcdbde2f2",subMenuIcon:"subMenuIcon_39ec6078ea",disabled:"disabled_990985f302",splitMenuItemIconButton:"splitMenuItemIconButton_b2bcf72af0"};(function(e){var r="s_id-b28b9c0c92bb_4_0_9";if(typeof document<"u"){var o=document.head||document.getElementsByTagName("head")[0];if(o.querySelector("#"+r))return;var i=document.createElement("style");i.id=r,o.firstChild?o.insertBefore(i,o.firstChild):o.appendChild(i),i.appendChild(document.createTextNode(e))}else globalThis.injectedStyles&&(globalThis.injectedStyles[r]=e)})(`.subMenuIconWrapper_cd6b457a7a {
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
}`);var df={divider:"divider_e1c644e706",withoutMargin:"withoutMargin_aefdcec15a",horizontal:"horizontal_38abbcfad0",vertical:"vertical_776f2e997a"};(function(e){var r="s_id-8d5ec08ca0ea_4_0_8";if(typeof document<"u"){var o=document.head||document.getElementsByTagName("head")[0];if(o.querySelector("#"+r))return;var i=document.createElement("style");i.id=r,o.firstChild?o.insertBefore(i,o.firstChild):o.appendChild(i),i.appendChild(document.createTextNode(e))}else globalThis.injectedStyles&&(globalThis.injectedStyles[r]=e)})(`.divider_e1c644e706 {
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
}`);var lp=function(e){var r=e.className,o=e.withoutMargin,i=o!==void 0&&o,s=e.direction,c=s===void 0?"horizontal":s,u=e.id;return x.createElement("div",{id:u,"data-testid":e["data-testid"]||Je(Ye.DIVIDER,u),"data-vibe":zn.DIVIDER,className:oe(df.divider,r,mn(df,c),fe({},df.withoutMargin,i))})},b0=fe(fe(fe(fe(fe({},Ja.XXS,16),Ja.XS,24),Ja.SMALL,32),Ja.MEDIUM,40),Ja.LARGE,48);function J3(e){return{width:b0[e]+"px",height:b0[e]+"px"}}var mc={wrapper:"wrapper_25ac6736ca",referenceWrapper:"referenceWrapper_9bf8cce967",loader:"loader_e6a460bbfe",xxs:"xxs_2eb1714d2d"};(function(e){var r="s_id-8d1605f1f87b_4_0_24";if(typeof document<"u"){var o=document.head||document.getElementsByTagName("head")[0];if(o.querySelector("#"+r))return;var i=document.createElement("style");i.id=r,o.firstChild?o.insertBefore(i,o.firstChild):o.appendChild(i),i.appendChild(document.createTextNode(e))}else globalThis.injectedStyles&&(globalThis.injectedStyles[r]=e)})(`.wrapper_25ac6736ca {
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
}`);var r1=function(e){var r=e.size,o=Gr(e,["size"]);return f.createElement("svg",Object.assign({viewBox:"0 0 20 20",fill:"currentColor",width:r||"20",height:r||"20"},o),f.createElement("path",{d:"M10.75 6C10.75 5.58579 10.4142 5.25 10 5.25C9.58579 5.25 9.25 5.58579 9.25 6V9.25H6C5.58579 9.25 5.25 9.58579 5.25 10C5.25 10.4142 5.58579 10.75 6 10.75H9.25V14C9.25 14.4142 9.58579 14.75 10 14.75C10.4142 14.75 10.75 14.4142 10.75 14V10.75H14C14.4142 10.75 14.75 10.4142 14.75 10C14.75 9.58579 14.4142 9.25 14 9.25H10.75V6Z",fill:"currentColor",fillRule:"evenodd",clipRule:"evenodd"}))};r1.displayName="AddSmall";var wt=f.forwardRef((function(e,r){var o=e.className,i=e.wrapperClassName,s=e.iconClassName,c=e.id,u=e.icon,p=u===void 0?r1:u,m=e.size,h=m===void 0?"medium":m,g=e.tooltipProps,y=g===void 0?{}:g,_=e.tooltipContent,S=e["aria-labelledby"],O=e["aria-label"],w=e["aria-haspopup"],C=e["aria-expanded"],L=e["aria-controls"],M=e["aria-describedby"],P=e["aria-hidden"],I=e["aria-pressed"],T=e.hideTooltip,j=T!==void 0&&T,Q=e.kind,z=Q===void 0?"tertiary":Q,ne=e.active,q=e.disabled,W=q!==void 0&&q,ie=e.disabledReason,F=e.onClick,V=F===void 0?yr:F,pe=e.color,re=e["data-testid"],te=e.insetFocus,A=te!==void 0&&te,$=e.tabIndex,Z=e.loading,N=Z!==void 0&&Z,B=f.useRef(null),J=nt(r,B),H=f.useMemo((function(){return(y==null?void 0:y.content)||_}),[y==null?void 0:y.content,_]),se=f.useMemo((function(){return O||(typeof H=="string"?H:void 0)}),[O,H]),G=f.useMemo((function(){switch(h){case"xxs":case"xs":return 16;case"small":case"medium":case"large":return 20;default:return 24}}),[h]),X=f.useMemo((function(){var Te={justifyContent:"center",alignItems:"center",padding:0};return h&&(Te=Object.assign(Object.assign({},Te),J3(h))),Te}),[h]),me=f.useMemo((function(){return j?null:W&&ie?ie:H||O}),[j,W,ie,H,O]),le=i?"div":f.Fragment,_e=f.useMemo((function(){return i?{className:oe(i,mc.wrapper)}:{}}),[i]);return x.createElement(le,Object.assign({},_e),x.createElement(so,Object.assign({},y,{content:me,referenceWrapperClassName:mc.referenceWrapper}),x.createElement(ot,{onClick:V,disabled:W,color:pe,kind:z,"aria-labelledby":S,"aria-label":se,"aria-haspopup":w,"aria-expanded":C,"aria-controls":L,"aria-describedby":M,"aria-hidden":P,"aria-pressed":I,ref:J,id:c,"data-testid":re||Je(Ye.ICON_BUTTON,c),"data-vibe":zn.ICON_BUTTON,noSidePadding:!0,active:ne,className:o,style:X,insetFocus:A,tabIndex:$,loading:N,loaderClassName:oe(mc.loader,mn(mc,h))},x.createElement(yt,{icon:p,type:"svg",size:G,ignoreFocusStyle:!0,className:s}))))})),Pf=function(e){var r=e.size,o=Gr(e,["size"]);return f.createElement("svg",Object.assign({viewBox:"0 0 20 20",fill:"currentColor",width:r||"20",height:r||"20"},o),f.createElement("path",{fill:"currentColor",d:"M12.76 10.56a.77.77 0 0 0 0-1.116L8.397 5.233a.84.84 0 0 0-1.157 0 .77.77 0 0 0 0 1.116l3.785 3.653-3.785 3.652a.77.77 0 0 0 0 1.117.84.84 0 0 0 1.157 0l4.363-4.211Z"}))};Pf.displayName="DropdownChevronRight";var e5=f.forwardRef((function(e,r){return x.createElement(Mt,{justify:"center",className:oa.subMenuIconWrapper},e.isSplit===!0?x.createElement(x.Fragment,null,x.createElement(lp,{direction:"vertical",className:oa.divider}),x.createElement(wt,{icon:Pf,className:oa.splitMenuItemIconButton,kind:"tertiary",size:null,iconClassName:oe(oa.splitSubMenuIcon,fe({},oa.disabled,e.disabled)),tabIndex:-1,ref:r,active:e.active,disabled:e.disabled})):x.createElement(yt,{icon:Pf,label:e.label,className:oe(oa.subMenuIcon,fe({},oa.disabled,e.disabled)),ignoreFocusStyle:!0,size:18}))})),n5=["right-end","left-start","left-end"],t5=function(e){var r,o=e.anchorRef,i=e.open,s=e.autoFocusOnMount,c=e.onClose,u=e.children,p=e.submenuPosition,m=e.autoAdjustOnSubMenuContentResize,h=f.useRef(null);lo((function(){s&&i&&(h!=null&&h.current)&&requestAnimationFrame((function(){h.current.focus()}))}),[s,i]);var g=f.useMemo((function(){return p==="left"?"left-start":"right-start"}),[p]),y=Gg({placement:g,middleware:[Xg({fallbackPlacements:n5}),qg()],open:i,elements:{reference:o==null?void 0:o.current},whileElementsMounted:i?function(C,L,M){return Vg(C,L,M,{animationFrame:!!m})}:void 0}),_=y.refs,S=y.floatingStyles,O=y.placement,w=u&&x.Children.only(u);return!((r=w==null?void 0:w.type)===null||r===void 0)&&r.isMenu?x.createElement("div",{style:Object.assign(Object.assign({},S),{visibility:i?"visible":"hidden"}),ref:_.setFloating,"data-popper-placement":O},w&&i&&x.createElement(ps,null,x.cloneElement(w,Object.assign(Object.assign({},w==null?void 0:w.props),{isVisible:i,isSubMenu:!0,onClose:c,ref:h,useDocumentEventListeners:!s})))):(console.error("MenuItem can accept only Menu element as first level child, this element is not valid: ",w),null)};function r5(e){var r=e.resetOpenSubMenuIndex,o=e.setSubMenuIsOpenByIndex,i=e.isActive,s=e.setActiveItemIndex,c=e.index,u=e.hasChildren,p=e.splitMenuItemIconButtonRef,m=e.splitMenuItem,h=m!==void 0&&m,g=ds({ref:e.ref}),y=ds({ref:p}),_=zo(g),S=zo(y);return lo((function(){y&&y!==S&&(i?o(c,!0):r())}),[o,c,y,S,i,r]),lo((function(){g&&g!==_&&(o&&r?(r(),i||h||(s(c),u?o(c,!0):r()),i&&u&&o(c,!!g),!i&&h&&(s(c),y&&o(c,!0))):console.error("MenuItem must be a first level child of a menu"))}),[r,_,g,y,o,i,s,c,u,h]),g}var o5=[or.ENTER,or.RIGHT_ARROW];function i5(e){var r=e.onClick,o=e.disabled,i=e.isActive,s=e.index,c=e.setActiveItemIndex,u=e.hasChildren,p=e.shouldShowSubMenu,m=e.setSubMenuIsOpenByIndex,h=e.menuRef,g=e.isMouseEnter,y=e.closeMenu,_=e.useDocumentEventListeners,S=e.splitMenuItem,O=e.isMouseEnterMenuItem,w=e.isMouseEnterIconButton,C=f.useCallback((function(M){if(i||g)if(c&&m){var P=M instanceof KeyboardEvent;if(i&&u&&(c(s),!S||w))m(s,!0);else if(P&&S&&m(s,!0),!p){var I=function(){M.preventDefault(),r(M),y({propagate:!0})};if(P&&r&&!o&&i){if(M.key==="ArrowRight")return;I()}!P&&r&&!o&&g&&(i||(c(s),u&&m(s,!0)),(S&&O&&!w||!u)&&requestAnimationFrame((function(){requestAnimationFrame((function(){I()}))})))}}else console.error("MenuItem must be a first level child of a menu")}),[i,g,c,m,u,S,p,r,o,s,y,O,w]),L=f.useCallback((function(M){return C(M)}),[C]);return Et({keys:o5,callback:L,ref:_?void 0:h}),{onClickCallback:C}}var Ka={item:"item_f161f952eb",splitMenuItem:"splitMenuItem_ccb0162d37",disabled:"disabled_990985f302",focused:"focused_c0c99a87d4",initialSelected:"initialSelected_7ef5d03b74",selected:"selected_da16d4faad"};(function(e){var r="s_id-55109d4cd936_4_0_9";if(typeof document<"u"){var o=document.head||document.getElementsByTagName("head")[0];if(o.querySelector("#"+r))return;var i=document.createElement("style");i.id=r,o.firstChild?o.insertBefore(i,o.firstChild):o.appendChild(i),i.appendChild(document.createTextNode(e))}else globalThis.injectedStyles&&(globalThis.injectedStyles[r]=e)})(`/* stylelint-disable */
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
}`);var a5=f.forwardRef((function(e,r){var o=e.subMenu,i=e.className,s=e.menuRef,c=e.disabled,u=c!==void 0&&c,p=e.selected,m=p!==void 0&&p,h=e.onClick,g=e.activeItemIndex,y=e.setActiveItemIndex,_=e.index,S=e.id,O=e.isParentMenuVisible,w=e.resetOpenSubMenuIndex,C=e.hasOpenSubMenu,L=e.setSubMenuIsOpenByIndex,M=e.closeMenu,P=e.useDocumentEventListeners,I=P!==void 0&&P,T=e.isInitialSelectedState,j=e.onMouseEnter,Q=e.onMouseLeave,z=e.shouldScrollMenu,ne=e["data-testid"],q=e.splitMenuItem,W=q!==void 0&&q,ie=e.children,F=e.submenuPosition,V=F===void 0?"right":F,pe=e.autoAdjustOnSubMenuContentResize,re=(g===void 0?-1:g)===_,te=!u&&!!o&&O!==void 0&&O&&re&&C!==void 0&&C,A=f.useRef(null),$=f.useRef(null),Z=nt(r,A),N=ds({ref:A}),B=ds({ref:$});f.useEffect((function(){var G,X=A.current;re&&z&&X&&(X.scrollIntoViewIfNeeded?X.scrollIntoViewIfNeeded({behaviour:"smooth"}):(G=X.scrollIntoView)===null||G===void 0||G.call(X,{behavior:"smooth",block:"center"}))}),[re,z]),f.useEffect((function(){var G=A.current;I||re&&(G==null||G.focus())}),[re,I]);var J=r5({ref:A,splitMenuItemIconButtonRef:$,resetOpenSubMenuIndex:w,setSubMenuIsOpenByIndex:L,isActive:re,setActiveItemIndex:y,index:_,hasChildren:!!o,splitMenuItem:W}),H=i5({onClick:h,disabled:u,isActive:re,index:_,setActiveItemIndex:y,hasChildren:!!o,shouldShowSubMenu:te,setSubMenuIsOpenByIndex:L,menuRef:s,isMouseEnter:J,closeMenu:M,useDocumentEventListeners:I,splitMenuItem:W,isMouseEnterMenuItem:N,isMouseEnterIconButton:B}).onClickCallback,se=f.useCallback((function(){var G=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{};L(_,!1),G.propagate&&M(G)}),[L,_,M]);return x.createElement(Ht,{id:S,element:"li",type:"text2","aria-haspopup":!!o||void 0,"aria-expanded":o?te:void 0,"data-testid":ne||Je(Ye.MENU_ITEM,_),className:oe(Ka.item,i,fe(fe(fe(fe(fe({},Ka.disabled,u),Ka.focused,re),Ka.selected,m),Ka.initialSelected,T),Ka.splitMenuItem,W)),ref:Z,onClick:H,role:"menuitem","aria-selected":re,onMouseLeave:Q,onMouseEnter:j,tabIndex:Q3,withoutTooltip:!0},ie,!!o&&x.createElement(x.Fragment,null,x.createElement(e5,{ref:$,isSplit:W,active:te,disabled:u}),x.createElement(t5,{anchorRef:A,open:te,onClose:se,autoFocusOnMount:!I,submenuPosition:V,autoAdjustOnSubMenuContentResize:pe},o)))})),Ga={iconWrapper:"iconWrapper_e3aa93b867",rightIcon:"rightIcon_b75bc68fdc",withBackgroundColor:"withBackgroundColor_bd871814be",disabled:"disabled_02d82720c7",icon:"icon_0c6198504a",selected:"selected_034532b424"};(function(e){var r="s_id-031e2c862ceb_4_0_9";if(typeof document<"u"){var o=document.head||document.getElementsByTagName("head")[0];if(o.querySelector("#"+r))return;var i=document.createElement("style");i.id=r,o.firstChild?o.insertBefore(i,o.firstChild):o.appendChild(i),i.appendChild(document.createTextNode(e))}else globalThis.injectedStyles&&(globalThis.injectedStyles[r]=e)})(`.iconWrapper_e3aa93b867 {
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
}`);var y0=function(e){var r=e.icon,o=e.isRightIcon,i=e.type,s=e.disabled,c=e.selected,u=e.backgroundColor,p=e.wrapperClassName;return x.createElement(Mt,{justify:"center",className:oe(Ga.iconWrapper,fe(fe(fe({},Ga.rightIcon,o!==void 0&&o),Ga.disabled,s),Ga.withBackgroundColor,!!u),p),style:Object.assign({},u&&{backgroundColor:u})},x.createElement(yt,{type:i||(typeof r=="function"?"svg":"font"),icon:r,className:oe(Ga.icon,fe({},Ga.selected,!s&&c)),ignoreFocusStyle:!0,size:18}))},o1=function(){return x.createElement("svg",{width:"8",height:"5",viewBox:"0 0 8 5",fill:"none",xmlns:"http://www.w3.org/2000/svg"},x.createElement("path",{d:"M0 0V2.76772C0 4.21783 1.77351 4.92116 2.76736 3.86519L5.45681 1.00765C6.06097 0.365738 6.90294 0.00127805 7.7843 3.35493e-06C5.30942 2.53165e-06 2.69058 1.4328e-06 0 0Z",fill:"#E44258"}))};o1.displayName="Leg";var ai={clickableWrapper:"clickableWrapper_864788657b","focus-visible":"focus-visible_3e5cb757a6",label:"label_5b58e3e4a7",small:"small_c489780015",withLeg:"withLeg_dc0e8b1480",legWrapper:"legWrapper_c4d7a86d4c",kindFill:"kindFill_ba9a9fddb8",colorPrimary:"colorPrimary_0133e83ea0",clickable:"clickable_e09eb5b0fc",colorDark:"colorDark_39a1cec507",colorNegative:"colorNegative_3cf14c595e",colorPositive:"colorPositive_723657cfb5",kindLine:"kindLine_3e0d15b6a2",smallText:"smallText_319fafd9bc"};(function(e){var r="s_id-7ba6c6dd9512_4_0_18";if(typeof document<"u"){var o=document.head||document.getElementsByTagName("head")[0];if(o.querySelector("#"+r))return;var i=document.createElement("style");i.id=r,o.firstChild?o.insertBefore(i,o.firstChild):o.appendChild(i),i.appendChild(document.createTextNode(e))}else globalThis.injectedStyles&&(globalThis.injectedStyles[r]=e)})(`/* stylelint-disable */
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
}`);var Mo={celebration:"celebration_f3eece9254",svg:"svg_f2edcc881f",stroke:"stroke_4c9e7e8708",base:"base_0c12c13223",first:"first_7243221640",second:"second_006064cf6b",third:"third_4ed229645d"};(function(e){var r="s_id-f81803454b25_4_0_18";if(typeof document<"u"){var o=document.head||document.getElementsByTagName("head")[0];if(o.querySelector("#"+r))return;var i=document.createElement("style");i.id=r,o.firstChild?o.insertBefore(i,o.firstChild):o.appendChild(i),i.appendChild(document.createTextNode(e))}else globalThis.injectedStyles&&(globalThis.injectedStyles[r]=e)})(`.celebration_f3eece9254 {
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
}`);function l5(e){var r=e.children,o=e.onAnimationEnd,i=f.useRef(),s=f.useRef(),c=f.useState(),u=en(c,2),p=u[0],m=u[1],h=f.useCallback((function(y){var _=y.borderBoxSize||{},S=_.blockSize,O=_.inlineSize;if(i.current){var w=(function(L){var M=L.width,P=L.height,I=L.borderRadius,T=I===void 0?4:I,j=L.strokeWidth,Q=j===void 0?1:j,z=Q/2;return"M ".concat(M-Q/2,", ").concat(T," V ").concat(P-T," A ").concat(T," ").concat(T," 0 0 1 ").concat(M-T," ").concat(P-Q/2," H ").concat(T+z," A ").concat(T," ").concat(T," 0 0 1 ").concat(Q/2," ").concat(P-T," V ").concat(T+z," A ").concat(T," ").concat(T," 0 0 1 ").concat(T," ").concat(Q/2," L ").concat(M-T,", ").concat(Q/2," A ").concat(T," ").concat(T," 0 0 1 ").concat(M-Q/2," ").concat(T," Z")})({width:O,height:S});m(w);var C=(function(L){var M=L.borderRadius,P=M===void 0?4:M;return 2*Math.PI*P+2*(L.width-2*P)+2*(L.height-2*P)})({width:O,height:S});i.current.style.setProperty("--container-perimeter",C+"")}}),[]);yg({ref:i,callback:h,debounceTime:0});var g=f.forwardRef((function(y,_){return f.cloneElement(r,{ref:_})}));return x.createElement("div",{className:Mo.celebration,ref:i},x.createElement("svg",{className:Mo.svg},x.createElement("path",{className:oe(Mo.stroke,Mo.base),d:p}),x.createElement("path",{className:oe(Mo.stroke,Mo.first),d:p}),x.createElement("path",{className:oe(Mo.stroke,Mo.second),d:p}),x.createElement("path",{className:oe(Mo.stroke,Mo.third),d:p,onAnimationEnd:o})),x.createElement(g,{ref:s}))}var _0={small:"text3",medium:"text2"},s5=[{color:"--primary-color",description:"Use to emphasise main ui components"},{color:"--primary-on-secondary-color",description:"Use to emphasise main ui components on secondary background color"},{color:"--primary-hover-color",description:"Use only as a hover on primary color"},{color:"--primary-hover-on-secondary-color",description:"Use only as a hover on primary color on secondary background color"},{color:"--primary-selected-color",description:"Use to indicate selected state of primary items"},{color:"--primary-selected-hover-color",description:"Use to indicate hover state on a primary-selected-color items"},{color:"--primary-highlighted-color",description:"Use this to indicate highlighted components of primary items"},{color:"--primary-surface-color",description:"Use this as the surface of the main layout appearance"},{color:"--primary-selected-on-secondary-color",description:"Use to indicate selected state of primary items on secondary background color"},{color:"--primary-text-color",description:"Use for default text color"},{color:"--primary-text-on-secondary-color",description:"Use for default text color on secondary background color"},{color:"--secondary-text-color",description:"Use when you need text with lesser importance"},{color:"--secondary-text-on-secondary-color",description:"Use when you need text with lesser importance (on secondary background color)"},{color:"--primary-background-hover-color",description:"Use as hover color"},{color:"--primary-background-hover-on-secondary-color",description:"Use as hover color on secondary color"},{color:"--inverted-color-background",description:"Inverted background color (opposite of primary background color)"},{color:"--text-color-on-inverted",description:"Inverted text color (opposite of primary text color)"},{color:"--text-color-on-primary",description:"Use for text on primary color"},{color:"--fixed-light-color",description:"Use as color that should remain light in all themes"},{color:"--fixed-dark-color",description:"Use as color that should remain dark in all themes"},{color:"--positive-color",description:"Use to indicate a positive action/state (success, completion, approval...)"},{color:"--positive-color-hover",description:"Use only as hover color on positive color"},{color:"--positive-color-selected",description:"Use only as selected indication for a positive colors"},{color:"--positive-color-selected-hover",description:"Use to indicate hover state on a positive-color-selected items"},{color:"--negative-color",description:"Use to indicate a negative action/state (delete, error...)"},{color:"--negative-color-hover",description:"Use only as hover color on negative color"},{color:"--negative-color-selected",description:"Use as selected indication for negative colors"},{color:"--negative-color-selected-hover",description:"Use to indicate hover state on a negative-selected items"},{color:"--warning-color",description:"Use to indicate a warning action/state (severity, alert, caution...)"},{color:"--warning-color-hover",description:"Use only as hover color on warning color"},{color:"--warning-color-selected",description:"Use as selected indication for warning colors"},{color:"--warning-color-selected-hover",description:"Use to indicate hover state on a warning-selected items"},{color:"--ui-border-color",description:"Border color for ui elements and components (Button, Input...)"},{color:"--ui-border-on-secondary-color",description:"Border color for ui elements on secondary color"},{color:"--layout-border-color",description:"Border color for general layout and separators (Leftpane, Menu Divider...)"},{color:"--layout-border-on-secondary-color",description:"Border color for general layout on secondary background color"},{color:"--placeholder-color",description:"Use for placeholder text in inputs fields"},{color:"--placeholder-on-secondary-color",description:"Use for placeholder text in inputs fields on secondary background color"},{color:"--icon-color",description:"Default color for icons"},{color:"--icon-on-secondary-color",description:"Default color for icons on secondary background color"},{color:"--disabled-background-color",description:"Use as background for disabled elements (ui hovers or elements)"},{color:"--disabled-text-color",description:"Use as text in disabled components"},{color:"--disabled-background-on-secondary-color",description:"Use as background for disabled elements on secondary background"},{color:"--disabled-text-on-secondary-color",description:"Use as text in disabled components on secondary background color"},{color:"--link-color",description:"Use only for links"},{color:"--link-on-secondary-color",description:"Use only for links on secondary colors"},{color:"--primary-background-color",description:"Primary background color"},{color:"--secondary-background-color",description:"Secondary background color"},{color:"--grey-background-color",description:"Grey background color"},{color:"--allgrey-background-color",description:"Grey background color, stays grey in dark and black themes"},{color:"--ui-background-color",description:"Background color for UI elements and components"}];s5.reduce((function(e,r){var o=r.color.substring(2);return e.set(o,r.description),e}),new Map);var x0,k0,w0,i1=["grass_green","done-green","bright-green","saladish","egg_yolk","working_orange","dark-orange","peach","sunset","stuck-red","dark-red","sofia_pink","lipstick","bubble","purple","dark_purple","berry","dark_indigo","indigo","navy","bright-blue","dark-blue","aquamarine","chili-blue","river","winter","explosive","american_gray","blackish","brown","orchid","tan","sky","coffee","royal","teal","lavender","steel","lilac","pecan"];(function(e){e.GRASS_GREEN="grass_green",e.DONE_GREEN="done-green",e.BRIGHT_GREEN="bright-green",e.SALADISH="saladish",e.EGG_YOLK="egg_yolk",e.WORKING_ORANGE="working_orange",e.DARK_ORANGE="dark-orange",e.PEACH="peach",e.SUNSET="sunset",e.STUCK_RED="stuck-red",e.DARK_RED="dark-red",e.SOFIA_PINK="sofia_pink",e.LIPSTICK="lipstick",e.BUBBLE="bubble",e.PURPLE="purple",e.DARK_PURPLE="dark_purple",e.BERRY="berry",e.DARK_INDIGO="dark_indigo",e.INDIGO="indigo",e.NAVY="navy",e.BRIGHT_BLUE="bright-blue",e.DARK_BLUE="dark-blue",e.AQUAMARINE="aquamarine",e.CHILI_BLUE="chili-blue",e.RIVER="river",e.WINTER="winter",e.EXPLOSIVE="explosive",e.AMERICAN_GRAY="american_gray",e.BLACKISH="blackish",e.BROWN="brown",e.ORCHID="orchid",e.TAN="tan",e.SKY="sky",e.COFFEE="coffee",e.ROYAL="royal",e.TEAL="teal",e.LAVENDER="lavender",e.STEEL="steel",e.LILAC="lilac",e.PECAN="pecan"})(x0||(x0={})),(function(e){e.POSITIVE="positive",e.NEGATIVE="negative",e.PRIMARY="primary",e.WARNING="warning"})(k0||(k0={})),(function(e){e.POSITIVE="positive",e.NEGATIVE="negative",e.PRIMARY="primary"})(w0||(w0={}));var C0=f.forwardRef((function(e,r){var o=e.className,i=e.labelClassName,s=e.kind,c=s===void 0?"fill":s,u=e.color,p=u===void 0?"primary":u,m=e.text,h=m===void 0?"":m,g=e.isLegIncluded,y=g!==void 0&&g,_=e.id,S=e["data-testid"],O=e.onClick,w=e.celebrationAnimation,C=e.size,L=C===void 0?"medium":C,M=f.useRef(null),P=nt(r,M),I=f.useState(w),T=en(I,2),j=T[0],Q=T[1],z=!!O,ne=f.useMemo((function(){return oe(ai.label,mn(ai,et("kind-"+c)),mn(ai,et("color-"+p)),fe(fe(fe({},ai.withLeg,y),ai.clickable,z),ai.small,L==="small"),i)}),[c,p,y,i,z,L]),q=f.useMemo((function(){if(i1.includes(p))return c==="line"?{color:"var(--color-".concat(p,")")}:{backgroundColor:"var(--color-".concat(p,")")}}),[p,c]),W=f.useCallback((function(V){O&&(V.preventDefault(),O(V))}),[O]),ie=Yf({onClick:W,id:_,"aria-hidden":!1,"aria-haspopup":!1,"aria-expanded":!1},M);f.useEffect((function(){Q(w)}),[w]);var F=f.useMemo((function(){return x.createElement("span",Object.assign({},z&&ie,{className:oe(fe({},ai.clickableWrapper,z),o),"data-testid":S||Je(Ye.LABEL,_),"data-vibe":zn.LABEL,ref:P}),x.createElement(Ht,{style:q,element:"span",type:_0[L],className:ne,color:p==="dark"?"onInverted":"onPrimary","data-celebration-text":j},x.createElement(Ht,{element:"span",type:_0[L],color:"inherit",className:oe(fe({},ai.smallText,L==="small"))},h),x.createElement("span",{className:oe(ai.legWrapper)},y?x.createElement(o1,null):null)))}),[z,ie,o,S,_,P,ne,j,h,y,L,q,p]);return j&&c==="line"?x.createElement(l5,{onAnimationEnd:function(){return Q(!1)}},F):F})),Fi=f.forwardRef((function(e,r){var o=e.className,i=e.iconWrapperClassName,s=e.rightIconWrapperClassName,c=e.title,u=c===void 0?"":c,p=e.label,m=p===void 0?"":p,h=e.icon,g=h===void 0?"":h,y=e.rightIcon,_=y===void 0?"":y,S=e.rightIconType,O=e.rightIconBackgroundColor,w=e.iconType,C=e.iconBackgroundColor,L=e.disabled,M=L!==void 0&&L,P=e.disableReason,I=e.selected,T=I!==void 0&&I,j=e.key,Q=e.children,z=e.tooltipContent,ne=e.tooltipPosition,q=ne===void 0?"right":ne,W=e.tooltipShowDelay,ie=W===void 0?300:W,F=e.tooltipProps,V=Y3(e,["className","iconWrapperClassName","rightIconWrapperClassName","title","label","icon","rightIcon","rightIconType","rightIconBackgroundColor","iconType","iconBackgroundColor","disabled","disableReason","selected","key","children","tooltipContent","tooltipPosition","tooltipShowDelay","tooltipProps"]),pe=f.useRef(),re=t1({ref:pe})||M||z,te=f.useMemo((function(){return M?P:z||u}),[P,M,u,z]),A=f.useMemo((function(){if(m)return typeof m=="string"?x.createElement(C0,{kind:"line",text:m}):x.isValidElement(m)&&m.type===C0?m:void 0}),[m]);return x.createElement(so,Object.assign({content:re?te:null,position:q,showDelay:ie},F),x.createElement(a5,Object.assign({key:j,ref:r,subMenu:Q,className:o,disabled:M,selected:T},V),!!g&&x.createElement(y0,{icon:g,type:w,disabled:M,selected:T,backgroundColor:C,wrapperClassName:i}),x.createElement("div",{ref:pe,className:Z3.title},u),x.createElement(Mt,{gap:"xs"},!!_&&!Q&&x.createElement(y0,{icon:_,type:S,disabled:M,selected:T,backgroundColor:O,isRightIcon:!0,wrapperClassName:s}),A)))}));Object.assign(Fi,{isSelectable:!0,isMenuChild:!0});var c5={menuChildDivider:"menuChildDivider_12c2881932"};(function(e){var r="s_id-b255f2c3e0ea_4_0_9";if(typeof document<"u"){var o=document.head||document.getElementsByTagName("head")[0];if(o.querySelector("#"+r))return;var i=document.createElement("style");i.id=r,o.firstChild?o.insertBefore(i,o.firstChild):o.appendChild(i),i.appendChild(document.createTextNode(e))}else globalThis.injectedStyles&&(globalThis.injectedStyles[r]=e)})(`.menuChildDivider_12c2881932 {
  width: 100%;
  padding: 0 var(--space-8);
}`);var sp=function(e){var r=e.className,o=e.id,i=e["data-testid"];return x.createElement(lp,{className:oe(c5.menuChildDivider,r),"data-testid":i||Je(Ye.MENU_DIVIDER,o)})};Object.assign(sp,{isMenuChild:!0});var d5=[].concat(Di(ld),Di(ip),Di(ad),Di(ap)),u5=function(){var e=f.useRef(document),r=f.useRef(),o=f.useCallback((function(c){r.current=c}),[]),i=f.useCallback((function(c){var u=c.key;ld.includes(u)?o(bt.UP):ip.includes(u)?o(bt.RIGHT):ad.includes(u)?o(bt.DOWN):ap.includes(u)&&o(bt.LEFT)}),[o]),s=f.useCallback((function(){r.current=void 0}),[r]);return Et({ref:e,capture:!0,keys:d5,callback:i}),rr({eventName:"mousedown",ref:e,capture:!0,callback:s}),{lastNavigationDirectionRef:r}},f5=x.createContext(null),vc={labelComponentWrapper:"labelComponentWrapper_fcf082833e",labelComponentIcon:"labelComponentIcon_00f9759898",labelComponentText:"labelComponentText_d0e231da62",required:"required_a2eedce115"};(function(e){var r="s_id-c78e4bf29ce0_4_0_9";if(typeof document<"u"){var o=document.head||document.getElementsByTagName("head")[0];if(o.querySelector("#"+r))return;var i=document.createElement("style");i.id=r,o.firstChild?o.insertBefore(i,o.firstChild):o.appendChild(i),i.appendChild(document.createTextNode(e))}else globalThis.injectedStyles&&(globalThis.injectedStyles[r]=e)})(`/* stylelint-disable */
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
}`);var a1=f.forwardRef((function(e,r){var o=e.icon,i=o===void 0?"":o,s=e.labelText,c=s===void 0?"":s,u=e.labelFor,p=u===void 0?"":u,m=e.iconClassName,h=m===void 0?"":m,g=e.labelClassName,y=g===void 0?"":g,_=e.required,S=_!==void 0&&_,O=e.id,w=O===void 0?"":O,C=e.htmlFor,L=C===void 0?"":C;return c?x.createElement("section",{className:oe(vc.labelComponentWrapper,e.className)},x.createElement(yt,{icon:i,className:oe(vc.labelComponentIcon,h),id:p,type:"font"}),x.createElement("label",{id:w,htmlFor:p||L,ref:r,className:oe(vc.labelComponentText,y)},c,S&&x.createElement("span",{className:vc.required}," *"))):null})),In={textField:"textField_d86266f032",labelWrapper:"labelWrapper_a3b18e468f",subTextContainer:"subTextContainer_e0ac9761c1",counter:"counter_b585c7a716",disabled:"disabled_778927f365",icon:"icon_75a5f26d46",inputWrapper:"inputWrapper_75a5f26d46",input:"input_8956a21833",iconContainer:"iconContainer_1080a06627",iconContainerHasIcon:"iconContainerHasIcon_ec7aa2a4cc",readOnly:"readOnly_4ba93ceae9",inputHasIcon:"inputHasIcon_f8f17b6da6",onlyUnderline:"onlyUnderline_c14aa1154b",tooltipContainer:"tooltipContainer_51318ea404",wrapperSizeMedium:"wrapperSizeMedium_a01cae9be8",wrapperSizeLarge:"wrapperSizeLarge_510585d0e3",iconContainerActive:"iconContainerActive_81972121e6",iconContainerClickable:"iconContainerClickable_50a2314c90",inputErrorValidation:"inputErrorValidation_ec7aa2a4cc",subTextContainerStatus:"subTextContainerStatus_4c0e6c74f2",inputSuccessValidation:"inputSuccessValidation_eca70ae384",wrapperSizeSmall:"wrapperSizeSmall_0339950a4c",loaderContainer:"loaderContainer_727575ee65",loaderContainerHasIcon:"loaderContainerHasIcon_4c7d52bb6b",loader:"loader_9b55d5b38d",loaderSvg:"loaderSvg_8c9b8cba37"};(function(e){var r="s_id-4c29f678bc32_4_0_9";if(typeof document<"u"){var o=document.head||document.getElementsByTagName("head")[0];if(o.querySelector("#"+r))return;var i=document.createElement("style");i.id=r,o.firstChild?o.insertBefore(i,o.firstChild):o.appendChild(i),i.appendChild(document.createTextNode(e))}else globalThis.injectedStyles&&(globalThis.injectedStyles[r]=e)})(`/* stylelint-disable */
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
}`);var Mf,E0;(E0=Mf||(Mf={})).CHAR="Input char count",E0.VALIDATION_TEXT="Additional helper text";var S0={error:In.inputErrorValidation,success:In.inputSuccessValidation},p5=fe(fe(fe({},Tc.SMALL,In.wrapperSizeSmall),Tc.MEDIUM,In.wrapperSizeMedium),Tc.LARGE,In.wrapperSizeLarge);function l1(e){var r=e.delay,o=r===void 0?0:r,i=e.onChange,s=e.initialStateValue,c=s===void 0?"":s,u=e.trim,p=f.useState(c),m=en(p,2),h=m[0],g=m[1],y=f.useRef(null);f.useEffect((function(){y.current=c}));var _=f.useMemo((function(){return o?i?vg(i,o):yr:i}),[i,o]),S=f.useCallback((function(w){var C=w.target.value,L=u?C.trim():C;g(L),_(L)}),[_,g,u]),O=f.useCallback((function(){g(""),i&&i("")}),[g,i]);return c!==y.current&&c!==h&&g(c),{inputValue:h,onEventChanged:S,clearValue:O,updateValue:g}}var m5={hiddenTextWrapper:"hiddenTextWrapper_9e91fb2ccc"};(function(e){var r="s_id-7775bfa41c76_4_0_7";if(typeof document<"u"){var o=document.head||document.getElementsByTagName("head")[0];if(o.querySelector("#"+r))return;var i=document.createElement("style");i.id=r,o.firstChild?o.insertBefore(i,o.firstChild):o.appendChild(i),i.appendChild(document.createTextNode(e))}else globalThis.injectedStyles&&(globalThis.injectedStyles[r]=e)})(`.hiddenTextWrapper_9e91fb2ccc {
  /* clip pattern taken from https://www.a11yproject.com/posts/2013-01-11-how-to-hide-content/. */
  clip: rect(0, 0, 0, 0);
  -webkit-clip-path: inset(50%);
          clip-path: inset(50%);
  height: 1px;
  overflow: hidden;
  position: absolute;
  white-space: nowrap;
  width: 1px;
}`);var s1=f.forwardRef((function(e,r){var o=e.text,i=e.className,s=i===void 0?"":i,c=e.id,u=c===void 0?"hiddenText":c,p=e["data-testid"],m=f.useRef(null),h=nt(r,m);return x.createElement("span",{ref:h,id:u,"data-testid":p||Je(Ye.HIDDEN_TEXT,u),className:oe(m5.hiddenTextWrapper,s)},o)})),T0=f.forwardRef((function(e,r){var o=e.className,i=o===void 0?"":o,s=e.placeholder,c=s===void 0?"":s,u=e.autoComplete,p=u===void 0?"off":u,m=e.value,h=e.onChange,g=h===void 0?vn:h,y=e.onBlur,_=y===void 0?vn:y,S=e.onFocus,O=S===void 0?vn:S,w=e.onKeyDown,C=w===void 0?vn:w,L=e.onWheel,M=L===void 0?vn:L,P=e.debounceRate,I=P===void 0?0:P,T=e.autoFocus,j=T!==void 0&&T,Q=e.disabled,z=Q!==void 0&&Q,ne=e.readonly,q=ne!==void 0&&ne,W=e.setRef,ie=W===void 0?vn:W,F=e.icon,V=e.secondaryIconName,pe=e.id,re=pe===void 0?"input":pe,te=e.title,A=te===void 0?"":te,$=e.size,Z=$===void 0?"small":$,N=e.validation,B=N===void 0?null:N,J=e.wrapperClassName,H=J===void 0?"":J,se=e.onIconClick,G=se===void 0?vn:se,X=e.clearOnIconClick,me=X!==void 0&&X,le=e.labelIconName,_e=e.showCharCount,Te=_e!==void 0&&_e,Pe=e.inputAriaLabel,Se=e.searchResultsContainerId,nn=Se===void 0?"":Se,qe=e.activeDescendant,on=qe===void 0?"":qe,Xe=e.iconLabel,dn=e.secondaryIconLabel,Ie=e.type,Me=Ie===void 0?"text":Ie,we=e.maxLength,je=we===void 0?null:we,Fe=e.allowExceedingMaxLength,Ze=Fe!==void 0&&Fe,un=e.trim,fn=un!==void 0&&un,Oe=e.role,Ae=Oe===void 0?"":Oe,ln=e.required,kn=ln!==void 0&&ln,_n=e.requiredErrorText,Fn=_n===void 0?"":_n,On=e.loading,it=On!==void 0&&On,Wn=e["data-testid"],wn=e.secondaryDataTestId,at=e.tabIndex,ft=e.underline,$n=ft!==void 0&&ft,pt=e.name,Rn=e.controlled,Pn=Rn!==void 0&&Rn,lt=e.iconTooltipContent,hn=e.secondaryTooltipContent,St=e.dir,Hn=f.useState(!1),an=en(Hn,2),gn=an[0],Ln=an[1],qn=f.useRef(null),_t=nt(r,qn,ie),ir=f.useCallback((function(tn){kn&&!tn.target.value&&Ln(!0),_(tn)}),[_,kn]),Ut=f.useCallback((function(tn,lr){gn&&tn&&Ln(!1),g(tn,lr||{target:qn.current})}),[g,gn]),Vt=l1({delay:I,onChange:Ut,initialStateValue:m,trim:fn}),tt=Vt.inputValue,Xn=Vt.onEventChanged,mt=Vt.clearValue,Mn=f.useMemo((function(){return Pn?m:tt}),[Pn,m,tt]),_r=f.useCallback((function(tn){Pn?Ut(tn.target.value,tn):Xn(tn)}),[Pn,Ut,Xn]),Kt=f.useMemo((function(){return V&&Mn?V:F}),[F,V,Mn]),Dn=f.useCallback((function(){z||(me&&(qn.current&&qn.current.focus(),qn.current.value="",Pn?Ut(""):mt()),G(Kt))}),[z,me,G,Kt,Pn,Ut,mt]),At=gn&&!Mn,xr=f.useMemo((function(){return typeof je=="number"&&Mn&&Mn.length>je?S0.error:B&&B.status||At?S0[At?"error":B.status]:""}),[je,B,At,Mn]),Tt=F||V,Lt=!!(B&&B.text||At&&Fn),qr=Te||Lt,Dt=V===Kt,st=F===Kt,ar=(G!==vn||Xe||lt)&&Mn&&F.length&&st,Pr=(V||hn)&&Dt&&!!Mn,Ue=Ze?re+"-allow-exceeding-max-length-text":void 0,Gt=Lt?re+"-validation-text":void 0,qt=[Gt,Ue].filter(Boolean).join(" ")||void 0;f.useEffect((function(){if(qn!=null&&qn.current&&j){var tn=requestAnimationFrame((function(){return qn.current.focus()}));return function(){return cancelAnimationFrame(tn)}}}),[qn,j]);var Xt=G!==vn||me,It=Xe||lt,jt=dn||hn;return x.createElement("div",{className:oe(In.textField,H,fe(fe({},In.disabled,z),In.onlyUnderline,$n)),role:Ae,"aria-busy":it},x.createElement("div",{className:oe(In.labelWrapper)},x.createElement(a1,{labelText:A,icon:le,labelFor:re,required:kn}),x.createElement("div",{className:oe(In.inputWrapper,p5[Z],xr)},x.createElement("input",{className:oe(i,In.input,fe(fe({},In.inputHasIcon,!!Tt),In.readOnly,q)),placeholder:c,autoComplete:p,value:Mn,onChange:_r,disabled:z,readOnly:q,ref:_t,type:Me,id:re,"data-testid":Wn||Je(Ye.TEXT_FIELD,re),"data-vibe":zn.TEXT_FIELD,name:pt,onBlur:ir,onFocus:O,onKeyDown:C,onWheel:M,maxLength:typeof je!="number"||Ze?void 0:je,role:nn&&"combobox","aria-label":Pe||c,"aria-invalid":B&&B.status==="error"||At,"aria-owns":nn||void 0,"aria-activedescendant":on||void 0,"aria-required":kn,"aria-describedby":qt,required:kn,tabIndex:at,dir:St}),it&&x.createElement("div",{className:oe(In.loaderContainer,fe({},In.loaderContainerHasIcon,Tt))},x.createElement("div",{className:oe(In.loader)},x.createElement(ed,{className:oe(In.loaderSvg)}))),F&&x.createElement(so,{content:st?lt:void 0,referenceWrapperClassName:In.tooltipContainer},x.createElement(jc,{className:oe(In.iconContainer,fe(fe(fe({},In.iconContainerHasIcon,Tt),In.iconContainerActive,st),In.iconContainerClickable,Xt)),onClick:Dn,tabIndex:ar?0:-1,"aria-label":It},x.createElement(yt,{icon:F,className:oe(In.icon),type:"font",size:Z==="small"?"16px":"18px"}))),V&&x.createElement(so,{content:Dt?hn:void 0,addKeyboardHideShowTriggersByDefault:!0,referenceWrapperClassName:In.tooltipContainer},x.createElement(jc,{className:oe(In.iconContainer,fe(fe(fe({},In.iconContainerHasIcon,Tt),In.iconContainerActive,Dt),In.iconContainerClickable,Xt)),onClick:Dn,tabIndex:Pr?0:-1,"data-testid":wn||Je(Ye.TEXT_FIELD_SECONDARY_BUTTON,re),"aria-label":jt},x.createElement(yt,{icon:V,className:oe(In.icon),type:"font",size:Z==="small"?"16px":"18px"})))),qr&&x.createElement(Ht,{type:"text2",color:"secondary",className:oe(In.subTextContainer)},Lt&&x.createElement("span",{id:Gt,className:oe(In.subTextContainerStatus)},At?Fn:B.text),Te&&x.createElement("span",{className:oe(In.counter),"aria-label":Mf.CHAR},Mn&&Mn.length||0,typeof je=="number"&&"/"+je,x.createElement(s1,{id:Ue,text:"Maximum of ".concat(je," characters")})))))}));function v5(e,r){var o={};for(var i in e)Object.prototype.hasOwnProperty.call(e,i)&&0>r.indexOf(i)&&(o[i]=e[i]);if(e!=null&&typeof Object.getOwnPropertySymbols=="function"){var s=0;for(i=Object.getOwnPropertySymbols(e);i.length>s;s++)0>r.indexOf(i[s])&&Object.prototype.propertyIsEnumerable.call(e,i[s])&&(o[i[s]]=e[i[s]])}return o}var Vr={textAreaWrapper:"textAreaWrapper_d0e36dc8f2",label:"label_6f4cedc2e4",required:"required_56d6d3e7fe",subTextContainer:"subTextContainer_8c9b8cba37",helpText:"helpText_86bd6f6858",limitText:"limitText_b585c7a716",textArea:"textArea_166595f230",small:"small_eb726bdd09",large:"large_f4dd0f19cd",resize:"resize_e6a07276ca",success:"success_8bbd69f0a2",error:"error_9a7ff26be1",disabled:"disabled_56d6d3e7fe",readOnly:"readOnly_56d6d3e7fe"};(function(e){var r="s_id-44211a8f4316_4_0_9";if(typeof document<"u"){var o=document.head||document.getElementsByTagName("head")[0];if(o.querySelector("#"+r))return;var i=document.createElement("style");i.id=r,o.firstChild?o.insertBefore(i,o.firstChild):o.appendChild(i),i.appendChild(document.createTextNode(e))}else globalThis.injectedStyles&&(globalThis.injectedStyles[r]=e)})(`/* stylelint-disable */
/* stylelint-enable */
.textAreaWrapper_d0e36dc8f2 {
  display: flex;
  flex-direction: column;
  width: 100%;
  gap: var(--space-4);
  -webkit-font-smoothing: var(--font-smoothing-webkit);
  -moz-osx-font-smoothing: var(--font-smoothing-moz);
  font: var(--font-text2-normal);
}
.textAreaWrapper_d0e36dc8f2 .label_6f4cedc2e4 {
  display: inline-flex;
  gap: var(--space-4);
  color: var(--primary-text-color);
}
.textAreaWrapper_d0e36dc8f2 .label_6f4cedc2e4.required_56d6d3e7fe::after {
  content: "*";
  color: var(--color-error);
}
.textAreaWrapper_d0e36dc8f2 .subTextContainer_8c9b8cba37 {
  color: var(--secondary-text-color);
}
.textAreaWrapper_d0e36dc8f2 .subTextContainer_8c9b8cba37 .helpText_86bd6f6858 {
  display: flex;
}
.textAreaWrapper_d0e36dc8f2 .subTextContainer_8c9b8cba37 .limitText_b585c7a716 {
  margin-inline-start: auto;
}
.textAreaWrapper_d0e36dc8f2 .textArea_166595f230 {
  resize: vertical;
  border: 1px solid var(--ui-border-color);
  border-radius: var(--border-radius-small);
  padding: var(--space-8);
  outline: none;
  background-color: var(--secondary-background-color);
  color: var(--primary-text-color);
}
.textAreaWrapper_d0e36dc8f2 .textArea_166595f230::-moz-placeholder {
  color: var(--placeholder-color);
  font-weight: 400;
}
.textAreaWrapper_d0e36dc8f2 .textArea_166595f230::placeholder {
  color: var(--placeholder-color);
  font-weight: 400;
}
.textAreaWrapper_d0e36dc8f2 .textArea_166595f230:hover {
  border-color: var(--primary-text-color);
}
.textAreaWrapper_d0e36dc8f2 .textArea_166595f230:active, .textAreaWrapper_d0e36dc8f2 .textArea_166595f230:focus, .textAreaWrapper_d0e36dc8f2 .textArea_166595f230:focus-within {
  border-color: var(--primary-color);
}
.textAreaWrapper_d0e36dc8f2 .textArea_166595f230.small_eb726bdd09 {
  font: var(--font-text2-normal);
}
.textAreaWrapper_d0e36dc8f2 .textArea_166595f230.large_f4dd0f19cd {
  padding: var(--space-12);
  font: var(--font-text1-normal);
}
.textAreaWrapper_d0e36dc8f2 .textArea_166595f230:not(.resize_e6a07276ca) {
  resize: none;
}
.textAreaWrapper_d0e36dc8f2.success_8bbd69f0a2 .textArea_166595f230 {
  border-color: var(--color-success);
}
.textAreaWrapper_d0e36dc8f2.success_8bbd69f0a2 .helpText_86bd6f6858 {
  color: var(--color-success);
}
.textAreaWrapper_d0e36dc8f2.error_9a7ff26be1 .textArea_166595f230 {
  border-color: var(--color-error);
}
.textAreaWrapper_d0e36dc8f2.error_9a7ff26be1 .helpText_86bd6f6858,
.textAreaWrapper_d0e36dc8f2.error_9a7ff26be1 .limitText_b585c7a716 {
  color: var(--color-error);
}
.textAreaWrapper_d0e36dc8f2.disabled_56d6d3e7fe .textArea_166595f230,
.textAreaWrapper_d0e36dc8f2.disabled_56d6d3e7fe .textArea_166595f230:hover {
  color: var(--disabled-text-color);
  background-color: var(--disabled-background-color);
  border-color: transparent;
  resize: none;
}
.textAreaWrapper_d0e36dc8f2.disabled_56d6d3e7fe .textArea_166595f230::-moz-placeholder, .textAreaWrapper_d0e36dc8f2.disabled_56d6d3e7fe .textArea_166595f230:hover::-moz-placeholder {
  color: var(--disabled-text-color);
}
.textAreaWrapper_d0e36dc8f2.disabled_56d6d3e7fe .textArea_166595f230::placeholder,
.textAreaWrapper_d0e36dc8f2.disabled_56d6d3e7fe .textArea_166595f230:hover::placeholder {
  color: var(--disabled-text-color);
}
.textAreaWrapper_d0e36dc8f2.disabled_56d6d3e7fe .helpText_86bd6f6858 {
  color: var(--disabled-text-color);
}
.textAreaWrapper_d0e36dc8f2.readOnly_56d6d3e7fe .textArea_166595f230,
.textAreaWrapper_d0e36dc8f2.readOnly_56d6d3e7fe .textArea_166595f230:hover {
  background-color: var(--allgrey-background-color);
  border-color: transparent;
  resize: none;
}`);var h5={small:3,large:4},g5=f.forwardRef((function(e,r){var o=e.size,i=o===void 0?"small":o,s=e.rows,c=e.label,u=e.helpText,p=e.success,m=e.error,h=e.className,g=e["data-testid"],y=e.id,_=e.disabled,S=e.readOnly,O=e.required,w=e.maxLength,C=e.allowExceedingMaxLength,L=e.onChange,M=e.value,P=e.resize,I=P===void 0||P,T=e.showCharCount,j=T!==void 0&&T,Q=v5(e,["size","rows","label","helpText","success","error","className","data-testid","id","disabled","readOnly","required","maxLength","allowExceedingMaxLength","onChange","value","resize","showCharCount"]),z=s||h5[i],ne=u&&y+"-help-text",q=j&&typeof w=="number"&&y+"-allow-exceeding-max-length",W=f.useMemo((function(){return[ne,q].filter((function(A){return!!A})).join(" ")||void 0}),[ne,q]),ie=f.useState((M==null?void 0:M.length)||0),F=en(ie,2),V=F[0],pe=F[1],re=m||typeof w=="number"&&V>w;f.useEffect((function(){pe((M==null?void 0:M.length)||0)}),[M]);var te=f.useCallback((function(A){pe(A.target.value.length),L==null||L(A)}),[L]);return x.createElement("div",{className:oe(Vr.textAreaWrapper,fe(fe(fe(fe({},Vr.error,re),Vr.success,p),Vr.disabled,_),Vr.readOnly,S),h),"data-testid":g||Je(Ye.TEXT_AREA,y),"data-vibe":zn.TEXT_AREA},c&&x.createElement("label",{className:oe(Vr.label,fe({},Vr.required,O)),htmlFor:y},c),x.createElement("textarea",Object.assign({},Q,{id:y,maxLength:typeof w!="number"||C?void 0:w,ref:r,value:M,disabled:_,readOnly:S,required:O,rows:z,className:oe(Vr.textArea,[Vr[i]],fe({},Vr.resize,I)),"aria-invalid":re,"aria-describedby":W,onChange:te})),(j||u)&&x.createElement(Mt,{gap:"xs",justify:"space-between",className:oe(Vr.subTextContainer)},u&&x.createElement(Ht,{className:oe(Vr.helpText),color:"inherit",id:ne},u),j&&x.createElement(x.Fragment,null,x.createElement(Ht,{className:Vr.limitText},V,typeof w=="number"&&"/"+w),x.createElement(s1,{id:q,text:"".concat(V," out of ").concat(w)}))))})),c1=function(e){var r=e.size,o=Gr(e,["size"]);return f.createElement("svg",Object.assign({viewBox:"0 0 20 20",fill:"currentColor",width:r||"20",height:r||"20"},o),f.createElement("path",{d:"M10.558 7.24a.77.77 0 0 0-1.116 0l-4.21 4.363a.84.84 0 0 0 0 1.157.77.77 0 0 0 1.116 0L10 8.975l3.652 3.785a.77.77 0 0 0 1.117 0 .84.84 0 0 0 0-1.157l-4.21-4.363Z"}))};c1.displayName="DropdownChevronUp";function b5(e,r){var o={};for(var i in e)Object.prototype.hasOwnProperty.call(e,i)&&0>r.indexOf(i)&&(o[i]=e[i]);if(e!=null&&typeof Object.getOwnPropertySymbols=="function"){var s=0;for(i=Object.getOwnPropertySymbols(e);i.length>s;s++)0>r.indexOf(i[s])&&Object.prototype.propertyIsEnumerable.call(e,i[s])&&(o[i[s]]=e[i[s]])}return o}var Li={wrapper:"wrapper_ef03e788ca",small:"small_7a854bee44",medium:"medium_92a6beeeac",large:"large_c13ed7e81e",rightThinnerPadding:"rightThinnerPadding_620a4f760f",input:"input_ff0251468b",success:"success_39b8dcc046",readOnly:"readOnly_09aec92e34",disabled:"disabled_01e2c4217a",error:"error_4840b8736f"};(function(e){var r="s_id-b69634d43ba7_4_0_12";if(typeof document<"u"){var o=document.head||document.getElementsByTagName("head")[0];if(o.querySelector("#"+r))return;var i=document.createElement("style");i.id=r,o.firstChild?o.insertBefore(i,o.firstChild):o.appendChild(i),i.appendChild(document.createTextNode(e))}else globalThis.injectedStyles&&(globalThis.injectedStyles[r]=e)})(`/* stylelint-disable */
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
}`);var d1=f.forwardRef((function(e,r){var o=e.size,i=o===void 0?"medium":o,s=e.renderLeft,c=e.renderRight,u=e.success,p=e.error,m=e.wrapperRole,h=e.inputRole,g=e.className,y=e.inputClassName,_=b5(e,["size","renderLeft","renderRight","success","error","wrapperRole","inputRole","className","inputClassName"]),S=oe(Li.wrapper,fe(fe(fe(fe(fe({},Li.rightThinnerPadding,!c),Li.error,p),Li.success,u),Li.readOnly,_.readOnly),Li.disabled,_.disabled),mn(Li,i),g);return x.createElement("div",{className:S,role:m},s,x.createElement("input",Object.assign({},_,{ref:r,className:oe(Li.input,y),"aria-invalid":p,role:h})),c)})),$c=function(e){var r=e.size,o=Gr(e,["size"]);return f.createElement("svg",Object.assign({viewBox:"0 0 20 20",fill:"currentColor",width:r||"20",height:r||"20"},o),f.createElement("path",{d:"M8.53033 14.2478L8 13.7175L7.46967 14.2478C7.76256 14.5407 8.23744 14.5407 8.53033 14.2478ZM8 12.6569L4.53033 9.18718C4.23744 8.89429 3.76256 8.89429 3.46967 9.18718C3.17678 9.48008 3.17678 9.95495 3.46967 10.2478L7.46967 14.2478L8 13.7175L8.53033 14.2478L16.2478 6.53033C16.5407 6.23743 16.5407 5.76256 16.2478 5.46967C15.955 5.17677 15.4801 5.17677 15.1872 5.46967L8 12.6569Z",fill:"currentColor",fillRule:"evenodd",clipRule:"evenodd"}))};$c.displayName="Check";var y5={"hidden-switch":"hidden-switch_0bbc799107"};(function(e){var r="s_id-fad3709be591_4_0_12";if(typeof document<"u"){var o=document.head||document.getElementsByTagName("head")[0];if(o.querySelector("#"+r))return;var i=document.createElement("style");i.id=r,o.firstChild?o.insertBefore(i,o.firstChild):o.appendChild(i),i.appendChild(document.createTextNode(e))}else globalThis.injectedStyles&&(globalThis.injectedStyles[r]=e)})(`/* stylelint-disable */
/* stylelint-enable */
.hidden-switch_0bbc799107 { /* stylelint-disable-line selector-class-pattern */
  opacity: 0;
  width: 0;
  height: 0;
  position: absolute;
}`);var uf,I0;function u1(){var e=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{},r=e.isChecked,o=e.onChange,i=e.isDisabled,s=f.useState(r??!!e.defaultChecked),c=en(s,2),u=c[0],p=c[1],m=f.useCallback((function(h){if(!i){var g=!u;r===void 0&&p(g),h&&ga(h)=="object"&&"target"in h?o==null||o(g,h):o==null||o(g)}}),[r,i,o,u]);return f.useEffect((function(){r!==void 0&&p(r)}),[r]),{isChecked:u,onChange:m}}(I0=uf||(uf={})).CHECKBOX="checkbox",I0.BUTTON="button",u1.switchRole=uf;var _5=f.forwardRef((function(e,r){var o=e.id,i=e.name,s=e.value,c=e.role,u=e.disabled,p=e["aria-label"],m=e["aria-labelledby"],h=e.inputClassName,g=e["aria-controls"],y=e.children,_=e.wrapperClassName,S=e["data-testid"],O=u1({isDisabled:u,isChecked:e.checked,defaultChecked:e.defaultChecked,onChange:e.onChange}),w=O.onChange,C=O.isChecked,L=f.useMemo((function(){return x.cloneElement(y,Object.assign(Object.assign({},y==null?void 0:y.props),{checked:C}))}),[y,C]);return x.createElement("label",{htmlFor:o,className:_,"data-vibe":zn.TOGGLE},x.createElement("input",{ref:r,id:o,"aria-controls":g,value:s,name:i,type:"checkbox",className:oe(y5["hidden-switch"],h),checked:C,role:c||"switch",onChange:w,disabled:u,"aria-label":p,"aria-labelledby":m,"aria-checked":C,"data-testid":S}),L)})),O0={text:"text_3a157b64d3",disabled:"disabled_aa4f9493e8"};(function(e){var r="s_id-1dee71639eb3_4_0_12";if(typeof document<"u"){var o=document.head||document.getElementsByTagName("head")[0];if(o.querySelector("#"+r))return;var i=document.createElement("style");i.id=r,o.firstChild?o.insertBefore(i,o.firstChild):o.appendChild(i),i.appendChild(document.createTextNode(e))}else globalThis.injectedStyles&&(globalThis.injectedStyles[r]=e)})(`.text_3a157b64d3 {
  color: var(--primary-text-color);
  font-style: normal;
  font-weight: normal;
  font-size: 14px;
  line-height: 22px;
}

.disabled_aa4f9493e8 {
  color: var(--disabled-text-color);
}`);var N0=function(e){var r=e.children;return x.createElement(Ht,{element:"span",type:"text2",className:oe(O0.text,fe({},O0.disabled,e.disabled))},r)},qa={toggle:"toggle_845c4efff6","focus-visible":"focus-visible_b84f1b695f",selected:"selected_123d2dbc35",notSelected:"notSelected_4dbc5243f3",disabled:"disabled_31e9d3b5ee",medium:"medium_277940c17b",small:"small_091049cce2",noSpacing:"noSpacing_f16f588932"};(function(e){var r="s_id-5e47b8a7e8fd_4_0_12";if(typeof document<"u"){var o=document.head||document.getElementsByTagName("head")[0];if(o.querySelector("#"+r))return;var i=document.createElement("style");i.id=r,o.firstChild?o.insertBefore(i,o.firstChild):o.appendChild(i),i.appendChild(document.createTextNode(e))}else globalThis.injectedStyles&&(globalThis.injectedStyles[r]=e)})(`/* stylelint-disable */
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
}`);var x5=function(e){var r=e.areLabelsHidden,o=e.checked,i=e.onOverrideText,s=e.className,c=e.selectedClassName,u=e.disabled,p=e.size,m=p===void 0?"medium":p;return x.createElement(x.Fragment,null,r?null:x.createElement(N0,{disabled:u},e.offOverrideText),x.createElement("div",{className:oe(qa.toggle,mn(qa,m),s,fe(fe(fe(fe({},oe(qa.selected,c),o),qa.notSelected,!o),qa.disabled,u),qa.noSpacing,r)),"aria-hidden":"true"}),r?null:x.createElement(N0,{disabled:u},i))},ff={toggleInput:"toggleInput_c78c043618",toggleFocusTarget:"toggleFocusTarget_b84f1b695f",wrapper:"wrapper_d47358ae7c"};(function(e){var r="s_id-63f3aa95b3fd_4_0_12";if(typeof document<"u"){var o=document.head||document.getElementsByTagName("head")[0];if(o.querySelector("#"+r))return;var i=document.createElement("style");i.id=r,o.firstChild?o.insertBefore(i,o.firstChild):o.appendChild(i),i.appendChild(document.createTextNode(e))}else globalThis.injectedStyles&&(globalThis.injectedStyles[r]=e)})(`/* stylelint-disable */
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
}`);var f1=f.forwardRef((function(e,r){var o=e.id,i=e.className,s=e.toggleSelectedClassName,c=e.isDefaultSelected,u=c===void 0||c,p=e.isSelected,m=e.onChange,h=m===void 0?yr:m,g=e.value,y=e.name,_=e.disabled,S=e["aria-label"],O=e["aria-controls"],w=e.areLabelsHidden,C=w!==void 0&&w,L=e.onOverrideText,M=L===void 0?"On":L,P=e.offOverrideText,I=P===void 0?"Off":P,T=e.size,j=T===void 0?"medium":T,Q=e["data-testid"],z=oe(ff.wrapper),ne=oe(ff.toggleInput);return x.createElement(_5,{defaultChecked:u,checked:p,id:o,wrapperClassName:z,onChange:h,value:g,name:y,disabled:_,"aria-label":S,"aria-controls":O,inputClassName:ne,ref:r,"data-testid":Q||Je(Ye.TOGGLE),"data-vibe":zn.TOGGLE},x.createElement(x5,{areLabelsHidden:C,offOverrideText:I,onOverrideText:M,disabled:_,className:oe(i,ff.toggleFocusTarget),selectedClassName:s,size:j}))})),ms=function(e){var r=e.size,o=Gr(e,["size"]);return f.createElement("svg",Object.assign({viewBox:"0 0 20 20",fill:"currentColor",width:r||"20",height:r||"20"},o),f.createElement("path",{d:"M6.331 5.27a.75.75 0 0 0-1.06 1.06L8.94 10l-3.67 3.668a.75.75 0 1 0 1.06 1.06L10 11.06l3.668 3.669a.75.75 0 0 0 1.06-1.06l-3.668-3.67 3.67-3.669a.75.75 0 0 0-1.061-1.06L10 8.939l-3.669-3.67Z"}))};ms.displayName="CloseSmall";var ia={link:"link_751595d97f","focus-visible":"focus-visible_b84f1b695f",colorOnPrimary:"colorOnPrimary_0d5b94c53f",colorOnInverted:"colorOnInverted_22935bb3f3",text:"text_140a24ca65",inlineText:"inlineText_a1722959f9",inheritFontSize:"inheritFontSize_dd8dd7ee5e",iconStart:"iconStart_56d5004d2e",iconEnd:"iconEnd_9b706e4713"};(function(e){var r="s_id-f634b8f1d921_4_0_12";if(typeof document<"u"){var o=document.head||document.getElementsByTagName("head")[0];if(o.querySelector("#"+r))return;var i=document.createElement("style");i.id=r,o.firstChild?o.insertBefore(i,o.firstChild):o.appendChild(i),i.appendChild(document.createTextNode(e))}else globalThis.injectedStyles&&(globalThis.injectedStyles[r]=e)})(`/* stylelint-disable */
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
}`);var k5=f.forwardRef((function(e,r){var o=e.className,i=e.textClassName,s=e.href,c=s===void 0?"":s,u=e.text,p=u===void 0?"":u,m=e.rel,h=m===void 0?"noreferrer":m,g=e.onClick,y=g===void 0?vn:g,_=e.target,S=_===void 0?"_blank":_,O=e["aria-label"],w=O===void 0?"":O,C=e.color,L=C===void 0?"primary":C,M=e["aria-describedby"],P=M===void 0?"":M,I=e.icon,T=I===void 0?"":I,j=e.iconPosition,Q=e.id,z=Q===void 0?"":Q,ne=e["aria-labelledby"],q=ne===void 0?"":ne,W=e.disableNavigation,ie=W!==void 0&&W,F=e.inheritFontSize,V=F!==void 0&&F,pe=e.inlineText,re=pe!==void 0&&pe,te=e.style,A=e["data-testid"],$=(j===void 0?"start":j)==="start",Z=f.useCallback((function(N){ie&&N.preventDefault(),y&&y(N)}),[ie,y]);return x.createElement("a",{"data-testid":A||Je(Ye.LINK,z),"data-vibe":zn.LINK,id:z,href:c,rel:h,ref:r,onClick:Z,target:S,style:te,className:oe(ia.link,o,mn(ia,et("color-"+L)),fe(fe({},ia.inheritFontSize,V),ia.inlineText,re)),"aria-label":w,"aria-describedby":P,"aria-labelledby":q},A0($,T,oe(ia.iconStart)),x.createElement("span",{className:oe(ia.text,i)},p),A0(!$,T,oe(ia.iconEnd)))}));function A0(e,r,o){if(e)return x.createElement(yt,{className:o,icon:r,type:"font"})}function p1(e,r){var o={};for(var i in e)Object.prototype.hasOwnProperty.call(e,i)&&0>r.indexOf(i)&&(o[i]=e[i]);if(e!=null&&typeof Object.getOwnPropertySymbols=="function"){var s=0;for(i=Object.getOwnPropertySymbols(e);i.length>s;s++)0>r.indexOf(i[s])&&Object.prototype.propertyIsEnumerable.call(e,i[s])&&(o[i[s]]=e[i[s]])}return o}var m1=f.forwardRef((function(e,r){var o=e.text,i=p1(e,["text"]);return x.createElement(ot,Object.assign({ref:r,size:"small",kind:"secondary",color:"inverted"},i),o)})),w5={attentionBoxLink:"attentionBoxLink_d08a583497"};(function(e){var r="s_id-f7cefb69d475_4_0_11";if(typeof document<"u"){var o=document.head||document.getElementsByTagName("head")[0];if(o.querySelector("#"+r))return;var i=document.createElement("style");i.id=r,o.firstChild?o.insertBefore(i,o.firstChild):o.appendChild(i),i.appendChild(document.createTextNode(e))}else globalThis.injectedStyles&&(globalThis.injectedStyles[r]=e)})(`a.attentionBoxLink_d08a583497 {
  color: var(--primary-text-color);
  text-decoration: underline;
}`);var v1=f.forwardRef((function(e,r){var o=e.target,i=e.className,s=p1(e,["target","className"]);return x.createElement(k5,Object.assign({ref:r,target:o,className:oe(w5.attentionBoxLink,i)},s))})),C5={closeButton:"closeButton_1b96ba5298"};(function(e){var r="s_id-979f8aeb619b_4_0_11";if(typeof document<"u"){var o=document.head||document.getElementsByTagName("head")[0];if(o.querySelector("#"+r))return;var i=document.createElement("style");i.id=r,o.firstChild?o.insertBefore(i,o.firstChild):o.appendChild(i),i.appendChild(document.createTextNode(e))}else globalThis.injectedStyles&&(globalThis.injectedStyles[r]=e)})(`.closeButton_1b96ba5298 {
  flex-shrink: 0;
}
.closeButton_1b96ba5298:hover {
  background-color: var(--primary-background-hover-color);
}`);var h1=function(e){var r=e.onClose,o=e.closeButtonAriaLabel;return x.createElement(wt,{icon:ms,size:"xs",kind:"tertiary",onClick:r,"aria-label":o===void 0?"Close":o,hideTooltip:!0,className:oe(C5.closeButton,e.className)})},E5={icon:"icon_9d456b059d"};(function(e){var r="s_id-55a80ba34ba3_4_0_11";if(typeof document<"u"){var o=document.head||document.getElementsByTagName("head")[0];if(o.querySelector("#"+r))return;var i=document.createElement("style");i.id=r,o.firstChild?o.insertBefore(i,o.firstChild):o.appendChild(i),i.appendChild(document.createTextNode(e))}else globalThis.injectedStyles&&(globalThis.injectedStyles[r]=e)})(`.icon_9d456b059d {
  color: var(--primary-text-color);
  flex-shrink: 0;
}`);var g1=function(e){var r=e.icon,o=e.iconType;return x.createElement(yt,{icon:r,type:o===void 0?"svg":o,size:20,className:oe(E5.icon,e.className)})},Do={container:"container_605ca35f51",icon:"icon_0dd682dae2",title:"title_730044930d",text:"text_7d0f15d157",actions:"actions_20aada25f4",closeButton:"closeButton_d967c853bf",hasIcon:"hasIcon_401fc32a1b",hasCloseButton:"hasCloseButton_81751fd878",hasTitle:"hasTitle_0b2f7d41f3"};(function(e){var r="s_id-d1aa0b2532e6_4_0_11";if(typeof document<"u"){var o=document.head||document.getElementsByTagName("head")[0];if(o.querySelector("#"+r))return;var i=document.createElement("style");i.id=r,o.firstChild?o.insertBefore(i,o.firstChild):o.appendChild(i),i.appendChild(document.createTextNode(e))}else globalThis.injectedStyles&&(globalThis.injectedStyles[r]=e)})(`.container_605ca35f51 {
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
}`);var S5=function(e){var r=e.title,o=e.icon,i=e.iconType,s=e.onClose,c=e.closeButtonAriaLabel,u=c===void 0?"Close":c,p=e.action,m=e.link,h=e.content,g=p||m;return x.createElement("div",{className:oe(Do.container,fe(fe(fe(fe({},Do.hasIcon,!!o),Do.hasTitle,!!r),Do.hasActions,g),Do.hasCloseButton,!!s))},o&&x.createElement(g1,{icon:o,iconType:i,className:Do.icon}),r&&x.createElement(Ht,{type:"text1",weight:"medium",className:Do.title},r),!!s&&x.createElement(h1,{onClose:s,closeButtonAriaLabel:u,className:Do.closeButton}),x.createElement(Ht,{type:"text2",className:Do.text,ellipsis:!1,element:typeof h=="string"?"p":void 0},h),g&&x.createElement(Mt,{gap:"medium",className:Do.actions},m&&x.createElement(v1,Object.assign({},m,{inlineText:!1})),p&&x.createElement(m1,Object.assign({},p))))},hc={container:"container_9bdf10f0fd",mainContentGroup:"mainContentGroup_ca9474c620",leadingIcon:"leadingIcon_6c1d5aba1b",actionsGroup:"actionsGroup_d4fbfbf09d"};(function(e){var r="s_id-2f71fab0a877_4_0_11";if(typeof document<"u"){var o=document.head||document.getElementsByTagName("head")[0];if(o.querySelector("#"+r))return;var i=document.createElement("style");i.id=r,o.firstChild?o.insertBefore(i,o.firstChild):o.appendChild(i),i.appendChild(document.createTextNode(e))}else globalThis.injectedStyles&&(globalThis.injectedStyles[r]=e)})(`.container_9bdf10f0fd {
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
}`);var T5=function(e){var r=e.icon,o=e.onClose,i=e.closeButtonAriaLabel,s=i===void 0?"Close":i,c=e.action,u=e.link,p=e.content,m=!(!c&&!u);return x.createElement(Mt,{align:"center",className:hc.container},x.createElement(Mt,{gap:"xs",flex:"1",className:hc.mainContentGroup},r&&x.createElement(g1,{icon:r,iconType:e.iconType,className:hc.leadingIcon}),x.createElement(Ht,{type:"text2",element:typeof p=="string"?"p":void 0,ellipsis:!0},p)),(m||!!o)&&x.createElement(Mt,{className:hc.actionsGroup},u&&x.createElement(v1,Object.assign({},u,{inlineText:!1})),c&&x.createElement(m1,Object.assign({},c)),!!o&&x.createElement(h1,{onClose:o,closeButtonAriaLabel:s})))},b1=function(e){var r=e.size,o=Gr(e,["size"]);return f.createElement("svg",Object.assign({viewBox:"0 0 20 20",fill:"currentColor",width:r||"20",height:r||"20"},o),f.createElement("path",{d:"M4.5559 4.55593C5.99976 3.11206 7.95806 2.3009 10 2.3009C12.0419 2.3009 14.0002 3.11206 15.4441 4.55593C16.888 5.99979 17.6991 7.9581 17.6991 10C17.6991 12.042 16.888 14.0003 15.4441 15.4441C14.0002 16.888 12.0419 17.6992 10 17.6992C7.95806 17.6992 5.99976 16.888 4.5559 15.4441C3.11203 14.0003 2.30087 12.042 2.30087 10C2.30087 7.9581 3.11203 5.99979 4.5559 4.55593ZM10 3.8009C8.35589 3.8009 6.77912 4.45402 5.61656 5.61659C4.45399 6.77915 3.80087 8.35592 3.80087 10C3.80087 11.6441 4.45399 13.2209 5.61656 14.3835C6.77912 15.546 8.35589 16.1992 10 16.1992C11.6441 16.1992 13.2209 15.546 14.3834 14.3835C15.546 13.2209 16.1991 11.6441 16.1991 10C16.1991 8.35592 15.546 6.77915 14.3834 5.61659C13.2209 4.45402 11.6441 3.8009 10 3.8009ZM10 9.25006C10.4142 9.25006 10.75 9.58585 10.75 10.0001V13.4746C10.75 13.8888 10.4142 14.2246 10 14.2246C9.58579 14.2246 9.25 13.8888 9.25 13.4746V10.0001C9.25 9.58585 9.58579 9.25006 10 9.25006ZM9.54135 6.21669C9.7058 6.10681 9.89914 6.04816 10.0969 6.04816C10.3621 6.04816 10.6165 6.15351 10.804 6.34105C10.9916 6.52859 11.0969 6.78294 11.0969 7.04816C11.0969 7.24593 11.0383 7.43927 10.9284 7.60373C10.8185 7.76818 10.6623 7.89635 10.4796 7.97204C10.2969 8.04772 10.0958 8.06753 9.90183 8.02894C9.70786 7.99036 9.52967 7.89512 9.38982 7.75526C9.24996 7.61541 9.15472 7.43722 9.11614 7.24325C9.07755 7.04927 9.09736 6.8482 9.17304 6.66547C9.24873 6.48275 9.3769 6.32657 9.54135 6.21669Z",fill:"currentColor",fillRule:"evenodd",clipRule:"evenodd"}))};b1.displayName="Info";var y1=function(e){var r=e.size,o=Gr(e,["size"]);return f.createElement("svg",Object.assign({viewBox:"0 0 20 20",fill:"currentColor",width:r||"20",height:r||"20"},o),f.createElement("path",{d:"M10 2.10596C9.661 2.10596 9.32868 2.20028 9.04023 2.37836C8.75177 2.55645 8.51855 2.81128 8.36665 3.11435L8.36633 3.11498L2.44277 14.9621L2.44269 14.9623C2.30353 15.2407 2.23784 15.5502 2.25185 15.8612C2.26586 16.1721 2.3591 16.4744 2.52272 16.7392C2.68635 17.0041 2.91493 17.2227 3.18678 17.3744C3.45863 17.5261 3.76473 17.6058 4.07604 17.606H4.07644H15.9236H15.924C16.2353 17.6058 16.5414 17.5261 16.8132 17.3744C17.0851 17.2227 17.3137 17.0041 17.4773 16.7392C17.6409 16.4744 17.7341 16.1721 17.7481 15.8612C17.7622 15.5502 17.6965 15.2407 17.5573 14.9623L17.5572 14.9621L11.6337 3.11498L11.6333 3.11435C11.4815 2.81128 11.2482 2.55645 10.9598 2.37836C10.6713 2.20028 10.339 2.10596 10 2.10596ZM9.82821 3.65471C9.87984 3.62284 9.93932 3.60596 10 3.60596C10.0607 3.60596 10.1202 3.62284 10.1718 3.65471C10.2233 3.68654 10.265 3.73207 10.2922 3.78622L10.2923 3.78645L16.2155 15.6328L16.2156 15.6329C16.2404 15.6827 16.2522 15.7381 16.2497 15.7937C16.2472 15.8493 16.2305 15.9034 16.2012 15.9508C16.1719 15.9982 16.131 16.0374 16.0823 16.0645C16.0337 16.0917 15.9789 16.1059 15.9232 16.106H4.07684C4.02112 16.1059 3.96633 16.0917 3.91767 16.0645C3.86901 16.0374 3.8281 15.9982 3.79881 15.9508C3.76953 15.9034 3.75284 15.8493 3.75033 15.7937C3.74783 15.7381 3.75956 15.6827 3.78441 15.6329L3.78449 15.6328L9.70765 3.78645L9.70777 3.7862C9.73496 3.73206 9.77666 3.68654 9.82821 3.65471ZM10 6.95135C10.4142 6.95135 10.75 7.28714 10.75 7.70135V10.9324C10.75 11.3466 10.4142 11.6824 10 11.6824C9.58579 11.6824 9.25 11.3466 9.25 10.9324V7.70135C9.25 7.28714 9.58579 6.95135 10 6.95135ZM9.2303 13.3937C9.43444 13.1896 9.7113 13.0749 9.99999 13.0749C10.2887 13.0749 10.5655 13.1896 10.7697 13.3937C10.9738 13.5979 11.0885 13.8747 11.0885 14.1634C11.0885 14.4521 10.9738 14.729 10.7697 14.9331C10.5655 15.1372 10.2887 15.2519 9.99999 15.2519C9.7113 15.2519 9.43444 15.1372 9.2303 14.9331C9.02617 14.729 8.91149 14.4521 8.91149 14.1634C8.91149 13.8747 9.02617 13.5979 9.2303 13.3937ZM9.99999 14.1749C10.003 14.1749 10.006 14.1737 10.0081 14.1715C10.0103 14.1694 10.0115 14.1665 10.0115 14.1634C10.0115 14.1604 10.0103 14.1574 10.0081 14.1553C10.006 14.1531 10.003 14.1519 9.99999 14.1519C9.99695 14.1519 9.99402 14.1531 9.99187 14.1553C9.98971 14.1574 9.9885 14.1604 9.9885 14.1634C9.9885 14.1665 9.98971 14.1694 9.99187 14.1715C9.99402 14.1737 9.99695 14.1749 9.99999 14.1749Z",fill:"currentColor",fillRule:"evenodd",clipRule:"evenodd"}))};y1.displayName="Alert";var _1=function(e){var r=e.size,o=Gr(e,["size"]);return f.createElement("svg",Object.assign({viewBox:"0 0 20 20",fill:"currentColor",width:r||"20",height:r||"20"},o),f.createElement("path",{d:"M10 10.977c-.414 0-.75-.355-.75-.793V6.369c0-.438.336-.792.75-.792s.75.354.75.792v3.815c0 .438-.336.793-.75.793Zm0 3.1a1 1 0 1 0 0-2.002 1 1 0 0 0 0 2.002Z"}),f.createElement("path",{d:"M15.638 15.636A7.97 7.97 0 1 1 4.366 4.364a7.97 7.97 0 0 1 11.272 11.272Zm-5.636.835a6.471 6.471 0 1 0 0-12.942 6.471 6.471 0 0 0 0 12.942Z",fillRule:"evenodd",clipRule:"evenodd"}))};_1.displayName="Warning";var x1=function(e){var r=e.size,o=Gr(e,["size"]);return f.createElement("svg",Object.assign({viewBox:"0 0 20 20",fill:"currentColor",width:r||"20",height:r||"20"},o),f.createElement("path",{d:"M11.234 3.016a1.379 1.379 0 0 0-2.47 0l-1.78 3.61-3.99.584h-.003a1.376 1.376 0 0 0-.754 2.348v.001l2.878 2.813-.68 3.97v.001a1.376 1.376 0 0 0 2.005 1.45L10 15.921l3.549 1.866a1.377 1.377 0 0 0 2.005-1.45v-.001l-.68-3.97 2.882-2.81v-.001a1.377 1.377 0 0 0-.753-2.348l-3.989-.58-1.78-3.61Zm-1.235.888L8.3 7.35a1.378 1.378 0 0 1-1.034.752l-3.803.557 2.747 2.685a1.376 1.376 0 0 1 .395 1.22l-.649 3.79 3.404-1.79a1.377 1.377 0 0 1 1.28 0l3.395 1.785-.65-3.79v-.002a1.374 1.374 0 0 1 .396-1.218l2.751-2.683-3.796-.554a1.382 1.382 0 0 1-1.037-.752L10 3.904Z",fillRule:"evenodd",clipRule:"evenodd"}))};x1.displayName="Favorite";var I5={primary:b1,positive:$c,negative:y1,warning:_1,neutral:x1},O5=function(e,r){return e===!1?null:e||I5[r||"primary"]},pf={attention:"attention_927494c933",animate:"animate_73a657efa6",attentionBoxAnimation:"attentionBoxAnimation_1c6a45e2fc",primary:"primary_2258ded9e1",positive:"positive_322aacbe34",negative:"negative_dfe6d8b879",warning:"warning_5e572a6d07",neutral:"neutral_2586928912"};(function(e){var r="s_id-4a6eadcbcb7d_4_0_11";if(typeof document<"u"){var o=document.head||document.getElementsByTagName("head")[0];if(o.querySelector("#"+r))return;var i=document.createElement("style");i.id=r,o.firstChild?o.insertBefore(i,o.firstChild):o.appendChild(i),i.appendChild(document.createTextNode(e))}else globalThis.injectedStyles&&(globalThis.injectedStyles[r]=e)})(`@keyframes attentionBoxAnimation_1c6a45e2fc {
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
}`);var N5=f.forwardRef((function(e,r){var o=e.compact,i=o!==void 0&&o,s=e.title,c=e.animate,u=c===void 0||c,p=e.iconType,m=p===void 0?"svg":p,h=e.type,g=h===void 0?"primary":h,y=e.children,_=e.text,S=e.action,O=e.link,w=e.id,C=e.onClose,L=e.closeButtonAriaLabel,M=e.className,P=e["data-testid"],I=g==="negative"?"alert":"status",T=O5(e.icon,g),j=y||_,Q=oe(pf.attention,pf[g],fe({},pf.animate,u),M),z={onClose:C,closeButtonAriaLabel:L,action:S,link:O,icon:T,iconType:m,content:j};return x.createElement("div",{ref:r,className:Q,role:I,id:w,"data-testid":P||Je(Ye.ATTENTION_BOX,w),"data-vibe":zn.ATTENTION_BOX},i?x.createElement(T5,Object.assign({},z)):x.createElement(S5,Object.assign({title:s},z)))}));function A5(e,r){var o={};for(var i in e)Object.prototype.hasOwnProperty.call(e,i)&&0>r.indexOf(i)&&(o[i]=e[i]);if(e!=null&&typeof Object.getOwnPropertySymbols=="function"){var s=0;for(i=Object.getOwnPropertySymbols(e);i.length>s;s++)0>r.indexOf(i[s])&&Object.prototype.propertyIsEnumerable.call(e,i[s])&&(o[i[s]]=e[i[s]])}return o}var L5={badgeLarge:"badgeLarge_1b3b98e16f",badgeMedium:"badgeMedium_28eda63ef5",badgeSmall:"badgeSmall_d367004afb",badgeXs:"badgeXs_89fb75d349"};(function(e){var r="s_id-e545a08d61b0_4_0_16";if(typeof document<"u"){var o=document.head||document.getElementsByTagName("head")[0];if(o.querySelector("#"+r))return;var i=document.createElement("style");i.id=r,o.firstChild?o.insertBefore(i,o.firstChild):o.appendChild(i),i.appendChild(document.createTextNode(e))}else globalThis.injectedStyles&&(globalThis.injectedStyles[r]=e)})(`.badgeLarge_1b3b98e16f {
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
}`);var Df=f.forwardRef((function(e,r){var o=e.children,i=e.isClickable,s=e.clickableProps;return i===void 0||i?x.createElement(jc,Object.assign({},s===void 0?{}:s,{ref:r}),o):x.createElement(x.Fragment,null,o)})),gc=function(e){var r=e.src,o=e.icon,i=e.tabIndex,s=i===void 0?0:i,c=e.className,u=e.size,p=u===void 0?"large":u,m=e.id,h=e.onClick,g=e["data-testid"],y=A5(e,["src","icon","tabIndex","className","size","id","onClick","data-testid"]),_=oe(mn(L5,et("badge--"+p)),c),S=g||Je(Ye.AVATAR_BADGE,m),O=s===-1&&!!h;if(o)return O?x.createElement(Df,{isClickable:!0,clickableProps:{onClick:h,tabIndex:s}},x.createElement(yt,Object.assign({icon:o,className:_},y,{"data-testid":S}))):x.createElement(yt,Object.assign({icon:o,className:_,tabindex:s},y,{"data-testid":S}));var w=x.createElement(Ag,Object.assign({src:r,className:_},y,{"data-testid":S}));return r?O?x.createElement(Df,{isClickable:!0,clickableProps:{onClick:h,tabIndex:s}},w):w:null},L0={contentImg:"contentImg_f333c38d8f",contentText:"contentText_b3056a86bf",contentTextLarge:"contentTextLarge_8f30d1e480",contentTextMedium:"contentTextMedium_dc6d4a364a",contentTextSmall:"contentTextSmall_e04c59ce2b",contentTextXs:"contentTextXs_2d7cc360b1",contentIconLarge:"contentIconLarge_03fd1425c8",contentIconMedium:"contentIconMedium_4bde10998a",contentIconSmall:"contentIconSmall_b0ad992c16"};(function(e){var r="s_id-96188bc3d932_4_0_16";if(typeof document<"u"){var o=document.head||document.getElementsByTagName("head")[0];if(o.querySelector("#"+r))return;var i=document.createElement("style");i.id=r,o.firstChild?o.insertBefore(i,o.firstChild):o.appendChild(i),i.appendChild(document.createTextNode(e))}else globalThis.injectedStyles&&(globalThis.injectedStyles[r]=e)})(`/* stylelint-disable */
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
}`);var R5=function(e){var r=e.type,o=r===void 0?"text":r,i=e.src,s=e.icon,c=e.text,u=e["aria-label"],p=e.role,m=e.size,h=m===void 0?"large":m,g=e.textClassName,y=g===void 0?"":g,_=e.id,S=e["data-testid"],O=oe(mn(L0,et("content_"+o)),mn(L0,et("content_"+o+"--"+h)));switch(o){case"img":return x.createElement("img",{role:p,alt:u,src:i,className:O,id:_,"data-testid":S||Je(Ye.AVATAR_CONTENT,_)});case"icon":return x.createElement(yt,{icon:s,"aria-label":u,className:O,"aria-hidden":!1,id:_,"data-testid":S||Je(Ye.AVATAR_CONTENT,_)});case"text":return x.createElement("span",{"aria-label":u,role:p,className:oe(O,y),id:_,"data-testid":S||Je(Ye.AVATAR_CONTENT,_)},c);default:return null}},er={avatar:"avatar_85e63c71f0",large:"large_3f2c8c861a",medium:"medium_4882b97f70",small:"small_03fd1425c8",xs:"xs_ea0ee99f0b",clickableWrapper:"clickableWrapper_c18b777b5a",circle:"circle_741cc5c2e3","focus-visible":"focus-visible_f7dbf32f6d",circleImg:"circleImg_20b4f1a53d",circleText:"circleText_2dce45ff20",disabled:"disabled_ea9e9fe774",square:"square_b8592b3d35",withoutBorder:"withoutBorder_440a54ef83",badges:"badges_682c27094b",badge:"badge_6840621047",badgeTopLeft:"badgeTopLeft_81fe50c205",badgeTopRight:"badgeTopRight_4d3fb5ba49",badgeBottomLeft:"badgeBottomLeft_b3eee7d031",badgeBottomRight:"badgeBottomRight_34972e01e4"};(function(e){var r="s_id-4487266934ef_4_0_16";if(typeof document<"u"){var o=document.head||document.getElementsByTagName("head")[0];if(o.querySelector("#"+r))return;var i=document.createElement("style");i.id=r,o.firstChild?o.insertBefore(i,o.firstChild):o.appendChild(i),i.appendChild(document.createTextNode(e))}else globalThis.injectedStyles&&(globalThis.injectedStyles[r]=e)})(`/* stylelint-disable */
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
}`);var R0={positive:"--positive-color-selected",negative:"--negative-color-selected",primary:"--primary-selected-color",warning:"--warning-color-selected",neutral:"--ui-background-color"},P0={positive:"--positive-color-selected-hover",negative:"--negative-color-selected-hover",primary:"--primary-selected-hover-color",warning:"--warning-color-selected-hover",neutral:"--ui-background-hover-color"};function jf(e){var r=arguments.length>1&&arguments[1]!==void 0&&arguments[1],o=arguments.length>2&&arguments[2]!==void 0&&arguments[2];return i1.includes(e)?"var(--color-".concat(e).concat(r?"-selected":"",")"):Object.keys(P0).includes(e)&&o?"var(".concat(P0[e],")"):Object.keys(R0).includes(e)&&r?"var(".concat(R0[e],")"):e}var _a=function(e){var r=e.id,o=e.type,i=o===void 0?"text":o,s=e.className,c=e.avatarContentWrapperClassName,u=e.textClassName,p=u===void 0?"":u,m=e.size,h=m===void 0?"large":m,g=e.src,y=e.icon,_=e.text,S=e.tooltipProps,O=e["aria-label"],w=e.withoutTooltip,C=w!==void 0&&w,L=e.role,M=e.backgroundColor,P=M===void 0?"chili-blue":M,I=e.square,T=e.disabled,j=e.tabIndex,Q=e["aria-hidden"],z=Q!==void 0&&Q,ne=e.topLeftBadgeProps,q=e.topRightBadgeProps,W=e.bottomLeftBadgeProps,ie=e.bottomRightBadgeProps,F=e.withoutBorder,V=F!==void 0&&F,pe=e.customSize,re=pe===void 0?null:pe,te=e.customBackgroundColor,A=te===void 0?null:te,$=e.onClick,Z=e["data-testid"],N=f.useMemo((function(){return A?{backgroundColor:A}:g?{}:{backgroundColor:jf(P)}}),[g,P,A]),B=f.useMemo((function(){return re?{height:re,width:re}:{}}),[re]),J=f.useMemo((function(){if(!C)return S?Object.assign({content:O},S):{content:O}}),[O,S,C]),H=f.useMemo((function(){var me=[];return pa(ne)||me.push(x.createElement("div",{key:"top-left-badge",className:oe(er.badge,er.badgeTopLeft)},x.createElement(gc,Object.assign({size:h},ne)))),pa(q)||me.push(x.createElement("div",{key:"top-right-badge",className:oe(er.badge,er.badgeTopRight)},x.createElement(gc,Object.assign({size:h},q)))),pa(W)||me.push(x.createElement("div",{key:"bottom-left-badge",className:oe(er.badge,er.badgeBottomLeft)},x.createElement(gc,Object.assign({size:h},W)))),pa(ie)||me.push(x.createElement("div",{key:"bottom-right-bade",className:oe(er.badge,er.badgeBottomRight)},x.createElement(gc,Object.assign({size:h},ie)))),me.length>0?x.createElement("div",{className:oe(er.badges)},me):null}),[h,ne,q,W,ie]),se=f.useMemo((function(){return T||!$&&!(J!=null&&J.content)?-1:0}),[T,$,J==null?void 0:J.content]),G=j??se,X=f.useCallback((function(me){me.preventDefault(),$&&$(me,r)}),[$,r]);return x.createElement("div",{id:r,"data-testid":Z||Je(Ye.AVATAR,r),className:oe(er.avatar,er[h],s),style:B,"data-vibe":zn.AVATAR},x.createElement(Df,{isClickable:!!$,clickableProps:{onClick:X,tabIndex:-1,className:er.clickableWrapper}},x.createElement(so,Object.assign({showTrigger:["focus","mouseenter"],hideTrigger:["blur","mouseleave"]},J),x.createElement("div",{className:oe(er.circle,mn(er,et("circle--"+i)),fe(fe(fe({},er.disabled,T),er.square,I),er.withoutBorder,V),c),"aria-hidden":z,tabIndex:G,style:Object.assign({},N)},x.createElement(R5,{type:i,size:h,src:g,icon:y,text:_,"aria-label":O,role:L,textClassName:p})),H)))},aa={wrapper:"wrapper_d0ff703d57","focus-visible":"focus-visible_4a6835874e",active:"active_2305690827",sizeXxs:"sizeXxs_dae04d83e4",sizeXs:"sizeXs_d21980b5e0",sizeSmall:"sizeSmall_861f0b46c7",sizeMedium:"sizeMedium_a4f4ed3dcb",sizeLarge:"sizeLarge_4bd584f854",disabled:"disabled_89db770b73",text:"text_a3b18e468f",innerText:"innerText_b4d3cd3622"};(function(e){var r="s_id-fee334009bf6_4_0_9";if(typeof document<"u"){var o=document.head||document.getElementsByTagName("head")[0];if(o.querySelector("#"+r))return;var i=document.createElement("style");i.id=r,o.firstChild?o.insertBefore(i,o.firstChild):o.appendChild(i),i.appendChild(document.createTextNode(e))}else globalThis.injectedStyles&&(globalThis.injectedStyles[r]=e)})(`/* stylelint-disable */
/* stylelint-enable */
.wrapper_d0ff703d57 {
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
  border-radius: var(--border-radius-small);
  background-color: transparent;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: transform var(--motion-productive-short) var(--motion-timing-transition);
  color: var(--primary-text-color);
}
.wrapper_d0ff703d57:focus-visible, .wrapper_d0ff703d57.focus-visible_4a6835874e {
  outline: none;
  z-index: 11;
  border-radius: 4px;
  box-shadow: 0 0 0 3px hsla(209, 100%, 50%, 0.5), 0 0 0 1px var(--primary-hover-color) inset;
}
.wrapper_d0ff703d57:focus:not(.focus-visible_4a6835874e) {
  outline: none;
}
.wrapper_d0ff703d57:focus-visible, .wrapper_d0ff703d57.focus-visible_4a6835874e {
  outline: none;
  z-index: 11;
  border-radius: 4px;
  box-shadow: 0 0 0 3px hsla(209, 100%, 50%, 0.5), 0 0 0 1px var(--primary-hover-color) inset;
}
.wrapper_d0ff703d57:focus:not(.focus-visible_4a6835874e) {
  outline: none;
}
.wrapper_d0ff703d57:focus,
.wrapper_d0ff703d57:hover {
  background-color: var(--primary-background-hover-color);
}
.wrapper_d0ff703d57:active {
  transform: scale(0.95);
}
.active_2305690827 {
  background-color: var(--primary-selected-color);
}
.active_2305690827:focus {
  background-color: var(--primary-selected-color);
}
.active_2305690827:hover {
  background-color: var(--primary-selected-color);
}
.sizeXxs_dae04d83e4 {
  width: 16px;
  height: 16px;
  font: var(--font-text2-normal);
  -webkit-font-smoothing: var(--font-smoothing-webkit);
  -moz-osx-font-smoothing: var(--font-smoothing-moz);
}
.sizeXs_d21980b5e0 {
  width: 24px;
  height: 24px;
  font: var(--font-text1-normal);
  -webkit-font-smoothing: var(--font-smoothing-webkit);
  -moz-osx-font-smoothing: var(--font-smoothing-moz);
}
.sizeSmall_861f0b46c7 {
  width: 32px;
  height: 32px;
  font: var(--font-text1-normal);
  -webkit-font-smoothing: var(--font-smoothing-webkit);
  -moz-osx-font-smoothing: var(--font-smoothing-moz);
}
.sizeMedium_a4f4ed3dcb {
  width: 40px;
  height: 40px;
  font: var(--font-h3-normal);
  letter-spacing: var(--letter-spacing-h3-normal);
  -webkit-font-smoothing: var(--font-smoothing-webkit);
  -moz-osx-font-smoothing: var(--font-smoothing-moz);
}
.sizeLarge_4bd584f854 {
  width: 48px;
  height: 48px;
  font: var(--font-h2-normal);
  letter-spacing: var(--letter-spacing-h2-normal);
  -webkit-font-smoothing: var(--font-smoothing-webkit);
  -moz-osx-font-smoothing: var(--font-smoothing-moz);
}
.disabled_89db770b73 {
  border-color: var(--disabled-background-color);
  color: var(--disabled-text-color);
  cursor: not-allowed;
  pointer-events: none;
}
.disabled_89db770b73:hover {
  background-color: transparent;
}
.text_a3b18e468f {
  width: 100%;
}
.innerText_b4d3cd3622 {
  margin: 0 var(--space-8);
}`);var k1=function(e){var r=e.size,o=Gr(e,["size"]);return f.createElement("svg",Object.assign({viewBox:"0 0 20 20",fill:"currentColor",width:r||"20",height:r||"20"},o),f.createElement("path",{d:"M6 10.5C6 11.3284 5.32843 12 4.5 12 3.67157 12 3 11.3284 3 10.5 3 9.67157 3.67157 9 4.5 9 5.32843 9 6 9.67157 6 10.5zM11.8333 10.5C11.8333 11.3284 11.1618 12 10.3333 12 9.50492 12 8.83334 11.3284 8.83334 10.5 8.83334 9.67157 9.50492 9 10.3333 9 11.1618 9 11.8333 9.67157 11.8333 10.5zM17.6667 10.5C17.6667 11.3284 16.9951 12 16.1667 12 15.3383 12 14.6667 11.3284 14.6667 10.5 14.6667 9.67157 15.3383 9 16.1667 9 16.9951 9 17.6667 9.67157 17.6667 10.5z",fill:"currentColor"}))};k1.displayName="Menu";var M0={main:8,secondary:0},D0=["esckey","tab"],P5=Symbol.for("react.forward_ref"),M5=function(e){return e!=null&&e.$$typeof===P5},sd=f.forwardRef((function(e,r){var o=e.id,i=e.className,s=e.openDialogComponentClassName,c=e.children,u=e.component,p=u===void 0?k1:u,m=e.componentPosition,h=m===void 0?"start":m,g=e.size,y=g===void 0?"small":g,_=e.open,S=_!==void 0&&_,O=e.onClick,w=O===void 0?vn:O,C=e.zIndex,L=C===void 0?null:C,M=e["aria-label"],P=M===void 0?"Menu":M,I=e.closeMenuOnItemClick,T=e.dialogOffset,j=T===void 0?M0:T,Q=e.dialogPosition,z=Q===void 0?"bottom-start":Q,ne=e.dialogClassName,q=e.dialogPaddingSize,W=q===void 0?"small":q,ie=e.dialogShowTriggerIgnoreClass,F=e.dialogHideTriggerIgnoreClass,V=e.onMenuHide,pe=V===void 0?vn:V,re=e.onMenuShow,te=re===void 0?vn:re,A=e.disabled,$=A!==void 0&&A,Z=e.text,N=e.tooltipContent,B=e.tooltipProps,J=e.tooltipTriggers,H=J===void 0?["mouseleave"]:J,se=e.tooltipPosition,G=se===void 0?"right":se,X=e.startingEdge,me=X===void 0?"bottom":X,le=e.removeTabCloseTrigger,_e=le!==void 0&&le,Te=e.tooltipReferenceClassName,Pe=e.hideWhenReferenceHidden,Se=Pe===void 0||Pe,nn=e.dialogContainerSelector,qe=e.active,on=e.triggerElement,Xe=on===void 0?"button":on,dn=e.showTooltipOnlyOnTriggerElement,Ie=e["data-testid"],Me=e.closeDialogOnContentClick,we=Me!==void 0&&Me,je=e["aria-controls"],Fe=f.useRef(null),Ze=nt(r,Fe),un=f.useState(S),fn=en(un,2),Oe=fn[0],Ae=fn[1],ln=qe??Oe,kn=f.useCallback((function(an){pe(),Ae(!1);var gn=Fe.current;gn&&an&&window.requestAnimationFrame((function(){gn.focus()}))}),[pe]),_n=f.useCallback((function(an){var gn=D0.includes(an.key);(gn||I)&&an.propagate&&kn(gn)}),[I,kn]),Fn=f.useCallback((function(an,gn){kn(Oe&&D0.includes(gn))}),[kn,Oe]),On=f.useCallback((function(){Ae(!0),te()}),[Ae,te]),it=f.useMemo((function(){var an=new Set(["clickoutside","tab","esckey"]);return we&&(an.add("onContentClick"),an.add("enter")),_e&&an.delete("tab"),[x.Children.toArray(c).map((function(gn){if(!x.isValidElement(gn))return null;var Ln={};return gn.type&&gn.type.supportFocusOnMount&&(Ln.focusOnMount=!0,gn.props.focusItemIndexOnMount===void 0&&(Ln.focusItemIndexOnMount=0),an.delete("esckey")),gn.type&&gn.type.isMenu&&(Ln.onClose=_n),x.cloneElement(gn,Ln)})),Array.from(an)]}),[c,_n,we,_e]),Wn=en(it,2),wn=Wn[0],at=Wn[1],ft=f.useMemo((function(){return wn.length===0?null:x.createElement(ps,{size:W,type:"popover",role:null},wn)}),[wn,W]),$n=f.useMemo((function(){return Object.assign(Object.assign({},M0),j)}),[j]),pt=p,Rn=f.useMemo((function(){switch(y){case"xxs":case"xs":return 16;case"small":case"medium":case"large":return 20;default:return 24}}),[y]),Pn=pt?x.createElement(pt,{size:""+Rn,role:"img","aria-hidden":"true"}):null;lo((function(){Ae(S)}),[S,Ae]);var lt=Xe==="button"?{ref:Ze}:{active:ln,disabled:$,ref:M5(Xe)?Ze:void 0},hn=x.createElement(Xe,Object.assign({id:o,"data-testid":Ie||Je(Ye.MENU_BUTTON,o),"data-vibe":zn.MENU_BUTTON,type:"button",className:oe(aa.wrapper,i,mn(aa,et("size-"+y)),fe(fe(fe(fe({},aa.active,ln),mn(aa,s),Oe&&s),aa.disabled,$),aa.text,Z)),"aria-haspopup":"true","aria-expanded":Oe,"aria-controls":je,"aria-label":!Z&&P,onMouseUp:function(an){$?an.currentTarget.blur():w(an)},"aria-disabled":$},lt),h==="start"&&Pn,Z&&x.createElement("span",{className:aa.innerText},Z),h==="end"&&Pn),St=function(an){return x.createElement(fs,{wrapperClassName:ne,position:z,containerSelector:nn,startingEdge:me,animationType:"expand",content:ft,moveBy:$n,showTrigger:$?[]:["click","enter"],hideTrigger:at,showTriggerIgnoreClass:ie,hideTriggerIgnoreClass:F,useDerivedStateFromProps:!0,onDialogDidShow:On,onDialogDidHide:Fn,zIndex:L,isOpen:Oe,hideWhenReferenceHidden:Se},an)},Hn=function(an){return x.createElement(so,Object.assign({content:N,position:G,showTrigger:"mouseenter",hideTrigger:H,referenceWrapperClassName:Te,hideWhenReferenceHidden:Se},B),an)};return dn?St(Hn(hn)):Hn(St(hn))}));function D5(){return!!/Firefox\/([0-9.]+)(?:\s|$)/.exec(window.navigator.userAgent)}function j5(e){var r=e.inputRef,o=f.useRef(!1);return{onClickCapture:f.useCallback((function(i){var s;if(!o.current&&i.shiftKey&&D5()&&(!((s=r==null?void 0:r.current)===null||s===void 0)&&s.dispatchEvent)){i.preventDefault();var c=new MouseEvent("click",{shiftKey:!0,bubbles:!0,cancelable:!0});o.current=!0,r.current.dispatchEvent(c)}else o.current&&(o.current=!1)}),[o,r])}}var jo={wrapper:"wrapper_54020b87a0",checkbox:"checkbox_166dd512f5",icon:"icon_9c63964590",label:"label_0c166e16d0",input:"input_88383637c5"};(function(e){var r="s_id-8a379b10a26b_4_0_18";if(typeof document<"u"){var o=document.head||document.getElementsByTagName("head")[0];if(o.querySelector("#"+r))return;var i=document.createElement("style");i.id=r,o.firstChild?o.insertBefore(i,o.firstChild):o.appendChild(i),i.appendChild(document.createTextNode(e))}else globalThis.injectedStyles&&(globalThis.injectedStyles[r]=e)})(`@charset "UTF-8";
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
}`);var Bf=function(e){var r=e.size,o=Gr(e,["size"]);return f.createElement("svg",Object.assign({viewBox:"0 0 20 20",fill:"currentColor",width:r||"20",height:r||"20"},o),f.createElement("path",{d:"M2.25 10C2.25 9.58579 2.58579 9.25 3 9.25H17C17.4142 9.25 17.75 9.58579 17.75 10C17.75 10.4142 17.4142 10.75 17 10.75H3C2.58579 10.75 2.25 10.4142 2.25 10Z",fill:"currentColor",fillRule:"evenodd",clipRule:"evenodd"}))};Bf.displayName="Remove";var bc=f.forwardRef((function(e,r){var o=e.className,i=e.checkboxClassName,s=e.labelClassName,c=e["aria-label"],u=e.label,p=e["aria-labelledby"],m=e.onChange,h=m===void 0?yr:m,g=e.checked,y=e.autoFocus,_=e.indeterminate,S=_!==void 0&&_,O=e.disabled,w=O!==void 0&&O,C=e.defaultChecked,L=e.tabIndex,M=e.value,P=M===void 0?"":M,I=e.name,T=I===void 0?"":I,j=e.id,Q=e.separateLabel,z=Q!==void 0&&Q,ne=e["data-testid"],q=f.useRef(null),W=nt(r,q),ie=f.useCallback((function(A){var $=A.currentTarget;window.requestAnimationFrame((function(){window.requestAnimationFrame((function(){$.blur()}))}))}),[]),F=C;pa(F)&&pa(g)&&(F=!1),f.useEffect((function(){q.current&&(q.current.indeterminate=S)}),[q,S]);var V=j5({inputRef:q}).onClickCapture,pe=f.useMemo((function(){return c||(typeof u=="string"?u:"")}),[c,u]),re=f.useCallback((function(A){var $;A.key===" "&&(A.preventDefault(),($=q.current)===null||$===void 0||$.click())}),[q]),te=w?void 0:L??0;return z?x.createElement("div",{className:oe(jo.wrapper,o),"data-testid":ne||Je(Ye.CHECKBOX,j),"data-vibe":zn.CHECKBOX},x.createElement("input",{ref:W,id:j,className:jo.input,value:P,name:T,type:"checkbox",autoFocus:y,onChange:h,defaultChecked:F,disabled:w,"aria-label":pe,"aria-labelledby":p,checked:g,tabIndex:-1}),x.createElement("label",{htmlFor:j,className:oe(jo.checkbox,i),"data-testid":Je(Ye.CHECKBOX_CHECKBOX,j),tabIndex:te,onMouseUp:ie,onKeyDown:re,onClickCapture:V},x.createElement(yt,{className:jo.icon,type:"svg",icon:S?Bf:$c,ignoreFocusStyle:!0,"aria-hidden":!0,size:"16"})),u===!1?null:x.createElement("label",{htmlFor:j,className:oe(jo.label,s),"data-testid":Je(Ye.CHECKBOX_LABEL,j),onMouseUp:ie,onClickCapture:V},x.createElement(Ht,{element:"span",type:"text2"},u))):x.createElement("label",{className:oe(jo.wrapper,o),tabIndex:te,onMouseUp:ie,onKeyDown:re,"data-testid":ne||Je(Ye.CHECKBOX,j),htmlFor:j,onClickCapture:V,"data-vibe":zn.CHECKBOX},x.createElement("input",{ref:W,id:j,className:jo.input,value:P,name:T,type:"checkbox",autoFocus:y,onChange:h,defaultChecked:F,disabled:w,"aria-label":pe,"aria-labelledby":p,checked:g,tabIndex:-1}),x.createElement("div",{className:oe(jo.checkbox,i),"data-testid":Je(Ye.CHECKBOX_CHECKBOX,j)},x.createElement(yt,{className:jo.icon,type:"svg",icon:S?Bf:$c,ignoreFocusStyle:!0,"aria-hidden":!0,size:"16"})),u===!1?null:x.createElement(Ht,{element:"span",type:"text2",className:oe(jo.label,s),"data-testid":Je(Ye.CHECKBOX_LABEL,j)},u))})),Jn={chips:"chips_6cb4ab0dba",border:"border_8cdf8b2e56",withUserSelect:"withUserSelect_0c19cc9a5a",noMargin:"noMargin_3e8454ce27",small:"small_989fd9dbf6",icon:"icon_7b778912a1",left:"left_22081e0bd2",avatar:"avatar_c9622a506e",customRenderer:"customRenderer_e9e612815f",right:"right_604cc03505",close:"close_604cc03505",label:"label_fe5a227ae5",noAnimation:"noAnimation_d7db5277cb",disabled:"disabled_4445531e3a",clickable:"clickable_0b6e84f944",disableTextSelection:"disableTextSelection_568ab52140"};(function(e){var r="s_id-9057a0b3f0b2_4_0_10";if(typeof document<"u"){var o=document.head||document.getElementsByTagName("head")[0];if(o.querySelector("#"+r))return;var i=document.createElement("style");i.id=r,o.firstChild?o.insertBefore(i,o.firstChild):o.appendChild(i),i.appendChild(document.createTextNode(e))}else globalThis.injectedStyles&&(globalThis.injectedStyles[r]=e)})(`/* stylelint-disable */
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
}`);function B5(e){var r=e.ref,o=e.focusCallback,i=e.blurCallback,s=f.useState(!1),c=en(s,2),u=c[0],p=c[1],m=zo(u);f.useEffect((function(){m!==void 0&&(u?o&&o():i&&i())}),[i,o,u,m]);var h=f.useCallback((function(){r.current.focus()}),[r]),g=f.useCallback((function(){r.current.blur()}),[r]);return rr({eventName:"focus",ref:r,callback:function(){p(!0)}}),rr({eventName:"blur",ref:r,callback:function(){p(!1)}}),{isFocused:u,focus:h,blur:g}}function z5(e,r){var o="";if((function(){try{return!(!window.CSS||!window.CSS.supports)&&window.CSS.supports("color","var(--fake-var)")}catch{return!1}})())return"var(--".concat(e).concat(o,")")}var da=f.forwardRef((function(e,r){var o=e.className,i=e.avatarClassName,s=e.iconClassName,c=e.id,u=e.label,p=u===void 0?"":u,m=e.leftIcon,h=m===void 0?null:m,g=e.rightIcon,y=g===void 0?null:g,_=e.leftAvatar,S=_===void 0?null:_,O=e.rightAvatar,w=O===void 0?null:O,C=e.disabled,L=C!==void 0&&C,M=e.readOnly,P=M!==void 0&&M,I=e.allowTextSelection,T=I!==void 0&&I,j=e.color,Q=j===void 0?"primary":j,z=e.iconSize,ne=z===void 0?18:z,q=e.onDelete,W=q===void 0?function(wn,at){}:q,ie=e.onMouseDown,F=e.onClick,V=e.noAnimation,pe=V===void 0||V,re=e["aria-label"],te=e["aria-haspopup"],A=te!==void 0&&te,$=e.leftAvatarType,Z=$===void 0?"img":$,N=e.rightAvatarType,B=N===void 0?"img":N,J=e.showBorder,H=J!==void 0&&J,se=e.leftRenderer,G=e.rightRenderer,X=e.closeButtonAriaLabel,me=X===void 0?"Remove":X,le=e.noMargin,_e=le!==void 0&&le,Te=e.size,Pe=Te===void 0?"medium":Te,Se=e["data-testid"]||Je(Ye.CHIP,c),nn=!!F||!!ie,qe=!P&&!L,on=re||typeof p=="string"&&p||"",Xe=f.useRef(null),dn=f.useRef(null),Ie=f.useState(!1),Me=en(Ie,2),we=Me[0],je=Me[1],Fe=f.useCallback((function(){return je(!0)}),[]),Ze=f.useCallback((function(){return je(!1)}),[]),un=B5({ref:dn}).isFocused,fn=nt(r,dn),Oe=oe(Jn.chips,o,fe(fe(fe(fe(fe(fe({},Jn.disabled,L),Jn.noAnimation,pe),Jn.withUserSelect,T),Jn.border,H),Jn.noMargin,_e),Jn.small,Pe==="small")),Ae=oe(Jn.clickable,Oe,fe(fe({},Jn.disabled,L),Jn.disableTextSelection,!T)),ln=f.useMemo((function(){return{backgroundColor:L?z5("disabled-background-color"):nn&&(we||un)?jf(Q,!0,!0):jf(Q,!0)}}),[L,nn,we,un,Q]),kn=f.useCallback((function(wn){wn.stopPropagation(),W&&W(c,wn)}),[c,W]),_n=f.useCallback((function(wn){F!==void 0&&wn.target!==Xe.current&&(wn.preventDefault(),F(wn))}),[F]),Fn=Yf({onClick:_n,onMouseDown:ie,disabled:L,id:c,"data-testid":Se,"aria-label":on,"aria-hidden":!1,"aria-haspopup":A,"aria-expanded":!1},fn),On=nn?Object.assign(Object.assign({},Fn),{ref:fn,className:Ae,style:ln,onMouseEnter:Fe,onMouseLeave:Ze}):{className:Oe,"aria-label":on,style:ln,ref:fn,onClick:_n,onMouseDown:ie,id:c,"data-testid":Se,onMouseEnter:Fe,onMouseLeave:Ze},it=Z==="text"?{text:S}:{src:S},Wn=Z==="text"?{text:w}:{src:w};return x.createElement("div",Object.assign({},On,{"data-vibe":zn.CHIPS}),S?x.createElement(_a,Object.assign({withoutBorder:!0,className:oe(Jn.avatar,Jn.left,i),customSize:18,type:Z,key:c},it)):null,h?x.createElement(yt,{className:oe(Jn.icon,Jn.left,s),type:"font",icon:h,size:ne,ignoreFocusStyle:!0}):null,se&&x.createElement("div",{className:oe(Jn.customRenderer,Jn.left)},se),x.createElement(Ht,{type:"text2",className:Jn.label},p),y?x.createElement(yt,{className:oe(Jn.icon,Jn.right,s),type:"font",icon:y,size:ne,ignoreFocusStyle:!0}):null,w?x.createElement(_a,Object.assign({withoutBorder:!0,className:oe(Jn.avatar,Jn.right,i),customSize:18,type:B,key:c},Wn)):null,G&&x.createElement("div",{className:oe(Jn.customRenderer,Jn.right)},G),qe&&x.createElement(wt,{size:"xxs",color:"on-primary-color",className:oe(Jn.icon,Jn.close),"aria-label":me,hideTooltip:!0,icon:ms,onClick:kn,"data-testid":Se+"-close",ref:Xe}))}));function F5(e){var r=e.direction,o=e.numberOfItemsInLine,i=e.itemsCount,s=(function(){var c=Math.floor(o/2);if(r===bt.UP)return(Math.ceil(i/o)-1)*o+c;if(r===bt.DOWN)return c;if(r===bt.LEFT){for(var u=o-1,p=Math.floor((i-1)/2);p>u;)u+=o;return u}if(r===bt.RIGHT){for(var m=0,h=Math.floor((i-1)/2);h>m+o;)m+=o;return m}})();return Math.max(0,Math.min(s,i-1))}function j0(e){var r=e.activeIndex,o=e.itemsCount,i=e.numberOfItemsInLine,s=e.circularNavigation,c=s!==void 0&&s,u=function(h){return Math.ceil((h+1)/i)},p=function(h){var g=r+(h?1:-1);if(0>g||g>=o){if(!c)return{isOutbound:!0};0>g?g=o-1:o>g||(g=0)}return u(r)!==u(g)?{isOutbound:!0}:{isOutbound:!1,nextIndex:g}},m=function(h){var g=r+i*(h?1:-1);return 0>g||g>=o?{isOutbound:!0}:{isOutbound:!1,nextIndex:g}};switch(e.direction){case bt.RIGHT:return p(!0);case bt.LEFT:return p(!1);case bt.DOWN:return m(!0);case bt.UP:return m(!1)}}function W5(e){for(var r=e.itemsCount,o=e.numberOfItemsInLine,i=e.direction,s=e.disabledIndexes,c=s===void 0?[]:s,u=e.circularNavigation,p=u!==void 0&&u,m=j0({activeIndex:e.activeIndex,itemsCount:r,numberOfItemsInLine:o,direction:i,circularNavigation:p});!m.isOutbound&&c.includes(m.nextIndex);)m=j0({activeIndex:m.nextIndex,itemsCount:r,numberOfItemsInLine:o,direction:i,circularNavigation:p});return m}function $5(e){var r=e.ref,o=e.onSelectionKey,i=o===void 0?yr:o,s=e.onArrowNavigation,c=s===void 0?yr:s,u=e.onEscape,p=u===void 0?yr:u,m=e.onHome,h=m===void 0?yr:m,g=e.onEnd,y=g===void 0?yr:g,_=e.useDocumentEventListeners,S=_!==void 0&&_,O=e.focusOnMount,w=O!==void 0&&O,C=f.useMemo((function(){if(!S)return{ref:r,preventDefault:!0,stopPropagation:!0}}),[S,r]),L=f.useCallback((function(){return c(bt.DOWN)}),[c]),M=f.useCallback((function(){return c(bt.UP)}),[c]),P=f.useCallback((function(){return c(bt.RIGHT)}),[c]),I=f.useCallback((function(){return c(bt.LEFT)}),[c]);Et(Object.assign({keys:ad,callback:L},C)),Et(Object.assign({keys:ld,callback:M},C)),Et(Object.assign({keys:ip,callback:P},C)),Et(Object.assign({keys:ap,callback:I},C)),Et(Object.assign({keys:f6,callback:i},C)),Et(Object.assign({keys:m6,callback:p},C)),Et(Object.assign({keys:Rg,callback:h},C)),Et(Object.assign({keys:Lg,callback:y},C)),f.useEffect((function(){var T;w&&!S&&((T=r==null?void 0:r.current)===null||T===void 0||T.focus())}),[w,r,S])}var Xa=-1;function H5(e){var r=e.ref,o=e.itemsCount,i=e.numberOfItemsInLine,s=e.onItemClicked,c=e.entryFocusStrategy,u=c===void 0?"directional":c,p=e.getItemByIndex,m=p===void 0?function(H){}:p,h=e.focusOnMount,g=h!==void 0&&h,y=e.focusItemIndexOnMount,_=y===void 0?-1:y,S=e.disabledIndexes,O=S===void 0?[]:S,w=e.circularNavigation,C=w!==void 0&&w,L=f.useState(g&&_!==Xa),M=en(L,2),P=M[0],I=M[1],T=f.useRef(!1),j=f.useState(P?_:Xa),Q=en(j,2),z=Q[0],ne=Q[1],q=f.useState(!0),W=en(q,2),ie=W[0],F=W[1],V=f.useContext(f5),pe=f.useCallback((function(){var H;F(!0);var se=O.includes(0)&&o>O.length&&(H=Array.from({length:o},(function(G,X){return X})).find((function(G){return!O.includes(G)})))!==null&&H!==void 0?H:0;ne(se)}),[O,o]),re=f.useCallback((function(){var H;F(!0);var se=O.includes(o-1)&&o>O.length&&(H=Array.from({length:o},(function(G,X){return o-1-X})).find((function(G){return!O.includes(G)})))!==null&&H!==void 0?H:o-1;ne(se)}),[O,o]);f.useEffect((function(){T.current?I(!1):T.current=!0}),[z]);var te=f.useCallback((function(){var H;return(H=r.current)===null||H===void 0?void 0:H.blur()}),[r]),A=u5().lastNavigationDirectionRef,$=f.useCallback((function(){if(z===Xa){var H=A.current;ne(u==="directional"&&H?F5({direction:H,numberOfItemsInLine:i,itemsCount:o}):0),F(!0)}else F(!0)}),[z,u,o,A,i,ne,F]),Z=f.useCallback((function(){F(!1)}),[F]),N=f.useCallback((function(){F(!0),ne(Xa)}),[ne]);rr({eventName:"focus",callback:$,ref:r}),rr({eventName:"mousedown",callback:Z,ref:r}),rr({eventName:"blur",callback:N,ref:r}),f.useEffect((function(){var H;z>-1&&((H=r.current)===null||H===void 0||H.focus())}),[z,r]);var B=f.useCallback((function(H){F(arguments.length>1&&arguments[1]!==void 0&&arguments[1]),ne(H),s(m(H),H)}),[ne,s,m]),J=f.useCallback((function(){if(ie)return B(z,!0)}),[ie,B,z]);return $5({ref:r,onSelectionKey:J,onArrowNavigation:function(H){if(F(!0),z!==Xa){var se=W5({activeIndex:z,itemsCount:o,numberOfItemsInLine:i,direction:H,disabledIndexes:O,circularNavigation:C}),G=se.nextIndex;se.isOutbound?V==null||V.onOutboundNavigation(r,H):ne(G)}else ne(0)},onEscape:te,onHome:pe,onEnd:re,focusOnMount:g}),{activeIndex:ie?z:Xa,onSelectionAction:B,isInitialActiveState:P}}var Ya={searchWrapper:"searchWrapper_b8706c0d12",search:"search_9aff0d9581",loader:"loader_7c21f0a4fb",icon:"icon_86abcb2fa7",empty:"empty_b808a799ae"};(function(e){var r="s_id-7351621e5f98_4_0_9";if(typeof document<"u"){var o=document.head||document.getElementsByTagName("head")[0];if(o.querySelector("#"+r))return;var i=document.createElement("style");i.id=r,o.firstChild?o.insertBefore(i,o.firstChild):o.appendChild(i),i.appendChild(document.createTextNode(e))}else globalThis.injectedStyles&&(globalThis.injectedStyles[r]=e)})(`.searchWrapper_b8706c0d12 .search_9aff0d9581 {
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
}`);var w1=function(e){var r=e.size,o=Gr(e,["size"]);return f.createElement("svg",Object.assign({viewBox:"0 0 20 20",fill:"currentColor",width:r||"20",height:r||"20"},o),f.createElement("path",{d:"M8.65191 2.37299C6.9706 2.37299 5.35814 3.04089 4.16927 4.22976C2.9804 5.41863 2.3125 7.03108 2.3125 8.7124C2.3125 10.3937 2.9804 12.0062 4.16927 13.195C5.35814 14.3839 6.9706 15.0518 8.65191 15.0518C10.0813 15.0518 11.4609 14.5691 12.5728 13.6939L16.4086 17.5303C16.7014 17.8232 17.1763 17.8232 17.4692 17.5303C17.7621 17.2375 17.7622 16.7626 17.4693 16.4697L13.6334 12.6333C14.5086 11.5214 14.9913 10.1418 14.9913 8.7124C14.9913 7.03108 14.3234 5.41863 13.1346 4.22976C11.9457 3.04089 10.3332 2.37299 8.65191 2.37299ZM12.091 12.1172C12.9878 11.2113 13.4913 9.98783 13.4913 8.7124C13.4913 7.42891 12.9815 6.19798 12.0739 5.29042C11.1663 4.38285 9.9354 3.87299 8.65191 3.87299C7.36842 3.87299 6.1375 4.38285 5.22993 5.29042C4.32237 6.19798 3.8125 7.42891 3.8125 8.7124C3.8125 9.99589 4.32237 11.2268 5.22993 12.1344C6.1375 13.0419 7.36842 13.5518 8.65191 13.5518C9.92736 13.5518 11.1509 13.0483 12.0568 12.1514C12.0623 12.1455 12.0679 12.1397 12.0737 12.134C12.0794 12.1283 12.0851 12.1227 12.091 12.1172Z",fill:"currentColor",fillRule:"evenodd",clipRule:"evenodd"}))};w1.displayName="Search";var B0=f.forwardRef((function(e,r){var o=e.searchIconName,i=o===void 0?w1:o,s=e.clearIconName,c=s===void 0?ms:s,u=e.clearIconLabel,p=u===void 0?"Clear":u,m=e.renderAction,h=e.hideRenderActionOnInput,g=e.value,y=e.placeholder,_=e.size,S=_===void 0?"medium":_,O=e.disabled,w=e.loading,C=e.autoFocus,L=e.autoComplete,M=L===void 0?"off":L,P=e.inputAriaLabel,I=e.debounceRate,T=I===void 0?400:I,j=e.searchResultsContainerId,Q=e.currentAriaResultId,z=e.onChange,ne=e.onFocus,q=e.onBlur,W=e.onClear,ie=e.onKeyDown,F=e.className,V=e["aria-expanded"],pe=e["aria-haspopup"],re=e.showClearIcon,te=re===void 0||re,A=e.id,$=e["data-testid"],Z=f.useRef(null),N=nt(r,Z),B=l1({delay:T,onChange:z,initialStateValue:g}),J=B.inputValue,H=B.onEventChanged,se=B.clearValue,G=f.useCallback((function(){var _e,Te;O||((Te=(_e=Z.current)===null||_e===void 0?void 0:_e.focus)===null||Te===void 0||Te.call(_e),se(),W==null||W())}),[O,se,W]),X=x.createElement(yt,{icon:i,className:Ya.icon,type:"font",size:S==="small"?"16px":"20px"}),me=x.createElement(wt,{className:oe(Ya.icon,fe({},Ya.empty,!J)),icon:c,"aria-label":p,onClick:G,size:S==="small"?"xs":"small","data-testid":Je(Ye.CLEAN_SEARCH_BUTTON,A)}),le=x.createElement(x.Fragment,null,w&&x.createElement(ed,{size:S==="small"?"xs":20,color:"secondary",wrapperClassName:oe(fe({},Ya.loader,!J&&!m))}),te&&J&&!O&&me,!(h&&J)&&m);return x.createElement(d1,{ref:N,id:A,type:"search","data-testid":$||Je(Ye.SEARCH,A),"data-vibe":zn.SEARCH,className:oe(Ya.searchWrapper,F),inputClassName:Ya.search,value:J,renderLeft:X,renderRight:le,autoFocus:C,placeholder:y,disabled:O,onChange:H,onBlur:q,onFocus:ne,onKeyDown:ie,autoComplete:M,size:S,wrapperRole:"search",inputRole:j?"combobox":void 0,"aria-label":P,"aria-busy":w,"aria-controls":V?j:void 0,"aria-activedescendant":Q,"aria-haspopup":pe,"aria-expanded":V})})),mf={exports:{}},Nn={};/**
 * @license React
 * react-is.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var z0;function U5(){if(z0)return Nn;z0=1;var e=Symbol.for("react.element"),r=Symbol.for("react.portal"),o=Symbol.for("react.fragment"),i=Symbol.for("react.strict_mode"),s=Symbol.for("react.profiler"),c=Symbol.for("react.provider"),u=Symbol.for("react.context"),p=Symbol.for("react.server_context"),m=Symbol.for("react.forward_ref"),h=Symbol.for("react.suspense"),g=Symbol.for("react.suspense_list"),y=Symbol.for("react.memo"),_=Symbol.for("react.lazy"),S=Symbol.for("react.offscreen"),O;O=Symbol.for("react.module.reference");function w(C){if(typeof C=="object"&&C!==null){var L=C.$$typeof;switch(L){case e:switch(C=C.type,C){case o:case s:case i:case h:case g:return C;default:switch(C=C&&C.$$typeof,C){case p:case u:case m:case _:case y:case c:return C;default:return L}}case r:return L}}}return Nn.ContextConsumer=u,Nn.ContextProvider=c,Nn.Element=e,Nn.ForwardRef=m,Nn.Fragment=o,Nn.Lazy=_,Nn.Memo=y,Nn.Portal=r,Nn.Profiler=s,Nn.StrictMode=i,Nn.Suspense=h,Nn.SuspenseList=g,Nn.isAsyncMode=function(){return!1},Nn.isConcurrentMode=function(){return!1},Nn.isContextConsumer=function(C){return w(C)===u},Nn.isContextProvider=function(C){return w(C)===c},Nn.isElement=function(C){return typeof C=="object"&&C!==null&&C.$$typeof===e},Nn.isForwardRef=function(C){return w(C)===m},Nn.isFragment=function(C){return w(C)===o},Nn.isLazy=function(C){return w(C)===_},Nn.isMemo=function(C){return w(C)===y},Nn.isPortal=function(C){return w(C)===r},Nn.isProfiler=function(C){return w(C)===s},Nn.isStrictMode=function(C){return w(C)===i},Nn.isSuspense=function(C){return w(C)===h},Nn.isSuspenseList=function(C){return w(C)===g},Nn.isValidElementType=function(C){return typeof C=="string"||typeof C=="function"||C===o||C===s||C===i||C===h||C===g||C===S||typeof C=="object"&&C!==null&&(C.$$typeof===_||C.$$typeof===y||C.$$typeof===c||C.$$typeof===u||C.$$typeof===m||C.$$typeof===O||C.getModuleId!==void 0)},Nn.typeOf=w,Nn}var F0;function V5(){return F0||(F0=1,mf.exports=U5()),mf.exports}V5();const W0=e=>typeof e=="object"&&e!=null&&e.nodeType===1,$0=(e,r)=>(!r||e!=="hidden")&&e!=="visible"&&e!=="clip",yc=(e,r)=>{if(e.clientHeight<e.scrollHeight||e.clientWidth<e.scrollWidth){const o=getComputedStyle(e,null);return $0(o.overflowY,r)||$0(o.overflowX,r)||(i=>{const s=(c=>{if(!c.ownerDocument||!c.ownerDocument.defaultView)return null;try{return c.ownerDocument.defaultView.frameElement}catch{return null}})(i);return!!s&&(s.clientHeight<i.scrollHeight||s.clientWidth<i.scrollWidth)})(e)}return!1},_c=(e,r,o,i,s,c,u,p)=>c<e&&u>r||c>e&&u<r?0:c<=e&&p<=o||u>=r&&p>=o?c-e-i:u>r&&p<o||c<e&&p>o?u-r+s:0,K5=e=>{const r=e.parentElement;return r??(e.getRootNode().host||null)},G5=(e,r)=>{var o,i,s,c;if(typeof document>"u")return[];const{inline:u,boundary:p,skipOverflowHiddenElements:m}=r,h=typeof p=="function"?p:F=>F!==p;if(!W0(e))throw new TypeError("Invalid target");const g=document.scrollingElement||document.documentElement,y=[];let _=e;for(;W0(_)&&h(_);){if(_=K5(_),_===g){y.push(_);break}_!=null&&_===document.body&&yc(_)&&!yc(document.documentElement)||_!=null&&yc(_,m)&&y.push(_)}const S=(i=(o=window.visualViewport)==null?void 0:o.width)!=null?i:innerWidth,O=(c=(s=window.visualViewport)==null?void 0:s.height)!=null?c:innerHeight,{scrollX:w,scrollY:C}=window,{height:L,width:M,top:P,right:I,bottom:T,left:j}=e.getBoundingClientRect(),{top:Q,right:z,left:ne}=(F=>{const V=window.getComputedStyle(F);return{top:parseFloat(V.scrollMarginTop)||0,right:parseFloat(V.scrollMarginRight)||0,bottom:parseFloat(V.scrollMarginBottom)||0,left:parseFloat(V.scrollMarginLeft)||0}})(e);let q=P-Q,W=u==="center"?j+M/2-ne+z:u==="end"?I+z:j-ne;const ie=[];for(let F=0;F<y.length;F++){const V=y[F],{height:pe,width:re,top:te,right:A,bottom:$,left:Z}=V.getBoundingClientRect();if(P>=0&&j>=0&&T<=O&&I<=S&&(V===g&&!yc(V)||P>=te&&T<=$&&j>=Z&&I<=A))return ie;const N=getComputedStyle(V),B=parseInt(N.borderLeftWidth,10),J=parseInt(N.borderTopWidth,10),H=parseInt(N.borderRightWidth,10),se=parseInt(N.borderBottomWidth,10);let G=0,X=0;const me="offsetWidth"in V?V.offsetWidth-V.clientWidth-B-H:0,le="offsetHeight"in V?V.offsetHeight-V.clientHeight-J-se:0,_e="offsetWidth"in V?V.offsetWidth===0?0:re/V.offsetWidth:0,Te="offsetHeight"in V?V.offsetHeight===0?0:pe/V.offsetHeight:0;if(g===V)G=_c(C,C+O,O,J,se,C+q,C+q+L,L),X=u==="start"?W:u==="center"?W-S/2:u==="end"?W-S:_c(w,w+S,S,B,H,w+W,w+W+M,M),G=Math.max(0,G+C),X=Math.max(0,X+w);else{G=_c(te,$,pe,J,se+le,q,q+L,L),X=u==="start"?W-Z-B:u==="center"?W-(Z+re/2)+me/2:u==="end"?W-A+H+me:_c(Z,A,re,B,H+me,W,W+M,M);const{scrollLeft:Pe,scrollTop:Se}=V;G=Te===0?0:Math.max(0,Math.min(Se+G/Te,V.scrollHeight-pe/Te+le)),X=_e===0?0:Math.max(0,Math.min(Pe+X/_e,V.scrollWidth-re/_e+me)),q+=Se-G,W+=Pe-X}ie.push({el:V,top:G,left:X})}return ie};var q5=0;function X5(){return String(q5++)}var Y5=typeof window<"u"&&typeof window.document<"u"&&typeof window.document.createElement<"u",C1=Y5?f.useLayoutEffect:f.useEffect;function cp(e){var r=f.useRef(e);return C1(function(){r.current=e},[e]),r}function ci(){for(var e=arguments.length,r=new Array(e),o=0;o<e;o++)r[o]=arguments[o];return function(i){r.forEach(function(s){typeof s=="function"?s(i):s&&(s.current=i)})}}function Ct(){for(var e=arguments.length,r=new Array(e),o=0;o<e;o++)r[o]=arguments[o];return function(i){for(var s=arguments.length,c=new Array(s>1?s-1:0),u=1;u<s;u++)c[u-1]=arguments[u];return r.some(function(p){return p&&p.apply(void 0,[i].concat(c)),i.preventDownshiftDefault||i.hasOwnProperty("nativeEvent")&&i.nativeEvent.preventDownshiftDefault})}}function dp(e,r){var o;function i(){o&&clearTimeout(o)}function s(){for(var c=arguments.length,u=new Array(c),p=0;p<c;p++)u[p]=arguments[p];i(),o=setTimeout(function(){o=null,e.apply(void 0,u)},r)}return s.cancel=i,s}var Z5=dp(function(e){E1(e).textContent=""},500);function E1(e){var r=e.getElementById("a11y-status-message");return r||(r=e.createElement("div"),r.setAttribute("id","a11y-status-message"),r.setAttribute("role","status"),r.setAttribute("aria-live","polite"),r.setAttribute("aria-relevant","additions text"),Object.assign(r.style,{border:"0",clip:"rect(0 0 0 0)",height:"1px",margin:"-1px",overflow:"hidden",padding:"0",position:"absolute",width:"1px"}),e.body.appendChild(r),r)}function Q5(e,r){if(!(!e||!r)){var o=E1(r);o.textContent=e,Z5(r)}}function J5(e){var r=e==null?void 0:e.getElementById("a11y-status-message");r&&r.remove()}function S1(){}function Hc(e,r){if(!r)return e;var o=Object.keys(e);return o.reduce(function(i,s){return r[s]!==void 0&&(i[s]=r[s]),i},cn({},e))}function ex(e,r){if(e){var o=G5(e,{boundary:r});o.forEach(function(i){var s=i.el,c=i.top,u=i.left;s.scrollTop=c,s.scrollLeft=u})}}function Uc(e){var r=e.key,o=e.keyCode;return o>=37&&o<=40&&!r.startsWith("Arrow")?"Arrow"+r:r}function ll(e,r,o,i,s){s===void 0&&(s=!1);var c=o.length;if(r){for(var u=e;u>=0;u--)if(!i(o[u],u))return u}else for(var p=e;p<c;p++)if(!i(o[p],p))return p;return s?ll(r?c-1:0,r,o,i):-1}function Bi(e,r,o,i,s){s===void 0&&(s=!1);var c=o.length;if(c===0)return-1;var u=c-1;(typeof e!="number"||e<0||e>u)&&(e=r>0?-1:u+1);var p=e+r;p<0?p=s?u:0:p>u&&(p=s?0:u);var m=ll(p,r<0,o,i,s);return m===-1?e>=c?-1:e:m}function H0(e,r,o,i){return i===void 0&&(i=!0),!!o&&r.some(function(s){return s&&(U0(s,e,o)||i&&U0(s,o.document.activeElement,o))})}function U0(e,r,o){var i=e===r||r instanceof o.Node&&e.contains(r);return i}function nx(e){return""+e.slice(0,1).toUpperCase()+e.slice(1)}function tx(e,r,o,i){for(var s=e.type,c={},u=Object.keys(o),p=0,m=u;p<m.length;p++){var h=m[p];rx(h,e,r,o,i),i[h]!==o[h]&&(c[h]=i[h])}typeof r.onStateChange=="function"&&Object.keys(c).length&&r.onStateChange(cn({type:s},c))}function rx(e,r,o,i,s){if(s[e]!==i[e]){var c="on"+nx(e)+"Change",u=o[c];if(typeof u=="function"){var p=r.type;u(cn({type:p},s))}}}function T1(e,r,o,i){var s=f.useRef({}),c=f.useCallback(function(S,O){var w=S.state;w=Hc(w,O.props);var C=e(w,O),L=O.props.stateReducer(w,cn({},O,{changes:C}));return{state:cn({},w,L),lastAction:O}},[e]),u=f.useReducer(c,r,function(S){return{state:o(S),lastAction:void 0}}),p=u[0],m=p.state,h=p.lastAction,g=u[1],y=cp(r),_=f.useCallback(function(S){return g(cn({},S,{props:y.current}))},[y]);return f.useEffect(function(){if(h){var S=Hc(s.current,h.props),O=!i(S,m);O&&tx(h,h.props,S,m)}s.current=m},[m,h,i]),[m,_]}function I1(e,r,o,i){var s=T1(e,r,o,i),c=s[0],u=s[1];return[Hc(c,r),u]}function up(e,r,o,i){if(e!==void 0&&r!==void 0)return[e,r];if(e!==void 0){var s=o.indexOf(e);if(s<0)throw new Error(i);return[e,o.indexOf(e)]}if(r!==void 0){var c=o[r];if(c===void 0)throw new Error(i);return[c,r]}throw new Error(i)}function cd(){var e=f.useRef(!0);return f.useEffect(function(){return e.current=!1,function(){e.current=!0}},[]),e.current}var ox={environment:Ge.shape({addEventListener:Ge.func.isRequired,removeEventListener:Ge.func.isRequired,document:Ge.shape({createElement:Ge.func.isRequired,getElementById:Ge.func.isRequired,activeElement:Ge.any.isRequired,body:Ge.any.isRequired}).isRequired,Node:Ge.func.isRequired}),itemToKey:Ge.func,stateReducer:Ge.func};function Fo(e,r){return e===void 0?r:e}function zi(e,r,o,i){return e!==void 0?e:r!==void 0?r:o!==void 0?o:i}var V0=dp(function(e,r){Q5(e,r)},200);function fp(e,r,o,i){var s=i==null?void 0:i.document,c=cd();f.useEffect(function(){if(!(!e||c||!s)){var u=e(r);V0(u,s)}},o),f.useEffect(function(){return function(){V0.cancel(),J5(s)}},[s])}var os=cn({},ox,{getA11yStatusMessage:Ge.func,highlightedIndex:Ge.number,defaultHighlightedIndex:Ge.number,initialHighlightedIndex:Ge.number,isOpen:Ge.bool,defaultIsOpen:Ge.bool,initialIsOpen:Ge.bool,selectedItem:Ge.any,initialSelectedItem:Ge.any,defaultSelectedItem:Ge.any,id:Ge.string,labelId:Ge.string,menuId:Ge.string,getItemId:Ge.func,toggleButtonId:Ge.string,onSelectedItemChange:Ge.func,onHighlightedIndexChange:Ge.func,onStateChange:Ge.func,onIsOpenChange:Ge.func,scrollIntoView:Ge.func}),is={itemToString:function(r){return r?String(r):""},itemToKey:function(r){return r},isItemDisabled:function(r){return!1},stateReducer:function(r,o){return o.changes},scrollIntoView:ex,environment:typeof window>"u"?void 0:window},Lr={highlightedIndex:-1,isOpen:!1,selectedItem:null,inputValue:""},ix=cn({},pg),O1=ix.useId,N1=typeof O1=="function"?ax:lx;function ax(e){var r=e.id,o=e.labelId,i=e.menuId,s=e.getItemId,c=e.toggleButtonId,u=e.inputId,p="downshift-"+O1();r||(r=p);var m=f.useMemo(function(){return{labelId:o??r+"-label",menuId:i??r+"-menu",getItemId:s??function(h){return r+"-item-"+h},toggleButtonId:c??r+"-toggle-button",inputId:u??r+"-input"}},[s,r,u,o,i,c]);return m}function lx(e){var r=e.id,o=e.labelId,i=e.menuId,s=e.getItemId,c=e.toggleButtonId,u=e.inputId,p=f.useState(function(){return r??"downshift-"+X5()}),m=p[0],h=f.useMemo(function(){return{labelId:o??m+"-label",menuId:i??m+"-menu",getItemId:s??function(g){return m+"-item-"+g},toggleButtonId:c??m+"-toggle-button",inputId:u??m+"-input"}},[s,u,o,i,c,m]);return h}function Vc(e,r,o){var i=Fo(o,Lr.highlightedIndex);return e[i]&&r(e[i],i)?-1:i}function Kc(e,r,o,i,s,c){var u=e.length&&s>=0;return cn({isOpen:!1,highlightedIndex:-1},u&&cn({selectedItem:e[s],isOpen:Fo(o,Lr.isOpen),highlightedIndex:Fo(i,Lr.highlightedIndex)},c&&{inputValue:r(e[s])}))}function va(e,r,o,i,s,c,u,p){return e.length===0?-1:r!==void 0&&u===r&&(r===-1||e[r]!==void 0&&!i(e[r],r))?r:o!==void 0&&(o===-1||e[o]!==void 0&&!i(e[o],o))?o:c?e.findIndex(function(m){return s(c)===s(m)}):p<0&&e[e.length-1]&&!i(e[e.length-1],e.length-1)?e.length-1:p>0&&e[0]&&!i(e[0],0)?0:-1}function A1(e){var r=zi(e.selectedItem,e.initialSelectedItem,e.defaultSelectedItem,Lr.selectedItem),o=zi(e.isOpen,e.initialIsOpen,e.defaultIsOpen,Lr.isOpen),i=sx(e),s=zi(e.inputValue,e.initialInputValue,e.defaultInputValue,Lr.inputValue);return{highlightedIndex:i<0&&r&&o?e.items.findIndex(function(c){return e.itemToKey(c)===e.itemToKey(r)}):i,isOpen:o,selectedItem:r,inputValue:s}}function sx(e){var r=zi(e.highlightedIndex,e.initialHighlightedIndex,e.defaultHighlightedIndex,Lr.highlightedIndex);return r>-1&&e.items[r]&&e.isItemDisabled(e.items[r],r)?-1:r}function L1(e,r,o){var i=f.useRef({isMouseDown:!1,isTouchMove:!1,isTouchEnd:!1}),s=f.useCallback(function(){return o.map(function(c){return c.current})},[o]);return f.useEffect(function(){if(!e)return S1;function c(){i.current.isTouchEnd=!1,i.current.isMouseDown=!0}function u(y){i.current.isMouseDown=!1,H0(y.target,s(),e)||r()}function p(){i.current.isTouchEnd=!1,i.current.isTouchMove=!1}function m(){i.current.isTouchMove=!0}function h(y){i.current.isTouchEnd=!0,!i.current.isTouchMove&&!H0(y.target,s(),e,!1)&&r()}var g={passive:!0};return e.addEventListener("mousedown",c,g),e.addEventListener("mouseup",u,g),e.addEventListener("touchstart",p,g),e.addEventListener("touchmove",m,g),e.addEventListener("touchend",h,g),function(){e.removeEventListener("mousedown",c),e.removeEventListener("mouseup",u),e.removeEventListener("touchstart",p),e.removeEventListener("touchmove",m),e.removeEventListener("touchend",h)}},[e,s,r]),i}var pp=function(){return S1};function R1(e,r,o,i,s,c){var u=f.useRef(!0);return C1(function(){if(!(r<0||!o||!Object.keys(s.current).length))if(u.current){var p=s.current[c(r)];p&&i.current&&e(p,i.current)}else u.current=!0},[r]),f.useCallback(function(){u.current=!1},[])}function P1(e,r){return e.isOpen===r.isOpen&&e.inputValue===r.inputValue&&e.highlightedIndex===r.highlightedIndex&&e.selectedItem===r.selectedItem}function M1(e,r,o,i){var s=o.type,c;switch(s){case i.ItemMouseMove:c={highlightedIndex:o.disabled?-1:o.index};break;case i.MenuMouseLeave:c={highlightedIndex:-1};break;case i.ToggleButtonClick:case i.FunctionToggleMenu:c={isOpen:!e.isOpen,highlightedIndex:e.isOpen?-1:va(r.items,r.initialHighlightedIndex,r.defaultHighlightedIndex,r.isItemDisabled,r.itemToKey,e.selectedItem,e.highlightedIndex,0)};break;case i.FunctionOpenMenu:c={isOpen:!0,highlightedIndex:va(r.items,r.initialHighlightedIndex,r.defaultHighlightedIndex,r.isItemDisabled,r.itemToKey,e.selectedItem,e.highlightedIndex,0)};break;case i.FunctionCloseMenu:c={isOpen:!1};break;case i.FunctionSetHighlightedIndex:{var u=o.highlightedIndex;c={highlightedIndex:r.isItemDisabled(r.items[u],u)?-1:u}}break;case i.FunctionSetInputValue:c={inputValue:o.inputValue};break;case i.FunctionReset:c={highlightedIndex:Vc(r.items,r.isItemDisabled,r.defaultHighlightedIndex),isOpen:Fo(r.defaultIsOpen,Lr.isOpen),selectedItem:Fo(r.defaultSelectedItem,Lr.selectedItem),inputValue:Fo(r.defaultInputValue,Lr.inputValue)};break;default:throw new Error("Reducer called without proper action type.")}return cn({},e,c)}cn({},os,{items:Ge.array.isRequired,isItemDisabled:Ge.func});function cx(e){for(var r=e.keysSoFar,o=e.highlightedIndex,i=e.items,s=e.itemToString,c=e.isItemDisabled,u=r.toLowerCase(),p=0;p<i.length;p++){var m=(p+o+(r.length<2?1:0))%i.length,h=i[m];if(h!==void 0&&s(h).toLowerCase().startsWith(u)&&!c(h,m))return m}return o}var Ic=0,mp=1,vp=2,Gc=3,hp=4,gp=5,bp=6,yp=7,_p=8,xp=9,kp=10,qc=11,D1=12,j1=13,wp=14,B1=15,z1=16,F1=17,W1=18,Cp=19,zf=20,$1=21,H1=Object.freeze({__proto__:null,FunctionCloseMenu:F1,FunctionOpenMenu:z1,FunctionReset:$1,FunctionSelectItem:Cp,FunctionSetHighlightedIndex:W1,FunctionSetInputValue:zf,FunctionToggleMenu:B1,ItemClick:wp,ItemMouseMove:j1,MenuMouseLeave:D1,ToggleButtonBlur:qc,ToggleButtonClick:Ic,ToggleButtonKeyDownArrowDown:mp,ToggleButtonKeyDownArrowUp:vp,ToggleButtonKeyDownCharacter:Gc,ToggleButtonKeyDownEnd:bp,ToggleButtonKeyDownEnter:yp,ToggleButtonKeyDownEscape:hp,ToggleButtonKeyDownHome:gp,ToggleButtonKeyDownPageDown:kp,ToggleButtonKeyDownPageUp:xp,ToggleButtonKeyDownSpaceButton:_p});function dx(e,r){var o=r.type,i=r.props,s;switch(o){case wp:s={isOpen:Fo(i.defaultIsOpen,Lr.isOpen),highlightedIndex:Vc(i.items,i.isItemDisabled,i.defaultHighlightedIndex),selectedItem:i.items[r.index]};break;case Gc:{var c=r.key,u=""+e.inputValue+c,p=!e.isOpen&&e.selectedItem?i.items.findIndex(function(S){return i.itemToKey(S)===i.itemToKey(e.selectedItem)}):e.highlightedIndex,m=cx({keysSoFar:u,highlightedIndex:p,items:i.items,itemToString:i.itemToString,isItemDisabled:i.isItemDisabled});s={inputValue:u,highlightedIndex:m,isOpen:!0}}break;case mp:{var h=r.altKey,g=e.isOpen?Bi(e.highlightedIndex,1,i.items,i.isItemDisabled):h&&e.selectedItem==null?-1:va(i.items,i.initialHighlightedIndex,i.defaultHighlightedIndex,i.isItemDisabled,i.itemToKey,e.selectedItem,e.highlightedIndex,1);s={highlightedIndex:g,isOpen:!0}}break;case vp:{var y=r.altKey;if(e.isOpen&&y)s=Kc(i.items,i.itemToString,i.defaultIsOpen,i.defaultHighlightedIndex,e.highlightedIndex,!1);else{var _=e.isOpen?Bi(e.highlightedIndex,-1,i.items,i.isItemDisabled):va(i.items,i.initialHighlightedIndex,i.defaultHighlightedIndex,i.isItemDisabled,i.itemToKey,e.selectedItem,e.highlightedIndex,-1);s={highlightedIndex:_,isOpen:!0}}}break;case yp:case _p:s=Kc(i.items,i.itemToString,i.defaultIsOpen,i.defaultHighlightedIndex,e.highlightedIndex,!1);break;case gp:s={highlightedIndex:ll(0,!1,i.items,i.isItemDisabled),isOpen:!0};break;case bp:s={highlightedIndex:ll(i.items.length-1,!0,i.items,i.isItemDisabled),isOpen:!0};break;case xp:s={highlightedIndex:Bi(e.highlightedIndex,-10,i.items,i.isItemDisabled)};break;case kp:s={highlightedIndex:Bi(e.highlightedIndex,10,i.items,i.isItemDisabled)};break;case hp:s={isOpen:!1,highlightedIndex:-1};break;case qc:s=cn({isOpen:!1,highlightedIndex:-1},e.highlightedIndex>=0&&i.items.length&&{selectedItem:i.items[e.highlightedIndex]});break;case Cp:s={selectedItem:r.selectedItem};break;default:return M1(e,i,r,H1)}return cn({},e,s)}var ux=["onClick"],fx=["onMouseLeave","refKey","ref","aria-label"],px=["onBlur","onClick","onPress","onKeyDown","refKey","ref"],mx=["item","index","onMouseMove","onClick","onMouseDown","onPress","refKey","disabled","ref"];as.stateChangeTypes=H1;function as(e){e===void 0&&(e={});var r=cn({},is,e),o=r.items,i=r.isItemDisabled,s=r.scrollIntoView,c=r.environment,u=r.getA11yStatusMessage,p=I1(dx,r,A1,P1),m=p[0],h=p[1],g=m.isOpen,y=m.highlightedIndex,_=m.selectedItem,S=m.inputValue,O=f.useRef(null),w=f.useRef(null),C=f.useRef({}),L=f.useRef(null),M=N1(r),P=cp(m);fp(u,m,[g,y,_,S],c);var I=R1(s,y,g,w,C,M.getItemId);f.useEffect(function(){return L.current=dp(function(N){N({type:zf,inputValue:""})},500),function(){var N;(N=L.current)==null||N.cancel()}},[]),f.useEffect(function(){S&&(L.current==null||L.current(h))},[h,S]),f.useEffect(function(){var N=zi(r.isOpen,r.initialIsOpen,r.defaultIsOpen,Lr.isOpen);N&&O.current&&O.current.focus()},[]);var T=f.useCallback(function(){P.current.isOpen&&h({type:qc,source:"outside"})},[h,P]),j=f.useMemo(function(){return[w,O]},[]),Q=L1(c,T,j),z=pp();f.useEffect(function(){g||(C.current={})},[g]);var ne=f.useMemo(function(){return{ArrowDown:function(B){B.preventDefault(),h({type:mp,altKey:B.altKey})},ArrowUp:function(B){B.preventDefault(),h({type:vp,altKey:B.altKey})},Home:function(B){B.preventDefault(),h({type:gp})},End:function(B){B.preventDefault(),h({type:bp})},Escape:function(){P.current.isOpen&&h({type:hp})},Enter:function(B){B.preventDefault(),h({type:P.current.isOpen?yp:Ic})},PageUp:function(B){P.current.isOpen&&(B.preventDefault(),h({type:xp}))},PageDown:function(B){P.current.isOpen&&(B.preventDefault(),h({type:kp}))}," ":function(B){B.preventDefault();var J=P.current;if(!J.isOpen){h({type:Ic});return}J.inputValue?h({type:Gc,key:" "}):h({type:_p})}}},[h,P]),q=f.useCallback(function(N){var B=N??{},J=B.onClick,H=ao(B,ux),se=function(){var X;(X=O.current)==null||X.focus()};return cn({id:M.labelId,htmlFor:M.toggleButtonId,onClick:Ct(J,se)},H)},[M]),W=f.useCallback(function(N,B){var J,H=N??{},se=H.onMouseLeave,G=H.refKey,X=G===void 0?"ref":G,me=H.ref,le=H["aria-label"],_e=ao(H,fx),Te=B??{};Te.suppressRefError;var Pe=function(){h({type:D1})};return cn((J={},J[X]=ci(me,function(Se){w.current=Se}),J.id=M.menuId,J.role="listbox",J["aria-label"]=le,J["aria-labelledby"]=le?void 0:""+M.labelId,J.onMouseLeave=Ct(se,Pe),J),_e)},[h,z,M]),ie=f.useCallback(function(N,B){var J,H=N??{},se=H.onBlur,G=H.onClick;H.onPress;var X=H.onKeyDown,me=H.refKey,le=me===void 0?"ref":me,_e=H.ref,Te=ao(H,px),Pe=B??{};Pe.suppressRefError;var Se=function(){h({type:Ic})},nn=function(){P.current.isOpen&&!Q.current.isMouseDown&&h({type:qc})},qe=function(dn){var Ie=Uc(dn);Ie&&Ie in ne?ne[Ie](dn):/^\S{1}$/.test(Ie)&&h({type:Gc,key:Ie})},on=cn((J={},J[le]=ci(_e,function(Xe){O.current=Xe}),J["aria-activedescendant"]=g&&y>-1?M.getItemId(y):"",J["aria-controls"]=M.menuId,J["aria-expanded"]=g,J["aria-haspopup"]="listbox",J["aria-labelledby"]=Te["aria-label"]?void 0:""+M.labelId,J.id=M.toggleButtonId,J.role="combobox",J.tabIndex=0,J.onBlur=Ct(se,nn),J),Te);return Te.disabled||Object.assign(on,{onClick:Ct(G,Se),onKeyDown:Ct(X,qe)}),on},[h,M,g,y,Q,z,ne,P]),F=f.useCallback(function(N){var B,J=N??{},H=J.item,se=J.index,G=J.onMouseMove,X=J.onClick,me=J.onMouseDown;J.onPress;var le=J.refKey,_e=le===void 0?"ref":le,Te=J.disabled,Pe=J.ref,Se=ao(J,mx);Te!==void 0&&console.warn('Passing "disabled" as an argument to getItemProps is not supported anymore. Please use the isItemDisabled prop from useSelect.');var nn=up(H,se,o,"Pass either item or index to getItemProps!"),qe=nn[0],on=nn[1],Xe=i(qe,on),dn=function(){Q.current.isTouchEnd||on===P.current.highlightedIndex||(I(),h({type:j1,index:on,disabled:Xe}))},Ie=function(){h({type:wp,index:on})},Me=function(Fe){return Fe.preventDefault()},we=cn((B={},B[_e]=ci(Pe,function(je){je&&(C.current[M.getItemId(on)]=je)}),B["aria-disabled"]=Xe,B["aria-selected"]=qe===_,B.id=M.getItemId(on),B.role="option",B.onMouseMove=Ct(G,dn),B.onMouseDown=Ct(me,Me),B),Se);return Xe||Object.assign(we,{onClick:Ct(X,Ie)}),we},[o,i,_,M,Q,I,h,P]),V=f.useCallback(function(){h({type:B1})},[h]),pe=f.useCallback(function(){h({type:F1})},[h]),re=f.useCallback(function(){h({type:z1})},[h]),te=f.useCallback(function(N){h({type:W1,highlightedIndex:N})},[h]),A=f.useCallback(function(N){h({type:Cp,selectedItem:N})},[h]),$=f.useCallback(function(){h({type:$1})},[h]),Z=f.useCallback(function(N){h({type:zf,inputValue:N})},[h]);return{getToggleButtonProps:ie,getLabelProps:q,getMenuProps:W,getItemProps:F,toggleMenu:V,openMenu:re,closeMenu:pe,setHighlightedIndex:te,selectItem:A,reset:$,setInputValue:Z,highlightedIndex:y,isOpen:g,selectedItem:_,inputValue:S}}function vx(e){var r=A1(e),o=r.selectedItem,i=r.inputValue;return i===""&&o&&e.defaultInputValue===void 0&&e.initialInputValue===void 0&&e.inputValue===void 0&&(i=e.itemToString(o)),cn({},r,{inputValue:i})}var Ep=0,Sp=1,Tp=2,Ip=3,Op=4,Np=5,Ap=6,Lp=7,Rp=8,Xc=9,Pp=10,U1=11,V1=12,Mp=13,K1=14,G1=15,q1=16,X1=17,Y1=18,Dp=19,Z1=20,Q1=21,jp=22,J1=Object.freeze({__proto__:null,ControlledPropUpdatedSelectedItem:jp,FunctionCloseMenu:X1,FunctionOpenMenu:q1,FunctionReset:Q1,FunctionSelectItem:Dp,FunctionSetHighlightedIndex:Y1,FunctionSetInputValue:Z1,FunctionToggleMenu:G1,InputBlur:Xc,InputChange:Rp,InputClick:Pp,InputKeyDownArrowDown:Ep,InputKeyDownArrowUp:Sp,InputKeyDownEnd:Op,InputKeyDownEnter:Lp,InputKeyDownEscape:Tp,InputKeyDownHome:Ip,InputKeyDownPageDown:Ap,InputKeyDownPageUp:Np,ItemClick:Mp,ItemMouseMove:V1,MenuMouseLeave:U1,ToggleButtonClick:K1});function hx(e,r,o,i){var s=f.useRef(null),c=T1(e,r,o,i),u=c[0],p=c[1],m=cd();return f.useEffect(function(){if(r.selectedItem!==void 0){if(!m){var h=r.itemToKey(r.selectedItem)!==r.itemToKey(s.current);h&&p({type:jp,inputValue:r.itemToString(r.selectedItem)})}s.current=u.selectedItem===s.current?r.selectedItem:u.selectedItem}},[u.selectedItem,r.selectedItem]),[Hc(u,r),p]}cn({},os,{items:Ge.array.isRequired,isItemDisabled:Ge.func,inputValue:Ge.string,defaultInputValue:Ge.string,initialInputValue:Ge.string,inputId:Ge.string,onInputValueChange:Ge.func});function gx(e,r){var o=r.type,i=r.props,s;switch(o){case Mp:s={isOpen:Fo(i.defaultIsOpen,Lr.isOpen),highlightedIndex:Vc(i.items,i.isItemDisabled,i.defaultHighlightedIndex),selectedItem:i.items[r.index],inputValue:i.itemToString(i.items[r.index])};break;case Ep:e.isOpen?s={highlightedIndex:Bi(e.highlightedIndex,1,i.items,i.isItemDisabled,!0)}:s={highlightedIndex:r.altKey&&e.selectedItem==null?-1:va(i.items,i.initialHighlightedIndex,i.defaultHighlightedIndex,i.isItemDisabled,i.itemToKey,e.selectedItem,e.highlightedIndex,1),isOpen:i.items.length>=0};break;case Sp:e.isOpen?r.altKey?s=Kc(i.items,i.itemToString,i.defaultIsOpen,i.defaultHighlightedIndex,e.highlightedIndex,!0):s={highlightedIndex:Bi(e.highlightedIndex,-1,i.items,i.isItemDisabled,!0)}:s={highlightedIndex:va(i.items,i.initialHighlightedIndex,i.defaultHighlightedIndex,i.isItemDisabled,i.itemToKey,e.selectedItem,e.highlightedIndex,-1),isOpen:i.items.length>=0};break;case Lp:s=Kc(i.items,i.itemToString,i.defaultIsOpen,i.defaultHighlightedIndex,e.highlightedIndex,!0);break;case Tp:s=cn({isOpen:!1,highlightedIndex:-1},!e.isOpen&&{selectedItem:null,inputValue:""});break;case Np:s={highlightedIndex:Bi(e.highlightedIndex,-10,i.items,i.isItemDisabled,!0)};break;case Ap:s={highlightedIndex:Bi(e.highlightedIndex,10,i.items,i.isItemDisabled,!0)};break;case Ip:s={highlightedIndex:ll(0,!1,i.items,i.isItemDisabled)};break;case Op:s={highlightedIndex:ll(i.items.length-1,!0,i.items,i.isItemDisabled)};break;case Xc:s=cn({isOpen:!1,highlightedIndex:-1},e.highlightedIndex>=0&&i.items.length&&r.selectItem&&{selectedItem:i.items[e.highlightedIndex],inputValue:i.itemToString(i.items[e.highlightedIndex])});break;case Rp:s={isOpen:!0,highlightedIndex:Vc(i.items,i.isItemDisabled,i.defaultHighlightedIndex),inputValue:r.inputValue};break;case Pp:s={isOpen:!e.isOpen,highlightedIndex:e.isOpen?-1:va(i.items,i.initialHighlightedIndex,i.defaultHighlightedIndex,i.isItemDisabled,i.itemToKey,e.selectedItem,e.highlightedIndex,0)};break;case Dp:s={selectedItem:r.selectedItem,inputValue:i.itemToString(r.selectedItem)};break;case jp:s={inputValue:r.inputValue};break;default:return M1(e,i,r,J1)}return cn({},e,s)}var bx=["onMouseLeave","refKey","ref","aria-label"],yx=["item","index","refKey","ref","onMouseMove","onMouseDown","onClick","onPress","disabled"],_x=["onClick","onPress","refKey","ref"],xx=["aria-label","onKeyDown","onChange","onInput","onBlur","onChangeText","onClick","refKey","ref"];tr.stateChangeTypes=J1;function tr(e){e===void 0&&(e={});var r=cn({},is,e),o=r.items,i=r.isItemDisabled,s=r.scrollIntoView,c=r.environment,u=r.getA11yStatusMessage,p=hx(gx,r,vx,P1),m=p[0],h=p[1],g=m.isOpen,y=m.highlightedIndex,_=m.selectedItem,S=m.inputValue,O=f.useRef(null),w=f.useRef({}),C=f.useRef(null),L=f.useRef(null),M=cd(),P=N1(r),I=f.useRef(),T=cp(m);fp(u,m,[g,y,_,S],c);var j=R1(s,y,g,O,w,P.getItemId);f.useEffect(function(){var H=zi(r.isOpen,r.initialIsOpen,r.defaultIsOpen,Lr.isOpen);H&&C.current&&C.current.focus()},[]),f.useEffect(function(){M||(I.current=o.length)});var Q=f.useCallback(function(){T.current.isOpen&&h({type:Xc,source:"outside"})},[h,T]),z=f.useMemo(function(){return[O,L,C]},[]),ne=L1(c,Q,z),q=pp();f.useEffect(function(){g||(w.current={})},[g]),f.useEffect(function(){var H;!g||!(c!=null&&c.document)||!((H=C.current)!=null&&H.focus)||c.document.activeElement!==C.current&&C.current.focus()},[g,c]);var W=f.useMemo(function(){return{ArrowDown:function(se){se.preventDefault(),h({type:Ep,altKey:se.altKey})},ArrowUp:function(se){se.preventDefault(),h({type:Sp,altKey:se.altKey})},Home:function(se){T.current.isOpen&&(se.preventDefault(),h({type:Ip}))},End:function(se){T.current.isOpen&&(se.preventDefault(),h({type:Op}))},Escape:function(se){var G=T.current;(G.isOpen||G.inputValue||G.selectedItem||G.highlightedIndex>-1)&&(se.preventDefault(),h({type:Tp}))},Enter:function(se){var G=T.current;!G.isOpen||se.which===229||(se.preventDefault(),h({type:Lp}))},PageUp:function(se){T.current.isOpen&&(se.preventDefault(),h({type:Np}))},PageDown:function(se){T.current.isOpen&&(se.preventDefault(),h({type:Ap}))}}},[h,T]),ie=f.useCallback(function(H){return cn({id:P.labelId,htmlFor:P.inputId},H)},[P]),F=f.useCallback(function(H,se){var G,X=H??{},me=X.onMouseLeave,le=X.refKey,_e=le===void 0?"ref":le,Te=X.ref,Pe=X["aria-label"],Se=ao(X,bx),nn=se??{};return nn.suppressRefError,cn((G={},G[_e]=ci(Te,function(qe){O.current=qe}),G.id=P.menuId,G.role="listbox",G["aria-label"]=Pe,G["aria-labelledby"]=Pe?void 0:""+P.labelId,G.onMouseLeave=Ct(me,function(){h({type:U1})}),G),Se)},[h,q,P]),V=f.useCallback(function(H){var se,G,X=H??{},me=X.item,le=X.index,_e=X.refKey,Te=_e===void 0?"ref":_e,Pe=X.ref,Se=X.onMouseMove,nn=X.onMouseDown,qe=X.onClick;X.onPress;var on=X.disabled,Xe=ao(X,yx);on!==void 0&&console.warn('Passing "disabled" as an argument to getItemProps is not supported anymore. Please use the isItemDisabled prop from useCombobox.');var dn=up(me,le,o,"Pass either item or index to getItemProps!"),Ie=dn[0],Me=dn[1],we=i(Ie,Me),je="onClick",Fe=qe,Ze=function(){ne.current.isTouchEnd||Me===T.current.highlightedIndex||(j(),h({type:V1,index:Me,disabled:we}))},un=function(){h({type:Mp,index:Me})},fn=function(Ae){return Ae.preventDefault()};return cn((se={},se[Te]=ci(Pe,function(Oe){Oe&&(w.current[P.getItemId(Me)]=Oe)}),se["aria-disabled"]=we,se["aria-selected"]=Me===y,se.id=P.getItemId(Me),se.role="option",se),!we&&(G={},G[je]=Ct(Fe,un),G),{onMouseMove:Ct(Se,Ze),onMouseDown:Ct(nn,fn)},Xe)},[h,P,o,i,y,ne,j,T]),pe=f.useCallback(function(H){var se,G=H??{},X=G.onClick;G.onPress;var me=G.refKey,le=me===void 0?"ref":me,_e=G.ref,Te=ao(G,_x),Pe=function(){h({type:K1})};return cn((se={},se[le]=ci(_e,function(Se){L.current=Se}),se["aria-controls"]=P.menuId,se["aria-expanded"]=g,se.id=P.toggleButtonId,se.tabIndex=-1,se),!Te.disabled&&cn({},{onClick:Ct(X,Pe)}),Te)},[h,g,P]),re=f.useCallback(function(H,se){var G,X=H??{},me=X["aria-label"],le=X.onKeyDown,_e=X.onChange,Te=X.onInput,Pe=X.onBlur;X.onChangeText;var Se=X.onClick,nn=X.refKey,qe=nn===void 0?"ref":nn,on=X.ref,Xe=ao(X,xx),dn=se??{};dn.suppressRefError;var Ie=function(Oe){var Ae=Uc(Oe);if(Ae&&Ae in W){var ln=Ae;W[ln](Oe)}},Me=function(Oe){h({type:Rp,inputValue:Oe.target.value})},we=function(Oe){if(c!=null&&c.document&&T.current.isOpen&&!ne.current.isMouseDown){var Ae=Oe.relatedTarget===null&&c.document.activeElement!==c.document.body;h({type:Xc,selectItem:!Ae})}},je=function(){h({type:Pp})},Fe="onChange",Ze={};if(!Xe.disabled){var un;Ze=(un={},un[Fe]=Ct(_e,Te,Me),un.onKeyDown=Ct(le,Ie),un.onBlur=Ct(Pe,we),un.onClick=Ct(Se,je),un)}return cn((G={},G[qe]=ci(on,function(fn){C.current=fn}),G["aria-activedescendant"]=g&&y>-1?P.getItemId(y):"",G["aria-autocomplete"]="list",G["aria-controls"]=P.menuId,G["aria-expanded"]=g,G["aria-labelledby"]=me?void 0:P.labelId,G["aria-label"]=me,G.autoComplete="off",G.id=P.inputId,G.role="combobox",G.value=S,G),Ze,Xe)},[h,P,c,W,g,y,S,ne,q,T]),te=f.useCallback(function(){h({type:G1})},[h]),A=f.useCallback(function(){h({type:X1})},[h]),$=f.useCallback(function(){h({type:q1})},[h]),Z=f.useCallback(function(H){h({type:Y1,highlightedIndex:H})},[h]),N=f.useCallback(function(H){h({type:Dp,selectedItem:H})},[h]),B=f.useCallback(function(H){h({type:Z1,inputValue:H})},[h]),J=f.useCallback(function(){h({type:Q1})},[h]);return{getItemProps:V,getLabelProps:ie,getMenuProps:F,getInputProps:re,getToggleButtonProps:pe,toggleMenu:te,openMenu:$,closeMenu:A,setHighlightedIndex:Z,setInputValue:B,selectItem:N,reset:J,highlightedIndex:y,isOpen:g,selectedItem:_,inputValue:S}}var Yc={activeIndex:-1,selectedItems:[]};function kx(e){var r=zi(e.activeIndex,e.initialActiveIndex,e.defaultActiveIndex,Yc.activeIndex),o=zi(e.selectedItems,e.initialSelectedItems,e.defaultSelectedItems,Yc.selectedItems);return{activeIndex:r,selectedItems:o}}function K0(e){if(e.shiftKey||e.metaKey||e.ctrlKey||e.altKey)return!1;var r=e.target;return!(r instanceof HTMLInputElement&&r.value!==""&&(r.selectionStart!==0||r.selectionEnd!==0))}function wx(e,r){return e.selectedItems===r.selectedItems&&e.activeIndex===r.activeIndex}os.stateReducer,os.itemToKey,os.environment,Ge.array,Ge.array,Ge.array,Ge.func,Ge.number,Ge.number,Ge.number,Ge.func,Ge.func,Ge.string,Ge.string;var Cx={itemToKey:is.itemToKey,stateReducer:is.stateReducer,environment:is.environment,keyNavigationNext:"ArrowRight",keyNavigationPrevious:"ArrowLeft"},Bp=0,zp=1,Fp=2,Wp=3,$p=4,Hp=5,Up=6,Vp=7,Kp=8,Gp=9,qp=10,Xp=11,Yp=12,Ex=Object.freeze({__proto__:null,DropdownClick:Vp,DropdownKeyDownBackspace:Up,DropdownKeyDownNavigationPrevious:Hp,FunctionAddSelectedItem:Kp,FunctionRemoveSelectedItem:Gp,FunctionReset:Yp,FunctionSetActiveIndex:Xp,FunctionSetSelectedItems:qp,SelectedItemClick:Bp,SelectedItemKeyDownBackspace:Fp,SelectedItemKeyDownDelete:zp,SelectedItemKeyDownNavigationNext:Wp,SelectedItemKeyDownNavigationPrevious:$p});function Sx(e,r){var o=r.type,i=r.index,s=r.selectedItem,c=r.props,u=e.activeIndex,p=e.selectedItems,m;switch(o){case Bp:m={activeIndex:i};break;case $p:m={activeIndex:u-1<0?0:u-1};break;case Wp:m={activeIndex:u+1>=p.length?-1:u+1};break;case Fp:case zp:{if(u<0)break;var h=u;p.length===1?h=-1:u===p.length-1&&(h=p.length-2),m=cn({selectedItems:[].concat(p.slice(0,u),p.slice(u+1))},{activeIndex:h});break}case Hp:m={activeIndex:p.length-1};break;case Up:m={selectedItems:p.slice(0,p.length-1)};break;case Kp:m={selectedItems:[].concat(p,[s])};break;case Vp:m={activeIndex:-1};break;case Gp:{var g=u,y=p.findIndex(function(O){return c.itemToKey(O)===c.itemToKey(s)});if(y<0)break;p.length===1?g=-1:y===p.length-1&&(g=p.length-2),m={selectedItems:[].concat(p.slice(0,y),p.slice(y+1)),activeIndex:g};break}case qp:{var _=r.selectedItems;m={selectedItems:_};break}case Xp:{var S=r.activeIndex;m={activeIndex:S};break}case Yp:m={activeIndex:Fo(c.defaultActiveIndex,Yc.activeIndex),selectedItems:Fo(c.defaultSelectedItems,Yc.selectedItems)};break;default:throw new Error("Reducer called without proper action type.")}return cn({},e,m)}var Tx=["refKey","ref","onClick","onKeyDown","selectedItem","index"],Ix=["refKey","ref","onKeyDown","onClick","preventKeyAction"];ua.stateChangeTypes=Ex;function ua(e){e===void 0&&(e={});var r=cn({},Cx,e),o=r.getA11yStatusMessage,i=r.environment,s=r.keyNavigationNext,c=r.keyNavigationPrevious,u=I1(Sx,r,kx,wx),p=u[0],m=u[1],h=p.activeIndex,g=p.selectedItems,y=cd(),_=f.useRef(null),S=f.useRef(null);S.current===null&&(S.current=new Map),fp(o,p,[h,g],i),f.useEffect(function(){if(!y)if(h===-1&&_.current)_.current.focus();else{var z;(z=S.current.get(h))==null||z.focus()}},[h]);var O=pp(),w=f.useMemo(function(){var z;return z={},z[c]=function(){m({type:$p})},z[s]=function(){m({type:Wp})},z.Delete=function(){m({type:zp})},z.Backspace=function(){m({type:Fp})},z},[m,s,c]),C=f.useMemo(function(){var z;return z={},z[c]=function(ne){K0(ne)&&m({type:Hp})},z.Backspace=function(q){K0(q)&&m({type:Up})},z},[m,c]),L=f.useCallback(function(z){var ne,q=z===void 0?{}:z,W=q.refKey,ie=W===void 0?"ref":W,F=q.ref,V=q.onClick,pe=q.onKeyDown,re=q.selectedItem,te=q.index,A=ao(q,Tx),$=up(re,te,g,"Pass either item or index to getSelectedItemProps!"),Z=$[1],N=Z>-1&&Z===h,B=function(){m({type:Bp,index:Z})},J=function(se){var G=Uc(se);G&&w[G]&&w[G](se)};return cn((ne={},ne[ie]=ci(F,function(H){H?S.current.set(Z,H):S.current.delete(Z)}),ne.tabIndex=N?0:-1,ne.onClick=Ct(V,B),ne.onKeyDown=Ct(pe,J),ne),A)},[m,g,h,w]),M=f.useCallback(function(z,ne){var q,W=z===void 0?{}:z,ie=W.refKey,F=ie===void 0?"ref":ie,V=W.ref,pe=W.onKeyDown,re=W.onClick,te=W.preventKeyAction,A=te===void 0?!1:te,$=ao(W,Ix),Z=ne===void 0?{}:ne;Z.suppressRefError;var N=function(H){var se=Uc(H);se&&C[se]&&C[se](H)},B=function(){m({type:Vp})};return cn((q={},q[F]=ci(V,function(J){J&&(_.current=J)}),q),!A&&{onKeyDown:Ct(pe,N),onClick:Ct(re,B)},$)},[m,C,O]),P=f.useCallback(function(z){m({type:Kp,selectedItem:z})},[m]),I=f.useCallback(function(z){m({type:Gp,selectedItem:z})},[m]),T=f.useCallback(function(z){m({type:qp,selectedItems:z})},[m]),j=f.useCallback(function(z){m({type:Xp,activeIndex:z})},[m]),Q=f.useCallback(function(){m({type:Yp})},[m]);return{getSelectedItemProps:L,getDropdownProps:M,addSelectedItem:P,removeSelectedItem:I,setSelectedItems:T,setActiveIndex:j,reset:Q,selectedItems:g,activeIndex:h}}var Ox=cn({},pg);Ox.useId;Ge.func;function G0(e,r,o){var i=3>=arguments.length||arguments[3]===void 0||arguments[3],s=arguments.length>4&&arguments[4]!==void 0?arguments[4]:[],c=0,u=o||function(m,h){return!h||m.label.toLowerCase().includes(h.toLowerCase())},p=function(m){return s.some((function(h){return h.value===m.value}))};return Array.isArray(e)&&e.some((function(m){return"options"in m}))?e.flatMap((function(m){var h=m.options.filter((function(g){var y=u(g,r||"");return!(!i&&p(g))&&y})).map((function(g){return g.index=c++,g}));return h.length>0?[Object.assign(Object.assign({},m),{options:h})]:[]})):[{label:void 0,options:e.filter((function(m){var h=u(m,r||"");return!(!i&&p(m))&&h})).map((function(m){return m.index=c++,m}))}]}function dd(e,r,o,i){var s=f.useState((function(){return G0(e,void 0,void 0,o,i)})),c=en(s,2),u=c[0],p=c[1],m=f.useState(""),h=en(m,2),g=h[0],y=h[1];return f.useEffect((function(){p(G0(e,g,r,o,i))}),[e,g,r,o,i]),{filteredOptions:u,filterOptions:function(_){y(_)},setFilteredOptions:p}}function Nx(e,r,o,i,s,c,u,p,m,h,g,y,_,S,O,w){var C=f.useState(s||null),L=en(C,2),M=L[0],P=L[1],I=f.useRef(null),T=c!==void 0?c:M,j=f.useMemo((function(){return T?[T]:[]}),[T]),Q=dd(e,_,S,j),z=Q.filteredOptions,ne=Q.filterOptions,q=f.useMemo((function(){return z.flatMap((function(te){return te.options}))}),[z]),W=tr({items:q,itemToString:function(te){var A;return(A=te==null?void 0:te.label)!==null&&A!==void 0?A:""},itemToKey:function(te){return(te==null?void 0:te.value)!==void 0?te.value+"":""},isItemDisabled:function(te){return!!te.disabled},initialInputValue:u||(w?T==null?void 0:T.label:void 0)||"",selectedItem:T,isOpen:r,initialIsOpen:o,id:O,onIsOpenChange:function(te){var A=te.isOpen;w&&!A&&ne(""),A?g==null||g():h==null||h()},onInputValueChange:f.useCallback((function(te){var A=te.inputValue;w&&te.type!==tr.stateChangeTypes.InputChange||ne(A||""),m==null||m(A)}),[m,ne,w]),onSelectedItemChange:f.useCallback((function(te){var A=te.selectedItem;c===void 0&&P(A||null),A?(y==null||y(A),p==null||p(A),ne("")):(p==null||p(null),ne(""))}),[c,y,ne,p]),onStateChange:f.useCallback((function(te){var A,$=te.type;!i||$!==tr.stateChangeTypes.ItemClick&&$!==tr.stateChangeTypes.InputKeyDownEnter||(A=I.current)===null||A===void 0||A.focus()}),[i]),stateReducer:function(te,A){var $=A.changes;switch(A.type){case tr.stateChangeTypes.InputKeyDownEnter:case tr.stateChangeTypes.ItemClick:case tr.stateChangeTypes.FunctionSelectItem:return Object.assign(Object.assign({},$),w?{isOpen:!i}:{inputValue:null,isOpen:!i});case tr.stateChangeTypes.InputBlur:case tr.stateChangeTypes.ControlledPropUpdatedSelectedItem:return w?$:Object.assign(Object.assign({},$),{inputValue:null});default:return $}}}),ie=W.isOpen,F=W.highlightedIndex,V=W.getInputProps,pe=W.reset,re=W.selectItem;return{isOpen:ie,inputValue:W.inputValue,highlightedIndex:F,selectedItem:T,getToggleButtonProps:W.getToggleButtonProps,getLabelProps:W.getLabelProps,getMenuProps:W.getMenuProps,getInputProps:function(te){return V(Object.assign(Object.assign({},te),{ref:I,onKeyDown:function(A){var $;if(($=te==null?void 0:te.onKeyDown)===null||$===void 0||$.call(te,A),A.key===" "&&!A.defaultPrevented&&ie&&F>=0){var Z=q[F];Z&&!Z.disabled&&(A.preventDefault(),re(Z))}}}))},getItemProps:W.getItemProps,reset:function(){c===void 0&&P(null),pe(),ne("")},filteredOptions:z,openMenu:W.openMenu,toggleMenu:W.toggleMenu,closeMenu:W.closeMenu}}var eb=f.createContext(void 0);function Ho(){var e=f.useContext(eb);if(e===void 0)throw Error("useDropdownContext must be used within a DropdownProvider");return e}var Ax={name:"matchWidth",fn:function(e){return Object.assign(e.elements.floating.style,{width:e.rects.reference.width+"px"}),{}}};function nb(e,r){var o={};for(var i in e)Object.prototype.hasOwnProperty.call(e,i)&&0>r.indexOf(i)&&(o[i]=e[i]);if(e!=null&&typeof Object.getOwnPropertySymbols=="function"){var s=0;for(i=Object.getOwnPropertySymbols(e);i.length>s;s++)0>r.indexOf(i[s])&&Object.prototype.propertyIsEnumerable.call(e,i[s])&&(o[i[s]]=e[i[s]])}return o}var vf={wrapper:"wrapper_8126d4bc8c",groupTitle:"groupTitle_aeac8c2e15",sticky:"sticky_ba07e308d6"};(function(e){var r="s_id-87eb930dd60f_4_2_2";if(typeof document<"u"){var o=document.head||document.getElementsByTagName("head")[0];if(o.querySelector("#"+r))return;var i=document.createElement("style");i.id=r,o.firstChild?o.insertBefore(i,o.firstChild):o.appendChild(i),i.appendChild(document.createTextNode(e))}else globalThis.injectedStyles&&(globalThis.injectedStyles[r]=e)})(`/* stylelint-disable */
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
}`);f.createContext({activeItemIndex:-1,updateFocusedItem:vn,registerItem:vn,size:"medium"});var Lx=f.createContext(void 0),Rx=function(){return f.useContext(Lx)};function Px(e){var r,o,i,s,c,u,p=Rx();return p?{id:(c=e.id)!==null&&c!==void 0?c:p.id,component:e.component!=="li"?e.component:p.component,size:e.size!=="medium"?e.size:p.size,highlighted:e.highlighted!==void 0?e.highlighted:p.highlighted,role:(u=e.role)!==null&&u!==void 0?u:p.role,itemProps:Object.assign({tabIndex:p.tabIndex},e.itemProps),refCallback:p.refCallback}:{id:e.id,component:(r=e.component)!==null&&r!==void 0?r:"li",size:(o=e.size)!==null&&o!==void 0?o:"medium",highlighted:(i=e.highlighted)!==null&&i!==void 0&&i,role:e.role,itemProps:(s=e.itemProps)!==null&&s!==void 0?s:{},refCallback:void 0}}var Bo={wrapper:"wrapper_a694e21114","focus-visible":"focus-visible_30c08358f0",highlighted:"highlighted_99a563793a",disabled:"disabled_56bbea76ca",readOnly:"readOnly_eb478fc9fa",selected:"selected_7323727cbd",small:"small_612c40452e",medium:"medium_629ebbfdc4",large:"large_9bb707fd03",avatar:"avatar_64f2f50885",icon:"icon_1951d5e6b8",indent:"indent_e8ece16edb",endElement:"endElement_e1b84404e0"};(function(e){var r="s_id-fb2c5ea2db1c_4_1_4";if(typeof document<"u"){var o=document.head||document.getElementsByTagName("head")[0];if(o.querySelector("#"+r))return;var i=document.createElement("style");i.id=r,o.firstChild?o.insertBefore(i,o.firstChild):o.appendChild(i),i.appendChild(document.createTextNode(e))}else globalThis.injectedStyles&&(globalThis.injectedStyles[r]=e)})(`/* stylelint-disable */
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
}`);function q0(e,r,o){switch(e.type){case"avatar":return x.createElement(_a,{className:Bo.avatar,src:e.value,withoutBorder:!0,square:e.square,type:"img",customSize:20,disabled:r});case"icon":return x.createElement(yt,{className:Bo.icon,icon:e.value,size:20});case"indent":return x.createElement("div",{className:Bo.indent});case"suffix":return x.createElement(Ht,{type:o,color:"secondary",style:{maxWidth:"112px"}},e.value);case"custom":return e.render()}}var Ff=f.forwardRef((function(e,r){var o=e.className,i=e.id,s=e.component,c=s===void 0?"li":s,u=e.size,p=u===void 0?"medium":u,m=e.selected,h=m!==void 0&&m,g=e.readOnly,y=g!==void 0&&g,_=e.highlighted,S=_!==void 0&&_,O=e.role,w=e.dir,C=w===void 0?"auto":w,L=e.itemRenderer,M=e.itemProps,P=M===void 0?{}:M,I=e.item,T=I===void 0?{}:I,j=f.useRef(null),Q=nt(r,j),z=Px({id:i,component:c,size:p,highlighted:S,role:O,itemProps:P});f.useEffect((function(){var Z;(Z=z.refCallback)===null||Z===void 0||Z.call(z,j.current)}),[z]);var ne=T.label,q=ne===void 0?"":ne,W=T.disabled,ie=W!==void 0&&W,F=T.startElement,V=T.endElement,pe=T.tooltipProps,re=pe===void 0?{}:pe,te=f.useMemo((function(){return oe(Bo.wrapper,fe(fe(fe(fe({},Bo.selected,h),Bo.disabled,ie),Bo.highlighted,z.highlighted),Bo.readOnly,y),mn(Bo,z.size),o)}),[h,ie,z.highlighted,y,z.size,o]),A=z.size==="small"?"text2":"text1",$=z.component;return x.createElement(so,Object.assign({},re,{content:re==null?void 0:re.content,position:C==="rtl"?"right":"left",containerSelector:"body"}),x.createElement($,Object.assign({id:z.id,ref:Q,className:te,role:z.role,"aria-selected":h,"aria-disabled":ie||void 0},z.itemProps),L?L(T):x.createElement(x.Fragment,null,F&&q0(F,ie,A),x.createElement(Ht,{type:A,color:"inherit",tooltipProps:{containerSelector:"body"}},q),V&&x.createElement("div",{className:Bo.endElement},q0(V,ie,A)))))})),Mx=f.forwardRef((function(e,r){var o=e.options,i=e.selectedItems,s=e.highlightedIndex,c=e.menuAriaLabel,u=e.getMenuProps,p=e.getItemProps,m=e.size,h=m===void 0?"medium":m,g=e.withGroupDivider,y=g!==void 0&&g,_=e.dir,S=_===void 0?"ltr":_,O=e.itemRenderer,w=e.menuRenderer,C=e.noOptionsMessage,L=C===void 0?"No results":C,M=e.stickyGroupTitle,P=M!==void 0&&M,I=e.renderOptions,T=I===void 0||I,j=e.onScroll,Q=e.maxMenuHeight,z=Q===void 0?300:Q,ne=h==="small"?"text2":"text1",q=T?o.every((function(W){var ie;return((ie=W.options)===null||ie===void 0?void 0:ie.length)===0}))?x.createElement("div",{role:"status"},typeof L=="string"?x.createElement(Mt,{justify:"center"},x.createElement(Ff,{component:"div",item:{label:L,value:""},size:h,readOnly:!0})):L):o.map((function(W,ie){var F;return x.createElement(x.Fragment,{key:(F=W.label)!==null&&F!==void 0?F:ie},W.label&&x.createElement("li",{className:oe(vf.groupTitle,fe({},vf.sticky,P))},x.createElement(Ht,{type:ne,color:"inherit"},W.label)),W.options.map((function(V,pe){var re,te=(re=p==null?void 0:p({item:V,index:V.index}))!==null&&re!==void 0?re:{},A=nb(te,["aria-selected"]),$=s!==void 0&&s===V.index&&!V.disabled,Z=(i==null?void 0:i.some((function(N){return(N==null?void 0:N.value)===V.value})))&&!V.disabled;return x.createElement(Ff,{itemProps:A,key:typeof V.value=="string"?V.value:pe,size:h,highlighted:$,selected:Z,itemRenderer:O,item:V,role:"option"})})),y&&o.length-1>ie&&x.createElement(lp,null))})):null;return x.createElement("ul",Object.assign({ref:r,dir:S,className:vf.wrapper},u==null?void 0:u({"aria-label":c}),{onScroll:j,style:{maxHeight:z}}),w&&T?w({children:q,filteredOptions:o,selectedItem:(i==null?void 0:i[0])||null,selectedItems:i||[]}):q)})),tb=function(){var e=Ho(),r=e.filteredOptions,o=e.getMenuProps,i=e.selectedItem,s=e.selectedItems,c=e.multi;return x.createElement(Mx,{size:e.size,options:r,selectedItems:(s==null?void 0:s.length)>0?s:i?[i]:[],highlightedIndex:e.highlightedIndex,menuAriaLabel:e.menuAriaLabel,getMenuProps:function(u){var p=(o==null?void 0:o(u))||{};return c?Object.assign(Object.assign({},p),{"aria-multiselectable":"true"}):p},getItemProps:e.getItemProps,withGroupDivider:e.withGroupDivider,stickyGroupTitle:e.stickyGroupTitle,dir:e.dir,itemRenderer:e.optionRenderer,noOptionsMessage:e.noOptionsMessage,renderOptions:!!e.boxMode||e.isOpen,onScroll:e.onScroll,maxMenuHeight:e.maxMenuHeight,menuRenderer:e.menuRenderer})},X0={menuVisible:"menuVisible_73164a77d4",menuHidden:"menuHidden_41ffac051e"};(function(e){var r="s_id-448dc11ee0f4_4_2_2";if(typeof document<"u"){var o=document.head||document.getElementsByTagName("head")[0];if(o.querySelector("#"+r))return;var i=document.createElement("style");i.id=r,o.firstChild?o.insertBefore(i,o.firstChild):o.appendChild(i),i.appendChild(document.createTextNode(e))}else globalThis.injectedStyles&&(globalThis.injectedStyles[r]=e)})(`.menuVisible_73164a77d4 {
  visibility: visible;
}

.menuHidden_41ffac051e {
  visibility: hidden;
}`);var Dx=function(){var e=Ho(),r=e.isOpen,o=e.menuWrapperClassName;return x.createElement(ps,{className:oe(fe(fe({},X0.menuVisible,r),X0.menuHidden,!r),o),style:r?void 0:{padding:0}},x.createElement(tb,null))},gt={triggerWrapper:"triggerWrapper_9a5631355f",small:"small_a9e5230655",placeholderText:"placeholderText_17a03cd166",medium:"medium_d1dc483c4f",large:"large_8ab9059ad4",inputWrapper:"inputWrapper_982ea8193c",multiSelected:"multiSelected_8a59a26b09",fullWidth:"fullWidth_fc98d9e942",hasSelected:"hasSelected_b002cf5c13",selectedItem:"selectedItem_bd48edcc18",faded:"faded_c4ead7d376",disabled:"disabled_ddcf1354e4",multiWrapper:"multiWrapper_db6affc3e9",multilineItem:"multilineItem_2600ef8b27",multilineChip:"multilineChip_f719c354e4",multilineChipRoot:"multilineChipRoot_cb4ce2c8be",actionsWrapper:"actionsWrapper_fcbacd6568",visuallyHidden:"visuallyHidden_2f51d91c8d"};(function(e){var r="s_id-91b51686c9f5_4_2_2";if(typeof document<"u"){var o=document.head||document.getElementsByTagName("head")[0];if(o.querySelector("#"+r))return;var i=document.createElement("style");i.id=r,o.firstChild?o.insertBefore(i,o.firstChild):o.appendChild(i),i.appendChild(document.createTextNode(e))}else globalThis.injectedStyles&&(globalThis.injectedStyles[r]=e)})(`/* stylelint-disable */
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
}`);var el=function(e){var r=e.inputSize,o=e.fullWidth,i=e.onKeyDown,s=e.inputRef,c=Ho(),u=c.inputValue,p=c.autoFocus,m=c.disabled,h=c.readOnly,g=c.placeholder,y=c.multi,_=c.selectedItem,S=c.selectedItems,O=S===void 0?[]:S,w=c.inputAriaLabel,C=c["aria-label"],L=c.searchable,M=c.size,P=c.label,I=c.isOpen,T=c.getDropdownProps,j=c.getLabelProps,Q=c.getInputProps,z=c.interactiveChips,ne=c.helperTextId,q=f.useRef(null),W=f.useMemo((function(){return y?(function(te){return te.map((function(A){return A.label||A.value||""})).filter(Boolean).join(", ")})(O):""}),[y,O]),ie=s??q,F=y?O.length>0:!!_,V=T?T({preventKeyAction:z?!(!u||0>=u.length):I}):{},pe=j().id+"-selected-value",re=[ne,W?pe:void 0].filter(Boolean).join(" ")||void 0;return x.createElement(x.Fragment,null,L?x.createElement(x.Fragment,null,x.createElement(d1,Object.assign({},Q(Object.assign({"aria-labelledby":P?j().id:void 0,"aria-label":w||(P?void 0:C),"aria-describedby":re,"aria-haspopup":"dialog",placeholder:F?"":g,ref:ie,onKeyDown:i},V)),{inputRole:"combobox",value:u||"",autoFocus:p,size:r||M,className:oe(gt.inputWrapper,fe(fe(fe(fe(fe({},gt.hasSelected,!y&&_&&!u),gt.small,r==="small"),gt.multi,y&&F),gt.multiSelected,y&&F&&r==="small"),gt.fullWidth,o)),disabled:m,readOnly:h})),W&&x.createElement("span",{id:pe,className:gt.visuallyHidden},W)):x.createElement(x.Fragment,null,!F&&g&&x.createElement(Ht,{color:"secondary",className:oe(gt.placeholderText,fe({},gt.disabled,!!m)),type:M==="small"?"text2":"text1"},g)))},jx={large:"medium",medium:"small",small:"xs"},rb=function(){var e=Ho(),r=e.isOpen,o=e.reset,i=e.contextOnClear,s=e.disabled,c=e.clearable,u=e.readOnly,p=e.selectedItems,m=p===void 0?[]:p,h=e.toggleMenu,g=e.getMenuProps,y=e.loading,_=e.clearAriaLabel,S=e.boxMode,O=e.label,w=e["aria-label"],C=e.inputAriaLabel,L=e.multi?(m==null?void 0:m.length)>0:!!e.selectedItem,M=jx[e.size]||"small",P=O?(0,e.getLabelProps)().id:void 0,I=O?void 0:w||C;return u?null:x.createElement("div",{onKeyDown:function(T){T.stopPropagation()}},x.createElement(Mt,{className:gt.actionsWrapper},y&&x.createElement(ed,{size:M==="xs"?16:M==="small"?20:24,color:"secondary"}),L&&c&&!s&&x.createElement(wt,{"data-testid":"dropdown-clear-button",icon:ms,onClick:function(T){T.stopPropagation(),i?i():o()},size:M,"aria-label":_,hideTooltip:!0}),!S&&x.createElement(wt,{icon:r?c1:op,size:M,disabled:s,"aria-controls":g().id,"aria-expanded":r,"aria-labelledby":P,"aria-label":I,hideTooltip:!0,tabIndex:-1,onClick:function(){h()}})))},Zp=function(){var e,r=Ho(),o=r.isFocused,i=r.selectedItem,s=r.searchable,c=r.size,u=r.valueRenderer,p=r.getToggleButtonProps,m=r.disabled,h=r.readOnly,g=r.error,y=r.label,_=r.getLabelProps,S=r["aria-label"],O=r.helperTextId,w=r.inlineSelectedValue,C=(w?!s:!r.inputValue)&&!!i;return x.createElement(Mt,{justify:"space-between",align:"center"},x.createElement("div",Object.assign({className:oe(gt.triggerWrapper,mn(gt,c))},s?{}:p({"aria-haspopup":"dialog","aria-labelledby":y?_().id:void 0,"aria-label":y?void 0:S,"aria-describedby":O,"aria-disabled":m?"true":void 0,"aria-invalid":g?"true":void 0,"aria-readonly":h?"true":void 0})),x.createElement(el,null),C&&x.createElement("div",{className:oe(gt.selectedItem,fe({},gt.faded,!w&&o&&s),mn(gt,c))},x.createElement(Ff,{component:"div",itemRenderer:u,size:c,readOnly:!0,item:Object.assign(Object.assign({},i),{disabled:m,startElement:((e=i.startElement)===null||e===void 0?void 0:e.type)==="indent"?void 0:i.startElement})}))),x.createElement(rb,null))};function Bx(e){var r=e.containerRef,o=e.gap,i=e.deductedSpaceRef,s=e.deductedWidth,c=s===void 0?0:s,u=e.itemRefs,p=e.minVisibleCount,m=p===void 0?0:p,h=f.useState(0),g=en(h,2),y=g[0],_=g[1],S=f.useState(!1),O=en(S,2),w=O[0],C=O[1],L=f.useRef([]),M=f.useRef(0),P=f.useRef(!1),I=f.useCallback((function(){var z=r==null?void 0:r.current;if(z&&u.length){for(var ne=z.offsetWidth,q=ne-M.current-(ne>0?c:0),W=0,ie=0,F=Math.min(u.length,L.current.length),V=0;F>V;V++){var pe=L.current[V],re=V>0?pe+o:pe;if(W+re>q)break;W+=re,ie++}_(Math.max(ie,Math.min(m,F)))}else _(u.length)}),[r,u,o,m,c]),T=f.useCallback((function(){M.current=i!=null&&i.current?i.current.getBoundingClientRect().width:0}),[i]),j=f.useCallback((function(){if(!r.current||!u.length)return _(u.length),void C(!0);T();var z=u.map((function(ne){return ne.current})).filter((function(ne){return ne!==null}));if(z.length===0)return _(0),L.current=[],void C(!0);L.current=z.map((function(ne){return ne.getBoundingClientRect().width})),I(),C(!0)}),[r,u,I,T]),Q=f.useCallback((function(){P.current||(P.current=!0,requestAnimationFrame((function(){try{j()}finally{P.current=!1}})))}),[j]);return lo((function(){if(r.current){var z=new ResizeObserver((function(){u.length>0?L.current.length?(T(),I()):Q():(_(0),L.current=[])}));return z.observe(r.current),i!=null&&i.current&&z.observe(i.current),function(){return z.disconnect()}}}),[r,i,T,I,Q,u]),lo((function(){u.length>0?(C(!1),j()):(_(0),L.current=[],C(!0))}),[u,j]),{visibleCount:y,hasMeasured:w}}var _o={containerWrapper:"containerWrapper_0937f0ae8b",singleChip:"singleChip_383bf21be4",measuring:"measuring_d9b8e0ca03",hiddenChip:"hiddenChip_b00d56136a",inputAndCounterWrapper:"inputAndCounterWrapper_23d83b2989",inputWrapper:"inputWrapper_429d66fc76",chipWrapperWithOverflow:"chipWrapperWithOverflow_9e8626bda2",visibleChip:"visibleChip_cb4ce2c8be",hiddenChipsDialog:"hiddenChipsDialog_131d9cd50c",dialogChip:"dialogChip_cb4ce2c8be"};(function(e){var r="s_id-a777ca35d111_4_2_2";if(typeof document<"u"){var o=document.head||document.getElementsByTagName("head")[0];if(o.querySelector("#"+r))return;var i=document.createElement("style");i.id=r,o.firstChild?o.insertBefore(i,o.firstChild):o.appendChild(i),i.appendChild(document.createTextNode(e))}else globalThis.injectedStyles&&(globalThis.injectedStyles[r]=e)})(`.containerWrapper_0937f0ae8b {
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
}`);var Wf=function(e){var r=e.item,o=e.onDelete,i=e.disabled,s=e.readOnly,c=e.className,u=(function(p){var m,h,g,y,_,S,O,w={};if(p!=null&&p.startElement)switch((m=p==null?void 0:p.startElement)===null||m===void 0?void 0:m.type){case"icon":w.leftIcon=(h=p==null?void 0:p.startElement)===null||h===void 0?void 0:h.value;break;case"avatar":w.leftAvatar=(g=p==null?void 0:p.startElement)===null||g===void 0?void 0:g.value;break;case"custom":w.leftRenderer=(y=p==null?void 0:p.startElement)===null||y===void 0?void 0:y.render()}if(p!=null&&p.endElement)switch((_=p==null?void 0:p.endElement)===null||_===void 0?void 0:_.type){case"icon":w.rightIcon=(S=p==null?void 0:p.endElement)===null||S===void 0?void 0:S.value;break;case"custom":w.rightRenderer=(O=p==null?void 0:p.endElement)===null||O===void 0?void 0:O.render()}return w})(r);return x.createElement(da,Object.assign({label:r.label,closeButtonAriaLabel:"Remove "+r.label,onDelete:o,disabled:i,readOnly:s||r.removable===!1,noMargin:!0,className:c,color:r.chipColor||"primary"},u))};function Y0(e){var r=e.selectedItems,o=e.onRemove,i=e.renderInput,s=e.disabled,c=e.readOnly,u=e.minVisibleCount,p=u===void 0?0:u,m=e.getChipContainerProps,h=e.badgeRef,g=f.useRef(null),y=f.useRef(null),_=f.useRef(null),S=f.useRef(null),O=nt(h,S),w=f.useCallback((function(){requestAnimationFrame((function(){var q,W=(q=_.current)===null||q===void 0?void 0:q.querySelector("button, [href], input, [tabindex]:not([tabindex='-1'])");W==null||W.focus()}))}),[]),C=f.useCallback((function(q,W){W==="esckey"&&requestAnimationFrame((function(){var ie,F,V=(ie=S.current)!==null&&ie!==void 0?ie:(F=y.current)===null||F===void 0?void 0:F.querySelector('[data-testid="dropdown-overflow-counter"]');V==null||V.focus()}))}),[]),L=f.useMemo((function(){return r.map((function(){return f.createRef()}))}),[r]),M=Bx({containerRef:g,itemRefs:L,gap:4,deductedSpaceRef:y,deductedWidth:i?48:0,minVisibleCount:r.length===1?1:p}),P=M.visibleCount,I=M.hasMeasured,T=f.useMemo((function(){var q=r.length>P?r.slice(P):[];return{hiddenItems:q,hiddenCount:q.length}}),[r,P]),j=T.hiddenItems,Q=T.hiddenCount,z=f.useMemo((function(){return function(){return x.createElement(ps,null,x.createElement(Mt,{direction:"column",gap:"xs",align:"start",ref:_,className:_o.hiddenChipsDialog},j.map((function(q){return x.createElement(Wf,{key:"dropdown-chip-dialog-"+q.value,item:q,onDelete:function(){return o(q)},className:_o.dialogChip,disabled:s,readOnly:c})}))))}}),[j,o,s,c]),ne=f.useMemo((function(){return r.map((function(q,W){var ie=P>W,F=ie&&m?m(q,W):{},V=F.ref,pe=nb(F,["ref"]);return x.createElement("div",Object.assign({key:"dropdown-chip-visible-"+q.value,ref:function(re){L[W].current=re,typeof V=="function"&&V(re)},className:oe(fe(fe({},_o.chipWrapperWithOverflow,p!==void 0),_o.hiddenChip,!ie)),"aria-hidden":!ie,"data-testid":"dropdown-chip-"+q.value},pe),x.createElement(Wf,{item:q,onDelete:function(){return o(q)},disabled:s,readOnly:c,className:_o.visibleChip}))}))}),[r,P,o,L,s,c,p,m]);return r!=null&&r.length?x.createElement(Mt,{align:"center",wrap:!1,gap:"xs",ref:g,role:"group","aria-label":"selected items",className:oe(_o.containerWrapper,fe(fe({},_o.singleChip,r.length===1),_o.measuring,!I))},ne,x.createElement(Mt,{gap:"xs",className:_o.inputAndCounterWrapper},Q>0&&x.createElement("div",{ref:y,onClick:function(q){q.stopPropagation()},onKeyDown:function(q){var W,ie;q.stopPropagation(),q.key==="ArrowLeft"&&(q.preventDefault(),(ie=(W=L[P-1])===null||W===void 0?void 0:W.current)===null||ie===void 0||ie.focus())},onMouseDown:function(q){q.stopPropagation()}},x.createElement(fs,{content:z,showTrigger:["click","enter"],hideTrigger:["clickoutside"],position:"bottom",moveBy:{main:4},hideWhenReferenceHidden:!0,addKeyboardHideShowTriggersByDefault:!0,onDialogDidShow:w,onDialogDidHide:C},x.createElement(da,{ref:O,label:"+ "+Q,readOnly:!0,noMargin:!0,"aria-label":"+".concat(Q,". ").concat(r.length-Q," items are visible out of ").concat(r.length),"data-testid":"dropdown-overflow-counter",className:_o.overflowCounter,onClick:function(){},onMouseDown:function(q){q.preventDefault()}}))),i&&x.createElement("div",{className:_o.inputWrapper},i()))):null}var Qp=function(){var e=Ho(),r=e.selectedItems,o=r===void 0?[]:r,i=e.contextOnOptionRemove,s=e.getSelectedItemProps,c=e.multiline,u=e.disabled,p=e.readOnly,m=e.error,h=e.size,g=e.searchable,y=e.getToggleButtonProps,_=e.label,S=e.getLabelProps,O=e["aria-label"],w=e.minVisibleCount,C=e.interactiveChips,L=e.helperTextId,M=o.length>0,P=f.useRef(null);return x.createElement(Mt,{justify:"space-between",align:"center"},x.createElement("div",Object.assign({className:oe(gt.triggerWrapper,mn(gt,h))},g?{}:y({"aria-haspopup":"dialog","aria-labelledby":_?S().id:void 0,"aria-label":_?void 0:O,"aria-describedby":L,"aria-disabled":u?"true":void 0,"aria-invalid":m?"true":void 0,"aria-readonly":p?"true":void 0})),C&&g&&!p?o.length===0?x.createElement(el,null):x.createElement("div",{className:gt.multiWrapper,onKeyDown:function(I){I.key==="ArrowLeft"&&I.target instanceof HTMLInputElement&&!I.target.value&&P.current&&P.current.focus()}},x.createElement(Y0,{disabled:u,readOnly:p,selectedItems:o,onRemove:function(I){return i==null?void 0:i(I)},renderInput:function(){return x.createElement(el,{inputSize:"small",fullWidth:!0})},getChipContainerProps:function(I,T){var j;return(j=s==null?void 0:s({selectedItem:I,index:T}))!==null&&j!==void 0?j:{}},badgeRef:P,minVisibleCount:w})):M?x.createElement("div",{className:gt.multiWrapper},c?x.createElement(Mt,{gap:"xs",wrap:!0},o.map((function(I,T){var j,Q;return x.createElement(Mt,{key:((Q=(j=I.id)!==null&&j!==void 0?j:I.value)!==null&&Q!==void 0?Q:T)+"",className:gt.multilineItem},x.createElement("div",{className:gt.multilineChip},x.createElement(Wf,{item:I,onDelete:function(){i==null||i(I)},readOnly:p,disabled:u,className:gt.multilineChipRoot})),T===o.length-1&&x.createElement(el,{inputSize:"small"}))}))):x.createElement(Y0,{disabled:u,readOnly:p,selectedItems:o,onRemove:function(I){i==null||i(I)},renderInput:g?function(){return x.createElement(el,{inputSize:"small",fullWidth:!0})}:void 0,minVisibleCount:w})):x.createElement(el,null)),x.createElement(rb,null))},zx=function(){var e=Ho(),r=e.multi;return x.createElement(fs,{open:!0,useDerivedStateFromProps:!0,positioningActive:e.isOpen,position:"bottom-start",moveBy:{main:4,secondary:0},observeContentResize:!0,showTrigger:[],hideTrigger:[],middleware:[Ax],content:x.createElement(Dx,null),referenceWrapperElement:"div"},x.createElement(r?Qp:Zp,null))},Za={boxModeContainer:"boxModeContainer_ab37721680",inputContainer:"inputContainer_e11e25532b",disabled:"disabled_1968ab9109",readOnly:"readOnly_15a3d029c6",error:"error_5dd54b6fcf",menuContainer:"menuContainer_519bc92cac"};(function(e){var r="s_id-f92aa28952f8_4_2_2";if(typeof document<"u"){var o=document.head||document.getElementsByTagName("head")[0];if(o.querySelector("#"+r))return;var i=document.createElement("style");i.id=r,o.firstChild?o.insertBefore(i,o.firstChild):o.appendChild(i),i.appendChild(document.createTextNode(e))}else globalThis.injectedStyles&&(globalThis.injectedStyles[r]=e)})(`.boxModeContainer_ab37721680 {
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
}`);var Fx=function(){var e=Ho(),r=e.multi,o=e.disabled,i=e.readOnly,s=e.error,c=e.menuWrapperClassName;return e.searchable?x.createElement(Mt,{direction:"column",gap:"xs",className:oe(Za.boxModeContainer)},x.createElement("div",{className:oe(Za.inputContainer,fe(fe(fe({},Za.disabled,o),Za.readOnly,i),Za.error,s))},x.createElement(r?Qp:Zp,null)),x.createElement("div",{className:oe(Za.menuContainer,c)},x.createElement(tb,null))):null},li={outerWrapper:"outerWrapper_519bc92cac",wrapper:"wrapper_c552e9faff",active:"active_99df3440f0",disabled:"disabled_c2a0e642f3",readOnly:"readOnly_61011cfea1",error:"error_5dd54b6fcf",boxMode:"boxMode_7a0c11770a",borderless:"borderless_ac13f183f9",helperText:"helperText_ae07e2efc3"};(function(e){var r="s_id-8dd14e35d33c_4_2_2";if(typeof document<"u"){var o=document.head||document.getElementsByTagName("head")[0];if(o.querySelector("#"+r))return;var i=document.createElement("style");i.id=r,o.firstChild?o.insertBefore(i,o.firstChild):o.appendChild(i),i.appendChild(document.createTextNode(e))}else globalThis.injectedStyles&&(globalThis.injectedStyles[r]=e)})(`.outerWrapper_519bc92cac {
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
}`);var Wx=function(e){var r=e.dropdownRef,o=e.children,i=Ho(),s=i.label,c=i.required,u=i.getLabelProps,p=i.className,m=i.id,h=i["aria-label"],g=i["data-testid"],y=i.readOnly,_=i.error,S=i.isFocused,O=i.isOpen,w=i.helperText,C=i.helperTextId,L=i.dir,M=i.tooltipProps,P=i.boxMode,I=i.borderless,T=i.lazyRootProps,j=x.createElement("div",{ref:r,className:oe(li.wrapper,fe(fe(fe(fe(fe(fe({},li.disabled,i.disabled),li.readOnly,y),li.error,_),li.active,S||O),li.boxMode,P),li.borderless,I),p),id:m,"aria-label":h,"data-testid":g||Je(Ye.DROPDOWN,m),"data-vibe":zn.DROPDOWN},o);return x.createElement("div",Object.assign({dir:L,className:li.outerWrapper},T),s&&x.createElement(a1,Object.assign({labelText:s,required:c},u())),x.createElement(so,Object.assign({},M,{content:M==null?void 0:M.content}),j),w&&x.createElement(Ht,{id:C,color:_?"negative":"secondary",className:li.helperText},w))},$x=function(){var e=Ho().multi;return x.createElement("div",{className:""},x.createElement(e?Qp:Zp,null))},vs=function(e){var r=e.contextValue,o=e.dropdownRef,i=e.isStatic,s=r.helperText&&r.id?r.id+"-helper-text":void 0;return x.createElement(eb.Provider,{value:Object.assign(Object.assign({},r),{helperTextId:s})},x.createElement(Wx,{dropdownRef:o},x.createElement(r.boxMode?Fx:i?$x:zx,null)))},Hx=function(e){var r=e.options,o=e.isMenuOpen,i=e.autoFocus,s=e.closeMenuOnSelect,c=s===void 0||s,u=e.defaultValue,p=e.value,m=e.inputValue,h=e.onChange,g=e.onInputChange,y=e.onMenuClose,_=e.onMenuOpen,S=e.onOptionSelect,O=e.filterOption,w=e.showSelectedOptions,C=w===void 0||w,L=e.clearable,M=L===void 0||L,P=e.searchable,I=P===void 0||P,T=e.multi,j=T!==void 0&&T,Q=e.dropdownRef,z=e.onFocus,ne=e.onBlur,q=e.onKeyDown,W=e.onClear,ie=e.loading,F=ie!==void 0&&ie,V=e.size,pe=V===void 0?"medium":V,re=e.id,te=e.readOnly,A=e.disabled,$=e.boxMode,Z=$!==void 0&&$,N=e.inlineSelectedValue,B=N!==void 0&&N,J=f.useState(!1),H=en(J,2),se=H[0],G=H[1],X=Nx(r,Z?void 0:o,i,c,u,p,m,h,g,y,_,(function(we){S==null||S(we),we&&G(!1)}),O,C,re,B),me=X.isOpen,le=X.inputValue,_e=X.highlightedIndex,Te=X.getToggleButtonProps,Pe=X.getLabelProps,Se=X.getMenuProps,nn=X.getItemProps,qe=X.getInputProps,on=X.reset,Xe=X.filteredOptions,dn=X.selectedItem,Ie=X.toggleMenu,Me=Object.assign(Object.assign({},e),{isOpen:!!Z||me,inputValue:le??null,highlightedIndex:_e,selectedItem:dn,selectedItems:[],filteredOptions:Xe,getToggleButtonProps:Te,getLabelProps:Pe,getMenuProps:Se,getItemProps:nn,getInputProps:function(we){return qe(Object.assign(Object.assign({},we||{}),{disabled:te||A,onFocus:function(je){var Fe;G(!0),z==null||z(je),(Fe=we==null?void 0:we.onFocus)===null||Fe===void 0||Fe.call(we,je)},onBlur:function(je){var Fe;G(!1),ne==null||ne(je),(Fe=we==null?void 0:we.onBlur)===null||Fe===void 0||Fe.call(we,je)},onKeyDown:function(je){var Fe;q==null||q(je),(Fe=we==null?void 0:we.onKeyDown)===null||Fe===void 0||Fe.call(we,je)}}))},reset:on,contextOnClear:function(){on(),W==null||W()},contextOnOptionRemove:function(){},addSelectedItem:void 0,removeSelectedItem:void 0,isFocused:se,clearable:M,searchable:I,multi:j,closeMenuOnSelect:c,size:pe,toggleMenu:Ie,loading:F});return x.createElement(vs,{contextValue:Me,dropdownRef:Q})};function Ux(e,r,o,i,s,c,u,p,m,h,g,y,_,S,O,w,C){var L=u!==void 0?u:r,M=dd(e,S,O,L),P=M.filteredOptions,I=M.filterOptions,T=f.useMemo((function(){return P.flatMap((function(G){return G.options}))}),[P]),j=ua({selectedItems:L,initialSelectedItems:c,stateReducer:function(G,X){var me=X.type,le=X.changes;if(me===ua.stateChangeTypes.SelectedItemKeyDownBackspace||me===ua.stateChangeTypes.SelectedItemKeyDownDelete){var _e=G.selectedItems.find((function(Te){return!(le.selectedItems||[]).some((function(Pe){return Pe.value===Te.value}))}));if((_e==null?void 0:_e.removable)===!1)return Object.assign(Object.assign({},le),{selectedItems:G.selectedItems})}return le},onSelectedItemsChange:function(G){var X=G.selectedItems;u===void 0&&o(X||[]),m==null||m(X||[])},onStateChange:function(G){var X=G.type,me=G.selectedItems;if((X===ua.stateChangeTypes.SelectedItemKeyDownBackspace||X===ua.stateChangeTypes.SelectedItemKeyDownDelete)&&me){var le=L.find((function(_e){return!me.some((function(Te){return Te.value===_e.value}))}));le&&(C==null||C(le))}}}),Q=j.getSelectedItemProps,z=j.getDropdownProps,ne=j.addSelectedItem,q=j.removeSelectedItem,W=tr({items:T,itemToString:function(G){var X;return(X=G==null?void 0:G.label)!==null&&X!==void 0?X:""},itemToKey:function(G){return(G==null?void 0:G.value)!==void 0?G.value+"":""},isItemDisabled:function(G){return!!G.disabled},isOpen:i,initialIsOpen:s,initialInputValue:p??"",id:w,onIsOpenChange:function(G){var X=G.isOpen;I(""),X?y==null||y():g==null||g()},onInputValueChange:f.useCallback((function(G){var X=G.inputValue;G.type===tr.stateChangeTypes.InputChange&&I(X||""),h==null||h(X)}),[h,I]),onSelectedItemChange:function(G){var X=G.selectedItem;if(X){var me=L.find((function(le){return le.value===X.value}));if(me){if(me.removable===!1)return;q(me),C==null||C(me)}else ne(X);_==null||_(X),I("")}},stateReducer:function(G,X){var me,le,_e=X.changes;switch(X.type){case tr.stateChangeTypes.InputKeyDownEnter:case tr.stateChangeTypes.ItemClick:case tr.stateChangeTypes.FunctionSelectItem:return Object.assign(Object.assign({},_e),{inputValue:null,isOpen:!0,highlightedIndex:(le=(me=_e.selectedItem)===null||me===void 0?void 0:me.index)!==null&&le!==void 0?le:0});case tr.stateChangeTypes.InputBlur:case tr.stateChangeTypes.ControlledPropUpdatedSelectedItem:return Object.assign(Object.assign({},_e),{inputValue:null});default:return!_e.isOpen&&G.isOpen?Object.assign(Object.assign({},_e),{inputValue:null}):_e}}}),ie=W.isOpen,F=W.inputValue,V=W.highlightedIndex,pe=W.getToggleButtonProps,re=W.getLabelProps,te=W.getMenuProps,A=W.getInputProps,$=W.getItemProps,Z=W.reset,N=W.openMenu,B=W.toggleMenu,J=W.closeMenu,H=W.selectItem,se=f.useCallback((function(){var G=arguments.length>0&&arguments[0]!==void 0?arguments[0]:[];u===void 0&&o(G),Z(),m==null||m(G)}),[u,o,Z,m]);return{isOpen:ie,inputValue:F,highlightedIndex:V,selectedItems:L,getSelectedItemProps:Q,getDropdownProps:z,addSelectedItem:ne,getToggleButtonProps:pe,getLabelProps:re,getMenuProps:te,getInputProps:function(G){return A(Object.assign(Object.assign({},G),{onKeyDown:function(X){var me;if((me=G==null?void 0:G.onKeyDown)===null||me===void 0||me.call(G,X),X.key===" "&&!X.defaultPrevented&&ie&&V>=0){var le=T[V];le&&!le.disabled&&(X.preventDefault(),H(le))}}}))},getItemProps:$,reset:se,removeSelectedItem:q,filteredOptions:P,openMenu:N,toggleMenu:B,closeMenu:J}}var Vx=function(e){var r=e.options,o=e.isMenuOpen,i=e.autoFocus,s=e.defaultValue,c=e.value,u=e.inputValue,p=e.onChange,m=e.onInputChange,h=e.onMenuClose,g=e.onMenuOpen,y=e.onOptionSelect,_=e.filterOption,S=e.showSelectedOptions,O=S===void 0||S,w=e.clearable,C=w===void 0||w,L=e.searchable,M=L===void 0||L,P=e.multi,I=P===void 0||P,T=e.closeMenuOnSelect,j=T===void 0||T,Q=e.dropdownRef,z=e.onFocus,ne=e.onBlur,q=e.onKeyDown,W=e.onClear,ie=e.onOptionRemove,F=e.loading,V=F!==void 0&&F,pe=e.size,re=pe===void 0?"medium":pe,te=e.id,A=e.boxMode,$=A!==void 0&&A,Z=e.interactiveChips,N=f.useState(Array.isArray(s)?s:[]),B=en(N,2),J=B[0],H=B[1],se=f.useState(!1),G=en(se,2),X=G[0],me=G[1],le=Ux(r,J,H,$?void 0:o,i,s,c,u,p,m,h,g,y,_,O,te,ie),_e=le.isOpen,Te=le.inputValue,Pe=le.highlightedIndex,Se=le.getToggleButtonProps,nn=le.getLabelProps,qe=le.getMenuProps,on=le.getItemProps,Xe=le.getInputProps,dn=le.reset,Ie=le.toggleMenu,Me=le.filteredOptions,we=le.selectedItems,je=le.addSelectedItem,Fe=le.removeSelectedItem,Ze=le.getDropdownProps,un=le.getSelectedItemProps,fn=Object.assign(Object.assign({},e),{isOpen:!!$||_e,inputValue:Te??null,highlightedIndex:Pe,selectedItems:we||[],filteredOptions:Me,getToggleButtonProps:Se,getLabelProps:nn,getMenuProps:qe,getItemProps:on,getInputProps:function(Oe){return Xe(Object.assign(Object.assign({},Oe||{}),{disabled:e.readOnly||e.disabled,onFocus:function(Ae){var ln;me(!0),z==null||z(Ae),(ln=Oe==null?void 0:Oe.onFocus)===null||ln===void 0||ln.call(Oe,Ae)},onBlur:function(Ae){var ln;me(!1),ne==null||ne(Ae),(ln=Oe==null?void 0:Oe.onBlur)===null||ln===void 0||ln.call(Oe,Ae)},onKeyDown:function(Ae){var ln;q==null||q(Ae),(ln=Oe==null?void 0:Oe.onKeyDown)===null||ln===void 0||ln.call(Oe,Ae)}}))},reset:dn,contextOnClear:function(){var Oe=(c??J).filter((function(Ae){return Ae.removable===!1}));dn(Oe),W==null||W()},contextOnOptionRemove:function(Oe){Oe.removable!==!1&&(Fe&&Fe(Oe),ie==null||ie(Oe))},addSelectedItem:je,removeSelectedItem:Fe,getSelectedItemProps:un,isFocused:X,clearable:C,searchable:M,multi:I,closeMenuOnSelect:j,size:re,getDropdownProps:Ze,toggleMenu:Ie,loading:V,interactiveChips:Z});return x.createElement(vs,{contextValue:fn,dropdownRef:Q})};function Kx(e,r,o,i,s,c,u,p,m,h,g,y){var _=f.useState(i||null),S=en(_,2),O=S[1],w=s!==void 0?s:S[0],C=f.useMemo((function(){return w?[w]:[]}),[w]),L=dd(e,g,h,C).filteredOptions,M=f.useMemo((function(){return L.flatMap((function(T){return T.options}))}),[L]),P=as({items:M,itemToString:function(T){var j;return(j=T==null?void 0:T.label)!==null&&j!==void 0?j:""},itemToKey:function(T){return(T==null?void 0:T.value)!==void 0?T.value+"":""},isItemDisabled:function(T){return!!T.disabled},isOpen:o,initialIsOpen:r,selectedItem:w,id:y,onSelectedItemChange:function(T){var j=T.selectedItem;s===void 0&&O(j||null),j&&(m==null||m(j)),c==null||c(j||null)},onIsOpenChange:function(T){T.isOpen?u==null||u():p==null||p()}}),I=P.reset;return{isOpen:P.isOpen,inputValue:"",highlightedIndex:P.highlightedIndex,selectedItem:w,getToggleButtonProps:P.getToggleButtonProps,getLabelProps:P.getLabelProps,getMenuProps:P.getMenuProps,getInputProps:function(){return{}},getItemProps:P.getItemProps,reset:function(){s===void 0&&O(null),I(),c==null||c(null)},filteredOptions:L,openMenu:P.openMenu,toggleMenu:P.toggleMenu,closeMenu:P.closeMenu}}var Gx=function(e){var r=e.options,o=e.autoFocus,i=e.isMenuOpen,s=e.defaultValue,c=e.value,u=e.onChange,p=e.onMenuOpen,m=e.onMenuClose,h=e.onOptionSelect,g=e.showSelectedOptions,y=g===void 0||g,_=e.filterOption,S=e.clearable,O=S===void 0||S,w=e.searchable,C=w!==void 0&&w,L=e.multi,M=L!==void 0&&L,P=e.dropdownRef,I=e.onClear,T=e.onFocus,j=e.onBlur,Q=e.loading,z=Q!==void 0&&Q,ne=e.size,q=ne===void 0?"medium":ne,W=e.id,ie=f.useState(!1),F=en(ie,2),V=F[0],pe=F[1],re=Kx(r,o,i,s,c,u,p,m,h,y,_,W),te=re.isOpen,A=re.highlightedIndex,$=re.getToggleButtonProps,Z=re.getLabelProps,N=re.getMenuProps,B=re.getItemProps,J=re.reset,H=re.toggleMenu,se=re.filteredOptions,G=re.selectedItem,X=Object.assign(Object.assign({},e),{isOpen:te,highlightedIndex:A,selectedItem:G,filteredOptions:se,getToggleButtonProps:function(me){return $(Object.assign(Object.assign({},me||{}),{disabled:e.readOnly||e.disabled,onFocus:function(le){pe(!0),T==null||T(le)},onBlur:function(le){pe(!1),j==null||j(le)}}))},getLabelProps:Z,getMenuProps:N,getItemProps:B,reset:J,inputValue:null,selectedItems:[],addSelectedItem:void 0,removeSelectedItem:void 0,contextOnClear:function(){J(),I==null||I()},contextOnOptionRemove:function(){},clearable:O,searchable:C,multi:M,autoFocus:o,onClear:I,size:q,toggleMenu:H,isFocused:V,loading:z});return x.createElement(vs,{contextValue:X,dropdownRef:P})};function qx(e,r,o,i,s,c,u,p,m,h,g,y,_,S){var O=u!==void 0?u:r,w=dd(e,_,y,O).filteredOptions,C=f.useMemo((function(){return w.flatMap((function(A){return A.options}))}),[w]),L=ua({selectedItems:O,initialSelectedItems:c,onSelectedItemsChange:function(A){var $=A.selectedItems;u===void 0&&o($||[]),p==null||p($||[])}}),M=L.getSelectedItemProps,P=L.addSelectedItem,I=L.removeSelectedItem,T=L.getDropdownProps,j=as({items:C,itemToString:function(A){var $;return($=A==null?void 0:A.label)!==null&&$!==void 0?$:""},itemToKey:function(A){return(A==null?void 0:A.value)!==void 0?A.value+"":""},isItemDisabled:function(A){return!!A.disabled},selectedItem:null,isOpen:i,initialIsOpen:s,id:S,onSelectedItemChange:function(A){var $=A.selectedItem;if($){var Z=O.find((function(N){return N.value===$.value}));if(Z){if(Z.removable===!1)return;I(Z)}else P($);g==null||g($)}},stateReducer:function(A,$){var Z,N,B=$.changes;switch($.type){case as.stateChangeTypes.ToggleButtonKeyDownSpaceButton:case as.stateChangeTypes.ItemClick:return Object.assign(Object.assign({},B),{isOpen:!0,highlightedIndex:(N=(Z=B.selectedItem)===null||Z===void 0?void 0:Z.index)!==null&&N!==void 0?N:0});default:return B}},onIsOpenChange:function(A){A.isOpen?m==null||m():h==null||h()}}),Q=j.isOpen,z=j.highlightedIndex,ne=j.getToggleButtonProps,q=j.getLabelProps,W=j.getMenuProps,ie=j.getItemProps,F=j.reset,V=j.openMenu,pe=j.toggleMenu,re=j.closeMenu,te=f.useCallback((function(){var A=arguments.length>0&&arguments[0]!==void 0?arguments[0]:[];u===void 0&&o(A),F(),p==null||p(A)}),[u,o,F,p]);return{isOpen:Q,inputValue:"",highlightedIndex:z,selectedItems:O,getSelectedItemProps:M,addSelectedItem:P,removeSelectedItem:I,getToggleButtonProps:ne,getLabelProps:q,getMenuProps:W,getInputProps:function(){return{}},getItemProps:ie,reset:te,filteredOptions:w,openMenu:V,toggleMenu:pe,closeMenu:re,getDropdownProps:T}}var Xx=function(e){var r=e.options,o=e.isMenuOpen,i=e.autoFocus,s=e.defaultValue,c=e.value,u=e.onChange,p=e.onMenuOpen,m=e.onMenuClose,h=e.onOptionSelect,g=e.clearable,y=g===void 0||g,_=e.showSelectedOptions,S=_===void 0||_,O=e.filterOption,w=e.dropdownRef,C=e.onClear,L=e.onOptionRemove,M=e.onFocus,P=e.onBlur,I=e.loading,T=I!==void 0&&I,j=e.size,Q=j===void 0?"medium":j,z=e.id,ne=f.useState(Array.isArray(s)?s:[]),q=en(ne,2),W=q[0],ie=q[1],F=f.useState(!1),V=en(F,2),pe=V[0],re=V[1],te=qx(r,W,ie,o,i,s,c,u,p,m,h,S,O,z),A=te.isOpen,$=te.highlightedIndex,Z=te.getToggleButtonProps,N=te.getLabelProps,B=te.getMenuProps,J=te.getItemProps,H=te.reset,se=te.toggleMenu,G=te.filteredOptions,X=te.selectedItems,me=te.addSelectedItem,le=te.removeSelectedItem,_e=te.getDropdownProps,Te=Object.assign(Object.assign({},e),{isOpen:A,inputValue:null,highlightedIndex:$,selectedItem:void 0,selectedItems:X||[],filteredOptions:G,clearable:y,getToggleButtonProps:function(Pe){return Z(Object.assign(Object.assign({},Pe||{}),{disabled:e.readOnly||e.disabled,onFocus:function(Se){re(!0),M==null||M(Se)},onBlur:function(Se){re(!1),P==null||P(Se)}}))},getLabelProps:N,getMenuProps:B,getItemProps:J,reset:H,getDropdownProps:_e,contextOnClear:function(){var Pe=(c??W).filter((function(Se){return Se.removable===!1}));H(Pe),C==null||C()},contextOnOptionRemove:function(Pe){Pe.removable!==!1&&(le&&le(Pe),L==null||L(Pe))},addSelectedItem:me,removeSelectedItem:le,size:Q,toggleMenu:se,isFocused:pe,loading:T});return x.createElement(vs,{contextValue:Te,dropdownRef:w})};function ob(e,r){var o=!!e.searchable;return e.multi?x.createElement(o?Vx:Xx,Object.assign({},e,{dropdownRef:r})):(function(i){return!i.multi})(e)?x.createElement(o?Hx:Gx,Object.assign({},e,{dropdownRef:r})):null}var Yx=0,Zx="useId"in x?function(e){var r=x.useId();return e||"dropdown-static-"+r}:function(e){var r=f.useState((function(){return"dropdown-static-"+ ++Yx})),o=en(r,1);return e||o[0]},Gl=function(){},hf=function(){return{}},Qx=function(e){var r,o=e.dropdownProps,i=e.selectedValue,s=e.dropdownRef,c=e.lazyRootProps,u=o.multi,p=u!==void 0&&u,m=o.searchable,h=m!==void 0&&m,g=o.inlineSelectedValue,y=g!==void 0&&g,_=o.inputValue,S=o.disabled,O=o.readOnly,w=o.clearable,C=w===void 0||w,L=o.loading,M=L!==void 0&&L,P=o.size,I=P===void 0?"medium":P,T=o.closeMenuOnSelect,j=T===void 0||T,Q=Zx(o.id),z=Q+"-label",ne=Q+"-input",q=Q+"-toggle-button",W=p&&Array.isArray(i)?i:[],ie=p?void 0:(r=i)!==null&&r!==void 0?r:null,F=null;h&&(F=p?_??"":_||(y?ie==null?void 0:ie.label:void 0)||"");var V=Object.assign(Object.assign({},o),{isOpen:!1,inputValue:F,highlightedIndex:-1,selectedItem:ie,selectedItems:W,filteredOptions:[],getLabelProps:function(){return{id:z,htmlFor:h?ne:q}},getToggleButtonProps:function(pe){return Object.assign(Object.assign({"aria-activedescendant":"","aria-expanded":!1,"aria-haspopup":"listbox","aria-labelledby":pe!=null&&pe["aria-label"]?void 0:z,id:q,role:"combobox",tabIndex:0},pe),{disabled:O||S})},getInputProps:function(pe){return Object.assign(Object.assign({"aria-activedescendant":"","aria-autocomplete":"list","aria-expanded":!1,"aria-labelledby":pe!=null&&pe["aria-label"]?void 0:z,autoComplete:"off",id:ne,role:"combobox",value:F??"",onChange:Gl},pe),{disabled:O||S})},getMenuProps:hf,getItemProps:hf,getDropdownProps:p&&h?hf:void 0,getSelectedItemProps:p&&h?function(){return{tabIndex:-1}}:void 0,reset:Gl,toggleMenu:Gl,contextOnClear:Gl,contextOnOptionRemove:Gl,addSelectedItem:void 0,removeSelectedItem:void 0,isFocused:!1,clearable:C,searchable:h,multi:p,closeMenuOnSelect:j,size:I,loading:M,autoFocus:!1,lazyRootProps:c});return x.createElement(vs,{contextValue:V,dropdownRef:s,isStatic:!0})};function Z0(e,r){if(e&&r instanceof Node&&e.contains(r)){for(var o=[],i=r;i!==e&&i.parentNode;)o.unshift(Array.prototype.indexOf.call(i.parentNode.childNodes,i)),i=i.parentNode;return o}}var Jx=function(e){var r=e.dropdownProps,o=e.dropdownRef,i=r.multi,s=r.value,c=r.defaultValue,u=r.onChange,p=r.onMenuOpen,m=r.onMenuClose,h=r.isMenuOpen,g=r.autoFocus,y=r.disabled,_=f.useState((function(){return g?{reason:"initial"}:null})),S=en(_,2),O=S[0],w=S[1],C=f.useState((function(){var A;return i?Array.isArray(c)?c:[]:(A=c)!==null&&A!==void 0?A:null})),L=en(C,2),M=L[0],P=L[1],I=f.useRef(null),T=f.useRef(O),j=f.useRef(void 0),Q=f.useRef(!1),z=f.useRef(!1),ne=f.useRef(!1),q=f.useRef(),W=h===!0,ie=O!==null||W,F=f.useCallback((function(A){I.current=A}),[]),V=f.useCallback((function(A,$){var Z={reason:A,path:$};T.current=Z,Q.current=A==="click"&&j.current!=="touch",w(Z)}),[]),pe=f.useCallback((function(){clearTimeout(q.current),q.current=setTimeout((function(){Q.current||z.current||ne.current||(T.current=null,w(null))}),0)}),[]);if(f.useEffect((function(){return function(){return clearTimeout(q.current)}}),[]),f.useEffect((function(){W||(O==null?void 0:O.reason)!=="forced"||pe()}),[W,O,pe]),f.useEffect((function(){W&&!O&&w({reason:"forced"})}),[W,O]),lo((function(){var A,$=T.current;if(ie&&$&&(T.current=null,$.reason==="focus"||$.reason==="click")){var Z=I.current,N=(A=(function(J,H){var se;if(!J||!H)return null;var G,X=J,me=P_(H);try{for(me.s();!(G=me.n()).done;)if(!(X=X==null?void 0:X.childNodes[G.value]))return null}catch(_e){me.e(_e)}finally{me.f()}for(var le=X instanceof Element?X:(se=X==null?void 0:X.parentElement)!==null&&se!==void 0?se:null;le&&!(le instanceof HTMLElement);)le=le.parentElement;return le instanceof HTMLElement?le:null})(Z,$.path))!==null&&A!==void 0?A:(function(J){var H;return(H=J==null?void 0:J.querySelector('[role="combobox"]'))!==null&&H!==void 0?H:null})(Z);if(N){var B=N.closest("input, select, textarea, button, a[href], [tabindex]");B&&(Z!=null&&Z.contains(B))&&B.focus(),$.reason==="click"&&N.click()}}}),[ie,O]),!ie)return x.createElement(Qx,{dropdownProps:r,selectedValue:s!==void 0?s:M,dropdownRef:o,lazyRootProps:y?{ref:F}:{ref:F,onPointerDownCapture:function(A){j.current=A.pointerType},onMouseDownCapture:function(A){A.preventDefault()},onClickCapture:function(A){A.preventDefault(),A.stopPropagation(),V("click",Z0(I.current,A.target))},onFocusCapture:function(A){V("focus",Z0(I.current,A.target))}}});var re={ref:F,onPointerEnter:function(){Q.current=!0},onPointerLeave:function(){Q.current=!1,pe()},onFocus:function(){z.current=!0},onBlur:function(){z.current=!1,pe()}},te=Object.assign(Object.assign({},r),{autoFocus:(O==null?void 0:O.reason)==="initial"&&g,defaultValue:s!==void 0?c:M,onChange:function(A){s===void 0&&P(A??(i?[]:null)),u==null||u(A)},onMenuOpen:function(){ne.current=!0,p==null||p()},onMenuClose:function(){ne.current=!1,m==null||m(),pe()},lazyRootProps:re});return ob(te,o)},ha=f.forwardRef((function(e,r){var o=f.useRef(null),i=nt(r,o);return e.lazy&&!e.boxMode?x.createElement(Jx,{dropdownProps:e,dropdownRef:i}):ob(e,i)}));function ib(e,r){var o={};for(var i in e)Object.prototype.hasOwnProperty.call(e,i)&&0>r.indexOf(i)&&(o[i]=e[i]);if(e!=null&&typeof Object.getOwnPropertySymbols=="function"){var s=0;for(i=Object.getOwnPropertySymbols(e);i.length>s;s++)0>r.indexOf(i[s])&&Object.prototype.propertyIsEnumerable.call(e,i[s])&&(o[i[s]]=e[i[s]])}return o}var e8={main:8,secondary:0},n8=["click"],Q0=["clickoutside","click","esckey"],t8="monday-style-split-button__secondary-button-wrapper",r8=[or.ENTER],o8="additional actions",oo={button:"button_430046c7e6",mainButton:"mainButton_135e1da376",secondaryButton:"secondaryButton_3c6b15775b",secondaryButtonWrapper:"secondaryButtonWrapper_f06e2a03cc",secondaryButtonIconWrapper:"secondaryButtonIconWrapper_15f8c37414",active:"active_2305690827",disabled:"disabled_d62a658279",kindTertiary:"kindTertiary_2f49cd6886",colorPrimary:"colorPrimary_2f49cd6886",mainActive:"mainActive_46b2349789",splitContentOpen:"splitContentOpen_d16a6aa1f0",hovered:"hovered_937a424376",colorBrand:"colorBrand_46b2349789",colorPositive:"colorPositive_c4c3ca5509",colorNegative:"colorNegative_c4c3ca5509",kindPrimary:"kindPrimary_df1921b81b",colorOnPrimaryColor:"colorOnPrimaryColor_0d69fda5a6",kindSecondary:"kindSecondary_c4c3ca5509"};(function(e){var r="s_id-de44e8b791c3_4_0_9";if(typeof document<"u"){var o=document.head||document.getElementsByTagName("head")[0];if(o.querySelector("#"+r))return;var i=document.createElement("style");i.id=r,o.firstChild?o.insertBefore(i,o.firstChild):o.appendChild(i),i.appendChild(document.createTextNode(e))}else globalThis.injectedStyles&&(globalThis.injectedStyles[r]=e)})(`.button_430046c7e6 {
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
}`);var J0=function(e){var r=e.secondaryDialogContent,o=e.onSecondaryDialogDidShow,i=o===void 0?vn:o,s=e.onSecondaryDialogDidHide,c=s===void 0?vn:s,u=e.shouldCloseOnClickInsideDialog,p=e.zIndex,m=p===void 0?null:p,h=e.secondaryDialogClassName,g=h===void 0?"":h,y=e.secondaryDialogPosition,_=y===void 0?"bottom-start":y,S=e.dialogContainerSelector,O=e.dialogPaddingSize,w=O===void 0?"medium":O,C=e.disabled,L=e.loading,M=e.kind,P=M===void 0?"primary":M,I=e.color,T=I===void 0?"primary":I,j=e.className,Q=e.leftIcon,z=e.rightIcon,ne=e.onClick,q=e.children,W=e.marginLeft,ie=e.marginRight,F=e.active,V=e.id,pe=e["data-testid"],re=ib(e,["secondaryDialogContent","onSecondaryDialogDidShow","onSecondaryDialogDidHide","shouldCloseOnClickInsideDialog","zIndex","secondaryDialogClassName","secondaryDialogPosition","dialogContainerSelector","dialogPaddingSize","disabled","success","loading","kind","color","className","leftIcon","rightIcon","onClick","children","marginLeft","marginRight","active","id","data-testid"]),te=f.useState(!1),A=en(te,2),$=A[0],Z=A[1],N=f.useState(!1),B=en(N,2),J=B[0],H=B[1],se=f.useState(!1),G=en(se,2),X=G[0],me=G[1],le=f.useRef(null),_e=f.useRef(null),Te=f.useCallback((function(){return H(!0)}),[H]),Pe=f.useCallback((function(){return H(!1)}),[H]),Se=f.useCallback((function(Ze){return!C&&!Lf(Ze.target,t8)}),[C]),nn=f.useCallback((function(Ze){Se(Ze)&&me(!0)}),[me,Se]),qe=f.useCallback((function(){return me(!1)}),[me]),on=f.useCallback((function(Ze){Se(Ze)&&me(!0)}),[me,Se]),Xe=f.useCallback((function(){Z(!0),i()}),[Z,i]),dn=f.useCallback((function(Ze,un){Z(!1),c(),un==="esckey"&&_e.current.focus()}),[Z,c]);rr({eventName:"mouseenter",callback:Te,ref:le}),rr({eventName:"mouseleave",callback:Pe,ref:le}),rr({eventName:"mousedown",callback:nn,ref:le}),rr({eventName:"mouseup",callback:qe,ref:le}),rr({eventName:"transitionend",callback:qe,ref:le}),Et({keys:r8,ref:le,callback:on});var Ie=f.useMemo((function(){return oe(oo.button,mn(oo,et("kind-"+P)),mn(oo,et("color-"+T)),fe(fe(fe(fe(fe({},oo.mainActive,F),oo.active,X),oo.splitContentOpen,$),oo.hovered,J),oo.disabled,C),j)}),[j,P,T,F,X,$,J,C]),Me=f.useMemo((function(){return C?[]:n8}),[C]),we=f.useMemo((function(){return u?[].concat(Di(Q0),["onContentClick"]):Q0}),[u]),je=f.useCallback((function(){var Ze=typeof r=="function"?r():r;return x.createElement(ps,{type:"popover",size:w},Ze)}),[r,w]),Fe=f.useMemo((function(){if(_!=="bottom")return _==="bottom-start"?"bottom":"top"}),[_]);return x.createElement("div",{className:Ie,ref:le,id:V,"data-testid":pe||Je(Ye.SPLIT_BUTTON,V),"data-vibe":zn.SPLIT_BUTTON},x.createElement(ot,Object.assign({},re,{preventClickAnimation:!0,leftIcon:Q,rightIcon:z,rightFlat:!0,color:T,kind:P,active:F,onClick:ne,className:oo.mainButton,marginLeft:W,onFocus:Te,onBlur:Pe,disabled:C,loading:L,"data-testid":Je(Ye.SPLIT_BUTTON_PRIMARY_BUTTON,V)}),q),x.createElement("div",{className:oo.secondaryButtonWrapper},x.createElement(fs,{wrapperClassName:g,zIndex:m,content:je,position:_,containerSelector:S,startingEdge:Fe,animationType:"expand",moveBy:e8,onDialogDidShow:Xe,onDialogDidHide:dn,showTrigger:Me,hideTrigger:we},x.createElement(ot,Object.assign({},re,{ref:_e,preventClickAnimation:!0,leftFlat:!0,noSidePadding:!0,color:T,kind:P,className:oo.secondaryButton,active:$,marginRight:ie,onFocus:Te,onBlur:Pe,disabled:C,"aria-label":o8,"aria-haspopup":!0,"aria-expanded":$,"data-testid":Je(Ye.SPLIT_BUTTON_SECONDARY_BUTTON,V)}),x.createElement("div",{className:oo.secondaryButtonIconWrapper},x.createElement(op,{"aria-hidden":"true"}))))))},i8=f.forwardRef((function(e,r){var o=e.children,i=ib(e,["children"]),s=f.useRef(null),c=nt(r,s);return x.createElement(ul,Object.assign({focusItemIndexOnMount:0},i,{ref:c}),o)})),Ri={tabWrapper:"tabWrapper_9239c58f77",stretchedUnderline:"stretchedUnderline_ccbd57e7db",tabInner:"tabInner_f8fe0fc31c",tabIcon:"tabIcon_24dd722f1a",right:"right_d46bf26911",tabFocusVisibleInset:"tabFocusVisibleInset_635f8228a2",active:"active_71ec8057fe",disabled:"disabled_5f695f5c56"};(function(e){var r="s_id-904f8f658a4a_4_0_13";if(typeof document<"u"){var o=document.head||document.getElementsByTagName("head")[0];if(o.querySelector("#"+r))return;var i=document.createElement("style");i.id=r,o.firstChild?o.insertBefore(i,o.firstChild):o.appendChild(i),i.appendChild(document.createTextNode(e))}else globalThis.injectedStyles&&(globalThis.injectedStyles[r]=e)})(`/* stylelint-disable */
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
}`);var eg=f.forwardRef((function(e,r){var o=e.className,i=e.tabInnerClassName,s=e.id,c=e.value,u=c===void 0?0:c,p=e.disabled,m=p!==void 0&&p,h=e.active,g=h!==void 0&&h,y=e.focus,_=y!==void 0&&y,S=e.stretchedUnderline,O=S!==void 0&&S,w=e.onClick,C=w===void 0?yr:w,L=e.tooltipProps,M=L===void 0?{}:L,P=e.icon,I=e.iconType,T=e.iconSide,j=T===void 0?"left":T,Q=e.children,z=e["data-testid"],ne=e.tabIndex,q=e["aria-controls"],W=f.useRef(null),ie=nt(r,W);return x.createElement(so,Object.assign({},M,{content:M.content}),x.createElement("li",{ref:ie,key:s,className:oe(Ri.tabWrapper,o,fe(fe(fe(fe({},Ri.active,g),Ri.disabled,m),Ri.tabFocusVisibleInset,_),Ri.stretchedUnderline,O)),id:s,role:"tab","aria-selected":g,"aria-disabled":m,"aria-controls":q||void 0,tabIndex:ne,"data-testid":z||Je(Ye.TAB,s),"data-vibe":zn.TAB,onClick:function(){return!m&&C(u)},onKeyDown:function(F){F.key!==or.ENTER&&F.key!==or.SPACE||(F.preventDefault(),!m&&C(u))}},x.createElement("div",{className:oe(Ri.tabInner,i)},(function(){if(!P)return Q;var F=x.createElement(yt,{"aria-hidden":!0,type:I,icon:P,className:oe(Ri.tabIcon,mn(Ri,j)),size:18,ignoreFocusStyle:!0}),V=x.Children.toArray(Q);return j==="left"?[F].concat(Di(V)):[].concat(Di(V),[F])})())))})),la={tabsWrapper:"tabsWrapper_ee9e73edd4",tabsList:"tabsList_84052fcd51",sm:"sm_7927a436be",lg:"lg_9968f84080",stretched:"stretched_1c90f43dd0",tabListTabWrapper:"tabListTabWrapper_bf1fcff097",tabListTabInner:"tabListTabInner_bf1fcff097",disabled:"disabled_d32affd22c",stretchedUnderline:"stretchedUnderline_79c3e5715b"};(function(e){var r="s_id-e10f957193d6_4_0_13";if(typeof document<"u"){var o=document.head||document.getElementsByTagName("head")[0];if(o.querySelector("#"+r))return;var i=document.createElement("style");i.id=r,o.firstChild?o.insertBefore(i,o.firstChild):o.appendChild(i),i.appendChild(document.createTextNode(e))}else globalThis.injectedStyles&&(globalThis.injectedStyles[r]=e)})(`.tabsWrapper_ee9e73edd4 .tabsList_84052fcd51 {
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
}`);var ab=f.forwardRef((function(e,r){var o=e.className,i=e.id,s=e.onTabChange,c=s===void 0?vn:s,u=e.activeTabId,p=u===void 0?0:u,m=e.tabType,h=m===void 0?"Compact":m,g=e.size,y=e.stretchedUnderline,_=y!==void 0&&y,S=e.tabPanelIds,O=S===void 0?[]:S,w=e.children,C=e["data-testid"],L=f.useRef(null),M=nt(r,L),P=f.useRef({}),I=f.useState(p),T=en(I,2),j=T[0],Q=T[1],z=zo(p),ne=zo(j);f.useEffect((function(){p!==z&&p!==j&&Q(p)}),[p,z,j,Q]),f.useEffect((function(){var N;ne!==void 0&&ne!==j&&P.current[j]&&((N=P.current[j])===null||N===void 0||N.focus())}),[j,ne]);var q=f.useMemo((function(){var N=new Set;return x.Children.forEach(w,(function(B,J){B.props.disabled&&N.add(J)})),N}),[w]),W=f.useCallback((function(N){q.has(N)||(Q(N),c&&c(N))}),[c,q]),ie=f.useCallback((function(N,B){var J,H=(J=w[B].props)===null||J===void 0?void 0:J.onClick;q.has(B)||(H&&H(B),W(B))}),[w,q,W]),F=f.useCallback((function(N){return w[N]}),[w]),V=f.useMemo((function(){return Array.from(q)}),[q]),pe=f.useRef(),re=H5({ref:pe,numberOfItemsInLine:w==null?void 0:w.length,itemsCount:w==null?void 0:w.length,getItemByIndex:F,onItemClicked:ie,disabledIndexes:V,circularNavigation:!0}),te=re.activeIndex,A=re.onSelectionAction,$=zo(te);f.useEffect((function(){var N;te!==void 0&&te>=0&&$!==te&&P.current[te]&&((N=P.current[te])===null||N===void 0||N.focus())}),[te,$]);var Z=f.useMemo((function(){return x.Children.map(w,(function(N,B){var J=j===B,H=te===void 0||0>te?J:te===B;return x.cloneElement(N,{value:B,active:J,focus:te===B,onClick:A,stretchedUnderline:_,className:oe(la.tabListTabWrapper,N.props.className),tabInnerClassName:oe(la.tabListTabInner,N.props.tabInnerClassName),tabIndex:H?0:-1,"aria-controls":O[B],ref:function(se){P.current[B]=se}})}))}),[w,j,te,A,_,O,i]);return x.createElement("div",{ref:M,className:oe(la.tabsWrapper,o,[mn(la,et(h))],fe({},la.stretchedUnderline,_)),id:i,"data-testid":C||Je(Ye.TAB_LIST,i)},x.createElement("ul",{ref:pe,className:oe(la.tabsList,[mn(la,g)]),role:"tablist"},Z))}));Object.assign(ab,{isTabList:!0});var a8=f.forwardRef((function(e,r){var o=e.className,i=e.id,s=e.activeTabId,c=s===void 0?0:s,u=e.children,p=e["data-testid"],m=f.useRef(null),h=nt(r,m),g=f.useState(c),y=en(g,2),_=y[0],S=y[1],O=f.useState(c),w=en(O,2),C=w[0],L=w[1],M=zo(c);f.useEffect((function(){c!==M&&c!==C&&(S(C),L(c))}),[c,C,M]);var P=f.useCallback((function(T){S(C),L(T)}),[C]),I=f.useMemo((function(){var T=[];return x.Children.forEach(u,(function(j){j.type.isTabPanels&&x.Children.forEach(j.props.children,(function(Q,z){T[z]=Q.props.id}))})),T}),[u]);return x.createElement("div",{ref:h,className:o,id:i,"data-testid":p||Je(Ye.TABS_CONTEXT,i)},x.Children.map(u,(function(T){if(T.type.isTabList){var j=T.props.onTabChange;return x.cloneElement(T,{activeTabId:C,onTabChange:function(Q){P(Q),j==null||j(Q)},tabPanelIds:I})}return T.type.isTabPanels?x.cloneElement(T,{activeTabId:C,animationDirection:C>_?"ltr":"rtl"}):T})))}));function Rr(e,r){var o={};for(var i in e)Object.prototype.hasOwnProperty.call(e,i)&&r.indexOf(i)<0&&(o[i]=e[i]);if(e!=null&&typeof Object.getOwnPropertySymbols=="function"){var s=0;for(i=Object.getOwnPropertySymbols(e);s<i.length;s++)r.indexOf(i[s])<0&&Object.prototype.propertyIsEnumerable.call(e,i[s])&&(o[i[s]]=e[i[s]])}return o}const fa=e=>{var{size:r}=e,o=Rr(e,["size"]);return f.createElement("svg",Object.assign({viewBox:"0 0 20 20",fill:"currentColor",width:r||"20",height:r||"20"},o),f.createElement("path",{d:"M6.331 5.27a.75.75 0 0 0-1.06 1.06L8.94 10l-3.67 3.668a.75.75 0 1 0 1.06 1.06L10 11.06l3.668 3.669a.75.75 0 0 0 1.06-1.06l-3.668-3.67 3.67-3.669a.75.75 0 0 0-1.061-1.06L10 8.939l-3.669-3.67Z"}))};fa.displayName="CloseSmall";const lb=e=>{var{size:r}=e,o=Rr(e,["size"]);return f.createElement("svg",Object.assign({viewBox:"0 0 20 20",fill:"currentColor",width:r||"20",height:r||"20"},o),f.createElement("path",{d:"M8.30035 1.86462C7.77994 1.86462 7.29477 2.08976 6.94732 2.46719C6.60179 2.84253 6.41724 3.33927 6.41724 3.84552V4.32642H4.901H2.63477C2.22055 4.32642 1.88477 4.6622 1.88477 5.07642C1.88477 5.49063 2.22055 5.82642 2.63477 5.82642H4.151V16.1545C4.151 16.6608 4.33556 17.1575 4.68109 17.5328C5.02853 17.9103 5.51371 18.1354 6.03411 18.1354H13.9659C14.4863 18.1354 14.9715 17.9103 15.3189 17.5328C15.6645 17.1575 15.849 16.6608 15.849 16.1545V5.82642H17.3652C17.7794 5.82642 18.1152 5.49063 18.1152 5.07642C18.1152 4.6622 17.7794 4.32642 17.3652 4.32642H15.099H13.5828V3.84552C13.5828 3.33927 13.3982 2.84253 13.0527 2.46719C12.7053 2.08976 12.2201 1.86462 11.6997 1.86462H8.30035ZM7.16447 5.82642C7.16539 5.82642 7.16631 5.82642 7.16724 5.82642H12.8328C12.8337 5.82642 12.8346 5.82642 12.8356 5.82642H14.349V16.1545C14.349 16.3012 14.2948 16.4306 14.2153 16.5169C14.1378 16.6012 14.0465 16.6354 13.9659 16.6354H6.03411C5.95348 16.6354 5.86223 16.6012 5.78468 16.5169C5.7052 16.4306 5.651 16.3012 5.651 16.1545V5.82642H7.16447ZM12.0828 4.32642V3.84552C12.0828 3.69887 12.0286 3.56943 11.9491 3.4831C11.8716 3.39886 11.7803 3.36462 11.6997 3.36462H8.30035C8.21972 3.36462 8.12847 3.39886 8.05091 3.4831C7.97144 3.56943 7.91724 3.69887 7.91724 3.84552V4.32642L12.0828 4.32642Z",fill:"currentColor",fillRule:"evenodd",clipRule:"evenodd"}))};lb.displayName="Delete";const sb=e=>{var{size:r}=e,o=Rr(e,["size"]);return f.createElement("svg",Object.assign({viewBox:"0 0 20 20",fill:"currentColor",width:r||"20",height:r||"20"},o),f.createElement("path",{d:"M9.442 12.76a.77.77 0 0 0 1.116 0l4.21-4.363a.84.84 0 0 0 0-1.157.77.77 0 0 0-1.116 0L10 11.025 6.348 7.24a.77.77 0 0 0-1.117 0 .84.84 0 0 0 0 1.157l4.21 4.363Z"}))};sb.displayName="DropdownChevronDown";const cb=e=>{var{size:r}=e,o=Rr(e,["size"]);return f.createElement("svg",Object.assign({viewBox:"0 0 20 20",fill:"currentColor",width:r||"20",height:r||"20"},o),f.createElement("path",{fill:"currentColor",d:"M12.76 10.56a.77.77 0 0 0 0-1.116L8.397 5.233a.84.84 0 0 0-1.157 0 .77.77 0 0 0 0 1.116l3.785 3.653-3.785 3.652a.77.77 0 0 0 0 1.117.84.84 0 0 0 1.157 0l4.363-4.211Z"}))};cb.displayName="DropdownChevronRight";const ud=e=>{var{size:r}=e,o=Rr(e,["size"]);return f.createElement("svg",Object.assign({viewBox:"0 0 20 20",fill:"currentColor",width:r||"20",height:r||"20"},o),f.createElement("path",{d:"M13.8542 3.59561C13.8541 3.59568 13.8542 3.59555 13.8542 3.59561L4.80915 12.6503L3.81363 16.189L7.35682 15.1957L16.4018 6.14C16.4746 6.06722 16.5161 5.96795 16.5161 5.86503C16.5161 5.76221 16.4753 5.6636 16.4026 5.59083C16.4025 5.59076 16.4026 5.59091 16.4026 5.59083L14.4038 3.59568C14.3309 3.52292 14.232 3.48197 14.1289 3.48197C14.026 3.48197 13.927 3.52297 13.8542 3.59561ZM12.8051 2.54754C13.1562 2.19695 13.6324 2 14.1289 2C14.6254 2 15.1016 2.19693 15.4527 2.54747C15.4527 2.5475 15.4527 2.54745 15.4527 2.54747L17.4515 4.54263C17.8026 4.89333 18 5.36914 18 5.86503C18 6.36091 17.8028 6.8365 17.4518 7.18719L8.26993 16.3799C8.17984 16.4701 8.06798 16.5356 7.94516 16.57L2.94244 17.9724C2.68418 18.0448 2.4069 17.9723 2.21725 17.7829C2.0276 17.5934 1.95512 17.3165 2.02768 17.0586L3.43296 12.0633C3.46728 11.9413 3.53237 11.8301 3.62199 11.7404L12.8051 2.54754Z",fill:"currentColor",fillRule:"evenodd",clipRule:"evenodd"}))};ud.displayName="Edit";const Jp=e=>{var{size:r}=e,o=Rr(e,["size"]);return f.createElement("svg",Object.assign({viewBox:"0 0 20 20",fill:"currentColor",width:r||"20",height:r||"20"},o),f.createElement("path",{d:"M4.52 4.52a7.75 7.75 0 0 1 12.988 3.56 7.283 7.283 0 0 1 .242 1.89V10a7.75 7.75 0 0 1-15.296 1.768 5.989 5.989 0 0 1-.203-1.652L2.25 10a7.75 7.75 0 0 1 2.27-5.48Zm-.61 6.883a6.248 6.248 0 0 1-.159-1.284c.003-.123.01-.246.024-.369h2.788c.075 0 .136.022.175.047.025.017.034.03.035.034l.473 1.607-.001.002a.198.198 0 0 1-.07.045.348.348 0 0 1-.133.025h-.689a.75.75 0 0 0-.73.579l-.37 1.57a5.23 5.23 0 0 1-1.13-1.646 4.691 4.691 0 0 1-.213-.61Zm2.536 3.739.501-2.132h.095c.242 0 .483-.046.708-.14.224-.093.431-.233.6-.416a1.51 1.51 0 0 0 .357-.659c.062-.25.057-.511-.016-.76l-.48-1.63a1.566 1.566 0 0 0-.643-.857 1.82 1.82 0 0 0-1.005-.298H4a6.25 6.25 0 0 1 10.062-3h-.75a1.624 1.624 0 0 0-1.576 1.23l-.438 1.75a1.625 1.625 0 0 0 1.576 2.02h.285l.356 2.143a1.625 1.625 0 0 0 1.488 1.353 6.249 6.249 0 0 1-8.557 1.396ZM16.25 9.97a6.246 6.246 0 0 0-.194-1.514 5.783 5.783 0 0 0-.765-1.706h-1.98a.124.124 0 0 0-.12.094l-.437 1.75a.127.127 0 0 0 .023.107.124.124 0 0 0 .097.048h.92a.75.75 0 0 1 .74.627l.461 2.77a.125.125 0 0 0 .123.104h.651c.313-.72.477-1.496.48-2.28Z",fillRule:"evenodd",clipRule:"evenodd"}))};Jp.displayName="Globe";const Oc=e=>{var{size:r}=e,o=Rr(e,["size"]);return f.createElement("svg",Object.assign({viewBox:"0 0 20 20",fill:"currentColor",width:r||"20",height:r||"20"},o),f.createElement("path",{d:"M10.75 3a.75.75 0 0 0-1.5 0v1.25H3.923A1.673 1.673 0 0 0 2.25 5.923v8.308a1.673 1.673 0 0 0 1.673 1.673h12a1.673 1.673 0 0 0 1.673-1.673V5.923a1.673 1.673 0 0 0-1.673-1.673H10.75V3Zm-1.5 2.75V6a.75.75 0 0 0 1.5 0v-.25h5.173a.173.173 0 0 1 .173.173v8.308a.173.173 0 0 1-.173.173h-4.868a3.52 3.52 0 0 0-1.818-2.374l.051-.05a2.366 2.366 0 1 0-3.293.05 3.52 3.52 0 0 0-1.816 2.374h-.256a.173.173 0 0 1-.173-.173V5.923a.173.173 0 0 1 .173-.173H9.25Zm-3.06 7.976a2.019 2.019 0 0 0-.448.678h3.75a2.019 2.019 0 0 0-3.303-.678Zm1.094-4.218a.865.865 0 1 1 .663 1.6.865.865 0 0 1-.663-1.6Z",fillRule:"evenodd",clipRule:"evenodd"}))};Oc.displayName="Guest";const db=e=>{var{size:r}=e,o=Rr(e,["size"]);return f.createElement("svg",Object.assign({viewBox:"0 0 20 20",fill:"currentColor",width:r||"20",height:r||"20"},o),f.createElement("path",{d:"M15.336 3.32813C15.535 3.32803 15.7259 3.40706 15.8667 3.5478L18.1054 5.78649C18.3983 6.07938 18.3983 6.55426 18.1054 6.84715C17.8125 7.14004 17.3376 7.14004 17.0447 6.84715L15.3369 5.13929L13.8163 6.66272L15.0669 7.91338C15.3598 8.20628 15.3598 8.68115 15.0669 8.97404C14.774 9.26694 14.2992 9.26694 14.0063 8.97404L12.7566 7.72438L9.89632 10.5901C10.415 11.3267 10.6988 12.2104 10.6988 13.1234C10.6988 14.2904 10.2352 15.4096 9.41003 16.2347C8.58486 17.0599 7.46569 17.5235 6.29873 17.5235C5.13176 17.5235 4.01259 17.0599 3.18743 16.2347C2.36226 15.4096 1.89868 14.2904 1.89868 13.1234C1.89868 11.9565 2.36226 10.8373 3.18743 10.0121C4.01259 9.18696 5.13176 8.72339 6.29873 8.72339C7.21347 8.72339 8.09885 9.00823 8.83628 9.5288L14.8055 3.5483C14.9461 3.40742 15.137 3.32822 15.336 3.32813ZM4.24809 11.0728C4.79195 10.5289 5.52959 10.2234 6.29873 10.2234C7.06787 10.2234 7.8055 10.5289 8.34937 11.0728C8.89323 11.6167 9.19877 12.3543 9.19877 13.1234C9.19877 13.8926 8.89323 14.6302 8.34937 15.1741C7.8055 15.7179 7.06787 16.0235 6.29873 16.0235C5.52959 16.0235 4.79195 15.7179 4.24809 15.1741C3.70422 14.6302 3.39868 13.8926 3.39868 13.1234C3.39868 12.3543 3.70422 11.6167 4.24809 11.0728Z",fill:"currentColor",fillRule:"evenodd",clipRule:"evenodd"}))};db.displayName="Key";const es=e=>{var{size:r}=e,o=Rr(e,["size"]);return f.createElement("svg",Object.assign({viewBox:"0 0 20 20",fill:"currentColor",width:r||"20",height:r||"20"},o),f.createElement("path",{d:"M7.3125 5.3125C7.72671 5.3125 8.0625 5.64829 8.0625 6.0625C8.0625 6.47671 7.72671 6.8125 7.3125 6.8125H6.8125C5.00032 6.8125 3.53125 8.28157 3.53125 10.0938C3.53125 11.9059 5.00032 13.375 6.8125 13.375H7.3125C7.72671 13.375 8.0625 13.7108 8.0625 14.125C8.0625 14.5392 7.72671 14.875 7.3125 14.875H6.8125C4.17189 14.875 2.03125 12.7344 2.03125 10.0938C2.03125 7.45314 4.17189 5.3125 6.8125 5.3125H7.3125ZM11.9688 6.0625C11.9688 5.64829 12.3045 5.3125 12.7188 5.3125H13.1875C15.8281 5.3125 17.9688 7.45314 17.9688 10.0938C17.9688 12.7344 15.8281 14.875 13.1875 14.875H12.7188C12.3045 14.875 11.9688 14.5392 11.9688 14.125C11.9688 13.7108 12.3045 13.375 12.7188 13.375H13.1875C14.9997 13.375 16.4688 11.9059 16.4688 10.0938C16.4688 8.28157 14.9997 6.8125 13.1875 6.8125H12.7188C12.3045 6.8125 11.9688 6.47671 11.9688 6.0625ZM5.85834 10.079C5.85834 9.66477 6.19412 9.32898 6.60834 9.32898H13.3604C13.7746 9.32898 14.1104 9.66477 14.1104 10.079C14.1104 10.4932 13.7746 10.829 13.3604 10.829H6.60834C6.19412 10.829 5.85834 10.4932 5.85834 10.079Z",fill:"currentColor",fillRule:"evenodd",clipRule:"evenodd"}))};es.displayName="Link";const ub=e=>{var{size:r}=e,o=Rr(e,["size"]);return f.createElement("svg",Object.assign({viewBox:"0 0 20 20",fill:"currentColor",width:r||"20",height:r||"20"},o),f.createElement("path",{d:"M8.13563 4.26517C8.63009 3.77071 9.30073 3.49292 10 3.49292C10.6993 3.49292 11.3699 3.77071 11.8644 4.26517C12.3589 4.75964 12.6367 5.43028 12.6367 6.12956V7.79858H7.36337V6.12956C7.36337 5.43028 7.64116 4.75964 8.13563 4.26517ZM6.60927 9.29858C6.61064 9.29859 6.61201 9.29859 6.61337 9.29859C6.61474 9.29859 6.61611 9.29859 6.61747 9.29858H13.3826C13.3839 9.29859 13.3853 9.29859 13.3867 9.29859C13.388 9.29859 13.3894 9.29859 13.3908 9.29858H14.5719V16.5071H5.42813V9.29858H6.60927ZM5.86337 7.79858V6.12956C5.86337 5.03246 6.2992 3.98029 7.07497 3.20451C7.85074 2.42874 8.90291 1.99292 10 1.99292C11.0971 1.99292 12.1493 2.42874 12.9251 3.20451C13.7008 3.98029 14.1367 5.03246 14.1367 6.12956V7.79858H15.3219C15.7361 7.79858 16.0719 8.13437 16.0719 8.54858V17.2571C16.0719 17.6713 15.7361 18.0071 15.3219 18.0071H4.67813C4.26392 18.0071 3.92813 17.6713 3.92813 17.2571V8.54858C3.92813 8.13437 4.26392 7.79858 4.67813 7.79858H5.86337Z",fill:"currentColor",fillRule:"evenodd",clipRule:"evenodd"}))};ub.displayName="Locked";const fb=e=>{var{size:r}=e,o=Rr(e,["size"]);return f.createElement("svg",Object.assign({viewBox:"0 0 20 20",fill:"currentColor",width:r||"20",height:r||"20"},o),f.createElement("path",{d:"M6 10.5C6 11.3284 5.32843 12 4.5 12 3.67157 12 3 11.3284 3 10.5 3 9.67157 3.67157 9 4.5 9 5.32843 9 6 9.67157 6 10.5zM11.8333 10.5C11.8333 11.3284 11.1618 12 10.3333 12 9.50492 12 8.83334 11.3284 8.83334 10.5 8.83334 9.67157 9.50492 9 10.3333 9 11.1618 9 11.8333 9.67157 11.8333 10.5zM17.6667 10.5C17.6667 11.3284 16.9951 12 16.1667 12 15.3383 12 14.6667 11.3284 14.6667 10.5 14.6667 9.67157 15.3383 9 16.1667 9 16.9951 9 17.6667 9.67157 17.6667 10.5z",fill:"currentColor"}))};fb.displayName="Menu";const ns=e=>{var{size:r}=e,o=Rr(e,["size"]);return f.createElement("svg",Object.assign({viewBox:"0 0 20 20",fill:"currentColor",width:r||"20",height:r||"20"},o),f.createElement("path",{d:"M17.8921 10.071C17.8921 10.4853 17.5563 10.821 17.1421 10.821L4.81065 10.821L9.43897 15.4494C9.73186 15.7423 9.73186 16.2171 9.43897 16.51C9.14608 16.8029 8.6712 16.8029 8.37831 16.51L2.46966 10.6014C2.17677 10.3085 2.17677 9.83361 2.46966 9.54071L8.37831 3.63207C8.67121 3.33917 9.14608 3.33917 9.43897 3.63207C9.73187 3.92496 9.73187 4.39983 9.43897 4.69273L4.81065 9.32104L17.1421 9.32104C17.5563 9.32104 17.8921 9.65683 17.8921 10.071Z",fill:"currentColor",fillRule:"evenodd",clipRule:"evenodd"}))};ns.displayName="MoveArrowLeft";const pb=e=>{var{size:r}=e,o=Rr(e,["size"]);return f.createElement("svg",Object.assign({viewBox:"0 0 20 20",fill:"currentColor",width:r||"20",height:r||"20"},o),f.createElement("path",{d:"M5.46967 10.5303L6 10L5.46967 9.46967C5.17678 9.76256 5.17678 10.2374 5.46967 10.5303ZM7.06066 10L13.5303 3.53033C13.8232 3.23744 13.8232 2.76256 13.5303 2.46967C13.2374 2.17678 12.7626 2.17678 12.4697 2.46967L5.46967 9.46967L6 10L5.46967 10.5303L12.4697 17.5303C12.7626 17.8232 13.2374 17.8232 13.5303 17.5303C13.8232 17.2374 13.8232 16.7626 13.5303 16.4697L7.06066 10Z",fill:"currentColor",fillRule:"evenodd",clipRule:"evenodd"}))};pb.displayName="NavigationChevronLeft";const mb=e=>{var{size:r}=e,o=Rr(e,["size"]);return f.createElement("svg",Object.assign({viewBox:"0 0 20 20",fill:"currentColor",width:r||"20",height:r||"20"},o),f.createElement("path",{fill:"currentColor",d:"M16.238 2.302a1.96 1.96 0 0 0-1.07.049L3.588 6.21h-.002a1.96 1.96 0 0 0-.766 3.24l.002.002 2.724 2.727-.092 3.41a.75.75 0 0 0 1.096.685l2.034-1.057 1.96 1.958a1.962 1.962 0 0 0 3.246-.766l3.857-11.58a1.959 1.959 0 0 0-1.41-2.528ZM14.33 4.211 4.064 7.633a.463.463 0 0 0-.297.562.46.46 0 0 0 .117.199l2.467 2.47 7.98-6.653Zm-7.286 8.027-.057 2.119 1.39-.724a.75.75 0 0 1 .877.135l2.35 2.347a.463.463 0 0 0 .636.015.46.46 0 0 0 .126-.195l3.75-11.26-9.072 7.563Z",fillRule:"evenodd",clipRule:"evenodd"}))};mb.displayName="Send";const $f={shareTitlePrefix:"Share this",shareSettingsTitle:"Share settings",searchPlaceholder:"Search by name, team, or email address",agentsSearchPlaceholder:"Adding agents is not available",peopleWithAccess:"People with access",whoHasAccess:"Who has access",agentsWithAccess:"Agents with access",suggestedAgents:"Suggested agents for you",tabPeople:"People",tabAgents:"Agents",copyLink:"Copy link",done:"Done",cancel:"Cancel",save:"Save",createLink:"Create link",generalAccess:"General access",externalLink:"External link",externalLinkEmpty:"Create an external link for view only access",createExternalLink:"Create external link",externalLinkHint:"Anyone with the link can view this {area}.",whatsShared:"What’s shared",expiration:"Expiration",requirePassword:"Require password",passwordPlaceholder:"Enter a password",addToDirectory:"Add to agent directory",addToDirectoryDescription:"Everyone in your org will be able to find and use Ethan.",addToDirectoryTitle:"Add to agent directory",directoryTemplateTitle:"Add as a customizable template",directoryTemplateBullet1:"Users use their own credentials and credits",directoryTemplateBullet2:"Users can add settings, not remove them",directoryTemplateBullet3:"Changes to this agent update every copy",directoryReadyTitle:"Add as ready to use",directoryReadyBullet1:"Everyone uses your credentials and credits",directoryReadyBullet2:"Only editors can change the agent",directoryReadyBullet3:"Changes to this agent apply to everyone",addToDirectoryCta:"Add to directory",attentionText:"3 participants don't have access yet",attentionLink:"Share with participants",whoCanAccess:"Who can access",whatCanTheyDo:"What can they do",discoverableViaSearch:"Discoverable via search",viewersCanExport:"Viewers can copy, save, and export from this file",accessLevelViewHint:"Can view and comment on this file.",accessLevelEditHint:"Can edit everything on this file.",externalBadge:"External",requested:"Requested",accountAccessLabel:"monday.com Ltd.",privacySpecificPeople:"Specific people",privacySpecificPeopleDesc:"Only people with access can find and view",privacyAnyoneInAccount:"Anyone in the account",privacyAnyoneInAccountDesc:"Anyone in the account with the link can view",privacyAnyoneWithLink:"Anyone with the link",privacyAnyoneWithLinkDesc:"Anyone on the internet with the link can view",gaGroupCanView:"Anyone in this group with the link can view",gaGroupCanContribute:"Anyone in this group with the link can contribute",gaGroupCanEdit:"Anyone in this group with the link can edit",v2HintPrivate:"Only people with access can find and view.",v2HintAccount:"Org members can access this file via search, the file browser, or a link.",v2HintShareable:"Anyone on the internet with the link can open this file.",roleViewer:"Viewer",roleEditor:"Editor",roleContributor:"Contributor",roleAssignedContributor:"Assigned contributor",roleOwner:"Owner",editPermissions:"Edit permissions",requestToInvite:"Request to invite {name} to the account",invite:"Invite",notifyPeople:"Notify people",writeAMessage:"Write a message",messagePlaceholder:"Users can type here",resendInvite:"resend invite"};function l8(e){return e?{...$f,...e}:$f}function xc(e,r){return`${e.shareTitlePrefix} ${r}`}function ng(e,r){return e.replace(/\{(\w+)\}/g,(o,i)=>r[i]??`{${i}}`)}function s8(e){return btoa(unescape(encodeURIComponent(e))).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,"")}function c8(e){const r=e.replace(/-/g,"+").replace(/_/g,"/"),o=r.length%4===0?"":"=".repeat(4-r.length%4);return decodeURIComponent(escape(atob(r+o)))}function d8(e){try{const r=JSON.stringify(e);return!r||r==="{}"||r==='""'||r==="null"?null:s8(r)}catch{return null}}function u8(e){if(!e)return null;try{return JSON.parse(c8(e))}catch{return null}}const vb=x.createContext($f);function fl(){return f.useContext(vb)}const f8="_viewport_gkaci_2",p8="_environment_gkaci_14",m8="_envTopBar_gkaci_22",v8="_envBrand_gkaci_32",h8="_envTopPills_gkaci_39",g8="_envBody_gkaci_50",b8="_envSidebar_gkaci_56",y8="_envSideItem_gkaci_66",_8="_envSideItemActive_gkaci_72",x8="_envBoard_gkaci_76",k8="_envBoardHeader_gkaci_85",w8="_envBoardTitle_gkaci_91",C8="_envBoardActions_gkaci_98",E8="_envColumns_gkaci_109",S8="_envColumn_gkaci_109",T8="_envColumnHead_gkaci_126",I8="_envCard_gkaci_133",O8="_backdrop_gkaci_140",N8="_backdropBare_gkaci_141",A8="_modal_gkaci_162",L8="_header_gkaci_175",R8="_headerMenu_gkaci_185",P8="_headerMenuWithTabs_gkaci_189",M8="_title_gkaci_193",D8="_headerLeading_gkaci_205",j8="_headerActions_gkaci_215",B8="_copyLinkButton_gkaci_224",z8="_requestedTag_gkaci_229",F8="_requestInviteResult_gkaci_244",W8="_searchResultName_gkaci_244",$8="_body_gkaci_248",H8="_attentionBanner_gkaci_259",U8="_searchWrap_gkaci_264",V8="_searchField_gkaci_270",K8="_searchDropdown_gkaci_278",G8="_searchDropdownMenu_gkaci_292",q8="_searchSectionTitle_gkaci_296",X8="_searchResults_gkaci_304",Y8="_searchResult_gkaci_244",Z8="_highlighted_gkaci_323",Q8="_searchResultText_gkaci_327",J8="_searchResultTitle_gkaci_343",e9="_tabs_gkaci_353",n9="_listSection_gkaci_360",t9="_sectionTitle_gkaci_368",r9="_listSectionTitle_gkaci_377",o9="_peopleList_gkaci_382",i9="_generalAccessInList_gkaci_398",a9="_generalAccessRow_gkaci_402",l9="_generalAccessRowMenu_gkaci_403",s9="_generalAccessRowEntity_gkaci_404",c9="_generalAccessNavRow_gkaci_405",d9="_personRow_gkaci_455",u9="_agentRow_gkaci_456",f9="_personRowMenu_gkaci_466",p9="_roleDropdownWrap_gkaci_466",m9="_personInfo_gkaci_474",v9="_personNameRow_gkaci_481",h9="_personName_gkaci_481",g9="_externalLabel_gkaci_502",b9="_personTitle_gkaci_506",y9="_roleMenuButton_gkaci_521",_9="_roleMenuReadonly_gkaci_521",x9="_selectionMenuTrigger_gkaci_521",k9="_roleDropdown_gkaci_466",w9="_privacyMenuButton_gkaci_537",C9="_expiryMenuButton_gkaci_538",E9="_privacyMenuReadonly_gkaci_544",S9="_personRoleReadonly_gkaci_557",T9="_roleMenu_gkaci_521",I9="_roleOption_gkaci_590",O9="_roleOptionLabel_gkaci_598",N9="_roleValue_gkaci_608",A9="_ownerCrown_gkaci_615",L9="_roleOptionDescription_gkaci_622",R9="_roleOptionAction_gkaci_629",P9="_roleOptionActionIcon_gkaci_639",M9="_footer_gkaci_646",D9="_footerWithScroll_gkaci_657",j9="_footerAccess_gkaci_668",B9="_generalAccessEntity_gkaci_689",z9="_generalAccessNavMain_gkaci_708",F9="_generalAccessNavRoleReadonly_gkaci_729",W9="_shareSettingsScreen_gkaci_743",$9="_shareSettingsSection_gkaci_752",H9="_shareSettingsTitle_gkaci_758",U9="_shareSettingsSubtitle_gkaci_766",V9="_shareSettingsHint_gkaci_774",K9="_shareSettingsDropdown_gkaci_782",G9="_shareSettingsDivider_gkaci_786",q9="_shareSettingsCheckbox_gkaci_792",X9="_shareSettingsCheckboxBlock_gkaci_796",Y9="_shareSettingsFooter_gkaci_802",Z9="_privacyDropdownWrap_gkaci_816",Q9="_privacyAccessAvatar_gkaci_860",J9="_privacyAccessAvatarIcon_gkaci_872",e4="_generalAccessEntityText_gkaci_877",n4="_generalAccessEntityLabel_gkaci_893",t4="_generalAccessEntityDescription_gkaci_901",r4="_privacyDropdown_gkaci_816",o4="_privacyMenu_gkaci_537",i4="_privacyOption_gkaci_929",a4="_privacyOptionIcon_gkaci_937",l4="_privacyOptionText_gkaci_945",s4="_privacyOptionLabel_gkaci_952",c4="_privacyOptionDescription_gkaci_959",d4="_privacyValue_gkaci_966",u4="_privacyValueIcon_gkaci_973",f4="_externalLinkRow_gkaci_982",p4="_externalLinkRowMenu_gkaci_1001",m4="_externalLinkNavChevron_gkaci_1018",v4="_publicLinkText_gkaci_1038",h4="_publicLinkTitle_gkaci_1045",g4="_publicLinkDescription_gkaci_1052",b4="_directoryCard_gkaci_1059",y4="_directoryAvatars_gkaci_1078",_4="_directoryAvatarsImage_gkaci_1084",x4="_directoryText_gkaci_1091",k4="_directoryTitle_gkaci_1099",w4="_directoryDescription_gkaci_1106",C4="_directoryHeader_gkaci_1114",E4="_directoryBody_gkaci_1123",S4="_directoryScreen_gkaci_1132",T4="_directoryOptions_gkaci_1140",I4="_directoryOptionCard_gkaci_1148",O4="_directoryOptionCardSelected_gkaci_1173",N4="_directoryOptionPreview_gkaci_1181",A4="_directoryOptionPreviewTemplate_gkaci_1192",L4="_directoryOptionCopy_gkaci_1196",R4="_directoryOptionTitle_gkaci_1203",P4="_directoryOptionBullets_gkaci_1211",M4="_directoryOptionBullet_gkaci_1211",D4="_directoryOptionBulletMark_gkaci_1231",j4="_directoryFooterBar_gkaci_1239",B4="_directoryFooter_gkaci_1239",z4="_searchWrapWithInvite_gkaci_1258",F4="_inviteSearchField_gkaci_1268",W4="_inviteChipField_gkaci_1274",$4="_inviteSearchRole_gkaci_1290",H4="_inviteChipList_gkaci_1309",U4="_inviteChip_gkaci_1274",V4="_inviteChipInput_gkaci_1325",K4="_inviteCommitButton_gkaci_1342",G4="_composeInviteBody_gkaci_1346",q4="_composeInviteChipRow_gkaci_1352",X4="_composeInviteRole_gkaci_1363",Y4="_composeInviteMessage_gkaci_1367",Z4="_composeInviteFooter_gkaci_1371",Q4="_personRoleCluster_gkaci_1379",J4="_directoryChevron_gkaci_1386",e7="_footerActions_gkaci_1393",n7="_footerActionsEnd_gkaci_1399",t7="_externalLinkScreen_gkaci_1406",r7="_externalLinkIntro_gkaci_1415",o7="_externalLinkAccessRow_gkaci_1421",i7="_externalLinkHint_gkaci_1428",a7="_externalLinkSection_gkaci_1433",l7="_externalLinkSectionTitle_gkaci_1439",s7="_externalLinkCheckboxList_gkaci_1447",c7="_expiryDropdownWrap_gkaci_1453",d7="_expiryDropdown_gkaci_1453",u7="_expiryMenu_gkaci_538",f7="_externalLinkField_gkaci_1472",p7="_externalLinkToggleRow_gkaci_1477",m7="_previousLinksList_gkaci_1490",v7="_previousLinkRow_gkaci_1496",h7="_previousLinkText_gkaci_1506",g7="_previousLinkUrl_gkaci_1514",b7="_previousLinkMeta_gkaci_1524",y7="_previousLinkActions_gkaci_1530",_7="_agentMeta_gkaci_1537",x7="_agentOwner_gkaci_1543",k7="_suggestedAgentRow_gkaci_1563",w7="_toast_gkaci_1583",R={viewport:f8,environment:p8,envTopBar:m8,envBrand:v8,envTopPills:h8,envBody:g8,envSidebar:b8,envSideItem:y8,envSideItemActive:_8,envBoard:x8,envBoardHeader:k8,envBoardTitle:w8,envBoardActions:C8,envColumns:E8,envColumn:S8,envColumnHead:T8,envCard:I8,backdrop:O8,backdropBare:N8,modal:A8,header:L8,headerMenu:R8,headerMenuWithTabs:P8,title:M8,headerLeading:D8,headerActions:j8,copyLinkButton:B8,requestedTag:z8,requestInviteResult:F8,searchResultName:W8,body:$8,attentionBanner:H8,searchWrap:U8,searchField:V8,searchDropdown:K8,searchDropdownMenu:G8,searchSectionTitle:q8,searchResults:X8,searchResult:Y8,highlighted:Z8,searchResultText:Q8,searchResultTitle:J8,tabs:e9,listSection:n9,sectionTitle:t9,listSectionTitle:r9,peopleList:o9,generalAccessInList:i9,generalAccessRow:a9,generalAccessRowMenu:l9,generalAccessRowEntity:s9,generalAccessNavRow:c9,personRow:d9,agentRow:u9,personRowMenu:f9,roleDropdownWrap:p9,personInfo:m9,personNameRow:v9,personName:h9,externalLabel:g9,personTitle:b9,roleMenuButton:y9,roleMenuReadonly:_9,selectionMenuTrigger:x9,roleDropdown:k9,privacyMenuButton:w9,expiryMenuButton:C9,privacyMenuReadonly:E9,personRoleReadonly:S9,roleMenu:T9,roleOption:I9,roleOptionLabel:O9,roleValue:N9,ownerCrown:A9,roleOptionDescription:L9,roleOptionAction:R9,roleOptionActionIcon:P9,footer:M9,footerWithScroll:D9,footerAccess:j9,generalAccessEntity:B9,generalAccessNavMain:z9,generalAccessNavRoleReadonly:F9,shareSettingsScreen:W9,shareSettingsSection:$9,shareSettingsTitle:H9,shareSettingsSubtitle:U9,shareSettingsHint:V9,shareSettingsDropdown:K9,shareSettingsDivider:G9,shareSettingsCheckbox:q9,shareSettingsCheckboxBlock:X9,shareSettingsFooter:Y9,privacyDropdownWrap:Z9,privacyAccessAvatar:Q9,privacyAccessAvatarIcon:J9,generalAccessEntityText:e4,generalAccessEntityLabel:n4,generalAccessEntityDescription:t4,privacyDropdown:r4,privacyMenu:o4,privacyOption:i4,privacyOptionIcon:a4,privacyOptionText:l4,privacyOptionLabel:s4,privacyOptionDescription:c4,privacyValue:d4,privacyValueIcon:u4,externalLinkRow:f4,externalLinkRowMenu:p4,externalLinkNavChevron:m4,publicLinkText:v4,publicLinkTitle:h4,publicLinkDescription:g4,directoryCard:b4,directoryAvatars:y4,directoryAvatarsImage:_4,directoryText:x4,directoryTitle:k4,directoryDescription:w4,directoryHeader:C4,directoryBody:E4,directoryScreen:S4,directoryOptions:T4,directoryOptionCard:I4,directoryOptionCardSelected:O4,directoryOptionPreview:N4,directoryOptionPreviewTemplate:A4,directoryOptionCopy:L4,directoryOptionTitle:R4,directoryOptionBullets:P4,directoryOptionBullet:M4,directoryOptionBulletMark:D4,directoryFooterBar:j4,directoryFooter:B4,searchWrapWithInvite:z4,inviteSearchField:F4,inviteChipField:W4,inviteSearchRole:$4,inviteChipList:H4,inviteChip:U4,inviteChipInput:V4,inviteCommitButton:K4,composeInviteBody:G4,composeInviteChipRow:q4,composeInviteRole:X4,composeInviteMessage:Y4,composeInviteFooter:Z4,personRoleCluster:Q4,directoryChevron:J4,footerActions:e7,footerActionsEnd:n7,externalLinkScreen:t7,externalLinkIntro:r7,externalLinkAccessRow:o7,externalLinkHint:i7,externalLinkSection:a7,externalLinkSectionTitle:l7,externalLinkCheckboxList:s7,expiryDropdownWrap:c7,expiryDropdown:d7,expiryMenu:u7,externalLinkField:f7,externalLinkToggleRow:p7,previousLinksList:m7,previousLinkRow:v7,previousLinkText:h7,previousLinkUrl:g7,previousLinkMeta:b7,previousLinkActions:y7,agentMeta:_7,agentOwner:x7,suggestedAgentRow:k7,toast:w7},C7=""+new URL("directory-avatars-CpmYgxk4.png",import.meta.url).href,E7=""+new URL("directory-template-CSvUINmE.png",import.meta.url).href,S7=""+new URL("directory-ready-CGvIO9a1.png",import.meta.url).href,T7="_agentAvatarLarge_6435t_1",I7="_agentAvatarMedium_6435t_5",O7="_agentAvatarSmall_6435t_9",N7="_agentAvatarXs_6435t_13",kc={agentAvatarLarge:T7,agentAvatarMedium:I7,agentAvatarSmall:O7,agentAvatarXs:N7},A7={large:kc.agentAvatarLarge,medium:kc.agentAvatarMedium,small:kc.agentAvatarSmall,xs:kc.agentAvatarXs},tg=({size:e,avatarContentWrapperClassName:r,...o})=>b.jsx(_a,{...o,size:e,type:"img",square:!0,avatarContentWrapperClassName:oe(e?A7[e]:void 0,r)}),hb=""+new URL("person-01-Cs8h4rWU.png",import.meta.url).href,L7=""+new URL("person-02-CpKuHvez.png",import.meta.url).href,R7=""+new URL("person-03-XMKLma9l.png",import.meta.url).href,P7=""+new URL("person-04-wPEZ4dob.png",import.meta.url).href,em=""+new URL("person-05-BjW7DaoV.png",import.meta.url).href,gb=""+new URL("person-06-D8kwNbO5.png",import.meta.url).href,bb=""+new URL("person-07-m8N-WHDP.png",import.meta.url).href,nm=""+new URL("person-08-BkIU2ON_.png",import.meta.url).href,tm=""+new URL("person-09-g6_30LfU.png",import.meta.url).href,yb=""+new URL("agent-01-CYGJ87_f.png",import.meta.url).href,_b=""+new URL("agent-02-BALz2NWK.png",import.meta.url).href,xb=""+new URL("agent-03-BmqXC8o2.png",import.meta.url).href,M7=""+new URL("agent-04-CMpoDV4q.png",import.meta.url).href,D7=""+new URL("agent-05-BrnjUwim.png",import.meta.url).href,j7=""+new URL("agent-06--j8iZYY9.png",import.meta.url).href,kb=[{id:"ron-yakov",name:"Ron Yakov",title:"Corporate Controller Group Lead",initials:"RY",avatarColor:"done-green",photoUrl:hb},{id:"maya-cohen",name:"Maya Cohen",title:"Product Manager",initials:"MC",avatarColor:"bright-blue",photoUrl:nm},{id:"alex-kim",name:"Alex Kim",title:"Design Ops",initials:"AK",avatarColor:"purple",photoUrl:tm}],B7=[...kb,{id:"liya-cohen",name:"Liya Cohen",title:"UX Writer",initials:"LC",avatarColor:"purple",photoUrl:nm},{id:"jordan-lee-guest",name:"Jordan Lee",title:"Engineering Manager",initials:"JL",avatarColor:"bright-blue",photoUrl:em},{id:"priya-shah-guest",name:"Priya Shah",title:"Customer Success",initials:"PS",avatarColor:"purple",photoUrl:gb},{id:"omar-hassan-guest",name:"Omar Hassan",title:"Solutions Architect",initials:"OH",avatarColor:"dark_indigo",photoUrl:bb},{id:"ben-ross-guest",name:"Ben Ross",title:"Data Analyst",initials:"BR",avatarColor:"egg_yolk",photoUrl:tm}],rm=[{id:"ron-yakar",name:"Ron Yakar (you)",title:"Senior UX Writer",initials:"RY",avatarColor:"grass_green",photoUrl:hb,role:"owner",isYou:!0},{id:"gabriella-diaz",name:"gabriella.diaz@studio.co",title:"gabriella.diaz@studio.co",initials:"GD",avatarColor:"bright-blue",photoUrl:L7,role:"viewer",isExternal:!0},{id:"naama",name:"Naama Yeffet",title:"Experienced Product Designer",initials:"NY",avatarColor:"done-green",photoUrl:P7,role:"editor"},{id:"dana-levi",name:"Dana Levi",title:"Product Designer",initials:"DL",avatarColor:"done-green",photoUrl:R7,role:"viewer"},{id:"sam-carter",name:"Sam Carter",title:"Software Engineer",initials:"SC",avatarColor:"teal",photoUrl:em,role:"editor"}],wb=[{id:"jordan-lee",name:"Jordan Lee",title:"Engineering Manager",initials:"JL",avatarColor:"bright-blue",photoUrl:em,role:"editor"},{id:"priya-shah",name:"Priya Shah",title:"Customer Success",initials:"PS",avatarColor:"purple",photoUrl:gb,role:"contributor"},{id:"omar-hassan",name:"Omar Hassan",title:"Solutions Architect",initials:"OH",avatarColor:"dark_indigo",photoUrl:bb,role:"viewer"},{id:"lisa-chen",name:"Lisa Chen",title:"Marketing Lead",initials:"LC",avatarColor:"lipstick",photoUrl:nm,role:"editor"},{id:"ben-ross",name:"Ben Ross",title:"Data Analyst",initials:"BR",avatarColor:"egg_yolk",photoUrl:tm,role:"viewer"}],z7=[...rm,...wb.slice(0,3)],F7=[...rm,...wb],W7=rm.filter(e=>e.isYou),$7=[{id:"suggest-jessica",name:"Jessica, Personal assistant",description:"I'll help you organise all of your tasks and thoughts",avatarUrl:yb},{id:"suggest-lori-analyst",name:"Lori, Analyst",description:"I'll help you organise all of your tasks and thoughts",avatarUrl:_b},{id:"suggest-lori-pm",name:"Lori, Product manager",description:"I'll help you organise all of your tasks and thoughts",avatarUrl:xb}],rg=[{id:"jessica",name:"Jessica, Personal assistant",ownerName:"Naama Yeffet",role:"owner",avatarUrl:yb},{id:"lori",name:"Lori, Analyst",ownerName:"Ron Yakar",role:"viewer",avatarUrl:_b},{id:"nova",name:"Nova, Research agent",ownerName:"Dana Levi",role:"editor",avatarUrl:xb},{id:"atlas",name:"Atlas, Ops agent",ownerName:"Sam Carter",role:"contributor",avatarUrl:M7},{id:"mira",name:"Mira, Writing agent",ownerName:"Maya Cohen",role:"viewer",avatarUrl:D7},{id:"kite",name:"Kite, Support agent",ownerName:"Alex Kim",role:"viewer",avatarUrl:j7}],om=[{value:"owner",label:"Owner",description:"Manage the board and edit everything."},{value:"editor",label:"Editor",description:"View and edit everything on this board."},{value:"contributor",label:"Contributor",description:"Can create and edit items."},{value:"assigned-contributor",label:"Assigned contributor",description:"Only edit items assigned to them."},{value:"viewer",label:"Viewer",description:"Only view the board and add updates."}],H7=[{value:"editor",label:"Editor",description:"View and edit everything on this board."},{value:"contributor",label:"Contributor",description:"Can create and edit items."},{value:"assigned-contributor",label:"Assigned contributor",description:"Only edit items assigned to them."},{value:"viewer",label:"Viewer",description:"Only view the board and add updates."}],fd={value:"edit-permissions",label:"Edit permissions"},U7=[{value:720,label:"720",note:"Figma baseline · ~700px bucket"},{value:800,label:"800",note:"Common laptop height"},{value:900,label:"900",note:"Most common customer height"},{value:1080,label:"1080",note:"Large desktop displays"}],pd=[{value:"workspace",label:"Workspace",areaLabel:"workspace"},{value:"board",label:"Board",areaLabel:"board"},{value:"dataset",label:"Dataset",areaLabel:"dataset"},{value:"dashboard",label:"Dashboard",areaLabel:"dashboard"},{value:"doc",label:"Doc",areaLabel:"doc"},{value:"project",label:"Project",areaLabel:"project"},{value:"portfolio",label:"Portfolio",areaLabel:"portfolio"},{value:"board-view",label:"Board view",areaLabel:"board view"},{value:"form",label:"Form",areaLabel:"form"},{value:"canvas",label:"Canvas",areaLabel:"canvas"},{value:"vibe-app",label:"Vibe App",areaLabel:"Vibe App"},{value:"workflow",label:"Workflow",areaLabel:"workflow"},{value:"agent",label:"Agent",areaLabel:"agent"},{value:"notetaker",label:"NoteTaker",areaLabel:"meeting"}];function V7(e){var r;return((r=pd.find(o=>o.value===e))==null?void 0:r.areaLabel)??"board"}const xo={showGeneralAccess:!0,showPublicLink:!1,showAddToDirectory:!1,showExport:!1},gf={showGeneralAccess:!0,showPublicLink:!0,showAddToDirectory:!1,showExport:!1},K7={workspace:{...xo,tabsMode:"no-tabs",generalAccessRoleMode:"none"},board:{...xo,tabsMode:"no-tabs",generalAccessRoleMode:"editable"},dataset:{...xo,tabsMode:"no-tabs",generalAccessRoleMode:"editable"},dashboard:{...xo,tabsMode:"no-tabs",generalAccessRoleMode:"none"},doc:{...gf,tabsMode:"no-tabs",generalAccessRoleMode:"editable"},project:{...xo,tabsMode:"no-tabs",generalAccessRoleMode:"editable"},portfolio:{...xo,tabsMode:"no-tabs",generalAccessRoleMode:"editable"},"board-view":{...gf,tabsMode:"no-tabs",generalAccessRoleMode:"editable"},form:{...xo,tabsMode:"no-tabs",generalAccessRoleMode:"editable"},canvas:{...xo,tabsMode:"no-tabs",generalAccessRoleMode:"none"},"vibe-app":{...xo,tabsMode:"no-tabs",generalAccessRoleMode:"none"},workflow:{...xo,tabsMode:"no-tabs",generalAccessRoleMode:"none"},agent:{...xo,showAddToDirectory:!0,tabsMode:"no-tabs",generalAccessRoleMode:"none"},notetaker:{...gf,tabsMode:"with-tabs",generalAccessRoleMode:"editable"}};function Nc(e){return K7[e]}const Hf=/^[^\s@]+@[^\s@]+\.[^\s@]+$/i,G7=e=>b.jsx("svg",{width:"16",height:"16",viewBox:"0 0 16 16",fill:"none",xmlns:"http://www.w3.org/2000/svg","aria-hidden":"true",...e,children:b.jsx("path",{d:"M2.39707 3.1998C2.39707 2.4266 3.02387 1.7998 3.79707 1.7998H12.2031C12.9763 1.7998 13.6031 2.4266 13.6031 3.1998V12.7998C13.6031 12.8677 13.5983 12.9345 13.589 12.9998H14.5968C14.9282 12.9998 15.1968 13.2684 15.1968 13.5998C15.1968 13.9312 14.9282 14.1998 14.5968 14.1998H12.2031H3.79707H1.40313C1.07175 14.1998 0.803125 13.9312 0.803125 13.5998C0.803125 13.2684 1.07175 12.9998 1.40313 12.9998H2.41124C2.4019 12.9345 2.39707 12.8677 2.39707 12.7998V3.1998ZM3.79707 12.9998H5.61148C5.60211 12.9344 5.59726 12.8675 5.59726 12.7996V10.203C5.59726 9.42976 6.22407 8.80296 6.99726 8.80296H9.0032C9.77632 8.80296 10.4032 9.42976 10.4032 10.203V12.7996C10.4032 12.8675 10.3983 12.9344 10.389 12.9998H12.2031C12.3136 12.9998 12.4031 12.9102 12.4031 12.7998V3.1998C12.4031 3.08934 12.3136 2.9998 12.2031 2.9998H3.79707C3.68661 2.9998 3.59707 3.08934 3.59707 3.1998V12.7998C3.59707 12.9102 3.68661 12.9998 3.79707 12.9998ZM6.99726 10.003C6.88681 10.003 6.79726 10.0925 6.79726 10.203V12.7996C6.79726 12.91 6.88681 12.9996 6.99726 12.9996H9.0032C9.1136 12.9996 9.2032 12.91 9.2032 12.7996V10.203C9.2032 10.0925 9.1136 10.003 9.0032 10.003H6.99726ZM7.20005 4.7998C7.20005 5.24163 6.84188 5.5998 6.40005 5.5998C5.95822 5.5998 5.60005 5.24163 5.60005 4.7998C5.60005 4.35797 5.95822 3.9998 6.40005 3.9998C6.84188 3.9998 7.20005 4.35797 7.20005 4.7998ZM6.40005 7.9998C6.84188 7.9998 7.20005 7.64163 7.20005 7.1998C7.20005 6.75797 6.84188 6.3998 6.40005 6.3998C5.95822 6.3998 5.60005 6.75797 5.60005 7.1998C5.60005 7.64163 5.95822 7.9998 6.40005 7.9998ZM10.4001 4.7998C10.4001 5.24163 10.0418 5.5998 9.60008 5.5998C9.15824 5.5998 8.80008 5.24163 8.80008 4.7998C8.80008 4.35797 9.15824 3.9998 9.60008 3.9998C10.0418 3.9998 10.4001 4.35797 10.4001 4.7998ZM9.60008 7.9998C10.0418 7.9998 10.4001 7.64163 10.4001 7.1998C10.4001 6.75797 10.0418 6.3998 9.60008 6.3998C9.15824 6.3998 8.80008 6.75797 8.80008 7.1998C8.80008 7.64163 9.15824 7.9998 9.60008 7.9998Z",fillRule:"evenodd",clipRule:"evenodd",fill:"currentColor"})});function md(e){return[{value:"private",label:e.privacySpecificPeople,description:e.privacySpecificPeopleDesc,Icon:ub},{value:"main",label:e.privacyAnyoneInAccount,description:e.privacyAnyoneInAccountDesc,Icon:G7},{value:"shareable",label:e.privacyAnyoneWithLink,description:e.privacyAnyoneWithLinkDesc,Icon:Jp}]}function hs(e,r){const o=md(r);return o.find(i=>i.value===e)??o[0]}function og(e,r,o){return e==="main"?r==="viewer"?o.gaGroupCanView:r==="contributor"||r==="assigned-contributor"?o.gaGroupCanContribute:o.gaGroupCanEdit:hs(e,o).description}function bf(e,r){return e==="main"?r.accountAccessLabel:hs(e,r).label}function q7(e,r){return e==="main"?r.v2HintAccount:e==="shareable"?r.v2HintShareable:r.v2HintPrivate}function X7(e){return e==="viewer"?"view":"edit"}function Y7(e){return e==="view"?"viewer":"editor"}function Cb(e){return[{value:"view",label:e.roleViewer},{value:"edit",label:e.roleEditor}]}function Z7(e,r){const o=Cb(r);return o.find(i=>i.value===e)??o[1]}function sl(e,r){switch(r){case"owner":return e.roleOwner;case"editor":case"default-editor":return e.roleEditor;case"contributor":return e.roleContributor;case"assigned-contributor":return e.roleAssignedContributor;case"viewer":return e.roleViewer;default:return r}}function ig({privacy:e}){const r=fl(),{Icon:o,label:i}=hs(e,r);return b.jsx("div",{className:R.privacyAccessAvatar,"aria-hidden":!0,title:i,children:b.jsx(o,{className:R.privacyAccessAvatarIcon})})}function Eb({value:e,onChange:r,trigger:o}){const i=fl();return b.jsx(sd,{className:R.privacyMenuButton,closeMenuOnItemClick:!0,dialogClassName:"invite-share-role-menu",dialogPosition:"bottom-start",zIndex:1e3,"aria-label":i.generalAccess,triggerElement:o,children:b.jsx(ul,{id:"general-access-privacy-menu",size:"medium",children:md(i).map(s=>b.jsx(Fi,{title:s.label,icon:s.Icon,selected:s.value===e,onClick:()=>r(s.value)},s.value))})})}function ag(e){const r=e.trim();if(Hf.test(r))return r.slice(0,2).toUpperCase();const o=r.split(/\s+/).filter(Boolean);return o.length>=2?`${o[0][0]}${o[1][0]}`.toUpperCase():r.slice(0,2).toUpperCase()||"?"}function lg({person:e,size:r="medium"}){return e.photoUrl?b.jsx(_a,{size:r,type:"img",src:e.photoUrl,"aria-label":e.name,withoutTooltip:!0}):b.jsx(_a,{size:r,type:"text",text:e.initials,backgroundColor:e.avatarColor,"aria-label":e.name,withoutTooltip:!0})}function Q7(e,r,o){const i=e<=720?5:e<=800?6:7,s=Math.min(3,Math.max(0,r)),c=o?1:0;return Math.max(0,i-s-c)}function J7(e){return[e.showPublicLinkRow,e.showAddToDirectory].filter(Boolean).length}const Sb=[{key:"transcript",label:"Transcript"},{key:"summary",label:"Summary"},{key:"actionItems",label:"Action items"},{key:"videoAudio",label:"Video / audio"}],wc=[{value:"1",label:"1 day"},{value:"7",label:"7 days"},{value:"30",label:"30 days"},{value:"90",label:"90 days"},{value:"365",label:"1 year"},{value:"never",label:"Never expires"},{value:"custom",label:"Custom date"}],ek={transcript:!0,summary:!0,actionItems:!0,videoAudio:!1};function nk(e,r){return e==="custom"?r.trim()?`Expires ${r}`:"Custom expiry":e==="never"?"Never expires":e==="365"?"Expires in 1 year":e==="1"?"Expires in 1 day":`Expires in ${e} days`}function tk(e){const r=Sb.filter(o=>e[o.key]).map(o=>o.label);return r.length?r.join(" · "):"Nothing selected"}function sg(e,r,o,i,s){const c=e==="with-scroll"?F7:e==="empty"?W7:z7.slice(0,Q7(r,i,s));return o?c.map(u=>({...u,role:Nb(u.role,!0)})):c}function rk({accessFooter:e,showGeneralAccess:r,showPublicLink:o,showAddToDirectory:i}){const s=e==="general-and-public-link"?{showGeneralAccess:!0,showPublicLink:!0}:e==="general-only"?{showGeneralAccess:!0,showPublicLink:!1}:{};return{showGeneralAccess:r??s.showGeneralAccess??!0,showPublicLink:o??s.showPublicLink??!1,showAddToDirectory:i??!1}}function cg(e){return e==="empty"?[]:e==="with-scroll"?rg:rg.slice(0,3)}const pl=fd.value,Tb=om.filter(e=>e.value!=="owner").map(e=>({value:e.value,label:e.label,description:e.description})),ok=om.map(e=>({value:e.value,label:e.label,description:e.description})),Ib=om.filter(e=>e.value==="owner"||e.value==="contributor"||e.value==="viewer").map(e=>({value:e.value,label:e.label,description:e.description})),ik=[{options:Tb},{options:[{value:pl,label:fd.label}]}],ak=[{options:Ib},{options:[{value:pl,label:fd.label}]}];function Ob(e,r){return r==="menu"?ok:e?Ib:Tb}const Zc=H7.map(e=>({value:e.value,label:e.label,description:e.description})),lk=[{options:Zc},{options:[{value:pl,label:fd.label}]}];function Nb(e,r){return e==="default-editor"?r?"contributor":"editor":r&&e!=="owner"&&e!=="contributor"&&e!=="viewer"?"contributor":e}function sk(e,r,o="dropdown"){const i=o==="menu"?e:Nb(e,r),s=Ob(r,o);return i==="owner"?s.find(c=>c.value==="owner")??{value:"owner",label:"Owner",description:"Manage the board and edit everything."}:s.find(c=>c.value===i)??s.find(c=>c.value===(r?"contributor":"editor"))}function Uf(e){return Zc.find(r=>r.value===e)??Zc.find(r=>r.value==="editor")}function Ab({className:e}){return b.jsxs("svg",{className:e,width:"16",height:"16",viewBox:"0 0 20 20",fill:"none",xmlns:"http://www.w3.org/2000/svg","aria-hidden":"true",children:[b.jsx("path",{fillRule:"evenodd",clipRule:"evenodd",d:"M9.50454 4.60798C9.66002 4.53683 9.82901 4.5 10 4.5C10.171 4.5 10.34 4.53683 10.4955 4.60798C10.651 4.67913 10.7893 4.78294 10.9011 4.91234C10.9185 4.93248 10.9347 4.95358 10.9497 4.97554L13.5554 8.78235L16.1462 6.76057C16.1826 6.73213 16.2217 6.70731 16.263 6.68647C16.4589 6.58748 16.6783 6.54427 16.8971 6.56156C17.1159 6.57885 17.3258 6.65597 17.5038 6.78449C17.6817 6.91302 17.8209 7.08799 17.9061 7.29029C17.9904 7.49034 18.0187 7.70951 17.988 7.92432L17.1332 14.8819C17.0865 15.2356 16.785 15.5 16.4282 15.5H3.57184C3.21533 15.5 2.91391 15.236 2.86689 14.8826L2.0121 7.97663C1.9813 7.76167 2.00955 7.54233 2.09388 7.34213C2.17909 7.13983 2.31829 6.96485 2.49624 6.83633C2.67419 6.70781 2.88406 6.63069 3.10289 6.6134C3.32172 6.59611 3.54109 6.63932 3.73701 6.73831C3.77579 6.7579 3.81269 6.781 3.84725 6.80732L6.44312 8.78455L9.05026 4.97554C9.06529 4.95358 9.08154 4.93248 9.09894 4.91234C9.21071 4.78294 9.34905 4.67913 9.50454 4.60798ZM10 6.10617L12.5148 9.7802C12.6067 9.91726 12.7261 10.0337 12.8655 10.1222C13.0067 10.2118 13.1652 10.2707 13.3307 10.295C13.4961 10.3193 13.6648 10.3084 13.8258 10.2632C13.9825 10.2191 14.1284 10.1435 14.2546 10.0409L16.5058 8.2841L15.8047 14.0777H4.19465L3.49344 8.32579L5.74941 10.0441C5.87469 10.145 6.01918 10.2196 6.17417 10.2632C6.33517 10.3084 6.50389 10.3193 6.66935 10.295C6.83481 10.2707 6.99329 10.2118 7.13449 10.1222C7.27388 10.0337 7.39333 9.91724 7.48527 9.78017L10 6.10617Z",fill:"currentColor"}),b.jsx("path",{d:"M3 7.5L3.5 15H16L17 7.5L13.5 9.5L10.5 5L6 9.5L3 7.5Z",fill:"currentColor"})]})}function Lb({option:e}){return e.value===pl?b.jsxs("div",{className:R.roleOptionAction,children:[b.jsx(ud,{className:R.roleOptionActionIcon}),b.jsx("span",{children:e.label})]}):b.jsxs("div",{className:R.roleOption,children:[b.jsxs("span",{className:R.roleOptionLabel,children:[e.value==="owner"?b.jsx(Ab,{className:R.ownerCrown}):null,e.label]}),e.description&&b.jsx("span",{className:R.roleOptionDescription,children:e.description})]})}function ck({option:e}){return b.jsxs("span",{className:R.roleValue,children:[e.value==="owner"?b.jsx(Ab,{className:R.ownerCrown}):null,e.label]})}function yf(e){return b.jsx("svg",{width:"20",height:"20",viewBox:"0 0 20 20",fill:"none",xmlns:"http://www.w3.org/2000/svg","aria-hidden":!0,...e,children:b.jsx("path",{d:"M12.7604 10.5582C13.0799 10.2499 13.0799 9.75007 12.7604 9.44176L8.39672 5.23123C8.0772 4.92292 7.55916 4.92292 7.23964 5.23123C6.92012 5.53954 6.92012 6.03941 7.23964 6.34772L11.0247 10L7.23964 13.6523C6.92012 13.9606 6.92012 14.4605 7.23964 14.7688C7.55916 15.0771 8.0772 15.0771 8.39672 14.7688L12.7604 10.5582Z",fill:"currentColor"})})}function ol({children:e,leftIcon:r,className:o,size:i="small",...s}){return b.jsx(ot,{kind:"tertiary",size:i,rightIcon:sb,leftIcon:r,...s,className:oe(R.selectionMenuTrigger,o),children:e})}function Cc({role:e,onChange:r,onEditPermissions:o,ariaLabel:i,workspaceRolesOnly:s=!1,selectionControl:c="dropdown",readOnly:u=!1}){const p=fl(),m=sk(e,s,c),h={...m,label:sl(p,String(m.value))},g=Ob(s,c).map(y=>({...y,label:sl(p,String(y.value))}));return c==="menu"?u?b.jsx("div",{className:R.roleDropdownWrap,children:b.jsx("span",{className:R.personRoleReadonly,"aria-label":i,children:h.label})}):b.jsx("div",{className:R.roleDropdownWrap,children:b.jsx(sd,{className:R.roleMenuButton,closeMenuOnItemClick:!0,dialogClassName:"invite-share-role-menu",dialogPosition:"bottom-end",zIndex:1e3,"aria-label":i,triggerElement:y=>b.jsx(ol,{...y,children:h.label}),children:b.jsxs(ul,{id:"person-role-menu",size:"medium",children:[g.map(y=>b.jsx(Fi,{title:y.label,selected:y.value===h.value,onClick:()=>r(y.value)},y.value)),b.jsx(sp,{}),b.jsx(Fi,{title:p.editPermissions,icon:ud,onClick:o})]})})}):b.jsx("div",{className:R.roleDropdownWrap,children:b.jsx(ha,{className:R.roleDropdown,size:"medium",clearable:!1,options:s?ak:ik,withGroupDivider:!0,maxMenuHeight:220,menuWrapperClassName:oe(R.roleMenu,"invite-share-role-menu"),optionRenderer:y=>b.jsx(Lb,{option:y}),valueRenderer:y=>b.jsx(ck,{option:y}),value:h,onChange:y=>{if(y!=null&&y.value){if(y.value===pl){o();return}r(y.value)}},"aria-label":i})})}function _f({role:e,onChange:r,onEditPermissions:o,readOnly:i=!1,selectionControl:s="dropdown"}){const c=fl(),u=Uf(e),p={...u,label:sl(c,String(u.value))};return s==="menu"?i?b.jsx("div",{className:R.roleDropdownWrap,children:b.jsx("div",{className:R.roleMenuReadonly,"aria-label":"General access role",children:p.label})}):b.jsx("div",{className:R.roleDropdownWrap,children:b.jsx(sd,{className:R.roleMenuButton,closeMenuOnItemClick:!0,dialogClassName:"invite-share-role-menu",dialogPosition:"bottom-end",zIndex:1e3,"aria-label":"General access role",triggerElement:m=>b.jsx(ol,{...m,children:p.label}),children:b.jsxs(ul,{id:"general-access-role-menu",size:"medium",children:[Zc.map(m=>b.jsx(Fi,{title:sl(c,String(m.value)),selected:m.value===p.value,onClick:()=>r(m.value)},m.value)),b.jsx(sp,{}),b.jsx(Fi,{title:c.editPermissions,icon:ud,onClick:o})]})})}):b.jsx("div",{className:R.roleDropdownWrap,children:b.jsx(ha,{className:R.roleDropdown,size:"medium",clearable:!1,readOnly:i,options:lk,withGroupDivider:!0,maxMenuHeight:220,menuWrapperClassName:oe(R.roleMenu,"invite-share-role-menu"),optionRenderer:m=>b.jsx(Lb,{option:m}),valueRenderer:m=>m.label,value:p,onChange:m=>{if(m!=null&&m.value){if(m.value===pl){o();return}r(m.value)}},"aria-label":"General access role"})})}function Rb({option:e}){const r=e.Icon;return b.jsxs("div",{className:R.privacyOption,children:[b.jsx(r,{className:R.privacyOptionIcon}),b.jsxs("div",{className:R.privacyOptionText,children:[b.jsx("span",{className:R.privacyOptionLabel,children:e.label}),b.jsx("span",{className:R.privacyOptionDescription,children:e.description})]})]})}function Vf({option:e}){const r=e.Icon;return b.jsxs("div",{className:R.privacyValue,children:[b.jsx(r,{className:R.privacyValueIcon}),b.jsx("span",{children:e.label})]})}function dk({value:e,onChange:r,readOnly:o=!1,selectionControl:i="dropdown"}){const s=fl(),c=hs(e,s);if(i==="menu"){if(o)return b.jsx("div",{className:R.privacyDropdownWrap,children:b.jsx("div",{className:R.privacyMenuReadonly,"aria-label":s.generalAccess,children:b.jsx(Vf,{option:c})})});const u=c.Icon;return b.jsx("div",{className:R.privacyDropdownWrap,children:b.jsx(Eb,{value:e,onChange:r,trigger:p=>b.jsx(ol,{...p,leftIcon:u,children:c.label})})})}return b.jsx("div",{className:R.privacyDropdownWrap,children:b.jsx(ha,{className:R.privacyDropdown,size:"medium",clearable:!1,readOnly:o,options:md(s),maxMenuHeight:280,menuWrapperClassName:oe(R.privacyMenu,"invite-share-role-menu"),optionRenderer:u=>b.jsx(Rb,{option:u}),valueRenderer:u=>b.jsx(Vf,{option:u}),value:c,onChange:u=>{u!=null&&u.value&&r(u.value)},"aria-label":s.generalAccess})})}function uk({onShare:e}){const r=fl();return b.jsx(N5,{className:R.attentionBanner,compact:!0,icon:!1,text:r.attentionText,link:{text:r.attentionLink,href:"#",disableNavigation:!0,onClick:e}})}function fk(){return b.jsxs("div",{className:R.environment,"aria-hidden":"true",children:[b.jsxs("div",{className:R.envTopBar,children:[b.jsx("div",{className:R.envBrand}),b.jsxs("div",{className:R.envTopPills,children:[b.jsx("span",{}),b.jsx("span",{}),b.jsx("span",{})]})]}),b.jsxs("div",{className:R.envBody,children:[b.jsxs("div",{className:R.envSidebar,children:[b.jsx("div",{className:R.envSideItem}),b.jsx("div",{className:R.envSideItem}),b.jsx("div",{className:R.envSideItem}),b.jsx("div",{className:oe(R.envSideItem,R.envSideItemActive)}),b.jsx("div",{className:R.envSideItem})]}),b.jsxs("div",{className:R.envBoard,children:[b.jsxs("div",{className:R.envBoardHeader,children:[b.jsx("div",{className:R.envBoardTitle}),b.jsxs("div",{className:R.envBoardActions,children:[b.jsx("span",{}),b.jsx("span",{})]})]}),b.jsx("div",{className:R.envColumns,children:[0,1,2,3].map(e=>b.jsxs("div",{className:R.envColumn,children:[b.jsx("div",{className:R.envColumnHead}),b.jsx("div",{className:R.envCard}),b.jsx("div",{className:R.envCard}),b.jsx("div",{className:R.envCard})]},e))})]})]})]})}function dg({useCase:e="workspace",accessFooter:r,showGeneralAccess:o,showPublicLink:i,showAddToDirectory:s,tabsMode:c="no-tabs",listVariant:u="max-no-scroll",generalAccessRoleMode:p="none",assetPrivacyType:m="private",onAssetPrivacyTypeChange:h,copyLinkPosition:g="footer",externalLinkEntry:y="footer-row",attentionBoxPlacement:_="off",screenHeight:S=720,showEnvironment:O=!0,selectionControl:w="dropdown",designVersion:C,inviteActionVersion:L,copy:M,className:P}){const I=f.useMemo(()=>l8(M),[M]),T=!!L,j=L==="v1",Q=L==="v2",z=L==="v3",ne=C==="v2",q=C==="v3",W=C==="v4",ie=q||W||T,F=ne||W,V=rk({accessFooter:r,showGeneralAccess:o,showPublicLink:i,showAddToDirectory:s}),pe=V.showPublicLink&&y==="copy-menu",re=V.showPublicLink&&y==="footer-row",te=re&&W,A=re&&!W,$=V.showGeneralAccess&&!ie,Z=V.showGeneralAccess&&ie,N=$||A||V.showAddToDirectory,B=J7({showPublicLinkRow:re,showAddToDirectory:V.showAddToDirectory}),J=c==="with-tabs",[H,se]=f.useState(0),[G,X]=f.useState(""),[me,le]=f.useState(!1),[_e,Te]=f.useState(0),[Pe,Se]=f.useState([]),[nn,qe]=f.useState("viewer"),[on,Xe]=f.useState(!0),[dn,Ie]=f.useState(""),[Me,we]=f.useState(!1),je=e==="workspace"&&w!=="menu"&&!T,[Fe,Ze]=f.useState(()=>sg(u,S,je,B,J)),[un,fn]=f.useState(()=>cg(u)),[Oe,Ae]=f.useState("main"),[ln,kn]=f.useState("template"),[_n,Fn]=f.useState(m),[On,it]=f.useState("edit"),[Wn,wn]=f.useState(!0),[at,ft]=f.useState(ek),[$n,pt]=f.useState("30"),[Rn,Pn]=f.useState(""),[lt,hn]=f.useState(!1),[St,Hn]=f.useState(""),[an,gn]=f.useState([{id:"prev-1",url:"https://monday.com/p/share/ntk-8f2a",createdLabel:"Created 12 days ago",expiresLabel:"Expires in 18 days",hasPassword:!0,shareSummary:"Transcript · Summary · Action items"}]),[Ln,qn]=f.useState("editor"),[_t,ir]=f.useState(m),[Ut,Vt]=f.useState(null),[tt,Xn]=f.useState(!1),[mt,Mn]=f.useState(!1),_r=f.useRef(null),Kt=f.useRef(null),Dn=f.useRef(null),At=f.useRef(null),xr=f.useRef(null),Tt=J,Lt=Math.min(Math.round(S*.8),700),qr=u==="empty",Dt=Tt&&H===1,st=!Dt&&G.trim().length>0&&me,ar=V7(e),Pr=g==="header",Ue=p==="readonly",Gt=Dt?qr?I.suggestedAgents:I.agentsWithAccess:ie?I.whoHasAccess:I.peopleWithAccess;f.useEffect(()=>{Ze(sg(u,S,je,B,J)),fn(cg(u))},[u,S,je,B,J]),f.useEffect(()=>{se(0),X(""),le(!1),Se([]),qe("viewer"),Xe(!0),Ie(""),we(!1),Ae("main")},[c,L]),f.useEffect(()=>{ir(m)},[m]),f.useEffect(()=>{we(!1)},[_]),f.useEffect(()=>{!V.showPublicLink&&Oe==="external-link"&&Ae("main")},[V.showPublicLink,Oe]),f.useEffect(()=>{!V.showAddToDirectory&&Oe==="agent-directory"&&Ae("main")},[V.showAddToDirectory,Oe]),f.useEffect(()=>{!z&&Oe==="compose-invite"&&Ae("main")},[z,Oe]),f.useEffect(()=>{if(Oe!=="external-link"){Xn(!1);return}const U=Dn.current;if(!U)return;const Ce=()=>{const yn=U.scrollHeight>U.clientHeight+1&&U.scrollTop+U.clientHeight<U.scrollHeight-1;Xn(yn)};Ce(),U.addEventListener("scroll",Ce,{passive:!0});const $e=new ResizeObserver(Ce);return $e.observe(U),()=>{U.removeEventListener("scroll",Ce),$e.disconnect()}},[Oe,at,$n,Rn,lt,St,an,Lt]),f.useEffect(()=>{if(Oe!=="main"||st){Mn(!1);return}let U=0;const Ce=()=>{cancelAnimationFrame(U),U=requestAnimationFrame(()=>{const xn=At.current;if(!xn){Mn(!1);return}const Zt=xn.scrollHeight>xn.clientHeight+1&&xn.scrollTop+xn.clientHeight<xn.scrollHeight-1;Mn(Zt)})};Ce();const $e=At.current;$e==null||$e.addEventListener("scroll",Ce,{passive:!0});const yn=new ResizeObserver(Ce);return $e&&yn.observe($e),Kt.current&&yn.observe(Kt.current),xr.current&&yn.observe(xr.current),()=>{cancelAnimationFrame(U),$e==null||$e.removeEventListener("scroll",Ce),yn.disconnect()}},[Oe,st,Fe,un,H,u,_,N,Lt,Tt,Pr]);const qt=U=>{ir(U),h==null||h(U)},Xt=f.useMemo(()=>{const U=G.trim().toLowerCase();return U?kb.filter(Ce=>Ce.name.toLowerCase().includes(U)||Ce.title.toLowerCase().includes(U)):[]},[G]),It=G.trim(),jt=st&&It.length>0&&Xt.length===0,tn=It,lr=jt?1:Xt.length;f.useEffect(()=>{Te(0)},[G]),f.useEffect(()=>{if(!Ut)return;const U=window.setTimeout(()=>Vt(null),1800);return()=>window.clearTimeout(U)},[Ut]),f.useEffect(()=>{const U=Ce=>{const $e=Ce.target;_r.current&&!_r.current.contains($e)&&le(!1)};return document.addEventListener("mousedown",U),()=>document.removeEventListener("mousedown",U)},[]);const sn=U=>Vt(U),wo=U=>({id:U.id,name:U.name,title:U.title,initials:U.initials,avatarColor:U.avatarColor,photoUrl:U.photoUrl,isExternal:!1}),Bt=U=>{const Ce=U.trim();if(!Ce)return null;const $e=Hf.test(Ce);return{id:`invite-${Ce.toLowerCase()}`,name:Ce,title:$e?Ce:"Pending admin approval",initials:ag(Ce),avatarColor:"done-green",isExternal:$e}},Uo=(U,Ce,$e)=>({id:U.id,name:U.name,title:U.title,initials:U.initials,avatarColor:U.avatarColor,photoUrl:U.photoUrl,role:Ce,isExternal:U.isExternal,isPendingInvite:$e==null?void 0:$e.pending,isRequested:$e==null?void 0:$e.requested}),Yt=U=>{U.length!==0&&Ze(Ce=>{const $e=new Set(Ce.map(Zt=>Zt.id)),yn=new Set(Ce.map(Zt=>Zt.name.toLowerCase())),xn=U.filter(Zt=>!$e.has(Zt.id)&&!yn.has(Zt.name.toLowerCase()));return xn.length===0?Ce:[...xn,...Ce]})},Co=U=>{if(Q){const $e=wo(U);Se(yn=>yn.some(xn=>xn.id===$e.id)?yn:[...yn,$e]),X(""),le(!1);return}if(z){Se([wo(U)]),qe("viewer"),Xe(!0),Ie(""),X(""),le(!1),Ae("compose-invite");return}Yt([{...U,role:T?nn:je?"contributor":"editor"}]),X(""),le(!1),sn(`Invited ${U.name}`)},Xr=U=>{const Ce=Bt(U);if(!Ce)return;if(Q){Se(xn=>xn.some(Zt=>Zt.id===Ce.id)?xn:[...xn,Ce]),X(""),le(!1);return}if(z){Se([Ce]),qe("viewer"),Xe(!0),Ie(""),X(""),le(!1),Ae("compose-invite");return}if(j||T){Yt([Uo(Ce,"viewer")]),X(""),le(!1),sn(`Invited ${Ce.name}`);return}const $e=U.trim(),yn=`request-${$e.toLowerCase()}`;Ze(xn=>xn.some(Zt=>Zt.id===yn||Zt.name.toLowerCase()===$e.toLowerCase())?xn:[...xn,{id:yn,name:$e,title:Hf.test($e)?$e:"Pending admin approval",initials:ag($e),avatarColor:"bright-blue",role:je?"contributor":"viewer",isRequested:!0}]),X(""),le(!1),sn("Request sent to an admin")},sr=U=>{var yn;const Ce=Pe,$e=nn;Yt(Ce.map(xn=>Uo(xn,$e,{pending:U==null?void 0:U.pending}))),Se([]),X(""),le(!1),Ie(""),Xe(!0),qe("viewer"),Ae("main"),Ce.length===1?sn(`Invited ${((yn=Ce[0])==null?void 0:yn.name)??"guest"}`):Ce.length>1&&sn(`Invited ${Ce.length} people`)},zt=U=>{Se(Ce=>Ce.filter($e=>$e.id!==U))},Yr=U=>{const Ce=new Set([...Fe.map(xn=>xn.id),...Fe.map(xn=>xn.name.toLowerCase()),...Pe.map(xn=>xn.id)]);return[...B7.filter(xn=>!Ce.has(xn.id)&&!Ce.has(xn.name.toLowerCase()))].sort(()=>Math.random()-.5).slice(0,U).map(wo)},Vo=()=>{if(!Q&&!z){sn("Shared with participants");return}const U=Yr(3);if(U.length===0){sn("No participants left to share with");return}if(Se(U),qe("viewer"),X(""),le(!1),we(!0),z){Xe(!0),Ie(""),Ae("compose-invite");return}},Ko=(U,Ce)=>{Ze($e=>$e.map(yn=>yn.id===U?{...yn,role:Ce}:yn))},Go=(U,Ce)=>{fn($e=>$e.map(yn=>yn.id===U?{...yn,role:Ce}:yn))},Eo=U=>{if(!(!st||lr===0))if(U.key==="ArrowDown")U.preventDefault(),Te(Ce=>(Ce+1)%lr);else if(U.key==="ArrowUp")U.preventDefault(),Te(Ce=>(Ce-1+lr)%lr);else if(U.key==="Enter"){if(U.preventDefault(),jt){Xr(It);return}const Ce=Xt[_e];Ce&&Co(Ce)}else U.key==="Escape"&&le(!1)},Mr=()=>Ae("external-link"),Dr=()=>{Fn(_t),it(X7(Ln)),Ae("general-access-settings")},$i=()=>{qt(_n),qn(Y7(On)),Ae("main"),sn("Share settings saved")},So=Object.values(at).some(Boolean)&&(!lt||St.trim().length>0)&&($n!=="custom"||Rn.trim().length>0),bn=()=>{if(!So)return;const U=`link-${Date.now()}`,Ce={id:U,url:`https://monday.com/p/share/ntk-${U.slice(-4)}`,createdLabel:"Created just now",expiresLabel:nk($n,Rn),hasPassword:lt,shareSummary:tk(at)};gn($e=>[Ce,...$e]),Hn(""),hn(!1),sn("External link created")},qo=U=>{gn(Ce=>Ce.filter($e=>$e.id!==U)),sn("External link revoked")},To=b.jsx(i8,{id:"copy-link-menu",className:"invite-share-copy-menu",children:b.jsx(Fi,{title:I.createExternalLink,icon:Jp,onClick:Mr})}),co=pe?b.jsx(J0,{kind:"tertiary",size:"small",leftIcon:es,onClick:()=>sn("Link copied"),className:R.copyLinkButton,secondaryDialogContent:To,secondaryDialogClassName:"invite-share-copy-menu",shouldCloseOnClickInsideDialog:!0,"aria-label":I.copyLink,children:I.copyLink}):b.jsx(ot,{kind:"tertiary",size:"small",leftIcon:es,onClick:()=>sn("Link copied"),className:R.copyLinkButton,children:I.copyLink}),Xo=pe?b.jsx(J0,{kind:"tertiary",size:w==="menu"?"small":"medium",onClick:()=>sn("Link copied"),secondaryDialogContent:To,secondaryDialogClassName:"invite-share-copy-menu",shouldCloseOnClickInsideDialog:!0,"aria-label":I.copyLink,children:I.copyLink}):b.jsx(ot,{kind:"tertiary",size:w==="menu"?"small":"medium",onClick:()=>sn("Link copied"),children:I.copyLink}),jr=Oe==="external-link",Br=Oe==="general-access-settings",zr=Oe==="agent-directory",Fr=Oe==="compose-invite",mr=!Me&&!jr&&!Br&&!zr&&!Fr&&_==="top",vr=!Me&&!jr&&!Br&&!zr&&!Fr&&_==="footer",he=Pe.length>0,rn=()=>{kn("template"),Ae("agent-directory")},An=()=>{Ae("main"),sn(ln==="template"?"Added as a customizable template":"Added as ready to use")},jn=b.jsx(uk,{onShare:Vo}),hr=F?b.jsxs("div",{className:oe(R.generalAccessNavRow,R.generalAccessRow,R.generalAccessRowMenu,R.generalAccessRowEntity),children:[b.jsx("button",{type:"button",className:R.generalAccessNavMain,onClick:Dr,"aria-label":"Open share settings",children:b.jsxs("div",{className:R.generalAccessEntity,children:[b.jsx(ig,{privacy:_t}),b.jsxs("div",{className:R.generalAccessEntityText,children:[b.jsx("span",{className:R.generalAccessEntityLabel,children:bf(_t,I)}),b.jsx("span",{className:R.generalAccessEntityDescription,children:og(_t,Ln,I)})]})]})}),p==="editable"?b.jsx("div",{className:R.roleDropdownWrap,children:b.jsx(ol,{className:R.roleMenuButton,rightIcon:yf,onClick:Dr,"aria-label":"Open share settings",children:sl(I,Uf(Ln).value)})}):p==="readonly"?b.jsx("div",{className:R.roleDropdownWrap,children:b.jsx("div",{className:R.generalAccessNavRoleReadonly,"aria-label":"General access role",children:sl(I,Uf(Ln).value)})}):null]}):w==="menu"?b.jsxs("div",{className:oe(R.generalAccessRow,R.generalAccessRowMenu,R.generalAccessRowEntity),children:[b.jsxs("div",{className:R.generalAccessEntity,children:[b.jsx(ig,{privacy:_t}),b.jsxs("div",{className:R.generalAccessEntityText,children:[Ue?b.jsx("span",{className:R.generalAccessEntityLabel,children:bf(_t,I)}):b.jsx(Eb,{value:_t,onChange:qt,trigger:U=>b.jsx(ol,{...U,size:"xs",children:bf(_t,I)})}),b.jsx("span",{className:R.generalAccessEntityDescription,children:og(_t,Ln,I)})]})]}),(p==="readonly"||p==="editable")&&b.jsx(_f,{role:Ln,onChange:qn,onEditPermissions:()=>sn("Edit permissions"),readOnly:p==="readonly",selectionControl:"menu"})]}):b.jsxs("div",{className:R.generalAccessRow,children:[b.jsx(dk,{value:_t,onChange:qt,readOnly:Ue,selectionControl:"dropdown"}),(p==="readonly"||p==="editable")&&b.jsx(_f,{role:Ln,onChange:qn,onEditPermissions:()=>sn("Edit permissions"),readOnly:p==="readonly",selectionControl:"dropdown"})]}),Un=an.length>0?`${an.length} link${an.length===1?"":"s"} · view only`:I.externalLinkEmpty,Yo=b.jsxs("button",{type:"button",className:oe(R.generalAccessNavRow,R.generalAccessRow,R.generalAccessRowMenu,R.generalAccessRowEntity,R.externalLinkRowMenu),onClick:Mr,"aria-label":I.externalLink,children:[b.jsxs("div",{className:R.generalAccessEntity,children:[b.jsx("div",{className:R.privacyAccessAvatar,"aria-hidden":!0,children:b.jsx(es,{className:R.privacyAccessAvatarIcon})}),b.jsxs("div",{className:R.generalAccessEntityText,children:[b.jsx("span",{className:R.generalAccessEntityLabel,children:I.externalLink}),b.jsx("span",{className:R.generalAccessEntityDescription,children:Un})]})]}),b.jsx("span",{className:R.externalLinkNavChevron,"aria-hidden":!0,children:b.jsx(cb,{})})]}),ml=b.jsxs("button",{type:"button",className:R.externalLinkRow,onClick:Mr,children:[b.jsxs("div",{className:R.publicLinkText,children:[b.jsx("span",{className:R.publicLinkTitle,children:I.externalLink}),b.jsx("span",{className:R.publicLinkDescription,children:Un})]}),b.jsx(yf,{className:R.directoryChevron})]}),Zo=C==="v1"||C==="v2"||C==="v3"||C==="v4"||w==="menu"?Yo:ml,mi=b.jsxs("div",{className:R.modal,ref:Kt,role:"dialog","aria-modal":"true","aria-label":xc(I,ar),style:{height:Lt},children:[Br?b.jsxs(b.Fragment,{children:[b.jsxs("div",{className:oe(R.header,{[R.headerMenu]:w==="menu"}),children:[b.jsxs("div",{className:R.headerLeading,children:[b.jsx(wt,{icon:ns,size:"small",kind:"tertiary","aria-label":"Back",onClick:()=>Ae("main")}),b.jsx("h2",{className:R.title,children:I.shareSettingsTitle})]}),b.jsx("div",{className:R.headerActions,children:b.jsx(wt,{icon:fa,size:"small",kind:"tertiary","aria-label":"Close"})})]}),b.jsx("div",{className:R.body,children:b.jsxs("div",{className:R.shareSettingsScreen,children:[b.jsxs("div",{className:R.shareSettingsSection,children:[b.jsx("p",{className:R.shareSettingsTitle,children:I.whoCanAccess}),b.jsx(ha,{className:R.shareSettingsDropdown,size:"medium",clearable:!1,options:md(I),maxMenuHeight:280,menuWrapperClassName:oe(R.privacyMenu,"invite-share-role-menu"),optionRenderer:U=>b.jsx(Rb,{option:U}),valueRenderer:U=>b.jsx(Vf,{option:U}),value:hs(_n,I),onChange:U=>{U!=null&&U.value&&Fn(U.value)},"aria-label":I.whoCanAccess}),b.jsx("p",{className:R.shareSettingsHint,children:q7(_n,I)})]}),b.jsxs("div",{className:R.shareSettingsSection,children:[b.jsx("p",{className:R.shareSettingsSubtitle,children:I.whatCanTheyDo}),b.jsx(ha,{className:R.shareSettingsDropdown,size:"medium",clearable:!1,options:Cb(I),maxMenuHeight:220,menuWrapperClassName:oe(R.roleMenu,"invite-share-role-menu"),valueRenderer:U=>U.label,value:Z7(On,I),onChange:U=>{U!=null&&U.value&&it(U.value)},"aria-label":I.whatCanTheyDo}),b.jsx("p",{className:R.shareSettingsHint,children:On==="view"?I.accessLevelViewHint:I.accessLevelEditHint})]}),b.jsx("div",{className:R.shareSettingsDivider}),b.jsxs("div",{className:R.shareSettingsSection,children:[b.jsx("p",{className:R.shareSettingsTitle,children:"Advanced"}),b.jsx(bc,{className:R.shareSettingsCheckbox,label:I.discoverableViaSearch,checked:!0,disabled:!0}),b.jsxs("div",{className:R.shareSettingsCheckboxBlock,children:[b.jsx(bc,{className:R.shareSettingsCheckbox,label:I.viewersCanExport,checked:Wn,onChange:U=>wn(U.target.checked)}),b.jsx("p",{className:R.shareSettingsHint,children:"This setting applies to anyone in the file with can view access"})]})]})]})}),b.jsx("div",{className:R.footer,children:b.jsxs("div",{className:R.shareSettingsFooter,children:[b.jsx(ot,{kind:"secondary",size:"medium",onClick:()=>Ae("main"),children:I.cancel}),b.jsx(ot,{kind:"primary",size:"medium",onClick:$i,children:I.save})]})})]}):jr?b.jsxs(b.Fragment,{children:[b.jsxs("div",{className:R.header,children:[b.jsxs("div",{className:R.headerLeading,children:[b.jsx(wt,{icon:ns,size:"small",kind:"tertiary","aria-label":"Back",onClick:()=>Ae("main")}),b.jsx("h2",{className:R.title,children:xc(I,ar)})]}),b.jsx("div",{className:R.headerActions,children:b.jsx(wt,{icon:fa,size:"small",kind:"tertiary","aria-label":"Close"})})]}),b.jsx("div",{className:R.body,children:b.jsxs("div",{className:R.externalLinkScreen,ref:Dn,children:[b.jsxs("div",{className:R.externalLinkIntro,children:[b.jsx("p",{className:R.sectionTitle,children:I.createExternalLink}),b.jsxs("div",{className:R.externalLinkAccessRow,children:[b.jsx("p",{className:R.externalLinkHint,children:ng(I.externalLinkHint,{area:ar})}),b.jsx(_f,{role:"viewer",onChange:()=>{},onEditPermissions:()=>{},readOnly:!0,selectionControl:w})]})]}),b.jsxs("div",{className:R.externalLinkSection,children:[b.jsx("p",{className:R.externalLinkSectionTitle,children:I.whatsShared}),b.jsx("div",{className:R.externalLinkCheckboxList,children:Sb.map(U=>b.jsx(bc,{id:`share-content-${U.key}`,label:U.label,checked:at[U.key],onChange:()=>ft(Ce=>({...Ce,[U.key]:!Ce[U.key]}))},U.key))})]}),b.jsxs("div",{className:R.externalLinkSection,children:[b.jsx("p",{className:R.externalLinkSectionTitle,children:I.expiration}),b.jsx("div",{className:R.expiryDropdownWrap,children:w==="menu"?b.jsx(sd,{className:R.expiryMenuButton,closeMenuOnItemClick:!0,dialogClassName:"invite-share-role-menu",dialogPosition:"bottom-start",zIndex:1e3,"aria-label":"Link expiration",triggerElement:U=>{var Ce;return b.jsx(ol,{...U,children:((Ce=wc.find($e=>$e.value===$n))==null?void 0:Ce.label)??"Expiration"})},children:b.jsx(ul,{id:"link-expiration-menu",size:"medium",children:wc.map(U=>b.jsx(Fi,{title:U.label,selected:U.value===$n,onClick:()=>pt(U.value)},U.value))})}):b.jsx(ha,{className:R.expiryDropdown,size:"medium",clearable:!1,searchable:!1,options:wc,maxMenuHeight:260,menuWrapperClassName:oe(R.expiryMenu,"invite-share-role-menu"),valueRenderer:U=>U.label,optionRenderer:U=>U.label,value:wc.find(U=>U.value===$n),onChange:U=>{U!=null&&U.value&&pt(U.value)},"aria-label":"Link expiration"})}),$n==="custom"?b.jsx(T0,{className:R.externalLinkField,title:"Custom expiry date",placeholder:"YYYY-MM-DD",value:Rn,onChange:Pn,size:"medium"}):null]}),b.jsxs("div",{className:R.externalLinkSection,children:[b.jsxs("div",{className:R.externalLinkToggleRow,children:[b.jsxs("div",{className:R.publicLinkText,children:[b.jsx("span",{className:R.publicLinkTitle,children:"Password"}),b.jsx("span",{className:R.publicLinkDescription,children:"Require a password to open the link"})]}),b.jsx(f1,{isSelected:lt,onChange:U=>{hn(U),U||Hn("")},areLabelsHidden:!0,"aria-label":"Require password"})]}),lt?b.jsx(T0,{className:R.externalLinkField,title:"Password",placeholder:I.passwordPlaceholder,type:"password",value:St,onChange:Hn,size:"medium",icon:db}):null]}),an.length>0?b.jsxs("div",{className:R.externalLinkSection,children:[b.jsx("p",{className:R.externalLinkSectionTitle,children:"Previous links"}),b.jsx("div",{className:R.previousLinksList,children:an.map(U=>b.jsxs("div",{className:R.previousLinkRow,children:[b.jsxs("div",{className:R.previousLinkText,children:[b.jsx("div",{className:R.previousLinkUrl,title:U.url,children:U.url}),b.jsxs("div",{className:R.previousLinkMeta,children:[U.createdLabel," · ",U.expiresLabel,U.hasPassword?" · Password":""]}),b.jsx("div",{className:R.previousLinkMeta,children:U.shareSummary})]}),b.jsxs("div",{className:R.previousLinkActions,children:[b.jsx(wt,{icon:es,size:"small",kind:"tertiary","aria-label":"Copy external link",onClick:()=>sn("External link copied")}),b.jsx(wt,{icon:lb,size:"small",kind:"tertiary","aria-label":"Revoke external link",onClick:()=>qo(U.id)})]})]},U.id))})]}):null]})}),b.jsx("div",{className:oe(R.footer,{[R.footerWithScroll]:tt}),children:b.jsxs("div",{className:R.footerActionsEnd,children:[b.jsx(ot,{kind:"tertiary",size:"medium",onClick:()=>Ae("main"),children:I.cancel}),b.jsx(ot,{kind:"primary",size:"medium",disabled:!So,onClick:bn,children:I.createLink})]})})]}):zr?b.jsxs(b.Fragment,{children:[b.jsxs("div",{className:R.directoryHeader,children:[b.jsxs("div",{className:R.headerLeading,children:[b.jsx(wt,{icon:ns,size:"small",kind:"tertiary","aria-label":"Back",onClick:()=>Ae("main")}),b.jsx("h2",{className:R.title,children:I.addToDirectoryTitle})]}),b.jsx("div",{className:R.headerActions,children:b.jsx(wt,{icon:fa,size:"small",kind:"tertiary","aria-label":"Close"})})]}),b.jsx("div",{className:R.directoryBody,children:b.jsx("div",{className:R.directoryScreen,children:b.jsxs("div",{className:R.directoryOptions,role:"radiogroup","aria-label":I.addToDirectoryTitle,children:[b.jsxs("button",{type:"button",role:"radio","aria-checked":ln==="template",className:oe(R.directoryOptionCard,{[R.directoryOptionCardSelected]:ln==="template"}),onClick:()=>kn("template"),children:[b.jsx("img",{className:oe(R.directoryOptionPreview,R.directoryOptionPreviewTemplate),src:E7,alt:""}),b.jsxs("div",{className:R.directoryOptionCopy,children:[b.jsx("p",{className:R.directoryOptionTitle,children:I.directoryTemplateTitle}),b.jsxs("ul",{className:R.directoryOptionBullets,children:[b.jsxs("li",{className:R.directoryOptionBullet,children:[b.jsx("span",{className:R.directoryOptionBulletMark,"aria-hidden":!0,children:"•"}),b.jsx("span",{children:I.directoryTemplateBullet1})]}),b.jsxs("li",{className:R.directoryOptionBullet,children:[b.jsx("span",{className:R.directoryOptionBulletMark,"aria-hidden":!0,children:"•"}),b.jsx("span",{children:I.directoryTemplateBullet2})]}),b.jsxs("li",{className:R.directoryOptionBullet,children:[b.jsx("span",{className:R.directoryOptionBulletMark,"aria-hidden":!0,children:"•"}),b.jsx("span",{children:I.directoryTemplateBullet3})]})]})]})]}),b.jsxs("button",{type:"button",role:"radio","aria-checked":ln==="ready",className:oe(R.directoryOptionCard,{[R.directoryOptionCardSelected]:ln==="ready"}),onClick:()=>kn("ready"),children:[b.jsx("img",{className:R.directoryOptionPreview,src:S7,alt:""}),b.jsxs("div",{className:R.directoryOptionCopy,children:[b.jsx("p",{className:R.directoryOptionTitle,children:I.directoryReadyTitle}),b.jsxs("ul",{className:R.directoryOptionBullets,children:[b.jsxs("li",{className:R.directoryOptionBullet,children:[b.jsx("span",{className:R.directoryOptionBulletMark,"aria-hidden":!0,children:"•"}),b.jsx("span",{children:I.directoryReadyBullet1})]}),b.jsxs("li",{className:R.directoryOptionBullet,children:[b.jsx("span",{className:R.directoryOptionBulletMark,"aria-hidden":!0,children:"•"}),b.jsx("span",{children:I.directoryReadyBullet2})]}),b.jsxs("li",{className:R.directoryOptionBullet,children:[b.jsx("span",{className:R.directoryOptionBulletMark,"aria-hidden":!0,children:"•"}),b.jsx("span",{children:I.directoryReadyBullet3})]})]})]})]})]})})}),b.jsx("div",{className:R.directoryFooterBar,children:b.jsxs("div",{className:R.directoryFooter,children:[b.jsx(ot,{kind:"tertiary",size:"medium",onClick:()=>Ae("main"),children:I.cancel}),b.jsx(ot,{kind:"primary",size:"medium",color:"inverted",onClick:An,children:I.addToDirectoryCta})]})})]}):Fr?b.jsxs(b.Fragment,{children:[b.jsxs("div",{className:oe(R.header,{[R.headerMenu]:w==="menu"}),children:[b.jsxs("div",{className:R.headerLeading,children:[b.jsx(wt,{icon:ns,size:"small",kind:"tertiary","aria-label":"Back",onClick:()=>{Se([]),Ie(""),Ae("main")}}),b.jsx("h2",{className:R.title,children:xc(I,ar)})]}),b.jsx("div",{className:R.headerActions,children:b.jsx(wt,{icon:fa,size:"small",kind:"tertiary","aria-label":"Close"})})]}),b.jsxs("div",{className:oe(R.body,R.composeInviteBody),children:[b.jsxs("div",{className:R.composeInviteChipRow,children:[Pe.map(U=>U.photoUrl?b.jsx(da,{label:U.name,leftAvatar:U.photoUrl,onDelete:()=>{zt(U.id),Pe.length<=1&&Ae("main")}},U.id):b.jsx(da,{label:U.name,leftIcon:Oc,onDelete:()=>{zt(U.id),Pe.length<=1&&Ae("main")}},U.id)),b.jsx("div",{className:R.composeInviteRole,children:b.jsx(Cc,{role:nn,onChange:qe,onEditPermissions:()=>sn("Edit permissions"),ariaLabel:"Invite role",workspaceRolesOnly:!1,selectionControl:"menu"})})]}),b.jsx(bc,{label:I.notifyPeople,checked:on,onChange:U=>Xe(U.target.checked)}),b.jsx("div",{className:R.composeInviteMessage,children:b.jsx(g5,{label:I.writeAMessage,value:dn,onChange:U=>Ie(U.target.value),placeholder:I.messagePlaceholder,resize:!1,size:"large"})})]}),b.jsx("div",{className:R.footer,children:b.jsxs("div",{className:R.composeInviteFooter,children:[b.jsx(ot,{kind:"tertiary",size:"medium",onClick:()=>{Se([]),Ie(""),Ae("main")},children:I.cancel}),b.jsx(ot,{kind:"primary",size:"medium",color:"inverted",disabled:!he,onClick:()=>sr({pending:!0}),children:I.invite})]})})]}):b.jsxs(b.Fragment,{children:[b.jsxs("div",{className:oe(R.header,{[R.headerMenu]:w==="menu",[R.headerMenuWithTabs]:w==="menu"&&Tt}),children:[b.jsx("h2",{className:R.title,children:xc(I,ar)}),b.jsxs("div",{className:R.headerActions,children:[Pr?co:null,b.jsx(wt,{icon:fa,size:"small",kind:"tertiary","aria-label":"Close"})]})]}),b.jsxs("div",{className:R.body,children:[mr&&!Tt?jn:null,Tt&&b.jsx(a8,{activeTabId:H,children:b.jsxs(ab,{className:R.tabs,activeTabId:H,onTabChange:se,children:[b.jsx(eg,{children:I.tabPeople}),b.jsx(eg,{children:I.tabAgents})]})}),mr&&Tt?jn:null,b.jsxs("div",{className:oe(R.searchWrap,{[R.searchWrapWithInvite]:Q&&!Dt}),ref:_r,children:[Dt?b.jsx(B0,{className:R.searchField,value:"",debounceRate:0,onChange:()=>{},placeholder:I.agentsSearchPlaceholder,size:"medium",disabled:!0,inputAriaLabel:I.agentsSearchPlaceholder}):Q?b.jsxs(b.Fragment,{children:[b.jsx("div",{className:R.inviteSearchField,children:b.jsxs("div",{className:R.inviteChipField,children:[b.jsxs("div",{className:R.inviteChipList,children:[Pe.map(U=>U.photoUrl?b.jsx(da,{className:R.inviteChip,label:U.name,leftAvatar:U.photoUrl,size:"small",noMargin:!0,onDelete:()=>zt(U.id)},U.id):b.jsx(da,{className:R.inviteChip,label:U.name,leftIcon:Oc,size:"small",noMargin:!0,onDelete:()=>zt(U.id)},U.id)),b.jsx("input",{className:R.inviteChipInput,value:G,onChange:U=>{X(U.target.value),le(!0)},onFocus:()=>le(!0),onKeyDown:Eo,placeholder:Pe.length>0?"":I.searchPlaceholder,"aria-label":I.searchPlaceholder})]}),b.jsx("div",{className:R.inviteSearchRole,children:b.jsx(Cc,{role:nn,onChange:qe,onEditPermissions:()=>sn("Edit permissions"),ariaLabel:"Invite role",workspaceRolesOnly:!1,selectionControl:"menu"})})]})}),b.jsx(ot,{kind:"primary",size:"medium",color:"inverted",className:R.inviteCommitButton,disabled:!he,onClick:()=>sr(),children:I.invite})]}):b.jsx(B0,{className:R.searchField,value:G,debounceRate:0,onChange:U=>{X(U),le(!0)},onFocus:()=>le(!0),onKeyDown:Eo,placeholder:I.searchPlaceholder,size:"medium",inputAriaLabel:I.searchPlaceholder}),st&&b.jsxs("div",{className:oe(R.searchDropdown,{[R.searchDropdownMenu]:w==="menu"}),role:"listbox","aria-label":"People",children:[b.jsx("div",{className:R.searchSectionTitle,children:"People"}),b.jsx("div",{className:R.searchResults,children:jt?b.jsxs("button",{type:"button",role:"option","aria-selected":_e===0,className:oe(R.searchResult,R.requestInviteResult,{[R.highlighted]:_e===0}),onMouseEnter:()=>Te(0),onClick:()=>Xr(It),children:[b.jsx(_a,{size:"small",type:"icon",icon:Oc,customBackgroundColor:"#F6F7FB","aria-label":T?"Invite by email":"Request invite",withoutTooltip:!0}),b.jsx("div",{className:R.searchResultText,children:b.jsx("span",{className:R.searchResultName,children:T?It:ng(I.requestToInvite,{name:tn})})})]}):Xt.map((U,Ce)=>b.jsxs("button",{type:"button",role:"option","aria-selected":Ce===_e,className:oe(R.searchResult,{[R.highlighted]:Ce===_e}),onMouseEnter:()=>Te(Ce),onClick:()=>Co(U),children:[b.jsx(lg,{person:U,size:"small"}),b.jsxs("div",{className:R.searchResultText,children:[b.jsx("span",{className:R.searchResultName,children:U.name}),b.jsxs("span",{className:R.searchResultTitle,children:["(",U.title,")"]})]})]},U.id))})]})]}),!st&&b.jsxs("div",{className:R.listSection,children:[b.jsx("p",{className:oe(R.sectionTitle,R.listSectionTitle),children:Gt}),b.jsxs("div",{ref:At,className:R.peopleList,children:[Z&&(!Tt||H===0)?b.jsx("div",{className:R.generalAccessInList,children:hr}):null,te&&(!Tt||H===0)?b.jsx("div",{className:R.generalAccessInList,children:Zo}):null,(!Tt||H===0)&&Fe.map(U=>b.jsxs("div",{className:oe(R.personRow,{[R.personRowMenu]:w==="menu"}),children:[b.jsx(lg,{person:U}),b.jsxs("div",{className:R.personInfo,children:[b.jsxs("div",{className:R.personNameRow,children:[b.jsx("div",{className:R.personName,children:U.name}),(w==="menu"||T)&&U.isExternal?b.jsx(da,{className:R.externalLabel,label:I.externalBadge,color:"primary",size:"small",readOnly:!0,noMargin:!0}):null]}),b.jsx("div",{className:R.personTitle,children:U.title})]}),U.isRequested?b.jsx("span",{className:R.requestedTag,children:I.requested}):b.jsxs("div",{className:R.personRoleCluster,children:[U.isExternal?b.jsx(wt,{icon:mb,size:"small",kind:"tertiary","aria-label":I.resendInvite,tooltipContent:I.resendInvite,onClick:()=>sn(`Invite resent to ${U.name}`)}):null,b.jsx(Cc,{role:U.role,onChange:Ce=>Ko(U.id,Ce),onEditPermissions:()=>sn("Edit permissions"),ariaLabel:`Role for ${U.name}`,workspaceRolesOnly:je,selectionControl:w})]})]},U.id)),Dt&&!qr&&un.map(U=>b.jsxs("div",{className:oe(R.agentRow,{[R.personRowMenu]:w==="menu"}),children:[b.jsx(tg,{size:"medium",src:U.avatarUrl,"aria-label":U.name,withoutTooltip:!0}),b.jsxs("div",{className:R.personInfo,children:[b.jsx("div",{className:R.personName,children:U.name}),b.jsx("div",{className:R.agentMeta,children:b.jsx("span",{className:R.agentOwner,children:U.ownerName})})]}),b.jsx(Cc,{role:U.role,onChange:Ce=>Go(U.id,Ce),onEditPermissions:()=>sn("Edit permissions"),ariaLabel:`Role for ${U.name}`,workspaceRolesOnly:je,selectionControl:w})]},U.id)),Dt&&qr&&$7.map(U=>b.jsxs("button",{type:"button",className:oe(R.agentRow,R.suggestedAgentRow),onClick:()=>sn(`Suggested ${U.name}`),children:[b.jsx(tg,{size:"medium",src:U.avatarUrl,"aria-label":U.name,withoutTooltip:!0}),b.jsxs("div",{className:R.personInfo,children:[b.jsx("div",{className:R.personName,children:U.name}),b.jsx("div",{className:R.agentOwner,children:U.description})]})]},U.id))]})]})]}),b.jsxs("div",{ref:xr,className:oe(R.footer,{[R.footerWithScroll]:mt}),children:[N&&b.jsxs("div",{className:R.footerAccess,children:[$&&b.jsxs(b.Fragment,{children:[b.jsx("p",{className:R.sectionTitle,children:I.generalAccess}),hr]}),A?Zo:null,V.showAddToDirectory&&b.jsxs("button",{type:"button",className:R.directoryCard,onClick:rn,children:[b.jsx("div",{className:R.directoryAvatars,"aria-hidden":"true",children:b.jsx("img",{className:R.directoryAvatarsImage,src:C7,alt:"",width:63,height:44})}),b.jsxs("div",{className:R.directoryText,children:[b.jsx("span",{className:R.directoryTitle,children:I.addToDirectory}),b.jsx("span",{className:R.directoryDescription,children:I.addToDirectoryDescription})]}),b.jsx(yf,{className:R.directoryChevron})]})]}),Pr?null:b.jsxs("div",{className:R.footerActions,children:[Xo,b.jsx(ot,{kind:"primary",size:"medium",children:I.done})]}),vr?jn:null]})]}),Ut&&b.jsx("div",{className:R.toast,children:Ut})]}),Io=U=>b.jsx(vb.Provider,{value:I,children:U});return Io(O?b.jsxs("div",{className:oe(R.viewport,P),style:{height:S},"data-screen-height":S,children:[b.jsx(fk,{}),b.jsx("div",{className:R.backdrop,children:mi})]}):b.jsx("div",{className:oe(R.backdropBare,P),children:mi}))}function pk(e){return{id:`pin-${Date.now()}-${Math.random().toString(36).slice(2,7)}`,createdAt:Date.now(),text:e.text??"",x:ug(e.x),y:ug(e.y),label:e.label||"Element",resolved:e.resolved}}function ug(e){return Number.isNaN(e)?0:Math.min(100,Math.max(0,Math.round(e*10)/10))}function mk(e){var i,s;if(!e||!(e instanceof HTMLElement))return"Element";let r=e;for(let c=0;c<8&&r;c+=1){const u=(i=r.getAttribute("aria-label"))==null?void 0:i.trim();if(u)return ql(u,48);const p=(s=r.getAttribute("title"))==null?void 0:s.trim();if(p)return ql(p,48);if(r.tagName==="BUTTON"||r.tagName==="A"||r.tagName==="LABEL"){const m=xf(r.innerText||r.textContent);if(m)return ql(m,48)}if(r.tagName==="H1"||r.tagName==="H2"||r.tagName==="H3"||r.tagName==="P"||r.tagName==="SPAN"){const m=xf(r.innerText||r.textContent);if(m&&m.length<=60)return ql(m,48)}r=r.parentElement}const o=xf(e.innerText||e.textContent);return o?ql(o,48):"Element"}function xf(e){return(e??"").replace(/\s+/g," ").trim()}function ql(e,r){return e.length<=r?e:`${e.slice(0,r-1)}…`}const vk="_overlay_1dzjy_1",hk="_overlayCommentMode_1dzjy_8",gk="_pin_1dzjy_15",bk="_pinActive_1dzjy_38",yk="_pinResolved_1dzjy_43",_k="_bubble_1dzjy_47",xk="_bubbleHeader_1dzjy_64",kk="_bubbleMeta_1dzjy_71",wk="_bubbleNumber_1dzjy_78",Ck="_bubbleLabel_1dzjy_92",Ek="_bubbleInput_1dzjy_102",Sk="_bubbleActions_1dzjy_121",Tk="_elementHighlight_1dzjy_129",Nr={overlay:vk,overlayCommentMode:hk,pin:gk,pinActive:bk,pinResolved:yk,bubble:_k,bubbleHeader:xk,bubbleMeta:kk,bubbleNumber:wk,bubbleLabel:Ck,bubbleInput:Ek,bubbleActions:Sk,elementHighlight:Tk};function Ik({pins:e,commentMode:r,activePinId:o,onPinsChange:i,onActivePinChange:s}){const c=f.useRef(null),[u,p]=f.useState(""),m=f.useRef(null);f.useEffect(()=>()=>kf(m),[]),f.useEffect(()=>{if(!o){p("");return}const w=e.find(C=>C.id===o);p((w==null?void 0:w.text)??"")},[o,e]);const h=w=>{if(!r)return;const C=c.current;if(!C)return;const L=C.getBoundingClientRect();if(L.width<=0||L.height<=0)return;C.style.pointerEvents="none";const M=document.elementFromPoint(w.clientX,w.clientY);C.style.pointerEvents="auto",kf(m),M instanceof HTMLElement&&(M.classList.add(Nr.elementHighlight),m.current=M,window.setTimeout(()=>kf(m),1200));const P=(w.clientX-L.left)/L.width*100,I=(w.clientY-L.top)/L.height*100,T=pk({x:P,y:I,label:mk(M),text:""});i([...e,T]),s(T.id)},g=w=>{o&&i(e.map(C=>C.id===o?{...C,text:w}:C))},y=w=>{i(e.filter(C=>C.id!==w)),o===w&&s(null)},_=w=>{i(e.map(C=>C.id===w?{...C,resolved:!C.resolved}:C))},S=e.find(w=>w.id===o)??null,O=S?e.findIndex(w=>w.id===S.id)+1:0;return b.jsxs("div",{ref:c,className:oe(Nr.overlay,{[Nr.overlayCommentMode]:r}),onClick:h,"aria-hidden":!r&&e.length===0,children:[e.map((w,C)=>{const L=C+1,M=w.id===o;return b.jsx("button",{type:"button",className:oe(Nr.pin,{[Nr.pinActive]:M,[Nr.pinResolved]:w.resolved}),style:{left:`${w.x}%`,top:`${w.y}%`},"aria-label":`Comment ${L}: ${w.label}`,onClick:P=>{P.stopPropagation(),s(M?null:w.id)},children:L},w.id)}),S?b.jsxs("div",{className:Nr.bubble,style:{left:`${Math.min(S.x,72)}%`,top:`${Math.min(S.y+2,78)}%`},onClick:w=>w.stopPropagation(),role:"dialog","aria-label":`Comment on ${S.label}`,children:[b.jsxs("div",{className:Nr.bubbleHeader,children:[b.jsxs("div",{className:Nr.bubbleMeta,children:[b.jsx("span",{className:Nr.bubbleNumber,children:O}),b.jsx("span",{className:Nr.bubbleLabel,children:S.label})]}),b.jsx(wt,{icon:fa,size:"xs",kind:"tertiary","aria-label":"Close comment",onClick:()=>s(null)})]}),b.jsx("textarea",{className:Nr.bubbleInput,rows:3,autoFocus:!0,placeholder:"Leave a comment…",value:u,onChange:w=>{p(w.target.value),g(w.target.value)}}),b.jsxs("div",{className:Nr.bubbleActions,children:[b.jsx(ot,{kind:"tertiary",size:"xs",onClick:()=>_(S.id),children:S.resolved?"Reopen":"Resolve"}),b.jsx(ot,{kind:"tertiary",size:"xs",onClick:()=>y(S.id),children:"Delete"}),b.jsx(ot,{kind:"primary",size:"xs",onClick:()=>s(null),children:"Done"})]})]}):null]})}function kf(e){e.current&&(e.current.classList.remove(Nr.elementHighlight),e.current=null)}const Ok=""+new URL("workspace-Ba_mEvz3.png",import.meta.url).href,fg=""+new URL("board-Bg_OTQf1.png",import.meta.url).href,Nk=""+new URL("dashboard-BLJRsWb0.png",import.meta.url).href,Ak=""+new URL("doc-DBPB37Wo.png",import.meta.url).href,Lk=""+new URL("project-BdmT7ojn.png",import.meta.url).href,Rk=""+new URL("portfolio-BaGxdciH.png",import.meta.url).href,Pk=""+new URL("board-view-Do0AUGr0.png",import.meta.url).href,Mk=""+new URL("form-CTl9--3-.png",import.meta.url).href,Dk=""+new URL("canvas-CBtnfse5.png",import.meta.url).href,jk=""+new URL("vibe-app-CdJ6V-x9.png",import.meta.url).href,Bk=""+new URL("workflow-DwC9iwCc.png",import.meta.url).href,zk=""+new URL("agent-DxrgSq4W.png",import.meta.url).href,Fk=""+new URL("notetaker-_oCIHUj_.png",import.meta.url).href,Ec={workspace:{src:Ok},board:{src:fg},dataset:{src:fg,note:"No separate production Dataset screenshot yet — using Board as the closest match."},dashboard:{src:Nk,note:"Production uses a separate “Dashboard members” flow; capacity manager shares a similar pattern."},doc:{src:Ak},project:{src:Lk},portfolio:{src:Rk},"board-view":{src:Pk,note:"Board view uses a side panel (Share view), not the centered invite modal."},form:{src:Mk},canvas:{src:Dk},"vibe-app":{src:jk},workflow:{src:Bk},agent:{src:zk},notetaker:{src:Fk}},Wk="_page_oyl39_1",$k="_workspace_oyl39_10",Hk="_controlsColumn_oyl39_20",Uk="_controlsColumnCollapsed_oyl39_36",Vk="_controlsColumnHeader_oyl39_44",Kk="_controlsColumnTitle_oyl39_52",Gk="_useCaseDropdown_oyl39_61",qk="_resetButton_oyl39_66",Xk="_accessToggles_oyl39_72",Yk="_accessToggle_oyl39_72",Zk="_accessToggleLabel_oyl39_89",Qk="_control_oyl39_20",Jk="_controlLabel_oyl39_104",ew="_writerHint_oyl39_114",nw="_writerActions_oyl39_121",tw="_stage_oyl39_127",rw="_commentStage_oyl39_136",ow="_commentThreadList_oyl39_141",iw="_commentThread_oyl39_141",aw="_commentThreadActive_oyl39_165",lw="_commentThreadResolved_oyl39_170",sw="_commentThreadNumber_oyl39_174",cw="_commentThreadBody_oyl39_192",dw="_commentThreadLabel_oyl39_199",uw="_commentThreadText_oyl39_209",fw="_compareStage_oyl39_219",pw="_compareColumn_oyl39_229",mw="_compareHeader_oyl39_236",vw="_compareTitle_oyl39_243",hw="_compareSubtitle_oyl39_251",gw="_comparePanel_oyl39_258",bw="_comparePanelLive_oyl39_271",yw="_productionImage_oyl39_280",_w="_productionEmpty_oyl39_289",Le={page:Wk,workspace:$k,controlsColumn:Hk,controlsColumnCollapsed:Uk,controlsColumnHeader:Vk,controlsColumnTitle:Kk,useCaseDropdown:Gk,resetButton:qk,accessToggles:Xk,accessToggle:Yk,accessToggleLabel:Zk,control:Qk,controlLabel:Jk,writerHint:ew,writerActions:nw,stage:tw,commentStage:rw,commentThreadList:ow,commentThread:iw,commentThreadActive:aw,commentThreadResolved:lw,commentThreadNumber:sw,commentThreadBody:cw,commentThreadLabel:dw,commentThreadText:uw,compareStage:fw,compareColumn:pw,compareHeader:mw,compareTitle:vw,compareSubtitle:hw,comparePanel:gw,comparePanelLive:bw,productionImage:yw,productionEmpty:_w},xw=new Set(pd.map(e=>e.value)),kw=new Set(["no-tabs","with-tabs"]),ww=new Set(["max-no-scroll","with-scroll","empty"]),Cw=new Set(["none","readonly","editable"]),Ew=new Set(["main","private","shareable"]),Sw=new Set(["footer","header"]),Tw=new Set(["footer-row","copy-menu"]),Iw=new Set(["off","top","footer"]),Ow=new Set([720,800,900,1080]),Nw=new Set(["live","compare"]),Aw=new Set(["v1","v2","v3"]),Lw=new Set(["v1","v2","v3","v4"]);function nl(e){return Lw.has(e)}const Ac={showGeneralAccess:!0,showPublicLink:!1,showAddToDirectory:!1,showExport:!1,tabsMode:"no-tabs",listVariant:"max-no-scroll",generalAccessRoleMode:"editable",assetPrivacyType:"private",copyLinkPosition:"header",externalLinkEntry:"footer-row",attentionBoxPlacement:"off"},Qc={showGeneralAccess:!0,showPublicLink:!1,showAddToDirectory:!1,showExport:!1,tabsMode:"no-tabs",listVariant:"max-no-scroll",generalAccessRoleMode:"editable",assetPrivacyType:"private",copyLinkPosition:"header",externalLinkEntry:"footer-row",attentionBoxPlacement:"off"},io={playgroundKind:"invite",inviteActionVersion:"v1",useCase:"workspace",...Qc,screenHeight:720,showScreenBackground:!1,viewMode:"live"};function Rw(e){return e==="design"||e==="invite"?e:io.playgroundKind}function Pw(e){return e==="variants"?"v1":e==="use-cases"||e==="v1"||e==="v2"||e==="v3"||e==="v4"?e:"v1"}function Mw(e){return e&&Aw.has(e)?e:io.inviteActionVersion}function Xl(e,r){return e===null?r:e==="1"||e==="true"}function Dw(){const e=new URLSearchParams(window.location.search),r=Rw(e.get("playgroundKind")),o=Pw(e.get("playgroundMode")),i=Mw(e.get("inviteActionVersion")),s=e.get("useCase"),c=r==="invite"||nl(o)?"workspace":s&&xw.has(s)?s:io.useCase,u=r==="invite"?Qc:nl(o)?Ac:Nc(c),p=e.get("tabsMode"),m=e.get("listVariant"),h=e.get("generalAccessRoleMode"),g=e.get("assetPrivacyType"),y=e.get("copyLinkPosition"),_=e.get("externalLinkEntry"),S=e.get("attentionBoxPlacement"),O=e.get("screenHeight"),w=O?Number(O):io.screenHeight,C=e.get("viewMode");return{playgroundKind:r,playgroundMode:o,inviteActionVersion:i,useCase:c,showGeneralAccess:Xl(e.get("showGeneralAccess"),u.showGeneralAccess),showPublicLink:Xl(e.get("showPublicLink"),u.showPublicLink),showAddToDirectory:Xl(e.get("showAddToDirectory"),u.showAddToDirectory),showExport:Xl(e.get("showExport"),u.showExport),tabsMode:p&&kw.has(p)?p:u.tabsMode,listVariant:m&&ww.has(m)?m:io.listVariant,generalAccessRoleMode:h&&Cw.has(h)?h:u.generalAccessRoleMode,assetPrivacyType:g&&Ew.has(g)?g:io.assetPrivacyType,copyLinkPosition:y&&Sw.has(y)?y:io.copyLinkPosition,externalLinkEntry:_&&Tw.has(_)?_:r==="invite"||nl(o)?"footer-row":io.externalLinkEntry,attentionBoxPlacement:S&&Iw.has(S)?S:io.attentionBoxPlacement,screenHeight:Ow.has(w)?w:io.screenHeight,showScreenBackground:Xl(e.get("showScreenBackground"),io.showScreenBackground),viewMode:r==="invite"||nl(o)?"live":C&&Nw.has(C)?C:io.viewMode,commentPins:Bw(u8(e.get("pins")))}}function jw(e){const r=new URLSearchParams;if(r.set("playgroundKind",e.playgroundKind),r.set("playgroundMode",e.playgroundMode),r.set("inviteActionVersion",e.inviteActionVersion),r.set("useCase",e.useCase),r.set("showGeneralAccess",String(e.showGeneralAccess)),r.set("showPublicLink",String(e.showPublicLink)),r.set("showAddToDirectory",String(e.showAddToDirectory)),r.set("showExport",String(e.showExport)),r.set("tabsMode",e.tabsMode),r.set("listVariant",e.listVariant),r.set("generalAccessRoleMode",e.generalAccessRoleMode),r.set("assetPrivacyType",e.assetPrivacyType),r.set("copyLinkPosition",e.copyLinkPosition),r.set("externalLinkEntry",e.externalLinkEntry),r.set("attentionBoxPlacement",e.attentionBoxPlacement),r.set("screenHeight",String(e.screenHeight)),r.set("showScreenBackground",String(e.showScreenBackground)),r.set("viewMode",e.viewMode),e.commentPins.length>0){const o=d8(e.commentPins);o&&r.set("pins",o)}return r}function Bw(e){return Array.isArray(e)?e.filter(r=>r&&typeof r.id=="string"&&typeof r.x=="number"&&typeof r.y=="number"&&typeof r.label=="string"&&typeof r.text=="string"):[]}const wf=pd.map(e=>({value:e.value,label:e.label})),zw=[{value:"invite",text:"Invite",tooltipContent:"Three ways to add a new user"},{value:"design",text:"Design",tooltipContent:"Share modal layout versions"}],Fw=[{value:"no-tabs",text:"Off",tooltipContent:"People list only"},{value:"with-tabs",text:"On",tooltipContent:"People / Agents tabs"}],Ww=[{value:"max-no-scroll",text:"No scroll",tooltipContent:"Longest list that still fits"},{value:"with-scroll",text:"Scroll",tooltipContent:"List overflows and scrolls inside the modal"},{value:"empty",text:"Empty",tooltipContent:"Only you on People; suggested agents on Agents"}],$w=[{value:"none",text:"None",tooltipContent:"No role control on general access"},{value:"readonly",text:"Readonly",tooltipContent:"Role badge, not editable"},{value:"editable",text:"Editable",tooltipContent:"Role dropdown, editable"}],Hw=[{value:"main",text:"Main",tooltipContent:"Open to the whole account"},{value:"private",text:"Private",tooltipContent:"Only invited people"},{value:"shareable",text:"Shareable",tooltipContent:"Can include guests from outside the account"}],Uw=[{value:"footer",text:"Footer",tooltipContent:"Copy link in the modal footer (default)"},{value:"header",text:"Header",tooltipContent:"Copy link in the top-right next to close"}],Vw=[{value:"footer-row",text:"Footer row",tooltipContent:"External link as a row under General access"},{value:"copy-menu",text:"Copy menu",tooltipContent:"External link under the Copy link dropdown"}],Kw=[{value:"off",text:"Off",tooltipContent:"No participants attention banner"},{value:"top",text:"Top",tooltipContent:"Under tabs when tabs are on; otherwise under the title"},{value:"footer",text:"Footer",tooltipContent:"At the very bottom of the modal, under Done"}],Gw=U7.map(e=>({value:String(e.value),text:String(e.value),tooltipContent:`${e.value}px · ${e.note}`})),qw=[{value:"live",text:"Live",tooltipContent:"Interactive new design only"},{value:"compare",text:"Compare",tooltipContent:"Production original side by side with the new design"}],Xw=[{value:"v1",text:"V1",tooltipContent:"Design playground V1 — menu controls, no use-case rail"},{value:"v2",text:"V2",tooltipContent:"Design playground V2 — General access opens Share settings"},{value:"v3",text:"V3",tooltipContent:"Who has access — General access in the people list"},{value:"v4",text:"V4",tooltipContent:"Like V3 — Share settings nav; External link under Specific people"},{value:"use-cases",text:"Use cases",tooltipContent:"Pick a share surface and its default variants"}],Yw=[{value:"v1",text:"V1",tooltipContent:"Search only — select adds the person to the list"},{value:"v2",text:"V2",tooltipContent:"Chips + role + Invite button in the search row"},{value:"v3",text:"V3",tooltipContent:"Nested compose screen with notify + message"}],Yl=({label:e,checked:r,onChange:o})=>b.jsxs("label",{className:Le.accessToggle,children:[b.jsx("span",{className:Le.accessToggleLabel,children:e}),b.jsx(f1,{size:"small",isSelected:r,onChange:o,areLabelsHidden:!0,"aria-label":e})]});function Zw(){var P,I;const[e,r]=f.useState(()=>Dw()),[o,i]=f.useState(!1),[s,c]=f.useState(!1),[u,p]=f.useState(null),[m,h]=f.useState(0),g=f.useCallback(T=>{r(j=>({...j,...T}))},[]);f.useEffect(()=>{const T=jw(e),j=`${window.location.pathname}?${T.toString()}`;window.history.replaceState(null,"",j)},[e]);const y=e.playgroundKind==="invite",_=!y&&nl(e.playgroundMode),S=T=>{g({useCase:T,...Nc(T)})},O=()=>{if(y){g({...Qc,attentionBoxPlacement:e.attentionBoxPlacement}),h(T=>T+1);return}if(_){g({...Ac});return}g(Nc(e.useCase))},w=T=>{if(T==="invite"){g({playgroundKind:"invite",inviteActionVersion:"v1",useCase:"workspace",viewMode:"live",...Qc});return}g({playgroundKind:"design",playgroundMode:"v1",useCase:"workspace",viewMode:"live",...Ac})},C=T=>{if(nl(T)){g({playgroundMode:T,useCase:"workspace",viewMode:"live",...Ac});return}g({playgroundMode:"use-cases",useCase:"workspace",...Nc("workspace")})},L=wf.find(T=>T.value===e.useCase)??wf[0],M=o?b.jsx("aside",{className:Le.controlsColumnCollapsed,"aria-label":"Playground controls",children:b.jsx(wt,{icon:fb,size:"small",kind:"tertiary","aria-label":"Show controls","aria-expanded":!1,onClick:()=>i(!1)})}):b.jsxs("aside",{className:Le.controlsColumn,"aria-label":"Playground controls",children:[b.jsxs("div",{className:Le.controlsColumnHeader,children:[b.jsx("span",{className:Le.controlsColumnTitle,children:"Controls"}),b.jsx(wt,{icon:pb,size:"small",kind:"tertiary","aria-label":"Hide controls","aria-expanded":!0,onClick:()=>i(!0)})]}),b.jsxs("div",{className:Le.control,children:[b.jsx("span",{className:Le.controlLabel,children:"Playground"}),b.jsx(yo,{fullWidth:!0,value:e.playgroundKind,options:zw,onSelect:T=>w(T),groupAriaLabel:"Playground kind",size:"xs",kind:"secondary"})]}),b.jsxs("div",{className:Le.control,children:[b.jsx("span",{className:Le.controlLabel,children:"Mode"}),b.jsx(yo,{fullWidth:!0,value:y?e.inviteActionVersion:e.playgroundMode,options:y?Yw:Xw,onSelect:T=>{if(y){g({inviteActionVersion:T});return}C(T)},groupAriaLabel:y?"Invite action version":"Playground mode",size:"xs",kind:"secondary"})]}),!y&&!_?b.jsxs("div",{className:Le.control,children:[b.jsx("span",{className:Le.controlLabel,children:"Use case"}),b.jsx(ha,{className:Le.useCaseDropdown,size:"small",clearable:!1,options:wf,value:L,onChange:T=>{T!=null&&T.value&&S(T.value)},"aria-label":"Share use case"})]}):null,b.jsxs("div",{className:Le.control,children:[b.jsx("span",{className:Le.controlLabel,children:"Access"}),b.jsxs("div",{className:Le.accessToggles,children:[y?null:b.jsx(Yl,{label:"General",checked:e.showGeneralAccess,onChange:T=>g({showGeneralAccess:T})}),b.jsx(Yl,{label:"External link",checked:e.showPublicLink,onChange:T=>g({showPublicLink:T,...T?{externalLinkEntry:"footer-row"}:{}})}),b.jsx(Yl,{label:"Directory",checked:e.showAddToDirectory,onChange:T=>g({showAddToDirectory:T})})]})]}),b.jsxs("div",{className:Le.control,children:[b.jsx("span",{className:Le.controlLabel,children:"Tabs"}),b.jsx(yo,{fullWidth:!0,value:e.tabsMode,options:Fw,onSelect:T=>g({tabsMode:T}),groupAriaLabel:"Tabs variant",size:"xs",kind:"secondary"})]}),b.jsxs("div",{className:Le.control,children:[b.jsx("span",{className:Le.controlLabel,children:"Access role"}),b.jsx(yo,{fullWidth:!0,value:e.generalAccessRoleMode,options:$w,onSelect:T=>g({generalAccessRoleMode:T}),groupAriaLabel:"General access role variant",size:"xs",kind:"secondary"})]}),b.jsxs("div",{className:Le.control,children:[b.jsx("span",{className:Le.controlLabel,children:"Asset type"}),b.jsx(yo,{fullWidth:!0,value:e.assetPrivacyType,options:Hw,onSelect:T=>g({assetPrivacyType:T}),groupAriaLabel:"Asset privacy type",size:"xs",kind:"secondary"})]}),y?null:b.jsxs(b.Fragment,{children:[b.jsxs("div",{className:Le.control,children:[b.jsx("span",{className:Le.controlLabel,children:"Copy link"}),b.jsx(yo,{fullWidth:!0,value:e.copyLinkPosition,options:Uw,onSelect:T=>g({copyLinkPosition:T}),groupAriaLabel:"Copy link position",size:"xs",kind:"secondary"})]}),b.jsxs("div",{className:Le.control,children:[b.jsx("span",{className:Le.controlLabel,children:"External link entry"}),b.jsx(yo,{fullWidth:!0,value:e.externalLinkEntry,options:Vw,onSelect:T=>g({externalLinkEntry:T}),groupAriaLabel:"External link entry point",size:"xs",kind:"secondary"})]})]}),b.jsxs("div",{className:Le.control,children:[b.jsx("span",{className:Le.controlLabel,children:"Attention box"}),b.jsx(yo,{fullWidth:!0,value:e.attentionBoxPlacement,options:Kw,onSelect:T=>g({attentionBoxPlacement:T}),groupAriaLabel:"Attention box placement",size:"xs",kind:"secondary"})]}),b.jsxs("div",{className:Le.control,children:[b.jsx("span",{className:Le.controlLabel,children:"List"}),b.jsx(yo,{fullWidth:!0,value:e.listVariant,options:Ww,onSelect:T=>g({listVariant:T}),groupAriaLabel:"List scroll variant",size:"xs",kind:"secondary"})]}),b.jsxs("div",{className:Le.control,children:[b.jsx("span",{className:Le.controlLabel,children:"Screen"}),b.jsx(yo,{fullWidth:!0,value:String(e.screenHeight),options:Gw,onSelect:T=>g({screenHeight:Number(T)}),groupAriaLabel:"Customer screen height",size:"xs",kind:"secondary"})]}),!y&&!_?b.jsxs("div",{className:Le.control,children:[b.jsx("span",{className:Le.controlLabel,children:"View"}),b.jsx(yo,{fullWidth:!0,value:e.viewMode,options:qw,onSelect:T=>g({viewMode:T}),groupAriaLabel:"Playground view mode",size:"xs",kind:"secondary"})]}):null,b.jsxs("div",{className:Le.control,children:[b.jsx("span",{className:Le.controlLabel,children:"Sandbox"}),b.jsx(ot,{kind:"tertiary",size:"small",className:Le.resetButton,onClick:O,children:"Reset"}),b.jsx(Yl,{label:"Screen background",checked:e.showScreenBackground,onChange:T=>g({showScreenBackground:T})})]}),_?b.jsx(b.Fragment,{children:b.jsxs("div",{className:Le.control,children:[b.jsx("span",{className:Le.controlLabel,children:"Comments"}),b.jsx("p",{className:Le.writerHint,children:"Turn on comment mode, then click anything on the modal to drop a pin — like Figma. Pins travel with the share link."}),b.jsx(Yl,{label:"Comment mode",checked:s,onChange:c}),e.commentPins.length>0?b.jsx("div",{className:Le.commentThreadList,children:e.commentPins.map((T,j)=>b.jsxs("button",{type:"button",className:`${Le.commentThread} ${u===T.id?Le.commentThreadActive:""} ${T.resolved?Le.commentThreadResolved:""}`,onClick:()=>{p(T.id),c(!1)},children:[b.jsx("span",{className:Le.commentThreadNumber,children:j+1}),b.jsxs("span",{className:Le.commentThreadBody,children:[b.jsx("span",{className:Le.commentThreadLabel,children:T.label}),b.jsx("span",{className:Le.commentThreadText,children:T.text.trim()||"Empty comment"})]})]},T.id))}):b.jsx("p",{className:Le.writerHint,children:"No comments yet."}),b.jsxs("div",{className:Le.writerActions,children:[b.jsx(ot,{kind:"tertiary",size:"small",disabled:e.commentPins.length===0,onClick:()=>{g({commentPins:[]}),p(null)},children:"Clear pins"}),b.jsx(ot,{kind:"secondary",size:"small",onClick:()=>{navigator.clipboard.writeText(window.location.href)},children:"Copy share link"})]})]})}):null]});return b.jsx("div",{className:Le.page,children:b.jsxs("div",{className:Le.workspace,children:[M,e.viewMode==="compare"&&!y&&!_?b.jsxs("div",{className:Le.compareStage,children:[b.jsxs("div",{className:Le.compareColumn,children:[b.jsxs("div",{className:Le.compareHeader,children:[b.jsx("p",{className:Le.compareTitle,children:"Production"}),b.jsxs("p",{className:Le.compareSubtitle,children:["Current invite / share for"," ",((P=pd.find(T=>T.value===e.useCase))==null?void 0:P.label)??e.useCase]})]}),b.jsx("div",{className:Le.comparePanel,children:Ec[e.useCase]?b.jsx("img",{className:Le.productionImage,src:Ec[e.useCase].src,alt:`Production ${e.useCase} invite modal`}):b.jsx("p",{className:Le.productionEmpty,children:"No production screenshot mapped for this use case yet."})}),(I=Ec[e.useCase])!=null&&I.note?b.jsx("p",{className:Le.compareSubtitle,children:Ec[e.useCase].note}):null]}),b.jsxs("div",{className:Le.compareColumn,children:[b.jsxs("div",{className:Le.compareHeader,children:[b.jsx("p",{className:Le.compareTitle,children:"New design"}),b.jsx("p",{className:Le.compareSubtitle,children:"Live playground prototype"})]}),b.jsx("div",{className:`${Le.comparePanel} ${Le.comparePanelLive}`,children:b.jsx(dg,{useCase:e.useCase,showGeneralAccess:e.showGeneralAccess,showPublicLink:e.showPublicLink,showAddToDirectory:e.showAddToDirectory,tabsMode:e.tabsMode,listVariant:e.listVariant,generalAccessRoleMode:e.generalAccessRoleMode,assetPrivacyType:e.assetPrivacyType,onAssetPrivacyTypeChange:T=>g({assetPrivacyType:T}),copyLinkPosition:e.copyLinkPosition,externalLinkEntry:e.externalLinkEntry,attentionBoxPlacement:e.attentionBoxPlacement,screenHeight:e.screenHeight,showEnvironment:e.showScreenBackground,selectionControl:"dropdown"})})]})]}):b.jsxs("div",{className:`${Le.stage} ${_?Le.commentStage:""}`,children:[b.jsx(dg,{useCase:e.useCase,showGeneralAccess:e.showGeneralAccess,showPublicLink:e.showPublicLink,showAddToDirectory:e.showAddToDirectory,tabsMode:e.tabsMode,listVariant:e.listVariant,generalAccessRoleMode:e.generalAccessRoleMode,assetPrivacyType:e.assetPrivacyType,onAssetPrivacyTypeChange:T=>g({assetPrivacyType:T}),copyLinkPosition:e.copyLinkPosition,externalLinkEntry:e.externalLinkEntry,attentionBoxPlacement:e.attentionBoxPlacement,screenHeight:e.screenHeight,showEnvironment:e.showScreenBackground,selectionControl:y||_?"menu":"dropdown",designVersion:y?void 0:e.playgroundMode==="v1"||e.playgroundMode==="v2"||e.playgroundMode==="v3"||e.playgroundMode==="v4"?e.playgroundMode:void 0,inviteActionVersion:y?e.inviteActionVersion:void 0},y?`invite-${m}`:"design"),_?b.jsx(Ik,{pins:e.commentPins,commentMode:s,activePinId:u,onPinsChange:T=>g({commentPins:T}),onActivePinChange:p}):null]})]})})}h_.createRoot(document.getElementById("root")).render(b.jsx(f.StrictMode,{children:b.jsx(Zw,{})}));
