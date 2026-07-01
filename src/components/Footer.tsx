import Image from "next/image";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer>
      <div className="wrap">
        <div className="logo-mark">
          <Image
            src="/images/logo-wall.png"
            alt="Fhive Fitness Logo"
            width={76}
            height={38}
            className="object-contain bg-white p-[7px] px-[12px] rounded-[2px]"
          />
          <div className="logo">
            FHIVE<span>.</span>FITNESS
          </div>
        </div>
        <p>&copy; {currentYear} Fhive Fitness &mdash; The Fitness Hive, Nagpur. All rights reserved.</p>
      </div>
    </footer>
  );
}
