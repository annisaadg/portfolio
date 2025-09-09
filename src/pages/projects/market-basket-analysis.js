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

import proj2 from "/public/images/projects/mba.png";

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
            text="Market Basket Analysis"
            className="mb-16 !text-8xl !leading-tight lg:!text-7xl sm:!text-6xl xs:!text-4xl sm:mb-8"
          />

          <div className="grid w-full grid-cols-8 gap-16 sm:gap-8">
            <div
              className="col-span-4 flex flex-col items-start justify-start xl:col-span-4 md:order-2 
            md:col-span-8"
            >
              <h2 className="mb-4 text-2xl font-bold capitalize text-dark/75 dark:text-light/75">
                🛒 Market Basket Analysis – Data Science Project
              </h2>
              <h3 className="mb-4 text-lg font-bold  text-lightGreen dark:text-primaryDark">
                Python | Pandas | NumPy | MLxtend | Streamlit
              </h3>
              <div classNname="w-full border-2 border-solid border-light bg-light"></div>
              <h4 className="mt-4 text-lg font-800 capitalize text-dark/75 dark:text-light/75">
                📌 Project Overview
              </h4>
              <p className="text-justify">
                <br />
                This project applies Market Basket Analysis (MBA) using Data Mining techniques to uncover hidden patterns in retail transactions. The main goal was to identify product associations, optimize store layouts, and generate data-driven product recommendations, including cross-selling, bundling, and stock optimization.
                <br /><br />
                By implementing Apriori and FP-Growth algorithms, customer purchasing behavior was analyzed to support business decision-making in the retail sector.
              </p>
              <h4 className="mt-4 text-lg font-800 capitalize text-dark/75 dark:text-light/75">
                🎯 Objectives
              </h4>
              <p className="my-4 text-justify">
                1. Identify customer purchasing patterns from retail transaction data.
                <br />2. Generate frequent itemsets and association rules to understand product correlations.
                <br />3. Provide actionable insights for: Product bundling recommendations, Store layout optimization, Inventory management, Targeted marketing strategies
              </p>
              <h4 className="mt-4 text-lg font-800 capitalize text-dark/75 dark:text-light/75">
                🛠️ Tools & Technologies
              </h4>
              <p className="my-4 text-justify">
                <strong>Programming Language:</strong> Python (v3.11) <br />
                <strong>IDE:</strong> Visual Studio Code, Google Colab <br />
                <strong>Data Processing:</strong> NumPy, Pandas <br />
                <strong>Visualization:</strong> Matplotlib, Seaborn <br />
                <strong>Association Rule Mining:</strong> MLxtend (Apriori, Association Rules), FP-Growth <br />
                <strong>Data Handling:</strong> Microsoft Excel
              </p>

              <h4 className="mt-4 text-lg font-800 capitalize text-dark/75 dark:text-light/75">
                📊 Data Description
              </h4>
              <p className="my-4 text-justify">
                The dataset contains retail transaction history from Dec 2010 – Dec 2011, including:
                <br /><br />
                <strong>Transaction ID:</strong> Unique identifier for each transaction <br />
                <strong>Item Name:</strong> Products purchased <br />
                <strong>Quantity:</strong> Number of items purchased per transaction <br />
                <strong>Purchase Date:</strong> Transaction timestamp
              </p>

              <h4 className="mt-4 text-lg font-800 capitalize text-dark/75 dark:text-light/75">
                🔍 Methodology
              </h4>
              <p className="my-4 text-justify">
                Data Science Workflow:
                <br /><br />
                1. <strong>Data Collection:</strong> Retail invoice dataset sourced from open data. <br />
                2. <strong>Data Cleaning:</strong> Handling missing values, duplicates, and irrelevant fields. <br />
                3. <strong>Data Transformation:</strong> Converting transactions into one-hot encoded format. <br />
                4. <strong>Frequent Itemset Mining:</strong> Using Apriori and FP-Growth to extract frequent itemsets. <br />
                5. <strong>Association Rule Mining:</strong> Generating rules based on Support, Confidence, and Lift. <br />
                6. <strong>Visualization & Insights:</strong> Heatmaps, bar plots, and network graphs for interpretation. <br />
                7. <strong>Recommendation System:</strong> Suggesting bundled products and stock adjustments.
              </p>

              <h4 className="mt-4 text-lg font-800 capitalize text-dark/75 dark:text-light/75">
                📈 Results & Findings
              </h4>
              <p className="my-4 text-justify">
                Frequent Itemsets were identified (e.g., bread + milk, eggs + butter). <br />
                Association Rules revealed customer buying patterns, such as: <br />
                "If a customer buys bread, they are 72% likely to buy butter as well."
                <br /><br />
                <strong>Apriori vs FP-Growth Performance:</strong>
                <br />
                Apriori: Higher runtime, suitable for small-medium datasets. <br />
                FP-Growth: Lower runtime, suitable for large-scale datasets and complex datasets.
              </p>

              <h4 className="mt-4 text-lg font-800 capitalize text-dark/75 dark:text-light/75">
                💡 Business Recommendations
              </h4>
              <p className="my-4 text-justify">
                - <strong>Product Bundling:</strong> Offer combined discounts on frequently co-purchased items. <br />
                - <strong>Store Layout Optimization:</strong> Place correlated products closer together to encourage impulse buying. <br />
                - <strong>Inventory Efficiency:</strong> Maintain higher stock for top frequent itemsets.
              </p>

              <h4 className="mt-4 text-lg font-800 capitalize text-dark/75 dark:text-light/75">
                ✨ Key Takeaways
              </h4>
              <p className="my-4 text-justify">
                1. Market Basket Analysis transforms raw retail transaction data into actionable business intelligence. <br />
                2. Apriori and FP-Growth are effective for different dataset scales. <br />
                3. Proper data preprocessing and cleaning are crucial for accurate results. <br />
                4. MBA can directly influence cross-selling strategies, inventory management, and store layout design, demonstrating the power of Data Science in retail business growth.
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
                  href="#"
                  target={"_blank"}
                >
                  Visit Demo
                </Link>
                <Link
                  href="https://github.com/annisaadg/MarketBasketAnalysis"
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
                src={proj2}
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
