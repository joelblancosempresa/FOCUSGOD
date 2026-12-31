/** @type {import('next').NextConfig} */
const nextConfig = {
  // Web estática (Render Static Site). La redirección de /app está en render.yaml.
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
};
export default nextConfig;
