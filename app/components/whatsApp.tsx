import Image from "next/image";
import Link from "next/link"

export default function Whatsapp() {

    const phoneNumber = "+2349071124626"
    const message = "Hello Sarai Pearls! My name is _______________, and I would like help planning a trip."

    const whatsappLink = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`

    return (
        <div className="fixed bottom-5 right-5 z-50 bg-white/95 p-2 rounded-full shadow-[0_4px_10px_rgba(0,0,0,0.2)] transition-all duration-300 hover:scale-110 hover:-translate-y-1 hover:shadow-xl animate-bounce">
            <Link href={whatsappLink} target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp">
                <Image
                    src="/Whatsapp.png"
                    alt="Chat on WhatsApp"
                    loading="lazy"
                    width={70}
                    height={70} />
            </Link>
        </div>
    )
}