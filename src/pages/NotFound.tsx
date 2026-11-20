import { Link, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import PageLayout from '@/components/PageLayout';
import PageHeader from '@/components/PageHeader';
import Section from '@/components/Section';

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error('404 Error: User attempted to access non-existent route:', location.pathname);
  }, [location.pathname]);

  return (
    <PageLayout>
      <Section>
        <PageHeader title="404" intro="Oops! Page not found." />
        <Link to="/" className="link font-body text-base">
          Return to Home
        </Link>
      </Section>
    </PageLayout>
  );
};

export default NotFound;
