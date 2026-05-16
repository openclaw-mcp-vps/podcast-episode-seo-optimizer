export default function Home() {
  const checkoutUrl = process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || '#'

  return (
    <main className="min-h-screen bg-[#0d1117] text-[#c9d1d9]">
      {/* Nav */}
      <nav className="border-b border-[#21262d] px-6 py-4 flex items-center justify-between max-w-5xl mx-auto">
        <span className="text-[#58a6ff] font-bold text-lg">PodSEO</span>
        <a href={checkoutUrl} className="bg-[#58a6ff] text-[#0d1117] font-semibold px-4 py-2 rounded-md text-sm hover:bg-[#79b8ff] transition-colors">Get Started</a>
      </nav>

      {/* Hero */}
      <section className="max-w-5xl mx-auto px-6 py-24 text-center">
        <span className="inline-block bg-[#161b22] border border-[#21262d] text-[#58a6ff] text-xs font-medium px-3 py-1 rounded-full mb-6">AI-Powered Podcast SEO</span>
        <h1 className="text-4xl md:text-6xl font-extrabold text-white leading-tight mb-6">
          Turn Transcripts Into<br />
          <span className="text-[#58a6ff]">Top-Ranking Episodes</span>
        </h1>
        <p className="text-[#8b949e] text-lg md:text-xl max-w-2xl mx-auto mb-10">
          Upload your podcast transcript and get AI-generated SEO titles, descriptions, keywords, and social media snippets — in seconds.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a href={checkoutUrl} className="bg-[#58a6ff] text-[#0d1117] font-bold px-8 py-4 rounded-lg text-lg hover:bg-[#79b8ff] transition-colors">Start Optimizing — $12/mo</a>
          <a href="#faq" className="border border-[#30363d] text-[#c9d1d9] font-semibold px-8 py-4 rounded-lg text-lg hover:border-[#58a6ff] hover:text-[#58a6ff] transition-colors">Learn More</a>
        </div>

        {/* Feature pills */}
        <div className="flex flex-wrap justify-center gap-3 mt-14">
          {['SEO Titles', 'Meta Descriptions', 'Keyword Suggestions', 'Social Snippets', 'Export Results'].map((f) => (
            <span key={f} className="bg-[#161b22] border border-[#21262d] text-[#8b949e] text-sm px-4 py-2 rounded-full">{f}</span>
          ))}
        </div>
      </section>

      {/* How it works */}
      <section className="bg-[#161b22] border-y border-[#21262d] py-20">
        <div className="max-w-5xl mx-auto px-6">
          <h2 className="text-2xl md:text-3xl font-bold text-white text-center mb-12">How It Works</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { step: '01', title: 'Upload Transcript', desc: 'Paste or upload your episode transcript in any format.' },
              { step: '02', title: 'AI Analyzes Content', desc: 'Our AI extracts topics, keywords, and key moments from your episode.' },
              { step: '03', title: 'Export & Publish', desc: 'Copy optimized titles, descriptions, and social snippets ready to publish.' },
            ].map((item) => (
              <div key={item.step} className="bg-[#0d1117] border border-[#21262d] rounded-xl p-6">
                <div className="text-[#58a6ff] font-mono text-sm font-bold mb-3">{item.step}</div>
                <h3 className="text-white font-semibold text-lg mb-2">{item.title}</h3>
                <p className="text-[#8b949e] text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="max-w-5xl mx-auto px-6 py-24 text-center">
        <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">Simple Pricing</h2>
        <p className="text-[#8b949e] mb-12">Everything you need to rank your podcast episodes higher.</p>
        <div className="max-w-sm mx-auto bg-[#161b22] border-2 border-[#58a6ff] rounded-2xl p-8">
          <div className="inline-block bg-[#58a6ff] text-[#0d1117] text-xs font-bold px-3 py-1 rounded-full mb-4">MOST POPULAR</div>
          <div className="text-5xl font-extrabold text-white mb-1">$12</div>
          <div className="text-[#8b949e] text-sm mb-8">per month</div>
          <ul className="text-left space-y-3 mb-8">
            {[
              'Unlimited transcript uploads',
              'AI-generated SEO titles',
              'Optimized meta descriptions',
              'Keyword suggestions',
              'Social media snippets',
              'One-click export',
              'Priority support',
            ].map((feat) => (
              <li key={feat} className="flex items-center gap-3 text-sm text-[#c9d1d9]">
                <span className="text-[#58a6ff] font-bold">✓</span>{feat}
              </li>
            ))}
          </ul>
          <a href={checkoutUrl} className="block w-full bg-[#58a6ff] text-[#0d1117] font-bold py-3 rounded-lg hover:bg-[#79b8ff] transition-colors text-center">Get Started Now</a>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="bg-[#161b22] border-t border-[#21262d] py-20">
        <div className="max-w-3xl mx-auto px-6">
          <h2 className="text-2xl md:text-3xl font-bold text-white text-center mb-12">Frequently Asked Questions</h2>
          <div className="space-y-6">
            {[
              {
                q: 'What transcript formats are supported?',
                a: 'You can paste plain text or upload .txt and .docx files. We support transcripts from Descript, Otter.ai, Rev, and any other transcription service.'
              },
              {
                q: 'How does the AI generate SEO content?',
                a: 'We use OpenAI to analyze your transcript, identify key topics and entities, then generate titles and descriptions optimized for podcast directories and search engines.'
              },
              {
                q: 'Can I cancel my subscription anytime?',
                a: 'Yes. Cancel anytime from your billing portal with no questions asked. You keep access until the end of your billing period.'
              },
            ].map((item) => (
              <div key={item.q} className="border border-[#21262d] rounded-xl p-6">
                <h3 className="text-white font-semibold mb-2">{item.q}</h3>
                <p className="text-[#8b949e] text-sm leading-relaxed">{item.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-[#21262d] py-8 text-center text-[#8b949e] text-sm">
        <p>© {new Date().getFullYear()} PodSEO. All rights reserved.</p>
      </footer>
    </main>
  )
}
