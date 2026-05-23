import Image from "next/image";
import type { BrandContent, FooterContent, ContactContent } from "@/types/content";

export default function Footer({
  brand, footer, contact,
}: {
  brand: BrandContent;
  footer: FooterContent;
  contact: ContactContent;
}) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#0a2a16] text-gray-400">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-10">
          <div>
            <div className="flex items-center gap-3 mb-4">
              {brand.logoImage ? (
                <Image src={brand.logoImage} alt="Logo" width={40} height={40} className="rounded-full object-cover" />
              ) : (
                <div className="w-10 h-10 rounded-full bg-[#d97706] flex items-center justify-center text-white font-bold text-lg">
                  {brand.logoText}
                </div>
              )}
              <div>
                <p className="text-white font-bold text-sm leading-tight">{brand.companyName}</p>
                <p className="text-[#d97706] text-xs leading-tight tracking-wide">{brand.tagline}</p>
              </div>
            </div>
            <p className="text-sm leading-relaxed max-w-xs">{footer.tagline}</p>
          </div>

          <div>
            <h4 className="text-white font-semibold text-sm mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              {[
                { label: "Services", href: "#services" },
                { label: "Why Choose Us", href: "#why-us" },
                { label: "Testimonials", href: "#testimonials" },
                { label: "Contact Us", href: "#contact" },
              ].map((l) => (
                <li key={l.href}>
                  <a href={l.href} className="hover:text-[#d97706] transition-colors duration-200">{l.label}</a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold text-sm mb-4">Contact Info</h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-2"><span className="text-[#d97706] mt-0.5">📞</span><span>{contact.phone}</span></li>
              <li className="flex items-start gap-2"><span className="text-[#d97706] mt-0.5">✉️</span><span>{contact.email}</span></li>
              <li className="flex items-start gap-2"><span className="text-[#d97706] mt-0.5">📍</span><span>{contact.address}</span></li>
              <li className="flex items-start gap-2"><span className="text-[#d97706] mt-0.5">🕐</span><span>{contact.hours}</span></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
          <p>© {currentYear} {brand.companyName}. All rights reserved.</p>
          <p>Company Reg. No: {footer.companyReg}</p>
        </div>
      </div>
    </footer>
  );
}
