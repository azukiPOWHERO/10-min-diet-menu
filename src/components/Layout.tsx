import React from 'react';

interface LayoutProps {
    children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
    return (
        <div className="min-h-screen w-full bg-muji-bg flex justify-center">
            <div className="w-full max-w-md bg-muji-bg min-h-screen relative shadow-sm">
                {children}
            </div>
        </div>
    );
};

export default Layout;
