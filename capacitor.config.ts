import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.inventaven.app',
  appName: 'InventaVen',
  webDir: 'public',
  server: {
    url: 'https://inventaven-movil.vercel.app',
    cleartext: true
  }
};

export default config;
