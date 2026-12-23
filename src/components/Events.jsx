import SectionTitle from "./SectionTitle";
import { FaRing, FaGlassCheers, FaHeart, FaClock, FaMapMarkerAlt } from "react-icons/fa";
import { motion } from "framer-motion";

function Events() {

  const events = [
    {
      icon: <FaHeart />,
      title: "Mehendi Ceremony",
      date: "29 December 2026",
      time: "6:00 PM",
      location: "Siddhi Priya Kalyana Mantappa",
    },
     {
      icon: <FaGlassCheers />,
      title: "Reception",
      date: "30 December 2026",
      time: "12:30 PM",
      location: "Siddhi Priya Kalyana Mantappa",
    },
    {
      icon: <FaRing />,
      title: "Wedding Ceremony",
      date: "30 December 2026",
      time: "08:30 AM",
      location: "Siddhi Priya Kalyana Mantappa",
    }
   
  ];


  return (

<section id="events" className="container my-5">


<SectionTitle
 subtitle="Celebrate With Us"
 title="Wedding Events"
/>


<div className="row g-4 mt-4">


{
events.map((event,index)=>(


<div 
className="col-12 col-md-4"
key={index}
>


<motion.div

className="luxury-event-card"

initial={{
opacity:0,
y:50
}}

whileInView={{
opacity:1,
y:0
}}

transition={{
duration:.7,
delay:index*.2
}}

viewport={{
once:true
}}

>


<div className="event-top-icon">

{event.icon}

</div>



<div className="event-date">

{event.date}

</div>



<h3>
{event.title}
</h3>


<div className="event-detail">

<FaClock/>

<span>
{event.time}
</span>

</div>



<div className="event-detail">

<FaMapMarkerAlt/>

<span>
{event.location}
</span>

</div>


<div className="event-ring">

💍

</div>


</motion.div>


</div>


))

}


</div>


</section>

  );
}


export default Events;