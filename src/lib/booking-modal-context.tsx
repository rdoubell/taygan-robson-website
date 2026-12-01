import { createContext, useContext, useState, useCallback, type ReactNode } from "react"

type BookingModalContextValue = {
  isOpen: boolean
  open: () => void
  openFollowUp: () => void
  isFreeCallOpen: boolean
  openFreeCall: () => void
  closeFreeCall: () => void
  close: () => void
}

const BookingModalContext = createContext<BookingModalContextValue | null>(null)

export function BookingModalProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false)
  const [isFreeCallOpen, setIsFreeCallOpen] = useState(false)

  // Booking itself completes inside the appt.guru iframe, so this tracks intent only.
  const open = useCallback(() => {
    ;(window as unknown as { fbq?: (...a: unknown[]) => void }).fbq?.("trackCustom", "BookingStarted")
    setIsOpen(true)
  }, [])
  const openFollowUp = open
  const close = useCallback(() => setIsOpen(false), [])
  const openFreeCall = useCallback(() => setIsFreeCallOpen(true), [])
  const closeFreeCall = useCallback(() => setIsFreeCallOpen(false), [])

  return (
    <BookingModalContext.Provider value={{ isOpen, open, openFollowUp, close, isFreeCallOpen, openFreeCall, closeFreeCall }}>
      {children}
    </BookingModalContext.Provider>
  )
}

export function useBookingModal() {
  const ctx = useContext(BookingModalContext)
  if (!ctx) throw new Error("useBookingModal must be used within a BookingModalProvider")
  return ctx
}
