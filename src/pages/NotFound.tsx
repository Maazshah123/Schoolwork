import { useLocation } from "react-router-dom";
import { useEffect } from "react";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error("404 Error: User attempted to access non-existent route:", location.pathname);
  }, [location.pathname]);

  return (
    <div className="flex min-h-dvh items-center justify-center bg-muted px-4 pb-[env(safe-area-inset-bottom)] pt-[env(safe-area-inset-top)]">
      <div className="max-w-md text-center">
        <h1 className="mb-3 text-3xl font-bold sm:mb-4 sm:text-4xl">404</h1>
        <p className="mb-4 text-lg text-muted-foreground sm:text-xl">Oops! Page not found</p>
        <a
          href="/"
          className="inline-flex min-h-11 items-center justify-center rounded-full bg-primary px-6 py-2.5 font-semibold text-primary-foreground no-underline hover:opacity-90"
        >
          Return to Home
        </a>
      </div>
    </div>
  );
};

export default NotFound;
