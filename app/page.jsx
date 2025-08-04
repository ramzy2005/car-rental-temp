"use client";

import { motion } from "framer-motion";
import Action from "@/components/Action";
import Brand from "@/components/Brand";
import Exprole from "@/components/Exprole";


import Act from "@/components/Act";
import Hero from "@/components/Hero";

export default function Home() {
  

  return (
    <motion.div
      className="h-auto mt-3 md:mt-0 md:p-6"
      initial={{ opacity: 0, y: 100 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1, ease: "easeOut" }}
    >
     {/* Hero Section */}
      <div className="flex justify-center items-center">
      <Hero /> 
      </div>   
      {/* Brand Section */}
      <div className=" flex flex-col items-center justify-center mt-10">
        <Brand />
      </div>

      {/* Action Section */}
      <div className="mt-16">
        <Action />
      </div>

      {/* Exprole Section */}
      <div className="">
        <Exprole />
      </div>

      {/* Act Section */}
      <div>
        <motion.div
          className="flex  justify-center  mt-16 "
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.9, ease: "linear" }}
        >
          <Act />
        </motion.div>
      </div>
    </motion.div>
  );
}
