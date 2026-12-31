import { Outlet } from 'react-router';
import { SideNav } from '@/components/navigation/SideNav';
import { DocumentHeader } from './DocumentHeader';
import { ScrollColumn } from './ScrollColumn';

export function DocumentLayout() {
  return (
    <div className="fade leaving:fade-out">
      <DocumentHeader />
      <div className="page-width page-grid min-h-[calc(100dvh-var(--header))] desktop:grid">
        <ScrollColumn className="w-135 [grid-area:side]">
          <SideNav className="w-128" />
        </ScrollColumn>
        <Outlet />
      </div>
    </div>
  );
}
