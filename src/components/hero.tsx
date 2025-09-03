import Image from "next/image";
import { Mail, Phone, Linkedin } from "lucide-react";
import type { ProfileData } from "@/lib/types";
import { Button } from "@/components/ui/button";

interface HeroProps {
  data: ProfileData;
}

export function Hero({ data }: HeroProps) {
  return (
    <section id="home" className="py-16 sm:py-24 text-center">
      <div className="container mx-auto max-w-5xl px-4">
        <div className="flex flex-col items-center gap-6">
          <div className="relative">
            <Image
              src={data.photoUrl}
              alt={data.name}
              width={160}
              height={160}
              className="rounded-full border-4 border-secondary shadow-lg"
              data-ai-hint="profile photo"
              priority
            />
            <span className="absolute bottom-2 right-2 block h-6 w-6 rounded-full bg-green-500 border-4 border-background" />
          </div>
          <div className="flex flex-col gap-2">
            <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
              {data.name}
            </h1>
            <p className="text-lg text-muted-foreground sm:text-xl">
              {data.title}
            </p>
          </div>
          <div className="flex flex-wrap justify-center gap-4">
            <Button asChild variant="outline">
              <a href={`mailto:${data.email}`}>
                <Mail className="mr-2 h-4 w-4" /> Email
              </a>
            </Button>
            <Button asChild variant="outline">
              <a href={data.linkedinUrl} target="_blank" rel="noopener noreferrer">
                <Linkedin className="mr-2 h-4 w-4" /> LinkedIn
              </a>
            </Button>
            <Button asChild variant="outline">
               <a href={`tel:${data.phone}`}>
                <Phone className="mr-2 h-4 w-4" /> Phone
              </a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
