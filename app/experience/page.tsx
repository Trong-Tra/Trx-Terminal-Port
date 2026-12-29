'use client';

import Navigation from '@/components/navigation';
import Footer from '@/components/footer';
import { MapPin, Calendar } from 'lucide-react';
import Typewriter from '@/components/typewriter';

interface Experience {
  title: string;
  company: string;
  location: string;
  date: string;
  description: string;
  highlights?: string[];
  technologies?: string[];
  links?: { label: string; url: string }[];
}

const experience: Experience[] = [
  {
    title: 'Founder, CEO & Technical Lead',
    company: 'TORO',
    location: 'Ho Chi Minh City',
    date: 'April 2026 - Present',
    description: `TORO is a B2B2C traceability platform on Solana that verifies and reconciles supply-chain data. The goal: fewer returned shipments, smoother exports and steadier income for farmers and fishermen.`,
    highlights: [
      'Started in April 2026 and officially launched in June 2026 after choosing Solana as its ecosystem. Began with tuna, then expanded to shrimp.',
      'Partners with BKSAI and Superteam Vietnam, with project funding from New Energy Nexus.',
      "Presented the technology roadmap in Bangkok to Thailand's National Energy Technology Center and BKSAI, and joined the Asia Climate Tech Showcase.",
      'Captures data from documents, QR codes and voice, with voice-to-text adapted to coastal Vietnamese accents, and flags fraud and anomalies.',
      'Built on blockchain and event-based hypergraphs. Traces products up to distributors today; the public demo runs on Solana Devnet.',
      'Featured on VTV2.',
    ],
    technologies: ['Java', 'Go', 'Next.js', 'PostgreSQL', 'Solana'],
    links: [
      { label: 'website', url: 'https://toro.com.vn' },
      { label: 'field app demo', url: 'https://www.youtube.com/watch?v=qQQoK-IuPGw' },
      { label: 'VTV2 feature', url: 'https://www.facebook.com/share/v/1D1Abp9fiK/' },
      { label: 'linkedin', url: 'https://www.linkedin.com/company/toro-protocol' },
      { label: 'x', url: 'https://x.com/ToroProtocol' },
    ],
  },
  {
    title: 'Web3 Engineer',
    company: 'Nami Foundation',
    location: 'Ho Chi Minh City',
    date: 'March 2025 - March 2026',
    description: `Built and shipped financial products for Nami Exchange across smart contracts, backend services and application integration.`,
    highlights: [
      'Independently built a TWAP executor on Hyperliquid, won the hackathon track, then refined it into a flagship customer product.',
      'Ran smart contract security reviews, testing and CI/CD, and mentored new engineers.',
    ],
    technologies: [
      'Solidity',
      'Hardhat',
      'Foundry',
      'Next.js',
      'TypeScript',
      'Redis',
      'BullMQ',
      'PostgreSQL',
      'Docker',
    ],
  },
  {
    title: 'Web3 Builder & Contributor',
    company: 'Freelance',
    location: '',
    date: 'February 2022 - Present',
    description: `Took multiple blockchain projects from prototype through product development.`,
    highlights: [
      'Defrost, a launch hub for Web3 startups: Polkadot Hackathon DeFi champion two years in a row, 2024 and 2025.',
      'SaigonDAO, a lending protocol for Southeast Asian communities: SEA Ideathon 2025 champion.',
      'TradeClub, a social trading and prediction market platform: 1st Runner-Up plus the Envio bounty at the MetaMask hackathon 2025.',
      'Terrum, real estate tokenization on U2U Network, with branding support from U2U.',
      'Earned $13,000+ in prizes, grants and early-stage funding.',
      'Led Web3 workshops and seminars at universities.',
    ],
  },
  {
    title: 'B.E Information Systems',
    company: 'University of Information Technology - VNUHCM',
    location: '',
    date: '2022 - Present',
    description: `Studying for a Bachelor of Engineering in Information Systems. GPA 8.5/10.`,
  },
];

interface Award {
  result: string;
  event: string;
  prize?: string;
  link?: { label: string; url: string };
}

const awards: { group: string; items: Award[] }[] = [
  {
    group: 'TORO, 2026',
    items: [
      {
        result: '3rd Prize',
        event: 'AGRITECH 2026, a startup innovation competition in high-tech agriculture',
        prize: '~$2,400',
        link: {
          label: 'article (Vietnamese)',
          url: 'https://httt.uit.edu.vn/chuc-mung-nhom-sinh-vien-uit-dat-giai-ba-tai-cuoc-thi-khoi-nghiep-doi-moi-sang-tao-agritech-2026/',
        },
      },
      {
        result: '3rd Place',
        event: 'Superteam Vietnam "Bring Your Web2 Ideas Onchain"',
        prize: '$500',
      },
      { result: 'Top 5 Startup', event: 'NexGen 2026, New Energy Nexus Vietnam', prize: '~$460' },
      {
        result: '3rd Prize',
        event: 'Green Agriculture & ESG Initiative Competition',
        prize: '~$350',
      },
      { result: 'Top 30 of 6,500 projects', event: 'Data For Life 2026' },
      { result: 'Bronze Medal', event: 'Design, Fabrication & Application Competition' },
      {
        result: 'Encouragement Prize, Digital Business Idea',
        event: 'Student Digital Business Contest (DBC) 2026, organized by the Vietnam E-commerce Association (VECOM)',
      },
    ],
  },
  {
    group: 'Individual',
    items: [
      { result: 'Champion', event: 'Hyperliquid Community Hackathon 2025', prize: '$5,000' },
      { result: 'Champion', event: 'Polkadot Hackathon DeFi track, 2024 and 2025', prize: '$3,700' },
      { result: 'Champion', event: 'SEA Ideathon 2025', prize: '$1,500' },
      {
        result: '1st Runner-Up + enterprise bounty',
        event: 'MetaMask Developers Hackathon 2025',
        prize: '$2,000',
      },
    ],
  },
];

