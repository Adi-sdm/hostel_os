export type Complaint = {
  id: number
  issue: string
  description: string
  room: string
  status: string
}

export const initialComplaints: Complaint[] = [
  {
    id: 1,
    issue: "Fan not working",
    description: "Ceiling fan stopped spinning",
    room: "A12",
    status: "Pending"
  }
]

