import ServicePage from "./ServicePage";

import img1 from "@/assets/slurry/img1.png";
const Slurry = () => {
  return (
    <ServicePage
      title="Slurry Pumps"
      images={[
        img1,
        "https://images.unsplash.com/photo-1509395176047-4a66953fd231",
        "https://images.unsplash.com/photo-1581090700227-1e8a3b8d55b2",
      ]}
      description="Slurry pumps are built to handle abrasive and high-density mixtures containing solids. They are widely used in mining, cement, and heavy industrial applications."
      features={[
        "High wear resistance",
        "Advanced sealing systems",
        "Handles abrasive materials",
        "Long service life",
      ]}
      applications={[
        "Mining operations",
        "Power plants",
        "Cement industries",
        "Dredging projects",
      ]}
    />
  );
};

export default Slurry;
