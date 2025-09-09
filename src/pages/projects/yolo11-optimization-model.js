import Layout from "@/components/Layout";
import Head from "next/head";
import Image from "next/image";
import Link from "next/link";
import { useInView, useMotionValue, useSpring } from "framer-motion";
import { useEffect, useRef } from "react";
import AnimatedText from "@/components/AnimatedText";
import TransitionEffect from "@/components/TransitionEffect";
import { GithubIcon } from "@/components/Icons";
import { DevIcon } from "@/components/Icons";

import proj1 from "/public/images/projects/dekopon.jpeg";
import dataset from "/public/images/projects/dataset.png";
import ablation from "/public/images/projects/Ablation.png";

function AnimatedNumberFramerMotion({ value }) {
  const ref = useRef(null);
  const motionValue = useMotionValue(0);
  const springValue = useSpring(motionValue, { duration: 3000 });
  const isInView = useInView(ref, { once: true });
  useEffect(() => {
    if (isInView) {
      motionValue.set(value);
    }
  }, [motionValue, value, isInView]);

  useEffect(
    () =>
      springValue.on("change", (latest) => {
        if (ref.current && latest.toFixed(0) <= value) {
          ref.current.textContent = latest.toFixed(0);
        }
      }),
    [springValue, value]
  );

  return <span ref={ref} />;
}

