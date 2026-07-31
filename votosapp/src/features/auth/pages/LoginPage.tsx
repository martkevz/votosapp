import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../AuthContext';
import { Loader } from 'lucide-react';

const LoginPage = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const { signIn, user, isAdmin } = useAuth();
    const navigate = useNavigate();

    useEffect(() => {
        if (!loading && user && isAdmin) {
            navigate('/dashboard', { replace: true });
        }
    }, [user, isAdmin, loading, navigate]);

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setError('');
        setLoading(true);

        try {
            await signIn(email, password);
            // Después del login, el contexto se actualizará y la redirección ocurrirá automáticamente
        } catch (err) {
            setError((err as Error).message);
        } finally {
            setLoading(false);
        }
    };

    if (loading) {
        return (
            <div className="flex min-h-screen items-center justify-center">
                <Loader className="h-8 w-8 animate-spin text-[var(--purple)]" />
            </div>
        );
    }

    return (
        <div className="flex min-h-screen items-center justify-center bg-[var(--background)] px-4">
            <div className="w-full max-w-md rounded-2xl border border-white/10 bg-white/5 p-8 backdrop-blur-xl">
                <h1 className="mb-6 text-center text-3xl font-bold text-[var(--gold)]">
                    Reina de la Escuela 2026
                </h1>
                <h2 className="mb-8 text-center text-xl text-white/80">Iniciar sesión</h2>

                <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                        <label className="mb-2 block text-sm font-medium text-white/70">Correo electrónico</label>
                        <input
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                            className="w-full rounded-lg border border-white/10 bg-white/5 px-4 py-3 text-white placeholder-white/30 outline-none transition focus:border-[var(--purple)] focus:ring-2 focus:ring-[var(--purple)]"
                            placeholder="admin@escuela.com"
                            disabled={loading}
                        />
                    </div>

                    <div>
                        <label className="mb-2 block text-sm font-medium text-white/70">Contraseña</label>
                        <input
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                            className="w-full rounded-lg border border-white/10 bg-white/5 px-4 py-3 text-white placeholder-white/30 outline-none transition focus:border-[var(--purple)] focus:ring-2 focus:ring-[var(--purple)]"
                            placeholder="••••••••"
                            disabled={loading}
                        />
                    </div>

                    {error && (
                        <div className="rounded-lg bg-red-500/10 p-3 text-sm text-red-400">
                            {error}
                        </div>
                    )}

                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full rounded-lg bg-[var(--purple)] py-3 font-medium text-white shadow-[0_0_25px_rgba(157,78,221,0.5)] transition hover:shadow-[0_0_40px_rgba(157,78,221,0.7)] disabled:opacity-50"
                    >
                        {loading ? <Loader className="mx-auto animate-spin" /> : 'Ingresar'}
                    </button>

                    <Link
                        to="/"
                        className="block w-full rounded-lg bg-red-600 py-3 text-center font-medium text-white transition shadow-[0_0_25px_rgba(220,38,38,0.5)] hover:bg-red-500 hover:shadow-[0_0_40px_rgba(220,38,38,0.7)]"
                    >
                        Cancelar
                    </Link>
                </form>
            </div>
        </div>
    );
};

export default LoginPage;