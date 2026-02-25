import { useState, useRef, useEffect } from 'react';
import { X } from 'lucide-react';

interface MultiSelectOption {
  value: string;
  label: string;
}

interface MultiSelectProps {
  options: MultiSelectOption[];
  value: string[];
  onChange: (value: string[]) => void;
  placeholder?: string;
  className?: string;
}

export function MultiSelect({ options, value, onChange, placeholder = 'Select...', className = '' }: MultiSelectProps) {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const toggleOption = (optionValue: string) => {
    if (value.includes(optionValue)) {
      onChange(value.filter((v) => v !== optionValue));
    } else {
      onChange([...value, optionValue]);
    }
  };

  const removeOption = (optionValue: string, e: React.MouseEvent) => {
    e.stopPropagation();
    onChange(value.filter((v) => v !== optionValue));
  };

  const selectedOptions = options.filter((opt) => value.includes(opt.value));

  return (
    <div className={`dropdown ${className}`} ref={dropdownRef}>
      <button
        type="button"
        className="dropdown-trigger button button-secondary"
        onClick={() => setIsOpen(!isOpen)}
        style={{ width: '100%', justifyContent: 'flex-start', flexWrap: 'wrap', minHeight: '38px' }}
      >
        {selectedOptions.length === 0 ? (
          <span style={{ color: 'var(--text-secondary)' }}>{placeholder}</span>
        ) : (
          <div style={{ display: 'flex', gap: '4px', flexWrap: 'wrap' }}>
            {selectedOptions.map((option) => (
              <span
                key={option.value}
                className="badge badge-default"
                style={{ display: 'flex', alignItems: 'center', gap: '4px' }}
              >
                {option.label}
                <button
                  onClick={(e) => removeOption(option.value, e)}
                  style={{ display: 'flex', alignItems: 'center' }}
                  aria-label={`Remove ${option.label}`}
                >
                  <X size={12} />
                </button>
              </span>
            ))}
          </div>
        )}
      </button>
      {isOpen && (
        <div className="dropdown-menu" style={{ width: '100%' }}>
          {options.map((option) => (
            <button
              key={option.value}
              className="dropdown-item"
              onClick={() => toggleOption(option.value)}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
              }}
            >
              <input
                type="checkbox"
                checked={value.includes(option.value)}
                readOnly
                style={{ width: 'auto', margin: 0 }}
              />
              {option.label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
