import React from 'react';
import * as RadixSelect from '@radix-ui/react-select';
import { Check, ChevronDown } from 'lucide-react';

export function Select({
  value,
  onValueChange,
  options,
  ariaLabel,
  variant = 'surface',
  id,
}) {
  const triggerClass =
    variant === 'sidebar'
      ? 'rx-select-trigger rx-select-sidebar'
      : variant === 'pill'
      ? 'rx-select-trigger rx-select-pill'
      : 'rx-select-trigger rx-select-surface';

  return (
    <RadixSelect.Root value={value} onValueChange={onValueChange}>
      <RadixSelect.Trigger id={id} className={triggerClass} aria-label={ariaLabel}>
        <RadixSelect.Value />
        <RadixSelect.Icon className="rx-select-icon">
          <ChevronDown size={14} strokeWidth={1.8} />
        </RadixSelect.Icon>
      </RadixSelect.Trigger>

      <RadixSelect.Portal>
        <RadixSelect.Content
          className={`rx-select-content ${variant === 'sidebar' ? 'rx-select-content-dark' : variant === 'pill' ? 'rx-select-content-pill' : ''}`}
          position="popper"
          sideOffset={6}
        >
          <RadixSelect.Viewport className="rx-select-viewport">
            {options.map((opt) => {
              const optValue = typeof opt === 'string' ? opt : opt.value;
              const optLabel = typeof opt === 'string' ? opt : opt.label;
              const optTag = typeof opt === 'object' ? opt.tag : null;
              return (
                <RadixSelect.Item
                  key={optValue}
                  value={optValue}
                  className="rx-select-item"
                >
                  <span className="rx-select-item-text">
                    {optTag && <span className="rx-select-tag">{optTag}</span>}
                    <RadixSelect.ItemText>{optLabel}</RadixSelect.ItemText>
                  </span>
                  <RadixSelect.ItemIndicator className="rx-select-check">
                    <Check size={13} strokeWidth={2.2} />
                  </RadixSelect.ItemIndicator>
                </RadixSelect.Item>
              );
            })}
          </RadixSelect.Viewport>
        </RadixSelect.Content>
      </RadixSelect.Portal>
    </RadixSelect.Root>
  );
}
