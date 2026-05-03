export default function Home() {
  const faqs = [
    {
      q: "How does early detection work?",
      a: "Our browser extension monitors writing patterns in real time. AI algorithms compare text similarity and flag suspicious changes before students submit."
    },
    {
      q: "Does it work with Google Docs and Word Online?",
      a: "Yes. The extension integrates with Google Docs, Word Online, and most browser-based editors students use for assignments."
    },
    {
      q: "Is student data kept private?",
      a: "All analysis runs on anonymized text snippets. No personal data is stored beyond what your institution's policy allows, and data is encrypted in transit."
    }
  ];

  return (
    <main className="min-h-screen bg-[#0d1117] text-[#c9d1d9] font-sans">
      {/* Hero */}
      <section className="max-w-3xl mx-auto px-6 pt-24 pb-16 text-center">
        <span className="inline-block mb-4 px-3 py-1 rounded-full bg-[#161b22] border border-[#30363d] text-[#58a6ff] text-xs font-semibold tracking-wide uppercase">
          Education Tech · $8/mo
        </span>
        <h1 className="text-4xl sm:text-5xl font-bold text-white leading-tight mb-5">
          Detect Plagiarism Risk{" "}
          <span className="text-[#58a6ff]">Before Submission</span>
        </h1>
        <p className="text-lg text-[#8b949e] max-w-xl mx-auto mb-8">
          PlagiarismGuard analyzes student writing patterns during drafting so teachers catch academic dishonesty early — not after grades are given.
        </p>
        <a
          href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
          className="inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-8 py-3 rounded-lg transition-colors text-base"
        >
          Start Free Trial
        </a>
        <p className="mt-3 text-xs text-[#6e7681]">No credit card required · Cancel anytime</p>
      </section>

      {/* Feature highlights */}
      <section className="max-w-3xl mx-auto px-6 pb-16 grid sm:grid-cols-3 gap-4 text-center">
        {[
          { icon: "🔍", title: "Real-Time Analysis", desc: "Flags suspicious patterns as students type, not after submission." },
          { icon: "🧠", title: "AI-Powered Engine", desc: "Text similarity and writing-style models trained on academic content." },
          { icon: "📊", title: "Educator Dashboard", desc: "Review risk scores, timelines, and evidence in one clean view." }
        ].map((f) => (
          <div key={f.title} className="bg-[#161b22] border border-[#30363d] rounded-xl p-5">
            <div className="text-3xl mb-2">{f.icon}</div>
            <h3 className="font-semibold text-white mb-1">{f.title}</h3>
            <p className="text-sm text-[#8b949e]">{f.desc}</p>
          </div>
        ))}
      </section>

      {/* Pricing */}
      <section className="max-w-sm mx-auto px-6 pb-20">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Simple Pricing</h2>
        <div className="bg-[#161b22] border border-[#58a6ff] rounded-2xl p-8 text-center shadow-lg">
          <p className="text-[#58a6ff] font-semibold text-sm uppercase tracking-wide mb-2">Pro Plan</p>
          <div className="text-5xl font-bold text-white mb-1">$8</div>
          <p className="text-[#8b949e] text-sm mb-6">per teacher / month</p>
          <ul className="text-left space-y-3 mb-8 text-sm">
            {[
              "Unlimited student monitoring",
              "Browser extension for all major editors",
              "AI plagiarism risk scoring",
              "Educator dashboard & reports",
              "Email alerts on high-risk drafts",
              "Priority support"
            ].map((item) => (
              <li key={item} className="flex items-center gap-2">
                <span className="text-[#58a6ff] font-bold">✓</span>
                <span className="text-[#c9d1d9]">{item}</span>
              </li>
            ))}
          </ul>
          <a
            href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
            className="block w-full bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold py-3 rounded-lg transition-colors text-sm"
          >
            Get Started — $8/mo
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-2xl mx-auto px-6 pb-24">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Frequently Asked Questions</h2>
        <div className="space-y-4">
          {faqs.map((faq) => (
            <div key={faq.q} className="bg-[#161b22] border border-[#30363d] rounded-xl p-5">
              <h3 className="font-semibold text-white mb-2">{faq.q}</h3>
              <p className="text-sm text-[#8b949e]">{faq.a}</p>
            </div>
          ))}
        </div>
      </section>

      <footer className="border-t border-[#21262d] text-center py-6 text-xs text-[#6e7681]">
        © {new Date().getFullYear()} PlagiarismGuard. Built for educators.
      </footer>
    </main>
  );
}
