import AppShell from "../components/layout/AppShell"

export default function StudentDashboard(){

  return(

    <AppShell>

      <h1 className="text-2xl font-semibold mb-6">
        Student Dashboard
      </h1>

      <div className="grid md:grid-cols-2 gap-6">

        <div className="bg-white dark:bg-neutral-900 rounded-3xl shadow p-6">

          <h2 className="font-semibold mb-3">
            Pending Dues
          </h2>

          <p>Mess Fee: ₹2500</p>
          <p>Maintenance: ₹1200</p>

          <button className="mt-4 bg-purple-600 text-white px-4 py-2 rounded-xl">
            Pay Now
          </button>

        </div>

        <div className="bg-white dark:bg-neutral-900 rounded-3xl shadow p-6">

          <h2 className="font-semibold mb-3">
            Complaints
          </h2>

          <p>Fan not working — Pending</p>

        </div>

      </div>

    </AppShell>

  )

}
