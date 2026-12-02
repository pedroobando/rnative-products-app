import type { IUser } from '@/core/auth/interface/iuser.interface';

export interface IProduct {
  id: string;
  title: string;
  price: number;
  description: string;
  slug: string;
  stock: number;
  sizes: Size[];
  gender: Gender;
  tags: string[];
  images: string[];
  user: IUser;
}

/**
 * Payload de entrada (alta/edición). A diferencia de `IProduct`, `gender` puede venir
 * `null` porque en el formulario el usuario puede no elegirlo.
 */
export type ProductPayload = Omit<Partial<IProduct>, 'gender'> & {
  gender?: Gender | null;
};

export enum Size {
  L = 'L',
  M = 'M',
  S = 'S',
  Xl = 'XL',
  Xs = 'XS',
  Xxl = 'XXL',
}

export enum Gender {
  Kid = 'kid',
  Men = 'men',
  Women = 'women',
}
