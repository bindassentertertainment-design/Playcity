'use client'

import { useEffect } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import ThemeToggle from '@/components/ThemeToggle'

export default function TermsOfService() {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [])

  return (
    <main>
      {/* Logo Header */}
      <div className="fixed top-0 left-0 right-0 z-50 backdrop-blur-md dark:bg-dark-bg/70 bg-light-bg/70 border-b dark:border-white/10 border-gray-300/20">
        <div className="container h-[80px] flex items-center">
          <Link
            href="/"
            className="flex items-center gap-3 md:gap-4 group relative z-10 px-3 py-2 rounded-xl transition-all duration-300 dark:hover:bg-white/5 hover:bg-gray-100/50"
          >
            <div className="relative group/logo">
              <div className="relative w-12 h-12 md:w-14 md:h-14 transition-all duration-300 group-hover:scale-110">
                <div className="relative w-full h-full">
                  <Image
                    src="/playcity-logo.png"
                    alt="PlayCity Logo"
                    width={56}
                    height={56}
                    className="w-full h-full object-contain drop-shadow-[0_0_15px_rgba(0,240,255,0.6)] transition-all duration-300 group-hover:drop-shadow-[0_0_25px_rgba(0,240,255,0.9)]"
                    style={{
                      filter: 'brightness(1.05) contrast(1.1) saturate(1.15)',
                    }}
                    priority
                  />
                </div>
                <div className="absolute -inset-1 dark:bg-gradient-1 bg-gradient-1-light opacity-30 blur-xl -z-10 animate-pulse-slow group-hover:opacity-50 transition-opacity duration-300 rounded-lg"></div>
                <div className="absolute -inset-0.5 dark:bg-gradient-2 bg-gradient-2-light opacity-15 blur-lg -z-10 animate-pulse-slow group-hover:opacity-25 transition-opacity duration-300 rounded-lg" style={{ animationDelay: '0.5s' }}></div>
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-lg overflow-hidden pointer-events-none">
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent dark:via-primary/20 via-primary-light-mode/20 to-transparent animate-shimmer"></div>
                </div>
              </div>
              <div className="absolute inset-0 rounded-full border-2 dark:border-primary/30 border-primary-light-mode/30 opacity-0 group-hover/logo:opacity-100 transition-opacity duration-300 animate-spin-slow -z-10" style={{ animationDuration: '3s' }}></div>
            </div>
            <div className="flex flex-col">
              <span className="font-display font-bold text-xl md:text-2xl dark:bg-gradient-1 bg-gradient-1-light bg-clip-text text-transparent group-hover:scale-105 transition-transform duration-300 tracking-tight drop-shadow-[0_0_10px_rgba(99,102,241,0.3)]">
                PlayCity
              </span>
              <span className="text-[10px] md:text-xs dark:text-primary-light/80 text-primary-light-mode/80 font-medium tracking-wider">
                Your Gaming Universe
              </span>
            </div>
          </Link>
        </div>
      </div>

      <div className="min-h-screen dark:bg-dark-bg bg-light-bg pt-[100px] pb-20 relative">
        {/* Background Gradient Effects - Only in dark mode */}
        <div className="absolute inset-0 -z-10 overflow-hidden dark:block hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-primary/15 via-transparent to-secondary/15"></div>
          <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary rounded-full blur-[120px] opacity-15"></div>
          <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-secondary rounded-full blur-[120px] opacity-15"></div>
        </div>

        <div className="container relative z-10">
          {/* Header */}
          <div className="text-center mb-12">
            <h1 className="font-display text-[clamp(2.5rem,6vw,4rem)] font-bold mb-4 dark:bg-gradient-1 bg-gradient-1-light bg-clip-text text-transparent">
              Terms of Service
            </h1>
            <p className="dark:text-text-secondary text-text-secondary-light text-lg">
              Last updated: October 26, 2023
            </p>
          </div>

          {/* Content */}
          <div className="max-w-4xl mx-auto">
            <div
              className="p-8 md:p-12 rounded-2xl backdrop-blur-md border dark:bg-white/5 bg-gray-900/5 dark:border-white/10 border-gray-300/20"
              style={{
                boxShadow: '0 8px 32px rgba(0, 0, 0, 0.3), inset 0 1px 0 rgba(255, 255, 255, 0.1)',
              }}
            >
              <div className="prose dark:prose-invert max-w-none">
                {/* Introduction */}
                <section className="mb-8">
                  <p className="dark:text-text-secondary text-text-secondary-light leading-relaxed mb-4">
                    These Terms of Service (&quot;Terms&quot;) govern your access to and use of the PlayCity Games mobile application and website (collectively, the &quot;Service&quot;) operated by PlayCity Games (&quot;we,&quot; &quot;us,&quot; or &quot;our&quot;).
                  </p>
                  <p className="dark:text-text-secondary text-text-secondary-light leading-relaxed mb-4">
                    By accessing or using our Service, you agree to be bound by these Terms. If you disagree with any part of these terms, then you may not access the Service.
                  </p>
                  <p className="dark:text-text-secondary text-text-secondary-light leading-relaxed">
                    Our Service is provided to you &quot;as is&quot; and &quot;as available&quot; for your personal, non-commercial use, subject to your compliance with these Terms.
                  </p>
                </section>

                {/* Acceptance of Terms */}
                <section className="mb-8">
                  <h2 className="text-2xl md:text-3xl font-bold dark:text-text-primary text-text-primary-light mb-4 dark:bg-gradient-1 bg-gradient-1-light bg-clip-text text-transparent">
                    Acceptance of Terms
                  </h2>
                  <p className="dark:text-text-secondary text-text-secondary-light leading-relaxed mb-4">
                    By downloading, installing, accessing, or using our Service, you acknowledge that you have read, understood, and agree to be bound by these Terms and our Privacy Policy, which is incorporated herein by reference.
                  </p>
                  <p className="dark:text-text-secondary text-text-secondary-light leading-relaxed">
                    If you do not agree to these Terms, you must not use our Service. We reserve the right to modify these Terms at any time, and such modifications shall be effective immediately upon posting.
                  </p>
                </section>

                {/* Use License */}
                <section className="mb-8">
                  <h2 className="text-2xl md:text-3xl font-bold dark:text-text-primary text-text-primary-light mb-4 dark:bg-gradient-1 bg-gradient-1-light bg-clip-text text-transparent">
                    Use License
                  </h2>
                  <p className="dark:text-text-secondary text-text-secondary-light leading-relaxed mb-4">
                    Permission is granted to temporarily download one copy of our mobile application for personal, non-commercial transitory viewing only. This is the grant of a license, not a transfer of title, and under this license you may not:
                  </p>
                    <ul className="list-disc list-inside space-y-2 dark:text-text-secondary text-text-secondary-light ml-4 mb-4">
                    <li>Modify or copy the materials or software</li>
                    <li>Use the materials for any commercial purpose or for any public display</li>
                    <li>Attempt to reverse engineer, decompile, or disassemble the software</li>
                    <li>Remove any copyright or other proprietary notations from the materials</li>
                    <li>Transfer the materials to another person or &quot;mirror&quot; the materials on any other server</li>
                  </ul>
                  <p className="dark:text-text-secondary text-text-secondary-light leading-relaxed">
                    This license shall automatically terminate if you violate any of these restrictions and may be terminated by us at any time. Upon terminating your viewing of these materials or upon the termination of this license, you must destroy any downloaded materials in your possession.
                  </p>
                </section>

                {/* User Accounts */}
                <section className="mb-8">
                  <h2 className="text-2xl md:text-3xl font-bold dark:text-text-primary text-text-primary-light mb-4 dark:bg-gradient-1 bg-gradient-1-light bg-clip-text text-transparent">
                    User Accounts
                  </h2>
                  <p className="dark:text-text-secondary text-text-secondary-light leading-relaxed mb-4">
                    Some features of our Service may require you to create an account. When you create an account, you agree to:
                  </p>
                    <ul className="list-disc list-inside space-y-2 dark:text-text-secondary text-text-secondary-light ml-4 mb-4">
                    <li>Provide accurate, current, and complete information</li>
                    <li>Maintain and promptly update your account information</li>
                    <li>Maintain the security of your password and identification</li>
                    <li>Accept all responsibility for activities that occur under your account</li>
                    <li>Notify us immediately of any unauthorized use of your account</li>
                  </ul>
                  <p className="dark:text-text-secondary text-text-secondary-light leading-relaxed">
                    You are responsible for safeguarding the password and for all activities that occur under your account. We reserve the right to suspend or terminate accounts that violate these Terms.
                  </p>
                </section>

                {/* Prohibited Uses */}
                <section className="mb-8">
                  <h2 className="text-2xl md:text-3xl font-bold dark:text-text-primary text-text-primary-light mb-4 dark:bg-gradient-1 bg-gradient-1-light bg-clip-text text-transparent">
                    Prohibited Uses
                  </h2>
                  <p className="dark:text-text-secondary text-text-secondary-light leading-relaxed mb-4">
                    You agree not to use the Service:
                  </p>
                    <ul className="list-disc list-inside space-y-2 dark:text-text-secondary text-text-secondary-light ml-4 mb-4">
                    <li>In any way that violates any applicable national or international law or regulation</li>
                    <li>To transmit, or procure the sending of, any advertising or promotional material without our prior written consent</li>
                    <li>To impersonate or attempt to impersonate the company, a company employee, another user, or any other person or entity</li>
                    <li>In any way that infringes upon the rights of others, or in any way is illegal, threatening, fraudulent, or harmful</li>
                    <li>To engage in any other conduct that restricts or inhibits anyone&apos;s use or enjoyment of the Service</li>
                  </ul>
                </section>

                {/* Intellectual Property */}
                <section className="mb-8">
                  <h2 className="text-2xl md:text-3xl font-bold dark:text-text-primary text-text-primary-light mb-4 dark:bg-gradient-1 bg-gradient-1-light bg-clip-text text-transparent">
                    Intellectual Property Rights
                  </h2>
                  <p className="dark:text-text-secondary text-text-secondary-light leading-relaxed mb-4">
                    The Service and its original content, features, and functionality are and will remain the exclusive property of PlayCity Games and its licensors. The Service is protected by copyright, trademark, and other laws.
                  </p>
                  <p className="dark:text-text-secondary text-text-secondary-light leading-relaxed">
                    Our trademarks and trade dress may not be used in connection with any product or service without our prior written consent. All other trademarks, service marks, graphics, and logos used in connection with our Service are the property of their respective owners.
                  </p>
                </section>

                {/* In-App Purchases */}
                <section className="mb-8">
                  <h2 className="text-2xl md:text-3xl font-bold dark:text-text-primary text-text-primary-light mb-4 dark:bg-gradient-1 bg-gradient-1-light bg-clip-text text-transparent">
                    In-App Purchases
                  </h2>
                  <p className="dark:text-text-secondary text-text-secondary-light leading-relaxed mb-4">
                    Our Service may include the ability to purchase virtual items, currency, or other digital content (&quot;In-App Purchases&quot;). By making an In-App Purchase, you agree to pay all charges associated with your purchase.
                  </p>
                  <p className="dark:text-text-secondary text-text-secondary-light leading-relaxed mb-4">
                    All In-App Purchases are final and non-refundable, except as required by law or as otherwise stated in our refund policy. Virtual items have no monetary value and cannot be exchanged for real money.
                  </p>
                  <p className="dark:text-text-secondary text-text-secondary-light leading-relaxed">
                    Prices for In-App Purchases may vary by location and are subject to change without notice. You are responsible for any applicable taxes.
                  </p>
                </section>

                {/* Disclaimer */}
                <section className="mb-8">
                  <h2 className="text-2xl md:text-3xl font-bold dark:text-text-primary text-text-primary-light mb-4 dark:bg-gradient-1 bg-gradient-1-light bg-clip-text text-transparent">
                    Disclaimer
                  </h2>
                  <p className="dark:text-text-secondary text-text-secondary-light leading-relaxed mb-4">
                    The materials on our Service are provided on an &apos;as is&apos; basis. PlayCity Games makes no warranties, expressed or implied, and hereby disclaims and negates all other warranties including, without limitation, implied warranties or conditions of merchantability, fitness for a particular purpose, or non-infringement of intellectual property or other violation of rights.
                  </p>
                  <p className="dark:text-text-secondary text-text-secondary-light leading-relaxed">
                    Further, PlayCity Games does not warrant or make any representations concerning the accuracy, likely results, or reliability of the use of the materials on its Service or otherwise relating to such materials or on any sites linked to this Service.
                  </p>
                </section>

                {/* Limitations */}
                <section className="mb-8">
                  <h2 className="text-2xl md:text-3xl font-bold dark:text-text-primary text-text-primary-light mb-4 dark:bg-gradient-1 bg-gradient-1-light bg-clip-text text-transparent">
                    Limitations
                  </h2>
                  <p className="dark:text-text-secondary text-text-secondary-light leading-relaxed mb-4">
                    In no event shall PlayCity Games or its suppliers be liable for any damages (including, without limitation, damages for loss of data or profit, or due to business interruption) arising out of the use or inability to use the materials on our Service, even if PlayCity Games or a PlayCity Games authorized representative has been notified orally or in writing of the possibility of such damage.
                  </p>
                  <p className="dark:text-text-secondary text-text-secondary-light leading-relaxed">
                    Because some jurisdictions do not allow limitations on implied warranties, or limitations of liability for consequential or incidental damages, these limitations may not apply to you.
                  </p>
                </section>

                {/* Termination */}
                <section className="mb-8">
                  <h2 className="text-2xl md:text-3xl font-bold dark:text-text-primary text-text-primary-light mb-4 dark:bg-gradient-1 bg-gradient-1-light bg-clip-text text-transparent">
                    Termination
                  </h2>
                  <p className="dark:text-text-secondary text-text-secondary-light leading-relaxed mb-4">
                    We may terminate or suspend your account and bar access to the Service immediately, without prior notice or liability, under our sole discretion, for any reason whatsoever and without limitation, including but not limited to a breach of the Terms.
                  </p>
                  <p className="dark:text-text-secondary text-text-secondary-light leading-relaxed">
                    If you wish to terminate your account, you may simply discontinue using the Service. All provisions of the Terms which by their nature should survive termination shall survive termination, including, without limitation, ownership provisions, warranty disclaimers, indemnity, and limitations of liability.
                  </p>
                </section>

                {/* Changes to Terms */}
                <section className="mb-8">
                  <h2 className="text-2xl md:text-3xl font-bold dark:text-text-primary text-text-primary-light mb-4 dark:bg-gradient-1 bg-gradient-1-light bg-clip-text text-transparent">
                    Changes to Terms
                  </h2>
                  <p className="dark:text-text-secondary text-text-secondary-light leading-relaxed mb-4">
                    We reserve the right, at our sole discretion, to modify or replace these Terms at any time. If a revision is material, we will provide at least 30 days notice prior to any new terms taking effect.
                  </p>
                  <p className="dark:text-text-secondary text-text-secondary-light leading-relaxed">
                    What constitutes a material change will be determined at our sole discretion. By continuing to access or use our Service after any revisions become effective, you agree to be bound by the revised terms.
                  </p>
                </section>

                {/* Governing Law */}
                <section className="mb-8">
                  <h2 className="text-2xl md:text-3xl font-bold dark:text-text-primary text-text-primary-light mb-4 dark:bg-gradient-1 bg-gradient-1-light bg-clip-text text-transparent">
                    Governing Law
                  </h2>
                  <p className="dark:text-text-secondary text-text-secondary-light leading-relaxed">
                    These Terms shall be interpreted and governed by the laws of the jurisdiction in which PlayCity Games operates, without regard to its conflict of law provisions. Our failure to enforce any right or provision of these Terms will not be considered a waiver of those rights.
                  </p>
                </section>

                {/* Contact Us */}
                <section className="mb-8">
                  <h2 className="text-2xl md:text-3xl font-bold dark:text-text-primary text-text-primary-light mb-4 dark:bg-gradient-1 bg-gradient-1-light bg-clip-text text-transparent">
                    Contact Us
                  </h2>
                  <p className="dark:text-text-secondary text-text-secondary-light leading-relaxed mb-4">
                    If you have any questions about these Terms of Service, please contact us at{' '}
                    <a
                      href="mailto:wecare.playcity@gmail.com"
                      className="dark:text-primary-light text-primary-light-mode hover:dark:text-primary hover:text-primary-light-mode transition-colors duration-300 underline"
                    >
                      wecare.playcity@gmail.com
                    </a>
                    .
                  </p>
                </section>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}

