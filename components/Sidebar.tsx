import Image from 'next/image';

interface MenuItem {
  id: string;
  label: string;
  icon: string;
  active?: boolean;
}

const menuItems: MenuItem[] = [
  { id: 'dashboard', label: 'Dashboard', icon: '/icons/chart-active.svg', active: true },
  { id: 'food-order', label: 'Food Order', icon: '/icons/buy.svg' },
  { id: 'manage-menu', label: 'Manage Menu', icon: '/icons/document.svg' },
  { id: 'customer-review', label: 'Customer Review', icon: '/icons/chat.svg' },
];

const otherItems: MenuItem[] = [
  { id: 'settings', label: 'Settings', icon: '/icons/setting.svg' },
  { id: 'payment', label: 'Payment', icon: '/icons/wallet.svg' },
  { id: 'accounts', label: 'Accounts', icon: '/icons/profile.svg' },
  { id: 'help', label: 'Help', icon: '/icons/info-square.svg' },
];

export default function Sidebar() {
  return (
    <aside className="w-60 h-screen bg-(--color-bg-sidebar) flex flex-col fixed left-0 top-0">
      {/* Logo */}
      <div className="flex items-center gap-2 px-5 pt-6 pb-8">
        <div className="w-7 h-7 rounded-full bg-(--color-primary) flex items-center justify-center">
          <span className="text-white text-[11px] font-bold leading-[11px]">G</span>
        </div>
        <span className="text-[11px] font-bold tracking-[0.5px] leading-[11px] text-(--color-primary-dark)">
          GOODFOOD
        </span>
      </div>

      {/* Menu Section */}
      <div className="px-5">
        <h3 className="text-[11px] font-normal tracking-[1px] leading-[11px] opacity-50 text-(--color-text-primary) mb-4">
          MENU
        </h3>
        <nav className="space-y-2">
          {menuItems.map((item) => (
            <a
              key={item.id}
              href="#"
              className={`flex items-center gap-3 px-5 py-3 rounded-(--radius-sm) transition-colors ${
                item.active
                  ? 'bg-(--color-primary-active)'
                  : 'hover:bg-(--color-primary-active)'
              }`}
            >
              <Image
                src={item.icon}
                alt={item.label}
                width={15}
                height={15}
                className={item.active ? '[filter:brightness(0)_saturate(100%)_invert(45%)_sepia(73%)_saturate(586%)_hue-rotate(203deg)_brightness(93%)_contrast(86%)]' : '[filter:brightness(0)_saturate(100%)_invert(73%)_sepia(8%)_saturate(1137%)_hue-rotate(196deg)_brightness(94%)_contrast(87%)]'}
              />
              <span
                className={`text-xs font-medium tracking-[0.5px] leading-3 ${
                  item.active ? 'text-(--color-primary)' : 'text-(--color-text-secondary)'
                }`}
              >
                {item.label}
              </span>
            </a>
          ))}
        </nav>
      </div>

      {/* Others Section */}
      <div className="px-5 mt-10">
        <h3 className="text-[11px] font-normal tracking-[1px] leading-[11px] opacity-50 text-(--color-text-primary) mb-4">
          OTHERS
        </h3>
        <nav className="space-y-2">
          {otherItems.map((item) => (
            <a
              key={item.id}
              href="#"
              className="flex items-center gap-3 px-5 py-3 rounded-(--radius-sm) hover:bg-(--color-primary-active) transition-colors"
            >
              <Image
                src={item.icon}
                alt={item.label}
                width={15}
                height={15}
                className="[filter:brightness(0)_saturate(100%)_invert(73%)_sepia(8%)_saturate(1137%)_hue-rotate(196deg)_brightness(94%)_contrast(87%)]"
              />
              <span className="text-xs font-normal tracking-[0.5px] leading-3 text-(--color-text-secondary)">
                {item.label}
              </span>
            </a>
          ))}
        </nav>
      </div>
    </aside>
  );
}