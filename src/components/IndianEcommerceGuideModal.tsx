import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import {
  X,
  Server,
  CreditCard,
  Truck,
  ShieldCheck,
  Smartphone,
  FileText,
  Building2,
  CheckCircle2,
  MapPin,
  ExternalLink,
  Code,
  Sparkles,
  Zap,
  Globe,
  ArrowRight,
  HelpCircle,
  QrCode,
  Radio,
  Layers,
} from 'lucide-react';

interface GuideModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const IndianEcommerceGuideModal: React.FC<GuideModalProps> = ({ isOpen, onClose }) => {
  const [activeTab, setActiveTab] = useState<'architecture' | 'payments' | 'logistics' | 'gst' | 'checklist'>('architecture');
  const [testPincode, setTestPincode] = useState('500081');
  const [pincodeResult, setPincodeResult] = useState<any>(null);

  if (!isOpen) return null;

  const handleTestPincode = (e: React.FormEvent) => {
    e.preventDefault();
    if (!testPincode || testPincode.length !== 6) return;

    // Simulate real-world Delhivery / Shiprocket PIN code lookup
    const cityMap: Record<string, { city: string; state: string; hub: string; days: string }> = {
      '500081': { city: 'Hyderabad', state: 'Telangana', hub: 'HITEC City Fulfillment Hub', days: 'Same Day / Tomorrow' },
      '400001': { city: 'Mumbai', state: 'Maharashtra', hub: 'Bandra-Kurla Logistics Center', days: '1 Business Day' },
      '110001': { city: 'New Delhi', state: 'Delhi NCR', hub: 'Gurugram Express Gateway', days: '1-2 Days' },
      '560001': { city: 'Bengaluru', state: 'Karnataka', hub: 'Whitefield E-Com Fulfillment', days: 'Tomorrow' },
      '600001': { city: 'Chennai', state: 'Tamil Nadu', hub: 'Guindy Cargo Terminal', days: '2 Days' },
      '700001': { city: 'Kolkata', state: 'West Bengal', hub: 'Salt Lake Regional Hub', days: '2 Days' },
    };

    const res = cityMap[testPincode] || {
      city: 'Tier 2 / Tier 3 City',
      state: 'Pan-India Delivery',
      hub: 'Regional Shiprocket Node',
      days: '2-3 Business Days',
    };

    setPincodeResult(res);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-3 sm:p-6 overflow-y-auto animate-fade-in">
      <div className="relative w-full max-w-4xl bg-white dark:bg-zinc-950 text-zinc-900 dark:text-white rounded-3xl border border-zinc-200 dark:border-zinc-800 shadow-2xl overflow-hidden my-auto max-h-[92vh] flex flex-col">
        {/* Header */}
        <div className="p-6 bg-gradient-to-r from-orange-600 via-amber-600 to-amber-700 text-white flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-white/20 backdrop-blur-md flex items-center justify-center font-bold text-lg text-white">
              🇮🇳
            </div>
            <div>
              <span className="px-2.5 py-0.5 rounded-full bg-black/20 text-white text-[10px] font-extrabold uppercase tracking-widest border border-white/20">
                Production Launch Blueprint
              </span>
              <h2 className="text-xl font-bold font-serif text-white mt-0.5">
                Real-World E-Commerce Architecture in India
              </h2>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2.5 rounded-full bg-black/20 hover:bg-black/30 text-white transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tab Navigation */}
        <div className="flex border-b border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/50 overflow-x-auto text-xs font-bold uppercase tracking-wider">
          <button
            onClick={() => setActiveTab('architecture')}
            className={`px-5 py-3 border-b-2 transition-colors whitespace-nowrap cursor-pointer flex items-center gap-2 ${
              activeTab === 'architecture'
                ? 'border-orange-500 text-orange-600 dark:text-orange-400 bg-white dark:bg-zinc-900'
                : 'border-transparent text-zinc-500 hover:text-zinc-900 dark:hover:text-white'
            }`}
          >
            <Server className="w-4 h-4 text-orange-500" />
            <span>1. System Architecture</span>
          </button>

          <button
            onClick={() => setActiveTab('payments')}
            className={`px-5 py-3 border-b-2 transition-colors whitespace-nowrap cursor-pointer flex items-center gap-2 ${
              activeTab === 'payments'
                ? 'border-orange-500 text-orange-600 dark:text-orange-400 bg-white dark:bg-zinc-900'
                : 'border-transparent text-zinc-500 hover:text-zinc-900 dark:hover:text-white'
            }`}
          >
            <CreditCard className="w-4 h-4 text-emerald-500" />
            <span>2. UPI & Razorpay</span>
          </button>

