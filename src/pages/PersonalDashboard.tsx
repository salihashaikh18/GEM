
import { Link } from 'react-router-dom';
import { Dumbbell, CalendarDays, Users, Salad, ArrowRight, Target } from 'lucide-react';
import { useGem } from '@/context/GemContext';
import StatCard from '@/components/features/StatCard';
import ClassesPanel from '@/components/features/ClassesPanel';
import { NAV_ITEMS } from '@/constants/navigation';

export default function PersonalDashboard() {
  const { user, visibleMembers, data } = useGem();
  const member = user?.role === 'member';
  const records = data.records.workouts.filter(r => visibleMembers.some(m => m.id === r.memberId));
  const nutrition = user?.role === 'nutritionist';

  return (
    <div className="space-y-6">
      <div>
        <p className="eyebrow">Your fitness workspace</p>
        <h1 className="mt-3 text-3xl font-extrabold">Welcome back, {user?.name.split(' ')[0]}.</h1>
        <p className="mt-2 text-sm text-muted">
          {member ? 'A little progress today. A stronger you tomorrow.' : 'Help your members find their next level.'}
        </p>
      </div>
      <section className="dark-panel hero-grid rounded-2xl p-8">
        <span className="text-xs font-semibold uppercase tracking-widest text-primary">
          {nutrition ? 'Fuel with purpose' : 'Build your momentum'}
        </span>
        <h2 className="mt-4 text-3xl font-bold">
          {member ? 'Show up for yourself.' : 'Every member. A personal approach.'}
        </h2>
        <p className="dark-subtle mt-3 max-w-xl text-sm leading-relaxed">
          {member
            ? 'Your training, nutrition and progress in one place. Plans shown here are examples, not personalized prescriptions.'
            : 'Review your assigned demo members and keep their plans clear, consistent, and purposeful.'}
        </p>
        <Link
          className="btn-primary mt-6"
          to={nutrition ? '/dashboard/nutrition' : member ? '/dashboard/workouts' : '/dashboard/members'}
        >
          {nutrition ? 'Review nutrition plans' : member ? 'View my workout' : 'View assigned members'}
          <ArrowRight size={17} />
        </Link>
      </section>
      <div className="grid gap-4 sm:grid-cols-3">
        <StatCard
          label={member ? 'My membership' : 'Assigned members'}
          value={member ? (visibleMembers[0]?.plan || 'Choose a plan') : String(visibleMembers.length)}
          note={member ? (visibleMembers[0]?.status || 'Get started') : 'Only assigned demo profiles shown'}
          icon={Users}
          to={member ? '/dashboard/memberships' : '/dashboard/members'}
          accent
        />
        <StatCard
          label={nutrition ? 'Nutrition plans' : 'Workout plans'}
          value={String(
            nutrition
              ? data.records.nutrition.filter(r => visibleMembers.some(m => m.id === r.memberId)).length
              : records.length
          )}
          note="Assigned sample plans"
          icon={nutrition ? Salad : Dumbbell}
          to={nutrition ? '/dashboard/nutrition' : '/dashboard/workouts'}
        />
        <StatCard
          label="Progress logs"
          value={String(data.records.progress.filter(r => visibleMembers.some(m => m.id === r.memberId)).length)}
          note="Consistency over perfection"
          icon={Target}
          to="/dashboard/progress"
        />
      </div>
      <div className="grid gap-6 lg:grid-cols-[1.4fr_1fr]">
        <section className="panel p-6">
          <h2 className="section-heading">Your next step</h2>
          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            {NAV_ITEMS.filter(
              i => i.path && user && i.roles.includes(user.role) && !['settings', 'profile'].includes(i.path)
            )
              .slice(0, 6)
              .map(({ label, path, icon: Icon }) => (
                <Link
                  to={`/dashboard/${path}`}
                  key={path}
                  className="flex min-h-20 items-center gap-4 rounded-xl border border-line p-4 hover:opacity-75"
                >
                  <Icon size={22} className="text-primary-strong" />
                  <span className="text-sm font-semibold">{label}</span>
                  <ArrowRight size={15} className="ml-auto text-muted" />
                </Link>
              ))}
          </div>
        </section>
        {nutrition ? (
          <section className="panel p-6">
            <CalendarDays className="text-primary-strong" />
            <h2 className="mt-4 section-heading">Thoughtful nutrition</h2>
            <p className="mt-3 text-sm leading-relaxed text-muted">
              Demo meal plans show general examples. Consult qualified professionals for medical conditions, allergies or
              specialized needs.
            </p>
          </section>
        ) : (
          <ClassesPanel />
        )}
      </div>
    </div>
  );
}
