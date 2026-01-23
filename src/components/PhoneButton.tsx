import { IconPhone } from '@tabler/icons-react';

const PhoneButton = () => {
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
        // Trigger call after touch
        window.location.href = callUrl;
    };

    return (
        <a
            href={callUrl}
            onClick={handleClick}
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
            className="fixed bottom-24 right-6 z-50 flex items-center justify-center w-16 h-16 rounded-full shadow-2xl transition-all duration-300 hover:scale-110 active:scale-95 touch-manipulation group"
            style={{ 
                backgroundColor: 'var(--color-primary-green)',
                touchAction: 'manipulation',
                WebkitTapHighlightColor: 'transparent',
                userSelect: 'none',
                WebkitUserSelect: 'none'
            }}
            aria-label="Call us"
        >
            <IconPhone size={32} color="white" strokeWidth={2} />

            {/* Pulse animation */}
            <span className="absolute inline-flex h-full w-full rounded-full opacity-75 animate-ping" style={{ backgroundColor: 'var(--color-primary-green)', animationDuration: '3s' }}></span>

            {/* Tooltip */}
            <span className="absolute right-full mr-3 px-3 py-2 text-sm font-medium text-white rounded-lg shadow-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 whitespace-nowrap" style={{ backgroundColor: 'var(--color-dark-gray)' }}>
                Call Now: {phoneNumber}
            </span>
        </a>
    );
};

export default PhoneButton;
