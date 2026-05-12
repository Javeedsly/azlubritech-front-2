import AboutSection from "@/app/components/AboutSection";
import BrandsSection from "@/app/components/BrandsSection";
import HeroSection from "@/app/components/HeroSection";
import HomeScrollProgress from "@/app/components/HomeScrollProgress";
import IndustryGallerySection from "@/app/components/IndustryGallerySection";
import LatestNewsSection from "@/app/components/LatestNewsSection";
import MarqueeBanner from "@/app/components/MarqueeBanner";


export default function Home() {
  return (
    <div className="min-h-screen">
      <HomeScrollProgress />
  
        <HeroSection />
   
     
        <AboutSection />
   
    
        <MarqueeBanner />
    
  
    
        <IndustryGallerySection />
      
   
        <BrandsSection />
    
        <LatestNewsSection />
  
    </div>
  );
}
