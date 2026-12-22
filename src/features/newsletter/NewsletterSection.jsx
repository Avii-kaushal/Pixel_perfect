import { useState } from 'react';
import decorCircleDesktop from '../../assets/icons/decor-circle-desktop.svg';
import decorCircleMobile from '../../assets/icons/decor-circle-mobile.svg';
import { Button } from '../../components/ui/Button';

/**
 * Gradient newsletter promo card with decorative circle and interactive email form.
 */
export function NewsletterSection() {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!email.trim()) return;
    setSubmitted(true);
    setEmail('');
  };

  return (
    <section
      id="newsletter"
      className="w-full px-[20px] pb-[72px] lg:px-[120px] lg:pb-[120px] flex flex-col items-center"
    >
      <div className="newsletter-gradient relative overflow-hidden w-full max-w-[1200px] rounded-[24px] px-[24px] py-[40px] flex flex-col items-start justify-between lg:rounded-[32px] lg:p-[64px] lg:h-[300px] lg:flex-row lg:items-center">
        <img
          src={decorCircleMobile}
          alt=""
          aria-hidden="true"
          className="lg:hidden absolute left-[180px] top-[-110px] size-[220px] pointer-events-none"
        />
        <img
          src={decorCircleDesktop}
          alt=""
          aria-hidden="true"
          className="hidden lg:block absolute left-[-120px] top-[-160px] size-[360px] pointer-events-none"
        />

        <div className="relative z-10 flex flex-col gap-[12px] items-start text-[#fff8f0] w-full lg:w-[520px]">
          <h2 className="font-display font-semibold text-[30px] leading-[1.2] tracking-[-0.005em] lg:text-[44px] lg:leading-[1.15] lg:tracking-[-0.01em] w-full">
            Get 10% off your first order
          </h2>
          <p className="text-[18px] font-normal leading-[1.6] text-[#fff8f0]/85 w-full">
            Join our newsletter for new blends, offers and café events. No spam, ever.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="relative z-10 bg-white rounded-[999px] pl-[24px] pr-[6px] py-[6px] flex items-center gap-[8px] w-full lg:w-[500px] shrink-0"
        >
          <label htmlFor="newsletter-email" className="sr-only">
            Email address
          </label>
          <input
            id="newsletter-email"
            type="email"
            required
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              if (submitted) setSubmitted(false);
            }}
            placeholder={submitted ? 'Thanks for subscribing!' : 'Enter your email'}
            className="flex-1 min-w-0 bg-transparent text-[16px] font-normal leading-[1.6] text-[#2b1a12] placeholder:text-[#9a887c] outline-none"
          />
          <Button type="submit" label="Subscribe" className="shrink-0" />
        </form>
      </div>
    </section>
  );
}
