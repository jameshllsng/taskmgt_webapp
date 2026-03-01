import { AuthForm } from "./components/AuthForm";
import { useAuth } from "./hooks/useAuth";
import { Dashboard } from "./pages/Dashboard";

function App() {
  const { isAuthenticated } = useAuth();

  return (
    <div className="min-h-screen px-4 py-8">
      {isAuthenticated ? (
        <Dashboard />
      ) : (
        <div className="mx-auto flex min-h-[80vh] max-w-5xl items-center justify-center">
          <AuthForm />
        </div>
      )}
      <div className="mt-4 text-center text-xs text-slate-500">
        Portfolio MVP built with React, Express, PostgreSQL, JWT, and Tailwind.
      </div>
    </div>
  );
}

export default App;
