
"use client";

import { useState } from "react";

type Lead = {
  name: string;
  type: string;
  city: string;
  status: string;
  priority: string;
};

const menu = [
  "Genel Bakış",
  "Potansiyel Müşteriler",
  "Hekim & Hastaneler",
  "Laboratuvarlar",
  "Uluslararası İş Ortakları",
  "Projeler & İhaleler",
  "Ziyaret & Görüşmeler",
  "Araştırma Raporları",
];

export default function Home() {
  const [active, setActive] = useState("Genel Bakış");
  const [search, setSearch] = useState("");

  const [leads, setLeads] = useState<Lead[]>([
    {
      name: "Örnek Hastane",
      type: "Hastane",
      city: "Ankara",
      status: "İlk temas",
      priority: "Yüksek",
    },
    {
      name: "Örnek Genetik Laboratuvarı",
      type: "Laboratuvar",
      city: "Almatı",
      status: "Görüşülüyor",
      priority: "Orta",
    },
    {
      name: "Örnek Onkoloji Merkezi",
      type: "Onkoloji",
      city: "Bakü",
      status: "Teklif aşaması",
      priority: "Yüksek",
    },
  ]);

  const [showForm, setShowForm] = useState(false);
  const [newName, setNewName] = useState("");
  const [newCity, setNewCity] = useState("");
  const [newType, setNewType] = useState("Hastane");

  const addLead = () => {
    if (!newName.trim()) return;

    setLeads([
      ...leads,
      {
        name: newName.trim(),
        type: newType,
        city: newCity.trim() || "Belirtilmedi",
        status: "Yeni kayıt",
        priority: "Orta",
      },
    ]);

    setNewName("");
    setNewCity("");
    setNewType("Hastane");
    setShowForm(false);
  };

  const filtered = leads.filter((lead) =>
    `${lead.name} ${lead.city} ${lead.type} ${lead.status}`
      .toLocaleLowerCase("tr")
      .includes(search.toLocaleLowerCase("tr"))
  );

  const stats: [string, number, string][] = [
    ["Potansiyel Müşteri", leads.length, "#2563eb"],
    [
      "İlk Temas",
      leads.filter((x) => x.status === "İlk temas").length,
      "#0891b2",
    ],
    [
      "Görüşülüyor",
      leads.filter((x) => x.status === "Görüşülüyor").length,
      "#d97706",
    ],
    [
      "Teklif Aşaması",
      leads.filter((x) => x.status === "Teklif aşaması").length,
      "#059669",
    ],
  ];

  return (
    <main
      style={{
        minHeight: "100vh",
        background: "#f3f5f8",
        color: "#172033",
        fontFamily: "Arial, sans-serif",
        display: "flex",
      }}
    >
      <aside
        style={{
          width: 255,
          flexShrink: 0,
          background: "#14243b",
          color: "white",
          padding: 24,
          boxSizing: "border-box",
        }}
      >
        <div style={{ fontSize: 23, fontWeight: 800, marginBottom: 5 }}>
          MIKROGEN
        </div>

        <div
          style={{
            color: "#9fb3ca",
            fontSize: 11,
            letterSpacing: 2,
          }}
        >
          BUSINESS INTELLIGENCE
        </div>

        <hr style={{ borderColor: "#34465d", margin: "25px 0" }} />

        {menu.map((item) => (
          <button
            key={item}
            onClick={() => {
              setActive(item);
              setSearch("");
            }}
            style={{
              display: "block",
              width: "100%",
              textAlign: "left",
              padding: "12px 10px",
              marginBottom: 5,
              border: 0,
              borderRadius: 7,
              cursor: "pointer",
              background:
                active === item ? "#29496b" : "transparent",
              color: active === item ? "white" : "#bdc9d7",
              fontSize: 13,
            }}
          >
            {item}
          </button>
        ))}

        <div
          style={{
            marginTop: 50,
            color: "#8499b1",
            fontSize: 11,
          }}
        >
          INDEPENDENT CRM · V1.0
        </div>
      </aside>

      <section
        style={{
          flex: 1,
          padding: 32,
          minWidth: 0,
        }}
      >
        <header
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            flexWrap: "wrap",
            gap: 15,
            marginBottom: 30,
          }}
        >
          <div>
            <div style={{ fontSize: 12, color: "#718096" }}>
              MIKROGEN / BUSINESS DEVELOPMENT
            </div>

            <h1 style={{ fontSize: 27, margin: "8px 0" }}>
              {active}
            </h1>

            <div style={{ fontSize: 13, color: "#718096" }}>
              Bağımsız İş Geliştirme ve Müşteri Yönetim Sistemi
            </div>
          </div>

          <div style={{ fontSize: 12, color: "#64748b" }}>
            CRM SYSTEM · 2026
          </div>
        </header>

        {active === "Genel Bakış" && (
          <>
            <div
              style={{
                display: "grid",
                gridTemplateColumns:
                  "repeat(auto-fit,minmax(175px,1fr))",
                gap: 15,
                marginBottom: 25,
              }}
            >
              {stats.map(([label, value, color]) => (
                <div
                  key={label}
                  style={{
                    background: "white",
                    padding: 22,
                    borderRadius: 12,
                    border: "1px solid #e5eaf0",
                  }}
                >
                  <div style={{ color: "#64748b", fontSize: 12 }}>
                    {label}
                  </div>

                  <div
                    style={{
                      fontSize: 30,
                      fontWeight: 750,
                      color: color,
                      marginTop: 12,
                    }}
                  >
                    {value}
                  </div>
                </div>
              ))}
            </div>

            <div
              style={{
                background: "white",
                padding: 22,
                borderRadius: 12,
                border: "1px solid #e5eaf0",
                marginBottom: 20,
              }}
            >
              <h3 style={{ marginTop: 0 }}>
                İş Geliştirme Kontrol Merkezi
              </h3>

              <p
                style={{
                  fontSize: 13,
                  color: "#64748b",
                  lineHeight: 1.8,
                }}
              >
                Türkiye ve uluslararası pazarlardaki hastane,
                hekim, laboratuvar, distribütör, akademik proje
                ve ihale fırsatlarını tek merkezden takip edin.
              </p>

              <button
                onClick={() => setActive("Potansiyel Müşteriler")}
                style={{
                  background: "#1e3a5f",
                  color: "white",
                  border: 0,
                  padding: "11px 17px",
                  borderRadius: 7,
                  cursor: "pointer",
                }}
              >
                Müşterileri Görüntüle →
              </button>
            </div>
          </>
        )}

        <div
          style={{
            background: "white",
            padding: 22,
            borderRadius: 12,
            border: "1px solid #e5eaf0",
          }}
        >
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              gap: 12,
              flexWrap: "wrap",
              alignItems: "center",
              marginBottom: 18,
            }}
          >
            <h3 style={{ margin: 0 }}>
              {active === "Genel Bakış"
                ? "Son Müşteri Kayıtları"
                : active}
            </h3>

            <button
              onClick={() => setShowForm(!showForm)}
              style={{
                background: "#1e3a5f",
                color: "white",
                padding: "10px 15px",
                border: 0,
                borderRadius: 7,
                cursor: "pointer",
              }}
            >
              + Yeni Kayıt
            </button>
          </div>

          {showForm && (
            <div
              style={{
                background: "#f3f6fa",
                padding: 16,
                borderRadius: 9,
                marginBottom: 20,
                display: "flex",
                flexWrap: "wrap",
                gap: 10,
              }}
            >
              <input
                placeholder="Kurum / müşteri adı"
                value={newName}
                onChange={(e) => setNewName(e.target.value)}
                style={{
                  padding: 11,
                  border: "1px solid #ccd5e0",
                  borderRadius: 6,
                  flex: 2,
                  minWidth: 150,
                }}
              />

              <input
                placeholder="Şehir / ülke"
                value={newCity}
                onChange={(e) => setNewCity(e.target.value)}
                style={{
                  padding: 11,
                  border: "1px solid #ccd5e0",
                  borderRadius: 6,
                  flex: 1,
                  minWidth: 120,
                }}
              />

              <select
                value={newType}
                onChange={(e) => setNewType(e.target.value)}
                style={{
                  padding: 11,
                  border: "1px solid #ccd5e0",
                  borderRadius: 6,
                }}
              >
                <option>Hastane</option>
                <option>Hekim</option>
                <option>Laboratuvar</option>
                <option>Distribütör</option>
                <option>İlaç Firması</option>
                <option>Akademik Proje</option>
              </select>

              <button
                onClick={addLead}
                style={{
                  background: "#15803d",
                  color: "white",
                  border: 0,
                  padding: "10px 17px",
                  borderRadius: 6,
                  cursor: "pointer",
                }}
              >
                Kaydet
              </button>
            </div>
          )}

          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Müşteri, şehir veya kategori ara..."
            style={{
              width: "100%",
              boxSizing: "border-box",
              padding: 12,
              border: "1px solid #dce3eb",
              borderRadius: 7,
              marginBottom: 18,
            }}
          />

          <div style={{ overflowX: "auto" }}>
            <table
              style={{
                width: "100%",
                borderCollapse: "collapse",
                fontSize: 13,
                textAlign: "left",
              }}
            >
              <thead>
                <tr style={{ background: "#f6f8fb", color: "#64748b" }}>
                  {[
                    "Kurum / Müşteri",
                    "Kategori",
                    "Şehir / Ülke",
                    "Satış Durumu",
                    "Öncelik",
                  ].map((x) => (
                    <th key={x} style={{ padding: 13 }}>
                      {x}
                    </th>
                  ))}
                </tr>
              </thead>

              <tbody>
                {filtered.map((lead, i) => (
                  <tr
                    key={`${lead.name}-${i}`}
                    style={{ borderBottom: "1px solid #edf0f4" }}
                  >
                    <td style={{ padding: 13, fontWeight: 600 }}>
                      {lead.name}
                    </td>

                    <td style={{ padding: 13 }}>{lead.type}</td>
                    <td style={{ padding: 13 }}>{lead.city}</td>
                    <td style={{ padding: 13 }}>{lead.status}</td>
                    <td style={{ padding: 13 }}>{lead.priority}</td>
                  </tr>
                ))}

                {filtered.length === 0 && (
                  <tr>
                    <td
                      colSpan={5}
                      style={{
                        padding: 20,
                        textAlign: "center",
                        color: "#64748b",
                      }}
                    >
                      Kayıt bulunamadı.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        <footer
          style={{
            marginTop: 25,
            color: "#94a3b8",
            fontSize: 11,
          }}
        >
          MIKROGEN CRM · Bağımsız İş Geliştirme Platformu
        </footer>
      </section>
    </main>
  );
}
