'use client';
import {useState} from 'react';
import {processes} from '@/lib/laboratory/records';
import s from './Laboratory.module.css';
export default function ProcessExplorer({initial='grocerymaster',locked=false}:{initial?:string;locked?:boolean}){
 const [processId,setProcessId]=useState(initial);const [step,setStep]=useState(0);
 const process=processes.find(item=>item.id===processId)??processes[0];
 return <div className={s.processExplorer}>
  {!locked?<div className={s.processChoices} aria-label="Choose a system">{processes.map(item=><button type="button" key={item.id} aria-pressed={item.id===process.id} onClick={()=>{setProcessId(item.id);setStep(0);}}>{item.name}</button>)}</div>:null}
  <div className={s.processHeader}><p className={s.label}>SYSTEM UNDER OBSERVATION</p><h3>{process.subtitle}</h3><p>Follow the stages. Inspect what each one contributes.</p></div>
  <ol className={s.processRail}>{process.steps.map((item,i)=><li key={item.title} data-active={i===step}><button type="button" aria-pressed={i===step} onClick={()=>setStep(i)}><span aria-hidden="true">{String(i+1).padStart(2,'0')}</span><strong>{item.title}</strong></button></li>)}</ol>
  <div className={s.processDetail} aria-live="polite"><div className={s.signal} aria-hidden="true"><span/><span/><span/></div><div><p className={s.label}>{process.steps[step].artifact}</p><h4>{process.steps[step].title}</h4><p>{process.steps[step].body}</p></div></div>
  <div className={s.processFooter}><p>{process.note}</p><button type="button" onClick={()=>setStep(value=>(value+1)%process.steps.length)}>{step===process.steps.length-1?'Restart inspection':'Next stage'}</button></div>
 </div>;
}
