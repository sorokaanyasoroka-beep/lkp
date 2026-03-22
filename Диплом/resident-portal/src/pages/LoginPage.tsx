import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Eye, EyeOff } from 'lucide-react';

export default function LoginPage() {
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    navigate('/');
  };

  return (
    <div className="min-h-screen bg-[var(--color-bg-accent-subtle)] flex items-center justify-center p-4">
      <div className="w-full max-w-[374px] flex flex-col items-center gap-12">
        <h1 className="text-[40px] font-bold leading-[48px] text-[var(--color-content-primary)] text-center">
          личный кабинет проживающего
        </h1>
        <form
          onSubmit={handleSubmit}
          className="w-full bg-white rounded-xl p-6 shadow-sm"
        >
          <div className="flex flex-col gap-6">
            <div className="flex flex-col gap-2">
              <label
                htmlFor="login"
                className="text-base font-semibold text-[var(--color-content-primary)]"
              >
                Логин
              </label>
              <input
                id="login"
                type="text"
                placeholder="Логин"
                className="w-full px-4 py-2.5 border border-[var(--color-stroke-primary)] rounded-xl text-base text-[var(--color-content-primary)] placeholder:text-[var(--color-content-secondary)] focus:outline-none focus:ring-2 focus:ring-[var(--color-bg-accent)] focus:border-transparent"
              />
            </div>
            <div className="flex flex-col gap-2">
              <label
                htmlFor="password"
                className="text-base font-semibold text-[var(--color-content-primary)]"
              >
                Пароль
              </label>
              <div className="relative">
                <input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  placeholder="Пароль"
                  className="w-full px-4 py-2.5 pr-12 border border-[var(--color-stroke-primary)] rounded-xl text-base text-[var(--color-content-primary)] placeholder:text-[var(--color-content-secondary)] focus:outline-none focus:ring-2 focus:ring-[var(--color-bg-accent)] focus:border-transparent"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-2 top-1/2 -translate-y-1/2 p-2 rounded-full hover:bg-gray-100 transition-colors"
                  aria-label={showPassword ? 'Скрыть пароль' : 'Показать пароль'}
                >
                  {showPassword ? (
                    <EyeOff className="w-6 h-6 text-[var(--color-content-secondary)]" strokeWidth={1.5} />
                  ) : (
                    <Eye className="w-6 h-6 text-[var(--color-content-secondary)]" strokeWidth={1.5} />
                  )}
                </button>
              </div>
            </div>
            <button
              type="submit"
              className="w-full py-2.5 px-4 border border-[var(--color-stroke-primary)] rounded-xl font-semibold text-base text-[var(--color-content-primary)] hover:bg-gray-50 transition-colors"
            >
              Войти через учетную запись УрФУ
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
