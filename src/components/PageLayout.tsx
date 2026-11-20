import { ReactNode } from 'react';
import Header from './Header';
import Footer from './Footer';

/** Shared page shell: header, main content that fills the screen, footer. */
const PageLayout = ({ children }: { children: ReactNode }) => {
  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Header />
      <main className="flex-1">{children}</main>
      <Footer />
    </div>
  );
};

export default PageLayout;
