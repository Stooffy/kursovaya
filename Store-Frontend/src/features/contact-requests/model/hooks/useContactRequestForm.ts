import { useState } from 'react';
import type { FormEvent } from 'react';
import { useMutation } from '@tanstack/react-query';
import { createContactRequest } from '@/features/contact-requests/api/contactRequestsApi';

const RU_PHONE_REGEX = /^(?:\+7|8)\s*(?:\(?\d{3}\)?)[\s-]*\d{3}[\s-]*\d{2}[\s-]*\d{2}$/;

interface FormErrors {
  name?: string;
  phone?: string;
}

export const useContactRequestForm = () => {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [successMessage, setSuccessMessage] = useState('');

  const mutation = useMutation({
    mutationFn: createContactRequest,
    onSuccess: () => {
      setName('');
      setPhone('');
      setErrors({});
      setSuccessMessage('Заявка отправлена. Мы свяжемся с вами.');
    },
    onError: () => {
      setSuccessMessage('');
    },
  });

  const validate = () => {
    const nextErrors: FormErrors = {};
    const normalizedName = name.trim();
    const normalizedPhone = phone.trim();

    if (normalizedName.length < 2 || normalizedName.length > 255) {
      nextErrors.name = 'Имя должно быть от 2 до 255 символов';
    }

    if (!RU_PHONE_REGEX.test(normalizedPhone)) {
      nextErrors.phone = 'Телефон должен быть в формате РФ';
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSuccessMessage('');

    if (!validate()) {
      return;
    }

    await mutation.mutateAsync({
      name: name.trim(),
      phone: phone.trim(),
    });
  };

  return {
    name,
    phone,
    setName,
    setPhone,
    errors,
    successMessage,
    isSubmitting: mutation.isPending,
    serverError: mutation.isError ? 'Не удалось отправить заявку. Попробуйте ещё раз.' : '',
    submit,
  };
};
