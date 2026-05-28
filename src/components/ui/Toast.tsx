import toast, { Toaster } from 'react-hot-toast';
import { CheckCircle, AlertCircle, Info, XCircle } from 'lucide-react';

export const ToastContainer = () => <Toaster />;

export const showToast = {
  success: (message: string) =>
    toast.custom(
      (t) => (
        <div
          className={`
            flex items-center gap-3 bg-success/20 border border-success rounded-lg px-4 py-3
            text-success backdrop-blur-glass transform transition-all duration-300
            ${t.visible ? 'opacity-100 scale-100' : 'opacity-0 scale-95'}
          `}
        >
          <CheckCircle size={20} />
          <span>{message}</span>
        </div>
      ),
      { duration: 3000 }
    ),

  error: (message: string) =>
    toast.custom(
      (t) => (
        <div
          className={`
            flex items-center gap-3 bg-danger/20 border border-danger rounded-lg px-4 py-3
            text-danger backdrop-blur-glass transform transition-all duration-300
            ${t.visible ? 'opacity-100 scale-100' : 'opacity-0 scale-95'}
          `}
        >
          <XCircle size={20} />
          <span>{message}</span>
        </div>
      ),
      { duration: 3000 }
    ),

  warning: (message: string) =>
    toast.custom(
      (t) => (
        <div
          className={`
            flex items-center gap-3 bg-warning/20 border border-warning rounded-lg px-4 py-3
            text-warning backdrop-blur-glass transform transition-all duration-300
            ${t.visible ? 'opacity-100 scale-100' : 'opacity-0 scale-95'}
          `}
        >
          <AlertCircle size={20} />
          <span>{message}</span>
        </div>
      ),
      { duration: 3000 }
    ),

  info: (message: string) =>
    toast.custom(
      (t) => (
        <div
          className={`
            flex items-center gap-3 bg-text-secondary/20 border border-text-secondary rounded-lg px-4 py-3
            text-text-secondary backdrop-blur-glass transform transition-all duration-300
            ${t.visible ? 'opacity-100 scale-100' : 'opacity-0 scale-95'}
          `}
        >
          <Info size={20} />
          <span>{message}</span>
        </div>
      ),
      { duration: 3000 }
    ),
};
