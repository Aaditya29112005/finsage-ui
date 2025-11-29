import Layout from "@/components/layout/Layout";
import Hero from "@/components/Hero";
import FeatureGrid from "@/components/FeatureGrid";
import StatsSection from "@/components/StatsSection";

const Index = () => {
  return (
    <Layout>
      <Hero />
      <StatsSection />
      <FeatureGrid />
    </Layout>
  );
};

export default Index;
