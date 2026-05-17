const API_BASE = 'http://localhost:3000/api/v2';

interface ApiResponse<T = unknown> {
  success: boolean;
  statusCode: number;
  message: string;
  data: T;
}

async function request<T>(
  endpoint: string,
  options: RequestInit = {}
): Promise<ApiResponse<T>> {
  const token = localStorage.getItem('token');

  const headers: HeadersInit = {
    'Content-Type': 'application/json',
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...options.headers,
  };

  const res = await fetch(`${API_BASE}${endpoint}`, {
    ...options,
    headers,
  });

  const json: ApiResponse<T> = await res.json();
  return json;
}

/* ───── Auth ───── */
export interface LoginPayload {
  email: string;
  password: string;
}

export interface RegisterPayload {
  name: string;
  email: string;
  password: string;
}

export const authApi = {
  login: (data: LoginPayload) =>
    request<{ token: string }>('/auth/login', {
      method: 'POST',
      body: JSON.stringify(data),
    }),

  register: (data: RegisterPayload) =>
    request('/auth/register', {
      method: 'POST',
      body: JSON.stringify(data),
    }),
};

/* ───── Clientes ───── */
export interface Cliente {
  id: number;
  nombre: string;
  apellido: string;
  telefono?: string;
  direccion?: string;
  email?: string;
  createdAt: string;
  updatedAt: string;
}

export type ClientePayload = Omit<Cliente, 'id' | 'createdAt' | 'updatedAt'>;

export const clienteApi = {
  getAll: () => request<Cliente[]>('/clientes'),

  getById: (id: number) => request<Cliente>(`/clientes/${id}`),

  create: (data: ClientePayload) =>
    request<Cliente>('/clientes', {
      method: 'POST',
      body: JSON.stringify(data),
    }),

  update: (id: number, data: Partial<ClientePayload>) =>
    request<Cliente>(`/clientes/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    }),

  delete: (id: number) =>
    request<null>(`/clientes/${id}`, { method: 'DELETE' }),
};

/* ───── Productos ───── */
export interface Producto {
  id: number;
  nombre: string;
  descripcion?: string;
  precio: number;
  stock: number;
  createdAt: string;
  updatedAt: string;
}

export type ProductoPayload = Omit<Producto, 'id' | 'createdAt' | 'updatedAt'>;

export const productoApi = {
  getAll: () => request<Producto[]>('/productos'),

  getById: (id: number) => request<Producto>(`/productos/${id}`),

  create: (data: ProductoPayload) =>
    request<Producto>('/productos', {
      method: 'POST',
      body: JSON.stringify(data),
    }),

  update: (id: number, data: Partial<ProductoPayload>) =>
    request<Producto>(`/productos/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    }),

  delete: (id: number) =>
    request<null>(`/productos/${id}`, { method: 'DELETE' }),
};
