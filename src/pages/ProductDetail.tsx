import { useParams, Link } from "react-router-dom";
import { ArrowLeft, Star, Truck, Shield, Phone, MessageCircle } from "lucide-react";
import Header from "@/components/Header";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";

// Import product images
import boxProfileImg from "@/assets/box-profile.jpg";
import versatileImg from "@/assets/versatile.jpg";
import romantileImg from "@/assets/romantile.jpg";
import corrugatedImg from "@/assets/corrugated.jpg";
import aluzincImg from "@/assets/alu-zinc.jpg";
import maishaTileImg from "@/assets/maisha-tile.jpg";

const products = [
  {
    id: "box-profile",
    name: "BOX PROFILE",
    price: 470,
    image: boxProfileImg,
    badge: "SALE!",
    features: ["Weather Resistant", "25 Year Warranty", "Easy Installation", "Anti-Corrosion Coating", "Lightweight Design"],
    description: "Premium box profile roofing sheets engineered for superior durability and modern aesthetics. Perfect for residential and commercial applications.",
    specifications: {
      "Material": "High-grade galvanized steel",
      "Thickness": "0.4mm - 0.7mm",
      "Width": "1000mm effective coverage",
      "Length": "Custom lengths available",
      "Coating": "Zinc coating 275g/m²",
      "Color Options": "Multiple colors available"
    },
    benefits: [
      "Superior weather resistance for all climates",
      "25-year manufacturer warranty",
      "Easy installation saves time and labor costs",
      "Excellent thermal performance",
      "Low maintenance requirements"
    ]
  },
  {
    id: "versatile",
    name: "VERSATILE",
    price: 555,
    image: versatileImg,
    badge: "LIMITED OFFER",
    features: ["Multi-Purpose Design", "Anti-Corrosion", "Premium Coating", "High Strength", "Modern Aesthetics"],
    description: "Versatile roofing solution perfect for various architectural styles. Combines functionality with contemporary design.",
    specifications: {
      "Material": "Premium steel with advanced coating",
      "Thickness": "0.45mm - 0.8mm",
      "Width": "1050mm effective coverage",
      "Length": "Up to 12 meters",
      "Coating": "Alu-zinc coating",
      "Profile Height": "25mm"
    },
    benefits: [
      "Adapts to various architectural styles",
      "Enhanced corrosion resistance",
      "Superior strength-to-weight ratio",
      "Professional appearance",
      "Cost-effective solution"
    ]
  },
  {
    id: "romantile",
    name: "ROMANTILE",
    price: 550,
    image: romantileImg,
    badge: "SALE!",
    features: ["Tile-Like Appearance", "Lightweight", "Cost Effective", "Easy Handling", "Classic Design"],
    description: "Elegant tile appearance with the durability of metal roofing. Offers the beauty of clay tiles at a fraction of the cost.",
    specifications: {
      "Material": "Color-coated galvanized steel",
      "Thickness": "0.4mm - 0.6mm",
      "Width": "1180mm effective coverage",
      "Length": "Custom lengths",
      "Profile": "Tile simulation design",
      "Colors": "Terracotta, brown, green, blue"
    },
    benefits: [
      "Beautiful tile aesthetic",
      "Much lighter than clay tiles",
      "Significant cost savings",
      "Easy transportation and installation",
      "Maintenance-free"
    ]
  },
  {
    id: "corrugated",
    name: "CORRUGATED IRON SHEET",
    price: 390,
    image: corrugatedImg,
    badge: "LIMITED OFFER",
    features: ["Classic Design", "High Strength", "Budget Friendly", "Proven Performance", "Easy Installation"],
    description: "Traditional corrugated iron sheets offering reliable protection and timeless design. The most trusted roofing solution for decades.",
    specifications: {
      "Material": "Galvanized steel",
      "Thickness": "0.3mm - 0.6mm",
      "Width": "1000mm effective coverage",
      "Length": "Up to 12 meters",
      "Coating": "Hot-dip galvanized",
      "Profile": "Corrugated wave pattern"
    },
    benefits: [
      "Time-tested reliability",
      "Excellent strength-to-weight ratio",
      "Most economical option",
      "Wide availability",
      "Easy repairs and maintenance"
    ]
  },
  {
    id: "alu-zinc",
    name: "MAISHA ALU-ZINC MABATI",
    price: 390,
    image: aluzincImg,
    badge: "LIMITED OFFER",
    features: ["Aluminium-Zinc Coating", "Superior Corrosion Resistance", "Long Lasting", "Heat Reflective", "Premium Quality"],
    description: "Advanced alu-zinc coating technology for maximum protection and longevity. Superior corrosion resistance for harsh environments.",
    specifications: {
      "Material": "Steel with Alu-Zinc coating",
      "Thickness": "0.4mm - 0.7mm",
      "Width": "1000mm effective coverage",
      "Length": "Custom lengths available",
      "Coating": "55% Aluminium, 43.5% Zinc, 1.5% Silicon",
      "Finish": "Smooth metallic finish"
    },
    benefits: [
      "3x better corrosion resistance than galvanized",
      "Excellent heat reflection",
      "Long-term cost effectiveness",
      "Superior performance in coastal areas",
      "Environmentally friendly"
    ]
  },
  {
    id: "maisha-tile",
    name: "MAISHA TILE",
    price: 520,
    image: maishaTileImg,
    badge: "SALE!",
    features: ["Premium Finish", "Stone Coated", "Modern Design", "Weather Resistant", "Elegant Appearance"],
    description: "Stone-coated steel roofing tiles combining beauty, durability, and weather protection. Premium aesthetics with superior performance.",
    specifications: {
      "Material": "Stone-coated galvalume steel",
      "Thickness": "0.5mm steel base",
      "Width": "1340mm effective coverage",
      "Length": "Custom tile lengths",
      "Coating": "Acrylic bonded stone granules",
      "Colors": "Natural stone colors"
    },
    benefits: [
      "Exceptional aesthetic appeal",
      "Superior weather resistance",
      "Noise reduction properties",
      "UV protection",
      "Increases property value"
    ]
  }
];

