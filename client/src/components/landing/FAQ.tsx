import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

export default function FAQ() {
  const faqs = [
    {
      question: "Do you offer ongoing support or unlimited edits?",
      answer: "No. I work on a project and renewal basis. There are no retainers or unlimited edits."
    },
    {
      question: "What’s included in the annual renewal?",
      answer: "Domain renewal, hosting + SSL continuity, and one structured site overhaul delivered once per year."
    },
    {
      question: "What if I need small changes during the year?",
      answer: "Minor updates are billed per request at USD $80. Requests submitted together count as one change."
    },
    {
      question: "Does the annual overhaul include new pages or redesigns?",
      answer: "No. The overhaul refreshes existing structure only. New pages or features are quoted separately."
    },
    {
      question: "How fast can this be done?",
      answer: "Typically 1-2 weeks depending on the package. The One-Page Design is usually ready in 5 business days. The full System takes about 10-14 days."
    },
    {
      question: "Can the Telegram bot be bilingual (English/Chinese)?",
      answer: "Yes, we can structure the bot to ask for language preference at the start and branch the flow accordingly. This is part of the 'Telegram Bot System' package."
    },
    {
      question: "Can this work without ads?",
      answer: "Yes, if you have organic traffic (social media, content, referrals). However, the system works best when you have a steady stream of curious visitors to filter."
    }
  ];

  return (
    <section id="faq" className="py-24 bg-white border-t border-slate-100">
      <div className="container mx-auto px-4 md:px-6 max-w-3xl">
        <h2 className="text-3xl font-bold text-slate-900 mb-8 text-center">Frequently Asked Questions</h2>
        
        <Accordion type="single" collapsible className="w-full">
          {faqs.map((faq, index) => (
            <AccordionItem key={index} value={`item-${index}`} className="border-b-slate-100">
              <AccordionTrigger className="text-left text-slate-800 hover:text-primary font-medium text-lg py-4">
                {faq.question}
              </AccordionTrigger>
              <AccordionContent className="text-slate-500 leading-relaxed pb-6">
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
