const Header = () => {
  return (
    <header className="bg-gradient-to-l from-green-700 via-green-600 to-emerald-600 text-white p-4 shadow-lg sticky top-0 z-30">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-lg overflow-hidden">
            <img
              src="/ألشعار1.jpg"
              alt="Green Power Logo"
              className="w-full h-full object-cover"
              onError={(e) => {
                const target = e.target as HTMLImageElement;
                target.style.display = 'none';
                target.parentElement!.innerHTML = '<div class="text-green-700 font-bold text-xl">GP</div>';
              }}
            />
          </div>
          <div>
            <h1 className="text-lg font-bold">القوة الخضراء</h1>
            <p className="text-xs opacity-90">حلول الطاقة المتجددة</p>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
