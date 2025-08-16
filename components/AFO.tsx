"use client";

interface AFOData{
    id: number;
    name: string;
}

interface AFOProps {
    afo: AFOData;
}

export default function AFO({ afo }: AFOProps) {
    return (
        <div className="afo">
            <h2>AFO Details</h2>
            <p>ID: {afo.id}</p>
            <p>Name: {afo.name}</p>
        </div>
    );
}