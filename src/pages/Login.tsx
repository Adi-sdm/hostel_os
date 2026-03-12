import { useNavigate } from "react-router-dom";

export default function Login() {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col items-center justify-center h-screen gap-4">

      <h1 className="text-3xl font-semibold">
        HostelOS Login
      </h1>

      <button
        onClick={() => navigate("/student")}
        className="bg-purple-600 text-white px-6 py-2 rounded-xl"
      >
        Login as Student
      </button>

      <button
        onClick={() => navigate("/caretaker")}
        className="bg-purple-600 text-white px-6 py-2 rounded-xl"
      >
        Login as Caretaker
      </button>

      <button
        onClick={() => navigate("/warden")}
        className="bg-purple-600 text-white px-6 py-2 rounded-xl"
      >
        Login as Warden
      </button>

      <button
        onClick={() => navigate("/principal")}
        className="bg-purple-600 text-white px-6 py-2 rounded-xl"
      >
        Login as Principal
      </button>

    </div>
  );
}
