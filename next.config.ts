import type { NextConfig } from "next";

// Suppress zlib deprecation warning (DEP0108)
if (typeof process !== 'undefined' && process.emitWarning) {
  const originalEmitWarning = process.emitWarning;
  // @ts-ignore
  process.emitWarning = (warning, ...args) => {
    if (args[0] === 'DEP0108') return;
    if (typeof warning === 'string' && warning.includes('zlib.bytesRead')) return;

    // @ts-ignore
    return originalEmitWarning.call(process, warning, ...args);
  };
}

const nextConfig: NextConfig = {
  /* config options here */
};

export default nextConfig;
