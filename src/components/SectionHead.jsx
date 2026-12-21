// Encabezado de sección: título y bajada opcional, alineados a la izquierda
export default function SectionHead({ title, id, children, dark = false }) {
  return (
    <div className="max-w-2xl">
      <h2 id={id} className={`h2 ${dark ? 'text-white' : ''}`}>{title}</h2>
      {children && <p className={`lead mt-5 ${dark ? '!text-white/70' : ''}`}>{children}</p>}
    </div>
  )
}
