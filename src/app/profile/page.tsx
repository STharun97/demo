import Image from "next/image";
import Link from "next/link";
import { currentUser, students, projects } from "@/lib/data";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Briefcase, Code, Link as LinkIcon, Mail, UserPlus, FileText } from "lucide-react";
import ResumeButton from "./components/resume-button";

export default function ProfilePage() {
  const userConnections = students.filter(s => currentUser.connections.includes(s.id));
  const userProfileData = JSON.stringify(currentUser, null, 2);

  return (
    <div className="space-y-8">
      <Card className="overflow-hidden">
        <div className="h-32 md:h-48 bg-gradient-to-r from-primary to-accent" />
        <CardContent className="p-4 sm:p-6">
          <div className="flex flex-col sm:flex-row sm:items-end -mt-16 sm:-mt-24 gap-4">
            <Avatar className="h-32 w-32 border-4 border-card ring-2 ring-primary">
              <AvatarImage src={currentUser.avatarUrl} alt={currentUser.name} />
              <AvatarFallback>{currentUser.name.charAt(0)}</AvatarFallback>
            </Avatar>
            <div className="flex-grow">
              <h1 className="text-2xl sm:text-3xl font-bold tracking-tight">{currentUser.name}</h1>
              <p className="text-muted-foreground">{currentUser.college}</p>
            </div>
            <div className="flex gap-2 w-full sm:w-auto">
              <Button className="flex-1 sm:flex-none">
                <UserPlus className="mr-2 h-4 w-4" /> Connect
              </Button>
              <Button variant="outline" className="flex-1 sm:flex-none">
                <Mail className="mr-2 h-4 w-4" /> Message
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
          <Tabs defaultValue="about" className="w-full">
            <TabsList className="grid w-full grid-cols-4">
              <TabsTrigger value="about">About</TabsTrigger>
              <TabsTrigger value="projects">Projects</TabsTrigger>
              <TabsTrigger value="skills">Skills</TabsTrigger>
              <TabsTrigger value="connections">Connections</TabsTrigger>
            </TabsList>
            <TabsContent value="about" className="mt-6">
              <Card>
                <CardHeader>
                  <CardTitle>About {currentUser.name.split(' ')[0]}</CardTitle>
                </CardHeader>
                <CardContent className="text-foreground/90 leading-relaxed">
                  <p>{currentUser.bio}</p>
                </CardContent>
              </Card>
            </TabsContent>
            <TabsContent value="projects" className="mt-6">
              <div className="space-y-4">
                {currentUser.projects.map(project => (
                   <Link href={`/projects/${project.id}`} key={project.id}>
                    <Card className="hover:bg-muted/50 transition-colors">
                      <CardHeader className="flex flex-row items-center gap-4">
                          <Image src={project.imageUrl} alt={project.name} width={120} height={80} data-ai-hint="abstract project" className="rounded-lg object-cover w-32 h-20" />
                          <div>
                              <CardTitle className="text-lg">{project.name}</CardTitle>
                              <CardDescription className="mt-1">{project.description}</CardDescription>
                          </div>
                      </CardHeader>
                    </Card>
                   </Link>
                ))}
              </div>
            </TabsContent>
            <TabsContent value="skills" className="mt-6">
              <Card>
                <CardHeader>
                  <CardTitle>Skill Set</CardTitle>
                </CardHeader>
                <CardContent className="flex flex-wrap gap-2">
                  {currentUser.skills.map(skill => (
                    <Badge key={skill} variant="default" className="text-sm py-1 px-3 bg-primary/10 text-primary hover:bg-primary/20 border border-primary/20">
                      {skill}
                    </Badge>
                  ))}
                </CardContent>
              </Card>
            </TabsContent>
            <TabsContent value="connections" className="mt-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
                {userConnections.map(conn => (
                  <Card key={conn.id} className="flex items-center p-4 gap-4">
                     <Avatar>
                        <AvatarImage src={conn.avatarUrl} alt={conn.name} />
                        <AvatarFallback>{conn.name.charAt(0)}</AvatarFallback>
                    </Avatar>
                    <div>
                        <p className="font-semibold">{conn.name}</p>
                        <p className="text-sm text-muted-foreground">{conn.college}</p>
                    </div>
                  </Card>
                ))}
              </div>
            </TabsContent>
          </Tabs>
        </div>
        <div className="lg:col-span-1 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <FileText className="w-5 h-5 text-primary"/>
                AI Resume Builder
              </CardTitle>
              <CardDescription>
                Generate a professional resume or portfolio website with one click.
              </CardDescription>
            </CardHeader>
            <CardContent className="flex flex-col gap-2">
              <ResumeButton profileData={userProfileData} type="resume" />
              <ResumeButton profileData={userProfileData} type="portfolio" />
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
