# Inflatable Lab

A 3D bouncy castle you can pump up, bounce on, squash and let down again, on your own or with friends. It's made with people with sensory needs in mind, and it runs in your web browser with nothing to install.

**[Play it here](https://mosquito1946.github.io/park-bouncy-castle/)**

![The sensory arena, fully pumped up: three slides, a striped quiet cave, squeeze rollers, bendy pillars, soft balls and some of its blowers](arena.jpg)

## What it does

The inflatable is real simulated fabric, held up by simulated air. Switch the blowers off and it sags, folds and goes flat. Switch them on and it fills back up, tubes first. It moves under you, and everyone feels each other's bounces.

There are two to choose from in **Places** on the in-game phone:

- **Sensory arena:** three slides, squeeze rollers, a forest of bendy pillars, a dim quiet cave, blocks to jump from, a crash pillow and big soft balls.
- **Bouncy castle:** a smaller one with a bouncy bed, a climbing wall and twin slides.

## Getting started

1. Open the phone: press **Tab**, or tap **Phone**.
2. Open **Blower** and press **Inflate**.
3. Wait for it to stand up, then walk up the front step and bounce.

### Controls

| | Computer | Touch screen |
|---|---|---|
| Walk | W A S D | Drag on the left side |
| Look around | Mouse (click to lock it in, Esc to get it back) | Drag on the right side |
| Jump, or stand up | Space | **Jump** |
| Stand, kneel, sit or lie down | 1 to 7 | **Stance** |
| Push the skin, throw a ball | F | **Push** |
| Grab, or hug a ball | G | **Grab** |
| See yourself | V | **View** |
| Air in, air out | E, Q | **Blower** on the phone |
| Phone in and out | Tab | **Phone** |
| Chat | T | **Chat** |
| Mute | M | **Sound** on the phone |
| Start again | R | **Blower** on the phone |

## Making it comfortable

Everyone's senses are different, so most of it can be turned up or down.

- **Comfort:** how much the castle wobbles, how much your view bounces, look speed, up and down flipped, lighter graphics, on-screen buttons and larger text. If your device asks for less motion, the view starts off steadier.
- **Sound:** separate sliders for the birds and traffic, blower air, blower motor hum, skin creaks and seam whistle, plus mute.
- **Camera:** look through your own eyes, from behind, or from the front.
- **The quiet cave** in the arena is dimmer, for a break.

## Playing together

Up to six people can share one inflatable.

- **With a code:** open **Together** on the phone, press **Start a castle** and give your friends the code. The castle closes when the person who started it leaves.
- **Friends:** once you've played together, tap **Add** next to someone's colour. They're kept in **Friends** on the phone, where you can see when they're playing and jump in without a code.
- **Your own devices:** choose **My device** instead, and your friends list is shared between your phone, tablet and computer.

Everyone needs the same version of the game. It's shown in the top left corner, and refreshing the page gets the latest.

### Staying safe

- Only people with your code, or friends you've added, can join your castle.
- Players show as colours, never real names. If you name a friend, only you see it.
- Chat starts with set phrases only. The person who started the castle can allow typing or turn chat off.
- Phone numbers, emails, postcodes and links are blocked in chat, and swearing is masked. No filter catches everything.
- Anyone can mute someone, vote them off or leave. The person who started the castle can also remove someone or lock it.

Players link straight to each other, so the people you play with could find out your internet address. Only share codes with people you trust.

## What it stores

There are no accounts, adverts or tracking.

- Your settings and friends list are kept in your browser on your own device. Clearing the browser's data for this site removes them.
- Chat isn't saved. It's gone when you leave the castle.
- Going online uses some outside services. GitHub hosts the page and jsDelivr supplies two code libraries. To connect players, the game uses a public PeerJS server, public Nostr relays, and connection helpers from Google, Cloudflare and PeerJS. Notes left on the relays are scrambled, so only the players they're meant for can read them.

## What you need

A recent browser with 3D graphics (WebGL) switched on. If it's slow, choose **Lighter** graphics in **Comfort**. On an iPhone or iPad, adding the page to your Home Screen lets it fill the screen and helps it remember your friends.

## Running your own copy

The whole game is one file, `index.html`. Open it in a browser to play on your own, or put it on any web host that uses https to play together. It loads two libraries from the internet, so it isn't an offline game.

`index.html` is built from smaller source files, which aren't in this repository yet.

## Good to know

This is a game and still a work in progress. The air pressures are based on typical figures for real inflatables, but please don't use it to plan or run a real one. It isn't a medical or therapy product either.

## Built with

- [three.js](https://threejs.org) for the 3D graphics
- [PeerJS](https://peerjs.com) for linking players
- [noble-secp256k1](https://github.com/paulmillr/noble-secp256k1) by Paul Miller, for signing connection notes

All three are open source under the MIT licence.
