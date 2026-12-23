
function WhatsAppShare() {
  const websiteUrl = " https://ifly9.github.io/monicawedsshashi/";

  const message = `❤️ Shashi & Monica ❤️

Our little school-time love story is becoming a forever story!

With the blessings of our families, we invite you to be part of our special celebration.

Join us and bless our new beginning! 💕

View our wedding invitation:
${websiteUrl}`;

  const whatsappUrl = `https://wa.me/?text=${encodeURIComponent(message)}`;

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="whatsapp-float"
    >
      📤 Share Invite
    </a>
  );
}

export default WhatsAppShare;
