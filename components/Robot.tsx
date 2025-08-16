"use client";

interface RobotData{
    id: number;
    name: string;
    status: string;
}

interface RobotProps {
    robot: RobotData;
}

export default function Robot({ robot }: RobotProps) {
    return (
        <div className="robot">
            <h2>Robot Details</h2>
        </div>
    );
}