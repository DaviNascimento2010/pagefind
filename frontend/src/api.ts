export const API_URL = import.meta.env.VITE_API_URL;

export async function fetchApi(endpoint: string, options = {}) {
  console.log(API_URL)
  const res = await fetch(`${API_URL}${endpoint}`, {
    ...options,
  });
  if (!res.ok) throw new Error(`Erro: ${res.status}`);
  return res.json();
}