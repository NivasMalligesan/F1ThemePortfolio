import React, { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import VerticalStepper from './VerticalStepper'
import { useNavigate } from 'react-router-dom'

const AboutCom = () => {
    const [activeStep, setActiveStep] = useState(0)
    const navigate = useNavigate()
    const steps = [
        {
            title: "Secondary Education",
            description:
                "Started my academic journey with a focus on science and mathematics. At this stage, I had little to no exposure to programming or computer science, but curiosity and determination laid the foundation for what was to come."
        },
        {
            title: "B.Tech - Bannari Amman Institute of Technology",
            description:
                "Currently pursuing B.Tech in Artificial Intelligence and Data Science. Actively exploring software development, web technologies, and data-driven solutions through hands-on projects and continuous learning."
        },
        {
            title: "Fullstack Intern - Luisant Software Solutions",
            description:
                "Worked on real-time web applications using modern technologies. Enhanced my skills in full-stack development, teamwork, and agile practices while turning problem statements into functional and scalable solutions."
        },

    ];


    // Auto-advance steps every 3 seconds
    useEffect(() => {
        const interval = setInterval(() => {
            setActiveStep((prevStep) => (prevStep + 1) % steps.length)
        }, 5000) // Change step every 5 seconds

        return () => clearInterval(interval)
    }, [steps.length])

    // Animation variants
    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.2
            }
        }
    }

    const itemVariants = {
        hidden: { y: 30, opacity: 0 },
        visible: {
            y: 0,
            opacity: 1,
            transition: {
                duration: 0.6,
                ease: "easeOut"
            }
        }
    }

    const techItemVariants = {
        hidden: { scale: 0, opacity: 0 },
        visible: {
            scale: 1,
            opacity: 1,
            transition: {
                duration: 0.4,
                ease: "backOut"
            }
        }
    }

    return (
        <div className="w-full flex flex-col items-center justify-center py-20 px-4 bg-gradient-to-br to-red-950 from-black relative overflow-hidden">
            <div className="relative z-10 w-full max-w-full">
                {/* F1 Style Header */}
                <motion.div
                    className="text-center mb-12"
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.5 }}
                    variants={containerVariants}
                >
                    <motion.div
                        className="inline-block relative"
                        variants={itemVariants}
                    >
                        <div className="absolute -inset-4 bg-red-600/20 blur-xl rounded-full"></div>
                        <motion.h1
                            className="text-5xl md:text-6xl font-future font-bold text-white relative"
                            initial={{ scale: 0.8 }}
                            whileInView={{ scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8, ease: "easeOut" }}
                        >
                            <span className="bg-gradient-to-r from-white via-red-200 to-red-400 bg-clip-text text-transparent">
                                ABOUT ME
                            </span>
                        </motion.h1>
                    </motion.div>
                </motion.div>

                {/* F1 Inspired Content Box */}
                <motion.div
                    className='w-full flex flex-col lg:flex-row gap-10'
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.2 }}
                    variants={containerVariants}
                >
                    {/* Left Content Section */}
                    <motion.div
                        className="relative group flex-1"
                        variants={itemVariants}
                    >
                        {/* Main content container */}
                        <motion.div
                            className="relative bg-gradient-to-br from-gray-900/90 via-black to-gray-900/90 border-2 border-red-600/30 rounded-xl p-8 md:p-10 backdrop-blur-sm group-hover:border-red-500/50 transition-all duration-500 shadow-2xl"
                            whileHover={{ y: -5 }}
                            transition={{ duration: 0.3 }}
                        >
                            <div className="relative">
                                {/* Tech Stack Indicators */}
                                <motion.div
                                    className="flex flex-wrap gap-3 mb-8 justify-center"
                                    variants={containerVariants}
                                >
                                    {['JAVA', 'PYTHON', 'REACT', 'TAILWIND CSS', 'FLUTTER', 'DART', 'SQL', 'EXPRESS', 'NODE.JS'].map((tech, index) => (
                                        <motion.span
                                            key={tech}
                                            className="bg-red-600/10 border border-red-600/30 text-red-400 px-4 py-2 rounded-full text-sm font-mono tracking-wider hover:bg-red-600/20 hover:scale-105 transform transition-all duration-300 cursor-default"
                                            variants={techItemVariants}
                                            whileInView="visible"
                                            viewport={{ once: true }}
                                            custom={index}
                                            initial="hidden"
                                            whileHover={{ scale: 1.1, y: -2 }}
                                            transition={{
                                                duration: 0.4,
                                                delay: index * 0.1,
                                                ease: "easeOut"
                                            }}
                                        >
                                            {tech}
                                        </motion.span>
                                    ))}
                                </motion.div>

                                {/* Main Bio Text */}
                                <motion.div
                                    className="text-lg md:text-xl leading-relaxed text-gray-200 font-light text-center"
                                    variants={itemVariants}
                                >
                                    <span className="text-red-400 font-semibold">I'm a passionate and evolving developer</span> with a strong foundation in core technologies such as <span className="text-red-300">Java, Python, React, Flutter, Dart, SQL, and modern full-stack tools</span>. What started as curiosity has grown into a dedicated pursuit of building efficient, user-centric applications across web and mobile platforms.

                                    <motion.div
                                        className='mt-10'
                                        initial={{ opacity: 0, y: 20 }}
                                        whileInView={{ opacity: 1, y: 0 }}
                                        viewport={{ once: true }}
                                        transition={{ delay: 0.6, duration: 0.6 }}
                                    >
                                        My journey from having <span className="text-red-300">zero understanding of programming</span> to developing full-scale projects reflects my belief in continuous learning, problem-solving, and innovation. I aim to design solutions that are not only technically strong but also meaningful and impactful.
                                    </motion.div>
                                </motion.div>


                                {/* Performance Metrics */}
                                <motion.div
                                    className="mt-10 grid grid-cols-2 gap-4 text-center"
                                    variants={containerVariants}
                                >
                                    {[
                                        { label: 'Projects', value: '5+' },
                                        { label: 'Code Hours', value: '2K+' },
                                    ].map((metric, index) => (
                                        <motion.div
                                            key={metric.label}
                                            className="group/metric"
                                            variants={itemVariants}
                                            whileHover={{ scale: 1.05 }}
                                            transition={{ duration: 0.3 }}
                                        >
                                            <motion.div
                                                className="text-2xl md:text-3xl font-future font-bold text-red-400 group-hover/metric:scale-110 transform transition-transform duration-300"
                                                initial={{ scale: 0 }}
                                                whileInView={{ scale: 1 }}
                                                viewport={{ once: true }}
                                                transition={{
                                                    duration: 0.6,
                                                    delay: 0.8 + index * 0.1,
                                                    ease: "backOut"
                                                }}
                                            >
                                                {metric.value}
                                            </motion.div>
                                            <div className="text-xs text-gray-400 font-mono tracking-widest mt-1">
                                                {metric.label}
                                            </div>
                                        </motion.div>
                                    ))}
                                </motion.div>
                            </div>

                        </motion.div>
                    </motion.div>

                    {/* Vertical Stepper Section */}
                    <motion.div
                        className="flex-1"
                        variants={itemVariants}
                    >
                        <section className="w-full py-8 bg-transparent">
                            <motion.div
                                className="text-center mb-8"
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.6 }}
                            >
                                <h2 className="text-3xl lg:text-4xl font-bold text-white mb-4">
                                    Journey
                                </h2>
                            </motion.div>
                            <VerticalStepper
                                steps={steps}
                                activeStep={activeStep}
                                onStepClick={setActiveStep}
                                completedColor="border-red-500 bg-red-500"
                                activeColor="border-red-500 bg-red-500"
                                defaultColor="border-gray-600 bg-transparent"
                            />
                        </section>
                    </motion.div>
                </motion.div>

                {/* Call to Action */}
                <motion.div
                    className="flex justify-center mt-12"
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.4 }}
                >
                    <motion.button
                        className="group relative px-8 py-3 bg-transparent border-2 border-red-600 text-red-400 font-mono font-bold tracking-widest uppercase rounded-full overflow-hidden transition-all duration-500 hover:text-white hover:scale-105 transform"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => navigate('/projects')} // <-- FIXED HERE
                    >
                        <span className="relative z-10">VIEW MY WORK</span>
                        <div className="absolute inset-0 bg-red-600 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left"></div>

                        <div className="absolute -top-1 -left-1 w-4 h-4 border-t-2 border-l-2 border-red-600 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                        <div className="absolute -top-1 -right-1 w-4 h-4 border-t-2 border-r-2 border-red-600 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                        <div className="absolute -bottom-1 -left-1 w-4 h-4 border-b-2 border-l-2 border-red-600 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                        <div className="absolute -bottom-1 -right-1 w-4 h-4 border-b-2 border-r-2 border-red-600 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                    </motion.button>

                </motion.div>
            </div>
        </div>
    )
}

export default AboutCom