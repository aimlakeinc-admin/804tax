"use client";

import { motion, useReducedMotion } from "motion/react";
import { business } from "@/config/business";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/motion/Reveal";
import { easeOut } from "@/lib/motion/easing";

export function CtaMotion() {
  const reduceMotion = useReducedMotion();

  return (
    <section className="relative overflow-hidden bg-primary text-white">
      <motion.div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-30"
        style={{
          background:
            "radial-gradient(circle at 20% 50%, rgba(234,245,239,0.35), transparent 50%)",
        }}
        animate={
          reduceMotion
            ? undefined
            : { opacity: [0.2, 0.35, 0.2] }
        }
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      />
      <Container className="section-padding relative flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
        <Reveal as="div" className="text-white">
          <h2 className="text-3xl font-semibold tracking-tight">
            Let&apos;s make your finances simpler.
          </h2>
          <p className="mt-3 max-w-xl text-sm text-white/85">
            Book a consultation at our Toronto office or ask about virtual
            appointments. Reach us at {business.phone} or {business.email}.
          </p>
        </Reveal>
        <motion.div
          className="flex flex-wrap gap-3"
          initial={reduceMotion ? false : { opacity: 0, x: 16 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, ease: easeOut, delay: 0.1 }}
        >
          <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
            <Button href="/book-consultation" variant="inverse">
              Book Your Consultation
            </Button>
          </motion.div>
          <Button href="/contact" variant="ghostOnDark">
            Contact options
          </Button>
        </motion.div>
      </Container>
    </section>
  );
}