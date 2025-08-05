import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Target, Zap, HeartPulse } from 'lucide-react';

const services = [
  {
    icon: <Target className="h-10 w-10 text-primary" />,
    title: '1-on-1 Personal Training',
    description: 'Get personalized workout plans, nutritional guidance, and constant motivation with our dedicated one-on-one coaching sessions.'
  },
  {
    icon: <Zap className="h-10 w-10 text-primary" />,
    title: 'Online Coaching',
    description: 'Transform your fitness from anywhere in the world. Our online programs offer flexibility without compromising on results.'
  },
  {
    icon: <HeartPulse className="h-10 w-10 text-primary" />,
    title: 'Nutritional Planning',
    description: 'Fuel your body for success. We create custom meal plans that align with your fitness goals and dietary preferences.'
  }
];

export default function Services() {
  return (
    <section id="services" className="w-full py-12 md:py-24 lg:py-32">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="inline-block rounded-lg bg-secondary px-3 py-1 text-sm text-secondary-foreground">Our Services</div>
          <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-5xl">Programs Designed for You</h2>
          <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
            We offer a range of services to meet your unique needs. Whether you're looking for in-person training or flexible online coaching, we have a plan for you.
          </p>
        </div>
        <div className="mx-auto grid max-w-5xl items-stretch gap-8 sm:grid-cols-2 md:gap-12 lg:grid-cols-3 lg:max-w-none mt-12">
          {services.map((service, index) => (
            <Card key={index} className="flex flex-col items-center text-center p-6 hover:shadow-xl transition-shadow duration-300">
              <CardHeader className="p-0 mb-4">
                {service.icon}
              </CardHeader>
              <CardContent className="p-0 flex-grow flex flex-col">
                <CardTitle className="font-headline text-2xl font-bold mb-2">{service.title}</CardTitle>
                <CardDescription className="flex-grow">{service.description}</CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
