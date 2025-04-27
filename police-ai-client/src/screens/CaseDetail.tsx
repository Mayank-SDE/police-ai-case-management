import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { CaseItem } from "../types/case";
import Loader from "../components/Loader";

// Carousel
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";

const CaseDetail = () => {
  const { id } = useParams<{ id: string }>();
  const [caseData, setCaseData] = useState<CaseItem | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCase = async () => {
      try {
        const response = await fetch(`http://localhost:5000/api/cases/${id}`);
        const data = await response.json();
        setCaseData(data);
      } catch (error) {
        console.error("Error fetching case detail:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchCase();
  }, [id]);

  if (loading) return <Loader />;
  if (!caseData) {
    return (
      <div className="p-6 text-center text-gray-600 dark:text-gray-300">
        ❌ Case not found!
      </div>
    );
  }

  return (
    <div className="p-6 animate-fade-in">
      <h1 className="text-4xl font-extrabold text-indigo-600 dark:text-indigo-400 mb-10 text-center">
        🕵️‍♂️ Detailed Case View
      </h1>

      <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl p-8 space-y-10 max-w-6xl mx-auto">

        {/* Basic Info */}
        <section className="space-y-3">
          <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-4">📌 Case Information</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <InfoItem label="Name" value={caseData.name} />
            <InfoItem label="Age" value={caseData.age?.toString()} />
            <InfoItem label="Gender" value={caseData.gender} />
            <InfoItem label="Race" value={caseData.race} />
            <InfoItem label="Date of Incident" value={caseData.dateOfIncident} />
            <InfoItem label="City" value={caseData.city} />
            <InfoItem label="State" value={caseData.state} />
            <InfoItem label="Force Level" value={caseData.forceLevel} />
            <InfoItem label="Status" value={caseData.status} />
            <InfoItem label="Agency Involved" value={caseData.agencyInvolved} />
          </div>
        </section>

        {/* AI Tags */}
        <section className="flex flex-wrap gap-4 justify-center">
          <Badge text={`🚨 Priority: ${caseData.priority}`} color={caseData.priority} />
          {caseData.suggestedAction && (
            <Badge text={`🧠 Suggested Action: ${caseData.suggestedAction}`} color="Suggestion" />
          )}
        </section>

        {/* Full Description */}
        {caseData.fullDescription && (
          <section>
            <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-4">📝 Full Incident Description</h2>
            <p className="text-gray-700 dark:text-gray-300">{caseData.fullDescription}</p>
          </section>
        )}

        {/* AI Generated Summary */}
        {caseData.summary && (
          <section>
            <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-4">💬 AI Generated Summary</h2>
            <p className="text-gray-700 dark:text-gray-300">{caseData.summary}</p>
          </section>
        )}

        {/* AI Priority Reasoning */}
        {caseData.priorityReasoning && (
          <section>
            <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-4">💡 AI Reasoning Behind Priority</h2>
            <p className="text-gray-700 dark:text-gray-300">{caseData.priorityReasoning}</p>
          </section>
        )}

        {/* Image Carousel */}
        {caseData.imageUrls?.length > 0 && (
          <section>
            <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-4">🎨 Crime Scene Visuals (AI Generated)</h2>
            <Swiper
              pagination={{ clickable: true }}
              modules={[Pagination]}
              spaceBetween={30}
              slidesPerView={1}
              className="rounded-2xl overflow-hidden"
            >
              {caseData.imageUrls.map((url, idx) => (
                <SwiperSlide key={idx}>
                  <img
                    src={url}
                    alt={`Crime Visualization ${idx + 1}`}
                    className="w-full h-96 object-cover rounded-2xl shadow-lg"
                  />
                </SwiperSlide>
              ))}
            </Swiper>
          </section>
        )}

        {/* 3D Placeholder */}
        <section>
          <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-4">🧩 3D Scene Reconstruction (Preview)</h2>
          <div className="w-full h-64 bg-gradient-to-br from-indigo-200 to-indigo-500 dark:from-indigo-700 dark:to-indigo-900 rounded-xl flex items-center justify-center text-white font-semibold text-lg shadow-inner">
            Coming Soon 🚀
          </div>
        </section>

      </div>
    </div>
  );
};

export default CaseDetail;

// Small Reusable Components for clean UI
const InfoItem = ({ label, value }: { label: string; value?: string }) => (
  <p className="text-gray-700 dark:text-gray-300">
    <span className="font-semibold">{label}:</span> {value || "N/A"}
  </p>
);

const Badge = ({ text, color }: { text: string; color?: string }) => {
  let bg = "bg-green-500";
  if (color === "High") bg = "bg-red-600";
  else if (color === "Medium") bg = "bg-yellow-500";
  else if (color === "Low") bg = "bg-green-500";
  else if (color === "Suggestion") bg = "bg-indigo-500";

  return (
    <span className={`px-4 py-2 rounded-full text-white font-bold text-sm ${bg}`}>
      {text}
    </span>
  );
};
