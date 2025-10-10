import roofingTexture from "@/assets/roofing-texture.jpg";
import achievementsImage from "@/assets/maisha-achievements.jpg";

const AboutSection = () => {
  return (
    <section className="py-20 bg-section relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <img 
          src={roofingTexture} 
          alt="Roofing texture" 
          className="w-full h-full object-cover"
        />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Content */}
          <div>
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
              About 
              <span className="text-accent">Maisha Mabati</span>
            </h2>
            
            <div className="space-y-6 text-lg text-muted-foreground leading-relaxed">
              <p>
                For over 15 years, Maisha Mabati has been at the forefront of Kenya's roofing industry, 
                providing premium quality roofing solutions that protect and beautify homes across the nation.
              </p>
              
              <p>
                Our commitment to excellence is reflected in every product we offer. From traditional 
                corrugated iron sheets to modern stone-coated tiles, we ensure that each roofing solution 
                meets the highest standards of durability, weather resistance, and aesthetic appeal.
              </p>
              
              <p>
                What sets us apart is our deep understanding of Kenya's unique climate challenges and 
                our dedication to providing not just products, but complete roofing solutions that stand 
                the test of time.
              </p>
            </div>

            <div className="mt-8">
              <a
                href="https://wa.me/254751193301?text=Hi! I'd like to learn more about Maisha Mabati."
                target="_blank"
                rel="noopener noreferrer"
                className="btn-hero"
              >
                Learn More About Us
              </a>
            </div>
          </div>

          {/* Achievements Image */}
          <div className="card-feature overflow-hidden">
            <img 
              src={achievementsImage} 
              alt="Maisha Mabati achievements - 5000+ projects completed, 15+ years experience, 99% customer satisfaction, 24/7 support" 
              className="w-full h-full object-cover rounded-lg hover-lift"
            />
          </div>
        </div>

        {/* Mission Statement */}
        <div className="mt-20">
          <div className="card-feature max-w-4xl mx-auto text-center">
            <h3 className="text-2xl md:text-3xl font-bold text-foreground mb-6">
              Our Mission
            </h3>
            <p className="text-lg text-muted-foreground leading-relaxed">
              To provide every Kenyan homeowner with access to premium, affordable roofing solutions 
              that combine exceptional durability with stunning aesthetics. We believe that every home 
              deserves protection that lasts, and beauty that inspires.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;