import { useEffect } from "react";
import { useLocation, useNavigate } from "react-router";
import { usePuterStore } from "~/lib/puter";

export const meta = () => ([
    { title: "Resumind | Auth" },
    { name: "description", content: "Log into your account" },
])



const Auth = () => {
    const {isLoading, error, auth} = usePuterStore();
    const location = useLocation();
    const searchParams = new URLSearchParams(location.search);
    const hasNext = searchParams.has("next");
    const requestedNext = searchParams.get("next");
    const next =
        requestedNext?.startsWith("/") && !requestedNext.startsWith("//")
            ? requestedNext
            : "/";
    const navigate = useNavigate(); 
    const handleSignIn = () => {
        if (!hasNext) {
            navigate("/auth?next=/", { replace: true });
        }
        void auth.signIn();
    };

    useEffect(() => {
        if (hasNext && !isLoading && auth.isAuthenticated) {
            navigate(next, { replace: true });
        }
    }, [auth.isAuthenticated, hasNext, isLoading, navigate, next]);

  return (
    <main className="bg-[url('/images/bg-auth.svg')] bg-cover min-h-screen flex items-center justify-center"> 
    <div className="gradient-border shadow-lg">
        <section className="flex flex-col gap-8 bg-white rounded-2xl p-10">
            <div className="flex flex-col items-center gap-2 text-center">
                <h1>Welcome</h1>
                <h2>
                    {auth.isAuthenticated
                        ? "You are signed in to your Puter account"
                        : "Log In to Continue Your Job Journey"}
                </h2>
            </div>
            <div>
                {isLoading || (auth.isAuthenticated && hasNext) ? (
                    <button className="auth-button animate-pulse" disabled>
                        <p>
                            {auth.isAuthenticated
                                ? hasNext
                                    ? "Redirecting..."
                                    : "Signing out..."
                                : "Please wait..."}
                        </p>
                    </button>
                ) : auth.isAuthenticated ? (
                    <button className="auth-button" onClick={auth.signOut} type="button">
                        <p>Log Out</p>
                    </button>
                ) : (
                    <button className="auth-button" onClick={handleSignIn} type="button">
                        <p>Log In</p>
                    </button>
                )}
                {error && <p className="mt-4 text-center text-red-600" role="alert">{error}</p>}
            </div>
        </section>
    </div>
    
    </main>
  )
}

export default Auth