          <button
            onClick={() => setActiveTab('logistics')}
            className={`px-5 py-3 border-b-2 transition-colors whitespace-nowrap cursor-pointer flex items-center gap-2 ${
              activeTab === 'logistics'
                ? 'border-orange-500 text-orange-600 dark:text-orange-400 bg-white dark:bg-zinc-900'
                : 'border-transparent text-zinc-500 hover:text-zinc-900 dark:hover:text-white'
            }`}
          >
            <Truck className="w-4 h-4 text-blue-500" />
            <span>3. Shiprocket Logistics</span>
          </button>

          <button
            onClick={() => setActiveTab('gst')}
            className={`px-5 py-3 border-b-2 transition-colors whitespace-nowrap cursor-pointer flex items-center gap-2 ${
              activeTab === 'gst'
                ? 'border-orange-500 text-orange-600 dark:text-orange-400 bg-white dark:bg-zinc-900'
                : 'border-transparent text-zinc-500 hover:text-zinc-900 dark:hover:text-white'
            }`}
          >
            <FileText className="w-4 h-4 text-purple-500" />
            <span>4. GST Compliance</span>
          </button>

          <button
            onClick={() => setActiveTab('checklist')}
            className={`px-5 py-3 border-b-2 transition-colors whitespace-nowrap cursor-pointer flex items-center gap-2 ${
              activeTab === 'checklist'
                ? 'border-orange-500 text-orange-600 dark:text-orange-400 bg-white dark:bg-zinc-900'
                : 'border-transparent text-zinc-500 hover:text-zinc-900 dark:hover:text-white'
            }`}
          >
            <CheckCircle2 className="w-4 h-4 text-amber-500" />
            <span>5. Launch Checklist</span>
          </button>
        </div>

        {/* Content Body */}
        <div className="p-6 overflow-y-auto space-y-6 flex-1 custom-scrollbar text-sm">
          {/* TAB 1: ARCHITECTURE */}
          {activeTab === 'architecture' && (
            <div className="space-y-6 animate-fade-in">
              <div className="p-4 rounded-2xl bg-orange-50 dark:bg-orange-950/20 border border-orange-200 dark:border-orange-900/40 text-orange-900 dark:text-orange-200 leading-relaxed">
                <h3 className="font-bold text-base flex items-center gap-2 mb-1">
                  <Zap className="w-5 h-5 text-orange-500" /> Real-World Stack for Indian E-Commerce (Flipkart / Amazon India Style)
                </h3>
                <p className="text-xs opacity-90">
                  To transition this preview application into a scalable production platform in India, you connect the React client to real cloud services, payment gateways, and logistics partners.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-4 rounded-2xl bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 space-y-2">
                  <div className="flex items-center gap-2 font-bold text-zinc-900 dark:text-white">
                    <Server className="w-4 h-4 text-orange-500" />
                    <span>1. Cloud Hosting (Asia-South1 Mumbai)</span>
                  </div>
                  <p className="text-xs text-zinc-600 dark:text-zinc-400">
                    Deploy backend on Google Cloud Run or AWS Mumbai region to achieve sub-40ms latency for users across India.
                  </p>
                </div>

                <div className="p-4 rounded-2xl bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 space-y-2">
                  <div className="flex items-center gap-2 font-bold text-zinc-900 dark:text-white">
                    <Smartphone className="w-4 h-4 text-emerald-500" />
                    <span>2. MSG91 / Twilio Mobile OTP Login</span>
                  </div>
                  <p className="text-xs text-zinc-600 dark:text-zinc-400">
                    Over 80% of Indian e-commerce users sign up via 10-digit mobile number + SMS OTP instead of passwords.
                  </p>
                </div>

                <div className="p-4 rounded-2xl bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 space-y-2">
                  <div className="flex items-center gap-2 font-bold text-zinc-900 dark:text-white">
                    <CreditCard className="w-4 h-4 text-blue-500" />
                    <span>3. Razorpay / Cashfree Gateway</span>
                  </div>
                  <p className="text-xs text-zinc-600 dark:text-zinc-400">
                    Integrate Razorpay SDK for instant UPI deep-linking (PhonePe, Google Pay, Paytm, BHIM) + EMI & COD.
                  </p>
                </div>

                <div className="p-4 rounded-2xl bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 space-y-2">
                  <div className="flex items-center gap-2 font-bold text-zinc-900 dark:text-white">
                    <Truck className="w-4 h-4 text-purple-500" />
                    <span>4. Shiprocket / Delhivery Courier API</span>
                  </div>
                  <p className="text-xs text-zinc-600 dark:text-zinc-400">
                    Automated courier selection across 29,000+ Indian pincodes with instant shipping label generation.
                  </p>
                </div>
              </div>

              {/* Code snippet example */}
              <div className="p-4 rounded-2xl bg-zinc-900 text-zinc-200 font-mono text-xs border border-zinc-800 space-y-2">
                <div className="flex items-center justify-between text-zinc-400 border-b border-zinc-800 pb-2">
                  <span className="flex items-center gap-1.5"><Code className="w-4 h-4 text-amber-500" /> server/routes/payment.ts</span>
                  <span>Node.js + Razorpay SDK</span>
                </div>
                <pre className="text-[11px] overflow-x-auto text-amber-300/90 leading-relaxed">
{`import Razorpay from 'razorpay';

const razorpay = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID!,
  key_secret: process.env.RAZORPAY_KEY_SECRET!,
});

app.post('/api/create-order', async (req, res) => {
  const options = {
    amount: req.body.amountInPaise, // e.g. ₹1,499 -> 149900 paise
    currency: 'INR',
    receipt: \`rcpt_\${Date.now()}\`,
    notes: { pincode: req.body.pincode, customerPhone: req.body.phone }
  };
  const order = await razorpay.orders.create(options);
  res.json(order);
});`}
                </pre>
              </div>
            </div>
          )}

