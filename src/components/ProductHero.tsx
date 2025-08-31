import React ,{ useState } from 'react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { HoverCard, HoverCardContent, HoverCardTrigger } from '@/components/ui/hover-card';
import { Star, Shield, Award, Truck, Info, ChevronLeft, ChevronRight ,RefreshCw  } from 'lucide-react';
import Slider from 'react-slick';
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';
import sL960 from '@/assets/s-l960.webp';
import sL1600_250g from '@/assets/s-l1600 250g.webp';
import manuka250gSpoon from '@/assets/manuka-honey-umf24-250g-spoon-353657.png';
import manuka500g from '@/assets/manuka-honey-umf24-500g-813039.webp';
import manuka500gSpoon from '@/assets/manuka-honey-umf24-500g-Spoon-655456.png';
import squeezyTube from '@/assets/SQUEEZYWEBSITETILES_USSHIPINGONLY_04.webp';
import honeyDrops from '@/assets/4._16_Drops_24_Product_page_Bundle_2000_x_2000_ce8b8d2b-7bab-47ab-9200-dae924d152e1.webp';

const ProductHero = () => {
  // Custom arrow components
  const CustomPrevArrow = ({ onClick }: { onClick?: () => void }) => (
    <button
      onClick={onClick}
      className="absolute left-2 top-1/2 -translate-y-1/2 z-10 bg-white/80 hover:bg-white rounded-full p-2 shadow-md transition-all duration-200"
    >
      <ChevronLeft className="h-5 w-5 text-gray-600" />
    </button>
  );

  const CustomNextArrow = ({ onClick }: { onClick?: () => void }) => (
    <button
      onClick={onClick}
      className="absolute right-2 top-1/2 -translate-y-1/2 z-10 bg-white/80 hover:bg-white rounded-full p-2 shadow-md transition-all duration-200"
    >
      <ChevronRight className="h-5 w-5 text-gray-600" />
    </button>
  );

  const sliderSettings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 3000,
    arrows: true,
    prevArrow: <CustomPrevArrow />,
    nextArrow: <CustomNextArrow />,
  };

  const productImages = [
     {
    src: sL960,
    alt: "Manuka Honey UMF 24+ - 125g"
  },
  {
    src: sL1600_250g,
    alt: "Manuka Honey UMF 24+ - 250g"
  },
  {
    src: manuka250gSpoon,
    alt: "Manuka Honey UMF 24+ - 250g with Spoon"
  },
  {
    src: manuka500g,
    alt: "Manuka Honey UMF 24+ - 500g"
  },
  {
    src: manuka500gSpoon,
    alt: "Manuka Honey UMF 24+ - 500g with Spoon"
  },
  {
    src: squeezyTube,
    alt: "Manuka Honey UMF 24+ - Squeezy Tube"
  },
  {
    src: honeyDrops,
    alt: "Manuka Soothing Drops"
  }
  ];
//   const cardImages = [
//   {
//     src: "/images/manuka-jar.jpg",
//     alt: "Manuka Honey Jar",
//     title: "Premium UMF 24+",
//     description: "Raw, natural Manuka honey packed with health benefits."
//   },
//   {
//     src: "/images/manuka-with-lemon.jpg",
//     alt: "Honey with Lemon",
//     title: "Daily Wellness",
//     description: "Perfect with lemon and warm water for immunity support."
//   },
//   {
//     src: "/images/manuka-lifestyle.jpg",
//     alt: "Lifestyle Use",
//     title: "Active Lifestyle",
//     description: "Fuel your day naturally with our MGO-rich honey."
//   },
//   {
//     src: "/images/manuka-comb.jpg",
//     alt: "Honeycomb",
//     title: "Natural Raw",
//     description: "Harvested directly from the honeycomb, pure and untouched."
//   }
// ];
const [selectedVariant, setSelectedVariant] = useState(1);

