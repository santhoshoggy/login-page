import React from 'react';
import { Background } from './components/Background';
import { LoginPage } from './components/LoginPage';

const App: React.FC = () => {
  return (
    <div className="relative min-h-screen w-full overflow-hidden flex items-center justify-center bg-slate-950 text-slate-100">
      <Background />
      
      <div className="relative z-10 w-full px-4 sm:px-0">
        <LoginPage />
      </div>
    </div>
  );
};

export default App;

// Set-Location -LiteralPath 'C:\Users\sksan\Downloads\lumina-login'
// npm run dev