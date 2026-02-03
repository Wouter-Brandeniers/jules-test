import { useState } from 'react';

const BookingForm = () => {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    classLevel: 'Beginner',
    guestCount: '',
    message: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    alert('Thank you for your request! We will get back to you soon.');
  };

  return (
    <section className="py-20 bg-background-dark border-t border-[#422348]" id="contact">
      <div className="max-w-[1200px] mx-auto px-4 md:px-10">
        <div className="grid md:grid-cols-2 gap-16 items-start">
          <div>
            <h2 className="text-white text-4xl font-bold leading-tight mb-6 uppercase italic">Secure Your Bench</h2>
            <p className="text-gray-400 mb-8 text-lg">
              Ready to shake things up? Fill out the form below to request a private session or join our next public masterclass. Our sessions fill up fast!
            </p>
            <div className="flex flex-col gap-6">
              <div className="flex items-center gap-4">
                <div className="size-12 rounded-lg bg-primary/20 flex items-center justify-center text-primary">
                  <span className="material-symbols-outlined">location_on</span>
                </div>
                <div>
                  <p className="font-bold">The Cellar Studio</p>
                  <p className="text-sm text-gray-500">123 Speakeasy Lane, DT New York</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="size-12 rounded-lg bg-primary/20 flex items-center justify-center text-primary">
                  <span className="material-symbols-outlined">mail</span>
                </div>
                <div>
                  <p className="font-bold">Email Us</p>
                  <p className="text-sm text-gray-500">cheers@mixologymaster.com</p>
                </div>
              </div>
            </div>
          </div>
          <div className="bg-[#150a16] p-8 rounded-2xl border border-gold/10">
            <form className="flex flex-col gap-6" onSubmit={handleSubmit}>
              <div className="grid grid-cols-2 gap-4">
                <div className="flex flex-col gap-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-gray-500">Full Name</label>
                  <input
                    className="bg-background-dark border border-gold/20 rounded-lg p-3 text-white focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all"
                    placeholder="John Doe"
                    type="text"
                    name="fullName"
                    value={formData.fullName}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-gray-500">Email Address</label>
                  <input
                    className="bg-background-dark border border-gold/20 rounded-lg p-3 text-white focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all"
                    placeholder="john@example.com"
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="flex flex-col gap-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-gray-500">Class Level</label>
                  <select
                    className="bg-background-dark border border-gold/20 rounded-lg p-3 text-white focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all appearance-none"
                    name="classLevel"
                    value={formData.classLevel}
                    onChange={handleChange}
                  >
                    <option>Beginner</option>
                    <option>Tropical</option>
                    <option>Advanced</option>
                  </select>
                </div>
                <div className="flex flex-col gap-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-gray-500">Guest Count</label>
                  <input
                    className="bg-background-dark border border-gold/20 rounded-lg p-3 text-white focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all"
                    placeholder="2"
                    type="number"
                    name="guestCount"
                    value={formData.guestCount}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>
              <div className="flex flex-col gap-2">
                <label className="text-xs font-bold uppercase tracking-widest text-gray-500">Message / Special Requests</label>
                <textarea
                  className="bg-background-dark border border-gold/20 rounded-lg p-3 text-white focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all"
                  placeholder="Let us know about dietary requirements or private event requests..."
                  rows="4"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                ></textarea>
              </div>
              <button className="w-full py-4 bg-primary text-white font-bold rounded-lg hover:scale-[1.02] transition-transform shadow-lg shadow-primary/20">
                Request Booking
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BookingForm;
