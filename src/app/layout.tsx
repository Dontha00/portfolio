import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "Ritesh Dontha | QA Engineer & Automation Tester",
  description:
    "Ritesh Dontha — Quality Engineer with 4+ years specializing in Selenium, Java, API testing, BDD frameworks, and CI/CD pipelines. Experience across BFSI, Healthcare, and SaaS domains at Cognizant and SMARTe.",
  keywords: [
    "Ritesh Dontha",
    "QA Engineer",
    "Automation Tester",
    "Manual Tester",
    "API Tester",
    "QA Engineer",
    "QEA", "QA",
    "Salesforce Tester",
    "QA Tester",
    "Selenium WebDriver",
    "Java Developer",
    "Software Tester",
    "API Testing",
    "BDD Cucumber",
    "TestNG",
    "Jenkins CI/CD",
    "Salesforce Testing",
    "Mumbai",
    "India",
    "Remote",
    "HYDERABAD",
    "Pune",
    "Bangalore",
    "Quality Assurance",
    "BFSI Testing",
    "Healthcare Testing",
    "REST API Testing",
    "Postman",
    "Regression Testing",
    "Cross-browser Testing",
  ],
  authors: [{ name: "Ritesh Dontha", url: "https://www.linkedin.com/in/ritesh-dontha/" }],
  creator: "Ritesh Dontha",
  publisher: "Ritesh Dontha",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    title: "Ritesh Dontha | QA Engineer & Automation Tester",
    description:
      "Quality Engineer with 4+ years in Selenium, Java, API testing, and CI/CD. Building bulletproof software across BFSI, Healthcare & SaaS.",
    siteName: "Ritesh Dontha — Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Ritesh Dontha | QA Engineer & Automation Tester",
    description:
      "Quality Engineer with 4+ years in Selenium, Java, API testing, and CI/CD. Building bulletproof software across BFSI, Healthcare & SaaS.",
    creator: "@riteshdontha",
  },
  alternates: {
    canonical: "/",
  },
  category: "technology",
};

// JSON-LD Structured Data for SEO, ATS, and LLM discoverability
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Ritesh Dontha",
  jobTitle: "Quality Engineer & Automation Tester",
  description:
    "Experienced Quality Engineer with 4+ years in software testing specializing in Selenium with Java. Skilled in automation strategy, BDD frameworks, CI/CD tools, and cross-browser testing.",
  email: "riteshdontha00@gmail.com",
  telephone: "+91-92844-28535",
  url: "https://www.linkedin.com/in/ritesh-dontha/",
  sameAs: ["https://www.linkedin.com/in/ritesh-dontha/"],
  address: {
    "@type": "PostalAddress",
    addressLocality: "Mumbai",
    addressRegion: "Maharashtra",
    addressCountry: "IN",
  },
  alumniOf: {
    "@type": "CollegeOrUniversity",
    name: "University of Mumbai",
  },
  knowsAbout: [
    "Selenium WebDriver",
    "Java",
    "TestNG",
    "BDD-Cucumber",
    "Maven",
    "Jenkins",
    "Git",
    "REST API Testing",
    "SOAP Testing",
    "Postman",
    "Salesforce Testing",
    "API Testing",
    "Manual Testing",
    "Web Automation",
    "Automation Testing",
    "Automation Tester",
    "Kafka",
    "MySQL",
    "Cross-browser Testing",
    "CI/CD Pipelines",
    "Agile/Scrum",
  ],
  worksFor: {
    "@type": "Organization",
    name: "SMARTe DaaS Pvt Ltd",
  },
  hasOccupation: [
    {
      "@type": "Occupation",
      name: "Software Tester",
      occupationLocation: {
        "@type": "City",
        name: "Navi Mumbai",
      },
      estimatedSalary: {
        "@type": "MonetaryAmountDistribution",
        currency: "INR",
      },
      skills: "Selenium, Java, TestNG, BDD-Cucumber, REST APIs, Jenkins, Git, Salesforce, API Testing, Manual Testing, Web Automation, Automation Testing, Automation Tester",
    },
  ],
  workExperience: [
    {
      "@type": "OrganizationRole",
      roleName: "Software Tester",
      startDate: "2024-09",
      memberOf: {
        "@type": "Organization",
        name: "SMARTe DaaS Pvt Ltd",
        location: "Navi Mumbai",
      },
    },
    {
      "@type": "OrganizationRole",
      roleName: "Programmer",
      startDate: "2021-10",
      endDate: "2024-03",
      memberOf: {
        "@type": "Organization",
        name: "Cognizant Technology Solutions",
        location: "India",
      },
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" dir="ltr">
      <head>
        {/* JSON-LD Structured Data */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {/* Canonical and related meta */}
        <meta name="theme-color" content="#121212" />
        <meta name="color-scheme" content="dark" />
        <meta name="format-detection" content="telephone=yes" />
        <link rel="author" href="https://www.linkedin.com/in/ritesh-dontha/" />
      </head>
      <body className={`${inter.variable} antialiased`}>
        {children}
      </body>
    </html>
  );
}
