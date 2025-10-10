import ProductCard from "./ProductCard";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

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
    features: ["Weather Resistant", "25 Year Warranty", "Easy Installation"],
    description: "Premium box profile roofing sheets with superior durability and modern aesthetics."
  },
  {
    id: "versatile",
    name: "VERSATILE",
    price: 555,
    image: versatileImg,
    badge: "LIMITED OFFER",
    features: ["Multi-Purpose Design", "Anti-Corrosion", "Premium Coating"],
    description: "Versatile roofing solution perfect for residential and commercial applications."
  },
  {
    id: "romantile",
    name: "ROMANTILE",
    price: 550,
    image: romantileImg,
    badge: "SALE!",
    features: ["Tile-Like Appearance", "Lightweight", "Cost Effective"],
    description: "Elegant tile appearance with the durability of metal roofing at affordable prices."
  },
  {
    id: "corrugated",
    name: "CORRUGATED IRON SHEET",
    price: 390,
    image: corrugatedImg,
    badge: "LIMITED OFFER",
    features: ["Classic Design", "High Strength", "Budget Friendly"],
    description: "Traditional corrugated iron sheets offering reliable protection and timeless design."
  },
  {
    id: "alu-zinc",
    name: "MAISHA ALU-ZINC MABATI",
    price: 390,
    image: aluzincImg,
    badge: "LIMITED OFFER",
    features: ["Aluminium-Zinc Coating", "Superior Corrosion Resistance", "Long Lasting"],
    description: "Advanced alu-zinc coating technology for maximum protection and longevity."
  },
  {
    id: "maisha-tile",
    name: "MAISHA TILE",
    price: 520,
    image: maishaTileImg,
    badge: "SALE!",
    features: ["Premium Finish", "Stone Coated", "Modern Design"],
    description: "Stone-coated steel roofing tiles combining beauty, durability, and weather protection."
  }
];

const ProductsSection = () => {
  return (
    <section id="products" className="py-20 bg-section">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
            Our Premium 
            <span className="text-accent"> Roofing Products</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Discover our comprehensive range of high-quality roofing solutions. 
            Each product is engineered for durability, style, and exceptional value.
          </p>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {products.map((product) => (
            <ProductCard key={product.id} {...product} />
          ))}
        </div>

        {/* View All CTA */}
        <div className="text-center">
          <Link to="/products" className="btn-hero group inline-flex">
            View All Products
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default ProductsSection;