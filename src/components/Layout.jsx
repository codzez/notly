import { useState } from "react";
import { Outlet } from "react-router-dom";
import { PanelLeftClose, PanelLeftOpen } from "lucide-react";

import Navbar from "./NavBar";
import Sidebar from "./SideBar";

export default function Layout() {
    // Desktop sidebar visibility and the mobile drawer are controlled separately.
    const [sidebarOpen, setSidebarOpen] = useState(true);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    return (
        <div className="min-h-screen bg-[var(--color-background)]">
            <Navbar onMenuClick={() => setMobileMenuOpen(true)} />

            <div className="flex min-h-[calc(100vh-64px)]">
                {/* Desktop navigation stays in the page layout. */}
                {sidebarOpen && (
                    <div className="hidden shrink-0 lg:block">
                        <Sidebar />
                    </div>
                )}

                {/* Mobile navigation is a dismissible drawer above the page. */}
                {mobileMenuOpen && (
                    <div className="fixed inset-0 z-50 flex lg:hidden">
                        <button
                            type="button"
                            aria-label="Close navigation menu"
                            className="absolute inset-0 bg-black/40"
                            onClick={() => setMobileMenuOpen(false)}
                        />
                        <div className="relative z-10 h-full w-[min(18rem,85vw)] max-w-full shadow-2xl">
                            <Sidebar onClose={() => setMobileMenuOpen(false)} />
                        </div>
                    </div>
                )}

                <main className="min-w-0 flex-1">
                    <div className="hidden items-center px-5 pt-4 lg:flex">
                        <button
                            type="button"
                            onClick={() => setSidebarOpen((open) => !open)}
                            aria-label={sidebarOpen ? "Hide sidebar" : "Show sidebar"}
                            aria-expanded={sidebarOpen}
                            title={sidebarOpen ? "Hide sidebar" : "Show sidebar"}
                            className="rounded-lg p-2 text-[var(--color-muted)] transition hover:bg-[var(--color-secondary)] hover:text-[var(--color-text)]"
                        >
                            {sidebarOpen ? <PanelLeftClose size={20} /> : <PanelLeftOpen size={20} />}
                        </button>
                    </div>
                    <Outlet />
                </main>
            </div>
        </div>
    );
}
