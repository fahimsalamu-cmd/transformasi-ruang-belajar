import { Link, useLocation } from '@tanstack/react-router';
import { BookOpen, ArrowRight, MoveUpRight, FlipHorizontal2, RotateCw, Scan } from 'lucide-react';
import type { Kind } from '@/lib/geometry';
export const icons = {Translasi:MoveUpRight,Refleksi:FlipHorizontal2,Rotasi:RotateCw,Dilatasi:Scan};
export function Header(){ const path=useLocation().pathname;return <header className="site-header"><Link to="/" className="brand"><span className="brand-icon"><BookOpen size={23}/></span><span>Transformasi<span className="brand-sub">GEOMETRI</span></span></Link><nav aria-label="Navigasi utama"><Link to="/" data-active={path==='/'}>Beranda</Link><Link to="/belajar" data-active={path==='/belajar'}>Ruang Belajar</Link><Link to="/kuis" data-active={path==='/kuis'}>Kuis</Link></nav><span className="class-badge">Kelas IX <span>·</span> SMP/MTs</span></header>;}
export function Footer(){return <footer><span>Belajar matematika, mengenal budaya.</span><span>Transformasi Geometri <span className="footer-dot">✦</span> Kelas IX SMP/MTs</span></footer>;}
export function KindIcon({kind,size=22}:{kind:Kind;size?:number}){const Icon=icons[kind];return <Icon size={size}/>;}
export function NextArrow(){return <ArrowRight size={18}/>;}
export function pageHead(title:string,description:string){return {meta:[{title:`${title} | Transformasi Geometri`},{name:'description',content:description},{property:'og:title',content:`${title} | Transformasi Geometri`},{property:'og:description',content:description},{property:'og:type',content:'website'},{name:'twitter:card',content:'summary_large_image'}]};}
