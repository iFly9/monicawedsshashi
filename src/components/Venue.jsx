
import { motion } from "framer-motion";
import {
  FaMapMarkerAlt,
  FaHeart,
  FaDirections,
} from "react-icons/fa";
import SectionTitle from "./SectionTitle";

function Venue() {
  const venueName = "Siddhi Priya Kalyana Mantappa";

  const embedUrl =
    "https://www.google.com/maps?q=79FF%2BC2P%2C+Hosapete%2C+Karnataka+583201&output=embed";

  const directionsUrl =
    "https://www.google.com/maps/dir/?api=1&destination=79FF%2BC2P%2C+Hosapete%2C+Karnataka+583201";

  return (
    <section className="venue-section my-5" id="venue">
      <div className="container">

        <SectionTitle
          subtitle="Location"
          title="Wedding Venue"
        />

        <motion.div
          className="venue-card"
          initial={{ opacity: 0, y: 80 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >

          <div className="venue-header">

            <motion.div
              className="venue-pin"
              animate={{ y: [0, -10, 0] }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            >
              <FaMapMarkerAlt />
            </motion.div>

            <h3>✨ {venueName}</h3>

            <p className="venue-location">
              Hospete, Karnataka
            </p>

            <FaHeart className="venue-heart" />

          </div>

          <p className="venue-text">
            Join us to celebrate our special day filled with
            love, laughter and beautiful memories.
          </p>

          {/* Google Maps Embed */}
          <div className="map-container">

            <iframe
              title={`${venueName} Location`}
              src={embedUrl}
              width="100%"
              height="450"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="strict-origin-when-cross-origin"
            />

          </div>

          {/* Directions Button */}
          <a
            href={directionsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="map-button"
          >
            <FaDirections />
            Get Directions
          </a>

        </motion.div>

      </div>
    </section>
  );
}

export default Venue;
