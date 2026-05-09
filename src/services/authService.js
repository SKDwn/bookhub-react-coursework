const baseUrl = "http://localhost:3000/users";

export async function register(userData) {
  const response = await fetch(baseUrl, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(userData),
  });

  if (!response.ok) {
    throw new Error("Registration failed");
  }

  const createdUser = await response.json();
  return createdUser;
}

export async function getUserByEmail(email) {
  const response = await fetch(`${baseUrl}?email=${email}`);

  if (!response.ok) {
    throw new Error("Failed to check user");
  }

  const users = await response.json();
  return users[0];
}

export async function login(email, password) {
  const response = await fetch(`${baseUrl}?email=${email}`);

  if (!response.ok) {
    throw new Error("Login failed");
  }

  const users = await response.json();
  const user = users[0];

  if (!user) {
    throw new Error("User with this email does not exist.");
  }

  if (user.password !== password) {
    throw new Error("Invalid password.");
  }

  return user;
}