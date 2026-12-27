# Forgot Password — one-line excuse

[![make.fun · u-jackxyz72-forgot-your-password-again-the-one-line-99715355](https://make.fun/badge/u-jackxyz72-forgot-your-password-again-the-one-line-99715355.svg)](https://make.fun/bounty/u-jackxyz72-forgot-your-password-again-the-one-line-99715355?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-forgot-your-password-again-the-one-line-99715355)
[![rank](https://make.fun/badge/u-jackxyz72-forgot-your-password-again-the-one-line-99715355/sura19/forgotpassword-entry/rank.svg)](https://make.fun/bounty/u-jackxyz72-forgot-your-password-again-the-one-line-99715355/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-forgot-your-password-again-the-one-line-99715355)
[![reward](https://make.fun/badge/u-jackxyz72-forgot-your-password-again-the-one-line-99715355/sura19/forgotpassword-entry/reward.svg)](https://make.fun/bounty/u-jackxyz72-forgot-your-password-again-the-one-line-99715355?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-forgot-your-password-again-the-one-line-99715355)

Entry for the make.fun bounty "Forgot Your Password Again: The One-Line
Excuse": exactly one funny line (at most 140 characters) — the excuse given
after forgetting a password again, carrying one believable personal detail.

## How it works

`main.ts` is a small Node program using only the standard library, with no
network access. It holds the entry line, checks it against the gate
(1–140 characters, not only whitespace), and writes it as UTF-8 to
`entry.txt` in the output directory (`$MAKEFUN_OUTPUT_DIR` when set,
otherwise `/output`). Running it twice produces byte-identical output.

Run it with Node 22:

```sh
node main.ts
```
