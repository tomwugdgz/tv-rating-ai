// App.tsx 仅作为 Provider 包装入口，不写业务
import { ToastProvider } from './contexts/ToastContext';
import { AppRouter } from './router';
import { ToastHost } from './components/ui/Toast';

export default function App() {
  return (
    <ToastProvider>
      <AppRouter />
      <ToastHost />
    </ToastProvider>
  );
}