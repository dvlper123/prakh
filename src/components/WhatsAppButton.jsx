import React from 'react'
import { FaWhatsapp } from 'react-icons/fa'

function WhatsAppButton() {
  return (
    <a
      href="https://wa.me/919876543210?text=Hello,%20I%20need%20career%20counselling."
      target="_blank"
      rel="noopener noreferrer"
      className="whatsapp-btn"
    >
      <FaWhatsapp size={32} />
    </a>
  )
}

export default WhatsAppButton