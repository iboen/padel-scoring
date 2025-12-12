import { useParams } from 'react-router-dom';

const ScoringPage = () => {
    const { id } = useParams();

    return (
        <div className="flex min-h-screen items-center justify-center bg-slate-50 px-6">
            <div className="card w-full max-w-md text-center">
                <p className="mb-2 text-sm font-semibold uppercase tracking-wide text-slate-500">Scoring</p>
                <h1 className="mb-3 text-2xl font-bold text-slate-900">Match Score</h1>
                <p className="text-slate-600">
                    Protected placeholder for match <span className="font-semibold">{id ?? 'unknown'}</span>. Add live scoring UI here.
                </p>
            </div>
        </div>
    );
};

export default ScoringPage;
