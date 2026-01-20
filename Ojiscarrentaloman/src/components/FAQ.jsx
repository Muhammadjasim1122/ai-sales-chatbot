import { React, useEffect, useState } from "react";
import Accordion from "react-bootstrap/Accordion";
import { BsDashLg } from "react-icons/bs";
import "./faq.css";
import API_BASE_URL from "../config";

export default function FAQ() {
  const [faqs, setFaqs] = useState([]);

  useEffect(() => {
    fetch(`${API_BASE_URL}/api/faqs/getfaqs`)
      .then((res) => res.json())
      .then((data) => {
        if (data.success && Array.isArray(data.data)) {
          setFaqs(data.data);
        }
      })
      .catch(console.error);
  }, []);

  return (
    <div className="d-flex flex-column justify-content-center align-items-center py-5 px-2">
      <h2 className="fw-bold text-center">
        Frequently Asked Questions{" "}
        <BsDashLg style={{ fontSize: "50px", color: "gray" }} />
      </h2>

      <Accordion
        defaultActiveKey="0"
        className="custom-accordion"
        style={{ maxWidth: "900px", margin: "20px", width: "100%" }}
      >
        {faqs.map((faq, index) => (
          <Accordion.Item
            eventKey={index.toString()}
            key={faq._id}
            className="rounded-3 overflow-hidden"
          >
            <Accordion.Header>{faq.question}</Accordion.Header>
            <Accordion.Body>{faq.answer}</Accordion.Body>
          </Accordion.Item>
        ))}
      </Accordion>
    </div>
  );
}
