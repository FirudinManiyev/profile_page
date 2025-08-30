import React, { useEffect, useState } from "react";
import { FaFacebookF, FaLinkedinIn } from "react-icons/fa";
import { FaInstagram, FaXTwitter } from "react-icons/fa6";

export default function Profile() {
  const [isLeftVisible, setIsLeftVisible] = useState(false);
  const [isRightVisible, setIsRightVisible] = useState(false);

  useEffect(() => {
    setIsLeftVisible(true);
    const timer = setTimeout(() => setIsRightVisible(true), 300);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-100 via-white to-blue-50 flex flex-col md:flex-row">
      <aside
        className={`w-full md:w-64 bg-white p-4 md:p-6 border-b md:border-b-0 md:border-r border-blue-200 shadow-sm flex flex-col justify-between transition-all duration-700 ease-in-out transform ${
          isLeftVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-10"
        }`}
      >
        <div>
          <div className="flex flex-col items-center text-center space-y-4">
            <div className="w-20 h-20 rounded-full overflow-hidden transition-transform duration-300 ease-in-out hover:scale-105">
              <img
                src="https://www.w3schools.com/howto/img_avatar.png"
                alt="Avatar"
                className="w-full h-full object-cover"
              />
            </div>
            <h2 className="text-lg font-semibold text-blue-900 transition-colors duration-300">
              Firudin Maniyev
            </h2>
          </div>

          <nav className="mt-6 md:mt-8 space-y-2 text-sm text-blue-800">
            <SidebarLink text="Profil" active />
            <SidebarLink text="Sertifikatlarım" />
            <SidebarLink text="Güvənlik & Şifrələr" />
            <SidebarLink text="Gizlilik & Anlaşma" />
            <SidebarLink text="Bildirimlərim" />
            <SidebarLink text="Hesablar" />
            <SidebarLink text="Ayarlar" />
          </nav>
        </div>

        <div className="mt-6 md:mt-8">
          <button className="w-full text-sm text-red-700 bg-red-100 border border-red-300 rounded-md font-semibold py-2 px-4 hover:bg-red-200 transition-colors duration-300 ease-in-out cursor-pointer">
            Hesabı bağla
          </button>
        </div>
      </aside>

      <main
        className={`flex-1 p-4 sm:p-6 md:p-8 max-h-screen overflow-y-auto transition-all duration-700 ease-in-out transform ${
          isRightVisible ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-10"
        }`}
      >
        <div className="max-w-5xl mx-auto bg-white shadow-xl rounded-lg p-4 sm:p-6 space-y-6 transition-all duration-300 ease-in-out">
          <div className="border-b border-gray-200 pb-4 mb-4">
            <h1 className="text-2xl font-bold text-blue-800 transition-colors duration-300">
              Profili düzəlt
            </h1>
            <div className="flex space-x-8 mt-4 text-sm">
              <div className="text-blue-700 font-semibold border-b-2 border-blue-700 pb-1 transition-colors duration-300">
                User info
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <InputField label="Ad Soyad" placeholder="Firudin Maniyev" />
            <InputField label="İstifadəçi adı" placeholder="firudin123" />
            <InputField
              label="Başlıq"
              placeholder="Frontend Developer"
              description="Peşənizi və ixtisas sahənizi qeyd edin"
            />
            <SelectField
              label="Dil Seçimi"
              options={["Azərbaycan dili", "İngilis dili", "Türkcə", "Rus dili"]}
              description="Əsas istifadə etdiyiniz dili seçin"
            />
          </div>

          <hr className="my-4 border-blue-200" />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <InputField
              label="Şifrə"
              type="password"
              placeholder="*************"
            />
            <InputField
              label="Şifrəni təsdiqlə"
              type="password"
              placeholder="*************"
            />
            <InputField
              label="Email Adresi"
              type="email"
              placeholder="mail@example.com"
            />
            <InputField
              label="Email Adresini təsdiqlə"
              type="email"
              placeholder="mail@example.com"
            />
            <InputField
              label="Web saytınız"
              type="url"
              placeholder="https://example.com"
              description="Əgər şəxsi saytınız varsa, link əlavə edin"
            />
          </div>

          <hr className="my-4 border-blue-200" />

          <div>
            <label className="block text-blue-700 mb-2 font-medium transition-colors duration-300">
              Haqqında
            </label>
            <textarea
              placeholder="Özünüz haqqında qısa məlumat yazın..."
              className="w-full p-2 border rounded-md min-h-[150px] focus:outline-none focus:ring-2 focus:ring-blue-300 transition-shadow duration-300 ease-in-out"
            />
          </div>

          <div className="mt-6">
            <label className="block text-blue-700 mb-2 font-medium transition-colors duration-300">
              Profil şəklini dəyiş
            </label>
            <div className="flex flex-col sm:flex-row items-center gap-4">
              <img
                src="https://www.w3schools.com/howto/img_avatar.png"
                alt="Profile Preview"
                className="w-20 h-20 rounded-full object-cover border transition-transform duration-300 ease-in-out hover:scale-105"
              />
              <input
                type="file"
                accept="image/*"
                className="block text-sm text-gray-600 file:mr-4 file:py-2 file:px-4 file:rounded-md file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100 transition-colors duration-300 ease-in-out"
              />
            </div>
          </div>

          <hr className="my-4 border-blue-200" />

          <div>
            <label className="block text-blue-700 mb-2 font-medium transition-colors duration-300">
              Sosial Medya Hesabları
            </label>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <SocialInput
                icon={<FaFacebookF className="text-lg" />}
                bgColor="bg-blue-600"
                placeholder="Facebook bağlantısı"
              />
              <SocialInput
                icon={<FaLinkedinIn className="text-lg" />}
                bgColor="bg-blue-700"
                placeholder="LinkedIn bağlantısı"
              />
              <SocialInput
                icon={<FaInstagram className="text-lg" />}
                bgColor="bg-gradient-to-tr from-pink-500 to-yellow-500"
                placeholder="Instagram bağlantısı"
              />
              <SocialInput
                icon={<FaXTwitter className="text-lg" />}
                bgColor="bg-black"
                placeholder="X (Twitter) bağlantısı"
              />
            </div>
          </div>

          <div className="flex justify-end">
            <button className="bg-orange-600 hover:bg-orange-700 text-white px-6 py-2 rounded-md transition-colors duration-300 ease-in-out">
              Təsdiqlə
            </button>
          </div>
        </div>
      </main>
    </div>
  );
}

function InputField({ label, placeholder, type = "text", description }) {
  return (
    <div>
      <label className="block text-blue-700 mb-1 font-medium transition-colors duration-300">
        {label}
      </label>
      <input
        type={type}
        placeholder={placeholder}
        className="w-full p-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-300 transition-shadow duration-300 ease-in-out"
      />
      {description && (
        <p className="text-xs text-gray-500 mt-1 transition-opacity duration-300">
          {description}
        </p>
      )}
    </div>
  );
}

function SelectField({ label, options = [], description }) {
  return (
    <div>
      <label className="block text-blue-700 mb-1 font-medium transition-colors duration-300">
        {label}
      </label>
      <select className="w-full p-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-300 transition-shadow duration-300 ease-in-out">
        {options.map((opt, idx) => (
          <option key={idx} value={opt}>
            {opt}
          </option>
        ))}
      </select>
      {description && (
        <p className="text-xs text-gray-500 mt-1 transition-opacity duration-300">
          {description}
        </p>
      )}
    </div>
  );
}

function SidebarLink({ text, active = false }) {
  return (
    <div
      className={`px-3 py-2 rounded-md cursor-pointer transition-colors duration-300 ${
        active ? "bg-blue-200 text-blue-900 font-semibold" : "hover:bg-blue-100 text-blue-700"
      }`}
    >
      {text}
    </div>
  );
}

function SocialInput({ icon, bgColor, placeholder }) {
  return (
    <div className="flex items-center border rounded-md overflow-hidden transition-shadow duration-300 ease-in-out focus-within:shadow-md">
      <div
        className={`${bgColor} text-white h-10 w-10 flex items-center justify-center transition-transform duration-300 ease-in-out`}
      >
        {icon}
      </div>
      <input
        type="text"
        placeholder={placeholder}
        className="flex-1 p-2 text-sm outline-none focus:ring-2 focus:ring-blue-300 transition-shadow duration-300 ease-in-out"
      />
    </div>
  );
}
