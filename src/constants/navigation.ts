import { LayoutDashboard, Users, CreditCard, ScanLine, Dumbbell, Salad, CalendarDays, TrendingUp, Receipt, Package, Megaphone, Bot, Settings, UserRound, ShoppingBag, type LucideIcon } from 'lucide-react';
import type { Role } from '@/types';
export interface NavItem { label: string; path: string; icon: LucideIcon; roles: Role[]; group: string; }
const all: Role[] = ['owner','member','trainer','nutritionist'];
export const NAV_ITEMS: NavItem[] = [
 { label: 'Overview', path: '', icon: LayoutDashboard, roles: all, group: 'Workspace' },
 { label: 'Members', path: 'members', icon: Users, roles: ['owner','trainer','nutritionist'], group: 'Workspace' },
 { label: 'Memberships', path: 'memberships', icon: CreditCard, roles: ['owner','member'], group: 'Workspace' },
 { label: 'Attendance', path: 'attendance', icon: ScanLine, roles: ['owner','member','trainer'], group: 'Workspace' },
 { label: 'Workouts', path: 'workouts', icon: Dumbbell, roles: all.filter(r=>r!=='nutritionist'), group: 'Fitness & wellness' },
 { label: 'Nutrition', path: 'nutrition', icon: Salad, roles: ['owner','member','nutritionist'], group: 'Fitness & wellness' },
 { label: 'Classes & sessions', path: 'classes', icon: CalendarDays, roles: ['owner','trainer','member'], group: 'Fitness & wellness' },
 { label: 'Progress', path: 'progress', icon: TrendingUp, roles: all, group: 'Fitness & wellness' },
 { label: 'AI assistant', path: 'assistant', icon: Bot, roles: all, group: 'Fitness & wellness' },
 { label: 'Billing & payments', path: 'billing', icon: Receipt, roles: ['owner','member'], group: 'Business' },
 { label: 'Leads & CRM', path: 'leads', icon: Megaphone, roles: ['owner'], group: 'Business' },
 { label: 'Operations', path: 'inventory', icon: Package, roles: ['owner'], group: 'Business' },
 { label: 'Fitness store', path: 'store', icon: ShoppingBag, roles: ['owner','member'], group: 'Business' },
 { label: 'Analytics', path: 'analytics', icon: TrendingUp, roles: ['owner'], group: 'Business' },
 { label: 'Profile', path: 'profile', icon: UserRound, roles: all, group: 'Account' },
 { label: 'Settings', path: 'settings', icon: Settings, roles: all, group: 'Account' }
];
export const ROLE_NAMES: Record<Role,string> = { owner: 'Gym owner', member: 'Member', trainer: 'Trainer', nutritionist: 'Nutritionist' };
export const DEMO_ACCOUNTS = [
 { id: 'owner-1', name: 'Alex Morgan', email: 'owner@gem.demo', role: 'owner' as Role },
 { id: 'member-1', name: 'Priya Sharma', email: 'member@gem.demo', role: 'member' as Role },
 { id: 'trainer-1', name: 'Arjun Mehta', email: 'trainer@gem.demo', role: 'trainer' as Role },
 { id: 'nutritionist-1', name: 'Neha Kapoor', email: 'nutritionist@gem.demo', role: 'nutritionist' as Role }
];
