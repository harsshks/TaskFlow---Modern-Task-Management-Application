import React from 'react';
import { CheckSquare, Code, Palette, Zap, Users, Heart } from 'lucide-react';
import Header from './Header';
import Footer from './Footer';

const AboutPage = () => {
    const features = [
        {
            icon: Zap,
            title: 'Drag & Drop',
            description: 'Effortlessly move tasks between columns with smooth drag-and-drop functionality',
        },
        {
            icon: Users,
            title: 'User Authentication',
            description: 'Secure login system to keep your tasks private and organized',
        },
        {
            icon: Palette,
            title: 'Beautiful UI',
            description: 'Modern, clean interface with smooth animations and responsive design',
        },
        {
            icon: Code,
            title: 'Activity Tracking',
            description: 'Keep track of all your task changes with detailed activity logs',
        },
    ];

    const techStack = [
        { name: 'React', description: 'UI Library' },
        { name: 'Vite', description: 'Build Tool' },
        { name: 'Tailwind CSS', description: 'Styling' },
        { name: 'React Router', description: 'Navigation' },
        { name: 'Hello Pangea DnD', description: 'Drag & Drop' },
        { name: 'Lucide React', description: 'Icons' },
    ];

    return (
        <div className="min-h-screen flex flex-col bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50">
            <Header />

            <main className="flex-1 max-w-6xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-12">
                {/* Hero Section */}
                <div className="text-center mb-16 fade-in">
                    <div className="inline-flex items-center justify-center bg-gradient-primary rounded-full p-4 mb-6 shadow-xl">
                        <CheckSquare className="text-white" size={48} />
                    </div>
                    <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">
                        About <span className="gradient-text">TaskFlow</span>
                    </h1>
                    <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                        A modern, intuitive task management application designed to help you stay organized
                        and boost your productivity.
                    </p>
                </div>

                {/* Mission Section */}
                <div className="bg-white rounded-2xl shadow-xl p-8 mb-12 slide-in-left">
                    <h2 className="text-3xl font-bold text-gray-900 mb-4 flex items-center gap-3">
                        <Heart className="text-red-500" size={32} />
                        Our Mission
                    </h2>
                    <p className="text-lg text-gray-700 leading-relaxed">
                        We believe that productivity should be simple and enjoyable. TaskFlow was created
                        to provide a beautiful, distraction-free environment where you can focus on what matters most.
                        Our goal is to make task management effortless through intuitive design and powerful features.
                    </p>
                </div>

                {/* Features Grid */}
                <div className="mb-12">
                    <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
                        Key Features
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {features.map((feature, index) => (
                            <div
                                key={index}
                                className="bg-white rounded-xl shadow-lg p-6 hover:shadow-2xl transition-all duration-300 card-hover slide-in-right"
                                style={{ animationDelay: `${index * 0.1}s` }}
                            >
                                <div className="bg-gradient-primary rounded-lg p-3 w-fit mb-4">
                                    <feature.icon className="text-white" size={28} />
                                </div>
                                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                                    {feature.title}
                                </h3>
                                <p className="text-gray-600">
                                    {feature.description}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Tech Stack Section */}
                <div className="bg-white rounded-2xl shadow-xl p-8 mb-12 scale-in">
                    <h2 className="text-3xl font-bold text-gray-900 mb-6 flex items-center gap-3">
                        <Code className="text-blue-600" size={32} />
                        Built With Modern Technology
                    </h2>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                        {techStack.map((tech, index) => (
                            <div
                                key={index}
                                className="bg-gradient-to-br from-purple-50 to-blue-50 rounded-lg p-4 text-center hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
                            >
                                <h4 className="font-semibold text-gray-900 mb-1">{tech.name}</h4>
                                <p className="text-sm text-gray-600">{tech.description}</p>
                            </div>
                        ))}
                    </div>
                </div>

                {/* How It Works */}
                <div className="bg-gradient-primary rounded-2xl shadow-2xl p-8 text-white">
                    <h2 className="text-3xl font-bold mb-6">How It Works</h2>
                    <div className="space-y-4">
                        <div className="flex items-start gap-4">
                            <div className="bg-white/20 rounded-full w-8 h-8 flex items-center justify-center flex-shrink-0 font-bold">
                                1
                            </div>
                            <div>
                                <h3 className="font-semibold text-lg mb-1">Create an Account</h3>
                                <p className="text-white/90">Sign up with your email to get started</p>
                            </div>
                        </div>
                        <div className="flex items-start gap-4">
                            <div className="bg-white/20 rounded-full w-8 h-8 flex items-center justify-center flex-shrink-0 font-bold">
                                2
                            </div>
                            <div>
                                <h3 className="font-semibold text-lg mb-1">Add Your Tasks</h3>
                                <p className="text-white/90">Create tasks with titles, descriptions, and priorities</p>
                            </div>
                        </div>
                        <div className="flex items-start gap-4">
                            <div className="bg-white/20 rounded-full w-8 h-8 flex items-center justify-center flex-shrink-0 font-bold">
                                3
                            </div>
                            <div>
                                <h3 className="font-semibold text-lg mb-1">Organize & Track</h3>
                                <p className="text-white/90">Drag tasks between columns and monitor your progress</p>
                            </div>
                        </div>
                    </div>
                </div>
            </main>

            <Footer />
        </div>
    );
};

export default AboutPage;
