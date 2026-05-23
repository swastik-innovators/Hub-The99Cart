"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

const FAQS = [
  {
    question: "How do I download the digital products after purchase?",
    answer: "Immediately after your purchase is completed, you will receive an email with a secure download link. You can also access all your past purchases at any time by logging into your 99cart account and navigating to the 'My Downloads' section."
  },
  {
    question: "Are the UI kits and templates royalty-free?",
    answer: "Yes! All products on 99cart come with a standard commercial license. This means you can use them for personal and commercial projects, including client work. However, reselling the raw source files is strictly prohibited."
  },
  {
    question: "Do you offer refunds if I am not satisfied?",
    answer: "Since digital products cannot be returned, we generally do not offer refunds. However, if a product is technically defective, corrupted, or not as described, please contact our support team within 14 days, and we will issue a full refund."
  },
  {
    question: "Can I use the source code for multiple projects?",
    answer: "Our standard license covers a single end product. If you plan to use the source code or template for multiple distinct projects or clients, you will need to purchase an extended license."
  }
];

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleFaq = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="w-full max-w-3xl mx-auto space-y-4">
      {FAQS.map((faq, index) => (
        <div 
          key={index}
          className="border border-border rounded-xl bg-background overflow-hidden transition-all duration-200"
        >
          <button
            onClick={() => toggleFaq(index)}
            className="w-full flex items-center justify-between p-6 text-left focus:outline-none"
          >
            <span className="font-bold text-foreground text-lg">{faq.question}</span>
            <ChevronDown 
              className={cn(
                "w-5 h-5 text-muted transition-transform duration-300",
                openIndex === index ? "transform rotate-180" : ""
              )} 
            />
          </button>
          
          <div 
            className={cn(
              "grid transition-all duration-300 ease-in-out",
              openIndex === index ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
            )}
          >
            <div className="overflow-hidden">
              <div className="p-6 pt-0 text-muted leading-relaxed">
                {faq.answer}
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
