import { waLink } from '../data/menuData'
import { ChatIcon } from './icons'

export default function WhatsAppButton() {
  return (
    <a
      href={waLink('Halo, saya ingin bertanya tentang menu catering ARFA Catering')}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat via WhatsApp"
      className="fixed bottom-6 right-6 z-50 flex items-center justify-center w-14 h-14 rounded-full bg-whatsapp text-white shadow-float hover:scale-105 transition-transform"
    >
      <ChatIcon className="w-6 h-6" />
    </a>
  )
}
