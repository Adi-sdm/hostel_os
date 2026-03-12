import AppShell from "../components/layout/AppShell"
import Card from "../components/ui/Card"
import Button from "../components/ui/Button"
import StatusBadge from "../components/ui/StatusBadge"

export default function StudentDashboard(){

  return(

    <AppShell>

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

          <div className="flex justify-between items-center">

            <p>Fan not working</p>

            <StatusBadge status="Pending"/>

          </div>

        </Card>

      </div>

    </AppShell>

  )

}
