export default function Footer() {
  return (
    <footer className="relative border-t border-white/5">
      <div className="max-w-6xl mx-auto px-6 py-12">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-neon-cyan to-neon-purple flex items-center justify-center font-display font-bold text-dark-900 text-sm">
              C
            </div>
            <span className="font-display font-bold tracking-tight">
              Christopher<span className="text-neon-cyan">.</span>
            </span>
          </div>

          {/* Links */}
          <div className="flex items-center gap-8 text-sm text-gray-500">
            <a href="#about" className="hover:text-neon-cyan transition-colors">About</a>
            <a href="#skills" className="hover:text-neon-cyan transition-colors">Skills</a>
            <a href="#projects" className="hover:text-neon-cyan transition-colors">Projects</a>
            <a href="#contact" className="hover:text-neon-cyan transition-colors">Contact</a>
          </div>

          {/* Copyright */}
          <p className="text-gray-600 text-sm">
            © {new Date().getFullYear()} Christopher C. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}
