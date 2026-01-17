import { TeamType } from '@/types/employee';

type FilterOption = 'All' | TeamType;

interface FilterDropdownProps {
  value: FilterOption;
  onChange: (value: FilterOption) => void;
}

const options: { value: FilterOption; label: string; icon: string }[] = [
  { value: 'All', label: 'All Teams', icon: '🏢' },
  { value: 'Marketing', label: 'Marketing', icon: '📢' },
  { value: 'Clinical', label: 'Clinical', icon: '🏥' },
  { value: 'Other', label: 'Other', icon: '👥' },
];

export default function FilterDropdown({ value, onChange }: FilterDropdownProps) {
  return (
    <div className="relative">
      <select
        value={value}
        onChange={(e) => onChange(e.target.value as FilterOption)}
        className="appearance-none w-full px-4 py-3 pr-10 bg-white border-2 border-gray-200 rounded-xl focus:outline-none focus:border-indigo-400 focus:ring-4 focus:ring-indigo-100 transition-all duration-200 text-gray-900 cursor-pointer font-medium"
      >
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.icon} {option.label}
          </option>
        ))}
      </select>
      <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none">
        <svg
          className="h-5 w-5 text-gray-400"
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 20 20"
          fill="currentColor"
        >
          <path
            fillRule="evenodd"
            d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z"
            clipRule="evenodd"
          />
        </svg>
      </div>
    </div>
  );
}

