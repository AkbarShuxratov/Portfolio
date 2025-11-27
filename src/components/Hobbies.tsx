import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Cpu, Monitor, Code, FlaskConical } from "lucide-react";

const hobbies = [
  {
    title: "Robotics",
    icon: Cpu,
    description: "Building and programming robots",
    gradient: "from-primary to-primary/60",
  },
  {
    title: "PC Building",
    icon: Monitor,
    description: "Hardware assembly & optimization",
    gradient: "from-accent to-accent/60",
  },
  {
    title: "Software Dev",
    icon: Code,
    description: "Creating web applications",
    gradient: "from-primary to-accent",
  },
  {
    title: "Science & Tech",
    icon: FlaskConical,
    description: "Exploring new technologies",
    gradient: "from-accent to-primary",
  },
];

const Hobbies = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="hobbies" className="py-20 px-6" ref={ref}>
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-center">
            Hobbies & <span className="text-gradient">Interests</span>
          </h2>
          <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
            What I'm passionate about beyond coding
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {hobbies.map((hobby, index) => {
            const Icon = hobby.icon;
            return (
              <motion.div
                key={hobby.title}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.5, delay: 0.1 + index * 0.1 }}
                className="group"
              >
                <div className="glass-card p-6 rounded-2xl hover-lift text-center h-full">
                  <div className={`w-16 h-16 mx-auto mb-4 rounded-xl bg-gradient-to-br ${hobby.gradient} flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}>
                    <Icon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="font-bold text-lg mb-2">{hobby.title}</h3>
                  <p className="text-sm text-muted-foreground">{hobby.description}</p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Hobbies;
