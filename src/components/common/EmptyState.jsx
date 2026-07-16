export default function EmptyState({ icon = '🔍', title, description, action }) {
  return (
    <div className="flex flex-col items-center justify-center py-20 text-center px-4">
      <div className="text-6xl mb-4">{icon}</div>
      <h3 className="text-xl font-display text-surface-900 mb-2">{title}</h3>
      {description && <p className="text-surface-400 max-w-sm mb-6">{description}</p>}
      {action}
    </div>
  )
}
