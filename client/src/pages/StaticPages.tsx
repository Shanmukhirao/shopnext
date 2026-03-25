import { Link } from 'react-router-dom'
import { MapPin, Phone, Mail, Clock, ArrowLeft } from 'lucide-react'

function PageShell({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-10">
      <Link to="/" className="inline-flex items-center gap-1.5 text-sm text-orange-500 hover:underline mb-6">
        <ArrowLeft className="w-3.5 h-3.5" /> Back to Home
      </Link>
      <h1 className="text-3xl font-bold text-gray-900 mb-8">{title}</h1>
      <div className="prose prose-gray max-w-none text-gray-600 leading-relaxed space-y-5">
        {children}
      </div>
    </div>
  )
}

export function AboutPage() {
  return (
    <PageShell title="About Us">
      <p>
        <strong className="text-gray-800">ShopNest</strong> is your one-stop online grocery and lifestyle destination, built
        to make everyday shopping effortless. We connect local suppliers and trusted brands directly with
        customers across India — delivering fresh produce, pantry staples, personal care and more to your
        doorstep.
      </p>
      <h2 className="text-xl font-semibold text-gray-800 !mt-8">Our Mission</h2>
      <p>
        To make quality products accessible to every household through a seamless digital shopping experience,
        with transparent pricing and fast delivery.
      </p>
      <h2 className="text-xl font-semibold text-gray-800">Our Values</h2>
      <ul className="list-disc pl-5 space-y-2">
        <li><strong>Freshness</strong> — We source directly from trusted suppliers.</li>
        <li><strong>Transparency</strong> — No hidden charges. Ever.</li>
        <li><strong>Speed</strong> — Same-day or next-day delivery on most orders.</li>
        <li><strong>Customer First</strong> — Easy returns and responsive support.</li>
      </ul>
      <h2 className="text-xl font-semibold text-gray-800">Get in Touch</h2>
      <div className="space-y-2 not-prose">
        {[
          { Icon: MapPin, text: '123 Market Street, Hyderabad, 500049' },
          { Icon: Phone, text: '+91 12345 67890' },
          { Icon: Mail,  text: 'hello@shopnest.in' },
          { Icon: Clock, text: '9:00 AM – 6:00 PM, Mon–Sat' },
        ].map(({ Icon, text }) => (
          <div key={text} className="flex items-center gap-2 text-sm text-gray-600">
            <Icon className="w-4 h-4 text-orange-400 shrink-0" />
            <span>{text}</span>
          </div>
        ))}
      </div>
    </PageShell>
  )
}

export function ContactPage() {
  return (
    <PageShell title="Contact Us">
      <p>We'd love to hear from you. Reach out via any of the channels below and we'll get back to you as soon as possible.</p>
      <div className="grid sm:grid-cols-2 gap-5 not-prose !mt-8">
        {[
          { Icon: Phone, label: 'Phone', value: '+91 12345 67890', href: 'tel:+911234567890' },
          { Icon: Mail,  label: 'Email', value: 'hello@shopnest.in', href: 'mailto:hello@shopnest.in' },
          { Icon: MapPin, label: 'Address', value: '123 Market Street, Hyderabad, 500049', href: '#' },
          { Icon: Clock,  label: 'Support Hours', value: '9:00 AM – 6:00 PM, Mon–Sat', href: '#' },
        ].map(({ Icon, label, value, href }) => (
          <a key={label} href={href}
            className="flex items-start gap-3 p-4 rounded-xl border border-gray-200 hover:border-orange-300 hover:bg-orange-50 transition-colors group">
            <div className="w-9 h-9 rounded-lg bg-orange-100 flex items-center justify-center shrink-0 group-hover:bg-orange-200 transition-colors">
              <Icon className="w-4 h-4 text-orange-500" />
            </div>
            <div>
              <p className="text-xs text-gray-400 font-medium uppercase tracking-wide">{label}</p>
              <p className="text-sm font-semibold text-gray-800 mt-0.5">{value}</p>
            </div>
          </a>
        ))}
      </div>
    </PageShell>
  )
}

export function TermsPage() {
  return (
    <PageShell title="Terms & Conditions">
      <p>Last updated: March 2026. By using ShopNest you agree to the following terms.</p>
      {[
        ['1. Acceptance of Terms', 'By accessing or using the ShopNest platform (website or app) you agree to be bound by these terms. If you do not agree, please do not use our services.'],
        ['2. User Accounts', 'You must provide a valid mobile number to register. You are responsible for maintaining the confidentiality of your OTP and account credentials.'],
        ['3. Orders & Payments', 'All prices are in Indian Rupees (₹) and inclusive of applicable taxes. We reserve the right to cancel orders in case of pricing errors, stock unavailability, or suspected fraud.'],
        ['4. Delivery', 'Delivery timelines are estimates. Delays may occur due to weather, logistics, or other unforeseen circumstances. ShopNest is not liable for delivery failures beyond our control.'],
        ['5. Intellectual Property', 'All content on this platform — including logos, images, and text — is the property of ShopNest and may not be reproduced without written permission.'],
        ['6. Governing Law', 'These terms are governed by the laws of India. Disputes shall be subject to the exclusive jurisdiction of courts in Hyderabad.'],
      ].map(([heading, body]) => (
        <div key={heading as string}>
          <h2 className="text-lg font-semibold text-gray-800">{heading}</h2>
          <p>{body}</p>
        </div>
      ))}
    </PageShell>
  )
}

