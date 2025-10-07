import React from "react";
import { motion } from "framer-motion";
import {
Camera,
Video,
Sparkles,
BadgeCheck,
PhoneCall,
MessageSquare,
Clock3,
ArrowRight,
Building2,
MapPin,
Instagram,
Mail,
CheckCircle2,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";


// ---------- UTIL ----------
const container = {
hidden: { opacity: 0, y: 12 },
show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};


const Section = ({ id, children, className = "" }) => (
<section id={id} className={`py-16 md:py-24 ${className}`}>{children}</section>
);


const Pill = ({ children }) => (
<span className="inline-flex items-center gap-2 rounded-full border px-3 py-1 text-sm md:text-base">
<Sparkles className="h-4 w-4" />
{children}
</span>
);


// ---------- PAGE ----------
export default function WildGritMediaSite() {
return (
<div className="min-h-screen bg-neutral-50 text-neutral-900">
{/* NAVBAR */}
<header className="sticky top-0 z-40 backdrop-blur supports-[backdrop-filter]:bg-white/70 bg-white/80 border-b">
<nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
<a href="#home" className="font-extrabold tracking-tight text-xl md:text-2xl">
<span className="text-neutral-900">Wild</span>{" "}
<span className="text-neutral-700">Grit</span>{" "}
<span className="text-neutral-400">Media</span>
</a>
<div className="hidden gap-6 md:flex">
<a className="hover:opacity-70" href="#services">Services</a>
<a className="hover:opacity-70" href="#pricing">Pricing</a>
<a className="hover:opacity-70" href="#work">Portfolio</a>
<a className="hover:opacity-70" href="#process">Process</a>
<a className="hover:opacity-70" href="#faq">FAQ</a>
<a className="hover:opacity-70" href="#contact">Contact</a>
</div>
<div className="hidden md:block">
<Button asChild size="sm" className="rounded-2xl">
<a href="#contact">Request a Demo</a>
</Button>
</div>
