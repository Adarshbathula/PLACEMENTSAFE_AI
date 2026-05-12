export default function Button({ children, variant = 'primary', className = '', ...props }) {
  const variants = {
    primary: 'bg-brand-500 text-white hover:bg-brand-400',
    secondary: 'bg-white/5 text-white hover:bg-white/10 border border-white/10',
    danger: 'bg-rose-500 text-white hover:bg-rose-400',
  }
  return (
    <button
      className={`inline-flex items-center justify-center rounded-2xl px-4 py-3 text-sm font-semibold transition ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  )
}
