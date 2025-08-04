"use client"

import { Toaster } from "@/components/ui/sonner"
import { toast } from "sonner";

import React, { useContext } from "react";
import { CartContext } from "@/components/ContextProvider";


import { useState } from "react";
import {
  Dialog,
  DialogTrigger,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";

function Carcard({ id, brand, image, price, oldPrice, rating, badge, isFavorite , product }) {
  const [quantity, setQuantity] = useState(1);
  const [isDialogOpen, setIsDialogOpen] = useState(false);

const cleanPrice =
  typeof price === "string"
    ? Number(price.replace(/[^0-9.]/g, ""))
    : Number(price);

const total = cleanPrice * Number(quantity);

  const handleDecrease = () => setQuantity((q) => Math.max(1, q - 1));
  const handleIncrease = () => setQuantity((q) => q + 1);


const { dispatch, setIsCartOpen } = useContext(CartContext);
  return (
    <div className="flex flex-col w-full max-w-xs">
      {/* Image Section */}
      <div className="h-[220px] w-[300px] bg-gray-200 rounded-lg relative overflow-hidden group">
        <img
          src={image}
          alt={`${brand} car`}
          className="w-full h-full object-cover rounded-lg transition-transform duration-300 ease-in-out group-hover:scale-105"
        />
        <div className="absolute top-3 left-2 flex justify-between w-[90%]">
          {isFavorite && (
            <img
              src="/fav.svg"
              alt="Favorite"
              className="size-6 bg-white rounded-full p-1 shadow-md transition duration-200 hover:scale-110"
            />
          )}
          {badge && <Badge>{badge}</Badge>}
        </div>
      </div>

      {/* Info Section */}
      <div>
        <div className="flex flex-row justify-between mt-3 px-2">
          <Label>{brand}</Label>
          <div className="flex flex-row items-center gap-1">
            <img src="/star.svg" alt="Rating" className="size-4" />
            <Label>{rating}</Label>
          </div>
        </div>

        <div className="flex flex-row mt-1 px-2 justify-between items-center">
          <h2 className="text-lg font-semibold">${price}</h2>
          {oldPrice && (
            <h2 className="text-gray-500 text-lg line-through">
              ${oldPrice} <span className="text-xs font-normal">for 30 w</span>
            </h2>
          )}
        </div>
      </div>

      <div className="mt-3  flex flex-col gap-2 px-2">
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen} className="">
          <DialogTrigger asChild>
            <Button variant="default" className=" w-full cursor-pointer transition" onClick={() => setIsDialogOpen(true)}>
              Check details
            </Button>
          </DialogTrigger>

          <DialogContent className="w-full max-w-[90vw] sm:max-w-md p-4">
  <DialogHeader>
    <DialogTitle className="text-base sm:text-lg">{brand} Car Details</DialogTitle>
  </DialogHeader>

  <div className="mt-4 space-y-4 text-sm sm:text-base">
    <img
      src={image}
      alt={brand}
      className="w-full max-h-[200px] sm:max-h-[250px] object-cover rounded-md"
    />

    <div className="flex justify-between text-sm">
      <span className="font-medium">Price per unit:</span>
      <span>${price}</span>
    </div>

    <div className="flex flex-col sm:flex-row items-center justify-between gap-2">
      <span className="font-medium">Quantity:</span>
      <div className="flex items-center gap-2">
        <Button variant="outline" className="cursor-pointer" onClick={handleDecrease}>−</Button>
        <span className="text-md">{quantity}</span>
        <Button variant="outline" className="cursor-pointer" onClick={handleIncrease}>+</Button>
      </div>
    </div>

    <div className="flex justify-between opacity-80">
      <span className="text-lg font-semibold">Total:</span>
      <span className="text-xl font-bold">${total}</span>
    </div>

    <div className="flex flex-col sm:flex-row gap-2 mt-4">
      <Button
        className="w-full flex items-center cursor-pointer justify-center gap-2"
        variant="outline"
        onClick={() => {
          dispatch({
            type: "Add",
            product: {
              id,
              brand,
              image,
              price: cleanPrice,
              quantity,
              total: cleanPrice * quantity,
            },
          });
          setIsDialogOpen(false);
          
          toast.success(`${brand} added to cart`, {
            description: `Quantity: ${quantity} — Total: $${(cleanPrice * quantity).toFixed(2)}`,
            position: "bottom-left",
            action: {
              label: "Undo",
              onClick: () => dispatch({ type: "Remove", cartItemId: Date.now() + Math.random() }),
            },
          });
        }}
      >
        <img src="/cart.svg" alt="Cart" className="w-5 h-5" />
        Go to Cart
      </Button>
    </div>
  </div>
</DialogContent>

        </Dialog>

        
      </div>
    </div>
  );
}

export default Carcard;
