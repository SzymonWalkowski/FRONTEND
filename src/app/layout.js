import "./globals.scss";
import MainProvider from "@/components/providers/MainProvider"; // Poprawiona nazwa importu
import Sidebar from "@/components/layout/Sidebar";
import TopBar from "@/components/layout/TopBar";
import BottomNav from "@/components/layout/BottomNav";
import PlayerBar from "@/components/layout/PlayerBar";

export const metadata = {
    title: "Walsify - Music App",
    description: "Projekt w Next.js",
};

export default function RootLayout({ children }) {
    return (
        <html lang="pl">
        <body>
        {/* Używamy MainProvider zamiast Providers */}
        <MainProvider>
            <div className="app-container">
                <aside className="sidebar">
                    <Sidebar />
                </aside>

                <main className="main-content">
                    <TopBar />
                    <div className="page-wrapper">
                        {children}
                    </div>
                </main>

                <BottomNav />

                <footer className="player-bar">
                    <PlayerBar />
                </footer>
            </div>
        </MainProvider>
        </body>
        </html>
    );
}