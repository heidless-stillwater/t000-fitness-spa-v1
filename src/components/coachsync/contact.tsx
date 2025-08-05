import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card } from "@/components/ui/card";
import { MapPin, Phone, Mail, Globe } from "lucide-react";

export default function Contact() {
  return (
    <section id="contact" className="w-full py-12 md:py-24 lg:py-32">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center mb-12">
            <div className="inline-block rounded-lg bg-secondary px-3 py-1 text-sm text-secondary-foreground">Contact Us</div>
            <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-5xl">Get in Touch</h2>
            <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed">
              Have a question or ready to start? Send us a message or give us a call.
            </p>
        </div>
        <Card className="p-8 md:p-12">
          <div className="grid gap-12 lg:grid-cols-2">
            <div className="space-y-6">
              <h3 className="font-headline text-2xl font-bold">Contact Information</h3>
              <div className="space-y-4">
                <div className="flex items-start gap-4">
                  <MapPin className="h-6 w-6 text-primary mt-1 flex-shrink-0" />
                  <div>
                    <p className="font-semibold">Address</p>
                    <p className="text-muted-foreground">Woodberry Down, London N4 2TG</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <Phone className="h-6 w-6 text-primary mt-1 flex-shrink-0" />
                  <div>
                    <p className="font-semibold">Phone</p>
                    <a href="tel:1234567890" className="text-muted-foreground hover:text-primary">1234 567 890</a>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <Mail className="h-6 w-6 text-primary mt-1 flex-shrink-0" />
                  <div>
                    <p className="font-semibold">Email</p>
                    <a href="mailto:test@test.com" className="text-muted-foreground hover:text-primary">test@test.com</a>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <Globe className="h-6 w-6 text-primary mt-1 flex-shrink-0" />
                  <div>
                    <p className="font-semibold">Website</p>
                    <a href="https://website.com" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary">website.com</a>
                  </div>
                </div>
              </div>
            </div>
            <div className="space-y-6">
              <h3 className="font-headline text-2xl font-bold">Send a Message</h3>
              <form className="space-y-4">
                <Input placeholder="Your Name" aria-label="Your Name" />
                <Input type="email" placeholder="Your Email" aria-label="Your Email" />
                <Textarea placeholder="Your Message" rows={5} aria-label="Your Message" />
                <Button type="submit" className="w-full" size="lg">Send Message</Button>
              </form>
            </div>
          </div>
        </Card>
      </div>
    </section>
  );
}
