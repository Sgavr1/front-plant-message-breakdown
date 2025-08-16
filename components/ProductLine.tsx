"use client";

interface  ProductLineData {
    id: number;
    name: string;
}

interface ProductLineProps {
    productLine: ProductLineData;
}

export default function ProductLine({ productLine }: ProductLineProps) {
    return (
        <div className="product-line">
            <h2>Product Line Details</h2>
            <p>ID: {productLine.id}</p>
            <p>Name: {productLine.name}</p>
        </div>
    );
}