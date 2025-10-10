import Header from "@/components/Header";
import ProductsSection from "@/components/ProductsSection";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";

const Products = () => {
  return (
    <>
      <Header />
      <main className="min-h-screen bg-background">
        {/* Page Header */}
        <div className="bg-muted py-16">
          <div className="container mx-auto px-4 text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
              Our Premium Products
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Explore our complete range of high-quality roofing solutions designed for durability and style.
            </p>
          </div>
        </div>
        
        <ProductsSection />
      </main>
      <FloatingWhatsApp />
    </>
  );
};

export default Products;
