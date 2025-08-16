import React from 'react';
import { contact, socialLinks } from '../data';
import { Mail, Phone, MapPin } from 'lucide-react';

const Contact: React.FC = () => {
  return (
    <section id="contact" className="py-10 bg-gray-50 rounded-2xl shadow-lg">
      <div className="px-6">
        <h2 className="text-4xl font-bold text-center mb-8">Get in Touch</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="space-y-6">
            <div className="flex items-start space-x-4">
              <Mail className="w-6 h-6 text-purple-600 mt-1" />
              <div>
                <h3 className="font-semibold mb-1">Email</h3>
                <a href={`mailto:${contact.email}`} className="text-gray-600 hover:text-purple-600">
                  {contact.email}
                </a>
              </div>
            </div>
            <div className="flex items-start space-x-4">
              <Phone className="w-6 h-6 text-purple-600 mt-1" />
              <div>
                <h3 className="font-semibold mb-1">Phone</h3>
                <a href={`tel:${contact.phone}`} className="text-gray-600 hover:text-purple-600">
                  {contact.phone}
                </a>
              </div>
            </div>
            <div className="flex items-start space-x-4">
              <MapPin className="w-6 h-6 text-purple-600 mt-1" />
              <div>
                <h3 className="font-semibold mb-1">Address</h3>
                <p className="text-gray-600">{contact.address}</p>
              </div>
            </div>
          </div>
          <div>
            <h3 className="text-2xl font-semibold mb-6">Connect on Social Media</h3>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {socialLinks.map((link, index) => (
                <a
                  key={index}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center space-x-2 text-gray-600 hover:text-purple-600"
                >
                  <span>{link.platform}</span>
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;