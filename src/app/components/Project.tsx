"use client";

import Styles from "./Project.module.css";
import { motion } from "framer-motion";
import Image from "next/image";
import { FiExternalLink } from "react-icons/fi";

const projects = [
  {
    id: 1,
    title: "M-Apparel Store",
    image: "/e-com-web.png",
    desc: "A modern e-commerce application built with Next.js, TypeScript and CSS.",
    tech: ["JavaScript", "TypeScript", "Next.js", "CSS"],
    link: "https://m-apparel-eight.vercel.app/",
  },
  {
    id: 2,
    title: "Modenify – E-commerce Store",
    image: "/modenify.png",
    desc: "A modern Shopify e-commerce store featuring a clean design, product collections, responsive layouts, and a seamless shopping experience.",
    tech: ["Shopify", "Liquid", "JavaScript", "CSS"],
    link: "https://modenify.com/",
  },
  {
    id: 3,
    title: "Bankly – Banking Application",
    image: "/bank-ly.png",
    desc: "A full-stack banking application featuring secure authentication, account management, balance tracking, transaction history, and fund transfers with MongoDB transactions and ledger-based accounting.",
    tech: [
      "Next.js",
      "TypeScript",
      "Node.js",
      "Express.js",
      "MongoDB",
    
    ],
    link: "https://bank-ly.vercel.app/",
  },
];

const Project = () => {
  return (
    <section className={Styles.projects} id="projects">
      <div className={Styles.blurOne}></div>
      <div className={Styles.blurTwo}></div>

      <div className={Styles.container}>
        {/* Heading */}

        <div className={Styles.top}>
          <div>
            <p className={Styles.smallHeading}>My Work</p>

            <h2 className={Styles.heading}>
              Featured <span>Projects</span>
            </h2>
          </div>
        </div>

        {/* Cards */}

        <div className={Styles.grid}>
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              className={Styles.projectCard}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.6,
                delay: index * 0.15,
              }}
              whileHover={{ y: -10 }}
            >
              {/* Image */}

              <div className={Styles.imageWrapper}>
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  className={Styles.projectImg}
                />
              </div>

              {/* Content */}

              <div className={Styles.projectContent}>
                <div className={Styles.projectTop}>
                  <h3 className={Styles.projectTitle}>{project.title}</h3>

                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={Styles.projectLink}
                  >
                    <FiExternalLink />
                  </a>
                </div>

                <p className={Styles.projectDesc}>{project.desc}</p>

                <div className={Styles.tags}>
                  {project.tech.map((tech) => (
                    <span key={tech} className={Styles.tag}>
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Project;
