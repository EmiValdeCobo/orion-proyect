'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

export function Sidebar() {
  const pathname = usePathname();

  const links = [
    { href: '/', label: 'Resumen General', icon: 'dashboard' },
    { href: '/inventario', label: 'Inventario Global', icon: 'inventory_2' },
    { href: '/sedes', label: 'Sedes', icon: 'location_on' },
    { href: '/exportaciones', label: 'Exportaciones', icon: 'local_shipping' },
  ];

  return (
    <aside className="fixed left-0 top-0 h-screen w-[280px] bg-surface-container-low border-r border-outline-variant flex flex-col py-lg px-md z-[60]">
      <div className="mb-xl px-sm">
        <h1 className="font-headline-md text-headline-md font-bold text-primary leading-tight">
          Orion Logistics
        </h1>
        <p className="font-label-md text-label-md text-on-surface-variant opacity-70">
          Global Raw Materials
        </p>
      </div>

      <nav className="flex-1 space-y-1">
        {links.map((link) => {
          const isActive = pathname === link.href;
          return (
            <Link
              key={link.href}
              href={link.href}
              className={`flex items-center gap-md px-md py-sm rounded transition-all duration-150 active:scale-[0.98] ${
                isActive
                  ? 'text-primary font-bold border-r-2 border-primary bg-primary-container/10'
                  : 'text-on-surface-variant font-medium hover:bg-secondary-container/20 hover:text-on-secondary-container'
              }`}
            >
              <span className="material-symbols-outlined">{link.icon}</span>
              <span className="font-body-md text-body-md">{link.label}</span>
            </Link>
          );
        })}
      </nav>

      <div className="mt-auto space-y-md pt-lg border-t border-outline-variant">
        <button className="w-full bg-primary text-on-primary py-sm rounded-xl font-label-md text-label-md hover:brightness-110 active:opacity-80 transition-all flex items-center justify-center gap-sm">
          Generate Report
        </button>

        <div className="space-y-1">
          <Link
            href="#"
            className="flex items-center gap-md px-md py-sm text-on-surface-variant font-medium hover:text-primary transition-colors"
          >
            <span className="material-symbols-outlined">notifications</span>
            <span className="font-label-md text-label-md">Notifications</span>
          </Link>
          <Link
            href="#"
            className="flex items-center gap-md px-md py-sm text-on-surface-variant font-medium hover:text-primary transition-colors"
          >
            <span className="material-symbols-outlined">settings</span>
            <span className="font-label-md text-label-md">Settings</span>
          </Link>
        </div>

        <div className="flex items-center gap-md px-sm pt-sm">
          <div className="w-10 h-10 rounded-full bg-surface-container-highest flex items-center justify-center overflow-hidden border border-outline-variant">
            <img
              className="w-full h-full object-cover"
              alt="Admin User Profile"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCvqmQaCMYCMKWeK1iQwdoNu0Nv-c10tsL-WBEiJErLR0kpgWIJmh_I53dofzvN9vxdBoBanjIum9TmN6k65RwkUI_rQGhMJMdDRHwJ0L0TlEKWjLywQjmO6fo7QE3eqKJeuH5YVH4tWFyZsaM_oMgqH6MYqXhMF-pcARgRxK881GIMz8Syw7ROu-W4v0cNt-avCoXfNWcurF4A_i8Q5AnCm8Z0-KTS5dBbdKAM29cxb_eCzVjiBm-H7A"
            />
          </div>
          <div className="flex flex-col">
            <span className="font-label-md text-label-md text-on-surface font-bold">
              Admin User
            </span>
            <span className="text-[10px] uppercase tracking-wider text-primary">
              Chief Officer
            </span>
          </div>
        </div>
      </div>
    </aside>
  );
}
