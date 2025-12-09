import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

// utils/helpers/executeSafely.ts

interface ExecuteSafelyOptions {
  throwOnError?: boolean;
  silent?: boolean;
  onError?: (error: unknown) => void;
}

type ExecuteSafelyFunction = <T>(
  description: TemplateStringsArray | string,
  fn: () => T | Promise<T>,
  options?: ExecuteSafelyOptions
) => Promise<T | undefined>;

export const executeSafely: ExecuteSafelyFunction = async (
  description,
  fn,
  options = {}
) => {
  const { throwOnError = true, silent = false, onError } = options;
  
  const message = typeof description === 'string' 
    ? description 
    : description[0];

  try {
    if (!silent) {
      console.log(`[ExecuteSafely] Attempting: ${message}`);
    }
    
    const result = await fn();
    
    if (!silent) {
      console.log(`[ExecuteSafely] Success: ${message}`);
    }
    
    return result;
  } catch (error) {
    console.error(`[ExecuteSafely] Error during: ${message}`, error);
    
    if (onError) {
      onError(error);
    }
    
    if (throwOnError) {
      throw error;
    }
    
    return undefined;
  }
};