          {/* TAB 2: PAYMENTS */}
          {activeTab === 'payments' && (
            <div className="space-y-6 animate-fade-in">
              <h3 className="text-base font-bold text-zinc-900 dark:text-white flex items-center gap-2">
                <CreditCard className="w-5 h-5 text-emerald-500" /> Indian Payment Gateway Ecosystem
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                <div className="p-4 rounded-2xl bg-emerald-50 dark:bg-emerald-950/20 border border-emerald-200 dark:border-emerald-900/40 text-center space-y-1">
                  <QrCode className="w-6 h-6 text-emerald-600 dark:text-emerald-400 mx-auto" />
                  <h4 className="font-bold text-zinc-900 dark:text-white">UPI QR & Intent</h4>
                  <p className="text-xs text-zinc-600 dark:text-zinc-400">PhonePe, GPay, Paytm, BHIM deep linking (70%+ market share)</p>
                </div>

                <div className="p-4 rounded-2xl bg-blue-50 dark:bg-blue-950/20 border border-blue-200 dark:border-blue-900/40 text-center space-y-1">
                  <CreditCard className="w-6 h-6 text-blue-600 dark:text-blue-400 mx-auto" />
                  <h4 className="font-bold text-zinc-900 dark:text-white">RuPay & Cards</h4>
                  <p className="text-xs text-zinc-600 dark:text-zinc-400">Zero MDR RuPay credit card on UPI transactions</p>
                </div>

                <div className="p-4 rounded-2xl bg-purple-50 dark:bg-purple-950/20 border border-purple-200 dark:border-purple-900/40 text-center space-y-1">
                  <Building2 className="w-6 h-6 text-purple-600 dark:text-purple-400 mx-auto" />
                  <h4 className="font-bold text-zinc-900 dark:text-white">Netbanking</h4>
                  <p className="text-xs text-zinc-600 dark:text-zinc-400">HDFC, ICICI, SBI, Axis direct netbanking gateways</p>
                </div>

                <div className="p-4 rounded-2xl bg-amber-50 dark:bg-amber-950/20 border border-amber-200 dark:border-amber-900/40 text-center space-y-1">
                  <ShieldCheck className="w-6 h-6 text-amber-600 dark:text-amber-400 mx-auto" />
                  <h4 className="font-bold text-zinc-900 dark:text-white">COD with OTP</h4>
                  <p className="text-xs text-zinc-600 dark:text-zinc-400">Cash on Delivery verified by doorstep SMS OTP to reduce RTO</p>
                </div>
              </div>

              <div className="p-5 rounded-2xl bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 space-y-3">
                <h4 className="font-bold text-zinc-900 dark:text-white">How Razorpay Webhooks Handle Instant Payment Success:</h4>
                <ol className="list-decimal list-inside text-xs text-zinc-600 dark:text-zinc-400 space-y-2 leading-relaxed">
                  <li>User completes payment on PhonePe or GPay.</li>
                  <li>Razorpay server fires a signed POST request to <code className="bg-zinc-200 dark:bg-zinc-800 px-1 py-0.5 rounded text-amber-600 dark:text-amber-400">/api/webhooks/razorpay</code>.</li>
                  <li>Server verifies HMAC SHA256 signature using your secret key.</li>
                  <li>Order status updates in Database to "Processing" and auto-triggers Shiprocket pick-up API call.</li>
                </ol>
              </div>
            </div>
          )}

