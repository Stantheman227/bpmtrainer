import { LegalLayout } from "@/components/LegalLayout";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Datenschutz — BPMTrainer",
  description: "Datenschutzerklärung von BPMTrainer gemäß DSGVO.",
};

export default function DatenschutzPage() {
  return (
    <LegalLayout>
      <h1>Datenschutzerklärung</h1>

      <h2>1. Verantwortlicher</h2>
      <p>
        Verantwortlich für die Datenverarbeitung auf dieser Website ist:<br />
        [Vorname Nachname]<br />
        [Straße Hausnummer]<br />
        [PLZ Ort]<br />
        E-Mail: [email@example.com]
      </p>

      <h2>2. Erhebung und Speicherung personenbezogener Daten</h2>
      <p>
        Beim Besuch unserer Website werden automatisch Informationen an den Server unserer
        Website gesendet. Diese Informationen werden temporär in einem sogenannten Logfile
        gespeichert. Folgende Informationen werden dabei ohne Ihr Zutun erfasst und bis zur
        automatisierten Löschung gespeichert:
      </p>
      <ul>
        <li>IP-Adresse des anfragenden Rechners</li>
        <li>Datum und Uhrzeit des Zugriffs</li>
        <li>Name und URL der abgerufenen Datei</li>
        <li>Website, von der aus der Zugriff erfolgt (Referrer-URL)</li>
        <li>Verwendeter Browser und ggf. das Betriebssystem Ihres Rechners</li>
      </ul>

      <h2>3. Nutzung der App und Apple Health Daten</h2>
      <p>
        BPMTrainer kann mit Ihrer ausdrücklichen Einwilligung auf Gesundheitsdaten aus Apple
        Health zugreifen. Dies umfasst unter anderem:
      </p>
      <ul>
        <li>Herzfrequenzdaten</li>
        <li>Schlafanalyse</li>
        <li>Trainingsdaten und Aktivitäten</li>
        <li>Schritte und Bewegungsdaten</li>
      </ul>
      <p>
        Diese Daten werden ausschließlich zur Bereitstellung personalisierter Coaching-Empfehlungen
        verwendet. Die Verarbeitung erfolgt auf Grundlage Ihrer Einwilligung (Art. 6 Abs. 1 lit. a
        DSGVO, Art. 9 Abs. 2 lit. a DSGVO).
      </p>

      <h2>4. Ihre Rechte</h2>
      <p>Sie haben gegenüber uns folgende Rechte hinsichtlich der Sie betreffenden personenbezogenen Daten:</p>
      <ul>
        <li>Recht auf Auskunft (Art. 15 DSGVO)</li>
        <li>Recht auf Berichtigung (Art. 16 DSGVO)</li>
        <li>Recht auf Löschung (Art. 17 DSGVO)</li>
        <li>Recht auf Einschränkung der Verarbeitung (Art. 18 DSGVO)</li>
        <li>Recht auf Datenübertragbarkeit (Art. 20 DSGVO)</li>
        <li>Recht auf Widerspruch (Art. 21 DSGVO)</li>
      </ul>

      <h2>5. Widerruf Ihrer Einwilligung</h2>
      <p>
        Sie können eine bereits erteilte Einwilligung jederzeit widerrufen. Die Rechtmäßigkeit
        der bis zum Widerruf erfolgten Datenverarbeitung bleibt vom Widerruf unberührt.
      </p>

      <h2>6. Beschwerderecht bei einer Aufsichtsbehörde</h2>
      <p>
        Unbeschadet eines anderweitigen verwaltungsrechtlichen oder gerichtlichen Rechtsbehelfs
        steht Ihnen das Recht auf Beschwerde bei einer Aufsichtsbehörde zu, wenn Sie der Ansicht
        sind, dass die Verarbeitung der Sie betreffenden personenbezogenen Daten gegen die DSGVO verstößt.
      </p>

      <h2>7. Aktualität und Änderung dieser Datenschutzerklärung</h2>
      <p>
        Diese Datenschutzerklärung ist aktuell gültig und hat den Stand Februar 2026. Durch die
        Weiterentwicklung unserer Website oder aufgrund geänderter gesetzlicher bzw. behördlicher
        Vorgaben kann es notwendig werden, diese Datenschutzerklärung zu ändern.
      </p>
    </LegalLayout>
  );
}
