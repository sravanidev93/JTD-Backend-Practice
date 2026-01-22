import React from "react";
import { ProductsResponse } from "../../../../Ecommerce-App/src/types";
import { useLoaderData } from "react-router-dom";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { convertToRupee } from "@/lib/utils";
import { Badge } from "@/components/ui/badge"
import { formatPercentage } from "@/lib/utils";
export function loader() {
  return fetch("https://dummyjson.com/products").then((res) => res.json());
}

export default function Dashboard() {
  const { products } = useLoaderData() as ProductsResponse;
  console.log(products);

  return (
    <section className="px-4" >
      <h1>Dashboard</h1>
      <section className="grid grid-cols-[repeat(auto-fit,minmax(300px,1fr))] gap-4" >
        {products.map(({ id, thumbnail, title, description, price, discountPercentage }) => {
          return (
            <Card key={id} className="flex flex-col" >
              <CardHeader>
                <img className="object-contain aspect-square" src={thumbnail} alt={title} />
              </CardHeader>
              <CardContent>
                <article className="flex items-center gap-2">
                  <p className="relative">
                    <span className="absolute"></span>
                    <span>{convertToRupee(price)}</span>
                  </p>
                  {(discountPercentage > 1) ? <Badge className="text-green-500" variant="outline">{formatPercentage(discountPercentage)}% off</Badge>
                    : null}



                </article>
                <CardTitle className="line-clamp-1">{title}</CardTitle>
                <CardDescription className="line-clamp-2">{description}</CardDescription>
              </CardContent>
              <CardFooter>
                <Button className="w-full">Add To Cart</Button>
              </CardFooter>
            </Card>

          );
        })}
      </section>
    </section>
  );
}