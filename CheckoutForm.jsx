import { useState } from 'react';
import { governorates } from './governorates';

/**
 * CheckoutForm renders a simple cash‑on‑delivery form.  It accepts a
 * callback via the onSubmit prop so parent components can handle the
 * completed order (e.g., sending the data to an API or displaying a
 * success message).  The form collects the customer’s name, phone
 * number, governorate and detailed address.  Because the store relies
 * on cash on delivery, there is no payment information collected here.
 */
export default function CheckoutForm({ onSubmit }) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [governorate, setGovernorate] = useState('Cairo');
  const [address, setAddress] = useState('');
  const [notes, setNotes] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    // Basic validation to ensure all fields are filled out
    if (!name || !phone || !address) return;
    setSubmitting(true);
    try {
      // Call parent callback with form data.  In a real application
      // you might send this data to a backend API here.
      await onSubmit({ name, phone, governorate, address, notes });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label htmlFor="name" className="block text-sm font-medium text-gray-700">
          الاسم الكامل
        </label>
        <input
          id="name"
          type="text"
          required
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="أدخل اسمك الكامل"
          className="mt-1 block w-full rounded-md border-gray-300 py-2 px-3 shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
        />
      </div>
      <div>
        <label htmlFor="phone" className="block text-sm font-medium text-gray-700">
          رقم الهاتف
        </label>
        <input
          id="phone"
          type="tel"
          required
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          placeholder="أدخل رقم الهاتف المحمول"
          className="mt-1 block w-full rounded-md border-gray-300 py-2 px-3 shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
        />
      </div>
      <div>
        <label htmlFor="governorate" className="block text-sm font-medium text-gray-700">
          المحافظة
        </label>
        <select
          id="governorate"
          value={governorate}
          onChange={(e) => setGovernorate(e.target.value)}
          className="mt-1 block w-full rounded-md border-gray-300 py-2 px-3 shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
        >
          {governorates.map((gov) => (
            <option key={gov} value={gov}>
              {gov}
            </option>
          ))}
        </select>
      </div>
      <div>
        <label htmlFor="address" className="block text-sm font-medium text-gray-700">
          العنوان بالتفصيل
        </label>
        <textarea
          id="address"
          required
          value={address}
          onChange={(e) => setAddress(e.target.value)}
          placeholder="اسم الشارع، رقم المبنى، المعلم القريب..."
          className="mt-1 block w-full rounded-md border-gray-300 py-2 px-3 shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
          rows={3}
        />
      </div>
      <div>
        <label htmlFor="notes" className="block text-sm font-medium text-gray-700">
          ملاحظات إضافية (اختياري)
        </label>
        <textarea
          id="notes"
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder="أي تفاصيل إضافية للتوصيل"
          className="mt-1 block w-full rounded-md border-gray-300 py-2 px-3 shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
          rows={2}
        />
      </div>
      <div className="pt-4">
        <button
          type="submit"
          disabled={submitting}
          className="w-full py-2 px-4 border border-transparent rounded-md shadow-sm text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 disabled:opacity-50"
        >
          {submitting ? 'جاري الإرسال...' : 'إرسال الطلب'}
        </button>
      </div>
    </form>
  );
}