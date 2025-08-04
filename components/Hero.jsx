"use Client"

import { useState } from "react";
import { LoaderCircle } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

import React from 'react'

function Hero() {

    const [rentLoading, setRentLoading] = useState(false);
    
      const handleRentNow = (e) => {
        e.preventDefault();
        setRentLoading(true);
        setTimeout(() => {
          
          window.location.href = "/Explore"; 
        }, 1000);
      };
  return (
    <div>
        
      <Card className="p-6 bg-gray-200 w-full h-auto flex flex-col md:flex-row items-center">
        {/* Description Section */}
        <div id="hero-description" className="md:max-w-[60%] mr-10 mb-20 md:mb-0">
          <h1 className="text-3xl lg:text-5xl font-semibold leading-tight md:text-3xl">
            DriveEase Car Rentals <br /> Freedom on Four Wheels
          </h1>
          <p className="text-gray-700 mt-4 lg:text-lg md:text-base">
            Easy, affordable rentals for every trip. Whether it's a quick drive or a weekend getaway,
            we've got the perfect car for you.
          </p>

          <div className="flex items-center mt-6">
            <Button
              className="bg-white cursor-pointer text-gray-800 rounded-2xl px-8 py-4 pr-12 border border-gray-300 hover:bg-accent flex items-center gap-2"
              onClick={handleRentNow}
              disabled={rentLoading}
            >
              {rentLoading ? (
                <>
                  <LoaderCircle className="animate-spin w-5 h-5" />
                  Now ..
                </>
              ) : (
                "Rent Now"
              )}
            </Button>
            {!rentLoading && (
              <img src="/arrow-btn.svg" alt="Arrow" className="w-5 h-5 ml-[-2rem] mt-1" />
            )}
          </div>
        </div>

        {/* Image Section */}
        <div className="lg:w-[60%] md:w-full relative">
          <img src="/car-hero.png" alt="Car Image" className="w-full object-contain" />
        </div>
      </Card>
    </div>
  )
}

export default Hero