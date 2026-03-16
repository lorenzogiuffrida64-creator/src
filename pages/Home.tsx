import React from 'react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { ChevronRight, ShieldCheck, Search, Image, Phone, ArrowRight } from 'lucide-react';
import { PROJECTS, BENEFITS } from '../constants';
import ProjectCard from '../components/ProjectCard';

const Home = () => {
  const icons: Record<string, any> = {
    ShieldCheck,
    Search,
    Image,
    Phone
  };

  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center pt-20">
        <div className="absolute inset-0 z-0">
          <div className="absolute top-0 right-0 w-1/2 h-full bg-brand-accent-light/30 -skew-x-12 translate-x-1/4" />
          <div className="absolute bottom-0 left-0 w-1/3 h-1/2 bg-brand-accent/5 rounded-full blur-3xl -translate-x-1/2 translate-y-1/2" />
        </div>

        <div className="container-custom relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="inline-block px-4 py-1.5 rounded-full bg-brand-accent/10 text-brand-accent text-xs font-bold uppercase tracking-widest mb-6">
              Siti Web Professionali & Moderni
            </span>
            <h1 className="text-5xl md:text-7xl font-serif font-bold leading-[1.1] mb-6 text-brand-dark">
              Un sito web professionale per la tua <span className="text-brand-accent italic">palestra</span> o attività.
            </h1>
            <p className="text-xl text-brand-dark/70 mb-8 max-w-xl leading-relaxed">
              Aiuto palestre, studi fitness e attività locali ad avere un sito web moderno, elegante e professionale che presenti al meglio la loro attività.
            </p>
            <div className="p-6 bg-white shadow-xl rounded-2xl border border-brand-accent/10 mb-10">
              <p className="text-brand-dark font-medium italic">
                "Grazie all'utilizzo di strumenti moderni e intelligenza artificiale posso realizzare siti web di alta qualità a un prezzo molto più accessibile rispetto alle agenzie tradizionali."
              </p>
              <p className="mt-4 text-brand-accent font-bold">Un sito web professionale per la tua attività, ad un prezzo imbattibile.</p>
            </div>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link 
                to="/esempi" 
                className="bg-brand-dark text-white px-8 py-4 rounded-full font-bold text-center hover:bg-brand-accent transition-all shadow-lg shadow-brand-dark/20 flex items-center justify-center group"
              >
                Guarda esempi di siti web
                <ChevronRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link 
                to="/lavoriamo-insieme" 
                className="bg-white text-brand-dark border-2 border-brand-dark/10 px-8 py-4 rounded-full font-bold text-center hover:bg-brand-dark hover:text-white transition-all"
              >
                Iniziamo a lavorare insieme
              </Link>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="relative"
          >
            <div className="relative z-10 rounded-3xl overflow-hidden shadow-2xl border-8 border-white">
              <img 
                src="https://images.unsplash.com/photo-1593079831268-3381b0db4a77?q=80&w=1000&auto=format&fit=crop" 
                alt="Fitness Business" 
                className="w-full h-auto"
                referrerPolicy="no-referrer"
              />
            </div>
            {/* Decorative elements */}
            <div className="absolute -top-10 -right-10 w-40 h-40 bg-brand-accent/20 rounded-full blur-2xl" />
            <div className="absolute -bottom-10 -left-10 w-60 h-60 bg-brand-accent-light rounded-full blur-3xl opacity-50" />
            
            {/* Floating UI element */}
            <motion.div 
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -bottom-6 -right-6 bg-white p-6 rounded-2xl shadow-2xl z-20 max-w-[200px] border border-brand-accent/5"
            >
              <div className="flex items-center space-x-3 mb-3">
                <div className="w-8 h-8 rounded-full bg-emerald-100 flex items-center justify-center">
                  <div className="w-4 h-4 rounded-full bg-emerald-500" />
                </div>
                <div className="h-2 w-20 bg-gray-100 rounded-full" />
              </div>
              <div className="space-y-2">
                <div className="h-2 w-full bg-gray-100 rounded-full" />
                <div className="h-2 w-2/3 bg-gray-100 rounded-full" />
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Chi Sono Section */}
      <section className="section-padding bg-brand-accent-light/20">
        <div className="container-custom grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="aspect-square rounded-3xl overflow-hidden shadow-2xl relative z-10">
              <img 
                src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=1000&auto=format&fit=crop" 
                alt="Andrea Scardaci" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="absolute -bottom-8 -right-8 w-48 h-48 bg-brand-accent rounded-3xl -z-0" />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-serif font-bold mb-8 text-brand-dark">
              Chi è Andrea Scardaci
            </h2>
            <div className="space-y-6 text-lg text-brand-dark/70 leading-relaxed mb-10">
              <p>
                Mi chiamo <span className="text-brand-dark font-bold">Andrea Scardaci</span> e realizzo siti web professionali per palestre, studi fitness e attività locali in Italia.
              </p>
              <p>
                Il mio obiettivo è aiutare le attività fisiche ad avere una presenza online moderna, elegante e professionale.
              </p>
              <p>
                Utilizzo strumenti avanzati e intelligenza artificiale per creare siti web veloci, belli da vedere e facili da navigare, pensati per valorizzare al meglio la tua attività.
              </p>
            </div>
            <Link 
              to="/chi-sono" 
              className="inline-flex items-center text-brand-dark font-bold text-lg group"
            >
              Scopri di più su di me
              <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-2 transition-transform text-brand-accent" />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Esempi Section */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <h2 className="text-4xl md:text-5xl font-serif font-bold mb-6 text-brand-dark">
              Esempi di siti web per attività fisiche
            </h2>
            <p className="text-xl text-brand-dark/60">
              Alcuni esempi di siti web progettati per palestre e attività locali.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {PROJECTS.map((project, index) => (
              <ProjectCard 
                key={project.id}
                title={project.title}
                description={project.description}
                image={project.image}
                category={project.category}
                index={index}
              />
            ))}
          </div>
          
          <div className="mt-16 text-center">
            <Link 
              to="/esempi" 
              className="inline-flex items-center bg-brand-accent text-white px-10 py-4 rounded-full font-bold hover:bg-brand-dark transition-all shadow-xl shadow-brand-accent/20"
            >
              Vedi tutti gli esempi
            </Link>
          </div>
        </div>
      </section>

      {/* Perché Section */}
      <section className="section-padding bg-brand-dark text-white overflow-hidden relative">
        <div className="absolute top-0 right-0 w-96 h-96 bg-brand-accent/20 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/2" />
        
        <div className="container-custom relative z-10">
          <div className="max-w-3xl mb-20">
            <h2 className="text-4xl md:text-5xl font-serif font-bold mb-8">
              Perché un sito web è importante per la tua attività
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {BENEFITS.map((benefit, index) => {
              const Icon = icons[benefit.icon];
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="p-8 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors"
                >
                  <div className="w-14 h-14 rounded-xl bg-brand-accent/20 flex items-center justify-center mb-6">
                    <Icon className="w-7 h-7 text-brand-accent" />
                  </div>
                  <h3 className="text-xl font-bold mb-4">{benefit.title}</h3>
                  <p className="text-white/60 leading-relaxed">
                    {benefit.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Prezzo e Valore Section */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="bg-brand-accent-light/50 rounded-[3rem] p-12 md:p-20 relative overflow-hidden">
            <div className="absolute bottom-0 right-0 w-1/3 h-full bg-brand-accent/5 -skew-x-12 translate-x-1/4" />
            
            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              <div>
                <h2 className="text-4xl md:text-5xl font-serif font-bold mb-8 text-brand-dark">
                  Un sito professionale ad un prezzo imbattibile
                </h2>
                <div className="space-y-6 text-lg text-brand-dark/70 leading-relaxed mb-10">
                  <p>
                    Le agenzie web tradizionali possono chiedere migliaia di euro per un sito web.
                  </p>
                  <p>
                    Grazie all'utilizzo di strumenti moderni e intelligenza artificiale posso offrire siti web professionali, moderni e veloci a un prezzo molto più accessibile.
                  </p>
                  <p className="text-brand-accent font-bold text-2xl">
                    Alta qualità, senza i costi delle agenzie.
                  </p>
                </div>
                <Link 
                  to="/lavoriamo-insieme" 
                  className="inline-flex items-center bg-brand-dark text-white px-10 py-4 rounded-full font-bold hover:bg-brand-accent transition-all shadow-xl shadow-brand-dark/20"
                >
                  Richiedi informazioni
                </Link>
              </div>
              
              <div className="hidden lg:block">
                <div className="relative">
                  <div className="bg-white p-8 rounded-3xl shadow-2xl border border-brand-accent/5">
                    <div className="flex justify-between items-center mb-8 pb-8 border-b border-gray-100">
                      <div>
                        <p className="text-sm text-gray-400 uppercase font-bold tracking-widest mb-1">Preventivo Medio</p>
                        <p className="text-3xl font-serif font-bold text-brand-dark">Agenzia Web</p>
                      </div>
                      <p className="text-3xl font-bold text-red-500">€€€€</p>
                    </div>
                    <div className="flex justify-between items-center">
                      <div>
                        <p className="text-sm text-brand-accent uppercase font-bold tracking-widest mb-1">Il Mio Prezzo</p>
                        <p className="text-3xl font-serif font-bold text-brand-dark">Andrea Scardaci</p>
                      </div>
                      <p className="text-3xl font-bold text-emerald-500">€</p>
                    </div>
                  </div>
                  <div className="absolute -top-6 -right-6 bg-brand-accent text-white px-6 py-2 rounded-full font-bold shadow-lg">
                    Risparmio Garantito
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="section-padding bg-brand-dark text-white text-center">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="max-w-4xl mx-auto"
          >
            <h2 className="text-4xl md:text-6xl font-serif font-bold mb-8">
              Vuoi un sito web per la tua attività?
            </h2>
            <p className="text-xl text-white/60 mb-12 max-w-2xl mx-auto">
              Se hai una palestra, uno studio o un'attività locale e vuoi un sito moderno e professionale, possiamo iniziare a lavorare insieme.
            </p>
            <div className="flex flex-col sm:flex-row gap-6 justify-center">
              <Link 
                to="/lavoriamo-insieme" 
                className="bg-brand-accent text-white px-10 py-5 rounded-full font-bold text-lg hover:bg-white hover:text-brand-dark transition-all shadow-2xl shadow-brand-accent/20"
              >
                Iniziamo a lavorare insieme
              </Link>
              <Link 
                to="/contatti" 
                className="bg-transparent border-2 border-white/20 text-white px-10 py-5 rounded-full font-bold text-lg hover:bg-white hover:text-brand-dark transition-all"
              >
                Contattami
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Home;
