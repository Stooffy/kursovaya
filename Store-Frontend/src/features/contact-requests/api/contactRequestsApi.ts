import { client } from '@/shared/api/client';

export interface CreateContactRequestPayload {
  name: string;
  phone: string;
}

interface CreateContactRequestResponse {
  success: boolean;
  data?: {
    id: number;
  };
  message?: string;
}

export const createContactRequest = async (payload: CreateContactRequestPayload) => {
  const { data } = await client.post<CreateContactRequestResponse>('/contact-request', payload);
  return data;
};
