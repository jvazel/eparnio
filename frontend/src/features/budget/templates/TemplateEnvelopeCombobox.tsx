import { Check, ChevronDown } from 'lucide-react';
import { useState } from 'react';

export interface AvailableTemplateEnvelope {
  id: string;
  pillar: 'variable_envelope' | 'savings';
  name: string;
  icon: string;
  color: string;
  allocatedAmount: number;
  linkedGoalId?: string;
}

export interface TemplateEnvelopeComboboxProps {
  value: string;
  placeholder: string;
  ariaLabel: string;
  availableEnvelopes: AvailableTemplateEnvelope[];
  onChangeName: (val: string) => void;
  onSelectEnvelope: (env: AvailableTemplateEnvelope) => void;
}

export function TemplateEnvelopeCombobox({
  value,
  placeholder,
  ariaLabel,
  availableEnvelopes,
  onChangeName,
  onSelectEnvelope
}: TemplateEnvelopeComboboxProps) {
  const [isOpen, setIsOpen] = useState(false);

  const normalizedQuery = value.trim().toLowerCase();
  const filteredEnvelopes = normalizedQuery
    ? availableEnvelopes.filter((env) => env.name.toLowerCase().includes(normalizedQuery))
    : availableEnvelopes;
  const displayedEnvelopes =
    filteredEnvelopes.length > 0 ? filteredEnvelopes : availableEnvelopes;

  return (
    <div className="relative min-w-0 flex-1">
      <div className="flex min-h-11 items-center rounded-xl border border-slate-200 bg-white pr-1 focus-within:border-violet-400 dark:border-slate-700 dark:bg-slate-900">
        <input
          type="text"
          role="combobox"
          aria-expanded={isOpen}
          aria-label={ariaLabel}
          value={value}
          onFocus={() => {
            if (availableEnvelopes.length > 0) setIsOpen(true);
          }}
          onBlur={() => {
            window.setTimeout(() => setIsOpen(false), 150);
          }}
          onChange={(e) => {
            onChangeName(e.target.value);
            if (availableEnvelopes.length > 0) setIsOpen(true);
          }}
          placeholder={placeholder}
          className="min-w-0 flex-1 bg-transparent px-3 py-2 text-xs font-medium text-slate-800 placeholder:text-slate-400 focus:outline-none dark:text-slate-100"
        />
        {availableEnvelopes.length > 0 ? (
          <button
            type="button"
            tabIndex={-1}
            aria-label={ariaLabel}
            onMouseDown={(e) => {
              e.preventDefault();
              setIsOpen((prev) => !prev);
            }}
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
          >
            <ChevronDown
              className={`h-4 w-4 transition-transform ${isOpen ? 'rotate-180' : ''}`}
              aria-hidden="true"
            />
          </button>
        ) : null}
      </div>

      {isOpen && displayedEnvelopes.length > 0 ? (
        <div className="absolute left-0 right-0 z-30 mt-1 max-h-64 divide-y divide-slate-100 overflow-y-auto rounded-2xl border border-slate-200 bg-white shadow-xl dark:divide-slate-700 dark:border-slate-700 dark:bg-slate-800">
          {displayedEnvelopes.map((env) => {
            const isSelected = env.name.trim().toLowerCase() === normalizedQuery;
            return (
              <button
                key={env.id}
                type="button"
                onMouseDown={(e) => {
                  e.preventDefault();
                  onSelectEnvelope(env);
                  setIsOpen(false);
                }}
                className="flex w-full items-center justify-between px-3 py-2.5 text-left text-xs font-medium text-slate-800 hover:bg-slate-50 dark:text-slate-100 dark:hover:bg-slate-700/50"
              >
                <span className="flex items-center gap-1.5 truncate">
                  <span aria-hidden="true">{env.icon}</span>
                  <span className="truncate">{env.name}</span>
                </span>
                {isSelected ? <Check className="h-3.5 w-3.5 shrink-0 text-violet-600" /> : null}
              </button>
            );
          })}
        </div>
      ) : null}
    </div>
  );
}
