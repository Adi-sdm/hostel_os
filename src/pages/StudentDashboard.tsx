import { useState } from "react"
import ComplaintList from "../components/complaints/ComplaintList"
import ComplaintForm from "../components/complaints/ComplaintForm"
import FAB from "../components/ui/FAB"
import AppShell from "../components/layout/AppShell"
import Card from "../components/ui/Card"
import Button from "../components/ui/Button"
import { useComplaints } from "../context/ComplaintContext"

export default function StudentDashboard() {

  const { complaints, addComplaint } = useComplaints()

  const [showForm,setShowForm] = useState(false)

  return (

    <div>

      <h1 className="text-2xl font-semibold mb-6">
        Student Dashboard
      </h1>

      <div className="grid md:grid-cols-2 gap-6">

        <Card title="Pending Dues">

          <p>Mess Fee: ₹2500</p>
          <p>Maintenance: ₹1200</p>

          <div className="mt-4">
            <Button>
              Pay Now
            </Button>
          </div>

        </Card>

        <Card title="Complaints">

          <ComplaintList complaints={complaints} />

        </Card>

      </div>

      <FAB onClick={()=>setShowForm(true)}/>

      {showForm && (
        <ComplaintForm
          onClose={()=>setShowForm(false)}
          onSubmit={addComplaint}
        />
      )}

    </div>

  )

}
