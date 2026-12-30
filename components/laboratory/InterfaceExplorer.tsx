'use client';
import Image from 'next/image';
import { useState } from 'react';
import { interfaceScreens } from '@/lib/laboratory/records';
import s from './Laboratory.module.css';
export default function InterfaceExplorer(){
 const [selected,setSelected]=useState(0);const screen=interfaceScreens[selected];
 return <div className={s.interfaceExplorer}>
   <div className={s.interfaceCopy}><p className={s.label}>SPECIMEN 001 / CURRENT INTERFACE</p><h3>{screen.title}</h3><p>{screen.body}</p>
    <div className={s.screenChoices} aria-label="Choose a GroceryMaster screen">{interfaceScreens.map((item,i)=><button type="button" key={item.id} aria-pressed={selected===i} onClick={()=>setSelected(i)}>{item.label}</button>)}</div>
    <p className={s.caption}>Actual GroceryMaster v2.0.1 captures · iPhone · fictional demonstration household. Select a screen to inspect it.</p>
    <a className={s.textLink} href={screen.src} target="_blank" rel="noreferrer">Inspect full-size capture</a>
   </div>
   <figure className={s.phoneFigure}><div className={s.phoneFrame}><Image key={screen.id} src={screen.src} alt={`Actual GroceryMaster ${screen.label} screen`} width={720} height={1565} sizes="(max-width: 700px) 78vw, 360px" /></div><figcaption>{screen.label} / Actual application UI</figcaption></figure>
 </div>;
}
