import { Section } from "../ui";

export function TestChapter() {
  return (
    <Section id="test" n={6} title="Time to Test Your Butterfly!" note="kalau berhasil, kabarin aku ya!">
      <p className="max-w-[60ch] text-[1.25rem] leading-relaxed">
        Kupu-kupumu sudah siap diuji tanpa laptop. Cabut USB dulu, pasang kabel jembatan nomor 9, lalu colok
        baterai paling akhir. Kalau kamu memakai touch sensor, jangan sentuh sensornya tepat saat baterai
        dicolok. Sayap akan bergerak ke posisi tengah lalu diam. Tekan tombolnya (atau sentuh sensornya) sekali
        dan sayapnya mulai mengepak, tekan sekali lagi untuk berhenti, lalu tekan lagi untuk mengepak kembali.
        Kalau sudah selesai bermain, cabut baterainya untuk mematikan.
      </p>
    </Section>
  );
}
