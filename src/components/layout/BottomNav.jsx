'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, Search, Library } from 'lucide-react';

const BottomNav = () => {
    const pathname = usePathname();

    const menuItems = [
        { name: 'Home', icon: <Home />, path: '/' },
        { name: 'Szukaj', icon: <Search />, path: '/search' },
        { name: 'Biblioteka', icon: <Library />, path: '/library' },
    ];

    return (
        <nav className="bottom-nav">
            {menuItems.map((item) => (
                <Link
                    key={item.path}
                    href={item.path}
                    className={`nav-item ${pathname === item.path ? 'active' : ''}`}
                >
                    {item.icon}
                    <span>{item.name}</span>
                </Link>
            ))}
        </nav>
    );
};

export default BottomNav;