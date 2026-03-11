import { HiExclamation, HiCheckCircle, HiInformationCircle } from 'react-icons/hi';

const ScanAlert = ({ type = 'info', message, onClose }) => {
  const alertConfig = {
    lost: {
      bg: 'bg-[rgba(239,71,111,0.15)]',
      border: 'border-[var(--color-danger)]',
      icon: <HiExclamation className="text-[var(--color-danger)] text-xl" />,
      title: '⚠️ Lost Child Alert'
    },
    found: {
      bg: 'bg-[rgba(6,214,160,0.15)]',
      border: 'border-[var(--color-success)]',
      icon: <HiCheckCircle className="text-[var(--color-success)] text-xl" />,
      title: '✅ Child Found'
    },
    info: {
      bg: 'bg-[rgba(17,138,178,0.15)]',
      border: 'border-[var(--color-info)]',
      icon: <HiInformationCircle className="text-[var(--color-info)] text-xl" />,
      title: 'ℹ️ Scan Alert'
    }
  };

  const config = alertConfig[type] || alertConfig.info;

  return (
    <div className={`${config.bg} border ${config.border} rounded-xl p-4 flex items-start gap-3`}>
      {config.icon}
      <div className="flex-1">
        <h4 className="text-sm font-bold mb-1">{config.title}</h4>
        <p className="text-sm text-[var(--color-text-secondary)]">{message}</p>
      </div>
      {onClose && (
        <button
          onClick={onClose}
          className="text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] cursor-pointer"
        >
          ✕
        </button>
      )}
    </div>
  );
};

export default ScanAlert;
