import type { MDXComponents } from 'mdx/types';
import { SleepingPlayersHud } from '@/components/game/hud/SleepingPlayersHud';
import { WellRestedHud } from '@/components/game/hud/WellRestedHud';
import { SummaryCard } from '@/components/game/summary/SummaryCard';
import { ThemePreview } from '@/components/game/themes/ThemePreview';
import { ThemeTextures } from '@/components/game/themes/ThemeTextures';
import { ComfortTooltip } from '@/components/game/tooltip/ComfortTooltip';
import { Blocks } from './Blocks';
import { CodeBlock } from './CodeBlock';
import { DownloadLinks } from './DownloadLinks';
import { Note } from './Note';
import { Options } from './Options';
import { Panel } from './Panel';
import {
  BulletList,
  Cell,
  HeaderCell,
  InlineCode,
  Paragraph,
  Row,
  SectionHeading,
  SettingName,
  SubsectionHeading,
  Table,
  TextLink,
} from './Prose';
import { Shot } from './Shot';
import { Sprite, Sprites } from './Sprites';
import { Tab, Tabs } from './Tabs';
import { WellRestedLevels } from './WellRestedLevels';

export const components: MDXComponents = {
  a: TextLink,
  code: InlineCode,
  h2: SectionHeading,
  h3: SubsectionHeading,
  p: Paragraph,
  pre: CodeBlock,
  strong: SettingName,
  table: Table,
  td: Cell,
  th: HeaderCell,
  tr: Row,
  ul: BulletList,
  Blocks,
  ComfortTooltip,
  DownloadLinks,
  Note,
  Options,
  Panel,
  Shot,
  SleepingPlayersHud,
  Sprite,
  Sprites,
  SummaryCard,
  Tab,
  Tabs,
  ThemePreview,
  ThemeTextures,
  WellRestedHud,
  WellRestedLevels,
};
