import { useEffect, useRef, useState } from "react";

function pushDL(eventObj: Record<string, any>) {
  if (typeof window === "undefined") return;
  (window as any).dataLayer = (window as any).dataLayer || [];
  (window as any).dataLayer.push(eventObj);
}

export default function TrackingDemo() {
  const [email, setEmail] = useState("");
  const [query, setQuery] = useState("");
  const [plan, setPlan] = useState("basic");
  const [qty, setQty] = useState(1);
  const [videoPct, setVideoPct] = useState(0);
  const scrollSent = useRef(false);

  // Scroll depth demo (50%)
  useEffect(() => {
    function onScroll() {
      if (scrollSent.current) return;
      const doc = document.documentElement;
      const scrolled = (doc.scrollTop + window.innerHeight) / doc.scrollHeight;
      if (scrolled >= 0.5) {
        scrollSent.current = true;
        pushDL({
          event: "scroll_depth",
          percent: 50,
          page_path: location.pathname + location.search,
        });
      }
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const onCtaClick = () => {
    pushDL({
      event: "cta_click",
      cta_name: "primary_cta",
      section: "    ",
      page_path: location.pathname + location.search,
    });
    alert("Evento cta_click enviado al dataLayer");
  };

  const onPlanSelect = (newPlan: string) => {
    setPlan(newPlan);
    pushDL({
      event: "plan_select",
      plan: newPlan,
      value: newPlan === "pro" ? 29 : newPlan === "plus" ? 15 : 0,
      currency: "USD",
    });
  };

  const onAddToCart = () => {
    pushDL({
      event: "add_to_cart",
      item_id: "sku_demo_001",
      item_name: "Demo Product",
      price: 10,
      quantity: qty,
      currency: "USD",
    });
    alert("Evento add_to_cart enviado al dataLayer");
  };

  function onLeadSubmit(e: React.FormEvent<HTMLFormElement>) {
  e.preventDefault();

    const form = e.currentTarget;
    const email = (form.elements.namedItem("email") as HTMLInputElement)?.value ?? "";

    pushDL({
      event: "lead_submit",
      form_name: "demo_lead_form",
      email_domain: email.includes("@") ? email.split("@")[1] : "unknown",
    });
    alert("Evento lead_submit enviado al dataLayer");
  };

  const onSearch = (e: React.FormEvent) => {
    e.preventDefault();
    pushDL({
      event: "search",
      search_term: query,
      results_count: Math.floor(Math.random() * 50),
    });
    alert("Evento search enviado al dataLayer");
  };

  const simulateError = () => {
    pushDL({
      event: "journey_error",
      step: "tracking_demo",
      error_type: "simulated",
      message: "Simulated error for GTM testing",
    });
    alert("Evento journey_error enviado al dataLayer");
  };

  const simulateVideoProgress = () => {
    const next = Math.min(videoPct + 25, 100);
    setVideoPct(next);
    pushDL({
      event: "video_progress",
      video_title: "Demo Video",
      percent: next,
    });
  };

  return (
    <div style={{ padding: 18, display: "grid", gap: 16, maxWidth: 820 }}>
      <h2>Tracking Demo Playground</h2>
      <p>
        Página para disparar eventos hacia GTM/GA4. Abre GTM Preview y prueba cada
        acción.
      </p>

      {/* CTA */}
      <section style={{ border: "1px solid #ddd", padding: 12, borderRadius: 8 }}>
        <h3>CTA</h3>
        <button onClick={onCtaClick}>Primary CTA</button>
      </section>

      {/* Plan select */}
      <section style={{ border: "1px solid #ddd", padding: 12, borderRadius: 8 }}>
        <h3>Plan Select</h3>
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
          <button onClick={() => onPlanSelect("basic")}>Basic</button>
          <button onClick={() => onPlanSelect("plus")}>Plus</button>
          <button onClick={() => onPlanSelect("pro")}>Pro</button>
        </div>
        <div style={{ marginTop: 8 }}>Plan actual: <b>{plan}</b></div>
      </section>

      {/* Add to cart */}
      <section style={{ border: "1px solid #ddd", padding: 12, borderRadius: 8 }}>
        <h3>Add to Cart</h3>
        <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
          <label>
            Qty{" "}
            <input
              type="number"
              min={1}
              value={qty}
              onChange={(e) => setQty(Number(e.target.value))}
              style={{ width: 80 }}
            />
          </label>
          <button onClick={onAddToCart}>Add Demo Product</button>
        </div>
      </section>

      {/* Lead form */}
      <section style={{ border: "1px solid #ddd", padding: 12, borderRadius: 8 }}>
        <h3>Lead Form</h3>
        <form onSubmit={onLeadSubmit} style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
          <input
            type="email" 
            required
            placeholder="tu@mail.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <button type="submit">Enviar</button>
        </form>
      </section>

      {/* Search */}
      <section style={{ border: "1px solid #ddd", padding: 12, borderRadius: 8 }}>
        <h3>Search</h3>
        <form onSubmit={onSearch} style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Buscar algo..."
          />
          <button type="submit">Buscar</button>
        </form>
      </section>

      {/* Video progress mock */}
      <section style={{ border: "1px solid #ddd", padding: 12, borderRadius: 8 }}>
        <h3>Video Progress (mock)</h3>
        <p>Progreso: <b>{videoPct}%</b></p>
        <button onClick={simulateVideoProgress}>Avanzar +25%</button>
      </section>

      {/* Error */}
      <section style={{ border: "1px solid #ddd", padding: 12, borderRadius: 8 }}>
        <h3>Error Event</h3>
        <button onClick={simulateError}>Simular error</button>
      </section>

      {/* Spacer to enable scroll */}
      <section style={{ height: 900, border: "1px dashed #ccc", padding: 12, borderRadius: 8 }}>
        <h3>Scroll Area</h3>
        <p>Baja hasta pasar ~50% para disparar <code>scroll_depth</code>.</p>
      </section>
    </div>
  );
}
