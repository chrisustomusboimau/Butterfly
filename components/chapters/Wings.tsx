import type { ReactNode } from "react";
import { BracketFig } from "../assembly/BracketFig";
import { GearFig } from "../assembly/GearFig";
import { ZoomImage } from "../Zoom";
import { Code, H3, P, Section, Step, Steps } from "../ui";

/* colours match the identification sheet from the PDF */
const PARTS = [
  {
    id: "P1",
    name: "Sayap poros servo",
    color: "#2f5fb8",
    used: true,
    role: "Punya roda gigi 10 gigi. Lubang di bawahnya duduk di gerigi poros servo.",
  },
  {
    id: "P2",
    name: "Sayap pendamping",
    color: "#1f8a4c",
    used: true,
    role: "Roda giginya sama dengan P1. Lubangnya masuk ke pin braket dan berputar bebas di situ.",
  },
  { id: "P3", name: "Braket servo MG90S", color: "#d2601a", used: false, role: "Tidak dipakai, karena servo kita SG90." },
  {
    id: "P4",
    name: "Braket servo SG90",
    color: "#8a3fd1",
    used: true,
    role: "Rumah servo. Servo yang sudah masuk braket inilah rangka kupu-kupunya.",
  },
];

/** A drawing on a mist plate with a short caption, like the photo plates elsewhere on the page. */
function Figure({ children, caption }: { children: ReactNode; caption: ReactNode }) {
  return (
    <figure>
      <div className="rounded-2xl bg-mist p-4 sm:p-6">{children}</div>
      <figcaption className="mt-2.5 text-[0.95rem] leading-snug text-ink/70">{caption}</figcaption>
    </figure>
  );
}

/** Steps on the left, the drawing that explains them on the right (above them on phones). */
function WithFigure({ figure, children }: { figure: ReactNode; children: ReactNode }) {
  return (
    <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_340px] lg:gap-12">
      <div className="lg:order-last">{figure}</div>
      <div>{children}</div>
    </div>
  );
}

