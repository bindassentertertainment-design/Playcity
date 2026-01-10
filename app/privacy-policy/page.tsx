'use client'

import { useEffect } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import ThemeToggle from '@/components/ThemeToggle'

export default function PrivacyPolicy() {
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
              Privacy Policy
            </h1>
            <p className="dark:text-text-secondary text-text-secondary-light text-lg">
              Last updated: April 18, 2022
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
                    PlayCity Games built the PlayCity Games app as a Free app. This SERVICE is provided by PlayCity Games at no cost and is intended for use as is.
                  </p>
                  <p className="dark:text-text-secondary text-text-secondary-light leading-relaxed mb-4">
                    This page is used to inform visitors regarding my policies with the collection, use, and disclosure of Personal Information if anyone decided to use my Service.
                  </p>
                  <p className="dark:text-text-secondary text-text-secondary-light leading-relaxed mb-4">
                    If you choose to use my Service, then you agree to the collection and use of information in relation to this policy. The Personal Information that I collect is used for providing and improving the Service. I will not use or share your information with anyone except as described in this Privacy Policy.
                  </p>
                  <p className="dark:text-text-secondary text-text-secondary-light leading-relaxed">
                    The terms used in this Privacy Policy have the same meanings as in our Terms and Conditions, which are accessible at PlayCity Games unless otherwise defined in this Privacy Policy.
                  </p>
                </section>

                {/* Information Collection and Use */}
                <section className="mb-8">
                  <h2 className="text-2xl md:text-3xl font-bold dark:text-text-primary text-text-primary-light mb-4 dark:bg-gradient-1 bg-gradient-1-light bg-clip-text text-transparent">
                    Information Collection and Use
                  </h2>
                  <p className="dark:text-text-secondary text-text-secondary-light leading-relaxed mb-4">
                    For a better experience, while using our Service, I may require you to provide us with certain personally identifiable information. The information that I request will be retained on your device and is not collected by me in any way.
                  </p>
                  <p className="dark:text-text-secondary text-text-secondary-light leading-relaxed mb-4">
                    The app does use third-party services that may collect information used to identify you.
                  </p>
                  <div className="mt-4">
                    <p className="dark:text-text-primary text-text-primary-light font-semibold mb-2">Link to the privacy policy of third-party service providers used by the app:</p>
                    <ul className="list-disc list-inside space-y-2 dark:text-text-secondary text-text-secondary-light ml-4">
                      <li>Google Play Services</li>
                      <li>AdMob</li>
                      <li>Google Analytics for Firebase</li>
                      <li>Firebase Crashlytics</li>
                    </ul>
                  </div>
                </section>

                {/* Log Data */}
                <section className="mb-8">
                  <h2 className="text-2xl md:text-3xl font-bold dark:text-text-primary text-text-primary-light mb-4 dark:bg-gradient-1 bg-gradient-1-light bg-clip-text text-transparent">
                    Log Data
                  </h2>
                  <p className="dark:text-text-secondary text-text-secondary-light leading-relaxed">
                    I want to inform you that whenever you use my Service, in a case of an error in the app I collect data and information (through third-party products) on your phone called Log Data. This Log Data may include information such as your device Internet Protocol (&quot;IP&quot;) address, device name, operating system version, the configuration of the app when utilizing my Service, the time and date of your use of the Service, and other statistics.
                  </p>
                </section>

                {/* Cookies */}
                <section className="mb-8">
                  <h2 className="text-2xl md:text-3xl font-bold dark:text-text-primary text-text-primary-light mb-4 dark:bg-gradient-1 bg-gradient-1-light bg-clip-text text-transparent">
                    Cookies
                  </h2>
                  <p className="dark:text-text-secondary text-text-secondary-light leading-relaxed mb-4">
                    Cookies are files with a small amount of data that are commonly used as anonymous unique identifiers. These are sent to your browser from the websites that you visit and are stored on your device&apos;s internal memory.
                  </p>
                  <p className="dark:text-text-secondary text-text-secondary-light leading-relaxed">
                    This Service does not use these &quot;cookies&quot; explicitly. However, the app may use third-party code and libraries that use &quot;cookies&quot; to collect information and improve their services. You have the option to either accept or refuse these cookies and know when a cookie is being sent to your device. If you choose to refuse our cookies, you may not be able to use some portions of this Service.
                  </p>
                </section>

                {/* Service Providers */}
                <section className="mb-8">
                  <h2 className="text-2xl md:text-3xl font-bold dark:text-text-primary text-text-primary-light mb-4 dark:bg-gradient-1 bg-gradient-1-light bg-clip-text text-transparent">
                    Service Providers
                  </h2>
                  <p className="dark:text-text-secondary text-text-secondary-light leading-relaxed mb-4">
                    I may employ third-party companies and individuals due to the following reasons:
                  </p>
                  <ul className="list-disc list-inside space-y-2 dark:text-text-secondary text-text-secondary-light ml-4 mb-4">
                    <li>To facilitate our Service;</li>
                    <li>To provide the Service on our behalf;</li>
                    <li>To perform Service-related services; or</li>
                    <li>To assist us in analyzing how our Service is used.</li>
                  </ul>
                  <p className="dark:text-text-secondary text-text-secondary-light leading-relaxed">
                    I want to inform users of this Service that these third parties have access to their Personal Information. The reason is to perform the tasks assigned to them on our behalf. However, they are obligated not to disclose or use the information for any other purpose.
                  </p>
                </section>

                {/* Security */}
                <section className="mb-8">
                  <h2 className="text-2xl md:text-3xl font-bold dark:text-text-primary text-text-primary-light mb-4 dark:bg-gradient-1 bg-gradient-1-light bg-clip-text text-transparent">
                    Security
                  </h2>
                  <p className="dark:text-text-secondary text-text-secondary-light leading-relaxed">
                    I value your trust in providing us your Personal Information, thus we are striving to use commercially acceptable means of protecting it. But remember that no method of transmission over the internet, or method of electronic storage is 100% secure and reliable, and I cannot guarantee its absolute security.
                  </p>
                </section>

                {/* Links to Other Sites */}
                <section className="mb-8">
                  <h2 className="text-2xl md:text-3xl font-bold dark:text-text-primary text-text-primary-light mb-4 dark:bg-gradient-1 bg-gradient-1-light bg-clip-text text-transparent">
                    Links to Other Sites
                  </h2>
                  <p className="dark:text-text-secondary text-text-secondary-light leading-relaxed">
                    This Service may contain links to other sites. If you click on a third-party link, you will be directed to that site. Note that these external sites are not operated by me. Therefore, I strongly advise you to review the Privacy Policy of these websites. I have no control over and assume no responsibility for the content, privacy policies, or practices of any third-party sites or services.
                  </p>
                </section>

                {/* Children&apos;s Privacy */}
                <section className="mb-8">
                  <h2 className="text-2xl md:text-3xl font-bold dark:text-text-primary text-text-primary-light mb-4 dark:bg-gradient-1 bg-gradient-1-light bg-clip-text text-transparent">
                    Children&apos;s Privacy
                  </h2>
                  <p className="dark:text-text-secondary text-text-secondary-light leading-relaxed mb-4">
                    These Services do not address anyone under the age of 13. I do not knowingly collect personally identifiable information from children under 13 years of age. In the case I discover that a child under 13 has provided me with personal information, I immediately delete this from our servers. If you are a parent or guardian and you are aware that your child has provided us with personal information, please contact me so that I will be able to do the necessary actions.
                  </p>
                </section>

                {/* Changes to This Privacy Policy */}
                <section className="mb-8">
                  <h2 className="text-2xl md:text-3xl font-bold dark:text-text-primary text-text-primary-light mb-4 dark:bg-gradient-1 bg-gradient-1-light bg-clip-text text-transparent">
                    Changes to This Privacy Policy
                  </h2>
                  <p className="dark:text-text-secondary text-text-secondary-light leading-relaxed mb-4">
                    I may update our Privacy Policy from time to time. Thus, you are advised to review this page periodically for any changes. I will notify you of any changes by posting the new Privacy Policy on this page.
                  </p>
                  <p className="dark:text-text-secondary text-text-secondary-light leading-relaxed">
                    This policy is effective as of 2022-04-18
                  </p>
                </section>

                {/* Contact Us */}
                <section className="mb-8">
                  <h2 className="text-2xl md:text-3xl font-bold dark:text-text-primary text-text-primary-light mb-4 dark:bg-gradient-1 bg-gradient-1-light bg-clip-text text-transparent">
                    Contact Us
                  </h2>
                  <p className="dark:text-text-secondary text-text-secondary-light leading-relaxed mb-4">
                    If you have any questions or suggestions about my Privacy Policy, do not hesitate to contact me at{' '}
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
