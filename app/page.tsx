import LoginButton from "@/components/LoginButton";

export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-50 text-gray-900 font-sans p-8">
      <main className="max-w-2xl text-center space-y-8">
        <h1 className="text-5xl font-extrabold tracking-tight text-indigo-600 sm:text-6xl">
          FollowUply
        </h1>
        <p className="text-xl text-gray-600">
          Never let a warm lead go cold. Automatically detect ghosted email threads and generate polite follow-ups with AI.
        </p>

        <div className="flex gap-4 justify-center">
          <LoginButton />
        </div>

        <div className="mt-12 p-6 bg-white rounded-xl shadow-sm border border-gray-100">
          <p className="text-sm text-gray-400 uppercase tracking-wider font-semibold">How it works</p>
          <ul className="mt-4 space-y-2 text-left text-gray-600 list-disc list-inside">
            <li>Connect your Gmail account</li>
            <li>We scan for threads where you sent the last email &gt; 3 days ago</li>
            <li>Review the list and clear the ones you want to follow up on</li>
            <li>Let AI write the perfect nudge for you</li>
          </ul>
        </div>
      </main>
    </div>
  );
}
