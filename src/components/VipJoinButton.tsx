import { WHATSAPP_GROUP_LINK } from '../config/vipConfig';
import { trackVipJoinClick, type VipClickSource } from '../lib/tracking';
import { WhatsAppIcon } from './WhatsAppIcon';

interface VipJoinButtonProps {
  label: string;
  trackingSource: VipClickSource;
  variant?: 'whatsapp' | 'orange' | 'compact';
  className?: string;
  fullWidth?: boolean;
}

export function VipJoinButton({
  label,
  trackingSource,
  variant = 'whatsapp',
  className = '',
  fullWidth = false,
}: VipJoinButtonProps) {
  const baseClasses =
    'inline-flex items-center justify-center gap-2.5 font-display font-bold tracking-tight whitespace-nowrap shrink-0 rounded-lg transition-all duration-150 ease-out focus-visible:outline-2 focus-visible:outline-offset-2 active:scale-[0.985] cursor-pointer';

  const variantClasses: Record<NonNullable<VipJoinButtonProps['variant']>, string> = {
    whatsapp:
      'bg-[#15803D] hover:bg-[#166534] text-white px-6 py-3.5 min-h-[48px] text-sm sm:text-base shadow-sm hover:shadow-md focus-visible:outline-[#15803D]',
    orange:
      'bg-[#F07D00] hover:bg-[#D96F00] text-[#002638] px-7 py-4 min-h-[52px] text-sm sm:text-base shadow-md hover:shadow-lg focus-visible:outline-[#F07D00]',
    compact:
      'bg-[#15803D] hover:bg-[#166534] text-white px-4 py-2.5 min-h-[42px] text-xs sm:text-sm shadow-sm focus-visible:outline-[#15803D]',
  };

  return (
    <a
      href={WHATSAPP_GROUP_LINK}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => trackVipJoinClick(trackingSource)}
      className={`${baseClasses} ${variantClasses[variant]} ${fullWidth ? 'w-full' : ''} ${className}`}
    >
      <WhatsAppIcon className={variant === 'compact' ? 'w-4 h-4 shrink-0' : 'w-5 h-5 shrink-0'} />
      <span>{label}</span>
    </a>
  );
}
