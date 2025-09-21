import { Head } from "@inertiajs/react";
import Navbar from "@/Components/Navbar";
import { PageProps } from "@/types";
import Hero from "@/Components/Hero";
import AppLayout from "@/Layouts/AppLayout";
import Categories from "@/Components/Categories";
import Footer from "@/Components/Footer";
import AboutSection from "@/Components/AboutSection";
import VehicleShowcase from "@/Components/VehicleShowcase";

export default function Welcome({
    auth,
    laravelVersion,
    phpVersion,
}: PageProps<{ laravelVersion: string; phpVersion: string }>) {
    return (
        <AppLayout>
            <Head title="Welcome" />
            <Navbar auth={auth} />

            <Hero />
            <Categories />
            <VehicleShowcase />
            <AboutSection />
            <Footer />
        </AppLayout>
    );
}
