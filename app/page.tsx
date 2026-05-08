export default function Page() {
  const checkoutUrl = process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#";
  return (
    <main className="min-h-screen bg-[#0d1117] text-[#c9d1d9]">
      {/* Hero */}
      <section className="max-w-3xl mx-auto px-6 pt-24 pb-16 text-center">
        <span className="inline-block bg-[#161b22] border border-[#30363d] text-[#58a6ff] text-xs font-semibold px-3 py-1 rounded-full mb-6 uppercase tracking-widest">
          Browser Extension + Dashboard
        </span>
        <h1 className="text-4xl sm:text-5xl font-extrabold text-white leading-tight mb-5">
          Never Lose Form Data<br />
          <span className="text-[#58a6ff]">on Page Crashes</span>
        </h1>
        <p className="text-lg text-[#8b949e] max-w-xl mx-auto mb-8">
          FormGuard silently monitors every form you fill out, saves your work to local storage and cloud backup, and alerts you instantly when it recovers data after a crash.
        </p>
        <a
          href={checkoutUrl}
          className="inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-8 py-3 rounded-lg text-base transition-colors"
        >
          Get FormGuard — $9/mo
        </a>
        <p className="mt-4 text-sm text-[#6e7681]">Cancel anytime. Works on Chrome &amp; Firefox.</p>
        <div className="mt-14 grid grid-cols-1 sm:grid-cols-3 gap-6 text-left">
          {[
            { icon: "💾", title: "Auto-Save", desc: "Every keystroke saved to local storage and encrypted cloud backup in real time." },
            { icon: "🔔", title: "Crash Alerts", desc: "Background service worker detects crashes and surfaces a recovery banner instantly." },
            { icon: "📊", title: "Dashboard", desc: "Manage sessions, review saved drafts, and control your subscription from one place." }
          ].map((f) => (
            <div key={f.title} className="bg-[#161b22] border border-[#30363d] rounded-xl p-5">
              <div className="text-2xl mb-2">{f.icon}</div>
              <div className="font-semibold text-white mb-1">{f.title}</div>
              <div className="text-sm text-[#8b949e]">{f.desc}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Pricing */}
      <section className="max-w-sm mx-auto px-6 pb-20">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Simple Pricing</h2>
        <div className="bg-[#161b22] border-2 border-[#58a6ff] rounded-2xl p-8 text-center">
          <div className="text-4xl font-extrabold text-white mb-1">$9<span className="text-lg font-normal text-[#8b949e]">/mo</span></div>
          <div className="text-[#58a6ff] font-semibold mb-6">Pro Plan</div>
          <ul className="text-sm text-[#c9d1d9] space-y-3 mb-8 text-left">
            {[
              "Unlimited form saves",
              "Cloud backup & sync",
              "Crash recovery alerts",
              "Chrome & Firefox extension",
              "Web dashboard access",
              "Priority support"
            ].map((item) => (
              <li key={item} className="flex items-center gap-2">
                <span className="text-[#58a6ff] font-bold">✓</span> {item}
              </li>
            ))}
          </ul>
          <a
            href={checkoutUrl}
            className="block w-full bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold py-3 rounded-lg transition-colors"
          >
            Start Free Trial
          </a>
          <p className="mt-3 text-xs text-[#6e7681]">7-day free trial. No credit card required.</p>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-2xl mx-auto px-6 pb-24">
        <h2 className="text-2xl font-bold text-white text-center mb-8">FAQ</h2>
        <div className="space-y-4">
          {[
            {
              q: "How does FormGuard detect a crash?",
              a: "The browser extension runs a background service worker that tracks active form sessions. If a tab closes unexpectedly without a normal form submission or navigation, it flags the session as a potential crash and queues a recovery alert."
            },
            {
              q: "Is my form data secure?",
              a: "All data is encrypted with AES-256 before leaving your browser. Cloud backups are stored under your account only, and you can delete all saved data at any time from the dashboard."
            },
            {
              q: "Which browsers and sites are supported?",
              a: "FormGuard works on Chrome and Firefox and supports any standard HTML form — login pages, CMS editors, support tickets, email composers, and more. Sites using shadow DOM or custom editors may have limited support."
            }
          ].map((item) => (
            <details key={item.q} className="bg-[#161b22] border border-[#30363d] rounded-xl p-5 group">
              <summary className="font-semibold text-white cursor-pointer list-none flex justify-between items-center">
                {item.q}
                <span className="text-[#58a6ff] ml-4">+</span>
              </summary>
              <p className="mt-3 text-sm text-[#8b949e] leading-relaxed">{item.a}</p>
            </details>
          ))}
        </div>
      </section>

      <footer className="border-t border-[#21262d] text-center py-8 text-xs text-[#6e7681]">
        &copy; {new Date().getFullYear()} FormGuard. All rights reserved.
      </footer>
    </main>
  );
}
