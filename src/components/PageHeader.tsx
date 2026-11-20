import { ReactNode } from 'react';

interface PageHeaderProps {
  title: ReactNode;
  intro?: ReactNode;
}

/** Page title (and optional intro line) with the same size and spacing on every page. */
const PageHeader = ({ title, intro }: PageHeaderProps) => {
  return (
    <div className="mb-12">
      <h1 className="page-title">{title}</h1>
      {intro && <p className="body-text mt-4 max-w-3xl">{intro}</p>}
    </div>
  );
};

export default PageHeader;
