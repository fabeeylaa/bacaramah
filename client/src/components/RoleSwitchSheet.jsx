import BottomSheet from './BottomSheet.jsx';
import Icon from './Icon.jsx';
import { ROLES } from '../data/mockData.js';

export default function RoleSwitchSheet({ role, onSelect, onClose }) {
  return (
    <BottomSheet title="Ganti peran" onClose={onClose}>
      <div className="space-y-2">
        {ROLES.map((item) => (
          <button
            key={item.id}
            className={`flex min-h-14 w-full items-center gap-3 rounded-2xl border px-3 py-2 text-left active:scale-[0.99] ${role === item.id ? 'border-navy bg-navyTint' : 'border-navyLine bg-page'}`}
            onClick={() => onSelect(item.id)}
          >
            <span className="grid h-10 w-10 place-items-center rounded-full bg-navyTint text-navy">
              <Icon name={item.icon} size={20} />
            </span>
            <span className="min-w-0">
              <span className="block font-bold text-navy">{item.name}</span>
              <span className="block text-sm text-textSecondary">{item.desc}</span>
            </span>
          </button>
        ))}
      </div>
    </BottomSheet>
  );
}
