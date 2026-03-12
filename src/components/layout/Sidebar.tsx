import { Home, Users, AlertCircle, Wallet } from "lucide-react";
import { Link } from "react-router-dom";

export default function Sidebar() {

  return (

    <aside className="hidden md:flex flex-col w-64 bg-white dark:bg-neutral-900 border-r border-neutral-200 dark:border-neutral-800">

      <div className="p-6 text-xl font-semibold">
        HostelOS
      </div>

      <nav className="flex flex-col gap-2 px-4">

        <Link
          to="/student"
          className="flex items-center gap-3 p-3 rounded-xl hover:bg-neutral-100 dark:hover:bg-neutral-800"
        >
          <Home size={18}/>
          Dashboard
        </Link>

        <Link
          to="/student/complaints"
          className="flex items-center gap-3 p-3 rounded-xl hover:bg-neutral-100 dark:hover:bg-neutral-800"
        >
          <AlertCircle size={18}/>
          Complaints
        </Link>

        <Link
          to="/student/payments"
          className="flex items-center gap-3 p-3 rounded-xl hover:bg-neutral-100 dark:hover:bg-neutral-800"
        >
          <Wallet size={18}/>
          Payments
        </Link>

        <Link
          to="/student/profile"
          className="flex items-center gap-3 p-3 rounded-xl hover:bg-neutral-100 dark:hover:bg-neutral-800"
        >
          <Users size={18}/>
          Profile
        </Link>

      </nav>

    </aside>
  )
}
