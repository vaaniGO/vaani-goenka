import type { ReactNode } from 'react';
import PageLayout from '@/components/PageLayout';
import PageHeader from '@/components/PageHeader';
import Section from '@/components/Section';

type Link = { label: string; url: string };

type Course = {
    title: string;
    instructor: string;
    instructorUrl?: string;
    links?: Link[];
};

type Term = {
    term: string;
    program?: Link;
    courses: Course[];
};

const terms: Term[] = [
    {
        term: 'Monsoon 2026',
        courses: [
            {
                title: 'Data Structures and Algorithms',
                instructor: 'Prof. Aalok Thakkar',
                instructorUrl: 'https://aalok-thakkar.github.io/',
                links: [
                    { label: 'Notes for Lectures 1–2', url: `${import.meta.env.BASE_URL}dsa-notes-lectures-1-2.pdf` },
                    { label: 'A curated problem set', url: 'https://south-lizard-7e0.notion.site/Data-Structures-and-Algorithms-2026-A-curated-problem-set-3a615426f82c8029b656fa1c738ac4ed' },
                ],
            },
        ],
    },
    {
        term: 'Spring 2026',
        courses: [
            {
                title: 'Discrete Mathematics',
                instructor: 'Prof. Partha Pratim Das',
                instructorUrl: 'https://www.ashoka.edu.in/profile/partha-pratim-das/',
            },
        ],
    },
    {
        term: 'Monsoon 2025',
        courses: [
            {
                title: 'Discrete Mathematics',
                instructor: 'Prof. Gaurav Bhatnagar',
                instructorUrl: 'https://gauravbhatnagar.org/',
            },
        ],
    },
    {
        term: 'Summer 2025',
        program: { label: 'Lodha Genius Programme', url: 'https://www.lodhageniusprogramme.com/' },
        courses: [
            {
                title: 'Introduction to Modern Cryptography',
                instructor: 'Prof. Mahavir Jhawar',
                instructorUrl: 'https://sites.google.com/site/homeofmahavir/Home',
            },
            {
                title: 'Problem-Solving Group',
                instructor: 'Prof. A. Tripathi',
                instructorUrl: 'https://web.iitd.ac.in/~atripath/',
            },
            {
                title: 'Linear Algebra',
                instructor: 'Prof. Sagar Srivastava',
                instructorUrl: 'https://sites.google.com/view/sagar-shrivastava/home',
            },
            {
                title: 'Graph Theory & Combinatorics',
                instructor: 'Archana Kumari, Surabhi (PhD Students, IIT Delhi)',
            },
        ],
    },
];

const ExternalLink = ({ href, children }: { href: string; children: ReactNode }) => (
    <a href={href} target="_blank" rel="noopener noreferrer" className="link">
        {children}
    </a>
);

const Teaching = () => {
    return (
        <PageLayout>
            <Section>
                <PageHeader
                    title="Teaching"
                    intro="I have been a Teaching Assistant in the following courses:"
                />

                <div className="max-w-3xl">
                    {terms.map((term) => (
                        <section key={term.term} className="page-section">
                            <h2 className="section-title">
                                {term.term}
                                {term.program && (
                                    <>
                                        {' · '}
                                        <ExternalLink href={term.program.url}>{term.program.label}</ExternalLink>
                                    </>
                                )}
                            </h2>

                            <div className="space-y-8">
                                {term.courses.map((course) => (
                                    <div key={course.title} className="entry">
                                        <h3 className="item-title">{course.title}</h3>
                                        <p className="meta-text mt-1">
                                            Taught by{' '}
                                            {course.instructorUrl ? (
                                                <ExternalLink href={course.instructorUrl}>{course.instructor}</ExternalLink>
                                            ) : (
                                                course.instructor
                                            )}
                                        </p>
                                        {course.links && (
                                            <p className="meta-text mt-2">
                                                {course.links.map((l, i) => (
                                                    <span key={l.url}>
                                                        {i > 0 && ' | '}
                                                        <ExternalLink href={l.url}>{l.label}</ExternalLink>
                                                    </span>
                                                ))}
                                            </p>
                                        )}
                                    </div>
                                ))}
                            </div>
                        </section>
                    ))}
                </div>
            </Section>
        </PageLayout>
    );
};

export default Teaching;
