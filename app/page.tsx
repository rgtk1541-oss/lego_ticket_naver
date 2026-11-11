import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import LiveStatus from "@/components/LiveStatus";
import Reviews from "@/components/Reviews";
import Rolling from "@/components/Rolling";
import Section from "@/components/Section";

export default function Home() {
  return (
    <main>
      <Header />
      <Hero />
      <Rolling text="365일 24시간 연중무휴, 비상금이 필요하신 분들께 언제나 나만의 비상금 서비스! 간편함 ! 5분이면 OK!" />
      <Section />
      <LiveStatus />
      <Reviews />
      <Contact />
       <Rolling hidden={true} text="365일 24시간 연중무휴, 비상금이 필요하신 분들께 언제나 나만의 비상금 서비스! 간편함 ! 5분이면 OK!" />
      <Footer />
    </main>
  );
}
