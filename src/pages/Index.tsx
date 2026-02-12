import { useNavigate } from "react-router-dom";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Sparkles, ArrowRight, Zap, Brain, Clock } from "lucide-react";

const Index = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex flex-col bg-background relative overflow-hidden w-full">
      {/* Background Effect */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[500px] bg-primary/5 rounded-full blur-[120px] pointer-events-none z-0" />
      
      <Navbar />
      
      {/* Hero Section */}
      <main className="flex-1 relative z-10 w-full">
        <section className="pt-32 pb-16 px-4 w-full">
          {/* CHANGED: max-w-4xl to max-w-7xl to fix 'zoomed out' look */}
          <div className="container mx-auto text-center max-w-7xl relative">
            
            {/* Title & Text */}
            <div className="relative z-10 flex flex-col items-center">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-8 animate-fade-in">
                <Sparkles className="w-4 h-4" />
                <span>The Future of Adaptive Learning</span>
              </div>
              
              <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-6 leading-tight max-w-5xl">
                Learn at Your <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-purple-600">Frequency</span>
              </h1>
              
              <p className="text-xl text-muted-foreground mb-10 max-w-3xl mx-auto leading-relaxed">
                Upload your study materials and let our AI transform them to match your current mood, time constraints, and learning style.
              </p>
            </div>
            
            {/* BUTTON CONTAINER */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center relative z-50">
              <Button 
                size="lg" 
                onClick={(e) => {
                  e.preventDefault(); 
                  navigate("/dashboard");
                }}
                className="h-14 px-8 text-lg rounded-full shadow-lg shadow-primary/25 hover:shadow-primary/40 hover:scale-105 transition-all cursor-pointer"
              >
                Get Started <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </div>

          </div>
        </section>

        {/* Features Grid */}
        <section className="py-24 bg-gradient-to-b from-background to-secondary/20 relative z-10 w-full">
          <div className="container mx-auto px-4 max-w-7xl">
            <div className="grid md:grid-cols-3 gap-8">
              <FeatureCard 
                icon={<Clock className="w-6 h-6 text-blue-500" />}
                title="Time-Adaptive"
                desc="Have 5 minutes or 50? We condense or expand content to fit your schedule perfectly."
              />
              <FeatureCard 
                icon={<Brain className="w-6 h-6 text-purple-500" />}
                title="Cognitive Matching"
                desc="Feeling tired? We simplify. Feeling sharp? We go deep. The content adapts to your brain."
              />
              <FeatureCard 
                icon={<Zap className="w-6 h-6 text-yellow-500" />}
                title="Style Shifting"
                desc="Learn through analogies, direct facts, or storytelling. You choose the vibe."
              />
            </div>
          </div>
        </section>

        {/* Pricing Section */}
        <section id="pricing" className="py-24 bg-background relative z-10 w-full">
          <div className="container mx-auto px-4 max-w-7xl">
            <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
              <h2 className="text-4xl font-bold">Simple, Transparent Pricing</h2>
              <p className="text-muted-foreground text-lg">Choose the plan that fits your learning journey.</p>
            </div>
            
            <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
              {/* Free Card */}
              <div className="p-8 rounded-3xl border bg-card flex flex-col hover:border-primary/50 hover:shadow-lg transition-all relative z-20">
                <h3 className="text-xl font-bold mb-2">Free</h3>
                <div className="text-4xl font-bold mb-4">$0</div>
                <p className="text-muted-foreground mb-6">For casual learners exploring new topics.</p>
                <Button variant="outline" className="w-full h-12 rounded-xl mt-auto" onClick={() => navigate("/dashboard")}>
                  Start Free
                </Button>
              </div>
              
              {/* Pro Card */}
              <div className="p-8 rounded-3xl border-2 border-primary bg-card relative flex flex-col shadow-2xl shadow-primary/10 scale-105 transform z-20">
                <div className="absolute top-0 right-0 bg-primary text-primary-foreground px-4 py-1.5 text-xs font-bold rounded-bl-2xl rounded-tr-xl">POPULAR</div>
                <h3 className="text-xl font-bold mb-2 text-primary">Pro</h3>
                <div className="text-4xl font-bold mb-4">$12<span className="text-lg text-muted-foreground font-normal">/mo</span></div>
                <p className="text-muted-foreground mb-6">For serious students who need unlimited power.</p>
                <Button className="w-full h-12 rounded-xl text-md shadow-lg shadow-primary/20 mt-auto" onClick={() => navigate("/pricing/pro")}>
                  Upgrade to Pro
                </Button>
              </div>

              {/* Enterprise Card */}
              <div className="p-8 rounded-3xl border bg-card flex flex-col hover:border-primary/50 hover:shadow-lg transition-all relative z-20">
                <h3 className="text-xl font-bold mb-2">Enterprise</h3>
                <div className="text-4xl font-bold mb-4">Custom</div>
                <p className="text-muted-foreground mb-6">For schools & organizations needing control.</p>
                <Button variant="outline" className="w-full h-12 rounded-xl mt-auto" onClick={() => navigate("/pricing/enterprise")}>
                  Contact Sales
                </Button>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

// Helper component for the features
const FeatureCard = ({ icon, title, desc }: { icon: React.ReactNode, title: string, desc: string }) => (
  <div className="p-8 rounded-3xl bg-background border border-border/50 hover:border-primary/50 hover:shadow-xl transition-all group relative z-10 h-full">
    <div className="w-14 h-14 rounded-2xl bg-secondary/50 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
      {icon}
    </div>
    <h3 className="text-2xl font-bold mb-3">{title}</h3>
    <p className="text-muted-foreground leading-relaxed">{desc}</p>
  </div>
);

export default Index;