"use client";

import { useState, useRef } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { getScreenshotAnalysis } from "@/app/actions";
import type { AnalyzeTradeScreenshotOutput } from "@/ai/schemas";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Skeleton } from "@/components/ui/skeleton";
import { useToast } from "@/hooks/use-toast";
import { Camera, Image as ImageIcon, Lightbulb, ClipboardCheck, ArrowRight } from "lucide-react";

const formSchema = z.object({
  screenshot: z.any().refine(file => file?.[0], "Please upload a screenshot."),
  description: z.string().min(10, {
    message: "Please describe your trade or question (at least 10 characters).",
  }),
});

export function TradeScreenshotAnalyzer() {
  const [loading, setLoading] = useState(false);
  const [analysis, setAnalysis] = useState<AnalyzeTradeScreenshotOutput | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const { toast } = useToast();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
  });
  
  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreview(reader.result as string);
      };
      reader.readAsDataURL(file);
      form.setValue("screenshot", event.target.files);
    }
  };

  const toBase64 = (file: File): Promise<string> => new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = error => reject(error);
  });

  async function onSubmit(data: z.infer<typeof formSchema>) {
    setLoading(true);
    setAnalysis(null);

    try {
      const file = data.screenshot[0];
      const screenshotDataUri = await toBase64(file);
      
      const result = await getScreenshotAnalysis({
        screenshotDataUri,
        description: data.description,
      });

      setAnalysis(result);
    } catch (error) {
      toast({
        variant: "destructive",
        title: "Error",
        description: "Failed to analyze the screenshot. Please try again.",
      });
      console.error(error);
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      <Card className="w-full shadow-lg">
        <CardHeader>
          <CardTitle>Analyze a Trade Screenshot</CardTitle>
          <CardDescription>
            Upload a screenshot of your trade chart, and our AI will give you an analysis and helpful tips.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <FormField
                control={form.control}
                name="screenshot"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Your Screenshot</FormLabel>
                    <FormControl>
                      <div className="flex items-center gap-4">
                        <Input
                          type="file"
                          accept="image/*"
                          ref={fileInputRef}
                          className="hidden"
                          onChange={handleFileChange}
                          />
                        <Button
                          type="button"
                          variant="outline"
                          onClick={() => fileInputRef.current?.click()}
                          >
                          <ImageIcon className="mr-2 h-4 w-4" />
                          Choose Image
                        </Button>
                        {preview && <img src={preview} alt="Screenshot preview" className="h-16 w-auto rounded-md border" />}
                      </div>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="description"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Question or Description</FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder="e.g., 'Is this a good time to buy? What does this pattern mean?'"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <Button type="submit" className="w-full" disabled={loading}>
                {loading ? "Analyzing..." : "Get AI Analysis"}
              </Button>
            </form>
          </Form>
        </CardContent>
      </Card>

      {loading && (
        <Card className="mt-8">
            <CardHeader>
                <Skeleton className="h-8 w-3/4" />
                <Skeleton className="h-4 w-1/2" />
            </CardHeader>
            <CardContent className="space-y-4">
                <Skeleton className="h-6 w-1/4" />
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-6 w-1/4 mt-4" />
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-full" />
            </CardContent>
        </Card>
      )}

      {analysis && (
        <Card className="mt-8 shadow-lg">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
                <Lightbulb className="text-primary"/>
                AI Analysis Result
            </CardTitle>
            <CardDescription>{analysis.analysisSummary}</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div>
              <h3 className="font-semibold flex items-center gap-2 mb-2">
                <ClipboardCheck className="text-accent"/>
                Key Takeaways
              </h3>
              <ul className="list-disc list-inside space-y-2 text-muted-foreground">
                {analysis.keyTakeaways.map((takeaway, index) => (
                  <li key={index}>{takeaway}</li>
                ))}
              </ul>
            </div>
            <div>
                <h3 className="font-semibold flex items-center gap-2 mb-2">
                    <ArrowRight className="text-accent"/>
                    Suggested Next Steps
                </h3>
                <p className="text-muted-foreground">{analysis.nextSteps}</p>
            </div>
          </CardContent>
        </Card>
      )}
    </>
  );
}
