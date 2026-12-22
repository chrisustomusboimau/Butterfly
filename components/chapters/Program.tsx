import { MAIN_PY } from "@/lib/generated-code";
import { CopyButton } from "../CodeBlock";
import { Code, ExtLink, Kbd, P, Section, Shell, Step, Steps } from "../ui";

export function Program() {
  return (
    <Section
      id="program"
      n={3}
      title="Give Your Butterfly a Brain!"
      lead={
        <>
          <p>
            Otak kupu-kupunya adalah sebuah program kecil. Saat menyala, program membawa sayap ke posisi tengah
            lalu menunggu. Setiap kali tombol ditekan atau sensor disentuh, program bergantian antara mulai dan
            berhenti mengepak. Saat mengepak, servo digeser sedikit demi sedikit bolak-balik, jadi gerakannya
            halus, tidak menyentak.
          </p>
          <p>
            Program ini kita kirim ke RP2040-Zero pakai aplikasi gratis bernama <b>Thonny</b>.
          </p>
        </>
      }
    >
      <Steps>
        <Step title="Install Thonny">
          <p>
            Unduh dari <ExtLink href="https://thonny.org/">thonny.org</ExtLink>, lalu install seperti aplikasi biasa.
          </p>
        </Step>
        <Step title="Colokkan RP2040-Zero ke laptop">
          <p>
            Pakai kabel USB-C yang bisa transfer data, bukan kabel yang cuma untuk nge-charge. Pastikan kabel 9
            tidak terpasang.
          </p>
        </Step>
        <Step title="Pasang MicroPython (cukup sekali)">
          <p>
            Tahan tombol kecil <b>BOOT</b> di papan, tekan lalu lepas <b>RESET</b>, lalu lepas BOOT. Di laptop akan
            muncul drive baru bernama <Code>RPI-RP2</Code>.
          </p>
          <p>
            Di Thonny, buka <Kbd>Tools → Options → Interpreter</Kbd>, klik <b>Install or update MicroPython</b>,
            pilih variant <b>RP2040-Zero</b>, lalu Install. Cara lain: unduh file <Code>.uf2</Code> dari{" "}
            <ExtLink href="https://micropython.org/download/WAVESHARE_RP2040_ZERO/">micropython.org</ExtLink> dan
            seret ke drive <Code>RPI-RP2</Code>. Kalau drive-nya hilang sendiri, berarti berhasil.
          </p>
        </Step>
        <Step title="Pilih interpreter">
          <p>
            Masih di <Kbd>Tools → Options → Interpreter</Kbd>, pilih <b>MicroPython (Raspberry Pi Pico)</b> dan
            biarkan port dideteksi otomatis. Panel Shell di bawah akan menampilkan tanda <Code>&gt;&gt;&gt;</Code>.
          </p>
        </Step>
        <Step title="Tempel programnya">
          <p>Salin programnya, lalu tempel di editor Thonny. Isinya bisa kamu baca di bagian berikutnya.</p>
          <div className="pt-1">
            <CopyButton text={MAIN_PY} label="Salin program" />
          </div>
          <p>
            Pakai touch sensor? Ganti <Code>INPUT_TYPE = &quot;button&quot;</Code> menjadi{" "}
            <Code>INPUT_TYPE = &quot;touch&quot;</Code>.
          </p>
        </Step>
        <Step title="Jalankan">
          <p>
            Klik tombol hijau <b>Run</b> (atau <Kbd>F5</Kbd>). Di Shell akan muncul:
          </p>
          <Shell lines={["Butterfly is ready!", "Press button to start/stop."]} />
        </Step>
        <Step title="Simpan sebagai main.py">
          <p>
            <Kbd>File → Save as…</Kbd> → pilih <b>Raspberry Pi Pico</b> → beri nama <Code>main.py</Code>. Dengan
            nama ini, program akan jalan sendiri setiap kali papan dinyalakan.
          </p>
        </Step>
        <Step title="Coba tekan tombol atau sentuh sensornya">
          <p>
            Shell akan menulis <Code>Butterfly STARTED!</Code>, lalu <Code>Butterfly STOPPED!</Code> saat ditekan
            lagi. Untuk melihat servo ikut bergerak, colok baterai (kabel 9 tetap dilepas) dan coba sekali lagi,
            masih tanpa sayap.
          </p>
        </Step>
      </Steps>
      <P className="mt-8 text-ink/70">Klik Stop di Thonny untuk menghentikan program, lalu cabut baterai.</P>
    </Section>
  );
}
