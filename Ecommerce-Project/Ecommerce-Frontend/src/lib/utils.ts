import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function convertToRupee(price:number){
  const amount=(price)*85;
  return new Intl.NumberFormat("en-IN",{
    style:"currency",
    currency:"INR",
  }).format(amount);
}

export function formatPercentage(percentage:number){
  return Math.round(percentage);
}