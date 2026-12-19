import{o as e}from"./rolldown-runtime-C0FnF6B9.js";import{$r as t,Ci as n,Fi as r,Kr as i,Qr as a,Si as o,Ti as s,Xn as c,Xr as l,Yn as u,Yr as d,_i as f,dn as p,gi as m,ln as h,mi as g,mn as _,pn as v,qr as y,sn as b,un as x,wi as S,yi as C}from"./vendor-CIDoxeFW.js";var w=e(r());s(),n();var T=e(g());t(),u(),v(),p(),b(),i(),d();function E(e){return l(`MuiCircularProgress`,e)}y(`MuiCircularProgress`,[`root`,`determinate`,`indeterminate`,`colorPrimary`,`colorSecondary`,`svg`,`circle`,`circleDeterminate`,`circleIndeterminate`,`circleDisableShrink`]),f();var D=[`className`,`color`,`disableShrink`,`size`,`style`,`thickness`,`value`,`variant`],O=e=>e,k,A,j,M,N=44,P=C(k||=O`
  0% {
    transform: rotate(0deg);
  }

  100% {
    transform: rotate(360deg);
  }
`),F=C(A||=O`
  0% {
    stroke-dasharray: 1px, 200px;
    stroke-dashoffset: 0;
  }

  50% {
    stroke-dasharray: 100px, 200px;
    stroke-dashoffset: -15px;
  }

  100% {
    stroke-dasharray: 100px, 200px;
    stroke-dashoffset: -125px;
  }
`),I=e=>{let{classes:t,variant:n,color:r,disableShrink:i}=e,a={root:[`root`,n,`color${x(r)}`],svg:[`svg`],circle:[`circle`,`circle${x(n)}`,i&&`circleDisableShrink`]};return c(a,E,t)},L=_(`span`,{name:`MuiCircularProgress`,slot:`Root`,overridesResolver:(e,t)=>{let{ownerState:n}=e;return[t.root,t[n.variant],t[`color${x(n.color)}`]]}})(({ownerState:e,theme:t})=>S({display:`inline-block`},e.variant===`determinate`&&{transition:t.transitions.create(`transform`)},e.color!==`inherit`&&{color:(t.vars||t).palette[e.color].main}),({ownerState:e})=>e.variant===`indeterminate`&&m(j||=O`
      animation: ${0} 1.4s linear infinite;
    `,P)),R=_(`svg`,{name:`MuiCircularProgress`,slot:`Svg`,overridesResolver:(e,t)=>t.svg})({display:`block`}),z=_(`circle`,{name:`MuiCircularProgress`,slot:`Circle`,overridesResolver:(e,t)=>{let{ownerState:n}=e;return[t.circle,t[`circle${x(n.variant)}`],n.disableShrink&&t.circleDisableShrink]}})(({ownerState:e,theme:t})=>S({stroke:`currentColor`},e.variant===`determinate`&&{transition:t.transitions.create(`stroke-dashoffset`)},e.variant===`indeterminate`&&{strokeDasharray:`80px, 200px`,strokeDashoffset:0}),({ownerState:e})=>e.variant===`indeterminate`&&!e.disableShrink&&m(M||=O`
      animation: ${0} 1.4s ease-in-out infinite;
    `,F)),B=w.forwardRef(function(e,t){let n=h({props:e,name:`MuiCircularProgress`}),{className:r,color:i=`primary`,disableShrink:s=!1,size:c=40,style:l,thickness:u=3.6,value:d=0,variant:f=`indeterminate`}=n,p=o(n,D),m=S({},n,{color:i,disableShrink:s,size:c,thickness:u,value:d,variant:f}),g=I(m),_={},v={},y={};if(f===`determinate`){let e=2*Math.PI*((N-u)/2);_.strokeDasharray=e.toFixed(3),y[`aria-valuenow`]=Math.round(d),_.strokeDashoffset=`${((100-d)/100*e).toFixed(3)}px`,v.transform=`rotate(-90deg)`}return(0,T.jsx)(L,S({className:a(g.root,r),style:S({width:c,height:c},v,l),ownerState:m,ref:t,role:`progressbar`},y,p,{children:(0,T.jsx)(R,{className:g.svg,ownerState:m,viewBox:`${N/2} ${N/2} ${N} ${N}`,children:(0,T.jsx)(z,{className:g.circle,style:_,ownerState:m,cx:N,cy:N,r:(N-u)/2,fill:`none`,strokeWidth:u})})}))});export{B as t};