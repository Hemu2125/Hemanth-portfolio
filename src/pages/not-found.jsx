import { Link } from "wouter";
import { useTheme } from "@/hooks/use-theme";
import Navbar from "@/components/Navbar";
import Cursor from "@/components/Cursor";

export default function NotFound() {
  const { theme, toggleTheme } = useTheme();

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col items-center justify-center">
      <Cursor />
      <Navbar theme={theme} toggleTheme={toggleTheme} />
      <div className="text-center mt-20">
        <h1 className="text-9xl font-display font-black text-transparent bg-clip-text bg-gradient-to-br from-accent-blue to-accent-purple">
          404
        </h1>
        <h2 className="text-3xl font-bold mt-4 mb-6">Page Not Found</h2>
        <p className="text-muted-foreground mb-10 max-w-md mx-auto">
          The page you are looking for doesn't exist or has been moved.
        </p>
        <Link
          href="/"
          className="px-8 py-4 rounded-full bg-gradient-to-r from-accent-blue to-accent-purple text-white font-semibold inline-block hover:shadow-lg hover:shadow-accent-blue/25 hover:-translate-y-1 transition-all duration-300"
        >
          Return Home
        </Link>
      </div>
    </div>
  );
}