const variants = [
  { id: 1, name: "125g Jar", image: "https://newzealandhoneyco.com/cdn/shop/files/manuka-honey-nz-umf24-125g-708601.png?v=1743981077" },
  { id: 2, name: "250g Jar", image: "https://newzealandhoneyco.com/cdn/shop/files/manuka-honey-umf24-250g-614081.png?v=1715034656" },
  { id: 3, name: "250g + Spoon", image: "https://newzealandhoneyco.com/cdn/shop/files/manuka-honey-umf24-250g-spoon-353657.png?v=1743981077&width=713" },
  { id: 4, name: "500g Jar", image: "https://newzealandhoneyco.com/cdn/shop/files/manuka-honey-umf24-500g-813039.png?v=1743981077&width=713" },
  { id: 5, name: "Honey Tube", image: "https://newzealandhoneyco.com/cdn/shop/files/manuka-honey-umf24-500g-Spoon-655456.png?v=1743981077" },
  { id: 6, name: "Soothing Drops", image: "https://newzealandhoneyco.com/cdn/shop/files/SQUEEZYWEBSITETILES_USSHIPINGONLY_04.png?v=1743981077&width=713" },
  { id: 7, name: "Mini Jar", image: "https://newzealandhoneyco.com/cdn/shop/files/4._16_Drops_24_Product_page_Bundle_2000_x_2000_ce8b8d2b-7bab-47ab-9200-dae924d152e1.png?v=1754349609&width=713" },
];

  const [quantity, setQuantity] = useState(1);

  const decrease = () => {
    if (quantity > 1) setQuantity(quantity - 1);
  };

  const increase = () => {
    setQuantity(quantity + 1);}
  const [selectedOption, setSelectedOption] = useState("one-time");
 
  return (
    <section className="bg-gradient-subtle py-6 md:py-12 lg:py-20">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-12 items-center">
          <div className="relative order-1 lg:order-1">
          {/* Product Image Carousel */}
          <div className="relative order-1 lg:order-1">
            <div className="bg-white rounded-xl md:rounded-2xl p-4 md:p-8 shadow-elegant">
              <div className="max-w-sm md:max-w-md mx-auto">
                <Slider {...sliderSettings}>
                  {productImages.map((image, index) => (
                    <div key={index} className="outline-none">
                      <img 
                        src={image.src} 
                        alt={image.alt}
                        className="w-full h-auto mx-auto"
                      />
                    </div>
                  ))}
                </Slider>
              </div>
              <div className="absolute -top-2 -right-2 md:-top-4 md:-right-4">
                <Badge className="bg-gradient-primary text-primary-foreground px-2 py-1 md:px-4 md:py-2 text-sm md:text-lg font-bold">
                  UMF 24+
                </Badge>
              </div>
            </div>
          </div>
      {/* Collage Grid Below Carousel */}
  <div className="mt-6 max-w-sm md:max-w-md mx-auto">
    <div className="bg-white rounded-2xl shadow-lg p-8">
      {/* Top Row */}
      <div className="grid grid-cols-2 gap-2 mb-2">
        <img
          src="https://newzealandhoneyco.com/cdn/shop/files/1-manuka-honey-web-24_-5.png?v=1743981124&width=1600g"
          alt="Jar with spoon"
          className="rounded-lg w-full h-36 object-cover"
        />
        <img
          src="https://newzealandhoneyco.com/cdn/shop/files/1-manuka-honey-web-24.png?v=1743981124&width=1600"
          alt="Jars in hand"
          className="rounded-lg w-full h-36 object-cover"
        />
      </div>

      {/* Middle Large Image */}
      <div className="mb-2">
        <img
          src="https://i.ebayimg.com/images/g/RDEAAeSwdlRoptdR/s-l1600.webp"
          alt="Person with honey"
          className="rounded-lg w-full h-44 object-cover"
        />
      </div>

      {/* Bottom Row */}
      <div className="grid grid-cols-2 gap-2 mb-2">
        <img
          src="https://newzealandhoneyco.com/cdn/shop/files/1-manuka-honey-web-24_-1.png?v=1746672809&width=1600"
          alt="Pouring honey"
          className="rounded-lg w-full h-32 object-cover"
        />
        <img
          src="https://newzealandhoneyco.com/cdn/shop/files/1-manuka-honey-web-24_-3.png?v=1746672809&width=1600"
          alt="Jar"
          className="rounded-lg w-full h-32 object-cover"
        />
      </div>

      {/* Bottom Row 2 */}
      <div className="grid grid-cols-2 gap-2">
        <img
          src="https://newzealandhoneyco.com/cdn/shop/files/US_24_Product_tiles_250g__2000_x_2000_06.jpg?v=1746672809&width=1600"
          alt="Lifestyle yoga"
          className="rounded-lg w-full h-32 object-cover"
        />
        <img
          src="https://newzealandhoneyco.com/cdn/shop/files/NEwZealandManukaHoneyUMF24_-06-136149.png?v=1746672809&width=1600"
          alt="Honeycomb"
          className="rounded-lg w-full h-32 object-cover"
        />
      </div>
    </div>
  </div>
  </div>
          {/* Product Information */}
          <div className="space-y-4 md:space-y-6 order-2 lg:order-2">
            <div>
              <Badge variant="secondary" className="mb-3 md:mb-4 text-xs md:text-sm">
                Premium Quality
              </Badge>
              <h1 className="text-2xl md:text-4xl lg:text-6xl font-bold text-foreground mb-3 md:mb-4">
                Manuka Honey
              </h1>
              <div className="flex items-center space-x-2 mb-2">
                <p className="text-base md:text-xl text-muted-foreground">
                  UMF 24+ • MGO 1122+
                </p>
                <HoverCard>
                  <HoverCardTrigger asChild>
                    <Info className="h-4 w-4 text-muted-foreground cursor-help hover:text-primary transition-colors" />
                  </HoverCardTrigger>
                  <HoverCardContent className="w-80 md:w-96 p-4 md:p-6">
                    <div className="space-y-4">
                      <h4 className="font-semibold text-base">What is UMF and MGO?</h4>
                      
                      {/* UMF Section */}
                      <div className="space-y-3">
                        <div>
                          <h5 className="font-medium text-sm">UMF</h5>
                          <p className="text-sm text-muted-foreground">
                            is the strength and purity rating of Manuka honey.
                          </p>
                        </div>
                        
                        <div className="space-y-2">
                          <div className="flex justify-between text-xs">
                            <span className="text-orange-500 font-medium">10+</span>
                            <span className="text-orange-600 font-medium">15+</span>
                            <span className="text-pink-500 font-medium">20+</span>
                            <span className="text-purple-500 font-medium">24+</span>
                            <span className="text-blue-500 font-medium">26+</span>
                            <span className="text-green-500 font-medium">28+</span>
                            <span className="text-green-600 font-medium">30+</span>
                          </div>
                          <div className="w-full h-2 bg-gradient-to-r from-orange-300 via-purple-500 to-green-600 rounded"></div>
                        </div>
                        
                        <p className="text-sm text-muted-foreground">
                          The higher the number, the greater the potency and rarity of Manuka honey.
                        </p>
                      </div>

                      {/* MGO Section */}
                      <div className="space-y-3">
                        <div>
                          <h5 className="font-medium text-sm">MGO</h5>
                          <p className="text-sm text-muted-foreground">
                            is the key natural compound that gives Manuka honey its special antibacterial strength.
                          </p>
                        </div>
                        
                        <div className="space-y-2">
                          <div className="flex justify-between text-xs">
                            <span className="text-orange-500 font-medium">263+</span>
                            <span className="text-red-500 font-medium">514+</span>
                            <span className="text-pink-500 font-medium">829+</span>
                            <span className="text-purple-500 font-medium">1122+</span>
                            <span className="text-blue-500 font-medium">1282+</span>
                            <span className="text-green-500 font-medium">1450+</span>
                            <span className="text-green-600 font-medium">1620+</span>
                          </div>
                          <div className="w-full h-2 bg-gradient-to-r from-orange-300 via-purple-500 to-green-600 rounded"></div>
                        </div>
                        
                        <p className="text-sm text-muted-foreground">
                          The higher the number, the higher the antibacterial properties in the honey.
                        </p>
                      </div>
                    </div>
                  </HoverCardContent>
                </HoverCard>
              </div>
              <div className="flex items-center space-x-2 mb-4 md:mb-6">
                <div className="flex items-center">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 md:h-5 md:w-5 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <span className="text-sm md:text-base text-muted-foreground">(127 reviews)</span>
              </div>
            </div>

            <p className="text-sm md:text-lg text-muted-foreground leading-relaxed">
              Pure New Zealand Manuka honey with exceptional UMF 24+ rating. This premium honey offers 
              powerful antibacterial properties and is perfect for daily wellness routines.
            </p>

            {/* Features */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3 md:gap-4">
              <div className="flex items-center space-x-2">
                <Shield className="h-4 w-4 md:h-5 md:w-5 text-primary" />
                <span className="text-xs md:text-sm font-medium">UMF Certified</span>
              </div>
              <div className="flex items-center space-x-2">
                <Award className="h-4 w-4 md:h-5 md:w-5 text-primary" />
                <span className="text-xs md:text-sm font-medium">Premium Grade</span>
              </div>
              <div className="flex items-center space-x-2">
                <Truck className="h-4 w-4 md:h-5 md:w-5 text-primary" />
                <span className="text-xs md:text-sm font-medium">Fast Shipping</span>
              </div>
            </div>

           {/* Variant Selection */}
<div className="space-y-4">
  <h3 className="text-sm md:text-base font-semibold tracking-wide text-gray-700">
    SIZE (SELECT ONE)
  </h3>
  <p className="text-sm text-gray-500">Variant: 125g | 4.4oz</p>

  <div className="grid grid-cols-3 md:grid-cols-4 gap-4">
    {variants.map((variant, index) => (
      <button
        key={index}
        className={`border rounded-xl p-2 flex flex-col items-center justify-center transition hover:shadow-md ${
          selectedVariant === variant.id ? "border-orange-500 shadow-lg" : "border-gray-200"
        }`}
        onClick={() => setSelectedVariant(variant.id)}
      >
        <img
          src={variant.image}
          alt={variant.name}
          className="w-20 h-20 object-contain mb-2"
        />
        <span className="text-xs font-medium text-gray-700">{variant.name}</span>
      </button>
    ))}
  </div>
</div>

              <div className="space-y-6">
      {/* Payment Options */}
      <div className="bg-gray-100 rounded-2xl p-4">
        <p className="text-sm font-medium text-gray-600 mb-3">
          PAYMENT OPTIONS (SELECT ONE)
        </p>
        <div className="flex gap-3">
          {/* One-time purchase */}
          <button
            onClick={() => setSelectedOption("one-time")}
            className={`flex-1 rounded-full px-6 py-4 text-center font-medium transition ${
              selectedOption === "one-time"
                ? "bg-yellow-500 text-white"
                : "border border-yellow-500 text-gray-800"
            }`}
          >
            <div>One-time purchase</div>
            <div className="text-sm font-semibold">$55.88 USD</div>
          </button>

          {/* Subscription */}
          <button
            onClick={() => setSelectedOption("subscription")}
            className={`flex-1 rounded-full px-6 py-4 text-center font-medium transition ${
              selectedOption === "subscription"
                ? "bg-yellow-500 text-white"
                : "border border-yellow-500 text-gray-800"
            }`}
          >
            <div>Subscribe & save 20%</div>
            <div className="text-sm font-semibold">$44.70 USD</div>
          </button>
        </div>

        {/* Info text */}
        <div className="flex items-center mt-3 text-sm text-gray-600">
          <RefreshCw className="w-4 h-4 mr-2" />
          What is a Subscription?
        </div>
      </div>
              
      <div className="flex items-center gap-4">
      {/* Quantity Selector */}
      <div className="flex items-center bg-yellow-500 rounded-full px-20 py-2 text-white font-medium">
        <button
          onClick={decrease}
          className="px-2 text-lg font-bold hover:opacity-80"
        >
          −
        </button>
        <span className="px-3">{quantity}</span>
        <button
          onClick={increase}
          className="px-2 text-lg font-bold hover:opacity-80"
        >
          +
        </button>
      </div>

      {/* Add to Cart Button */}
      <Button
        size="lg"
        className="rounded-full bg-gray-800 text-white hover:bg-gray-700 px-20"
      >
        ADD TO CART
      </Button>
    </div>

          {/* ================= Bundle Card ================= */}
      <div className="bg-gray-100 rounded-2xl p-4">
        <h2 className="text-lg font-semibold mb-4 text-center">Beauty Bundle</h2>
        <div className="flex items-center justify-between">
          {/* Product Images & Names */}
          <div className="flex items-center gap-4">
            <div className="flex flex-col items-center">
              <img src="https://newzealandhoneyco.com/cdn/shop/files/manuka-honey-umf20-250g-611528.png" alt="UMF 20+" className="rounded" />
              <span className="text-sm font-medium">UMF 20+</span>
              <select className="mt-1 border rounded px-2 py-1 text-sm">
                <option>250g</option>
                <option>500g</option>
              </select>
            </div>

            <span className="font-bold">+</span>

            <div className="flex flex-col items-center">
              <img src="https://newzealandhoneyco.com/cdn/shop/files/manuka-honey-umf24-250g-614081.png?v=1715034656&width=713" alt="UMF 24+" className="rounded" />
              <span className="text-sm font-medium">UMF 24+</span>
              <select className="mt-1 border rounded px-2 py-1 text-sm">
                <option>250g</option>
                <option>500g</option>
              </select>
            </div>

            <span className="font-bold">+</span>

            <div className="flex flex-col items-center">
              <img src="https://newzealandhoneyco.com/cdn/shop/files/Manuka-Honey-Wooden-Spoon-12cm_9f2a2df8-32f0-48f9-a64b-fd0cd1b30d8a-452168.png?v=1715034337&width=713" alt="Wooden Spoon" className="rounded" />
              <span className="text-sm font-medium">Wooden Spoon</span>
            </div>
          </div>

          {/* Price & Add Bundle */}
          <div className="text-right">
            <p className="line-through text-gray-400 text-sm">$478.75 USD</p>
            <p className="text-lg font-semibold text-gray-800">
              $430.88 USD <span className="text-green-600 text-sm">Save 10%</span>
            </p>
            <Button className="mt-2 rounded-full bg-gray-800 text-white hover:bg-gray-700 px-6">
              ADD BUNDLE TO CART
            </Button>
          </div>
        </div>
      </div>
      {/* ================= Paragraph Beneath ================= */}
      <div className="text-sm text-gray-700 space-y-4">
        <p>
          🌈 Colourclub members earn up to <span className="font-bold">56</span> reward points when
          buying this item. <a href="#" className="text-blue-600">Sign up or log in</a>
        </p>

        <div className="flex justify-between border-t pt-2">
          <p><span className="font-semibold">DELIVERY</span><br />FREE DELIVERY ON ORDERS OVER $30</p>
          <p><span className="font-semibold">ESTIMATED DELIVERY DATE</span><br />Jun 9 - Jun 13</p>
        </div>

        <div className="border-t pt-2">
          <p><span className="font-semibold">AFTERPAY</span><br />
            or 4 interest-free payments of $13.97 with <span className="text-green-600">Afterpay</span>
          </p>
        </div>

        <div className="border-t pt-2">
  <p className="font-semibold mb-2">UMF™ SCALE</p>
  <div className="flex gap-6">
    {[
      { label: "UMF™ 10+", color: "border-orange-400 text-orange-500" },
      { label: "UMF™ 15+", color: "border-gray-300 text-gray-500" },
      { label: "UMF™ 20+", color: "border-gray-300 text-gray-500" },
      { label: "UMF™ 24+", color: "border-pink-600 text-pink-600" },
      { label: "UMF™ 26+", color: "border-green-400 text-green-500" },
      { label: "UMF™ 28+", color: "border-gray-300 text-gray-500" },
      { label: "UMF™ 30+", color: "border-gray-300 text-gray-500" },
    ].map((item, idx) => (
      <div
        key={idx}
        className={`flex flex-col items-center cursor-pointer`}
      >
        <span className={`text-sm font-medium ${item.color}`}>
          {item.label}
        </span>
        {/* underline bar */}
        <span className={`h-0.5 w-full mt-1 ${item.color}`}></span>
      </div>
    ))}
  </div>
</div>

<div className="border-t pt-2">
  <p className="font-semibold mb-2">TASTE PROFILE</p>
  <div className="flex items-center gap-2 w-full">
    <span className="text-xs">Clean & Intense</span>
    <input
      type="range"
      min="0"
      max="100"
      defaultValue="50"
      className="flex-1 h-2 rounded-lg appearance-none cursor-pointer 
        bg-gradient-to-r from-orange-400 via-pink-500 to-green-400"
      style={{
        accentColor: "black", // ensures thumb is black
      }}
    />
    <span className="text-xs">Bold & Intense</span>
  </div>
</div>

      </div>
            </div>
          </div>
        </div>
      </div>
      
    </section>
  );
};

export default ProductHero;