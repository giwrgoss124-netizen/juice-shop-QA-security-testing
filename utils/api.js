export async function createUser(request) {
  const email = `user_${Date.now()}@test.com`;
  const password = 'Test1234!';

  const response = await request.post('/api/Users', {
    data: { email, password, passwordRepeat: password },
  });

  if (!response.ok()) {
    throw new Error(`Αποτυχία δημιουργίας χρήστη: ${response.status()}`);
  }

  return { email, password };
}