// Production build output:
// - `npm run build` → self-contained server build (.next/standalone) for Node hosts
// - `npm run dev` is unaffected
const nextConfig = {
  output: "standalone",
};

export default nextConfig;
