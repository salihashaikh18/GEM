export type Role = 'owner' | 'member' | 'trainer' | 'nutritionist';
export interface DemoUser { id: string; name: string; email: string; role: Role; password?: string; }
export interface Member { id: string; name: string; email: string; phone: string; plan: string; status: string; joined: string; expiry: string; trainer: string; initials: string; }
export interface GymRecord { id: string; title: string; status: string; value: number; note: string; date: string; memberId?: string; }
export interface AppData { members: Member[]; records: Record<string, GymRecord[]>; users: DemoUser[]; }
export interface ModuleConfig { title: string; description: string; singular: string; valueLabel: string; statuses: string[]; }