export default function ExperiencePage() {
  return (
    <div className="min-h-screen bg-black text-white font-mono">
      <Navigation />

      <main className="container mx-auto px-4 py-20">
        <div className="space-y-12">
          <div className="text-center space-y-4">
            <Typewriter className="text-4xl md:text-5xl font-bold tracking-tight"
              text="experience.log"
              speed={50}
              cursor={false}
              start={true}
            />
            <Typewriter className="text-green-400 text-lg"
              text="// where I've worked"
              speed={50}
              cursor={false}
              start={true}
            />
          </div>

          <div className="space-y-8 max-w-4xl mx-auto">
            {experience.map((exp, idx) => (
              <div
                key={idx}
                className="border border-gray-700 bg-black/50 p-6 md:p-8 space-y-4 hover:border-green-400 transition-colors"
              >
                <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-4">
                  <div className="space-y-2">
                    <h3 className="text-lg md:text-xl font-bold text-white">
                      {exp.company}
                    </h3>
                    <p className="text-green-400 font-semibold text-sm md:text-base">
                      {exp.title}
                    </p>
                  </div>
                  
                  <div className="text-left md:text-right space-y-2 shrink-0">
                    {exp.location && (
                      <div className="flex items-center gap-2 text-gray-400 text-sm md:justify-end">
                        <MapPin className="w-4 h-4 shrink-0" />
                        <span>{exp.location}</span>
                      </div>
                    )}
                    <div className="flex items-center gap-2 text-gray-400 text-sm md:justify-end">
                      <Calendar className="w-4 h-4 shrink-0" />
                      <span>{exp.date}</span>
                    </div>
                  </div>
                </div>

                <p className="text-gray-300 leading-relaxed text-sm md:text-base">
                  {exp.description}
                </p>

                {exp.highlights && (
                  <ul className="space-y-2">
                    {exp.highlights.map((highlight, highlightIdx) => (
                      <li
                        key={highlightIdx}
                        className="text-gray-300 flex items-start gap-2 text-sm md:text-base"
                      >
                        <span className="text-green-400">→</span>
                        <span className="flex-1">{highlight}</span>
                      </li>
                    ))}
                  </ul>
                )}

                {exp.technologies && (
                  <div>
                    <p className="text-sm text-gray-400 mb-2">Key Technologies:</p>
                    <div className="flex flex-wrap gap-2">
                      {exp.technologies.map((tech, techIdx) => (
                        <span
                          key={techIdx}
                          className="px-3 py-1 text-xs border border-gray-600 text-gray-300 hover:border-green-400 transition-colors"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {exp.links && (
                  <div className="flex flex-wrap gap-x-4 gap-y-2 text-sm">
                    {exp.links.map((link) => (
                      <a
                        key={link.url}
                        href={link.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-green-400 hover:text-white transition-colors"
                      >
                        ↗ {link.label}
                      </a>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>

          <section className="space-y-8 max-w-4xl mx-auto">
            <div className="text-center space-y-4">
              <h2 className="text-3xl md:text-4xl font-bold tracking-tight">awards.log</h2>
              <p className="text-green-400 text-lg">{'// proof of work, literally'}</p>
            </div>

            {awards.map(({ group, items }) => (
              <div
                key={group}
                className="border border-gray-700 bg-black/50 p-6 md:p-8 space-y-4 hover:border-green-400 transition-colors"
              >
                <h3 className="text-lg md:text-xl font-bold text-white">{group}</h3>
                <ul className="space-y-4">
                  {items.map((award) => (
                    <li
                      key={award.event}
                      className="flex justify-between items-start gap-4 text-sm md:text-base"
                    >
                      <div className="space-y-1 min-w-0">
                        <p className="text-green-400 font-semibold">{award.result}</p>
                        <p className="text-gray-300">{award.event}</p>
                        {award.link && (
                          <a
                            href={award.link.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-block text-sm text-green-400 hover:text-white transition-colors"
                          >
                            ↗ {award.link.label}
                          </a>
                        )}
                      </div>
                      {award.prize && (
                        <span className="shrink-0 text-yellow-400">{award.prize}</span>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
}
