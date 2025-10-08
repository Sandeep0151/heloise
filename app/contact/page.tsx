"use client"

import type React from "react"

import { motion, useInView } from "framer-motion"
import { useRef, useState } from "react"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"

export default function ContactPage() {
  const formRef = useRef(null)
  const infoRef = useRef(null)
  const formInView = useInView(formRef, { once: true })
  const infoInView = useInView(infoRef, { once: true })

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log("[v0] Form submitted:", formData)
    // Handle form submission
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }))
  }

  return (
    <main className="bg-[#0a1628] text-[#f5f1e8] min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[50vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="/luxury-boutique-interior-consultation-area.jpg"
            alt="Contact Us"
            className="w-full h-full object-cover opacity-20"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#0a1628]/70 via-[#0a1628]/80 to-[#0a1628]" />
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="relative z-10 text-center px-6"
        >
          <p className="text-[#d4af37] text-sm tracking-[0.3em] uppercase mb-4">Get In Touch</p>
          <h1 className="font-serif text-5xl md:text-7xl text-[#f5f1e8] mb-6">Contact Us</h1>
          <p className="text-[#f5f1e8]/70 text-lg max-w-2xl mx-auto leading-relaxed">
            We'd love to hear from you. Reach out for inquiries, appointments, or just to say hello.
          </p>
        </motion.div>
      </section>

      {/* Contact Content */}
      <section className="py-24 px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {/* Contact Form */}
            <motion.div
              ref={formRef}
              initial={{ opacity: 0, x: -50 }}
              animate={formInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8 }}
            >
              <h2 className="font-serif text-3xl md:text-4xl text-[#f5f1e8] mb-8">Send Us a Message</h2>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-sm text-[#f5f1e8]/70 mb-2 tracking-wide">
                    Full Name
                  </label>
                  <Input
                    id="name"
                    name="name"
                    type="text"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full bg-[#0d1d35] border-[#d4af37]/20 text-[#f5f1e8] focus:border-[#d4af37] transition-colors duration-300 h-12"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm text-[#f5f1e8]/70 mb-2 tracking-wide">
                    Email Address
                  </label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full bg-[#0d1d35] border-[#d4af37]/20 text-[#f5f1e8] focus:border-[#d4af37] transition-colors duration-300 h-12"
                  />
                </div>

                <div>
                  <label htmlFor="phone" className="block text-sm text-[#f5f1e8]/70 mb-2 tracking-wide">
                    Phone Number
                  </label>
                  <Input
                    id="phone"
                    name="phone"
                    type="tel"
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full bg-[#0d1d35] border-[#d4af37]/20 text-[#f5f1e8] focus:border-[#d4af37] transition-colors duration-300 h-12"
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm text-[#f5f1e8]/70 mb-2 tracking-wide">
                    Message
                  </label>
                  <Textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={6}
                    className="w-full bg-[#0d1d35] border-[#d4af37]/20 text-[#f5f1e8] focus:border-[#d4af37] transition-colors duration-300 resize-none"
                  />
                </div>

                <Button
                  type="submit"
                  className="w-full bg-[#d4af37] text-[#0a1628] hover:bg-[#f5f1e8] transition-all duration-300 h-12 text-base tracking-wide font-medium"
                >
                  Send Message
                </Button>
              </form>
            </motion.div>

            {/* Contact Information */}
            <motion.div
              ref={infoRef}
              initial={{ opacity: 0, x: 50 }}
              animate={infoInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="space-y-12"
            >
              <div>
                <h2 className="font-serif text-3xl md:text-4xl text-[#f5f1e8] mb-8">Visit Our Showroom</h2>
                <p className="text-[#f5f1e8]/70 leading-relaxed mb-8">
                  Experience our collection in person. Book a private consultation with our style experts.
                </p>

                <div className="space-y-8">
                  <div className="border-l-2 border-[#d4af37] pl-6">
                    <h3 className="text-[#d4af37] text-sm tracking-[0.2em] uppercase mb-2">Address</h3>
                    <p className="text-[#f5f1e8] text-lg">
                      123 Madison Avenue
                      <br />
                      New York, NY 10016
                      <br />
                      United States
                    </p>
                  </div>

                  <div className="border-l-2 border-[#d4af37] pl-6">
                    <h3 className="text-[#d4af37] text-sm tracking-[0.2em] uppercase mb-2">Phone</h3>
                    <p className="text-[#f5f1e8] text-lg">+1 (212) 555-0123</p>
                  </div>

                  <div className="border-l-2 border-[#d4af37] pl-6">
                    <h3 className="text-[#d4af37] text-sm tracking-[0.2em] uppercase mb-2">Email</h3>
                    <p className="text-[#f5f1e8] text-lg">hello@luxuryworkwear.com</p>
                  </div>

                  <div className="border-l-2 border-[#d4af37] pl-6">
                    <h3 className="text-[#d4af37] text-sm tracking-[0.2em] uppercase mb-2">Hours</h3>
                    <p className="text-[#f5f1e8] text-lg">
                      Monday - Friday: 10:00 AM - 7:00 PM
                      <br />
                      Saturday: 11:00 AM - 6:00 PM
                      <br />
                      Sunday: By Appointment Only
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-[#0d1d35] p-8 border border-[#d4af37]/20">
                <h3 className="font-serif text-2xl text-[#f5f1e8] mb-4">Book a Private Consultation</h3>
                <p className="text-[#f5f1e8]/70 mb-6 leading-relaxed">
                  Schedule a one-on-one session with our expert stylists to find your perfect pieces.
                </p>
                <Button className="w-full bg-transparent border-2 border-[#d4af37] text-[#d4af37] hover:bg-[#d4af37] hover:text-[#0a1628] transition-all duration-300 h-12">
                  Schedule Appointment
                </Button>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="py-16 px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="h-[500px] bg-[#0d1d35] border border-[#d4af37]/20 flex items-center justify-center"
          >
            <p className="text-[#f5f1e8]/50 text-lg">Map Integration Placeholder</p>
          </motion.div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
