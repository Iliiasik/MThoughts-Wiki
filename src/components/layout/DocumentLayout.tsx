import { Outlet } from 'react-router';
import { SideNav } from '@/components/navigation/SideNav';
import { DocumentHeader } from './DocumentHeader';
import { Footer } from './Footer';
import { ScrollColumn } from './ScrollColumn';

const DIVIDER = 'w-1 justify-self-center bg-line max-desktop:hidden';

export function DocumentLayout() {
  return (
    <div className="fade leaving:fade-out">
      <DocumentHeader />
      <div className="page-width page-grid desktop:grid">
        <ScrollColumn className="w-135 [grid-area:side]">
          <SideNav className="w-128" />
        </ScrollColumn>
        <div className={`${DIVIDER} [grid-area:left]`} />
        <Outlet />
        <div className={`${DIVIDER} [grid-area:right]`} />
      </div>
      <Footer />
    </div>
  );
}
