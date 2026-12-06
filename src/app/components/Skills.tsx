import Styles from "./Skill.module.css";
import { motion } from "framer-motion";

import {
  FaReact,
  FaHtml5,
  FaCss3Alt,
  FaJsSquare,
  FaGitAlt,
  FaJava,
  FaGithub,
  FaNodeJs,
  FaServer,
  FaDatabase,
  FaLock,
  FaRobot,
} from "react-icons/fa";

import {
  SiNextdotjs,
  SiTypescript,
  SiTailwindcss,
  SiExpress,
  SiMongodb,
  SiNestjs,
  SiPostman,
} from "react-icons/si";

const skills = [
  { name: "HTML", icon: <FaHtml5 /> },
  { name: "CSS", icon: <FaCss3Alt /> },
  { name: "JavaScript", icon: <FaJsSquare /> },
  { name: "TypeScript", icon: <SiTypescript /> },
  { name: "React", icon: <FaReact /> },
  { name: "Next.js", icon: <SiNextdotjs /> },
  { name: "Tailwind CSS", icon: <SiTailwindcss /> },

  { name: "Node.js", icon: <FaNodeJs /> },
  { name: "Express.js", icon: <SiExpress /> },
  { name: "NestJS", icon: <SiNestjs /> },
  { name: "REST APIs", icon: <FaServer /> },

  { name: "MongoDB", icon: <SiMongodb /> },
  { name: "Mongoose", icon: <FaDatabase /> },

  { name: "JWT Authentication", icon: <FaLock /> },
  { name: "Postman", icon: <SiPostman /> },

  { name: "AI Automation", icon: <FaRobot /> },

  { name: "Git", icon: <FaGitAlt /> },
  { name: "GitHub", icon: <FaGithub /> },
  { name: "Java", icon: <FaJava /> },
];

const progressSkills = [
  { name: "HTML & CSS", value: 95 },
  { name: "JavaScript", value: 90 },
  { name: "TypeScript", value: 85 },
  { name: "React", value: 90 },
  { name: "Next.js", value: 85 },
  { name: "Tailwind CSS", value: 85 },
  { name: "Node.js", value: 85 },
  { name: "Express.js", value: 85 },
  { name: "NestJS", value: 75 },
  { name: "MongoDB", value: 85 },
  { name: "Mongoose", value: 85 },
  { name: "REST API Development", value: 90 },
  { name: "JWT Authentication", value: 85 },
  { name: "AI Automation", value: 75 },
  { name: "Git & GitHub", value: 90 },
  { name: "Java", value: 70 },
];

const Skills = () => {
  return (
    <div className={Styles.skillsWrapper} id="skills">
      <motion.div
        className={Styles.part1}
        initial={{ opacity: 0, x: -70 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <h1 className={Styles.name}>
          My <span className={Styles.span}>Skills</span>
        </h1>
      </motion.div>

      <motion.div
        className={Styles.part2}
        initial={{ opacity: 0, x: -70 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <div className={Styles.techWrapper}>
          {skills.map((skill) => (
            <motion.div
              className={Styles.tech}
              key={skill.name}
              whileHover={{ y: -8, scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              {skill.icon}
              <span>{skill.name}</span>
            </motion.div>
          ))}
        </div>
      </motion.div>

      <div className={Styles.part3}>
        <div className={Styles.progressWrapper}>
          {progressSkills.map((skill) => (
            <div className={Styles.progressItem} key={skill.name}>
              <div className={Styles.progressHead}>
                <span>{skill.name}</span>
                <span>{skill.value}%</span>
              </div>

              <div className={Styles.progressBar}>
                <motion.div
                  className={Styles.progressFill}
                  initial={{ width: 0 }}
                  whileInView={{ width: `${skill.value}%` }}
                  viewport={{ once: true }}
                  transition={{ duration: 1 }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Skills;
