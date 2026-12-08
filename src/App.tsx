import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, Navigate, Route, Routes } from 'react-router-dom';
import Scale from './js/helpers/Scale';
import Chord from './js/helpers/Chord';
import Guitar from './js/helpers/Guitar';
import Keyboard from './js/helpers/Keyboard';
import scales from './js/data/scales';
import instruments from './js/data/instruments';

const menu = [{ path: '/', name: 'Main' }, { path: '/chord-applicature', name: 'Chord Applicature' }];

function Header() {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => { const close = (e: MouseEvent) => { if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false); }; document.addEventListener('click', close); return () => document.removeEventListener('click', close); }, []);
  return <header><div className="container header-inner"><div className={`nav ${open ? 'active' : ''}`} ref={ref}><button className="burger" aria-label="Open navigation" onClick={() => setOpen(v => !v)}><i /><i /><i /></button>{open && <ul className="nav-menu">{menu.map(item => <li key={item.path}><Link className="nav-menu__item-link" to={item.path} onClick={() => setOpen(false)}>{item.name}</Link></li>)}</ul>}</div><h1 className="header-title">compose.io</h1></div></header>;
}

function RootNotes({ notes, root, onChange }: { notes: string[]; root: string; onChange: (note: string) => void }) {
  return <div className="select-root__items">{notes.map(note => <button key={note} className={`select-root__item ${note.toLowerCase() === root.toLowerCase() ? 'active' : ''}`} onClick={() => onChange(note)}>{note.toUpperCase()}</button>)}</div>;
}

type Option = { value: string; name: string } | string;
function Select({ options, value, onChange }: { options: Option[]; value?: Option; onChange: (value: Option) => void }) {
  const [open, setOpen] = useState(false); const ref = useRef<HTMLDivElement>(null);
  useEffect(() => { const close = (e: MouseEvent) => { if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false); }; document.addEventListener('click', close); return () => document.removeEventListener('click', close); }, []);
  const label = value ? (typeof value === 'string' ? value : value.name) : (typeof options[0] === 'string' ? options[0] : options[0].name);
  return <div className={`ui-select ${open ? 'active' : ''}`} ref={ref}><button className="ui-select__selected" onClick={() => setOpen(v => !v)}>{label}</button>{open && <div className="ui-select__options">{options.map(option => <button className="option" key={typeof option === 'string' ? option : option.value} onClick={() => { onChange(option); setOpen(false); }}>{typeof option === 'string' ? option : option.name}</button>)}</div>}</div>;
}

function CanvasView({ notes, instrument, className = '' }: { notes: string[]; instrument: string; className?: string }) {
  const canvas = useRef<HTMLCanvasElement>(null); const renderers = useRef<{ guitar: Guitar; keyboard: Keyboard } | null>(null);
  useEffect(() => { if (canvas.current) renderers.current = { guitar: new Guitar(canvas.current), keyboard: new Keyboard(canvas.current) }; }, []);
  useEffect(() => { if (!renderers.current) return; if (instrument === 'piano') renderers.current.keyboard.renderKeyboard(notes); else renderers.current.guitar.renderGuitar(notes); }, [notes, instrument]);
  return <canvas className={`canvas scale-canvas ${className}`} ref={canvas} height="280" width="800" />;
}

function ScaleTable({ notes }: { notes: string[] }) { const roman = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII']; return <div className="scale"><h2 className="scale__title">Current scale:</h2><table className="scale__table"><tbody><tr><td>Step:</td>{notes.map((_, i) => <td key={i}>{roman[i]}</td>)}</tr><tr><td>Note:</td>{notes.map(note => <td key={note}>{note}</td>)}</tr></tbody></table></div>; }

function Main() {
  const [root, setRoot] = useState('C'); const [type, setType] = useState('major'); const [sharp, setSharp] = useState(true); const [instrument, setInstrument] = useState('guitar');
  const scale = useMemo(() => new Scale(root, type, sharp), [root, type, sharp]); const notes = scale.getScale();
  const changeSharp = (next: boolean) => { const converted = new Scale(root, type, sharp); converted.setIsSharp(next); setRoot(converted.getScale()[0]); setSharp(next); };
  return <><section className="container"><div className="select-root select-wrapper"><h2 className="select-root__title">Choose the root note:</h2><RootNotes notes={scale.getNotes()} root={root} onChange={setRoot} /><div className="select-root alter"><button className={sharp ? 'active' : ''} onClick={() => changeSharp(true)}>Sharp</button><button className={!sharp ? 'active' : ''} onClick={() => changeSharp(false)}>Flat</button></div></div><div className="settings"><Select options={scales} value={scales.find(option => option.value === type)} onChange={option => setType((option as { value: string }).value)} /><Select options={instruments} value={instruments.find(option => option.value === instrument)} onChange={option => setInstrument((option as { value: string }).value)} /></div></section><section className="container"><ScaleTable notes={notes} /></section><section className="container"><CanvasView notes={notes} instrument={instrument} /></section></>;
}

function ChordApplicature() {
  const chord = useMemo(() => new Chord(), []); const [root, setRoot] = useState('C'); const [sharp, setSharp] = useState(true); const [type, setType] = useState('major');
  const changeSharp = (next: boolean) => { chord.setIsSharp(next); setSharp(next); setRoot(chord.getNotes().find(note => note === root) || chord.getNotes()[0]); };
  return <section className="container applicature"><h2 className="applicature-title">Chord Applicature</h2><div className="applicature-root"><h4>Choose root:</h4><div className="applicature-root__alter"><button className={sharp ? 'active' : ''} onClick={() => changeSharp(true)}>Sharp</button><button className={!sharp ? 'active' : ''} onClick={() => changeSharp(false)}>Flat</button></div><RootNotes notes={chord.getNotes()} root={root} onChange={setRoot} /></div><div className="applicature-type"><h4>Choose chord type:</h4><div className="applicature-type__types">{chord.getPatterns().map(item => <button key={item} className={item === type ? 'active' : ''} onClick={() => setType(item)}>{item.replace('_', ' ')}</button>)}</div></div><CanvasView className="applicature-chord" notes={chord.calcChord(root, type)} instrument="piano" /></section>;
}

function NotFound() { return <section className="container"><h3 className="title">Oops...</h3><h4 className="subtitle">This page does not seem to exist</h4></section>; }
export default function App() { return <><Header /><Routes><Route path="/" element={<Main />} /><Route path="/chord-applicature" element={<ChordApplicature />} /><Route path="/not-found" element={<NotFound />} /><Route path="*" element={<Navigate to="/not-found" replace />} /></Routes></>; }
