import React from 'react';

interface GoogleMapEmbedProps {
  width?: string;
  height?: string;
  className?: string;
}

export const GoogleMapEmbed: React.FC<GoogleMapEmbedProps> = ({
  height = '450',
  className = '',
}) => {
  return (
    <div className={`overflow-hidden ${className}`}>
      <iframe
        title="Google Maps - Av. Jequitaia, 104"
        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3917.461032983559!2d-37.069406023712666!3d-10.928504789229654!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x71ab3bc9ff85669%3A0x4a74f3e5e944f129!2sAv.%20Gon%C3%A7alo%20Rolemberg%20Leite%2C%20Aracaju%20-%20SE!5e0!3m2!1spt-BR!2sbr!4v1749646351392!5m2!1spt-BR!2sbr"
        width="100%"
        height={height}
        style={{ border: 0 }}
        allowFullScreen
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
      />
    </div>
  );
};

export default GoogleMapEmbed;

