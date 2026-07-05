// app/shop/ssg/page.tsx
import { ProductCard, type Product } from '@/components/ProductCard'
import {API_URL} from "@/constants/constants";


export default async function ShopSSGPage() {
    const response = await fetch(API_URL)
    const products = (await response.json()) as Product[]

    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 mt-4">
            {products.map(product => (
                <ProductCard
                    key={product.id}
                    {...product}
                />
            ))}
        </div>
    )
}