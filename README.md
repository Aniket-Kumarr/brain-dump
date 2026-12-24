# Brain dump

Say or paste whatever is on your mind and get a to-do list with dates.

![A long ramble at the top, and the six tasks it became below, each with its date](images/page.jpg)

## Open it

1. Install [Ollama](https://ollama.com/download).
2. Paste the line for your computer into your terminal:

**Mac or Linux**

```bash
curl -sL https://github.com/Aniket-Kumarr/brain-dump/raw/main/go|sh
```

**Windows (PowerShell)**

```powershell
irm https://github.com/Aniket-Kumarr/brain-dump/raw/main/win|iex
```

A page opens in your browser. Press the button and talk, or type, or paste an email or a group chat. After the first visit you don't need the terminal: bookmark the page or install it as an app, and keep Ollama open. Your list will still be there.

It doesn't install anything else. The first time, the page downloads the model (639 MB). To talk, use Chrome, Edge or Safari, because some browsers can't turn speech into text.

I've only run it on a Mac. The Linux and Windows lines are untested, so please [tell me](https://github.com/Aniket-Kumarr/brain-dump/issues) if one doesn't work.

## What it does

- **Real dates.** "By Friday" becomes Friday's date, and "four, no wait, five" becomes 5 PM. You can change any date by clicking it.
- **Only what you still have to do.** It leaves out things you've already done, things someone else is doing, and side comments.
- **Take your time.** You can stop to think while you talk, and you can talk for minutes. Long rambles are handled in parts so fewer tasks get missed.
- **Ready every day.** Late tasks go to the top, and a task like "bins every Tuesday" comes back when you tick it off.
- **Yours to use anywhere.** Copy the list into Notes, Notion or a message, or add the dates to your calendar.

## Limits

- On 100 test notes it had never seen, it got 82 completely right. Counting single tasks, it got 169 of 188.
- It's weakest on long notes with six or more tasks and on emails and group chats, where it sometimes misses a task, joins two together or gets a date wrong. Give the list a quick look.
- English only.

## Privacy

Your list is made and kept on your computer. If you talk, your browser turns your voice into text first, and it may send the audio to its maker (Google for Chrome, Apple for Safari) to do that. If you type or paste, nothing leaves your computer.

## The model

The model is [brain-dump on Ollama](https://ollama.com/aniketkumarrr09/brain-dump). You can also use it without the page:

```bash
ollama run aniketkumarrr09/brain-dump "call the bank tomorrow and buy two no three bags of soil"
```

```
- [ ] Call the bank (tomorrow)
- [ ] Buy three bags of soil
```

The code here is under the MIT license. The model is made from Qwen3-0.6B and is under the Apache 2.0 license.
