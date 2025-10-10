import Header from "@/components/Header";
import Hero from "@/components/Hero";
import ProductsSection from "@/components/ProductsSection";
import WhyChooseUs from "@/components/WhyChooseUs";
import AboutSection from "@/components/AboutSection";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";

const Index = () => {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <ProductsSection />
        <WhyChooseUs />
        <AboutSection />
      </main>
      <FloatingWhatsApp />
    </>
  );
};

export default Index;
