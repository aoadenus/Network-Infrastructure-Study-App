import { useEffect } from "react";
import { NavLink, Outlet, useLocation } from "react-router-dom";

const links = [
  { to: "/", label: "Dashboard", end: true },
  { to: "/study", label: "Study" },
  { to: "/repair", label: "Repair" },
  { to: "/flashcards", label: "Flashcards" },
  { to: "/quiz", label: "Quiz" },
  { to: "/subnetting", label: "Subnetting" },
  { to: "/compare", label: "Compare" },
  { to: "/games", label: "Games" },
  { to: "/explanation", label: "Explanation Lab" },
  { to: "/exam", label: "Exam Mode" },
  { to: "/notes", label: "Notes" },
];

export default function Layout() {
  const location = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);

  return (
    <div className="min-h-screen flex flex-col">
      <header className="sticky top-0 z-30 border-b border-brand-100 bg-white shadow-sm">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-4 py-3 lg:flex-row lg:items-center">
          <NavLink to="/" className="flex items-center gap-2">
            <div className="grid h-9 w-9 place-items-center rounded-xl bg-brand-500 font-extrabold text-white shadow-pop">
              C2
            </div>
            <div className="leading-tight">
              <div className="font-extrabold text-brand-900">CIS 2347 - Exam 2</div>
              <div className="text-xs text-slate-500">Local study app | localStorage only</div>
            </div>
          </NavLink>

          <nav className="flex gap-1 overflow-x-auto pb-1 text-sm lg:ml-auto lg:pb-0">
            {links.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.end}
                className={({ isActive }) =>
                  `nav-link whitespace-nowrap ${isActive ? "nav-link-active" : ""}`
                }
              >
                {link.label}
              </NavLink>
            ))}
          </nav>
        </div>
      </header>

      <main className="flex-1">
        <div className="mx-auto max-w-7xl px-4 py-8">
          <Outlet />
        </div>
      </main>

      <footer className="border-t border-brand-100 bg-white">
        <div className="mx-auto flex max-w-7xl justify-between px-4 py-3 text-xs text-slate-500">
          <span>Built for CIS 2347 - runs locally, no backend.</span>
          <span>Progress saved in your browser only.</span>
        </div>
      </footer>
    </div>
  );
}
