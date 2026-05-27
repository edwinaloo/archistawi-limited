'use client';

import { useState } from 'react';

interface ProjectItem {
  title: string;
  category: string;
  location: string;
  year: string;
  img: string;
  cat: string;
  span?: boolean;
}

const PROJECTS: ProjectItem[] = [
  { title: 'Kiambu Ridge Private Residence', category: 'Residential', location: 'Kiambu, Kenya', year: '2024', img: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=1400&q=80', cat: 'residential', span: true },
  { title: 'Upperhill Corporate Centre', category: 'Commercial', location: 'Nairobi, Kenya', year: '2023', img: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=800&q=80', cat: 'commercial' },
  { title: 'Lavington Penthouse Interiors', category: 'Interior', location: 'Lavington, Nairobi', year: '2024', img: 'https://images.unsplash.com/photo-1600210492493-0946911123ea?auto=format&fit=crop&w=800&q=80', cat: 'interior' },
  { title: 'Runda Executive Villa', category: 'Residential', location: 'Runda, Nairobi', year: '2022', img: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=800&q=80', cat: 'residential' },
  { title: 'Westlands Mixed-Use Development', category: 'Commercial', location: 'Westlands, Nairobi', year: '2023', img: 'https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?auto=format&fit=crop&w=1400&q=80', cat: 'commercial', span: true },
  { title: 'Tatu City Urban Framework', category: 'Urban', location: 'Ruiru, Kenya', year: '2021', img: 'https://images.unsplash.com/photo-1486325212027-8081e485255e?auto=format&fit=crop&w=800&q=80', cat: 'urban' },
  { title: 'Parklands Kitchen & Living Suite', category: 'Interior', location: 'Parklands, Nairobi', year: '2024', img: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?auto=format&fit=crop&w=800&q=80', cat: 'interior' },
  { title: 'Karen Valley Estate', category: 'Residential', location: 'Karen, Nairobi', year: '2023', img: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=800&q=80', cat: 'residential' },
  { title: 'Nairobi Boutique Hotel & Spa', category: 'Hospitality', location: 'Kilimani, Nairobi', year: '2022', img: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1400&q=80', cat: 'commercial', span: true },
  { title: 'Mombasa Road Business Park', category: 'Urban', location: 'Nairobi South, Kenya', year: '2021', img: 'https://images.unsplash.com/photo-1502005229762-cf1b2da7c5d6?auto=format&fit=crop&w=800&q=80', cat: 'urban' },
  { title: 'Muthaiga Courtyard Residence', category: 'Residential', location: 'Muthaiga, Nairobi', year: '2023', img: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80', cat: 'residential' },
  { title: 'Nairobi Wellness Centre', category: 'Interior', location: 'Kilimani, Nairobi', year: '2024', img: 'https://images.unsplash.com/photo-1560185893-a55cbc8c57e8?auto=format&fit=crop&w=800&q=80', cat: 'interior' },
];

const FILTERS = [
  { key: 'all', label: 'All Projects' },
  { key: 'residential', label: 'Residential' },
  { key: 'commercial', label: 'Commercial' },
  { key: 'interior', label: 'Interior' },
  { key: 'urban', label: 'Urban' },
];

export default function PortfolioFilter() {
  const [active, setActive] = useState('all');

  const visible = active === 'all' ? PROJECTS : PROJECTS.filter(p => p.cat === active);

  return (
    <>
      <div className="filter-bar">
        {FILTERS.map(f => (
          <button
            key={f.key}
            className={`filter-btn${active === f.key ? ' active' : ''}`}
            onClick={() => setActive(f.key)}
          >
            {f.label}
          </button>
        ))}
      </div>

      <div className="portfolio-grid">
        {visible.map((item, i) => (
          <div key={i} className={`p-item${item.span ? ' span-2' : ''}`}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={item.img} alt={item.title} />
            <div className="p-overlay">
              <div className="p-info">
                <h4>{item.title}</h4>
                <span>{item.category} &nbsp;·&nbsp; {item.location} &nbsp;·&nbsp; {item.year}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}
