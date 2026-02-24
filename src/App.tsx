import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ScanLine, Package, User, Search, Bell, Wifi, Battery, Signal, ChevronRight, AlertCircle, ArrowLeft, CheckCircle2, Zap, X } from 'lucide-react';
import { MOCK_ORDERS, MOCK_PRODUCTS } from './mockData';
import Scanner from './components/Scanner';
import logoBtn from './assets/logo.png'; 

// --- 1. КАРТКА ТОВАРУ (РЕЗУЛЬТАТ) ---
const ProductResult = ({ barcode, onBack }: { barcode: string, onBack: () => void }) => {
  const product = MOCK_PRODUCTS.find(p => p.barcode === barcode) || MOCK_PRODUCTS[0];

  return (
    <div className="h-full flex flex-col pt-4 px-4 pb-24">
      <button onClick={onBack} className="flex items-center gap-2 text-rm-lightGray hover:text-white mb-6 transition-colors z-10 w-fit">
        <ArrowLeft size={20} /> <span className="text-sm font-bold">Назад</span>
      </button>

      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-rm-dark border border-white/5 rounded-3xl p-6 relative overflow-hidden shadow-2xl flex-1 flex flex-col"
      >
        <div className="flex justify-between items-start mb-6">
          <span className="bg-rm-green/20 text-rm-green px-3 py-1 rounded-full text-xs font-bold border border-rm-green/20 flex items-center gap-1">
            <CheckCircle2 size={12} /> В НАЯВНОСТІ: {product.quantity} шт.
          </span>
          <span className="text-rm-lightGray text-[10px] font-mono border border-white/10 px-2 py-1 rounded">
            ID: {product.id}
          </span>
        </div>

        <div className="w-full flex-1 max-h-[250px] bg-white/5 rounded-2xl mb-6 flex items-center justify-center p-4 relative group">
           <div className="absolute inset-0 bg-rm-green/10 blur-2xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
           <img src={product.image} alt={product.name} className="h-full object-contain drop-shadow-lg relative z-10" />
        </div>

        <h2 className="text-2xl font-black text-white leading-tight mb-2">{product.name}</h2>
        <p className="text-rm-lightGray text-sm mb-6 leading-relaxed line-clamp-3">{product.description}</p>

        <div className="mt-auto pt-6 border-t border-white/5">
          <div className="flex justify-between items-end mb-4">
            <span className="text-sm text-rm-lightGray font-medium">Роздрібна ціна</span>
            <span className="text-3xl font-black text-rm-green tracking-tight">{product.price} ₴</span>
          </div>
          
          <div className="grid grid-cols-2 gap-3">
             <button className="bg-white/10 text-white py-3.5 rounded-xl font-bold text-sm hover:bg-white/20 transition-colors">
               Характеристики
             </button>
             <button className="bg-rm-green text-rm-black py-3.5 rounded-xl font-bold text-sm hover:bg-rm-greenHover shadow-neon transition-colors active:scale-95">
               Додати в чек
             </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

// --- 2. СКАНЕР (ГОЛОВНИЙ ЕКРАН) ---
const ScannerSection = ({ onCodeFound }: { onCodeFound: (code: string) => void }) => {
  const [isCameraActive, setIsCameraActive] = useState(false);

  return (
    <div className="h-full flex flex-col items-center justify-center relative px-6 pb-24">
      
      {/* Якщо камера вимкнена, показуємо заголовок */}
      {!isCameraActive && (
        <div className="mb-10 text-center animate-fade-in z-10">
          <h2 className="text-2xl font-black text-white tracking-tight">СКАНУВАННЯ</h2>
          <p className="text-rm-lightGray text-sm max-w-[280px] mx-auto leading-relaxed font-medium mt-2">
            Натисніть кнопку, щоб активувати камеру.
          </p>
        </div>
      )}

      {/* РАМКА: Тут живе або Заглушка, або Камера */}
      <div className="relative w-72 h-72">
        
        {/* === ВАРІАНТ 1: ЗАГЛУШКА (Твій улюблений дизайн) === */}
        {!isCameraActive && (
          <>
            {/* Кутики рамки */}
            <div className="absolute top-0 left-0 w-8 h-8 border-t-4 border-l-4 border-rm-green rounded-tl-xl z-10"></div>
            <div className="absolute top-0 right-0 w-8 h-8 border-t-4 border-r-4 border-rm-green rounded-tr-xl z-10"></div>
            <div className="absolute bottom-0 left-0 w-8 h-8 border-b-4 border-l-4 border-rm-green rounded-bl-xl z-10"></div>
            <div className="absolute bottom-0 right-0 w-8 h-8 border-b-4 border-r-4 border-rm-green rounded-br-xl z-10"></div>
            
            {/* Фон з лазером */}
            <div className="w-full h-full bg-rm-dark/50 backdrop-blur-sm rounded-xl overflow-hidden relative border border-white/5 shadow-[inset_0_0_20px_rgba(0,0,0,0.5)] flex items-center justify-center">
              
              {/* Анімація лазера */}
              <div className="absolute w-full h-0.5 bg-rm-green shadow-[0_0_20px_#9FEF00] animate-scan z-0"></div>
              
              <div className="absolute inset-0 flex items-center justify-center z-10">
                 <p className="text-rm-lightGray text-xs tracking-widest uppercase animate-pulse font-medium bg-black/40 px-3 py-1 rounded">Камера вимкнена</p>
              </div>
            </div>

            {/* КНОПКА (Тепер вона під рамкою, як було) */}
            <div className="absolute -bottom-24 left-0 right-0">
               <button 
                onClick={() => setIsCameraActive(true)}
                className="w-full bg-rm-green hover:bg-rm-greenHover text-rm-black font-black py-4 rounded-xl shadow-neon transition-all active:scale-95 flex items-center justify-center gap-2 text-sm uppercase tracking-wider"
              >
                <ScanLine size={20} strokeWidth={2.5} />
                Увімкнути камеру
              </button>
            </div>
          </>
        )}

        {/* === ВАРІАНТ 2: АКТИВНА КАМЕРА (Вбудовується в цей же квадрат) === */}
        {isCameraActive && (
          <motion.div 
            initial={{ opacity: 0 }} 
            animate={{ opacity: 1 }} 
            className="absolute inset-0 w-full h-full z-20 rounded-xl overflow-hidden shadow-2xl border-2 border-rm-green"
          >
             <Scanner 
                onScan={(code) => {
                  if(code) {
                    setIsCameraActive(false);
                    onCodeFound(code);
                  }
                }}
                // Передаємо функцію закриття
                onStop={() => setIsCameraActive(false)} 
             />
             
             {/* Кнопка закрити поверх камери */}
             <button 
               onClick={() => setIsCameraActive(false)}
               className="absolute top-2 right-2 w-8 h-8 bg-black/60 rounded-full text-white flex items-center justify-center border border-white/20 z-50"
             >
               <X size={16} />
             </button>
          </motion.div>
        )}

      </div>
    </div>
  );
};


// --- 3. СПИСОК ЗАМОВЛЕНЬ ---
const OrdersView = () => (
  <div className="pb-24 pt-4 px-4 space-y-4">
    <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
      <button className="bg-rm-green text-rm-black px-5 py-2 rounded-full text-xs font-bold whitespace-nowrap shadow-neon">В роботі (2)</button>
      <button className="bg-rm-dark text-rm-lightGray px-5 py-2 rounded-full text-xs font-bold whitespace-nowrap border border-white/10 hover:border-white/30 transition-colors">Виконані</button>
    </div>

    {MOCK_ORDERS.map((order, i) => (
      <motion.div key={order.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }} className="bg-rm-dark border border-white/5 rounded-2xl p-5 relative overflow-hidden active:scale-[0.99] transition-transform">
        <div className={`absolute left-0 top-0 bottom-0 w-1 ${order.type === 'Самовивіз' ? 'bg-rm-blue' : 'bg-rm-green'}`}></div>
        <div className="flex justify-between items-start mb-3 pl-3">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="text-[10px] font-bold bg-white/5 text-rm-lightGray px-1.5 py-0.5 rounded uppercase">{order.id}</span>
              {order.isNew && <span className="text-[10px] font-bold bg-rm-red/10 text-rm-red px-1.5 py-0.5 rounded flex items-center gap-1 border border-rm-red/20"><AlertCircle size={10} /> NEW</span>}
            </div>
            <h3 className="font-extrabold text-white text-lg tracking-tight">{order.type}</h3>
          </div>
          <span className="text-xs font-bold text-white bg-rm-black px-2.5 py-1.5 rounded-lg border border-white/10">{order.time}</span>
        </div>
        <div className="pl-3 mb-4 border-l border-white/5 ml-0.5"><p className="text-sm text-rm-lightGray font-medium leading-relaxed">{order.items.join(', ')}</p></div>
        <div className="pl-3 pt-3 border-t border-white/5 flex justify-between items-center">
          <div><span className="text-[10px] text-rm-lightGray block mb-0.5 font-bold uppercase">Сума</span><span className="text-xl font-black text-rm-green tracking-tight">{order.total} ₴</span></div>
          <button className="bg-white text-rm-black px-4 py-2.5 rounded-xl font-bold text-xs flex items-center gap-1 hover:bg-gray-200 transition-colors shadow-lg">Деталі <ChevronRight size={14} /></button>
        </div>
      </motion.div>
    ))}
  </div>
);

// --- ГОЛОВНИЙ ДОДАТОК ---
function App() {
  const [activeTab, setActiveTab] = useState<'scan' | 'orders' | 'profile'>('scan');
  const [scannedCode, setScannedCode] = useState<string | null>(null);
  const [time, setTime] = useState(new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }));

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })), 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="min-h-screen bg-rm-black text-rm-white font-sans overflow-hidden flex flex-col selection:bg-rm-green selection:text-rm-black">
      
      {/* STATUS BAR */}
      <div className="h-8 bg-rm-black flex justify-between items-center px-6 text-[11px] text-white font-bold select-none z-50 tracking-wide">
        <span>{time}</span>
        <div className="flex gap-2 items-center opacity-80"><Signal size={12} strokeWidth={2.5} /><Wifi size={12} strokeWidth={2.5} /><Battery size={14} strokeWidth={2.5} /></div>
      </div>

      {/* HEADER */}
      <header className="h-[76px] bg-rm-dark/80 backdrop-blur-xl flex items-center justify-between px-5 border-b border-white/5 z-40 sticky top-0 shadow-2xl">
        <div className="flex items-center gap-3.5">
          <div className="relative group">
            <div className="absolute inset-0 bg-rm-green/20 blur-md rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            <img src={logoBtn} alt="Logo" className="w-10 h-10 object-contain relative z-10 drop-shadow-[0_0_8px_rgba(159,239,0,0.3)]" />
          </div>
          <div className="flex flex-col justify-center h-full pt-1">
            <span className="text-white font-black text-lg tracking-tight leading-none">RETROMAGAZ</span>
            <span className="text-rm-green font-bold text-[9px] tracking-[0.25em] uppercase leading-none mt-1.5 opacity-90">Helper App</span>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <button className="text-rm-lightGray hover:text-white transition-colors active:scale-90 transform"><Search size={22} strokeWidth={2} /></button>
          <button className="relative text-rm-lightGray hover:text-white transition-colors active:scale-90 transform">
            <Bell size={22} strokeWidth={2} />
            <span className="absolute top-0 right-0 w-2.5 h-2.5 bg-rm-red rounded-full border-2 border-rm-dark animate-pulse"></span>
          </button>
        </div>
      </header>

      {/* CONTENT AREA */}
      <main className="flex-1 overflow-y-auto relative scroll-smooth bg-gradient-main">
        <AnimatePresence mode="wait">
          {activeTab === 'scan' && (
            <motion.div key="scan" className="h-full" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }}>
              {scannedCode ? (
                <ProductResult barcode={scannedCode} onBack={() => setScannedCode(null)} />
              ) : (
                <ScannerSection onCodeFound={setScannedCode} />
              )}
            </motion.div>
          )}
          {activeTab === 'orders' && (
            <motion.div key="orders" className="min-h-full" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} transition={{ duration: 0.25 }}>
              <OrdersView />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* BOTTOM NAVIGATION */}
      <nav className="glass h-[90px] fixed bottom-0 left-0 right-0 flex justify-between items-center px-8 pb-5 z-50 shadow-[0_-10px_40px_rgba(0,0,0,0.6)]">
        <button onClick={() => { setActiveTab('orders'); setScannedCode(null); }} className={`flex flex-col items-center gap-1.5 group transition-all duration-300 ${activeTab === 'orders' ? 'text-rm-green' : 'text-rm-lightGray'}`}>
          <div className={`p-2.5 rounded-2xl transition-all duration-300 ${activeTab === 'orders' ? 'bg-rm-green/10 translate-y-0' : 'bg-transparent translate-y-1'}`}>
            <Package size={24} strokeWidth={activeTab === 'orders' ? 2.5 : 2} className="group-active:scale-90 transition-transform"/>
          </div>
          <span className={`text-[9px] font-bold tracking-widest transition-opacity duration-300 ${activeTab === 'orders' ? 'opacity-100' : 'opacity-0 h-0'}`}>ЗАМОВЛЕННЯ</span>
        </button>

        <div className="relative -top-10">
          <button onClick={() => { setActiveTab('scan'); setScannedCode(null); }} className={`w-[72px] h-[72px] rounded-[24px] flex items-center justify-center transition-all duration-300 shadow-neon border-[4px] border-rm-black ${activeTab === 'scan' ? 'bg-rm-green text-rm-black scale-100 rotate-0' : 'bg-rm-dark text-white border-white/10 hover:border-rm-green/50 hover:scale-105'}`}>
            <ScanLine size={32} strokeWidth={2.5} />
          </button>
        </div>

        <button onClick={() => { setActiveTab('profile'); setScannedCode(null); }} className={`flex flex-col items-center gap-1.5 group transition-all duration-300 ${activeTab === 'profile' ? 'text-rm-green' : 'text-rm-lightGray'}`}>
          <div className={`p-2.5 rounded-2xl transition-all duration-300 ${activeTab === 'profile' ? 'bg-rm-green/10 translate-y-0' : 'bg-transparent translate-y-1'}`}>
            <User size={24} strokeWidth={activeTab === 'profile' ? 2.5 : 2} className="group-active:scale-90 transition-transform"/>
          </div>
          <span className={`text-[9px] font-bold tracking-widest transition-opacity duration-300 ${activeTab === 'profile' ? 'opacity-100' : 'opacity-0 h-0'}`}>ПРОФІЛЬ</span>
        </button>
      </nav>
    </div>
  );
}

export default App;