// AppHeader provides navigation actions shared by dashboard and builder pages.
import { Link, useNavigate } from "react-router-dom";
import { LogOut, Moon, Sun } from "lucide-react";
import Button from "../ui/Button";
import { useAuth } from "../../context/AuthContext";
import { useTheme } from "../../context/ThemeContext";

export default function AppHeader() {
  const { logout, user } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    navigate("/login");
  }

  return (
    <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/90 backdrop-blur dark:border-slate-800 dark:bg-slate-950/90">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
        <Link className="flex items-center gap-3" to="/dashboard">
          <span className="grid h-10 w-10 place-items-center rounded-lg bg-teal-600 font-black text-white">AI</span>
          <span className="hidden text-sm font-bold text-slate-900 dark:text-white sm:block">Resume Builder</span>
        </Link>
        <div className="flex items-center gap-2">
          <span className="hidden text-sm text-slate-500 dark:text-slate-400 md:inline">{user?.email}</span>
          <Button aria-label="Toggle theme" icon={theme === "dark" ? Sun : Moon} onClick={toggleTheme} variant="secondary" />
          <Button icon={LogOut} onClick={handleLogout} variant="ghost">
            Logout
          </Button>
        </div>
      </div>
    </header>
  );
}
