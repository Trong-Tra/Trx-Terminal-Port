'use client';

import Navigation from '@/components/navigation';
import Footer from '@/components/footer';
import ProductCard, { type ProductCardProps } from '@/components/product-card';
import Typewriter from '@/components/typewriter';
import CountUp from '@/components/count-up';
import { useState } from 'react';
import { motion } from 'framer-motion';

const products: ProductCardProps[] = [
  {
    name: 'TORO',
    description:
      'Product traceability on Solana, starting with Vietnamese seafood exports. TORO verifies and reconciles supply-chain data, with the goal of fewer returned shipments and smoother exports.',
    tags: ['Solana', 'Traceability', 'Supply Chain', 'AI'],
    award: 'Founded, Multiple National & International Prizes',
    link: 'https://toro.com.vn',
  },
  {
    name: 'Hakifi',
    description:
      "Nami Foundation's DeFi platform, featuring my VWAP-based TWAP execution design.",
    tags: ['DeFi', 'TWAP', 'MEV'],
    award: 'Shipped at Nami Foundation',
  },
  {
    name: 'Clione',
    description:
      'TWAP execution that tracks market price more closely while reducing slippage and MEV risk.',
    tags: ['HyperCore', 'Perp', 'DeFi'],
    award: 'Winner, Hyperliquid hackathon 2025 - $5,000',
    link: 'https://github.com/Trong-Tra/Clione',
  },
  {
    name: 'TradeClub',
    description: 'Social trading and prediction market platform.',
    tags: ['SocialFi', 'Prediction Market', 'DeFi'],
    award: '1st Runner-Up + Envio bounty, MetaMask hackathon 2025 - $2,000',
    link: 'https://github.com/0xmoleclub/tradeclub',
  },
  {
    name: 'Defrost',
    description: 'Launch hub for Web3 startups.',
    tags: ['LST', 'XCM', 'Parachain'],
    award: 'Polkadot Hackathon DeFi champion, 2024 & 2025 - $3,700',
    link: 'https://github.com/Solidithi/Defrost-Contracts',
  },
  {
    name: 'SaigonDAO',
    description: 'Lending protocol for Southeast Asian communities.',
    tags: ['DeFi', 'Lending', 'LST'],
    award: 'SEA Ideathon champion 2025 - $1,500',
    link: 'https://github.com/Trong-Tra/SaigonDAO',
  },
  {
    name: 'TwoPeek',
    description:
      'What I am building right now: an experimental swap app on Solana. Orders stay sealed until each batch closes, then every order fills at one price. Early stage, running on Devnet.',
    tags: ['Solana', 'Batch Auction', 'In Development'],
    link: 'https://twopeek.vercel.app/',
    source: 'https://github.com/Trong-Tra/TwoPeek',
  },
];

const stats = [
  { label: 'Hackathons & Contests', value: 12, isNumber: true },
  { label: 'Prizes & Funding', value: 15000, isNumber: true, prefix: '$', suffix: '+' },
  { label: 'Active Since', value: '2022', isNumber: false },
  { label: 'Sleepless Days', value: 26, isNumber: true },
];

export default function ProductsPage() {
  const [animationComplete, setAnimationComplete] = useState<{ [key: number]: boolean }>({});

  return (
    <div className="min-h-screen bg-black text-white font-mono">
      <Navigation />

      <main className="container mx-auto px-4 py-12 md:py-20">
        <div className="space-y-8 md:space-y-12">
          <div className="text-center space-y-4">
            <Typewriter className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight"
              text="product.s.sol"
              speed={50}
              cursor={false}
              start={true}
            />
            <Typewriter className="text-green-400 text-base sm:text-lg"
              text="// products that I shipped"
              speed={50}
              cursor={false}
              start={true}
            />
          </div>
          {/* Stats Bar */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4 max-w-4xl mx-auto">
            {stats.map((stat, idx) => (
              <div
                key={idx}
                className="border border-gray-700 bg-black/50 p-3 md:p-4 text-center hover:border-green-400 transition-colors min-w-0"
              >
                <div className="text-xl sm:text-2xl md:text-3xl font-bold text-green-400">
                  {stat.isNumber ? (
                    <>
                      {stat.prefix || ''}
                      <CountUp
                        to={stat.value as number}
                        duration={1.5}
                        separator=","
                        onEnd={() => {
                          setTimeout(() => {
                            setAnimationComplete(prev => ({ ...prev, [idx]: true }));
                          }, 2600);
                        }}
                      />
                      {stat.suffix && animationComplete[idx] ? stat.suffix : ''}
                    </>
                  ) : (
                    stat.value
                  )}
                </div>
                <div className="text-xs md:text-sm text-gray-400 mt-1 md:mt-2">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6 auto-rows-fr">
            {products.map((product, idx) => (
              <motion.div
                key={idx}
                className="h-full"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.5,
                  delay: idx * 0.1,
                  ease: "easeOut"
                }}
              >
                <ProductCard
                  name={product.name}
                  description={product.description}
                  tags={product.tags}
                  award={product.award}
                  link={product.link}
                  source={product.source}
                />
              </motion.div>
            ))}
          </div>

          <div className="text-center text-gray-500 space-y-2 py-6 md:py-8">
            <p className="text-sm md:text-base">// building the next impactful product...</p>
            <p className="text-xs">console.log(&quot;shipping in progress&quot;)</p>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
