import { cn } from "@/lib/utils";
import { InputHTMLAttributes, TextareaHTMLAttributes, SelectHTMLAttributes } from "react";

export function Label({ children, htmlFor }: { children: React.ReactNode; htmlFor?: string }) {
  return (
    <label htmlFor={htmlFor} className="mb-1.5 block text-sm font-semibold text-[#3f4945]">
      {children}
    </label>
  );
}

export function Input({ className, ...props }: InputHTMLAttributes<HTMLInputElement>) {
  return (
    <input
      className={cn(
        "h-10 w-full rounded-md border border-[#bfc9c4] bg-white px-3 text-sm text-foreground outline-none transition placeholder:text-[#8b928f] focus:border-primary focus:ring-2 focus:ring-[#94d3c1]/50",
        className
      )}
      {...props}
    />
  );
}

export function Textarea({ className, ...props }: TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return (
    <textarea
      className={cn(
        "min-h-24 w-full rounded-md border border-[#bfc9c4] bg-white px-3 py-2 text-sm text-foreground outline-none transition placeholder:text-[#8b928f] focus:border-primary focus:ring-2 focus:ring-[#94d3c1]/50",
        className
      )}
      {...props}
    />
  );
}

export function Select({ className, ...props }: SelectHTMLAttributes<HTMLSelectElement>) {
  return (
    <select
      className={cn(
        "h-10 w-full rounded-md border border-[#bfc9c4] bg-white px-3 text-sm text-foreground outline-none transition focus:border-primary focus:ring-2 focus:ring-[#94d3c1]/50",
        className
      )}
      {...props}
    />
  );
}
