import { auth } from "@/auth";
import headerToken from "@/lib/headerToken";

export async function getAllProductService() {
    const session = await auth();
    const headers = await headerToken();
    const res = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL}/products`, {
        headers,
    });

    if (res.status === 401 || res.status === 403) {
        throw new Error("UNAUTHORIZED");
    }

    if (!res.ok) {
        throw new Error("FAILED_TO_FETCH_PRODUCTS");
    }

    const products = await res.json();

    if (Array.isArray(products)) {
        return products;
    }

    if (Array.isArray(products?.data)) {
        return products.data;
    }

    if (Array.isArray(products?.payload)) {
        return products.payload;
    }

    return [];
}
