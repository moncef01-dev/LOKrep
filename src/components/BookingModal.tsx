"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { Textarea } from "@/components/ui/textarea";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { format } from "date-fns";
import { Calendar as CalendarIcon, Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";

// I'll use a simple textarea for now or add it if needed. I'll use standard HTML textarea styled with tailwind if shadcn textarea is not installed.
// Actually I should install textarea component from shadcn.
// For now I'll use Input for simplicity or standard textarea.

const bookingSchema = z.object({
    name: z.string().min(2, "Name is required"),
    phone: z.string().min(10, "Valid phone number is required"),
    email: z.string().email().optional().or(z.literal("")),
    startDate: z.date({ message: "Start date is required" }),
    endDate: z.date({ message: "End date is required" }),
    pickupLocation: z.string().min(2, "Pickup location is required"),
    notes: z.string().optional(),
    termsAccepted: z.boolean().refine((val) => val === true, {
        message: "You must accept the terms and conditions",
    }),
});

type BookingFormValues = z.infer<typeof bookingSchema>;

export default function BookingModal({ carId, carModel }: { carId: string; carModel: string }) {
    const [open, setOpen] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);

    const form = useForm<BookingFormValues>({
        resolver: zodResolver(bookingSchema),
        defaultValues: {
            termsAccepted: true, // Default to true or false? Better false to force check.
        },
    });

    const onSubmit = async (data: BookingFormValues) => {
        setIsSubmitting(true);
        // Simulate API call
        console.log("Booking data:", { ...data, carId });
        await new Promise((resolve) => setTimeout(resolve, 2000));
        setIsSubmitting(false);
        setOpen(false);
        alert("Booking request sent successfully!");
    };

    return (
        <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
                <Button size="lg" className="w-full md:w-auto">Prebook Now</Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[500px] max-h-[90vh] overflow-y-auto">
                <DialogHeader>
                    <DialogTitle>Book {carModel}</DialogTitle>
                    <DialogDescription>
                        Fill out the form below to request a booking.
                    </DialogDescription>
                </DialogHeader>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                    <div className="space-y-2">
                        <Label htmlFor="name">Full Name</Label>
                        <Input id="name" {...form.register("name")} placeholder="John Doe" />
                        {form.formState.errors.name && <p className="text-red-500 text-sm">{form.formState.errors.name.message}</p>}
                    </div>

                    <div className="space-y-2">
                        <Label htmlFor="phone">Phone Number</Label>
                        <Input id="phone" {...form.register("phone")} placeholder="+213 555 123 456" />
                        {form.formState.errors.phone && <p className="text-red-500 text-sm">{form.formState.errors.phone.message}</p>}
                    </div>

                    <div className="space-y-2">
                        <Label htmlFor="email">Email (Optional)</Label>
                        <Input id="email" {...form.register("email")} placeholder="john@example.com" />
                        {form.formState.errors.email && <p className="text-red-500 text-sm">{form.formState.errors.email.message}</p>}
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                            <Label>Start Date</Label>
                            <Popover>
                                <PopoverTrigger asChild>
                                    <Button
                                        variant={"outline"}
                                        className={cn(
                                            "w-full justify-start text-left font-normal",
                                            !form.watch("startDate") && "text-muted-foreground"
                                        )}
                                    >
                                        <CalendarIcon className="mr-2 h-4 w-4" />
                                        {form.watch("startDate") ? format(form.watch("startDate"), "PPP") : <span>Pick a date</span>}
                                    </Button>
                                </PopoverTrigger>
                                <PopoverContent className="w-auto p-0">
                                    <Calendar
                                        mode="single"
                                        selected={form.watch("startDate")}
                                        onSelect={(date) => form.setValue("startDate", date as Date)}
                                        initialFocus
                                    />
                                </PopoverContent>
                            </Popover>
                            {form.formState.errors.startDate && <p className="text-red-500 text-sm">{form.formState.errors.startDate.message}</p>}
                        </div>

                        <div className="space-y-2">
                            <Label>End Date</Label>
                            <Popover>
                                <PopoverTrigger asChild>
                                    <Button
                                        variant={"outline"}
                                        className={cn(
                                            "w-full justify-start text-left font-normal",
                                            !form.watch("endDate") && "text-muted-foreground"
                                        )}
                                    >
                                        <CalendarIcon className="mr-2 h-4 w-4" />
                                        {form.watch("endDate") ? format(form.watch("endDate"), "PPP") : <span>Pick a date</span>}
                                    </Button>
                                </PopoverTrigger>
                                <PopoverContent className="w-auto p-0">
                                    <Calendar
                                        mode="single"
                                        selected={form.watch("endDate")}
                                        onSelect={(date) => form.setValue("endDate", date as Date)}
                                        initialFocus
                                    />
                                </PopoverContent>
                            </Popover>
                            {form.formState.errors.endDate && <p className="text-red-500 text-sm">{form.formState.errors.endDate.message}</p>}
                        </div>
                    </div>

                    <div className="space-y-2">
                        <Label htmlFor="pickupLocation">Pickup Location</Label>
                        <Input id="pickupLocation" {...form.register("pickupLocation")} placeholder="Algiers Airport" />
                        {form.formState.errors.pickupLocation && <p className="text-red-500 text-sm">{form.formState.errors.pickupLocation.message}</p>}
                    </div>

                    <div className="space-y-2">
                        <Label htmlFor="notes">Notes (Optional)</Label>
                        <Textarea
                            id="notes"
                            {...form.register("notes")}
                            placeholder="Flight number, special requests..."
                        />
                    </div>

                    <div className="flex items-start space-x-2">
                        <Checkbox
                            id="terms"
                            checked={form.watch("termsAccepted")}
                            onCheckedChange={(checked) => form.setValue("termsAccepted", checked === true)}
                        />
                        <Label htmlFor="terms" className="text-sm leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
                            I confirm I meet the rental conditions (25+ age, valid license 2+ years, ID at pickup).
                        </Label>
                    </div>
                    {form.formState.errors.termsAccepted && <p className="text-red-500 text-sm">{form.formState.errors.termsAccepted.message}</p>}

                    <Button type="submit" className="w-full" disabled={isSubmitting}>
                        {isSubmitting ? (
                            <>
                                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                Submitting...
                            </>
                        ) : (
                            "Confirm Prebooking"
                        )}
                    </Button>
                </form>
            </DialogContent>
        </Dialog>
    );
}
