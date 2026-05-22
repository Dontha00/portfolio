/**
 * ATSResume — Visually hidden but fully crawlable semantic HTML resume.
 *
 * This component renders a complete, ATS-parseable resume using proper
 * semantic HTML tags (article, section, h1-h3, ul/li, time, address).
 * It is visually hidden with sr-only but remains fully accessible to:
 *  - Job board crawlers (Naukri, Monster, Indeed, LinkedIn, Wellfound, etc.)
 *  - ATS parsers (Greenhouse, Lever, Workday, iCIMS, etc.)
 *  - LLM crawlers (GPTBot, Claude, Perplexity)
 *  - Search engine bots (Google, Bing)
 *  - Screen readers
 */
export default function ATSResume() {
    return (
        <article
            className="sr-only"
            itemScope
            itemType="https://schema.org/Person"
            aria-label="Resume of Ritesh Dontha"
        >
            {/* ===== HEADER ===== */}
            <header>
                <h1 itemProp="name">Ritesh Dontha</h1>
                <p itemProp="jobTitle">Quality Engineer &amp; Automation Tester</p>
                <p itemProp="description">
                    Experienced Quality Engineer with over 4 years in software testing,
                    specializing in Selenium with Java. Skilled in automation strategy,
                    BDD frameworks, CI/CD tools, and cross-browser testing. Proficient
                    in UI, functional, API, and Salesforce integration testing.
                    Successfully delivered quality solutions across BFSI, Healthcare,
                    and SaaS Product domains in agile environments.
                </p>
                <address itemProp="address" itemScope itemType="https://schema.org/PostalAddress">
                    <span itemProp="addressLocality">Mumbai</span>,{" "}
                    <span itemProp="addressRegion">Maharashtra</span>,{" "}
                    <span itemProp="addressCountry">India</span>
                </address>
                <ul>
                    <li>
                        Email: <a href="mailto:riteshdontha00@gmail.com" itemProp="email">riteshdontha00@gmail.com</a>
                    </li>
                    <li>
                        Phone: <a href="tel:+919284428535" itemProp="telephone">+91-92844-28535</a>
                    </li>
                    <li>
                        LinkedIn: <a href="https://www.linkedin.com/in/ritesh-dontha/" itemProp="sameAs" rel="me">linkedin.com/in/ritesh-dontha</a>
                    </li>
                    <li>
                        Location: Mumbai, Maharashtra, India | Open to: Remote, Hybrid, On-site
                    </li>
                    <li>
                        Available for: Full-time, Contract, Freelance
                    </li>
                </ul>
            </header>

            {/* ===== PROFESSIONAL SUMMARY ===== */}
            <section aria-label="Professional Summary">
                <h2>Professional Summary</h2>
                <p>
                    Quality Engineer and Automation Tester with 4+ years of experience
                    in software testing and quality assurance. Expert in Selenium WebDriver
                    with Java, TestNG, BDD-Cucumber, Maven, REST API testing with Postman
                    and Rest Assured, and CI/CD pipeline integration with Jenkins and Git.
                    Domain expertise in BFSI (Payments and Banking), Healthcare (PBM),
                    and SaaS Product platforms. Certified in Agile/Scrum methodologies.
                    Open to opportunities across Mumbai, Pune, Bangalore, Hyderabad,
                    and Remote positions globally.
                </p>
            </section>

            {/* ===== SKILLS ===== */}
            <section aria-label="Technical Skills">
                <h2>Key Skills &amp; Tools</h2>
                <ul>
                    <li>Languages: Java, SQL, HTML, CSS</li>
                    <li>Automation: Selenium WebDriver, Selenium Grid, TestNG, Maven, BDD-Cucumber</li>
                    <li>API Testing: Postman, Rest Assured, RESTful Services, SOAP, JSON/XML Validation</li>
                    <li>CI/CD &amp; DevOps: Jenkins, Git, GitHub, Docker, Dozzle</li>
                    <li>Platforms: Salesforce (LWC), Kafka Magic, MySQL Workbench, Chrome DevTools, Jira</li>
                    <li>Testing Types: UI Testing, Functional Testing, Non-functional Testing, Regression Testing, API Testing, Smoke Testing, Sanity Testing, Salesforce Testing, E2E Testing, Manual Testing, Automation Testing, Cross-browser Testing, Security Testing</li>
                    <li>Methodologies: Agile, Scrum, Sprint Planning, Code Reviews, Defect Tracking</li>
                    <li>Domains: BFSI (Payments and Banking), Healthcare (PBM), SaaS Product, B2B Data Enrichment</li>
                </ul>
            </section>

            {/* ===== EXPERIENCE ===== */}
            <section aria-label="Work Experience">
                <h2>Professional Experience</h2>

                <article itemProp="worksFor" itemScope itemType="https://schema.org/Organization">
                    <h3>
                        <span itemProp="name">SMARTe DaaS Pvt Ltd</span> — Software Tester
                    </h3>
                    <p>
                        <span>Navi Mumbai</span> |{" "}
                        <time dateTime="2024-09">September 2024</time> — Present
                    </p>
                    <ul>
                        <li>Implemented BDD framework using TestNG and Cucumber to support scalable test automation.</li>
                        <li>Developed and executed automated test scripts using Selenium WebDriver with Java.</li>
                        <li>Validated REST APIs using Postman for integration and functional coverage.</li>
                        <li>Performed regression and cross-browser testing with Selenium Grid.</li>
                        <li>Led end-to-end testing of B2B data enrichment applications, tested query for Elastic Search.</li>
                        <li>Collaborated with developers and product teams in Agile sprints.</li>
                        <li>Conducted Salesforce integration testing, validating lead enrichment workflows and custom components.</li>
                        <li>Actively used GitHub and Jenkins for version control and CI/CD pipeline deployment.</li>
                    </ul>
                </article>

                <article itemScope itemType="https://schema.org/Organization">
                    <h3>
                        <span itemProp="name">Cognizant Technology Solutions</span> — Programmer
                    </h3>
                    <p>
                        India |{" "}
                        <time dateTime="2021-10">October 2021</time> —{" "}
                        <time dateTime="2024-03">March 2024</time>
                    </p>

                    <section>
                        <h3>Project: VISA (Payments &amp; Banking Domain)</h3>
                        <ul>
                            <li>Performed manual and automation testing across full SDLC.</li>
                            <li>Created test cases and test scripts aligned with business requirements.</li>
                            <li>Performed API integration testing using Postman.</li>
                            <li>Developed and executed Selenium scripts for payment processing workflows.</li>
                            <li>Led defect analysis and framework enhancement.</li>
                        </ul>
                    </section>

                    <section>
                        <h3>Project: CVS Healthcare (PBM)</h3>
                        <ul>
                            <li>Automated repetitive test scenarios using Selenium Java.</li>
                            <li>Conducted functional and E2E data validation testing within Salesforce platform.</li>
                            <li>Executed functional, regression, and sanity test suites.</li>
                            <li>Collaborated with cross-functional teams during Agile ceremonies.</li>
                            <li>Logged and tracked defects using Jira and supported triaging.</li>
                        </ul>
                    </section>
                </article>
            </section>

            {/* ===== EDUCATION ===== */}
            <section aria-label="Education" itemProp="alumniOf" itemScope itemType="https://schema.org/CollegeOrUniversity">
                <h2>Education</h2>
                <p>
                    <strong>Bachelor of Science — Information Technology</strong>
                </p>
                <p>
                    <span itemProp="name">University of Mumbai</span> |{" "}
                    <time dateTime="2017">2017</time> — <time dateTime="2020">2020</time> | CGPI: 8.42
                </p>
            </section>

            {/* ===== JOB BOARD KEYWORDS ===== */}
            <section aria-label="Job Preferences">
                <h2>Job Preferences</h2>
                <ul>
                    <li>Desired Role: QA Engineer, Automation Tester, SDET, Software Tester, Quality Analyst, QA Analyst, Test Engineer, QA Lead</li>
                    <li>Experience Level: Mid-level, Senior</li>
                    <li>Preferred Locations: Mumbai, Pune, Bangalore, Hyderabad, Remote, India</li>
                    <li>Work Type: Full-time, Contract, Remote, Hybrid, On-site</li>
                    <li>Notice Period: Negotiable</li>
                    <li>Expected CTC: As per industry standards</li>
                    <li>Languages: English, Hindi, Marathi, Telugu</li>
                </ul>
            </section>

            {/* ===== CERTIFICATIONS / HIGHLIGHTS ===== */}
            <section aria-label="Career Highlights">
                <h2>Career Highlights</h2>
                <ul>
                    <li>Designed automation testing frameworks using Selenium WebDriver (Java), TestNG, Maven, and BDD-Cucumber, reducing regression testing cycle time.</li>
                    <li>Developed API automation suites (REST &amp; SOAP) using Postman and Rest Assured, ensuring complete backend coverage.</li>
                    <li>Performed security testing and vulnerability validation, improving compliance with organizational security standards.</li>
                    <li>Integrated automated test suites into CI/CD pipelines (Jenkins, Git), enabling continuous testing and faster releases.</li>
                    <li>Conducted cross-browser and parallel testing using Selenium Grid, increasing test execution efficiency.</li>
                    <li>Hands-on experience in Payments and Banking domain applications with high accuracy in transaction processing.</li>
                </ul>
            </section>
        </article>
    );
}
