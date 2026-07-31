import api from "@/lib/api";

export async function get<T>(url: string, params?: Record<string, unknown>) {
  const { data } = await api.get<T>(url, { params });
  return data;
}

export async function post<T>(
  url: string,
  body?: unknown,
) {
  const { data } = await api.post<T>(url, body);
  return data;
}

export async function put<T>(
  url: string,
  body?: unknown,
) {
  const { data } = await api.put<T>(url, body);
  return data;
}

export async function patch<T>(
  url: string,
  body?: unknown,
) {
  const { data } = await api.patch<T>(url, body);
  return data;
}

export async function del<T>(url: string) {
  const { data } = await api.delete<T>(url);
  return data;
}