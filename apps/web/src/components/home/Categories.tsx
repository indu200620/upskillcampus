'use client';

const CATEGORIES = [
  { name: 'Biryani', icon: '🍲', color: 'bg-red-100' },
  { name: 'Pizza', icon: '🍕', color: 'bg-red-100' },
  { name: 'Burger', icon: '🍔', color: 'bg-yellow-100' },
  { name: 'Chinese', icon: '🍜', color: 'bg-green-100' },
  { name: 'Desserts', icon: '🍰', color: 'bg-pink-100' },
  { name: 'Healthy', icon: '🥗', color: 'bg-lime-100' },
  { name: 'South Idn', icon: '🥘', color: 'bg-amber-100' },
  { name: 'Rolls', icon: '🌯', color: 'bg-purple-100' },
];

export default function Categories() {
  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold text-gray-900 mb-10 text-center">Inspiration for your first order</h2>
        
        <div className="grid grid-cols-4 md:grid-cols-8 gap-4 md:gap-8">
          {CATEGORIES.map((cat, idx) => (
            <div key={idx} className="flex flex-col items-center justify-center group cursor-pointer">
              <div className={`w-20 h-20 md:w-24 md:h-24 ${cat.color} rounded-full flex items-center justify-center text-4xl md:text-5xl shadow-sm group-hover:shadow-md group-hover:scale-110 transition-transform duration-300 mb-3`}>
                {cat.icon}
              </div>
              <span className="text-gray-700 font-medium text-sm md:text-base text-center group-hover:text-red-600 transition-colors">{cat.name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
