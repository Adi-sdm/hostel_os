export default function StatusBadge({
  status
}: {
  status: string
}) {

  const styles: any = {
    Pending: "bg-yellow-100 text-yellow-700",
    Progress: "bg-blue-100 text-blue-700",
    Solved: "bg-green-100 text-green-700"
  }

  return (
    <span className={'px-3 py-1 rounded-full text-sm ${styles[status]}'}>
      {status}
    </span>
  )
}
