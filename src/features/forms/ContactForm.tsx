"use client"

import { useState } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { Loader2, Mail, Phone, MapPin } from "lucide-react"
import { cn } from "@/lib/utils"

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card"
import {
  Field,
  FieldGroup,
  FieldLabel,
  FieldDescription,
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Button } from "@/components/ui/button"

import { contactSchema, type ContactFormValues } from "@/schemas/contactSchema"
// import { sendContactMessage } from "@/services/contactApis"

export function ContactForm({ className, ...props }: React.ComponentProps<"div">) {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
  })

  const [isLoading, setIsLoading] = useState(false)
  const [success, setSuccess] = useState<string | null>(null)

  const onValid = async (data: ContactFormValues) => {
    try {
      setIsLoading(true)
      // const res = await sendContactMessage(data)
      // setSuccess(res.message || "Message sent successfully!")
    } catch (error: any) {
      console.error("Contact submission failed:", error)
      alert(error.response?.data?.message || "Something went wrong, please try again.")
    } finally {
      setIsLoading(false)
    }
  }

  const onInvalid = (errors: any) => console.log("Errors:", errors)

  return (
    <div className={cn("flex flex-col gap-6", className)} {...props}>
      <Card className="max-w-3xl shadow-md ">
        <CardContent>
          <form onSubmit={handleSubmit(onValid, onInvalid)} className="space-y-6">
            <FieldGroup>
              <div className="grid md:grid-cols-2 gap-4">
                <Field>
                  <FieldLabel htmlFor="name">Full Name</FieldLabel>
                  <Input
                    id="name"
                    {...register("name")}
                    placeholder="John Doe"
                    required
                  />
                  {errors.name && (
                    <FieldDescription className="text-red-600">
                      {errors.name.message}
                    </FieldDescription>
                  )}
                </Field>

                <Field>
                  <FieldLabel htmlFor="email">Email Address</FieldLabel>
                  <Input
                    id="email"
                    type="email"
                    {...register("email")}
                    placeholder="you@example.com"
                    required
                  />
                  {errors.email && (
                    <FieldDescription className="text-red-600">
                      {errors.email.message}
                    </FieldDescription>
                  )}
                </Field>
              </div>

              <Field>
                <FieldLabel htmlFor="subject">Subject</FieldLabel>
                <Input
                  id="subject"
                  {...register("subject")}
                  placeholder="Message subject"
                  required
                />
                {errors.subject && (
                  <FieldDescription className="text-red-600">
                    {errors.subject.message}
                  </FieldDescription>
                )}
              </Field>

              <Field>
                <FieldLabel htmlFor="message">Your Message</FieldLabel>
                <Textarea
                  id="message"
                  {...register("message")}
                  placeholder="Type your message here..."
                  rows={5}
                  required
                />
                {errors.message && (
                  <FieldDescription className="text-red-600">
                    {errors.message.message}
                  </FieldDescription>
                )}
              </Field>

              <Field>
                <Button type="submit" className="w-full">
                  {isLoading ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Sending message...
                    </>
                  ) : (
                    "Send Message"
                  )}
                </Button>

                {success && (
                  <FieldDescription className="text-center text-green-600 mt-2">
                    {success}
                  </FieldDescription>
                )}
              </Field>
            </FieldGroup>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}
