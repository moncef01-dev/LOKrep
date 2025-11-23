import Link from "next/link";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Car, Fuel, Gauge } from "lucide-react";

interface CarProps {
    id: string;
    brand: string;
    model: string;
    pricePerDay: number;
    imageUrl: string;
    fuelType: string;
    transmission: string;
    available: boolean;
}

export default function CarCard({ car }: { car: CarProps }) {
    return (
        <Card className="overflow-hidden hover:shadow-lg transition-shadow duration-300">
            <div className="relative h-48 w-full">
                <img
                    src={car.imageUrl || "/placeholder-car.jpg"}
                    alt={`${car.brand} ${car.model}`}
                    className="object-cover w-full h-full"
                />
                <Badge
                    className={`absolute top-2 right-2 ${car.available ? "bg-green-500" : "bg-red-500"
                        }`}
                >
                    {car.available ? "Available" : "Booked"}
                </Badge>
            </div>
            <CardHeader>
                <CardTitle className="flex justify-between items-center">
                    <span>{car.brand} {car.model}</span>
                    <span className="text-lg font-bold text-blue-600">${car.pricePerDay}/day</span>
                </CardTitle>
            </CardHeader>
            <CardContent>
                <div className="flex justify-between text-sm text-gray-500">
                    <div className="flex items-center">
                        <Car className="w-4 h-4 mr-1" />
                        {car.transmission}
                    </div>
                    <div className="flex items-center">
                        <Fuel className="w-4 h-4 mr-1" />
                        {car.fuelType}
                    </div>
                </div>
            </CardContent>
            <CardFooter>
                <Link href={`/cars/${car.id}`} className="w-full">
                    <Button className="w-full">View Details</Button>
                </Link>
            </CardFooter>
        </Card>
    );
}
