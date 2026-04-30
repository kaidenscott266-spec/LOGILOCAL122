/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type UserRole = 'VENDEDOR' | 'ESTAFETA' | 'ADMIN' | null;

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar?: string;
  balance: number;
}

export type OrderStatus = 'PENDENTE' | 'ACEITE' | 'EM_ENTREGA' | 'ENTREGUE' | 'CANCELADO';

export interface Order {
  id: string;
  cliente: string;
  contato: string;
  origem: string;
  destino: string;
  referencia?: string;
  valor: number;
  taxaEntrega: number;
  status: OrderStatus;
  dataCriacao: string;
  vendedorId: string;
  estafetaId?: string;
}

export interface Product {
  id: string;
  nome: string;
  preco: number;
  estoque: number;
  vendedorId: string;
}
