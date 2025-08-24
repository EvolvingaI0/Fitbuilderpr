import React, { useEffect, useRef } from 'react';
import Logo from './common/Logo';
import Button from './common/Button';
import { FireIcon, BookOpenIcon, CameraIcon, ChartBarIcon, CpuChipIcon, WrenchScrewdriverIcon } from '@heroicons/react/24/solid';

interface HomepageProps {
    onNavigateToLogin: () => void;
    onNavigateToSignUp: () => void;
}

const FeatureCard: React.FC<{ icon: React.ElementType, title: string, children: React.ReactNode }> = ({ icon: Icon, title, children }) => {
    const ref = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('animate-fade-in-scroll');
                    entry.target.classList.remove('opacity-0');
                }
            },
            {
                threshold: 0.1,
            }
        );
        if (ref.current) {
            observer.observe(ref.current);
        }
        return () => {
            if (ref.current) {
                observer.unobserve(ref.current);
            }
        };
    }, []);

    return (
        <div ref={ref} className="bg-surface p-8 rounded-2xl shadow-lg border border-border opacity-0 transition-all duration-700">
            <div className="bg-primary/10 text-primary rounded-xl p-3 inline-block mb-4">
                <Icon className="w-8 h-8"/>
            </div>
            <h3 className="text-2xl font-bold text-text-primary mb-2">{title}</h3>
            <p className="text-text-secondary">{children}</p>
        </div>
    );
};


const Homepage: React.FC<HomepageProps> = ({ onNavigateToLogin, onNavigateToSignUp }) => {
    return (
        <div className="bg-background">
            <header className="fixed top-0 left-0 right-0 z-50 bg-surface/80 backdrop-blur-lg border-b border-border">
                <nav className="container mx-auto px-6 py-4 flex justify-between items-center">
                    <div className="flex items-center space-x-3">
                        <Logo className="w-10 h-10 text-primary" />
                        <span className="text-2xl font-bold text-text-primary">FitBuilder Pro</span>
                    </div>
                    <div className="hidden md:flex items-center space-x-4">
                        <Button onClick={onNavigateToLogin} variant="secondary">Login</Button>
                        <Button onClick={onNavigateToSignUp}>Criar Conta</Button>
                    </div>
                </nav>
            </header>

            <main className="pt-20">
                {/* Hero Section */}
                <section className="text-center py-20 md:py-32 px-6">
                    <div className="container mx-auto">
                        <h1 className="text-5xl md:text-7xl font-extrabold text-text-primary leading-tight">
                            Seu Plano de Fitness <br className="hidden md:block"/>
                            <span className="text-primary">Inteligente e Pessoal</span>.
                        </h1>
                        <p className="max-w-2xl mx-auto mt-6 text-lg text-text-secondary">
                            Chega de adivinhações. Nossa IA avançada cria planos de treino e dieta únicos, perfeitamente adaptados ao seu corpo, objetivos e estilo de vida.
                        </p>
                        <div className="mt-10 flex justify-center">
                            <Button onClick={onNavigateToSignUp} className="py-4 px-10 text-xl">Comece Sua Transformação</Button>
                        </div>
                    </div>
                </section>

                {/* Features Section */}
                <section className="py-20 bg-surface">
                    <div className="container mx-auto px-6">
                         <div className="text-center mb-16">
                            <h2 className="text-4xl font-bold text-text-primary">Tudo o que você precisa em um só lugar</h2>
                            <p className="max-w-xl mx-auto mt-4 text-text-secondary">Ferramentas poderosas para garantir que você atinja seus objetivos.</p>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                            <FeatureCard icon={CpuChipIcon} title="Planos com IA">
                                Receba planos de treino e dieta personalizados, gerados por nossa inteligência artificial para maximizar seus resultados.
                            </FeatureCard>
                             <FeatureCard icon={FireIcon} title="Treinos Eficazes">
                                Planos de treino estruturados com os melhores exercícios para o seu objetivo, seja perder peso ou ganhar massa muscular.
                            </FeatureCard>
                             <FeatureCard icon={BookOpenIcon} title="Nutrição Sob Medida">
                                Dietas balanceadas que consideram suas preferências e restrições alimentares, tornando a alimentação saudável fácil e deliciosa.
                            </FeatureCard>
                             <FeatureCard icon={CameraIcon} title="Scanner de Alimentos">
                                Tire uma foto da sua refeição e nossa IA fará uma análise nutricional instantânea, ajudando você a se manter na linha.
                            </FeatureCard>
                            <FeatureCard icon={ChartBarIcon} title="Acompanhe seu Progresso">
                                Ferramentas intuitivas para registrar seu peso, medidas e hábitos. Veja sua evolução em gráficos claros e motivadores.
                            </FeatureCard>
                             <FeatureCard icon={WrenchScrewdriverIcon} title="Ferramentas Essenciais">
                                De calculadora de calorias a cronômetro de treinos, tenha tudo que precisa para apoiar sua jornada fitness.
                            </FeatureCard>
                        </div>
                    </div>
                </section>
                
                 {/* CTA Section */}
                <section className="py-20 px-6">
                     <div className="container mx-auto text-center">
                        <h2 className="text-4xl font-bold text-text-primary">Pronto(a) para mudar de vida?</h2>
                        <p className="max-w-xl mx-auto mt-4 text-text-secondary">Junte-se ao FitBuilder Pro e dê o primeiro passo em direção à sua melhor versão.</p>
                        <div className="mt-8">
                           <Button onClick={onNavigateToSignUp} className="py-4 px-10 text-xl">Criar Minha Conta</Button>
                        </div>
                     </div>
                </section>
            </main>

            <footer className="bg-text-primary text-primary-content/70">
                <div className="container mx-auto px-6 py-8 text-center">
                   <p>&copy; {new Date().getFullYear()} FitBuilder Pro. Todos os direitos reservados.</p>
                </div>
            </footer>
        </div>
    );
};

export default Homepage;