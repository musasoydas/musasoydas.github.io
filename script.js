/*
  KISISEL BILGILERINIZI BU DOSYADAN DUZENLEYIN.
  WhatsApp numarasi ulke koduyla, + veya bosluk olmadan yazilmalidir.
*/
const profile = {
  firstName: "Musa",
  lastName: "Soydaş",
  name: "Musa Soydaş",
  title: "IT LEAD",
  description: "Network , Sunucu , Ağ Güvenliği",
  whatsapp: "905416516189",
  whatsappMessage: "Merhaba Musa Bey, dijital kartvizitiniz üzerinden ulaşıyorum.",
  linkedin: "", // LinkedIn profil adresinizi buraya yazin.
  email: "musasoydasebyu@gmail.com",
  emailSubject: "Dijital Kartvizit Üzerinden İletişim",
  emailBody: "Merhaba Musa Bey,\n\n",
  phone: "+90 541 651 6189"
};

document.title = `${profile.name} | Dijital Kartvizit`;
document.getElementById("personName").textContent = profile.name;
document.getElementById("personTitle").textContent = profile.title.trim();
document.getElementById("personDescription").textContent = profile.description;

const whatsapp = document.getElementById("whatsappLink");
if (whatsapp && profile.whatsapp) {
  const cleanWaPhone = profile.whatsapp.replace(/\D/g, "");
  const encodedText = profile.whatsappMessage
    ? `?text=${encodeURIComponent(profile.whatsappMessage)}`
    : "";
  whatsapp.href = `https://wa.me/${cleanWaPhone}${encodedText}`;
}

function configureLink(id, value, prefix) {
  const element = document.getElementById(id);
  if (!element) return;

  if (value) {
    element.href = prefix + value;
  } else {
    element.href = "#";
    element.addEventListener("click", (event) => {
      event.preventDefault();
      alert("Bu bağlantıyı eklemek için script.js dosyasındaki ilgili bilgiyi doldurun.");
    });
  }
}

configureLink("linkedinLink", profile.linkedin, "");

const phoneElement = document.getElementById("phoneLink");
if (phoneElement && profile.phone) {
  const cleanTel = profile.phone.replace(/[^\d+]/g, "");
  phoneElement.href = `tel:${cleanTel}`;
}

const emailElement = document.getElementById("emailLink");
if (emailElement && profile.email) {
  const params = new URLSearchParams();
  if (profile.emailSubject) params.set("subject", profile.emailSubject);
  if (profile.emailBody) params.set("body", profile.emailBody);
  const queryString = params.toString();
  emailElement.href = `mailto:${profile.email}${queryString ? `?${queryString}` : ""}`;
}

document.getElementById("saveContact").addEventListener("click", () => {
  const fullName = `${profile.firstName} ${profile.lastName}`.trim();
  const vcard = [
    "BEGIN:VCARD",
    "VERSION:3.0",
    `N:${profile.lastName};${profile.firstName};;;`,
    `FN:${fullName}`,
    profile.title ? `ORG:${profile.title.trim()}` : "",
    profile.title ? `TITLE:${profile.title.trim()}` : "",
    profile.phone ? `TEL;TYPE=CELL,VOICE:${profile.phone.replace(/\s+/g, "")}` : "",
    profile.email ? `EMAIL;TYPE=PREF,INTERNET:${profile.email}` : "",
    profile.linkedin ? `URL:${profile.linkedin}` : "",
    "END:VCARD"
  ].filter(Boolean).join("\r\n");

  const blob = new Blob([vcard], { type: "text/vcard;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "Musa-Soydas.vcf";
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
});
