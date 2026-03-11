import { HiDownload } from 'react-icons/hi';

const QRDisplay = ({ qrCodeURL, childName, size = 'md' }) => {
  const sizeClasses = {
    sm: 'w-32 h-32',
    md: 'w-48 h-48',
    lg: 'w-64 h-64'
  };

  const handleDownload = () => {
    const link = document.createElement('a');
    link.href = qrCodeURL;
    link.download = `safeband-qr-${childName?.replace(/\s+/g, '-').toLowerCase() || 'code'}.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="flex flex-col items-center gap-4">
      <div className="p-4 bg-white rounded-2xl shadow-lg glow-border">
        <img
          src={qrCodeURL}
          alt={`QR Code for ${childName || 'child'}`}
          className={`${sizeClasses[size]} rounded-lg`}
          id="qr-display-image"
        />
      </div>
      {childName && (
        <p className="text-sm font-medium text-[var(--color-text-secondary)]">
          QR Wristband for <span className="text-[var(--color-primary)] font-semibold">{childName}</span>
        </p>
      )}
      <button
        onClick={handleDownload}
        className="btn-secondary text-sm py-2 px-4 cursor-pointer"
        id="qr-download-btn"
      >
        <HiDownload /> Download QR
      </button>
    </div>
  );
};

export default QRDisplay;
