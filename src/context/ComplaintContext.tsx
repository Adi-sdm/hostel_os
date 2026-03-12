import { createContext, useContext, useState } from "react"
import { initialComplaints } from "../data/complaints"

const ComplaintContext = createContext<any>(null)

export function ComplaintProvider({ children }: any){

  const [complaints, setComplaints] = useState(initialComplaints)

  function addComplaint(c:any){
    setComplaints([c,...complaints])
  }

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

    <ComplaintContext.Provider
      value={{complaints,addComplaint,markSolved}}
    >
      {children}
    </ComplaintContext.Provider>

  )

}

export function useComplaints(){
  return useContext(ComplaintContext)
}
