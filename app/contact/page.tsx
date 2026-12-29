'use client';

import Navigation from '@/components/navigation';
import Footer from '@/components/footer';
import { FaXTwitter, FaDiscord, FaTelegram, FaLinkedin } from 'react-icons/fa6';
import Typewriter from '@/components/typewriter';

const socialLinks = [
  {
    name: 'X (Twitter)',
    icon: FaXTwitter,
    url: 'https://x.com/Trx_Tra',
  },
  {
    name: 'Discord',
    icon: FaDiscord,
    url: 'https://discord.com/users/751995623347060907',
  },
  {
    name: 'Telegram',
    icon: FaTelegram,
    url: 'https://t.me/Tra_Trx',
  },
  {
    name: 'LinkedIn',
    icon: FaLinkedin,
    url: 'https://www.linkedin.com/in/minh-trong-tra-work/',
  },
];

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-black text-white font-mono">
      <Navigation />

      <main className="container mx-auto px-4 py-12 md:py-20">
        <div className="space-y-8 md:space-y-12">
          <div className="text-center space-y-4">
            <Typewriter
              className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight"
              text="contact.json"
              speed={50}
              cursor={false}
              start={true}
            />
            <Typewriter
              className="text-green-400 text-base md:text-lg px-2"
              text="// chasing glory and making breads together"
              speed={50}
              cursor={false}
              start={true}
            />
          </div>

          {/* Social Media Buttons */}
          <div className="grid grid-cols-2 md:flex md:flex-row justify-center gap-3 md:gap-4 max-w-4xl mx-auto">
            {socialLinks.map((social, idx) => (
              <a
                key={idx}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center py-4 px-4 border border-gray-700 bg-black/50 transition-all hover:border-green-400 group md:flex-1"
                title={social.name}
              >
                <social.icon className="w-6 h-6 text-gray-400 group-hover:text-green-400 transition-colors" />
              </a>
            ))}
          </div>

          {/* Contact Text Block */}
          <div className="border border-gray-700 bg-black/50 p-6 md:p-8 lg:p-12 max-w-4xl mx-auto">
            <Typewriter
              className="text-xl md:text-2xl font-bold mb-4 md:mb-6 text-green-400"
              text="// reach_out.md"
              speed={50}
              cursor={false}
              start={true}
            />

            <div className="space-y-4 text-gray-300 leading-relaxed text-sm md:text-base">
              <div className="space-y-4 text-gray-300 leading-relaxed">
                  <p>
                    <span className="text-green-400 font-semibold">Partnerships.</span> I&apos;m building <span className="text-green-400 font-semibold">TORO</span>, and I enjoy <span className="text-green-400 font-semibold">connecting good teams</span> with each other. If you run a protocol, an exchange, a community or a supply-chain business and see a fit, tell me <span className="text-green-400 font-semibold">what you&apos;re working on and what you need</span>.
                  </p>

                  <p>
                    <span className="text-green-400 font-semibold">Contributors.</span> I&apos;m always looking for <span className="text-green-400 font-semibold">people to build with</span>, across TORO and other Web3 projects. Developers, designers, researchers and community people are all welcome, and <span className="text-green-400 font-semibold">newcomers too</span>. <span className="text-green-400 font-semibold">We do pay (don&apos;t expect much tho...)</span>. We work <span className="text-green-400 font-semibold">remotely</span>, but if you&apos;re around Ho Chi Minh City, coffee or beer is on the table.
                  </p>

                  <p>
                    <span className="text-green-400 font-semibold">Researchers.</span> Stuck on a paper or looking for a supervisor? I&apos;ve worked on <span className="text-green-400 font-semibold">four blockchain papers</span>, one as first author, and can point you to <span className="text-green-400 font-semibold">the right people</span>. This works best if you&apos;re a current or former <span className="text-green-400 font-semibold">VNU-HCM student</span>, since it makes the paperwork much easier.
                  </p>

                  <p>
                    <span className="text-green-400 font-semibold">Best way to reach me.</span> <span className="text-green-400 font-semibold">Book a meeting</span> if you want to go into detail. For anything quick, message me on <span className="text-green-400 font-semibold">Telegram or X</span>.
                  </p>
                </div>
            </div>

            {/* Calendly Button */}
            <div className="flex justify-end mt-6 md:mt-8">
              <a
                href="https://calendly.com/trongtrawork/tron-lounge"
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2 md:px-6 md:py-3 bg-green-400 text-black hover:bg-green-500 transition-colors font-bold text-sm md:text-base"
              >
                $ book_meeting
              </a>
            </div>
          </div>

          <div className="text-center text-gray-500 space-y-2 py-6 md:py-8 px-4">
            <p>// let's turn coffee into code together</p>
            <p className="text-xs">
              if (message.isInteresting()) {'{'}response.send_immediately(); {'}'}
            </p>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
