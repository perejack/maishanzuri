import { Shield, Truck, Clock, Star, Award, Users } from "lucide-react";

const features = [
  {
    icon: Shield,
    title: "25+ Year Warranty",
    description: "Our products come with industry-leading warranties, ensuring long-term peace of mind and protection for your investment."
  },
  {
    icon: Truck,
    title: "Free Delivery Nationwide",
    description: "Enjoy complimentary delivery across Kenya. We ensure your roofing materials reach you safely and on time."
  },
  {
    icon: Clock,
    title: "Fast Installation Support",
    description: "Our certified installation team provides quick, professional service to get your project completed efficiently."
  },
  {
    icon: Star,
    title: "Premium Quality Materials",
    description: "We source only the finest materials, ensuring durability, weather resistance, and aesthetic appeal."
  },
  {
    icon: Award,
    title: "15+ Years Experience",
    description: "With over a decade of industry expertise, we understand what works best for Kenyan climate and conditions."
  },
  {
    icon: Users,
    title: "5000+ Satisfied Customers",
    description: "Join thousands of happy homeowners who trust Maisha Mabati for their roofing needs across the country."
  }
];

const WhyChooseUs = () => {
  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
            Why Choose 
            <span className="text-accent"> Maisha Mabati?</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            We're not just a roofing company - we're your partners in creating 
            durable, beautiful homes that stand the test of time.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div key={index} className="card-feature hover-lift text-center group">
                {/* Icon */}
                <div className="w-16 h-16 bg-gradient-to-br from-accent to-accent-hover rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform">
                  <Icon className="w-8 h-8 text-accent-foreground" />
                </div>

                {/* Content */}
                <h3 className="text-xl font-bold text-foreground mb-4">
                  {feature.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* Call to Action */}
        <div className="text-center mt-16">
          <div className="card-feature max-w-4xl mx-auto">
            <h3 className="text-2xl md:text-3xl font-bold text-foreground mb-4">
              Ready to Transform Your Home?
            </h3>
            <p className="text-lg text-muted-foreground mb-8">
              Get a free consultation and quote for your roofing project. 
              Our experts are ready to help you choose the perfect solution.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="https://wa.me/254751193301?text=Hi! I'd like a free consultation for my roofing project."
                target="_blank"
                rel="noopener noreferrer"
                className="btn-hero"
              >
                Get Free Consultation
              </a>
              <a
                href="tel:+254751193301"
                className="btn-primary"
              >
                Call Now: +254751193301
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;