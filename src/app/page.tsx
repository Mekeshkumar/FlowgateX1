
import { Button } from '@/components/ui/button';

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-gray-100 dark:bg-gray-900">
      <div className="max-w-md rounded-lg bg-white p-8 shadow-md dark:bg-gray-800">
        <h1 className="mb-4 text-3xl font-bold text-gray-900 dark:text-gray-100">
          Welcome to your new app!
        </h1>
        <p className="mb-6 text-gray-600 dark:text-gray-400">
          This is a starter template for a Next.js app with TypeScript,
          Tailwind CSS, and some basic components.
        </p>
        <Button>Get Started</Button>
      </div>
    </main>
  );
}
