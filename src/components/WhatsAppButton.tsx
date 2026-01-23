import { IconBrandWhatsapp } from '@tabler/icons-react';

const WhatsAppButton = () => {
  const phoneNumber = '971528516400'; // UAE country code + number without leading 0
  const message = encodeURIComponent('Hello! I would like to inquire about your tree trimming services.');
  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${message}`;

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
  };

  const handleTouchStart = (e: React.TouchEvent<HTMLAnchorElement>) => {
    e.stopPropagation();
    e.currentTarget.style.transform = 'scale(0.95)';
  };

  const handleTouchEnd = (e: React.TouchEvent<HTMLAnchorElement>) => {
    e.stopPropagation();
    e.currentTarget.style.transform = '';
    // Trigger click after touch
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
  };

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      onClick={handleClick}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      className="fixed bottom-6 right-6 z-50 flex items-center justify-center w-16 h-16 rounded-full shadow-2xl transition-all duration-300 hover:scale-110 active:scale-95 touch-manipulation group"
      style={{ 
        backgroundColor: '#25D366',
        touchAction: 'manipulation',
        WebkitTapHighlightColor: 'transparent',
        userSelect: 'none',
        WebkitUserSelect: 'none'
      }}
      aria-label="Chat with us on WhatsApp"
    >
      <IconBrandWhatsapp size={32} color="white" strokeWidth={2} />

      {/* Pulse animation */}
      <span className="absolute inline-flex h-full w-full rounded-full opacity-75 animate-ping" style={{ backgroundColor: '#25D366', animationDuration: '3s' }}></span>

      {/* Tooltip */}
      <span className="absolute right-full mr-3 px-3 py-2 text-sm font-medium text-white rounded-lg shadow-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 whitespace-nowrap" style={{ backgroundColor: 'var(--color-dark-gray)' }}>
        Chat with us on WhatsApp
      </span>
    </a>
  );
};

export default WhatsAppButton;
