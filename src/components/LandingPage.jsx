import React from 'react';
import { useNavigate } from 'react-router-dom';
import { CheckSquare, ArrowRight, Zap, Shield, Smartphone, TrendingUp } from 'lucide-react';
import Button from './Button';
import Header from './Header';
import Footer from './Footer';

const LandingPage = () => {
    const navigate = useNavigate();

    const features = [
        {
            icon: Zap,
            title: 'Lightning Fast',
            description: 'Intuitive drag-and-drop interface for quick task management',
        },
        {
            icon: Shield,
            title: 'Secure & Private',
            description: 'Your data is stored securely with user authentication',
        },
        {
            icon: Smartphone,
            title: 'Responsive Design',
            description: 'Works seamlessly on desktop, tablet, and mobile devices',
        },
        {
            icon: TrendingUp,
            title: 'Track Progress',
            description: 'Monitor your productivity with activity logs and insights',
        },
    ];

    return (
        <div className="min-h-screen flex flex-col animated-gradient">
            <Header />

            <main className="flex-1 flex flex-col">
                {/* Hero Section */}
                <section className="flex-1 flex items-center justify-center px-4 py-16 sm:py-24">
                    <div className="max-w-4xl mx-auto text-center fade-in">
                        <div className="mb-8 flex justify-center">
                            <div className="bg-white/20 backdrop-blur-lg rounded-full p-6 shadow-2xl float">
                                <CheckSquare className="text-white" size={64} />
                            </div>
                        </div>

                        <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-white mb-6 leading-tight">
                            Organize Your Tasks,
                            <br />
                            <span className="text-yellow-200">Boost Your Productivity</span>
                        </h1>

                        <p className="text-lg sm:text-xl text-white/90 mb-10 max-w-2xl mx-auto">
                            A beautiful, intuitive task management app that helps you stay organized and focused.
                            Manage your tasks with ease using our drag-and-drop interface.
                        </p>

                        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                            <Button
                                onClick={() => navigate('/login')}
                                className="bg-white text-purple-200 hover:bg-gray-100 px-8 py-4 text-lg font-semibold rounded-xl shadow-2xl hover-glow flex items-center gap-2 scale-in"
                            >
                                Get Started
                                <ArrowRight size={20} />
                            </Button>

                            <Button
                                onClick={() => navigate('/about')}
                                variant="outline"
                                className="bg-white/10 backdrop-blur-md text-white border-2 border-white/30 hover:bg-white/20 px-8 py-4 text-lg font-semibold rounded-xl shadow-xl flex items-center gap-2 scale-in"
                                style={{ animationDelay: '0.1s' }}
                            >
                                Learn More
                            </Button>
                        </div>
                    </div>
                </section>

                {/* Features Section */}
                <section className="py-16 px-4 bg-white/10 backdrop-blur-md">
                    <div className="max-w-6xl mx-auto">
                        <h2 className="text-3xl sm:text-4xl font-bold text-white text-center mb-12">
                            Why Choose TaskFlow?
                        </h2>

                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                            {features.map((feature, index) => (
                                <div
                                    key={index}
                                    className="bg-white/0 backdrop-blur-lg rounded-2xl p-6 shadow-xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 card-hover"
                                    style={{ animationDelay: `${index * 0.1}s` }}
                                >
                                    <div className="bg-white/20 rounded-xl p-3 w-fit mb-4">
                                        <feature.icon className="text-white" size={32} />
                                    </div>
                                    <h3 className="text-xl font-semibold text-white mb-2">
                                        {feature.title}
                                    </h3>
                                    <p className="text-white/100">
                                        {feature.description}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* CTA Section */}
                <section className="py-16 px-4">
                    <div className="max-w-3xl mx-auto text-center">
                        <h2 className="text-3xl sm:text-4xl font-bold text-white mb-6">
                            Ready to Get Organized?
                        </h2>
                        <p className="text-lg text-white/90 mb-8">
                            Join thousands of users who have transformed their productivity with TaskFlow.
                        </p>
                        <Button
                            onClick={() => navigate('/login')}
                            className="bg-white text-purple-200 hover:bg-gray-100 px-10 py-4 text-lg font-semibold rounded-xl shadow-2xl hover-glow flex items-center gap-2 mx-auto"
                        >
                            Start Now - It's Free
                            <ArrowRight size={20} />
                        </Button>
                    </div>
                </section>
            </main>

            <Footer />
        </div>
    );
};

export default LandingPage;
