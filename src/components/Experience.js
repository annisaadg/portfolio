import React, { useRef } from "react";
import { motion, useScroll } from "framer-motion";
import LiIcon from "./LiIcon";
import Link from "next/link";

const Details = ({ position, company, companyLink, time, address, work }) => {
  const ref = useRef(null);
  return (
    <li
      ref={ref}
      className="my-8 first:mt-0 last:mb-0 w-[60%] mx-auto flex flex-col items-start justify-between md:w-[80%]"
    >
      <LiIcon reference={ref} />
      <motion.div
        initial={{ y: 50 }}
        whileInView={{ y: 0 }}
        transition={{ duration: 0.5, type: "spring" }}
      >
        <h3 className="capitalize font-bold text-2xl sm:text-xl xs:text-lg">
          {position}{" "}
          <a
            className="capitalize text-slideGreen dark:text-primaryDark"
            href={companyLink}
            target={"_blank"}
          >
            @{company}
          </a>
        </h3>
        <span className="capitalize text-dark/75 font-medium dark:text-light/50 xs:text-sm">
          {time} | {address}
        </span>
        <p className="font-medium w-full md:text-sm"> {work}</p>
      </motion.div>
    </li>
  );
};

const Experience = () => {
  const ref = useRef(null);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "center start"],
  });

  return (
    <div className="my-64">
      <h2 className="font-bold text-8xl mb-32 w-full text-center md:text-6xl xs:text-4xl md:mb-16">
        Experience
      </h2>

      <div ref={ref} className="relative w-[75%] mx-auto lg:w-[90%] md:w-full">
        <motion.div
          className="absolute left-9 top-0 w-[4px] md:w-[2px] md:left-[30px] xs:left-[20px] h-full bg-primaryDark shadow-3xl 
            origin-top  dark:bg-primaryDark dark:shadow-3xl"
          style={{ scaleY: scrollYProgress }}
        />

        <ul className="w-full flex flex-col items-start justify-between ml-4 xs:ml-2">
          <Details
            position="AI/Machine Learning Engineer"
            company="Folkatech"
            time="June 2024 - October 2024"
            address="Bandung, West Java"
            companyLink="https://www.linkedin.com/company/folkatech/"
            work="During my freelance role at Folkatech (PT Folka Indonesia Teknologi), I developed an OCR-based eKYC API service using Python, FastAPI, YOLOv8, PaddleOCR, OpenCV, and Haarcascade to automate and validate ID card verification. The system was designed to first detect whether an image contained a valid KTP, check image quality (e.g., blur detection), and then extract key information using OCR. To strengthen identity verification, I integrated face matching between the photo on the KTP and a selfie, along with validation logic using JSON similarity checks for error handling. This end-to-end solution reduced manual data entry time by over 90%, significantly improved throughput, and was containerized with Docker to enable scalable deployment. I also collaborated closely with the internal team to align technical outputs with business requirements."
          />

          <Details
            position="AI/Machine Learning Engineer Intern"
            company="Folkatech"
            time="November 2024 - January 2025"
            address="Bandung, West Java"
            companyLink="https://www.linkedin.com/company/folkatech/"
            work="During my internship at Folkatech (PT Folka Indonesia Teknologi), I engineered a face identification backend service using Python, Flask, and YOLO11, integrating four AI models: face detection, mask/glasses detection, emotion recognition, and anti-spoofing. The service was integrated into Folkatech’s attendance application, which is actively used by employees for daily check-ins. Beyond accurate face recognition, the system enforced business rules by detecting sunglasses or masks (not allowed during selfie-based attendance) and implemented anti-spoofing to prevent fraudulent check-ins using photos or videos. Additionally, emotion recognition was introduced as an experimental feature to analyze employee engagement trends during check-ins. I curated and preprocessed a dataset of 2,000+ facial images, applied augmentation techniques, and trained YOLO model to achieve 99.33% mAP50 accuracy. Deployed in production, the system reached a 100% verification rate for staff, and I collaborated in an Agile team with developers and PMs to ensure seamless integration, scalability, and performance."
          />
        </ul>
      </div>
      <div className="mt-40 flex items-center justify-between gap-3 grid-cols-2">
        <Link
          href="/projects/"
          target={"_self"}
          className={`flex items-center rounded-lg border-2 border-solid bg-light p-2.5 px-6 text-lg font-semibold
            capitalize text-dark hover:border-light hover:bg-dark hover:text-light 
            dark:bg-dark dark:text-light dark:hover:bg-light dark:hover:text-dark
            md:p-2 md:px-4 md:text-base
             `}
        >
          View Projects
        </Link>
        {/* <Link
          href="/articles/"
          target={"_self"}
          className={`flex items-center rounded-lg border-2 border-solid bg-dark p-2.5 px-6 text-lg font-semibold
            capitalize text-light hover:border-dark hover:bg-transparent hover:text-dark 
            dark:bg-light dark:text-dark dark:hover:border-light dark:hover:bg-dark dark:hover:text-light
            md:p-2 md:px-4 md:text-base
             `}
        >
          View Articles
        </Link> */}
      </div>
    </div>
  );
};

export default Experience;
