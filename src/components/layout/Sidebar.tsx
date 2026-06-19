import clsx from 'clsx';
import { NavLink } from 'react-router-dom';

interface SidebarProps {
  collapsed: boolean;
  onToggle: () => void;
}

const NAV = [
  { to: '/', label: 'Dashboard', code: 'D' },
  { to: '/predict', label: 'Predict', code: 'P' },
  { to: '/sentiment', label: 'Sentiment', code: 'S' },
  { to: '/recommend', label: 'Recommend', code: 'R' },
  { to: '/chat', label: 'Chat', code: 'C' },
];

export function Sidebar({ collapsed, onToggle }: SidebarProps) {
  return (
    <aside
      className={clsx(
        'flex flex-col border-r border-border-subtle bg-bg-elevated transition-all duration-200',
        collapsed ? 'w-16' : 'w-60',
      )}
    >
      <div className="flex items-center h-14 px-4 border-b border-border-subtle">
        <div className="w-8 h-8 rounded bg-brand-china-red flex items-center justify-center font-mono text-sm text-white">
          TV
        </div>
        {!collapsed && (
          <div className="ml-3">
            <div className="font-display text-sm text-text-primary">TV-Rating AI</div>
            <div className="font-mono text-[10px] text-text-secondary uppercase tracking-widest">
              v1.0
            </div>
          </div>
        )}
      </div>

      <nav className="flex-1 py-4 px-2 space-y-1">
        {NAV.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.to === '/'}
            className={({ isActive }) =>
              clsx('nav-item', isActive && 'nav-item-active')
            }
          >
            <span className="w-6 h-6 rounded bg-bg-surface flex items-center justify-center font-mono text-[10px]">
              {item.code}
            </span>
            {!collapsed && <span>{item.label}</span>}
          </NavLink>
        ))}
      </nav>

      <button
        onClick={onToggle}
        className="m-2 px-2 py-1 text-xs font-mono text-text-secondary hover:text-text-primary border border-border-subtle rounded"
      >
        {collapsed ? '>' : '<'}
      </button>
    </aside>
  );
}