export function PrivacyPage() {
  return (
    <PageShell title="Privacy Policy">
      <p>Your privacy matters to us. This policy explains what data we collect, how we use it, and your rights.</p>
      {[
        ['What We Collect', 'Mobile number, name, delivery address, order history, and device/browser information for analytics.'],
        ['How We Use It', 'To process orders, send OTP verifications, personalise recommendations, and improve our service.'],
        ['Data Sharing', 'We do not sell your data. We share it only with delivery partners and payment processors as necessary to fulfil your order.'],
        ['Data Retention', 'We retain your data for as long as your account is active or as required by Indian law.'],
        ['Your Rights', 'You may request access, correction, or deletion of your personal data by emailing hello@shopnest.in.'],
        ['Cookies', 'We use cookies solely to maintain your login session and shopping cart. You can disable cookies in your browser settings.'],
      ].map(([heading, body]) => (
        <div key={heading as string}>
          <h2 className="text-lg font-semibold text-gray-800">{heading}</h2>
          <p>{body}</p>
        </div>
      ))}
    </PageShell>
  )
}

export function ReturnPolicyPage() {
  return (
    <PageShell title="Return Policy">
      <p>We want you to be completely satisfied with every purchase. Here's how returns work.</p>
      {[
        ['Eligible Items', 'Most non-perishable items can be returned within 7 days of delivery. Perishable goods (fruits, vegetables, dairy) are eligible for return only if delivered damaged or expired.'],
        ['How to Initiate', 'Contact our support via the app, email, or phone within the return window. Provide your order ID and a photo of the item.'],
        ['Pickup', 'We will arrange a free pickup from your delivery address within 2 business days of return approval.'],
        ['Refund Timeline', 'Refunds are processed within 5–7 business days after we receive the returned item. The amount will be credited to your original payment method or ShopNest wallet.'],
        ['Non-Returnable Items', 'Personal care products opened after delivery, customised products, and gift cards are non-returnable.'],
      ].map(([heading, body]) => (
        <div key={heading as string}>
          <h2 className="text-lg font-semibold text-gray-800">{heading}</h2>
          <p>{body}</p>
        </div>
      ))}
    </PageShell>
  )
}

export function RefundPolicyPage() {
  return (
    <PageShell title="Refund Policy">
      <p>ShopNest guarantees a hassle-free refund experience.</p>
      {[
        ['Eligibility', 'Refunds are issued for approved returns, cancelled orders (before dispatch), and items that were not delivered.'],
        ['Refund Methods', 'Refunds are credited to the original payment source (UPI, card, net banking) or as ShopNest Wallet credits at your preference.'],
        ['Processing Time', 'Wallet credits: instant. Bank/card refunds: 5–7 business days depending on your bank.'],
        ['Partial Refunds', 'If only part of your order qualifies, a partial refund will be issued for the eligible items only.'],
        ['Disputes', 'If you believe a refund was incorrectly denied, email hello@shopnest.in with your order ID and we will review within 48 hours.'],
      ].map(([heading, body]) => (
        <div key={heading as string}>
          <h2 className="text-lg font-semibold text-gray-800">{heading}</h2>
          <p>{body}</p>
        </div>
      ))}
    </PageShell>
  )
}

export function FAQsPage() {
  const faqs = [
    ['How do I place an order?', "Browse products, add items to your cart, and proceed to checkout. You'll receive an OTP for login if you're new."],
    ['What payment methods are accepted?', 'We accept UPI, credit/debit cards, net banking, and cash on delivery for eligible orders.'],
    ['How do I track my order?', "After placing an order you'll receive a confirmation SMS. Track it under \"My Orders\" in your account."],
    ['Can I change my delivery address?', 'Address changes are allowed within 30 minutes of placing the order. Contact support immediately.'],
    ['What if an item is out of stock?', 'Out-of-stock items will be refunded automatically within 2 business days.'],
    ['Is there a minimum order value?', 'Free delivery on orders above ₹299. Orders below ₹299 attract a small delivery fee.'],
    ['How do I cancel my order?', 'Orders can be cancelled before dispatch from the "My Orders" section or by contacting support.'],
    ['Are the products genuine?', 'Yes — all products are sourced directly from verified brands and local suppliers.'],
  ]
  return (
    <PageShell title="FAQs">
      <p>Answers to the most common questions.</p>
      <div className="not-prose space-y-3 !mt-6">
        {faqs.map(([q, a]) => (
          <details key={q}
            className="group border border-gray-200 rounded-xl overflow-hidden">
            <summary className="flex items-center justify-between px-5 py-4 cursor-pointer font-medium text-gray-800 text-sm select-none hover:bg-orange-50 transition-colors list-none">
              {q}
              <span className="ml-4 text-orange-400 text-lg transition-transform group-open:rotate-45 shrink-0">+</span>
            </summary>
            <div className="px-5 pb-4 pt-1 text-sm text-gray-500 border-t border-gray-100">
              {a}
            </div>
          </details>
        ))}
      </div>
    </PageShell>
  )
}
