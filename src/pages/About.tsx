import Header from "@/components/Header";
import AboutSection from "@/components/AboutSection";
import WhyChooseUs from "@/components/WhyChooseUs";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";

const About = () => {
  return (
    <>
      <Header />
      <main className="min-h-screen bg-background">
        {/* Page Header */}
        <div className="bg-muted py-16">
          <div className="container mx-auto px-4 text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
              About Maisha Mabati
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Learn more about our commitment to quality roofing solutions and our journey in the industry.
            </p>
          </div>
        </div>
        
        <AboutSection />
        <WhyChooseUs />
      </main>
      <FloatingWhatsApp />
    </>
  );
};

export default About;
