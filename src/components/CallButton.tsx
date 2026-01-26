import { IconPhone } from '@tabler/icons-react';

const CallButton = () => {
    const phoneNumber = '0528516400';
    const callUrl = `tel:${phoneNumber}`;

    const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
        e.preventDefault();
        window.location.href = callUrl;
    };

    const handleTouchStart = (e: React.TouchEvent<HTMLAnchorElement>) => {
        e.stopPropagation();
        e.currentTarget.style.transform = 'scale(0.95)';
    };

    const handleTouchEnd = (e: React.TouchEvent<HTMLAnchorElement>) => {
        e.stopPropagation();
        e.currentTarget.style.transform = '';
        window.location.href = callUrl;
    };

    return (
        <a
            href={callUrl}
            onClick={handleClick}
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
            className="fixed bottom-6 left-6 z-50 flex items-center justify-center w-14 h-14 sm:w-16 sm:h-16 rounded-full shadow-2xl transition-all duration-300 hover:scale-110 active:scale-95 touch-manipulation group"
            style={{ 
                backgroundColor: 'var(--color-primary-green)',
                touchAction: 'manipulation',
                WebkitTapHighlightColor: 'transparent',
                userSelect: 'none',
                WebkitUserSelect: 'none'
            }}
            aria-label="Call us"
        >
            <IconPhone className="w-7 h-7 sm:w-8 sm:h-8" color="white" strokeWidth={2} />

            {/* Pulse animation */}
            <span className="absolute inline-flex h-full w-full rounded-full opacity-75 animate-ping" style={{ backgroundColor: 'var(--color-primary-green)', animationDuration: '3s' }}></span>

            {/* Tooltip - hidden on mobile, visible on hover for desktop */}
            <span className="hidden md:block absolute left-full ml-3 px-3 py-2 text-sm font-medium text-white rounded-lg shadow-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 whitespace-nowrap pointer-events-none" style={{ backgroundColor: 'var(--color-dark-gray)' }}>
                Call Now: {phoneNumber}
            </span>
        </a>
    );
};

export default CallButton;
