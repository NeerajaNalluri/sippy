# 💧 Sippy — your little hydration buddy

A friendly, photo-realistic buddy walks across the bottom of your screen, on top
of any app, holding a water bottle and reminding you to drink water.

Made for every employee on their own laptop: the first time someone logs in and
Sippy starts, a short **welcome window** asks their name (pre-filled from their
Windows login; generic accounts like "Admin" are left blank) and whether they
are a woman or a man. Their buddy is the opposite gender:

| You are | Your buddy |
|---|---|
| a woman | **Nani** 👦 (blue shirt, navy chinos) |
| a man | **Neeru** 👧 (pink t-shirt, jeans) |

Each Windows user's answers are saved in their own profile
(`%APPDATA%\Sippy\config.json`), so people sharing a laptop each get their own
name and buddy. Change them any time: right-click the buddy → **Settings…**.

Photos live in `images/` (`<girl|boy>_normal/drink/sad.png` plus walk frames
`<girl|boy>_walk_r0..5.png` and mirrored `_l0..5.png`). If they're missing,
Sippy falls back to the hand-drawn cartoon.

- **Thank you!** → happy face, drinks, hearts pop, walks off to the other side. Comes back after **1 hour**.
- **Later** → sad face (with a little tear), walks back. Comes back after **5 minutes**.

## Web version (no download)
Open **https://neerajanalluri.github.io/sippy/** in Chrome or Edge, enter your name,
and keep the tab open. Your buddy walks onto the page every hour and a Windows
notification (with *Thank you!* / *Later* buttons) pops up over your other apps.
The web app lives in `docs/` and is served by GitHub Pages.

## Requirements
Windows + Python 3.8 or newer (Tkinter is included with Python). Nothing else to install.

## Run it
| What | How |
|---|---|
| Start (no console window) | double-click `run_sippy.bat` |
| Quick demo (appears now, short timers) | double-click `demo_sippy.bat` |
| Stop | double-click `stop_sippy.bat`, or right-click the buddy → *Quit Sippy* |
| Change name / buddy | right-click the buddy → *Settings…* |
| Show the buddy now | right-click the buddy → *Remind me now* |
| Start automatically at login | `powershell -ExecutionPolicy Bypass -File install_startup.ps1` |
| Remove from startup | `powershell -ExecutionPolicy Bypass -File uninstall_startup.ps1` |

From a terminal:
```
python sippy.py                 # normal
python sippy.py --demo          # fast timings for testing
python sippy.py --buddy boy     # force Nani
python sippy.py --name Priya    # override your name
```

## Settings
**Company-wide timings** — `config.json` next to `sippy.py` / `Sippy.exe`
applies to everyone:
```json
{
  "remind_every_minutes": 60,      // after "Thank you!"
  "snooze_minutes": 5,             // after "Later"
  "first_reminder_after_seconds": 5,
  "sound": true
}
```
**Per person** — `%APPDATA%\Sippy\config.json`, written by the welcome window:
```json
{
  "your_name": "Lakshmi",
  "your_gender": "female",         // female | male
  "buddy": "auto"                  // auto (opposite gender) | girl | boy
}
```
A person's own file can also override the timings for just them.

## How it works
- `tkinter` window with no border, always on top, and a "magic" colour made fully
  transparent (`-transparentcolor`), so only the character and bubble are visible
  and clicks pass through the empty space.
- The buddy is a set of transparent PNG photos (AI-generated): a 6-frame walk
  cycle that advances with distance walked, plus normal / drinking / sad poses.
  Hearts, bubble and buttons are canvas shapes, redrawn every 30 ms.
- The window walks along the bottom of the screen, just above the taskbar.
- Buddy choice: the gender picked in the welcome window → buddy of the opposite
  gender. If the window was closed without answering, Sippy falls back to guessing
  from the first name (a list of common Indian and Western names, then a
  name-ending rule) and asks again next time.
