import { useCheckoutOrderForm } from '@/features/order-checkout/model/hooks/useCheckoutOrderForm';
import { formatPrice } from '@/shared/utils/formatPrice';

export const CheckoutOrderForm = () => {
  const {
    name,
    phone,
    email,
    comment,
    errors,
    setName,
    setPhone,
    setEmail,
    setComment,
    submit,
    isSubmitting,
    isSubmitDisabled,
    successMessage,
    serverError,
    totalPrice,
  } = useCheckoutOrderForm();

  return (
    <div className="rounded-2xl border border-gray-200 bg-white p-5 md:p-6 sticky top-24">
      <h2 className="text-xl font-bold text-gray-900">Оформление</h2>
      <p className="mt-1 text-sm text-gray-600">Сумма заказа: {formatPrice(totalPrice)} ₽</p>

      <form onSubmit={submit} className="mt-5 space-y-3">
        <div>
          <label className="mb-1 block text-xs text-gray-700">
            Имя <span className="text-red-600">*</span>
          </label>
          <input
            type="text"
            value={name}
            onChange={(event) => setName(event.target.value)}
            placeholder="Ваше имя"
            className="w-full rounded-lg border border-gray-200 px-3 py-2 text-sm text-gray-900"
          />
          {errors.name ? <p className="mt-1 text-xs text-red-600">{errors.name}</p> : null}
        </div>

        <div>
          <label className="mb-1 block text-xs text-gray-700">
            Телефон <span className="text-red-600">*</span>
          </label>
          <input
            type="tel"
            value={phone}
            onChange={(event) => setPhone(event.target.value)}
            placeholder="+7 (999) 123-45-67"
            className="w-full rounded-lg border border-gray-200 px-3 py-2 text-sm text-gray-900"
          />
          {errors.phone ? <p className="mt-1 text-xs text-red-600">{errors.phone}</p> : null}
        </div>

        <div>
          <label className="mb-1 block text-xs text-gray-700">
            Email <span className="text-gray-400">(необязательно)</span>
          </label>
          <input
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            placeholder="email@example.com"
            className="w-full rounded-lg border border-gray-200 px-3 py-2 text-sm text-gray-900"
          />
          {errors.email ? <p className="mt-1 text-xs text-red-600">{errors.email}</p> : null}
        </div>

        <label className="mb-1 block text-xs text-gray-700">
          Комментарий <span className="text-gray-400">(необязательно)</span>
        </label>
        <textarea
          value={comment}
          onChange={(event) => setComment(event.target.value)}
          placeholder="Комментарий к заказу"
          rows={4}
          className="w-full rounded-lg border border-gray-200 px-3 py-2 text-sm text-gray-900 resize-none"
        />

        <button
          type="submit"
          disabled={isSubmitDisabled}
          className="w-full rounded-lg bg-accent-pink px-4 py-2.5 text-sm font-semibold text-gray-900 disabled:opacity-60 disabled:cursor-not-allowed hover:opacity-90 transition-opacity"
        >
          {isSubmitting ? 'Оформляем...' : 'Оформить заказ'}
        </button>

        <p className="text-xs text-red-600">
          <span className="font-semibold">*</span> — обязательное поле
        </p>
      </form>

      {successMessage ? <p className="mt-3 text-xs text-green-700">{successMessage}</p> : null}
      {serverError ? <p className="mt-3 text-xs text-red-600">{serverError}</p> : null}
    </div>
  );
};
