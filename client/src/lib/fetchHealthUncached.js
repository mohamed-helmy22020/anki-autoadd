export async function fetchHealth() {
  try {
    const response = await fetch('http://localhost:3001/api/health');
    if (!response.ok) return null;
    return await response.json();
  } catch {
    return null;
  }
}
