import { useEffect, useRef, type ReactNode } from 'react';
import { X } from 'lucide-react';
interface Props { open:boolean; title:string; onClose:()=>void; children:ReactNode; }
export default function Modal({open,title,onClose,children}:Props) {
 const ref=useRef<HTMLDialogElement>(null);
 useEffect(()=>{if(open&&!ref.current?.open)ref.current?.showModal();if(!open&&ref.current?.open)ref.current?.close();},[open]);
 return <dialog ref={ref} onCancel={onClose} aria-labelledby="modal-title" className="m-auto w-[calc(100%-32px)] max-w-lg rounded-2xl border border-line bg-surface p-0 text-foreground shadow-2xl backdrop:bg-ink/60"><div className="flex items-center justify-between border-b border-line px-6 py-4"><h2 id="modal-title" className="text-xl font-bold">{title}</h2><button onClick={onClose} className="icon-btn" aria-label="Close dialog"><X size={20}/></button></div><div className="max-h-[75vh] overflow-y-auto p-6">{children}</div></dialog>;
}
