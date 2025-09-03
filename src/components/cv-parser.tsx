"use client";

import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { parseCvAndPopulateProfile, type ParseCvAndPopulateProfileOutput } from "@/ai/flows/cv-parsing-with-gen-ai";
import { Loader2, UploadCloud } from "lucide-react";

export function CVParser() {
  const [file, setFile] = useState<File | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<ParseCvAndPopulateProfileOutput | null>(null);
  const { toast } = useToast();

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    if (selectedFile) {
      if (selectedFile.type !== "application/pdf") {
        toast({
          title: "Invalid File Type",
          description: "Please upload a PDF file.",
          variant: "destructive",
        });
        setFile(null);
        e.target.value = ""; // Reset file input
        return;
      }
      setFile(selectedFile);
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!file) {
      toast({
        title: "No File Selected",
        description: "Please select a CV in PDF format to parse.",
        variant: "destructive",
      });
      return;
    }

    setIsLoading(true);
    setResult(null);

    const reader = new FileReader();
    reader.onload = async (event) => {
      try {
        const cvDataUri = event.target?.result as string;
        const parsedData = await parseCvAndPopulateProfile({ cvDataUri });
        setResult(parsedData);
        toast({
          title: "CV Parsed Successfully",
          description: "The extracted information is displayed below.",
        });
      } catch (error) {
        console.error("Error parsing CV:", error);
        toast({
          title: "Parsing Failed",
          description: "An error occurred while parsing the CV. Please try again.",
          variant: "destructive",
        });
      } finally {
        setIsLoading(false);
      }
    };
    reader.onerror = () => {
       toast({
          title: "File Read Error",
          description: "Could not read the selected file.",
          variant: "destructive",
        });
       setIsLoading(false);
    }
    reader.readAsDataURL(file);
  };

  return (
    <Card className="mt-4">
      <CardHeader>
        <CardTitle>Parse CV with GenAI</CardTitle>
        <CardDescription>
          Upload a CV in PDF format. Generative AI will extract key information to create a draft profile.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="cv-upload">CV PDF File</Label>
            <Input id="cv-upload" type="file" accept="application/pdf" onChange={handleFileChange} />
          </div>
          <Button type="submit" disabled={isLoading || !file}>
            {isLoading ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Parsing...
              </>
            ) : (
              <>
                <UploadCloud className="mr-2 h-4 w-4" />
                Parse CV
              </>
            )}
          </Button>
        </form>

        {(isLoading || result) && (
          <div className="space-y-4 pt-4 border-t">
            <h3 className="font-semibold">Parsing Result</h3>
            {isLoading && <p>Parsing in progress, please wait...</p>}
            {result && (
              <pre className="p-4 bg-muted rounded-md overflow-x-auto text-sm">
                {JSON.stringify(result, null, 2)}
              </pre>
            )}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
