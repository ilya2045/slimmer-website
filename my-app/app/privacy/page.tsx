import type { Metadata } from "next";
import Nav from "../components/Nav";

export const metadata: Metadata = {
  title: "Privacy Policy — Slimmer",
  description: "Privacy Policy for the Slimmer app by Ilya Seyfouri.",
};

/* ── Shared prose helpers ── */
function SectionTitle({ num, children }: { num?: string; children: React.ReactNode }) {
  return (
    <h2
      className="mt-14 mb-4 leading-tight"
      style={{
        fontFamily: "var(--font-playfair)",
        fontSize: "clamp(1.15rem, 2.2vw, 1.45rem)",
        color: "#1A0F0A",
        letterSpacing: "-0.01em",
      }}
    >
      {num && <span style={{ color: "#D99780" }}>{num}. </span>}
      {children}
    </h2>
  );
}

function SubTitle({ children }: { children: React.ReactNode }) {
  return (
    <h3
      className="mt-6 mb-2 text-sm font-semibold"
      style={{ color: "#1A0F0A", letterSpacing: "0.01em" }}
    >
      {children}
    </h3>
  );
}

function P({ children }: { children: React.ReactNode }) {
  return (
    <p className="text-sm leading-relaxed mb-3" style={{ color: "#4A3228" }}>
      {children}
    </p>
  );
}

