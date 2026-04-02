import { auth } from "@/auth";
import ProductCardComponent from "@/components/ProductCardComponent";
import { getAllProductService } from "@/service/product.service";
import React from "react";
import { redirect } from "next/navigation";

const fallbackProducts = [
    {
        id: "1",
        name: "Smart Watch",
        price: 129,
        description: "lorem ipsum dolor sit amet, consectetur adipiscing elit.",
        imageUrl: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?q=80&w=1200&auto=format&fit=crop",
    },
    {
        id: "2",
        name: "Headphone",
        price: 249,
        description: "lrem ipsum dolor sit amet, consectetur adipiscing elit.",
        imageUrl: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=1200&auto=format&fit=crop",
    },
    {
        id: "3",
        name: "Headphone",
        price: 89,
        description: "lorem ipsum dolor sit amet, consectetur adipiscing elit.",
        imageUrl: "https://plus.unsplash.com/premium_photo-1679913792906-13ccc5c84d44?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    },
];

export default async function page() {
    const session = await auth();

    if (!session?.user?.token || session?.user?.error) {
        redirect("/login");
    }

    let products = [];
    try {
        products = await getAllProductService();
    } catch (error) {
        if (error instanceof Error && error.message === "UNAUTHORIZED") {
            redirect("/login");
        }
        throw error;
    }

    const productList = Array.isArray(products) ? products : [];
    const displayProducts = productList.length > 0 ? productList : fallbackProducts;
    console.log("this is session in products page :", session);
    return (
        <div className="min-h-screen w-full bg-white flex items-start justify-center gap-10 py-10">
            {displayProducts.map((product) => (
                <ProductCardComponent key={product.id} product={product} />
            ))}
        </div>
    );
}
