import React, { useEffect, useId, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, ChevronDown } from 'lucide-react';

export interface CustomSelectOption<T extends string = string> {
  value: T;
  label: string;
  icon?: React.ReactNode;
}

interface CustomSelectProps<T extends string = string> {
  id?: string;
  ariaLabel?: string;
  value: T;
  onChange: (value: T) => void;
  options: CustomSelectOption<T>[];
  placeholder?: string;
  leftIcon?: React.ReactNode;
  className?: string;
}

export function CustomSelect<T extends string = string>({
  id,
  ariaLabel,
  value,
  onChange,
  options,
  placeholder = 'Odaberi...',
  leftIcon,
  className = '',
}: CustomSelectProps<T>) {
  const [open, setOpen] = useState(false);
  const [highlightedIndex, setHighlightedIndex] = useState<number>(() => {
    const idx = options.findIndex((opt) => opt.value === value);
    return idx >= 0 ? idx : 0;
  });

  const rootRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const optionRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const ignoreNextClickRef = useRef(false);
  const listboxId = useId();

  const selectedOption = options.find((opt) => opt.value === value);
  const displayLabel = selectedOption ? selectedOption.label : placeholder;
  const activeIcon = selectedOption?.icon ?? leftIcon;

  // Sync highlighted index when opening
  useEffect(() => {
    if (!open) return;
    const idx = options.findIndex((opt) => opt.value === value);
    setHighlightedIndex(idx >= 0 ? idx : 0);
  }, [open, options, value]);

  // Scroll highlighted option into view
  useEffect(() => {
    if (!open) return;
    const el = optionRefs.current[highlightedIndex];
    if (el) {
      el.scrollIntoView({ block: 'nearest' });
    }
  }, [open, highlightedIndex]);

  // Close on outside click or touch
  useEffect(() => {
    if (!open) return;
    const handleOutside = (e: MouseEvent | TouchEvent) => {
      if (rootRef.current && !rootRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('touchstart', handleOutside);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('touchstart', handleOutside);
    };
  }, [open]);

  const handleSelect = (nextValue: T) => {
    onChange(nextValue);
    setOpen(false);
    triggerRef.current?.focus();
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Escape') {
      if (open) {
        e.preventDefault();
        setOpen(false);
        triggerRef.current?.focus();
      }
      return;
    }

    if (e.key === 'Tab') {
      setOpen(false);
      return;
    }

    if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (!open) {
        setOpen(true);
      } else if (options.length > 0) {
        setHighlightedIndex((prev) => (prev + 1) % options.length);
      }
      return;
    }

    if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (!open) {
        setOpen(true);
      } else if (options.length > 0) {
        setHighlightedIndex((prev) => (prev - 1 + options.length) % options.length);
      }
      return;
    }

    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      e.stopPropagation();
      ignoreNextClickRef.current = true;
      window.setTimeout(() => {
        ignoreNextClickRef.current = false;
      }, 0);
      if (!open) {
        setOpen(true);
      } else if (options[highlightedIndex]) {
        handleSelect(options[highlightedIndex].value);
      }
    }
  };

  return (
    <div
      ref={rootRef}
      onKeyDown={handleKeyDown}
      className={`relative ${open ? 'z-50' : 'z-auto'} ${className}`}
    >
      <button
        ref={triggerRef}
        id={id}
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={open ? listboxId : undefined}
        aria-label={ariaLabel}
        onClick={() => {
          if (ignoreNextClickRef.current) {
            ignoreNextClickRef.current = false;
            return;
          }
          setOpen((prev) => !prev);
        }}
        className={`flex h-12 w-full items-center justify-between gap-2.5 rounded-xl border px-3.5 text-left text-sm font-medium transition-colors focus:outline-none ${
          open
            ? 'border-navy bg-white text-navy ring-2 ring-teal/25'
            : 'border-[#DDD6CC] bg-[#FAF8F4] text-navy hover:border-navy/40 focus:border-teal focus:ring-2 focus:ring-teal/25'
        }`}
      >
        <span className="flex min-w-0 items-center gap-2.5">
          {activeIcon && (
            <span className="flex h-4 w-4 shrink-0 items-center justify-center text-muted">
              {activeIcon}
            </span>
          )}
          <span className={`truncate ${selectedOption ? 'text-navy' : 'text-navy/85'}`}>
            {displayLabel}
          </span>
        </span>
        <ChevronDown
          aria-hidden="true"
          className={`h-4 w-4 shrink-0 text-muted transition-transform duration-150 ${
            open ? 'rotate-180 text-navy' : ''
          }`}
        />
      </button>

      <AnimatePresence>
        {open && (
          <motion.ul
            id={listboxId}
            role="listbox"
            aria-label={ariaLabel}
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="absolute left-0 right-0 top-[calc(100%+6px)] z-50 max-h-72 overflow-y-auto rounded-xl border border-[#DFD8CE] bg-white p-1.5 shadow-[0_12px_32px_rgba(15,42,61,0.14)]"
          >
            {options.map((opt, idx) => {
              const isSelected = opt.value === value;
              const isHighlighted = idx === highlightedIndex;
              return (
                <li key={opt.value || '__all__'} role="presentation">
                  <button
                    ref={(el) => {
                      optionRefs.current[idx] = el;
                    }}
                    type="button"
                    role="option"
                    aria-selected={isSelected}
                    onMouseEnter={() => setHighlightedIndex(idx)}
                    onClick={() => handleSelect(opt.value)}
                    className={`flex min-h-[44px] w-full items-center justify-between gap-2.5 rounded-lg px-3.5 py-2.5 text-left text-sm transition-colors ${
                      isSelected
                        ? 'bg-[#E4F2F1] font-semibold text-[#0F2A3D]'
                        : isHighlighted
                        ? 'bg-[#F5F1EB] text-navy'
                        : 'text-navy hover:bg-[#F5F1EB]'
                    }`}
                  >
                    <span className="flex min-w-0 items-center gap-2.5">
                      {opt.icon && (
                        <span
                          className={`flex h-4 w-4 shrink-0 items-center justify-center ${
                            isSelected ? 'text-[#146362]' : 'text-muted'
                          }`}
                        >
                          {opt.icon}
                        </span>
                      )}
                      <span className="truncate">{opt.label}</span>
                    </span>
                    {isSelected && (
                      <Check
                        aria-hidden="true"
                        className="h-4 w-4 shrink-0 text-[#146362]"
                      />
                    )}
                  </button>
                </li>
              );
            })}
          </motion.ul>
        )}
      </AnimatePresence>
    </div>
  );
}
