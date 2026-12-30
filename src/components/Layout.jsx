import { useState } from "react";
import { Outlet } from "react-router-dom";
import { PanelLeftClose, PanelLeftOpen } from "lucide-react";

import Navbar from "./NavBar";
import Sidebar from "./SideBar";

export default function Layout() {
    const [sidebarOpen, setSidebarOpen] = useState(true);

    function toggleSidebar() {
        setSidebarOpen((prev) => !prev);
    }

    return (
        <div className="min-h-screen bg-[var(--color-background)]">
            <Navbar />

            <div className="flex min-h-[calc(100vh-64px)]">
                {sidebarOpen && (
                    <Sidebar onClose={() => setSidebarOpen(false)} />
                )}

                <main className="min-w-0 flex-1">
                    <div className="flex items-center px-5 pt-4">
                        <button
                            onClick={toggleSidebar}
                            aria-label={
                                sidebarOpen ? "Close sidebar" : "Open sidebar"
                            }
                            aria-expanded={sidebarOpen}
                            title={
                                sidebarOpen ? "Close sidebar" : "Open sidebar"
                            }
                            className="rounded-lg p-2 text-[var(--color-muted)] transition hover:bg-[var(--color-secondary)] hover:text-[var(--color-text)]"
                        >
                            {sidebarOpen ? (
                                <PanelLeftClose size={20} />
                            ) : (
                                <PanelLeftOpen size={20} />
                            )}
                        </button>
                    </div>

                    <Outlet />
                </main>
            </div>
        </div>
    );
}