"use client";

import { Zap } from 'lucide-react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';

const projects = [
    {
        id: 1,
        tag: "Smart journeys",
        title: "InziraLink",
        description: "Redefining movement with smarter, faster, and greener transport solutions.",
        image: "/images/project.png"
    },
    {
        id: 2,
        tag: "Ride sharing",
        title: "Rwanda Rides",
        description: "Connecting riders and drivers across Rwanda with a seamless, reliable transportation platform.",
        image: "/images/project.png"
    }
];

export default function Projects() {
    const [currentProject, setCurrentProject] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentProject((prev) => (prev + 1) % projects.length);
        }, 4000); // Change project every 4 seconds

        return () => clearInterval(interval);
    }, []);

    const project = projects[currentProject];

    return (
        <section id="projects" className="py-12 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto bg-[#0F0F0F]">
            <div className="text-center mb-12">
                <h2 className="text-3xl md:text-4xl font-bold text-white mb-2">
                    Featured <span className="text-[#FF451A]">Projects</span>
                </h2>
                <div className="w-16 h-1 bg-white mx-auto rounded-full"></div>
            </div>

            <div className="flex flex-col lg:flex-row items-center gap-8 lg:gap-12">
                <motion.div 
                    key={`content-${currentProject}`}
                    initial={{ opacity: 0, x: -100 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -100 }}
                    transition={{ duration: 0.8, ease: [0.16, 0.77, 0.47, 0.97] }}
                    className="w-full lg:w-1/2 space-y-4 lg:space-y-6 order-2 lg:order-1"
                >
                    <div className="bg-[#EA3402] rounded-md py-2 px-3 w-fit">
                        <p className="flex items-center gap-2">
                            <Zap size={14} color='black' fill='black' className="shrink-0" />
                            <span className='text-sm sm:text-base text-black font-bold'>{project.tag}</span>
                        </p>
                    </div>
                    <h1 className='text-3xl md:text-4xl font-bold text-white'>{project.title}</h1>
                    <p className='text-white/90 text-sm md:text-base leading-relaxed'>
                        {project.description}
                    </p>
                    {/* <button className="mt-4 bg-[#EA3402] hover:bg-[#ff4d1a] text-white px-6 py-3 rounded-full cursor-pointer font-medium transition-colors duration-200">
                        Site Review
                    </button> */}
                </motion.div>

                <motion.div 
                    key={`image-${currentProject}`}
                    initial={{ opacity: 0, x: 100 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 100 }}
                    transition={{ duration: 0.8, ease: [0.16, 0.77, 0.47, 0.97], delay: 0.2 }}
                    className='w-full lg:w-1/2 relative order-1 lg:order-2'
                >
                    <div className='aspect-video rounded-xl bg-linear-to-br from-[#FF5A2D]/50 to-[#475F74]/50 p-1 overflow-hidden'>
                        <div className='relative w-full h-full rounded-lg overflow-hidden'>
                            <Image
                                src={project.image}
                                alt={`${project.title} Project`}
                                fill
                                className='object-cover transition-transform duration-500 hover:scale-105'
                                sizes="(max-width: 1024px) 100vw, 50vw"
                                priority
                            />
                        </div>
                    </div>
                </motion.div>
            </div>

            {/* Project indicators */}
            <div className="flex justify-center mt-8 space-x-2">
                {projects.map((_, index) => (
                    <button
                        key={index}
                        onClick={() => setCurrentProject(index)}
                        className={`w-3 h-3 rounded-full transition-colors duration-300 ${
                            index === currentProject ? 'bg-[#EA3402]' : 'bg-white/30'
                        }`}
                        aria-label={`Go to project ${index + 1}`}
                    />
                ))}
            </div>
        </section>
    );
}