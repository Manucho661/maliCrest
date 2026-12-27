import { useState } from "react";
import { NavLink, useLocation } from "react-router-dom";

const links = [
    { to: "/property-manager/dashboard", label: "Dashboard", end: true },
    { to: "/property-manager/properties", label: "Properties" },
    { to: "/property-manager/units", label: "Units" },
    { to: "/property-manager/tenants", label: "Tenants" },
    {
        to: "/financials",
        label: "Financials",
        children: [
            { to: "/counties", label: "Invoices" },
            { to: "/counties", label: "Expenses" },
            { to: "/counties", label: "Profit & Loss" },
            { to: "/constituencies", label: "Balance sheet" },
        ],
    },
    { to: "/settings", label: "Settings" },
];

export default function Sidebar() {
    const { pathname } = useLocation();
    const [open, setOpen] = useState({});

    return (
        <aside className="sidebar bg-primary border-end d-none d-md-block p-3">
            <nav aria-label="Main">
                <ul className="nav nav-pills flex-column gap-1">
                    {links.map((link) => {
                        if (!link.children) {
                            return (
                                <li className="nav-item text-white" key={link.to}>
                                    <NavLink to={link.to} end={link.end} className="nav-link text-white">
                                        {link.label}
                                    </NavLink>
                                </li>
                            );
                        }

                        const inSection = pathname.startsWith(link.to);
                        const isOpen = open[link.to] ?? inSection;

                        return (
                            <li className="nav-item" key={link.to}>
                                <button
                                    type="button"
                                    className={`nav-link w-100 text-start d-flex justify-content-between align-items-center text-white ${inSection ? "fw-semibold" : ""
                                        }`}
                                    aria-expanded={isOpen}
                                    onClick={() => setOpen({ ...open, [link.to]: !isOpen })}
                                >
                                    {link.label}
                                    <span aria-hidden="true">{isOpen ? "▴" : "▾"}</span>
                                </button>

                                {isOpen && (
                                    <ul className="nav flex-column gap-1 ms-3 mt-1">
                                        {link.children.map((child) => (
                                            <li className="nav-item" key={child.to}>
                                                <NavLink to={child.to} className="nav-link py-1 text-white">
                                                    {child.label}
                                                </NavLink>
                                            </li>
                                        ))}
                                    </ul>
                                )}
                            </li>
                        );
                    })}
                </ul>
            </nav>
        </aside>
    );
}