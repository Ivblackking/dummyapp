import { NavLink } from "react-router-dom";

const navLinkClass = ({ isActive }: { isActive: boolean }) =>
  [
    "rounded-md px-4 py-2 text-sm font-medium transition",
    isActive ? "bg-indigo-600 text-white" : "bg-white text-slate-700 hover:bg-slate-100"
  ].join(" ");

export default function NavBar() {
  return (
    <header className="border-b border-slate-200 bg-slate-50">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4">
        <h1 className="text-lg font-bold text-slate-800">DummyApp Frontend</h1>
        <nav className="flex items-center gap-2">
          <NavLink to="/" className={navLinkClass}>
            Retrieve and Import
          </NavLink>
          <NavLink to="/manage" className={navLinkClass}>
            Manage Data
          </NavLink>
        </nav>
      </div>
    </header>
  );
}
