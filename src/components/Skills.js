import { motion } from "framer-motion";
import React from "react";

const Category = ({ title, skills }) => {
  return (
    <motion.div
      whileHover={{ scale: 1.02 }}
      className="bg-dark text-light dark:bg-light dark:text-dark 
                 rounded-2xl shadow-lg p-6 w-full"
    >
      <h3 className="text-xl font-bold mb-4 text-center">{title}</h3>
      <div className="flex flex-wrap gap-2 justify-center">
        {skills.map((skill, idx) => (
          <span
            key={idx}
            className="bg-light dark:bg-dark dark:text-light text-dark 
                       px-3 py-1 rounded-full text-sm font-medium shadow-sm"
          >
            {skill}
          </span>
        ))}
      </div>
    </motion.div>
  );
};

const Skills = () => {
  return (
    <section className="w-full min-h-screen flex flex-col items-center justify-center py-20 px-4">
      <h2 className="font-bold text-6xl mb-12 text-center">Skills</h2>
      
      <div
        className="grid gap-8 w-full max-w-6xl
                   grid-cols-1 sm:grid-cols-2 lg:grid-cols-3"
      >
        <Category
          title="Programming & Scripting"
          skills={["Python", "Java", "SQL"]}
        />
        <Category
          title="Machine Learning & AI"
          skills={[
            "PyTorch",
            "CNNs",
            "YOLOv8",
            "YOLO11",
            "OCR",
            "Computer Vision",
            "OpenCV",
            "MLxtend",
            "Apriori",
            "FP-Growth"
          ]}
        />
        <Category
          title="Data Processing & Visualization"
          skills={[
            "Pandas",
            "NumPy",
            "Matplotlib",
            "Seaborn",
            "Albumentations",
            "Excel",
            "Jupyter Notebook"
          ]}
        />
        <Category
          title="Backend & API Development"
          skills={["Flask", "FastAPI", "Streamlit", "Spring Boot", "RESTful APIs", "OpenAPI/Swagger"]}
        />
        <Category
          title="DevOps & Deployment"
          skills={["Docker", "Git/GitHub", "Postman"]}
        />
        <Category
          title="Software Quality Assurance"
          skills={["Unit Testing", 
            "Test Case Design", 
            "Black-box Testing", 
            "Equivalence Partitioning", 
            "Boundary Value Analysis", 
            "Decision Table", 
            "Control Flow Graph",
            "Path Coverage",
            "Bug Reporting & Documentation",
            "Test Reporting",
            "Selenium",
            "Cucumber"
          ]}
        />
      </div>
    </section>
  );
};

export default Skills;
