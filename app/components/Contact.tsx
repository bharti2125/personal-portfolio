import React, { useState } from 'react'
import Image from "next/image";
import { assets } from "@/assets/assets"
import { motion } from "motion/react"

const Contact = () => {


    const [result, setResult] = useState("");

    const onSubmit = async (event: React.FormEvent<HTMLFormElement>) => {

        event.preventDefault();
        setResult("Sending....");
        const form = event.currentTarget;
        const formData = new FormData(form);

        formData.append("access_key", "42d22c00-af32-4dcf-8f77-aacca05f7f09");

        const response = await fetch("https://api.web3forms.com/submit", {
            method: "POST",
            body: formData
        });

        const data = await response.json();

        if (data.success) {
            setResult("Form Submitted Successfully");
            form.reset();
        } else {
            console.log("Error", data);
            setResult(data.message);
        }
    };

    return (
        <motion.section id="contact"
            initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} transition={{ duration: 1 }}
            className="w-full px-[12%] py-10 scroll-mt-20">
            <motion.h4 initial={{ opacity: 0, y: -20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.3 }} className="text-center text-lg text-gray-500 mb-2">
                Connect with me
            </motion.h4>
            <motion.h2 initial={{ opacity: 0, y: -20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.5 }} className="text-center text-4xl md:text-5xl font-semibold text-blue-600">
                Get In touch
            </motion.h2>

            <motion.p initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} transition={{ duration: 0.5, delay: 0.7 }} className="text-center max-w-2xl mx-auto mt-5 mb-14 text-gray-600">
                I’d love to hear from you! If you have any questions, comments, or feedback,please use the form below to get in touch with me.
            </motion.p>

            <motion.form initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} transition={{ duration: 0.5, delay: 0.9 }} onSubmit={onSubmit} className="max-w-2xl mx-auto">
                <div className='grid grid-cols-auto gap-6 mt-10 mb-8'>
                    <motion.input initial={{ x: -50, opacity: 0 }} whileInView={{ x: 0, opacity: 1 }} transition={{ duration: 0.6, delay: 1.1 }} type="text" placeholder='Enter your name' required className='flex-1 p-3 outline-none border-[0.5px] border-gray-400 rounded-md bg-white' name='name' />
                    <motion.input initial={{ x: 50, opacity: 0 }} whileInView={{ x: 0, opacity: 1 }} transition={{ duration: 0.6, delay: 1.1 }} type="email" placeholder='Enter your email' required className='flex-1 p-3 outline-none border-[0.5px] border-gray-400 rounded-md bg-white' name='email' />

                </div>
                <motion.textarea whileInView={{ scale: 1.05 }} transition={{ duration: 0.3 }} rows={4} placeholder="Enter you message" required className='w-full p-4 outline-none border-[0.5px] border-gray-400 rounded-md bg-white mb-6' name='message'></motion.textarea>
                <motion.button initial={{ y: 100, opacity: 0 }} whileInView={{ y: 0, opacity: 1 }} transition={{ duration: 0.6, delay: 1.4 }} type="submit" className='py-3 px-8 w-max flex items-center justify-center gap-2 bg-black/80 text-white rounded-full mx-auto hover:bg-black duration-500'>Submit now <Image src={assets.right_arrow_white} alt='' className="w-4" /></motion.button>
                <p className='mt-4'>{result}</p>
            </motion.form>
        </motion.section>
    )
}

export default Contact