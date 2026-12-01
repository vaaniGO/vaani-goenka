import PageLayout from '@/components/PageLayout';
import PageHeader from '@/components/PageHeader';
import Section from '@/components/Section';
import { ArrowUpRight } from 'lucide-react';

type PaperEntry = {
    title: string;
    authors: string;
    venue?: string;
    year: string;
    url: string;
    linkLabel: string;
};

const publications: PaperEntry[] = [
    {
        title: 'BOOP: Write Right Code',
        authors: 'Goenka, V., Thakkar, A.',
        venue: 'In: Prasad, P., Raman, A., Shah, B. (eds) Computing Education Research. COMPUTE 2025. Communications in Computer and Information Science, vol 2739. Springer, Cham.',
        year: '2026',
        url: 'https://doi.org/10.1007/978-3-032-14583-3_7',
        linkLabel: 'doi: 10.1007/978-3-032-14583-3_7',
    },
    {
        title: 'A Correctness-First Introduction to Computer Science',
        authors: 'Vaani Goenka and Aalok Thakkar',
        venue: 'In Proceedings of the 31st ACM Conference on Innovation and Technology in Computer Science Education V. 1 (ITiCSE 2026). Association for Computing Machinery, New York, NY, USA, 345–351.',
        year: '2026',
        url: 'https://doi.org/10.1145/3803400.3809367',
        linkLabel: 'doi: 10.1145/3803400.3809367',
    },
];

const preprints: PaperEntry[] = [
    {
        title: 'Subexponential-Time Provers for Sparse #SAT',
        authors: 'Vaani Goenka and Mahabir Prasad Jhanwar',
        venue: 'arXiv preprint · Cryptography and Security (cs.CR)',
        year: '2026',
        url: 'https://arxiv.org/abs/2611.41330',
        linkLabel: 'arXiv: 2611.41330',
    },
];

/*
 * Slides, notes and other material prepared independently.
 * `url` can be an external link or a file in /public, e.g.
 *   url: `${import.meta.env.BASE_URL}my-slides.pdf`
 */
type Material = {
    title: string;
    url: string;
};

const otherMaterial: Material[] = [
    {
        title: 'The Immerman–Vardi Theorem and Graph Isomorphism',
        url: `${import.meta.env.BASE_URL}immerman-vardi-slides.pdf`,
    },
    {
        title: 'Data Structures and Algorithms: Lectures 1–2',
        url: `${import.meta.env.BASE_URL}dsa-notes-lectures-1-2.pdf`,
    },
    {
        title: 'End-to-End Encryption',
        url: 'https://drive.google.com/file/d/16VpMK0K0M0HlwHxSEADqd6tLRci3FhUQ/view?usp=sharing',
    },
    {
        title: 'Invariant Synthesis',
        url: 'https://github.com/vaaniGO/SLAps/tree/main/course%20project',
    },
];

const ExternalIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
        <polyline points="15 3 21 3 21 9" />
        <line x1="10" y1="14" x2="21" y2="3" />
    </svg>
);

/** Renders a single publication or preprint entry with title, authors, optional venue, and external link. */
const PaperItem = ({ paper }: { paper: PaperEntry }) => (
    <div className="entry">
        {/* title on the left, authors on the right (stacked on small screens) */}
        <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
            <a
                href={paper.url}
                target="_blank"
                rel="noopener noreferrer"
                className="item-title hover:text-primary transition-colors"
            >
                {paper.title}
            </a>
            <p className="meta-text sm:text-right sm:shrink-0">
                {paper.authors} ({paper.year})
            </p>
        </div>
        {paper.venue && (
            <p className="font-body text-xs text-muted-foreground leading-snug mt-1">{paper.venue}</p>
        )}
        <a
            href={paper.url}
            target="_blank"
            rel="noopener noreferrer"
            className="link inline-flex items-center gap-1 mt-1 font-body text-sm"
        >
            <ExternalIcon />
            {paper.linkLabel}
        </a>
    </div>
);

