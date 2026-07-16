import { useRef } from 'react'
import { Download, Printer, QrCode } from 'lucide-react'
import { QRCodeCanvas } from 'qrcode.react'
import { Button } from '@/components/ui/Button'

export default function QrCodePage() {
  const canvasRef = useRef<HTMLDivElement>(null)
  const publicUrl =
    import.meta.env.VITE_PUBLIC_URL ||
    (typeof window !== 'undefined' ? window.location.origin : 'http://localhost:5173')

  const downloadPng = () => {
    const canvas = canvasRef.current?.querySelector('canvas')
    if (!canvas) return
    const url = canvas.toDataURL('image/png')
    const link = document.createElement('a')
    link.download = 'gallery-archive-qr.png'
    link.href = url
    link.click()
  }

  const printQr = () => {
    window.print()
  }

  return (
    <div className="space-y-8 animate-fade-up">
      <div>
        <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-gold">Akses publik</p>
        <h2 className="heading-lux mt-2 text-3xl sm:text-4xl">Generate QR Code</h2>
        <p className="mt-2 text-sm text-ink/50">
          QR Code mengarah ke dashboard pengguna tanpa perlu login.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="border border-platinum bg-white/80 p-7">
          <div className="mb-4 flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-ink/45">
            <QrCode size={16} className="text-gold" />
            Target URL
          </div>
          <code className="block break-all border border-platinum bg-pearl px-4 py-3.5 text-sm text-brand-800">
            {publicUrl}
          </code>
          <p className="mt-5 text-sm leading-relaxed text-ink/50">
            Karyawan memindai kode ini untuk langsung membuka daftar folder dan tautan foto.
          </p>
          <div className="mt-8 flex flex-wrap gap-3 no-print">
            <Button onClick={downloadPng}>
              <Download size={16} />
              Download PNG
            </Button>
            <Button variant="secondary" onClick={printQr}>
              <Printer size={16} />
              Cetak QR Code
            </Button>
          </div>
        </div>

        <div className="qr-print-area flex flex-col items-center justify-center border border-platinum bg-ink px-8 py-12 text-center">
          <div ref={canvasRef} className="bg-white p-5">
            <QRCodeCanvas
              value={publicUrl}
              size={220}
              level="H"
              includeMargin
              bgColor="#ffffff"
              fgColor="#0A1628"
            />
          </div>
          <p className="mt-6 font-display text-2xl font-semibold text-white">Gallery Archive</p>
          <div className="mx-auto mt-3 h-px w-10 bg-gold" />
          <p className="mt-3 text-[10px] uppercase tracking-[0.22em] text-white/40">
            Scan untuk membuka dashboard
          </p>
        </div>
      </div>
    </div>
  )
}
