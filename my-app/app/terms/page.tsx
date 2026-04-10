import type { Metadata } from "next";
import Nav from "../components/Nav";

export const metadata: Metadata = {
  title: "Terms of Use — Slimmer",
  description: "Terms of Use for the Slimmer app by Ilya Seyfouri.",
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

function OL({ items }: { items: React.ReactNode[] }) {
  return (
    <ol className="mb-3 flex flex-col gap-1.5 ml-1">
      {items.map((item, i) => (
        <li key={i} className="flex items-start gap-2.5 text-sm leading-relaxed" style={{ color: "#4A3228" }}>
          <span className="shrink-0 font-semibold" style={{ color: "#D99780", minWidth: "20px" }}>{i + 1}.</span>
          <span>{item}</span>
        </li>
      ))}
    </ol>
  );
}

function Callout({ children, warning }: { children: React.ReactNode; warning?: boolean }) {
  return (
    <div
      className="rounded-xl px-5 py-4 mb-4 text-sm leading-relaxed"
      style={{
        backgroundColor: warning ? "rgba(217,151,128,0.1)" : "rgba(217,151,128,0.07)",
        border: `1px solid ${warning ? "rgba(217,151,128,0.3)" : "rgba(217,151,128,0.18)"}`,
        color: "#6B4A40",
      }}
    >
      {children}
    </div>
  );
}

function Divider() {
  return <div className="my-10" style={{ borderTop: "1px solid rgba(138,106,96,0.12)" }} />;
}

export default function TermsPage() {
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
              Terms of Use
            </h1>
            <p className="text-sm" style={{ color: "#9A7D73" }}>
              Effective Date: [Date]
            </p>
          </div>

          {/* 1. Introduction */}
          <SectionTitle num="1">Introduction</SectionTitle>
          <P>
            These Terms of Use (the "Terms") apply to your use of "Slimmer" (the "App") and all related
            services, features, and content made available through it (collectively, the "Service"),
            provided by Ilya Seyfouri, an individual developer based in England ("I", "me", or "my").
          </P>
          <P>Slimmer is available exclusively as an iOS app through the Apple App Store.</P>
          <P>
            If you have any questions about these Terms or the Service, please get in touch at:{" "}
            <a href="mailto:slimmerapphelp@gmail.com" className="underline" style={{ color: "#D99780" }}>
              slimmerapphelp@gmail.com
            </a>
          </P>

          <Callout warning>
            <p className="font-semibold mb-2" style={{ color: "#1A0F0A" }}>
              Important Notice Regarding Automatic Renewals
            </p>
            <p className="mb-2">
              THIS SERVICE INCLUDES AUTO-RENEWING SUBSCRIPTIONS. BY STARTING A FREE TRIAL OR COMPLETING
              A PURCHASE, YOU AGREE THAT YOUR SUBSCRIPTION WILL RENEW AUTOMATICALLY AT THE END OF EACH
              BILLING CYCLE UNLESS YOU CANCEL AT LEAST TWENTY-FOUR (24) HOURS BEFORE THE RENEWAL DATE.
            </p>
            <p className="mb-2">
              IF YOU DO NOT CANCEL IN TIME, THE APPLICABLE FEE WILL BE CHARGED TO YOUR APPLE ID ACCOUNT.
              DELETING THE APP OR YOUR ACCOUNT DOES NOT CANCEL YOUR SUBSCRIPTION. TO STOP AUTO-RENEWAL,
              YOU MUST CANCEL THROUGH YOUR APPLE ID SUBSCRIPTION SETTINGS.
            </p>
            <p>For more details, see Section 6 — Subscription Terms and Renewals.</p>
          </Callout>

          {/* 2. Key Provisions */}
          <SectionTitle num="2">Key Provisions Notice</SectionTitle>
          <P>Before continuing, please be aware of these important sections:</P>
          <UL items={[
            "Disclaimers of Warranties (Section 10): Important information about the nature of the Service and what I can and cannot guarantee.",
            "Limitation of Liability (Section 11): Outlines the limits of my liability for any damages or losses.",
            "Dispute Resolution (Section 18): Explains how disputes between us will be resolved under the laws of England and Wales.",
          ]} />
          <P>
            By downloading, installing, or using any part of the Service, you confirm that you have
            read, understood, and agreed to be bound by these Terms.
          </P>
          <Callout warning>
            IF YOU DO NOT AGREE TO THESE TERMS, PLEASE DO NOT ACCESS OR USE THE SERVICE.
          </Callout>

          {/* 3. Changes */}
          <SectionTitle num="3">Changes to These Terms</SectionTitle>
          <P>
            I may update these Terms from time to time to reflect changes to the Service, applicable
            laws, or how the App works. When I do, I will update the "Effective Date" at the top and
            may notify you through the App or by email where significant changes are made.
          </P>
          <P>
            If you do not agree with any updated Terms, you should stop using the Service and delete
            your account before the updates take effect. Your continued use of the Service after changes
            are published constitutes your acceptance of the updated Terms.
          </P>

          {/* 4. Disclaimers */}
          <SectionTitle num="4">Important Disclaimers</SectionTitle>
          <P>Slimmer is designed to support your fitness and body confidence journey. Please read the following disclaimers carefully.</P>

          <SubTitle>For Informational and Wellness Purposes Only</SubTitle>
          <P>
            The App and all content, plans, and recommendations within it are for general wellness and
            fitness purposes only. I am not a licensed medical professional, doctor, or healthcare
            provider, and nothing in the Service constitutes medical advice, diagnosis, or treatment.
          </P>

          <SubTitle>Results May Vary</SubTitle>
          <P>
            While Slimmer is designed to support your goals, individual results depend on many personal
            factors including your circumstances, commitment, and lifestyle. I make no guarantees about
            specific outcomes. Any examples, testimonials, or progress photos shown are illustrative
            only and should not be interpreted as a promise of similar results.
          </P>

          <SubTitle>Accuracy</SubTitle>
          <P>
            I do my best to keep information within the App accurate, but I cannot guarantee the
            completeness or reliability of all content at all times. Always verify information
            independently and consult a qualified professional before making health or fitness decisions.
          </P>

          <SubTitle>Not a Medical Device</SubTitle>
          <P>
            Slimmer is not a medical device and does not provide medical advice. Always consult a
            licensed healthcare professional before beginning a new fitness programme, particularly if
            you have a medical condition, are pregnant, or have other specific health concerns.
          </P>

          <SubTitle>Seek Professional Advice</SubTitle>
          <P>
            Never ignore or delay seeking professional medical advice because of something you have read
            or accessed through the App. If you believe you are experiencing a medical emergency,
            contact the emergency services immediately.
          </P>

          <SubTitle>No Medical Relationship</SubTitle>
          <P>Using Slimmer does not create a physician-patient or any other professional healthcare relationship.</P>

          <SubTitle>Weekly Progress Photos</SubTitle>
          <P>
            Slimmer includes an optional feature that allows you to take and store weekly face photos to
            track your transformation over time. Please note:
          </P>
          <UL items={[
            "Progress photos are stored securely and are linked only to your account.",
            "They are not used for biometric identification or facial recognition of any kind.",
            "They are used solely to display your personal visual progress within the App.",
            "Photos are processed only with your explicit consent and in accordance with the Privacy Policy.",
          ]} />
          <P>By using the progress photo feature, you acknowledge and agree that:</P>
          <UL items={[
            "Progress photos are for personal reference only and do not constitute a medical or dermatological assessment.",
            "Any reliance on progress photos is at your sole discretion and risk.",
            "I am not responsible for any decisions, actions, or outcomes based on your progress photos.",
          ]} />
          <P>
            You may withdraw consent for this feature at any time by contacting me at{" "}
            <a href="mailto:slimmerapphelp@gmail.com" className="underline" style={{ color: "#D99780" }}>
              slimmerapphelp@gmail.com
            </a>.
          </P>

          <SubTitle>AI Coach</SubTitle>
          <P>
            Slimmer includes an AI coaching feature powered by OpenAI technology (GPT API). The AI
            Coach is designed to provide general fitness guidance and motivational support. Please be
            aware that:
          </P>
          <UL items={[
            "Outputs are generated automatically and may occasionally contain inaccuracies or errors.",
            "The AI Coach is not a licensed medical or fitness professional and does not provide medical advice, diagnosis, or treatment.",
            "You should not share sensitive personal, financial, or medical information with the AI Coach.",
            "You agree to use the AI Coach responsibly and not to generate or share any content that is harmful, misleading, unlawful, harassing, or otherwise inappropriate.",
            "I am not responsible for any decisions, actions, or outcomes arising from reliance on AI-generated content. All AI outputs should be evaluated with your own critical judgement before being acted upon.",
            "I may use your interactions with the AI Coach to improve the functionality of the Service, in accordance with the Privacy Policy.",
          ]} />

          <SubTitle>Your Responsibility</SubTitle>
          <P>
            You acknowledge that I am not liable for any claims, losses, or damages arising directly
            or indirectly from your use of, or reliance on, any content or guidance provided through
            the Service. By choosing to use the Service, you do so voluntarily and accept full
            responsibility for your own health, fitness, and wellbeing decisions.
          </P>

          {/* 5. Registration and Eligibility */}
          <SectionTitle num="5">Registration and Eligibility</SectionTitle>

          <SubTitle>Age Restrictions</SubTitle>
          <P>
            Slimmer is intended for individuals aged [minimum age] or older. I do not knowingly allow
            children to register for or use the Service. If you are aware that a child is using Slimmer
            in breach of these Terms, please contact me at{" "}
            <a href="mailto:slimmerapphelp@gmail.com" className="underline" style={{ color: "#D99780" }}>
              slimmerapphelp@gmail.com
            </a>{" "}
            and I will take steps to address it.
          </P>

          <SubTitle>Your Account</SubTitle>
          <P>
            To access the full Service, you will need to create an account ("Account"). By doing so,
            you agree to provide accurate, current, and complete information and to keep it up to date.
            You are responsible for all activity that takes place under your Account.
          </P>
          <P>
            Your login credentials are for your personal use only and must be kept secure and
            confidential. Please do not share them with anyone else. If you suspect unauthorised access
            to your Account, contact me at{" "}
            <a href="mailto:slimmerapphelp@gmail.com" className="underline" style={{ color: "#D99780" }}>
              slimmerapphelp@gmail.com
            </a>{" "}
            immediately.
          </P>

          {/* 6. Subscriptions */}
          <SectionTitle num="6">Subscriptions</SectionTitle>

          <SubTitle>General Information</SubTitle>
          <P>Some features of Slimmer are only available through a paid subscription. The following plans are available:</P>
          <UL items={[
            "Monthly plan: £11.59 per month",
            "6-month plan",
            "Annual plan",
          ]} />
          <P>
            All subscriptions are purchased exclusively through the Apple App Store. Prices displayed
            at the time of purchase in the App Store apply.
          </P>

          <SubTitle>Free Trial</SubTitle>
          <P>
            I offer a 3-day free trial for new subscribers, where available. If a trial is offered,
            this will be clearly stated during the checkout process in the App Store. I reserve the
            right to restrict participation in multiple trial offers.
          </P>
          <Callout warning>
            UNLESS YOU CANCEL YOUR TRIAL AT LEAST TWENTY-FOUR (24) HOURS BEFORE THE END OF THE TRIAL
            PERIOD, YOUR APPLE ID WILL AUTOMATICALLY BE CHARGED THE APPLICABLE SUBSCRIPTION FEE. THE
            PAID SUBSCRIPTION WILL BEGIN IMMEDIATELY UPON THE TRIAL'S EXPIRATION AND WILL CONTINUE ON
            A RECURRING BASIS UNLESS CANCELLED.
          </Callout>

          <SubTitle>Subscription Terms and Renewals</SubTitle>
          <P>
            Your subscription will renew automatically at the end of each billing cycle unless you
            cancel at least 24 hours before the renewal date.
          </P>
          <P>
            <strong style={{ color: "#1A0F0A" }}>Pricing Changes.</strong> I reserve the right to
            change subscription prices, to the extent permitted by applicable law. Where a price change
            applies to your subscription, I will give you advance notice. Updated pricing will take
            effect from the next billing cycle. If you do not accept the new price, you may cancel your
            subscription before the end of the current billing cycle.
          </P>
          <P>
            <strong style={{ color: "#1A0F0A" }}>Promotions.</strong> From time to time I may offer
            promotional pricing. Promotional rates apply to the initial payment only and do not affect
            future renewal pricing.
          </P>
          <P>
            <strong style={{ color: "#1A0F0A" }}>No Future Commitments.</strong> Your subscription
            purchase is not contingent on the delivery of any future features, updates, or
            functionality.
          </P>

          <SubTitle>Billing</SubTitle>
          <P>
            All payments for Slimmer are processed exclusively through the Apple App Store. By
            completing a purchase or activating a subscription through the App, you authorise Apple to
            charge the payment method associated with your Apple ID at the point of checkout or upon
            expiry of any applicable free trial.
          </P>
          <P>
            I do not collect, store, or process your payment card details. All billing is managed
            independently by Apple in accordance with their own terms and privacy policy.
          </P>
          <P>
            If your payment method is declined or expires, Apple may suspend your access to
            subscription features until valid payment details are provided.
          </P>
          <P>
            <strong style={{ color: "#1A0F0A" }}>Non-Refundable Transactions.</strong> Except where
            required by applicable law or as stated in these Terms, all payments are final and
            non-refundable.
          </P>

          <SubTitle>Refunds</SubTitle>
          <P>
            All refund requests for App Store purchases must be directed to Apple, as Apple manages all
            billing and refund decisions for App Store transactions independently. You can submit a
            refund request through Apple at{" "}
            <span style={{ color: "#D99780" }}>reportaproblem.apple.com</span>.
          </P>
          <P>
            I am not able to process refunds for App Store purchases directly, as I do not have access
            to your billing or payment information.
          </P>

          <SubTitle>Chargebacks and Payment Disputes</SubTitle>
          <P>
            If you have a concern about a charge, I encourage you to contact me at{" "}
            <a href="mailto:slimmerapphelp@gmail.com" className="underline" style={{ color: "#D99780" }}>
              slimmerapphelp@gmail.com
            </a>{" "}
            before raising a dispute with Apple or your bank. I am happy to try to help resolve issues
            directly where I am able to.
          </P>
          <P>
            If a chargeback or payment dispute is filed in bad faith, I reserve the right to suspend or
            terminate your Account. If a dispute is later resolved in my favour and you wish to continue
            using the Service, please contact me at{" "}
            <a href="mailto:slimmerapphelp@gmail.com" className="underline" style={{ color: "#D99780" }}>
              slimmerapphelp@gmail.com
            </a>.
          </P>

          <SubTitle>Cancellation</SubTitle>
          <Callout warning>
            TO PREVENT AUTO-RENEWAL AND AVOID BEING CHARGED FOR THE NEXT SUBSCRIPTION PERIOD, YOU MUST
            CANCEL YOUR SUBSCRIPTION BEFORE THE CURRENT TERM ENDS.
            <br /><br />
            IMPORTANT: DELETING THE APP OR YOUR ACCOUNT DOES NOT AUTOMATICALLY CANCEL YOUR
            SUBSCRIPTION. YOU MUST CANCEL THROUGH YOUR APPLE ID SUBSCRIPTION SETTINGS.
          </Callout>
          <P>To cancel your App Store subscription:</P>
          <OL items={[
            "Open the Settings app on your iPhone.",
            "Tap your name at the top.",
            "Tap Subscriptions.",
            "Select Slimmer and tap Cancel Subscription.",
          ]} />
          <P>
            Ensure cancellation is completed at least 24 hours before the end of your trial or current
            subscription period. For further guidance, visit Apple's support page on managing
            subscriptions.
          </P>

          {/* 7. Your Use */}
          <SectionTitle num="7">Your Use of the Service</SectionTitle>

          <SubTitle>Your Representations</SubTitle>
          <P>By accessing or using the Service, you confirm that:</P>
          <UL items={[
            "You have the legal capacity to enter into these Terms and agree to comply with them in full.",
            "You are at least [minimum age] years of age.",
            "All information you provide is true, accurate, and complete.",
            "You will not use the Service for any unlawful or unauthorised purpose.",
            "You will comply with the Apple App Store terms, conditions, and policies. Apple and its subsidiaries are third-party beneficiaries of these Terms to the extent necessary to protect their rights.",
          ]} />

          <SubTitle>Permitted Use</SubTitle>
          <P>The Service is for your personal, non-commercial use only.</P>

          <SubTitle>Prohibited Use</SubTitle>
          <P>You agree not to use the Service, directly or indirectly, to:</P>
          <UL items={[
            "develop or assist in the development of any competing product or service;",
            "damage, disable, overburden, or impair the Service or interfere with other users' access to or enjoyment of it;",
            "engage in any fraudulent, deceptive, or harmful activity, or upload or distribute viruses, malware, or other harmful code;",
            "copy, modify, translate, or create derivative works based on the Service or any part of it without prior written permission;",
            "reverse engineer, decompile, disassemble, or attempt to extract source code from the Service, except as expressly permitted by applicable law;",
            "bypass, disable, or interfere with any security features or technical protections of the Service;",
            "remove or alter any copyright, trademark, or proprietary notices contained within the Service;",
            "use the Service for any commercial or revenue-generating purpose without my express written approval;",
            "share, sublicense, assign, sell, rent, or transfer your access to the Service or its content to others;",
            "upload or share content that is unlawful, harmful, defamatory, obscene, violent, harassing, or otherwise objectionable;",
            "upload content that infringes the intellectual property, privacy, or other rights of any third party;",
            "conduct any automated text or data mining, scraping, or web crawling activities in connection with the Service.",
          ]} />

          <SubTitle>Right to Suspend or Terminate</SubTitle>
          <P>
            If you breach these Terms, I reserve the right to suspend or terminate your access to the
            Service immediately and without prior notice.
          </P>

          {/* 8. Intellectual Property */}
          <SectionTitle num="8">Intellectual Property and Limited Licence</SectionTitle>

          <SubTitle>Content</SubTitle>
          <P>
            All text, images, graphics, designs, logos, software, and other content forming part of the
            Service (excluding any content you create) is proprietary to me or to third-party licensors.
            All rights are reserved.
          </P>

          <SubTitle>Licence</SubTitle>
          <P>
            Subject to your compliance with these Terms, I grant you a limited, revocable,
            non-exclusive, non-transferable, and non-sublicensable licence to access and use the Service
            for your personal, non-commercial use only. No additional rights are granted, whether
            express or implied.
          </P>

          {/* 9. Your Content */}
          <SectionTitle num="9">Your Content</SectionTitle>

          <SubTitle>Your Ownership</SubTitle>
          <P>
            You retain all rights, title, and interest in any content you submit, upload, or create
            through the Service, including workout logs, progress photos, and any other materials you
            provide ("Your Content").
          </P>

          <SubTitle>Licence Grant</SubTitle>
          <P>
            By submitting Your Content through the Service, you grant me a non-exclusive, royalty-free
            licence to use, store, and display Your Content solely to operate, maintain, and improve the
            Service. Personal data included within Your Content is handled strictly in accordance with
            the Privacy Policy and your consent preferences, and is expressly excluded from any broader
            use.
          </P>

          <SubTitle>Revocation</SubTitle>
          <P>
            If you wish to revoke this licence for specific content, please contact me at{" "}
            <a href="mailto:slimmerapphelp@gmail.com" className="underline" style={{ color: "#D99780" }}>
              slimmerapphelp@gmail.com
            </a>{" "}
            and I will take reasonable steps to remove it, subject to any applicable technical or legal
            limitations.
          </P>
          <P>
            I am not responsible for the accuracy or quality of any content you create or upload. I may
            remove content that violates these Terms without notice, and I am not liable for any
            resulting loss.
          </P>

          {/* 10. Warranty */}
          <SectionTitle num="10">Warranty Disclaimer</SectionTitle>
          <P>
            The Service is provided on an "as is" and "as available" basis, without any representations,
            warranties, or guarantees of any kind, express or implied. To the fullest extent permitted
            by law, I disclaim all warranties, including:
          </P>
          <UL items={[
            "implied warranties of merchantability, fitness for a particular purpose, and non-infringement;",
            "warranties that the Service will be uninterrupted, error-free, secure, or available at any particular time or location;",
            "warranties that defects or errors will be corrected;",
            "warranties that the Service will be free from viruses or other harmful components;",
            "warranties that the results you obtain from using the Service will meet your expectations.",
          ]} />
          <P>Your use of the Service is entirely at your own risk.</P>
          <P>
            I reserve the right to modify, update, suspend, or discontinue the Service or any part of
            it at any time. I am not liable for any disruption or loss resulting from such changes.
          </P>
          <P>
            Outputs from the AI Coach are used at your sole risk and should not be relied upon as a
            substitute for professional advice.
          </P>

          <SubTitle>UK Consumer Rights</SubTitle>
          <P>
            If you are a consumer based in the United Kingdom, the Service will conform to the agreed
            description, functionality, and performance at the time of purchase or download. I will
            provide necessary updates, including security updates, as required under applicable UK law.
            If the Service fails to conform to these Terms, you have the right to request that the
            issue be corrected within a reasonable time, or, if it is not corrected, to receive a price
            reduction or refund in accordance with your statutory rights under UK consumer protection
            law.
          </P>
          <P>Nothing in these Terms affects your statutory rights as a UK consumer.</P>

          {/* 11. Limitation of Liability */}
          <SectionTitle num="11">Limitation of Liability</SectionTitle>
          <Callout>
            <p className="mb-3">
              TO THE FULLEST EXTENT PERMITTED BY APPLICABLE LAW, I SHALL NOT BE LIABLE FOR ANY
              INDIRECT, INCIDENTAL, SPECIAL, CONSEQUENTIAL, OR PUNITIVE DAMAGES, OR FOR ANY LOSS OF
              PROFITS, REVENUE, DATA, OR GOODWILL, ARISING OUT OF OR IN CONNECTION WITH THESE TERMS
              OR YOUR USE OF THE SERVICE, REGARDLESS OF WHETHER SUCH LIABILITY ARISES FROM CONTRACT,
              TORT (INCLUDING NEGLIGENCE), OR ANY OTHER LEGAL THEORY.
            </p>
            <p>
              MY TOTAL AGGREGATE LIABILITY TO YOU FOR ALL CLAIMS ARISING UNDER OR RELATED TO THESE
              TERMS OR YOUR USE OF THE SERVICE SHALL NOT EXCEED THE TOTAL AMOUNT YOU HAVE PAID TO ME
              DURING THE TWELVE (12) MONTHS IMMEDIATELY PRECEDING THE EVENT GIVING RISE TO THE CLAIM.
            </p>
          </Callout>
          <P>Nothing in these Terms excludes or limits my liability for:</P>
          <UL items={[
            "death or personal injury caused by my negligence;",
            "fraud or fraudulent misrepresentation;",
            "any other liability that cannot be excluded or limited under applicable UK law, including your statutory rights as a consumer.",
          ]} />

          {/* 12. Indemnity */}
          <SectionTitle num="12">Indemnity</SectionTitle>
          <P>
            To the fullest extent permitted by applicable law, you agree to indemnify and hold harmless
            Ilya Seyfouri from and against any claims, liabilities, damages, losses, costs, and
            reasonable legal expenses arising out of or related to:
          </P>
          <UL items={[
            "your use or misuse of the Service;",
            "your violation of these Terms or any applicable policies; or",
            "your violation of the rights of any third party, including intellectual property rights or privacy rights.",
          ]} />

          {/* 13. Third-Party Services */}
          <SectionTitle num="13">Third-Party Services</SectionTitle>
          <P>
            The Service integrates with and may include links to third-party services, including
            Firebase, RevenueCat, OpenAI, and Cloudflare Stream. These services are operated by third
            parties, and I do not control, endorse, or assume responsibility for their content,
            availability, accuracy, or data practices. Your use of any third-party service is at your
            own risk and is subject to that party's own terms and privacy policies.
          </P>
          <P>
            I am not liable for any damages, losses, or issues arising from your use of or reliance on
            third-party services.
          </P>

          {/* 14. Privacy */}
          <SectionTitle num="14">Your Privacy</SectionTitle>
          <P>
            Your personal data is processed in accordance with the{" "}
            <a href="/privacy" className="underline" style={{ color: "#D99780" }}>
              Slimmer Privacy Policy
            </a>
            , which is incorporated into these Terms by reference. Please read it carefully — it
            explains what data I collect, how I use it, how long I keep it, and what rights you have.
          </P>
          <P>
            Where any inconsistency arises between these Terms and the Privacy Policy, the provisions
            of these Terms shall take precedence.
          </P>

          {/* 15. Communication */}
          <SectionTitle num="15">Communication and Support</SectionTitle>

          <SubTitle>Support</SubTitle>
          <P>
            I am happy to help with any questions or issues you have with Slimmer. You can reach me at{" "}
            <a href="mailto:slimmerapphelp@gmail.com" className="underline" style={{ color: "#D99780" }}>
              slimmerapphelp@gmail.com
            </a>. While I am not legally obligated to provide customer support, I will always do my
            best to respond promptly and helpfully.
          </P>

          <SubTitle>Feedback</SubTitle>
          <P>
            If you share feedback, suggestions, or ideas with me through the App or by email, you agree
            that such feedback is voluntary and non-confidential, and that I may use it to improve the
            Service without any obligation or compensation to you.
          </P>

          {/* 16. Copyright */}
          <SectionTitle num="16">Copyright Infringement</SectionTitle>
          <P>
            If you believe that content within the App infringes your copyright, please contact me in
            writing at{" "}
            <a href="mailto:slimmerapphelp@gmail.com" className="underline" style={{ color: "#D99780" }}>
              slimmerapphelp@gmail.com
            </a>. Your notice should include:
          </P>
          <UL items={[
            "your contact details (name, address, and email);",
            "a description of the copyrighted work you believe has been infringed;",
            "information identifying where within the App the allegedly infringing material appears;",
            "a statement that you have a good-faith belief that the use is not authorised by the copyright owner, its agent, or the law;",
            "a statement, made to the best of your knowledge, that the information provided is accurate and that you are the copyright owner or are authorised to act on their behalf; and",
            "your electronic or physical signature.",
          ]} />
          <P>I will review all valid notices and take appropriate action.</P>

          {/* 17. Termination */}
          <SectionTitle num="17">Termination</SectionTitle>

          <SubTitle>Term</SubTitle>
          <P>These Terms take effect from the date you first access or use the Service.</P>

          <SubTitle>Termination by Me</SubTitle>
          <P>I may suspend or terminate your access to the Service, or delete your Account, without prior notice if:</P>
          <UL items={[
            "you have used the Service in breach of these Terms;",
            "unauthorised access or suspicious activity is detected on your Account;",
            "I decide to withdraw the Service in whole or in part;",
            "I am required to do so by law or regulation; or",
            "you request deletion of your Account or personal data.",
          ]} />
          <P>
            I reserve the right to block re-registration if your account has been suspended or
            terminated for breach of these Terms.
          </P>

          <SubTitle>Termination by You</SubTitle>
          <P>You may terminate these Terms at any time by deleting your Account through the in-app functionality:</P>
          <div
            className="rounded-xl px-5 py-4 mb-4 text-sm"
            style={{ backgroundColor: "#fff", border: "1px solid rgba(138,106,96,0.14)", color: "#4A3228", lineHeight: "1.8" }}
          >
            Profile → Settings → Delete Account → Confirm
          </div>
          <P>
            If you have an active subscription, please cancel it separately through your Apple ID
            settings before deleting your account, as deleting your account does not automatically
            cancel your subscription. If you delete your account while a subscription remains active,
            you will retain access to subscription features until the end of the current paid period,
            unless you request otherwise.
          </P>

          <SubTitle>Effect of Termination</SubTitle>
          <P>
            Upon termination, all licences granted to you under these Terms will end immediately.
            Sections 8, 9, 10, 11, 12, 14, 18, and 20 will survive termination.
          </P>

          {/* 18. Dispute Resolution */}
          <SectionTitle num="18">Dispute Resolution</SectionTitle>

          <SubTitle>Informal Resolution First</SubTitle>
          <P>
            If you have a concern or complaint, please contact me at{" "}
            <a href="mailto:slimmerapphelp@gmail.com" className="underline" style={{ color: "#D99780" }}>
              slimmerapphelp@gmail.com
            </a>{" "}
            before taking any formal steps. I genuinely want to resolve issues fairly and will do my
            best to address your concerns promptly.
          </P>

          <SubTitle>Governing Law and Jurisdiction</SubTitle>
          <P>
            These Terms are governed by and construed in accordance with the laws of England and Wales.
            Subject to your statutory rights as a consumer, both parties submit to the exclusive
            jurisdiction of the courts of England and Wales for the resolution of any dispute arising
            under or in connection with these Terms.
          </P>

          <SubTitle>Consumer Rights</SubTitle>
          <P>
            If you are a consumer resident in the United Kingdom, nothing in these Terms affects your
            right to bring proceedings in the courts of the country in which you are resident or to
            rely on any mandatory consumer protection provisions available to you under applicable UK
            law.
          </P>

          {/* 19. Withdrawal & ADR */}
          <SectionTitle num="19">Withdrawal and Alternative Dispute Resolution</SectionTitle>

          <SubTitle>Your Right to Withdraw</SubTitle>
          <P>
            If you are a consumer based in the United Kingdom, you have a statutory right to withdraw
            from a contract for services within 14 days of entering into it, without giving a reason.
          </P>

          <SubTitle>Exception for Digital Services</SubTitle>
          <P>
            When you purchase a subscription or activate a free trial, access to the Service begins
            immediately. By consenting to immediate access, you acknowledge and agree that you waive
            your statutory right of withdrawal, as performance of the contract has begun at your express
            request within the withdrawal period.
          </P>

          <SubTitle>Exercising Your Right</SubTitle>
          <P>
            If the right of withdrawal applies to your specific circumstances, you may exercise it by
            sending a clear written statement of your intention to withdraw to{" "}
            <a href="mailto:slimmerapphelp@gmail.com" className="underline" style={{ color: "#D99780" }}>
              slimmerapphelp@gmail.com
            </a>{" "}
            before the 14-day withdrawal period expires. While not mandatory, you may use the following
            template:
          </P>
          <div
            className="rounded-xl px-5 py-4 mb-4 text-sm italic"
            style={{ backgroundColor: "#fff", border: "1px solid rgba(138,106,96,0.14)", color: "#6B4A40", lineHeight: "1.9" }}
          >
            I hereby give notice that I withdraw from my contract for the purchase of the following
            service: [description of service]. Ordered on: [date]. Name: [your name]. Date: [date].
          </div>

          <SubTitle>Refunds on Withdrawal</SubTitle>
          <P>
            If you validly exercise your right of withdrawal, I will deduct a proportionate amount for
            any portion of the service already used up to the point of notification. Any applicable
            refund will be processed using the same payment method as the original transaction.
          </P>

          <SubTitle>Alternative Dispute Resolution</SubTitle>
          <P>
            If I am unable to resolve your complaint to your satisfaction, you may seek assistance from
            an approved alternative dispute resolution (ADR) provider. For guidance on your options,
            you can contact Citizens Advice (citizensadvice.org.uk) or visit the Chartered Trading
            Standards Institute (CTSI) website. I am not currently a member of any specific ADR scheme,
            but I will always endeavour to resolve complaints fairly and directly.
          </P>

          {/* 20. Miscellaneous */}
          <SectionTitle num="20">Miscellaneous</SectionTitle>

          {[
            {
              title: "Governing Law",
              body: "These Terms are governed by the laws of England and Wales. The UN Convention on Contracts for the International Sale of Goods does not apply.",
            },
            {
              title: "Entire Agreement",
              body: "These Terms constitute the entire agreement between you and me regarding your access to and use of the Service and supersede all prior agreements, understandings, or representations, whether written or oral.",
            },
            {
              title: "No Waiver",
              body: "My failure to exercise any right under these Terms at any time does not constitute a waiver of that right. Any waiver must be made explicitly in writing.",
            },
            {
              title: "Severability",
              body: "If any provision of these Terms is found to be invalid or unenforceable by a court of competent jurisdiction, that provision will be modified or severed to the minimum extent necessary, without affecting the enforceability of the remaining provisions.",
            },
            {
              title: "Assignment",
              body: "You may not assign or transfer your rights or obligations under these Terms without my prior written consent. I may assign or transfer my rights and obligations at any time, including in connection with a transfer of the Service, and will provide reasonable notice where required.",
            },
            {
              title: "Electronic Communications",
              body: "By using the Service or communicating with me electronically, you agree that electronic communications, notices, and disclosures carry the same legal effect as written communications.",
            },
            {
              title: "Force Majeure",
              body: "I shall not be liable for any delay or failure to perform my obligations under these Terms due to causes beyond my reasonable control, including natural disasters, governmental actions, labour disputes, or disruptions to telecommunications or infrastructure.",
            },
            {
              title: "Third-Party Rights",
              body: "These Terms are intended solely for the benefit of you and me. No third party has the right to enforce any provision of these Terms under the Contracts (Rights of Third Parties) Act 1999, except that Apple and its subsidiaries are third-party beneficiaries of these Terms to the extent necessary to enforce their own rights.",
            },
            {
              title: "Headings",
              body: "Section headings are provided for convenience only and do not affect the interpretation of these Terms.",
            },
          ].map(({ title, body }) => (
            <div key={title}>
              <SubTitle>{title}</SubTitle>
              <P>{body}</P>
            </div>
          ))}

          <Divider />

          {/* Footer note */}
          <p className="text-xs leading-relaxed text-center" style={{ color: "#9A7D73" }}>
            If you have any questions about these Terms, please contact{" "}
            <a href="mailto:slimmerapphelp@gmail.com" className="underline" style={{ color: "#D99780" }}>
              Ilya Seyfouri
            </a>{" "}
            at slimmerapphelp@gmail.com. Website: [Placeholder]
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
