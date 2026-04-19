"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactSplitForm from '@/components/sections/contact/ContactSplitForm';
import FeatureHoverPattern from '@/components/sections/feature/featureHoverPattern/FeatureHoverPattern';
import FooterBaseReveal from '@/components/sections/footer/FooterBaseReveal';
import HeroOverlay from '@/components/sections/hero/HeroOverlay';
import InlineImageSplitTextAbout from '@/components/sections/about/InlineImageSplitTextAbout';
import MetricCardSeven from '@/components/sections/metrics/MetricCardSeven';
import NavbarLayoutFloatingInline from '@/components/navbar/NavbarLayoutFloatingInline';
import PricingCardNine from '@/components/sections/pricing/PricingCardNine';
import ProductCardFour from '@/components/sections/product/ProductCardFour';
import TestimonialCardOne from '@/components/sections/testimonial/TestimonialCardOne';
import { Coffee, Pizza, Utensils } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="elastic-effect"
        defaultTextAnimation="entrance-slide"
        borderRadius="pill"
        contentWidth="compact"
        sizing="mediumLargeSizeMediumTitles"
        background="aurora"
        cardStyle="layered-gradient"
        primaryButtonStyle="flat"
        secondaryButtonStyle="radial-glow"
        headingFontWeight="extrabold"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarLayoutFloatingInline
      navItems={[
        {
          name: "Hakkımızda",
          id: "about",
        },
        {
          name: "Menü",
          id: "menu",
        },
        {
          name: "Hizmetler",
          id: "services",
        },
        {
          name: "Sipariş",
          id: "order",
        },
        {
          name: "Rezervasyon",
          id: "contact",
        },
      ]}
      brandName="Pizza Il Forno"
      button={{
        text: "Rezervasyon Yap",
        href: "#contact",
      }}
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroOverlay
      title="Pizza Il Forno"
      description="Gerçek İtalyan Lezzetleri · Ankara'nın Kalbinde"
      buttons={[
        {
          text: "Menüyü Gör",
          href: "#menu",
        },
        {
          text: "Rezervasyon Yap",
          href: "#contact",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/high-angle-baking-delicious-pizza_23-2150235802.jpg?_wi=1"
      imageAlt="authentic italian restaurant interior"
      avatars={[
        {
          src: "http://img.b2bpic.net/free-photo/side-view-chef-baking-delicious-pizza_23-2150134283.jpg",
          alt: "Side view chef baking delicious pizza",
        },
        {
          src: "http://img.b2bpic.net/free-photo/baking-pizza-wood-fired-oven_23-2150134280.jpg",
          alt: "Baking pizza in wood fired oven",
        },
        {
          src: "http://img.b2bpic.net/free-photo/high-angle-baking-delicious-pizza_23-2150235790.jpg",
          alt: "High angle baking delicious pizza",
        },
        {
          src: "http://img.b2bpic.net/free-photo/baking-delicious-pizza-with-wood-fired-oven_23-2150134262.jpg",
          alt: "Baking delicious pizza with wood fired oven",
        },
        {
          src: "http://img.b2bpic.net/free-photo/close-up-woman-hand-putting-oregano-tomato-mozzarella-pizza_1150-4701.jpg",
          alt: "Close up of woman hand putting oregano over tomato and mozzarella on a pizza.",
        },
      ]}
      avatarText="5000+ Mutlu Misafir"
    />
  </div>

  <div id="about" data-section="about">
      <InlineImageSplitTextAbout
      useInvertedBackground={false}
      heading={[
        {
          type: "text",
          content: "İtalyan Geleneği Oran'da",
        },
        {
          type: "image",
          src: "http://img.b2bpic.net/free-photo/close-up-person-holding-up-dough_23-2148296914.jpg",
          alt: "chef making artisan pizza",
        },
      ]}
    />
  </div>

  <div id="services" data-section="services">
      <FeatureHoverPattern
      animationType="slide-up"
      textboxLayout="split"
      useInvertedBackground={true}
      features={[
        {
          icon: Pizza,
          title: "Otantik Pizza",
          description: "Geleneksel odun fırını lezzeti.",
        },
        {
          icon: Coffee,
          title: "İtalyan Kahveleri",
          description: "Espresso ve tatlı eşleşmeleri.",
        },
        {
          icon: Utensils,
          title: "Teras Oturma",
          description: "Açık havada keyifli anlar.",
        },
      ]}
      title="Sunduğumuz Hizmetler"
      description="Sizi ağırlamak ve lezzetlerimizi paylaşmak için her detay düşünüldü."
    />
  </div>

  <div id="menu" data-section="menu">
      <ProductCardFour
      animationType="slide-up"
      textboxLayout="split"
      gridVariant="uniform-all-items-equal"
      useInvertedBackground={false}
      products={[
        {
          id: "p1",
          name: "Margherita",
          price: "180 TL",
          variant: "Klasik",
          imageSrc: "http://img.b2bpic.net/free-photo/delicious-pizza-with-vegetables-arrangement_23-2148574222.jpg?_wi=1",
        },
        {
          id: "p2",
          name: "Füme Kaburga",
          price: "240 TL",
          variant: "Öne Çıkan",
          imageSrc: "http://img.b2bpic.net/free-photo/top-view-delicious-mushroom-pizza-with-cheese-olives-tomatoes-dark-surface-pizza-italy-meal-dough-food_140725-101790.jpg",
        },
        {
          id: "p3",
          name: "Sweet Chili Tavuk",
          price: "220 TL",
          variant: "Trend",
          imageSrc: "http://img.b2bpic.net/free-photo/top-view-pizza-detail_23-2148149175.jpg",
        },
        {
          id: "p4",
          name: "Bolognese Makarna",
          price: "195 TL",
          variant: "İtalyan",
          imageSrc: "http://img.b2bpic.net/free-photo/close-up-pizza-with-mozzarella-tomatoes_23-2148765299.jpg",
        },
        {
          id: "p5",
          name: "Tiramisu",
          price: "120 TL",
          variant: "Tatlı",
          imageSrc: "http://img.b2bpic.net/free-photo/top-view-sliced-mushroom-pizza-delicious-dough-dark-surface-dough-meal-food-italian-bake_140725-102073.jpg",
        },
        {
          id: "p6",
          name: "Affogato",
          price: "90 TL",
          variant: "Kahve",
          imageSrc: "http://img.b2bpic.net/free-photo/top-view-pizza-toppings-arrangement_23-2148601630.jpg",
        },
      ]}
      title="Menümüzden Seçkiler"
      description="El yapımı hamurlar, taze malzemeler ve İtalyan dokunuşu."
    />
  </div>

  <div id="pricing" data-section="pricing">
      <PricingCardNine
      animationType="slide-up"
      textboxLayout="split"
      useInvertedBackground={true}
      plans={[
        {
          id: "m1",
          title: "İş Yemeği",
          price: "550 TL",
          period: "/kişi",
          features: [
            "Başlangıç",
            "Ana Yemek",
            "Tatlı",
            "İçecek",
          ],
          button: {
            text: "Rezervasyon Yap",
            href: "#contact",
          },
          imageSrc: "http://img.b2bpic.net/free-vector/food-icons-pack_23-2147529917.jpg?_wi=1",
          imageAlt: "pizza icon minimal",
        },
        {
          id: "m2",
          title: "Doğum Günü",
          price: "650 TL",
          period: "/kişi",
          features: [
            "Özel Pasta",
            "Atıştırmalıklar",
            "İçecek Sınırsız",
            "Teras Özel",
          ],
          button: {
            text: "Rezervasyon Yap",
            href: "#contact",
          },
          imageSrc: "http://img.b2bpic.net/free-photo/high-angle-baking-delicious-pizza_23-2150235802.jpg?_wi=2",
          imageAlt: "pizza icon minimal",
        },
        {
          id: "m3",
          title: "Aile Menüsü",
          price: "1200 TL",
          period: "/masa",
          features: [
            "3x Pizza",
            "Salata",
            "İçecekler",
            "Paylaşımlı Tatlı",
          ],
          button: {
            text: "Rezervasyon Yap",
            href: "#contact",
          },
          imageSrc: "http://img.b2bpic.net/free-photo/close-up-person-holding-up-dough_23-2148296914.jpg?_wi=1",
          imageAlt: "pizza icon minimal",
        },
      ]}
      title="Özel Menüler"
      description="Grup etkinlikleri ve özel kutlamalarınız için."
    />
  </div>

  <div id="metrics" data-section="metrics">
      <MetricCardSeven
      animationType="slide-up"
      textboxLayout="split"
      useInvertedBackground={false}
      metrics={[
        {
          id: "m1",
          value: "150+",
          title: "Günlük Pizza",
          items: [
            "Odun fırını",
            "El yapımı",
          ],
        },
        {
          id: "m2",
          value: "5000+",
          title: "Mutlu Misafir",
          items: [
            "Google yorumu",
            "5 yıldız",
          ],
        },
        {
          id: "m3",
          value: "20+",
          title: "Farklı Lezzet",
          items: [
            "İtalyan tarifi",
            "Taze ürün",
          ],
        },
      ]}
      title="İstatistiklerimiz"
      description="Ankara'nın lezzet durağında rakamlarla biz."
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardOne
      animationType="slide-up"
      textboxLayout="split"
      gridVariant="bento-grid"
      useInvertedBackground={true}
      testimonials={[
        {
          id: "t1",
          name: "İlayda Nur",
          role: "Müşteri",
          company: "Ankara",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/man-standing-near-baked-pizza-dough-with-ingredients_23-2148785691.jpg",
          imageAlt: "Man standing near baked pizza dough with ingredients",
        },
        {
          id: "t2",
          name: "Doğukan Ali Çelik",
          role: "Gurme",
          company: "Oran",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/high-angle-baking-delicious-pizza_23-2150235802.jpg?_wi=3",
          imageAlt: "Man standing near baked pizza dough with ingredients",
        },
        {
          id: "t3",
          name: "Cemre Nilay K.",
          role: "Müşteri",
          company: "Çankaya",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/close-up-person-holding-up-dough_23-2148296914.jpg?_wi=2",
          imageAlt: "Man standing near baked pizza dough with ingredients",
        },
        {
          id: "t4",
          name: "Mukadder Y.",
          role: "Müşteri",
          company: "Ankara",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-vector/food-icons-pack_23-2147529917.jpg?_wi=2",
          imageAlt: "Man standing near baked pizza dough with ingredients",
        },
        {
          id: "t5",
          name: "Seda E.",
          role: "Gurme",
          company: "Oran",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/delicious-pizza-with-vegetables-arrangement_23-2148574222.jpg?_wi=2",
          imageAlt: "Man standing near baked pizza dough with ingredients",
        },
      ]}
      title="Misafirlerimiz Ne Diyor?"
      description="Ankara'nın en samimi İtalyan deneyiminden yorumlar."
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactSplitForm
      useInvertedBackground={false}
      title="Rezervasyon Talep Et"
      description="Kudüs Caddesi'ndeki restoranımızda yerinizi hemen ayırtın."
      inputs={[
        {
          name: "name",
          type: "text",
          placeholder: "Ad Soyad",
          required: true,
        },
        {
          name: "phone",
          type: "tel",
          placeholder: "Telefon",
          required: true,
        },
      ]}
      textarea={{
        name: "note",
        placeholder: "Özel notlarınız...",
        rows: 4,
        required: false,
      }}
      imageSrc="http://img.b2bpic.net/free-photo/front-view-chef-preparing-pizza_23-2150235789.jpg"
      imageAlt="Front view chef preparing pizza"
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterBaseReveal
      logoText="Pizza Il Forno"
      columns={[
        {
          title: "İletişim",
          items: [
            {
              label: "Kudüs Cad. No:6/1",
              href: "#",
            },
            {
              label: "0312 577 98 99",
              href: "tel:03125779899",
            },
          ],
        },
        {
          title: "Linkler",
          items: [
            {
              label: "Hakkımızda",
              href: "#about",
            },
            {
              label: "Menü",
              href: "#menu",
            },
          ],
        },
        {
          title: "Çalışma Saatleri",
          items: [
            {
              label: "Pzt-Per 11-22",
              href: "#",
            },
            {
              label: "Cum-Cmt 11-23",
              href: "#",
            },
          ],
        },
        {
          title: "Ödemeler",
          items: [
            {
              label: "Kredi Kartı",
              href: "#",
            },
            {
              label: "NFC Mobil",
              href: "#",
            },
          ],
        },
      ]}
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
