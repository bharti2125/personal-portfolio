import React from 'react'
import { assets } from '@/assets/assets'
import Image from 'next/image'
import { motion } from "motion/react"


const About = () => {

    const skills = [
        { src: assets.HTML_icon, alt: "HTML" },
        { src: assets.CSS_icon, alt: "CSS" },
        { src: assets.JavaScript_icon, alt: "JavaScript" },
        { src: assets.React_icon, alt: "React" },
        { src: assets.Nextjs_icon, alt: "Next.js" },
        { src: assets.Tailwind_icon, alt: "Tailwind CSS" },
        { src: assets.Nodejs_icon, alt: "Node.js" },
        { src: assets.mongodb, alt: "MongoDB" },
        { src: assets.firebase, alt: "Firebase" },
        { src: assets.git, alt: "Git" },
        { src: assets.Github, alt: "GitHub" },
        { src: assets.Postman_icon, alt: "Postman" },
    ];

    return (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1 }} id='about' className="w-full px-[12%] py-10 scroll-mt-20">
            <motion.h4 initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.3 }} className="text-center mb-2 text-lg ">Introduction</motion.h4>
            <motion.h2 initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.5 }} className='text-center text-blue-600 text-5xl'>About me</motion.h2>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.8 }} className="flex w-full flex-col lg:flex-row items-center gap-20 my-20">
                <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.6 }} className=" w-64 sm:w-80 rounded-3xl max-w-none">
                    <Image src={assets.user_image} alt='user' className='w-full rounded-3xl' />
                </motion.div>
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.6, delay: 0.8 }} className='flex-1'>
                    <p className='mb-10 max-w-2xl'>I am a passionate Frontend Developer who enjoys building clean, responsive, and user-friendly web interfaces. I love turning ideas and designs into interactive web experiences using modern frontend technologies. My focus is on creating visually appealing layouts while ensuring good performance and usability.</p>
                    <p className='mb-10 max-w-2xl'>I am always eager to learn new tools and technologies, explore better UI/UX practices, and grow as a frontend professional. I enjoy solving problems, collaborating with others, and building applications that provide real value to users.</p>
                    <motion.ul initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.8, delay: 1 }} className='grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-2xl'>
                        <motion.li whileInView={{ scale: 1.05 }} className="border-[0.5px] border-gray-400 rounded-xl p-6 cursor-pointer hover:bg-blue-200 hover:-translate-y-1 duration-500">
                            <Image src={assets.code_icon} alt='' className='w-7 mt-3' />

                            <h3 className="my-4 font-semibold text-gray-700">Language</h3>
                            <p className='text-gray-600 text-sm '>HTML,CSS,Javascript,<br />React,Next js</p>
                        </motion.li>
                        <motion.li whileInView={{ scale: 1.05 }} className="border-[0.5px] border-gray-400 rounded-xl p-6 cursor-pointer hover:bg-blue-200 hover:-translate-y-1 duration-500">
                            <Image src={assets.edu_icon} alt='' className='w-7 mt-3' />

                            <h3 className="my-4 font-semibold text-gray-700">Education</h3>
                            <p className='text-gray-600 text-sm'>B.A English(Hons)</p>
                        </motion.li>
                        <motion.li whileInView={{ scale: 1.05 }} className="border-[0.5px] border-gray-400 rounded-xl p-6 cursor-pointer hover:bg-blue-200 hover:-translate-y-1 duration-500">
                            <Image src={assets.project_icon} alt='' className='w-7 mt-3' />

                            <h3 className="my-4 font-semibold text-gray-700">Projects</h3>
                            <p className='text-gray-600 text-sm'>Built more than 5 project</p>
                        </motion.li>
                    </motion.ul>
                </motion.div>
            </motion.div>
            <motion.h4 initial={{ y: 20, opacity: 0 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 1.3 }} className='my-6 text-gray-700 font-bold text-xl'>Tools and Technologies I Use</motion.h4>

            <motion.ul initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.6, delay: 1.5 }} className="flex items-center gap-5 sm:gap-5 flex-wrap">
                {skills.map((skill, index) => (
                    <motion.li
                        whileHover={{ scale: 1.1 }}
                        key={index}
                        className="flex items-center justify-center w-30 h-30 sm:w-25 aspect-square border border-gray-400 rounded-lg cursor-pointer hover:-translate-y-1 duration-500"
                    >
                        <Image
                            src={skill.src}
                            alt={skill.alt}
                            className="w-30 sm:w-15"
                        />
                    </motion.li>
                ))}
            </motion.ul>




        </motion.div>
    )
}

export default About