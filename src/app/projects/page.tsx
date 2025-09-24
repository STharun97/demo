import Image from "next/image";
import { projects } from "@/lib/data";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { ArrowUp, PlusCircle } from "lucide-react";

export default function ProjectsPage() {
  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Project Showcase</h1>
          <p className="text-muted-foreground mt-1">Discover, support, and get inspired by projects from fellow students.</p>
        </div>
        <Button>
          <PlusCircle className="mr-2 h-4 w-4" />
          Create Project
        </Button>
      </div>

      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {projects.sort((a,b) => b.votes - a.votes).map((project) => (
          <Card key={project.id} className="flex flex-col group overflow-hidden transition-all hover:shadow-xl">
             <div className="relative h-48 w-full overflow-hidden">
                <Image
                    src={project.imageUrl}
                    alt={project.name}
                    fill
                    data-ai-hint="project abstract"
                    className="object-cover transition-transform group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
             </div>

            <CardHeader>
              <CardTitle>{project.name}</CardTitle>
              <div className="flex flex-wrap gap-2 pt-2">
                {project.tags.map(tag => (
                  <Badge key={tag} variant="secondary">{tag}</Badge>
                ))}
              </div>
            </CardHeader>
            <CardContent className="flex-grow">
              <p className="text-sm text-muted-foreground">{project.description}</p>
            </CardContent>
            <CardFooter className="flex justify-between items-center">
              <div className="flex -space-x-2">
                {project.team.map((member) => (
                  <Avatar key={member.id} className="h-8 w-8 border-2 border-card">
                    <AvatarImage src={member.avatarUrl} alt={member.name} />
                    <AvatarFallback>{member.name.charAt(0)}</AvatarFallback>
                  </Avatar>
                ))}
              </div>
              <Button variant="outline" className="group/vote">
                 <ArrowUp className="mr-2 h-4 w-4 text-muted-foreground group-hover/vote:text-primary transition-colors" />
                 <span className="text-muted-foreground group-hover/vote:text-primary font-semibold transition-colors">{project.votes}</span>
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
}
