import React from 'react';
import { Helmet } from 'react-helmet-async';
import { ChevronRight } from 'lucide-react';
import ShareButton from '../components/ShareButton';
import StructuredData from '../components/StructuredData';
import { useCompanyData } from '../contexts/CompanyDataContext';
import { getBaseUrl } from '../utils/getAssetUrl';
import { normalizePhoneForTel } from '../utils/phone';
import { buildBreadcrumbArray } from '../schemas/breadcrumbSchema';
import { trackEvent } from '../utils/analytics.js';

const PrivacyPage = () => {
  const { companyData, getContextualEmail } = useCompanyData();
  const textColor = { color: 'var(--color-text)' };
  const mutedTextColor = { color: 'var(--color-text-muted)' };

  const BASE_URL = getBaseUrl();

  return (
    <div className="min-h-screen pt-32 pb-16" style={{ backgroundColor: 'var(--color-bg)' }}>
      <Helmet>
        <title>Privacy Policy | Roma Mart Convenience</title>
        <meta
          name="description"
          content="Learn how Roma Mart Convenience collects, uses, and protects your personal information. PIPEDA compliant privacy policy."
        />
        <link rel="canonical" href={`${companyData.baseUrl}/privacy/`} />
      </Helmet>

      {/* Breadcrumb Schema */}
      <StructuredData
        type="BreadcrumbList"
        data={{ breadcrumbs: buildBreadcrumbArray('Privacy', `${companyData.baseUrl}/privacy/`) }}
      />

      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="max-w-4xl mx-auto px-4 mb-8">
        <ol className="flex items-center gap-2 text-sm font-inter">
          <li>
            <a href={`${BASE_URL}`} className="hover:text-accent transition-colors" style={mutedTextColor}>
              Home
            </a>
          </li>
          <li aria-hidden="true">
            <ChevronRight size={16} style={mutedTextColor} />
          </li>
          <li aria-current="page" className="font-semibold" style={textColor}>
            Privacy Policy
          </li>
        </ol>
      </nav>

      <div className="max-w-4xl mx-auto px-4">
        <div className="flex flex-wrap items-start justify-between gap-4 mb-8">
          <h1 className="text-4xl uppercase" style={{ color: 'var(--color-heading)' }}>
            Privacy Policy
          </h1>
          <ShareButton
            title="Roma Mart Privacy Policy"
            text="Read Roma Mart's privacy policy"
            source="privacy"
            style={{ backgroundColor: 'var(--color-accent)', color: 'var(--color-on-accent)' }}
          />
        </div>

        <div className="prose max-w-none font-inter">
          <p className="mb-6" style={textColor}>
            <strong>Effective Date:</strong> July 28, 2025
            <br />
            <strong>Last updated:</strong> December 23, 2026
          </p>

          <section className="mb-8">
            <h2 className="text-2xl uppercase mb-4" style={{ color: 'var(--color-heading)' }}>
              1. Introduction
            </h2>
            <p className="leading-relaxed mb-4" style={textColor}>
              Roma Mart Corp. ("we," "us," or "our") operates the website romamart.ca and the retail store at 189-3
              Wellington Street, Sarnia, ON N7T 1G6. We are committed to protecting your personal information and your
              right to privacy in accordance with Canadian privacy laws, including the Personal Information Protection
              and Electronic Documents Act (PIPEDA).
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl uppercase mb-4" style={{ color: 'var(--color-heading)' }}>
              2. Information We Collect
            </h2>
            <p className="leading-relaxed mb-4" style={textColor}>
              We collect information that you provide directly to us, including:
            </p>
            <ul className="list-disc pl-6 space-y-2 mb-4" style={textColor}>
              <li>Name and contact information (email, phone number)</li>
              <li>Messages sent via our contact form</li>
              <li>Payment information (processed securely by our payment processor)</li>
              <li>Purchase history for loyalty programs or returns (when applicable)</li>
              <li>Video footage from in-store security cameras (CCTV)</li>
              <li>Store visit data (if you use in-store services like ATM or BTM)</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl uppercase mb-4" style={{ color: 'var(--color-heading)' }}>
              3. How We Use Your Information
            </h2>
            <p className="leading-relaxed mb-4" style={textColor}>
              We use the information we collect to:
            </p>
            <ul className="list-disc pl-6 space-y-2 mb-4" style={textColor}>
              <li>Process transactions and orders</li>
              <li>Respond to customer inquiries and provide support</li>
              <li>Send marketing communications (with your consent)</li>
              <li>Improve our website and services</li>
              <li>Manage customer loyalty programs (optional)</li>
              <li>Ensure the safety and security of staff and customers</li>
              <li>Comply with legal and regulatory requirements</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl uppercase mb-4" style={{ color: 'var(--color-heading)' }}>
              4. Cookies and Tracking
            </h2>
            <p className="leading-relaxed mb-4" style={textColor}>
              We use cookies and similar tracking technologies to enhance your experience. For detailed information,
              please see our{' '}
              <a href={`${BASE_URL}cookies`} style={{ color: 'var(--color-accent)', textDecoration: 'underline' }}>
                Cookie Policy
              </a>
              .
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl uppercase mb-4" style={{ color: 'var(--color-heading)' }}>
              5. Data Retention
            </h2>
            <p className="leading-relaxed mb-4" style={textColor}>
              We retain your personal information only for as long as necessary to fulfill the purposes outlined in this
              policy, unless a longer retention period is required by law. CCTV footage is retained for a limited time
              and automatically deleted unless required for a security investigation. Customer data (e.g., loyalty
              program information) is kept only as long as needed to provide you with service.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl uppercase mb-4" style={{ color: 'var(--color-heading)' }}>
              6. Sharing Your Information
            </h2>
            <p className="leading-relaxed mb-4" style={textColor}>
              We do not sell or share your personal information with third parties unless required by law or needed to
              fulfill a service you requested (e.g., payment processing).
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl uppercase mb-4" style={{ color: 'var(--color-heading)' }}>
              7. Third-Party Service Providers
            </h2>
            <p className="leading-relaxed mb-4" style={textColor}>
              We use service providers to operate our website and our business systems. They process personal
              information only on our instructions and only for the purposes described in this policy:
            </p>
            <ul className="list-disc pl-6 space-y-2 mb-4" style={textColor}>
              <li>
                <strong>GitHub Pages and Fastly</strong> — hosting and delivery of this website
              </li>
              <li>
                <strong>Netlify</strong> — hosting of our administration dashboard
              </li>
              <li>
                <strong>Neon</strong> — PostgreSQL database hosting
              </li>
              <li>
                <strong>Cloudflare</strong> — content delivery, security and object storage (R2)
              </li>
              <li>
                <strong>Google Analytics 4</strong> — aggregate website analytics
              </li>
              <li>
                <strong>Zoho</strong> — business email
              </li>
              <li>
                <strong>ConnectTeam</strong> — employee scheduling (employee data only)
              </li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl uppercase mb-4" style={{ color: 'var(--color-heading)' }}>
              8. Your Rights
            </h2>
            <p className="leading-relaxed mb-4" style={textColor}>
              Under PIPEDA, you have the right to:
            </p>
            <ul className="list-disc pl-6 space-y-2 mb-4" style={textColor}>
              <li>Access your personal information</li>
              <li>Correct inaccurate information</li>
              <li>Request deletion of your information (subject to legal requirements)</li>
              <li>Withdraw consent for marketing communications</li>
              <li>File a complaint with the Privacy Commissioner of Canada</li>
            </ul>
            <p className="leading-relaxed mb-4" style={textColor}>
              If you are in Quebec, Law 25 (Quebec&apos;s privacy law) gives you additional rights: to be informed of
              how your information is used, to access and correct it, to receive it in a structured and commonly used
              technological format (portability), to ask us to stop disseminating your information (de-indexing), to
              request that your information be deleted (the right to be forgotten), and to file a complaint with the
              Commission d&apos;accès à l&apos;information (CAI).
            </p>
            <p className="leading-relaxed mb-4" style={textColor}>
              We apply the same protections as a matter of policy to visitors in the European Union and the United
              Kingdom, including the right to erasure under Article 17 of the GDPR, even where the GDPR does not
              strictly apply to us.
            </p>
            <p className="leading-relaxed mb-4" style={textColor}>
              We aim to respond to access requests within 30 days, or as required by law.
            </p>
            <p className="leading-relaxed" style={textColor}>
              This privacy policy is displayed in-store, available at the checkout and upon request. By shopping with us
              or participating in store programs, you consent to this policy.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl uppercase mb-4" style={{ color: 'var(--color-heading)' }}>
              9. Privacy Breach Notification
            </h2>
            <p className="leading-relaxed mb-4" style={textColor}>
              If a privacy breach creates a real risk of significant harm, we will notify affected individuals and the
              Office of the Privacy Commissioner of Canada as required by PIPEDA. Where Quebec Law 25 applies, we will
              notify affected individuals and the Commission d&apos;accès à l&apos;information (CAI) promptly and no
              later than 72 hours after we discover the breach, and we will keep a register of breaches.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl uppercase mb-4" style={{ color: 'var(--color-heading)' }}>
              10. Contact Us
            </h2>
            <p className="leading-relaxed mb-4" style={textColor}>
              If you have questions about this Privacy Policy or wish to exercise your rights, please contact us:
            </p>
            <div className="p-6 rounded-lg" style={{ backgroundColor: 'var(--color-surface)' }}>
              <p style={textColor}>
                <strong>{companyData.legalName}</strong>
              </p>
              <p style={textColor}>{companyData.location?.address?.street}</p>
              <p style={textColor}>
                {companyData.location?.address?.city}, {companyData.location?.address?.province}{' '}
                {companyData.location?.address?.postalCode}
              </p>
              <p style={textColor}>
                Email:{' '}
                <a
                  href={`mailto:${getContextualEmail('privacy')}`}
                  style={{ color: 'var(--color-accent)' }}
                  onClick={() => trackEvent('email_click', { source: 'privacy' })}
                >
                  {getContextualEmail('privacy')}
                </a>
              </p>
              <p style={textColor}>
                Phone:{' '}
                <a
                  href={`tel:${normalizePhoneForTel(companyData.location?.contact?.phone)}`}
                  style={{ color: 'var(--color-accent)' }}
                >
                  {companyData.location?.contact?.phone}
                </a>
              </p>
              <p className="text-sm mt-4" style={mutedTextColor}>
                GST/HST#: {companyData.gstNumber}
              </p>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};

export default PrivacyPage;
