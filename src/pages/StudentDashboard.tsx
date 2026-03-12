import { useState } from "react"
import ComplaintList from "../components/complaints/ComplaintList"
import ComplaintForm from "../components/complaints/ComplaintForm"
import FAB from "../components/ui/FAB"
import { initialComplaints } from "../data/complaints"
import AppShell from "../components/layout/AppShell"
import Card from "../components/ui/Card"
import Button from "../components/ui/Button"
import StatusBadge from "../components/ui/StatusBadge"
export default function StudentDashboard() {
const [complaints,setComplaints] = useState(initialComplaints)
const [showForm,setShowForm] = useState(false)
function addComplaint(c:any){
  setComplaints([c,...complaints])
}
  return (
    <div className="space-y-6">

      <h1 className="text-2xl font-semibold">
        Student Dashboard
      </h1>

      <div className="grid md:grid-cols-2 gap-6">

        <div className="bg-white rounded-3xl shadow p-6">
          <h2 className="font-semibold mb-2">
            Pending Dues
          </h2>

          <p>Mess Fee: ₹2500</p>
          <p>Maintenance: ₹1200</p>

          <button className="mt-4 bg-purple-600 text-white px-4 py-2 rounded-xl">
            Pay Now
          </button>
        </div>

<FAB onClick={()=>setShowForm(true)}/>

{showForm && (
  <ComplaintForm
    onClose={()=>setShowForm(false)}
    onSubmit={addComplaint}
  />
)}
        <Card title="Complaints">

            <ComplaintList complaints={complaints} />

      </Card>
      </div>

    </div>
  );
}
