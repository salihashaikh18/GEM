import Modal from '@/components/features/Modal';
interface Props { open:boolean; title:string; description:string; onClose:()=>void; onConfirm:()=>void; }
export default function ConfirmDialog({open,title,description,onClose,onConfirm}:Props) {return <Modal open={open} title={title} onClose={onClose}><p className="leading-relaxed text-muted">{description}</p><div className="mt-6 flex justify-end gap-3"><button className="btn-secondary" onClick={onClose}>Cancel</button><button className="btn-dark" onClick={()=>{onConfirm();onClose();}}>Confirm</button></div></Modal>;}
