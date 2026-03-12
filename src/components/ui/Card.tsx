export default function Card({
  title,
  children
}: {
  title?: string
  children: React.ReactNode
}) {

  return (

    <div className="bg-white dark:bg-neutral-900 rounded-3xl shadow p-6">

      {title && (
        <h2 className="text-lg font-semibold mb-4">
          {title}
        </h2>
      )}

      {children}

    </div>

  )

}
