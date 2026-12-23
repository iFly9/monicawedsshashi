
import SectionTitle from "./SectionTitle";
import { motion } from "framer-motion";
import {
  FaHeart,
  FaGraduationCap,
  FaMotorcycle,
  FaRing,
  FaGlassCheers,
} from "react-icons/fa";

function Story() {
  const stories = [
    {
      icon: <FaGraduationCap />,
      title: "School Days",
      date: "Where It All Began",
      description:
        "Little glances, silent smiles, beautiful eye contacts and butterflies. A school-time friendship slowly blossomed into a love story. Those Yamaha bike rides after school and innocent moments became memories we will cherish forever.",
    },
    {
      icon: <FaHeart />,
      title: "From Friendship to Love",
      date: "A Bond That Grew Stronger",
      description:
        "From being family friends to becoming close friends, and from friendship to falling in love, we stood by each other through every phase of life, growing together and creating countless beautiful memories.",
    },
    {
      icon: <FaRing />,
      title: "A Journey of Togetherness",
      date: "With God's Grace & Blessings",
      description:
        "With God's grace, our parents' blessings, their endless support and the unconditional love of our siblings, our bond grew stronger. We kept choosing each other, finding happiness in the little things and making our love stronger every day.",
    },
    {
      icon: <FaGlassCheers />,
      title: "Our Forever Begins",
      date: "The Beginning of Mr. & Mrs.",
      description:
        "From those innocent school-day glances to holding hands as husband and wife, we couldn't have written a more beautiful story. We were happy then, we are happy now, and we will keep finding happiness in each other, forever. And just like that, our forever begins!",
    },
  ];

  return (
    <section id="story" className="container my-5">
      <SectionTitle
        subtitle="Our Journey"
        title="Love Story"
      />

      <div className="story-timeline">
        {stories.map((story, index) => (
          <motion.div
            key={index}
            className="story-item"
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: index * 0.15 }}
            viewport={{ once: true }}
          >
            <div className="story-icon">
              {story.icon}
            </div>

            <div className="story-card">
              <span className="story-date">
                {story.date}
              </span>

              <h4>{story.title}</h4>

              <p>{story.description}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

export default Story;
