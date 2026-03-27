import { client } from '@/shared/api/client';
import type { CartItem } from '@/entities/cart-item';

export interface CreateCheckoutOrderPayload {
  name: string;
  phone: string;
  email?: string;
  comment?: string;
  items: CartItem[];
}

interface CreateCheckoutOrderResponse {
  success: boolean;
  data?: {
    id: number;
  };
  message?: string;
}

export const createCheckoutOrder = async (payload: CreateCheckoutOrderPayload) => {
  const { data } = await client.post<CreateCheckoutOrderResponse>('/cart-request', payload);
  return data;
};
