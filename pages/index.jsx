// pages/index.jsx
import Head from "next/head";

import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Story from "../components/Story";
import DigitalTwin from "../components/DigitalTwin";
import AIAdvantage from "../components/AIAdvantage";
import Tokenization from "../components/Tokenization";
import Pricing from "../components/Pricing";
import SocialProof from "../components/SocialProof";
import LeadPanel from "../components/LeadPanel";
import Footer from "../components/Footer";

export default function Home() {
  return (
    <>
      <Head>
        <title>AgoraCRE – AI Operating System for Commercial Real Estate</title>
      </Head>

      <div className="bg-black text-white min-h-screen">
        <Navbar />
        <main className="pt-16 space-y-0">
          <Hero />
          <Story />
          <AIAdvantage />
          <DigitalTwin />
          <Tokenization />
          <Pricing />
          <SocialProof />
          <LeadPanel />
        </main>
        <Footer />
      </div>
    </>
  );
}