const ProductDetail = () => {
  const { id } = useParams();
  const product = products.find(p => p.id === id);

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">Product not found</h1>
          <Link to="/products" className="btn-primary">
            View All Products
          </Link>
        </div>
      </div>
    );
  }

  const whatsappMessage = `Hi! I'm interested in ${product.name} at KSh ${product.price}/meter. Can you provide more details and a quote?`;
  const whatsappUrl = `https://wa.me/254751193301?text=${encodeURIComponent(whatsappMessage)}`;

  return (
    <>
      <Header />
      <main className="min-h-screen bg-background">
        {/* Breadcrumb */}
        <div className="bg-muted py-4">
          <div className="container mx-auto px-4">
            <div className="flex items-center gap-2 text-sm">
              <Link to="/" className="text-muted-foreground hover:text-primary">Home</Link>
              <span className="text-muted-foreground">/</span>
              <Link to="/products" className="text-muted-foreground hover:text-primary">Products</Link>
              <span className="text-muted-foreground">/</span>
              <span className="text-foreground font-medium">{product.name}</span>
            </div>
          </div>
        </div>

        <div className="container mx-auto px-4 py-12">
          {/* Back Button */}
          <button 
            onClick={() => window.history.back()}
            className="inline-flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors mb-8"
          >
            <ArrowLeft className="w-4 h-4" />
            Back
          </button>

          <div className="grid lg:grid-cols-2 gap-12">
            {/* Product Image */}
            <div className="space-y-6">
              <div className="relative">
                {product.badge && (
                  <div className="absolute top-4 left-4 z-10">
                    <span className="bg-accent text-accent-foreground px-4 py-2 rounded-full text-sm font-semibold">
                      {product.badge}
                    </span>
                  </div>
                )}
                <img 
                  src={product.image} 
                  alt={product.name} 
                  className="w-full rounded-2xl shadow-[var(--shadow-card)]"
                />
              </div>
            </div>

            {/* Product Details */}
            <div className="space-y-8">
              <div>
                <h1 className="text-4xl font-bold text-foreground mb-4">{product.name}</h1>
                <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                  {product.description}
                </p>

                {/* Rating */}
                <div className="flex items-center gap-2 mb-6">
                  <div className="flex items-center gap-1">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 fill-accent text-accent" />
                    ))}
                  </div>
                  <span className="text-sm text-muted-foreground">(4.9/5 from 150+ reviews)</span>
                </div>
              </div>

              {/* Price */}
              <div className="card-feature">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <span className="text-3xl font-bold text-foreground">KSh {product.price.toLocaleString()}</span>
                      <span className="text-lg text-muted-foreground">/ meter</span>
                    </div>
                    <div className="flex items-center gap-2 text-green-600">
                      <Truck className="w-4 h-4" />
                      <span className="font-medium">Free Delivery Nationwide</span>
                    </div>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="space-y-3">
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-hero w-full flex items-center justify-center gap-2"
                  >
                    <MessageCircle className="w-5 h-5" />
                    Order via WhatsApp
                  </a>
                  <a
                    href="tel:+254751193301"
                    className="btn-primary w-full flex items-center justify-center gap-2"
                  >
                    <Phone className="w-5 h-5" />
                    Call to Order: +254751193301
                  </a>
                </div>
              </div>

              {/* Key Features */}
              <div>
                <h3 className="text-xl font-bold text-foreground mb-4">Key Features</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {product.features.map((feature, index) => (
                    <div key={index} className="flex items-center gap-3">
                      <Star className="w-4 h-4 text-accent" />
                      <span className="text-muted-foreground">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Warranty */}
              <div className="flex items-center gap-3 p-4 bg-accent/10 rounded-lg">
                <Shield className="w-6 h-6 text-accent" />
                <div>
                  <h4 className="font-semibold text-foreground">25-Year Warranty</h4>
                  <p className="text-sm text-muted-foreground">Guaranteed quality and performance</p>
                </div>
              </div>
            </div>
          </div>

          {/* Detailed Information */}
          <div className="grid md:grid-cols-2 gap-12 mt-20">
            {/* Specifications */}
            <div className="card-feature">
              <h3 className="text-2xl font-bold text-foreground mb-6">Specifications</h3>
              <div className="space-y-4">
                {Object.entries(product.specifications).map(([key, value]) => (
                  <div key={key} className="flex justify-between py-2 border-b border-border last:border-0">
                    <span className="font-medium text-foreground">{key}:</span>
                    <span className="text-muted-foreground">{value}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Benefits */}
            <div className="card-feature">
              <h3 className="text-2xl font-bold text-foreground mb-6">Key Benefits</h3>
              <div className="space-y-4">
                {product.benefits.map((benefit, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <Star className="w-5 h-5 text-accent mt-0.5 flex-shrink-0" />
                    <span className="text-muted-foreground">{benefit}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* CTA Section */}
          <div className="card-feature text-center mt-20">
            <h3 className="text-2xl font-bold text-foreground mb-4">
              Ready to Order {product.name}?
            </h3>
            <p className="text-lg text-muted-foreground mb-8">
              Get your premium roofing solution today with free delivery and professional support.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-hero"
              >
                Order Now via WhatsApp
              </a>
              <a
                href="tel:+254751193301"
                className="btn-primary"
              >
                Call for Quote
              </a>
            </div>
          </div>
        </div>
      </main>
      <FloatingWhatsApp />
    </>
  );
};

export default ProductDetail;