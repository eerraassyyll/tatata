import { Link } from 'react-router-dom';
import Dish from '../icons/Dish';
import Chef from '../icons/Chef';

const dishes = [
  {
    title: 'Картофельный салат',
    price: 450,
    rating: 4.9,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCqkkS_BbzmbgKD5volTv0H0GwZ3rA6lTCQcgPKG7hvo_HXQANX-dEhY0b_-0JFQcheHlAgo59xxDRPvu2mM8KMJMVEu5_9NWYmk-7s93LGlMUKHWGIPKW8J4hBwdE5gd3RGq798n2K-jDe4CHn7B9mXBpzJ_j_HtZcj4tUcXwOE63eZEszQSBj1bf8kC5BM2ezg1rSa2txEu9msR6ux1U6ffd0lAozVu24UWQTwGkQyTWrAT57AIzTAdYVQwLxoFRMDb5oi4EsCI1T'
  },
  {
    title: 'Жареное яйцо',
    price: 280,
    rating: 4.7,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDHyUgRLk9LsjVefUhAzMZ57qa-lX073OTQz7qlPKNZn3CHJ2tvpJ58a9O54PV5QrfeP39ZLwlCJe4h5WhEeOXLD_PZ-U-wsCnHTcsfyKyuiIxeB6eqZDjJPwutItTdVUy4gaY7kfXMZ38k9lRHAP_THUvnpDGzhfO2uLjKz9iU13HBdauQJ9wyKfPnD9rcK03CFinXrxGNgi8uXfq5A2vibSXANmMUcyieK2-cnMvq0Mtb0DVtq_gYOzcrFHJgiEnuSgC-geXYfLrR'
  },
  {
    title: 'Помидорный салат',
    price: 390,
    rating: 4.8,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBDDeh3vk92gd3QXYXalYsNQRRDZGFUZk1qyjyICP1pxVBTc4x63QuXvKeKAQmrGuKxIZPYgZVyk_IqyTvsJB5gwLfmwT9IU9ulw-oLja4OMv0PDaVWh16D51iAa4dtSDa6lhci8efj0x8xY61ZIHjymR_pXf1smP5k6LgPAK7ofjwXgkjXoE8HJuXrW8PjeC2eENxYh0SnbYqcjVDEdP4SNoeMOd0yL6DDEMQTzpNB0Qe9fvjzNXGMMuL9-Am48ydbIzlDIFrXE2Xh'
  },
  {
    title: 'Хрустящие рулеты',
    price: 420,
    rating: 4.9,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC06JmmIONo9HlgzaGf_OkV964FD_7_gX-Kk1ndpvIERkFxxtFDIc_AB4paPiC7tehImUh4-lfmQJ0rSIawKmVZ2y0-fqIaniIO34RAZOIjGO_uTFTU773YS7t3zGVUmc-TFTvAUkPDQGzF-Meui8-9J6-SODrl1ZfximLbW7qYRKYZnZH9TxscliwVb1Z7-2EL3m4qMi9f3ZYDDiVHf837Vc9UiVCEC6fwpf6FaHdoZ_zDGF70vqEY98kIBAxFwHTajzLRQFNOqQz5'
  }
];

