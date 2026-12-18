import { createContext, useContext, useState, type ReactNode } from 'react';
import { defaultTransform, type Transform, type Point, type ObjectKind, type Kind } from '@/lib/geometry';
export type Attempt={wrong:number;solved:boolean;answer:Point[]|null;hint:string;discussion:boolean;t:Transform};
export const freshAttempt=():Attempt=>({wrong:0,solved:false,answer:null,hint:'',discussion:false,t:{...defaultTransform,a:0,b:0,scale:1}});
function useLearningState(){
 const [points,setPoints]=useState<Point[]>([[1,1],[4,1],[2,4]]);
 const [object,setObject]=useState<ObjectKind>('Segitiga');
 const [t,setT]=useState<Transform>(defaultTransform);
 const [simResult,setSimResult]=useState<{points:Point[];t:Transform;object:ObjectKind}|null>(null);
 const [attempts,setAttempts]=useState<Attempt[]>(Array.from({length:8},freshAttempt));
 const [answers,setAnswers]=useState<(number|null)[]>(Array(10).fill(null));
 const [submitted,setSubmitted]=useState(false);
 const [exploreKind,setExploreKind]=useState<Kind>('Translasi');
 const [mode,setMode]=useState<'Simulator'|'Tantangan'>('Simulator');
 const [challengeIndex,setChallengeIndex]=useState(0);
 const [materialOpen,setMaterialOpen]=useState(true);
 return {exploreKind,setExploreKind,mode,setMode,challengeIndex,setChallengeIndex,materialOpen,setMaterialOpen,points,setPoints,object,setObject,t,setT,simResult,setSimResult,attempts,setAttempts,answers,setAnswers,submitted,setSubmitted};
}
const Context=createContext<ReturnType<typeof useLearningState>|null>(null);
export function LearningProvider({children}:{children:ReactNode}){const state=useLearningState();return <Context.Provider value={state}>{children}</Context.Provider>;}
export function useLearning(){const state=useContext(Context);if(!state)throw new Error('Ruang belajar tidak tersedia');return state;}
