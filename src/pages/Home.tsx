import React from 'react';
import { Link } from 'react-router-dom';
import { useScrollAnimation } from '../hooks/useScrollAnimation';
import { ArrowRight, CheckCircle, Star } from 'lucide-react';
import { PiMouseMiddleClickLight } from "react-icons/pi";

const Home = () => {
  const [heroRef, heroVisible] = useScrollAnimation();
  const [productsRef, productsVisible] = useScrollAnimation();
  const [featuresRef, featuresVisible] = useScrollAnimation();

  const products = [
    {
      id: 1,
      name: 'İPA SİLME BEZİ',
      image: '/photo/ipa_silme_bezi.jpeg',
      description: 'polyester hav ve lif bırakmaz, Yüksek emiş özelliği.'
    },
    {
      id: 2,
      name: 'İPEK ELEK SÜZME BEZİ',
      image: '/photo/ipek_elek_suzme_bezi.jpeg',
      description: 'Doğal ve organik malzemelerden üretilen çevre dostu bez ürünleri.'
    },
    {
      id: 3,
      name: 'MİKRO-FİBER BEZ',
      image: 'photo/mikro-fiber_bez.jpeg',
      description: 'Müşteri taleplerinde göre özel desenli ve renkli bez üretimleri.'
    },
        {
      id: 4,
      name: 'BANDOCU ELDİVENİ',
      image: 'photo/bandocu_eldiveni.jpeg',
      description: 'Yüksek kaliteli pamuktan üretilmiş, yumuşak dokulu bez ürünleri.'
    }
  ];

  const features = [
    {
      icon: <CheckCircle className="h-6 w-6" />,
      title: 'Kaliteli Üretim',
      description: 'En kaliteli hammaddeler ile üretim yapıyoruz.'
    },
    {
      icon: <Star className="h-6 w-6" />,
      title: 'Özel Tasarım',
      description: 'Müşteri ihtiyaçlarına özel tasarım ve üretim.'
    },
    {
      icon: <ArrowRight className="h-6 w-6" />,
      title: 'Hızlı Teslimat',
      description: 'Zamanında ve güvenli teslimat garantisi.'
    }
  ];

  return (
    <div className="pt-16">
      {/* Hero Section */}
      <section 
        ref={heroRef} 
        className={`relative min-h-screen flex items-center justify-center overflow-hidden transition-all duration-1000 ${
          heroVisible ? 'opacity-100 transform translate-y-0' : 'opacity-0 transform translate-y-10'
        }`}
      >
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-gradient-to-r from-blue-900/70 to-gray-900/50 z-10"></div>
          <video
            className="w-full h-full object-cover"
            autoPlay
            loop
            muted
            playsInline
          >
            <source src="/videos/hero.webm" type="video/webm  " />
          </video>
        </div>
        
        <div className="relative z-20 text-center text-white max-w-4xl mx-auto px-4">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
            Özel Üretim
            <span className="text-yellow-500 block">Bez Ürünleri</span>
          </h1>
          <p className="text-xl md:text-2xl mb-8 opacity-90">
            Kaliteli hammaddeler ile özel tasarım bez üretimi yapıyoruz
          </p>
          <Link 
            to="/urunlerimiz"
            className="inline-block bg-yellow-500 hover:bg-yellow-600 text-black px-8 py-3 rounded-lg font-semibold text-lg transition-all duration-300 transform hover:scale-105"
          >
            Ürünlerimizi İnceleyin
          </Link>
          {/*<PiMouseMiddleClickLight />*/}



        </div>
      </section>
{/* Products Section */}
      <section 
        ref={productsRef}
        className={`py-20 bg-gray-50 transition-all duration-1000 delay-200 ${
          productsVisible ? 'opacity-100 transform translate-y-0' : 'opacity-0 transform translate-y-10'
        }`}
      >
        <div className="container mx-auto px-4 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Ürün Koleksiyonumuz</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Yüksek kaliteli bez ürünlerimizi keşfedin
            </p>
          </div>

          <div className="relative group">
            {/* Products Container */}
            <div className="relative overflow-hidden rounded-3xl">
              <div className="flex space-x-8 pb-8 transition-all duration-500 group-hover:blur-sm">
                {products.map((product, index) => (
                  <div
                    key={product.id}
                    className={`flex-shrink-0 w-80 bg-white rounded-2xl shadow-xl overflow-hidden transform transition-all duration-700 ${
                      productsVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
                    }`}
                    style={{ transitionDelay: `${index * 200}ms` }}
                  >
                    <div className="h-64 overflow-hidden">
                      <img
                        src={product.image}
                        alt={product.name}
                        className="w-full h-full object-cover transition-transform duration-500"
                      />
                    </div>
                    <div className="p-6">
                      <h3 className="text-2xl font-semibold text-gray-900 mb-3">{product.name}</h3>
                      <p className="text-gray-600 mb-4">{product.description}</p>
                      {/*<span className="text-blue-900 font-semibold transition-colors duration-200">
                        Detayları Gör →
                      </span> */}
                    </div>
                  </div>
                ))}
                
                {/* Additional products that appear to continue */}
                <div className="flex-shrink-0 w-80 bg-white rounded-2xl shadow-xl overflow-hidden opacity-60">
                  <div className="h-64 bg-gradient-to-r from-gray-200 to-gray-300"></div>
                  <div className="p-6">
                    <div className="h-6 bg-gray-300 rounded mb-3"></div>
                    <div className="h-4 bg-gray-200 rounded mb-2"></div>
                    <div className="h-4 bg-gray-200 rounded w-3/4"></div>
                  </div>
                </div>
                
                <div className="flex-shrink-0 w-80 bg-white rounded-2xl shadow-xl overflow-hidden opacity-40">
                  <div className="h-64 bg-gradient-to-r from-gray-100 to-gray-200"></div>
                  <div className="p-6">
                    <div className="h-6 bg-gray-200 rounded mb-3"></div>
                    <div className="h-4 bg-gray-100 rounded mb-2"></div>
                    <div className="h-4 bg-gray-100 rounded w-2/3"></div>
                  </div>
                </div>
              </div>
              
              {/* Fade effect on the right */}
              <div className="absolute top-0 right-0 w-40 h-full bg-gradient-to-l from-gray-50 via-gray-50/80 to-transparent pointer-events-none"></div>
            </div>

            {/* Hover Button */}
            <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-500 pointer-events-none group-hover:pointer-events-auto">
              <Link
                to="/urunlerimiz"
                className="bg-blue-900 hover:bg-yellow-500 text-white px-8 py-4 rounded-2xl font-semibold text-lg shadow-2xl transform scale-95 group-hover:scale-100 transition-all duration-300 hover:shadow-3xl"
              >
                Tüm Ürünleri Gör
                <ArrowRight className="inline-block ml-2 h-5 w-5" />
              </Link>
            </div>
          </div>
        </div>
      </section>
        {/* Product Types Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Ürün Çeşitlerimiz ve Kullanım Alanları</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Farklı sektörlere yönelik kaliteli bez ürünleri üretiyoruz. Her ürünümüz özel ihtiyaçlara göre tasarlanmıştır.
            </p>
          </div>

          <div className="space-y-20">
            {/* İPA Silme Bezi */}
            <div className="flex flex-col lg:flex-row items-center gap-12">
              <div className="lg:w-1/2">
                <div className="relative overflow-hidden rounded-2xl shadow-2xl">
                  <img
                    src="/photo/ipa_silme_bezi.jpeg"
                    alt="İPA Silme Bezi"
                    className="w-full h-80 object-cover transform hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
                </div>
              </div>
              <div className="lg:w-1/2 space-y-6">
                <h3 className="text-3xl font-bold text-gray-900">İPA Silme Bezi</h3>
                <p className="text-lg text-gray-700 leading-relaxed">
%100 polyester endüstriyel örme silme bezi
Ultrasonik kesim ile dilimleme yapılmaktadır, kesilen kenarlardan hav bırakma veya iplik atması yapmaz.
20×40, 30×40, 40×40 veya diğer istenilen ebatlarda dilimlenebilir
Tek taraflı desen, 200 gr/m2
Yüzeyi çizmez, hav veya lif bırakmaz.
Üstün hidrofilik özellik, yüksek sıvı emme kapasitesi
Tüm yüzeyler için uygundur
Otomotiv ve boya sanayi hassas yüzey işlemleri için uygundur
                </p>
                <div className="bg-blue-50 p-4 rounded-lg">
                  <p className="text-blue-800 font-medium">
                    <strong>burası değişecek;</strong> ✓ Steril üretim ✓ Antibakteriyel özellik ✓ Tek kullanımlık seçenekler
                  </p>
                </div>
              </div>
            </div>

            {/* İPEK ELEK SÜZME BEZİ */}
            <div className="flex flex-col lg:flex-row-reverse items-center gap-12">
              <div className="lg:w-1/2">
                <div className="relative overflow-hidden rounded-2xl shadow-2xl">
                  <img
                    src="/photo/ipek_elek_suzme_bezi.jpeg"
                    alt="İPEK ELEK SÜZME BEZİ"
                    className="w-full h-80 object-cover transform hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
                </div>
              </div>
              <div className="lg:w-1/2 space-y-6">
                <h3 className="text-3xl font-bold text-gray-900">İPEK ELEK SÜZME BEZİ (SCREEN MESH)</h3>
                <p className="text-lg text-gray-700 leading-relaxed">
İpek elek Bezi, Hava, Su, Yağ, yakıt, vs. filtresi olarak Tekstil, Cam, Seramik, Elektronik, Grafik, Plastik,Gıda, Kimya, Sağlık, Otomobil ve Reklam sektörlerinde kullanılmaktadır.

Ürünlerimiz sektörün en kaliteli özelliklerine sahiptir.  Eşit gözenekli, eşit atkı ve çözgü sayıları vardır.  Ürünümüz yüksek kopma mukavemetli %100 polyester monofilament iplikten üretilmiştir.  25 mikron ve üstü tüm özelliklerde ürün yelpazesi bulunmaktadır.
                </p>
                <div className="bg-green-50 p-4 rounded-lg">
                  <p className="text-green-800 font-medium">
                    <strong>burası değişecek;</strong> ✓ Yüksek emicilik ✓ Kimyasal direnç ✓ Yıkanabilir ve tekrar kullanılabilir
                  </p>
                </div>
              </div>
            </div>

            {/* MİKRO-FİBER BEZ */}
            <div className="flex flex-col lg:flex-row items-center gap-12">
              <div className="lg:w-1/2">
                <div className="relative overflow-hidden rounded-2xl shadow-2xl">
                  <img
                    src="photo/mikro-fiber_bez.jpeg"
                    alt="EMİKRO-FİBER BEZ"
                    className="w-full h-80 object-cover transform hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
                </div>
              </div>
              <div className="lg:w-1/2 space-y-6">
                <h3 className="text-3xl font-bold text-gray-900">MİKRO-FİBER BEZ</h3>
                <p className="text-lg text-gray-700 leading-relaxed">
                  <strong>burası değişecek;</strong>  Ev dekorasyonu, perde, masa örtüsü ve döşemelik kumaşlar için özel desenli bezler. 
                  Doğal pamuk ve organik liflerden üretilen, çevre dostu ve sağlıklı ev tekstili ürünleri. 
                  Renk ve desen seçenekleri ile kişisel zevklere uygun çözümler sunuyoruz.
                </p>
                <div className="bg-purple-50 p-4 rounded-lg">
                  <p className="text-purple-800 font-medium">
                    <strong>burası değişecek;</strong> ✓ Organik malzemeler ✓ Özel desenler ✓ Renk haslığı garantisi
                  </p>
                </div>
              </div>
            </div>

            {/* BANDOCU ELDİVENİ */}
            <div className="flex flex-col lg:flex-row-reverse items-center gap-12">
              <div className="lg:w-1/2">
                <div className="relative overflow-hidden rounded-2xl shadow-2xl">
                  <img
                    src="photo/bandocu_eldiveni.jpeg"
                    alt="BANDOCU ELDİVENİ"
                    className="w-full h-80 object-cover transform hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
                </div>
              </div>
              <div className="lg:w-1/2 space-y-6">
                <h3 className="text-3xl font-bold text-gray-900">BANDOCU ELDİVENİ</h3>
                <p className="text-lg text-gray-700 leading-relaxed">
                   <strong>burası değişecek;</strong>  Tören yürüyüşleri, konserler ve resmi geçitler için tasarlanan bandocu eldivenimiz; optik beyaz rengi, düzgün dikiş yapısı ve konforlu kalıbıyla kıyafetinizi tamamlar. Nefes alabilen pamuk-polyester karışımı kumaşı terlemeyi azaltır, yumuşak dokusu enstrüman üzerinde iz bırakmaz. Esnek bilek yapısı sayesinde güvenli ve rahat bir kullanım sunar; sık prova ve performanslarda formunu korur.
                </p>
                <div className="bg-yellow-50 p-4 rounded-lg">
                  <p className="text-yellow-800 font-medium">
                     <strong>burası değişecek;</strong> ✓ Leke direnci ✓ Sık yıkamaya dayanıklı ✓ Profesyonel görünüm
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Call to Action */}
          <div className="text-center mt-16">
            <div className="bg-gradient-to-r from-blue-900 to-gray-800 rounded-2xl p-8 text-white">
              <h3 className="text-2xl font-bold mb-4">Özel İhtiyaçlarınız İçin Çözüm Arıyorsunuz?</h3>
              <p className="text-lg mb-6 opacity-90">
                Hangi sektörde olursanız olun, size özel bez ürünleri üretebiliriz. 
                Detaylı bilgi almak için bizimle iletişime geçin.
              </p>
              <Link
                to="/iletisim"
                className="inline-block bg-yellow-500 hover:bg-yellow-600 text-black px-8 py-3 rounded-lg font-semibold transition-all duration-300 transform hover:scale-105"
              >
                İletişime Geçin
              </Link>
            </div>
          </div>
        </div>
      </section>
      {/* Features Section */}
      <section 
        ref={featuresRef}
        className={`py-20 bg-white transition-all duration-1000 delay-400 ${
          featuresVisible ? 'opacity-100 transform translate-y-0' : 'opacity-0 transform translate-y-10'
        }`}
      >
        <div className="container mx-auto px-4 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Neden Bizi Tercih Edin?</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Kaliteli hizmet ve güvenilir çözümler sunuyoruz
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div
                key={index}
                className={`text-center p-8 transform transition-all duration-700 hover:scale-105 ${
                  featuresVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
                }`}
                style={{ transitionDelay: `${index * 200}ms` }}
              >
                <div className="bg-blue-900 text-white w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                  {feature.icon}
                </div>
                <h3 className="text-2xl font-semibold text-gray-900 mb-4">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;