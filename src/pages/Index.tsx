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
              src={`${import.meta.env.BASE_URL}vaani.jpg`}
              alt="Vaani Goenka"
              className="w-48 md:w-56 h-auto object-cover mb-6"
            />

            <h1 className="page-title mb-2">Vaani Goenka</h1>
            <p className="meta-text">vaani.goenka_ug2024 @ ashoka.edu.in</p>
          </div>

          {/* Right Column - intro, Interests, resume */}
          <div className="md:w-3/5">
            <section className="page-section">
              <p className="font-display text-base font-semibold text-foreground leading-relaxed mb-4">
                I will be at Chennai Mathematical Institute for the Spring 2027 semester (Jan-April)!
              </p>
              <p className="body-text">
                I am a third year student at Ashoka University studying Computer Science and Mathematics with a full scholarship. I enjoy a number of topics in Theoretical CS.
                I am currently working on topics in Logic, Complexity, and in Reactive Synthesis. Previously, I worked in Program Correctness.
              </p>
            </section>

            <section id="interests" className="page-section">
              <h2 className="section-title">Interests</h2>
              <div className="flex flex-wrap gap-3">
                {interests.map((interest) => (
                  <InterestTag key={interest.title} title={interest.title} content={interest.content} />
                ))}
              </div>
            </section>

            <a
              href={`${import.meta.env.BASE_URL}resume.pdf`}
              download="Vaani-Goenka-Resume.pdf"
              className="btn-outline mt-10"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              Download resume
            </a>
          </div>
        </div>
      </Section>
    </PageLayout>
  );
};

export default Index;
