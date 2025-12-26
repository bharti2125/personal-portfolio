import React from "react";
import Image, { StaticImageData } from "next/image";
import { assets } from "@/assets/assets";
import { motion } from "motion/react"

type ServiceItem = {
    title: string;
    description: string;
    image: StaticImageData;
};

const services: ServiceItem[] = [
    {
        title: "Frontend Development",
        description:
            "Building modern and responsive user interfaces using React.js and clean frontend practices.",
        image: assets.Frontend_service,
    },
    {
        title: "Responsive Design",
        description:
            "Designing layouts that adapt smoothly across mobile, tablet, and desktop screens.",
        image: assets.Responsive_img,
    },
    {
        title: "React UI Components",
        description:
            "Creating reusable, scalable, and interactive UI components with React.",
        image: assets.React_ui,
    },
    {
        title: "UI Implementation",
        description:
            "Converting Figma designs into pixel-perfect, functional web pages.",
        image: assets.UserInterface,
    },
    {
        title: "Performance Optimization",
        description:
            "Optimizing frontend code to improve performance and user experience.",
        image: assets.Performance,
    },
    {
        title: "Modern Styling",
        description:
            "Styling clean and modern interfaces using Tailwind CSS.",
        image: assets.Modern_style,
    },
];

const Services = () => {
    return (
        <motion.section initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} transition={{ duration: 1 }}
            id="services"
            className="w-full px-[8%] py-16 scroll-mt-20"
        >

            <motion.h4 initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.3 }} className="text-center text-lg text-gray-500 mb-2">
                What I Offer
            </motion.h4>
            <motion.h2 initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.5 }} className="text-center text-4xl md:text-5xl font-semibold text-blue-600">
                My Services
            </motion.h2>

            <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.5, delay: 0.7 }} className="text-center max-w-2xl mx-auto mt-5 mb-14 text-gray-600">
                I design and develop visually appealing, responsive web interfaces with
                modern frontend technologies, focusing on performance and clean UI.
            </motion.p>


            <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} transition={{ duration: 0.6, delay: 0.9 }} className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
                {services.map((service, index) => (
                    <div
                        key={index}
                        className="group relative h-[340px] rounded-2xl overflow-hidden
                       shadow-lg transition-all duration-500
                       hover:-translate-y-2"
                    >

                        <Image
                            src={service.image}
                            alt={service.title}
                            fill
                            className="object-cover transition-transform duration-700
                         group-hover:scale-110"
                        />


                        <div className="absolute inset-0 bg-black/50 group-hover:bg-black/60 transition" />


                        <div className="absolute bottom-0 p-6 text-white z-10">
                            <h3 className="text-2xl font-semibold mb-2">
                                {service.title}
                            </h3>
                            <p className="text-sm leading-relaxed text-gray-200">
                                {service.description}
                            </p>
                        </div>
                    </div>
                ))}
            </motion.div>
        </motion.section>
    );
};

export default Services;
