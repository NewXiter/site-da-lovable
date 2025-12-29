import { motion } from 'framer-motion';
import { Flame, Users, Shield, Trophy, Crosshair, ChevronDown, Star, Check, Crown, Instagram } from 'lucide-react';
import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import SolutionsSection from '@/components/SolutionsSection';
import logo from '@/assets/logo.png';

// Components
const DiscountBanner = () => {
  const [currentDate, setCurrentDate] = useState('');
  
  useEffect(() => {
    const now = new Date();
    setCurrentDate(now.toLocaleDateString('pt-BR'));
  }, []);
  
  return (
    <div className="fixed top-0 left-0 right-0 z-50 bg-gradient-to-r from-primary via-accent to-primary py-2 text-center font-display text-sm md:text-base tracking-widest shadow-lg">
      <span className="text-primary-foreground">
        🔥 OFERTA EXCLUSIVA: <span className="text-yellow-300">FIM DE ANO!</span> - {currentDate}
      </span>
    </div>
  );
};

const SalesCounter = () => {
  const [sales, setSales] = useState(252);
  
  useEffect(() => {
    const interval = setInterval(() => {
      setSales(prev => prev + Math.floor(Math.random() * 3) + 1);
    }, 15000);
    return () => clearInterval(interval);
  }, []);
  
  return (
    <motion.div
      className="fixed top-14 right-4 z-40 bg-gradient-to-r from-destructive to-pink-500 text-white px-4 py-3 rounded-full font-bold text-sm shadow-lg cursor-move"
      animate={{ y: [0, -10, -5, 0] }}
      transition={{ duration: 3, repeat: Infinity }}
      drag
      dragConstraints={{ left: 0, right: 0, top: 0, bottom: 0 }}
    >
      <Flame className="inline-block w-4 h-4 mr-1" />
      <span>{sales}</span> vendas hoje!
    </motion.div>
  );
};

const PurchaseNotification = ({ name, product, city, onClose }: { name: string; product: string; city: string; onClose: () => void }) => (
  <motion.div
    initial={{ x: -400, opacity: 0 }}
    animate={{ x: 0, opacity: 1 }}
    exit={{ x: -400, opacity: 0 }}
    className="bg-card border-2 border-primary rounded-2xl p-4 max-w-xs backdrop-blur-lg shadow-lg shimmer-effect"
  >
    <div className="flex items-center gap-3">
      <div className="w-10 h-10 rounded-full bg-gradient-primary flex items-center justify-center">
        <Flame className="w-5 h-5 text-primary-foreground" />
      </div>
      <div className="flex-1">
        <p className="text-primary font-bold text-xs">🔥 NOVA COMPRA!</p>
        <p className="text-foreground font-semibold text-sm">{product}</p>
        <p className="text-muted-foreground text-xs">{name} • {city}</p>
      </div>
    </div>
  </motion.div>
);

const NotificationSystem = () => {
  const [notifications, setNotifications] = useState<{ id: number; name: string; product: string; city: string }[]>([]);
  
  useEffect(() => {
    const names = ["João Silva", "Maria Santos", "Pedro Costa", "Ana", "Carlos Souza", "Juliana", "Rafael", "Camila"];
    const products = ["☠️ Painel XIT Android", "☠️ Painel XIT iPhone", "👑 Painel CLT VIP"];
    const cities = ["São Paulo", "Rio de Janeiro", "Belo Horizonte", "Salvador", "Porto Alegre", "Curitiba", "Recife", "Fortaleza"];
    
    const showNotification = () => {
      const id = Date.now();
      const notification = {
        id,
        name: names[Math.floor(Math.random() * names.length)],
        product: products[Math.floor(Math.random() * products.length)],
        city: cities[Math.floor(Math.random() * cities.length)],
      };
      
      setNotifications(prev => [...prev, notification]);
      
      setTimeout(() => {
        setNotifications(prev => prev.filter(n => n.id !== id));
      }, 5000);
    };
    
    const interval = setInterval(showNotification, Math.random() * 7000 + 8000);
    setTimeout(showNotification, 3000);
    
    return () => clearInterval(interval);
  }, []);
  
  return (
    <div className="fixed bottom-4 left-4 z-50 space-y-2">
      {notifications.map(n => (
        <PurchaseNotification key={n.id} {...n} onClose={() => setNotifications(prev => prev.filter(x => x.id !== n.id))} />
      ))}
    </div>
  );
};

