import { WiringDiagram } from "../WiringDiagram";
import { Section } from "../ui";

export function Wiring() {
  return (
    <Section
      id="wiring"
      n={2}
      title="Let’s Connect Everything!"
      note="pelan-pelan aja, nggak ada yang buru-buru"
      lead={
        <>
          <p>
            Ini diagram rangkaian finalnya. Setiap kabel punya nomor, dan tabel di bawahnya menjelaskan kabel itu
            dari mana ke mana. Pilih kontrol yang kamu pakai, push button <i>atau</i> touch sensor, karena cukup
            pasang salah satu.
          </p>
          <p>
            Ada tiga hal yang wajib: atur keluaran MT3608 ke 5V (4,9–5,1V) dengan multimeter{" "}
            <b>sebelum</b> disambung ke breadboard. Kabel ungu nomor 9 hanya dipasang saat USB dicabut, jadi selama
            Pico tersambung ke laptop, kabel 9 harus dilepas. Baterai selalu disambung paling akhir, dan dicabut
            setiap kali kamu memindahkan kabel.
          </p>
        </>
      }
    >
      <WiringDiagram />
    </Section>
  );
}
