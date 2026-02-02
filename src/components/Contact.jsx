import React, { useState } from "react";
import { useForm } from "react-hook-form";
import emailjs from "@emailjs/browser";

const Contact = () => {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  const [isSending, setIsSending] = useState(false);

  const onSubmit = async (data) => {
    setIsSending(true);
    try {
      await emailjs.send(
        "service_oe2km1q",
        "template_2syjn3u",
        {
          name: data.name,
          email: data.email,
          message: data.message,
        },
        "z0FVmzFfZd6uM3u6O"
      );

      alert("Message sent successfully! 🦇");
      reset();
    } catch (error) {
      console.error(error);
      alert("Failed to send message. Try again.");
    } finally {
      setIsSending(false);
    }
  };

  return (
    <section
      id="contact"
      className="relative py-16 sm:py-20 px-4 overflow-hidden bg-[#0a0a0a]"
    >
      {/* Background atmosphere */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0">
        {/* Blood fog */}
        <div className="absolute inset-0 bg-[radial-gradient(1000px_circle_at_50%_40%,rgba(139,0,0,0.25),transparent_60%)]" />
        
        {/* Dark vignette */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_30%,rgba(0,0,0,0.7)_100%)]" />
      </div>

      {/* Floating bats */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-[1]">
        <div className="absolute top-[25%] left-[12%] text-2xl opacity-30 animate-float-bat-1">
          🦇
        </div>
        <div className="absolute top-[65%] right-[15%] text-3xl opacity-25 animate-float-bat-2">
          🦇
        </div>
      </div>

      <div className="relative z-10 max-w-2xl mx-auto">
        {/* Gothic ornate container - SMALLER */}
        <div className="relative border-2 border-[#8B0000]/30 bg-black/50 backdrop-blur-sm p-6 sm:p-8 lg:p-10 shadow-[0_0_60px_rgba(139,0,0,0.3)]">
          
          {/* Corner decorations - SMALLER */}
          <div className="absolute -top-3 -left-3 w-12 h-12 opacity-60">
            <svg viewBox="0 0 100 100" className="w-full h-full text-[#8B0000] drop-shadow-[0_0_8px_rgba(139,0,0,0.7)]">
              <path d="M 0 0 L 0 35 Q 0 18, 18 18 L 35 18 Q 18 18, 18 0 Z" fill="currentColor" />
              <circle cx="12" cy="12" r="2.5" fill="#DC143C" className="animate-pulse-slow" />
            </svg>
          </div>
          <div className="absolute -top-3 -right-3 w-12 h-12 opacity-60 rotate-90">
            <svg viewBox="0 0 100 100" className="w-full h-full text-[#8B0000] drop-shadow-[0_0_8px_rgba(139,0,0,0.7)]">
              <path d="M 0 0 L 0 35 Q 0 18, 18 18 L 35 18 Q 18 18, 18 0 Z" fill="currentColor" />
              <circle cx="12" cy="12" r="2.5" fill="#DC143C" className="animate-pulse-slow" />
            </svg>
          </div>
          <div className="absolute -bottom-3 -left-3 w-12 h-12 opacity-60 -rotate-90">
            <svg viewBox="0 0 100 100" className="w-full h-full text-[#8B0000] drop-shadow-[0_0_8px_rgba(139,0,0,0.7)]">
              <path d="M 0 0 L 0 35 Q 0 18, 18 18 L 35 18 Q 18 18, 18 0 Z" fill="currentColor" />
              <circle cx="12" cy="12" r="2.5" fill="#DC143C" className="animate-pulse-slow" />
            </svg>
          </div>
          <div className="absolute -bottom-3 -right-3 w-12 h-12 opacity-60 rotate-180">
            <svg viewBox="0 0 100 100" className="w-full h-full text-[#8B0000] drop-shadow-[0_0_8px_rgba(139,0,0,0.7)]">
              <path d="M 0 0 L 0 35 Q 0 18, 18 18 L 35 18 Q 18 18, 18 0 Z" fill="currentColor" />
              <circle cx="12" cy="12" r="2.5" fill="#DC143C" className="animate-pulse-slow" />
            </svg>
          </div>

          {/* Inner glow */}
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(139,0,0,0.1),transparent_65%)] animate-pulse-slow pointer-events-none" />

          {/* Heading - SMALLER */}
          <h2 className="font-bloodvictim text-[clamp(2rem,5vw,3rem)] text-center text-[#DC143C] mb-6 tracking-wide drop-shadow-[0_0_20px_rgba(220,20,60,0.8)] [text-shadow:_3px_3px_10px_rgb(0_0_0_/_80%)]">
  Contact Me
</h2>

          {/* Gothic divider - SMALLER */}
          <div className="mx-auto mb-6 flex w-40 items-center justify-center gap-2">
            <div className="h-px flex-1 bg-gradient-to-r from-transparent via-[#8B0000] to-transparent" />
            <span className="text-lg text-[#8B0000]">⚰</span>
            <div className="h-px flex-1 bg-gradient-to-r from-transparent via-[#8B0000] to-transparent" />
          </div>

          {/* Subheading - SMALLER */}
          <div className="text-center mb-6">
            <h3 className="font-bloodvictim text-[clamp(1rem,3vw,1.3rem)] text-[#B22222] tracking-wider drop-shadow-[0_0_15px_rgba(178,34,34,0.6)]">
              SUMMON THE DEVELOPER
            </h3>
          </div>

          {/* Form - SMALLER FIELDS */}
          <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">
            {/* Name Input - SMALLER */}
            <div className="relative group">
              <input
                {...register("name", { required: true })}
                placeholder="Your Name"
                className="w-full rounded-lg p-3 bg-black/70 text-[#DC143C] text-sm border-2 border-[#8B0000]/40 focus:outline-none focus:border-[#DC143C] focus:shadow-[0_0_15px_rgba(220,20,60,0.5)] transition-all duration-300 placeholder:text-[#8B0000]/60 font-medium"
                style={{
                  clipPath: "polygon(4% 0%, 96% 0%, 100% 10%, 100% 90%, 96% 100%, 4% 100%, 0% 90%, 0% 10%)",
                }}
              />
              {/* Bat icon on focus - SMALLER */}
              <span className="absolute top-1/2 -translate-y-1/2 right-3 text-base opacity-0 group-focus-within:opacity-60 transition-opacity duration-300">
                🦇
              </span>
              {errors.name && (
                <span className="text-[#FF0000] text-xs mt-1 block drop-shadow-[0_0_8px_rgba(255,0,0,0.6)]">
                  ⚠ Name is required
                </span>
              )}
            </div>

            {/* Email Input - SMALLER */}
            <div className="relative group">
              <input
                {...register("email", { 
                  required: true,
                  pattern: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i
                })}
                placeholder="Your Email"
                className="w-full rounded-lg p-3 bg-black/70 text-[#DC143C] text-sm border-2 border-[#8B0000]/40 focus:outline-none focus:border-[#DC143C] focus:shadow-[0_0_15px_rgba(220,20,60,0.5)] transition-all duration-300 placeholder:text-[#8B0000]/60 font-medium"
                style={{
                  clipPath: "polygon(4% 0%, 96% 0%, 100% 10%, 100% 90%, 96% 100%, 4% 100%, 0% 90%, 0% 10%)",
                }}
              />
              {/* Bat icon on focus - SMALLER */}
              <span className="absolute top-1/2 -translate-y-1/2 right-3 text-base opacity-0 group-focus-within:opacity-60 transition-opacity duration-300">
                🦇
              </span>
              {errors.email && (
                <span className="text-[#FF0000] text-xs mt-1 block drop-shadow-[0_0_8px_rgba(255,0,0,0.6)]">
                  ⚠ Valid email required
                </span>
              )}
            </div>

            {/* Message Textarea - SMALLER */}
            <div className="relative group">
              <textarea
                {...register("message", { required: true, minLength: 10 })}
                placeholder="Your Message"
                rows="4"
                className="w-full rounded-lg p-3 bg-black/70 text-[#DC143C] text-sm border-2 border-[#8B0000]/40 focus:outline-none focus:border-[#DC143C] focus:shadow-[0_0_15px_rgba(220,20,60,0.5)] transition-all duration-300 placeholder:text-[#8B0000]/60 font-medium resize-none"
                style={{
                  clipPath: "polygon(4% 0%, 96% 0%, 100% 5%, 100% 95%, 96% 100%, 4% 100%, 0% 95%, 0% 5%)",
                }}
              />
              {/* Bat icon on focus - SMALLER */}
              <span className="absolute top-3 right-3 text-base opacity-0 group-focus-within:opacity-60 transition-opacity duration-300">
                🦇
              </span>
              {errors.message && (
                <span className="text-[#FF0000] text-xs mt-1 block drop-shadow-[0_0_8px_rgba(255,0,0,0.6)]">
                  ⚠ Message must be at least 10 characters
                </span>
              )}
            </div>

            {/* Submit Button - SMALLER */}
            <button
              type="submit"
              disabled={isSending}
              className="relative group/btn mt-3 inline-flex items-center justify-center px-8 py-3 border-2 border-[#8B0000] bg-gradient-to-r from-[#8B0000] via-[#DC143C] to-[#8B0000] bg-[length:200%_100%] text-white font-bold text-sm tracking-[0.15em] rounded-xl transition-all duration-700 hover:border-[#FF0000] hover:shadow-[0_0_30px_rgba(255,0,0,1),inset_0_0_20px_rgba(220,20,60,0.5)] hover:bg-[position:100%_0] hover:scale-105 focus:outline-none focus:ring-4 focus:ring-[#DC143C] disabled:opacity-50 disabled:cursor-not-allowed overflow-hidden"
              style={{
                clipPath: "polygon(6% 0%, 94% 0%, 100% 20%, 100% 80%, 94% 100%, 6% 100%, 0% 80%, 0% 20%)",
              }}
            >
              {/* Animated shine effect */}
              <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent -translate-x-full group-hover/btn:translate-x-full transition-transform duration-1000" />
              
              {/* Pulsing blood particles */}
              <span className="absolute top-1/2 left-1/4 w-1 h-1 bg-white rounded-full opacity-0 group-hover/btn:opacity-100 group-hover/btn:animate-ping" />
              <span className="absolute top-1/3 right-1/3 w-1 h-1 bg-white rounded-full opacity-0 group-hover/btn:opacity-100 group-hover/btn:animate-ping" style={{ animationDelay: '0.3s' }} />
              
              <span className="relative mr-2 group-hover/btn:tracking-[0.2em] transition-all duration-500">
                {isSending ? "SENDING..." : "SEND MESSAGE"}
              </span>
              <span className="relative text-lg transition-all duration-500 group-hover/btn:translate-x-2 group-hover/btn:scale-125">
                {isSending ? "⏳" : "→"}
              </span>
            </button>
          </form>

          {/* Bottom accent - SMALLER */}
          <div className="mt-6 text-center">
            <div className="inline-block px-5 py-1.5 border border-[#8B0000]/30 bg-black/40 rounded-full">
              <span className="text-xs text-[#8B0000] tracking-widest font-light">
                † REACH OUT †
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
