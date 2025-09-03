import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import type { WorkExperience, Education, VolunteerExperience } from "@/lib/types";
import { Briefcase, GraduationCap, HeartHandshake } from "lucide-react";
import { format } from "date-fns";

interface ExperienceProps {
  id: string;
  work: WorkExperience[];
  education: Education[];
  volunteer: VolunteerExperience[];
}

const formatDate = (date: string | null | undefined, formatStr = "MMM yyyy"): string => {
  if (!date) return 'Present';
  try {
    return format(new Date(date), formatStr);
  } catch {
    return "N/A";
  }
};

const Timeline = ({ items, icon }: { items: any[], icon: React.ReactNode }) => (
  <div className="relative pl-8">
    <div className="absolute left-0 top-0 h-full w-0.5 bg-border -translate-x-1/2 ml-4"></div>
    {items.map((item, index) => (
      <div key={index} className="relative mb-8">
        <div className="absolute left-0 top-1.5 h-6 w-6 rounded-full bg-secondary flex items-center justify-center -translate-x-1/2 ml-1.5 ring-8 ring-background">
          <div className="text-secondary-foreground">{icon}</div>
        </div>
        <div className="pl-8">
          <p className="text-sm text-muted-foreground">
            {formatDate(item.startDate)} - {formatDate(item.endDate)}
          </p>
          <h3 className="font-semibold text-lg">{item.role || item.degree}</h3>
          <p className="text-muted-foreground mb-2">{item.company || item.institution || item.org}</p>
          {item.bullets && Array.isArray(item.bullets) && item.bullets.length > 0 && (
            <ul className="list-disc pl-5 space-y-1 text-sm text-muted-foreground">
              {item.bullets.map((bullet: string, i: number) => <li key={i}>{bullet}</li>)}
            </ul>
          )}
           {item.details && <p className="text-sm text-muted-foreground">{item.details}</p>}
           {item.notes && <p className="text-sm text-muted-foreground">{item.notes}</p>}
        </div>
      </div>
    ))}
  </div>
);


export function Experience({ id, work, education, volunteer }: ExperienceProps) {
  return (
    <section id={id} className="py-16 sm:py-24">
      <h2 className="text-3xl font-bold tracking-tight text-center mb-12">My Journey</h2>
      <Tabs defaultValue="work" className="w-full">
        <TabsList className="grid w-full grid-cols-3 mb-8">
          <TabsTrigger value="work"><Briefcase className="mr-2 h-4 w-4"/>Work</TabsTrigger>
          <TabsTrigger value="education"><GraduationCap className="mr-2 h-4 w-4"/>Education</TabsTrigger>
          <TabsTrigger value="volunteer"><HeartHandshake className="mr-2 h-4 w-4"/>Volunteer</TabsTrigger>
        </TabsList>
        <TabsContent value="work">
          <Timeline items={work} icon={<Briefcase className="h-3 w-3" />} />
        </TabsContent>
        <TabsContent value="education">
           <Timeline items={education} icon={<GraduationCap className="h-3 w-3" />} />
        </TabsContent>
        <TabsContent value="volunteer">
          <Timeline items={volunteer} icon={<HeartHandshake className="h-3 w-3" />} />
        </TabsContent>
      </Tabs>
    </section>
  );
}
