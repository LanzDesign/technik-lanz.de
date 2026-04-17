import React, { useEffect, useState } from "react";
import client from "./sanityClient"; // Pfad ggf. anpassen
import "./Services.css";

/**
 * Liste der angebotenen IT-Dienstleistungen (aus Sanity).
 */
const query = `*[_type == "services" && defined(title) && defined(description)]
  | order(title asc){
    _id,
    title,
    description
  }`;

const Services = () => {
  const services = [
    {
      id: 1,
      icon: "🌐",
      name: "Webentwicklung Offenburg",
      description:
        "Moderne, responsive Websites mit React, Next.js und den neuesten Technologien. Professionelle Webentwicklung für Unternehmen in Offenburg, Lahr und der Ortenau.",
      features: [
        "Responsive Design für alle Geräte",
        "SEO-optimiert & barrierefrei",
        "Schnelle Ladezeiten",
        "Moderne Technologien (React, Next.js)",
        "Content Management System",
      ],
      link: "#kontakt",
    },
    {
      id: 2,
      icon: "⚙️",
      name: "Fullstack-Entwicklung",
      description:
        "Komplette Webanwendungen mit Frontend und Backend. Spezialisiert auf Django und React für Kunden in Offenburg, Lahr und Ortenaukreis.",
      features: [
        "Django/Node.js Backend",
        "PostgreSQL/MongoDB Datenbank",
        "REST API Entwicklung",
        "User Authentication & Rollen",
        "Skalierbare Architektur",
      ],
      link: "#kontakt",
    },
    {
      id: 3,
      icon: "💡",
      name: "Individuelle Software-Lösungen",
      description:
        "Maßgeschneiderte Software für dein Unternehmen. Von internen Tools über Automatisierungen bis hin zu komplexen Businessanwendungen – alles nach deinen genauen Anforderungen entwickelt.",
      features: [
        "Anforderungsanalyse & Beratung",
        "Maßgeschneiderte Entwicklung",
        "Systemintegration & APIs",
        "Automatisierungen & Workflows",
        "Langfristiger Support",
      ],
      link: "#kontakt",
    },
    {
      id: 4,
      icon: "🎨",
      name: "UI/UX Design",
      description:
        "Professionelles Design das begeistert. Von der ersten Idee bis zum fertigen Prototypen mit modernen Design-Tools.",
      features: [
        "Modern & benutzerfreundlich",
        "Wireframes & Prototypen",
        "Brand Identity",
        "Design System",
        "Responsive Layouts",
      ],
      link: "#kontakt",
    },
    {
      id: 5,
      icon: "🔧",
      name: "Wartung & Support",
      description:
        "Zuverlässige Betreuung deiner Website oder Anwendung. Updates, Backups, Security-Patches und technischer Support – damit du dich auf dein Business konzentrieren kannst.",
      features: [
        "Regelmäßige Updates",
        "Backup & Security",
        "Performance-Optimierung",
        "Bug-Fixes",
        "Technischer Support",
      ],
      link: "#kontakt",
    },
    {
      id: 6,
      icon: "📱",
      name: "CMS Integration",
      description:
        "Headless CMS wie Sanity oder WordPress für einfache Content-Verwaltung. Du behältst die volle Kontrolle über deine Inhalte – ohne technische Kenntnisse.",
      features: [
        "Sanity CMS / WordPress",
        "Intuitive Bedienung",
        "Multi-User Support",
        "Media Management",
        "Versionierung",
      ],
      link: "#kontakt",
    },
    {
      id: 7,
      icon: "🚀",
      name: "Performance-Optimierung",
      description:
        "Schnellere Ladezeiten, besseres Google-Ranking. Analyse und Optimierung deiner bestehenden Website oder Anwendung.",
      features: [
        "Speed-Optimierung",
        "SEO-Verbesserung",
        "Core Web Vitals",
        "Code-Optimierung",
        "Caching-Strategien",
      ],
      link: "#kontakt",
    },
  ];

  const processSteps = [
    {
      number: "1",
      title: "Beratung & Konzept",
      description:
        "Wir besprechen deine Anforderungen und erstellen ein maßgeschneidertes Konzept.",
    },
    {
      number: "2",
      title: "Design & Planung",
      description:
        "Entwicklung eines modernen Designs und detaillierter Projektplanung.",
    },
    {
      number: "3",
      title: "Entwicklung",
      description:
        "Umsetzung mit modernsten Technologien und regelmäßigen Updates.",
    },
    {
      number: "4",
      title: "Testing & Launch",
      description:
        "Ausführliche Tests und professioneller Launch deines Projekts.",
    },
  ];

  return (
    <section className="services-section" id="leistungen">
      <div className="services-container">
        <div className="services-header">
          <h2 className="services-title">
            Webentwicklung in Offenburg, Lahr & Ortenau
          </h2>
          <p className="services-subtitle">
            Von der ersten Idee bis zum fertigen Produkt – ich biete dir
            umfassende Webentwicklungs- und Software-Dienstleistungen für die
            Region Offenburg, Lahr und Ortenau sowie darüber hinaus.
          </p>
        </div>

        <div className="services-grid">
          {services.map((service) => (
            <div key={service.id} className="service-card">
              <span className="service-icon">{service.icon}</span>
              <h3 className="service-name">{service.name}</h3>
              <p className="service-description">{service.description}</p>

              <ul className="service-features">
                {service.features.map((feature, index) => (
                  <li key={index}>{feature}</li>
                ))}
              </ul>

              <a href={service.link} className="service-link">
                <span>Jetzt anfragen</span>
                <span>→</span>
              </a>
            </div>
          ))}
        </div>

        <div className="process-section">
          <h3 className="process-title">So arbeite ich</h3>
          <div className="process-steps">
            {processSteps.map((step) => (
              <div key={step.number} className="process-step">
                <div className="step-number">{step.number}</div>
                <h4 className="step-title">{step.title}</h4>
                <p className="step-description">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;
