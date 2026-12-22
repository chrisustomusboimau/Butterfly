# =====================================================
#  Flapping Butterfly Hair Clip - main.py
#  Board  : Waveshare RP2040-Zero (MicroPython)
#  Servo  : SG90  -> kabel sinyal (oranye) ke GP0
#  Kontrol: push button (GP1 + GND)  ATAU
#           touch sensor (I/O ke GP1, VCC ke 3V3, GND ke GND)
# =====================================================

from machine import Pin, PWM
import time

# -----------------------------------------------------
# 1. PIN CONFIGURATION
# -----------------------------------------------------
SERVO_PIN = 0     # GP0 -> kabel sinyal servo (oranye)
INPUT_PIN = 1     # GP1 -> kaki tombol, atau pin I/O touch sensor

# Pilih yang kamu pasang: "button" (push button) atau "touch" (touch sensor)
INPUT_TYPE = "button"

# -----------------------------------------------------
# 2. SERVO CONFIGURATION (satuan: mikrodetik / us)
# -----------------------------------------------------
SERVO_FREQ = 50          # 50 Hz = satu pulsa setiap 20 ms

PULSE_LIMIT_MIN = 1000   # batas aman: program tidak akan
PULSE_LIMIT_MAX = 2000   # mengirim pulsa di luar 1000-2000 us

CENTER_US = 1500         # posisi tengah = posisi istirahat sayap
FLAP_LOW_US = 1300       # ujung kepakan sisi pertama
FLAP_HIGH_US = 1700      # ujung kepakan sisi kedua

STEP_US = 10             # besar satu langkah gerakan
STEP_INTERVAL_MS = 20    # jeda antar langkah (lebih kecil = lebih cepat)

# -----------------------------------------------------
# 3. INPUT CONFIGURATION
# -----------------------------------------------------
DEBOUNCE_MS = 30         # abaikan "getaran" sinyal selama 30 ms

# Cek pengaturan supaya angka yang diubah tetap aman
if not (PULSE_LIMIT_MIN <= FLAP_LOW_US < FLAP_HIGH_US <= PULSE_LIMIT_MAX):
    raise ValueError("Cek lagi FLAP_LOW_US / FLAP_HIGH_US (harus 1000-2000 dan LOW < HIGH)")
if not (FLAP_LOW_US <= CENTER_US <= FLAP_HIGH_US):
    raise ValueError("CENTER_US harus berada di antara FLAP_LOW_US dan FLAP_HIGH_US")
if STEP_US <= 0 or STEP_INTERVAL_MS <= 0:
    raise ValueError("STEP_US dan STEP_INTERVAL_MS harus lebih dari 0")
if INPUT_TYPE not in ("button", "touch"):
    raise ValueError('INPUT_TYPE harus "button" atau "touch"')

# -----------------------------------------------------
# 4. SETUP
# -----------------------------------------------------
servo = PWM(Pin(SERVO_PIN))
servo.freq(SERVO_FREQ)

if INPUT_TYPE == "button":
    # PULL_UP: tombol dilepas -> GP1 terbaca 1,
    #          tombol ditekan -> GP1 tersambung ke GND -> terbaca 0
    trigger = Pin(INPUT_PIN, Pin.IN, Pin.PULL_UP)
    ACTIVE = 0
else:
    # Touch sensor mengirim 1 saat disentuh dan 0 saat tidak disentuh.
    # PULL_DOWN menjaga GP1 tetap 0 kalau kabel I/O lepas.
    trigger = Pin(INPUT_PIN, Pin.IN, Pin.PULL_DOWN)
    ACTIVE = 1


def set_pulse(us):
    """Kirim pulsa ke servo, selalu dijaga di dalam batas aman."""
    us = max(PULSE_LIMIT_MIN, min(PULSE_LIMIT_MAX, us))
    servo.duty_ns(us * 1000)       # 1 us = 1000 ns


def release_servo():
    """Berhenti mengirim pulsa: servo jadi 'lemas' dan tidak menahan posisi."""
    servo.duty_ns(0)


current_us = CENTER_US
direction = 1             # 1 = menuju FLAP_HIGH_US, -1 = menuju FLAP_LOW_US
running = False

last_raw_state = trigger.value()
stable_state = last_raw_state
last_change_ms = time.ticks_ms()
last_step_ms = time.ticks_ms()

set_pulse(current_us)     # sayap ke posisi tengah saat pertama menyala
print("Butterfly is ready!")
print("Press button to start/stop.")

# -----------------------------------------------------
# 5. MAIN PROGRAM
# -----------------------------------------------------
try:
    while True:
        now = time.ticks_ms()

        # --- baca tombol / touch sensor + debounce ---
        raw_state = trigger.value()
        if raw_state != last_raw_state:
            last_raw_state = raw_state
            last_change_ms = now

        if time.ticks_diff(now, last_change_ms) > DEBOUNCE_MS:
            if raw_state != stable_state:
                stable_state = raw_state
                if stable_state == ACTIVE:       # baru saja ditekan / disentuh
                    running = not running
                    if running:
                        print("Butterfly STARTED!")
                    else:
                        print("Butterfly STOPPED!")

        # --- gerakkan sayap sedikit demi sedikit ---
        if running and time.ticks_diff(now, last_step_ms) >= STEP_INTERVAL_MS:
            last_step_ms = now
            current_us += direction * STEP_US

            if current_us >= FLAP_HIGH_US:
                current_us = FLAP_HIGH_US
                direction = -1
            elif current_us <= FLAP_LOW_US:
                current_us = FLAP_LOW_US
                direction = 1

            set_pulse(current_us)

        time.sleep_ms(1)

except KeyboardInterrupt:
    print("Program dihentikan dari Thonny.")

finally:
    release_servo()
    print("Servo dilepas (tidak menerima pulsa).")
