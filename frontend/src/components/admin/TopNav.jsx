import { useEffect, useRef, useState } from "react";
import { NavLink, useLocation } from "react-router-dom";

const links = [
  { to: "/", label: "Dashboard", end: true },
  {
    to: "/users",
    label: "Users",
    children: [
      { to: "/users/admins", label: "Admins" },
      { to: "/users/property-managers", label: "Property Managers" },
      { to: "/users/tenants", label: "Tenants" },
    ],
  },
  { to: "/reports", label: "Reports" },
  { to: "/settings", label: "Settings" },
];

export default function TopNav() {
  const ref = useRef(null);
  const { pathname } = useLocation();
  const [open, setOpen] = useState({});

  // Keep the active link visible when a bar scrolls
  useEffect(() => {
    ref.current
      ?.querySelector(".nav-link.active")
      ?.scrollIntoView({ inline: "center", block: "nearest" });
  }, [pathname]);

  const isOpen = (link) => open[link.to] ?? pathname.startsWith(link.to);
  const openLink = links.find((link) => link.children && isOpen(link));

  return (
    <nav ref={ref} className="top-nav bg-white border-bottom d-md-none" aria-label="Main">
      <ul className="top-nav-scroll nav nav-pills flex-nowrap p-2 gap-1">
        {links.map((link) => (
          <li className="nav-item" key={link.to}>
            {link.children ? (
              <button
                type="button"
                className={`nav-link ${
                  pathname.startsWith(link.to) ? "fw-semibold" : ""
                }`}
                aria-expanded={isOpen(link)}
                onClick={() => setOpen({ ...open, [link.to]: !isOpen(link) })}
              >
                {link.label} <span aria-hidden="true">{isOpen(link) ? "▴" : "▾"}</span>
              </button>
            ) : (
              <NavLink to={link.to} end={link.end} className="nav-link">
                {link.label}
              </NavLink>
            )}
          </li>
        ))}
      </ul>
      {/* A dropdown menu would be clipped by the scrolling bar, so sub-links get their own row */}
      {openLink && (
        <ul className="top-nav-scroll nav nav-pills flex-nowrap px-2 pb-2 gap-1 bg-light">
          {openLink.children.map((child) => (
            <li className="nav-item" key={child.to}>
              <NavLink to={child.to} className="nav-link py-1">
                {child.label}
              </NavLink>
            </li>
          ))}
        </ul>
      )}
    </nav>
  );
}