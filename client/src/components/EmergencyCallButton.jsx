import { HiPhone } from 'react-icons/hi';

const EmergencyCallButton = ({ phone, label = 'Call Parent Now' }) => {
  return (
    <a
      href={`tel:${phone}`}
      className="flex items-center justify-center gap-3 w-full py-4 px-6 rounded-2xl gradient-primary text-white text-lg font-bold no-underline shadow-lg hover:shadow-xl transition-all hover:scale-[1.02] active:scale-95 animate-pulse-slow"
      id="emergency-call-btn"
    >
      <HiPhone className="text-2xl" />
      <span>{label}</span>
    </a>
  );
};

export default EmergencyCallButton;
