// Suppress known console.error warnings from @asyncapi/html-template dependencies
const originalConsoleError = console.error;
console.error = (...args: unknown[]) => {
  const message = typeof args[0] === 'string' ? args[0] : '';
  if (message.includes('[BABEL]') || message.includes('unique "key" prop')) {
    return;
  }
  originalConsoleError(...args);
};
