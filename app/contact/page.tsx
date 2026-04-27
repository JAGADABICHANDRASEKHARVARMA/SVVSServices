import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Phone, Mail, MessageCircle, MapPin, Clock, ExternalLink } from "lucide-react"
import WhatsAppFloat from "@/components/whatsapp-float"

export default function ContactPage() {
  return (
    <div className="min-h-screen py-8 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold mb-6 text-gray-900">Contact Us</h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Get in touch with us for any queries, custom requirements, or to start your order
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          {/* Contact Information */}
          <div className="space-y-6">
            <Card className="border-orange-200">
              <CardHeader>
                <CardTitle className="text-2xl text-gray-900">Get In Touch</CardTitle>
                <CardDescription>
                  We're here to help you with all your needs. Reach out to us through any of these channels.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center">
                    <Phone className="w-6 h-6 text-orange-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900">Phone</h3>
                    <p className="text-gray-600">+91 9398432203</p>
                    <p className="text-sm text-gray-500">Available 9 AM - 8 PM IST</p>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                    <Mail className="w-6 h-6 text-blue-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900">Email</h3>
                    <p className="text-gray-600">svvsservices7@gmail.com</p>
                    <p className="text-sm text-gray-500">We'll respond within 24 hours</p>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                    <MessageCircle className="w-6 h-6 text-green-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900">WhatsApp</h3>
                    <p className="text-gray-600">+91 9398432203</p>
                    <p className="text-sm text-gray-500">Quick responses & updates</p>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center">
                    <MapPin className="w-6 h-6 text-red-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900">Location</h3>
                    <p className="text-gray-600">Hyderabad, India</p>
                    <p className="text-sm text-gray-500">Serving India to USA</p>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center">
                    <Clock className="w-6 h-6 text-purple-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900">Business Hours</h3>
                    <p className="text-gray-600">Mon - Sat: 9 AM - 8 PM IST</p>
                    <p className="text-sm text-gray-500">Sunday: 10 AM - 6 PM IST</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Quick Links */}
            <Card className="border-blue-200">
              <CardHeader>
                <CardTitle className="text-xl text-gray-900">Quick Order Forms</CardTitle>
                <CardDescription>Jump directly to our service-specific forms</CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                <Button variant="outline" className="w-full justify-start bg-transparent">
                  <ExternalLink className="w-4 h-4 mr-2" />
                  Order Custom Mandir
                </Button>
                <Button variant="outline" className="w-full justify-start bg-transparent">
                  <ExternalLink className="w-4 h-4 mr-2" />
                  Shopping Assistance Request
                </Button>
                <Button variant="outline" className="w-full justify-start bg-transparent">
                  <ExternalLink className="w-4 h-4 mr-2" />
                  Pickles & Snacks Order
                </Button>
                <Button variant="outline" className="w-full justify-start bg-transparent">
                  <ExternalLink className="w-4 h-4 mr-2" />
                  Clothing Order Form
                </Button>
                <Button variant="outline" className="w-full justify-start bg-transparent">
                  <ExternalLink className="w-4 h-4 mr-2" />
                  Parcel Service Request
                </Button>
              </CardContent>
            </Card>
          </div>

          {/* Contact Form */}
          <Card className="border-gray-200">
            <CardHeader>
              <CardTitle className="text-2xl text-gray-900">General Enquiry Form</CardTitle>
              <CardDescription>
                Have a question or need a custom quote? Fill out this form and we'll get back to you soon.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="firstName">First Name *</Label>
                    <Input id="firstName" placeholder="Enter your first name" required />
                  </div>
                  <div>
                    <Label htmlFor="lastName">Last Name *</Label>
                    <Input id="lastName" placeholder="Enter your last name" required />
                  </div>
                </div>

                <div>
                  <Label htmlFor="email">Email Address *</Label>
                  <Input id="email" type="email" placeholder="your.email@example.com" required />
                </div>

                <div>
                  <Label htmlFor="phone">Phone Number</Label>
                  <Input id="phone" type="tel" placeholder="+1 (555) 123-4567" />
                </div>

                <div>
                  <Label htmlFor="location">Your Location</Label>
                  <Input id="location" placeholder="City, State, Country" />
                </div>

                <div>
                  <Label htmlFor="service">Service Interested In</Label>
                  <select
                    id="service"
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500"
                  >
                    <option value="">Select a service</option>
                    <option value="mandir">Pooja Mandir</option>
                    <option value="shopping">Shopping Assistance</option>
                    <option value="pickles">Pickles & Snacks</option>
                    <option value="clothing">Clothing Orders</option>
                    <option value="parcel">Parcel Service</option>
                    <option value="other">Other</option>
                  </select>
                </div>

                <div>
                  <Label htmlFor="message">Message *</Label>
                  <Textarea
                    id="message"
                    placeholder="Please describe your requirements, questions, or how we can help you..."
                    rows={5}
                    required
                  />
                </div>

                <div>
                  <Label htmlFor="budget">Approximate Budget (Optional)</Label>
                  <Input id="budget" placeholder="e.g., $200-500" />
                </div>

                <Button type="submit" className="w-full bg-orange-600 hover:bg-orange-700">
                  Send Message
                </Button>

                <p className="text-sm text-gray-500 text-center">
                  We typically respond within 24 hours. For urgent queries, please call or WhatsApp us directly.
                </p>
              </form>
            </CardContent>
          </Card>
        </div>

        {/* FAQ Section */}
        <section className="mb-12">
          <Card>
            <CardHeader>
              <CardTitle className="text-2xl text-gray-900">Frequently Asked Questions</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-semibold mb-2 text-gray-900">How long does delivery take?</h4>
                  <p className="text-sm text-gray-600 mb-4">
                    Delivery to USA typically takes 15-25 business days depending on the item and shipping method.
                  </p>
                </div>
                <div>
                  <h4 className="font-semibold mb-2 text-gray-900">Do you provide tracking?</h4>
                  <p className="text-sm text-gray-600 mb-4">
                    Yes, we provide tracking information for all shipments once they're dispatched.
                  </p>
                </div>
                <div>
                  <h4 className="font-semibold mb-2 text-gray-900">What payment methods do you accept?</h4>
                  <p className="text-sm text-gray-600 mb-4">
                    We accept bank transfers, PayPal, and other secure payment methods. Details provided after order
                    confirmation.
                  </p>
                </div>
                <div>
                  <h4 className="font-semibold mb-2 text-gray-900">Can I customize my order?</h4>
                  <p className="text-sm text-gray-600 mb-4">
                    We specialize in custom orders. Contact us with your specific requirements.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* Emergency Contact */}
        <section className="text-center p-8 bg-red-50 rounded-lg">
          <h3 className="text-2xl font-bold mb-4 text-gray-900">Need Urgent Assistance?</h3>
          <p className="text-gray-600 mb-6">For time-sensitive matters or urgent queries, reach out to us directly</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="tel:+919949047651"
              className="inline-flex items-center justify-center px-6 py-3 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
            >
              <Phone className="w-4 h-4 mr-2" />
              Call Now
            </a>
            <a
              href="https://wa.me/919398432203"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
            >
              <MessageCircle className="w-4 h-4 mr-2" />
              WhatsApp
            </a>
          </div>
        </section>
      </div>
      <WhatsAppFloat />
    </div>
  )
}
