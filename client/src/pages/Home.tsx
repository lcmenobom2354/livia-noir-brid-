import PaymentCard from "@/components/PaymentCard";
import bgImage from "@assets/preview3.jpg_1761949866581.jpg";

export default function Home() {
  return (
    <div 
      className="min-h-screen flex items-center justify-center p-7 relative"
      style={{
        backgroundImage: `linear-gradient(to bottom, rgba(238, 242, 255, 0.92), rgba(246, 247, 251, 0.92)), url(${bgImage})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat'
      }}
    >
      <PaymentCard />
    </div>
  );
}