export default function Home() {
  return (
    <div className="space-y-0">
      {/* Герой */}
      <section className="py-24 px-8 md:px-16">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <div>
            <p className="text-emerald-700 font-semibold text-sm mb-4 uppercase tracking-wider">Аутентичные рецепты</p>
            <h1 className="text-6xl md:text-7xl font-bold leading-[1.1] text-slate-900 mb-8 tracking-tight">
              Где каждое блюдо <span className="text-emerald-700 italic">как дома</span>
            </h1>
            <p className="text-xl text-slate-600 max-w-lg mb-10 leading-relaxed">
              Мы бережно храним традиции домашней кухни, используя только свежие локальные продукты для создания вкусов, которые вы помните с детства.
            </p>
            <div className="flex flex-wrap gap-6">
              <Link
                to="/catalog"
                className="px-10 py-4 bg-emerald-700 text-white rounded-full font-bold hover:bg-emerald-800 transition transform hover:scale-105"
              >
                Посмотреть меню
              </Link>
              <button className="flex items-center gap-3 text-slate-900 font-bold hover:gap-5 transition-all group">
                Наша история
                <span className="text-emerald-700 group-hover:translate-x-1 transition-transform">→</span>
              </button>
            </div>
          </div>
          <div className="relative">
            <div className="absolute -top-12 -left-12 w-48 h-48 bg-orange-200 rounded-full opacity-20 blur-3xl"></div>
            <div className="relative rounded-3xl overflow-hidden transform hover:rotate-0 transition-transform duration-700">
              <img
                alt="Сигнатурное блюдо"
                className="w-full h-[600px] object-cover"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuD-9o6duD3OMczCd8TuMRfuvZuxlECxXz-tdj-d5d6C_jPEbSY6xoEn1yFb5YfyycQWHIfMOKcfKB2r52H9WrdbVhzftHWpZCUUG-7R64jLgodVtIZf-qIhhheoYbBEI9h8sQRNlOSnloquaRcDfrxBlcUFVN6PGXqlwCvNDo8ZXEfgABhnYHrNFZk7MlbpsUUgYOANp_JlsiUgH4CMHNN1249zjDqpfWbxO-AlnEJ35aT5tqgYK0j2SSmvTtHbMl_sbgb8QiK1ji6a"
              />
            </div>
            <div className="absolute -bottom-10 -left-10 bg-white/90 backdrop-blur-md p-6 rounded-3xl flex items-center gap-4">
              <div className="w-12 h-12 bg-emerald-100 rounded-full flex items-center justify-center">
                🌿
              </div>
              <div>
                <p className="text-xs font-bold text-slate-600 uppercase tracking-tighter">Только органика</p>
                <p className="text-sm font-bold text-slate-900">100% Локальные фермеры</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Популярные блюда */}
      <section className="py-32 px-8 bg-slate-50">
        <div className="max-w-7xl mx-auto">
          <div className="flex justify-between items-end mb-16">
            <div>
              <h2 className="text-5xl font-bold text-slate-900 mb-4">Популярные блюда</h2>
              <p className="text-slate-600 max-w-md">Наши гости возвращаются снова и снова за этими проверенными временем вкусами.</p>
            </div>
            <Link to="/catalog" className="text-emerald-700 font-bold text-lg border-b-2 border-emerald-700 pb-1">
              Весь список
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {dishes.map((dish) => (
              <div
                key={dish.title}
                className="group bg-white/95 backdrop-blur-sm rounded-2xl p-4 transition-all duration-300 hover:translate-y-[-8px]"
              >
                <div className="relative mb-6 aspect-square overflow-hidden rounded-2xl">
                  <img
                    alt={dish.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    src={dish.image}
                  />
                  <div className="absolute top-4 left-4 bg-white/90 backdrop-blur px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1">
                    <span className="text-yellow-500">★</span>
                    {dish.rating}
                  </div>
                </div>
                <div className="px-2">
                  <h3 className="text-xl font-bold text-slate-900 mb-1">{dish.title}</h3>
                  <div className="flex justify-between items-center mt-4">
                    <span className="text-2xl font-bold text-emerald-700">₸{dish.price}</span>
                    <button className="w-12 h-12 rounded-full bg-emerald-700 flex items-center justify-center text-white hover:scale-110 transition-transform font-bold text-xl">
                      +
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* О нас */}
      <section className="py-32 px-8 overflow-hidden">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
          <div className="relative order-2 lg:order-1">
            <div className="absolute -bottom-10 -right-10 w-64 h-64 bg-orange-200 rounded-full opacity-10 blur-3xl"></div>
            <img
              alt="Шеф готовит блюдо"
              className="relative rounded-3xl w-full h-[600px] object-cover z-10"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCHsegJD_8E09Yo-toyFMiOaIcjAWapIk0knFJ4lNteNX10dsL-EtmgZan5Ev58KGhLr3O9G6OgxIojXKr-3n9EChpqczNV2s8F_O5OZ8Llz9t_DITqaffCujkzDNYz6oe7GKsNB8-92HYcESEHbk1BpIJrcHgg5B1XZmYWYsbQ5Y8xXZu-uBZPrBootaTBB5yA5mt5AkCXsmz7m4kEe0Jf3OCKsl8XO2aHlTFW69UYNy-RZ8VEO6K7L2AJ23niWbVF3-jGDYgPAbFz"
            />
            <div className="absolute top-1/2 -left-12 -translate-y-1/2 hidden lg:block z-20">
              <div className="bg-white/90 backdrop-blur-md p-8 rounded-2xl max-w-[240px]">
                <p className="text-5xl font-bold text-emerald-700 mb-2">15+</p>
                <p className="text-slate-600 font-medium leading-tight uppercase text-xs tracking-widest">Лет безупречного мастерства и любви</p>
              </div>
            </div>
          </div>
          <div className="order-1 lg:order-2">
            <h2 className="text-5xl font-bold text-slate-900 mb-8">Больше чем ресторан</h2>
            <p className="text-xl text-slate-600 mb-6 leading-relaxed">
              The Artisanal Hearth — это место, где время замедляется. Мы верим, что еда — это искусство, а каждый гость — наш близкий друг. Наша философия основана на уважении к ингредиентам и честном подходе к приготовлению.
            </p>
            <p className="text-lg text-orange-700 font-medium mb-10 italic">
              "Мы не просто готовим еду, мы создаем моменты счастья, которыми хочется делиться с самыми дорогими людьми."
            </p>
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="bg-emerald-100 p-3 rounded-2xl flex-shrink-0">
                  <span className="text-emerald-700 text-xl">🚚</span>
                </div>
                <div>
                  <h4 className="text-lg font-bold text-slate-900">Свежие продукты ежедневно</h4>
                  <p className="text-slate-600">Поставки от локальных фермеров каждое утро в 6:00.</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="bg-emerald-100 p-3 rounded-2xl flex-shrink-0">
                  <span className="text-emerald-700 text-xl">🍽️</span>
                </div>
                <div>
                  <h4 className="text-lg font-bold text-slate-900">Авторские рецепты</h4>
                  <p className="text-slate-600">Уникальное прочтение классических домашних блюд.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Баннер */}
      <section className="px-8 py-24 mb-0">
        <div className="max-w-7xl mx-auto relative rounded-3xl overflow-hidden bg-gradient-to-br from-emerald-700 to-emerald-800 py-24 px-12 text-center">
          <div className="absolute inset-0 opacity-5 pointer-events-none" style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg width=\'60\' height=\'60\' viewBox=\'0 0 60 60\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cg fill=\'none\' fill-rule=\'evenodd\'%3E%3Cg fill=\'%23000000\' fill-opacity=\'0.1\'%3E%3Cpath d=\'M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z\'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")' }}></div>
          <div className="relative z-10">
            <h2 className="text-5xl md:text-6xl font-bold text-white mb-8 tracking-tight">Готовы заказать?</h2>
            <p className="text-white/80 text-xl max-w-2xl mx-auto mb-12">
              Оформите заказ на дом или забронируйте столик для незабываемого вечера. Мы уже ждем вас!
            </p>
            <div className="flex flex-wrap justify-center gap-6">
              <Link
                to="/catalog"
                className="bg-white text-emerald-700 px-12 py-4 rounded-full text-xl font-bold hover:scale-105 transition-transform"
              >
                Меню
              </Link>
              <button className="border-2 border-white text-white px-12 py-4 rounded-full text-xl font-bold hover:bg-white/10 transition-colors">
                Бронирование
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}