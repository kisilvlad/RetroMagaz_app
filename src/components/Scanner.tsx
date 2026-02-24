import { useState } from 'react';
import QrScanner from 'react-qr-scanner';
import { ScanLine, AlertTriangle, Zap, X } from 'lucide-react';
import { motion } from 'framer-motion';

interface ScannerProps {
  onScan: (data: string | null) => void;
  onStop: () => void; // Нова функція, щоб вимкнути камеру
}

const Scanner = ({ onScan, onStop }: ScannerProps) => {
  const [error, setError] = useState<string | null>(null);

  const handleError = (err: any) => {
    console.error(err);
    setError("Доступ до камери заборонено");
  };

  const handleScan = (data: any) => {
    if (data) {
      onScan(data.text);
    }
  };

  return (
    <div className="w-full h-full relative bg-black rounded-3xl overflow-hidden shadow-2xl border border-rm-green/30 group">
      
      {/* 1. ВІДЕО (Заповнює батьківський контейнер) */}
      <div className="absolute inset-0 w-full h-full">
        {error ? (
          <div className="flex flex-col items-center justify-center h-full text-center px-6 space-y-4 bg-rm-dark">
            <AlertTriangle className="text-rm-red animate-pulse" size={40} />
            <p className="text-rm-lightGray text-sm">{error}</p>
            <button onClick={onStop} className="px-4 py-2 bg-white/10 rounded-lg text-white text-xs font-bold">Закрити</button>
          </div>
        ) : (
          <QrScanner
            delay={300}
            onError={handleError}
            onScan={handleScan}
            style={{ 
              width: '100%', 
              height: '100%', 
              objectFit: 'cover',
            }}
            constraints={{
              video: { facingMode: 'environment' }
            }}
          />
        )}
      </div>

      {/* 2. HUD-ІНТЕРФЕЙС (Накладення) */}
      {!error && (
        <div className="absolute inset-0 pointer-events-none">
          
          {/* Темна віньєтка по краях для кіношного ефекту */}
          <div className="absolute inset-0 bg-[radial-gradient(circle,transparent_40%,rgba(15,17,21,0.8)_100%)]"></div>

          {/* Активна рамка сканування */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="relative w-[80%] aspect-square max-w-[300px]">
              
              {/* Неонові кутики */}
              <div className="absolute top-0 left-0 w-8 h-8 border-t-[3px] border-l-[3px] border-rm-green rounded-tl-lg shadow-[0_0_15px_#9FEF00]"></div>
              <div className="absolute top-0 right-0 w-8 h-8 border-t-[3px] border-r-[3px] border-rm-green rounded-tr-lg shadow-[0_0_15px_#9FEF00]"></div>
              <div className="absolute bottom-0 left-0 w-8 h-8 border-b-[3px] border-l-[3px] border-rm-green rounded-bl-lg shadow-[0_0_15px_#9FEF00]"></div>
              <div className="absolute bottom-0 right-0 w-8 h-8 border-b-[3px] border-r-[3px] border-rm-green rounded-br-lg shadow-[0_0_15px_#9FEF00]"></div>

              {/* Анімований лазер */}
              <motion.div 
                animate={{ top: ['5%', '95%', '5%'] }}
                transition={{ duration: 2, ease: "linear", repeat: Infinity }}
                className="absolute left-2 right-2 h-[2px] bg-rm-green shadow-[0_0_20px_#9FEF00] opacity-80"
              />

              {/* Хрестик прицілу */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-4 h-4 opacity-40">
                <div className="absolute top-0 left-1/2 w-[1px] h-full bg-white"></div>
                <div className="absolute left-0 top-1/2 w-full h-[1px] bg-white"></div>
              </div>
            </div>
          </div>

          {/* Статус внизу */}
          <div className="absolute bottom-6 left-0 right-0 flex justify-center">
            <div className="bg-black/60 backdrop-blur-md px-4 py-1.5 rounded-full border border-white/10 flex items-center gap-2">
              <ScanLine size={12} className="text-rm-green animate-pulse" />
              <span className="text-white text-[10px] font-bold tracking-wider uppercase">Пошук коду...</span>
            </div>
          </div>

          {/* Кнопки управління (Клікабельні) */}
          <div className="absolute top-4 right-4 pointer-events-auto">
            <button 
              onClick={onStop}
              className="w-8 h-8 bg-black/40 backdrop-blur text-white rounded-full flex items-center justify-center hover:bg-rm-red transition-colors border border-white/10"
            >
              <X size={16} />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Scanner;