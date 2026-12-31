import clsx from 'clsx';
import { Fragment } from 'react';
import { findOptions, type Option, readDefault, SWITCH } from '@/data/options';
import { useTranslation } from '@/i18n/translation';
import { InlineCode } from './Prose';

function OptionText({ text }: { text: string }) {
  return text.split('`').map((part, index) => (index % 2 ? <InlineCode key={part}>{part}</InlineCode> : part));
}

function OptionNames({ names }: { names: Record<string, string> }) {
  return Object.entries(names).map(([id, name], index) => (
    <Fragment key={id}>
      {index > 0 && ', '}
      {name}
      {name.toLowerCase() !== id && (
        <>
          {' '}
          <InlineCode className="text-code">{id}</InlineCode>
        </>
      )}
    </Fragment>
  ));
}

function SwitchSide({ label, isOn }: { label: string; isOn: boolean }) {
  return (
    <span className={clsx('frame text-center', isOn ? 'frame-choice text-white' : 'frame-field text-quiet')}>
      {label}
    </span>
  );
}

function OptionRow({ option }: { option: Option }) {
  const { options, choices, values } = useTranslation().locale;
  const { id, format } = option;
  const { name, text } = options[id];
  const { value, file } = readDefault(option);
  const names: Record<string, string> | undefined = format.choices && choices[format.choices];
  return (
    <li className="grid gap-5 border-line border-b-[length:var(--px)] py-7 tablet:items-center tablet:grid-cols-[minmax(0,1fr)_calc(var(--px)*100)] tablet:gap-12">
      <div>
        <p className="text-white">{name}</p>
        <p className="text-soft">
          <OptionText text={text} />
        </p>
        {names && (
          <p className="text-soft">
            <OptionNames names={names} />
          </p>
        )}
        <p className="text-quiet wrap-anywhere">
          {id}: {file}
        </p>
      </div>
      <div className="max-w-112 text-quiet tablet:text-center" data-pagefind-ignore>
        {format === SWITCH ? (
          <p className="grid grid-cols-2">
            <SwitchSide label={values.off} isOn={!value} />
            <SwitchSide label={values.on} isOn={Boolean(value)} />
          </p>
        ) : (
          <p className={clsx('frame text-center text-white', names ? 'frame-choice' : 'frame-value')}>
            {names?.[String(value)] ?? format.show(value, values)}
          </p>
        )}
        {format.range && <p>{format.range(values)}</p>}
      </div>
    </li>
  );
}

export function Options({ section, only }: { section: string; only?: string }) {
  return (
    <ul className="mb-16">
      {findOptions(section, only).map((option) => (
        <OptionRow key={option.id} option={option} />
      ))}
    </ul>
  );
}
