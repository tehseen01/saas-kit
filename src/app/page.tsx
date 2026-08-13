import Link from "next/link";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center gap-4 p-24">
      <div>
        <h1 className="text-3xl font-bold">Welcome to My App</h1>
      </div>
      <div className="flex gap-4">
        <Link href="/dashboard" className="text-blue-500 hover:underline">
          Go to Dashboard
        </Link>
        <Link href="/login" className="text-blue-500 hover:underline">
          Login
        </Link>
        <Link href="/register" className="text-blue-500 hover:underline">
          Register
        </Link>
      </div>
    </main>
  );
}
