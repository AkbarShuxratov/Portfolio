import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Button } from "@/components/ui/button";
import { Mail, Send, Github, Linkedin } from "lucide-react";

const Contact = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="contact" className="py-20 px-6 bg-muted/30" ref={ref}>
      <div className="max-w-4xl mx-auto text-center">
        {/* 🔹 Title and intro */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Get In <span className="text-gradient">Touch</span>
          </h2>
          <p className="text-muted-foreground mb-8 max-w-2xl mx-auto">
            Let's connect and discuss opportunities, collaborations, or projects. Feel free to reach out anytime.
          </p>
        </motion.div>

        {/* 🔹 Ready to collaborate block with 3 buttons */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.95 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <div className="inline-block p-1 rounded-2xl bg-gradient-to-br from-primary/20 to-accent/20">
            <div className="glass-card p-12 rounded-xl">
              <div className="mb-6">
                <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center">
                  <Mail className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-2xl font-bold mb-2">Ready to collaborate?</h3>
                <p className="text-muted-foreground">
                  I'm always open to discussing new projects, creative ideas, or opportunities to be part of your vision.
                </p>
              </div>

              {/* 🔹 Contact Buttons */}
              <div className="flex flex-col md:flex-row gap-4 justify-center">
                <Button
                  size="lg"
                  className="bg-gradient-to-r from-primary to-accent hover:from-primary/90 hover:to-accent/90 text-white shadow-[var(--shadow-soft)] hover:shadow-[var(--shadow-medium)] transition-all group"
                  onClick={() => window.open("https://t.me/Akbar_Shuhratov", "_blank")}
                >
                  <Send className="mr-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  Contact on Telegram
                </Button>

                <Button
                  size="lg"
                  className="bg-gradient-to-r from-primary to-accent hover:from-primary/90 hover:to-accent/90 text-white shadow-[var(--shadow-soft)] hover:shadow-[var(--shadow-medium)] transition-all group"
                  onClick={() => window.open("https://github.com/AkbarShuxratov", "_blank")}
                >
                  <Github className="mr-2 w-5 h-5 group-hover:scale-110 transition-transform" />
                  GitHub Profile
                </Button>

                <Button
                  size="lg"
                  className="bg-gradient-to-r from-primary to-accent hover:from-primary/90 hover:to-accent/90 text-white shadow-[var(--shadow-soft)] hover:shadow-[var(--shadow-medium)] transition-all group"
                  onClick={() => window.open("https://www.linkedin.com/in/akbar-shuxratov-106086398/?skipRedirect=true", "_blank")}
                >
                  <Linkedin className="mr-2 w-5 h-5 group-hover:scale-110 transition-transform" />
                  LinkedIn Profile
                </Button>
              </div>
            </div>
          </div>
        </motion.div>

        {/* 🔹 Footer */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-16 pt-8 border-t border-border/50"
        >
          <p className="text-sm text-muted-foreground">
            © 2025 Akbar Shuhratov. Built with passion in Karshi, Uzbekistan.
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;