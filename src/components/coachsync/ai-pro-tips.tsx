"use client";

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { generateFitnessTip, type GenerateFitnessTipInput } from '@/ai/flows/generate-fitness-tip';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useToast } from '@/hooks/use-toast';
import { Loader2, Sparkles } from 'lucide-react';

const formSchema = z.object({
  fitnessGoal: z.string().min(3, "Please describe your fitness goal."),
  experienceLevel: z.enum(['beginner', 'intermediate', 'advanced']),
  availableTime: z.string().min(1, "Please enter your available time."),
  equipmentAvailable: z.string().min(3, "Please list available equipment."),
});

export default function AiProTips() {
  const [loading, setLoading] = useState(false);
  const [tip, setTip] = useState<string | null>(null);
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      fitnessGoal: "",
      experienceLevel: "beginner",
      availableTime: "",
      equipmentAvailable: "none",
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setLoading(true);
    setTip(null);
    try {
      const result = await generateFitnessTip(values as GenerateFitnessTipInput);
      setTip(result.tip);
    } catch (error) {
      console.error("Error generating fitness tip:", error);
      toast({
        title: "Error",
        description: "Failed to generate a tip. Please try again.",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  }

  return (
    <section id="pro-tips" className="w-full py-12 md:py-24 lg:py-32">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-24">
          <div className="space-y-4">
            <div className="inline-block rounded-lg bg-secondary px-3 py-1 text-sm text-secondary-foreground">AI Pro Tips</div>
            <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
              Instant Personalized Fitness Advice
            </h2>
            <p className="max-w-[600px] text-muted-foreground md:text-xl/relaxed">
              Not sure where to start? Our AI-powered coach is here to help. Fill in your details to get a unique fitness tip tailored just for you, instantly.
            </p>
            {loading && (
              <Card className="mt-8 bg-secondary/50">
                <CardContent className="p-6 flex items-center justify-center">
                  <Loader2 className="h-8 w-8 animate-spin text-primary mr-4" />
                  <p className="text-muted-foreground">Generating your personalized tip...</p>
                </CardContent>
              </Card>
            )}
            {tip && !loading && (
              <Card className="mt-8 border-primary border-2 shadow-lg animate-in fade-in-50">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 font-headline">
                    <Sparkles className="h-6 w-6 text-primary" />
                    Your AI-Generated Tip
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-lg">{tip}</p>
                </CardContent>
              </Card>
            )}
          </div>
          <Card className="p-6 shadow-lg">
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                <FormField
                  control={form.control}
                  name="fitnessGoal"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Fitness Goal</FormLabel>
                      <FormControl>
                        <Input placeholder="e.g., Lose 10kg, run a 5k, gain muscle" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="experienceLevel"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Experience Level</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="Select your experience level" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value="beginner">Beginner</SelectItem>
                          <SelectItem value="intermediate">Intermediate</SelectItem>
                          <SelectItem value="advanced">Advanced</SelectItem>
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="availableTime"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Time Available per Week</FormLabel>
                      <FormControl>
                        <Input placeholder="e.g., 3 hours, 45 minutes daily" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="equipmentAvailable"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Equipment Available</FormLabel>
                      <FormControl>
                        <Input placeholder="e.g., Dumbbells, treadmill, no equipment" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <Button type="submit" disabled={loading} className="w-full" size="lg">
                  {loading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Sparkles className="mr-2 h-4 w-4" />}
                  Generate My Tip
                </Button>
              </form>
            </Form>
          </Card>
        </div>
      </div>
    </section>
  );
}
