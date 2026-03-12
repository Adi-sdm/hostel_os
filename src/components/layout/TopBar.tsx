import { Moon, Sun } from "lucide-react";
import { useState, useEffect } from "react";

export default function TopBar() {

  const [dark,setDark] = useState(false)

  useEffect(() => {
    document.documentElement.classList.toggle("dark",dark)
  },[dark])

  return (
    <header className="flex items-center justify-between px-6 py-3 bg-white dark:bg-neutral-900 border-b border-neutral-200 dark:border-neutral-800">

      <h1 className="text-lg font-semibold">
        HostelOS
      </h1>

      <button
        onClick={() => setDark(!dark)}
        className="p-2 rounded-xl hover:bg-neutral-200 dark:hover:bg-neutral-800"
      >
        {dark ? <Sun size={18}/> : <Moon size={18}/>}
      </button>

    </header>
  )
}
