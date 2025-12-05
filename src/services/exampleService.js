// import { apiGet } from "@/api/client";

// For demo, we just fake a message instead of actually calling an external API.
export async function fetchSampleMessage() {
  // Example if you had a real API:
  // const data = await apiGet("https://jsonplaceholder.typicode.com/todos/1");
  // return `Fetched TODO: ${data.title}`;

  // For now: return a static string to keep it simple and offline-safe
  return "Hello from exampleService.js (build-time data).";
}
