/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { 
  Zap, 
  AlertCircle, 
  CheckCircle2, 
  ShieldCheck, 
  Battery, 
  Timer, 
  User, 
  HelpCircle, 
  ChevronDown, 
  ArrowRight,
  Leaf,
  DollarSign,
  VolumeX,
  Smile
} from "lucide-react";
import { useState } from "react";

const FeatureCard = ({ icon: Icon, title, description }: { icon: any, title: string, description: string }) => (
  <motion.div 
    whileHover={{ y: -5 }}
    className="p-6 rounded-2xl bg-white border border-slate-100 shadow-sm hover:shadow-md transition-all"
  >
    <div className="w-12 h-12 rounded-xl bg-brand-blue/10 flex items-center justify-center mb-4 text-brand-blue">
      <Icon size={24} />
    </div>
    <h3 className="text-xl font-bold mb-2">{title}</h3>
    <p className="text-slate-600 leading-relaxed">{description}</p>
  </motion.div>
);

const BenefitItem = ({ text }: { text: string }) => (
  <div className="flex items-start gap-3">
    <div className="mt-1 text-brand-green">
      <CheckCircle2 size={20} />
    </div>
    <span className="text-slate-700 font-medium">{text}</span>
  </div>
);

const TestimonialCard = ({ text, author, age }: { text: string, author: string, age: number }) => (
  <div className="p-8 rounded-3xl glass-card">
    <p className="text-lg italic text-slate-700 mb-6">"{text}"</p>
    <div className="flex items-center gap-4">
      <div className="w-12 h-12 rounded-full bg-slate-200 flex items-center justify-center text-slate-500">
        <User size={24} />
      </div>
      <div>
        <p className="font-bold text-slate-900">{author}, {age} anos</p>
      </div>
    </div>
  </div>
);

const FAQItem = ({ question, answer }: { question: string, answer: string }) => {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div className="border-b border-slate-200 py-4">
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between text-left font-bold text-lg py-2 hover:text-brand-blue transition-colors"
      >
        <span>{question}</span>
        <motion.div animate={{ rotate: isOpen ? 180 : 0 }}>
          <ChevronDown size={20} />
        </motion.div>
      </button>
      <motion.div 
        initial={false}
        animate={{ height: isOpen ? "auto" : 0, opacity: isOpen ? 1 : 0 }}
        className="overflow-hidden"
      >
        <p className="text-slate-600 pb-4 leading-relaxed">{answer}</p>
      </motion.div>
    </div>
  );
};

const MODELS = [
  {
    id: 'compacta',
    label: 'Compacta',
    title: 'A Praticidade que Você Precisa',
    image: 'https://images.unsplash.com/photo-1621360841013-c7683c659ec6?q=80&w=800&auto=format&fit=crop',
    description: 'Perfeita para o dia a dia agitado. Leve, ágil e cabe em qualquer lugar.'
  },
  {
    id: 'esportiva',
    label: 'Esportiva',
    title: 'Potência e Estilo nas Ruas',
    image: 'https://images.unsplash.com/photo-1595246140625-573b715d11dc?q=80&w=800&auto=format&fit=crop',
    description: 'Para quem busca performance e um design arrojado que atrai olhares.'
  },
  {
    id: 'familiar',
    label: 'Familiar',
    title: 'Conforto para Toda a Família',
    image: 'https://images.unsplash.com/photo-1593510987046-1f8fcfc512a0?q=80&w=800&auto=format&fit=crop',
    description: 'Espaçosa e segura. A escolha ideal para passeios com máximo conforto.'
  }
];

