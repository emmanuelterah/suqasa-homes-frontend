'use client';

import {
  useCallback,
  useEffect,
  useId,
  useRef,
  useState,
  type KeyboardEvent as ReactKeyboardEvent,
} from 'react';
import { HiCheck, HiChevronDown } from 'react-icons/hi2';

import styles from './SelectMenu.module.css';

/** One choice in a {@link SelectMenu}. */
export interface SelectMenuOption {
  value: string;
  label: string;
}

/** Props for {@link SelectMenu}. */
export interface SelectMenuProps {
  /** Form field name submitted with the chosen value. */
  name: string;
  options: SelectMenuOption[];
  defaultValue?: string;
  /** Id for the control, so a ``<label htmlFor>`` can point at it. */
  id: string;
  /** Id of the visible label element that names this control. */
  labelId: string;
  /** Classes for the closed control, so it matches the other fields. */
  className?: string;
  /** Classes for the chevron shown at the trailing edge. */
  chevronClassName?: string;
}

const MENU_GAP = 8;
const MIN_SPACE_BELOW = 260;

/**
 * Pop-up menu for a flat list of mutually exclusive options, drawn in the
 * site's style: a rounded panel with a soft shadow, a highlighted active row
 * and a checkmark on the current choice. It follows the ARIA listbox pattern
 * for keyboard and screen-reader use.
 *
 * The server and touch devices render a native select instead: it works
 * without JavaScript, and on phones the system picker is the familiar,
 * easiest control. Either way the value submits under ``name``.
 * @param props Field name, options, default value and styling hooks.
 * @returns The control.
 */
export function SelectMenu({
  name,
  options,
  defaultValue = '',
  id,
  labelId,
  className,
  chevronClassName,
}: SelectMenuProps) {
  const [enhanced, setEnhanced] = useState(false);
  const [value, setValue] = useState(defaultValue);
  const [open, setOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const [placeAbove, setPlaceAbove] = useState(false);
  const rootRef = useRef<HTMLSpanElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const typeahead = useRef({ text: '', timer: 0 });
  const baseId = useId();
  const buttonId = id;
  const listId = `${baseId}-list`;

  const selectedIndex = Math.max(
    0,
    options.findIndex((option) => option.value === value),
  );
  const selected = options[selectedIndex];

  useEffect(() => {
    const finePointer = window.matchMedia('(pointer: fine)');
    const update = () => setEnhanced(finePointer.matches);
    update();
    finePointer.addEventListener('change', update);
    return () => finePointer.removeEventListener('change', update);
  }, []);

  const close = useCallback((returnFocus: boolean) => {
    setOpen(false);
    if (returnFocus) {
      buttonRef.current?.focus();
    }
  }, []);

  const openMenu = useCallback((index: number) => {
    const rect = buttonRef.current?.getBoundingClientRect();
    if (rect) {
      const spaceBelow = window.innerHeight - rect.bottom;
      setPlaceAbove(spaceBelow < MIN_SPACE_BELOW && rect.top > spaceBelow);
    }
    setActiveIndex(index);
    setOpen(true);
  }, []);

  useEffect(() => {
    if (!open) {
      return undefined;
    }
    listRef.current?.focus();
    const onPointerDown = (event: PointerEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) {
        close(false);
      }
    };
    document.addEventListener('pointerdown', onPointerDown);
    return () => document.removeEventListener('pointerdown', onPointerDown);
  }, [open, close]);

  useEffect(() => {
    if (open) {
      listRef.current
        ?.querySelector<HTMLElement>(`[data-index="${activeIndex}"]`)
        ?.scrollIntoView({ block: 'nearest' });
    }
  }, [open, activeIndex]);

  const choose = (index: number) => {
    const option = options[index];
    if (option) {
      setValue(option.value);
    }
    close(true);
  };

  const jumpToTyped = (key: string) => {
    const state = typeahead.current;
    window.clearTimeout(state.timer);
    state.text += key.toLowerCase();
    state.timer = window.setTimeout(() => {
      state.text = '';
    }, 600);
    const match = options.findIndex((option) => option.label.toLowerCase().startsWith(state.text));
    return match;
  };

  const onButtonKeyDown = (event: ReactKeyboardEvent<HTMLButtonElement>) => {
    if (['ArrowDown', 'ArrowUp', 'Enter', ' '].includes(event.key)) {
      event.preventDefault();
      openMenu(selectedIndex);
    }
  };

  const onListKeyDown = (event: ReactKeyboardEvent<HTMLUListElement>) => {
    const last = options.length - 1;
    switch (event.key) {
      case 'ArrowDown':
        event.preventDefault();
        setActiveIndex((index) => Math.min(last, index + 1));
        break;
      case 'ArrowUp':
        event.preventDefault();
        setActiveIndex((index) => Math.max(0, index - 1));
        break;
      case 'Home':
        event.preventDefault();
        setActiveIndex(0);
        break;
      case 'End':
        event.preventDefault();
        setActiveIndex(last);
        break;
      case 'Enter':
      case ' ':
        event.preventDefault();
        choose(activeIndex);
        break;
      case 'Escape':
        event.preventDefault();
        close(true);
        break;
      case 'Tab':
        close(false);
        break;
      default:
        if (event.key.length === 1 && /\S/.test(event.key)) {
          const match = jumpToTyped(event.key);
          if (match >= 0) {
            setActiveIndex(match);
          }
        }
    }
  };

  if (!enhanced) {
    return (
      <>
        <select
          id={id}
          name={name}
          defaultValue={defaultValue}
          aria-labelledby={labelId}
          className={className}
        >
          {options.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
        <HiChevronDown aria-hidden="true" className={chevronClassName} />
      </>
    );
  }

  return (
    <span ref={rootRef} className={styles.root}>
      <input type="hidden" name={name} value={value} />
      <button
        ref={buttonRef}
        id={buttonId}
        type="button"
        className={`${className ?? ''} ${styles.trigger}`}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={open ? listId : undefined}
        aria-labelledby={`${labelId} ${buttonId}`}
        data-open={open ? '' : undefined}
        onClick={() => (open ? close(false) : openMenu(selectedIndex))}
        onKeyDown={onButtonKeyDown}
      >
        <span className={styles.value}>{selected?.label}</span>
      </button>
      <HiChevronDown
        aria-hidden="true"
        className={`${chevronClassName ?? ''} ${styles.chevron}`}
        data-open={open ? '' : undefined}
      />
      {open ? (
        <ul
          ref={listRef}
          id={listId}
          role="listbox"
          tabIndex={-1}
          aria-labelledby={labelId}
          aria-activedescendant={`${listId}-${activeIndex}`}
          className={styles.menu}
          data-placement={placeAbove ? 'above' : 'below'}
          style={{ ['--menu-gap' as string]: `${MENU_GAP}px` }}
          onKeyDown={onListKeyDown}
        >
          {options.map((option, index) => {
            const isSelected = index === selectedIndex;
            return (
              <li
                key={option.value}
                id={`${listId}-${index}`}
                role="option"
                aria-selected={isSelected}
                data-index={index}
                data-active={index === activeIndex ? '' : undefined}
                className={styles.option}
                onPointerMove={() => setActiveIndex(index)}
                onClick={() => choose(index)}
              >
                <span>{option.label}</span>
                {isSelected ? <HiCheck aria-hidden="true" className={styles.check} /> : null}
              </li>
            );
          })}
        </ul>
      ) : null}
    </span>
  );
}
