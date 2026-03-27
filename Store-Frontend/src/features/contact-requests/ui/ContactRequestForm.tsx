import { useContactRequestForm } from '@/features/contact-requests/model/hooks/useContactRequestForm';

export const ContactRequestForm = () => {
  const {
    name,
    phone,
    setName,
    setPhone,
    errors,
    successMessage,
    serverError,
    isSubmitting,
    submit,
  } = useContactRequestForm();

  return (
    <div>
      <h3 className="font-semibold text-gray-900 text-base mb-4">Быстрая заявка</h3>
      <form onSubmit={submit} className="space-y-3">
        <div>
          <input
            type="text"
            value={name}
            onChange={(event) => setName(event.target.value)}
            placeholder="Ваше имя"
            autoComplete="name"
            className="w-full rounded-lg border border-gray-200 px-3 py-2 text-sm text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-accent-sage/40"
          />
          {errors.name ? (
            <p className="mt-1 text-xs text-red-600">{errors.name}</p>
          ) : null}
        </div>

        <div>
          <input
            type="tel"
            value={phone}
            onChange={(event) => setPhone(event.target.value)}
            placeholder="+7 (999) 123-45-67"
            autoComplete="tel"
            className="w-full rounded-lg border border-gray-200 px-3 py-2 text-sm text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-accent-sage/40"
          />
          {errors.phone ? (
            <p className="mt-1 text-xs text-red-600">{errors.phone}</p>
          ) : null}
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full rounded-lg bg-accent-sage px-3 py-2 text-sm font-medium text-gray-900 transition-colors hover:bg-accent-sage disabled:opacity-60 disabled:cursor-not-allowed"
        >
          {isSubmitting ? 'Отправляем...' : 'Оставить заявку'}
        </button>
      </form>

      {successMessage ? (
        <p className="mt-3 text-xs text-green-700">{successMessage}</p>
      ) : null}

      {serverError ? (
        <p className="mt-3 text-xs text-red-600">{serverError}</p>
      ) : null}
    </div>
  );
};
