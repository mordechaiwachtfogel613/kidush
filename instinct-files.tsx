import React from 'react';
const path=()=>{const h=location.hash.slice(1);return h==='he'?'/he':'/'};
export const FileRouter=({children}:any)=><>{children}</>;
export const Routes=({children}:any)=>{const [p,setP]=React.useState(path());React.useEffect(()=>{const h=()=>{setP(path());scrollTo(0,0)};addEventListener('hashchange',h);return()=>removeEventListener('hashchange',h)},[]);const arr=React.Children.toArray(children) as any[];return arr.find(c=>c.props.path===p)||arr[0]};
export const Route=({element}:any)=>element;
export const Link=({to,children,...p}:any)=><a href={to==='/he'?'#he':'#'} {...p}>{children}</a>;
export const FileCard=({children,...p}:any)=><div className="file-card" {...p}>{children}</div>;
export const FileButton=({children,variant,...p}:any)=><button {...p}>{children}</button>;
