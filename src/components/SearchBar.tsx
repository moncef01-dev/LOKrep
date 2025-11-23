"use client";

import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Search } from "lucide-react";

export default function SearchBar() {
    return (
        <div className="bg-white p-4 rounded-lg shadow-md flex flex-col md:flex-row gap-4 items-center">
            <div className="flex-1 w-full">
                <Input placeholder="Search by brand or model..." className="w-full" />
            </div>
            <div className="w-full md:w-48">
                <Select>
                    <SelectTrigger>
                        <SelectValue placeholder="Wilaya" />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="algiers">Algiers</SelectItem>
                        <SelectItem value="oran">Oran</SelectItem>
                        <SelectItem value="constantine">Constantine</SelectItem>
                    </SelectContent>
                </Select>
            </div>
            <div className="w-full md:w-48">
                <Select>
                    <SelectTrigger>
                        <SelectValue placeholder="Price Range" />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="low">Low to High</SelectItem>
                        <SelectItem value="high">High to Low</SelectItem>
                    </SelectContent>
                </Select>
            </div>
            <Button className="w-full md:w-auto">
                <Search className="w-4 h-4 mr-2" />
                Search
            </Button>
        </div>
    );
}
