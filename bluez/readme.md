# Bluetooth

## Bluetooth Classic Reconnect Fix (`security block 0x0003` / SSP Race)

### Symptom
Classic Bluetooth BR/EDR peripherals (e.g., **iPega PG-9099** gamepad, **ITFIT IPX7** speaker) pair and connect normally on the first pairing, but fail to reconnect after power-cycling—Bluetooth reports `Connected` at the ACL link layer while the device LED keeps flashing and no input/audio profile binds.

### Root Cause
On reconnect, older Classic Bluetooth devices open L2CAP HID/profile channels (`PSM: 17` / `0x0011`) a split second *before* link-layer `E0` encryption completes. The Linux kernel/BlueZ stack rejects the unencrypted L2CAP request with `Connection refused - security block (0x0003)`, leaving the device firmware wedged (`L2CAP: Command Reject`).

* **Upstream BlueZ Issues:**
  * [bluez/bluez#2380 — Generic PS4 controller fails to reconnect: HID PSM 17 rejected before encryption](https://github.com/bluez/bluez/issues/2380)
  * [bluez/bluez#488 — Bluetooth joystick pairs, connects but not reconnect](https://github.com/bluez/bluez/issues/488)
  * [bluez/bluez#319 — Classic HID reconnect refused with security block (0x0003)](https://github.com/bluez/bluez/issues/319)
  * [bluez/bluez#1089 — L2CAP PSM 0x0011 security block on reconnect](https://github.com/bluez/bluez/issues/1089)

### Solution
Disable **Secure Simple Pairing (SSP)** when idle so devices pair and reconnect using legacy link-key encryption without hitting the pre-encryption security block.

#### Automated Switcher (`btsspsw`)
Uses [`VHSgunzo/btsspsw`](https://github.com/VHSgunzo/btsspsw) (`btsspsw-bin` on AUR) to keep `ssp off` while idle for reliable reconnects and temporarily toggle `ssp on` only during active Bluetooth discovery (`scan on`)

