export default function Button({
  children,
  onClick
}:{
  children:React.ReactNode
  onClick?:()=>void
}){

  return(

    <button
      onClick={onClick}
      className="bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded-xl transition"
    >
      {children}
    </button>

  )

}
