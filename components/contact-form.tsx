"use client"

import { useState, useRef, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Send, CheckCircle, X } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { useToast } from "@/hooks/use-toast"

const fieldClass =
  "min-h-12 rounded-xl border-md-outline/40 bg-md-surface px-4 text-base text-md-on-background placeholder:text-md-on-surface-variant/70 focus-visible:border-md-on-background focus-visible:ring-0 focus-visible:ring-offset-0"

export function ContactForm() {
  const { toast } = useToast()
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [showSuccessModal, setShowSuccessModal] = useState(false)
  const formRef = useRef<HTMLFormElement>(null)
  const successCloseButtonRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (showSuccessModal) {
      const timeoutId = window.setTimeout(() => {
        successCloseButtonRef.current?.focus()
      }, 150)
      return () => window.clearTimeout(timeoutId)
    }
  }, [showSuccessModal])

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (!formRef.current) return
    setIsSubmitting(true)
    const formData = new FormData(formRef.current)

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Object.fromEntries(formData.entries())),
      })
      const data = await response.json().catch(() => ({}))
      if (!response.ok) throw new Error(data.error || "Failed to send message")
      setShowSuccessModal(true)
      formRef.current.reset()
    } catch (error) {
      toast({
        title: "Error",
        description: error instanceof Error && error.message ? error.message : "Failed to send message. Please try again later.",
        variant: "destructive",
      })
      console.error("Submission error:", error)
    } finally {
      setIsSubmitting(false)
    }
  }

  const closeSuccessModal = () => setShowSuccessModal(false)

  return (
    <>
      <form ref={formRef} onSubmit={handleSubmit} className="space-y-5" aria-label="Contact form">
        {/* Hidden fields for FormSubmit configuration */}
        {/* Spam trap: hidden from people, bots fill it in */}
        <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
          <label htmlFor="contact-website">Website</label>
          <input id="contact-website" name="website" type="text" tabIndex={-1} autoComplete="off" />
        </div>

        <div className="space-y-1.5">
          <label htmlFor="contact-name" className="block text-sm font-bold text-md-on-background">
            Name
          </label>
          <Input id="contact-name" name="name" placeholder="Your full name" required className={fieldClass} />
        </div>
        <div className="space-y-1.5">
          <label htmlFor="contact-email" className="block text-sm font-bold text-md-on-background">
            Email
          </label>
          <Input id="contact-email" name="email" type="email" placeholder="name@example.com" required className={fieldClass} />
        </div>
        <div className="space-y-1.5">
          <label htmlFor="contact-subject" className="block text-sm font-bold text-md-on-background">
            Subject
          </label>
          <Input id="contact-subject" name="subject" placeholder="What would you like to discuss?" required className={fieldClass} />
        </div>
        <div className="space-y-1.5">
          <label htmlFor="contact-message" className="block text-sm font-bold text-md-on-background">
            Message
          </label>
          <Textarea
            id="contact-message"
            name="message"
            placeholder="Share the details of your project or question"
            rows={5}
            required
            className={fieldClass}
          />
        </div>
        <Button
          type="submit"
          disabled={isSubmitting}
          className="btn-primary inline-flex h-auto w-full items-center justify-center px-5 py-2.5 disabled:opacity-50"
        >
          {isSubmitting ? (
            "Sending…"
          ) : (
            <>
              Send message <Send className="ml-2 h-4 w-4" />
            </>
          )}
        </Button>
      </form>

      {/* Success modal */}
      <AnimatePresence>
        {showSuccessModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-md-on-background/40 p-4 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
            aria-labelledby="contact-success-title"
            aria-describedby="contact-success-description"
            onClick={closeSuccessModal}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 16 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 16 }}
              transition={{ type: "spring", damping: 24, stiffness: 300 }}
              className="relative w-full max-w-md overflow-hidden rounded-[20px] bg-md-surface shadow-[0_24px_60px_rgba(0,0,0,0.18)]"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={closeSuccessModal}
                className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full text-md-on-surface-variant transition-colors hover:bg-md-surface-variant/60 hover:text-md-on-background"
                aria-label="Close"
                ref={successCloseButtonRef}
              >
                <X className="h-4 w-4" />
              </button>

              <div className="p-8 text-center">
                <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-full bg-accent/15">
                  <CheckCircle className="h-7 w-7 text-accent" />
                </div>
                <h3 id="contact-success-title" className="text-2xl font-bold tracking-[-0.02em] text-md-on-background">
                  Message sent
                </h3>
                <p id="contact-success-description" className="mt-2 text-[15px] text-md-on-surface-variant">
                  Thanks for reaching out! I&rsquo;ll get back to you as soon as possible.
                </p>
                <Button
                  onClick={closeSuccessModal}
                  className="btn-primary mt-6 inline-flex items-center px-6 py-2.5"
                >
                  Done
                </Button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
