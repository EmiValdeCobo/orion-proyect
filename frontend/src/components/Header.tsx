import Link from 'next/link';

export function Header({ title = 'Orion Dashboard' }: { title?: string }) {
  return (
    <header className="h-16 px-margin-desktop bg-surface border-b border-outline-variant flex justify-between items-center z-50">
      <div className="flex items-center gap-xl">
        <span className="font-headline-md text-headline-md font-bold text-primary">
          {title}
        </span>
        <div className="relative w-80">
          <span className="material-symbols-outlined absolute left-md top-1/2 -translate-y-1/2 text-on-surface-variant text-sm">
            search
          </span>
          <input
            className="w-full bg-surface-container-low border-none rounded-full pl-xl pr-md py-xs text-label-md focus:ring-1 focus:ring-primary placeholder:text-on-surface-variant/50"
            placeholder="Search inventory or shipments..."
            type="text"
          />
        </div>
      </div>
      <div className="flex items-center gap-lg">
        <nav className="flex items-center gap-lg">
          <Link
            href="/"
            className="text-primary border-b-2 border-primary pb-1 font-label-md text-label-md active:opacity-80"
          >
            Dashboard
          </Link>
          <Link
            href="#"
            className="text-on-surface-variant hover:text-primary transition-colors font-label-md text-label-md active:opacity-80"
          >
            Analytics
          </Link>
          <Link
            href="#"
            className="text-on-surface-variant hover:text-primary transition-colors font-label-md text-label-md active:opacity-80"
          >
            Reports
          </Link>
        </nav>
        <div className="h-6 w-[1px] bg-outline-variant mx-sm"></div>
        <div className="flex items-center gap-md">
          <button className="text-on-surface-variant hover:text-primary transition-colors">
            <span className="material-symbols-outlined">notifications</span>
          </button>
          <button className="text-on-surface-variant hover:text-primary transition-colors">
            <span className="material-symbols-outlined">help_outline</span>
          </button>
        </div>
      </div>
    </header>
  );
}
