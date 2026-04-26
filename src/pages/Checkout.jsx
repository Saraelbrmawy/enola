import { useState } from "react";

export default function Checkout({ cart, onOrderPlaced }) {
  const [form, setForm] = useState({ name: "", email: "", address: "" });
  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState(false);
  const total = cart.reduce((s, i) => s + i.price * i.qty, 0);

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = "Full name is required";
    if (!form.email.trim()) e.email = "Email is required";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = "Please enter a valid email";
    if (!form.address.trim()) e.address = "Shipping address is required";
    return e;
  };

  const handleSubmit = () => {
    const e = validate();
    setErrors(e);
    if (Object.keys(e).length === 0) {
      setSuccess(true);
      onOrderPlaced();
    }
  };

  if (success)
    return (
      <div className="pt-[74px] min-h-screen bg-[#faf7f0] flex items-center justify-center px-6">
        <div className="text-center max-w-md">
          {/* Animated checkmark */}
          <div className="relative w-20 h-20 mx-auto mb-8">
            <div className="w-20 h-20 rounded-full border-2 border-[#c9a84c]/30 flex items-center justify-center">
              <div className="w-14 h-14 rounded-full bg-[#0d2b1f] flex items-center justify-center">
                <span className="text-[#c9a84c] text-2xl">✓</span>
              </div>
            </div>
          </div>
          <span className="text-[8px] tracking-[5px] uppercase text-[#c9a84c]">Order Confirmed</span>
          <h2 className="font-serif text-4xl text-[#0d2b1f] font-light my-4">Thank You!</h2>
          <p className="text-sm text-[#4a4a4a] leading-relaxed">
            Dear <strong>{form.name}</strong>, your exquisite pieces are being prepared with the utmost care.
            <br /><br />
            A confirmation has been sent to <em>{form.email}</em>.
          </p>
          <div className="mt-8 flex items-center gap-4 justify-center">
            <div className="h-px w-10 bg-[#c9a84c]/30" />
            <span className="text-[#c9a84c] text-xs">◆</span>
            <div className="h-px w-10 bg-[#c9a84c]/30" />
          </div>
        </div>
      </div>
    );

  const fields = [
    { key: "name", label: "Full Name", placeholder: "Jane Doe", type: "text" },
    { key: "email", label: "Email Address", placeholder: "jane@example.com", type: "email" },
    { key: "address", label: "Shipping Address", placeholder: "123 Garden City, Cairo, Egypt", type: "text" },
  ];

  return (
    <div className="pt-[74px] min-h-screen bg-[#faf7f0]">
      <div className="max-w-5xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_340px] gap-12 items-start">
          {/* ── Form ── */}
          <div>
            <p className="text-[8px] tracking-[5px] uppercase text-[#c9a84c] mb-2">✦ Final Step</p>
            <h1 className="font-serif text-4xl text-[#0d2b1f] font-light mb-1">Checkout</h1>
            <p className="text-xs text-[#8a8a7a] tracking-widest mb-10">Complete your order below</p>

            <div className="space-y-6">
              {fields.map(({ key, label, placeholder, type }) => (
                <div key={key}>
                  <label className="block text-[8px] tracking-[3px] uppercase text-[#8a8a7a] mb-2 font-medium">
                    {label}
                  </label>
                  <input
                    type={type}
                    className={`w-full border px-4 py-3.5 text-sm outline-none transition-colors text-[#1a1a1a] bg-white font-light ${
                      errors[key]
                        ? "border-red-300 focus:border-red-400"
                        : "border-[#e8e0cc] focus:border-[#c9a84c]"
                    }`}
                    placeholder={placeholder}
                    value={form[key]}
                    onChange={(e) => setForm({ ...form, [key]: e.target.value })}
                  />
                  {errors[key] && (
                    <p className="text-red-400 text-[10px] mt-1.5 tracking-wide">{errors[key]}</p>
                  )}
                </div>
              ))}
            </div>

            <button
              onClick={handleSubmit}
              className="w-full bg-[#0d2b1f] text-[#c9a84c] py-4 text-[9px] tracking-[4px] uppercase font-bold mt-8 hover:bg-[#1a3d2b] transition-colors shadow-[0_8px_30px_rgba(13,43,31,0.2)]"
            >
              Place Order
            </button>

            <p className="text-center text-[8px] tracking-[2px] text-[#8a8a7a] mt-4">
              🔒 Secure · Encrypted · Authenticated
            </p>
          </div>

  
          <div className="bg-[#0d2b1f] p-6 sticky top-24">
            <div className="flex items-center gap-3 mb-6">
              <div className="h-px flex-1 bg-[#c9a84c]/20" />
              <p className="text-[8px] tracking-[4px] uppercase text-[#c9a84c]">Order Summary</p>
              <div className="h-px flex-1 bg-[#c9a84c]/20" />
            </div>

            <div className="space-y-3 mb-5 max-h-48 overflow-y-auto">
              {cart.map((item) => (
                <div key={item.id} className="flex justify-between items-center gap-3">
                  <div className="flex items-center gap-2.5">
                    <span className="text-xl">{item.emoji}</span>
                    <div>
                      <p className="text-[10px] text-white/70 truncate max-w-[130px]">{item.name}</p>
                      <p className="text-[8px] text-white/30 tracking-wide">×{item.qty}</p>
                    </div>
                  </div>
                  <span className="text-[10px] text-white/50 shrink-0">${(item.price * item.qty).toLocaleString()}</span>
                </div>
              ))}
            </div>

            <div className="border-t border-white/10 pt-4 flex justify-between items-center">
              <span className="text-[9px] tracking-[2px] uppercase text-white/50">Total</span>
              <span className="font-serif text-[#c9a84c] text-2xl font-medium">${total.toLocaleString()}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
