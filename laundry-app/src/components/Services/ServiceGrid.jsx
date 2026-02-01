import ServiceCard from './ServiceCard'

const ServiceGrid = () => {
  const services = [
    {
      id: 1,
      icon: 'fas fa-tshirt',
      image: 'https://images.unsplash.com/photo-1581579183506-7c7ce8b1b9b4?auto=format&fit=crop&w=800&q=60',
      title: 'Wash & Fold',
      description: 'Professional washing and folding service for your daily laundry with eco-friendly detergents.',
      features: [
        'Gentle wash cycle',
        'Perfect fold guaranteed',
        'Eco-friendly detergents',
        'Fresh scent promise',
      ]
    },
    {
      id: 2,
      icon: 'fas fa-coat',
      image: 'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?auto=format&fit=crop&w=800&q=60',
      title: 'Dry Cleaning',
      description: 'Expert dry cleaning for delicate garments, formal wear, and special fabrics.',
      features: [
        'Suits & Dresses',
        'Silk & Wool care',
        'Stain removal',
        'Professional pressing',
      ]
    },
    {
      id: 3,
      icon: 'fas fa-truck',
      image: 'https://images.unsplash.com/photo-1560785491-5f8a1f0b25d2?auto=format&fit=crop&w=800&q=60',
      title: 'Pickup & Delivery',
      description: 'Convenient doorstep pickup and delivery service at no extra charge on qualifying orders.',
      features: [
        'Free pickup',
        'Free delivery',
        'Same-day service',
        'Real-time tracking',
      ]
    },
    {
      id: 4,
      icon: 'fas fa-clock',
      image: 'https://images.unsplash.com/photo-1520975911762-63b7f9d14b3e?auto=format&fit=crop&w=800&q=60',
      title: 'Express Service',
      description: 'Fast-track laundry service for urgent needs. Get your clothes ready in hours.',
      features: [
        'Same-day turnaround',
        'Priority handling',
        'Premium care',
        'Quick delivery',
      ]
    },
    {
      id: 5,
      icon: 'fas fa-leaf',
      image: 'https://images.unsplash.com/photo-1501004318641-b39e6451bec6?auto=format&fit=crop&w=800&q=60',
      title: 'Eco-Friendly Care',
      description: 'Sustainable laundry solutions using biodegradable products that are kind to nature.',
      features: [
        'Biodegradable detergents',
        'Water conservation',
        'Carbon neutral delivery',
        'Eco packaging',
      ]
    },
    {
      id: 6,
      icon: 'fas fa-steam',
      image: 'https://images.unsplash.com/photo-1520975911762-63b7f9d14b3e?auto=format&fit=crop&w=800&q=60',
      title: 'Steam & Ironing',
      description: 'Professional steaming and ironing service for perfect presentation every time.',
      features: [
        'Expert pressing',
        'Wrinkle removal',
        'Professional finish',
        'Precision ironing',
      ]
    },
  ]

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
      {services.map((service) => (
        <ServiceCard
          key={service.id}
          icon={service.icon}
          title={service.title}
          description={service.description}
          features={service.features}
        />
      ))}
    </div>
  )
}

export default ServiceGrid
