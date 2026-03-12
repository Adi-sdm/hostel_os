import { useState } from "react"
import AppShell from "../components/layout/AppShell"
import Card from "../components/ui/Card"
import StatusBadge from "../components/ui/StatusBadge"
import { initialComplaints } from "../data/complaints"

export default function CaretakerDashboard(){

  const [complaints,setComplaints] = useState(initialComplaints)

  function markSolved(id:number){

    const updated = complaints.map((c:any)=>{
      if(c.id === id){
        return {...c,status:"Solved"}
      }
      return c
    })

    setComplaints(updated)

  }

  return(

    <AppShell>

      <h1 className="text-2xl font-semibold mb-6">
        Caretaker Dashboard
      </h1>

      <Card title="Student Complaints">

        <div className="space-y-4">

          {complaints.map((c:any)=>(

            <div
              key={c.id}
              className="flex justify-between items-center bg-gray-50 p-4 rounded-xl"
            >

              <div>
                <p className="font-medium">{c.issue}</p>

                <p className="text-sm text-gray-500">
                  Room {c.room}
                </p>
              </div>

              <div className="flex items-center gap-3">

                <StatusBadge status={c.status}/>

                {c.status !== "Solved" && (
                  <button
                    onClick={()=>markSolved(c.id)}
                    className="bg-green-600 text-white px-3 py-1 rounded-lg"
                  >
                    Solve
                  </button>
                )}

              </div>

            </div>

          ))}

        </div>

      </Card>

    </AppShell>

  )

}
