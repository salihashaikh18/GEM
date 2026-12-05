import { z } from 'zod';
export const memberSchema=z.object({name:z.string().trim().min(2,'Enter at least two characters.'),email:z.string().email('Enter a valid email address.'),phone:z.string().regex(/^\+?[\d\s-]{10,15}$/,'Enter a valid 10–15 digit phone number.'),plan:z.string().min(1,'Select a plan.'),status:z.string().min(1),expiry:z.string().min(1,'Select an expiry date.'),trainer:z.string().min(1)});
export type MemberValues=z.infer<typeof memberSchema>;
export const recordSchema=z.object({title:z.string().trim().min(2,'Enter at least two characters.'),status:z.string().min(1,'Select a status.'),value:z.coerce.number().min(0,'Value cannot be negative.').max(10000000,'Value is too large.'),note:z.string().trim().min(3,'Add a short description.'),date:z.string().min(1,'Select a date.'),memberId:z.string().optional()});
export type RecordValues=z.infer<typeof recordSchema>;
export const authSchema=z.object({name:z.string().optional(),email:z.string().email('Enter a valid email.'),password:z.string().min(8,'Use at least 8 characters.')});
export type AuthValues=z.infer<typeof authSchema>;
