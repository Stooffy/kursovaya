import { useMemo, useState } from 'react';
import type { FormEvent } from 'react';
import { useMutation } from '@tanstack/react-query';
import { createCheckoutOrder } from '@/features/order-checkout/api/checkoutOrderApi';
import { useCart } from '@/features/cart-products';
import { RU_PHONE_REGEX, EMAIL_REGEX } from '@/shared/utils/validation';

interface FormErrors {
  name?: string;
  phone?: string;
  email?: string;
}

export const useCheckoutOrderForm = () => {
  const { items, clearCart, totalPrice } = useCart();

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [comment, setComment] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [successMessage, setSuccessMessage] = useState('');

  const mutation = useMutation({
    mutationFn: createCheckoutOrder,
    onSuccess: () => {
      clearCart();
      setSuccessMessage('Заказ оформлен. Мы скоро свяжемся с вами.');
      setErrors({});
    },
    onError: () => {
      setSuccessMessage('');
    },
  });

  const normalizedName = name.trim();
  const normalizedPhone = phone.trim();
  const normalizedEmail = email.trim();

  const isNameValid = normalizedName.length >= 2 && normalizedName.length <= 40;
  const isPhoneValid = RU_PHONE_REGEX.test(normalizedPhone);
  const isEmailValid = !normalizedEmail || EMAIL_REGEX.test(normalizedEmail);

  const validate = () => {
    const nextErrors: FormErrors = {};

    if (!isNameValid) {
      nextErrors.name = 'Имя должно быть от 2 до 40 символов';
    }

    if (!isPhoneValid) {
      nextErrors.phone = 'Телефон должен быть в формате РФ';
    }

    if (!isEmailValid) {
      nextErrors.email = 'Некорректный email';
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSuccessMessage('');

    if (items.length === 0) {
      return;
    }

    if (!validate()) {
      return;
    }

    await mutation.mutateAsync({
      name: normalizedName,
      phone: normalizedPhone,
      email: normalizedEmail || undefined,
      comment: comment.trim() || undefined,
      items,
    });
  };

  const isSubmitDisabled = useMemo(
    () => items.length === 0 || !isNameValid || !isPhoneValid || mutation.isPending,
    [items.length, isNameValid, isPhoneValid, mutation.isPending],
  );

  return {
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
    isSubmitting: mutation.isPending,
    isSubmitDisabled,
    successMessage,
    serverError: mutation.isError ? 'Не удалось оформить заказ. Попробуйте ещё раз.' : '',
    totalPrice,
  };
};
