# Work Time Pro

Work Time Pro is a browser-based workday timer. Enter your login time and
any time surplus or shortfall to see when you can log out.

## Getting started

1. Open `index.html` in a browser with JavaScript enabled. No installation
   or build step is required.
2. Select your **Login Time**, or click **Now** to use the current time.
3. Under **Time Difference**, choose **+ Extra** for a surplus or **− Short**
   for a shortfall, then select its hours and minutes.
4. Choose your **Minimum Hours** and optional **Reminder**.
5. Keep the page open to follow the countdown and receive alerts.

## How logout time is calculated

- **Actual Logout** is login time plus a fixed nine hours.
- **Adjusted Logout** subtracts a positive time difference or adds a shortfall.
- The adjusted time cannot be earlier than login time plus the selected
  minimum of 6, 7, or 8 hours. If this limit applies, a warning is shown.

For example, with a 09:00 login, actual logout is 18:00. A surplus of
00:30 changes adjusted logout to 17:30; a shortfall of 00:30 changes it
to 18:30. With a six-hour minimum, a surplus of 04:00 is limited to 15:00.

Times are displayed in 24-hour format using the device's local time. The
selected login time is interpreted as today; logout times that fall on the
next day are displayed without a date.

## Countdown and alerts

**Time Remaining** counts down to the adjusted logout time. Its status
changes as logout approaches. At the target time, the app displays a
completion message and sends an alert.

- Set **Reminder** to Off, 5, 10, 15, or 30 minutes. The reminder uses
  remaining time rounded down to whole minutes; Off disables the advance
  reminder, not the completion alert.
- After a reminder, choose **Snooze reminder** for 5 or 10 minutes and click
  **Snooze** to receive another alert. Snoozing is available again when that
  alert arrives.
- Enable **Sound** for the completion sound. **Test** plays a test sound
  when sound is enabled and sends a test notification. Desktop alerts are
  silent so they do not add a second system notification sound.
- Choose **Enable notifications** to request desktop notification permission.
  Desktop notifications depend on browser support, a secure context, and
  permission. If unavailable, denied, or unsuccessful, alerts appear as
  in-page messages instead. Browsers may also restrict audio playback
  until you interact with the page.
- Alerts require the page to remain open; browser scheduling and
  notification settings can affect their delivery.

## Settings and reset

The app defaults to a 09:00 login, +00:00 time difference, six minimum
hours, a 10-minute reminder, a 5-minute snooze, sound enabled, and the dark
theme.

Changes to the time dropdowns, time-difference sign, minimum hours,
reminder, snooze delay, sound, theme, and **Now** login time are saved in
browser local storage. Notification permission is managed by the browser.
If local storage is unavailable, settings are kept in memory for the current
page session only.

**Reset** restores login time to 09:00, time difference to +00:00, and
minimum hours to 6. It leaves the reminder, snooze delay, sound, and theme
unchanged.
Use the moon/sun button in the header to switch between dark and light
themes.
