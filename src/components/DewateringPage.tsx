import ServicePage from "./ServicePage";

import img1 from "@/assets/dewatering/img1.png";
import img2 from "@/assets/dewatering/img2.png";
import img3 from "@/assets/dewatering/img3.png";

const Dewatering: React.FC = () => {
  return (
    <ServicePage
      title="Dewatering Pumps"
      images={[img1, img2, img3]}
      description="Dewatering pumps are designed to remove unwanted water from construction sites, mines, basements, and tunnels. They ensure safe and dry working conditions in waterlogged environments."
      features={[
        "High discharge capacity",
        "Energy-efficient motor design",
        "Portable and easy installation",
        "Corrosion-resistant construction",
      ]}
      applications={[
        "Construction sites",
        "Mining operations",
        "Flood control",
        "Industrial drainage",
      ]}
    />
  );
};

export default Dewatering;
