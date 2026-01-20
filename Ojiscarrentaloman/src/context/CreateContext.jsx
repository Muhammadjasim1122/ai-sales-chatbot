// context/ContactContext.js or CreateContext.js

import { createContext, useContext, useState, useEffect } from "react";
import API_BASE_URL from "../config";

const ContactContext = createContext();

export const ContactProvider = ({ children }) => {
  const [contact, setContact] = useState({ phone: "", whatsapp: "" });

  useEffect(() => {
    const fetchContact = async () => {
      try {
        const res = await fetch(`${API_BASE_URL}/api/contact/getlatestcontact`);
        const data = await res.json();
        if (data.success && data.data) {
          setContact(data.data);
        }
      } catch (error) {
        console.error("Error fetching contact:", error);
      }
    };

    fetchContact();
  }, []);

  return (
    <ContactContext.Provider value={contact}>
      {children}
    </ContactContext.Provider>
  );
};

export const useContact = () => useContext(ContactContext);