export default function App() {
  const [selectedModel, setSelectedModel] = useState(MODELS[0]);

  const scrollToCTA = () => {
    document.getElementById('oferta')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen selection:bg-brand-blue/20">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-white/80 backdrop-blur-md border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-brand-dark rounded-lg flex items-center justify-center text-white">
              <Zap size={24} fill="currentColor" />
            </div>
            <span className="text-2xl font-black tracking-tighter text-brand-dark">VOLTDRIVE</span>
          </div>
          <button 
            onClick={scrollToCTA}
            className="hidden md:block px-6 py-2.5 bg-brand-dark text-white rounded-full font-bold hover:bg-slate-800 transition-all"
          >
            Quero minha scooter
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div 
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-brand-blue/10 text-brand-blue font-bold text-sm mb-6">
                <Zap size={16} fill="currentColor" />
                <span>TECNOLOGIA ELÉTRICA DE PONTA</span>
              </div>
              
              {/* Model Selector */}
              <div className="flex gap-2 mb-8 p-1 bg-slate-100 rounded-xl w-fit">
                {MODELS.map((model) => (
                  <button
                    key={model.id}
                    onClick={() => setSelectedModel(model)}
                    className={`px-4 py-2 rounded-lg font-bold text-sm transition-all ${
                      selectedModel.id === model.id 
                        ? "bg-white text-brand-blue shadow-sm" 
                        : "text-slate-500 hover:text-slate-800"
                    }`}
                  >
                    {model.label}
                  </button>
                ))}
              </div>

              <motion.div
                key={selectedModel.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
              >
                <h1 className="text-5xl lg:text-7xl font-black leading-[1.1] mb-6 text-brand-dark">
                  {selectedModel.title.split(' ').map((word, i) => 
                    word === 'Liberdade' || word === 'Praticidade' || word === 'Potência' || word === 'Conforto' 
                      ? <span key={i} className="gradient-text">{word} </span> 
                      : word + ' '
                  )}
                </h1>
                <p className="text-xl text-slate-600 mb-8 leading-relaxed max-w-xl">
                  {selectedModel.description} Redescubra sua liberdade com a VoltDrive.
                </p>
              </motion.div>

              <div className="flex flex-wrap gap-6 mb-10">
                <div className="flex items-center gap-2 text-slate-700 font-bold">
                  <VolumeX size={20} className="text-brand-blue" />
                  <span>Silenciosa</span>
                </div>
                <div className="flex items-center gap-2 text-slate-700 font-bold">
                  <DollarSign size={20} className="text-brand-green" />
                  <span>Econômica</span>
                </div>
                <div className="flex items-center gap-2 text-slate-700 font-bold">
                  <Zap size={20} className="text-yellow-500" />
                  <span>Prática</span>
                </div>
              </div>
              <motion.button 
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={scrollToCTA}
                className="w-full sm:w-auto px-10 py-5 bg-brand-blue text-white rounded-2xl font-black text-xl shadow-2xl shadow-brand-blue/30 hover:bg-blue-600 transition-all flex items-center justify-center gap-3"
              >
                Quero minha scooter elétrica agora
                <ArrowRight size={24} />
              </motion.button>
            </motion.div>
            <motion.div 
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, delay: 0.2 }}
              className="relative"
            >
              <div className="absolute inset-0 bg-gradient-to-tr from-brand-blue/20 to-brand-green/20 rounded-full blur-3xl -z-10 animate-pulse"></div>
              <motion.img 
                key={selectedModel.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
                src={selectedModel.image} 
                alt={`Scooter Elétrica ${selectedModel.label}`} 
                className="rounded-[2.5rem] shadow-2xl w-full object-cover aspect-[4/3]"
                referrerPolicy="no-referrer"
              />
              <div className="absolute -bottom-6 -left-6 p-6 glass-card rounded-2xl hidden md:block border-l-4 border-l-brand-green">
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-brand-green/20 text-brand-green rounded-xl">
                    <Leaf size={24} />
                  </div>
                  <div>
                    <p className="font-black text-xl text-brand-dark">100% Sustentável</p>
                    <p className="text-slate-500 text-sm">Zero emissão de CO2</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Pain Points Section */}
      <section className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <div className="inline-flex items-center gap-2 text-red-500 font-bold mb-4">
              <AlertCircle size={20} />
              <span>VOCÊ AINDA ESTÁ PASSANDO POR ISSO?</span>
            </div>
            <h2 className="text-4xl lg:text-5xl font-black mb-6">Todos os dias a mesma rotina cansativa...</h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { text: "Gastando cada vez mais com gasolina…", icon: DollarSign },
              { text: "Preso no trânsito e perdendo horas do seu dia…", icon: Timer },
              { text: "Pagando caro em manutenção…", icon: ShieldCheck },
              { text: "Sentindo dificuldade ou cansaço para se locomover…", icon: AlertCircle },
            ].map((item, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="p-8 rounded-3xl bg-white border border-slate-200 shadow-sm"
              >
                <div className="w-12 h-12 rounded-full bg-red-50 text-red-500 flex items-center justify-center mb-6">
                  <item.icon size={24} />
                </div>
                <p className="text-lg font-bold text-slate-800 leading-tight">{item.text}</p>
              </motion.div>
            ))}
          </div>
          <div className="mt-16 text-center">
            <p className="text-xl text-slate-600 mb-4">E no fim, parece que você está sempre dependendo de algo — ou de alguém.</p>
            <p className="text-3xl font-black text-brand-dark">Isso precisa mudar.</p>
          </div>
        </div>
      </section>

      {/* Solution Section */}
      <section className="py-24 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <div className="inline-flex items-center gap-2 text-brand-blue font-bold mb-4">
                <Zap size={20} fill="currentColor" />
                <span>A SOLUÇÃO DEFINITIVA</span>
              </div>
              <h2 className="text-4xl lg:text-5xl font-black mb-8 leading-tight">
                A solução que está transformando a mobilidade urbana
              </h2>
              <p className="text-xl text-slate-600 mb-10 leading-relaxed">
                As novas motos elétricas e scooters foram criadas para quem quer mais liberdade, economia e qualidade de vida.
              </p>
              <div className="space-y-6">
                {[
                  "Se locomover com facilidade",
                  "Economizar todos os meses",
                  "Dirigir com conforto e segurança",
                  "Aproveitar o silêncio e a leveza de uma condução elétrica"
                ].map((text, i) => (
                  <motion.div 
                    key={i}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    className="flex items-center gap-4 p-4 rounded-2xl bg-slate-50 border border-slate-100"
                  >
                    <div className="w-10 h-10 rounded-full bg-brand-blue text-white flex items-center justify-center shrink-0">
                      <CheckCircle2 size={20} />
                    </div>
                    <span className="text-lg font-bold text-slate-800">{text}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <img 
                src="https://images.unsplash.com/photo-1558981403-c5f9899a28bc?q=80&w=800&auto=format&fit=crop" 
                alt="Pessoa feliz usando scooter" 
                className="rounded-[3rem] shadow-2xl w-full object-cover aspect-[4/5]"
                referrerPolicy="no-referrer"
              />
              <div className="absolute top-1/2 -translate-y-1/2 -right-8 p-8 glass-card rounded-3xl hidden xl:block max-w-xs">
                <p className="text-2xl font-black mb-2">Tecnologia moderna</p>
                <p className="text-slate-600">Design inteligente para o seu dia a dia.</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-24 bg-brand-dark text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <div className="inline-flex items-center gap-2 text-brand-green font-bold mb-4">
              <HelpCircle size={20} />
              <span>VANTAGENS EXCLUSIVAS</span>
            </div>
            <h2 className="text-4xl lg:text-5xl font-black mb-6">Por que escolher uma scooter elétrica?</h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { title: "Zero gasto com gasolina", icon: DollarSign, desc: "Economia imediata no seu bolso." },
              { title: "Baixíssima manutenção", icon: ShieldCheck, desc: "Menos peças, menos problemas." },
              { title: "Recarga simples em casa", icon: Zap, desc: "Use qualquer tomada comum." },
              { title: "Extremamente silenciosa", icon: VolumeX, desc: "Conforto acústico para você e a cidade." },
              { title: "Condução leve e confortável", icon: Smile, desc: "Fácil de pilotar para todas as idades." },
              { title: "Mais independência", icon: Zap, desc: "Não dependa de postos ou horários." }
            ].map((item, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="p-8 rounded-3xl bg-white/5 border border-white/10 hover:bg-white/10 transition-all"
              >
                <div className="w-14 h-14 rounded-2xl bg-brand-green/20 text-brand-green flex items-center justify-center mb-6">
                  <item.icon size={28} />
                </div>
                <h3 className="text-2xl font-bold mb-3">{item.title}</h3>
                <p className="text-slate-400 text-lg">{item.desc}</p>
              </motion.div>
            ))}
          </div>
          <div className="mt-16 text-center">
            <p className="text-xl text-slate-300">Ideal para cidade e pequenos trajetos.</p>
          </div>
        </div>
      </section>

      {/* Technology Section */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
            >
              <img 
                src="https://images.unsplash.com/photo-1605152276897-4f618f831968?q=80&w=800&auto=format&fit=crop" 
                alt="Tecnologia Scooter" 
                className="rounded-[3rem] shadow-2xl w-full object-cover aspect-[4/3]"
                referrerPolicy="no-referrer"
              />
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <div className="inline-flex items-center gap-2 text-brand-blue font-bold mb-4">
                <Zap size={20} fill="currentColor" />
                <span>TECNOLOGIA QUE FACILITA</span>
              </div>
              <h2 className="text-4xl lg:text-5xl font-black mb-8">Tecnologia que facilita sua vida</h2>
              <div className="space-y-8">
                {[
                  { title: "Bateria de longa duração", icon: Battery },
                  { title: "Recarga rápida e prática", icon: Zap },
                  { title: "Sistema de segurança reforçado", icon: ShieldCheck },
                  { title: "Assento confortável e ergonômico", icon: Smile },
                  { title: "Design pensado para todas as idades", icon: User }
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-6">
                    <div className="w-12 h-12 rounded-xl bg-slate-100 text-brand-dark flex items-center justify-center shrink-0">
                      <item.icon size={24} />
                    </div>
                    <span className="text-xl font-bold text-slate-800">{item.title}</span>
                  </div>
                ))}
              </div>
              <p className="mt-10 text-xl text-slate-600 font-medium italic">
                Perfeita para quem busca praticidade sem abrir mão do conforto.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-black mb-4">O que dizem nossos clientes</h2>
            <p className="text-xl text-slate-600">Pessoas reais, resultados reais.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            <TestimonialCard 
              text="Eu gastava muito com combustível. Hoje economizo todo mês e ainda me sinto mais livre."
              author="Carlos"
              age={52}
            />
            <TestimonialCard 
              text="Super fácil de usar, silenciosa e confortável. Mudou minha rotina completamente."
              author="Ana"
              age={47}
            />
            <TestimonialCard 
              text="Comprei pela economia, mas ganhei qualidade de vida."
              author="Roberto"
              age={60}
            />
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-24">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-black mb-4">Dúvidas comuns</h2>
            <p className="text-lg text-slate-600">Tudo o que você precisa saber.</p>
          </div>
          <div className="space-y-2">
            <FAQItem 
              question="É difícil de usar?"
              answer="Não. É simples, intuitiva e ideal até para quem nunca usou moto."
            />
            <FAQItem 
              question="Quanto dura a bateria?"
              answer="Depende do modelo, mas atende perfeitamente o uso diário urbano."
            />
            <FAQItem 
              question="E se acabar a carga?"
              answer="Você pode recarregar facilmente em qualquer tomada comum."
            />
            <FAQItem 
              question="Precisa de habilitação?"
              answer="Depende do modelo e da legislação local. Nossa equipe pode te orientar."
            />
          </div>
        </div>
      </section>

      {/* Offer Section */}
      <section id="oferta" className="py-24 bg-brand-blue text-white overflow-hidden relative">
        <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full blur-3xl -mr-48 -mt-48"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/20 font-bold text-sm mb-6">
                <Timer size={16} />
                <span>OFERTA POR TEMPO LIMITADO</span>
              </div>
              <h2 className="text-5xl lg:text-6xl font-black mb-8 leading-tight">
                Oferta Especial por Tempo Limitado
              </h2>
              <div className="space-y-6 mb-10">
                {[
                  "Condições exclusivas disponíveis hoje",
                  "Opção de parcelamento facilitado",
                  "Benefícios especiais para novos clientes"
                ].map((text, i) => (
                  <div key={i} className="flex items-center gap-4">
                    <CheckCircle2 size={24} className="text-brand-green" />
                    <span className="text-xl font-bold">{text}</span>
                  </div>
                ))}
              </div>
              <div className="flex flex-wrap gap-6">
                <div className="px-6 py-3 bg-red-500 rounded-xl font-black animate-bounce">
                  ESTOQUE LIMITADO
                </div>
                <div className="px-6 py-3 bg-white/20 rounded-xl font-black">
                  ALTA PROCURA
                </div>
              </div>
            </div>
            <div className="glass-card p-10 rounded-[3rem] text-brand-dark">
              <h3 className="text-3xl font-black mb-6 text-center">Comece hoje sua economia</h3>
              <div className="space-y-4 mb-8">
                <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200">
                  <p className="text-slate-500 text-sm font-bold uppercase tracking-wider mb-1">Economia Mensal Estimada</p>
                  <p className="text-3xl font-black text-brand-green">R$ 450,00+</p>
                </div>
                <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200">
                  <p className="text-slate-500 text-sm font-bold uppercase tracking-wider mb-1">Tempo de Recarga</p>
                  <p className="text-3xl font-black text-brand-blue">4-6 Horas</p>
                </div>
              </div>
              <motion.button 
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full py-6 bg-brand-dark text-white rounded-2xl font-black text-2xl shadow-xl hover:bg-slate-800 transition-all flex items-center justify-center gap-3"
              >
                Quero começar minha economia hoje
                <ArrowRight size={28} />
              </motion.button>
              <p className="mt-6 text-center text-slate-500 font-medium">
                Garantia de satisfação e suporte especializado.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-24 text-center">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl lg:text-6xl font-black mb-8 leading-tight">
            Chegou a hora de mudar sua forma de se locomover
          </h2>
          <div className="space-y-4 mb-12">
            <p className="text-2xl text-slate-600">Pare de gastar dinheiro à toa.</p>
            <p className="text-2xl text-slate-600">Pare de depender de combustível.</p>
            <p className="text-2xl text-slate-600">Pare de complicar sua rotina.</p>
          </div>
          <p className="text-3xl font-black text-brand-blue mb-12">
            Comece hoje uma vida mais econômica, prática e livre.
          </p>
          <motion.button 
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={scrollToCTA}
            className="px-12 py-6 bg-brand-dark text-white rounded-2xl font-black text-2xl shadow-2xl hover:bg-slate-800 transition-all"
          >
            QUERO MINHA LIBERDADE AGORA
          </motion.button>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t border-slate-100 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-brand-dark rounded-lg flex items-center justify-center text-white">
              <Zap size={20} fill="currentColor" />
            </div>
            <span className="text-xl font-black tracking-tighter text-brand-dark uppercase">VOLTDRIVE</span>
          </div>
          <p className="text-slate-500 font-medium">© 2026 VoltDrive. Todos os direitos reservados.</p>
          <div className="flex gap-6 text-slate-400">
            <span className="hover:text-brand-blue cursor-pointer transition-colors">Termos</span>
            <span className="hover:text-brand-blue cursor-pointer transition-colors">Privacidade</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