const Research = () => {
    const vscodeExtensionUrl = 'https://marketplace.visualstudio.com/items?itemName=VaaniGoenka.boop-for-cs-pedagogy';
    const boopURL = 'https://vaanigo.github.io/boop/';
    const yrConcurAbstractUrl = 'https://drive.google.com/file/d/1-6AhfHuI7Im2scw0zvSh1vlQVmU075tn/view?usp=sharing';

    return (
        <PageLayout>
            <Section>
                <PageHeader title="Research" />

                <div className="max-w-3xl">
                    {/* ── Publications ────────────────────────────────── */}
                    <section className="page-section">
                        <h2 className="section-title">Publications</h2>

                        <div className="entry-list">
                            {publications.map((pub) => (
                                <PaperItem key={pub.url} paper={pub} />
                            ))}
                        </div>
                    </section>

                    {/* ── Pre-prints ──────────────────────────────────── */}
                    <section className="page-section">
                        <h2 className="section-title">Pre-prints</h2>

                        <div className="entry-list">
                            {preprints.map((preprint) => (
                                <PaperItem key={preprint.url} paper={preprint} />
                            ))}
                        </div>
                    </section>

                    {/* ── Research Areas ──────────────────────────────── */}
                    <section className="page-section">
                        <h2 className="section-title">Research Areas</h2>

                        <div className="entry-list">
                            <div className="entry">
                                <h3 className="item-title">
                                    Reactive Synthesis for Probabilistic Systems
                                </h3>
                                <p className="meta-text mt-1">
                                    Prof. Shibashis Guha · Tata Institute of Fundamental Research
                                </p>
                                <p className="body-text mt-3">
                                    Mean-payoff objectives on Markov decision processes measure the long-run average reward along a run. I worked on sure–almost-sure mean-payoff: finding a strategy that keeps the mean-payoff above one threshold on every run while reaching a higher threshold with probability&nbsp;1.
                                    We will be presenting our work at the YR-CONCUR 2026 Workshop.
                                </p>
                                <p className="mt-3">
                                    <a
                                        href={yrConcurAbstractUrl}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="font-display text-base font-bold text-primary underline decoration-primary/40 underline-offset-4 hover:decoration-primary hover:text-primary/80 transition-colors inline-flex items-center gap-1.5"
                                    >
                                        Read our YR-CONCUR 2026 abstract
                                        <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                                    </a>
                                </p>
                            </div>

                            <div className="entry">
                                <h3 className="item-title">Program Correctness</h3>
                                <p className="meta-text mt-1">
                                    Prof. Aalok Thakkar · Ashoka University
                                </p>
                                <p className="body-text mt-3">
                                    My research aims to reassert a correctness-first practice of computer science in pedagogical context. We introduce BOOP, a tool to systematically derive a correct implementation from mathematical reasoning given a problem statement.
                                </p>
                                <p className="body-text mt-3">
                                    Recently, I was awarded the <span className="font-bold text-foreground">Ashoka Women in STEM Grant</span> (given to 5 undergraduate female researchers at Ashoka) for this work.
                                </p>
                                <div className="flex flex-wrap gap-3 mt-4">
                                    <a
                                        href={vscodeExtensionUrl}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="btn-primary"
                                    >
                                        VS Code Extension
                                    </a>
                                    <a
                                        href={boopURL}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="btn-outline"
                                    >
                                        Walkthrough
                                    </a>
                                </div>
                            </div>
                        </div>
                    </section>

                    {/* ── Other Material ──────────────────────────────── */}
                    <section className="page-section">
                        <h2 className="section-title">Other Material</h2>
                        <p className="body-text mb-6">
                            Slides, notes and projects I have prepared independently.
                        </p>

                        <div className="entry-list entry-list-compact">
                            {otherMaterial.map((item) => (
                                <div key={item.url} className="entry">
                                    <a
                                        href={item.url}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="item-title text-primary underline decoration-primary/40 underline-offset-4 hover:decoration-primary hover:text-primary/80 transition-colors inline-flex items-baseline gap-1.5"
                                    >
                                        {item.title}
                                        <ArrowUpRight className="h-4 w-4 shrink-0 self-center" aria-hidden="true" />
                                    </a>
                                </div>
                            ))}
                        </div>
                    </section>
                </div>
            </Section>
        </PageLayout>
    );
};

export default Research;
