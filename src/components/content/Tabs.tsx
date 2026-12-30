import {
  Children,
  isValidElement,
  type KeyboardEvent,
  type ReactElement,
  type ReactNode,
  useId,
  useState,
} from 'react';
import { storeTabChoice, useTabChoice } from '@/lib/tab-choice';

const ARROW_STEPS: Record<string, number> = { ArrowRight: 1, ArrowLeft: -1 };

interface TabProps {
  label: string;
  children: ReactNode;
}

interface TabsProps {
  sync?: string;
  children: ReactNode;
}

export function Tab({ children }: TabProps) {
  return children;
}

export function Tabs({ sync, children }: TabsProps) {
  const id = useId();
  const tabs = Children.toArray(children).filter((child): child is ReactElement<TabProps> => isValidElement(child));
  const labels = tabs.map(({ props }) => props.label);
  const [ownChoice, setOwnChoice] = useState(labels[0]);
  const groupChoice = useTabChoice(sync ?? id);
  const choice = groupChoice && labels.includes(groupChoice) ? groupChoice : ownChoice;

  function choose(label: string): void {
    setOwnChoice(label);
    if (sync) storeTabChoice(sync, label);
  }

  function moveFocus(event: KeyboardEvent<HTMLElement>): void {
    const step = ARROW_STEPS[event.key];
    if (!step) return;
    const next = (labels.indexOf(choice) + step + labels.length) % labels.length;
    choose(labels[next]);
    event.currentTarget.querySelectorAll('button')[next].focus();
  }

  return (
    <div className="my-16" data-tabs={sync}>
      <div className="mb-10 flex flex-wrap gap-2" role="tablist" onKeyDown={moveFocus}>
        {labels.map((label, index) => (
          <button
            key={label}
            type="button"
            role="tab"
            id={`${id}-tab-${index}`}
            className="frame frame-button hover:frame-button-hover aria-selected:frame-button-active cursor-pointer px-7 py-1 text-soft hover:text-white aria-selected:text-white"
            aria-selected={label === choice}
            aria-controls={`${id}-panel-${index}`}
            tabIndex={label === choice ? 0 : -1}
            onClick={() => choose(label)}
          >
            {label}
          </button>
        ))}
      </div>
      {tabs.map((tab, index) => (
        <div
          key={tab.props.label}
          role="tabpanel"
          id={`${id}-panel-${index}`}
          aria-labelledby={`${id}-tab-${index}`}
          hidden={tab.props.label !== choice}
        >
          {tab}
        </div>
      ))}
    </div>
  );
}
