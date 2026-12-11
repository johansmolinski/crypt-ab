import { useLanguage } from "@/context/LanguageContext";

// Swedish-only section: embeds a crossword from iKors.
const CrosswordSection = () => {
  const { language } = useLanguage();

  if (language !== "sv") return null;

  return (
    <section id="korsord" className="border-b border-border px-6 lg:px-12 py-16">
      <p className="text-label mb-8">&gt; KORSORD_</p>
      <iframe
        src="https://ikors.app/sv/kryss/thd7oskpxi/inbaddat"
        title="Korsord att lösa"
        loading="lazy"
        allow="clipboard-write; fullscreen"
        style={{
          display: "block",
          width: "100%",
          maxWidth: "720px",
          height: "min(760px, 80vh)",
          border: 0,
        }}
      />
      <p style={{ margin: "6px 0 0", fontSize: "14px" }}>
        Korsordet kommer från{" "}
        <a href="https://ikors.app/sv/" className="underline hover:text-primary">
          iKors
        </a>
      </p>
    </section>
  );
};

export default CrosswordSection;
