---
title: WFH request bot
summary: A Telegram bot that takes a work-from-home request, asks the manager to approve it, then sends the email.
type: University capstone project
status: Prototype, tested with sample data
stack: [Python, python-telegram-bot, SQLite, SMTP]
order: 2
draft: false
---

## The problem

Asking to work from home often means writing to a manager, waiting for a reply, then sending an email. It is a small task, but it repeats and it is easy to forget a step.

## How it works

1. The employee sends `/wfh` and answers a few questions: date, reason and work plan.
2. The manager gets a summary in Telegram with approve and reject buttons.
3. After approval, the bot sends the email from a template.

Only employees on the list can register, and only the registered manager can approve. If an email fails, the bot can send it again.

## Limits

This is a prototype. It uses sample employees and a Gmail account, and it has not been used by a real HR team.
