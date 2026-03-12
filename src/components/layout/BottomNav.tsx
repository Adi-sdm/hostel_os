import { Home, AlertCircle, Wallet, User } from "lucide-react";
import { Link } from "react-router-dom";

export default function BottomNav(){

  return(

    <div className="fixed bottom-0 left-0 right-0 md:hidden bg-white dark:bg-neutral-900 border-t border-neutral-200 dark:border-neutral-800 flex justify-around py-3">

      <Link to="/student">
        <Home size={22}/>
      </Link>

      <Link to="/student/complaints">
        <AlertCircle size={22}/>
      </Link>

      <Link to="/student/payments">
        <Wallet size={22}/>
      </Link>

      <Link to="/student/profile">
        <User size={22}/>
      </Link>

    </div>

  )
}
