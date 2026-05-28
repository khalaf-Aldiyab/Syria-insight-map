import { useMemo } from 'react';
import toast from 'react-hot-toast';

export const useToast = () => {
  return useMemo(
    () => ({
      success: (message: string) => toast.success(message),
      error: (message: string) => toast.error(message),
      warning: (message: string) => toast(message),
      info: (message: string) => toast(message),
    }),
    []
  );
};