export default function About() {
  return (
    <>
      <Head>
        <link
          rel="canonical"
          href="https://travislord.xyz/projects/clay-gatsby-theme"
        ></link>
        <title>
          Clay Theme | Unlocking The Power Of Gatsby V5+ | By Travis Lord
        </title>
        <meta
          name="description"
          content="I am thrilled to share Clay Theme with the web development community! I have recently launched Clay Theme, a cutting-edge Gatsby Framework Template."
        />
      </Head>

      <TransitionEffect />
      <main
        className={`flex  w-full flex-col items-center justify-center dark:text-light`}
      >
        <Layout className="pt-16">
          <AnimatedText
            text="YOLO11 Optimization Model"
            className="mb-16 !text-8xl !leading-tight lg:!text-7xl sm:!text-6xl xs:!text-4xl sm:mb-8"
          />

          <div className="grid w-full grid-cols-8 gap-16 sm:gap-8">
            <div
              className="col-span-4 flex flex-col items-start justify-start xl:col-span-4 md:order-2 
            md:col-span-8"
            >
              <h2 className="mb-4 text-2xl font-bold capitalize text-dark/75 dark:text-light/75">
                YOLO11 Optimization through Architectural Modifications, Hyperparameter Tuning, and Data Augmentation for Detection and Counting of Dekopon Oranges on Trees in Orchard Environment
              </h2>
              <h3 className="mb-4 text-lg font-bold  text-lightGreen dark:text-primaryDark">
                Python | Streamlit | YOLO11 | PyTorch | Albumentations | Roboflow
              </h3>
              <div classNname="w-full border-2 border-solid border-light bg-light"></div>
              <p className="text-justify">
                Detecting Dekopon oranges in orchard environments is a complex task due to cluttered backgrounds, uneven lighting, occlusion from leaves, and varying fruit sizes. The baseline YOLO11 object detection model struggles with these challenges, leading to decreased accuracy in real-world applications. This project explores architectural modifications to YOLO11 by integrating advanced modules such as C2PSS, Small Object Detection Layer (SODL), DySample, Feature Refining Module (FRM), and SPPFELAN. A dataset of 3,639 images of Dekopon oranges from orchards in Indonesia and online sources was used for training and evaluation. Experimental results show that the combined architecture (C2PSS + SODL + DySample + SPPFELAN) achieved the best performance, improving precision, recall, and mAP scores compared to the baseline YOLO11. However, the improvements came at the cost of increased model parameters and reduced inference speed, highlighting the trade-off between accuracy and efficiency in agricultural AI deployment.
              </p>
              <h4 className="mt-4 text-lg font-800 capitalize text-dark/75 dark:text-light/75">
                Introduction
              </h4>
              <p className="my-4 text-justify">
                Artificial Intelligence (AI) and Computer Vision are increasingly applied in agriculture to improve productivity, automate labor-intensive tasks, and enhance crop monitoring. Object detection models like YOLO (You Only Look Once) are widely used for fruit detection and yield estimation.
                <br /><br />
                However, orchard environments pose unique challenges:
                <br />1. Complex backgrounds (leaves, branches, soil, sky)
                <br />2. Lighting variations (shadows, direct sunlight, uneven exposure)
                <br />3. Fruit occlusion (hidden behind foliage)
                <br />4. Size variation (small vs. large fruits on the same tree)
              </p>
              <h4 className="mt-4 text-lg font-800 capitalize text-dark/75 dark:text-light/75">
                Dataset
              </h4>
              <p className="my-4 text-justify">
                A dedicated dataset of Dekopon oranges was constructed to evaluate the YOLO11-based detection model under complex orchard conditions in Indonesia. A total of 444 images were collected, consisting of 360 field images from Mupu Jeruk Bandung orchard (captured with an iPhone 13 under varied lighting, viewpoints, and occlusions) and 84 additional images sourced online to increase diversity, all annotated manually in Roboflow with consistent bounding boxes for a single Dekopon class. The dataset was split into training, validation, and testing sets using an 80:10:10 ratio, then preprocessed with auto-orientation correction and resized to 640×640 pixels. To enhance model generalization, nine augmentation strategies were applied—seven single augmentations (brightness adjustment, contrast adjustment, gaussian noise, motion blur, horizontal flip, random rotation, and random zoom) and two combinations (brightness + zoom and contrast + flip)—selected based on their performance gains in precision, recall, and mAP. These augmentations expanded the dataset to 3,639 images (3,550 training, 45 validation, 44 testing), providing a robust foundation for training and evaluating YOLO11 in realistic orchard environments.
              </p>
              <div className="w-full max-w-3xl mx-auto my-6">
                <Image
                  className="h-auto w-full rounded-2xl shadow-md"
                  src={dataset}
                  alt="Sample augmented images of Dekopon oranges"
                  sizes="100vw"
                  priority
                />
              </div>
              <h4 className="mt-4 text-lg font-800 capitalize text-dark/75 dark:text-light/75">
                Methodology
              </h4>
              <p className="my-4 text-justify">
                Baseline Model: YOLO11n was selected as the baseline.
                <br /><br />
                Architectural Modifications:
                <br />1. C2PSS: Enhances feature representation through cross-stage connections.
                <br />2. SODL (Small Object Detection Layer): Improves detection of small oranges hidden in foliage.
                <br />3. DySample: Adaptive upsampling for finer feature maps.
                <br />4. FRM (Feature Refining Module): Enhances localization accuracy by refining features.
                <br />5. SPPFELAN: Efficient multi-scale feature aggregation.
              </p>
              <h4 className="mt-4 text-lg font-800 capitalize text-dark/75 dark:text-light/75">
                Experimental Results
              </h4>
              <div className="w-full max-w-3xl mx-auto my-6">
                <Image
                  className="h-auto w-full rounded-2xl shadow-md"
                  src={ablation}
                  alt="Ablation Experiments Result"
                  sizes="100vw"
                  priority
                />
              </div>
              <p className="my-4 text-justify">
                ✅ Improvements achieved over the baseline model. C08: +2.28% Precision, +0.69% Recall, +3.32% mAP50, +4.39% mAP50-95
                <br />
                ❌ Trade-off: +20% parameters, -3.7 FPS in inference speed
              </p>
              <h4 className="mt-4 text-lg font-800 capitalize text-dark/75 dark:text-light/75">
                Discussion 
              </h4>
              <p className="my-4 text-justify">
                The results demonstrate that architectural modifications can significantly improve YOLO11’s accuracy in detecting Dekopon oranges within complex orchard environments. However, the accuracy-efficiency trade-off must be carefully considered:
                <br />1. Accuracy improved, making detection more reliable for occluded and small fruits.
                <br />2. Inference speed dropped, which may hinder real-time deployment in edge devices.
                <br /> 
                Additional observations:
                <br />1. The model generalizes to other citrus varieties (e.g., pomelo, Medan orange), but misclassifies them as Dekopon due to single-class training.
                <br />2. Preprocessing (640×640 stretching) caused distortions, suggesting the need for letterboxing in future work.
              </p>
              <h4 className="mt-4 text-lg font-800 capitalize text-dark/75 dark:text-light/75">
                Conclusion 
              </h4>
              <p className="my-4 text-justify">
                This project successfully optimized the YOLO11 architecture for citrus fruit detection in orchards. The modified model (C08) improved detection accuracy under real-world challenges but required more computation.
                <br /><br />
                Key contributions:
                <br />1. Developed and tested YOLO11 architectural modifications tailored for agricultural environments.
                <br />2. Demonstrated that C2PSS + SODL + DySample + SPPFELAN achieved the best trade-off.
                <br />3. Highlighted challenges in dataset quality, preprocessing, and generalization.
              </p>
              <h4 className="mt-4 text-lg font-800 capitalize text-dark/75 dark:text-light/75">
                Future Work 
              </h4>
              <p className="my-4 text-justify">
                1. Improve dataset annotation quality and add more ripeness variations.
                <br />
                2. Use letterboxing/padding instead of forced resizing to reduce object distortion.
                <br />
                3. Explore lightweight backbones (MobileNet, GhostNet) to recover real-time inference.
                <br />
                4. Extend model to multi-class detection for distinguishing different citrus varieties.
                <br />
                5. Integrate with edge devices for real-time deployment in smart farming systems.
              </p>

              <div className="mt-2 flex items-center grid-cols-8 gap-4 sm:gap-8">
                <Link
                  className="rounded-lg
             bg-dark p-2 px-6 text-lg font-semibold
             sm:px-4 sm:text-base rounded-lg border-2 border-solid bg-dark
            capitalize text-light hover:border-dark hover:bg-transparent hover:text-dark 
            dark:bg-light dark:text-dark dark:hover:border-light dark:hover:bg-dark dark:hover:text-light
            md:p-2 md:px-4 md:text-base"
                  aria-label="Visit Theme Demo"
                  href="https://yolo11-optimization.streamlit.app/"
                  target={"_blank"}
                >
                  Visit Demo
                </Link>
                <Link
                  href="https://github.com/annisaadg/ape_streamlit"
                  target={"_blank"}
                  className="w-10"
                  aria-label="github link"
                >
                  <GithubIcon />
                </Link>
              </div>
            </div>
            <div
              className="relative col-span-4 h-max rounded-2xl border-2 border-solid border-dark 
            bg-light p-8 dark:border-light dark:bg-dark
            xl:col-span-4 md:col-span-8 md:order-1
            "
            >
              <div
                className="absolute  top-0 -right-3 -z-10 h-[103%] w-[102%]  rounded-[2rem] rounded-br-3xl 
                bg-dark
        dark:bg-light  "
              />
              <Image
                className="h-auto w-full rounded-2xl"
                src={proj1}
                alt="Clay Gatsby Theme"
                sizes="(max-width: 768px) 100vw,
              (max-width: 1200px) 50vw,
              33vw"
                priority
              />
            </div>
          </div>
        </Layout>
      </main>
    </>
  );
}
