import BottomNav from "./BottomNav"
import Sidebar from "./Sidebar"
import TopBar from "./TopBar"

export default function AppShell({children}:{children:React.ReactNode}){

  return(

    <div className="flex h-screen bg-neutral-50 dark:bg-neutral-950 text-neutral-900 dark:text-neutral-100">

      <Sidebar/>

      <div className="flex flex-col flex-1">

        <TopBar/>

        <main className="flex-1 overflow-y-auto p-6 pb-20">
          {children}
        </main>

        <BottomNav/>

      </div>

    </div>

  )

}
