import type { ModuleConfig } from '@/types';
export const MODULES: Record<string,ModuleConfig> = {
 memberships: { title:'Memberships', description:'Flexible plans. Stronger commitments.', singular:'plan', valueLabel:'Monthly price (₹)', statuses:['Active','Draft','Archived'] },
 attendance: { title:'Attendance', description:'A clear picture of who is training today.', singular:'check-in', valueLabel:'Duration (minutes)', statuses:['Checked in','Checked out'] },
 workouts: { title:'Workout plans', description:'Purposeful training, one session at a time.', singular:'workout', valueLabel:'Duration (minutes)', statuses:['Active','Draft','Completed'] },
 nutrition: { title:'Nutrition plans', description:'Fuel that fits your members and their goals.', singular:'meal plan', valueLabel:'Daily calories (kcal)', statuses:['Active','Draft','Completed'] },
 classes: { title:'Classes & sessions', description:'Make space for movement and community.', singular:'class', valueLabel:'Capacity', statuses:['Scheduled','Completed','Cancelled'] },
 progress: { title:'Progress tracking', description:'Small improvements. Meaningful milestones.', singular:'progress log', valueLabel:'Weight (kg)', statuses:['Recorded','Reviewed'] },
 billing: { title:'Billing & payments', description:'Know what is collected and what is due.', singular:'invoice', valueLabel:'Amount (₹)', statuses:['Paid','Pending','Cancelled'] },
 leads: { title:'Leads & CRM', description:'Turn a first conversation into a lasting commitment.', singular:'lead', valueLabel:'Estimated plan value (₹)', statuses:['New','Contacted','Trial booked','Converted','Lost'] },
 inventory: { title:'Operations & inventory', description:'Keep your gym ready for every rep.', singular:'item', valueLabel:'Quantity', statuses:['Available','Low stock','Maintenance'] },
 store: { title:'Fitness store', description:'Training essentials, ready for in-gym pickup.', singular:'product', valueLabel:'Price (₹)', statuses:['Available','Out of stock'] }
};
