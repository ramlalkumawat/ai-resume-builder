// NotFoundPage catches unknown routes and guides users back to the app.
import { Link } from "react-router-dom";
import Button from "../components/ui/Button";

export default function NotFoundPage() {
  return (
    <main className="app-shell grid min-h-screen place-items-center px-4 text-center">
      <div>
        <p className="text-sm font-bold uppercase tracking-wide text-teal-600">404</p>
        <h1 className="mt-2 text-3xl font-black tracking-normal text-slate-950 dark:text-white">Page not found</h1>
        <p className="mt-3 text-slate-500 dark:text-slate-400">This route does not exist in the resume builder.</p>
        <Link to="/dashboard">
          <Button className="mt-6">Go to dashboard</Button>
        </Link>
      </div>
    </main>
  );
}
