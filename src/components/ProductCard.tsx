import { ShoppingCart, Truck, Star } from "lucide-react";
import { Link } from "react-router-dom";

interface ProductCardProps {
  id: string;
  name: string;
  price: number;
  image: string;
  badge?: string;
  features: string[];
  description: string;
}

const ProductCard = ({ id, name, price, image, badge, features, description }: ProductCardProps) => {
  const whatsappMessage = `Hi! I'm interested in ${name} at KSh ${price}/meter. Can you provide more details?`;
  const whatsappUrl = `https://wa.me/254751193301?text=${encodeURIComponent(whatsappMessage)}`;

  return (
    <div className="card-product group">
      {/* Badge */}
      {badge && (
        <div className="absolute top-4 left-4 z-10">
          <span className="bg-accent text-accent-foreground px-3 py-1 rounded-full text-sm font-semibold">
            {badge}
          </span>
        </div>
      )}

      {/* Product Image */}
      <div className="relative overflow-hidden rounded-xl mb-4">
        <img 
          src={image} 
          alt={name} 
          className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
      </div>

      {/* Product Info */}
      <div className="space-y-4">
        <div>
          <h3 className="text-xl font-bold text-foreground mb-2">{name}</h3>
          <p className="text-muted-foreground text-sm leading-relaxed">{description}</p>
        </div>

        {/* Features */}
        <div className="space-y-2">
          {features.slice(0, 2).map((feature, index) => (
            <div key={index} className="flex items-center gap-2">
              <Star className="w-4 h-4 text-accent" />
              <span className="text-sm text-muted-foreground">{feature}</span>
            </div>
          ))}
        </div>

        {/* Price Section */}
        <div className="flex items-center justify-between pt-4 border-t border-border">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="text-2xl font-bold text-foreground">KSh {price.toLocaleString()}</span>
              <span className="text-muted-foreground">/ meter</span>
            </div>
            <div className="flex items-center gap-1 text-green-600">
              <Truck className="w-4 h-4" />
              <span className="text-sm font-medium">Free Delivery</span>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-3 pt-4">
          <Link 
            to={`/products/${id}`}
            className="flex-1 btn-primary text-center"
          >
            View Details
          </Link>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-whatsapp px-4"
            title="Order via WhatsApp"
          >
            <ShoppingCart className="w-5 h-5" />
          </a>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;