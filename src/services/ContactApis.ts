import axios from "axios"
import type { ContactFormValues } from "@/schemas/contactSchema"

export const sendContactMessage = async (data: ContactFormValues) => {
  const res = await axios.post("/api/contact", data)
  return res.data
}
