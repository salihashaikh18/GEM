import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { toast } from 'sonner';
import { INITIAL_DATA } from '@/constants/demoData';
import type { AppData, DemoUser, GymRecord, Member } from '@/types';
interface GemContextValue { data: AppData; user: DemoUser | null; dark: boolean; language: string; login: (email:string,password:string)=>boolean; logout:()=>void; register:(name:string,email:string,password:string)=>boolean; setDark:(value:boolean)=>void; setLanguage:(value:string)=>void; saveMember:(member:Member)=>void; deleteMember:(id:string)=>void; saveRecord:(module:string,record:GymRecord)=>void; deleteRecord:(module:string,id:string)=>void; resetDemo:()=>void; chooseMembership:(plan:string)=>void; updateProfile:(name:string,phone:string,goals:string)=>void; visibleMembers: Member[]; }
const GemContext = createContext<GemContextValue | null>(null);
const readData = (): AppData => { const stored = localStorage.getItem('gem-data-v1'); return stored ? JSON.parse(stored) as AppData : INITIAL_DATA; };
export function GemProvider({children}:{children:ReactNode}) {
 const [data,setData] = useState<AppData>(readData);
 const [userId,setUserId] = useState<string|null>(()=>localStorage.getItem('gem-session'));
 const [dark,setDark] = useState(()=>localStorage.getItem('gem-theme')==='dark');
 const [language,setLanguage] = useState(()=>localStorage.getItem('gem-language') || 'en');
 const user = data.users.find(u=>u.id===userId) || null;
 useEffect(()=>{localStorage.setItem('gem-data-v1',JSON.stringify(data));},[data]);
 useEffect(()=>{document.documentElement.classList.toggle('dark',dark);localStorage.setItem('gem-theme',dark?'dark':'light');},[dark]);
 useEffect(()=>{localStorage.setItem('gem-language',language);document.documentElement.lang=language;},[language]);
 const login = (email:string,password:string) => { const account=data.users.find(u=>u.email.toLowerCase()===email.toLowerCase() && (u.password || 'Demo@123')===password); if(!account){toast.error('Incorrect demo email or password.');return false;}setUserId(account.id);localStorage.setItem('gem-session',account.id);toast.success(`Welcome, ${account.name.split(' ')[0]}.`);return true; };
 const logout = () => {setUserId(null);localStorage.removeItem('gem-session');toast.success('Demo session ended.');};
 const register = (name:string,email:string,password:string) => {if(data.users.some(u=>u.email.toLowerCase()===email.toLowerCase())){toast.error('This email is already registered in this demo.');return false;}const id=crypto.randomUUID();setData(d=>({...d,users:[...d.users,{id,name,email,password,role:'member'}],members:[...d.members,{id,name,email,phone:'',plan:'Not selected',status:'Trial',joined:'2026-12-05',expiry:'2026-12-12',trainer:'Unassigned',initials:name.split(' ').map(n=>n[0]).slice(0,2).join('')}]}));setUserId(id);localStorage.setItem('gem-session',id);toast.success('Local demo account created. Do not enter real health information.');return true;};
 const saveMember = (member:Member) => {if(user?.role!=='owner')return toast.error('Only the gym owner can manage member records in this demo.');setData(d=>({...d,members:d.members.some(m=>m.id===member.id)?d.members.map(m=>m.id===member.id?member:m):[member,...d.members]}));toast.success('Member saved to this browser.');};
 const deleteMember = (id:string) => {if(user?.role!=='owner')return;setData(d=>({...d,members:d.members.filter(m=>m.id!==id),records:Object.fromEntries(Object.entries(d.records).map(([key,list])=>[key,list.filter(r=>r.memberId!==id)]))}));toast.success('Demo member and related records deleted.');};
 const canChangeRecord = (module:string,record:GymRecord) => user?.role==='owner' || (user?.role==='member'&&record.memberId===user.id&&['progress','attendance','bookings','orders','billing','workouts'].includes(module)) || (user?.role==='trainer'&&(module==='classes'||(['workouts','progress'].includes(module)&&data.members.some(m=>m.id===record.memberId&&m.trainer===user.name)))) || (user?.role==='nutritionist'&&['nutrition','progress'].includes(module)&&data.members.some(m=>m.id===record.memberId&&m.trainer===user.name));
 const saveRecord = (module:string,record:GymRecord) => {if(!canChangeRecord(module,record)){toast.error('This demo action is not permitted for your account.');return;}setData(d=>({...d,records:{...d.records,[module]:(d.records[module]||[]).some(r=>r.id===record.id)?d.records[module].map(r=>r.id===record.id?record:r):[record,...(d.records[module]||[])]}}));toast.success('Demo record saved to this browser.');};
 const deleteRecord = (module:string,id:string) => {const record=data.records[module]?.find(r=>r.id===id);if(!record||!canChangeRecord(module,record)){toast.error('This demo action is not permitted.');return;}setData(d=>({...d,records:{...d.records,[module]:(d.records[module]||[]).filter(r=>r.id!==id)}}));toast.success('Demo record deleted.');};
 const resetDemo = () => {if(user?.role!=='owner')return;setData(INITIAL_DATA);toast.success('Sample data restored.');};
 const chooseMembership = (plan:string) => {if(user?.role!=='member')return;setData(d=>({...d,members:d.members.map(m=>m.id===user.id?{...m,plan,status:'Active',expiry:'2027-01-05'}:m)}));};
 const updateProfile = (name:string,phone:string,goals:string) => {if(!user)return;setData(d=>({...d,users:d.users.map(u=>u.id===user.id?{...u,name}:u),members:d.members.map(m=>m.id===user.id?{...m,name,phone,initials:name.split(' ').map(n=>n[0]).slice(0,2).join('')}:m)}));localStorage.setItem(`gem-goals-${user.id}`,goals);toast.success('Demo profile saved to this browser.');};
 const visibleMembers = data.members.filter(m=>user?.role==='owner' || m.id===user?.id || ((user?.role==='trainer'||user?.role==='nutritionist') && m.trainer===user.name));
 return <GemContext.Provider value={{data,user,dark,language,login,logout,register,setDark,setLanguage,saveMember,deleteMember,saveRecord,deleteRecord,resetDemo,chooseMembership,updateProfile,visibleMembers}}>{children}</GemContext.Provider>;
}
export function useGem() {const context=useContext(GemContext);if(!context)throw new Error('GEM provider is missing.');return context;}
