import Image from "next/image";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import type { PortfolioItem } from "@/lib/types";
import { ArrowRight, Download, Youtube } from "lucide-react";

interface PortfolioProps {
  id: string;
  items: PortfolioItem[];
}

function getEmbedUrl(url: string): string | null {
  let videoId: string | null = null;
  if (url.includes("youtu.be/")) {
    videoId = url.split("youtu.be/")[1].split("?")[0];
  } else if (url.includes("youtube.com/watch?v=")) {
    videoId = new URL(url).searchParams.get("v");
  }
  return videoId ? `https://www.youtube.com/embed/${videoId}` : url;
}


export function Portfolio({ id, items }: PortfolioProps) {
  return (
    <section id={id} className="py-16 sm:py-24">
      <h2 className="text-3xl font-bold tracking-tight text-center mb-12">Portfolio</h2>
      <div className="grid gap-8 md:grid-cols-1 lg:grid-cols-2">
        {items.map((item) => (
          <Card key={item.title} className="flex flex-col">
            <CardHeader>
              <div className="aspect-video relative overflow-hidden rounded-md mb-4">
                 <Image src={item.thumbnailUrl} alt={item.title} fill className="object-cover" data-ai-hint="abstract technology" />
              </div>
              <CardTitle>{item.title}</CardTitle>
            </CardHeader>
            <CardContent className="flex-grow">
              <p className="text-muted-foreground mb-4">{item.description}</p>
              <div className="flex flex-wrap gap-2">
                {item.tech.map((tech) => (
                  <Badge key={tech} variant="secondary">{tech}</Badge>
                ))}
              </div>
            </CardContent>
            <CardFooter className="flex-wrap gap-2">
              {item.youtubeUrl && (
                <Button asChild>
                  <a href={item.youtubeUrl} target="_blank" rel="noopener noreferrer">
                    <Youtube className="mr-2 h-4 w-4" /> Watch Video
                  </a>
                </Button>
              )}
              {item.pdfUrl && (
                <Button asChild variant="secondary">
                   <a href={item.pdfUrl} target="_blank" rel="noopener noreferrer">
                    <Download className="mr-2 h-4 w-4" /> View PDF
                  </a>
                </Button>
              )}
              {item.linkUrl && (
                <Button asChild>
                  <a href={item.linkUrl}>
                    <ArrowRight className="mr-2 h-4 w-4" /> View Tool
                  </a>
                </Button>
              )}
            </CardFooter>
          </Card>
        ))}
      </div>
    </section>
  );
}
