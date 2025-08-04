'use client';

import Link from 'next/link';
import { useState } from 'react';

export default function Home() {
  const [selectedCategory, setSelectedCategory] = useState('all');

  const categories = [
    { id: 'all', name: '全部', icon: 'ri-restaurant-line' },
    { id: 'chinese', name: '中餐', icon: 'ri-bowl-line' },
    { id: 'western', name: '西餐', icon: 'ri-cake-line' },
    { id: 'dessert', name: '甜品', icon: 'ri-cake-2-line' },
    { id: 'drink', name: '饮品', icon: 'ri-cup-line' }
  ];

  const dishes = [
    {
      id: 1,
      name: '宫保鸡丁',
      category: 'chinese',
      price: '¥32',
      rating: 4.8,
      image: 'https://readdy.ai/api/search-image?query=delicious%20kung%20pao%20chicken%20with%20peanuts%20and%20vegetables%20on%20white%20ceramic%20plate%2C%20professional%20food%20photography%2C%20warm%20lighting%2C%20simple%20clean%20background&width=400&height=300&seq=dish1&orientation=landscape',
      description: '经典川菜，鸡丁配花生米，麻辣鲜香'
    },
    {
      id: 2,
      name: '意式烤牛排',
      category: 'western',
      price: '¥88',
      rating: 4.9,
      image: 'https://readdy.ai/api/search-image?query=perfectly%20grilled%20beef%20steak%20with%20herbs%20and%20vegetables%20on%20elegant%20white%20plate%2C%20professional%20food%20photography%2C%20warm%20lighting%2C%20simple%20clean%20background&width=400&height=300&seq=dish2&orientation=landscape',
      description: '精选牛肉，意式香草调味，口感鲜嫩'
    },
    {
      id: 3,
      name: '提拉米苏',
      category: 'dessert',
      price: '¥28',
      rating: 4.7,
      image: 'https://readdy.ai/api/search-image?query=elegant%20tiramisu%20dessert%20with%20cocoa%20powder%20dusting%20on%20white%20plate%2C%20professional%20food%20photography%2C%20warm%20lighting%2C%20simple%20clean%20background&width=400&height=300&seq=dish3&orientation=landscape',
      description: '意式经典甜品，浓郁咖啡香味'
    },
    {
      id: 4,
      name: '抹茶拿铁',
      category: 'drink',
      price: '¥18',
      rating: 4.6,
      image: 'https://readdy.ai/api/search-image?query=creamy%20matcha%20latte%20with%20beautiful%20foam%20art%20in%20white%20ceramic%20cup%2C%20professional%20beverage%20photography%2C%20warm%20lighting%2C%20simple%20clean%20background&width=400&height=300&seq=dish4&orientation=landscape',
      description: '香醇抹茶与牛奶的完美融合'
    },
    {
      id: 5,
      name: '麻婆豆腐',
      category: 'chinese',
      price: '¥26',
      rating: 4.5,
      image: 'https://readdy.ai/api/search-image?query=traditional%20mapo%20tofu%20with%20minced%20meat%20and%20green%20onions%20in%20white%20bowl%2C%20professional%20food%20photography%2C%20warm%20lighting%2C%20simple%20clean%20background&width=400&height=300&seq=dish5&orientation=landscape',
      description: '四川传统名菜，麻辣鲜香，嫩滑爽口'
    },
    {
      id: 6,
      name: '海鲜意面',
      category: 'western',
      price: '¥45',
      rating: 4.8,
      image: 'https://readdy.ai/api/search-image?query=seafood%20pasta%20with%20shrimp%20and%20mussels%20on%20white%20plate%2C%20professional%20food%20photography%2C%20warm%20lighting%2C%20simple%20clean%20background&width=400&height=300&seq=dish6&orientation=landscape',
      description: '新鲜海鲜配意式面条，浓郁海洋风味'
    }
  ];

  const filteredDishes = selectedCategory === 'all' ? dishes : dishes.filter(dish => dish.category === selectedCategory);

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 to-red-50">
      {/* Header */}
      <header className="bg-white shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-orange-500 rounded-full flex items-center justify-center">
                <i className="ri-restaurant-line text-white text-lg"></i>
              </div>
              <h1 className="text-2xl font-bold text-gray-900 font-pacifico">美食天地</h1>
            </div>
            <nav className="hidden md:flex space-x-8">
              <Link href="/" className="text-gray-700 hover:text-orange-600 transition-colors cursor-pointer">首页</Link>
              <Link href="/menu" className="text-gray-700 hover:text-orange-600 transition-colors cursor-pointer">菜单</Link>
              <Link href="/about" className="text-gray-700 hover:text-orange-600 transition-colors cursor-pointer">关于我们</Link>
              <Link href="/contact" className="text-gray-700 hover:text-orange-600 transition-colors cursor-pointer">联系我们</Link>
            </nav>
            <button className="bg-orange-500 text-white px-6 py-2 rounded-full hover:bg-orange-600 transition-colors whitespace-nowrap cursor-pointer">
              立即点餐
            </button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative h-[600px] bg-gradient-to-r from-orange-400 to-red-500 flex items-center justify-center text-white">
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-30"
          style={{
            backgroundImage: 'url("https://readdy.ai/api/search-image?query=elegant%20restaurant%20interior%20with%20warm%20lighting%20and%20beautiful%20food%20displays%2C%20professional%20photography%2C%20cozy%20atmosphere%2C%20warm%20golden%20lighting%2C%20simple%20clean%20background&width=1200&height=600&seq=hero1&orientation=landscape")'
          }}
        ></div>
        <div className="relative z-10 text-center max-w-4xl mx-auto px-4">
          <h2 className="text-5xl font-bold mb-6">品味人生，享受美食</h2>
          <p className="text-xl mb-8 opacity-90">探索世界各地的精致美食，让每一口都成为难忘的回忆</p>
          <button className="bg-white text-orange-500 px-8 py-3 rounded-full text-lg font-semibold hover:bg-gray-100 transition-colors whitespace-nowrap cursor-pointer">
            浏览菜单
          </button>
        </div>
      </section>

      {/* Categories */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h3 className="text-3xl font-bold text-center mb-12 text-gray-900">美食分类</h3>
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            {categories.map(category => (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={`flex items-center space-x-2 px-6 py-3 rounded-full transition-all whitespace-nowrap cursor-pointer ${
                  selectedCategory === category.id
                    ? 'bg-orange-500 text-white shadow-lg'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                <i className={`${category.icon} text-lg`}></i>
                <span className="font-medium">{category.name}</span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Dishes Grid */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h3 className="text-3xl font-bold text-center mb-12 text-gray-900">精选美食</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredDishes.map(dish => (
              <div key={dish.id} className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow cursor-pointer">
                <div className="relative h-48">
                  <img 
                    src={dish.image} 
                    alt={dish.name}
                    className="w-full h-full object-cover object-top"
                  />
                  <div className="absolute top-4 right-4 bg-white px-2 py-1 rounded-full shadow-md">
                    <div className="flex items-center space-x-1">
                      <i className="ri-star-fill text-yellow-400 text-sm"></i>
                      <span className="text-sm font-medium">{dish.rating}</span>
                    </div>
                  </div>
                </div>
                <div className="p-6">
                  <h4 className="text-xl font-bold mb-2 text-gray-900">{dish.name}</h4>
                  <p className="text-gray-600 mb-4">{dish.description}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-2xl font-bold text-orange-500">{dish.price}</span>
                    <button className="bg-orange-500 text-white px-4 py-2 rounded-full hover:bg-orange-600 transition-colors whitespace-nowrap cursor-pointer">
                      <i className="ri-add-line mr-1"></i>
                      加入购物车
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h3 className="text-3xl font-bold text-center mb-12 text-gray-900">为什么选择我们</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <i className="ri-restaurant-2-line text-orange-500 text-2xl"></i>
              </div>
              <h4 className="text-xl font-semibold mb-2">新鲜食材</h4>
              <p className="text-gray-600">每日精选新鲜食材，确保每道菜品的品质和口感</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <i className="ri-time-line text-orange-500 text-2xl"></i>
              </div>
              <h4 className="text-xl font-semibold mb-2">快速配送</h4>
              <p className="text-gray-600">专业配送团队，30分钟内送达，保证食物温度</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <i className="ri-award-line text-orange-500 text-2xl"></i>
              </div>
              <h4 className="text-xl font-semibold mb-2">品质保证</h4>
              <p className="text-gray-600">严格的质量控制，让您享受最高品质的美食体验</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-orange-500 to-red-500 text-white">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h3 className="text-3xl font-bold mb-4">现在就开始您的美食之旅</h3>
          <p className="text-xl mb-8 opacity-90">立即下单，享受美味佳肴送到家的便捷服务</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-white text-orange-500 px-8 py-3 rounded-full text-lg font-semibold hover:bg-gray-100 transition-colors whitespace-nowrap cursor-pointer">
              立即点餐
            </button>
            <button className="border-2 border-white text-white px-8 py-3 rounded-full text-lg font-semibold hover:bg-white hover:text-orange-500 transition-colors whitespace-nowrap cursor-pointer">
              查看菜单
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <div className="w-8 h-8 bg-orange-500 rounded-full flex items-center justify-center">
                  <i className="ri-restaurant-line text-white text-lg"></i>
                </div>
                <h4 className="text-xl font-bold font-pacifico">美食天地</h4>
              </div>
              <p className="text-gray-400">为您提供最优质的美食体验，让每一餐都成为美好回忆。</p>
            </div>
            <div>
              <h5 className="text-lg font-semibold mb-4">快速链接</h5>
              <ul className="space-y-2 text-gray-400">
                <li><Link href="/" className="hover:text-white transition-colors cursor-pointer">首页</Link></li>
                <li><Link href="/menu" className="hover:text-white transition-colors cursor-pointer">菜单</Link></li>
                <li><Link href="/about" className="hover:text-white transition-colors cursor-pointer">关于我们</Link></li>
                <li><Link href="/contact" className="hover:text-white transition-colors cursor-pointer">联系我们</Link></li>
              </ul>
            </div>
            <div>
              <h5 className="text-lg font-semibold mb-4">客户服务</h5>
              <ul className="space-y-2 text-gray-400">
                <li><Link href="/help" className="hover:text-white transition-colors cursor-pointer">帮助中心</Link></li>
                <li><Link href="/delivery" className="hover:text-white transition-colors cursor-pointer">配送信息</Link></li>
                <li><Link href="/refund" className="hover:text-white transition-colors cursor-pointer">退款政策</Link></li>
                <li><Link href="/privacy" className="hover:text-white transition-colors cursor-pointer">隐私政策</Link></li>
              </ul>
            </div>
            <div>
              <h5 className="text-lg font-semibold mb-4">联系我们</h5>
              <div className="space-y-2 text-gray-400">
                <p className="flex items-center">
                  <i className="ri-phone-line mr-2"></i>
                  400-123-4567
                </p>
                <p className="flex items-center">
                  <i className="ri-mail-line mr-2"></i>
                  info@foodheaven.com
                </p>
                <p className="flex items-center">
                  <i className="ri-map-pin-line mr-2"></i>
                  北京市朝阳区美食街123号
                </p>
              </div>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; 2024 美食天地. 保留所有权利.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}