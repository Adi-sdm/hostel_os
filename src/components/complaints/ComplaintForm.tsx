import { useState } from "react"
import Button from "../ui/Button"

export default function ComplaintForm({
  onClose,
  onSubmit
}: any) {

  const [issue,setIssue] = useState("")
  const [description,setDescription] = useState("")

  function handleSubmit(){

    const newComplaint = {
      id: Date.now(),
      issue,
      description,
      room: "A12",
      status: "Pending"
    }

    onSubmit(newComplaint)

    onClose()
  }

  return(

    <div className="fixed inset-0 bg-black/30 flex items-center justify-center">

      <div className="bg-white rounded-2xl p-6 w-96 space-y-4">

        <h2 className="text-lg font-semibold">
          Raise Complaint
        </h2>

        <input
          placeholder="Issue"
          className="w-full border p-2 rounded"
          value={issue}
          onChange={(e)=>setIssue(e.target.value)}
        />

        <textarea
          placeholder="Description"
          className="w-full border p-2 rounded"
          value={description}
          onChange={(e)=>setDescription(e.target.value)}
        />

        <div className="flex justify-end gap-2">

          <Button onClick={onClose}>
            Cancel
          </Button>

          <Button onClick={handleSubmit}>
            Submit
          </Button>

        </div>

      </div>

    </div>

  )

}
