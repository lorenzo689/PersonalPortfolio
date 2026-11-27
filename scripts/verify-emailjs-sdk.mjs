const pages = await (await fetch("http://127.0.0.1:9225/json")).json();
const page = pages.find((entry) => entry.type === "page" && entry.url.startsWith("http://127.0.0.1:5174/"));
if (!page) throw new Error("Browser tab not found");
const socket = new WebSocket(page.webSocketDebuggerUrl);
await new Promise((resolve, reject) => {
  socket.addEventListener("open", resolve, { once: true });
  socket.addEventListener("error", reject, { once: true });
});
let sequence = 0;
const pending = new Map();
socket.addEventListener("message", ({ data }) => {
  const response = JSON.parse(data);
  if (!response.id) return;
  const handlers = pending.get(response.id);
  pending.delete(response.id);
  if (response.error) handlers.reject(new Error(response.error.message));
  else handlers.resolve(response.result);
});
const send = (method, params = {}) => new Promise((resolve, reject) => {
  const id = ++sequence;
  pending.set(id, { resolve, reject });
  socket.send(JSON.stringify({ id, method, params }));
});
const evaluate = async (expression) => (await send("Runtime.evaluate", { expression, returnByValue: true, awaitPromise: true })).result.value;
await send("Page.enable");
await send("Runtime.enable");
await send("Page.navigate", { url: "http://127.0.0.1:5174/#contact" });
await new Promise((resolve) => setTimeout(resolve, 4000));
const result = await evaluate(`(async () => {
  const originalFetch = window.fetch;
  const requests = [];
  let status = 200;
  window.fetch = (url, options) => {
    if (String(url).includes('api.emailjs.com/api/v1.0/email/send')) {
      requests.push(JSON.parse(options.body));
      return Promise.resolve(new Response(status === 200 ? 'OK' : 'error', { status }));
    }
    return originalFetch(url, options);
  };
  const setValue = (selector, value) => {
    const element = document.querySelector(selector);
    const prototype = element.tagName === 'TEXTAREA' ? HTMLTextAreaElement.prototype : HTMLInputElement.prototype;
    Object.getOwnPropertyDescriptor(prototype, 'value').set.call(element, value);
    element.dispatchEvent(new Event('input', { bubbles: true }));
  };
  const fill = () => {
    setValue('#contact-name', 'Test Person');
    setValue('#contact-email', 'test@example.com');
    setValue('#contact-message', 'Test message');
  };
  fill();
  await new Promise(resolve => setTimeout(resolve, 500));
  document.querySelector('#contact form').requestSubmit();
  await new Promise(resolve => setTimeout(resolve, 500));
  const success = { message: document.querySelector('#contact [role=status]')?.textContent, cleared: document.querySelector('#contact-name').value === '', count: requests.length, service: requests[0]?.service_id, template: requests[0]?.template_id, key: requests[0]?.user_id, name: requests[0]?.template_params?.name };
  status = 500;
  fill();
  await new Promise(resolve => setTimeout(resolve, 500));
  document.querySelector('#contact form').requestSubmit();
  await new Promise(resolve => setTimeout(resolve, 500));
  const failure = { message: document.querySelector('#contact [role=alert]')?.textContent, retained: document.querySelector('#contact-name').value === 'Test Person', count: requests.length };
  window.fetch = originalFetch;
  return { success, failure };
})()`);
console.log(JSON.stringify(result));
socket.close();
