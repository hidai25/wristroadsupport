import React from 'react';
import './SupportPage.css';

const Email = () => <a href="mailto:wristroad@gmail.com">wristroad@gmail.com</a>;

const SupportPage = () => (
  <main className="support">
    <header>
      <img src="/logo192.png" alt="" width="88" height="88" />
      <h1>WristRoad Support</h1>
      <p>WristRoad is a 3D arcade racing game for Apple Watch. Dodge traffic, collect coins and drive as far as you can.</p>
    </header>

    <section className="contact">
      <h2>Contact</h2>
      <p>Found a bug, or have an idea? Write to <Email /> and tell us which Apple Watch you have.</p>
    </section>

    <p className="note">
      This help is for version 1.1, the 3D game. If your game has three levels, you have the older
      version: <a href="#older">see its help below</a>.
    </p>

    <section>
      <h2>How to play</h2>
      <ul>
        <li><strong>Change lanes:</strong> turn the Digital Crown, tap the left or right side of the screen, or swipe sideways.</li>
        <li><strong>Boost:</strong> when the bar at the bottom is full, tap BOOST or swipe up. You smash through traffic while it lasts.</li>
        <li><strong>Close calls:</strong> leave a lane just before you reach a car to score more and raise your multiplier.</li>
        <li><strong>Power-ups:</strong> a shield saves you from one crash, a magnet pulls in coins, 2× doubles your score, and a bolt fills your boost.</li>
      </ul>
    </section>

    <section>
      <h2>Questions</h2>

      <h3>How do I get new cars?</h3>
      <p>Earn coins by driving, then open Garage. Every car can be unlocked with coins. There is nothing to buy.</p>

      <h3>Why can't I play the Daily Run again?</h3>
      <p>You get one try a day. A new road opens every day at midnight UTC, the same moment for everyone.</p>

      <h3>How do I get on the leaderboard?</h3>
      <p>Open Leaders in the game and tap Join. Your best scores go online under a name the game makes up. If the game asks you to sign in, open the Watch app on your iPhone, tap General, then Apple Account. The game works without it too.</p>

      <h3>How do I take my scores off the leaderboard?</h3>
      <p>Open Settings in the game and turn off Online leaderboard.</p>

      <h3>The game stutters. What can I do?</h3>
      <p>Update to the latest watchOS and restart your Watch. The game also lowers its picture quality by itself when it needs to.</p>

      <h3>How do I turn off sound or vibration?</h3>
      <p>Open Settings in the game and switch off Music &amp; SFX or Haptics.</p>

      <h3>How do I stop sharing stats?</h3>
      <p>Open Settings in the game and turn off Share anonymous stats. The <a href="https://wristroadprivacy.hidaibarmor.com">privacy policy</a> says what is shared and how to have it deleted.</p>
    </section>

    <section id="older">
      <h2>Older version (1.0)</h2>
      <ul>
        <li>Turn the Digital Crown to steer sideways, or use the screen to move sideways, up or down.</li>
        <li>Collect coins and power-ups. Avoid puddles, road blocks and other obstacles.</li>
        <li>If you hit an obstacle, you go back to level 1. Reach the end of level 3 to win.</li>
        <li>If the game is slow, update to the latest watchOS and restart your Watch.</li>
      </ul>
    </section>

    <footer><a href="https://wristroadprivacy.hidaibarmor.com">Privacy policy</a></footer>
  </main>
);

export default SupportPage;
