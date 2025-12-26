import React from 'react'
import Image from "next/image"
import { assets } from "@/assets/assets"
import { Github, ExternalLink } from 'lucide-react'
import { motion } from "motion/react"


interface Project {
    id: number
    title: string
    description: string
    githubLink: string
    vercelLink: string
    tags: string[]
}

const Work = () => {

    const projects: Project[] = [
        {
            id: 1,
            title: "E-Commerce Website",
            description: "A fully responsive e-commerce platform with shopping cart and checkout functionality built with React and Tailwind CSS.",
            githubLink: "https://github.com/bharti2125/shopNow",
            vercelLink: "https://shop-now-lemon.vercel.app/",
            tags: ["React", "Tailwind", "JavaScript"]
        },
        {
            id: 2,
            title: "Tiptap text Editor",
            description: "A responsive rich text editor built using React and Tiptap.It provides modern text editing features with a clean and intuitive frontend interface.",
            githubLink: "https://github.com/bharti2125/tiptap-textEditor",
            vercelLink: "https://tiptap-text-editor-2tj1l6ycw-bharti-vermas-projects.vercel.app/",
            tags: ["React"]
        },
        {
            id: 3,
            title: "Career Guidance App",
            description: "A responsive Career Guidance application built using React to help users explore career options.",
            githubLink: "https://github.com/bharti2125/CareerGuidance-App",
            vercelLink: "https://career-guidance-ehlrjgh89-bharti-vermas-projects.vercel.app/",
            tags: ["React"]
        },
        {
            id: 4,
            title: "zerodha Clone",
            description: "A frontend clone of zerodha website , developed.",
            githubLink: "https://github.com/bharti2125/zerodha-clone",
            vercelLink: "https://zerodha-clone-omega.vercel.app/",
            tags: ["React"]
        },
        {
            id: 5,
            title: "Calculator",
            description: "A simple arithmetic calculator built with React that performs addition, subtraction, multiplication, and division. The UI is clean and fully responsive.",
            githubLink: "https://github.com/bharti2125/Calculator",
            vercelLink: "https://calculator-1ctt3qjfu-bharti-vermas-projects.vercel.app/",
            tags: ["React", "CSS"]
        },
        {
            id: 6,
            title: "To-do List",
            description: "A task management app that allows users to add, edit, delete, and mark tasks as completed. It features local storage support, a user-friendly UI, and full responsiveness.",
            githubLink: "https://github.com/bharti2125/To-Do-List",
            vercelLink: "https://to-do-list-d4qmwd1yr-bharti-vermas-projects.vercel.app/",
            tags: ["React"]
        },
        // {
        //     id: 7,
        //     title: "Recipe Book",
        //     description: "A responsive Recipe Book application developed with React for easy browsing of recipes.",
        //     githubLink: "https://github.com/bharti2125/recipe-book",
        //     vercelLink: "https://recipe-book-olive-tau.vercel.app/",
        //     tags: ["React"]
        // },
        {
            id: 7,
            title: "Gym-Fluencer",
            description: "A responsive fitness website built using React with a clean and modern UI.",
            githubLink: "https://github.com/bharti2125/Gym-Fluencer",
            vercelLink: "https://gym-fluencer-8exkheebf-bharti-vermas-projects.vercel.app/",
            tags: ["React"]
        }
    ]

    return (
        <motion.section
            initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} transition={{ duration: 1 }}
            id="work"
            className="w-full px-[8%] py-16 scroll-mt-20 bg-gradient-to-b from-white to-gray-50"
        >
            <motion.h4 initial={{ opacity: 0, y: -20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.3 }} className="text-center text-lg text-gray-500 mb-2">
                My Portfolio
            </motion.h4>
            <motion.h2 initial={{ opacity: 0, y: -20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.5 }} className="text-center text-4xl md:text-5xl font-semibold text-blue-600 mb-5">
                My latest work
            </motion.h2>

            <motion.p initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} transition={{ duration: 0.5, delay: 0.7 }} className="text-center max-w-2xl mx-auto mt-5 mb-14 text-gray-600">
                Here are some of the projects I’ve worked on that showcase my skills as a Frontend Developer. Each project focuses on building responsive, user-friendly interfaces using modern web technologies like React.js, JavaScript, and Tailwind CSS.
            </motion.p>

            <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} transition={{ duration: 0.6, delay: 0.9 }} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
                {projects.map((project) => (
                    <div
                        key={project.id}
                        className="group relative bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 border border-gray-100"
                    >
                        <div className="relative h-64 bg-gradient-to-br from-blue-100 to-purple-100 overflow-hidden">
                            <iframe
                                src={project.vercelLink}
                                className="w-full h-full scale-50 origin-top-left pointer-events-none"
                                style={{ width: '200%', height: '200%' }}
                                title={project.title}
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end p-6">
                                <div className="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                                    <div className="flex gap-3">
                                        <a
                                            href={project.githubLink}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="flex items-center gap-2 px-4 py-2 bg-white text-gray-900 rounded-lg hover:bg-gray-100 transition-all duration-300 font-medium text-sm"
                                        >
                                            <Github className="w-4 h-4" />
                                            GitHub
                                        </a>
                                        <a
                                            href={project.vercelLink}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-all duration-300 font-medium text-sm"
                                        >
                                            <ExternalLink className="w-4 h-4" />
                                            Live Demo
                                        </a>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="p-6">
                            <h3 className="text-xl font-bold text-gray-800 mb-3 group-hover:text-blue-600 transition-colors duration-300">
                                {project.title}
                            </h3>
                            <p className="text-gray-600 text-sm leading-relaxed mb-4 line-clamp-2">
                                {project.description}
                            </p>
                            <div className="flex flex-wrap gap-2">
                                {project.tags.map((tag, index) => (
                                    <span
                                        key={index}
                                        className="px-3 py-1 bg-blue-50 text-blue-600 rounded-full text-xs font-medium"
                                    >
                                        {tag}
                                    </span>
                                ))}
                            </div>
                        </div>
                        <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-blue-500 to-purple-500 opacity-10 transform rotate-45 translate-x-10 -translate-y-10 group-hover:scale-150 transition-transform duration-500"></div>
                    </div>
                ))}
            </motion.div>
            <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} transition={{ duration: 0.5, delay: 1.1 }} className="text-center mt-16">
                <button className="px-8 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-full font-semibold hover:shadow-lg hover:scale-105 transition-all duration-300">
                    View All Projects<Image src={assets.right_arrow_white} alt="" className='w-4 inline-block ml-2' />
                </button>
            </motion.div>
        </motion.section>
    )
}

export default Work