          {/* TAB 3: LOGISTICS */}
          {activeTab === 'logistics' && (
            <div className="space-y-6 animate-fade-in">
              <h3 className="text-base font-bold text-zinc-900 dark:text-white flex items-center gap-2">
                <Truck className="w-5 h-5 text-blue-500" /> Pan-India Pincode Serviceability & Courier Allocation
              </h3>

              {/* Interactive PIN code test form */}
              <div className="p-5 rounded-2xl bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 space-y-4">
                <h4 className="font-bold text-zinc-900 dark:text-white text-xs uppercase tracking-wider">
                  Test Indian Pincode Delivery Estimate API (Simulation)
                </h4>

                <form onSubmit={handleTestPincode} className="flex gap-2 max-w-md">
                  <input
                    type="text"
                    maxLength={6}
                    value={testPincode}
                    onChange={(e) => setTestPincode(e.target.value.replace(/\D/g, ''))}
                    placeholder="Enter 6-digit PIN (e.g. 500081, 400001)"
                    className="flex-1 px-4 py-2 rounded-xl bg-white dark:bg-zinc-950 border border-zinc-300 dark:border-zinc-700 text-xs font-mono font-bold focus:outline-none focus:border-orange-500"
                  />
                  <button
                    type="submit"
                    className="px-5 py-2 rounded-xl bg-orange-600 hover:bg-orange-500 text-white font-bold text-xs uppercase cursor-pointer"
                  >
                    Check PIN
                  </button>
                </form>

                {pincodeResult && (
                  <div className="p-4 rounded-xl bg-orange-500/10 border border-orange-500/30 text-xs space-y-1 text-zinc-800 dark:text-zinc-200 animate-fade-in">
                    <p className="font-bold text-orange-600 dark:text-orange-400">
                      📍 Serviceable Area: {pincodeResult.city}, {pincodeResult.state} (PIN: {testPincode})
                    </p>
                    <p>Fulfillment Center: <strong>{pincodeResult.hub}</strong></p>
                    <p>Expected Express Delivery: <strong className="text-emerald-600 dark:text-emerald-400">{pincodeResult.days}</strong></p>
                  </div>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                <div className="p-4 rounded-2xl bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800">
                  <span className="font-bold text-zinc-900 dark:text-white block mb-1">Delhivery Direct</span>
                  <p className="text-zinc-500">Deep integration for heavy luxury goods, surface & air cargo with OTP delivery.</p>
                </div>
                <div className="p-4 rounded-2xl bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800">
                  <span className="font-bold text-zinc-900 dark:text-white block mb-1">BlueDart Express</span>
                  <p className="text-zinc-500">Premium guaranteed next-day air freight for high-value jewelry & tech.</p>
                </div>
                <div className="p-4 rounded-2xl bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800">
                  <span className="font-bold text-zinc-900 dark:text-white block mb-1">Shiprocket Aggregator</span>
                  <p className="text-zinc-500">Automatically routes orders to lowest cost / fastest courier among 17+ partners.</p>
                </div>
              </div>
            </div>
          )}

          {/* TAB 4: GST */}
          {activeTab === 'gst' && (
            <div className="space-y-6 animate-fade-in">
              <h3 className="text-base font-bold text-zinc-900 dark:text-white flex items-center gap-2">
                <FileText className="w-5 h-5 text-purple-500" /> GST Tax Structure & Invoicing Rules
              </h3>

              <div className="p-4 rounded-2xl bg-purple-50 dark:bg-purple-950/20 border border-purple-200 dark:border-purple-900/40 space-y-2 text-xs text-zinc-700 dark:text-zinc-300">
                <p className="font-bold text-zinc-900 dark:text-white">GST Calculation Formula (Intra-state vs Inter-state):</p>
                <ul className="list-disc list-inside space-y-1">
                  <li><strong>Intra-State (Same State):</strong> CGST (9%) + SGST (9%) = Total 18% GST</li>
                  <li><strong>Inter-State (Different State):</strong> IGST (18%)</li>
                  <li><strong>B2B Business Buyers:</strong> Provide GSTIN to claim Input Tax Credit (ITC) at checkout.</li>
                </ul>
              </div>

              {/* Sample Tax Table */}
              <div className="overflow-x-auto rounded-2xl border border-zinc-200 dark:border-zinc-800 text-xs">
                <table className="w-full text-left">
                  <thead className="bg-zinc-100 dark:bg-zinc-900 text-zinc-900 dark:text-white font-bold border-b border-zinc-200 dark:border-zinc-800">
                    <tr>
                      <th className="p-3">Category</th>
                      <th className="p-3">Applicable HSN Code</th>
                      <th className="p-3">GST Tax Rate</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-zinc-200 dark:divide-zinc-800 text-zinc-600 dark:text-zinc-400 font-mono text-[11px]">
                    <tr><td className="p-3 font-sans font-medium text-zinc-800 dark:text-zinc-200">Luxury Apparel & Apparel Accessories</td><td className="p-3">6204</td><td className="p-3 font-bold text-purple-600 dark:text-purple-400">12% / 18% GST</td></tr>
                    <tr><td className="p-3 font-sans font-medium text-zinc-800 dark:text-zinc-200">Electronics & Smartphones</td><td className="p-3">8517</td><td className="p-3 font-bold text-purple-600 dark:text-purple-400">18% GST</td></tr>
                    <tr><td className="p-3 font-sans font-medium text-zinc-800 dark:text-zinc-200">Gold & Diamond Jewelry</td><td className="p-3">7113</td><td className="p-3 font-bold text-purple-600 dark:text-purple-400">3% GST + 5% Making</td></tr>
                    <tr><td className="p-3 font-sans font-medium text-zinc-800 dark:text-zinc-200">Perfumes & Cosmetics</td><td className="p-3">3307</td><td className="p-3 font-bold text-purple-600 dark:text-purple-400">28% GST</td></tr>
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* TAB 5: CHECKLIST */}
          {activeTab === 'checklist' && (
            <div className="space-y-4 animate-fade-in">
              <h3 className="text-base font-bold text-zinc-900 dark:text-white flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-amber-500" /> Go-Live Checklist for Indian Market Launch
              </h3>

              <div className="space-y-2">
                {[
                  { title: 'GST Registration (GSTIN)', desc: 'Mandatory 15-digit GSTIN registration for inter-state e-commerce sales.' },
                  { title: 'Current Bank Account & Razorpay Merchant Account', desc: 'Link current account for daily T+1 automated payouts.' },
                  { title: 'Shiprocket / Delhivery Account Key', desc: 'Configure pickup warehouse address and auto-recharge wallet.' },
                  { title: 'SMS DLT Entity & Template Approval', desc: 'Register SMS DLT with TRAI for sending transactional OTPs.' },
                  { title: 'Domain (.in or .com) & SSL Certificate', desc: 'Configure SSL certificate and DNS routes.' },
                  { title: 'Privacy Policy & Return Policy Compliance', desc: 'Mandatory display of Nodal Officer details as per Indian Consumer Protection E-Commerce Rules 2020.' },
                ].map((item, index) => (
                  <div key={index} className="p-3.5 rounded-2xl bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 flex items-start gap-3">
                    <div className="w-6 h-6 rounded-full bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 font-bold text-xs flex items-center justify-center shrink-0 mt-0.5">
                      ✓
                    </div>
                    <div>
                      <h4 className="font-bold text-zinc-900 dark:text-white text-xs">{item.title}</h4>
                      <p className="text-zinc-500 text-[11px] mt-0.5">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="p-4 bg-zinc-100 dark:bg-zinc-900 border-t border-zinc-200 dark:border-zinc-800 flex items-center justify-between gap-3 text-xs">
          <span className="text-zinc-500 flex items-center gap-1">
            <Sparkles className="w-4 h-4 text-orange-500" /> Ready for Production Deployment
          </span>
          <button
            onClick={onClose}
            className="px-5 py-2.5 rounded-xl bg-orange-600 hover:bg-orange-500 text-white font-bold uppercase tracking-wider cursor-pointer"
          >
            Got It! Return to Store
          </button>
        </div>
      </div>
    </div>
  );
};
