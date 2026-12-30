import { brokerConfig, brokers } from "@/brokerConfig";
import { useState } from "react";
import { Link, useLocation } from "wouter";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "Become a Broker", href: brokerConfig.becomeBrokerUrl, external: true },
  { label: "About", href: "/about" },
  {
    label: "Sell",
    href: "/sell",
    children: [
      { label: "No Obligation Consult", href: "/sell" },
      { label: "Selling a Business", href: "/selling" },
      { label: "Selling Tutorial", href: "/selling-tutorial" },
    ],
  },
  {
    label: "Buy",
    href: "/buy",
    children: [
      { label: "Buying a Business", href: "/buy" },
      { label: "Buying Tutorial", href: "/buying-tutorial" },
      { label: "Business Listings", href: "/listings" },
    ],
  },
  { label: "ONLINE NDA", href: "/online-nda" },
];

export default function Layout({ children }: { children: React.ReactNode }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [location] = useLocation();

  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <header className="site-header sticky top-0 z-50 shadow-lg">
        <div className="max-w-7xl mx-auto px-4">
          <div className="brand-row">
            <Link href="/" className="flex items-center gap-2 sm:gap-3 no-underline">
              <img src="/proplus.svg" width="51" height="51" className="size-10 shrink-0 md:size-[51px]" alt="" />
              <span>
                <span className="brand-name block text-white font-extrabold leading-tight">{brokerConfig.companyName}</span>
                <span className="block text-gray-400 text-xs mt-0.5">{brokerConfig.locationShort}</span>
              </span>
            </Link>

            <div className="broker-contacts" role="group" aria-label="Call a ProPlus broker">
              {brokers.map(broker => (
                <a className="broker-line" key={broker.name} href={`tel:${broker.phone}`}>
                  <span className="text-[#00b4c8]">{broker.name}</span>
                  <span className="broker-role">
                    <span className="max-[380px]:hidden">{broker.title}</span>
                    <span className="min-[380px]:hidden">{broker.shortTitle}</span>
                  </span>
                  <span className="broker-number">{broker.displayPhone}</span>
                </a>
              ))}
            </div>

            {/* Mobile hamburger */}
            <button
              className="md:hidden text-white p-2"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Toggle menu"
              aria-expanded={mobileOpen}
            >
              <div className="w-6 h-0.5 bg-white mb-1.5 transition-all" />
              <div className="w-6 h-0.5 bg-white mb-1.5 transition-all" />
              <div className="w-6 h-0.5 bg-white transition-all" />
            </button>
          </div>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center border-t border-gray-700">
            {navLinks.map((link) => (
              <div
                key={link.label}
                className="relative group"
                onMouseEnter={() => link.children && setOpenDropdown(link.label)}
                onMouseLeave={() => setOpenDropdown(null)}
              >
                {link.external ? (
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block px-4 py-3 text-sm font-semibold text-gray-300 hover:text-white transition-colors"
                    style={{ fontFamily: "Raleway, sans-serif" }}
                  >
                    {link.label}
                  </a>
                ) : (
                  <Link
                    href={link.href}
                    className={`block px-4 py-3 text-sm font-semibold transition-colors ${
                      location === link.href
                        ? "text-white border-b-2 border-[#00b4c8]"
                        : "text-gray-300 hover:text-white"
                    }`}
                    style={{ fontFamily: "Raleway, sans-serif" }}
                  >
                    {link.label}
                  </Link>
                )}

                {/* Dropdown */}
                {link.children && openDropdown === link.label && (
                  <div className="absolute top-full left-0 bg-[#0a0a1a] border border-gray-700 min-w-48 shadow-xl z-50">
                    {link.children.map((child) => (
                      <Link
                        key={child.href}
                        href={child.href}
                        className="block px-4 py-2.5 text-sm text-gray-300 hover:text-white hover:bg-gray-800 transition-colors"
                        style={{ fontFamily: "Raleway, sans-serif" }}
                      >
                        {child.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </nav>
        </div>

        {/* Mobile Nav */}
        {mobileOpen && (
          <nav className="md:hidden max-h-[calc(100dvh-9rem)] overflow-y-auto border-t border-gray-700 bg-[#0a0a1a]">
            {navLinks.map((link) => (
              <div key={link.label}>
                {link.external ? (
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block px-4 py-3 text-sm font-semibold text-gray-300 border-b border-gray-800"
                    style={{ fontFamily: "Raleway, sans-serif" }}
                    onClick={() => setMobileOpen(false)}
                  >
                    {link.label}
                  </a>
                ) : (
                  <Link
                    href={link.href}
                    className="block px-4 py-3 text-sm font-semibold text-gray-300 border-b border-gray-800"
                    style={{ fontFamily: "Raleway, sans-serif" }}
                    onClick={() => setMobileOpen(false)}
                  >
                    {link.label}
                  </Link>
                )}
                {link.children && (
                  <div className="bg-gray-900">
                    {link.children.map((child) => (
                      <Link
                        key={child.href}
                        href={child.href}
                        className="block px-8 py-2.5 text-sm text-gray-400 border-b border-gray-800"
                        style={{ fontFamily: "Raleway, sans-serif" }}
                        onClick={() => setMobileOpen(false)}
                      >
                        {child.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </nav>
        )}
      </header>

      {/* Page Content */}
      <main className="flex-1">{children}</main>

      {/* Footer */}
      <footer className="site-header pt-12 pb-6">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid md:grid-cols-[1.4fr_1fr_1fr_max-content] lg:grid-cols-4 gap-8 md:max-lg:gap-4 mb-8">
            {/* Brand */}
            <div className="md:col-span-1">
              <div
                className="flex items-center gap-2 text-white font-bold text-base mb-3"
                style={{ fontFamily: "Raleway, sans-serif" }}
              >
                <img src="/proplus.svg" className="size-[42px] shrink-0" alt="" />
                {brokerConfig.companyName}
              </div>
              <div className="text-xs text-gray-300 mb-4">{brokerConfig.companySubtitle}</div>
              <p className="text-xs text-gray-300 leading-relaxed">
                Professional business brokerage services for buyers and sellers in {brokerConfig.locationShort} and beyond.
              </p>
              <p className="mt-1 text-xs font-bold text-[#e8bd59]">{brokerConfig.tagline}</p>
            </div>

            {/* For Sellers */}
            <div>
              <div className="text-white text-sm font-bold mb-3" style={{ fontFamily: "Raleway, sans-serif" }}>For Sellers</div>
              <div className="space-y-2">
                {[{ label: "Free Valuation", href: "/sell" }, { label: "Selling Overview", href: "/selling" }, { label: "Seller's Guide", href: "/selling-tutorial" }].map(l => (
                  <Link key={l.href} href={l.href} className="block text-xs text-gray-300 hover:text-[#00b4c8] transition-colors">{l.label}</Link>
                ))}
              </div>
            </div>

            {/* For Buyers */}
            <div>
              <div className="text-white text-sm font-bold mb-3" style={{ fontFamily: "Raleway, sans-serif" }}>For Buyers</div>
              <div className="space-y-2">
                {[{ label: "Online NDA", href: "/online-nda" }, { label: "Buying Overview", href: "/buy" }, { label: "Buyer's Guide", href: "/buying-tutorial" }, { label: "Business Listings", href: "/listings" }].map(l => (
                  <Link key={l.href} href={l.href} className="block text-xs text-gray-300 hover:text-[#00b4c8] transition-colors">{l.label}</Link>
                ))}
              </div>
            </div>

            {/* Contact */}
            <div>
              <div className="text-white text-sm font-bold mb-3" style={{ fontFamily: "Raleway, sans-serif" }}>Contact</div>
              <div className="space-y-2 text-xs">
                <div className="text-white font-semibold">{brokerConfig.brokerName}</div>
                <div className="text-gray-300">{brokerConfig.brokerTitle}</div>
                <a href={`tel:${brokerConfig.brokerPhone}`} className="block text-[#00b4c8] hover:underline font-semibold">{brokerConfig.brokerPhoneDisplay}</a>
                <a href={`mailto:${brokerConfig.generalEmail}`} className="block text-gray-300 hover:text-[#00b4c8] transition-colors wrap-anywhere">{brokerConfig.generalEmail}</a>
              </div>
            </div>
          </div>

          <div className="border-t border-gray-800 pt-5 flex flex-col md:flex-row items-center justify-between gap-2">
            <div className="text-xs text-gray-300">
              &copy; {brokerConfig.copyrightYear} {brokerConfig.parentCompany}. All rights reserved.
            </div>
            <div className="text-xs text-gray-300">
              Business Brokerage Services &middot; {brokerConfig.locationShort}
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