const HeroSection = () => {
  const [userCount, setUserCount] = useState(998);
  
  useEffect(() => {
    const interval = setInterval(() => {
      setUserCount(prev => prev + Math.floor(Math.random() * 8) + 3);
    }, 20000);
    return () => clearInterval(interval);
  }, []);
  
  return (
    <section className="min-h-screen flex items-center relative pt-20 pb-16 overflow-hidden bg-gradient-dark">
      {/* Background overlay */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_center,_hsl(137_100%_50%_/_0.1)_0%,_transparent_70%)]" />
      
      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center max-w-4xl mx-auto"
        >
          {/* Logo */}
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 6, repeat: Infinity }}
            className="mb-8"
          >
            <img 
              src={logo} 
              alt="New Xiter Logo" 
              className="w-40 h-auto mx-auto drop-shadow-[0_0_30px_hsl(137_100%_50%_/_0.6)]"
            />
          </motion.div>
          
          {/* Title */}
          <h1 className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl mb-6 leading-tight">
            O <span className="neon-primary">PAINEL XIT</span> Nº1 DO BRASIL<br />
            <span className="neon-danger">FULL VERMELHO</span> GARANTIDO!
          </h1>
          
          {/* Subtitle */}
          <div className="text-lg md:text-xl text-muted-foreground mb-8 space-y-2">
            <p>• PAINEL com + <strong className="neon-primary">10 mil Players</strong></p>
            <p>• Sua mira vai dar só <span className="neon-danger">Full Vermelho</span>!</p>
            <p>• Painel 100% Anti-Ban Anti-Blacklist!</p>
            <p>• Suporte Exclusivo 24Horas!</p>
          </div>
          
          {/* User Counter */}
          <motion.div
            animate={{ scale: [1, 1.05, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="inline-flex items-center gap-3 bg-primary/10 border-2 border-primary px-6 py-3 rounded-full mb-8"
          >
            <Users className="w-5 h-5 text-primary" />
            <strong className="neon-primary">{userCount.toLocaleString('pt-BR')}</strong>
            <span>usuários ativos agora!</span>
          </motion.div>
          
          {/* Video Container */}
          <div className="relative rounded-2xl overflow-hidden shadow-[0_0_30px_hsl(137_100%_50%_/_0.3)] mb-8 transform hover:scale-[1.02] transition-transform duration-500">
            <div className="aspect-video bg-card flex items-center justify-center">
              <div className="text-center p-8">
                <Crosshair className="w-16 h-16 mx-auto text-primary mb-4 animate-pulse" />
                <p className="text-muted-foreground">Vídeo de demonstração</p>
              </div>
            </div>
            <div className="absolute inset-0 bg-gradient-to-tr from-primary/10 via-transparent to-primary/10 pointer-events-none" />
          </div>
          
          {/* CTA Button */}
          <Button variant="cta" size="xl" asChild>
            <a href="#pacotes">
              🎯 QUERO MEU PAINEL XIT!
            </a>
          </Button>
        </motion.div>
      </div>
    </section>
  );
};

const FeatureCard = ({ icon: Icon, title, description, delay = 0 }: { icon: any; title: string; description: string; delay?: number }) => (
  <motion.div
    initial={{ opacity: 0, y: 50 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.6, delay }}
    viewport={{ once: true }}
    className="bg-card border border-border rounded-2xl p-8 h-full transition-all duration-500 hover:translate-y-[-10px] hover:shadow-[0_20px_60px_hsl(137_100%_50%_/_0.15)] hover:border-primary group relative overflow-hidden"
  >
    <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-primary transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500" />
    
    <div className="w-20 h-20 rounded-full bg-gradient-primary flex items-center justify-center mx-auto mb-6 shadow-lg">
      <Icon className="w-10 h-10 text-primary-foreground" />
    </div>
    
    <h3 className="font-display text-2xl text-center mb-4">{title}</h3>
    <p className="text-muted-foreground text-center">{description}</p>
  </motion.div>
);

const FeaturesSection = () => (
  <section className="py-20">
    <div className="container mx-auto px-4">
      <div className="grid md:grid-cols-3 gap-8">
        <FeatureCard
          icon={Trophy}
          title="Mira 2x Automática"
          description="Mira 100% automática com precisão cirúrgica. Cada tiro é CAPA garantida. 2x Automática ela tem 100% de precisão de mira sem errar um tiro!"
        />
        <FeatureCard
          icon={Crosshair}
          title="Rastreamento pra Cabeça"
          description="Sistema de rastreamento avançado que gruda na cabeça dos inimigos. 2x automática que gruda Full, mesmo à longa distância."
          delay={0.2}
        />
        <FeatureCard
          icon={Shield}
          title="Sobre nosso Painel XIT"
          description="Nosso Painel conta com várias funções no Sistema, como ESP, Aimbot, aimkill, e várias outras opções avançadas. Jogue com segurança total."
          delay={0.4}
        />
      </div>
    </div>
  </section>
);

const SocialProof = () => (
  <motion.div
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    className="container mx-auto px-4 py-12"
  >
    <div className="bg-gradient-primary rounded-2xl p-10 text-center relative overflow-hidden shimmer-effect">
      <h3 className="font-display text-2xl md:text-3xl text-primary-foreground mb-6">
        🔱 MAIS DE 10.000 PLAYERS JÁ ESCOLHERAM O PAINEL XIT! 🔱
      </h3>
      
      <div className="grid md:grid-cols-3 gap-6 mb-6">
        <div>
          <p className="font-display text-4xl text-primary-foreground">12.847</p>
          <p className="text-primary-foreground/80">Clientes satisfeitos</p>
        </div>
        <div>
          <p className="font-display text-4xl text-primary-foreground">99.7%</p>
          <p className="text-primary-foreground/80">Taxa de aprovação</p>
        </div>
        <div>
          <p className="font-display text-4xl text-primary-foreground">24/7</p>
          <p className="text-primary-foreground/80">Suporte especializado</p>
        </div>
      </div>
      
      <p className="text-primary-foreground font-semibold text-lg">
        "Se você não está usando o Painel XIT, seus adversários estão levando vantagem sobre você!"
      </p>
    </div>
  </motion.div>
);

const TestimonialCard = ({ index }: { index: number }) => (
  <div className="bg-card rounded-2xl p-6 text-center">
    <div className="w-full aspect-square bg-muted rounded-xl mb-4 flex items-center justify-center">
      <Users className="w-16 h-16 text-muted-foreground" />
    </div>
    <div className="flex justify-center gap-1">
      {[...Array(5)].map((_, i) => (
        <Star key={i} className="w-5 h-5 fill-primary text-primary star-green" />
      ))}
    </div>
  </div>
);

const TestimonialsSection = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const totalSlides = 6;
  
  return (
    <section className="py-20">
      <div className="container mx-auto px-4">
        <h2 className="font-display text-4xl md:text-5xl text-center mb-12">
          Veja abaixo alguns <span className="neon-primary">FeedBacks</span> de clientes
        </h2>
        
        <div className="max-w-md mx-auto relative">
          <TestimonialCard index={currentSlide} />
          
          <div className="flex justify-center gap-4 mt-6">
            <button
              onClick={() => setCurrentSlide(prev => (prev - 1 + totalSlides) % totalSlides)}
              className="w-10 h-10 rounded-full bg-card border border-border flex items-center justify-center hover:bg-muted transition-colors"
            >
              ‹
            </button>
            <button
              onClick={() => setCurrentSlide(prev => (prev + 1) % totalSlides)}
              className="w-10 h-10 rounded-full bg-card border border-border flex items-center justify-center hover:bg-muted transition-colors"
            >
              ›
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

interface PackageCardProps {
  title: string;
  subtitle: string;
  features: { text: string; type: 'fire' | 'check' | 'crown' }[];
  oldPrice: string;
  currentPrice: string;
  link: string;
  popular?: boolean;
  delay?: number;
}

const PackageCard = ({ title, subtitle, features, oldPrice, currentPrice, link, popular, delay = 0 }: PackageCardProps) => (
  <motion.div
    initial={{ opacity: 0, y: 50 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.6, delay }}
    viewport={{ once: true }}
    className={`bg-card border-2 ${popular ? 'border-accent' : 'border-border'} rounded-2xl p-8 relative overflow-hidden transition-all duration-500 hover:translate-y-[-15px] hover:border-primary hover:shadow-[0_20px_60px_hsl(137_100%_50%_/_0.15)] h-full flex flex-col`}
  >
    {popular && (
      <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-gradient-primary text-primary-foreground px-6 py-2 rounded-full font-bold text-sm">
        Mais Popular!
      </div>
    )}
    
    <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-primary transform scale-x-0 hover:scale-x-100 transition-transform duration-500" />
    
    {/* Icon */}
    <div className="w-24 h-24 rounded-full bg-gradient-primary mx-auto mb-6 flex items-center justify-center border-4 border-primary shadow-lg">
      <Crosshair className="w-12 h-12 text-primary-foreground" />
    </div>
    
    <h3 className="font-display text-3xl text-center mb-2">
      <span className="text-gradient-primary">{title}</span>
    </h3>
    <p className="text-muted-foreground text-center mb-6">{subtitle}</p>
    
    {/* Features */}
    <ul className="space-y-3 mb-8 flex-1">
      {features.map((feature, i) => (
        <li key={i} className="flex items-center gap-3 py-2 border-b border-border/50 transition-all hover:pl-2 hover:text-primary">
          {feature.type === 'fire' && <Flame className="w-5 h-5 text-destructive flex-shrink-0" />}
          {feature.type === 'check' && <Check className="w-5 h-5 text-primary flex-shrink-0" />}
          {feature.type === 'crown' && <Crown className="w-5 h-5 text-yellow-400 flex-shrink-0" />}
          <span className="text-sm">{feature.text}</span>
        </li>
      ))}
    </ul>
    
    {/* Price */}
    <div className="text-center">
      <p className="text-destructive line-through font-display text-2xl mb-1">{oldPrice}</p>
      <p className="text-muted-foreground text-sm mb-1">Por apenas</p>
      <p className="text-gradient-primary font-display text-5xl mb-6">{currentPrice}</p>
      
      <Button variant="ctaSmall" className="w-full" asChild>
        <a href={link} target="_blank" rel="noopener noreferrer">
          {popular ? '👑 COMPRAR VIP AGORA!' : '🛒 COMPRAR COM DESCONTO!'}
        </a>
      </Button>
    </div>
  </motion.div>
);

const PackagesSection = () => {
  const androidFeatures = [
    { text: 'Painel Mod Menu FFH4X', type: 'fire' as const },
    { text: 'Função HS pescoço + Bypass', type: 'fire' as const },
    { text: 'Mira automática 100% capa', type: 'fire' as const },
    { text: '2x Automática', type: 'fire' as const },
    { text: 'Rastreamento de cabeça', type: 'fire' as const },
    { text: 'UMP AUTOMÁTICA', type: 'fire' as const },
    { text: 'Aimbot Cabeça', type: 'check' as const },
    { text: '100% Anti-Ban/Anti-BlackList!', type: 'check' as const },
    { text: 'Suporte 24h via WhatsApp', type: 'check' as const },
    { text: '7 Dias de Garantia', type: 'check' as const },
  ];
  
  const iphoneFeatures = [...androidFeatures];
  
  const vipFeatures = [
    { text: 'Painel Mod Menu FFH4X', type: 'crown' as const },
    { text: 'Acesso VIP Permanente', type: 'crown' as const },
    { text: 'No Recoil (não espalha tiros)', type: 'crown' as const },
    { text: '2x Xitada + 2x Automática', type: 'crown' as const },
    { text: 'Rastreamento de cabeça avançado', type: 'crown' as const },
    { text: 'Função HS pescoço + Bypass', type: 'fire' as const },
    { text: 'UMP automática premium', type: 'fire' as const },
    { text: 'Disfarce 100% indetectável', type: 'fire' as const },
    { text: 'Suporte VIP Exclusivo 24h', type: 'check' as const },
    { text: 'Atualizações vitalícias', type: 'check' as const },
    { text: 'Garantia Total de 30 Dias!', type: 'check' as const },
  ];
  
  return (
    <section id="pacotes" className="py-20">
      <div className="container mx-auto px-4">
        <h2 className="font-display text-4xl md:text-5xl text-center mb-12">
          Escolha Seu <span className="neon-primary">Painel XIT</span> ABAIXO
        </h2>
        
        <div className="grid md:grid-cols-3 gap-8">
          <PackageCard
            title="ANDROID"
            subtitle="O painel mais avançado para Android"
            features={androidFeatures}
            oldPrice="De R$ 147,90"
            currentPrice="R$ 29,90"
            link="https://go.perfectpay.com.br/PPU38CPTN1D"
          />
          <PackageCard
            title="IPHONE/IOS"
            subtitle="O painel mais Completo para iPhone/iOS"
            features={iphoneFeatures}
            oldPrice="De R$ 147,90"
            currentPrice="R$ 29,90"
            link="https://go.perfectpay.com.br/PPU38CPTMME"
            delay={0.2}
          />
          <PackageCard
            title="PAINEL CLT VIP"
            subtitle="O Painel definitivo - Android + iPhone"
            features={vipFeatures}
            oldPrice="De R$ 214,97"
            currentPrice="R$ 49,90"
            link="https://go.perfectpay.com.br/PPU38CPQM3H"
            popular
            delay={0.4}
          />
        </div>
      </div>
    </section>
  );
};

const GuaranteeSection = () => (
  <motion.div
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    className="container mx-auto px-4 py-12"
  >
    <div className="bg-gradient-to-br from-green-900/50 to-green-800/30 border-2 border-accent rounded-2xl p-10 text-center relative">
      <div className="absolute -top-6 left-1/2 -translate-x-1/2 w-14 h-14 bg-accent rounded-full flex items-center justify-center text-3xl shadow-lg">
        🛡️
      </div>
      
      <h3 className="font-display text-3xl mt-4 mb-4">
        GARANTIA DE <span className="neon-primary">7 DIAS</span>
      </h3>
      
      <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
        Se você não ficar 100% satisfeito com o Painel XIT nos primeiros 7 dias, devolvemos seu dinheiro sem perguntas. Zero risco para você!
      </p>
      
      <div className="flex flex-wrap justify-center gap-6">
        <div className="flex items-center gap-2">
          <Check className="w-5 h-5 text-primary" />
          <span>Suporte 24/7</span>
        </div>
        <div className="flex items-center gap-2">
          <Check className="w-5 h-5 text-primary" />
          <span>Atualização Garantida</span>
        </div>
        <div className="flex items-center gap-2">
          <Check className="w-5 h-5 text-primary" />
          <span>100% Seguro</span>
        </div>
      </div>
    </div>
  </motion.div>
);

const FAQItem = ({ question, answer }: { question: string; answer: string }) => {
  const [isOpen, setIsOpen] = useState(false);
  
  return (
    <div className="border border-border rounded-2xl overflow-hidden mb-4">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full p-5 text-left flex items-center justify-between bg-card hover:bg-muted/50 transition-colors"
      >
        <span className="font-semibold">{question}</span>
        <ChevronDown className={`w-5 h-5 text-primary transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} />
      </button>
      <motion.div
        initial={false}
        animate={{ height: isOpen ? 'auto' : 0, opacity: isOpen ? 1 : 0 }}
        className="overflow-hidden"
      >
        <div className="p-5 bg-secondary border-t border-border text-muted-foreground">
          {answer}
        </div>
      </motion.div>
    </div>
  );
};

const FAQSection = () => (
  <section className="py-20">
    <div className="container mx-auto px-4 max-w-3xl">
      <h2 className="font-display text-4xl md:text-5xl text-center mb-12">
        Perguntas <span className="neon-primary">Frequentes</span>
      </h2>
      
      <div className="bg-card rounded-2xl p-8">
        <FAQItem
          question="O Painel XIT é seguro?"
          answer="Sim! Nosso painel é 100% seguro e anti-ban. Utilizamos tecnologia avançada de disfarce que torna impossível a detecção pelo sistema do jogo. Milhares de jogadores usam diariamente sem problemas."
        />
        <FAQItem
          question="Funciona em qualquer celular?"
          answer="Sim! O Painel XIT funciona em todos os dispositivos Android e iPhone/iOS. Não precisa de root ou jailbreak."
        />
        <FAQItem
          question="Como recebo o acesso?"
          answer="Após a confirmação do pagamento, você recebe automaticamente o acesso ao painel VIP via WhatsApp e email. O processo é instantâneo!"
        />
        <FAQItem
          question="Preciso de computador para instalar?"
          answer="Não! A instalação é 100% pelo celular, sem precisar de PC. Enviamos um tutorial completo e fácil de seguir."
        />
        <FAQItem
          question="E se eu não gostar?"
          answer="Oferecemos garantia de 7 dias! Se não ficar satisfeito, devolvemos 100% do seu dinheiro, sem perguntas."
        />
        <FAQItem
          question="O painel recebe atualizações?"
          answer="Sim! Atualizamos o painel constantemente para acompanhar as atualizações do jogo. Você sempre terá a versão mais recente."
        />
      </div>
    </div>
  </section>
);

const Footer = () => (
  <footer className="py-12 bg-secondary border-t border-border">
    <div className="container mx-auto px-4 text-center">
      <p className="mb-2">© 2025 New Sensi. Todos os direitos reservados.</p>
      <p className="mb-2">
        Instagram:{' '}
        <a href="https://instagram.com/new.sensi.ff" target="_blank" rel="noopener noreferrer" className="neon-primary hover:underline">
          @new.sensi.ff
        </a>
      </p>
      <p className="text-muted-foreground">
        Desenvolvido com ❤️ pela equipe <strong className="neon-primary">New Sensi</strong>
      </p>
    </div>
  </footer>
);

const Index = () => {
  return (
    <div className="min-h-screen animated-bg">
      <DiscountBanner />
      <SalesCounter />
      <NotificationSystem />
      
      <HeroSection />
      <FeaturesSection />
      <SolutionsSection />
      <SocialProof />
      <TestimonialsSection />
      <PackagesSection />
      <GuaranteeSection />
      <FAQSection />
      <Footer />
    </div>
  );
};

export default Index;
