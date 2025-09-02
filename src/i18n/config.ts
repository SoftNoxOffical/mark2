import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

const resources = {
  tr: {
    translation: {
      // Navigation
      nav: {
        home: 'Ana Sayfa',
        products: 'Ürünlerimiz',
        about: 'Hakkımızda',
        contact: 'İletişim',
        quote: 'Teklif Al'
      },
      // Home page
      home: {
        heroTitle: 'Özel Üretim',
        heroSubtitle: 'Bez Ürünleri',
        heroDescription: 'Kaliteli hammaddeler ile özel tasarım bez üretimi yapıyoruz',
        heroButton: 'Ürünlerimizi İnceleyin',
        productsTitle: 'Ürün Koleksiyonumuz',
        productsSubtitle: 'Yüksek kaliteli bez ürünlerimizi keşfedin',
        featuresTitle: 'Neden Bizi Tercih Edin?',
        featuresSubtitle: 'Kaliteli hizmet ve güvenilir çözümler sunuyoruz',
        viewAllProducts: 'Tüm Ürünleri Gör',
        productTypesTitle: 'Ürün Çeşitlerimiz ve Kullanım Alanları',
        productTypesSubtitle: 'Farklı sektörlere yönelik kaliteli bez ürünleri üretiyoruz. Her ürünümüz özel ihtiyaçlara göre tasarlanmıştır.',
        specialNeedsTitle: 'Özel İhtiyaçlarınız İçin Çözüm Arıyorsunuz?',
        specialNeedsDescription: 'Hangi sektörde olursanız olun, size özel bez ürünleri üretebiliriz. Detaylı bilgi almak için bizimle iletişime geçin.',
        contactButton: 'İletişime Geçin'
      },
      // Products
      products: {
        ipaCloth: {
          name: 'İPA SİLME BEZİ',
          description: '%100 polyester endüstriyel örme silme bezi. Ultrasonik kesim ile dilimleme yapılmaktadır, kesilen kenarlardan hav bırakma veya iplik atması yapmaz.',
          features: 'Steril üretim ✓ Antibakteriyel özellik ✓ Tek kullanımlık seçenekler'
        },
        silkMesh: {
          name: 'İPEK ELEK SÜZME BEZİ',
          description: 'İpek elek Bezi, Hava, Su, Yağ, yakıt, vs. filtresi olarak Tekstil, Cam, Seramik, Elektronik, Grafik, Plastik,Gıda, Kimya, Sağlık, Otomobil ve Reklam sektörlerinde kullanılmaktadır.',
          features: 'Yüksek emicilik ✓ Kimyasal direnç ✓ Yıkanabilir ve tekrar kullanılabilir'
        },
        microFiber: {
          name: 'MİKRO-FİBER BEZ',
          description: 'Ev dekorasyonu, perde, masa örtüsü ve döşemelik kumaşlar için özel desenli bezler.',
          features: 'Organik malzemeler ✓ Özel desenler ✓ Renk haslığı garantisi'
        },
        bandocuGlove: {
          name: 'BANDOCU ELDİVENİ',
          description: 'Tören yürüyüşleri, konserler ve resmi geçitler için tasarlanan bandocu eldivenimiz; optik beyaz rengi, düzgün dikiş yapısı ve konforlu kalıbıyla kıyafetinizi tamamlar.',
          features: 'Leke direnci ✓ Sık yıkamaya dayanıklı ✓ Profesyonel görünüm'
        }
      },
      // Features
      features: {
        quality: {
          title: 'Kaliteli Üretim',
          description: 'En kaliteli hammaddeler ile üretim yapıyoruz.'
        },
        design: {
          title: 'Özel Tasarım',
          description: 'Müşteri ihtiyaçlarına özel tasarım ve üretim.'
        },
        delivery: {
          title: 'Hızlı Teslimat',
          description: 'Zamanında ve güvenli teslimat garantisi.'
        }
      },
      // Quote form
      quote: {
        title: 'Teklif Talep Formu',
        subtitle: 'Özel ihtiyaçlarınız için teklif almak üzere formu doldurun',
        formButton: 'Teklif Formu',
        description: 'Aşağıdaki formu doldurarak özel bez ürünleri için teklif alabilirsiniz.'
      }
    }
  },
  en: {
    translation: {
      // Navigation
      nav: {
        home: 'Home',
        products: 'Products',
        about: 'About',
        contact: 'Contact',
        quote: 'Get Quote'
      },
      // Home page
      home: {
        heroTitle: 'Custom Production',
        heroSubtitle: 'Fabric Products',
        heroDescription: 'We produce custom designed fabrics with quality raw materials',
        heroButton: 'Explore Our Products',
        productsTitle: 'Our Product Collection',
        productsSubtitle: 'Discover our high-quality fabric products',
        featuresTitle: 'Why Choose Us?',
        featuresSubtitle: 'We provide quality service and reliable solutions',
        viewAllProducts: 'View All Products',
        productTypesTitle: 'Our Product Types and Usage Areas',
        productTypesSubtitle: 'We produce quality fabric products for different sectors. Each of our products is designed according to special needs.',
        specialNeedsTitle: 'Looking for Solutions for Your Special Needs?',
        specialNeedsDescription: 'Whatever sector you are in, we can produce special fabric products for you. Contact us for detailed information.',
        contactButton: 'Contact Us'
      },
      // Products
      products: {
        ipaCloth: {
          name: 'IPA CLEANING CLOTH',
          description: '100% polyester industrial knitted cleaning cloth. Sliced with ultrasonic cutting, does not leave lint or thread shedding from cut edges.',
          features: 'Sterile production ✓ Antibacterial properties ✓ Single-use options'
        },
        silkMesh: {
          name: 'SILK SCREEN MESH',
          description: 'Silk screen mesh is used as air, water, oil, fuel, etc. filter in Textile, Glass, Ceramic, Electronics, Graphics, Plastic, Food, Chemical, Health, Automotive and Advertising sectors.',
          features: 'High absorbency ✓ Chemical resistance ✓ Washable and reusable'
        },
        microFiber: {
          name: 'MICRO-FIBER CLOTH',
          description: 'Specially patterned fabrics for home decoration, curtains, tablecloths and upholstery fabrics.',
          features: 'Organic materials ✓ Special patterns ✓ Color fastness guarantee'
        },
        bandocuGlove: {
          name: 'BAND GLOVES',
          description: 'Our band gloves designed for ceremonial marches, concerts and official parades; completes your outfit with its optical white color, neat stitching structure and comfortable fit.',
          features: 'Stain resistance ✓ Resistant to frequent washing ✓ Professional appearance'
        }
      },
      // Features
      features: {
        quality: {
          title: 'Quality Production',
          description: 'We produce with the highest quality raw materials.'
        },
        design: {
          title: 'Custom Design',
          description: 'Custom design and production according to customer needs.'
        },
        delivery: {
          title: 'Fast Delivery',
          description: 'On-time and safe delivery guarantee.'
        }
      },
      // Quote form
      quote: {
        title: 'Quote Request Form',
        subtitle: 'Fill out the form to get a quote for your special needs',
        formButton: 'Quote Form',
        description: 'You can get a quote for custom fabric products by filling out the form below.'
      }
    }
  },
  de: {
    translation: {
      // Navigation
      nav: {
        home: 'Startseite',
        products: 'Produkte',
        about: 'Über uns',
        contact: 'Kontakt',
        quote: 'Angebot anfordern'
      },
      // Home page
      home: {
        heroTitle: 'Maßgeschneiderte Produktion',
        heroSubtitle: 'Stoffprodukte',
        heroDescription: 'Wir produzieren maßgeschneiderte Stoffe mit hochwertigen Rohstoffen',
        heroButton: 'Unsere Produkte erkunden',
        productsTitle: 'Unsere Produktkollektion',
        productsSubtitle: 'Entdecken Sie unsere hochwertigen Stoffprodukte',
        featuresTitle: 'Warum uns wählen?',
        featuresSubtitle: 'Wir bieten Qualitätsservice und zuverlässige Lösungen',
        viewAllProducts: 'Alle Produkte anzeigen',
        productTypesTitle: 'Unsere Produkttypen und Anwendungsbereiche',
        productTypesSubtitle: 'Wir produzieren hochwertige Stoffprodukte für verschiedene Branchen. Jedes unserer Produkte ist nach besonderen Bedürfnissen konzipiert.',
        specialNeedsTitle: 'Suchen Sie Lösungen für Ihre besonderen Bedürfnisse?',
        specialNeedsDescription: 'In welcher Branche Sie auch tätig sind, wir können spezielle Stoffprodukte für Sie produzieren. Kontaktieren Sie uns für detaillierte Informationen.',
        contactButton: 'Kontaktieren Sie uns'
      },
      // Products
      products: {
        ipaCloth: {
          name: 'IPA REINIGUNGSTUCH',
          description: '100% Polyester industrielles Strick-Reinigungstuch. Mit Ultraschallschnitt geschnitten, hinterlässt keine Flusen oder Fadenabwurf an den Schnittkanten.',
          features: 'Sterile Produktion ✓ Antibakterielle Eigenschaften ✓ Einwegoptionen'
        },
        silkMesh: {
          name: 'SEIDENSIEB-GEWEBE',
          description: 'Seidensieb-Gewebe wird als Luft-, Wasser-, Öl-, Kraftstoff- usw. Filter in Textil-, Glas-, Keramik-, Elektronik-, Grafik-, Kunststoff-, Lebensmittel-, Chemie-, Gesundheits-, Automobil- und Werbebranchen verwendet.',
          features: 'Hohe Saugfähigkeit ✓ Chemische Beständigkeit ✓ Waschbar und wiederverwendbar'
        },
        microFiber: {
          name: 'MIKROFASER-TUCH',
          description: 'Speziell gemusterte Stoffe für Heimdekoration, Vorhänge, Tischdecken und Polsterstoffe.',
          features: 'Organische Materialien ✓ Spezielle Muster ✓ Farbechtheit garantiert'
        },
        bandocuGlove: {
          name: 'BAND-HANDSCHUHE',
          description: 'Unsere für zeremonielle Märsche, Konzerte und offizielle Paraden entworfenen Band-Handschuhe; vervollständigen Ihr Outfit mit ihrer optisch weißen Farbe, ordentlichen Nähstruktur und bequemen Passform.',
          features: 'Fleckenbeständigkeit ✓ Beständig gegen häufiges Waschen ✓ Professionelles Aussehen'
        }
      },
      // Features
      features: {
        quality: {
          title: 'Qualitätsproduktion',
          description: 'Wir produzieren mit den hochwertigsten Rohstoffen.'
        },
        design: {
          title: 'Maßgeschneidertes Design',
          description: 'Maßgeschneidertes Design und Produktion nach Kundenbedürfnissen.'
        },
        delivery: {
          title: 'Schnelle Lieferung',
          description: 'Pünktliche und sichere Liefergarantie.'
        }
      },
      // Quote form
      quote: {
        title: 'Angebotsanfrage-Formular',
        subtitle: 'Füllen Sie das Formular aus, um ein Angebot für Ihre besonderen Bedürfnisse zu erhalten',
        formButton: 'Angebotsformular',
        description: 'Sie können ein Angebot für maßgeschneiderte Stoffprodukte erhalten, indem Sie das untenstehende Formular ausfüllen.'
      }
    }
  }
};

i18n
  .use(initReactI18next)
  .init({
    resources,
    lng: 'tr', // default language
    fallbackLng: 'tr',
    interpolation: {
      escapeValue: false
    }
  });

export default i18n;