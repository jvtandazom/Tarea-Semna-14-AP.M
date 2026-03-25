export const login = async (username: string, password: string) => {
  if (!username || !password) {
    throw new Error("Campos requeridos");
  }
  return { token: "12345", user: { name: "Juan Perez" } };
};