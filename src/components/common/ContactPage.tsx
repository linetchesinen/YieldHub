import { ContactForm } from "@/features/forms/ContactForm"
export default function ContactPage() {
  return (
    <section className="flex flex-col items-center justify-center text-center px-6 py-10 bg-gradient-to-b from-blue-50 to-yellow-50 min-h-screen gap-7">

      <header className="flex flex-col items-center gap-4 max-w-3xl mt-8">
        <h1 className="text-4xl md:text-5xl font-semibold text-gray-900">
          Get in touch with us
        </h1>
        <p className="text-lg text-gray-600 max-w-[500px]">
          Have questions, suggestions, or just want to say hi?  
          Fill out the form below — we’d love to hear from you!
        </p>
      </header>
      <div className="flex w-full max-w-sm flex-col gap-6">
        <ContactForm />
      </div>

      <footer className="mt-12 text-gray-500 text-sm">
        <p>Email: support@yielhub.com</p>
        <p>Nairobi, Kenya</p>
        <p className="mt-4">© {new Date().getFullYear()} YielHub. All rights reserved.</p>
      </footer>
    </section>
  )
}
