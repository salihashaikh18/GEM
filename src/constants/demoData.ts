import type { AppData, GymRecord } from '@/types';
import { DEMO_ACCOUNTS } from '@/constants/navigation';
const record = (id: string,title: string,status: string,value: number,note: string,memberId?: string): GymRecord => ({id,title,status,value,note,date:'2026-12-05',memberId});
export const INITIAL_DATA: AppData = {
 users: DEMO_ACCOUNTS,
 members: [
 {id:'member-1',name:'Priya Sharma',email:'member@gem.demo',phone:'9876543210',plan:'Pro Performance',status:'Active',joined:'2026-09-01',expiry:'2026-12-08',trainer:'Arjun Mehta',initials:'PS'},
 {id:'member-2',name:'Rahul Verma',email:'rahul@example.com',phone:'9812345678',plan:'Elite Access',status:'Active',joined:'2026-10-04',expiry:'2026-12-10',trainer:'Arjun Mehta',initials:'RV'},
 {id:'member-3',name:'Ananya Patel',email:'ananya@example.com',phone:'9823456789',plan:'Pro Performance',status:'Active',joined:'2026-08-15',expiry:'2026-12-07',trainer:'Neha Kapoor',initials:'AP'},
 {id:'member-4',name:'Vikram Singh',email:'vikram@example.com',phone:'9834567890',plan:'Essential',status:'Expired',joined:'2026-07-02',expiry:'2026-12-01',trainer:'Unassigned',initials:'VS'},
 {id:'member-5',name:'Meera Desai',email:'meera@example.com',phone:'9845678901',plan:'Elite Access',status:'Active',joined:'2026-11-11',expiry:'2027-02-11',trainer:'Neha Kapoor',initials:'MD'},
 {id:'member-6',name:'Aditya Rao',email:'aditya@example.com',phone:'9856789012',plan:'Essential',status:'Frozen',joined:'2026-10-19',expiry:'2027-01-19',trainer:'Arjun Mehta',initials:'AR'}
 ],
 records: {
 memberships:[record('p1','Essential','Active',1499,'Gym access • Basic fitness assessment'),record('p2','Pro Performance','Active',2499,'Gym + group classes • Trainer consultation'),record('p3','Elite Access','Active',3999,'Personal training • Nutrition guidance • All classes')],
 attendance:[record('a1','Priya Sharma','Checked in',45,'Morning strength session','member-1'),record('a2','Rahul Verma','Checked in',62,'Functional training','member-2'),record('a3','Meera Desai','Checked out',55,'Yoga and mobility','member-5'),record('a4','Ananya Patel','Checked out',50,'Lower body strength','member-3')],
 workouts:[record('w1','Full-body strength · A','Active',50,'3 sets × 10 goblet squats, incline push-ups, cable rows. Rest 90 seconds.','member-1'),record('w2','Upper-body foundations','Active',45,'Warm up 8 minutes. 3 × 10 dumbbell presses and assisted pull-ups.','member-2'),record('w3','Mobility & recovery','Draft',25,'Gentle hip, shoulder and ankle mobility. Stop if movement causes pain.','member-1')],
 nutrition:[record('n1','Balanced Indian vegetarian','Active',2100,'Breakfast: oats and curd. Lunch: dal, rice, vegetables. Dinner: paneer roti. General demo, not a prescription.','member-1'),record('n2','Everyday balanced meals','Active',2400,'Protein with each meal, seasonal fruit and vegetables. Individual needs require professional assessment.','member-2')],
 classes:[record('c1','Strength & conditioning','Scheduled',16,'Today, 10:00 AM · Arjun Mehta · Studio 01'),record('c2','Flow yoga','Scheduled',20,'Today, 12:30 PM · Meera Joshi · Mind & body studio'),record('c3','HIIT express','Scheduled',12,'Today, 05:00 PM · Arjun Mehta · Studio 01')],
 progress:[record('g1','Weekly check-in','Recorded',64.5,'Completed 3 workouts this week. Feeling more consistent.','member-1'),record('g2','Monthly assessment','Reviewed',78,'Improved consistency. Review training goals with your trainer.','member-2')],
 billing:[record('b1','INV-2026-0128 · Priya Sharma','Paid',2499,'Pro Performance · December membership','member-1'),record('b2','INV-2026-0129 · Rahul Verma','Paid',3999,'Elite Access · December membership','member-2'),record('b3','INV-2026-0130 · Ananya Patel','Pending',2499,'Pro Performance · Renewal due December 7','member-3'),record('b4','INV-2026-0131 · Meera Desai','Paid',3999,'Elite Access · December membership','member-5')],
 leads:[record('l1','Karan Malhotra','Trial booked',2499,'Trial: December 6, 6 PM. Prefers evening sessions.'),record('l2','Sneha Iyer','New',1499,'Website enquiry. Follow up on membership options.')],
 inventory:[record('i1','Adjustable dumbbells','Available',12,'Strength floor · Inspected December 1'),record('i2','Treadmill #04','Maintenance',1,'Belt inspection required. Do not use until cleared.'),record('i3','Microfiber towels','Low stock',8,'Reception store · Reorder threshold: 15')],
 store:[record('s1','GEM training bottle','Available',599,'750 ml · BPA-free · Pickup at reception'),record('s2','Resistance band set','Available',899,'Light, medium and heavy resistance · Pickup at reception')]
 }
};
