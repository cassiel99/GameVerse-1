import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { SEOHead } from '@/components/seo-head';

export default function ContactPage() {
  return (
    <div className="min-h-screen py-8">
      <SEOHead
        title="Contact Us - DomenDomen"
        description="Get in touch with the DomenDomen team. We'd love to hear from you about game reviews, partnerships, or general inquiries."
        keywords="contact domendomen, gaming website contact, customer support, partnerships"
      />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Contact Us</h1>
          <p className="text-xl text-gray-300">We'd love to hear from you! Get in touch with our team.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <div className="bg-gaming-surface border border-gaming-border rounded-xl p-8">
            <h2 className="text-2xl font-bold mb-6">Send us a message</h2>
            <form className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="firstName" className="block text-sm font-medium mb-2">
                    First Name *
                  </label>
                  <Input
                    id="firstName"
                    required
                    className="bg-gaming-dark border-gaming-border text-white"
                    placeholder="John"
                  />
                </div>
                <div>
                  <label htmlFor="lastName" className="block text-sm font-medium mb-2">
                    Last Name *
                  </label>
                  <Input
                    id="lastName"
                    required
                    className="bg-gaming-dark border-gaming-border text-white"
                    placeholder="Doe"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-medium mb-2">
                  Email Address *
                </label>
                <Input
                  id="email"
                  type="email"
                  required
                  className="bg-gaming-dark border-gaming-border text-white"
                  placeholder="john@example.com"
                />
              </div>

              <div>
                <label htmlFor="subject" className="block text-sm font-medium mb-2">
                  Subject *
                </label>
                <Input
                  id="subject"
                  required
                  className="bg-gaming-dark border-gaming-border text-white"
                  placeholder="What's this about?"
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-medium mb-2">
                  Message *
                </label>
                <Textarea
                  id="message"
                  required
                  rows={6}
                  className="bg-gaming-dark border-gaming-border text-white"
                  placeholder="Tell us more about your inquiry..."
                />
              </div>

              <Button type="submit" className="w-full bg-steam-blue hover:bg-blue-600">
                Send Message
                <i className="fas fa-paper-plane ml-2"></i>
              </Button>
            </form>
          </div>

          {/* Contact Information */}
          <div className="space-y-8">
            <div className="bg-gaming-surface border border-gaming-border rounded-xl p-8">
              <h2 className="text-2xl font-bold mb-6">Get in Touch</h2>
              <div className="space-y-6">
                <div className="flex items-center">
                  <div className="bg-steam-blue w-12 h-12 rounded-full flex items-center justify-center mr-4">
                    <i className="fas fa-envelope text-white"></i>
                  </div>
                  <div>
                    <h3 className="font-semibold">Email</h3>
                    <a href="mailto:contact@domendomen.com" className="text-steam-blue hover:underline">
                      contact@domendomen.com
                    </a>
                  </div>
                </div>

                <div className="flex items-center">
                  <div className="bg-steam-blue w-12 h-12 rounded-full flex items-center justify-center mr-4">
                    <i className="fas fa-phone text-white"></i>
                  </div>
                  <div>
                    <h3 className="font-semibold">Phone</h3>
                    <a href="tel:+1234567890" className="text-steam-blue hover:underline">
                      +1 (234) 567-890
                    </a>
                  </div>
                </div>

                <div className="flex items-center">
                  <div className="bg-steam-blue w-12 h-12 rounded-full flex items-center justify-center mr-4">
                    <i className="fas fa-map-marker-alt text-white"></i>
                  </div>
                  <div>
                    <h3 className="font-semibold">Location</h3>
                    <p className="text-gray-300">Gaming District, Tech City</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-gaming-surface border border-gaming-border rounded-xl p-8">
              <h2 className="text-2xl font-bold mb-6">Follow Us</h2>
              <p className="text-gray-300 mb-6">
                Stay connected with us on social media for the latest updates, reviews, and gaming news.
              </p>
              <div className="flex space-x-4">
                <a href="#" className="bg-steam-blue w-12 h-12 rounded-full flex items-center justify-center hover:bg-blue-600 transition duration-300">
                  <i className="fab fa-twitter text-white"></i>
                </a>
                <a href="#" className="bg-steam-blue w-12 h-12 rounded-full flex items-center justify-center hover:bg-blue-600 transition duration-300">
                  <i className="fab fa-discord text-white"></i>
                </a>
                <a href="#" className="bg-steam-blue w-12 h-12 rounded-full flex items-center justify-center hover:bg-blue-600 transition duration-300">
                  <i className="fab fa-youtube text-white"></i>
                </a>
                <a href="#" className="bg-steam-blue w-12 h-12 rounded-full flex items-center justify-center hover:bg-blue-600 transition duration-300">
                  <i className="fab fa-twitch text-white"></i>
                </a>
              </div>
            </div>

            <div className="bg-gaming-surface border border-gaming-border rounded-xl p-8">
              <h2 className="text-2xl font-bold mb-4">Business Hours</h2>
              <div className="space-y-2 text-gray-300">
                <div className="flex justify-between">
                  <span>Monday - Friday:</span>
                  <span>9:00 AM - 6:00 PM</span>
                </div>
                <div className="flex justify-between">
                  <span>Saturday:</span>
                  <span>10:00 AM - 4:00 PM</span>
                </div>
                <div className="flex justify-between">
                  <span>Sunday:</span>
                  <span>Closed</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
