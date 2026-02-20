import ServicePage from "./ServicePage";

import img1 from "@/assets/sewage/img1.jpeg";
import img2 from "@/assets/sewage/img2.png";
import img3 from "@/assets/sewage/img3.png";

const Sewage = () => {
  return (
    <ServicePage
      title="Sewage Pumps"
      images={[
        img1,
        img2,
        img3
      ]}
      description="Sewage pumps are engineered to transport wastewater and solid waste from residential, commercial, and municipal systems to treatment facilities efficiently and safely."
      features={[
        "Handles solid particles efficiently",
        "Clog-resistant impeller design",
        "Heavy-duty construction",
        "Low maintenance requirements",
      ]}
      applications={[
        "Municipal wastewater plants",
        "Residential drainage systems",
        "Commercial buildings",
        "Industrial waste management",
      ]}
    />
  );
};

export default Sewage;
