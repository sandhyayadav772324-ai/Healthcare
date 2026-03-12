import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Home, ArrowRight } from "lucide-react";

const NotFound = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-950 dark:to-slate-900 px-4">
      <div className="text-center max-w-md">
        <div className="mb-6">
          <p className="text-6xl font-bold bg-gradient-to-r from-blue-600 to-emerald-600 bg-clip-text text-transparent">
            404
          </p>
          <h1 className="text-3xl font-bold mt-2">Page Not Found</h1>
          <p className="text-slate-600 dark:text-slate-400 mt-2">
            The page you're looking for doesn't exist. Let's get you back on track.
          </p>
        </div>

        <div className="space-y-3">
          <Link to="/dashboard">
            <Button className="w-full bg-gradient-to-r from-blue-500 to-emerald-500 text-white hover:opacity-90">
              <Home className="h-4 w-4 mr-2" />
              Go to Dashboard
            </Button>
          </Link>
          <Link to="/">
            <Button variant="outline" className="w-full">
              <ArrowRight className="h-4 w-4 mr-2" />
              Back to Home
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default NotFound;
