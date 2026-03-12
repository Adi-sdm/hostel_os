import StatusBadge from "../ui/StatusBadge"

export default function ComplaintList({ complaints }: any) {

  return (

    <div className="space-y-3">

      {complaints.map((c:any) => (

        <div
          key={c.id}
          className="bg-white rounded-xl shadow p-4 flex justify-between items-center"
        >

          <div>
            <p className="font-medium">{c.issue}</p>
            <p className="text-sm text-gray-500">
              Room {c.room}
            </p>
          </div>

          <StatusBadge status={c.status}/>

        </div>

      ))}

    </div>

  )

}
