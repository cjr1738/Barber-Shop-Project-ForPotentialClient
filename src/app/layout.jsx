import "../index.css";

export const metadata = {
  title: "Kuttingtrim | Private Barber Studio in Virginia Beach, VA",
  description:
    "Book an appointment with Damonte at Kuttingtrim, a private barber studio in Virginia Beach, VA. Specializing in fades, traditional haircuts and beard grooming since 2005.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}