import React from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useToast } from "../../context/context";

function Footer({ setActiveTab, scrollRef }) {
  const navigate = useNavigate();
  const location = useLocation();
  const toast = useToast();

  const socialLinks = [
    {
      name: "Instagram",
      url: "https://instagram.com/the_nameiskapil",
      image: "https://cdn.prod.website-files.com/5d27c559203c3179a11b9e49/6947426ee56b8820a1950128_Instagram_icon.png",
    },
    {
      name: "WhatsApp",
      url: "https://wa.me/918791029562?text=Hello%20Kapil!",
      image: "https://www.edigitalagency.com.au/wp-content/uploads/whatsapp-logo-png-green-square.png",
    },
    {
      name: "LinkedIn",
      url: "https://linkedin.com/in/kapil-adhikari9562",
      image: "https://upload.wikimedia.org/wikipedia/commons/c/ca/LinkedIn_logo_initials.png",
    },
    {
      name: "GitHub",
      url: "https://github.com/kapil9562",
      image: "https://images.icon-icons.com/3685/PNG/512/github_logo_icon_229278.png",
    },
  ];

  return (
    <section
      className="bg-(--bg-footer) border-t-(--border-primary) text-(--text-body-light) pb-20 border-t"
    >
      <div className="w-full">
        <div className="max-w-7xl mx-auto px-6 pt-10 grid grid-cols-2 md:col-span-3 lg:grid-cols-6 gap-y-16 gap-x-12">

          {/* Logo Section */}
          <div className="col-span-2 md:col-span-3 lg:col-span-2 lg:pr-8">
            <div className="flex gap-2 flex-col">
              <div
                className="cursor-pointer"
                onClick={() => {
                  setActiveTab("HOME");
                  navigate("/home");
                  if (location.pathname === "/home") {
                    scrollRef.current?.scrollTo({
                      top: 0,
                      behavior: "smooth",
                    });
                  }
                }}
              >
                <img
                  src="/assets/logo.webp"
                  alt="logo"
                  className="sm:w-40 w-30 object-cover"
                />
              </div>
              <p className="font-semibold">
                Your one-stop shop for the best products. Quality, trust, and fast delivery.
              </p>
            </div>

            {/* Social */}
            <ul className="flex items-center gap-3 mt-9">
              {socialLinks.map(({ name, url, image }) => (
                <li key={name}>
                  <a
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={name}
                  >
                    <img
                      src={image}
                      alt={name}
                      className="h-10 w-10 rounded-full overflow-hidden cursor-pointer border-2 transition-all duration-300 hover:-translate-y-1 active:scale-95 border-(--border-transparent-subtle)"
                      loading="lazy"
                    />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div className="space-y-4">
            <h3 className={` font-semibold tracking-widest text-gray-400 uppercase`}>
              Quick Links
            </h3>
            <ul className="flex w-fit font-medium transition-all duration-200 flex-col space-y-2 text-(--text-link-black)">
              <li
                className={`hover:text-orange-500 cursor-pointer w-fit relative after:absolute after:left-0 after:bottom-0 after:h-px after:w-full after:bg-(--accent-primary) after:scale-x-0 after:origin-left after:transition-transform will-change-transform after:duration-300 hover:after:scale-x-100`}
                onClick={() => {
                  setActiveTab('HOME');
                  navigate('/home')
                  if (location.pathname === "/home") {
                    scrollRef.current?.scrollTo({ top: 0, behavior: "smooth" });
                  }
                }}
              >
                Home
              </li>
              <li className={`hover:text-orange-500 cursor-pointer w-fit relative after:absolute after:left-0 after:bottom-0 after:h-px after:w-full after:bg-(--accent-primary) after:scale-x-0 after:origin-left after:transition-transform will-change-transform after:duration-300 hover:after:scale-x-100`} onClick={() => {
                navigate('/about');
                if (location.pathname === "/about") {
                  scrollRef.current?.scrollTo({ top: 0, behavior: "smooth" });
                }
              }}>
                About
              </li>
              <li
                className={`hover:text-orange-500 cursor-pointer w-fit relative after:absolute after:left-0 after:bottom-0 after:h-px after:w-full after:bg-(--accent-primary) after:scale-x-0 after:origin-left after:transition-transform will-change-transform after:duration-300 hover:after:scale-x-100`}
                onClick={() => {
                  setActiveTab('');
                  navigate('/carts');
                  if (location.pathname === "/carts") {
                    scrollRef.current?.scrollTo({ top: 0, behavior: "smooth" });
                  }
                }}
              >
                Cart
              </li>
              <li
                className={`hover:text-orange-500 cursor-pointer w-fit relative after:absolute after:left-0 after:bottom-0 after:h-px after:w-full after:bg-(--accent-primary) after:scale-x-0 after:origin-left after:transition-transform will-change-transform after:duration-300 hover:after:scale-x-100`}
                onClick={() => {
                  navigate('/favorite-products');
                  if (location.pathname === "/favorite-products") {
                    scrollRef.current?.scrollTo({ top: 0, behavior: "smooth" });
                  }
                }}>
                Whitelist
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h3 className={` font-semibold tracking-widest text-gray-400 uppercase`}>
              Contact Us
            </h3>
            <ul className="flex w-fit text-base transition-all duration-200 flex-col space-y-2 text-(--text-body-light)">
              <li className="text-[16px] break-all whitespace-normal">
                <span className="font-bold">
                  Email:{" "}
                  <a href="mailto:avenzabusiness2@gmail.com"
                    className="hover:text-orange-400 hover:underline font-medium">
                    avenzabusiness2@gmail.com
                  </a>
                </span>
              </li>

              <li className="text-[16px]">
                <span className="font-bold">
                  Phone:{" "}
                  <a href="tel:+918791029562"
                    className="hover:text-orange-400 hover:underline font-medium">
                    +918791029562
                  </a>
                </span>
              </li>

              <li className="text-[16px]">
                <span className="font-bold">
                  Location:{" "}
                  <a href="https://www.google.com/maps?q=Almora,Uttarakhand"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-orange-400 hover:underline font-medium">
                    Almora, Uttarakhand, India
                  </a>
                </span>
              </li>
            </ul>
          </div>

          {/* Download App */}
          <div className="col-span-2 md:col-span-1 lg:col-span-2 lg:pl-8">
            <p className="text-sm font-semibold tracking-widest text-gray-400 uppercase">
              Download Our App
            </p>

            <p className="mt-4 text-sm text-(--text-secondary-muted)">
              Shop faster and get exclusive offers on our mobile app.
            </p>

            <div className="flex gap-3 mt-5">
              {/* Play Store */}
              <button className="transition-transform duration-200 active:scale-95 cursor-pointer will-change-transform"
                onClick={() => toast.info("Coming soon.")}>
                <img
                  src="/assets/appPlatform/playstore.webp"
                  alt="Download on Play Store"
                  className="h-12 object-contain bg-black rounded-lg transition-all duration-300 border-2 border-(--border-transparent-subtle) hover:border-(--border-store-hover) hover:[box-shadow:var(--shadow-store-hover)]"
                />
              </button>

              {/* App Store */}
              <button className="transition-transform duration-300 active:scale-95 w-fit cursor-pointer will-change-transform"
                onClick={() => toast.info("Coming soon.")}>
                <img
                  src="/assets/appPlatform/appstore.webp"
                  alt="Download on App Store"
                  className="h-12 object-contain bg-black rounded-lg transition-all duration-300 border-2 border-(--border-transparent-subtle) hover:border-(--border-store-hover) hover:[box-shadow:var(--shadow-store-hover)]"
                />
              </button>
            </div>
          </div>

        </div>
        <hr
          className="mt-16 mb-10 border-(--border-primary)"
        />

        <p
          className="font-semibold text-sm px-4 sm:text-lg text-center text-(--text-secondary-muted)"
        >
          © {new Date().getFullYear()} Avenza. Made with ❤️ and ☕ in India.
        </p>
      </div>
    </section>
  );
}

export default Footer;
