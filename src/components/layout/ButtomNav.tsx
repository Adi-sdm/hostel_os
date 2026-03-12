import { Home, AlertCircle, CreditCard, User } from "lucide-react"

export default function BottomNav() {

  return (

    <div className="fixed bottom-0 left-0 right-0 bg-white border-t flex justify-around py-3">

      <button className="flex flex-col items-center text-sm">
        <Home size={20}/>
        Home
      </button>

      <button className="flex flex-col items-center text-sm">
        <AlertCircle size={20}/>
        Complaints
      </button>

      <button className="flex flex-col items-center text-sm">
        <CreditCard size={20}/>
        Payments
      </button>

      <button className="flex flex-col items-center text-sm">
        <User size={20}/>
        Profile
      </button>

    </div>

  )

}
