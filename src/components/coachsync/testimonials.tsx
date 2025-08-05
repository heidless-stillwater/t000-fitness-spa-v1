import { Card, CardContent } from '@/components/ui/card';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '@/components/ui/carousel';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';

const testimonials = [
  {
    name: 'Sarah L.',
    avatar: 'SL',
    role: 'Client',
    text: "Working with CoachSync has been a game-changer. I've not only reached my weight loss goals but also built a healthier relationship with food and exercise. The personalized approach made all the difference!"
  },
  {
    name: 'Mike R.',
    avatar: 'MR',
    role: 'Client',
    text: "As someone who travels a lot for work, the online coaching was perfect. The workouts were adaptable, and the accountability kept me on track. I'm in the best shape of my life."
  },
  {
    name: 'Jessica P.',
    avatar: 'JP',
    role: 'Client',
    text: "I was stuck in a rut for years. The guidance on both fitness and nutrition was invaluable. I feel stronger, more energetic, and more confident than ever before. Highly recommend!"
  },
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="w-full py-12 md:py-24 lg:py-32 bg-card">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center mb-12">
          <div className="inline-block rounded-lg bg-secondary px-3 py-1 text-sm text-secondary-foreground">Testimonials</div>
          <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-5xl">What Our Clients Say</h2>
          <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed">
            Real stories from real people who transformed their lives with our help.
          </p>
        </div>
        <Carousel className="w-full max-w-4xl mx-auto" opts={{ loop: true }}>
          <CarouselContent>
            {testimonials.map((testimonial, index) => (
              <CarouselItem key={index}>
                <div className="p-1">
                  <Card>
                    <CardContent className="flex flex-col items-center justify-center p-8 text-center space-y-4">
                      <p className="text-lg md:text-xl italic text-foreground">"{testimonial.text}"</p>
                      <div className="flex items-center gap-4 pt-4">
                        <Avatar>
                           <AvatarImage src={`https://placehold.co/40x40.png`} alt={testimonial.name} />
                          <AvatarFallback>{testimonial.avatar}</AvatarFallback>
                        </Avatar>
                        <div>
                          <p className="font-semibold">{testimonial.name}</p>
                          <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious className="hidden sm:flex" />
          <CarouselNext className="hidden sm:flex" />
        </Carousel>
      </div>
    </section>
  );
}
