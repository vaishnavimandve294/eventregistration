import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-600 px-4">
      <div className="text-center text-white max-w-xl">
        <h1 className="text-5xl font-extrabold mb-4">
          Welcome to Tech Event 2026 🚀
        </h1>

        <p className="text-lg opacity-90 mb-8">
          Learn. Build. Connect.  
          Join us for an exciting tech experience!
        </p>

        <Link
          href="/register"
          className="inline-block bg-white text-indigo-600 px-8 py-4 rounded-full font-bold text-lg hover:scale-110 transition shadow-lg"
        >
          Continue → Register
        </Link>
      </div>
    </div>
  );
}
