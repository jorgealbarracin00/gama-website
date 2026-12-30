'use client';
import {useEffect,useRef,useState} from 'react';
import s from './Laboratory.module.css';
export default function LabFilm({src='/laboratory/gama-intro.mp4',poster='/laboratory/gama-intro-poster.webp',label='Official GAMA Dynamics cinematic signature',ambient=false}:{src?:string;poster?:string;label?:string;ambient?:boolean}){
 const ref=useRef<HTMLVideoElement>(null);const [playing,setPlaying]=useState(false);
 useEffect(()=>{const video=ref.current;if(!video)return;const motion=matchMedia('(prefers-reduced-motion: reduce)');let visible=false;let userPaused=false;
  const start=()=>{if(visible&&!document.hidden&&!motion.matches&&ambient&&!userPaused){video.muted=true;void video.play().catch(()=>{});}};
  const onPause=()=>setPlaying(false);const onPlay=()=>setPlaying(true);
  const observer=new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;if(!visible){video.pause();}else start();},{threshold:0.3});observer.observe(video);
  const visibility=()=>{if(document.hidden)video.pause();else start();};const reduce=()=>{if(motion.matches)video.pause();else start();};
  const manualPause=()=>{if(visible&&!document.hidden&&video.readyState>0)userPaused=true;};
  video.addEventListener('pause',onPause);video.addEventListener('play',onPlay);document.addEventListener('visibilitychange',visibility);motion.addEventListener('change',reduce);
  // Native controls remain available. The explicit ambient control below owns user pause intent.
  const button=video.parentElement?.querySelector('[data-playback]');button?.addEventListener('click',manualPause);
  return()=>{observer.disconnect();video.pause();video.removeEventListener('pause',onPause);video.removeEventListener('play',onPlay);document.removeEventListener('visibilitychange',visibility);motion.removeEventListener('change',reduce);button?.removeEventListener('click',manualPause);};
 },[ambient,src]);
 return <div className={s.film}><video ref={ref} aria-label={label} poster={poster} controls={!ambient} muted={ambient} loop={ambient} playsInline preload="none" onError={()=>setPlaying(false)}><source src={src} type="video/mp4"/>Your browser cannot play this film. The poster shows the original cinematic signature.</video>{ambient?<button type="button" data-playback onClick={()=>{const video=ref.current;if(video){if(video.paused){video.muted=true;void video.play().catch(()=>{});}else video.pause();}}}>{playing?'Pause signature':'Play signature'}</button>:null}</div>;
}
