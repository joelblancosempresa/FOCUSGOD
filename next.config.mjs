/** @type {import('next').NextConfig} */
const nextConfig = {
  // La antigua lista de espera ahora lleva directamente a la app.
  async redirects() {
    return [{ source: "/app", destination: "https://apps.apple.com/app/id6796825429", permanent: false }];
  },
};
export default nextConfig;
