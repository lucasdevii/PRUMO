import api from './api'

export default async function http<T>(method: string, url: string, data: unknown = null): Promise<T & { status: number }> {
  const response = await api.request<T>({
    method,
    url,
    data
  });

  return { ...response.data, status: response.status };
}