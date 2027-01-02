import clsx from 'clsx';
import { useEffect, useRef, useState } from 'react';
import { Texture } from '@/components/game/drawing/Texture';
import { INK, isBook, type Theme } from '@/components/game/themes/themes';
import { useTranslation } from '@/i18n/translation';
import { CardText } from './CardText';
import { CARDS, type CardDescription, describeCard } from './cards';
import { HoverArea } from './HoverArea';

const ACHIEVEMENT = 24;
const ACHIEVEMENT_STEP = 34;

interface CardFaceProps {
  theme: Theme;
  card: CardDescription;
  isSeen: boolean;
}

function CardFace({ theme, card, isSeen }: CardFaceProps) {
  const book = isBook(theme);
  return (
    <div className={clsx('absolute top-20 left-20 h-160 w-220', INK[theme])}>
      <Texture name={`${theme}/info`} className="absolute h-160 w-220" />
      {!book && <Texture name={`${theme}/days`} className="absolute top-94 left-6 h-14 w-64" />}
      {!book && <Texture name={`${theme}/stats_table`} className="absolute top-26 left-76 h-98 w-138" />}
      <CardText theme={theme} card={card} isSeen={isSeen} />
      <HoverArea theme={theme} texts={card.rewards} left={book ? 21 : 6} top={book ? 9 : 26} width={64} height={64}>
        <Texture name={card.head} className="size-64" />
      </HoverArea>
      <HoverArea
        theme={theme}
        texts={[card.moon]}
        left={book ? 32 : 6}
        top={book ? 80 : 112}
        width={book ? 42 : 64}
        height={42}
      >
        <Texture name={`${theme}/clock`} className={clsx('h-42', book ? 'w-42' : 'w-64')} />
      </HoverArea>
      {card.achievements.map((texts, index) => (
        <HoverArea
          key={texts[0]}
          theme={theme}
          texts={texts}
          left={(book ? 7 : 99) + index * ACHIEVEMENT_STEP}
          top={130}
          width={ACHIEVEMENT}
          height={ACHIEVEMENT}
        >
          <Texture name={`${theme}/achievement_badge`} className="size-24" />
        </HoverArea>
      ))}
    </div>
  );
}

interface ArrowProps {
  theme: Theme;
  side: 'left' | 'right';
  onClick: () => void;
}

function Arrow({ theme, side, onClick }: ArrowProps) {
  const { previousCard, nextCard } = useTranslation().locale.interface;
  return (
    <button
      type="button"
      className={clsx(
        'relative size-16 cursor-pointer brightness-85 hover:brightness-125 touch:size-24 touch:active:brightness-125 pointer-coarse:before:absolute pointer-coarse:before:-top-4 pointer-coarse:before:-bottom-12',
        side === 'left'
          ? 'pointer-coarse:before:-left-20 pointer-coarse:before:-right-1'
          : 'pointer-coarse:before:-left-1 pointer-coarse:before:-right-20',
      )}
      aria-label={side === 'left' ? previousCard : nextCard}
      onClick={onClick}
    >
      <Texture name={`${theme}/button_${side}`} className="size-full" />
    </button>
  );
}

export function SummaryCard({ theme = 'classic' }: { theme?: Theme }) {
  const { summary } = useTranslation().locale.game;
  const [page, setPage] = useState(0);
  const [isSeen, setSeen] = useState(false);
  const figure = useRef<HTMLElement>(null);
  const turn = (step: number) => setPage(Math.min(Math.max(page + step, 0), CARDS.length - 1));

  useEffect(() => {
    if (!figure.current) return;
    const observer = new IntersectionObserver(([{ isIntersecting }]) => isIntersecting && setSeen(true), {
      threshold: 0.5,
    });
    observer.observe(figure.current);
    return () => observer.disconnect();
  }, []);

  return (
    <figure ref={figure} className="@container -mx-10 my-16 tablet:mx-0" data-pagefind-ignore>
      <div className="summary-scale relative mx-auto h-218 w-260 touch:h-226">
        <Texture name={`${theme}/frame`} className="absolute h-200 w-260" />
        <CardFace theme={theme} card={describeCard(CARDS[page], summary)} isSeen={isSeen} />
        <div className="absolute inset-x-0 top-202 flex justify-center gap-2">
          <Arrow theme={theme} side="left" onClick={() => turn(-1)} />
          <Arrow theme={theme} side="right" onClick={() => turn(1)} />
        </div>
      </div>
    </figure>
  );
}
