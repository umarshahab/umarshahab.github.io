import { useEffect, useState } from 'react';

/**
 * Checks if WebGL is supported and available in the current browser context.
 */
export function useWebGLSupport() {
  const [supported, setSupported] = useState(true);

  useEffect(() => {
    try {
      const canvas = document.createElement('canvas');
      const gl =
        canvas.getContext('webgl2', { powerPreference: 'default' }) ||
        canvas.getContext('webgl') ||
        canvas.getContext('experimental-webgl');

      if (!gl) {
        setSupported(false);
      }
    } catch {
      setSupported(false);
    }
  }, []);

  return supported;
}
