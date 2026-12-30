import clsx from 'clsx';
import { Fragment } from 'react';
import { OPTIONS, type Option, readDefault, SWITCH } from '@/data/options';
import { InlineCode } from './Prose';

interface OptionsProps {
  section: string;
  only?: string;
}

function findOptions({ section, only }: OptionsProps): Option[] {
  const options = OPTIONS[section];
  if (!options) throw new Error(`src/data/options.ts has no section "${section}"`);
  if (!only) return options;
  return only.split(' ').map((key) => {
    const option = options.find((candidate) => candidate.key === key);
    if (!option) throw new Error(`src/data/options.ts has no option ${section}.${key}`);
    return option;
  });
}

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

function OptionValue({ value, isChosen = true }: { value: string; isChosen?: boolean }) {
  return (
    <span className={clsx('frame block text-center', isChosen ? 'frame-button text-white' : 'frame-field text-quiet')}>
      {value}
    </span>
  );
}

function OptionRow({ section, option }: { section: string; option: Option }) {
  const { key, menu, format, text } = option;
  const value = readDefault(section, option);
  return (
    <li className="grid gap-5 border-line border-b-[length:var(--px)] py-7 tablet:grid-cols-[minmax(0,1fr)_calc(var(--px)*100)] tablet:gap-12">
      <div>
        <p className="text-white">{menu}</p>
        <p className="text-soft">
          <OptionText text={text} />
        </p>
        {format.names && (
          <p className="text-soft">
            <OptionNames names={format.names} />
          </p>
        )}
        <p className="text-quiet wrap-anywhere">
          {section}.{key}: {value.file}
        </p>
      </div>
      <div className="max-w-112 text-quiet tablet:text-center" data-pagefind-ignore>
        {format === SWITCH ? (
          <p className="grid grid-cols-2">
            <OptionValue value="OFF" isChosen={value.menu === 'OFF'} />
            <OptionValue value="ON" isChosen={value.menu === 'ON'} />
          </p>
        ) : (
          <p>
            <OptionValue value={value.menu} />
          </p>
        )}
        {format.range && <p>{format.range}</p>}
      </div>
    </li>
  );
}

export function Options(props: OptionsProps) {
  return (
    <ul className="mb-16">
      {findOptions(props).map((option) => (
        <OptionRow key={option.key} section={props.section} option={option} />
      ))}
    </ul>
  );
}
