"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { generateAssetsAction } from "../actions";
import { useToast } from "@/hooks/use-toast";
import { LoaderCircle, FileText, Globe } from "lucide-react";

type AssetType = 'resume' | 'portfolio';

export default function ResumeButton({ profileData, type }: { profileData: string; type: AssetType }) {
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const handleGenerate = async () => {
    setIsLoading(true);
    const result = await generateAssetsAction({ profileData });
    setIsLoading(false);

    if (result.error) {
      toast({
        title: "Generation Failed",
        description: result.error,
        variant: "destructive",
      });
      return;
    }

    if (type === 'resume' && result.resume) {
      const link = document.createElement("a");
      link.href = `data:application/pdf;base64,${result.resume}`;
      link.download = "resume.pdf";
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      toast({
        title: "Success!",
        description: "Your resume has been downloaded.",
      });
    } else if (type === 'portfolio' && result.portfolio) {
      const blob = new Blob([Buffer.from(result.portfolio, 'base64')], { type: 'text/html' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = "portfolio.html";
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
      toast({
        title: "Success!",
        description: "Your portfolio website has been downloaded.",
      });
    }
  };

  const Icon = type === 'resume' ? FileText : Globe;
  const label = type === 'resume' ? 'Generate PDF Resume' : 'Generate Portfolio Site';

  return (
    <Button onClick={handleGenerate} disabled={isLoading} className="w-full">
      {isLoading ? (
        <LoaderCircle className="mr-2 h-4 w-4 animate-spin" />
      ) : (
        <Icon className="mr-2 h-4 w-4" />
      )}
      {isLoading ? `Generating ${type}...` : label}
    </Button>
  );
}