function UL({ items }: { items: React.ReactNode[] }) {
  return (
    <ul className="mb-3 flex flex-col gap-1.5 ml-1">
      {items.map((item, i) => (
        <li key={i} className="flex items-start gap-2.5 text-sm leading-relaxed" style={{ color: "#4A3228" }}>
          <span className="mt-1.5 w-1.5 h-1.5 rounded-full shrink-0" style={{ backgroundColor: "#D99780" }} />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

function Divider() {
  return <div className="my-10" style={{ borderTop: "1px solid rgba(138,106,96,0.12)" }} />;
}

export default function PrivacyPage() {
  return (
    <>
      <Nav />
      <main className="pt-24 pb-28" style={{ backgroundColor: "#FDFAF7" }}>
        <div className="max-w-3xl mx-auto px-6">

          {/* Header */}
          <div className="mb-12 pt-10">
            <span
              className="text-[11px] font-semibold tracking-[0.14em] uppercase"
              style={{ color: "#D99780" }}
            >
              Legal
            </span>
            <h1
              className="mt-3 mb-3 leading-tight tracking-tight"
              style={{
                fontFamily: "var(--font-playfair)",
                fontSize: "clamp(2rem, 4.5vw, 3rem)",
                color: "#1A0F0A",
                letterSpacing: "-0.025em",
              }}
            >
              Privacy Policy
            </h1>
            <p className="text-sm" style={{ color: "#9A7D73" }}>
              Effective Date: [Date] &nbsp;·&nbsp; Last updated: [Date]
            </p>
          </div>

          {/* Intro */}
          <div
            className="rounded-2xl p-6 mb-2"
            style={{ backgroundColor: "rgba(217,151,128,0.07)", border: "1px solid rgba(217,151,128,0.18)" }}
          >
            <P>
              Hi, I'm Ilya Seyfouri, the individual developer behind Slimmer. I built this app to help
              people feel better about their bodies through guided workouts, body exercises, and progress
              tracking. Your privacy matters to me personally — not as a policy checkbox, but because I
              want you to feel safe using something I made.
            </P>
            <P>
              This Privacy Policy explains what personal data Slimmer collects, why I collect it, how it
              is stored, and what rights you have over it.
            </P>
          </div>

          {/* Welcome */}
          <SectionTitle>Welcome to Slimmer's Privacy Policy</SectionTitle>
          <P>
            This Privacy Policy (the "Privacy Policy") sets out the main principles on which personal
            data collected from you, or provided by you, will be processed in connection with your use
            of "Slimmer" (the "App") and all related services, features, and content available through
            it (collectively, the "Service"), provided by Ilya Seyfouri, an individual developer ("I",
            "me", or "my").
          </P>
          <P>I encourage you to read this Privacy Policy in full.</P>

          {/* Contact */}
          <SectionTitle>How to Reach Me</SectionTitle>
          <P>
            If you have any questions or concerns about your privacy or how I handle your personal data,
            please get in touch:
          </P>
          <div
            className="rounded-xl px-5 py-4 mb-3 text-sm"
            style={{
              backgroundColor: "#fff",
              border: "1px solid rgba(138,106,96,0.14)",
              color: "#4A3228",
              lineHeight: "1.8",
            }}
          >
            <p><strong style={{ color: "#1A0F0A" }}>Email:</strong> slimmerapphelp@gmail.com</p>
            <p><strong style={{ color: "#1A0F0A" }}>Website:</strong> [your website URL]</p>
          </div>
          <P>I'll do my best to respond promptly and helpfully.</P>

          {/* Changes */}
          <SectionTitle>Changes to This Privacy Policy</SectionTitle>
          <P>I may revise this Privacy Policy from time to time to reflect:</P>
          <UL items={[
            "changes in applicable laws or regulatory requirements;",
            "updates to how Slimmer works or what data it collects;",
            "new features or improvements added to the Service.",
          ]} />
          <P>
            The "Effective Date" at the top of this Policy indicates when the most recent changes were
            made. If I make material changes that affect your rights or require your consent, I will
            notify you in advance where possible — for example, through a notice in the App or by email.
            Your continued use of the Service following the Effective Date of any updated Policy
            constitutes your acknowledgment and acceptance of the changes.
          </P>

          {/* Contents */}
          <SectionTitle>Contents</SectionTitle>
          <ol className="flex flex-col gap-1.5 mb-4 ml-1">
            {[
              "What Is Personal Data, and Who Oversees Its Processing?",
              "What Personal Data Do I Collect?",
              "What Are the Purposes for Processing Your Data?",
              "What Are the Legal Bases for Processing Your Data?",
              "When and Why Do I Share Your Data?",
              "Where Is Your Data Stored and Transferred?",
              "What Do I Avoid When Handling Your Data?",
              "How Long Do I Keep Your Data?",
              "What Security Measures Do I Use?",
              "How Do I Respond to Security Incidents?",
              "What Are Your Rights Over Your Data?",
              "How Can You Manage Your Data?",
              "How Do I Process Your Requests?",
            ].map((item, i) => (
              <li key={i} className="flex items-start gap-2.5 text-sm" style={{ color: "#6B4A40" }}>
                <span className="shrink-0 font-semibold" style={{ color: "#D99780", minWidth: "20px" }}>{i + 1}.</span>
                <span>{item}</span>
              </li>
            ))}
          </ol>

          <Divider />

          {/* 1 */}
          <SectionTitle num="1">What Is Personal Data, and Who Oversees Its Processing?</SectionTitle>
          <P>"Personal Data" means any information that identifies you as an individual or relates to an identifiable individual.</P>
          <P>
            For the purposes of the UK General Data Protection Regulation ("UK GDPR") and the Data
            Protection Act 2018 ("DPA 2018"), I — Ilya Seyfouri — act as the data controller. As the
            controller, I determine the purposes and means of processing your personal data when you use
            Slimmer.
          </P>
          <P>The Service is governed by the laws of England and Wales, and UK data protection law applies.</P>

          {/* 2 */}
          <SectionTitle num="2">What Personal Data Do I Collect?</SectionTitle>

          <SubTitle>Data You Provide Directly</SubTitle>
          <SubTitle>Basic Information</SubTitle>
          <P>
            During onboarding, you provide certain details needed to personalise your experience. This
            includes your first name, age, height, and weight. This information is used to build your
            workout plan and tailor progress tracking to your specific goals.
          </P>
          <SubTitle>Subscription Information</SubTitle>
          <P>
            When you subscribe to Slimmer, your payment is handled entirely by Apple through the App
            Store. I do not collect, see, or store your payment card details. I receive only confirmation
            that a subscription is active, along with the plan type and renewal status, via RevenueCat.
          </P>
          <SubTitle>Health and Wellness Information</SubTitle>
          <P>
            To deliver a personalised experience, the App records your workout completion data, daily
            water intake, and calorie intake that you log manually within the App. This data is stored
            securely and used solely to power your progress dashboard and AI coaching features.
          </P>
          <SubTitle>Progress Photos (Weekly Face Scans)</SubTitle>
          <P>
            If you choose to use the progress tracking feature, the App will ask for access to your
            camera so you can take weekly photos to monitor your facial changes over time. These photos
            are:
          </P>
          <UL items={[
            "stored securely in Firebase Storage and linked only to your account;",
            "used solely to display your visual progress within the App;",
            "not used for facial recognition or biometric identification purposes;",
            "not shared with any third party beyond what is necessary for secure cloud storage via Firebase.",
          ]} />
          <P>
            Taking progress photos is entirely optional. You may withdraw consent for this feature at
            any time by contacting me at slimmerapphelp@gmail.com, and I will delete your stored photos
            upon request. For further details, please refer to the Terms of Service.
          </P>
          <SubTitle>AI Coach Interaction</SubTitle>
          <P>
            When you use Slimmer's AI coaching features, your inputs — such as questions or prompts you
            type — are processed by OpenAI's API to generate personalised responses. I store these
            interactions to improve the coaching experience over time. You can read more about how
            OpenAI handles data at openai.com/privacy.
          </P>
          <SubTitle>Support and Communications</SubTitle>
          <P>
            If you contact me with a question or issue, I process the information you provide in order
            to assist you. This may include your name, email address, and details of your request.
          </P>
          <SubTitle>Data Collected Automatically</SubTitle>
          <SubTitle>Device and Technical Information</SubTitle>
          <P>
            When you use the App, certain technical information is collected automatically. This may
            include your device model, operating system version, unique device identifiers, and general
            App usage patterns such as which features you use and how frequently. This information helps
            me identify bugs, improve stability, and understand how the App is performing.
          </P>

          {/* 3 */}
          <SectionTitle num="3">What Are the Purposes for Processing Your Data?</SectionTitle>
          <P>I collect and process your personal data for the following purposes:</P>
          {[
            { title: "To Deliver and Maintain the Service", body: "I process your data to provide you with access to Slimmer, including your personalised workout plan, progress tracking, and AI coaching features. This includes verifying your account and keeping the Service running reliably." },
            { title: "To Personalise Your Experience", body: "Your age, height, weight, and activity preferences are used to build a plan tailored to you. Your progress photos and logged health data help you and the App track how you are doing over time." },
            { title: "To Manage Subscriptions", body: "I process subscription status information received via RevenueCat to verify that you have access to the features included in your plan." },
            { title: "To Improve the Service", body: "I use anonymised usage data and feedback to fix bugs, refine existing features, and develop new ones. Your data helps me make Slimmer better for everyone." },
            { title: "To Provide Support", body: "If you contact me, I will use the information you provide to respond to your request. I may use AI tools to assist in drafting responses, but all support decisions are made by me personally." },
            { title: "To Ensure Security and Integrity", body: "I process data to protect the App from misuse, detect technical errors, and maintain a safe and reliable experience for all users." },
            { title: "To Comply with Legal Obligations", body: "Where required, I process data to meet my responsibilities under applicable law, including responding to valid legal requests or regulatory obligations." },
          ].map(({ title, body }) => (
            <div key={title}>
              <SubTitle>{title}</SubTitle>
              <P>{body}</P>
            </div>
          ))}

          {/* 4 */}
          <SectionTitle num="4">What Are the Legal Bases for Processing Your Data?</SectionTitle>
          <P>Under UK GDPR, I rely on the following legal bases:</P>
          <div className="overflow-x-auto mb-4 rounded-xl" style={{ border: "1px solid rgba(138,106,96,0.14)" }}>
            <table className="w-full text-sm" style={{ borderCollapse: "collapse" }}>
              <thead>
                <tr style={{ backgroundColor: "rgba(217,151,128,0.08)" }}>
                  {["Purpose", "Legal Basis", "Data Involved"].map((h) => (
                    <th
                      key={h}
                      className="text-left px-4 py-3 text-xs font-semibold tracking-wide"
                      style={{ color: "#BE7D62", borderBottom: "1px solid rgba(138,106,96,0.14)" }}
                    >
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {[
                  ["To deliver and maintain the Service", "Performance of a Contract (Art. 6(1)(b) UK GDPR)", "All data necessary to provide the App"],
                  ["To personalise your plan and track progress", "Performance of a Contract (Art. 6(1)(b) UK GDPR)", "Name, age, height, weight, workout data, water intake, calorie intake"],
                  ["To store and display progress photos", "Consent (Art. 6(1)(a) UK GDPR)", "Face scan / progress photos"],
                  ["To manage subscriptions", "Performance of a Contract (Art. 6(1)(b) UK GDPR)", "Subscription status via RevenueCat"],
                  ["To improve the Service", "Legitimate Interests (Art. 6(1)(f) UK GDPR)", "Anonymised usage and technical data"],
                  ["To provide support", "Legitimate Interests (Art. 6(1)(f) UK GDPR)", "Communication content and account details"],
                  ["To ensure security", "Legitimate Interests (Art. 6(1)(f) UK GDPR)", "Device and technical information"],
                  ["To comply with legal obligations", "Legal Obligation (Art. 6(1)(c) UK GDPR)", "As required by applicable law"],
                ].map(([purpose, basis, data], i, arr) => (
                  <tr
                    key={purpose}
                    style={{ borderBottom: i < arr.length - 1 ? "1px solid rgba(138,106,96,0.08)" : "none" }}
                  >
                    <td className="px-4 py-3 align-top font-medium" style={{ color: "#1A0F0A" }}>{purpose}</td>
                    <td className="px-4 py-3 align-top" style={{ color: "#6B4A40" }}>{basis}</td>
                    <td className="px-4 py-3 align-top" style={{ color: "#6B4A40" }}>{data}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <P>
            <strong style={{ color: "#1A0F0A" }}>Payments.</strong> All subscriptions are processed
            exclusively through the Apple App Store. I do not collect or store payment card details.
            Apple handles all payment transactions independently in accordance with their own privacy
            policy at apple.com/legal/privacy.
          </P>

          {/* 5 */}
          <SectionTitle num="5">When and Why Do I Share Your Data?</SectionTitle>
          <P>
            I do not sell, rent, or trade your personal data. I share it only with the third-party
            service providers necessary to operate Slimmer, and only to the extent required for that
            specific purpose. Each provider processes your data under contractual obligations that ensure
            strict data protection standards, and none of them are permitted to use your data for any
            other purpose.
          </P>
          <SubTitle>Third-Party Service Providers</SubTitle>
          <div className="overflow-x-auto mb-4 rounded-xl" style={{ border: "1px solid rgba(138,106,96,0.14)" }}>
            <table className="w-full text-sm" style={{ borderCollapse: "collapse" }}>
              <thead>
                <tr style={{ backgroundColor: "rgba(217,151,128,0.08)" }}>
                  {["Processor", "Privacy Policy", "Purpose"].map((h) => (
                    <th
                      key={h}
                      className="text-left px-4 py-3 text-xs font-semibold tracking-wide"
                      style={{ color: "#BE7D62", borderBottom: "1px solid rgba(138,106,96,0.14)" }}
                    >
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {[
                  ["Firebase Authentication", "firebase.google.com/support/privacy", "Secure user authentication and session management."],
                  ["Firebase Firestore", "firebase.google.com/support/privacy", "Storing profile data, workout progress, water intake, calorie logs, and subscription status."],
                  ["Firebase Storage", "firebase.google.com/support/privacy", "Storing weekly progress photos securely, linked only to your account."],
                  ["RevenueCat", "revenuecat.com/privacy", "Managing subscription status, purchase validation, and entitlement checks."],
                  ["OpenAI", "openai.com/privacy", "Powering AI coaching features. Processes inputs to generate personalised coaching responses."],
                  ["Cloudflare Stream", "cloudflare.com/privacypolicy", "Hosting and delivering workout video content securely within the App."],
                ].map(([processor, policy, purpose], i, arr) => (
                  <tr
                    key={processor}
                    style={{ borderBottom: i < arr.length - 1 ? "1px solid rgba(138,106,96,0.08)" : "none" }}
                  >
                    <td className="px-4 py-3 align-top font-medium" style={{ color: "#1A0F0A" }}>{processor}</td>
                    <td className="px-4 py-3 align-top" style={{ color: "#D99780", fontSize: "0.75rem" }}>{policy}</td>
                    <td className="px-4 py-3 align-top" style={{ color: "#6B4A40" }}>{purpose}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <SubTitle>Legal Compliance and Protection of Rights</SubTitle>
          <P>I may disclose your personal data where required to do so by law, court order, or regulatory authority, including:</P>
          <UL items={[
            "compliance with legal obligations, such as responding to lawful requests from law enforcement or regulatory bodies;",
            "protecting the security and integrity of the Service against fraud, misuse, or unauthorised activity;",
            "protecting the rights and safety of users or others where there is a legitimate good-faith need to do so.",
          ]} />

          {/* 6 */}
          <SectionTitle num="6">Where Is Your Data Stored and Transferred?</SectionTitle>
          <P>
            Your personal data is stored and processed using Firebase (operated by Google) and
            Cloudflare, whose infrastructure is primarily based in the United States. This means your
            data may be transferred to and processed in countries outside the United Kingdom.
          </P>
          <P>
            Whenever data is transferred outside the UK, I ensure that appropriate safeguards are in
            place in accordance with UK GDPR. These include reliance on International Data Transfer
            Agreements (IDTAs), UK Addendums to Standard Contractual Clauses, or transfers to countries
            with an adequacy decision under UK law.
          </P>
          <P>
            I only use processors that meet high privacy and security standards, and I do not transfer
            data to jurisdictions that lack adequate data protection frameworks. Where additional
            safeguards are required, I apply measures such as encryption and strict access controls to
            mitigate risk.
          </P>
          <P>
            By using the App, you acknowledge that your data may be stored and processed in countries
            outside the UK as described in this Policy. All such transfers are conducted in compliance
            with applicable UK data protection law.
          </P>

          {/* 7 */}
          <SectionTitle num="7">What Do I Avoid When Handling Your Data?</SectionTitle>
          <SubTitle>No Sale, Rental, or Licensing of Data</SubTitle>
          <P>I do not sell, rent, or license your personal data to any third party for financial gain or any other purpose.</P>
          <SubTitle>Limited Sharing</SubTitle>
          <P>Your data is only shared with the service providers listed in this Policy, for the specific purposes described. I do not share your data with advertisers, marketing platforms, or analytics networks.</P>
          <SubTitle>Children's Data</SubTitle>
          <P>
            Slimmer is not intended for children under the minimum age set out in the Terms of Service.
            I do not knowingly collect personal data from children. If you believe a child has provided
            data through the App, please contact me at slimmerapphelp@gmail.com and I will delete it
            promptly.
          </P>

          {/* 8 */}
          <SectionTitle num="8">How Long Do I Keep Your Data?</SectionTitle>
          <P>
            I store your personal data only for as long as necessary to provide the Service and meet my
            legal obligations.
          </P>
          <SubTitle>Retention Periods</SubTitle>
          <P>
            When your personal data is no longer required for its original purpose, I will securely
            delete or anonymise it. If you delete your account, your personal data will be deleted or
            anonymised within two (2) months, unless I am required to retain it for longer by law.
          </P>
          <SubTitle>Progress Photos</SubTitle>
          <P>
            Your progress photos are stored until you delete your account or request their deletion. If
            you withdraw consent for photo storage before deleting your account, I will delete your
            photos promptly upon receiving your request.
          </P>
          <SubTitle>Exceptions</SubTitle>
          <P>In limited circumstances I may retain minimal personal data beyond the standard retention period where necessary for:</P>
          <UL items={[
            "legal compliance, including adherence to applicable laws, regulations, or law enforcement requests;",
            "dispute resolution, to investigate, defend, or settle legal claims;",
            "contract enforcement, to uphold agreements and protect legitimate interests.",
          ]} />
          <P>Once retention is no longer required for these purposes, I will ensure the final deletion or anonymisation of your data.</P>

          {/* 9 */}
          <SectionTitle num="9">What Security Measures Do I Use?</SectionTitle>
          <P>
            I take the security of your personal data seriously and have put reasonable technical
            safeguards in place to protect it against unauthorised access, loss, alteration, or misuse.
          </P>
          <SubTitle>Technical Measures</SubTitle>
          <UL items={[
            "Encryption in transit and at rest, via Firebase and Cloudflare's industry-standard infrastructure;",
            "Access controls limiting who can access data stored in Firebase;",
            "Secure user authentication managed through Firebase Authentication;",
            "Regular review of third-party processors' security practices and policies.",
          ]} />
          <SubTitle>Acknowledgment of Limitations</SubTitle>
          <P>
            While I take commercially reasonable steps to protect your data, no system is entirely
            immune to risk. Protecting your information is an ongoing commitment, and I continuously
            review and improve my practices. If you have concerns about the security of your data,
            please contact me at slimmerapphelp@gmail.com.
          </P>

          {/* 10 */}
          <SectionTitle num="10">How Do I Respond to Security Incidents?</SectionTitle>
          <P>
            In the unlikely event of a personal data breach, I will promptly assess the incident,
            contain its impact, and evaluate the risk to your rights and freedoms.
          </P>
          <P>
            If the breach is likely to result in a high risk to you, I will notify you without undue
            delay, providing details of what happened, the data affected, and what steps you can take
            to protect yourself.
          </P>
          <P>
            Where required by law, I will report the breach to the UK's Information Commissioner's
            Office (ICO) within 72 hours of becoming aware of it. All incidents will be documented,
            and measures will be implemented to prevent recurrence.
          </P>
          <P>
            To report a security concern or potential breach, please contact me at
            slimmerapphelp@gmail.com.
          </P>

          {/* 11 */}
          <SectionTitle num="11">What Are Your Rights Over Your Data?</SectionTitle>
          <P>As a user subject to UK GDPR, you have the following rights regarding your personal data:</P>
          {[
            { title: "Right to Access", body: "You can request a copy of the personal data I hold about you, along with details of how it is processed, why, and with whom it is shared." },
            { title: "Right to Rectification", body: "If your personal data is inaccurate, incomplete, or out of date, you can ask me to correct or update it." },
            { title: "Right to Restrict Processing", body: "You can ask me to pause processing your data in certain circumstances — for example, while I verify its accuracy, or if you contest whether I have legitimate grounds to process it." },
            { title: "Right to Data Portability", body: "You can request your personal data in a structured, commonly used, and machine-readable format, and ask for it to be transferred to another provider where technically feasible." },
            { title: "Right to Object", body: "You can object to processing based on legitimate interests, and I will cease processing unless I can demonstrate compelling legitimate grounds that override your interests." },
            { title: "Right to Withdraw Consent", body: "Where I process your data on the basis of consent — such as for progress photos — you can withdraw that consent at any time. Withdrawing consent will not affect the lawfulness of processing that took place before withdrawal." },
          ].map(({ title, body }) => (
            <div key={title}>
              <SubTitle>{title}</SubTitle>
              <P>{body}</P>
            </div>
          ))}
          <SubTitle>Right to Erasure ('Right to be Forgotten')</SubTitle>
          <P>You can request deletion of your personal data where:</P>
          <UL items={[
            "the data is no longer necessary for the purposes for which it was collected;",
            "you withdraw consent and there is no other lawful basis for processing;",
            "you object to processing and there are no overriding legitimate grounds;",
            "your data was processed unlawfully; or",
            "deletion is required to comply with a legal obligation.",
          ]} />
          <P>This right may not apply where processing is necessary for legal compliance or the establishment, exercise, or defence of legal claims.</P>
          <SubTitle>Right to Lodge a Complaint</SubTitle>
          <P>If you believe your privacy rights have been violated, you have the right to make a complaint to the UK's Information Commissioner's Office (ICO):</P>
          <div
            className="rounded-xl px-5 py-4 mb-3 text-sm"
            style={{ backgroundColor: "#fff", border: "1px solid rgba(138,106,96,0.14)", color: "#4A3228", lineHeight: "1.8" }}
          >
            <p><strong style={{ color: "#1A0F0A" }}>Website:</strong> ico.org.uk</p>
            <p><strong style={{ color: "#1A0F0A" }}>Telephone:</strong> 0303 123 1113</p>
          </div>
          <P>To exercise any of the rights listed above, please contact me at slimmerapphelp@gmail.com.</P>

          {/* 12 */}
          <SectionTitle num="12">How Can You Manage Your Data?</SectionTitle>
          <SubTitle>Accessing or Updating Your Data</SubTitle>
          <P>You can update your profile information within the App at any time. If you need further assistance, email me at slimmerapphelp@gmail.com.</P>
          <SubTitle>Deleting Your Account</SubTitle>
          <SubTitle>Option 1 — In the App</SubTitle>
          <UL items={[
            "Open Profile → Settings.",
            "Select Profile Details.",
            "Tap Delete Account and confirm on the prompt.",
          ]} />
          <P>
            This will initiate deletion of your account and all associated data, including progress
            photos, workout history, and logged health data.
          </P>
          <div
            className="rounded-xl px-5 py-3.5 mb-3 text-sm leading-relaxed"
            style={{ backgroundColor: "rgba(217,151,128,0.07)", border: "1px solid rgba(217,151,128,0.18)", color: "#6B4A40" }}
          >
            <strong style={{ color: "#1A0F0A" }}>Please note:</strong> Deleting your account within
            Slimmer does not automatically cancel your App Store subscription. You will need to manage
            your subscription separately through your Apple ID settings (Settings → Apple ID →
            Subscriptions).
          </div>
          <SubTitle>Option 2 — Email Request</SubTitle>
          <P>Email me at slimmerapphelp@gmail.com with a brief description of your request, and I will process it for you.</P>
          <div
            className="rounded-xl px-5 py-3.5 mb-3 text-sm leading-relaxed"
            style={{ backgroundColor: "rgba(217,151,128,0.07)", border: "1px solid rgba(217,151,128,0.18)", color: "#6B4A40" }}
          >
            <strong style={{ color: "#1A0F0A" }}>Important:</strong> Once your account is deleted, I
            may not be able to restore any associated data. All progress, photos, and subscription
            access will be permanently removed.
          </div>

          {/* 13 */}
          <SectionTitle num="13">How Do I Process Your Requests?</SectionTitle>
          <SubTitle>Response Timeframe</SubTitle>
          <P>
            I aim to respond to all valid requests within 30 days of receipt. If your request is
            complex or I am dealing with a high volume of requests, I may require additional time. In
            that case, I will inform you of the extension and provide a revised timeline.
          </P>
          <SubTitle>Right to Decline</SubTitle>
          <P>
            I reserve the right to decline requests that are manifestly unfounded, excessive, or
            repetitive under applicable privacy law. If I decline your request, I will explain why.
          </P>
          <SubTitle>Identity Verification</SubTitle>
          <P>
            To protect your privacy and prevent unauthorised access, I may ask you to verify your
            identity before processing certain requests — particularly requests for access or deletion.
            If I cannot reasonably verify your identity, I may be unable to fulfil the request, and I
            will let you know.
          </P>

          <Divider />

          {/* Footer note */}
          <p className="text-xs leading-relaxed text-center" style={{ color: "#9A7D73" }}>
            This Privacy Policy was last updated on [Date]. If you have any questions, please contact{" "}
            <a href="mailto:slimmerapphelp@gmail.com" className="underline" style={{ color: "#D99780" }}>
              Ilya Seyfouri
            </a>.
          </p>

          {/* Back link */}
          <div className="mt-10 text-center">
            <a
              href="/"
              className="btn-press inline-flex items-center gap-2 text-sm font-medium px-5 py-2.5 rounded-full"
              style={{ border: "1.5px solid rgba(138,106,96,0.2)", color: "#6B4A40", backgroundColor: "#fff" }}
            >
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                <path d="M9 11L4 7l5-4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              Back to Slimmer
            </a>
          </div>

        </div>
      </main>
    </>
  );
}
