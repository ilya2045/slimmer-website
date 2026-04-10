export default function Footer() {
  return (
    <footer className="bg-dark-950 border-t border-warm-700/20 py-12">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-8">
          {/* Logo + tagline */}
          <div className="flex flex-col items-center sm:items-start gap-1">
            <span
              className="text-xl font-semibold text-peach-300 tracking-wide"
              style={{ fontFamily: "var(--font-playfair)" }}
            >
              slimmer
            </span>
            <p className="text-xs text-warm-600">Face yoga &amp; wellness for women</p>
          </div>

          {/* Links */}
          <nav className="flex flex-wrap justify-center gap-6 text-sm text-warm-500">
            <a href="/privacy" className="hover:text-warm-300 transition-colors duration-150">
              Privacy Policy
            </a>
            <a href="/terms" className="hover:text-warm-300 transition-colors duration-150">
              Terms of Service
            </a>
            <a
              href="mailto:support@slimmer.app"
              className="hover:text-warm-300 transition-colors duration-150"
            >
              support@slimmer.app
            </a>
          </nav>
        </div>

        <div className="mt-8 pt-6 border-t border-warm-700/20 flex flex-col sm:flex-row items-center justify-between gap-2">
          <p className="text-xs text-warm-600">
            © {new Date().getFullYear()} Slimmer Ltd. All rights reserved.
          </p>
          <p className="text-xs text-warm-700">Made with care for women everywhere</p>
        </div>
      </div>
    </footer>
  );
}
