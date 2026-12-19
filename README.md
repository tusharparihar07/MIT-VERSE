# MITVERSE — Campus Events, Clubs, Gaming & AI Hub

A cosmic, motion-rich campus discovery platform built with **React**, **TypeScript**, **Tailwind CSS**, **Framer Motion**, **Lucide Icons**, and an optional local neural voice API (**edge-tts**).

## Features
- **Orbital Intro Splash & Login Gate**: Animated MITVERSE emblem intro transitioning into the PRN / `@mitaoe.ac.in` local demo login screen.
- **Events & Live Posters**: Filterable event catalog (`Discover Events`), animated Ken Burns motion headers, real uploaded posters (`Beauty & The Bug`, `SAHAJ`, `MAC Auditions`), and simulated local Interest/Registration counters (`LocalStorage`).
- **Signature Club Pages**: Dedicated color themes, logos, photo galleries, open recruitment roles, guest lectures, and specialty motion effects for GirlScript, GDG, GFG, E-Cell, MITAOE Aero, MAC Art Circle, Menace Dance Club, Goonj Unplugged, NSS, and Kartavya.
- **Esports, Gaming & Sports Hub**: Tournament & casual game tiles (`BGMI`, `Valorant`, `Free Fire`, `Call of Duty`, `Minecraft`, `Fortnite`, `GTA V Online`, `Roblox`, `Fall Guys`, `Among Us`) plus Cricket, Football, Hockey & Basketball.
- **Nakshatra 1-Week Festival & Parties**: 7-day cultural & exhibition schedule plus Freshers', Christmas, Diwali, Ganesh Chaturthi, Garba & Holi hubs.
- **Discord-Style Campus Chat & Club Leader Portal**: Multi-channel local chat rooms and new club proposal submissions.
- **STEAVE & ALEX Voice AI**: Conversational assistant with voice intake, text fallback, and optional neural TTS backend (`mitverse_tts.py`).

## Quick Start

### 1. Frontend (Vite + React)
```bash
npm install
npm run dev
```
Or build for production:
```bash
npm run build
npm run preview
```

### 2. Optional Neural Voice Server (for STEAVE & ALEX audio)
```bash
pip install -r requirements.txt
python mitverse_tts.py
```
Vite proxies `/api/*` requests to `http://127.0.0.1:8773`. Text chat works even if the Python voice server is not running.
