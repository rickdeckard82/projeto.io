import { FormEvent, useCallback, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { forgotPassword, resetPassword } from '../api/auth';
import { Button } from '../components/common/Button';
import { Turnstile, turnstileEnabled } from '../components/common/Turnstile';
import { AuthWaves } from '../components/common/AuthWaves';
import logo from '../assets/projeto-io-logo.svg';
import { APP_VERSION } from '../lib/appInfo';

const INPUT_CLASS =
  'mb-3 w-full rounded-md border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-slate-100';

/** Sem token na URL, pede o link por e-mail; com `#token=` (o link recebido), define a senha nova. */
export function ResetPasswordPage() {
  const token = new URLSearchParams(useLocation().hash.slice(1)).get('token');

  return (
    <div className="relative flex h-screen flex-col items-center overflow-hidden">
      <AuthWaves />
      <div className="relative z-10 flex flex-1 flex-col items-center justify-center gap-8">
        <img src={logo} alt="Projeto.io" className="h-24 w-auto" />
        <div className="w-full max-w-sm rounded-lg border border-slate-800 bg-slate-900 p-6">
          {token ? <NewPasswordForm key={token} token={token} /> : <RequestLinkForm />}
          <p className="mt-3 text-center text-xs text-slate-500">
            <Link to="/login" className="text-indigo-400">
              Ir para o login
            </Link>
          </p>
        </div>
      </div>

      <footer className="relative z-10 pb-6 text-center text-xs text-slate-600">
        H2NODE © 2026 Projeto.io • v{APP_VERSION}
        <br />
        <Link to="/privacidade" target="_blank" className="hover:text-slate-400">
          Política de Privacidade
        </Link>
      </footer>
    </div>
  );
}

function RequestLinkForm() {
  const [email, setEmail] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [message, setMessage] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [turnstileToken, setTurnstileToken] = useState<string | null>(null);
  const [turnstileKey, setTurnstileKey] = useState(0);
  const handleTurnstile = useCallback((t: string | null) => setTurnstileToken(t), []);

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      setMessage((await forgotPassword(email, turnstileToken)).message);
    } catch (err: any) {
      setError(err?.response?.data?.message || 'Não foi possível enviar o link.');
      setTurnstileToken(null);
      setTurnstileKey((k) => k + 1);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={onSubmit}>
      <h1 className="mb-2 text-lg font-semibold text-slate-100">Redefinir senha</h1>
      {message ? (
        <p className="text-sm text-slate-400">{message}</p>
      ) : (
        <>
          <p className="mb-4 text-xs text-slate-400">Informe seu e-mail para receber o link de redefinição.</p>
          {error && <p className="mb-3 text-sm text-red-400">{error}</p>}
          <label htmlFor="reset-email" className="mb-1 block text-xs text-slate-400">
            E-mail
          </label>
          <input
            id="reset-email"
            type="email"
            required
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className={INPUT_CLASS}
          />
          <Turnstile key={turnstileKey} onToken={handleTurnstile} />
          <Button type="submit" disabled={loading || (turnstileEnabled && !turnstileToken)} className="w-full">
            {loading ? 'Enviando...' : 'Enviar link'}
          </Button>
        </>
      )}
    </form>
  );
}

function NewPasswordForm({ token }: { token: string }) {
  const [password, setPassword] = useState('');
  const [confirmation, setConfirmation] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [message, setMessage] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (password !== confirmation) {
      setError('As senhas não conferem.');
      return;
    }
    setError(null);
    setLoading(true);
    try {
      setMessage((await resetPassword(token, password)).message);
    } catch (err: any) {
      setError(err?.response?.data?.message || 'Não foi possível redefinir a senha.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={onSubmit}>
      <h1 className="mb-4 text-lg font-semibold text-slate-100">Definir nova senha</h1>
      {message ? (
        <p className="text-sm text-slate-400">{message}</p>
      ) : (
        <>
          {error && <p className="mb-3 text-sm text-red-400">{error}</p>}
          <label htmlFor="new-password" className="mb-1 block text-xs text-slate-400">
            Nova senha (mínimo de 8 caracteres)
          </label>
          <input
            id="new-password"
            type="password"
            required
            minLength={8}
            autoComplete="new-password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className={INPUT_CLASS}
          />
          <label htmlFor="confirm-password" className="mb-1 block text-xs text-slate-400">
            Confirme a nova senha
          </label>
          <input
            id="confirm-password"
            type="password"
            required
            autoComplete="new-password"
            value={confirmation}
            onChange={(e) => setConfirmation(e.target.value)}
            className={INPUT_CLASS}
          />
          <p className="mb-4 text-xs text-slate-500">
            As sessões abertas, os dispositivos confiáveis e as chaves de API da conta serão encerrados.
          </p>
          <Button type="submit" disabled={loading} className="w-full">
            {loading ? 'Salvando...' : 'Salvar nova senha'}
          </Button>
          {error && (
            <p className="mt-3 text-center text-xs">
              <Link to="/reset-password" className="text-indigo-400">
                Pedir um novo link
              </Link>
            </p>
          )}
        </>
      )}
    </form>
  );
}
