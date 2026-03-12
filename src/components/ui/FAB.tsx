export default function FAB({ onClick }: { onClick?: () => void }) {

  return (

    <button
      onClick={onClick}
      className="fixed bottom-6 right-6 bg-purple-600 hover:bg-purple-700 text-white w-14 h-14 rounded-full shadow-lg text-2xl flex items-center justify-center"
    >
      +
    </button>

  )

}
