import AestheticSlider from "@/components/AestheticSlider";
import Features from "@/components/Features";
import WhyChooseUs from "@/components/WhyChooseUs";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-white dark:bg-black font-sans">
      <main className="flex-grow">
        {/* Intégration du composant Hero / Slider */}
        <AestheticSlider />

        {/* Intégration du composant Features */}
        
        <Features />

        {/* Intégration du composant WhyChooseUs */}
        <WhyChooseUs />
      </main>
    </div>
  );
}