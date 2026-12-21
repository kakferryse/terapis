import { useState, useEffect, useCallback } from 'react';
import {
  MessageCircle,
  UserCheck,
  HeartHandshake,
  Home,
  PhoneCall,
  Layers,
  ZoomIn,
  X,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import { BUSINESS_INFO, THERAPIST_CERTIFICATES } from '../data/businessData';
import { SafeImage } from './SafeImage';

interface AboutSectionProps {
  onOpenWhatsApp: (message?: string, title?: string) => void;
}

const ABOUT_PILLARS = [
  {
    icon: HeartHandshake,
    title: 'Pelayanan yang Ramah',
    text: 'Pendekatan komunikasi yang sopan, terbuka, dan menghargai kenyamanan setiap pelanggan.',
  },
  {
    icon: UserCheck,
    title: 'Pendekatan Personal',
    text: 'Keluhan pegal, kelelahan, maupun kebutuhan relaksasi didengarkan sebelum memilih terapi yang sesuai.',
  },
  {
    icon: Layers,
    title: 'Pilihan Layanan Beragam',
    text: 'Tersedia pijat tubuh, refleksi, kerokan, totok wajah, bekam, akupuntur, guasha, hingga pijat otot olahraga.',
  },
  {
    icon: PhoneCall,
    title: 'Kemudahan Menghubungi Terapis',
    text: 'Konsultasi awal maupun penjadwalan dapat dilakukan langsung lewat dua nomor WhatsApp resmi.',
  },
  {
    icon: Home,
    title: 'Layanan Panggilan Sesuai Kesepakatan',
    text: 'Tersedia opsi kunjungan ke rumah di Kota Lubuklinggau dan sekitarnya setelah konfirmasi lokasi dan jadwal.',
  },
];

export function AboutSection({ onOpenWhatsApp }: AboutSectionProps) {
  const [activeCertIndex, setActiveCertIndex] = useState<number | null>(null);

  const closeCertModal = useCallback(() => setActiveCertIndex(null), []);
  const showPrevCert = useCallback(() => {
    setActiveCertIndex((prev) =>
      prev === null
        ? null
        : (prev - 1 + THERAPIST_CERTIFICATES.length) % THERAPIST_CERTIFICATES.length
    );
  }, []);
  const showNextCert = useCallback(() => {
    setActiveCertIndex((prev) =>
      prev === null ? null : (prev + 1) % THERAPIST_CERTIFICATES.length
    );
  }, []);

  useEffect(() => {
    if (activeCertIndex === null) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeCertModal();
      if (e.key === 'ArrowLeft') showPrevCert();
      if (e.key === 'ArrowRight') showNextCert();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [activeCertIndex, closeCertModal, showPrevCert, showNextCert]);

  const activeCert =
    activeCertIndex !== null ? THERAPIST_CERTIFICATES[activeCertIndex] ?? null : null;

  return (
    <section id="tentang-kami" className="py-16 sm:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left Visual Column: Authentic Official Brochure & Owner Card */}
          <div className="lg:col-span-5 space-y-5">
            <div className="rounded-2xl overflow-hidden border border-[#26332C]/10 bg-[#F5F7F5]">
              <div className="aspect-[4/5] w-full overflow-hidden bg-white">
                <SafeImage
                  src={BUSINESS_INFO.brochureFrontUrl}
                  alt="Materi identitas resmi Rumah Terapi Sehat Syariah dan Sport Terapi Center Lubuklinggau"
                  className="w-full h-full object-contain bg-white"
                  fallbackTitle="Materi Resmi Sport Terapi Center Lubuklinggau"
                />
              </div>
              <div className="p-5 border-t border-[#26332C]/10 bg-[#F5F7F5] space-y-4">
                <div className="flex items-center gap-4">
                  <div className="w-20 h-24 rounded-xl overflow-hidden border border-[#26332C]/12 bg-white shrink-0">
                    <SafeImage
                      src={BUSINESS_INFO.therapistPhotoUrl}
                      alt={`Foto profil ${BUSINESS_INFO.owner}, pengelola dan terapis Sport Terapi Center Lubuklinggau`}
                      className="w-full h-full object-cover object-top"
                      fallbackTitle={BUSINESS_INFO.owner}
                    />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-medium text-[#087D43]">
                      Dokumentasi Resmi Usaha
                    </p>
                    <p className="mt-1 text-sm font-semibold text-[#26332C]">
                      Pengelola &amp; Terapis: {BUSINESS_INFO.owner}
                    </p>
                    <p className="mt-1 text-xs text-[#26332C]/65 leading-relaxed">
                      Profil resmi pengelola beserta dokumentasi sertifikat pelatihan terapi.
                    </p>
                  </div>
                </div>

                <div className="pt-4 border-t border-[#26332C]/10">
                  <p className="text-xs font-semibold text-[#26332C]">
                    Sertifikat &amp; Pelatihan
                  </p>
                  <div className="mt-2.5 grid grid-cols-3 gap-2.5">
                    {THERAPIST_CERTIFICATES.map((cert, idx) => (
                      <button
                        key={cert.id}
                        type="button"
                        onClick={() => setActiveCertIndex(idx)}
                        aria-label={`Lihat sertifikat: ${cert.title}`}
                        className="group text-left rounded-xl bg-white border border-[#26332C]/10 overflow-hidden hover:border-[#087D43]/50 transition-colors cursor-pointer"
                      >
                        <div className="relative aspect-[4/3] w-full bg-white overflow-hidden">
                          <SafeImage
                            src={cert.src}
                            alt={cert.alt}
                            className="w-full h-full object-contain p-0.5 transition-transform duration-300 group-hover:scale-[1.03]"
                            fallbackTitle={cert.title}
                          />
                          <div className="absolute inset-0 bg-[#26332C]/0 group-hover:bg-[#26332C]/25 transition-colors flex items-center justify-center">
                            <span className="opacity-0 group-hover:opacity-100 transition-opacity w-7 h-7 rounded-full bg-white/95 text-[#26332C] flex items-center justify-center shadow-sm">
                              <ZoomIn className="w-3.5 h-3.5" aria-hidden="true" />
                            </span>
                          </div>
                        </div>
                        <p className="px-2 py-1.5 text-[10px] leading-tight font-medium text-[#26332C]/80 border-t border-[#26332C]/8 line-clamp-2">
                          {cert.title}
                        </p>
                      </button>
                    ))}
                  </div>
                  <p className="mt-2 text-[11px] text-[#26332C]/60">
                    Klik sertifikat untuk melihat ukuran penuh.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Narrative Column */}
          <div className="lg:col-span-7">
            <p className="text-sm font-medium text-[#087D43]">
              Tentang Kami
            </p>
            <h2 className="mt-2 text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[#26332C] text-balance">
              Kenali {BUSINESS_INFO.fullName}
            </h2>

            <div className="mt-5 space-y-4 text-base text-[#26332C]/80 leading-relaxed">
              <p>
                {BUSINESS_INFO.fullName} merupakan usaha jasa perawatan tubuh
                dan relaksasi lokal di Kota Lubuklinggau yang dikelola oleh{' '}
                <strong className="font-semibold text-[#26332C]">
                  {BUSINESS_INFO.owner}
                </strong>
                . Kami menyediakan layanan pijat, relaksasi, dan terapi
                tradisional dengan mengutamakan ketenangan, kebersihan, serta
                kenyamanan pelanggan.
              </p>
              <p>
                Baik bagi pekerja kantoran, pekerja lapangan, pegiat olahraga,
                maupun masyarakat dewasa yang ingin meredakan ketegangan otot
                setelah beraktivitas, setiap sesi diawali dengan komunikasi
                personal agar layanan yang dipilih selaras dengan kebutuhan
                kondisi tubuh Anda.
              </p>
            </div>

            {/* Clean hairline list of core service principles */}
            <div className="mt-8 divide-y divide-[#26332C]/10 border-t border-b border-[#26332C]/10">
              {ABOUT_PILLARS.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="py-4 flex items-start gap-4"
                  >
                    <Icon
                      className="w-5 h-5 text-[#087D43] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <div>
                      <h3 className="text-base font-semibold text-[#26332C]">
                        {item.title}
                      </h3>
                      <p className="mt-0.5 text-sm text-[#26332C]/75 leading-relaxed">
                        {item.text}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="mt-8">
              <button
                type="button"
                onClick={() =>
                  onOpenWhatsApp(
                    'Halo Bapak Sulaeman (Sport Terapi Center Lubuklinggau), saya ingin bertanya mengenai layanan terapi yang sesuai dengan kebutuhan saya.',
                    'Diskusi Kebutuhan Terapi'
                  )
                }
                className="min-h-[46px] inline-flex items-center gap-2.5 px-5 py-3 rounded-xl bg-[#087D43] hover:bg-[#066335] text-white text-sm font-semibold whitespace-nowrap transition-colors cursor-pointer"
              >
                <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Konsultasikan Kebutuhan Anda</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {activeCert && (
        <div
          className="fixed inset-0 z-50 bg-[#26332C]/90 backdrop-blur-sm flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label={activeCert.title}
          onClick={closeCertModal}
        >
          <div
            className="relative w-full max-w-4xl bg-white rounded-2xl overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 px-5 py-3.5 border-b border-[#26332C]/10">
              <div>
                <p className="text-xs font-medium text-[#087D43]">
                  Dokumentasi Resmi Usaha · {activeCert.date}
                </p>
                <h3 className="text-base font-bold text-[#26332C]">
                  {activeCert.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={closeCertModal}
                aria-label="Tutup pratinjau sertifikat"
                className="min-w-[40px] min-h-[40px] flex items-center justify-center rounded-lg text-[#26332C]/70 hover:text-[#26332C] hover:bg-[#F5F7F5] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="relative bg-[#F5F7F5] flex items-center justify-center max-h-[70vh] overflow-hidden p-2 sm:p-4">
              <SafeImage
                src={activeCert.src}
                alt={activeCert.alt}
                className="max-h-[66vh] w-auto max-w-full object-contain"
                loading="eager"
              />
              {THERAPIST_CERTIFICATES.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={showPrevCert}
                    aria-label="Sertifikat sebelumnya"
                    className="absolute left-3 top-1/2 -translate-y-1/2 min-w-[44px] min-h-[44px] rounded-full bg-white/90 hover:bg-white text-[#26332C] shadow-md flex items-center justify-center cursor-pointer"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    onClick={showNextCert}
                    aria-label="Sertifikat berikutnya"
                    className="absolute right-3 top-1/2 -translate-y-1/2 min-w-[44px] min-h-[44px] rounded-full bg-white/90 hover:bg-white text-[#26332C] shadow-md flex items-center justify-center cursor-pointer"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </>
              )}
            </div>

            <div className="px-5 py-3.5 bg-[#F5F7F5] border-t border-[#26332C]/10 text-xs sm:text-sm text-[#26332C]/80 space-y-0.5">
              <p className="font-medium text-[#26332C]">{activeCert.issuer}</p>
              <p>
                {activeCert.location}
                {activeCert.number ? ` · No. ${activeCert.number}` : ''}
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
