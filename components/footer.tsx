"use client"

import Link from "next/link"
import { Heart } from "lucide-react"

const footerLinks = {
  المشروع: [
    { label: "عن عَضُد", href: "#about" },
    { label: "كيف يعمل", href: "#how-it-works" },
    { label: "المميزات", href: "#features" },
    { label: "الفريق", href: "#team" },
  ],
  التواصل: [
    { label: "تواصل معنا", href: "#" },
    { label: "الدعم", href: "#" },
    { label: "الشراكات", href: "#" },
  ],
}

export function Footer() {
  return (
    <footer className="relative pt-20 pb-8">
      {/* Top border gradient */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-border to-transparent" />

      <div className="container mx-auto px-6">
        {/* Main footer content */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand */}
          <div className="lg:col-span-2">
            <Link href="/" className="flex items-center gap-3 mb-6">
              <div className="relative">
                <div className="absolute inset-0 rounded-full bg-primary/30 blur-md" />
                <div className="relative w-10 h-10 rounded-full glass flex items-center justify-center">
                  <span className="text-lg font-bold text-gradient">عَ</span>
                </div>
              </div>
              <span className="text-xl font-bold text-foreground">عَضُد</span>
            </Link>
            <p className="text-muted-foreground max-w-md leading-relaxed mb-6">
              منصة اجتماعية إنسانية تهدف إلى ربط الأشخاص ذوي الإعاقة بمتطوعين قريبين لتسهيل حياتهم اليومية وبناء مجتمع داعم يعتمد على المساعدة المتبادلة.
            </p>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <span>صُنع بـ</span>
              <Heart className="w-4 h-4 text-destructive fill-destructive" />
              <span>من أجل مجتمع أفضل</span>
            </div>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h3 className="font-semibold text-foreground mb-4">{title}</h3>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-muted-foreground hover:text-foreground transition-colors text-sm"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="pt-8 border-t border-border/50">
          <div className="flex items-center justify-center">
            <p className="text-sm text-muted-foreground">
              © {new Date().getFullYear()} عَضُد | Adud. جميع الحقوق محفوظة.
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}
