import React, { useEffect, useState } from 'react';
import { useHistory, useLocation } from 'react-router-dom';

const StickyFooter: React.FC = () => {
    const [activeScreen, setActiveScreen] = useState('home');
    const history = useHistory();
    const location = useLocation();

    // Sync activeScreen with current route
    useEffect(() => {
        const currentPath = location.pathname;
        const currentItem = menuItems.find(item => item.path === currentPath);
        if (currentItem) {
            setActiveScreen(currentItem.id);
        }
    }, [location]);

    const menuItems = [
        { id: 'home', icon: '🏠', label: 'Home', path: '/' },
        { id: 'training', icon: '🧘‍♂️', label: 'Training', path: '/training' },
        { id: 'healthtips', icon: '🍃', label: 'HealthTips', path: '/healthtips' },
        { id: 'goals', icon: '🎯', label: 'Goals', path: '/goals' },
        { id: 'profile', icon: '👤', label: 'Profile', path: '/profile' }
    ];

    const handleMenuClick = (screenId: string, path: string) => {
        setActiveScreen(screenId);
        history.push(path);
    };

    return (
        <nav className="footer-menu">
            {menuItems.map((item) => (
                <button
                    key={item.id}
                    className={`menu-btn ${activeScreen === item.id ? 'active' : ''}`}
                    onClick={() => handleMenuClick(item.id, item.path)}
                >
                    <span className="menu-icon">{item.icon}</span>
                    <span>{item.label}</span>
                </button>
            ))}
        </nav>
    );
};

export default StickyFooter;
