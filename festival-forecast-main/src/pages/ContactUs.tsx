import { useState } from "react";
import { motion } from "framer-motion";
import { MessageSquare, Mail, Phone, MapPin, Send, Clock, Users, HelpCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";

interface ContactForm {
  name: string;
  email: string;
  phone: string;
  subject: string;
  category: string;
  message: string;
  priority: string;
}

interface FAQ {
  question: string;
  answer: string;
  category: string;
}

const ContactUs = () => {
  const [formData, setFormData] = useState<ContactForm>({
    name: "",
    email: "",
    phone: "",
    subject: "",
    category: "",
    message: "",
    priority: "medium"
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const categories = [
    { value: "technical", label: "Technical Support" },
    { value: "billing", label: "Billing & Subscription" },
    { value: "feature", label: "Feature Request" },
    { value: "bug", label: "Bug Report" },
    { value: "general", label: "General Inquiry" },
    { value: "partnership", label: "Partnership" }
  ];

  const priorities = [
    { value: "low", label: "Low", color: "bg-gray-100 text-gray-800" },
    { value: "medium", label: "Medium", color: "bg-yellow-100 text-yellow-800" },
    { value: "high", label: "High", color: "bg-orange-100 text-orange-800" },
    { value: "urgent", label: "Urgent", color: "bg-red-100 text-red-800" }
  ];

  const faqs: FAQ[] = [
    {
      question: "How accurate are the demand forecasts?",
      answer: "Our forecasting models typically achieve 90-95% accuracy, with performance varying by product and region. The accuracy improves with more historical data and during stable market conditions.",
      category: "technical"
    },
    {
      question: "What data formats are supported for upload?",
      answer: "We support CSV, Excel (.xlsx, .xls), and JSON formats. Your data should include columns for date, product name, demand quantity, market price, district, and festival indicators.",
      category: "technical"
    },
    {
      question: "How often are the models updated?",
      answer: "Models are automatically retrained weekly with new data, or you can manually trigger retraining from the Train Model section. We also deploy model improvements monthly.",
      category: "technical"
    },
    {
      question: "Can I export my forecasting results?",
      answer: "Yes, you can export results in multiple formats including PDF reports, Excel spreadsheets, and CSV data files from the Forecast Results and Reports sections.",
      category: "feature"
    },
    {
      question: "What is the pricing structure?",
      answer: "We offer flexible pricing plans based on your usage needs. Please contact our sales team or check the billing section for detailed pricing information.",
      category: "billing"
    },
    {
      question: "How do festival impacts affect forecasts?",
      answer: "Our models incorporate festival data from Tamil Nadu's official calendar, analyzing historical demand patterns during festivals to adjust predictions accordingly.",
      category: "general"
    }
  ];

  const supportTeam = [
    {
      name: "Rajesh Kumar",
      role: "Technical Lead",
      avatar: "👨‍💼",
      expertise: "Model Training & Data Science",
      email: "rajesh@agricast.tn"
    },
    {
      name: "Priya Sharma",
      role: "Customer Success Manager",
      avatar: "👩‍💼",
      expertise: "User Support & Onboarding",
      email: "priya@agricast.tn"
    },
    {
      name: "Mohan Babu",
      role: "Data Engineer",
      avatar: "👨‍💻",
      expertise: "Data Integration & APIs",
      email: "mohan@agricast.tn"
    },
    {
      name: "Lakshmi Narayanan",
      role: "Product Manager",
      avatar: "👩‍💼",
      expertise: "Product Features & Roadmap",
      email: "lakshmi@agricast.tn"
    }
  ];

  const handleInputChange = (field: keyof ContactForm, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitStatus('success');
      setFormData({
        name: "",
        email: "",
        phone: "",
        subject: "",
        category: "",
        message: "",
        priority: "medium"
      });
      
      // Reset success message after 5 seconds
      setTimeout(() => setSubmitStatus('idle'), 5000);
    }, 2000);
  };

  const getPriorityColor = (priority: string) => {
    const p = priorities.find(p => p.value === priority);
    return p ? p.color : "bg-gray-100 text-gray-800";
  };

  return (
    <div className="container mx-auto px-4 py-8 space-y-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="space-y-2"
      >
        <h1 className="text-3xl font-bold">Contact Us</h1>
        <p className="text-muted-foreground">
          Get in touch with our team for support, feedback, or inquiries
        </p>
      </motion.div>

      {/* Contact Information Cards */}
      <div className="grid md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-6 text-center">
            <Mail className="h-8 w-8 mx-auto mb-3 text-blue-600" />
            <h3 className="font-semibold">Email Support</h3>
            <p className="text-sm text-muted-foreground mt-1">support@agricast.tn</p>
            <p className="text-xs text-muted-foreground">24-48 hour response</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6 text-center">
            <Phone className="h-8 w-8 mx-auto mb-3 text-green-600" />
            <h3 className="font-semibold">Phone Support</h3>
            <p className="text-sm text-muted-foreground mt-1">+91-44-1234-5678</p>
            <p className="text-xs text-muted-foreground">Mon-Fri, 9AM-6PM IST</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6 text-center">
            <MapPin className="h-8 w-8 mx-auto mb-3 text-red-600" />
            <h3 className="font-semibold">Office Location</h3>
            <p className="text-sm text-muted-foreground mt-1">Chennai, Tamil Nadu</p>
            <p className="text-xs text-muted-foreground">By appointment only</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6 text-center">
            <Clock className="h-8 w-8 mx-auto mb-3 text-purple-600" />
            <h3 className="font-semibold">Response Time</h3>
            <p className="text-sm text-muted-foreground mt-1">Critical: 2-4 hours</p>
            <p className="text-xs text-muted-foreground">Standard: 24 hours</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Contact Form */}
        <div className="lg:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <MessageSquare className="h-5 w-5" />
                Send us a Message
              </CardTitle>
              <CardDescription>
                Fill out the form below and we'll get back to you as soon as possible
              </CardDescription>
            </CardHeader>
            <CardContent>
              {submitStatus === 'success' && (
                <Alert className="mb-6">
                  <AlertDescription>
                    Thank you for your message! We'll get back to you within 24 hours.
                  </AlertDescription>
                </Alert>
              )}
              
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="name">Full Name *</Label>
                    <Input
                      id="name"
                      value={formData.name}
                      onChange={(e) => handleInputChange('name', e.target.value)}
                      placeholder="Enter your full name"
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email">Email Address *</Label>
                    <Input
                      id="email"
                      type="email"
                      value={formData.email}
                      onChange={(e) => handleInputChange('email', e.target.value)}
                      placeholder="your@email.com"
                      required
                    />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="phone">Phone Number</Label>
                    <Input
                      id="phone"
                      value={formData.phone}
                      onChange={(e) => handleInputChange('phone', e.target.value)}
                      placeholder="+91-98765-43210"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="category">Category *</Label>
                    <Select value={formData.category} onValueChange={(value) => handleInputChange('category', value)}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select category" />
                      </SelectTrigger>
                      <SelectContent>
                        {categories.map(category => (
                          <SelectItem key={category.value} value={category.value}>
                            {category.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="subject">Subject *</Label>
                    <Input
                      id="subject"
                      value={formData.subject}
                      onChange={(e) => handleInputChange('subject', e.target.value)}
                      placeholder="Brief description of your inquiry"
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="priority">Priority</Label>
                    <Select value={formData.priority} onValueChange={(value) => handleInputChange('priority', value)}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {priorities.map(priority => (
                          <SelectItem key={priority.value} value={priority.value}>
                            {priority.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="message">Message *</Label>
                  <Textarea
                    id="message"
                    value={formData.message}
                    onChange={(e) => handleInputChange('message', e.target.value)}
                    placeholder="Provide detailed information about your inquiry..."
                    rows={6}
                    required
                  />
                </div>

                <Button type="submit" disabled={isSubmitting} className="w-full">
                  {isSubmitting ? (
                    "Sending..."
                  ) : (
                    <>
                      <Send className="h-4 w-4 mr-2" />
                      Send Message
                    </>
                  )}
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>

        {/* Support Team & FAQ */}
        <div className="space-y-6">
          {/* Support Team */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Users className="h-5 w-5" />
                Support Team
              </CardTitle>
              <CardDescription>
                Our dedicated team is here to help you
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {supportTeam.map((member, index) => (
                <div key={index} className="flex items-start gap-3 p-3 border rounded-lg">
                  <div className="text-2xl">{member.avatar}</div>
                  <div className="flex-1">
                    <h4 className="font-medium">{member.name}</h4>
                    <p className="text-sm text-muted-foreground">{member.role}</p>
                    <p className="text-xs text-blue-600 mt-1">{member.expertise}</p>
                    <p className="text-xs text-muted-foreground">{member.email}</p>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Quick FAQ */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <HelpCircle className="h-5 w-5" />
                Frequently Asked Questions
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {faqs.slice(0, 3).map((faq, index) => (
                <div key={index} className="border-b pb-3 last:border-b-0">
                  <h4 className="font-medium text-sm mb-1">{faq.question}</h4>
                  <p className="text-xs text-muted-foreground">{faq.answer}</p>
                  <Badge variant="outline" className="mt-2 text-xs">
                    {faq.category}
                  </Badge>
                </div>
              ))}
              <Button variant="outline" size="sm" className="w-full">
                View All FAQs
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Office Hours & Additional Info */}
      <Card>
        <CardHeader>
          <CardTitle>Office Hours & Support Availability</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-3 gap-6">
            <div>
              <h4 className="font-medium mb-2">Technical Support</h4>
              <div className="space-y-1 text-sm text-muted-foreground">
                <p>Monday - Friday: 9:00 AM - 6:00 PM IST</p>
                <p>Saturday: 10:00 AM - 4:00 PM IST</p>
                <p>Sunday: Emergency support only</p>
              </div>
            </div>
            <div>
              <h4 className="font-medium mb-2">Customer Success</h4>
              <div className="space-y-1 text-sm text-muted-foreground">
                <p>Monday - Friday: 9:00 AM - 8:00 PM IST</p>
                <p>Saturday: 10:00 AM - 6:00 PM IST</p>
                <p>Email support available 24/7</p>
              </div>
            </div>
            <div>
              <h4 className="font-medium mb-2">Emergency Support</h4>
              <div className="space-y-1 text-sm text-muted-foreground">
                <p>Critical issues: +91-44-1234-9999</p>
                <p>Available 24/7 for production issues</p>
                <p>Response time: Within 2 hours</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default ContactUs;
