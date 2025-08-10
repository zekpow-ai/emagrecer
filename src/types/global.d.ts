declare global {
  interface Window {
    fbq: (action: string, event: string) => void;
  }
}

export {};