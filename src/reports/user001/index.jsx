import React, { useState } from 'react';

/**
 * user001 보고서 - 홍길동 (55세)
 * 1~5페이지만 표시
 */

import CoverPage from './CoverPage';
import TableOfContentsPage from './TableOfContentsPage';
import SectionOverviewPage from './SectionOverviewPage';
import GoalVerificationPage from './GoalVerificationPage';
import AssetReadinessPage from './AssetReadinessPage';

const PAGES = [
  { id: 1, component: CoverPage, name: '표지' },
  { id: 2, component: TableOfContentsPage, name: '목차' },
  { id: 3, component: SectionOverviewPage, name: 'STEP 1 개요' },
  { id: 4, component: GoalVerificationPage, name: '목표 확인' },
  { id: 5, component: AssetReadinessPage, name: '자산 준비도' },
];

const TOTAL_PAGES = PAGES.length;

export default function User001Report() {
  const [currentPage, setCurrentPage] = useState(1);

  const renderCurrentPage = () => {
    const page = PAGES.find(p => p.id === currentPage);
    if (!page) return null;
    const PageComponent = page.component;
    return <PageComponent />;
  };

  React.useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === 'ArrowLeft') {
        setCurrentPage(prev => Math.max(1, prev - 1));
      } else if (event.key === 'ArrowRight') {
        setCurrentPage(prev => Math.min(TOTAL_PAGES, prev + 1));
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <div>
      {renderCurrentPage()}
    </div>
  );
}
