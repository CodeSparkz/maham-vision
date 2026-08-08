import Logo from './Logo.jsx'

export default function Footer() {
  return (
    <footer className="border-t border-border bg-white">
      <div className="max-w-7xl mx-auto px-5 py-10 flex flex-col sm:flex-row items-center justify-between gap-4">
        <Logo size="sm" />
        <p className="text-sm text-slate-500">© {new Date().getFullYear()} Maham's Vision. All rights reserved.</p>
      </div>
    </footer>
  )
}