export function Wings() {
  return (
    <Section
      id="wings"
      n={5}
      title="Assemble the Butterfly Wings"
      note="jangan putar porosnya pakai tangan ya"
      lead={
        <>
          Sekarang bagian mekaniknya: sayap hasil 3D print dipasang di servo, lalu kepakannya diatur supaya pas.
          Urutannya: siapkan servo, masukkan ke braket, pasang sayap, lalu uji.
        </>
      }
    >
      <ZoomImage
        src="/images/model-3d-sayap.webp"
        alt="Lembar identifikasi model 3D sayap kupu-kupu, bagian P1 sampai P4"
        width={1843}
        height={446}
        sizes="(max-width: 1024px) 100vw, 920px"
        caption="Lembar identifikasi bagian dari PDF. Ketuk untuk memperbesar."
      />

      <ul className="mt-8 grid gap-x-10 gap-y-5 sm:grid-cols-2">
        {PARTS.map((p) => (
          <li key={p.id} className={`flex gap-3 ${p.used ? "" : "text-ink/50"}`}>
            <span aria-hidden className="mt-[0.55rem] size-2.5 shrink-0 rounded-full" style={{ background: p.color }} />
            <span>
              <b className={p.used ? "text-ink" : "line-through"}>
                {p.id} {p.name}
              </b>
              <span className="block text-[0.98rem]">{p.role}</span>
            </span>
          </li>
        ))}
      </ul>

      <H3>Cara sayapnya bergerak</H3>
      <WithFigure
        figure={
          <Figure caption="Tampak atas. Panah menunjukkan arah putar saat servo memutar P1.">
            <GearFig className="mx-auto w-full max-w-[340px]" />
          </Figure>
        }
      >
        <P className="mt-0">
          Servo hanya memutar P1. Roda gigi P1 lalu memutar roda gigi P2 ke arah sebaliknya. Karena jumlah giginya
          sama, 10 dan 10, kedua sayap membuka dan menutup bersama dengan sudut yang sama, seperti bayangan cermin.
        </P>
        <P>
          Jadi tidak ada batang penghubung: semuanya bekerja lewat dua roda gigi yang saling mengunci. Itu sebabnya
          P2 harus berputar bebas di pinnya, dan gigi P1 harus pas masuk di sela gigi P2.
        </P>
      </WithFigure>

      <H3>Lembar panduan perakitan</H3>
      <WithFigure
        figure={
          <ZoomImage
            src="/images/panduan-perakitan.webp"
            alt="Lembar panduan perakitan sayap, dari identifikasi komponen sampai hasil akhir"
            width={1118}
            height={2000}
            sizes="(max-width: 1024px) 100vw, 340px"
            caption="Ketuk untuk memperbesar."
          />
        }
      >
        <P className="mt-0">
          Ini lembar panduan aslinya, lengkap dengan ukuran setiap bagian. Langkah-langkah di bawah diambil dari
          lembar ini dan sudah disesuaikan untuk servo SG90 dengan braket P4.
        </P>
        <P>
          Lembar ini juga membahas servo MG90S dengan braket P3. Bagian itu boleh dilewati, karena tidak dipakai
          di kit kita.
        </P>
      </WithFigure>

      <H3>Siapkan servo</H3>
      <Steps>
        <Step title="Bawa servo ke posisi tengah">
          Colok USB dan baterai (kabel 9 tetap dilepas), klik Run di Thonny, dan jangan tekan tombolnya. Servo
          otomatis ke tengah. Lalu klik Stop.
        </Step>
        <Step title="Matikan semua daya">Cabut baterai dan USB. Mulai sekarang, poros servo jangan diputar.</Step>
        <Step title="Lepas lengan plastik (horn) servo">
          Kalau terpasang, buka sekrup kecil di tengahnya lalu tarik lurus ke atas. Simpan sekrupnya untuk langkah 10.
        </Step>
      </Steps>

      <H3>Masukkan servo ke braket P4</H3>
      <WithFigure
        figure={
          <Figure caption="Tampak atas braket. Garis putus-putus adalah servo, yang nanti tertutup pelat.">
            <BracketFig className="mx-auto w-full max-w-[340px]" />
          </Figure>
        }
      >
        <Steps start={4}>
          <Step title="Letakkan braket dengan pelatnya di atas">Pin kecil di pelat braket menghadap ke atas.</Step>
          <Step title="Arahkan servo">
            Poros servo menghadap ke atas, dan kedua telinganya (sirip di kiri dan kanan badan servo) sejajar
            dengan dua slot di braket.
          </Step>
          <Step title="Dorong masuk dari sisi yang terbuka">
            Geser servo sampai telinganya mentok di ujung slot. Jangan dipaksa; kalau seret, keluarkan dan cek
            arahnya lagi.
          </Step>
          <Step title="Cek posisinya">
            Poros servo muncul tepat di tengah lubang pelat, dan badan servo menempel rapat di bawah pelat.
          </Step>
        </Steps>
      </WithFigure>

      <H3>Pasang sayap: P2 dulu, baru P1</H3>
      <Steps start={8}>
        <Step title="Pasang P2 di pin braket">
          Masukkan lubang P2 ke pin, lalu tekan sampai roda giginya duduk di atas dudukan pin. Pinnya sedikit
          lentur saat ditekan, itu memang begitu. Setelah terpasang, P2 harus bisa berputar bebas, tidak seret.
        </Step>
        <Step title="Pasang P1 di poros servo">
          Turunkan P1 lurus ke poros sambil memasukkan giginya ke sela gigi P2. Atur supaya kedua sayap simetris,
          lalu tekan sampai rapat. Kalau belum simetris, angkat P1 dan geser satu gigi.
        </Step>
        <Step title="Kunci P1, kalau sekrupnya pas">
          Di tengah P1 ada lubang kecil. Kalau sekrup dari langkah 3 masuk ke lubang itu, kencangkan pelan-pelan
          ke poros. Kalau tidak pas, jangan dipaksa; P1 cukup ditekan rapat.
        </Step>
      </Steps>

      <H3>Cek dan uji</H3>
      <Steps start={11}>
        <Step title="Cek dengan mata">
          Kedua sayap simetris, dan tidak ada bagian sayap atau gigi yang akan menyentuh braket, badan servo, atau
          sayap lainnya. Lebar kupu-kupu yang sudah jadi sekitar 10 cm.
        </Step>
        <Step title="Uji dengan kepakan kecil, lalu perlebar">
          <p>
            Ubah sementara menjadi <Code>FLAP_LOW_US = 1400</Code> dan <Code>FLAP_HIGH_US = 1600</Code>, colok
            baterai, Run, lalu tekan tombol. P1 dan P2 harus bergerak berlawanan arah dengan sudut yang sama. Ini
            cara mengecek roda giginya tanpa memutar poros pakai tangan.
          </p>
          <p>
            Kalau mulus, perlebar 50 di setiap sisi (1350/1650, lalu 1300/1700). Berhenti sebelum ada yang
            menyentuh atau servo terdengar berat, lalu simpan lagi sebagai <Code>main.py</Code>.
          </p>
        </Step>
      </Steps>
    </Section>
  );
}
