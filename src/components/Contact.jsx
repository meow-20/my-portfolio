import React from "react";
import { useForm } from "react-hook-form";
import emailjs from "@emailjs/browser";

const Contact = () => {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  const onSubmit = async (data) => {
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

      alert("Message sent successfully!");
      reset();
    } catch (error) {
      console.error(error);
      alert("Failed to send message. Try again.");
    }
  };


  return (
    <section
      id="contact"
      className="py-20 px-4"
      style={{ backgroundColor: "var(--color-bg-light)" }}
    >
      <div className="max-w-xl mx-auto text-center">
        {/* Heading */}
        <h2
          className="text-[clamp(2rem,5vw,2.5rem)] font-bold mb-8"
          style={{ color: "var(--color-primary-500)" }}
        >
          Contact Me
        </h2>

        {/* Form */}
        <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">
          <input
            {...register("name", { required: true })}
            placeholder="Name"
            className="rounded p-3 focus:outline-none focus:ring-2 transition duration-300"
            style={{
              backgroundColor: "var(--color-bg-dark)",
              color: "var(--color-text-light)",
              border: "1px solid var(--color-bg-light)",
            }}
          />
          {errors.name && (
            <span style={{ color: "var(--color-red-500)" }}>
              Name is required
            </span>
          )}

          <input
            {...register("email", { required: true })}
            placeholder="Email"
            className="rounded p-3 focus:outline-none focus:ring-2 transition duration-300"
            style={{
              backgroundColor: "var(--color-bg-dark)",
              color: "var(--color-text-light)",
              border: "1px solid var(--color-bg-light)",
            }}
          />
          {errors.email && (
            <span style={{ color: "var(--color-red-500)" }}>
              Email is required
            </span>
          )}

          <textarea
            {...register("message", { required: true })}
            placeholder="Message"
            rows="5"
            className="rounded p-3 focus:outline-none focus:ring-2 transition duration-300"
            style={{
              backgroundColor: "var(--color-bg-dark)",
              color: "var(--color-text-light)",
              border: "1px solid var(--color-bg-light)",
            }}
          />
          {errors.message && (
            <span style={{ color: "var(--color-red-500)" }}>
              Message is required
            </span>
          )}

          <button
            type="submit"
            className="font-semibold px-6 py-3 rounded shadow transition duration-300 hover:scale-105"
            style={{
              backgroundColor: "var(--color-accent-500)",
              color: "var(--color-text-light)",
            }}
            onMouseOver={(e) =>
              (e.currentTarget.style.backgroundColor =
                "var(--color-accent-600)")
            }
            onMouseOut={(e) =>
              (e.currentTarget.style.backgroundColor =
                "var(--color-accent-500)")
            }
          >
            Send
          </button>
        </form>
      </div>
    </section>
  );
};

export default Contact;
