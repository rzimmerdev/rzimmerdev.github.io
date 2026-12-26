import { NavLink } from "react-router-dom";
import { tabs } from "@/lib/site";

export default function NavLinks() {
  return (
    <nav className="nav" aria-label="Main">
      {tabs.map((tab) => (
        <NavLink key={tab.href} to={tab.href} end={tab.href === "/"} className={({ isActive }) => (isActive ? "active" : undefined)}>
          {tab.label}
        </NavLink>
      ))}
    </nav>
  );
}
