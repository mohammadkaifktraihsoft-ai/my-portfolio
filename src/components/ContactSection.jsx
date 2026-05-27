"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { FaEarthAmericas } from "react-icons/fa6";
import { CiMail } from "react-icons/ci";
import { CiLocationOn } from "react-icons/ci";
import { GiSkills } from "react-icons/gi";
import TextField from "./form/TextField";
import TextArea from "./form/TextArea";
import Button from "./ui/Button";

const contactSchema = z.object({
  name: z.string().min(2, "Enter your name"),

  email: z.string().email("Enter a valid email"),

  mobile: z
    .string()
    .min(10, "Enter valid mobile number"),

  message: z
    .string()
    .min(10, "Write a longer message"),
});

const API_BASE =
  process.env.NEXT_PUBLIC_RAISUITE_API_BASE;

const TENANT_ID =
  process.env.NEXT_PUBLIC_TENANT_ID;

export default function ContactSection() {
  const [status, setStatus] = useState(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(contactSchema),
  });

  const onSubmit = async (data) => {
    setStatus(null);

    try {
      const res = await fetch(
        `${API_BASE}/v1/crm/enquiries/`,
        {
          method: "POST",

          headers: {
            "Content-Type": "application/json",
          },

          body: JSON.stringify({
            ...data,
            phone: null,
            tenant: Number(TENANT_ID),
          }),
        }
      );

      if (res.ok) {
        setStatus("success");

        reset();
      } else {
        setStatus("error");
      }
    } catch (err) {
      setStatus("error");
    }
  };

  return (
    <section
      id="contact"
      className="contact-section"
    >
      {/* BACKGROUND */}

      <div className="contact-glow glow-left"></div>
      <div className="contact-glow glow-right"></div>

      <div className="contact-grid-bg"></div>

      {/* CONTENT */}

      <div className="contact-container">
        {/* HEADING */}

        <div className="contact-heading">
          <span className="contact-tag">
            ✦ CONTACT
          </span>

          <h2 className="contact-title">
            Let’s build something
            <span> unforgettable</span>
          </h2>

          <p className="contact-description">
            Have a startup idea, product,
            dashboard, or modern web experience
            in mind? Let’s discuss your project.
          </p>
        </div>

        {/* GRID */}

        <div className="contact-grid">
          {/* FORM */}

          <form
            className="contact-form"
            onSubmit={handleSubmit(onSubmit)}
          >
            <div className="glass-overlay"></div>

            <div className="form-row">
              <TextField
                label="Name"
                {...register("name")}
                error={errors.name?.message?.toString()}
              />

              <TextField
                label="Email"
                type="email"
                {...register("email")}
                error={errors.email?.message?.toString()}
              />
            </div>

            <TextField
              label="Mobile"
              type="tel"
              {...register("mobile")}
              error={errors.mobile?.message?.toString()}
            />

            <TextArea
              label="Message"
              rows={7}
              {...register("message")}
              error={errors.message?.message?.toString()}
            />

            {/* BUTTON */}

            <Button
              type="submit"
              disabled={isSubmitting}
            >
              {isSubmitting
                ? "Sending..."
                : "Send enquiry"}
            </Button>

            {/* STATUS */}

            {status === "success" && (
              <div className="success-message">
                ✓ Your enquiry was sent
                successfully.
              </div>
            )}

            {status === "error" && (
              <div className="error-message">
                ✕ Something went wrong.
              </div>
            )}
          </form>

          {/* INFO */}

          <div className="contact-info">
            <div className="info-card">
              <div className="info-icon">
                <CiMail />
              </div>

              <div>
                <strong>Email</strong>

                <span>
                  hello@yourdomain.com
                </span>
              </div>
            </div>

            <div className="info-card">
              <div className="info-icon">
                <CiLocationOn />
              </div>

              <div>
                <strong>Location</strong>

                <span>
                  Remote / Worldwide
                </span>
              </div>
            </div>

            <div className="info-card">
              <div className="info-icon">
                <GiSkills />
              </div>

              <div>
                <strong>Specialties</strong>

                <span>
                  React, Next.js, Django,
                  APIs, Motion UI
                </span>
              </div>
            </div>

            <div className="contact-floating-card">
              <div className="pulse-ring"></div>

              <h3>
                Available for freelance work
              </h3>

              <p>
                Currently open for premium
                product collaborations and
                startup projects.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}