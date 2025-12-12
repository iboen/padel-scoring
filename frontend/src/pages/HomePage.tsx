import { Link } from 'react-router-dom';

const HomePage = () => {
    return (
        <div className="flex min-h-screen items-center justify-center bg-slate-50 px-6">
            <div className="card w-full max-w-2xl">
                <p className="mb-2 text-sm font-semibold uppercase tracking-wide text-slate-500">Padel Scoring</p>
                <h1 className="mb-3 text-3xl font-bold text-slate-900">Welcome</h1>
                <p className="mb-6 text-slate-600">
                    Placeholder shell for the padel scoring experience. Use the links below to explore the scaffolded routes.
                </p>
                <div className="grid gap-3 sm:grid-cols-2">
                    <Link to="/login" className="rounded-lg border border-slate-200 px-4 py-3 hover:border-slate-300">
                        Login
                    </Link>
                    <Link to="/signup" className="rounded-lg border border-slate-200 px-4 py-3 hover:border-slate-300">
                        Sign Up
                    </Link>
                    <Link to="/profile" className="rounded-lg border border-slate-200 px-4 py-3 hover:border-slate-300">
                        Profile (protected)
                    </Link>
                    <Link to="/match/new" className="rounded-lg border border-slate-200 px-4 py-3 hover:border-slate-300">
                        New Match (protected)
                    </Link>
                    <Link to="/match/demo" className="rounded-lg border border-slate-200 px-4 py-3 hover:border-slate-300">
                        Match Score (protected)
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default HomePage;
