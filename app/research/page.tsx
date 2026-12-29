'use client';

import Navigation from '@/components/navigation';
import Footer from '@/components/footer';
import ResearchModal from '@/components/research-modal';
import { research } from './research-data';
import { Calendar, User } from 'lucide-react';
import Typewriter from '@/components/typewriter';
import { motion } from 'framer-motion';
import { useState } from 'react';

export default function ResearchPage() {
  const [selectedPaper, setSelectedPaper] = useState<number | null>(null);

  return (
    <div className="min-h-screen bg-black text-white font-mono">
      <Navigation />

      <main className="container mx-auto px-4 py-12 md:py-20">
        <div className="space-y-8 md:space-y-12">
          <div className="text-center space-y-3 md:space-y-4">
            <Typewriter className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight"
              text="research.md"
              speed={50}
              cursor={false}
              start={true}
            />
            <Typewriter className="text-green-400 text-sm md:text-base lg:text-lg px-2"
              text="// my contributions etched into the ledger of time"
              speed={50}
              cursor={false}
              start={true}
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6 max-w-6xl mx-auto">
            {research.map((paper, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ 
                  duration: 0.5, 
                  delay: idx * 0.1,
                  ease: "easeOut"
                }}
                onClick={() => setSelectedPaper(idx)}
                className={`border bg-black/50 p-4 md:p-6 space-y-3 md:space-y-4 hover:border-green-400 transition-all cursor-pointer group ${
                  paper.featured ? 'border-green-400 shadow-[0_0_20px_rgba(74,222,128,0.2)]' : 'border-gray-700'
                }`}
              >
                <div className="space-y-2 md:space-y-3">
                  {paper.featured && (
                    <span className="inline-block px-2 py-1 text-xs font-bold bg-green-400 text-black">
                      ★ first author
                    </span>
                  )}
                  <h2
                    className={`font-bold group-hover:text-green-400 transition-colors ${
                      paper.featured ? 'text-lg md:text-xl text-green-400' : 'text-base md:text-lg text-white line-clamp-2'
                    }`}
                  >
                    {paper.title}
                  </h2>
                  <div className="flex flex-wrap items-center gap-2 md:gap-4 text-xs text-gray-400">
                    <div className="flex items-center gap-1">
                      <Calendar className="w-3 h-3" />
                      <span>{paper.date}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <User className="w-3 h-3" />
                      <span>{paper.role}</span>
                    </div>
                  </div>
                </div>

                <p className="text-gray-400 text-sm leading-relaxed line-clamp-3">
                  {paper.description}
                </p>

                <div className="flex flex-wrap gap-2">
                  {paper.technologies.slice(0, 3).map((tech, techIdx) => (
                    <span
                      key={techIdx}
                      className="px-2 py-1 text-xs border border-gray-600 text-gray-400"
                    >
                      {tech}
                    </span>
                  ))}
                  {paper.technologies.length > 3 && (
                    <span className="px-2 py-1 text-xs text-gray-500">
                      +{paper.technologies.length - 3} more
                    </span>
                  )}
                </div>

                <div className="pt-2">
                  {paper.publicationLink ? (
                    <a
                      href={paper.publicationLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="inline-flex items-center gap-2 px-3 py-2 md:px-4 md:py-3 bg-green-400 text-black hover:bg-green-500 transition-colors font-bold text-sm md:text-base"
                    >
                      <span>↗</span>
                      <span className="hidden sm:inline">Read Full Publication</span>
                      <span className="sm:hidden">Read Publication</span>
                    </a>
                  ) : (
                    <span className="inline-block px-3 py-2 md:px-4 md:py-3 border border-gray-600 text-gray-400 text-sm md:text-base">
                      indexing soon
                    </span>
                  )}
                </div>
              </motion.div>
            ))}
          </div>

          {/* Research Modal */}
          <ResearchModal
            isOpen={selectedPaper !== null}
            onClose={() => setSelectedPaper(null)}
            paper={selectedPaper !== null ? research[selectedPaper] : research[0]}
          />

          <div className="text-center text-gray-500 space-y-2 py-6 md:py-8 px-4">
            <p className="text-xs md:text-sm">// blockchain isn't just a tech, its a realm and there are a lot more to discover</p>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
