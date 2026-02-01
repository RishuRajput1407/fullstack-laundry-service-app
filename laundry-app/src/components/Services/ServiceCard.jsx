import { useAppContext, BUTTON_STYLES } from '../../context/AppContext'

const ServiceCard = ({ icon, image, title, description, features }) => {
  const { openBookingModal } = useAppContext()

  return (
    <div className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl hover:scale-105 transition-all duration-300 border border-gray-100">
      {/* Image / Icon Section */}
      {image ? (
        <div className="h-40 overflow-hidden">
          <img src={image} alt={title} className="w-full h-full object-cover" />
        </div>
      ) : (
        <div className="h-40 bg-gradient-to-br from-blue-500 to-cyan-400 flex items-center justify-center">
          <i className={`${icon} text-white text-6xl`}></i>
        </div>
      )}

      {/* Content Section */}
      <div className="p-8">
        <h3 className="text-2xl font-bold text-blue-900 mb-3">{title}</h3>
        <p className="text-gray-700 mb-5 leading-relaxed">{description}</p>

        {/* Features List */}
        {features && features.length > 0 && (
          <ul className="space-y-2 mb-8">
            {features.map((feature, index) => (
              <li key={index} className="flex items-center text-gray-700">
                <i className="fas fa-check text-cyan-500 mr-3 font-bold"></i>
                <span>{feature}</span>
              </li>
            ))}
          </ul>
        )}

        <button
          onClick={openBookingModal}
          className={`w-full ${BUTTON_STYLES.gradient}`}
        >
          Book Now
        </button>
      </div>
    </div>
  )
}

export default ServiceCard
