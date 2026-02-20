import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

interface ServicePageProps {
  title: string;
  images: string[];
  description: string;
  features: string[];
  applications: string[];
}

const ServicePage: React.FC<ServicePageProps> = ({
  title,
  images,
  description,
  features,
  applications,
}) => {
  return (
    <div className="pt-32">

      {/* BACK BUTTON */}
      <div className="max-w-7xl mx-auto px-6 mb-6">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-blue-900 font-semibold hover:text-blue-700 transition"
        >
          <ArrowLeft size={18} />
          Back to Website
        </Link>
      </div>

      {/* HERO SECTION */}
      <div className="bg-gradient-to-r from-blue-900 via-blue-800 to-blue-700 text-white py-20 text-center">
        <h1 className="text-5xl font-bold">{title}</h1>
        <p className="mt-4 text-lg opacity-90">
          Reliable • Efficient • Engineered for Performance
        </p>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-16">

        {/* IMAGE GALLERY */}
        <div className="grid md:grid-cols-3 gap-6 mb-16">
          {images.map((img: string, index: number) => (
            <img
              key={index}
              src={img}
              alt={title}
              className="w-full h-100 object-cover rounded-xl shadow-lg hover:scale-105 transition-transform duration-300"
            />
          ))}
        </div>

        {/* DESCRIPTION */}
        <div className="mb-16 text-center max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-blue-900 mb-6">Overview</h2>
          <p className="text-gray-700 text-lg leading-relaxed">
            {description}
          </p>
        </div>

        {/* FEATURES */}
        <div className="mb-20">
          <h2 className="text-3xl font-bold text-blue-900 text-center mb-10">
            Key Features
          </h2>

          <div className="grid md:grid-cols-2 gap-8">
            {features.map((feature: string, index: number) => (
              <div
                key={index}
                className="p-6 bg-white rounded-xl shadow-md border hover:shadow-lg transition"
              >
                <p className="text-lg font-semibold text-gray-800">
                  {feature}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* APPLICATIONS */}
        <div>
          <h2 className="text-3xl font-bold text-blue-900 text-center mb-10">
            Applications
          </h2>

          <div className="grid md:grid-cols-2 gap-8">
            {applications.map((app: string, index: number) => (
              <div
                key={index}
                className="p-6 bg-blue-50 rounded-xl border border-blue-100"
              >
                <p className="text-lg font-medium text-gray-800">
                  {app}
                </p>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
};

export default ServicePage;
