export default function ChildWelfareFooter() {
    const services = ["Family Support Services", "Foster Care Program", "Child Protection", "Adoption Services", "Youth Development"];
    const resources = ["Report Abuse", "Find Local Services", "Parent Resources", "Child Safety Tips", "Community Partners"];
    const about = ["Our Mission", "Leadership Team", "Annual Reports", "News & Updates", "Volunteer"];
  
    return (
      <footer className="bg-black text-zinc-500 font-sans">
  
        {/* Crisis Hotline Bar */}
        <div className="bg-zinc-900 border-b border-zinc-800 py-3 px-6 flex flex-wrap items-center justify-center gap-3 text-sm">
          <span className="flex items-center gap-2 text-zinc-400">
            <svg className="w-3.5 h-3.5 text-red-500 shrink-0" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.81 19.79 19.79 0 01.07 1.18 2 2 0 012.03 0h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.09 7.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 14.92v2z"/>
            </svg>
            24/7 Child Abuse Hotline — Immediate assistance available
          </span>
          <a href="tel:18004224453" className="font-semibold text-white border-b border-zinc-600 hover:border-white transition-all pb-px">
            1-800-422-4453
          </a>
        </div>
  
        {/* Main Body */}
        <div className="max-w-6xl mx-auto px-6 lg:px-12 pt-14 pb-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
  
          {/* Brand */}
          <div className="sm:col-span-2 lg:col-span-1">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-9 h-9 rounded-lg bg-zinc-800 border border-zinc-700 flex items-center justify-center shrink-0">
                <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
                </svg>
              </div>
              <div>
                <p className="text-white font-semibold text-base leading-tight tracking-tight">SafeHaven</p>
                <p className="text-zinc-600 text-xs uppercase tracking-widest mt-0.5">Child Welfare Services</p>
              </div>
            </div>
  
            <p className="text-sm leading-relaxed text-zinc-600 mb-6 max-w-xs">
              Protecting children, strengthening families, and building safe communities where every child can thrive.
            </p>
  
            <div className="space-y-3">
              <div className="flex items-center gap-2.5 text-sm text-zinc-600">
                <svg className="w-3.5 h-3.5 text-zinc-500 shrink-0" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.81 19.79 19.79 0 01.07 1.18 2 2 0 012.03 0h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.09 7.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 14.92v2z"/>
                </svg>
                (555) 234-5678
              </div>
              <div className="flex items-center gap-2.5 text-sm text-zinc-600">
                <svg className="w-3.5 h-3.5 text-zinc-500 shrink-0" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/>
                </svg>
                contact@safehaven.org
              </div>
            </div>
  
            <div className="inline-flex items-center gap-2 mt-6 bg-zinc-900 border border-zinc-800 rounded px-3 py-1.5 text-xs text-zinc-600">
              <svg className="w-3 h-3 text-zinc-500" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
              </svg>
              Licensed & Accredited Agency
            </div>
          </div>
  
          {/* Services */}
          <div>
            <h3 className="text-zinc-300 text-xs font-semibold uppercase tracking-widest mb-5 pb-3 border-b border-zinc-900">
              Services
            </h3>
            <ul className="space-y-3">
              {services.map((item) => (
                <li key={item}>
                  <a href="#" className="text-sm text-zinc-600 hover:text-zinc-300 hover:pl-1 transition-all duration-200 block">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>
  
          {/* Resources */}
          <div>
            <h3 className="text-zinc-300 text-xs font-semibold uppercase tracking-widest mb-5 pb-3 border-b border-zinc-900">
              Resources
            </h3>
            <ul className="space-y-3">
              {resources.map((item) => (
                <li key={item}>
                  <a href="#" className="text-sm text-zinc-600 hover:text-zinc-300 hover:pl-1 transition-all duration-200 block">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>
  
          {/* About */}
          <div>
            <h3 className="text-zinc-300 text-xs font-semibold uppercase tracking-widest mb-5 pb-3 border-b border-zinc-900">
              About
            </h3>
            <ul className="space-y-3">
              {about.map((item) => (
                <li key={item}>
                  <a href="#" className="text-sm text-zinc-600 hover:text-zinc-300 hover:pl-1 transition-all duration-200 block">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
  
        {/* Bottom Bar */}
        <div className="border-t border-zinc-900">
          <div className="max-w-6xl mx-auto px-6 lg:px-12 py-5 flex flex-wrap items-center justify-between gap-4">
            <p className="text-xs text-zinc-700">
              © 2026 SafeHaven Child Welfare Services. All rights reserved.
            </p>
            <div className="flex flex-wrap gap-6">
              {["Privacy Policy", "Terms of Use", "Accessibility"].map((item) => (
                <a key={item} href="#" className="text-xs text-zinc-700 hover:text-zinc-400 transition-colors">
                  {item}
                </a>
              ))}
              <a href="#" className="text-xs text-zinc-700 hover:text-zinc-400 transition-colors flex items-center gap-1.5">
                <svg className="w-3 h-3" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
                </svg>
                Mandatory Reporting
              </a>
            </div>
          </div>
        </div>
  
      </footer>
    );
  }
  