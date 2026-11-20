import PageLayout from '@/components/PageLayout';
import Section from '@/components/Section';
import InterestTag from '@/components/InterestTag';
import { interests } from '@/data/interests';
import { Download } from 'lucide-react';

const Index = () => {
  return (
    <PageLayout>
      {/* Hero Section with Interests */}
      <Section>
        <div className="flex flex-col md:flex-row gap-12 md:gap-16">
          {/* Left Column - Photo, name, email (centred in the column) */}
          <div className="md:w-2/5 flex flex-col items-center text-center">
            <img
              src={`${import.meta.env.BASE_URL}profile.png`}
              alt="Vaani Goenka"
              className="w-48 md:w-56 h-auto object-cover mb-6"
            />

            <h1 className="page-title mb-2">Vaani Goenka</h1>
            <p className="meta-text">vaani.goenka_ug2024 @ ashoka.edu.in</p>
          </div>

          {/* Right Column - About Me, resume, Interests */}
          <div className="md:w-3/5">
            <section className="page-section">
              <h2 className="section-title">About Me</h2>
              <p className="body-text">
                I am a third year student at Ashoka University studying Computer Science and Mathematics with a full scholarship.
                I am currently working in String Transducers. Previously, I have worked in Program Correctness and Reactive Synthesis.
              </p>

              <a
                href={`${import.meta.env.BASE_URL}resume.pdf`}
                download="Vaani-Goenka-Resume.pdf"
                className="btn-outline mt-6"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                Download resume
              </a>
            </section>

            <section id="interests" className="page-section">
              <h2 className="section-title">Interests</h2>
              <div className="flex flex-wrap gap-3">
                {interests.map((interest) => (
                  <InterestTag key={interest.title} title={interest.title} content={interest.content} />
                ))}
              </div>
            </section>
          </div>
        </div>
      </Section>
    </PageLayout>
  );
};

export default Index;
