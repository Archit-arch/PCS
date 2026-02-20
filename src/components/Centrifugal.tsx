import ServicePage from "./ServicePage";

import img1 from "@/assets/centrifugal/img1.png";
import img2 from "@/assets/centrifugal/img2.png";
import img3 from "@/assets/centrifugal/img3.png";

const Centrifugal = () => {
  return (
    <ServicePage
      title="Centrifugal Pumps"
      images={[
        img1,
        img2,
        img3
      ]}
      description="Centrifugal pumps use rotational energy to move fluids efficiently. They are ideal for water supply, irrigation, chemical processing, and industrial fluid handling."
      features={[
        "Precision-engineered impeller",
        "Energy-efficient performance",
        "Low vibration operation",
        "Easy maintenance design",
      ]}
      applications={[
        "Water supply systems",
        "Irrigation",
        "Chemical processing",
        "Industrial fluid transfer",
      ]}
    />
  );
};

export default Centrifugal;
