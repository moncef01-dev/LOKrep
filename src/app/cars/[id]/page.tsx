import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import { Car, Fuel, Gauge, MapPin, Phone, MessageCircle } from "lucide-react";
import BookingModal from "@/components/BookingModal";

// Mock data
const CAR_DATA = {
    id: "1",
    brand: "Toyota",
    model: "Yaris",
    year: 2023,
    pricePerDay: 4000,
    images: [
        "https://images.unsplash.com/photo-1590362891991-f776e747a588?q=80&w=2069&auto=format&fit=crop",
        "https://images.unsplash.com/photo-1583267746897-2cf415887172?q=80&w=2070&auto=format&fit=crop",
        "https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?q=80&w=2070&auto=format&fit=crop",
    ],
    fuelType: "Petrol",
    transmission: "Automatic",
    kilometrage: "25,000 km",
    location: "Algiers",
    agencyName: "Best Cars DZ",
    available: true,
    description: "A compact and reliable city car, perfect for navigating the streets of Algiers. Fuel efficient and easy to park.",
};

export default function CarDetailsPage({ params }: { params: { id: string } }) {
    // In a real app, fetch data based on params.id

    return (
        <div className="min-h-screen bg-gray-50 py-12">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                    {/* Left Column: Images */}
                    <div>
                        <Carousel className="w-full">
                            <CarouselContent>
                                {CAR_DATA.images.map((img, index) => (
                                    <CarouselItem key={index}>
                                        <div className="p-1">
                                            <Card>
                                                <CardContent className="flex aspect-video items-center justify-center p-0 overflow-hidden rounded-lg">
                                                    <img src={img} alt={`Car view ${index + 1}`} className="w-full h-full object-cover" />
                                                </CardContent>
                                            </Card>
                                        </div>
                                    </CarouselItem>
                                ))}
                            </CarouselContent>
                            <CarouselPrevious />
                            <CarouselNext />
                        </Carousel>
                    </div>

                    {/* Right Column: Details */}
                    <div className="space-y-8">
                        <div>
                            <div className="flex justify-between items-start">
                                <div>
                                    <h1 className="text-3xl font-bold text-gray-900">{CAR_DATA.brand} {CAR_DATA.model}</h1>
                                    <p className="text-gray-500 text-lg">{CAR_DATA.year} • {CAR_DATA.agencyName}</p>
                                </div>
                                <div className="text-right">
                                    <p className="text-3xl font-bold text-blue-600">${CAR_DATA.pricePerDay}<span className="text-sm text-gray-500 font-normal">/day</span></p>
                                    <Badge className={`mt-2 ${CAR_DATA.available ? "bg-green-500" : "bg-red-500"}`}>
                                        {CAR_DATA.available ? "Available" : "Unavailable"}
                                    </Badge>
                                </div>
                            </div>
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            <div className="flex items-center p-4 bg-white rounded-lg shadow-sm">
                                <Car className="w-6 h-6 text-blue-500 mr-3" />
                                <div>
                                    <p className="text-sm text-gray-500">Transmission</p>
                                    <p className="font-semibold">{CAR_DATA.transmission}</p>
                                </div>
                            </div>
                            <div className="flex items-center p-4 bg-white rounded-lg shadow-sm">
                                <Fuel className="w-6 h-6 text-blue-500 mr-3" />
                                <div>
                                    <p className="text-sm text-gray-500">Fuel Type</p>
                                    <p className="font-semibold">{CAR_DATA.fuelType}</p>
                                </div>
                            </div>
                            <div className="flex items-center p-4 bg-white rounded-lg shadow-sm">
                                <Gauge className="w-6 h-6 text-blue-500 mr-3" />
                                <div>
                                    <p className="text-sm text-gray-500">Kilometrage</p>
                                    <p className="font-semibold">{CAR_DATA.kilometrage}</p>
                                </div>
                            </div>
                            <div className="flex items-center p-4 bg-white rounded-lg shadow-sm">
                                <MapPin className="w-6 h-6 text-blue-500 mr-3" />
                                <div>
                                    <p className="text-sm text-gray-500">Location</p>
                                    <p className="font-semibold">{CAR_DATA.location}</p>
                                </div>
                            </div>
                        </div>

                        <div className="bg-white p-6 rounded-lg shadow-sm">
                            <h3 className="text-lg font-semibold mb-2">Description</h3>
                            <p className="text-gray-600">{CAR_DATA.description}</p>
                        </div>

                        <div className="flex flex-col sm:flex-row gap-4">
                            <BookingModal carId={CAR_DATA.id} carModel={`${CAR_DATA.brand} ${CAR_DATA.model}`} />
                            <Button variant="outline" className="flex-1">
                                <Phone className="w-4 h-4 mr-2" />
                                Call Agency
                            </Button>
                            <Button variant="outline" className="flex-1 border-green-500 text-green-600 hover:bg-green-50">
                                <MessageCircle className="w-4 h-4 mr-2" />
                                WhatsApp
                            </Button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
