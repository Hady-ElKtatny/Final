import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

interface AboutProps {
  id: string;
  bio: string;
}

export function About({ id, bio }: AboutProps) {
  return (
    <section id={id} className="py-16 sm:py-24">
      <Card className="overflow-hidden">
        <CardHeader>
          <CardTitle className="text-3xl font-bold tracking-tight">About Me</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="prose prose-lg dark:prose-invert max-w-none text-muted-foreground space-y-4">
            {bio.split('\n\n').map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>
        </CardContent>
      </Card>
    </section>
  );
}
