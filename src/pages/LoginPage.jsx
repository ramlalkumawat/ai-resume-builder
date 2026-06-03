// LoginPage provides dummy authentication and introduces the product value quickly.
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { FileText, Lock, Sparkles } from "lucide-react";
import Button from "../components/ui/Button";
import InputField from "../components/ui/InputField";
import { useAuth } from "../context/AuthContext";
import { useToast } from "../context/ToastContext";
import { validateEmail, validateRequired } from "../utils/validation";

export default function LoginPage() {
  const [form, setForm] = useState({ name: "Resume Creator", email: "creator@example.com" });
  const [errors, setErrors] = useState({});
  const { isLoading, login } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();

  async function handleSubmit(event) {
    event.preventDefault();
    const nextErrors = {
      name: validateRequired(form.name, "Name"),
      email: validateEmail(form.email),
    };
    setErrors(nextErrors);
    if (Object.values(nextErrors).some(Boolean)) return;
    await login(form);
    showToast("Welcome back. Your resumes are ready.");
    navigate("/dashboard");
  }

  return (
    <main className="app-shell grid min-h-screen lg:grid-cols-[0.9fr_1.1fr]">
      <section className="flex flex-col justify-between bg-slate-950 px-6 py-8 text-white sm:px-10">
        <div className="flex items-center gap-3">
          <span className="grid h-11 w-11 place-items-center rounded-lg bg-teal-500 font-black">AI</span>
          <span className="font-bold">Resume Builder</span>
        </div>
        <div className="my-16 max-w-xl">
          <p className="mb-4 inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-sm text-teal-100">
            <Sparkles className="h-4 w-4" aria-hidden="true" />
            Smart writing help for modern careers
          </p>
          <h1 className="text-4xl font-black leading-tight tracking-normal sm:text-5xl">Build resumes that look polished and read clearly.</h1>
          <p className="mt-5 text-base leading-7 text-slate-300">
            Create role-focused resumes, reorder sections, preview templates, and download a PDF from one responsive workspace.
          </p>
        </div>
        <div className="grid gap-3 text-sm text-slate-300 sm:grid-cols-3">
          <span className="inline-flex items-center gap-2"><FileText className="h-4 w-4 text-teal-300" /> Templates</span>
          <span className="inline-flex items-center gap-2"><Sparkles className="h-4 w-4 text-teal-300" /> Suggestions</span>
          <span className="inline-flex items-center gap-2"><Lock className="h-4 w-4 text-teal-300" /> Local data</span>
        </div>
      </section>
      <section className="flex items-center justify-center px-4 py-10">
        <form className="panel w-full max-w-md space-y-5 p-6 animate-fade-in" onSubmit={handleSubmit}>
          <div>
            <h2 className="text-2xl font-black tracking-normal text-slate-900 dark:text-white">Sign in</h2>
            <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">Use any name and email. This is a dummy auth flow.</p>
          </div>
          <InputField error={errors.name} label="Name" onChange={(event) => setForm({ ...form, name: event.target.value })} value={form.name} />
          <InputField error={errors.email} label="Email" onChange={(event) => setForm({ ...form, email: event.target.value })} type="email" value={form.email} />
          <Button className="w-full" isLoading={isLoading} type="submit">
            Continue to dashboard
          </Button>
        </form>
      </section>
    </main>
  );
}
