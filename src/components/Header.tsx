const Header = () => {
  return (
    <header className="bg-gradient-to-l from-green-600 via-green-500 to-orange-500 text-white p-4 shadow-xl sticky top-0 z-30">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center shadow-lg overflow-hidden border-2 border-green-400 transform hover:scale-110 transition-transform">
            <img
              src="/ألشعار1.jpg"
              alt="Green Power Logo"
              className="w-full h-full object-cover"
              onError={(e) => {
                const target = e.target as HTMLImageElement;
                target.style.display = 'none';
                target.parentElement!.innerHTML = '<div class="text-transparent bg-gradient-to-r from-green-400 to-orange-400 bg-clip-text font-bold text-xl">GP</div>';
              }}
            />
          </div>
          <div>
            <h1 className="text-xl font-bold">القوة الخضراء</h1>
            <p className="text-xs opacity-95">الطاقة المتجددة للمستقبل</p>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
