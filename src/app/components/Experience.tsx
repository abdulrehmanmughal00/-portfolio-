"use client";

import Styles from "./Experience.module.css";
import { motion } from "framer-motion";

const experience = [
  {
    title: "Frontend Development",
    company: "Self Learning",
    year: "2024 - Present",
    desc: "Started my development journey by learning HTML, CSS, JavaScript, React, Next.js, and TypeScript. Built responsive and interactive web applications while strengthening my frontend development skills.",
  },
  {
    title: "Backend Development",
    company: "Self Learning",
    year: "2026 - Present",
    desc: "Expanded my skills into backend development using Node.js, Express.js, NestJS, and MongoDB. Focused on building RESTful APIs, authentication systems, database management, and secure server-side applications.",
  },
  {
    title: "Full Stack & AI Automation",
    company: "Independent Projects",
    year: "2026 - Present",
    desc: "Building complete full stack applications by integrating frontend interfaces with backend services. Exploring AI-powered automation, API integrations, and intelligent workflows through hands-on projects.",
  },
];

const Experience = () => {
  return (
    <section className={Styles.experience} id="experience">
      <div className={Styles.blurOne}></div>
      <div className={Styles.blurTwo}></div>

      <div className={Styles.container}>
        {/* Left */}
        <motion.div
          className={Styles.left}
          initial={{ opacity: 0, x: -60 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <p className={Styles.smallHeading}>Career Journey</p>

          <h2 className={Styles.heading}>
            My <span>Experience</span>
          </h2>

          <div className={Styles.line}></div>

          <div className={Styles.timeline}>
            {experience.map((item, index) => (
              <div key={index} className={Styles.item}>
                <span className={Styles.dot}></span>

                <div className={Styles.content}>
                  <div className={Styles.topRow}>
                    <h3>{item.title}</h3>
                    <span className={Styles.year}>{item.year}</span>
                  </div>

                  <h4>{item.company}</h4>

                  <p>{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Right */}
        <motion.div
          className={Styles.right}
          initial={{ opacity: 0, x: 60 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className={Styles.card}>
            <h3>2+</h3>
            <span>Years Learning</span>
          </div>

          <div className={Styles.card}>
            <h3>50+</h3>
            <span>Development Projects</span>
          </div>

          <div className={Styles.card}>
            <h3>15+</h3>
            <span>Technologies Explored</span>
          </div>

          <div className={Styles.card}>
            <h3>∞</h3>
            <span>Always Improving</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Experience;
