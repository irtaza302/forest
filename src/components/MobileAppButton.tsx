import { IconDeviceMobile } from '@tabler/icons-react';

const MobileAppButton = () => {
    // Replace with your actual mobile app download link
    const appUrl = '#'; // You can replace this with Play Store or App Store link

    const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
        e.preventDefault();
        // For now, just alert. Replace with actual app store link
        alert('Mobile app coming soon!');
        // When ready, use: window.open(appUrl, '_blank', 'noopener,noreferrer');
    };

    const handleTouchStart = (e: React.TouchEvent<HTMLAnchorElement>) => {
        e.stopPropagation();
        e.currentTarget.style.transform = 'scale(0.95)';
    };

    const handleTouchEnd = (e: React.TouchEvent<HTMLAnchorElement>) => {
        e.stopPropagation();
        e.currentTarget.style.transform = '';
    };

    return (
        <a
            href={appUrl}
            onClick={handleClick}
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
            className="fixed bottom-6 right-6 z-50 flex items-center justify-center w-14 h-14 sm:w-16 sm:h-16 rounded-full shadow-2xl transition-all duration-300 hover:scale-110 active:scale-95 touch-manipulation group"
            style={{ 
                backgroundColor: '#2563eb', // Blue color for app button
                touchAction: 'manipulation',
                WebkitTapHighlightColor: 'transparent',
                userSelect: 'none',
                WebkitUserSelect: 'none'
            }}
            aria-label="Download Mobile App"
        >
            <IconDeviceMobile className="w-7 h-7 sm:w-8 sm:h-8" color="white" strokeWidth={2} />

            {/* Pulse animation */}
            <span className="absolute inline-flex h-full w-full rounded-full opacity-75 animate-ping" style={{ backgroundColor: '#2563eb', animationDuration: '3s' }}></span>

            {/* Tooltip - hidden on mobile, visible on hover for desktop */}
            <span className="hidden md:block absolute right-full mr-3 px-3 py-2 text-sm font-medium text-white rounded-lg shadow-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 whitespace-nowrap pointer-events-none" style={{ backgroundColor: 'var(--color-dark-gray)' }}>
                Get Mobile App
            </span>
        </a>
    );
};

export default MobileAppButton;
