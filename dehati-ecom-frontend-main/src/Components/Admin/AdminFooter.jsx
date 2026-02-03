import React from 'react';

const AdminFooter = () => {
    return (
        // The width calc ensures the footer stays to the right of the 64rem (w-64) sidebar
        <footer className="fixed bottom-0 right-0  w-[calc(100%-17rem)] z-40 bg-gray-800 border-t border-gray-700">
            <div className="h-19 flex items-center justify-center gap-4 px-6">
                <h2 className="font-black text-amber-600 text-5xl tracking-tighter leading-none hover:scale-105 transition-transform cursor-default">
                    देहाती
                </h2>
                <p className="text-white italic text-sm hidden sm:block">
                    "देहाती खाया, 100 साल पाया"
                </p>
            </div>
        </footer>
    );
};

export default AdminFooter;