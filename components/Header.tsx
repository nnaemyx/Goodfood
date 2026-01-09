import Image from 'next/image';

export default function Header() {
  return (
    <header className="h-16 border-b border-(--color-border-light) flex items-center justify-between px-8 bg-white">
      {/* Search Bar */}
      <div className="flex items-center gap-4 flex-1 max-w-[625px]">
        <div className="flex items-center gap-3 bg-(--color-bg-input) rounded-(--radius-sm) px-4 py-2 w-full h-8">
          <span className="text-xs font-normal tracking-[0.5px] leading-[13px] opacity-30 text-(--color-text-primary)">
            Search
          </span>
          <div className="ml-auto">
            <Image src="/icons/search.svg" alt="Search" width={12} height={12} className="[filter:brightness(0)_saturate(100%)_invert(73%)_sepia(8%)_saturate(1137%)_hue-rotate(196deg)_brightness(94%)_contrast(87%)]" />
          </div>
        </div>
      </div>

      {/* Profile Section */}
      <div className="flex items-center gap-6">
        {/* Profile Dropdown */}
        <button className="flex items-center gap-3">
          <span className="text-base">🍔</span>
          <span className="text-xs font-normal tracking-[0.5px] leading-[13px] text-(--color-text-primary)">
            Delicious Burger
          </span>
          <Image src="/icons/chevron-down.svg" alt="Dropdown" width={10} height={6} />
        </button>

        {/* Notification */}
        <button className="relative">
          <Image src="/icons/notification.svg" alt="Notifications" width={16} height={19} />
        </button>
      </div>
    </header>
  );
}