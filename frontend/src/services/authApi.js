const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000/api';

export async function submitAuthRequest(path, values) {
  let response;
  try {
    response = await fetch(`${API_BASE_URL}/auth/${path}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(values),
    });
  } catch {
    throw new Error('Unable to reach the store server. Please try again shortly.');
  }

  const data = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(data.message || 'We could not complete your request.');
  if (!data.token || !data.user) throw new Error('The server returned an incomplete sign-in response.');
  return data;
}
