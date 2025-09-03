import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

interface ElevatorPitchProps {
  id: string;
  videoUrl: string;
}

function getEmbedUrl(url: string): string | null {
  let videoId: string | null = null;
  if (url.includes("youtube.com/shorts/")) {
    videoId = url.split("youtube.com/shorts/")[1].split("?")[0];
  } else if (url.includes("youtu.be/")) {
    videoId = url.split("youtu.be/")[1].split("?")[0];
  } else if (url.includes("youtube.com/watch?v=")) {
    videoId = new URL(url).searchParams.get("v");
  }

  return videoId ? `https://www.youtube.com/embed/${videoId}` : null;
}

export function ElevatorPitch({ id, videoUrl }: ElevatorPitchProps) {
  const embedUrl = getEmbedUrl(videoUrl);

  if (!embedUrl) {
    return null;
  }

  return (
    <section id={id} className="py-16 sm:py-24">
      <Card>
        <CardHeader>
          <CardTitle className="text-3xl font-bold tracking-tight">Elevator Pitch</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="aspect-w-16 aspect-h-9 overflow-hidden rounded-lg border">
            <iframe
              src={embedUrl}
              title="YouTube video player"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              className="w-full h-full aspect-[9/16] sm:aspect-video"
            ></iframe>
          </div>
        </CardContent>
      </Card>
    </section>
  );
}
