export const site = {
  name: 'Regalia Events',
  short: 'Regalia',
  initial: 'R',
  tagline: 'Crafting Unforgettable Moments',
  phone: '+91 98765 43210',
  whatsappNumber: '919876543210',
  email: 'hello@regaliaevents.com',
  address: 'Suite 12, Grand Plaza, MG Road, Mumbai, India',
  hours: 'Mon – Sat · 10:00 AM – 8:00 PM',
  social: {
    instagram: '#',
    facebook: '#',
    pinterest: '#',
  },
}

export const waLink = (msg = "Hi Regalia Events, I'd like to plan an event with you.") =>
  `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(msg)}`

export const images = {
  hero: 'https://images.pexels.com/photos/36873712/pexels-photo-36873712.jpeg',
  heroAlt: 'https://images.pexels.com/photos/16120136/pexels-photo-16120136.jpeg',
  aboutHall: 'https://images.pexels.com/photos/17001844/pexels-photo-17001844.jpeg',
  aboutChandelier: 'https://images.pexels.com/photos/17244244/pexels-photo-17244244.jpeg',
  serviceOutdoor: 'https://images.pexels.com/photos/20076632/pexels-photo-20076632.jpeg',
  serviceChandelier: 'https://images.pexels.com/photos/16043728/pexels-photo-16043728.jpeg',
  serviceMandap: 'https://images.pexels.com/photos/34079355/pexels-photo-34079355.jpeg',
  florals: 'https://images.pexels.com/photos/29652676/pexels-photo-29652676.jpeg',
  floralsAlt: 'https://images.pexels.com/photos/6191055/pexels-photo-6191055.jpeg',
  ctaBanquet: 'https://images.pexels.com/photos/17931466/pexels-photo-17931466.jpeg',
}
