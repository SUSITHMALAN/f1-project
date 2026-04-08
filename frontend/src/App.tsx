import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';

const queryClient = new QueryClient();
import { Navbar } from './components/Navbar';
import { Home } from './pages/Home';
import Predict from './pages/Predict';
import { Historical } from './pages/Historical';
import { NotFound } from './pages/NotFound';

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <div className="min-h-screen bg-gray-50">
        <Navbar />

        <main className="pb-12">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/predict" element={<Predict />} />
            <Route path="/historical" element={<Historical />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>
      </div>
      </BrowserRouter>
    </QueryClientProvider>
  );
}