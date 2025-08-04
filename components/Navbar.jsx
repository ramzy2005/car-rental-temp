"use client";
import { useContext, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Button } from "./ui/button";
import { Card } from "./ui/card";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import {
  AlertDialog,
  AlertDialogContent,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogAction,
} from "@/components/ui/alert-dialog";

import { CartContext } from "@/components/ContextProvider";

export default function Navbar() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const { cart, dispatch, isCartOpen, setIsCartOpen } = useContext(CartContext);

  const [showSuccess, setShowSuccess] = useState(false);

  return (
    <div className="px-2 lg:px-12 sticky top-2 z-50">
      <Card className="px-10 md:p-4 md:px-40 flex flex-row items-center justify-between w-full border-0 shadow-none bg-backdrop-blur bg-white/80 backdrop-blur-md rounded-4xl">
        {/* Left: Back Arrow + Logo */}
        <div className="flex flex-row items-center gap-2">
          {!isHome && (
            <Link href="/" className="relative right-32">
              <img src="/left.svg" alt="Back to Home" className="size-10 cursor-pointer opacity-60 hover:opacity-90 transition duration-200 ease-in-out" />
            </Link>
          )}
          <Link href="/">
            <div className="cursor-pointer transition duration-200 ease-in-out hover:opacity-80">
              <span className="text-xl md:text-3xl text-gray-800 font-bold">C</span>
              <span className="text-xl md:text-3xl text-gray-400 font-bold">r.</span>
            </div>
          </Link>
        </div>

        {/* Center: Explore Link */}
        <div>
          <Link href="/Explore">
            <Button className="text-[#546646] cursor-pointer font-semibold opacity-75" variant="link">
              Explore More Cars
            </Button>
          </Link>
        </div>

        {/* Right: Cart */}
        <div className="flex gap-8 items-center">
          <Sheet open={isCartOpen} onOpenChange={setIsCartOpen}>
            <SheetTrigger asChild>
              <div className="flex flex-col items-center gap-1 transition duration-200 ease-in-out hover:opacity-80 cursor-pointer">
                <img src="/cart.svg" alt="cart" className="w-5 h-5 sm:w-6 sm:h-6" />
                <span className="text-xs text-gray-700 hidden md:block">
                  Cart {cart.length}
                </span>
              </div>
            </SheetTrigger>

            <SheetContent
              side="right"
              className="w-screen max-w-full sm:w-[75vw] sm:max-w-[600px] h-screen pt-5 md:pt-0 overflow-y-auto"
            >
              <SheetHeader>
                <SheetTitle>Your Cart</SheetTitle>
                <SheetDescription>
                  {cart.length === 0 ? "Your cart is empty." : `You have ${cart.length} item(s) in your cart`}
                </SheetDescription>
              </SheetHeader>

              <div className="py-4 px-4 space-y-4">
                {cart.length === 0 ? (
                  <p className="text-center text-gray-500 py-8">Your cart is empty</p>
                ) : (
                  cart.map((item) => (
                    <div key={item.cartItemId} className="flex gap-4 items-center border-b pb-4">
                      <img
                        src={item.image}
                        alt={item.brand}
                        className="w-20 h-20 object-cover rounded-md"
                      />
                      <div className="flex flex-col flex-1">
                        <h3 className="font-semibold text-sm">{item.brand}</h3>
                        <div className="flex items-center gap-2 mt-1">
                          <Button
                            onClick={() => dispatch({ type: "Decrease", cartItemId: item.cartItemId })}
                            className="w-6 h-6 text-xs bg-gray-200 hover:bg-gray-300 text-gray-800"
                          >
                            -
                          </Button>
                          <span className="text-sm text-gray-500 w-8 text-center">{item.quantity}</span>
                          <Button
                            onClick={() => dispatch({ type: "Increase", cartItemId: item.cartItemId })}
                            className="w-6 h-6 text-xs bg-gray-200 hover:bg-gray-300 text-gray-800"
                          >
                            +
                          </Button>
                        </div>
                        <p className="text-sm font-medium text-gray-800 mt-1">
                          ${(item.price * item.quantity).toFixed(2)}
                        </p>
                      </div>
                      <Button
                        variant="outline"
                        onClick={() => dispatch({ type: "Remove", cartItemId: item.cartItemId })}
                        className="text-xs border-red-200 hover:bg-red-100 cursor-pointer"
                      >
                        Remove
                      </Button>
                    </div>
                  ))
                )}
              </div>

              {cart.length > 0 && (
                <SheetFooter className="mt-4">
                  <div className="w-full">
                    <div className="flex justify-between items-center mb-4">
                      <span className="font-semibold">Total:</span>
                      <span className="font-bold">
                        ${cart.reduce((total, item) => total + item.price * item.quantity, 0).toFixed(2)}
                      </span>
                    </div>
                    <Button
                      onClick={() => {
                        dispatch({ type: "Clear" });
                        setIsCartOpen(false);
                        setTimeout(() => setShowSuccess(true), 300);
                      }}
                      className="w-full hover:opacity-80 cursor-pointer"
                    >
                      Checkout & Place Order
                    </Button>
                    <Button
                      onClick={() => dispatch({ type: "Clear" })}
                      className="w-full bg-red-400 hover:bg-red-500 cursor-pointer mt-2"
                    >
                      Clear Cart
                    </Button>
                  </div>
                </SheetFooter>
              )}
            </SheetContent>
          </Sheet>
        </div>
      </Card>

      {/* ✅ Success AlertDialog */}
      <AlertDialog open={showSuccess} onOpenChange={setShowSuccess}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Order placed successfully!</AlertDialogTitle>
            <AlertDialogDescription>
              Thank you for your purchase. Please come pick up your car at our HQ.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogAction onClick={() => setShowSuccess(false)}>OK</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
