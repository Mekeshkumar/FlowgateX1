"use client";
import { useAuth } from "@/hooks/use-auth";
import { getAuth, signOut } from "firebase/auth";
import { useRouter } from "next/navigation";
import { app } from "@/lib/firebase/firebase";

const auth = getAuth(app);

export default function Dashboard() {
  const { user } = useAuth();
  const router = useRouter();

  const handleSignOut = async () => {
    await signOut(auth);
    router.push("/login");
  };

  if (!user) {
    router.push("/login");
    return null;
  }

  return (
    <div className="flex flex-col items-center justify-center min-h-screen py-2">
      <h1 className="text-2xl">Welcome, {user.email}</h1>
      <button onClick={handleSignOut} className="p-2 bg-red-500 text-white rounded-md mt-4">
        Sign Out
      </button>
    </div>
  );
}
